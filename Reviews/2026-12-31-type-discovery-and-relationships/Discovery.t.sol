// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// Test only. One local ledger state per comparison, finite arrays and trusted local calls.
// Discover distinct Records by first admission, including withdrawn first issues.
// An explicit, named roster supplies the union of its current positive claims.
// No implicit root member, universal catalogue, author inference or live-issue filter.
import {DiscoveryTrial} from "./DiscoveryTrial.t.sol";
import {ActionKind, FamilyId, ScopeKey, TypeId} from "../../src/interfaces/Actions.sol";
import {BasisCommit, Coverage, Status} from "../../src/interfaces/Results.sol";
import {AdmissionRow, Head, RecordHeader} from "../../src/interfaces/Views.sol";
import {E_TARGET_TYPE} from "../../src/interfaces/Errors.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";
import {EfsNative} from "../../src/lib/EfsNative.sol";
import {Keys} from "../../src/lib/Keys.sol";

contract Discovery is DiscoveryTrial {
    bytes32 constant ANCHOR = keccak256("family/trial");
    bytes32 constant EXACT = keccak256("consumer/exact");
    enum Gap {
        None,
        Claimant,
        ScopePage,
        TypePage
    }

    struct Survey {
        uint64 high;
        Claim[] claims; // all scoped states by binding ordinal, including incorrect details
        bytes32[] members;
        uint256 types;
        uint256 support;
        uint256 mismatches;
        bytes32[] byFirst; // sparse ordered union at this H
        uint256 total;
        bool scopesComplete;
        bool recordsComplete;
    }

    function _origin() private view returns (Survey memory x) {
        (uint64 high,, uint64 bindings,) = r.hot.counts();
        x.high = high;
        x.claims = new Claim[](uint256(bindings) + 1);
        x.members = new bytes32[](x.claims.length);
        x.byFirst = new bytes32[](uint256(high) + 1);
    }

    function _support(Survey memory x, bytes32 t) private pure {
        ++x.support;
        for (uint256 i; i < x.types; ++i) {
            if (x.members[i] == t) return;
        }
        x.members[x.types++] = t;
    }

    // Test only the joins possible inside this trusted local state. Two coordinated
    // stale replies from an untrusted server would require authenticated reads.
    function _currentHead(bytes32 key, uint64 ordinal, Head memory h, uint64 high)
        private
        view
        returns (bool)
    {
        FamilyId family = FamilyId.wrap(Keys.familyId("history"));
        (Coverage cv, uint64 lo, uint64 hi, uint8 phase) =
            r.g.index.coverage(family, ScopeKey.wrap(0));
        (Coverage c, uint64 count,, uint64 last, bool synthesized) =
            r.g.index.postingHeadOf(family, TypeId.wrap(0), 0, key);
        return cv == Coverage.COMPLETE && lo == 1 && hi == high && phase == 0
            && c == Coverage.COMPLETE && !synthesized && count == h.revision && last == h.admission
            && h.revision != 0 && h.admission <= high && ordinal == h.bindingOrdinal;
    }

    function _scoped(Survey memory x, bytes32 who, uint16 size, bool omit)
        private
        view
        returns (bool)
    {
        ScopeKey scope = ScopeKey.wrap(Keys.scope(who, FAMILY, ANCHOR));
        (Coverage cv, uint64 lo, uint64 hi, uint8 phase) =
            r.g.index.coverage(FamilyId.wrap(Keys.familyId("scope")), scope);
        if (cv != Coverage.COMPLETE || lo != 1 || hi != x.high || phase != 0) return false;
        (uint64 count,,,,,) = r.g.bitmap.scopeHead(scope);
        uint64 last;
        for (uint64 from; from < count;) {
            uint64[] memory page = r.g.bitmap.scopeSlice(scope, from, size);
            if (omit && from != 0) page = new uint64[](0);
            if (page.length == 0 || from + page.length > count) return false;
            for (uint256 j; j < page.length; ++j) {
                uint64 ord = page[j];
                require(ord > last && x.claims[ord].state == 0);
                last = ord;
                (bytes32 purpose, bytes32 anchor, bytes32 member) = _coordinate(ord);
                require(purpose == FAMILY && anchor == ANCHOR);
                bytes32 key = Keys.binding(who, Keys.position(purpose, anchor, member));
                (Status s, Head memory h) = reads.head(address(r.ledger), key);
                if (!_currentHead(key, ord, h, x.high)) return false;
                require(
                    (s == Status.PRESENT && h.state == 1 && h.targetKind == 1)
                        || (s == Status.MASKED && h.state == 2)
                        || (s == Status.RELEASED && h.state == 3)
                );
                x.claims[ord] =
                    Claim(who, anchor, member, h.admission, h.revision, h.state, h.target);
            }
            from += uint64(page.length);
        }
        return true;
    }

    function _exactRows(Survey memory x, bytes32 member, uint16 size, bool omit)
        private
        view
        returns (bool)
    {
        FamilyId family = FamilyId.wrap(unique);
        TypeId t = TypeId.wrap(member);
        (Coverage c, uint64 lo, uint64 hi, uint8 phase) = r.g.index.coverageOfType(family, t);
        if (c != Coverage.COMPLETE || lo != 1 || hi != x.high || phase != 0) return false;
        (Coverage head, uint64 count,,, bool virtualHead) = r.g.index.postingHeadOf(family, t, 0, 0);
        if (head != Coverage.COMPLETE || virtualHead) return false;
        uint64 last;
        for (uint64 from; from < count;) {
            (Coverage cv, uint64[] memory page, bool synthesized) =
                r.g.index.postingSliceOf(family, t, 0, 0, from, size);
            if (omit && from != 0) page = new uint64[](0);
            if (
                cv != Coverage.COMPLETE || synthesized || page.length == 0
                    || from + page.length > count
            ) return false;
            for (uint256 j; j < page.length; ++j) {
                uint64 pos = page[j];
                require(pos > last && pos <= x.high && x.byFirst[pos] == 0);
                last = pos;
                (Status s, AdmissionRow memory a) = reads.admission(address(r.ledger), pos);
                require(s == Status.PRESENT && a.kind == ActionKind.PUBLISH);
                (Status sr, RecordHeader memory h, bytes memory b, BasisCommit memory basis) =
                    reads.record(address(r.ledger), a.a);
                require(
                    sr == Status.PRESENT && h.firstAdmission == pos && h.typeId == member
                        && Keys.record(member, b) == a.a && basis.admissionHighWater == x.high
                );
                x.byFirst[pos] = a.a;
                ++x.total;
            }
            from += uint64(page.length);
        }
        return true;
    }

    function _discover(bytes32[] memory roster, uint16 size, Gap fault)
        private
        view
        returns (Survey memory x)
    {
        require(size != 0 && r.hot.index() == address(r.g.index));
        x = _origin();
        for (uint256 i; i < roster.length; ++i) {
            if (fault == Gap.Claimant && i + 1 == roster.length) return x;
            if (!_scoped(x, roster[i], size, fault == Gap.ScopePage)) return x;
        }
        x.scopesComplete = true;
        for (uint256 i = 1; i < x.claims.length; ++i) {
            Claim memory c = x.claims[i];
            if (c.state != 1) continue;
            (Status s, RecordHeader memory h, bytes memory b, BasisCommit memory basis) =
                reads.record(address(r.ledger), c.target);
            require(s == Status.PRESENT && basis.admissionHighWater == x.high);
            require(
                h.firstAdmission > 0 && h.firstAdmission < c.admission
                    && Keys.record(h.typeId, b) == c.target
            );
            if (h.typeId == detailType && keccak256(b) == keccak256(_detail(c.anchor, c.member))) {
                _support(x, c.member);
            } else {
                ++x.mismatches;
            }
        }
        for (uint256 i; i < x.types; ++i) {
            if (!_exactRows(x, x.members[i], size, fault == Gap.TypePage)) return x;
        }
        x.recordsComplete = true;
    }

    // Independent control. Fold the complete journal into current raw claims via _walk.
    // Apply the requested scope only afterwards. Re-read the journal to discover all first
    // PUBLISH rows by ID, regardless of withdrawal. Neither pass asks an index or a head.
    function _journal(bytes32[] memory roster, uint16 size) private view returns (Survey memory x) {
        x = _origin();
        (Claim[] memory all, bool complete) = _walk(size, 0);
        require(complete);
        for (uint256 i = 1; i < all.length; ++i) {
            Claim memory c = all[i];
            if (c.anchor != ANCHOR) continue;
            for (uint256 j; j < roster.length; ++j) {
                if (c.who != roster[j]) continue;
                x.claims[i] = c;
                if (c.state != 1) break;
                if (c.target == Keys.record(detailType, _detail(ANCHOR, c.member))) {
                    _support(x, c.member);
                } else {
                    ++x.mismatches;
                }
                break;
            }
        }
        x.scopesComplete = true;
        bytes32[] memory seen = new bytes32[](x.byFirst.length);
        uint256 n;
        for (uint64 from = 1; from <= x.high;) {
            (AdmissionRow[] memory page, uint64 next, BasisCommit memory basis) =
                reads.admissions(address(r.ledger), from, size);
            require(
                basis.admissionHighWater == x.high && basis.phase == 0 && page.length != 0
                    && next == from + page.length && next <= x.high + 1
            );
            for (uint64 j; j < page.length; ++j) {
                AdmissionRow memory a = page[j];
                if (a.kind != ActionKind.PUBLISH && a.kind != ActionKind.REUSE) continue;
                uint256 k;
                while (k < n && seen[k] != a.a) ++k;
                if (k < n) continue;
                require(a.kind == ActionKind.PUBLISH);
                seen[n++] = a.a;
                (bytes32 t, uint64 first,,,) = r.hot.recordHeader(a.a);
                require(first == from + j);
                for (uint256 m; m < x.types; ++m) {
                    if (t != x.members[m]) continue;
                    x.byFirst[from + j] = a.a;
                    ++x.total;
                    break;
                }
            }
            from = next;
        }
        (, uint64 distinct,,) = r.hot.counts();
        require(n == distinct);
        x.recordsComplete = true;
    }

    function _checkFamily(bytes32[] memory roster, uint16 size, uint256 types, uint256 total)
        private
        view
        returns (Survey memory x)
    {
        x = _discover(roster, size, Gap.None);
        require(x.scopesComplete && x.recordsComplete && x.types == types && x.total == total);
        Survey memory replay = _journal(roster, size + 1);
        require(keccak256(abi.encode(x)) == keccak256(abi.encode(replay)), "journal disagreement");
    }

    // Across different checkpoints compare only the ordered inventory.
    function _inventory(Survey memory x) private pure returns (bytes32 hash) {
        for (uint256 i; i < x.byFirst.length; ++i) {
            if (x.byFirst[i] != 0) hash = keccak256(abi.encode(hash, i, x.byFirst[i]));
        }
    }

    bytes32 private edition;
    bytes32 private branch;
    bytes32 private detail;
    uint16 private rule;

    function _fixtureFamily() private returns (bytes32[] memory roster) {
        _installLaws();
        detailType = _def("Claim", _field(1, "root and member", hex"01"));
        roster = new bytes32[](2);
        roster[0] = _pid(alice);
        roster[1] = _pid(bob);
        // The consumer predates the catalogue. The fixture controller installs this role.
        rule = r.registry.declareRoleExpectation(EXACT, 0, n2);
        bytes memory same = bytes.concat(_txt("same"), hex"00");
        edition = _write(alice, n2, same);
        _act(alice, EfsFiles.bind(EXACT, ANCHOR, 0, edition, 0));
        _write(bob, n1, _txt("old"));
        branch = _write(bob, fork, same);
        _write(alice, n2, bytes.concat(_txt("two"), hex"00"));
        _write(bob, n1, _txt("older"));
        _write(bob, n2, bytes.concat(_txt("three"), hex"00"));
        _write(carol, changed, same);
        bytes32 first = _write(alice, detailType, _detail(ANCHOR, n1));
        bytes32 second = _write(alice, detailType, _detail(ANCHOR, n2));
        detail = _write(bob, detailType, _detail(ANCHOR, fork));
        bytes32 outside = _write(carol, detailType, _detail(ANCHOR, changed));
        _act(alice, EfsFiles.bind(FAMILY, ANCHOR, n1, first, 0));
        _act(bob, EfsFiles.bind(FAMILY, ANCHOR, n2, second, 0));
        _act(alice, EfsFiles.bind(FAMILY, ANCHOR, n2, second, 0)); // two supporters
        _act(alice, EfsFiles.bind(FAMILY, ANCHOR, changed, second, 0)); // detail names another member
        _act(carol, EfsFiles.bind(FAMILY, ANCHOR, changed, outside, 0)); // correct but outside roster
        _act(bob, EfsFiles.bind(FAMILY, ANCHOR, fork, detail, 0));
        bytes32 other = keccak256("other family");
        bytes32 another = _write(alice, detailType, _detail(other, changed));
        _act(alice, EfsFiles.bind(FAMILY, other, changed, another, 0));
    }

    function test_family_one_state() public {
        bytes32[] memory roster = _fixtureFamily();
        Survey memory one = _checkFamily(roster, 1, 3, 6);
        assertEq(one.support, 4);
        assertEq(one.mismatches, 1);
        assertEq(_inventory(_checkFamily(roster, 2, 3, 6)), _inventory(one));
        assertEq(_inventory(_checkFamily(roster, 7, 3, 6)), _inventory(one));
        bytes32[] memory narrow = new bytes32[](1);
        narrow[0] = roster[0];
        _checkFamily(narrow, 2, 2, 5); // requesting Alice alone differs from losing Bob
        assertFalse(_discover(roster, 1, Gap.Claimant).scopesComplete);
        assertFalse(_discover(roster, 1, Gap.ScopePage).scopesComplete);
        Survey memory gap = _discover(roster, 1, Gap.TypePage);
        assertTrue(gap.scopesComplete && !gap.recordsComplete);
        // This active family member has identical body bytes. A raw replacement must still fail.
        assertTrue(edition != branch);
        _refusedWith(
            alice,
            _one(EfsFiles.bind(EXACT, ANCHOR, 0, branch, 1)),
            new bytes[](1),
            abi.encodeWithSelector(E_TARGET_TYPE.selector, uint8(0), n2, fork, rule)
        );
        (uint8 state, uint64 rev,,,,, bytes32 kept,) =
            r.hot.head(Keys.binding(_pid(alice), Keys.position(EXACT, ANCHOR, 0)));
        assertTrue(state == 1 && rev == 1 && kept == edition);
    }

    function test_family_changes() public {
        bytes32[] memory roster = _fixtureFamily();
        Survey memory initial = _checkFamily(roster, 2, 3, 6);
        uint64 ord = _ordinal(bob, FAMILY, ANCHOR, fork);
        _act(bob, EfsFiles.unbind(FAMILY, ANCHOR, fork, 1));
        Survey memory masked = _checkFamily(roster, 2, 2, 5);
        assertEq(masked.claims[ord].state, 2);
        _act(bob, EfsFiles.release(FAMILY, ANCHOR, fork, 2));
        Survey memory released = _checkFamily(roster, 2, 2, 5);
        assertEq(released.claims[ord].state, 3);
        _act(bob, EfsFiles.bind(FAMILY, ANCHOR, fork, detail, 3));
        Survey memory restored = _checkFamily(roster, 2, 3, 6);
        assertEq(restored.claims[ord].revision, 4);
        assertEq(restored.claims[ord].target, initial.claims[ord].target);
        assertGt(restored.claims[ord].admission, initial.claims[ord].admission);
        bytes32 expected = _inventory(initial);
        assertEq(_inventory(restored), expected);
        _write(carol, tagType, _txt("outside"));
        Survey memory grown = _checkFamily(roster, 2, 3, 6);
        assertGt(grown.high, restored.high);
        assertEq(_inventory(grown), expected);
        (, uint64 first,,,) = r.hot.recordHeader(edition);
        _act(alice, EfsNative.withdrawAction(first));
        (,,, uint64 active,) = r.hot.recordHeader(edition);
        assertEq(active, 0);
        assertEq(_inventory(_checkFamily(roster, 2, 3, 6)), expected);
        _act(bob, EfsNative.reuseAction(n2, edition));
        (,,, active,) = r.hot.recordHeader(edition);
        assertEq(active, 1);
        assertEq(_inventory(_checkFamily(roster, 2, 3, 6)), expected);
    }

    function test_family_unknown_member_coverage() public {
        bytes32[] memory roster = _fixtureFamily();
        bytes32 missing = keccak256("uninstalled definition");
        bytes32 d = _write(bob, detailType, _detail(ANCHOR, missing));
        _act(bob, EfsFiles.bind(FAMILY, ANCHOR, missing, d, 0));
        FamilyId family = FamilyId.wrap(unique);
        (Coverage list, uint64 count,,,) =
            r.g.index.postingHeadOf(family, TypeId.wrap(missing), 0, 0);
        (Coverage typed,,,) = r.g.index.coverageOfType(family, TypeId.wrap(missing));
        assertTrue(list == Coverage.COMPLETE && count == 0 && typed == Coverage.UNKNOWN);
        Survey memory gap = _discover(roster, 1, Gap.None);
        assertTrue(gap.scopesComplete && gap.types == 4 && !gap.recordsComplete);
    }

    function _presentBinding(address who, bytes32 member)
        private
        view
        returns (bytes32 key, Head memory h)
    {
        key = Keys.binding(_pid(who), Keys.position(FAMILY, ANCHOR, member));
        Status s;
        (s, h) = reads.head(address(r.ledger), key);
        require(s == Status.PRESENT && h.state == 1);
    }

    function test_family_stale_and_swapped() public {
        bytes32[] memory roster = _fixtureFamily();
        (bytes32 x, Head memory old) = _presentBinding(alice, n1);
        (bytes32 y, Head memory other) = _presentBinding(alice, n2);
        (bytes32 z, Head memory twin) = _presentBinding(bob, n2);
        (uint64 beforeH,,,) = r.hot.counts();
        // The same coordinate and Record, different principals and scope ordinals.
        assertEq(other.target, twin.target);
        assertTrue(_currentHead(y, other.bindingOrdinal, other, beforeH));
        assertTrue(_currentHead(z, twin.bindingOrdinal, twin, beforeH));
        assertFalse(_currentHead(y, twin.bindingOrdinal, other, beforeH));
        assertFalse(_currentHead(z, other.bindingOrdinal, twin, beforeH));
        assertTrue(_currentHead(x, old.bindingOrdinal, old, beforeH));
        _act(alice, EfsFiles.unbind(FAMILY, ANCHOR, n1, 1));
        _act(alice, EfsFiles.bind(FAMILY, ANCHOR, n1, old.target, 2));
        _act(alice, EfsFiles.bind(FAMILY, ANCHOR, n2, other.target, 1)); // last change touches Y
        Survey memory nowAt = _checkFamily(roster, 1, 3, 6);
        (, Head memory fresh) = _presentBinding(alice, n1);
        assertEq(fresh.target, old.target);
        assertEq(fresh.bindingOrdinal, old.bindingOrdinal);
        assertTrue(old.revision == 1 && fresh.revision == 3 && fresh.admission < nowAt.high);
        assertTrue(_currentHead(x, fresh.bindingOrdinal, fresh, nowAt.high));
        assertFalse(_currentHead(x, fresh.bindingOrdinal, old, nowAt.high));
    }

    // One real snapshot. Collect the seven supplied exact inventories with underlying
    // descriptors and bodies. Compare the distinct ID list against all admissions.
    // No catalogue lookup is implied by this supplied-set control.
    function test_family_law_reader() public {
        test_note_export();
        bytes32 sibling = Keys.record(fork, bytes.concat(_txt(unicode"Chicago 🐈"), hex"00"));
        bytes32 lake = Keys.record(tagType, _txt("lake"));
        _write(
            bob, merged, abi.encodePacked(_txt("F"), hex"0001", sibling, hex"0001", lake, hex"00")
        );
        Survey memory x = _origin();
        bytes32[7] memory types = [tagType, n1, n2, fork, changed, n3, merged];
        string memory output = "scratch/inventory.txt";
        vm.writeFile(output, "");
        for (uint256 i; i < types.length; ++i) {
            bytes32 t = types[i];
            require(_exactRows(x, t, 1, false));
            vm.writeLine(output, string.concat("D ", vm.toString(r.registry.descriptorBytes(t))));
        }
        require(x.total == 11);
        uint256 tally;
        for (uint64 p = 1; p <= x.high; ++p) {
            (Status st, AdmissionRow memory row) = reads.admission(address(r.ledger), p);
            require(st == Status.PRESENT);
            bool included;
            if (row.kind == ActionKind.PUBLISH) {
                (bytes32 kind, uint64 origin,,,) = r.hot.recordHeader(row.a);
                for (uint256 j; j < types.length; ++j) {
                    if (kind == types[j] && p == origin) included = true;
                }
            }
            if (!included) {
                require(x.byFirst[p] == 0);
                continue;
            }
            ++tally;
            require(x.byFirst[p] == row.a);
            (Status s, RecordHeader memory h, bytes memory body, BasisCommit memory basis) =
                reads.record(address(r.ledger), row.a);
            require(
                s == Status.PRESENT && h.firstAdmission == p && basis.admissionHighWater == x.high
            );
            vm.writeLine(
                output,
                string.concat(
                    "R ", vm.toString(p), " ", vm.toString(h.typeId), " ", vm.toString(body)
                )
            );
            vm.writeLine(output, string.concat("I ", vm.toString(row.a)));
        }
        require(tally == x.total);
    }
}
