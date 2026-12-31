// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {Vm} from "forge-std/Vm.sol";
import {Safe} from "../../dependencies/safe-1.5.0/contracts/Safe.sol";
import {SafeProxy} from "../../dependencies/safe-1.5.0/contracts/proxies/SafeProxy.sol";
import {Enum} from "../../dependencies/safe-1.5.0/contracts/libraries/Enum.sol";
import {DescribedRealm} from "../harness/doubles/DescribedRealm.sol";
import {ILedger} from "../../src/interfaces/ILedger.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {Action, ActionKind, Native} from "../../src/interfaces/Actions.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {LedgerViews} from "../../src/readers/LedgerViews.sol";
import {LedgerReads} from "../../src/readers/LedgerReads.sol";
import {PublicationView} from "../../src/interfaces/Views.sol";
import {Status} from "../../src/interfaces/Results.sol";
import {BylineReader} from "./ChosenByline.t.sol";

// Diagnostic fixture only. One caller, one account, one ledger, one text Type.
// No generic calls, batching, retries or funds. Not a production Safe module.
contract PostOnlyFixture {
    Safe immutable account;
    address immutable caller;
    address immutable target;
    bytes32 immutable text;
    bytes32 immutable principal;

    constructor(Safe w, address actor, address l, bytes32 t) {
        account = w;
        caller = actor;
        target = l;
        text = t;
        principal = Keys.contractPrincipal(ILedgerHot(l).realmOrigin(), address(w));
    }

    function post(bytes calldata body) external {
        require(msg.sender == caller);
        Native memory n;
        (n.nonce,) = ILedgerHot(target).nonceOf(principal);
        Action[] memory actions = new Action[](1);
        actions[0].kind = ActionKind.PUBLISH;
        actions[0].typeId = text;
        actions[0].bodyHashOrRecordId = keccak256(body);
        bytes[] memory bodies = new bytes[](1);
        bodies[0] = body;
        bytes memory data = abi.encodeCall(ILedger.execute, (actions, bodies, n, ""));
        require(account.execTransactionFromModule(target, 0, data, Enum.Operation.Call));
    }
}

contract SafeBylineTest is DescribedRealm {
    address constant PHONE = address(0x100011);
    address constant DESK = address(0x200022);
    bytes constant NOTE = hex"00026678";
    Safe w;
    address next;
    uint256 firstKey;
    uint256 nextKey;
    bytes32 who;
    bytes32 text;
    LedgerReads reads;
    LedgerViews views;
    PostOnlyFixture phone;
    PostOnlyFixture desk;

    function setUp() public override {
        super.setUp();
        text = _register(_structural(_textFields(), 1));
        views = new LedgerViews();
        reads = new LedgerReads();
        w = Safe(payable(address(new SafeProxy(address(new Safe())))));
        address[] memory owners = new address[](1);
        (owners[0], firstKey) = makeAddrAndKey("local-first-owner");
        (next, nextKey) = makeAddrAndKey("local-successor");
        w.setup(owners, 1, address(0), "", address(0), address(0), 0, payable(address(0)));
        who = Keys.contractPrincipal(hot().realmOrigin(), address(w));
        desk = new PostOnlyFixture(w, DESK, a.k.proxy, text);
        phone = new PostOnlyFixture(w, PHONE, a.k.proxy, text);
        signedCall(firstKey, address(w), abi.encodeCall(w.enableModule, (address(desk))));
        signedCall(firstKey, address(w), abi.encodeCall(w.enableModule, (address(phone))));
    }

    function signedCall(uint256 signer, address target, bytes memory data) private {
        bytes32 h = w.getTransactionHash(
            target, 0, data, Enum.Operation.Call, 0, 0, 0, address(0), address(0), w.nonce()
        );
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(signer, h);
        require(
            w.execTransaction(
                target,
                0,
                data,
                Enum.Operation.Call,
                0,
                0,
                0,
                address(0),
                payable(address(0)),
                abi.encodePacked(r, s, v)
            )
        );
    }

    function changeOwner() private {
        signedCall(
            firstKey, address(w), abi.encodeCall(w.swapOwner, (address(1), w.getOwners()[0], next))
        );
        assertEq(w.getOwners()[0], next);
        assertEq(w.getThreshold(), 1);
    }

    function branch(bool module) private returns (bytes32) {
        vm.recordLogs();
        if (module) {
            vm.prank(PHONE);
            phone.post(NOTE);
        } else {
            Native memory n;
            signedCall(
                firstKey,
                a.k.proxy,
                abi.encodeCall(ILedger.execute, (_one(_pub(text, NOTE)), _bodies(NOTE), n, ""))
            );
        }
        Vm.Log[] memory logs = vm.getRecordedLogs();
        (Status s, PublicationView memory p) = views.publication(a.k.proxy, who, 0);
        require(s == Status.PRESENT && p.evidence.author == address(w));
        uint256 publications;
        uint256 routes;
        for (uint256 i; i < logs.length; ++i) {
            Vm.Log memory item = logs[i];
            if (item.emitter == a.k.proxy && item.topics[0] == ILedger.Published.selector) {
                assertEq(item.topics[2], p.evidence.publicationId);
                assertEq(item.topics[3], who);
                ++publications;
            }
            if (item.emitter != address(w)) continue;
            if (item.topics[0] == keccak256("ExecutionFromModuleSuccess(address)")) {
                assertTrue(module);
                assertEq(item.topics[1], bytes32(uint256(uint160(address(phone)))));
                ++routes;
            }
            if (item.topics[0] == keccak256("ExecutionSuccess(bytes32,uint256)")) {
                assertFalse(module);
                ++routes;
            }
        }
        assertEq(publications, 1);
        assertEq(routes, 1);
        return keccak256(abi.encode(p));
    }

    function test_TwoRoutesSamePublicationDistinctSafeEvents() public {
        uint256 forkPoint = vm.snapshotState();
        bytes32 fromOwner = branch(false);
        assertTrue(vm.revertToState(forkPoint));
        assertEq(fromOwner, branch(true));
    }

    function test_ReplacementAndSeparateModuleRemoval() public {
        vm.prank(PHONE);
        phone.post(NOTE);
        changeOwner();
        assertTrue(w.isModuleEnabled(address(phone)) && w.isModuleEnabled(address(desk)));
        vm.prank(PHONE);
        phone.post(NOTE);
        signedCall(
            nextKey, address(w), abi.encodeCall(w.disableModule, (address(1), address(phone)))
        );
        assertFalse(w.isModuleEnabled(address(phone)));
        assertTrue(w.isModuleEnabled(address(desk)));
        vm.expectRevert(bytes("GS104"));
        vm.prank(PHONE);
        phone.post(NOTE);
        vm.prank(DESK);
        desk.post(NOTE);
        bytes32 work = Keys.recordFromHash(text, keccak256(NOTE));
        for (uint64 i = 1; i <= 3; ++i) {
            (bytes32 issuer, uint64[] memory posts, bool full) =
                new BylineReader().find(a.k.proxy, reads, views, i, work, 4);
            assertTrue(full);
            assertEq(issuer, who);
            assertEq(posts.length, 3);
            for (uint64 j = 0; j < posts.length; ++j) {
                assertEq(posts[j], j + 1);
            }
        }
    }
}
