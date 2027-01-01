// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// Research only. Compare the same valid selections with and without a shared
// relation check. The manifest is the experimental variable. Offline fixture only.
import {NoteTrial} from "./NoteTrial.t.sol";
import {SELECT, Definition, Relation} from "./Relation.sol";
import {KernelDeploy} from "../harness/KernelDeploy.sol";
import {ExecutionSets} from "../harness/ExecutionSets.sol";
import {IndexDeploy} from "../harness/IndexDeploy.sol";
import {Factory} from "../harness/doubles/Factory.sol";
import {ILedgerControl, ActivationSet} from "../../src/interfaces/ILedgerControl.sol";
import {FilesTypes} from "../../src/profiles/FilesTypes.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";
import {LockCheck} from "../harness/LockCheck.sol";
import {
    Action,
    ActionKind,
    Native,
    FamilyId,
    TypeId,
    Capability
} from "../../src/interfaces/Actions.sol";
import {Unit} from "../../src/interfaces/Index.sol";
import {Status} from "../../src/interfaces/Results.sol";
import {AdmissionRow} from "../../src/interfaces/Views.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {EfsNative} from "../../src/lib/EfsNative.sol";
import {Reviews} from "../../examples/Reviews.sol";

contract Bill is NoteTrial {
    address private constant WRITER = 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266;
    string private constant OUT = "scratch/cases.txt";
    bool private withHook;

    function setUp() public override {} // setup and dump in one test call

    function _capabilities() internal pure override returns (uint16) {
        return Capability.NATIVE_GUARD | Capability.SIGNED_SECP256K1;
    }

    Relation internal relation;
    bytes internal statementBytes;
    bytes internal pairBytes;
    address internal statements;
    address internal pairs;
    bytes32 internal law;
    bytes32 internal good;
    bytes32 internal better;
    bytes32 constant APP_ROLE = keccak256("lab/editor/review");

    function _make(bool pair) private returns (address who, bytes memory d) {
        bytes memory init = abi.encodePacked(type(Definition).creationCode, abi.encode(pair));
        who = Factory.deploy(init);
        FilesTypes.Spec memory s;
        s.name = pair ? bytes("member") : bytes("rule");
        s.description = pair
            ? bytes("root and member")
            : bytes("role, exact target Type and declared reference ordinal");
        s.dependencyClass = 2;
        s.refHeaderWords = 1;
        d = FilesTypes.encode(declarationKey, who.codehash, keccak256(init), s);
        bytes32 ns = keccak256("lab/relations/1");
        assembly ("memory-safe") { mstore(add(d, 66), ns) }
    }

    function _gen1(address ledger) internal override returns (IndexDeploy.Gen1 memory) {
        (statements, statementBytes) = _make(false);
        (pairs, pairBytes) = _make(true);
        relation = new Relation(FilesTypes.typeIdOf(statementBytes), FilesTypes.typeIdOf(pairBytes));
        return super._gen1(ledger);
    }

    function _units() internal view override returns (Unit[] memory units) {
        if (!withHook) return super._units();
        units = new Unit[](2);
        units[0] = super._units()[0];
        units[1] = Unit({
            foldHook: address(0),
            foldCodehash: 0,
            finalHook: address(relation),
            finalCodehash: address(relation).codehash,
            familyIds: new bytes32[](0),
            purposeFilter: 0,
            hotAbiId: KernelDeploy.HOT_ABI_ID,
            identity: relation.identity()
        });
    }

    function _registerOne(address who, bytes memory d) private {
        bytes32 t = FilesTypes.typeIdOf(d);
        bytes memory sig = _declare(r.registry, t);
        vm.startPrank(carol, carol);
        r.store.put(d, sig);
        (bytes32 installed,) = r.registry.registerDescribed(d, sig, who, "");
        vm.stopPrank();
        assertEq(t, installed);
    }

    function _freezeLedger() internal {
        ActivationSet memory s = KernelDeploy.genesisSet(
            r.k,
            address(this),
            address(r.registryImpl),
            address(r.g.index),
            r.g.index.manifestHash()
        );
        s.revision = 2;
        s.capabilities = _capabilities();
        s.dependencyRoot = keccak256("lab/dependency-placeholder");
        s.expectedExecutionSet = ExecutionSets.executionSet(s, r.k.proxy);
        r.registry.activate(2);
        ILedgerControl(r.k.proxy).freeze(s);
        (,,, bool frozen) = r.hot.control();
        assertTrue(frozen);
    }

    function _ready() internal {
        _registerOne(statements, statementBytes);
        _registerOne(pairs, pairBytes);
        law = _write(carol, relation.statementType(), abi.encode(APP_ROLE, reviewType, uint256(0)));
        good = _write(bob, reviewType, Reviews.body(chess, 4));
        better = _write(bob, reviewType, Reviews.body(chess, 5));
    }

    function _at(address who, uint8 state, uint64 rev, bytes32 target) internal view {
        bytes32 pid = Keys.principalFor(who, r.hot.realmOrigin());
        bytes32 k = Keys.binding(pid, Keys.position(SELECT, chess, law));
        (uint8 x, uint64 y, uint64 atHead,,,, bytes32 z,) = r.hot.head(k);
        require(state == x && rev == y && target == z);
        uint64[] memory history = _entries(F_HISTORY, 0, k);
        require(history.length == rev && (rev == 0 || history[rev - 1] == atHead));
    }

    function _choose(bytes32 id, uint64 rev) internal view returns (Action memory) {
        return EfsFiles.bind(SELECT, chess, law, id, rev);
    }

    function _observe(string memory label, address to, bytes memory data) private {
        (bool ok, bytes memory result) = to.staticcall(data);
        require(ok);
        vm.writeLine(
            OUT,
            string.concat(
                "OBS ",
                label,
                " ",
                vm.toString(to),
                " ",
                vm.toString(data),
                " ",
                vm.toString(result)
            )
        );
    }

    function _execute(string memory label, bytes memory data) private {
        address to = address(r.ledger);
        vm.writeLine(
            OUT, string.concat("TX ", label, " ", vm.toString(to), " ", vm.toString(data), " 1")
        );
        vm.prank(WRITER, WRITER);
        (bool ok,) = to.call(data);
        require(ok, "expected successful admission");
        LockCheck.assertClear(to);
    }

    function _publication(string memory label, bytes memory body, uint64 ordinal) private {
        bytes32 id = Keys.record(reviewType, body);
        (bytes32 t, uint64 first, uint32 size, uint64 occurrences,) = r.hot.recordHeader(id);
        require(t == reviewType && first == ordinal && size == 64 && occurrences == 1);
        require(r.hot.bodyWord(id, 0) == go && uint256(r.hot.bodyWord(id, 1)) == 4);
        _observe(label, address(r.hot), abi.encodeCall(r.hot.recordHeader, (id)));
        for (uint256 j; j < 2; ++j) {
            _observe(label, address(r.hot), abi.encodeCall(r.hot.bodyWord, (id, j)));
        }
    }

    function _trial(string memory label, uint64 n) private {
        uint256 snap = vm.snapshotState();

        bytes32 pid = Keys.principal(WRITER);
        bytes32 binding = Keys.binding(pid, Keys.position(SELECT, chess, law));
        _at(WRITER, 1, 1, good);
        (uint64 prior,,, uint64 publications) = r.hot.counts();
        bool post = n == 0;
        uint64 length = post ? 1 : n;
        Action[] memory actions = new Action[](length);
        bytes[] memory bodies = new bytes[](length);
        if (post) {
            bodies[0] = Reviews.body(go, 4);
            actions[0] = EfsNative.publishAction(reviewType, bodies[0]);
        } else {
            for (uint64 i; i < n; ++i) {
                actions[i] = _choose(i % 2 == 0 ? better : good, i + 1);
            }
        }
        // Raw native lane. No guard or client expectations, so even the encoded
        // input is independent of the execution set. This is not an SDK default.
        Native memory ctx;
        (ctx.nonce,) = r.hot.nonceOf(pid);
        require(ctx.nonce == 1);

        _execute(label, abi.encodeCall(r.ledger.execute, (actions, bodies, ctx, bytes(""))));
        (uint64 afterNonce,) = r.hot.nonceOf(pid);
        (uint64 high,,, uint64 pubs) = r.hot.counts();
        require(afterNonce == ctx.nonce + 1);
        require(high == prior + length);
        require(pubs == publications + 1);
        if (post) {
            _publication(label, bodies[0], high);
            _at(WRITER, 1, 1, good);
        } else {
            _at(WRITER, 1, 1 + n, actions[n - 1].target);
        }

        _observe(label, address(r.hot), abi.encodeCall(r.hot.head, (binding)));
        _observe(label, address(r.hot), abi.encodeCall(r.hot.nonceOf, (pid)));
        _observe(label, address(r.hot), abi.encodeCall(r.hot.counts, ()));
        _observe(
            label,
            address(r.g.index),
            abi.encodeCall(
                r.g.index.postingSliceOf,
                (FamilyId.wrap(F_HISTORY), TypeId.wrap(bytes32(0)), 0, binding, 0, 32)
            )
        );
        // Match every admission in order even when the final selection equals the initial one.
        for (uint64 i; i < length; ++i) {
            uint64 ordinal = prior + i + 1;
            (Status status, AdmissionRow memory row) = reads.admission(address(r.ledger), ordinal);
            require(status == Status.PRESENT && row.publication == pubs && row.leaf == i);
            if (post) {
                require(
                    row.kind == ActionKind.PUBLISH && row.a == Keys.record(reviewType, bodies[0])
                );
            } else {
                require(row.kind == ActionKind.BIND && row.a == actions[i].target);
                require(row.expectedRevision == i + 1 && row.targetKind == 1);
            }
            _observe(
                label, address(reads), abi.encodeCall(reads.admission, (address(r.ledger), ordinal))
            );
        }
        require(vm.revertToStateAndDelete(snap));
        _at(WRITER, 1, 1, good);
    }

    function test_bill_export() public {
        withHook = vm.envOr("EFS_QUOTE_RELATION", true);
        super.setUp();
        _freezeLedger();
        _ready();
        (,, Unit[] memory installed,,,,) = r.g.index.manifest();
        assertEq(keccak256(abi.encode(installed)), keccak256(abi.encode(_units())));
        require(installed.length == (withHook ? 2 : 1));
        require(r.hot.bodyWord(good, 0) == chess && r.hot.bodyWord(better, 0) == chess);

        vm.deal(WRITER, 1e24);
        _act(WRITER, _choose(good, 0));
        _at(WRITER, 1, 1, good);
        vm.writeFile(OUT, "");
        vm.writeLine(
            OUT,
            string.concat(
                "META ",
                vm.toString(block.chainid),
                " ",
                vm.toString(WRITER),
                " ",
                vm.toString(address(relation)),
                " ",
                vm.toString(statements),
                " ",
                vm.toString(pairs)
            )
        );
        vm.dumpState("scratch/state.json");
        _trial("unrelated", 0);
        _trial("replace", 1);
        _trial("twice", 2);
        _trial("four", 4);
    }
}
