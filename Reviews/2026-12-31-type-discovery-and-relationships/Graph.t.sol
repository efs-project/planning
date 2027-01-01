// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// A small trusted local EVM state. No supplied authors, application, purpose or role.
// Two public-read reconstructions of ALL raw statements before filtering by the Record key.
// Full-history arrays and Cartesian head probes are test controls, not a serving strategy.
import {NoteTrial} from "./NoteTrial.t.sol";
import {Reviews} from "../../examples/Reviews.sol";
import {ActionKind, Coordinate, FamilyId, ScopeKey, TypeId} from "../../src/interfaces/Actions.sol";
import {BasisCommit, Coverage, Status} from "../../src/interfaces/Results.sol";
import {AdmissionRow, Evidence, Head} from "../../src/interfaces/Views.sol";
import {EfsNative} from "../../src/lib/EfsNative.sol";
import {Keys} from "../../src/lib/Keys.sol";

contract Graph is NoteTrial {
    struct Change {
        bytes32 principal;
        Coordinate at;
        AdmissionRow row; // includes publication, leaf, prior admission, revision, kind, target, strength
    }

    struct Atlas {
        Change[] timeline; // sparse by admission
        uint64[] latest; // admission by binding ordinal
    }
    enum Fault {
        None,
        MissingCell,
        WrongCell,
        WholePosition,
        SkipPage,
        ReverseHistory
    }

    struct Injection {
        Fault fault;
        uint64 ordinal;
        uint64 substitute;
    }

    function _blankGraph() private view returns (Atlas memory a) {
        (uint64 h,, uint64 count,) = r.hot.counts();
        a.timeline = new Change[](uint256(h) + 1);
        a.latest = new uint64[](uint256(count) + 1);
    }

    function _isStatement(uint8 kind) private pure returns (bool) {
        return kind == ActionKind.BIND || kind == ActionKind.UNBIND || kind == ActionKind.RELEASE;
    }

    function _statementPrincipal(AdmissionRow memory row, uint64 pos)
        private
        view
        returns (bytes32)
    {
        (Status s, Evidence memory e) = reads.evidence(address(r.ledger), row.publication);
        require(s == Status.PRESENT && row.leaf < e.leafCount && e.firstAdmission + row.leaf == pos);
        return e.principalId;
    }

    // A. No index or current heads. Resolve every statement coordinate before ANY filtering.
    function _foldGraph(uint16 size, Injection memory f) private view returns (Atlas memory a) {
        a = _blankGraph();
        address ledger = address(r.ledger);
        uint64 allocated;
        for (uint64 from = 1; from < a.timeline.length;) {
            (AdmissionRow[] memory page, uint64 next, BasisCommit memory b) =
                reads.admissions(ledger, from, size);
            if (f.fault == Fault.SkipPage && from > 1) page = new AdmissionRow[](0);
            require(b.phase == 0 && b.admissionHighWater + 1 == a.timeline.length);
            require(
                page.length > 0 && next == from + page.length && next <= a.timeline.length,
                "journal gap"
            );
            for (uint64 j; j < page.length; ++j) {
                AdmissionRow memory row = page[j];
                require(row.kind >= ActionKind.PUBLISH && row.kind <= ActionKind.RELEASE);
                if (!_isStatement(row.kind)) continue;
                uint64 ord = row.bindingOrdinal;
                (Status s, bytes32 position) = reads.bindingPosition(ledger, ord);
                require(s == Status.PRESENT);
                bytes32 lookup = position;
                if (ord == f.ordinal && f.fault == Fault.WrongCell) {
                    (, lookup) = reads.bindingPosition(ledger, f.substitute);
                }
                (Status ok, bytes32 purpose, bytes32 subject, bytes32 role) =
                    reads.positionCell(ledger, lookup);
                if (ord == f.ordinal && f.fault == Fault.MissingCell) ok = Status.UNKNOWN;
                require(
                    ok == Status.PRESENT && Keys.position(purpose, subject, role) == position,
                    "coordinate gap"
                );
                bytes32 principal = _statementPrincipal(row, from + j);
                uint64 previous = a.latest[ord];
                require(previous == row.prevAdmission);
                if (previous == 0) {
                    ++allocated;
                    require(
                        ord == allocated && row.expectedRevision == 0
                            && row.kind != ActionKind.RELEASE
                    );
                } else {
                    Change memory old = a.timeline[previous];
                    require(
                        old.principal == principal
                            && old.row.expectedRevision + 1 == row.expectedRevision
                    );
                    require(Keys.position(old.at.purpose, old.at.subject, old.at.role) == position);
                }
                a.timeline[from + j] = Change(principal, Coordinate(purpose, subject, role), row);
                a.latest[ord] = from + j;
            }
            from = next;
        }
        require(allocated + 1 == a.latest.length);
    }

    // B. The ordinal dictionary supplies positions, not principals. Derive the complete
    // finite principal set independently from publication evidence at this same state.
    function _principalsAtH() private view returns (bytes32[] memory ids, uint256 n) {
        (uint64 h,,, uint64 count) = r.hot.counts();
        ids = new bytes32[](count);
        uint64 next = 1;
        for (uint64 p0 = 1; p0 <= count; ++p0) {
            (Status s, Evidence memory e) = reads.evidence(address(r.ledger), p0);
            require(s == Status.PRESENT && e.firstAdmission == next && e.leafCount > 0);
            next += e.leafCount;
            uint256 i;
            while (i < n && ids[i] != e.principalId) ++i;
            if (i == n) ids[n++] = e.principalId;
        }
        require(next == h + 1);
    }

    function _readHistory(
        Atlas memory a,
        Change memory binding,
        Head memory h,
        uint16 size,
        bool flip
    ) private view {
        Coordinate memory c = binding.at;
        bytes32 key = Keys.binding(binding.principal, Keys.position(c.purpose, c.subject, c.role));
        FamilyId family = FamilyId.wrap(Keys.familyId("history"));
        (Coverage cv, uint64 count,, uint64 last, bool virtualHead) =
            r.g.index.postingHeadOf(family, TypeId.wrap(0), 0, key);
        require(
            cv == Coverage.COMPLETE && !virtualHead && count == h.revision && last == h.admission
        );
        uint64 previous;
        uint8 retainedKind;
        for (uint64 from; from < count;) {
            (Coverage status, uint64[] memory page, bool virtualPage) =
                r.g.index.postingSliceOf(family, TypeId.wrap(0), 0, key, from, size);
            require(
                status == Coverage.COMPLETE && !virtualPage && page.length > 0
                    && from + page.length <= count
            );
            if (flip && from == 0 && page.length >= 2) (page[0], page[1]) = (page[1], page[0]);
            for (uint64 j; j < page.length; ++j) {
                uint64 pos = page[j];
                require(pos > previous && pos < a.timeline.length && a.timeline[pos].row.kind == 0);
                (Status s, AdmissionRow memory row) = reads.admission(address(r.ledger), pos);
                require(
                    s == Status.PRESENT && _isStatement(row.kind)
                        && row.bindingOrdinal == h.bindingOrdinal
                );
                require(
                    row.prevAdmission == previous && row.expectedRevision == from + j, "history gap"
                );
                require(_statementPrincipal(row, pos) == binding.principal);
                if (row.kind == ActionKind.BIND) retainedKind = row.targetKind;
                a.timeline[pos] = Change(binding.principal, c, row);
                previous = pos;
            }
            from += uint64(page.length);
        }
        AdmissionRow memory finalRow = a.timeline[previous].row;
        uint8 state =
            finalRow.kind == ActionKind.BIND ? 1 : finalRow.kind == ActionKind.UNBIND ? 2 : 3;
        require(
            previous == h.admission && state == h.state && finalRow.prevAdmission == h.prevAdmission
        );
        require(
            finalRow.a == h.target && finalRow.strength == h.strength
                && h.targetKind == retainedKind
        );
        a.latest[h.bindingOrdinal] = previous;
    }

    function _dictionaryGraph(uint16 size, Injection memory f)
        private
        view
        returns (Atlas memory a)
    {
        a = _blankGraph();
        (bytes32[] memory ids, uint256 n) = _principalsAtH();
        (Coverage cv, uint64 start, uint64 high, uint8 phase) =
            r.g.index.coverage(FamilyId.wrap(Keys.familyId("history")), ScopeKey.wrap(0));
        require(
            cv == Coverage.COMPLETE && start == 1 && high + 1 == a.timeline.length && phase == 0
        );
        uint64[] memory ords = new uint64[](1);
        for (uint64 ord = 1; ord < a.latest.length; ++ord) {
            ords[0] = f.fault == Fault.WholePosition && ord == f.ordinal ? f.substitute : ord;
            (
                Status[] memory st,
                bytes32[] memory pos,
                Coordinate[] memory cells,
                BasisCommit memory b
            ) = views.bindingCells(address(r.ledger), ords);
            Coordinate memory c = cells[0];
            require(b.phase == 0 && b.admissionHighWater == high && st[0] == Status.PRESENT);
            require(pos[0] == Keys.position(c.purpose, c.subject, c.role));
            for (uint256 i; i < n; ++i) {
                (Status s, Head memory h) =
                    reads.head(address(r.ledger), Keys.binding(ids[i], pos[0]));
                if (s == Status.ABSENT_PROVEN) continue;
                require(
                    (s == Status.PRESENT && h.state == 1) || (s == Status.MASKED && h.state == 2)
                        || (s == Status.RELEASED && h.state == 3)
                );
                if (h.bindingOrdinal != ord) continue;
                require(a.latest[ord] == 0);
                Change memory binding;
                binding.principal = ids[i];
                binding.at = c;
                _readHistory(
                    a, binding, h, size, f.fault == Fault.ReverseHistory && ord == f.ordinal
                );
            }
            require(a.latest[ord] != 0, "unresolved ordinal");
        }
    }

    // Subject/role equality is a raw word match only. A Record target also requires
    // BIND and target kind Record. A mask or release cannot revive an old target.
    function _mentions(Change memory x, bytes32 key) private pure returns (uint8 bits) {
        if (x.at.subject == key) bits |= 1;
        if (x.at.role == key) bits |= 2;
        if (x.row.kind == ActionKind.BIND && x.row.targetKind == 1 && x.row.a == key) bits |= 4;
    }

    struct Tally {
        uint256 historical;
        uint256 current;
        uint256 bound;
        uint256 qualified;
        uint256 mismatch;
        uint256 unknown;
    }

    // Optional interpretation AFTER raw discovery. The only understood app is Reviews.
    // No inference of human identity, authorship, endorsement or entitlement.
    function _summarize(Atlas memory a, bytes32 key) private view returns (Tally memory t) {
        for (uint64 i = 1; i < a.timeline.length; ++i) {
            Change memory x = a.timeline[i];
            if (!_isStatement(x.row.kind) || _mentions(x, key) == 0) continue;
            ++t.historical;
            if (a.latest[x.row.bindingOrdinal] != i) continue;
            ++t.current;
            if (x.row.kind != ActionKind.BIND) continue;
            ++t.bound;
            if (x.at.purpose != Reviews.CURRENT || x.at.role != Reviews.ROLE || x.at.subject != key)
            {
                ++t.unknown;
                continue;
            }
            (bytes32 ty, uint64 first,,,) = r.hot.recordHeader(x.row.a);
            require(x.row.targetKind == 1 && first > 0 && first < i);
            if (ty == reviewType && r.hot.bodyWord(x.row.a, 0) == key) ++t.qualified;
            else ++t.mismatch;
        }
    }

    function _graphAt(bytes32 key, uint16 size)
        private
        view
        returns (Atlas memory a, Tally memory t)
    {
        (, uint64 first,,,) = r.hot.recordHeader(key);
        require(first != 0 && size > 0 && r.hot.index() == address(r.g.index));
        Injection memory clean;
        a = _foldGraph(size, clean);
        Atlas memory check = _dictionaryGraph(size + 1, clean);
        require(keccak256(abi.encode(a)) == keccak256(abi.encode(check)), "graph disagreement");
        t = _summarize(a, key);
    }

    // The writer chooses opaque purposes locally. Only tests below know these coordinates.
    function _seedGraph()
        private
        returns (bytes32 key, Coordinate memory returning, Coordinate memory triple)
    {
        _installLaws();
        key = _write(alice, n1, _txt("item"));
        bytes32 other = _write(bob, n1, _txt("unrelated"));
        bytes32 shared = _review(alice, key, 5);
        assertEq(shared, _review(bob, key, 5));
        bytes32 elsewhere = _review(carol, other, 5);
        _act(
            carol,
            EfsNative.bindAction(Coordinate(Reviews.CURRENT, key, Reviews.ROLE), elsewhere, 0)
        );
        _act(alice, EfsNative.loneNegativeAction(Coordinate(keccak256("opaque/1"), other, key), 7));
        Coordinate memory replaced = Coordinate(keccak256("opaque/2"), other, keccak256("field"));
        _act(bob, EfsNative.bindAction(replaced, key, 0));
        _act(bob, EfsNative.bindAction(replaced, other, 1));
        returning = Coordinate(keccak256("opaque/3"), other, keccak256("label"));
        _act(carol, EfsNative.bindActionWithStrength(returning, key, 0, 41));
        triple = Coordinate(keccak256("opaque/4"), key, key);
        _act(alice, EfsNative.bindAction(triple, key, 0));
    }

    function test_graph_record_only() public {
        (bytes32 key, Coordinate memory back, Coordinate memory triple) = _seedGraph();
        (Atlas memory a, Tally memory first) = _graphAt(key, 1);
        assertTrue(first.historical == 7 && first.current == 6 && first.bound == 5);
        uint64 ord = _ordinal(carol, back.purpose, back.subject, back.role);
        uint64 three = _ordinal(alice, triple.purpose, triple.subject, triple.role);
        uint64 mask = _ordinal(alice, keccak256("opaque/1"), back.subject, key);
        Change memory negative = a.timeline[a.latest[mask]];
        assertTrue(negative.row.kind == ActionKind.UNBIND && negative.row.expectedRevision == 0);
        assertTrue(negative.row.strength == 7 && _mentions(negative, key) == 2);
        uint64 replaced = _ordinal(bob, keccak256("opaque/2"), back.subject, keccak256("field"));
        Change memory newer = a.timeline[a.latest[replaced]];
        assertEq(_mentions(newer, key), 0);
        assertEq(_mentions(a.timeline[newer.row.prevAdmission], key), 4);
        assertEq(_mentions(a.timeline[a.latest[three]], key), 7);
        assertEq(a.timeline[a.latest[ord]].row.strength, 41);
        uint64 aliceAt = _ordinal(alice, Reviews.CURRENT, key, Reviews.ROLE);
        uint64 bobAt = _ordinal(bob, Reviews.CURRENT, key, Reviews.ROLE);
        Change memory left = a.timeline[a.latest[aliceAt]];
        Change memory right = a.timeline[a.latest[bobAt]];
        assertEq(left.row.a, right.row.a);
        assertTrue(
            left.principal != right.principal && left.row.publication != right.row.publication
        );
        _act(carol, EfsNative.unbindActionWithStrength(back, 1, 9));
        (Atlas memory masked, Tally memory m) = _graphAt(key, 3);
        assertTrue(m.current == 5 && masked.timeline[masked.latest[ord]].row.strength == 9);
        _act(carol, EfsNative.releaseAction(back, 2));
        (Atlas memory released, Tally memory r0) = _graphAt(key, 5);
        assertTrue(
            r0.current == 5
                && released.timeline[released.latest[ord]].row.kind == ActionKind.RELEASE
        );
        _act(carol, EfsNative.bindActionWithStrength(back, key, 3, 42));
        (Atlas memory restored, Tally memory t) = _graphAt(key, 2);
        assertEq(restored.timeline[restored.latest[ord]].row.expectedRevision, 3);
        assertTrue(t.historical == 8 && t.current == 6 && t.bound == 5);
        assertTrue(t.qualified == 2 && t.mismatch == 1 && t.unknown == 2);
    }

    function graphFault(Injection memory f) external view {
        if (f.fault == Fault.WholePosition || f.fault == Fault.ReverseHistory) {
            _dictionaryGraph(2, f);
        } else {
            _foldGraph(2, f);
        }
    }

    function _mustStop(Injection memory f, string memory reason) private view {
        try this.graphFault(f) {
            revert("accepted incomplete graph");
        } catch Error(string memory why) {
            require(keccak256(bytes(why)) == keccak256(bytes(reason)));
        }
    }

    function test_graph_incomplete() public {
        (bytes32 key, Coordinate memory back, Coordinate memory triple) = _seedGraph();
        _act(carol, EfsNative.unbindAction(back, 1));
        Coordinate memory unrelated = Coordinate(keccak256("opaque/elsewhere"), back.subject, 0);
        _act(bob, EfsNative.bindAction(unrelated, back.subject, 0));
        uint64 hidden = _ordinal(alice, triple.purpose, triple.subject, triple.role);
        uint64 other = _ordinal(bob, unrelated.purpose, unrelated.subject, unrelated.role);
        uint64 two = _ordinal(carol, back.purpose, back.subject, back.role);
        // The only claimant at an unfamiliar position could vanish behind a different
        // application. A correct hash for a substituted position still fails its head join.
        _mustStop(Injection(Fault.MissingCell, hidden, 0), "coordinate gap");
        _mustStop(Injection(Fault.WrongCell, hidden, other), "coordinate gap");
        _mustStop(Injection(Fault.WholePosition, hidden, other), "unresolved ordinal");
        _mustStop(Injection(Fault.SkipPage, 0, 0), "journal gap");
        _mustStop(Injection(Fault.ReverseHistory, two, 0), "history gap");
        (, Tally memory t) = _graphAt(key, 2);
        assertEq(t.historical, 7);
    }
}
