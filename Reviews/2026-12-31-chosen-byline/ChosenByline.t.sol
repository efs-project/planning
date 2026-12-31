// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {DescribedRealm} from "../harness/doubles/DescribedRealm.sol";
import {LedgerReads} from "../../src/readers/LedgerReads.sol";
import {LedgerViews} from "../../src/readers/LedgerViews.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {ActionKind, Native} from "../../src/interfaces/Actions.sol";
import {
    AdmissionRow,
    Evidence,
    PublicationView,
    RecordHeader
} from "../../src/interfaces/Views.sol";
import {Status} from "../../src/interfaces/Results.sol";
import {Keys} from "../../src/lib/Keys.sol";

// One fixed ledger, single-leaf unfiled text posts only. No profile table or app index.
contract BylineReader {
    function find(
        address ledger,
        LedgerReads reads,
        LedgerViews views,
        uint64 point,
        bytes32 work,
        uint64 limit
    ) external view returns (bytes32 issuer, uint64[] memory entries, bool complete) {
        (Status s, AdmissionRow memory row) = reads.admission(ledger, point);
        require(s == Status.PRESENT && row.kind == ActionKind.PUBLISH && row.a == work);
        (Status ok, Evidence memory e) = reads.evidence(ledger, row.publication);
        require(ok == Status.PRESENT && e.firstAdmission == point && e.leafCount == 1);
        issuer = e.principalId;
        (uint64 count,) = ILedgerHot(ledger).nonceOf(issuer);
        require(e.nonce < count);
        complete = count <= limit;
        entries = new uint64[](complete ? count : limit);
        for (uint64 i; i < entries.length; ++i) {
            (Status st, PublicationView memory p) = views.publication(ledger, issuer, i);
            require(
                st == Status.PRESENT && p.evidence.principalId == issuer && p.evidence.nonce == i
            );
            require(p.admissions.length == 1 && p.admissions[0].kind == ActionKind.PUBLISH);
            require(p.admissions[0].publication == p.ordinal && p.admissions[0].leaf == 0);
            entries[i] = p.evidence.firstAdmission;
            if (i == e.nonce) {
                require(entries[i] == point && p.evidence.publicationId == e.publicationId);
            }
        }
    }
}

contract ChosenBylineTest is DescribedRealm {
    address constant A = address(0xa101);
    address constant B = address(0xb202);
    bytes constant SAME = hex"000473616d65";
    bytes32 text;
    LedgerReads reads;
    LedgerViews views;

    function setUp() public override {
        super.setUp();
        text = _register(_structural(_textFields(), 1));
        reads = new LedgerReads();
        views = new LedgerViews();
    }

    function post(address caller) private {
        Native memory n;
        (n.nonce,) = hot().nonceOf(Keys.principal(caller));
        vm.prank(caller, caller);
        ledger().execute(_one(_pub(text, SAME)), _bodies(SAME), n, "");
    }

    function open(uint64 point, bytes32 work, uint64 limit)
        private
        returns (bytes32 issuer, uint64[] memory entries, bool complete)
    {
        return new BylineReader().find(a.k.proxy, reads, views, point, work, limit);
    }

    function test_IdenticalContentIsNotAByline() public {
        post(B);
        post(A);
        post(A);
        bytes32 work = Keys.recordFromHash(text, keccak256(SAME));
        (Status status, RecordHeader memory h) = reads.recordHeader(a.k.proxy, work);
        assertTrue(status == Status.PRESENT);
        assertEq(h.firstAdmission, 1);
        assertEq(h.occurrences, 3);
        (bytes32 one, uint64[] memory x, bool xc) = open(h.firstAdmission, work, 4);
        (bytes32 two, uint64[] memory y, bool yc) = open(2, work, 4);
        (bytes32 three, uint64[] memory z, bool zc) = open(3, work, 4);
        assertTrue(xc && yc && zc);
        assertEq(one, Keys.principal(B));
        assertEq(two, Keys.principal(A));
        assertEq(three, two);
        assertNotEq(one, two);
        assertEq(x.length, 1);
        assertEq(x[0], 1);
        assertEq(y.length, 2);
        assertEq(y[0], 2);
        assertEq(y[1], 3);
        assertEq(abi.encode(y), abi.encode(z));
        (, uint64[] memory prefix, bool all) = open(3, work, 1);
        assertEq(prefix.length, 1);
        assertFalse(all);
    }

    // The publishing app either groups A and B in one local profile or keeps them
    // separate. No public association is made. Compare the *entire* admitted
    // publications, including their order, and both final EFS counters.
    function trial(bool grouped) private returns (bytes32 observation, uint256 expectedForA) {
        post(A);
        post(B);
        (Status sa, PublicationView memory pa) = views.publication(a.k.proxy, Keys.principal(A), 0);
        (Status sb, PublicationView memory pb) = views.publication(a.k.proxy, Keys.principal(B), 0);
        require(sa == Status.PRESENT && sb == Status.PRESENT);
        (uint64 na,) = hot().nonceOf(Keys.principal(A));
        (uint64 nb,) = hot().nonceOf(Keys.principal(B));
        observation = keccak256(abi.encode(pa, pb, na, nb));
        expectedForA = grouped ? 2 : 1;
    }

    function test_LocalProfileChoiceCannotBeRecovered() public {
        uint256 beforePosts = vm.snapshotState();
        (bytes32 visible1, uint256 wanted1) = trial(true);
        assertTrue(vm.revertToState(beforePosts));
        (bytes32 visible2, uint256 wanted2) = trial(false);
        assertEq(visible1, visible2);
        assertNotEq(wanted1, wanted2);
    }
}
