// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {Vm} from "forge-std/Vm.sol";
import {Safe} from "../../dependencies/safe-1.5.0/contracts/Safe.sol";
import {SafeProxy} from "../../dependencies/safe-1.5.0/contracts/proxies/SafeProxy.sol";
import {
    MultiSendCallOnly
} from "../../dependencies/safe-1.5.0/contracts/libraries/MultiSendCallOnly.sol";
import {Enum} from "../../dependencies/safe-1.5.0/contracts/libraries/Enum.sol";
import {DescribedRealm} from "../harness/doubles/DescribedRealm.sol";
import {ILedger} from "../../src/interfaces/ILedger.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {Native} from "../../src/interfaces/Actions.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {LedgerViews} from "../../src/readers/LedgerViews.sol";
import {PublicationView} from "../../src/interfaces/Views.sol";
import {Status, Retention} from "../../src/interfaces/Results.sol";

// Two fixed successful workflows on a local Safe. Both include B. Only one asks
// B to publish. B's other permitted action reads the ledger's Realm origin.
contract SecondStep {
    Safe immutable wallet;
    address immutable ledger;
    bytes noteCall;

    constructor(Safe w, address l, bytes memory data) {
        wallet = w;
        ledger = l;
        noteCall = data;
    }

    function finish(bool publish) external {
        require(msg.sender == address(wallet));
        bytes memory data = publish ? noteCall : abi.encodeCall(ILedgerHot.realmOrigin, ());
        require(wallet.execTransactionFromModule(ledger, 0, data, Enum.Operation.Call));
    }
}

contract FirstStep {
    address immutable tester;
    Safe immutable wallet;
    MultiSendCallOnly immutable batch;
    SecondStep public immutable second;
    address immutable ledger;
    bytes noteCall;

    constructor(Safe w, address l, bytes memory data) {
        tester = msg.sender;
        wallet = w;
        ledger = l;
        noteCall = data;
        batch = new MultiSendCallOnly();
        second = new SecondStep(w, l, data);
    }

    function entry(address to, bytes memory data) private pure returns (bytes memory) {
        return abi.encodePacked(uint8(0), to, uint256(0), data.length, data);
    }

    function run(bool viaSecond) external {
        require(msg.sender == tester);
        bytes memory calls = entry(address(second), abi.encodeCall(second.finish, (viaSecond)));
        if (!viaSecond) calls = bytes.concat(entry(ledger, noteCall), calls);
        bytes memory data = abi.encodeCall(batch.multiSend, (calls));
        require(
            wallet.execTransactionFromModule(address(batch), 0, data, Enum.Operation.DelegateCall)
        );
    }
}

contract PairingTest is DescribedRealm {
    bytes constant NOTE = hex"00026678";
    bytes32 constant SUCCESS = keccak256("ExecutionFromModuleSuccess(address)");
    Safe w;
    FirstStep outer;
    SecondStep inner;
    LedgerViews views;
    bytes noteCall;
    bytes32 who;
    bytes32 work;

    function enable(uint256 signer, address step) private {
        bytes memory data = abi.encodeCall(w.enableModule, (step));
        bytes32 h = w.getTransactionHash(
            address(w), 0, data, Enum.Operation.Call, 0, 0, 0, address(0), address(0), w.nonce()
        );
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(signer, h);
        require(
            w.execTransaction(
                address(w),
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

    function setUp() public override {
        super.setUp();
        bytes32 text = _register(_structural(_textFields(), 1));
        work = Keys.recordFromHash(text, keccak256(NOTE));
        views = new LedgerViews();
        w = Safe(payable(address(new SafeProxy(address(new Safe())))));
        address[] memory owners = new address[](1);
        uint256 signer;
        (owners[0], signer) = makeAddrAndKey("local-batch-owner");
        w.setup(owners, 1, address(0), "", address(0), address(0), 0, payable(address(0)));
        who = Keys.contractPrincipal(hot().realmOrigin(), address(w));
        Native memory n;
        noteCall = abi.encodeCall(ILedger.execute, (_one(_pub(text, NOTE)), _bodies(NOTE), n, ""));
        outer = new FirstStep(w, a.k.proxy, noteCall);
        inner = outer.second();
        enable(signer, address(outer));
        enable(signer, address(inner));
    }

    function observe(bool viaSecond) private returns (bytes32, bytes32) {
        // Test oracle sees the call input. A log-only reader does not.
        bytes memory step = viaSecond ? noteCall : abi.encodeCall(ILedgerHot.realmOrigin, ());
        vm.expectCall(
            address(w),
            abi.encodeCall(w.execTransactionFromModule, (a.k.proxy, 0, step, Enum.Operation.Call)),
            1
        );
        vm.recordLogs();
        outer.run(viaSecond);
        Vm.Log[] memory logs = vm.getRecordedLogs();
        (Status s, PublicationView memory p) = views.publication(a.k.proxy, who, 0);
        require(
            s == Status.PRESENT && p.evidence.principalId == who && p.evidence.author == address(w)
        );
        assertTrue(p.evidence.retention == Retention.STATE);
        assertEq(p.admissions.length, 1);
        assertEq(p.admissions[0].a, work);
        uint256 stage;
        for (uint256 i; i < logs.length; ++i) {
            Vm.Log memory item = logs[i];
            if (item.emitter == a.k.proxy && item.topics[0] == ILedger.Published.selector) {
                assertEq(stage++, 0);
                assertEq(item.topics[1], bytes32(uint256(p.ordinal)));
                assertEq(item.topics[2], p.evidence.publicationId);
                assertEq(item.topics[3], who);
                assertEq(
                    item.data,
                    abi.encode(
                        p.evidence.proofKind,
                        p.evidence.firstAdmission,
                        p.evidence.leafCount,
                        p.effectsHash,
                        p.evidence.revision
                    )
                );
            }
            if (item.emitter == address(w) && item.topics[0] == SUCCESS) {
                require(stage == 1 || stage == 2);
                address expected = stage == 1 ? address(inner) : address(outer);
                assertEq(item.topics[1], bytes32(uint256(uint160(expected))));
                ++stage;
            }
        }
        assertEq(stage, 3);
        return (keccak256(abi.encode(p)), keccak256(abi.encode(logs)));
    }

    function test_IdenticalLogsDoNotPairThePublishingStep() public {
        vm.expectCall(a.k.proxy, noteCall, 2);
        uint256 from = vm.snapshotState();
        (bytes32 viewB, bytes32 logsB) = observe(true);
        assertTrue(vm.revertToState(from));
        (bytes32 viewA, bytes32 logsA) = observe(false);
        assertEq(viewA, viewB);
        assertEq(logsA, logsB);
    }
}
