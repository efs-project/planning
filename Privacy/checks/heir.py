"""Offline export comparison. Fictional data and simulated trust, no EFS implementation."""
import hashlib
import io
import json
import os
from pathlib import Path
from subprocess import check_output
from tempfile import TemporaryDirectory
import time
import wave
import zipfile


def require(value):
    if not value:
        raise ValueError("unexpected disclosure control result")


def pulse(frame):
    # Match Archivist's one-second 8 kHz mono fixture with one synthetic sample.
    pcm = bytearray(16000)
    pcm[frame * 2 + 1] = 16
    raw = io.BytesIO()
    with wave.open(raw, "wb") as writer:
        writer.setparams((1, 2, 8000, 0, "NONE", "not compressed"))
        writer.writeframes(pcm)
    return raw.getvalue()


def digest(data):
    return hashlib.sha256(data).hexdigest()


A = "recording.wav"
B = "sibling-letter.txt"
letter = b"unselected synthetic letter"
chosen = pulse(1600)
substitute = pulse(1601)
early = (2026, 12, 1, 12, 0, 0)
late = (2026, 12, 2, 12, 0, 0)
entry = "gift/" + A


def set_time(path, when):
    stamp = time.mktime(when + (0, 0, -1))
    os.utime(path, (stamp, stamp))


def export(folder, keep_folder_time):
    # Explicit allowlist. The heir never gets the source directory or any other files.
    output = io.BytesIO()
    with zipfile.ZipFile(output, "w", compression=zipfile.ZIP_STORED) as bundle:
        if keep_folder_time:
            bundle.write(folder, "gift/")
        else:
            bundle.writestr(zipfile.ZipInfo("gift/", early), b"")
        bundle.writestr(zipfile.ZipInfo(entry, early), (folder / A).read_bytes())
    return output.getvalue()


def selection(folder, full):
    # Simulated independent channel. This is not authentication or a proposed format.
    items = sorted(folder.iterdir()) if full else [folder / A]
    return json.dumps({"choice": A, "items": {p.name: digest(p.read_bytes()) for p in items}},
                      sort_keys=True).encode()


def make_case(has_letter, when):
    with TemporaryDirectory() as tmp:
        folder = Path(tmp)
        (folder / A).write_bytes(chosen)
        if has_letter:
            (folder / B).write_bytes(letter)
        # Set the source times explicitly, so a harmless directory touch can match an addition.
        set_time(folder / A, early)
        set_time(folder, when)
        return (export(folder, False), export(folder, True),
                selection(folder, False), selection(folder, True))


def read(bundle):
    # The reader gets only the export bytes. Check the entire entry list.
    with zipfile.ZipFile(io.BytesIO(bundle)) as archive:
        require(archive.namelist() == ["gift/", entry])
        require(archive.testzip() is None)
        require(archive.read("gift/") == b"")
        require(archive.read(entry) == chosen)
        require(not archive.comment and not any(i.extra or i.comment for i in archive.infolist()))
        return archive.getinfo("gift/").date_time


def second_reader(bundle):
    # Clean directory after deletion of the input folder. The file has a neutral outer name.
    with TemporaryDirectory() as tmp:
        path = Path(tmp) / "gift.zip"
        path.write_bytes(bundle)
        listing = check_output(["unzip", "-Z", "-1", str(path)]).decode().splitlines()
        require(listing == ["gift/", entry])
        require(check_output(["unzip", "-p", str(path)]) == chosen)


def verdict(raw, independent):
    if independent is None:
        return "unverified"
    manifest = json.loads(independent)
    if manifest["choice"] == A and digest(raw) == manifest["items"][A]:
        return "matches"
    return "different"


# Vary the directory time independently of the letter. No wall clock enters the ZIP.
conditions = [(False, early), (True, late), (False, late), (True, early)]
cases = [make_case(*c) for c in conditions]
require(cases == [make_case(*c) for c in conditions])
absent, present, touched, held = cases
for plain, preserved, single, catalog in cases:
    second_reader(plain)
    second_reader(preserved)
    require(read(plain) == early)
    require(read(preserved) in (early, late))
    for proof in (single, catalog):
        require(verdict(chosen, proof) == "matches")
        require(verdict(substitute, proof) == "different")
    require(verdict(chosen, None) == verdict(substitute, None) == "unverified")
    require(B.encode() not in plain + preserved + single)
    require(letter not in plain + preserved + single + catalog)
    require(digest(letter).encode() not in plain + preserved + single)
    require(len(chosen) == len(substitute) == 16044)
require(absent[0] == present[0] == touched[0] == held[0])
require(absent[2] == present[2] == touched[2] == held[2])
require(read(absent[1]) == early and read(present[1]) == late)
require(absent[1] == held[1] and present[1] == touched[1])
require(absent[1] != present[1] and len(absent[1]) == len(present[1]))
require(absent[3] == touched[3] and present[3] == held[3] and absent[3] != present[3])
require(set(json.loads(present[3])["items"]) == {A, B})
require(json.loads(present[3])["items"][B] == digest(letter))
require(set(json.loads(present[2])["items"]) == {A})
print("4 cases twice, Python zipfile and unzip: one chosen recording, no sibling body in any ZIP")
print("Fresh ZIP and single selection: identical across all four cases")
print("Copied folder time: different bytes, same length, same as an unrelated touch")
print("Full catalog: sibling name and digest visible when present, even with the fresh ZIP")
print("Both selections match the chosen recording and reject the other take")
print("No independent selection: both unverified")
