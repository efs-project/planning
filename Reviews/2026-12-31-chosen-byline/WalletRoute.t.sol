// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {GatedPoll} from "../../integrations/poll/src/GatedPoll.sol";
import {BylineReader} from "./ChosenByline.t.sol";
import {DescribedRealm} from "../harness/doubles/DescribedRealm.sol";
import {LedgerReads} from "../../src/readers/LedgerReads.sol";
import {LedgerViews} from "../../src/readers/LedgerViews.sol";
import {ILedger} from "../../src/interfaces/ILedger.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {Action, ActionKind, Native} from "../../src/interfaces/Actions.sol";
import {AdmissionRow, Evidence, PublicationView} from "../../src/interfaces/Views.sol";
import {Status} from "../../src/interfaces/Results.sol";
import {Keys} from "../../src/lib/Keys.sol";

// Test double only. Fixed one-note action, one controller, two independent callers,
// one execution era. No payment, signature, actual wallet, migration or arbitrary calls.
contract NoteAccount {
    error Denied();
    address immutable owner;
    address immutable ledger;
    bytes32 immutable text;
    bytes32 immutable principal;
    bool immutable saveReceipt;
    mapping(address => uint64) public generation; // odd = enabled, even = disabled
    mapping(bytes32 => bool) public pending;
    mapping(uint64 => bytes32) public receipt;

    constructor(address l, bytes32 t, bool keep) {
        ledger = l;
        owner = msg.sender;
        text = t;
        saveReceipt = keep;
        principal = Keys.contractPrincipal(ILedgerHot(l).realmOrigin(), address(this));
    }

    function toggle(address actor) external {
        if (msg.sender != owner) revert Denied();
        generation[actor]++;
    }

    function active(uint64 grant) private view {
        if (grant % 2 == 0 || generation[msg.sender] != grant) revert Denied();
    }

    function validate(uint64 grant, uint64 request, bytes calldata note) external {
        active(grant);
        pending[keccak256(abi.encode(msg.sender, grant, request, note))] = true;
    }

    function executeNote(uint64 grant, uint64 request, bytes calldata note) external {
        bytes32 ticket = keccak256(abi.encode(msg.sender, grant, request, note));
        if (!pending[ticket]) revert Denied();
        active(grant);
        delete pending[ticket];
        commit(note, grant);
    }

    function ownerNote(bytes calldata note) external {
        if (msg.sender != owner) revert Denied();
        commit(note, 0);
    }

    // Another explicitly owner-only route. No generic dispatcher or batch.
    function ballot(GatedPoll poll, GatedPoll.Poll calldata q, bool withdraw) external {
        if (msg.sender != owner) revert Denied();
        if (withdraw) poll.retract(q);
        else poll.vote(q, 1);
    }

    function commit(bytes calldata note, uint64 grant) private {
        Action[] memory acts = new Action[](1);
        acts[0].kind = ActionKind.PUBLISH;
        acts[0].typeId = text;
        acts[0].bodyHashOrRecordId = keccak256(note);
        bytes[] memory bodies = new bytes[](1);
        bodies[0] = note;
        Native memory n;
        (n.nonce,) = ILedgerHot(ledger).nonceOf(principal);
        (uint64 publication, uint64 first) = ILedger(ledger).execute(acts, bodies, n, "");
        if (saveReceipt) {
            require(receipt[first] == 0);
            // Actual successful call. The grant number is local to its credential.
            // The result authenticates a route only, never a particular device.
            receipt[first] = keccak256(
                abi.encode(
                    ledger,
                    principal,
                    publication,
                    first,
                    n.nonce,
                    Keys.recordFromHash(text, keccak256(note)),
                    grant
                )
            );
        }
    }
}

contract WalletRouteTest is DescribedRealm {
    bytes constant NOTE = hex"00026678";
    address constant FIRST = address(0xd101);
    address constant SECOND = address(0xd102);
    bytes32 text;
    LedgerViews views;
    LedgerReads reads;

    function setUp() public override {
        super.setUp();
        text = _register(_structural(_textFields(), 1));
        views = new LedgerViews();
        reads = new LedgerReads();
    }

    function make(bool retain) private returns (NoteAccount w) {
        w = new NoteAccount(a.k.proxy, text, retain);
        w.toggle(FIRST);
        w.toggle(SECOND);
    }

    function publish(NoteAccount w, address actor, uint64 grant, uint64 request) private {
        vm.startPrank(actor);
        w.validate(grant, request, NOTE);
        w.executeNote(grant, request, NOTE);
        vm.stopPrank();
    }

    function author(NoteAccount w) private view returns (bytes32) {
        return Keys.contractPrincipal(hot().realmOrigin(), address(w));
    }

    // Assumes the trusted immutable account instance in this experiment. A production
    // verifier would also need independent evidence of that trust and the ledger basis.
    function matches(NoteAccount w, uint64 first, uint64 grant, bytes32 witness)
        private
        view
        returns (bool)
    {
        (Status s, AdmissionRow memory row) = reads.admission(a.k.proxy, first);
        require(s == Status.PRESENT && row.kind == ActionKind.PUBLISH && row.leaf == 0);
        (Status t, Evidence memory e) = reads.evidence(a.k.proxy, row.publication);
        require(
            t == Status.PRESENT && e.firstAdmission == first && e.leafCount == 1
                && e.principalId == author(w)
        );
        require(row.a == Keys.recordFromHash(text, keccak256(NOTE)));
        return witness != 0 && w.receipt(first) == witness
            && witness
                == keccak256(
                abi.encode(a.k.proxy, e.principalId, row.publication, first, e.nonce, row.a, grant)
            );
    }

    function branch(NoteAccount w, bool delegated)
        private
        returns (bytes32 observed, bytes32 witness)
    {
        if (delegated) publish(w, FIRST, 1, 7);
        else w.ownerNote(NOTE);
        w.toggle(FIRST);
        w.toggle(FIRST);
        (Status s, PublicationView memory p) = views.publication(a.k.proxy, author(w), 0);
        require(s == Status.PRESENT && p.evidence.firstAdmission == 1);
        observed = keccak256(
            abi.encode(
                p,
                w.generation(FIRST),
                w.generation(SECOND),
                address(w).codehash,
                w.pending(keccak256(abi.encode(FIRST, uint64(1), uint64(7), NOTE)))
            )
        );
        witness = w.receipt(1);
        if (delegated) {
            assertEq(matches(w, 1, 1, witness), witness != 0);
        } else {
            assertFalse(matches(w, 1, 1, witness));
            assertEq(matches(w, 1, 0, witness), witness != 0);
        }
    }

    function compare(bool keep) private {
        NoteAccount w = make(keep);
        uint256 prior = vm.snapshotState();
        (bytes32 device, bytes32 x) = branch(w, true);
        assertTrue(vm.revertToState(prior));
        (bytes32 direct, bytes32 y) = branch(w, false);
        assertEq(device, direct);
        if (keep) {
            assertNotEq(x, y);
            assertFalse(matches(w, 1, 1, x)); // cannot import a receipt from the discarded history
        } else {
            assertEq(x, bytes32(0));
            assertEq(x, y);
        }
    }

    function test_WalletStateAndPublicationAloneDoNotTellRoute() public {
        compare(false);
    }

    function test_RetainedVerdictDistinguishesRoutes() public {
        compare(true);
    }

    function denied(NoteAccount w) private {
        (uint64 beforeNonce,) = hot().nonceOf(author(w));
        vm.expectRevert(NoteAccount.Denied.selector);
        vm.prank(FIRST);
        w.executeNote(1, 8, NOTE);
        (uint64 afterNonce,) = hot().nonceOf(author(w));
        assertEq(afterNonce, beforeNonce);
    }

    function eligible(address voter, bytes32 scope) external pure returns (bool) {
        return bytes32(uint256(uint160(voter))) == scope;
    }

    function test_AccountEligiblePostingGrantCannotTakeOrRetractVote() public {
        NoteAccount w = make(true);
        GatedPoll poll = new GatedPoll();
        GatedPoll.Poll memory q = GatedPoll.Poll(
            author(w), address(this), bytes32(uint256(uint160(address(w)))), 2, text
        );
        vm.expectRevert(NoteAccount.Denied.selector);
        vm.prank(FIRST);
        w.ballot(poll, q, false);
        w.ballot(poll, q, false);
        publish(w, FIRST, 1, 11);
        vm.expectRevert(NoteAccount.Denied.selector);
        vm.prank(FIRST);
        w.ballot(poll, q, true);
        vm.expectRevert(GatedPoll.NoVote.selector);
        vm.prank(FIRST);
        poll.retract(q);
        (bool voted, uint16 choice) = poll.choiceOf(poll.pollId(q), address(w));
        assertTrue(voted && choice == 1);
        w.ballot(poll, q, true);
        (,, uint256 total) = poll.tally(q);
        assertEq(total, 0);
    }

    function test_EitherBylineAfterStop() public {
        NoteAccount w = make(true);
        NoteAccount other = make(true);
        publish(other, FIRST, 1, 1); // deliberate reuse across names
        publish(w, FIRST, 1, 2);
        publish(w, SECOND, 1, 3);
        w.toggle(FIRST);
        bytes32 work = Keys.recordFromHash(text, keccak256(NOTE));
        for (uint64 i = 1; i <= 3; ++i) {
            (bytes32 who, uint64[] memory posts, bool full) =
                new BylineReader().find(a.k.proxy, reads, views, i, work, 4);
            assertTrue(full);
            if (i == 1) {
                assertEq(who, author(other));
                assertNotEq(who, author(w));
                assertEq(posts.length, 1);
                assertEq(posts[0], 1);
            } else {
                assertEq(who, author(w));
                assertEq(posts.length, 2);
                assertEq(posts[0], 2);
                assertEq(posts[1], 3);
                assertTrue(matches(w, i, 1, w.receipt(i)));
            }
        }
    }

    function test_CancelBeforeFirstUse() public {
        NoteAccount w = make(true);
        vm.prank(FIRST);
        w.validate(1, 8, NOTE);
        w.toggle(FIRST);
        denied(w);
        (uint64 count,) = hot().nonceOf(author(w));
        assertEq(count, 0);
        assertEq(w.receipt(1), bytes32(0));
        publish(w, SECOND, 1, 1);
        assertTrue(matches(w, 1, 1, w.receipt(1)));
    }

    function test_StopBetweenValidationAndExecution() public {
        NoteAccount w = make(true);
        publish(w, FIRST, 1, 7);
        bytes32 old = w.receipt(1);
        vm.prank(FIRST);
        w.validate(1, 8, NOTE);
        w.toggle(FIRST);
        denied(w);
        publish(w, SECOND, 1, 9);
        w.toggle(FIRST);
        denied(w);
        publish(w, FIRST, 3, 10);
        assertTrue(matches(w, 1, 1, old));
        assertFalse(matches(w, 1, 3, old));
        assertFalse(matches(w, 2, 1, old));
        assertTrue(matches(w, 2, 1, w.receipt(2)));
        assertTrue(matches(w, 3, 3, w.receipt(3)));
        assertFalse(matches(w, 3, 3, bytes32(0)));
    }
}
