// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {ILedger} from "../../src/interfaces/ILedger.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {EfsNative} from "../../src/lib/EfsNative.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";
import {Reviews} from "../../examples/Reviews.sol";
import {Action} from "../../src/interfaces/Actions.sol";

// Two separate principals, identical source, one immutable switch. No generic role change.
contract Choice {
    ILedger private immutable ledger;
    bytes32 private immutable reviewType;
    address private immutable editor;
    bool private immutable checked;
    error WrongSubject();

    constructor(ILedger l, bytes32 t, address who, bool enforce) {
        ledger = l;
        reviewType = t;
        editor = who;
        checked = enforce;
    }

    function choose(bytes32 subject, bytes32 id, uint64 revision) external {
        require(msg.sender == editor);
        ILedgerHot h = ILedgerHot(address(ledger));
        (bytes32 actual,,,,) = h.recordHeader(id);
        require(actual == reviewType);
        if (checked && h.bodyWord(id, 0) != subject) revert WrongSubject();
        Action[] memory a = new Action[](1);
        a[0] = EfsFiles.bind(Reviews.CURRENT, subject, Reviews.ROLE, id, revision);
        ledger.execute(a, new bytes[](1), EfsNative.currentContext(ledger, a), "");
    }
}
