"""Offline control for one synthetic external file. Run python3 -I -B media.py.

Assume independent authentication of the cited edition, pins and ordered events.
No signatures, EFS codec, transport, decoder or physical custody tested here.
"""
from collections import namedtuple
from hashlib import sha256
from io import BytesIO
from struct import pack


def digest(data):
    return sha256(data).digest()


# Synthetic citation and two separate evidence items saved before host loss.
SIZE = 8 * 1024 * 1024 + 73
STEP = 256 * 1024
COUNT = (SIZE + STEP - 1) // STEP
WHOLE = bytes.fromhex("f8c16e1ffde46f0c00089e721662e61bfc73a93a2af53c0b3672b04091ecf76b")
PIN = bytes.fromhex("9dda7ea1467ab8d0d4625c4af4f331b6df9e7919d740c02e478c0f612105c3bb")
REV = digest(b"Chicago guide A, diagram.bin")  # stand-in for exact revision
DESC = digest(b"demo/external/1" + WHOLE + pack(">Q", SIZE))
HEADER = b"demo/ranges/1" + REV + DESC + WHOLE + pack(">QQQ", SIZE, STEP, COUNT)
REFERENCE = HEADER + PIN  # content of the signed reference, excluding its evidence envelope


def keeper(i, fault=None):
    """Local stand-in for a single response. Edition B changed only segment 17."""
    offset = i * STEP
    data = bytes([i + 1]) * min(STEP, SIZE - offset)
    if i == 16:
        if fault == "missing":
            raise FileNotFoundError("segment 17 of 33")
        if fault == "B":
            data = b"B" * len(data)
        if fault == "offset":
            offset += STEP
        if fault == "short":
            data = data[:-1]
        if fault == "extra":
            data += b"!"
    return offset, BytesIO(data)


def segment(i, fault):
    start, response = keeper(i, fault)
    size = min(STEP, SIZE - i * STEP)
    data = response.read(size + 1)  # cap even an overlong reply
    if start != i * STEP or len(data) != size:
        raise ValueError("wrong offset or size")
    return data


def rebuild(fault=None):
    """One ordered pass, independent of any publisher manifest or pin."""
    whole, rows = sha256(), bytearray()
    for i in range(COUNT):
        data = segment(i, fault)
        whole.update(data)
        rows.extend(digest(data))
    return whole.digest(), bytes(rows)


def agreement(observed, original):
    """Only an independently retained original can support this comparison."""
    if original is None:
        return "unknown"
    return "match" if observed == original else "conflict"


def read(manifest, selected, start, stop, fault=None):
    """Check [start, stop) against the independently selected manifest for A."""
    if not 0 <= start < stop <= SIZE:
        raise ValueError("interval")
    if manifest is None:
        raise FileNotFoundError("missing range evidence")
    if len(manifest) != len(HEADER) + 32 * COUNT or not manifest.startswith(HEADER):
        raise ValueError("edition or layout")
    if selected is None or digest(manifest) != selected:
        raise ValueError("missing or different selection")
    out = sha256()  # bounded sink for verified slices
    for i in range(start // STEP, (stop - 1) // STEP + 1):
        data = segment(i, fault)
        pos = len(HEADER) + 32 * i
        if digest(data) != manifest[pos:pos + 32]:
            raise ValueError("different segment")
        out.update(data[max(0, start - i * STEP):stop - i * STEP])
    if (start, stop) == (0, SIZE) and out.digest() != WHOLE:
        raise ValueError("whole conflict")
    return out.digest()


def whole_byte(offset, budget, fault=None):
    """Explicit fallback. Keep the requested byte from the same whole-file pass."""
    if not 0 <= offset < SIZE or budget < SIZE:
        raise ValueError("outside whole-read budget")
    target, index = divmod(offset, STEP)
    whole = sha256()
    for i in range(COUNT):
        data = segment(i, fault)
        whole.update(data)
        if i == target:
            value = data[index:index + 1]
    if whole.digest() != WHOLE:
        raise ValueError("whole conflict")
    return digest(value)


def check(condition):
    if not condition:
        raise AssertionError("unexpected comparison")


def refuses(reason, action, *args):
    try:
        action(*args)
    except (ValueError, FileNotFoundError) as error:
        check(str(error) == reason)
    else:
        raise AssertionError("expected refusal: " + reason)


def companion_checks():
    # Assume authenticated approval for the specified Principal under each named route.
    # The cited issuance is source S, branch A, Principal P, publication 7, leaf 0.
    Event = namedtuple("Event", "source branch principal issuance publication leaf route reference")

    def timing(e):
        if e is None or not e.route:
            return "unknown"
        if (e.source, e.branch, e.principal, e.issuance, e.reference) != ("S", "A", "P", (7, 0), REFERENCE):
            return "other"
        if (e.publication, e.leaf) <= e.issuance:
            return "out of order"
        return "paired" if e.publication == e.issuance[0] else "later"

    paired = Event("S", "A", "P", (7, 0), 7, 1, "manager1", REFERENCE)
    later = paired._replace(publication=9, leaf=0, route="manager2")
    check(timing(paired) == "paired" and timing(None) == "unknown")
    check(timing(later) == "later" and timing(later._replace(route=None)) == "unknown")
    check(timing(paired._replace(leaf=0)) == "out of order")
    check(timing(later._replace(issuance=(8, 0))) == "other")
    check(timing(later._replace(principal="Q", issuance=(8, 0))) == "other")
    check(timing(paired._replace(branch="B")) == timing(paired._replace(reference=PIN)) == "other")
    print("Same reference: paired at issuance, later under P, or another issuer after reuse")

    # Raw bytes only. T2 comparison inputs are 4096 bytes per body and 16 effects.
    sizes = [len(HEADER) + 32 * n for n in (123, 124, 512 * 1024 * 1024 // STEP)]
    check(sizes == [4069, 4101, 65669] and len(REFERENCE) == 165)
    check(sizes[0] <= 4096 < sizes[1] and sizes[2] > 16 * 4096)
    print("512 MiB flat list needs at least 17 bodies here. Reference alone is 165 bytes before framing")


def main():
    companion_checks()
    whole, rows = rebuild()
    manifest = HEADER + rows
    check(agreement(whole, WHOLE) == agreement(digest(manifest), PIN) == "match")
    print(SIZE, "bytes,", COUNT, "segments,", len(manifest), "manifest bytes")
    print("Complete keeper copy regenerated the lost publisher-pinned list")
    check(read(manifest, PIN, 0, SIZE) == WHOLE)
    edge = 16 * STEP
    check(read(manifest, PIN, edge - 2, edge + 3) == digest(bytes([16, 16, 17, 17, 17])))
    check(read(manifest, PIN, SIZE - 73, SIZE) == digest(bytes([33]) * 73))
    check(read(manifest, PIN, 0, 1, "missing") == digest(bytes([1])))
    refuses("segment 17 of 33", read, manifest, PIN, 0, SIZE, "missing")
    refuses("segment 17 of 33", rebuild, "missing")
    print("Withhold 17/33: first byte checked, whole read and regeneration incomplete")
    # The flat list is the required proof. A pin and the requested bytes alone cannot replace it.
    check(segment(0, None)[0] == 1)
    refuses("missing range evidence", read, None, PIN, 0, 1)
    refuses("outside whole-read budget", whole_byte, 0, SIZE - 1)
    refuses("segment 17 of 33", whole_byte, 0, SIZE, "missing")
    refuses("whole conflict", whole_byte, 0, SIZE, "B")
    check(whole_byte(0, SIZE) == digest(bytes([1])))
    print("First byte available without list: range unverified, explicit whole fallback checks all 33")

    # Without the publisher pin a reader may separately select a keeper's list.
    # Matching bytes permit a whole check, but cannot recover who endorsed a list.
    refuses("missing or different selection", read, manifest, None, 0, 1)
    later = digest(manifest)
    check(read(manifest, later, 0, SIZE) == WHOLE)
    check(agreement(later, None) == "unknown")
    print("Whole-only original: later list agrees, publisher range endorsement unknown")
    other, other_rows = rebuild("B")
    check(agreement(other, WHOLE) == "conflict")
    check(agreement(whole, None) == agreement(other, None) == "unknown")
    print("Name alone: neither complete copy establishes the original")
    conflict = HEADER + other_rows  # B's rows paired with A's whole claim
    wrong = digest(conflict)
    check(read(conflict, wrong, edge, edge + 1, "B") == digest(b"B"))
    refuses("whole conflict", read, conflict, wrong, 0, SIZE, "B")
    print("Conflicting pair: range matches selected list, full comparison refuses")
    for fault in ("offset", "short", "extra"):
        refuses("wrong offset or size", read, manifest, PIN, edge, edge + 1, fault)
    refuses("different segment", read, manifest, PIN, edge, edge + 1, "B")
    refuses("missing or different selection", read, conflict, PIN, edge, edge + 1)
    for bad in (manifest[:-32], manifest + bytes(32), manifest.replace(REV, digest(b"B")),
                manifest.replace(pack(">QQQ", SIZE, STEP, COUNT), pack(">QQQ", SIZE, STEP, 32))):
        refuses("edition or layout", read, bad, digest(bad), 0, 1)
    swapped = manifest[:-64] + manifest[-32:] + manifest[-64:-32]
    refuses("different segment", read, swapped, digest(swapped), SIZE - 1, SIZE)
    print("Wrong offset, short, extra, B, changed pin, bad layout and reordered rows refused")


if __name__ == "__main__":
    main()
