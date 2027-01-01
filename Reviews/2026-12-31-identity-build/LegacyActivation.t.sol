// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;
import {UpgradeBase} from "./UpgradeBase.sol";
import {LedgerIngress} from "../../src/core/LedgerIngress.sol";
import {LabBook} from "./LabBook.sol";

// Negative comparison on the original handoff lab, NOT production contracts.
contract LegacyActivationTest is UpgradeBase {
    function test_NewIngressGetsAnEmptyBookDespiteTheOldStop() public {
        enroll();
        stop();
        assertEq(next(A), 0);
        refused(aRoot, direct(aRoot, "before"), LabBook.Denied.selector);
        LedgerIngress fresh = new LedgerIngress(address(0));
        assertNotEq(address(fresh.lab()), address(book));
        fresh.lab().fixture(address(r.ledger), typeIds[T_TEXT]);
        activate(stage(fresh, _capabilities(), 0));
        assertTrue(book.stopped());
        assertFalse(fresh.lab().managed(A));
        sendAs(aRoot, direct(aRoot, "after"));
        assertEq(next(A), 1);
    }
}
