// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;
import {Layout} from "../../src/core/layout/Layout.sol";
import {MoveBase} from "./BeforeMove.t.sol";
import {LabBook} from "./LabBook.sol";
import {
    Action,
    ActionKind,
    Coordinate,
    Intent,
    Native,
    Purpose
} from "../../src/interfaces/Actions.sol";
import {ILedger} from "../../src/interfaces/ILedger.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {ILedgerCommitments} from "../../src/interfaces/ILedgerCommitments.sol";
import {
    PublicationView,
    Evidence,
    AdmissionRow,
    RecordHeader
} from "../../src/interfaces/Views.sol";
import {Selection} from "../../src/interfaces/Readers.sol";
import {Status} from "../../src/interfaces/Results.sol";
import {AlreadyAdmitted, E_NONCE} from "../../src/interfaces/Errors.sol";
import {LedgerReads} from "../../src/readers/LedgerReads.sol";
import {LedgerViews} from "../../src/readers/LedgerViews.sol";
import {LensReader} from "../../src/readers/LensReader.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";
import {EfsTopics} from "../../src/lib/EfsTopics.sol";

// This guest gets one known issuance, a pinned ledger and read facets.
// A page gap and a missing scope receipt are separate outcomes.
contract GuestMove {
    function profile(
        address l,
        LedgerReads reads,
        LedgerViews views,
        uint64 point,
        bytes32 work,
        bytes32 text,
        uint64 cap
    ) external view returns (bytes32 id, uint64[] memory found, bool complete) {
        (Status ok, AdmissionRow memory row) = reads.admission(l, point);
        require(
            ok == Status.PRESENT && row.kind == ActionKind.PUBLISH && row.a == work && row.leaf == 0
        );
        (Status got, Evidence memory e) = reads.evidence(l, row.publication);
        require(got == Status.PRESENT && e.firstAdmission == point && e.leafCount == 1);
        id = e.principalId;
        (Status check, uint64 ord, bytes32 d) = reads.publicationAt(l, id, e.nonce);
        require(check == Status.PRESENT && ord == row.publication && d == e.intentDigest);
        (uint64 end,) = ILedgerHot(l).nonceOf(id);
        require(e.nonce < end);
        (Status exactOk, RecordHeader memory target) = reads.recordHeader(l, work);
        require(exactOk == Status.PRESENT && target.typeId == text);
        complete = end <= cap;
        uint64 n = complete ? end : cap;
        found = new uint64[](n);
        uint256 hits;
        for (uint64 i; i < n; ++i) {
            (Status st, PublicationView memory pub) = views.publication(l, id, i);
            require(
                st == Status.PRESENT && pub.evidence.nonce == i && pub.evidence.principalId == id
            );
            (Status yes, uint64 ordinal, bytes32 digest) = reads.publicationAt(l, id, i);
            require(
                yes == Status.PRESENT && ordinal == pub.ordinal
                    && digest == pub.evidence.intentDigest
            );
            if (pub.admissions.length != 1 || pub.admissions[0].kind != ActionKind.PUBLISH) {
                continue;
            }
            AdmissionRow memory a = pub.admissions[0];
            require(a.publication == pub.ordinal && a.leaf == 0);
            (Status seen, AdmissionRow memory exact) =
                reads.admission(l, pub.evidence.firstAdmission);
            require(
                seen == Status.PRESENT && keccak256(abi.encode(exact)) == keccak256(abi.encode(a))
            );
            (Status sr, RecordHeader memory h) = reads.recordHeader(l, a.a);
            require(sr == Status.PRESENT);
            if (h.typeId == text) found[hits++] = pub.evidence.firstAdmission;
        }
        assembly ("memory-safe") { mstore(found, hits) }
    }

    function proof(
        address l,
        LedgerViews views,
        bytes32 trustedExecutionSet,
        bytes32 id,
        uint64 nonce,
        bytes32 reviewed,
        LabBook.Stamp calldata s
    ) external view returns (bool issued, bool scope) {
        (Status ok, PublicationView memory v) = views.publication(l, id, nonce);
        Evidence memory e = v.evidence;
        if (
            ok != Status.PRESENT || e.principalId != id || e.nonce != nonce
                || e.intentDigest != reviewed || e.publicationId != Keys.publicationId(id, reviewed)
        ) return (false, false);
        issued = true;
        if (trustedExecutionSet == 0 || e.executionSet != trustedExecutionSet) {
            return (true, false);
        }
        scope =
            ((e.proofKind == 250 && e.verifierProfile == 65001 && e.submitter == s.actor)
                    || (e.proofKind == 251 && e.verifierProfile == 65002)) && s.root == id
                && s.nonce == nonce && s.ledger == l && s.digest == reviewed
                && s.actionHash == e.actionsHash && e.witness0 == s.permit
                && keccak256(abi.encode(s)) == e.witness1;
    }
}

// An account with two explicit invocations. Its pre-existing session can
// publish only to the wallet's own byline. Full account policy is trusted.
contract WalletB {
    address immutable owner;
    address immutable agent;

    constructor(address o, address a) {
        owner = o;
        agent = a;
    }

    function callAsOwner(address to, bytes calldata data) external {
        require(msg.sender == owner);
        (bool ok,) = to.call(data);
        require(ok);
    }

    function ownText(ILedger l, Action[] calldata a, bytes[] calldata b, Native calldata c)
        external
    {
        require(msg.sender == agent && a.length == 1 && a[0].kind == ActionKind.PUBLISH);
        l.execute(a, b, c, "");
    }
}

contract MoveTest is MoveBase {
    LabBook internal book;
    bytes32 internal text;
    uint64 internal until;
    address internal phone;
    address internal laptop;
    address internal rescue;

    function setUp() public override {
        super.setUp();
        book = r.k.ingress.lab();
        text = typeIds[T_TEXT];
        book.fixture(address(r.ledger), text);
        (phone, laptop, rescue) = (makeAddr("phone"), makeAddr("laptop"), makeAddr("rescue"));
        until = uint64(block.timestamp + 24 hours);
    }

    function enter(address c, bool requireC) internal {
        vm.prank(aRoot, aRoot);
        book.enroll(c, requireC);
    }

    function allow(address owner, address actor, bool on) internal {
        vm.prank(owner);
        book.setPost(actor, on);
    }

    function offer(address who, address to, bool keep) internal returns (bytes32) {
        vm.prank(who);
        book.propose(to, keep, until);
        return book.proposal();
    }

    function move(address who, address to, bool keep) internal {
        bytes32 id = offer(who, to, keep);
        vm.prank(to);
        book.accept(id, keep, until);
    }

    function named(address actor, Action[] memory a, bytes[] memory b)
        internal
        view
        returns (bytes memory data, bytes32 digest)
    {
        Intent memory i = intent(a);
        i.verifierProfile = 65001;
        i.authorityId = book.permit(actor);
        i.authEpoch = book.epoch();
        digest = encoder.intentDigest(i, keccak256(abi.encode(a)));
        data = abi.encodeCall(ILedger.executeSigned, (i, a, b, "", ""));
    }

    function plan(address actor, bytes memory msg_)
        internal
        view
        returns (bytes memory data, bytes32 digest)
    {
        (Action[] memory a, bytes[] memory b) = note(msg_);
        return named(actor, a, b);
    }

    function pub(bytes32 id, uint64 n) internal view returns (PublicationView memory v) {
        Status st;
        (st, v) = views.publication(address(r.ledger), id, n);
        require(st == Status.PRESENT);
    }

    function home(bytes32 id, bytes32 subject, bytes32 purpose, bytes32 role)
        internal
        returns (Selection memory sel)
    {
        bytes32[] memory lens = new bytes32[](1);
        lens[0] = id;
        (, sel) = new LensReader(address(r.ledger), address(views), address(reads))
            .resolve(lens, Coordinate(purpose, subject, role), _unbound());
    }

    function test_HandoffPreservesRetryAndSeparatesActors() public {
        bytes memory old = direct(aRoot, "one");
        bytes memory conflict = direct(aRoot, "other");
        (uint64 oldPub,) = sendAs(aRoot, old);
        bytes memory originalSig = signedNote("two", KEY_A);
        (uint64 sigPub,) = sendAs(bob, originalSig);
        sendAs(bWallet, direct(bWallet, "before"));
        sendAs(bWallet, direct(bWallet, "another"));
        assertEq(next(A), next(B));
        PublicationView memory beforeA = pub(A, 0);
        bytes memory queued = signedNote("waiting", KEY_A);
        bytes memory waiting = direct(aRoot, "waiting");
        uint256 pre = vm.snapshotState();
        sendAs(bob, queued);
        assertTrue(vm.revertToState(pre));
        enter(rescue, false);
        move(aRoot, bWallet, true);
        assertEq(next(A), 2);
        refused(bob, queued, LabBook.Denied.selector);
        refused(bob, signedNote("fresh", KEY_A), LabBook.Denied.selector);
        refused(aRoot, waiting, LabBook.Denied.selector);
        assertEq(
            refused(aRoot, old, AlreadyAdmitted.selector),
            abi.encodeWithSelector(AlreadyAdmitted.selector, oldPub)
        );
        assertEq(
            refused(bob, originalSig, AlreadyAdmitted.selector),
            abi.encodeWithSelector(AlreadyAdmitted.selector, sigPub)
        );
        refused(aRoot, conflict, E_NONCE.selector);

        (bytes memory data, bytes32 digest) = plan(bWallet, "same");
        sendAs(bWallet, direct(bWallet, "same"));
        assertEq(next(A), 2);
        assertEq(next(B), 3);
        // Assume the publishing app loses this response.
        sendAs(bWallet, data);
        assertEq(next(A), 3);
        assertEq(next(B), 3);
        GuestMove fresh = new GuestMove();
        LabBook.Stamp memory s = book.receipt(2);
        (bool issued, bool scope) =
            fresh.proof(address(r.ledger), views, r.hot.executionSet(), B, 2, digest, s);
        assertFalse(issued || scope);
        (issued, scope) =
            fresh.proof(address(r.ledger), views, r.hot.executionSet(), A, 2, digest, s);
        assertTrue(issued && scope && !s.limited && s.actor == bWallet);
        PublicationView memory via = pub(A, 2);
        PublicationView memory own = pub(B, 2);
        assertEq(via.admissions[0].a, own.admissions[0].a);
        assertEq(via.admissions[0].a, Keys.record(text, "same"));
        assertNotEq(via.ordinal, own.ordinal);
        assertEq(via.evidence.author, aRoot);
        assertEq(via.evidence.submitter, bWallet);
        bytes32 bodyId = Keys.record(text, "same");
        (bytes32 aName, uint64[] memory aPosts, bool seenA) = fresh.profile(
            address(r.ledger), reads, views, via.evidence.firstAdmission, bodyId, text, 8
        );
        (bytes32 bName, uint64[] memory bPosts, bool seenB) = fresh.profile(
            address(r.ledger), reads, views, own.evidence.firstAdmission, bodyId, text, 8
        );
        assertTrue(aName == A && bName == B && seenA && seenB);
        assertEq(aPosts.length, 3);
        assertEq(bPosts.length, 3);
        for (uint64 n; n < 3; ++n) {
            assertEq(aPosts[n], pub(A, n).evidence.firstAdmission);
            assertEq(bPosts[n], pub(B, n).evidence.firstAdmission);
        }
        (bytes32 originName, uint64[] memory sameHome, bool seenOld) = fresh.profile(
            address(r.ledger),
            reads,
            views,
            beforeA.evidence.firstAdmission,
            Keys.record(text, "one"),
            text,
            8
        );
        assertTrue(originName == A && seenOld);
        assertEq(abi.encode(aPosts), abi.encode(sameHome));
        assertEq(
            abi.encode(beforeA.evidence, beforeA.admissions),
            abi.encode(pub(A, 0).evidence, pub(A, 0).admissions)
        );
        assertEq(
            refused(bWallet, data, AlreadyAdmitted.selector),
            abi.encodeWithSelector(AlreadyAdmitted.selector, via.ordinal)
        );
        s.generation++;
        (issued, scope) =
            fresh.proof(address(r.ledger), views, r.hot.executionSet(), A, 2, digest, s);
        assertTrue(issued && !scope);
    }

    function test_FileHeadAndOppositeMask() public {
        bytes32 t = _regPath("here", 1)[0];
        _deny(aRoot, t, things[0]);
        _tag(bWallet, t, things[0]);
        (Action[] memory a, bytes[] memory b, bytes32 file, bytes32 root) =
            EfsFiles.createFile(ft, A, A, bytes32(uint256(9)), "map", "v1", true);
        _execAs(aRoot, a, b);
        assertEq(home(A, file, Purpose.HEAD, 0).target, root);
        enter(rescue, false);
        move(aRoot, bWallet, true);
        assertTrue(home(A, t, Purpose.TAG, things[0]).status == Status.MASKED);
        assertTrue(home(B, t, Purpose.TAG, things[0]).status == Status.PRESENT);
        assertEq(home(A, A, Purpose.FOLDER, keccak256("map")).target, file);
        bytes32 child;
        (a, b, child) = EfsFiles.edit(ft, file, root, "v2", 1);
        (bytes memory data,) = named(bWallet, a, b);
        sendAs(bWallet, data);
        assertEq(home(A, file, Purpose.HEAD, 0).target, child);
        assertTrue(home(B, file, Purpose.HEAD, 0).status == Status.ABSENT_PROVEN);
        assertEq(home(A, A, Purpose.FOLDER, keccak256("map")).principalId, A);
        assertEq(next(A), 3);
        assertEq(next(B), 1);
    }

    function test_SeparateGrantsGuestAndStaleWork() public {
        enter(rescue, false);
        allow(aRoot, phone, true);
        allow(aRoot, laptop, true);
        assertEq(next(A), 0);
        (bytes memory old,) = plan(phone, "old");
        allow(aRoot, phone, false);
        refused(phone, old, LabBook.Denied.selector);
        allow(aRoot, phone, true);
        refused(phone, old, LabBook.Denied.selector);
        (bytes memory one, bytes32 first) = plan(phone, "same");
        (bytes memory concurrent,) = plan(laptop, "same");
        (, uint64 x) = sendAs(phone, one);
        refused(laptop, concurrent, E_NONCE.selector);
        (bytes memory two,) = plan(laptop, "same");
        (, uint64 y) = sendAs(laptop, two);
        (bytes memory delayed,) = plan(phone, "queued");
        allow(aRoot, phone, false);
        refused(phone, delayed, LabBook.Denied.selector);
        move(aRoot, bWallet, true);
        (bytes memory three,) = plan(laptop, "third");
        (, uint64 z) = sendAs(laptop, three);
        sendAs(phone, direct(phone, "personal"));
        GuestMove fresh = new GuestMove();
        bytes32 work = Keys.record(text, "same");
        (bytes32 owner, uint64[] memory xs, bool all) =
            fresh.profile(address(r.ledger), reads, views, x, work, text, 8);
        (bytes32 other, uint64[] memory ys, bool full) =
            fresh.profile(address(r.ledger), reads, views, y, work, text, 8);
        assertTrue(owner == A && other == A && all && full && xs.length == 3);
        assertEq(abi.encode(xs), abi.encode(ys));
        assertEq(xs[0], x);
        assertEq(xs[1], y);
        assertEq(xs[2], z);
        (, uint64[] memory prefix, bool complete) =
            fresh.profile(address(r.ledger), reads, views, y, work, text, 1);
        assertFalse(complete);
        assertEq(prefix.length, 1);
        assertEq(next(Keys.principal(phone)), 1);
        LabBook.Stamp memory s = book.receipt(0);
        (bool issued, bool scope) =
            fresh.proof(address(r.ledger), views, r.hot.executionSet(), A, 0, first, s);
        assertTrue(issued && scope && s.limited);
        s.generation++;
        (issued, scope) =
            fresh.proof(address(r.ledger), views, r.hot.executionSet(), A, 0, first, s);
        assertTrue(issued && !scope);
    }

    function test_StolenManagerCannotRestoreEvenWithPendingMove() public {
        enter(rescue, false);
        allow(aRoot, phone, true);
        bytes32 pending = offer(aRoot, bWallet, true);
        (bytes memory queued,) = plan(phone, "waiting");
        (bytes memory old,) = plan(aRoot, "old manager");
        vm.prank(rescue);
        book.stop();
        vm.expectRevert();
        vm.prank(bWallet);
        book.accept(pending, true, until);
        vm.expectRevert();
        vm.prank(aRoot);
        book.propose(bWallet, false, until);
        vm.expectRevert();
        vm.prank(rescue);
        book.propose(bWallet, true, until);
        assertTrue(book.stopped());
        refused(phone, queued, LabBook.Denied.selector);
        refused(aRoot, old, LabBook.Denied.selector);
        move(rescue, bWallet, false);
        vm.expectRevert();
        book.permit(phone);
        allow(bWallet, phone, true);
        refused(phone, queued, LabBook.Denied.selector);
        (bytes memory fresh,) = plan(phone, "waiting");
        sendAs(phone, fresh);
        assertEq(next(A), 1);
    }

    function test_PlannedMovePolicyExpiryAndReturn() public {
        enter(rescue, true);
        vm.expectRevert();
        vm.prank(aRoot);
        book.propose(bWallet, true, until);
        bytes32 pending = offer(rescue, bWallet, true);
        allow(aRoot, laptop, true);
        vm.expectRevert();
        vm.prank(bWallet);
        book.accept(pending, true, until);
        pending = offer(rescue, bWallet, true);
        vm.expectRevert();
        vm.prank(bWallet);
        book.accept(pending, false, until);
        vm.expectRevert();
        vm.prank(bob);
        book.accept(pending, true, until);
        vm.warp(until + 1);
        vm.expectRevert();
        vm.prank(bWallet);
        book.accept(pending, true, until);
        until += 1 days;
        (bytes memory old,) = plan(aRoot, "return");
        move(rescue, bWallet, true);
        move(rescue, aRoot, true);
        refused(aRoot, old, LabBook.Denied.selector);
        refused(aRoot, direct(aRoot, "return"), LabBook.Denied.selector);
        (bytes memory fresh,) = plan(aRoot, "return");
        sendAs(aRoot, fresh);
        assertEq(next(A), 1);
    }

    function test_RecoveryWinsAfterCompetingMove() public {
        enter(rescue, false);
        allow(aRoot, laptop, true);
        move(aRoot, bWallet, true);
        (bytes memory fromB,) = plan(bWallet, "pending");
        vm.prank(rescue);
        book.stop();
        refused(bWallet, fromB, LabBook.Denied.selector);
        move(rescue, carol, false);
        assertEq(book.manager(), carol);
        assertEq(book.backup(), rescue);
        vm.expectRevert();
        book.permit(laptop);
        (bytes memory fromC,) = plan(carol, "fresh");
        sendAs(carol, fromC);
    }

    function test_NoRecoveryWithoutPriorAuthority() public {
        (, uint64 at_) = sendAs(aRoot, direct(aRoot, "original"));
        enter(address(0), false);
        vm.expectRevert();
        vm.prank(rescue);
        book.stop();
        vm.expectRevert();
        vm.prank(bWallet);
        book.propose(bWallet, false, until);
        (bytes32 id, uint64[] memory pts, bool all) = new GuestMove()
            .profile(address(r.ledger), reads, views, at_, Keys.record(text, "original"), text, 4);
        assertTrue(all && pts.length == 1 && id == A);
    }

    function test_PostOnlyDoesNotConferOtherEffects() public {
        bytes32 t = _regPath("poll", 1)[0];
        enter(rescue, false);
        allow(aRoot, phone, true);
        vm.expectRevert();
        vm.prank(phone);
        book.setPost(bob, true);
        vm.expectRevert();
        vm.prank(phone);
        book.propose(bob, true, until);
        Action[] memory a = new Action[](2);
        bytes[] memory b = new bytes[](2);
        (a[0], b[0]) = _publish(T_TEXT, "hello");
        a[1] = EfsTopics.tag(t, things[1], 0, 0);
        (bytes memory both,) = named(phone, a, b);
        refused(phone, both, LabBook.Denied.selector);
        (bytes memory single,) = named(phone, _one(a[1]), new bytes[](1));
        refused(phone, single, LabBook.Denied.selector);
        (bytes memory publish,) = plan(phone, "hello");
        sendAs(phone, publish);
        Action memory x;
        x.kind = ActionKind.WITHDRAW;
        x.target = bytes32(uint256(pub(A, 0).evidence.firstAdmission));
        (bytes memory drop,) = named(phone, _one(x), new bytes[](1));
        refused(phone, drop, LabBook.Denied.selector);
        assertFalse(pub(A, 0).admissions[0].withdrawn);
        assertTrue(home(A, t, Purpose.TAG, things[1]).status == Status.ABSENT_PROVEN);
        assertEq(book.receipt(1).ledger, address(0));
    }

    function test_AccountBWithOwnSession() public {
        WalletB w = new WalletB(bWallet, bob);
        bytes32 personal = Keys.contractPrincipal(r.hot.realmOrigin(), address(w));
        (Action[] memory a, bytes[] memory b) = note("personal");
        Native memory c;
        vm.prank(bob);
        w.ownText(r.ledger, a, b, c);
        enter(rescue, false);
        bytes32 pending = offer(aRoot, address(w), false);
        bytes memory acceptance = abi.encodeCall(LabBook.accept, (pending, false, until));
        vm.expectRevert();
        vm.prank(bob);
        w.callAsOwner(address(book), acceptance);
        vm.prank(bWallet);
        w.callAsOwner(address(book), acceptance);
        (bytes memory forA,) = plan(address(w), "via B");
        vm.expectRevert();
        vm.prank(bob);
        w.callAsOwner(address(r.ledger), forA);
        vm.prank(bWallet);
        w.callAsOwner(address(r.ledger), forA);
        assertEq(next(A), 1);
        assertEq(next(personal), 1);
        c.nonce = 1;
        vm.prank(bob);
        w.ownText(r.ledger, a, b, c);
        assertEq(next(A), 1);
        assertEq(next(personal), 2);
        assertEq(pub(A, 0).evidence.submitter, address(w));
        assertEq(pub(personal, 1).evidence.principalId, personal);
    }

    uint256 private constant DEVICE = 0xDA712;

    function signedPost(bytes memory note_, uint256 key)
        private
        view
        returns (bytes memory data, bytes32 digest)
    {
        (Action[] memory a, bytes[] memory b) = note(note_);
        Intent memory i = intent(a);
        i.verifierProfile = 65002;
        i.authorityId = book.permit(vm.addr(key));
        i.authEpoch = book.epoch();
        digest = encoder.intentDigest(i, keccak256(abi.encode(a)));
        bytes32 domain = r.hot.extsload(bytes32(Layout.LEDGER_REALM_DOMAINSEPARATOR_SLOT));
        (uint8 v, bytes32 x, bytes32 y) =
            vm.sign(key, encoder.signingDigest(domain, i, keccak256(abi.encode(a))));
        return
            (
                abi.encodeCall(ILedger.executeSigned, (i, a, b, "", abi.encodePacked(x, y, v))),
                digest
            );
    }

    function test_RealSignatureStopBeforeFirstUseAndAfterReturn() public {
        address device = vm.addr(DEVICE);
        enter(rescue, false);
        allow(aRoot, device, true);
        (bytes memory waiting,) = signedPost("never sent", DEVICE);
        uint256 ok = vm.snapshotState();
        sendAs(carol, waiting);
        assertEq(next(A), 1);
        require(vm.revertToState(ok));
        allow(aRoot, device, false);
        refused(carol, waiting, LabBook.Denied.selector);
        allow(aRoot, device, true);
        refused(carol, waiting, LabBook.Denied.selector);
        (bytes memory again,) = signedPost("never sent", DEVICE);
        move(aRoot, bWallet, true);
        move(bWallet, aRoot, true);
        refused(carol, again, LabBook.Denied.selector);
        assertEq(next(A), 0);
        (bytes memory fresh,) = signedPost("never sent", DEVICE);
        sendAs(carol, fresh);
        assertEq(next(A), 1);
    }

    function test_CopySecondAfterMoveAndExport() public {
        address device = vm.addr(DEVICE);
        sendAs(aRoot, direct(aRoot, "earlier"));
        enter(rescue, false);
        allow(aRoot, device, true);
        (bytes memory one,) = signedPost("same", DEVICE);
        sendAs(carol, one);
        (bytes memory two, bytes32 digest) = signedPost("same", DEVICE);
        (, uint64 second) = sendAs(carol, two);
        move(aRoot, bWallet, true);
        allow(bWallet, device, false);
        PublicationView memory v = pub(A, 2);
        assertEq(v.admissions[0].a, pub(A, 1).admissions[0].a);
        assertNotEq(v.evidence.publicationId, pub(A, 1).evidence.publicationId);
        assertEq(v.evidence.submitter, carol);
        assertEq(v.evidence.firstAdmission, second);
        LabBook.Stamp memory stamp = book.receipt(2);
        GuestMove fresh = new GuestMove();
        (bool issued, bool allowed) =
            fresh.proof(address(r.ledger), views, r.hot.executionSet(), A, 2, digest, stamp);
        assertTrue(issued && allowed && stamp.actor == device && stamp.limited);
        (issued, allowed) = fresh.proof(address(r.ledger), views, bytes32(0), A, 2, digest, stamp);
        assertTrue(issued && !allowed);
        (issued, allowed) = fresh.proof(
            address(r.ledger), views, r.hot.executionSet(), A, 2, digest, book.receipt(1)
        );
        assertTrue(issued && !allowed);
        LabBook.Stamp memory missing;
        (issued, allowed) =
            fresh.proof(address(r.ledger), views, r.hot.executionSet(), A, 2, digest, missing);
        assertTrue(issued && !allowed);
        // A different local Realm has its own actor and clock, no Alice grant.
        Realm memory dst = _realm(keccak256("copy-destination"));
        _register(dst);
        require(dst.hot.realmOrigin() != r.hot.realmOrigin());
        (Action[] memory a, bytes[] memory b) = note("same");
        Native memory c;
        vm.prank(bob, bob);
        (uint64 destPub,) = dst.ledger.execute(a, b, c, "");
        (Status st, PublicationView memory copy) =
            views.publication(address(dst.ledger), Keys.principal(bob), 0);
        assertTrue(st == Status.PRESENT && copy.ordinal == destPub);
        assertEq(copy.admissions[0].a, v.admissions[0].a);
        (uint64 none,) = dst.hot.nonceOf(A);
        assertEq(none, 0);
        assertNotEq(copy.evidence.principalId, A);
        // This fixture exports a detached pairing, not a destination-certified source credit.
        exportFacts(v, copy, stamp, two, dst);
    }

    function exportFacts(
        PublicationView memory v,
        PublicationView memory copy,
        LabBook.Stamp memory stamp,
        bytes memory callData,
        Realm memory dst
    ) private {
        bytes32 domain = r.hot.extsload(bytes32(Layout.LEDGER_REALM_DOMAINSEPARATOR_SLOT));
        emit log_named_bytes(
            "KMsource",
            abi.encode(
                address(r.ledger),
                r.hot.realmId(),
                r.hot.realmOrigin(),
                r.hot.executionSet(),
                domain,
                address(book),
                address(book).codehash,
                address(encoder).codehash,
                text,
                book.seq(),
                book.head(),
                r.hot.indexGeneration(),
                block.chainid
            )
        );
        emit log_named_bytes(
            "KMtarget", abi.encode(v.evidence, v.ordinal, v.admissions[0], v.effectsHash)
        );
        emit log_named_bytes(
            "KMfirst", abi.encode(pub(A, 1).evidence, pub(A, 1).ordinal, pub(A, 1).admissions[0])
        );
        emit log_named_bytes("KMstamp", abi.encode(stamp));
        emit log_named_bytes("KMcall", callData);
        emit log_named_bytes(
            "KMcopy",
            abi.encode(
                address(dst.ledger),
                dst.hot.realmOrigin(),
                copy.evidence,
                copy.ordinal,
                copy.admissions[0],
                copy.effectsHash
            )
        );
        for (uint64 i = 1; i <= book.seq(); ++i) {
            emit log_named_bytes("KMstep", abi.encode(book.changeAt(i)));
        }
    }

    function test_FailedAdmissionLeavesNoReceiptAndNoTransfer() public {
        enter(rescue, false);
        allow(aRoot, phone, true);
        (Action[] memory a, bytes[] memory b) = note("intended");
        (bytes memory ok,) = named(phone, a, b);
        b[0] = "different";
        (bytes memory bad,) = named(phone, a, b);
        refused(phone, bad, 0);
        assertEq(book.receipt(0).ledger, address(0));
        assertEq(next(A), 0);
        sendAs(phone, ok);
        assertEq(next(A), 1);
        offer(aRoot, bWallet, true);
        assertEq(book.manager(), aRoot);
        vm.expectRevert();
        book.permit(bWallet);
    }

    function promotion(bool prior) private {
        if (prior) book.comparePrevious();
        enter(rescue, false);
        allow(aRoot, bWallet, true);
        allow(aRoot, laptop, true);
        (bytes memory queued,) = plan(bWallet, "keep?");
        move(aRoot, bWallet, true);
        (bytes memory asManager,) = plan(bWallet, "manager");
        move(bWallet, carol, true);
        refused(bWallet, queued, LabBook.Denied.selector);
        refused(bWallet, asManager, LabBook.Denied.selector);
        if (prior) {
            // With the previous keep-all comparison a NEW request succeeds.
            (bytes memory again,) = plan(bWallet, "fresh after leaving");
            sendAs(bWallet, again);
            assertTrue(book.receipt(0).limited);
            assertEq(book.receipt(0).generation, 1);
        } else {
            vm.expectRevert(LabBook.Denied.selector);
            book.permit(bWallet);
            (uint64 gen,, bool active) = book.grants(bWallet);
            assertTrue(gen == 2 && !active);
            assertEq(book.changeAt(5).op, 8);
            allow(carol, bWallet, true);
            (bytes memory reauthorized,) = plan(bWallet, "after fresh grant");
            sendAs(bWallet, reauthorized);
            assertEq(book.receipt(0).generation, 3);
        }
        (bytes memory unrelated,) = plan(laptop, "still allowed");
        sendAs(laptop, unrelated);
        assertEq(book.receipt(1).actor, laptop);
        assertEq(book.receipt(1).generation, 1);
        vm.prank(rescue);
        book.stop();
        move(rescue, aRoot, false);
        vm.expectRevert(LabBook.Denied.selector);
        book.permit(laptop);
        vm.expectRevert(LabBook.Denied.selector);
        book.permit(bWallet);
    }

    function test_KeepAllMakesOldPostingGrantEffectiveAfterLeaving() public {
        promotion(true);
    }

    function test_ConsumeGrantOnPromotionPreservesOnlyOtherActors() public {
        promotion(false);
    }
}
