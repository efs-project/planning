// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {Test} from "forge-std/Test.sol";
import {Book} from "./NativeTrial.t.sol";
import {Independent} from "./Independent.sol";

// Disposable law-only comparison. The two stores share neither state nor validation code.
contract Differential is Test {
    Book private book;
    Independent private reader;

    struct Cases {
        bytes[] laws;
        bytes[] bodies;
        bytes32[] kinds;
        bytes32[] ids;
    }

    struct Counts {
        uint256 yes;
        uint256 no;
    }

    error DifferentResults(bytes law, bytes body, bool bookAccepted, bool readerAccepted);

    function setUp() public {
        book = new Book();
        reader = new Independent();
    }

    function _offline() private view returns (Cases memory f) {
        string memory data = vm.readFile("test/vectors/archive-note-lab.json");
        f.laws = vm.parseJsonBytesArray(data, ".laws");
        f.bodies = vm.parseJsonBytesArray(data, ".bodies");
        f.kinds = vm.parseJsonBytes32Array(data, ".types");
        f.ids = vm.parseJsonBytes32Array(data, ".ids");
        assertEq(f.laws.length, 11);
        assertEq(f.bodies.length, 11);
        assertEq(f.kinds.length, 11);
        assertEq(f.ids.length, 11);
    }

    function _kind(bytes memory law) private pure returns (bytes32) {
        return keccak256(abi.encodePacked(keccak256("lab/definition/v0"), keccak256(law)));
    }

    function _id(bytes32 kind, bytes memory body) private pure returns (bytes32) {
        return keccak256(abi.encodePacked(keccak256("efs/record/1"), kind, keccak256(body)));
    }

    function _stored(bytes32 id, bytes32 kind, bytes memory law, bytes memory body, uint256 first)
        private
        view
    {
        (bytes32 headerType, uint64 ordinal,,,) = book.recordHeader(id);
        (bytes32 storedType, bytes memory storedBody) = book.read(id);
        assertEq(headerType, kind);
        assertEq(ordinal, first);
        assertEq(storedType, kind);
        assertEq(reader.typeOf(id), kind);
        assertEq(storedBody, body);
        assertEq(book.definitions(kind), law);
    }

    function _seed(bytes memory law, bytes memory body) private returns (bytes32 id) {
        bytes32 kind = _kind(law);
        id = _id(kind, body);
        uint256 first = book.count() + 1;
        assertEq(book.put(law, body), id);
        assertEq(reader.put(law, body), id);
        assertEq(book.count(), first);
        _stored(id, kind, law, body, first);
    }

    function _original(Cases memory f, uint256 i) private {
        assertEq(_kind(f.laws[i]), f.kinds[i]);
        assertEq(_seed(f.laws[i], f.bodies[i]), f.ids[i]);
        assertEq(book.count(), i + 1);
    }

    function test_diff_offline() public {
        Cases memory f = _offline();
        for (uint256 i; i < f.ids.length; ++i) {
            _original(f, i);
        }
        assertEq(book.count(), 11);
        // Verify the retained state after the fork and the two separate single-parent edits.
        for (uint256 i; i < f.ids.length; ++i) {
            _stored(f.ids[i], f.kinds[i], f.laws[i], f.bodies[i], i + 1);
        }
    }

    // Every probe starts from the same prefix as the corresponding first admission.
    // Store a tally only in memory, so restoring EVM state does not change it.
    function _probe(Counts memory tally, bytes memory law, bytes memory body)
        private
        returns (bool)
    {
        bytes32 kind = _kind(law);
        bytes32 id = _id(kind, body);
        uint256 prior = book.count();
        (, uint64 already,,,) = book.recordHeader(id);
        assertEq(already, 0, "candidate duplicates a seed");
        assertEq(reader.typeOf(id), bytes32(0));
        uint256 snap = vm.snapshotState();
        (bool a, bytes memory left) = address(book).call(abi.encodeCall(Book.put, (law, body)));
        (bool b, bytes memory right) =
            address(reader).call(abi.encodeCall(Independent.put, (law, body)));
        if (a != b) revert DifferentResults(law, body, a, b);
        if (a) {
            assertEq(abi.decode(left, (bytes32)), id);
            assertEq(abi.decode(right, (bytes32)), id);
            assertEq(book.count(), prior + 1);
            _stored(id, kind, law, body, prior + 1);
            ++tally.yes;
        } else {
            // Book may revert without a message. The independent reader owes a reason.
            assertTrue(right.length >= 4 && bytes4(right) == bytes4(keccak256("Error(string)")));
            assertEq(book.count(), prior);
            assertEq(reader.typeOf(id), bytes32(0));
            ++tally.no;
        }
        assertTrue(vm.revertToStateAndDelete(snap));
        assertEq(book.count(), prior);
        assertEq(reader.typeOf(id), bytes32(0));
        return a;
    }

    function _report(Counts memory tally, uint256 total) private {
        emit log_named_uint("joint accepts with verified keys", tally.yes);
        emit log_named_uint("joint refusals", tally.no);
        assertEq(tally.yes + tally.no, total);
        assertGt(tally.yes, 0);
        assertGt(tally.no, 0);
    }

    // Flip bit zero of each byte separately, restoring it before the next position.
    // Include unused alternatives, repeated target occurrences, text, lengths and flags.
    function _flipEach(bool changeLaw, uint256 expected) private {
        Cases memory f = _offline();
        Counts memory tally;
        for (uint256 i; i < f.ids.length; ++i) {
            bytes memory buf = changeLaw ? f.laws[i] : f.bodies[i];
            for (uint256 j; j < buf.length; ++j) {
                buf[j] ^= 0x01;
                _probe(tally, f.laws[i], f.bodies[i]);
                buf[j] ^= 0x01;
            }
            _original(f, i);
        }
        _report(tally, expected);
    }

    function test_diff_law_bytes() public {
        _flipEach(true, 1203);
    }

    function test_diff_body_bytes() public {
        _flipEach(false, 638);
    }

    function test_diff_text_and_grammar() public {
        Counts memory tally;
        bytes memory required = hex"4e0101017801";
        bytes memory optional = hex"4e0101017802";
        bytes memory bounded = hex"4e01010178033c";
        assertTrue(_probe(tally, required, hex"000100")); // NUL is a scalar
        assertTrue(_probe(tally, required, hex"0003efbbbf")); // initial BOM
        assertTrue(_probe(tally, required, hex"0004f48fbfbf")); // U+10FFFF
        assertTrue(_probe(tally, required, hex"0005c280ed9fbf"));
        assertTrue(_probe(tally, optional, hex"00"));
        assertTrue(_probe(tally, optional, hex"010000"));
        assertTrue(_probe(tally, bounded, hex"00"));
        assertTrue(_probe(tally, bounded, hex"3c"));
        assertFalse(_probe(tally, bounded, hex"3d"));
        assertFalse(_probe(tally, optional, hex"02"));
        assertFalse(_probe(tally, optional, hex"000000"));
        assertFalse(_probe(tally, required, hex"0000"));
        assertFalse(_probe(tally, required, hex"0001"));
        assertFalse(_probe(tally, required, hex"0002c080"));
        assertFalse(_probe(tally, required, hex"0003e09fbf"));
        assertFalse(_probe(tally, required, hex"0003eda080"));
        assertFalse(_probe(tally, required, hex"0004f08fbfbf"));
        assertFalse(_probe(tally, required, hex"0004f4908080"));
        assertFalse(_probe(tally, required, hex"0002c241"));
        assertFalse(_probe(tally, required, hex"0002efbb"));
        assertFalse(_probe(tally, hex"", hex""));
        assertFalse(_probe(tally, hex"4e01", hex""));
        assertFalse(_probe(tally, hex"4e0100017802", hex"00"));
        assertFalse(_probe(tally, hex"4e01010002", hex"00"));
        assertFalse(_probe(tally, hex"4e0101017f02", hex"00"));
        assertFalse(_probe(tally, hex"4e0101017806", hex"00"));
        assertFalse(_probe(tally, hex"4e010101780201017902", hex"0000"));
        _report(tally, 27);
        assertEq(tally.yes, 8);
    }

    function test_diff_selected_and_unselected_alternatives() public {
        Counts memory tally;
        bytes memory tag = hex"4e0101017401";
        bytes32 t = _kind(tag);
        bytes32 first = _seed(tag, hex"000161");
        bytes32 second = _seed(tag, hex"000162");
        bytes32 unknown = keccak256("uninstalled");
        bytes32 self = bytes32(0);
        bytes memory law = abi.encodePacked(hex"4e010101700402", unknown, self, hex"0201740501", t);
        bytes memory rootBody = hex"000000"; // no parent, zero tags
        bytes memory yes = hex"01";
        bytes32 root = _id(_kind(law), rootBody);
        bytes memory child = abi.encodePacked(yes, root, hex"0003", first, second, first);
        assertFalse(_probe(tally, law, child)); // parent bytes known, admission absent
        assertEq(_seed(law, rootBody), root);
        assertTrue(_probe(tally, law, child));
        bytes memory reordered = abi.encodePacked(yes, root, hex"0003", first, first, second);
        assertTrue(_probe(tally, law, reordered));
        assertTrue(_id(_kind(law), child) != _id(_kind(law), reordered));
        assertFalse(_probe(tally, law, abi.encodePacked(yes, first, hex"0000")));
        assertFalse(_probe(tally, law, abi.encodePacked(hex"000001", root)));
        assertFalse(_probe(tally, law, abi.encodePacked(hex"000001", bytes32(0))));
        assertFalse(_probe(tally, law, abi.encodePacked(hex"000002", first)));
        assertFalse(_probe(tally, hex"4e010101700400", hex"00"));
        assertFalse(_probe(tally, abi.encodePacked(hex"4e010101700402", t, t), hex"00"));
        assertFalse(_probe(tally, abi.encodePacked(hex"4e010101700502", self, self), hex"0000"));
        assertFalse(_probe(tally, abi.encodePacked(hex"4e010101700402", t), hex"00"));
        bytes memory different =
            abi.encodePacked(hex"4e010101700402", self, unknown, hex"0201740501", t);
        assertTrue(_kind(different) != _kind(law));
        assertTrue(_probe(tally, different, rootBody)); // raw alternatives in declared order
        assertFalse(_probe(tally, different, child)); // Self now denotes a different exact Type
        _report(tally, 13);
        assertEq(tally.yes, 3);
    }

    function test_diff_repeat_put_is_not_another_first_admission() public {
        bytes memory law = hex"4e0101017802";
        bytes memory body = hex"00";
        bytes32 id = _seed(law, body);
        _seed(law, hex"010000"); // same Type, different body
        assertEq(book.put(law, body), id);
        vm.expectRevert(bytes("duplicate first admission"));
        reader.put(law, body);
        assertEq(book.count(), 2);
        _stored(id, _kind(law), law, body, 1);
    }
}
