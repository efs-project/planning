// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;
import {MoveTest} from "./Move.t.sol";
import {LabBook} from "./LabBook.sol";
import {PublicationView} from "../../src/interfaces/Views.sol";
import {ILedgerCommitments} from "../../src/interfaces/ILedgerCommitments.sol";
import {Layout} from "../../src/core/layout/Layout.sol";
import {Action} from "../../src/interfaces/Actions.sol";
import {E_BODY, E_EXPIRED, AlreadyAdmitted} from "../../src/interfaces/Errors.sol";

import {ProxyAdmin} from "@openzeppelin/contracts/proxy/transparent/ProxyAdmin.sol";
import {
    ITransparentUpgradeableProxy
} from "@openzeppelin/contracts/proxy/transparent/TransparentUpgradeableProxy.sol";
import {KernelDeploy} from "../harness/KernelDeploy.sol";
import {ExecutionSets} from "../harness/ExecutionSets.sol";
import {LedgerCore} from "../../src/core/LedgerCore.sol";
import {LedgerIngress} from "../../src/core/LedgerIngress.sol";
import {LedgerApply} from "../../src/core/LedgerApply.sol";
import {LedgerControl} from "../../src/core/LedgerControl.sol";
import {ActivationSet, ILedgerControl} from "../../src/interfaces/ILedgerControl.sol";
import {E_EXECUTION_DRIFT} from "../../src/interfaces/Errors.sol";

import {Revision} from "../../src/interfaces/Views.sol";
import {Status} from "../../src/interfaces/Results.sol";

contract RouteStudy is MoveTest {
    bytes32 private constant ADMIN_SLOT =
        0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103;

    // Same-index sequence from PopulatedUpgrade.t.sol. Test contract owns both controls.
    function stage(LedgerIngress ingress, uint16 caps, bytes32 root)
        internal
        returns (ActivationSet memory s)
    {
        KernelDeploy.Kernel memory k = r.k;
        k.ingress = ingress;
        k.applyDelegate = new LedgerApply();
        k.control = new LedgerControl(address(ingress), address(k.applyDelegate), bytes32(0));
        k.implementation = new LedgerCore(
            address(ingress), address(k.applyDelegate), address(k.control), KernelDeploy.HOT_ABI_ID
        );
        ProxyAdmin admin = ProxyAdmin(address(uint160(uint256(vm.load(k.proxy, ADMIN_SLOT)))));
        admin.upgradeAndCall(ITransparentUpgradeableProxy(k.proxy), address(k.implementation), "");
        refused(aRoot, direct(aRoot, "between versions"), E_EXECUTION_DRIFT.selector);
        s = KernelDeploy.genesisSet(
            k, address(this), address(r.registryImpl), address(r.g.index), r.g.index.manifestHash()
        );
        s.revision = 2;
        s.capabilities = caps;
        s.components.verifierProfilesRoot = root;
        s.expectedExecutionSet = ExecutionSets.executionSet(s, k.proxy);
        r.registry.activate(2);
    }

    function activate(ActivationSet memory s) internal {
        bytes32 prior = r.hot.executionSet();
        uint32 generation = r.hot.indexGeneration();
        ILedgerControl(r.k.proxy).activate(s);
        assertEq(r.hot.revision(), 2);
        assertEq(r.hot.index(), address(r.g.index));
        assertEq(r.hot.indexGeneration(), generation);
        assertEq(r.hot.ingress(), s.components.ingress);
        assertNotEq(r.hot.executionSet(), prior);
        encoder = ILedgerCommitments(r.hot.ingress());
    }

    function grant(address actor) private {
        (Action[] memory a,) = note("picnic");
        bytes32 profile = encoder.acceptanceProfileOf(address(r.ledger), a);
        bytes32 index = encoder.indexObligationsOf(address(r.ledger));
        vm.prank(aRoot);
        book.approvePost(actor, profile, index, until);
    }

    // Create the whole Realm in each test frame so dumpState includes genesis writes.
    function setUp() public override {}
    uint256 internal constant OTHER = 0xC002;

    function emitPoint(string memory branch, uint64 n) private {
        PublicationView memory v = pub(A, n);
        require(v.evidence.leafCount == 1);
        if (v.evidence.proofKind == 1) {
            require(v.evidence.author == aRoot && n == 0);
        } else {
            require(v.evidence.submitter == carol && v.evidence.proofKind == 251);
        }
        (Status st, Revision memory era) = reads.revisionAt(address(r.ledger), v.evidence.revision);
        require(st == Status.PRESENT && era.executionSet == v.evidence.executionSet);
        require(v.ordinal > era.publicationHigh && v.evidence.firstAdmission > era.admissionHigh);
        emit log_named_bytes(
            branch,
            abi.encode(
                era.acceptedChainId,
                address(r.ledger),
                r.hot.realmOrigin(),
                r.hot.realmId(),
                era.executionSet,
                era.ordinal,
                A,
                n,
                v.ordinal,
                v.evidence.firstAdmission,
                v.evidence.leafCount,
                v.evidence.intentDigest,
                v.evidence.actionsHash,
                v.evidence.acceptanceProfile,
                v.evidence.indexObligations,
                v.effectsHash,
                text,
                v.admissions[0].a,
                v.evidence.publicationId
            )
        );
    }

    function submit(uint256 key, bytes memory body) private {
        (bytes memory op,) = signedPost(body, key);
        sendAs(carol, op);
    }

    // The original direct post has no experimental commitment. Two histories
    // share it, then disagree about current control. Keep both test roots.
    function test_guestOriginalBeforeEnrollment() public {
        super.setUp();
        sendAs(aRoot, direct(aRoot, "picnic"));
        PublicationView memory first = pub(A, 0);
        assertEq(first.evidence.proofKind, 1);
        enter(rescue, false);
        uint256 fork = vm.snapshotState();
        vm.prank(rescue);
        book.stop();
        assertTrue(book.stopped());
        emitPoint("PKsibling", 0);
        vm.dumpState("captures/sibling.json");
        require(vm.revertToState(fork));
        grant(vm.addr(DEVICE));
        submit(DEVICE, "picnic");
        allow(aRoot, vm.addr(DEVICE), false);
        LedgerIngress updated = new LedgerIngress(address(0), address(book));
        activate(stage(updated, _capabilities(), updated.authorityPin()));
        move(aRoot, bWallet, false);
        submit(KEY_B, "picnic");
        assertEq(next(A), 3);
        assertEq(book.manager(), bWallet);
        assertEq(pub(A, 0).evidence.publicationId, first.evidence.publicationId);
        for (uint64 n = 0; n < 3; ++n) {
            assertEq(pub(A, n).admissions[0].a, first.admissions[0].a);
            emitPoint("PKmixed", n);
        }
        vm.dumpState("captures/mixed.json");
    }

    function test_guestBranches() public {
        super.setUp();
        address dev = vm.addr(DEVICE);
        address alt = vm.addr(OTHER);
        enter(rescue, false);
        grant(dev);
        grant(alt);
        uint256 start = vm.snapshotState();
        submit(KEY_A, "picnic");
        assertFalse(book.receipt(0).limited);
        emitPoint("PKmanager", 0);
        vm.dumpState("captures/manager.json");
        require(vm.revertToState(start));
        submit(DEVICE, "picnic");
        submit(DEVICE, "sunday");
        submit(OTHER, "picnic");
        assertTrue(book.receipt(0).limited && book.receipt(1).limited && book.receipt(2).limited);
        assertEq(book.receipt(0).permit, book.receipt(1).permit);
        assertNotEq(book.receipt(0).permit, book.receipt(2).permit);
        (bytes memory pending,) = signedPost("late", DEVICE);
        allow(aRoot, dev, false);
        refused(carol, pending, LabBook.Denied.selector);
        LedgerIngress updated = new LedgerIngress(address(0), address(book));
        activate(stage(updated, _capabilities(), updated.authorityPin()));
        // The tablet still has its key. Even freshly signed bytes for the same Type
        // under the new execution set cannot use its stale review.
        (bytes memory newWriter,) = signedPost("picnic", OTHER);
        refused(carol, newWriter, LabBook.Denied.selector);
        move(aRoot, bWallet, true);
        submit(KEY_B, "picnic");
        assertFalse(book.receipt(3).limited);
        for (uint64 n = 0; n < 4; ++n) {
            emitPoint("PKsource", n);
        }
        vm.dumpState("captures/source.json");
        emit log_named_bytes(
            "PKexclude",
            abi.encode(
                dev, alt, carol, rescue, bWallet, book.receipt(0).permit, book.receipt(2).permit
            )
        );
        // Same content in a second Realm. A separate publisher. No claim of import or causality.
        Realm memory dst = _realm(keccak256("guest copy"));
        _register(dst);
        r = dst;
        book = r.k.ingress.lab();
        book.fixture(address(r.ledger), text);
        encoder = ILedgerCommitments(r.hot.ingress());
        aRoot = vm.addr(0xC0F1);
        A = bytes32(uint256(uint160(aRoot)));
        enter(address(0), false);
        submit(0xC0F1, "picnic");
        emitPoint("PKcopy", 0);
        vm.dumpState("captures/copy.json");
    }

    function test_guestManagerDeadlineAndHistoricalRetry() public {
        super.setUp();
        bytes memory legacy = signedNote("picnic", KEY_A);
        uint256 beforeEnrollment = vm.snapshotState();
        vm.warp(until);
        sendAs(carol, legacy);
        require(vm.revertToState(beforeEnrollment));
        enter(rescue, false);
        (bytes memory bySignature,) = signedPost("picnic", KEY_A);
        (bytes memory byCaller,) = plan(aRoot, "picnic");
        uint256 early = vm.snapshotState();
        vm.warp(until - 1);
        sendAs(carol, bySignature);
        vm.warp(until + 1);
        refused(carol, bySignature, AlreadyAdmitted.selector);
        require(vm.revertToState(early));
        for (uint64 tick = until; tick <= until + 1; ++tick) {
            vm.warp(tick);
            refused(carol, bySignature, E_EXPIRED.selector);
            refused(aRoot, byCaller, E_EXPIRED.selector);
            assertEq(next(A), 0);
        }
    }

    function test_guestExactRuleAndExpiry() public {
        super.setUp();
        enter(rescue, false);
        grant(phone);
        (Action[] memory acts, bytes[] memory bodies) = note("picnic");
        (acts[0], bodies[0]) = _publish(T_NAME, "picnic");
        (bytes memory disallowed,) = named(phone, acts, bodies);
        refused(phone, disallowed, LabBook.Denied.selector);
        (bytes memory manager,) = named(aRoot, acts, bodies);
        sendAs(aRoot, manager);
        assertEq(next(A), 1);
        // The grant expires before the request so grant expiry is tested independently.
        vm.warp(block.timestamp + 10);
        (bytes memory waiting,) = plan(phone, "picnic");
        uint256 earlier = vm.snapshotState();
        vm.warp(until - 1);
        sendAs(phone, waiting);
        require(vm.revertToState(earlier));
        vm.warp(until);
        refused(phone, waiting, LabBook.Denied.selector);
        vm.warp(until + 1);
        (bytes memory fresh,) = plan(phone, "picnic");
        refused(phone, fresh, LabBook.Denied.selector);
        assertEq(next(A), 1);
    }

    function test_guestRevokedBeforeFirstUse() public {
        super.setUp();
        enter(rescue, false);
        grant(phone);
        grant(laptop);
        (bytes memory waiting,) = plan(phone, "picnic");
        allow(aRoot, phone, false);
        assertEq(book.changeAt(book.seq()).other, phone);
        refused(phone, waiting, LabBook.Denied.selector);
        assertEq(next(A), 0);
        (bytes memory fresh,) = plan(laptop, "picnic");
        sendAs(laptop, fresh);
        assertEq(next(A), 1);
    }

    function test_guestFailedEffect() public {
        super.setUp();
        enter(rescue, false);
        allow(aRoot, phone, true);
        (bytes memory valid,) = signedPost("picnic", KEY_A);
        (,,, uint64 count) = r.hot.counts();
        uint256 base = Layout.publicationsEvidenceSlot(count + 1);
        // Change just the published bytes, keeping the original valid authorization.
        bool replaced = false;
        for (uint256 i = 0; i + 6 <= valid.length; ++i) {
            if (
                valid[i] == 0x70 && valid[i + 1] == 0x69 && valid[i + 2] == 0x63
                    && valid[i + 3] == 0x6e && valid[i + 4] == 0x69 && valid[i + 5] == 0x63
            ) {
                valid[i] = 0x62;
                replaced = true;
                break;
            }
        }
        assertTrue(replaced);
        refused(carol, valid, E_BODY.selector);
        assertEq(book.receipt(0).ledger, address(0));
        assertEq(r.hot.extsload(bytes32(base + 8)), 0);
        assertEq(r.hot.extsload(bytes32(base + 9)), 0);
        submit(KEY_A, "picnic");
        assertNotEq(r.hot.extsload(bytes32(base + 8)), 0);
        assertNotEq(r.hot.extsload(bytes32(base + 9)), 0);
    }
}
