// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {UpgradeBase} from "./UpgradeBase.sol";
import {LabBook} from "./LabBook.sol";
import {LedgerIngress} from "../../src/core/LedgerIngress.sol";
import {LedgerControl} from "../../src/core/LedgerControl.sol";
import {ActivationSet, ILedgerControl} from "../../src/interfaces/ILedgerControl.sol";
import {ILedger} from "../../src/interfaces/ILedger.sol";
import {Action, Intent, Capability} from "../../src/interfaces/Actions.sol";
import {Status} from "../../src/interfaces/Results.sol";
import {Revision} from "../../src/interfaces/Views.sol";
import {
    E_EXECUTION_DRIFT,
    E_INTENT,
    E_NONCE,
    AlreadyAdmitted
} from "../../src/interfaces/Errors.sol";

contract ActivationStudyTest is UpgradeBase {
    function plan(address actor, bytes memory body) internal view returns (bytes memory) {
        (Action[] memory a, bytes[] memory b) = note(body);
        Intent memory i = intent(a);
        i.verifierProfile = 65001;
        i.authorityId = book.permit(actor);
        i.authEpoch = book.epoch();
        return abi.encodeCall(ILedger.executeSigned, (i, a, b, "", ""));
    }

    function pinned() internal returns (LedgerIngress) {
        return new LedgerIngress(address(0), address(book));
    }

    function upgrade() internal {
        LedgerIngress candidate = pinned();
        bytes32 pin = candidate.authorityPin();
        activate(stage(candidate, _capabilities(), pin));
        for (uint32 j = 1; j <= 2; j++) {
            (Status st, Revision memory rev) = reads.revisionAt(r.k.proxy, j);
            assertTrue(st == Status.PRESENT);
            assertEq(rev.capabilities, _capabilities());
            assertEq(rev.components.verifierProfilesRoot, pin);
            assertEq(rev.indexGeneration, r.hot.indexGeneration());
            if (j == 2) {
                assertEq(rev.flags, 0);
                assertEq(rev.executionSet, r.hot.executionSet());
            }
        }
    }

    function denied(ActivationSet memory s, bytes4 reason) internal {
        vm.expectRevert(reason);
        ILedgerControl(r.k.proxy).activate(s);
        assertEq(r.hot.revision(), 1);
        (Status st,) = reads.revisionAt(r.k.proxy, 2);
        assertTrue(st != Status.PRESENT);
        refused(aRoot, direct(aRoot, "still closed"), E_EXECUTION_DRIFT.selector);
    }

    function test_StopBeforeFirstWriteAndRecover() public {
        enroll();
        bytes memory stale = plan(aRoot, "stopped");
        stop();
        bytes32 head = book.head();
        upgrade();
        assertTrue(book.stopped());
        assertEq(book.head(), head);
        assertEq(next(A), 0);
        refused(aRoot, direct(aRoot, "native"), LabBook.Denied.selector);
        refused(bob, signedNote("legacy", KEY_A), LabBook.Denied.selector);
        refused(aRoot, stale, E_INTENT.selector);
        uint64 until = uint64(block.timestamp + 1 days);
        vm.prank(rescue);
        book.propose(bWallet, false, until);
        bytes32 offer = book.proposal();
        vm.prank(bWallet);
        book.accept(offer, false, until);
        assertFalse(book.stopped());
        assertEq(book.manager(), bWallet);
        sendAs(bWallet, plan(bWallet, "recovered"));
        assertEq(next(A), 1);
        assertEq(next(B), 0);
        assertEq(book.receipt(0).actor, bWallet);
        refused(aRoot, direct(aRoot, "old root"), LabBook.Denied.selector);
    }

    function test_RetryNonceAndExecutionBoundOffer() public {
        bytes memory old = direct(aRoot, "native");
        bytes memory conflict = direct(aRoot, "changed");
        (uint64 pub,) = sendAs(aRoot, old);
        enroll();
        vm.prank(aRoot);
        book.setPost(phone, true);
        bytes memory used = plan(phone, "managed");
        (uint64 pub2,) = sendAs(phone, used);
        bytes32 stamp = keccak256(abi.encode(book.receipt(1)));
        bytes memory pending = plan(phone, "pending");
        uint64 until = uint64(block.timestamp + 1 days);
        vm.prank(aRoot);
        book.propose(bWallet, true, until);
        bytes32 offer = book.proposal();
        bytes32 head = book.head();
        upgrade();
        assertEq(book.head(), head);
        assertEq(book.proposal(), offer);
        assertNotEq(book.moveHash(bWallet, true, until), offer);
        vm.expectRevert();
        vm.prank(bWallet);
        book.accept(offer, true, until);
        assertEq(book.manager(), aRoot);
        assertEq(next(A), 2);
        assertEq(
            refused(aRoot, old, AlreadyAdmitted.selector),
            abi.encodeWithSelector(AlreadyAdmitted.selector, pub)
        );
        assertEq(
            refused(phone, used, AlreadyAdmitted.selector),
            abi.encodeWithSelector(AlreadyAdmitted.selector, pub2)
        );
        refused(aRoot, conflict, E_NONCE.selector);
        assertEq(
            refused(phone, pending, E_INTENT.selector),
            abi.encodeWithSelector(E_INTENT.selector, uint8(2))
        );
        assertEq(keccak256(abi.encode(book.receipt(1))), stamp);
        sendAs(phone, plan(phone, "pending"));
        assertEq(next(A), 3);
    }

    function test_FreshBookEvenWithMatchingCodeRejected() public {
        enroll();
        stop();
        LedgerIngress fresh = new LedgerIngress(address(0), address(0));
        fresh.lab().fixture(address(r.ledger), typeIds[T_TEXT]);
        assertEq(address(fresh.lab()).codehash, address(book).codehash);
        assertNotEq(fresh.authorityPin(), r.k.ingress.authorityPin());
        denied(
            stage(fresh, _capabilities(), fresh.authorityPin()),
            LedgerControl.AuthorityMismatch.selector
        );
    }

    function test_ForgedPriorPinRejected() public {
        bytes32 pin = r.k.ingress.authorityPin();
        denied(
            stage(new LedgerIngress(address(0), address(0)), _capabilities(), pin),
            LedgerControl.AuthorityMismatch.selector
        );
    }

    function test_MissingPinRejected() public {
        denied(stage(pinned(), _capabilities(), 0), LedgerControl.AuthorityMismatch.selector);
    }

    function test_MissingFlagRejected() public {
        LedgerIngress candidate = pinned();
        denied(
            stage(candidate, Capability.SIGNED_SECP256K1, candidate.authorityPin()),
            LedgerControl.AuthorityMismatch.selector
        );
    }

    function test_BookMissingAtActivation() public {
        LedgerIngress candidate = pinned();
        ActivationSet memory s = stage(candidate, _capabilities(), candidate.authorityPin());
        vm.etch(address(book), hex"");
        denied(s, LedgerIngress.BookMissing.selector);
    }

    function test_CodeDriftAfterActivation() public {
        enroll();
        bytes memory pending = plan(aRoot, "test");
        upgrade();
        vm.etch(address(book), hex"00");
        refused(bWallet, direct(bWallet, "other"), LedgerIngress.BookDrift.selector);
        refused(aRoot, pending, LedgerIngress.BookDrift.selector);
    }
}
