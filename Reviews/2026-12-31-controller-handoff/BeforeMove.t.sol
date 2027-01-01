// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;
import {TopicReadersBase} from "../readers/TopicReadersBase.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {Layout} from "../../src/core/layout/Layout.sol";
import {Capability, Intent, Native, Action} from "../../src/interfaces/Actions.sol";
import {ILedger} from "../../src/interfaces/ILedger.sol";
import {ILedgerCommitments} from "../../src/interfaces/ILedgerCommitments.sol";
import {E_SIGNATURE, E_VERIFIER_PROFILE} from "../../src/interfaces/Errors.sol";

// Simulated accounts only. This file must also work in an untouched export.
abstract contract MoveBase is TopicReadersBase {
    uint256 internal constant KEY_A = 0xA110;
    uint256 internal constant KEY_B = 0xB220;
    address internal aRoot;
    address internal bWallet;
    bytes32 internal A;
    bytes32 internal B;
    ILedgerCommitments internal encoder;

    function _capabilities() internal pure override returns (uint16) {
        return Capability.SIGNED_SECP256K1;
    }

    function setUp() public virtual override {
        super.setUp();
        aRoot = vm.addr(KEY_A);
        bWallet = vm.addr(KEY_B);
        A = Keys.principal(aRoot);
        B = Keys.principal(bWallet);
        encoder = ILedgerCommitments(r.hot.ingress());
    }

    function note(bytes memory body) internal view returns (Action[] memory a, bytes[] memory b) {
        a = new Action[](1);
        b = new bytes[](1);
        (a[0], b[0]) = _publish(T_TEXT, body);
    }

    function next(bytes32 id) internal view returns (uint64 n) {
        (n,) = r.hot.nonceOf(id);
    }

    function intent(Action[] memory a) internal view returns (Intent memory i) {
        i.realmId = r.hot.realmId();
        i.realmOrigin = r.hot.realmOrigin();
        i.executionSet = r.hot.executionSet();
        i.principalId = A;
        i.author = aRoot;
        i.nonce = next(A);
        i.deadline = uint64(block.timestamp + 1 days);
        i.acceptanceProfile = encoder.acceptanceProfileOf(address(r.ledger), a);
        i.indexObligations = encoder.indexObligationsOf(address(r.ledger));
        i.readSetHash = keccak256("");
        i.verifierProfile = 1;
    }

    function signedNote(bytes memory body, uint256 key) internal view returns (bytes memory) {
        (Action[] memory a, bytes[] memory b) = note(body);
        Intent memory i = intent(a);
        bytes32 d = r.hot.extsload(bytes32(Layout.LEDGER_REALM_DOMAINSEPARATOR_SLOT));
        (uint8 v, bytes32 x, bytes32 y) =
            vm.sign(key, encoder.signingDigest(d, i, keccak256(abi.encode(a))));
        return abi.encodeCall(ILedger.executeSigned, (i, a, b, "", abi.encodePacked(x, y, v)));
    }

    function direct(address who, bytes memory body) internal view returns (bytes memory) {
        (Action[] memory a, bytes[] memory b) = note(body);
        Native memory c;
        c.nonce = next(Keys.principal(who));
        return abi.encodeCall(ILedger.execute, (a, b, c, ""));
    }

    function sendAs(address who, bytes memory data) internal returns (uint64 pub, uint64 at_) {
        vm.prank(who, who);
        (bool ok, bytes memory out) = address(r.ledger).call(data);
        if (!ok) {
            assembly ("memory-safe") { revert(add(out, 32), mload(out)) }
        }
        return abi.decode(out, (uint64, uint64));
    }

    function refused(address who, bytes memory data, bytes4 err)
        internal
        returns (bytes memory out)
    {
        uint64 n = next(A);
        uint64 m = next(B);
        vm.prank(who, who);
        bool ok;
        (ok, out) = address(r.ledger).call(data);
        require(!ok);
        if (err != 0) assertEq(bytes4(out), err);
        assertEq(n, next(A));
        assertEq(m, next(B));
    }
}

contract BeforeMoveTest is MoveBase {
    function test_OriginalLedgerTwoWritersAndNoHandoff() public {
        sendAs(aRoot, direct(aRoot, "a"));
        sendAs(bWallet, direct(bWallet, "b"));
        assertEq(next(A), 1);
        assertEq(next(B), 1);
        refused(bWallet, signedNote("same", KEY_B), E_SIGNATURE.selector);
        (Action[] memory a, bytes[] memory b) = note("same");
        Intent memory i = intent(a);
        i.verifierProfile = 65001;
        refused(
            bWallet,
            abi.encodeCall(ILedger.executeSigned, (i, a, b, "", "")),
            E_VERIFIER_PROFILE.selector
        );
        sendAs(bob, signedNote("same", KEY_A));
        assertEq(next(A), 2);
        assertEq(next(B), 1);
        sendAs(bWallet, direct(bWallet, "same"));
        assertEq(next(A), 2);
        assertEq(next(B), 2);
    }
}
