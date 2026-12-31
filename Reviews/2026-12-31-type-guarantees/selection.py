"""Policy exercise on synthetic, prechecked observations. No SDK, proof or RPC."""
from typing import NamedTuple

# One fixed question about current selections. It requires no proof of issuance.
ORDER = ("Alice", "Bob")
AT = "Realm-R/branch-B/checkpoint-H"
QUESTION = ("CurrentReview", "Chess", "ReviewRole", "Review/1", 4)


class Head(NamedTuple):
    state: str
    revision: int
    head_admission: int
    target: str = ""
    basis: str = AT


class Record(NamedTuple):
    key: str
    thing: str
    stars: int
    exact_type: str = "Review/1"
    basis: str = AT


def qualify(head, records):
    if head is None:
        return "HEAD_UNKNOWN"
    if head.basis != AT:
        raise ValueError("different head basis")
    if head.state in ("RELEASED", "UNSET", "MASKED"):
        return head.state
    if head.state != "BOUND":
        raise ValueError("unsupported head")
    record = records.get(head.target)
    if record is None:
        return "TARGET_UNKNOWN"
    if record.basis != AT or record.key != head.target:
        raise ValueError("different target basis or key")
    _, subject, _, exact_type, minimum = QUESTION
    if record.exact_type != exact_type or record.thing != subject:
        return "MISMATCH"
    return "HIGH" if record.stars >= minimum else "LOW"


def decide(policy, heads, records):
    # Compute coverage of the entire requested roster, even after a decisive row.
    rows = [(p, heads.get(p), qualify(heads.get(p), records)) for p in ORDER]
    gaps = [(p, result) for p, _, result in rows if result.endswith("_UNKNOWN")]
    answer, who = "NO", None
    if policy == "FIRST":
        for p, _, result in rows:
            if result in ("UNSET", "RELEASED"):
                continue
            who = p  # Decides or blocks the walk.
            if result.endswith("_UNKNOWN"):
                answer = "UNKNOWN"
            elif result == "HIGH":
                answer = "YES"
            break
    elif policy == "ANY":
        who = next((p for p, _, result in rows if result == "HIGH"), None)
        if who:
            answer = "YES"
        elif gaps:
            answer = "UNKNOWN"
    else:
        raise ValueError("unsupported policy")
    return dict(basis=AT, question=QUESTION, policy=policy, order=ORDER,
                decision=answer, principal=who, rows=rows, unresolved=gaps,
                coverage="PARTIAL" if gaps else "COMPLETE")


if __name__ == "__main__":
    records = {"five": Record("five", "Chess", 5), "low": Record("low", "Chess", 2),
               "go": Record("go", "Go", 5), "other": Record("other", "Chess", 5, "Other")}
    bob = Head("BOUND", 1, 8, "five")
    alice = Head("BOUND", 2, 12, "missing")
    scenarios = [
        # Alice, Bob, Alice's reason, FIRST result and principal, ANY result and witness
        (alice, bob, "TARGET_UNKNOWN", "UNKNOWN", "Alice", "YES", "Bob"),
        (None, bob, "HEAD_UNKNOWN", "UNKNOWN", "Alice", "YES", "Bob"),
        (Head("UNSET", 0, 0), bob, "UNSET", "YES", "Bob", "YES", "Bob"),
        (Head("RELEASED", 3, 13), bob, "RELEASED", "YES", "Bob", "YES", "Bob"),
        (Head("MASKED", 3, 13), bob, "MASKED", "NO", "Alice", "YES", "Bob"),
        (alice._replace(target="go"), bob, "MISMATCH", "NO", "Alice", "YES", "Bob"),
        (alice._replace(target="other"), bob, "MISMATCH", "NO", "Alice", "YES", "Bob"),
        (alice._replace(target="low"), bob, "LOW", "NO", "Alice", "YES", "Bob"),
        (alice, bob._replace(target="low"), "TARGET_UNKNOWN", "UNKNOWN", "Alice", "UNKNOWN", None),
        (alice._replace(target="go"), bob._replace(target="low"), "MISMATCH", "NO", "Alice", "NO", None),
        (alice._replace(target="five"), None, "HIGH", "YES", "Alice", "YES", "Alice"),
    ]
    for a, b, reason, first, f, any_result, w in scenarios:
        heads = {"Alice": a, "Bob": b}
        for mode, decision, who in (("FIRST", first, f), ("ANY", any_result, w)):
            reply = decide(mode, heads, records)
            assert reply["rows"][0] == ("Alice", a, reason)
            assert (reply["decision"], reply["principal"]) == (decision, who)
            expected = [("Alice", reason)] if reason.endswith("_UNKNOWN") else []
            if b is None:
                expected.append(("Bob", "HEAD_UNKNOWN"))
            assert reply["unresolved"] == expected
            assert reply["coverage"] == ("PARTIAL" if expected else "COMPLETE")
    for h, r in [(bob._replace(basis="later"), records["five"]),
                 (bob, records["five"]._replace(basis="earlier")), (bob, records["go"])]:
        try:
            decide("ANY", {"Bob": h}, {"five": r})
        except ValueError:
            continue
        raise AssertionError("accepted a mixed checkpoint or substituted key")
    print(f"{len(scenarios)} scenarios under two policies and 3 refused joins passed")
