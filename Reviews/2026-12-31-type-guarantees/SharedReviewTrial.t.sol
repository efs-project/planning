// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// Research test only. Place beside Reviews.t.sol in a disposable contracts-v2 tree at 92adebed.
// Reuses the published example's real ledger, registry, Type, controller, index and readers.
import {ReviewsTest} from "./Reviews.t.sol";
import {ReviewGate, Reviews} from "../../examples/Reviews.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {E_FILES_FINAL} from "../../src/profiles/FilesProfile.sol";
import {Status} from "../../src/interfaces/Results.sol";
import {AdmissionRow, Evidence} from "../../src/interfaces/Views.sol";
import {Action, ActionKind, Coordinate, Purpose} from "../../src/interfaces/Actions.sol";
import {E_REJECTED, E_INDEX_CALL, E_TARGET_TYPE} from "../../src/interfaces/Errors.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";
import {EfsRead} from "../../src/lib/EfsRead.sol";
import {EfsNative} from "../../src/lib/EfsNative.sol";

contract SharedReviewTrial is ReviewsTest {
    function _only(address who) internal returns (ReviewGate) {
        bytes32[] memory authors = new bytes32[](1);
        authors[0] = _pid(who);
        return new ReviewGate(_realm(), reviewType, authors);
    }

    // An independent native writer constructs the actions directly, without Reviews.review.
    function test_shared_refused_change_keeps_both_readers_working() public {
        ReviewGate curated = _only(alice);
        _review(alice, chess, 4);
        assertTrue(curated.anyAtLeast(chess, 4));
        assertTrue(gate.firstAtLeast(chess, 4));
        Action[] memory acts = new Action[](2);
        bytes[] memory data = new bytes[](2);
        data[0] = abi.encode(chess, uint256(6));
        acts[0] = EfsNative.publishAction(reviewType, data[0]);
        bytes32 impossible = _idOf(reviewType, data[0]);
        acts[1] = EfsFiles.bind(Reviews.CURRENT, chess, Reviews.ROLE, impossible, 1);
        _refusedWith(
            alice, acts, data, abi.encodeWithSelector(E_REJECTED.selector, uint8(0), reviewType)
        );
        assertEq(_revision(alice, chess), 1);
        (, uint64 admitted,,,) = r.hot.recordHeader(impossible);
        assertEq(admitted, 0);
        assertTrue(curated.anyAtLeast(chess, 4));
        assertFalse(curated.anyAtLeast(chess, 5));
        assertTrue(gate.firstAtLeast(chess, 4));
    }

    function _idOf(bytes32 t, bytes memory body) internal pure returns (bytes32) {
        return keccak256(abi.encode(keccak256("efs/record/1"), t, keccak256(body)));
    }

    function test_shared_good_record_wrong_relation_is_visible_but_does_not_count() public {
        ReviewGate curated = _only(alice);
        ReviewGate second = _only(bob);
        _review(alice, chess, 4);
        _review(bob, chess, 5);
        bytes32 other = _review(alice, go, 5);
        Action[] memory acts = new Action[](1);
        acts[0] = EfsFiles.bind(Reviews.CURRENT, chess, Reviews.ROLE, other, 1);
        _execAs(alice, acts, new bytes[](1));
        (uint8 state, uint64 revision, bytes32 raw) =
            EfsRead.own(_realm(), _pid(alice), Coordinate(Reviews.CURRENT, chess, Reviews.ROLE));
        assertEq(state, 1);
        assertEq(revision, 2);
        assertEq(raw, other);
        assertFalse(curated.anyAtLeast(chess, 1), "invalid link also displaced Alice's old four");
        assertTrue(curated.anyAtLeast(go, 5));
        assertTrue(second.anyAtLeast(chess, 5));
        assertTrue(gate.anyAtLeast(chess, 5), "Bob qualifies under any");
        assertFalse(gate.firstAtLeast(chess, 1), "first does not silently fall through");
        _takeBack(alice, chess);
        assertTrue(gate.firstAtLeast(chess, 5), "explicit release permits fallback to Bob");
        acts[0] = EfsFiles.bind(Reviews.CURRENT, chess, Reviews.ROLE, other, 3);
        _execAs(alice, acts, new bytes[](1));
        assertFalse(curated.anyAtLeast(chess, 1), "a later restore must check the relation too");
        assertTrue(second.anyAtLeast(chess, 5));
    }

    function test_shared_same_record_is_not_one_voice() public {
        ReviewGate aliceOnly = _only(alice);
        ReviewGate bobOnly = _only(bob);
        bytes32 id = _review(alice, chess, 5);
        assertEq(id, _review(bob, chess, 5));
        _takeBack(alice, chess);
        assertFalse(aliceOnly.anyAtLeast(chess, 1));
        assertTrue(bobOnly.anyAtLeast(chess, 5));
        (, uint64 first,, uint64 occurrences,) = r.hot.recordHeader(id);
        assertTrue(first != 0);
        assertEq(occurrences, 2, "releasing a binding does not withdraw either publication");
    }

    // Same class of mismatch, this time at a coordinate with a mandatory final check.
    function test_shared_files_refusal_preserves_choice_and_rolls_back_new_record() public {
        bytes32 salt = keccak256("catalogue");
        bytes32 alt = keccak256("errata");
        bytes32 subject = Keys.subject(_pid(alice), salt);
        bytes32 other = Keys.subject(_pid(alice), alt);
        Action[] memory acts = new Action[](5);
        bytes[] memory data = new bytes[](5);
        acts[0] = _create(salt);
        acts[1] = _create(alt);
        (acts[2], data[2]) =
            _publish(T_ROOT, bytes.concat(abi.encode(subject, uint256(0)), "edition A"));
        (acts[3], data[3]) =
            _publish(T_ROOT, bytes.concat(abi.encode(subject, uint256(0)), "edition B"));
        bytes32 chosen = _id(T_ROOT, data[2]);
        bytes32 alternate = _id(T_ROOT, data[3]);
        acts[4] = _bind(Purpose.HEAD, subject, 0, chosen, 0);
        _execAs(alice, acts, data);
        (, uint64 first,,,) = r.hot.recordHeader(chosen);
        (, uint64 next,,,) = r.hot.recordHeader(alternate);
        assertTrue(first != 0 && next == first + 1);
        Coordinate memory where = Coordinate(Purpose.HEAD, subject, 0);
        (, uint64 rev, bytes32 selected) = EfsRead.own(_realm(), _pid(alice), where);
        assertEq(selected, chosen, "not the latest root");
        assertEq(rev, 1);
        acts = new Action[](2);
        data = new bytes[](2);
        (acts[0], data[0]) =
            _publish(T_ROOT, bytes.concat(abi.encode(other, uint256(0)), "edition C"));
        bytes32 mismatch = _id(T_ROOT, data[0]);
        acts[1] = _bind(Purpose.HEAD, subject, 0, mismatch, rev);
        (uint64 nonce,) = r.hot.nonceOf(_pid(alice));
        (uint64 count,) = _posting(F_BY_TYPE, typeIds[T_ROOT], 0);
        _refusedWith(
            alice,
            acts,
            data,
            abi.encodeWithSelector(
                E_INDEX_CALL.selector,
                abi.encodeWithSelector(E_FILES_FINAL.selector, uint8(8), uint8(1))
            )
        );
        (, uint64 badFirst,,,) = r.hot.recordHeader(mismatch);
        assertEq(badFirst, 0);
        (, uint64 afterRev, bytes32 afterId) = EfsRead.own(_realm(), _pid(alice), where);
        assertEq(afterRev, rev);
        assertEq(afterId, chosen);
        (uint64 afterNonce,) = r.hot.nonceOf(_pid(alice));
        assertEq(afterNonce, nonce);
        (uint64 afterCount,) = _posting(F_BY_TYPE, typeIds[T_ROOT], 0);
        assertEq(afterCount, count);
        // Same new root issued for the matching subject must succeed.
        acts[1] = _bind(Purpose.HEAD, other, 0, mismatch, 0);
        _execAs(alice, acts, data);
        (,, bytes32 nowSelected) =
            EfsRead.own(_realm(), _pid(alice), Coordinate(Purpose.HEAD, other, 0));
        assertEq(nowSelected, mismatch);
    }

    // This test is the fixture's controller. Ordinary Type registration grants no such power.
    function test_shared_even_exact_role_allows_wrong_subject() public {
        uint16 row = r.registry.declareRoleExpectation(Reviews.CURRENT, Reviews.ROLE, reviewType);
        bytes32 original = _review(alice, chess, 4);
        bytes32 foreignReview = _review(alice, go, 5);
        Action[] memory acts = new Action[](1);
        acts[0] = EfsFiles.bind(Reviews.CURRENT, chess, Reviews.ROLE, go, 1);
        (bytes32 goType,,,,) = r.hot.recordHeader(go);
        _refusedWith(
            alice,
            acts,
            new bytes[](1),
            abi.encodeWithSelector(E_TARGET_TYPE.selector, uint8(0), reviewType, goType, row)
        );
        Coordinate memory position = Coordinate(Reviews.CURRENT, chess, Reviews.ROLE);
        (, uint64 rev, bytes32 id) = EfsRead.own(_realm(), _pid(alice), position);
        assertEq(id, original);
        assertEq(rev, 1);
        acts[0] = EfsFiles.bind(Reviews.CURRENT, chess, Reviews.ROLE, foreignReview, 1);
        _execAs(alice, acts, new bytes[](1));
        (, rev, id) = EfsRead.own(_realm(), _pid(alice), position);
        assertEq(id, foreignReview);
        assertEq(rev, 2);
        assertFalse(gate.anyAtLeast(chess, 1));
        assertTrue(gate.anyAtLeast(go, 5));
    }

    function _checkOccurrence(uint64 n, uint8 kind, bytes32 target, address who)
        internal
        view
        returns (uint64)
    {
        (Status status, AdmissionRow memory row) = reads.admission(address(r.ledger), n);
        assertTrue(status == Status.PRESENT);
        assertEq(row.kind, kind);
        assertEq(row.a, target);
        Evidence memory evidence;
        (status, evidence) = reads.evidence(address(r.ledger), row.publication);
        assertTrue(status == Status.PRESENT);
        assertEq(evidence.principalId, _pid(who));
        return row.publication;
    }

    // One selected Record, two BINDs, one issuance. Read everything in the same ledger state.
    function test_shared_selection_does_not_imply_issuance() public {
        bytes32 id = _review(bob, chess, 5);
        Action[] memory a = new Action[](1);
        a[0] = EfsFiles.bind(Reviews.CURRENT, chess, Reviews.ROLE, id, 0);
        _execAs(alice, a, new bytes[](1));

        assertTrue(_only(alice).firstAtLeast(chess, 5));
        bytes32 pos = Keys.position(Reviews.CURRENT, chess, Reviews.ROLE);
        (, uint64 issued,, uint64 count,) = r.hot.recordHeader(id);
        assertEq(count, 1);
        uint64 publication = _checkOccurrence(issued, ActionKind.PUBLISH, id, bob);
        (,, uint64 bobBind,,,,,) = r.hot.head(Keys.binding(_pid(bob), pos));
        assertGt(bobBind, issued);
        assertEq(_checkOccurrence(bobBind, ActionKind.BIND, id, bob), publication);
        (uint8 state, uint64 rev, uint64 aliceBind, uint8 kind,,, bytes32 selected,) =
            r.hot.head(Keys.binding(_pid(alice), pos));
        assertEq(state, 1);
        assertEq(rev, 1);
        assertEq(kind, 1);
        assertEq(selected, id);
        assertGt(aliceBind, bobBind);
        assertGt(_checkOccurrence(aliceBind, ActionKind.BIND, id, alice), publication);
        assertEq(r.hot.bodyWord(selected, 0), chess);
        assertEq(uint256(r.hot.bodyWord(selected, 1)), 5);
    }

    function _firstAdmission(uint64 publication) internal view returns (uint64) {
        (Status s, Evidence memory e) = reads.evidence(address(r.ledger), publication);
        assertTrue(s == Status.PRESENT);
        return e.firstAdmission;
    }

    function _active(uint64 issuance) internal view returns (bool) {
        (Status s, AdmissionRow memory row) = reads.admission(address(r.ledger), issuance);
        assertTrue(s == Status.PRESENT && row.kind == ActionKind.PUBLISH);
        return !row.withdrawn;
    }

    function _creditTrial(bool reverse, bool separate) internal {
        // Alice issues without binding. Bob issues the exact same bytes and binds them.
        Action[] memory one = new Action[](1);
        bytes[] memory data = new bytes[](1);
        data[0] = Reviews.body(chess, 5);
        bytes32 id = _idOf(reviewType, data[0]);
        one[0] = EfsNative.publishAction(reviewType, data[0]);
        uint64 aliceIssue = _firstAdmission(_execAs(alice, one, data));
        (Action[] memory b, bytes[] memory bodies,) = Reviews.review(reviewType, chess, 5, 0);
        uint64 bobIssue = _firstAdmission(_execAs(bob, b, bodies));
        _checkOccurrence(aliceIssue, ActionKind.PUBLISH, id, alice);
        _checkOccurrence(bobIssue, ActionKind.PUBLISH, id, bob);
        assertTrue(_active(aliceIssue) && _active(bobIssue));
        assertEq(_revision(alice, chess), 0);

        Action memory bind = EfsFiles.bind(Reviews.CURRENT, chess, Reviews.ROLE, id, 0);
        Action memory retract = EfsNative.withdrawAction(aliceIssue);
        uint64 bindAt;
        uint64 withdrawnAt;
        if (separate) {
            one[0] = bind;
            bindAt = _firstAdmission(_execAs(alice, one, new bytes[](1)));
            assertTrue(_active(aliceIssue));
            assertTrue(_only(alice).firstAtLeast(chess, 5));
            one[0] = retract;
            withdrawnAt = _firstAdmission(_execAs(alice, one, new bytes[](1)));
        } else {
            Action[] memory two = new Action[](2);
            two[reverse ? 1 : 0] = bind;
            two[reverse ? 0 : 1] = retract;
            uint64 first = _firstAdmission(_execAs(alice, two, new bytes[](2)));
            bindAt = first + (reverse ? 1 : 0);
            withdrawnAt = first + (reverse ? 0 : 1);
        }
        uint64 bp = _checkOccurrence(bindAt, ActionKind.BIND, id, alice);
        uint64 wp =
            _checkOccurrence(withdrawnAt, ActionKind.WITHDRAW, bytes32(uint256(aliceIssue)), alice);
        if (separate) assertGt(wp, bp);
        else assertEq(wp, bp);
        assertEq(bindAt > withdrawnAt, reverse);
        assertFalse(_active(aliceIssue));
        assertTrue(_active(bobIssue));
        (,,, uint64 count,) = r.hot.recordHeader(id);
        assertEq(count, 1);
        bytes32 pos = Keys.position(Reviews.CURRENT, chess, Reviews.ROLE);
        (uint8 state, uint64 rev, uint64 current,,,, bytes32 selected,) =
            r.hot.head(Keys.binding(_pid(alice), pos));
        assertEq(state, 1);
        assertEq(rev, 1);
        assertEq(current, bindAt);
        assertEq(selected, id);
        assertTrue(_only(alice).firstAtLeast(chess, 5));
    }

    function test_shared_bind_then_withdraw_in_one_publication() public {
        _creditTrial(false, false);
    }

    function test_shared_withdraw_then_bind_in_one_publication() public {
        _creditTrial(true, false);
    }

    function test_shared_withdraw_in_later_publication() public {
        _creditTrial(false, true);
    }

    function test_shared_refused_restore_preserves_release() public {
        uint16 row = r.registry.declareRoleExpectation(Reviews.CURRENT, Reviews.ROLE, reviewType);
        _review(alice, chess, 4);
        _takeBack(alice, chess);
        bytes32 key = Keys.binding(_pid(alice), Keys.position(Reviews.CURRENT, chess, Reviews.ROLE));
        (uint8 state, uint64 rev, uint64 releaseAt,,,,,) = r.hot.head(key);
        assertEq(state, 3);
        assertEq(rev, 2);
        Action[] memory a = new Action[](1);
        a[0] = EfsFiles.bind(Reviews.CURRENT, chess, Reviews.ROLE, go, rev);
        (bytes32 wrongType,,,,) = r.hot.recordHeader(go);
        _refusedWith(
            alice,
            a,
            new bytes[](1),
            abi.encodeWithSelector(E_TARGET_TYPE.selector, uint8(0), reviewType, wrongType, row)
        );
        (uint8 afterState, uint64 afterRev, uint64 afterAt,,,, bytes32 target,) = r.hot.head(key);
        assertEq(afterState, state);
        assertEq(afterRev, rev);
        assertEq(afterAt, releaseAt);
        assertEq(target, bytes32(0));
        assertFalse(_only(alice).firstAtLeast(chess, 1));
    }
}
