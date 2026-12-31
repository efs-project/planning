// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// A disposable counterfactual. No registry, migration, signatures, controller or live writes.
import {Test} from "forge-std/Test.sol";
import {MiniLaw} from "./NoteTrial.t.sol";
import {AcceptContext} from "../../src/interfaces/IAcceptor.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";

library Sample {
    function key(bytes memory law) internal pure returns (bytes32) {
        return keccak256(abi.encode(keccak256("lab/definition/v0"), keccak256(law)));
    }

    function laws() internal pure returns (bytes memory tag, bytes memory n2, bytes memory n3) {
        tag = abi.encodePacked(hex"4e010108", "tag name", hex"01");
        n2 = abi.encodePacked(hex"4e010109", "note text", hex"01020b", "class label", hex"02");
        n3 = abi.encodePacked(
            n2,
            hex"0310",
            "previous edition",
            hex"0402",
            key(n2),
            bytes32(0),
            hex"040c",
            "ordered tags",
            hex"0501",
            key(tag)
        );
    }
}

// Portable native keys used directly. The public accept() inherited from MiniLaw is a view.
// Only put() can create data. Repeating a put checks the law again and reuses storage.
contract Book is MiniLaw {
    struct Entry {
        bytes32 t;
        uint64 first;
        bytes body;
    }
    uint64 public count;
    mapping(bytes32 => bytes) public definitions;
    mapping(bytes32 => Entry) private rows;

    function recordHeader(bytes32 id)
        external
        view
        returns (bytes32, uint64, uint32, uint64, uint8)
    {
        Entry storage e = rows[id];
        return (e.t, e.first, uint32(e.body.length), 0, 0);
    }

    function read(bytes32 id) external view returns (bytes32, bytes memory) {
        return (rows[id].t, rows[id].body);
    }

    function put(bytes calldata law, bytes calldata body) external returns (bytes32 id) {
        AcceptContext memory ctx;
        ctx.typeId = Sample.key(law);
        ctx.ledger = address(this);
        ctx.admission = count + 1;
        _check(ctx, body, law, 0);
        id = EfsFiles.recordId(ctx.typeId, body);
        if (rows[id].first == 0) {
            if (definitions[ctx.typeId].length == 0) definitions[ctx.typeId] = law;
            rows[id] = Entry(ctx.typeId, ++count, body);
        }
    }
}

// One deliberately narrow, immutable transition policy. A revision is an optimistic
// lock. The parent and metadata checks prevent an up-to-date but lossy replacement.
contract TextCorrections {
    Book public immutable book;
    bytes32 public immutable base;
    bytes32 public immutable next;
    bytes32 public immutable policy;

    struct Head {
        uint256 revision;
        bytes32 last;
        bool released;
    }
    mapping(bytes32 => Head) public heads;

    constructor(Book b) {
        book = b;
        (, bytes memory n2, bytes memory n3) = Sample.laws();
        base = Sample.key(n2);
        next = Sample.key(n3);
        policy = keccak256(abi.encode(keccak256("lab/text-correction/v0"), base, next));
    }

    function position(address who, bytes32 root) public view returns (bytes32) {
        return keccak256(abi.encode(policy, who, root));
    }

    // Only applied to bodies checked against the two exact definitions above.
    function _parts(bytes memory b, bool tagged)
        private
        pure
        returns (bytes32 cls, bytes32 parent, bytes32 tags)
    {
        uint256 i = 2 + uint256(uint8(b[0])) * 256 + uint8(b[1]);
        uint256 start = i;
        if (b[i++] == 0x01) i += 2 + uint256(uint8(b[i])) * 256 + uint8(b[i + 1]);
        assembly ("memory-safe") { cls := keccak256(add(add(b, 32), start), sub(i, start)) }
        if (tagged) {
            require(b[i++] == 0x01, "missing parent");
            assembly ("memory-safe") { parent := mload(add(add(b, 32), i)) }
            i += 32;
            assembly ("memory-safe") { tags := keccak256(add(add(b, 32), i), sub(mload(b), i)) }
        }
    }

    function set(bytes32 root, uint256 expected, bytes32 id) public {
        Head storage h = heads[position(msg.sender, root)];
        require(h.revision == expected, "stale");
        (bytes32 t, bytes memory body) = book.read(id);
        if (expected == 0) {
            require(t == base && id == root, "root");
        } else {
            require(t == next, "edition");
            (bytes32 cls, bytes32 parent, bytes32 tags) = _parts(body, true);
            require(parent == h.last, "wrong parent");
            (bytes32 old, bytes memory beforeBody) = book.read(parent);
            (bytes32 prior,, bytes32 priorTags) = _parts(beforeBody, old == next);
            require(cls == prior, "class");
            if (old == next) require(tags == priorTags, "tags");
        }
        h.last = id;
        h.released = false;
        ++h.revision;
    }

    function change(bytes32 root, uint256 expected, bytes calldata law, bytes calldata body)
        external
    {
        set(root, expected, book.put(law, body));
    }

    function release(bytes32 root, uint256 expected) external {
        Head storage h = heads[position(msg.sender, root)];
        require(h.revision == expected && expected > 0 && !h.released, "release");
        h.released = true;
        ++h.revision;
    }
}

// A separate contract consumes a checked relationship. Its only claim is equality
// of two named fields, never "equivalent editions" or "this newer record is Note/2".
contract Excerpt {
    Book public immutable book;
    bytes32 public immutable base;
    bytes32 public immutable next;

    constructor(Book b) {
        book = b;
        (, bytes memory two, bytes memory three) = Sample.laws();
        base = Sample.key(two);
        next = Sample.key(three);
    }

    function exact(bytes32 id) public view returns (bytes memory value) {
        (bytes32 t, bytes memory body) = book.read(id);
        require(t == base, "exact only");
        return body;
    }

    function textAndClass(bytes32 source, bytes32 proposed) external view returns (bytes memory) {
        (bytes32 t, bytes memory full) = book.read(source);
        require(t == next, "unsupported source");
        bytes memory value = exact(proposed);
        // Note/2 is a complete self-delimiting prefix under this exact Note/3 law.
        require(value.length < full.length, "length");
        for (uint256 i; i < value.length; ++i) {
            require(value[i] == full[i], "changed excerpt");
        }
        return value;
    }
}

contract NativeTrial is Test {
    Book a;
    Book b;
    TextCorrections choice;
    bytes tag;
    bytes two;
    bytes three;
    bytes32 root;
    bytes32 label;
    bytes32 current;
    bytes32 position;
    address editor = address(0xAA);

    function _draft(bytes32 parent) internal view returns (bytes memory) {
        return abi.encodePacked(hex"0001420100015801", parent, hex"0001", label);
    }

    function setUp() public {
        a = new Book();
        b = new Book();
        choice = new TextCorrections(a);
        (tag, two, three) = Sample.laws();
        root = a.put(two, hex"00014101000158");
        label = a.put(tag, hex"000161");
        current = a.put(three, _draft(root));
        position = choice.position(editor, root);
    }

    function _export(bytes memory law, bytes32 id) internal {
        (bytes32 t, uint64 n,,,) = a.recordHeader(id);
        (, bytes memory body) = a.read(id);
        assertEq(a.definitions(t), law);
        emit log_string(string.concat("L ", vm.toString(law)));
        emit log_string(string.concat(
                "R ", vm.toString(uint256(n)), " ", vm.toString(t), " ", vm.toString(body)
            ));
        emit log_string(string.concat("I ", vm.toString(id)));
    }

    function test_native_export() public {
        _export(two, root);
        _export(tag, label);
        _export(three, current);
        // Different writer, arrival order and instance. All actual keys are unchanged.
        vm.startPrank(editor);
        vm.expectRevert();
        b.put(three, _draft(root));
        assertEq(b.put(tag, hex"000161"), label);
        assertEq(b.put(two, hex"00014101000158"), root);
        assertEq(b.put(three, _draft(root)), current);
        assertEq(b.put(three, _draft(root)), current);
        vm.stopPrank();
        (bytes32 t, bytes memory body) = b.read(current);
        assertEq(b.count(), 3);
        assertEq(body, _draft(root));
        assertEq(b.definitions(t), three);
        assertEq(t, choice.next());
    }

    function _state(uint256 revision, bytes32 prior, bool released) internal view {
        (uint256 n, bytes32 id, bool off) = choice.heads(position);
        assertEq(n, revision);
        assertEq(id, prior);
        assertEq(off, released);
    }

    function test_native_new_and_old_clients() public {
        bytes32 alternate = a.put(two, hex"00014301000158");
        vm.startPrank(editor);
        choice.set(root, 0, root);
        choice.set(root, 1, current);
        vm.expectRevert(bytes("stale"));
        choice.set(root, 1, alternate);
        vm.expectRevert(bytes("edition"));
        choice.set(root, 2, alternate);
        vm.expectRevert(bytes("wrong parent"));
        choice.set(root, 2, current);
        _state(2, current, false);
        uint64 total = a.count();
        bytes memory drop = abi.encodePacked(hex"0001440001", current, hex"0001", label);
        vm.expectRevert(bytes("class"));
        choice.change(root, 2, three, drop);
        vm.expectRevert(bytes("tags"));
        choice.change(root, 2, three, abi.encodePacked(hex"0001440100015801", current, hex"0000"));
        assertEq(a.count(), total);
        _state(2, current, false);
        choice.release(root, 2);
        vm.expectRevert(bytes("edition"));
        choice.set(root, 3, alternate);
        _state(3, current, true);
        bytes memory valid = _draft(current);
        valid[2] = 0x44;
        choice.change(root, 3, three, valid);
        bytes32 id = EfsFiles.recordId(choice.next(), valid);
        _state(4, id, false);
        vm.stopPrank();
        choice.set(root, 0, root);
        _state(4, id, false);
    }

    function test_native_consumer_checks_exact_projection() public {
        Excerpt consumer = new Excerpt(a);
        vm.expectRevert(bytes("exact only"));
        consumer.exact(current);
        bytes memory prefix = hex"00014201000158";
        vm.prank(editor);
        bytes32 proposed = a.put(two, prefix);
        assertEq(consumer.textAndClass(current, proposed), prefix);
        assertEq(consumer.exact(proposed), prefix);

        bytes32 substituted = a.put(two, hex"00014200");
        vm.expectRevert(bytes("changed excerpt"));
        consumer.textAndClass(current, substituted);
        bytes memory unknown = abi.encodePacked(three, hex"0507", "retract", hex"0301");
        bytes32 samePrefix = a.put(unknown, bytes.concat(_draft(root), hex"01"));
        vm.expectRevert(bytes("unsupported source"));
        consumer.textAndClass(samePrefix, proposed);
        assertEq(consumer.exact(proposed), prefix);
    }

    function test_native_offline_forks_without_translation() public {
        string memory data = vm.readFile("test/vectors/archive-note-lab.json");
        bytes[] memory laws = vm.parseJsonBytesArray(data, ".laws");
        bytes[] memory bodies = vm.parseJsonBytesArray(data, ".bodies");
        bytes32[] memory types = vm.parseJsonBytes32Array(data, ".types");
        bytes32[] memory ids = vm.parseJsonBytes32Array(data, ".ids");
        assertEq(ids.length, 11);
        Book fresh = new Book();
        for (uint256 i; i < ids.length; ++i) {
            vm.prank(i % 2 == 0 ? editor : address(0xbb));
            assertEq(fresh.put(laws[i], bodies[i]), ids[i]);
            (bytes32 t, bytes memory body) = fresh.read(ids[i]);
            assertEq(t, types[i]);
            assertEq(body, bodies[i]);
            assertEq(fresh.definitions(types[i]), laws[i]);
        }
        assertEq(fresh.count(), 11);
        assertEq(types[9], types[10]);
        assertEq(types[1], choice.base());
        assertTrue(types[7] != choice.next()); // This version also allows a Note/1 parent.
        // A syntactically sound sibling still fails as a parent under the narrower law.
        bytes memory illegal = abi.encodePacked(hex"0001410001", ids[2], hex"0000");
        vm.expectRevert();
        fresh.put(laws[7], illegal);
        assertEq(fresh.count(), 11);
    }

    function test_native_tag_order() public {
        bytes32 other = a.put(tag, hex"000162");
        bytes memory head = hex"0001420100015801";
        bytes memory first = abi.encodePacked(head, root, hex"0002", label, other);
        bytes32 selected = a.put(three, first);
        bytes memory swapped = abi.encodePacked(head, selected, hex"0002", other, label);
        bytes memory original = abi.encodePacked(head, selected, hex"0002", label, other);
        vm.startPrank(editor);
        choice.set(root, 0, root);
        choice.set(root, 1, selected);
        vm.expectRevert(bytes("tags"));
        choice.change(root, 2, three, swapped);
        _state(2, selected, false);
        choice.change(root, 2, three, original);
        _state(3, EfsFiles.recordId(choice.next(), original), false);
        vm.stopPrank();
    }
}
