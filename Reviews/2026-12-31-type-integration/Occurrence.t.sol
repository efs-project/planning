// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// Test only. Copy beside NoteTrial.t.sol. Project the exact admitted Note/3 fixture,
// without calling MiniLaw or inferring edges from the generic posting lists.
import {NoteTrial} from "./NoteTrial.t.sol";
import {Action} from "../../src/interfaces/Actions.sol";
import {Status} from "../../src/interfaces/Results.sol";
import {RecordHeader, AdmissionRow} from "../../src/interfaces/Views.sol";
import {E_REJECTED} from "../../src/interfaces/Errors.sol";
import {EfsNative} from "../../src/lib/EfsNative.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {FilesTypes} from "../../src/profiles/FilesTypes.sol";

contract Occurrence is NoteTrial {
    // Zero-based variant within the field's alternatives and ordinal within the field's value.
    struct Edge {
        uint8 slot;
        bytes32 role;
        uint8 op;
        uint8 variant;
        uint256 ordinal;
        uint256 offset;
        uint8 kind; // 1 = Record
        bytes32 key;
    }

    function _operator(bytes calldata d, uint256 p, uint8 slot, uint8 op)
        private
        pure
        returns (uint256 next, bytes32 role)
    {
        require(uint8(d[p]) == slot);
        uint256 end = p + 2 + uint8(d[p + 1]);
        role = keccak256(d[p + 2:end]);
        require(uint8(d[end]) == op);
        return (end + 1, role);
    }

    // The caller pins the descriptor and admitted Record. Skip text by byte length.
    // This is a projection, not another UTF-8 validator. Resume by occurrence within this Record.
    function notePage(bytes calldata d, bytes calldata b, uint64 first, uint256 from, uint256 size)
        external
        view
        returns (Edge[] memory page, uint256 total)
    {
        uint256 p = 134 + uint256(uint8(d[13]));
        require(d[3] == 0 && p + uint16(bytes2(d[130:132])) == d.length);
        require(bytes2(d[p:p + 2]) == 0x4e01 && size > 0);
        (p,) = _operator(d, p + 2, 1, 1);
        (p,) = _operator(d, p, 2, 2);
        (uint256 prior, bytes32 previous) = _operator(d, p, 3, 4);
        (uint256 tags, bytes32 ordered) =
            _operator(d, prior + 1 + 32 * uint256(uint8(d[prior])), 4, 5);
        require(tags + 1 + 32 * uint256(uint8(d[tags])) == d.length);
        uint256 i = 2 + uint256(uint16(bytes2(b[0:2])));
        uint8 cls = uint8(b[i++]);
        require(cls <= 1);
        if (cls == 1) i += 2 + uint256(uint16(bytes2(b[i:i + 2])));
        uint256 hasPrior = uint8(b[i++]);
        require(hasPrior <= 1);
        uint256 countAt = i + 32 * hasPrior;
        uint256 n = uint16(bytes2(b[countAt:countAt + 2]));
        require(countAt + 2 + n * 32 == b.length);
        total = hasPrior + n;
        require(from <= total);
        page = new Edge[](size < total - from ? size : total - from);
        for (uint256 j; j < page.length; ++j) {
            bool parent = from + j < hasPrior;
            uint256 ordinal = parent ? 0 : from + j - hasPrior;
            uint256 offset = parent ? i : countAt + 2 + ordinal * 32;
            bytes32 key = bytes32(b[offset:offset + 32]);
            (bytes32 actual, uint64 at,,,) = r.hot.recordHeader(key);
            require(at > 0 && at < first);
            uint256 a = parent ? prior : tags;
            uint8 v;
            for (; v < uint8(d[a]); ++v) {
                uint256 k = a + 1 + uint256(v) * 32;
                bytes32 allowed = bytes32(d[k:k + 32]);
                if (actual == (allowed == 0 ? n3 : allowed)) break;
            }
            require(v < uint8(d[a]), "target type");
            page[j] = Edge(
                parent ? 3 : 4,
                parent ? previous : ordered,
                parent ? 4 : 5,
                v,
                ordinal,
                offset,
                1,
                key
            );
        }
    }

    // Checked origin, expected count and each row, even if the endpoint says the walk is over.
    function _matchEdges(bytes32 id, Edge[] memory want, uint256 size, bool dropLast)
        private
        view
        returns (bool)
    {
        (Status s, RecordHeader memory h, bytes memory b,) = reads.record(address(r.ledger), id);
        bytes memory d = r.registry.descriptorBytes(n3);
        require(s == Status.PRESENT && h.typeId == n3 && FilesTypes.typeIdOf(d) == n3);
        require(Keys.record(n3, b) == id && h.firstAdmission != 0);
        uint256 from;
        do {
            (Edge[] memory rows, uint256 total) = this.notePage(d, b, h.firstAdmission, from, size);
            if (total != want.length) return false;
            uint256 next = from + rows.length;
            if (dropLast && next == total && rows.length > 0) {
                // Fault injection: remove one row while keeping the original continuation.
                assembly ("memory-safe") { mstore(rows, sub(mload(rows), 1)) }
            }
            if (next != from + rows.length || (next == from && from < total)) return false;
            for (uint256 i; i < rows.length; ++i) {
                if (keccak256(abi.encode(rows[i])) != keccak256(abi.encode(want[from + i]))) {
                    return false;
                }
            }
            from = next;
        } while (from < want.length);
        return true;
    }

    function test_occurrence_projection() public {
        _installLaws();
        bytes32 parent = _write(alice, n2, bytes.concat(_txt("A"), hex"00"));
        bytes memory tag = _txt("lake");
        bytes32 key = Keys.record(tagType, tag);
        // u16 + "C" + present + u16 + "field" + present = 12 bytes, then parent and count.
        bytes memory prefix =
            abi.encodePacked(_txt("C"), hex"01", _txt("field"), hex"01", parent, hex"0009");
        for (uint256 j; j < 8; ++j) {
            prefix = bytes.concat(prefix, key);
        }
        (Action[] memory a, bytes[] memory bodies) =
            _bundle(tag, bytes.concat(prefix, parent), false);
        a[0] = EfsNative.publishAction(tagType, tag);
        a[1] = EfsNative.publishAction(n3, bodies[1]);
        // Only the ninth tag has the wrong Type. The staged tag must disappear on refusal.
        (uint64 high,,,) = r.hot.counts();
        _refusedWith(bob, a, bodies, abi.encodeWithSelector(E_REJECTED.selector, uint8(1), n3));
        (uint64 afterFailure,,,) = r.hot.counts();
        assertEq(afterFailure, high);
        (, uint64 missing,,,) = r.hot.recordHeader(key);
        assertEq(missing, 0);
        bodies[1] = bytes.concat(prefix, key);
        a[1] = EfsNative.publishAction(n3, bodies[1]);
        _execAs(bob, a, bodies);
        bytes32 id = Keys.record(n3, bodies[1]);
        (, uint64 earlier,,,) = r.hot.recordHeader(key);
        (, uint64 later,,,) = r.hot.recordHeader(id);
        assertEq(earlier, high + 1);
        assertEq(later, earlier + 1);
        (Status st, AdmissionRow memory left) = reads.admission(address(r.ledger), earlier);
        (Status sn, AdmissionRow memory right) = reads.admission(address(r.ledger), later);
        assertTrue(
            st == Status.PRESENT && sn == Status.PRESENT && left.publication == right.publication
        );
        assertTrue(left.leaf == 0 && right.leaf == 1);
        assertEq(r.registry.typeInfo(n3).refCount, 0);
        assertEq(r.registry.refTypes(n3).length, 0);
        assertEq(_entries(F_REFERENCE, n3, parent).length, 0);
        assertEq(_entries(F_REFERENCE, n3, key).length, 0);
        Edge[] memory want = new Edge[](10);
        want[0] = Edge(3, keccak256("previous edition"), 4, 1, 0, 12, 1, parent);
        for (uint256 i; i < 9; ++i) {
            want[1 + i] = Edge(4, keccak256("ordered tags"), 5, 0, i, 46 + 32 * i, 1, key);
        }
        assertTrue(_matchEdges(id, want, 1, false));
        assertTrue(_matchEdges(id, want, 3, false));
        assertTrue(_matchEdges(id, want, 8, false));
        assertTrue(_matchEdges(id, want, 11, false));
        assertFalse(_matchEdges(id, want, 8, true));
        bytes32 empty = _write(bob, n3, bytes.concat(_txt("D"), hex"00000000"));
        assertTrue(_matchEdges(empty, new Edge[](0), 1, false));
    }
}
