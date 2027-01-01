// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// Research fixture for contracts-v2 92adebed. Place in test/consumer/.
// Use --match-test '^test_surrender_' to exclude inherited controller tests.
import {RealmControllerTest} from "../control/RealmController.t.sol";
import {ProxyAdmin} from "@openzeppelin/contracts/proxy/transparent/ProxyAdmin.sol";
import {Factory} from "../harness/doubles/Factory.sol";
import {FilesTypes} from "../../src/profiles/FilesTypes.sol";
import {Reviews, ReviewRule} from "../../examples/Reviews.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";
import {EfsNative} from "../../src/lib/EfsNative.sol";
import {ILedger} from "../../src/interfaces/ILedger.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {Action, Native, FamilyId, TypeId} from "../../src/interfaces/Actions.sol";
import {MiniLaw} from "./NoteTrial.t.sol";
import {Coverage, Status} from "../../src/interfaces/Results.sol";
import {AdmissionRow, RecordHeader, Evidence} from "../../src/interfaces/Views.sol";
import {LedgerReads} from "../../src/readers/LedgerReads.sol";
import {E_FROZEN, E_NOT_CONTROLLER, E_REJECTED, E_CHAIN} from "../../src/interfaces/Errors.sol";

/// Only this application's own contract principal makes a subject-equality promise.
contract ScopedChoice {
    error WrongTarget();

    ILedger internal immutable ledger;
    bytes32 internal immutable reviewType;
    address internal immutable editor;

    constructor(ILedger l, bytes32 t, address who) {
        ledger = l;
        reviewType = t;
        editor = who;
    }

    function choose(bytes32 subject, bytes32 id, uint64 expected) external {
        require(msg.sender == editor);
        ILedgerHot h = ILedgerHot(address(ledger));
        (bytes32 actual,,,,) = h.recordHeader(id);
        if (actual != reviewType || h.bodyWord(id, 0) != subject) revert WrongTarget();
        Action[] memory a = new Action[](1);
        a[0] = EfsFiles.bind(Reviews.CURRENT, subject, Reviews.ROLE, id, expected);
        ledger.execute(a, new bytes[](1), EfsNative.currentContext(ledger, a), "");
    }
}

contract SurrenderTrial is RealmControllerTest {
    // The upstream harness supplies a synthetic dependency root and factory runtime.
    // The actual controller, two proxy admins, active index, ledger and native canary run.
    function _surrender() internal {
        (address la, address ra) = controller.admins();
        controller.freeze(_final(2, address(controller), address(this)), new bytes[](0));
        assertTrue(controller.frozen());
        (,,, bool frozen) = hot.control();
        assertTrue(frozen);
        assertEq(hot.revision(), 2);
        assertEq(controller.owner(), address(0));
        assertEq(ProxyAdmin(la).owner(), address(0));
        assertEq(ProxyAdmin(ra).owner(), address(0));
    }

    function _newReview() internal returns (bytes32 t) {
        (address signer, uint256 sk) = makeAddrAndKey("trial/new-declarer");
        assertTrue(signer != key);
        bytes memory code = type(ReviewRule).creationCode;
        assertEq(Factory.predict(code).code.length, 0);
        vm.startPrank(STRANGER, STRANGER);
        address rule = Factory.deploy(code);
        vm.stopPrank();
        FilesTypes.Spec memory s;
        s.name = "review/1";
        s.description = "abi.encode(thing, rating): thing references a Record, rating is 1 to 5";
        s.dependencyClass = 1;
        s.refHeaderWords = 1;
        s.fields = FilesTypes.refField(
            keccak256("trial/field/thing"), keccak256("trial/meaning/reviewed"), FilesTypes.REF_ANY
        );
        s.fieldCount = 1;
        bytes memory d = FilesTypes.encode(signer, rule.codehash, keccak256(code), s);
        bytes32 ns = keccak256("trial/review");
        assembly ("memory-safe") {
            mstore(add(d, 66), ns)
        }
        t = FilesTypes.typeIdOf(d);
        (uint8 v, bytes32 r, bytes32 sigS) = vm.sign(sk, registry.declarationDigest(t));
        bytes memory sig = abi.encodePacked(r, sigS, v);
        uint64 beforeCount = registry.catalogCount();
        vm.startPrank(STRANGER, STRANGER);
        store.put(d, sig);
        (bytes32 actual,) = registry.registerDescribed(d, sig, rule, "");
        vm.stopPrank();
        assertEq(actual, t);
        assertEq(registry.typeInfo(t).mandatory, rule);
        assertEq(registry.catalogCount(), beforeCount + 1);
    }

    function _tryControl(bytes32 t) internal {
        vm.expectRevert(E_FROZEN.selector);
        controller.declareRoleExpectation(Reviews.CURRENT, Reviews.ROLE, t);
        vm.expectRevert(E_FROZEN.selector);
        controller.activatePolicy(t, address(0));
        vm.expectRevert(E_FROZEN.selector);
        controller.activateWrapper(2, address(0));
        vm.expectRevert(abi.encodeWithSelector(E_NOT_CONTROLLER.selector, STRANGER));
        vm.prank(STRANGER);
        registry.declareRoleExpectation(Reviews.CURRENT, Reviews.ROLE, t);
        (bytes32 expected, uint16 row) = registry.roleExpectation(Reviews.CURRENT, Reviews.ROLE);
        assertEq(expected, bytes32(0));
        assertEq(row, 0);
    }

    function _subject(bytes memory label, uint64 nonce) internal returns (bytes32) {
        _publish(label, nonce);
        return Keys.record(noticeType, _lane(uint32(uint256(keccak256(label)))));
    }

    function _rate(address writer, bytes32 t, bytes32 subject, uint256 value, bool rejected)
        internal
        returns (bytes32 id)
    {
        return _offer(writer, t, Reviews.body(subject, value), rejected);
    }

    function _offer(address writer, bytes32 t, bytes memory body, bool rejected)
        internal
        returns (bytes32 id)
    {
        bytes[] memory bodies = new bytes[](1);
        bodies[0] = body;
        id = Keys.record(t, bodies[0]);
        Action[] memory a = new Action[](1);
        a[0] = EfsNative.publishAction(t, bodies[0]);
        Native memory ctx;
        (ctx.nonce,) = hot.nonceOf(Keys.principal(writer));
        if (rejected) vm.expectRevert(abi.encodeWithSelector(E_REJECTED.selector, uint8(0), t));
        vm.prank(writer, writer);
        ledger.execute(a, bodies, ctx, "");
        (bytes32 typ, uint64 first,,,) = hot.recordHeader(id);
        if (rejected) assertEq(first, 0);
        else assertEq(typ, t);
    }

    function _checkHead(bytes32 principal, bytes32 subject, bytes32 expected) internal view {
        bytes32 pos = Keys.position(Reviews.CURRENT, subject, Reviews.ROLE);
        (uint8 state, uint64 rev,,,,, bytes32 target,) = hot.head(Keys.binding(principal, pos));
        assertEq(state, 1);
        assertEq(rev, 1);
        assertEq(target, expected);
    }

    function test_surrender_new_type_and_scoped_application() public {
        _surrender();
        bytes32 t = _newReview();
        _tryControl(t);
        bytes32 x = _subject("X", 0);
        bytes32 y = _subject("Y", 1);
        address writer = makeAddr("trial/new-writer");
        _rate(writer, t, x, 6, true);
        bytes32 good = _rate(writer, t, x, 4, false);
        bytes32 other = _rate(writer, t, y, 5, false);
        ScopedChoice app = new ScopedChoice(ledger, t, writer);
        vm.prank(writer, writer);
        app.choose(x, good, 0);
        vm.expectRevert(ScopedChoice.WrongTarget.selector);
        vm.prank(writer, writer);
        app.choose(x, other, 1);

        // The same editor can still name that other Record from an open, separate principal.
        Action[] memory a = new Action[](1);
        a[0] = EfsFiles.bind(Reviews.CURRENT, x, Reviews.ROLE, other, 0);
        Native memory ctx;
        (ctx.nonce,) = hot.nonceOf(Keys.principal(writer));
        vm.prank(writer, writer);
        ledger.execute(a, new bytes[](1), ctx, "");
        _checkHead(Keys.principal(writer), x, other);
        _checkHead(Keys.contractPrincipal(hot.realmOrigin(), address(app)), x, good);
        assertEq(hot.revision(), 2);
    }

    // MiniLaw has no named inventory of applications or fields. Build a new law
    // after the final execution set exists. All three descriptors share a display label.
    function _installMini(address interpreter, bytes memory op) internal returns (bytes32 t) {
        (address signer, uint256 sk) = makeAddrAndKey("tray/declarer");
        assertTrue(signer != key && signer != STRANGER);
        assertTrue(signer != makeAddr("tray/writer") && signer != makeAddr("tray/reader"));
        FilesTypes.Spec memory s;
        s.name = "tray";
        s.refHeaderWords = 1;
        s.dependencyClass = 2;
        // Slots 7 (nonempty lot name) and 19 (count). No Files or Notes schema.
        s.description = abi.encodePacked(hex"4e010703", "lot", hex"011305", "count", op);
        bytes memory d = FilesTypes.encode(
            signer, interpreter.codehash, keccak256(type(MiniLaw).creationCode), s
        );
        bytes32 ns = keccak256("trial/tray");
        assembly ("memory-safe") {
            mstore(add(d, 66), ns)
        }
        t = FilesTypes.typeIdOf(d);
        assertEq(registry.typeInfo(t).mandatory, address(0));
        (uint8 v, bytes32 r, bytes32 sigS) = vm.sign(sk, registry.declarationDigest(t));
        bytes memory sig = abi.encodePacked(r, sigS, v);
        vm.startPrank(STRANGER, STRANGER);
        store.put(d, sig);
        (bytes32 actual,) = registry.registerDescribed(d, sig, interpreter, "");
        vm.stopPrank();
        assertEq(actual, t);
        assertEq(registry.typeInfo(t).mandatory, interpreter);
        assertEq(registry.descriptorBytes(t), d);
    }

    // Follow exact index entries forward to bytes and author. No writer-supplied Record id.
    function _readMini(bytes32 t, bytes memory expected, address writer) internal {
        address reader = makeAddr("tray/reader");
        assertTrue(reader != writer && reader != STRANGER);
        LedgerReads reads = new LedgerReads();
        vm.startPrank(reader, reader);
        FamilyId family = FamilyId.wrap(Keys.familyId("unique-by-type"));
        (Coverage c, uint64[] memory entries,) =
            g.index.postingSliceOf(family, TypeId.wrap(t), 0, 0, 0, 2);
        assertEq(uint8(c), uint8(Coverage.COMPLETE));
        if (expected.length == 0) {
            assertEq(entries.length, 0);
        } else {
            assertEq(entries.length, 1);
            (Status sa, AdmissionRow memory row) = reads.admission(k.proxy, entries[0]);
            assertEq(uint8(sa), uint8(Status.PRESENT));
            (Status sr, RecordHeader memory h, bytes memory b,) = reads.record(k.proxy, row.a);
            assertEq(uint8(sr), uint8(Status.PRESENT));
            assertEq(h.typeId, t);
            assertEq(h.firstAdmission, entries[0]);
            assertEq(b, expected);
            assertEq(Keys.record(t, b), row.a);
            (Status se, Evidence memory evidence) = reads.evidence(k.proxy, row.publication);
            assertEq(uint8(se), uint8(Status.PRESENT));
            assertEq(evidence.principalId, Keys.principal(writer));
        }
        vm.stopPrank();
    }

    function test_surrender_unseen_laws_and_unsupported_opcode() public {
        _surrender();
        bytes32 finalSet = hot.executionSet();
        uint64 beforeCount = registry.catalogCount();
        bytes memory code = type(MiniLaw).creationCode;
        assertEq(Factory.predict(code).code.length, 0);
        vm.startPrank(STRANGER, STRANGER);
        address interpreter = Factory.deploy(code);
        vm.stopPrank();
        // A dynamic bound in 1..127, then a one-byte change. Both use the same interpreter.
        uint8 trayLimit = 1 + uint8(uint256(finalSet) % 127);
        bytes32 small = _installMini(interpreter, abi.encodePacked(hex"03", trayLimit));
        bytes32 large = _installMini(interpreter, abi.encodePacked(hex"03", trayLimit + 1));
        bytes32 unknown = _installMini(interpreter, hex"06");
        assertEq(registry.catalogCount(), beforeCount + 3);
        address writer = makeAddr("tray/writer");
        assertTrue(writer != STRANGER);
        bytes memory fits = abi.encodePacked(hex"000141", trayLimit);
        bytes memory next = abi.encodePacked(hex"000141", trayLimit + 1);
        _offer(writer, small, fits, false);
        _offer(writer, small, next, true);
        _offer(writer, large, next, false);
        // The registry can retain the opaque dispatcher input even though MiniLaw rejects op 6.
        _offer(writer, unknown, fits, true);
        _readMini(small, fits, writer);
        _readMini(large, next, writer);
        _readMini(unknown, "", writer);
        assertEq(hot.executionSet(), finalSet);
        assertEq(hot.revision(), 2);
    }

    function test_surrender_changed_chain_id_blocks_new_ledger_writes() public {
        _surrender();
        bytes32 x = _subject("X", 0);
        (, uint64 accepted,,) = hot.control();
        vm.chainId(accepted + 1);
        Action[] memory a = new Action[](1);
        bytes[] memory b = new bytes[](1);
        b[0] = _lane(17);
        a[0] = EfsNative.publishAction(noticeType, b[0]);
        Native memory ctx;
        vm.expectRevert(abi.encodeWithSelector(E_CHAIN.selector, accepted, accepted + 1));
        vm.prank(STRANGER, STRANGER);
        ledger.execute(a, b, ctx, "");
        (bytes32 typ,,,,) = hot.recordHeader(x);
        assertEq(typ, noticeType);
    }
}
