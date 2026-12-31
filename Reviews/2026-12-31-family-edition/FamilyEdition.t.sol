// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {ConsumerFixture} from "./ConsumerFixture.t.sol";
import {EfsNative} from "../../src/lib/EfsNative.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {Action, ActionKind, Native} from "../../src/interfaces/Actions.sol";
import {RecordHeader, AdmissionRow, Evidence} from "../../src/interfaces/Views.sol";
import {Status} from "../../src/interfaces/Results.sol";

contract FamilyEditionTest is ConsumerFixture {
    address constant FAMILY = address(0xFA01);
    address constant EDITOR = address(0xED02);
    bytes constant QUOTE = "The ferry made two trips on the last night of the year.";

    function act(address by, Action memory a, bytes memory body) internal returns (uint64 first) {
        Action[] memory actions = new Action[](1);
        actions[0] = a;
        bytes[] memory bodies = new bytes[](1);
        bodies[0] = body;
        Native memory ctx =
            EfsNative.context(_nonce(Keys.principal(by)), EfsNative.currentBind(ledger, actions));
        vm.prank(by, by);
        (, first) = ledger.execute(actions, bodies, ctx, "");
    }

    function publish(address by, bytes memory body) internal returns (uint64) {
        return act(by, EfsNative.publishAction(appTypeId, body), body);
    }

    // Read only through the public facet. No knowledge of the earlier publication or address needed.
    function firstByline(bytes32 id, uint64 live, bool withdrawn) internal view returns (address) {
        (Status s, RecordHeader memory h, bytes memory body,) = reads.record(k.proxy, id);
        assertEq(uint256(s), uint256(Status.PRESENT));
        assertEq(Keys.record(h.typeId, body), id);
        assertEq(h.occurrences, live);
        (Status t, AdmissionRow memory row) = reads.admission(k.proxy, h.firstAdmission);
        assertEq(uint256(t), uint256(Status.PRESENT));
        assertEq(row.kind, ActionKind.PUBLISH);
        assertEq(row.a, id);
        assertEq(row.withdrawn, withdrawn);
        (Status u, Evidence memory e) = reads.evidence(k.proxy, row.publication);
        assertEq(uint256(u), uint256(Status.PRESENT));
        assertEq(e.principalId, Keys.principal(e.author));
        return e.author;
    }

    function withdrawnQuote() internal returns (bytes32 id) {
        _newApp(100);
        id = Keys.record(appTypeId, QUOTE);
        uint64 old = publish(FAMILY, QUOTE);
        act(FAMILY, EfsNative.withdrawAction(old), "");
        assertEq(firstByline(id, 0, true), FAMILY);
        vm.roll(block.number + 8);
    }

    function secondByline(uint64 next, uint8 kind) internal view returns (bytes32 id) {
        (Status s, AdmissionRow memory row) = reads.admission(k.proxy, next);
        assertEq(uint256(s), uint256(Status.PRESENT));
        assertEq(row.kind, kind);
        assertFalse(row.withdrawn);
        (Status t, Evidence memory e) = reads.evidence(k.proxy, row.publication);
        assertEq(uint256(t), uint256(Status.PRESENT));
        assertEq(e.author, EDITOR);
        assertEq(e.principalId, Keys.principal(EDITOR));
        return row.a;
    }

    function testFreshPublishOfSameText() public {
        bytes32 old = withdrawnQuote();
        bytes32 id = secondByline(publish(EDITOR, QUOTE), ActionKind.PUBLISH);
        assertEq(id, old);
        assertEq(firstByline(id, 1, true), FAMILY);
    }

    function testExplicitReuse() public {
        bytes32 old = withdrawnQuote();
        bytes32 id =
            secondByline(act(EDITOR, EfsNative.reuseAction(appTypeId, old), ""), ActionKind.REUSE);
        assertEq(id, old);
        assertEq(firstByline(id, 1, true), FAMILY);
    }

    function testChangedEdition() public {
        bytes32 old = withdrawnQuote();
        bytes32 id = secondByline(publish(EDITOR, "Two crossings."), ActionKind.PUBLISH);
        assertNotEq(id, old);
        assertEq(firstByline(id, 1, false), EDITOR);
        assertEq(firstByline(old, 0, true), FAMILY);
    }

    function testNoPreviousPublication() public {
        _newApp(100);
        bytes32 id = secondByline(publish(EDITOR, QUOTE), ActionKind.PUBLISH);
        assertEq(firstByline(id, 1, false), EDITOR);
    }
}
