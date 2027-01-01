// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {DescribedRealm} from "../harness/doubles/DescribedRealm.sol";
import {LedgerReads} from "../../src/readers/LedgerReads.sol";
import {LedgerViews} from "../../src/readers/LedgerViews.sol";
import {ILedger} from "../../src/interfaces/ILedger.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {Action, ActionKind, Native} from "../../src/interfaces/Actions.sol";
import {AdmissionRow, Evidence} from "../../src/interfaces/Views.sol";
import {Status} from "../../src/interfaces/Results.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {BylineReader} from "./ChosenByline.t.sol";
import {NoteAccount} from "./WalletRoute.t.sol";

enum Path {
    Unknown,
    Owner,
    Limited
}

// Diagnostic contract. Checks a caller's generation but records only the route.
// The caller and grant are still visible in the call itself. One fixed policy,
// a single immediate post, no queue, generic executor, funds or real credentials.
contract PathAccount {
    error Denied();
    address immutable owner;
    address immutable ledger;
    bytes32 immutable text;
    bytes32 immutable principal;
    mapping(address => uint64) public generation;
    mapping(bytes32 => Path) public path;

    constructor(address l, bytes32 t) {
        owner = msg.sender;
        ledger = l;
        text = t;
        principal = Keys.contractPrincipal(ILedgerHot(l).realmOrigin(), address(this));
    }

    function toggle(address actor) external {
        if (msg.sender != owner) revert Denied();
        generation[actor]++;
    }

    function post(bytes calldata body, uint64 grant) external {
        Path route;
        if (grant == 0) {
            if (msg.sender != owner) revert Denied();
            route = Path.Owner;
        } else {
            if (grant % 2 == 0 || generation[msg.sender] != grant) revert Denied();
            route = Path.Limited;
        }
        Action[] memory actions = new Action[](1);
        actions[0].kind = ActionKind.PUBLISH;
        actions[0].typeId = text;
        actions[0].bodyHashOrRecordId = keccak256(body);
        bytes[] memory bodies = new bytes[](1);
        bodies[0] = body;
        Native memory n;
        (n.nonce,) = ILedgerHot(ledger).nonceOf(principal);
        (uint64 publication, uint64 first) = ILedger(ledger).execute(actions, bodies, n, "");
        bytes32 record = Keys.recordFromHash(text, keccak256(body));
        bytes32 id = keccak256(abi.encode(ledger, principal, publication, first, n.nonce, record));
        require(path[id] == Path.Unknown);
        path[id] = route;
    }
}

contract DisclosureTest is DescribedRealm {
    address constant A = address(0xa100);
    address constant B = address(0xb100);
    address constant X = address(0xa101);
    address constant Y = address(0xa102);
    address constant Z = address(0xb101);
    address constant Q = address(0xb102);
    bytes constant NOTE = hex"00026678";
    bytes32 text;
    bytes32 work;
    LedgerReads reads;
    LedgerViews views;

    function setUp() public override {
        super.setUp();
        text = _register(_structural(_textFields(), 1));
        work = Keys.recordFromHash(text, keccak256(NOTE));
        reads = new LedgerReads();
        views = new LedgerViews();
    }

    function make(address owner, address first, address standby) private returns (NoteAccount w) {
        vm.startPrank(owner);
        w = new NoteAccount(a.k.proxy, text, true);
        w.toggle(first);
        w.toggle(standby);
        vm.stopPrank();
    }

    function issue(NoteAccount w, address caller, uint64 grant) private {
        vm.startPrank(caller);
        w.validate(grant, 1, NOTE);
        w.executeNote(grant, 1, NOTE);
        vm.stopPrank();
    }

    function principal(address w) private view returns (bytes32) {
        return Keys.contractPrincipal(hot().realmOrigin(), w);
    }

    function onlyPost(NoteAccount w, uint64 point) private {
        (bytes32 issuer, uint64[] memory entries, bool full) =
            new BylineReader().find(a.k.proxy, reads, views, point, work, 2);
        assertTrue(full);
        assertEq(issuer, principal(address(w)));
        assertEq(entries.length, 1);
        assertEq(entries[0], point);
    }

    function enrollment(bool reuse) private returns (bytes32) {
        NoteAccount alice = make(A, X, Y);
        NoteAccount bob = make(B, Z, reuse ? Y : Q);
        assertNotEq(address(alice), address(bob));
        (uint64 count,,,) = hot().counts();
        assertEq(count, 0);
        assertEq(alice.generation(Z), 0);
        assertEq(bob.generation(X), 0);
        assertEq(alice.generation(Y), 1);
        assertEq(bob.generation(Y), reuse ? 1 : 0);
        issue(alice, X, 1);
        issue(bob, Z, 1);
        assertEq(bob.generation(Y), reuse ? 1 : 0);
        vm.prank(A);
        alice.toggle(Y);
        assertEq(alice.generation(Y), 2);
        assertEq(bob.generation(Y), reuse ? 1 : 0);
        vm.prank(A);
        alice.toggle(Y);
        assertEq(alice.generation(Y), 3);
        assertEq(bob.generation(Y), reuse ? 1 : 0);
        onlyPost(alice, 1);
        onlyPost(bob, 2);
        return keccak256(
            abi.encode(
                history(address(alice), 1),
                history(address(bob), 2),
                alice.receipt(1),
                bob.receipt(2)
            )
        );
    }

    function test_OnlySharedCredentialIsUnused() public {
        uint256 before = vm.snapshotState();
        bytes32 distinct = enrollment(false);
        assertTrue(vm.revertToState(before));
        assertEq(distinct, enrollment(true));
    }

    // Trusted single source, account implementation and live storage in this test.
    function history(address w, uint64 first) private view returns (bytes32) {
        (Status s, AdmissionRow memory r) = reads.admission(a.k.proxy, first);
        require(s == Status.PRESENT && r.a == work && r.leaf == 0 && r.kind == ActionKind.PUBLISH);
        (Status t, Evidence memory e) = reads.evidence(a.k.proxy, r.publication);
        require(t == Status.PRESENT && e.principalId == principal(w) && e.leafCount == 1);
        require(e.firstAdmission == first && e.author == w);
        return keccak256(abi.encode(a.k.proxy, e.principalId, r.publication, first, e.nonce, r.a));
    }

    function oldResult(NoteAccount w, address actor, uint64 grant, uint64 first)
        private
        returns (bytes32)
    {
        if (grant == 0) {
            vm.prank(actor);
            w.ownerNote(NOTE);
        } else {
            issue(w, actor, grant);
        }
        history(address(w), first);
        (Status s, AdmissionRow memory r) = reads.admission(a.k.proxy, first);
        require(s == Status.PRESENT);
        (Status t, Evidence memory e) = reads.evidence(a.k.proxy, r.publication);
        require(t == Status.PRESENT);
        bytes32 saved = w.receipt(first);
        assertEq(
            saved,
            keccak256(
                abi.encode(a.k.proxy, e.principalId, r.publication, first, e.nonce, r.a, grant)
            )
        );
        return saved;
    }

    function test_NumberDistinguishesRegrantedCaller() public {
        NoteAccount w = make(A, X, Y);
        uint256 before = vm.snapshotState();
        bytes32 first = oldResult(w, X, 1, 1);
        assertTrue(vm.revertToState(before));
        assertEq(first, oldResult(w, Y, 1, 1));
        vm.prank(A);
        w.toggle(X);
        vm.expectRevert(NoteAccount.Denied.selector);
        vm.prank(X);
        w.validate(1, 1, NOTE);
        oldResult(w, Y, 1, 2);
        vm.prank(A);
        w.toggle(X);
        before = vm.snapshotState();
        bytes32 third = oldResult(w, X, 3, 3);
        assertTrue(vm.revertToState(before));
        assertNotEq(third, oldResult(w, Y, 1, 3));
    }

    function test_BobRepublishesWithNumberedResult() public {
        NoteAccount alice = make(A, X, Y);
        NoteAccount bob = make(B, Z, Q);
        bytes32 first = oldResult(alice, X, 1, 1);
        vm.prank(A);
        alice.toggle(X);
        vm.prank(A);
        alice.toggle(X);
        bytes32 cited = oldResult(alice, X, 3, 2);
        vm.prank(A);
        alice.toggle(X);
        bytes32 copy = oldResult(bob, B, 0, 3);
        assertNotEq(first, cited);
        assertNotEq(copy, cited);
        assertEq(alice.receipt(2), cited);
        assertEq(alice.receipt(3), bytes32(0));
        assertEq(bob.receipt(2), bytes32(0));
        assertEq(alice.generation(X), 4);
        assertEq(bob.generation(X), 0);
    }

    function reduced(address owner) private returns (PathAccount w) {
        vm.startPrank(owner);
        w = new PathAccount(a.k.proxy, text);
        w.toggle(owner == A ? X : Z);
        w.toggle(owner == A ? Y : Q);
        vm.stopPrank();
    }

    function result(PathAccount w, address actor, uint64 grant, uint64 first)
        private
        returns (bytes32 id)
    {
        vm.prank(actor);
        w.post(NOTE, grant);
        id = history(address(w), first);
        assertTrue(w.path(id) == (grant == 0 ? Path.Owner : Path.Limited));
    }

    function test_PathOnlySeparatesOwnerButOmitsGeneration() public {
        PathAccount w = reduced(A);
        uint256 before = vm.snapshotState();
        bytes32 first = result(w, X, 1, 1);
        assertTrue(vm.revertToState(before));
        assertEq(first, result(w, Y, 1, 1));
        vm.prank(A);
        w.toggle(X);
        vm.expectRevert(PathAccount.Denied.selector);
        vm.prank(X);
        w.post(NOTE, 1);
        result(w, Y, 1, 2);
        vm.prank(A);
        w.toggle(X);
        vm.expectRevert(PathAccount.Denied.selector);
        vm.prank(X);
        w.post(NOTE, 1);
        before = vm.snapshotState();
        bytes32 third = result(w, X, 3, 3);
        assertTrue(vm.revertToState(before));
        before = vm.snapshotState();
        assertEq(third, result(w, Y, 1, 3));
        assertTrue(w.path(third) == Path.Limited);
        assertTrue(vm.revertToState(before));
        assertEq(third, result(w, A, 0, 3));
        assertTrue(w.path(third) == Path.Owner);
    }

    function test_BobRepublishesAfterStop() public {
        PathAccount alice = reduced(A);
        PathAccount bob = reduced(B);
        bytes32 first = result(alice, X, 1, 1);
        vm.prank(A);
        alice.toggle(X);
        vm.prank(A);
        alice.toggle(X);
        bytes32 cited = result(alice, X, 3, 2);
        vm.prank(A);
        alice.toggle(X);
        bytes32 copy = result(bob, B, 0, 3);
        assertNotEq(cited, first);
        assertNotEq(cited, copy);
        assertEq(cited, history(address(alice), 2));
        assertTrue(alice.path(cited) == Path.Limited);
        assertTrue(alice.path(copy) == Path.Unknown);
        assertTrue(bob.path(cited) == Path.Unknown);
        assertTrue(bob.path(copy) == Path.Owner);
        assertTrue(bob.path(work) == Path.Unknown);
        assertTrue(alice.path(work) == Path.Unknown);
        assertEq(alice.generation(X), 4);
        assertEq(bob.generation(X), 0);
    }
}
