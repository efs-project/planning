// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {ProxyAdmin} from "@openzeppelin/contracts/proxy/transparent/ProxyAdmin.sol";
import {
    ITransparentUpgradeableProxy
} from "@openzeppelin/contracts/proxy/transparent/TransparentUpgradeableProxy.sol";
import {MoveBase} from "./BeforeMove.t.sol";
import {LabBook} from "./LabBook.sol";
import {KernelDeploy} from "../harness/KernelDeploy.sol";
import {ExecutionSets} from "../harness/ExecutionSets.sol";
import {LedgerCore} from "../../src/core/LedgerCore.sol";
import {LedgerIngress} from "../../src/core/LedgerIngress.sol";
import {LedgerApply} from "../../src/core/LedgerApply.sol";
import {LedgerControl} from "../../src/core/LedgerControl.sol";
import {ActivationSet, ILedgerControl} from "../../src/interfaces/ILedgerControl.sol";
import {ILedgerCommitments} from "../../src/interfaces/ILedgerCommitments.sol";
import {E_EXECUTION_DRIFT} from "../../src/interfaces/Errors.sol";

abstract contract UpgradeBase is MoveBase {
    bytes32 private constant ADMIN_SLOT =
        0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103;
    LabBook internal book;
    address internal rescue;
    address internal phone;

    function setUp() public override {
        super.setUp();
        book = r.k.ingress.lab();
        book.fixture(address(r.ledger), typeIds[T_TEXT]);
        rescue = makeAddr("rescue");
        phone = makeAddr("phone");
    }

    function enroll() internal {
        vm.prank(aRoot, aRoot);
        book.enroll(rescue, false);
    }

    function stop() internal {
        vm.prank(rescue);
        book.stop();
        assertTrue(book.stopped());
    }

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
}
