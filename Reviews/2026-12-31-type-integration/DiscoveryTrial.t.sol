// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// Finite offline oracle over one real fixture ledger in one EVM state.
// Install beside NoteTrial.t.sol. Neither a production onchain scan nor an RPC proof.
import {NoteTrial} from "./NoteTrial.t.sol";
import {ActionKind, FamilyId, ScopeKey} from "../../src/interfaces/Actions.sol";
import {BasisCommit, Coverage, Status} from "../../src/interfaces/Results.sol";
import {AdmissionRow, Evidence} from "../../src/interfaces/Views.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";

contract DiscoveryTrial is NoteTrial {
    bytes32 constant FAMILY = keccak256("trial/membership");
    bytes32 detailType;

    struct Claim {
        bytes32 who;
        bytes32 anchor;
        bytes32 member;
        uint64 admission;
        uint64 revision;
        uint8 state;
        bytes32 target;
    }

    function _detail(bytes32 root, bytes32 member) internal pure returns (bytes memory) {
        return _txt(string.concat(vm.toString(root), "/", vm.toString(member)));
    }

    function _coordinate(uint64 ordinal) internal view returns (bytes32, bytes32, bytes32) {
        (Status s, bytes32 pos) = reads.bindingPosition(address(r.ledger), ordinal);
        require(s == Status.PRESENT);
        (Status status, bytes32 purpose, bytes32 root, bytes32 role) =
            reads.positionCell(address(r.ledger), pos);
        require(status == Status.PRESENT && pos == Keys.position(purpose, root, role));
        return (purpose, root, role);
    }

    // Known claimant and anchor. One entry per page, including masks and releases.
    // Compare every row and the full count with an independent fold by binding ordinal.
    function _compare(Claim[] memory book, address author, bytes32 root, uint64 budget)
        internal
        view
        returns (bool)
    {
        bytes32 who = _pid(author);
        ScopeKey scope = ScopeKey.wrap(Keys.scope(who, FAMILY, root));
        (Coverage c, uint64 low, uint64 high, uint8 phase) =
            r.g.index.coverage(FamilyId.wrap(Keys.familyId("scope")), scope);
        (uint64 admissions,,,) = r.hot.counts();
        require(c == Coverage.COMPLETE && low == 1 && high == admissions && phase == 0);
        (uint64 count,,,,,) = r.g.bitmap.scopeHead(scope);
        uint256 expected;
        for (uint256 j = 1; j < book.length; ++j) {
            if (book[j].who == who && book[j].anchor == root) ++expected;
        }
        require(count == expected);
        uint64 last;
        for (uint64 j; j < count; ++j) {
            if (j == budget) return false;
            uint64[] memory ids = r.g.bitmap.scopeSlice(scope, j, 1);
            require(ids.length == 1 && ids[0] > last);
            last = ids[0];
            (bytes32 purpose, bytes32 anchor, bytes32 member) = _coordinate(last);
            require(purpose == FAMILY && root == anchor);
            bytes32 key = Keys.binding(who, Keys.position(purpose, anchor, member));
            (uint8 state, uint64 rev, uint64 atHead,,, uint64 ordinal, bytes32 target,) =
                r.hot.head(key);
            Claim memory nowAt = Claim(who, root, member, atHead, rev, state, target);
            require(
                ordinal == last && keccak256(abi.encode(nowAt)) == keccak256(abi.encode(book[last]))
            );
        }
        return true;
    }

    // No heads, index, anchor list or claimant names. Read admissions from 1 through H.
    // A missing page with the original continuation is simulated by dropping its rows.
    function _walk(uint16 size, uint64 dropAt)
        internal
        view
        returns (Claim[] memory book, bool ok)
    {
        address ledger = address(r.ledger);
        (uint64 high,, uint64 bindings,) = r.hot.counts();
        book = new Claim[](uint256(bindings) + 1);
        uint64 from = 1;
        while (from <= high) {
            (AdmissionRow[] memory rows, uint64 next, BasisCommit memory basis) =
                reads.admissions(ledger, from, size);
            if (from == dropAt) rows = new AdmissionRow[](0);
            if (
                basis.phase != 0 || basis.admissionHighWater != high || rows.length == 0
                    || next != from + rows.length || next > high + 1
            ) return (book, false);
            for (uint64 j; j < rows.length; ++j) {
                AdmissionRow memory a = rows[j];
                require(a.kind >= ActionKind.PUBLISH && a.kind <= ActionKind.RELEASE);
                if (
                    a.kind != ActionKind.BIND && a.kind != ActionKind.UNBIND
                        && a.kind != ActionKind.RELEASE
                ) continue;
                (bytes32 purpose, bytes32 root, bytes32 role) = _coordinate(a.bindingOrdinal);
                if (purpose != FAMILY) continue;
                (Status s, Evidence memory ev) = reads.evidence(ledger, a.publication);
                require(
                    s == Status.PRESENT && ev.firstAdmission + a.leaf == from + j
                        && a.leaf < ev.leafCount
                );
                Claim memory old = book[a.bindingOrdinal];
                require(old.admission == a.prevAdmission && old.revision == a.expectedRevision);
                require(old.revision == 0 || old.who == ev.principalId);
                uint8 state = a.kind == ActionKind.BIND ? 1 : a.kind == ActionKind.UNBIND ? 2 : 3;
                book[a.bindingOrdinal] =
                    Claim(ev.principalId, root, role, from + j, old.revision + 1, state, a.a);
            }
            from = next;
        }
        return (book, true);
    }

    // Fixture membership grammar is known. Match the entire expected typed target.
    function _reverse(Claim[] memory book, bytes32 member)
        internal
        view
        returns (bytes32[] memory roots, uint256 count)
    {
        roots = new bytes32[](book.length);
        for (uint256 i = 1; i < book.length; ++i) {
            Claim memory x = book[i];
            if (x.state != 1 || x.member != member) continue;
            if (x.target != Keys.record(detailType, _detail(x.anchor, member))) continue;
            (bytes32 t, uint64 first,,,) = r.hot.recordHeader(x.target);
            require(t == detailType && first != 0 && first < x.admission);
            roots[count++] = x.anchor;
        }
    }

    function test_discovery_scope_vs_replay() public {
        _installLaws();
        detailType = _def("Claim", _field(1, "root and member", hex"01"));
        bytes32 a = _write(alice, detailType, _detail(n1, n2));
        bytes32 b = _write(bob, detailType, _detail(fork, n2));
        bytes32 c = _write(alice, detailType, _detail(n1, n3));
        _act(alice, EfsFiles.bind(FAMILY, n1, n2, a, 0));
        _act(alice, EfsFiles.bind(FAMILY, n1, n3, c, 0));
        _act(carol, EfsFiles.bind(FAMILY, merged, n2, c, 0)); // wrong anchor and member
        _act(bob, EfsFiles.bind(FAMILY, fork, n2, b, 0));
        assertEq(_authors(FAMILY, n1, n2).length, 0); // inapplicable recipe
        assertEq(_rolePlaces(FAMILY, n2).length, 0);
        (Claim[] memory initial, bool ok) = _walk(3, 0);
        assertTrue(ok);
        (bytes32[] memory roots, uint256 count) = _reverse(initial, n2);
        assertEq(count, 2);
        assertEq(roots[0], n1);
        assertEq(roots[1], fork);
        assertFalse(_compare(initial, alice, n1, 1)); // stopped after the first of two
        assertTrue(_compare(initial, alice, n1, 2));
        assertTrue(_compare(initial, bob, fork, 1));
        assertTrue(_compare(initial, carol, merged, 1)); // recorded mismatch remains visible
        uint64 ord = _ordinal(alice, FAMILY, n1, n2);
        for (uint8 step = 2; step <= 4; ++step) {
            if (step == 2) _act(alice, EfsFiles.unbind(FAMILY, n1, n2, 1));
            if (step == 3) _act(alice, EfsFiles.release(FAMILY, n1, n2, 2));
            if (step == 4) _act(alice, EfsFiles.bind(FAMILY, n1, n2, a, 3));
            (Claim[] memory nowAt, bool complete) = _walk(4, 0);
            assertTrue(complete && _compare(nowAt, alice, n1, 2));
            assertEq(nowAt[ord].revision, step);
            assertEq(nowAt[ord].state, step == 4 ? 1 : step);
            (roots, count) = _reverse(nowAt, n2);
            assertEq(count, step == 4 ? 2 : 1);
            assertEq(roots[count - 1], fork);
            if (step == 4) {
                assertEq(nowAt[ord].target, initial[ord].target);
                assertGt(nowAt[ord].admission, initial[ord].admission);
            }
        }
        (uint64 high,,,) = r.hot.counts();
        (, ok) = _walk(1, high); // remove the restoration page, not a negative answer
        assertFalse(ok);
        emit log_named_uint("Ledger admissions at final comparison", high);
    }
}
