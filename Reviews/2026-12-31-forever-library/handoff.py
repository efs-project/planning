"""Four tiny BagIt 1.0 fixtures. Fixed filenames only. No external inputs or EFS format."""
from hashlib import sha256
from pathlib import Path
from tempfile import TemporaryDirectory


def digest(data):
    return sha256(data).hexdigest()


declaration = b"BagIt-Version: 1.0\nTag-File-Character-Encoding: UTF-8\n"
law = b"Vertical rise in whole centimetres. Read all four bytes as unsigned big endian.\n"
alternate = law.replace(b"centimetres", b"metres")
body = bytes.fromhex("00000064")


def edition(rule):
    return ("body " + digest(body) + "\nrule " + digest(rule) + "\n").encode("ascii")


# Trust input supplied separately to the reader. No claims of real authentication.
cited = digest(edition(law))


def write_bag(root, rule, selected):
    (root / "data").mkdir()
    (root / "bagit.txt").write_bytes(declaration)
    payload = {"data/body": body, "data/edition": edition(selected)}
    if rule is not None:
        payload["data/rule"] = rule
    manifest = ""
    for name, data in payload.items():
        (root / name).write_bytes(data)
        manifest += digest(data) + "  " + name + "\n"
    (root / "manifest-sha256.txt").write_bytes(manifest.encode("ascii"))


def inspect(root, anchor):
    # Check this fixture's entire flat payload and exact declaration.
    # This is deliberately not a general BagIt validator.
    names = {"data/" + path.name for path in (root / "data").iterdir()}
    entries = (root / "manifest-sha256.txt").read_bytes().splitlines()
    if (root / "bagit.txt").read_bytes() != declaration or not entries:
        return "declaration or manifest failed"
    for entry in entries:
        expected, name = entry.decode("ascii").split("  ")
        if name not in names or digest((root / name).read_bytes()) != expected:
            return "manifest failed"
        names.remove(name)
    if names:
        return "manifest incomplete"
    exact = (root / "data/edition").read_bytes()
    if digest(exact) != anchor:
        return "manifest OK, different edition"
    requirements = dict(line.split() for line in exact.decode("ascii").splitlines())
    for item in ["body", "rule"]:
        path = root / "data" / item
        if not path.exists():
            return "manifest OK, edition OK, missing " + item
        if digest(path.read_bytes()) != requirements[item]:
            return "manifest OK, edition OK, wrong " + item
    return "manifest OK, edition OK, body and rule match"


print("Trusted edition SHA-256", cited)
for name, rule, selected, result in [
    ("intact", law, law, "body and rule match"),
    ("omitted", None, law, "missing rule"),
    ("substituted", alternate, law, "wrong rule"),
    ("reselected", alternate, alternate, "different edition"),
]:
    with TemporaryDirectory() as directory:
        base = Path(directory)
        write_bag(base, rule, selected)
        outcome = inspect(base, cited)
        if not (outcome.startswith("manifest OK, ") and outcome.endswith(result)):
            raise ValueError(outcome)
        print(name, outcome)
        (base / "data/body").write_bytes(b"changed")
        if inspect(base, cited) != "manifest failed":
            raise ValueError("changed payload was accepted")
print("All four post-packaging body changes refused at the manifest.")
