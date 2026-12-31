"""Three information-loss controls. No SDK, ledger, graph engine or crypto required."""
from itertools import product
from collections import Counter


def check(condition):
    if not condition:
        raise ValueError("unexpected result")


# Same edition slot, alternate possible histories. Project literal triples,
# ignoring any separate commitment to the ordered source.
def projection(sequence, mode):
    if mode == "target":
        return frozenset(("edition", "uses", target) for target in sequence)
    if mode == "multiplicity":
        return frozenset(Counter(sequence).items())
    if mode == "position":
        return frozenset(("edition", "uses", i, t) for i, t in enumerate(sequence))
    raise ValueError(mode)


histories = list(product("XY", repeat=3))
for mode, expected in [("target", 3), ("multiplicity", 4), ("position", 8)]:
    classes = {projection(h, mode) for h in histories}
    check(len(classes) == expected)
    print("Eight possible sequences,", mode, "distinguishes", len(classes))
check(projection("XXY", "target") == projection("XYX", "target"))
check(projection("XXY", "multiplicity") == projection("XYX", "multiplicity"))
check(projection("XXY", "position") != projection("XYX", "position"))

# Identical target index, different membership. A role is meaningful only
# under the declared relation. These are hypothetical facts, no EFS encoding.
facts = [("declaresMember", "X", "details"), ("opaque", "X", "details")]
for kind, role, target in facts:
    hits = int(target == "X")
    membership = int(kind == "declaresMember" and role == "X")
    check(hits == 0 and membership == int(kind == "declaresMember"))
    print(kind, "target hits", hits, "memberships", membership)

# Grant G already valid. Stop G and request arrive at the same wall-clock time.
# This models requests, without an admission receipt. A later fresh grant
# associated with the same key does not authorize an old request for G.
histories = [("request G", "stop G", "grant H"), ("stop G", "request G", "grant H")]
results = []
for history in histories:
    grants = {"G"}
    for event in history:
        if event == "request G":
            valid = "G" in grants
        elif event == "stop G":
            grants.remove("G")
        elif event == "grant H":
            grants.add("H")
    check(grants == {"H"})
    results.append(valid)
    print(" / ".join(history), "final grant H, request in scope", valid)
check(results == [True, False] and set(histories[0]) == set(histories[1]))
