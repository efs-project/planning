// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {RouteStudy} from "./RouteStudy.t.sol";
import {MoveTest} from "./Move.t.sol";
import {LabBook} from "./LabBook.sol";
import {LedgerIngress} from "../../src/core/LedgerIngress.sol";
import {ILedgerControl, ActivationSet} from "../../src/interfaces/ILedgerControl.sol";
import {ProxyAdmin} from "@openzeppelin/contracts/proxy/transparent/ProxyAdmin.sol";
import {
    ITransparentUpgradeableProxy
} from "@openzeppelin/contracts/proxy/transparent/TransparentUpgradeableProxy.sol";

// Only test_reduction* applies in this export. One trusted coordinator,
// one subject. Do not use the test controller or book as an upgrade design.
contract ReductionStudy is RouteStudy {
    bytes32 private constant ADMIN =
        0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103;
    address private original;

    function begin(bool protectedByBackup) private {
        MoveTest.setUp();
        original = address(r.k.implementation);
        enter(protectedByBackup ? rescue : address(0), false);
        grant(phone);
        grant(laptop);
    }

    function reduce(address actor, bytes32 reviewed) private {
        bytes32 execution = r.hot.executionSet();
        vm.prank(aRoot);
        book.narrow(actor, reviewed, execution, until);
    }

    function rejectQueued(bytes memory queued) private {
        bytes32 beforeHead = book.head();
        vm.prank(aRoot);
        (bool ok,) = address(book).call(queued);
        assertFalse(ok);
        assertEq(beforeHead, book.head());
    }

    function refusedUpdate() private returns (ActivationSet memory s) {
        book.pause();
        LedgerIngress updated = new LedgerIngress(address(0), address(book));
        s = stage(updated, _capabilities(), updated.authorityPin());
        // A refused transaction leaves the registry unchanged too.
        vm.expectRevert();
        this.tryMissingPolicy(s);
        assertEq(r.hot.revision(), 1);
        assertTrue(book.staging());
    }

    function tryMissingPolicy(ActivationSet memory s) external {
        require(msg.sender == address(this));
        s.components.verifierProfilesRoot = 0;
        r.registry.activate(2);
        ILedgerControl(r.k.proxy).activate(s);
    }

    function finish(ActivationSet memory s, bool forward, bytes32 reviewed) external {
        require(msg.sender == address(this));
        if (forward) {
            r.registry.activate(2);
            activate(s);
        } else {
            ProxyAdmin admin = ProxyAdmin(address(uint160(uint256(vm.load(r.k.proxy, ADMIN)))));
            admin.upgradeAndCall(ITransparentUpgradeableProxy(r.k.proxy), original, "");
        }
        book.resume(reviewed);
    }

    function test_reductionRollbackWithoutInterveningLoss() public {
        begin(true);
        bytes32 first = offer(aRoot, bWallet, false);
        bytes32 prior = book.head();
        bytes32 writer = r.hot.executionSet();
        uint256 branch = vm.snapshotState();
        vm.prank(bWallet);
        book.accept(first, false, until);
        assertEq(book.manager(), bWallet);
        require(vm.revertToState(branch));

        // No stop or revocation can account for invalidation in this branch.
        ActivationSet memory s = refusedUpdate();
        assertEq(book.proposal(), first);
        this.finish(s, false, prior);
        assertEq(r.hot.executionSet(), writer);
        assertEq(book.changeAt(book.seq()).prev, prior);
        assertEq(book.proposal(), bytes32(0));
        assertFalse(book.stopped());
        for (uint256 i; i < 2; ++i) {
            bytes32 expected = i == 0 ? bytes32(0) : offer(aRoot, bWallet, false);
            assertNotEq(expected, first);
            bytes32 head = book.head();
            vm.expectRevert();
            vm.prank(bWallet);
            book.accept(first, false, until);
            assertEq(book.proposal(), expected);
            assertEq(book.head(), head);
            assertEq(book.manager(), aRoot);
        }
        bytes32 fresh = book.proposal();
        vm.prank(bWallet);
        book.accept(fresh, false, until);
        assertEq(book.manager(), bWallet);
        assertEq(next(A), 0);
    }

    function test_reductionLostPhoneWithoutBackupOnRollback() public {
        begin(false);
        (bytes memory stale,) = plan(phone, "picnic");
        (bytes memory other,) = plan(laptop, "picnic");
        bytes memory queued = renewal(phone);
        bytes32 old = book.head();
        ActivationSet memory s = refusedUpdate();
        vm.expectRevert();
        vm.prank(aRoot);
        book.propose(bWallet, false, until);
        reduce(phone, old);
        vm.expectRevert();
        this.finish(s, false, old);
        assertTrue(book.staging());
        this.finish(s, false, book.head());
        rejectQueued(queued);
        refused(phone, stale, LabBook.Denied.selector);
        assertEq(next(A), 0);
        sendAs(laptop, other);
        assertEq(next(A), 1);
        grant(phone);
        bytes32 execution = r.hot.executionSet();
        vm.expectRevert();
        vm.prank(aRoot);
        book.narrow(phone, old, execution, until);
        (bytes memory fresh,) = plan(phone, "again");
        sendAs(phone, fresh);
    }

    function test_reductionAllWithoutLabels() public {
        begin(true);
        (bytes memory stale,) = plan(phone, "picnic");
        (bytes memory second,) = plan(laptop, "picnic");
        offer(aRoot, bWallet, true);
        bytes memory queued = renewal(phone);
        bytes32 old = book.head();
        uint64 prior = book.reset();
        reduce(address(0), old);
        assertEq(book.reset(), prior + 1);
        assertEq(book.proposal(), bytes32(0));
        assertEq(book.manager(), aRoot);
        assertEq(book.backup(), rescue);
        rejectQueued(queued);
        grant(phone);
        bytes32 execution = r.hot.executionSet();
        vm.expectRevert();
        vm.prank(aRoot);
        book.narrow(address(0), old, execution, until);
        refused(phone, stale, LabBook.Denied.selector);
        refused(laptop, second, LabBook.Denied.selector);
        assertEq(next(A), 0);
        (bytes memory fresh,) = plan(phone, "picnic");
        sendAs(phone, fresh);
        vm.expectRevert(LabBook.Denied.selector);
        book.permit(laptop);
    }

    function test_reductionMoveAndReturn() public {
        begin(true);
        (bytes memory first,) = signedPost("first", KEY_A);
        sendAs(carol, first);
        bytes32 credit = pub(A, 0).evidence.publicationId;
        bytes memory queued = renewal(laptop);
        bytes32 head = book.head();
        (bytes memory oldPost,) = plan(laptop, "picnic");
        move(aRoot, bWallet, false);
        rejectQueued(queued);
        vm.expectRevert(LabBook.Denied.selector);
        book.permit(laptop);
        bytes memory fresh = renewal(laptop);
        vm.prank(bWallet);
        (bool ok,) = address(book).call(fresh);
        assertTrue(ok);
        refused(laptop, oldPost, LabBook.Denied.selector);
        uint256 beforeUse = vm.snapshotState();
        (bytes memory reviewed,) = plan(laptop, "picnic");
        sendAs(laptop, reviewed);
        assertEq(next(A), 2);
        require(vm.revertToState(beforeUse));
        move(bWallet, aRoot, false);
        rejectQueued(queued);
        grant(laptop);
        bytes32 execution = r.hot.executionSet();
        vm.expectRevert();
        vm.prank(aRoot);
        book.narrow(laptop, head, execution, until);
        refused(laptop, oldPost, LabBook.Denied.selector);
        refused(laptop, reviewed, LabBook.Denied.selector);
        (bytes memory returned,) = plan(laptop, "picnic");
        sendAs(laptop, returned);
        assertEq(pub(A, 0).evidence.publicationId, credit);
        assertEq(next(A), 2);
    }

    function checkStop(bool forward) private {
        begin(true);
        offer(aRoot, bWallet, true);
        ActivationSet memory s = refusedUpdate();
        reduce(address(0), book.head());
        bytes32 afterReset = book.head();
        vm.prank(rescue);
        book.stop();
        bytes32 execution = r.hot.executionSet();
        bytes32 current = book.head();
        vm.expectRevert();
        vm.prank(aRoot);
        book.narrow(address(0), current, execution, until);
        vm.expectRevert();
        this.finish(s, forward, afterReset);
        assertTrue(book.staging());
        this.finish(s, forward, current);
        assertTrue(book.stopped());
        assertEq(next(A), 0);
        assertEq(book.proposal(), bytes32(0));
        assertEq(book.changeAt(book.seq()).prev, current);
        move(rescue, bWallet, false);
        (bytes memory fresh,) = signedPost("picnic", KEY_B);
        sendAs(carol, fresh);
        assertEq(next(A), 1);
    }

    function test_reductionStopOnActivation() public {
        checkStop(true);
    }

    function test_reductionStopOnRollback() public {
        checkStop(false);
    }
}
