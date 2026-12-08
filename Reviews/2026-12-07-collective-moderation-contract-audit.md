# Can v2 carry a portable forge review?

PM audit, started 2026-12-07 Chicago. [Product question and controls](2026-12-07-collective-moderation-for-efs-git.md). Contracts and SDK citations below are pinned, not floating main.

**Verdict:** For two projects consuming reviews from known issuers, the current kernel has the necessary building blocks. The piece to standardize is **how a reader knows whose current opinion it is reading**. Route that to the forge profile and generic SDK reader; no evidence for a new immutable moderation feature, global score, or dedicated index. This is not proof of an end-to-end forge integration, archive availability, or acceptable WAN latency.

| What must survive | Using today's contracts | What the forge must supply |
|---|---|---|
| Same exact proposal in two clients | A typed immutable record for the reviewed subject; a review Type can declare a checked reference to it. [Type registry](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/src/types/TypeRegistry.sol), [reference postings](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/src/index/RealmIndex.sol#L375). | Canonical repo identity, qualified proposal, Git object format and **both** base and proposed object IDs. A force-push or base change produces a distinct review target. Don't pad a Git SHA into an EFS record ID. Preserve original descriptors and Git objects on export. |
| Two opinions, including identical words | One typed body can be reused. Each principal has a separate current binding keyed by purpose, subject and role. Changes require the expected revision. [Write path](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/src/core/LedgerApply.sol#L183), [keys](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/src/lib/Keys.sol). | Use a versioned rule for the position (including context where needed). Treat the binding as the **binder's** statement, not proof they wrote the original body. Keep both reviewers even when bytes are identical. Each consuming project chooses its own reaction. |
| A correction without deleting history | Rebind for a correction; RELEASE ends that issuer's current stance. WITHDRAW targets an issuer's particular PUBLISH/REUSE occurrence, not a BIND. Admission plus publication evidence identify the occurrence and principal. [Withdrawal](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/src/core/LedgerApply.sol#L337), [read APIs](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/src/interfaces/ILedgerReads.sol). | Prefer the current binding as the authority for this profile. The user-facing “retract review” must RELEASE it (or replace it); include WITHDRAW of the exact publishing occurrence in the same publication if the profile promises both. Another issuer's reuse survives. Never infer endorsement from available bytes, aggregate live count, or a historical backlink. Do not treat UNBIND (a mask) as RELEASE (no stance). |
| Expiration; incomplete reads | Head.notAfter is reserved/zero; publication deadline controls submission, not the review's lifetime. [Head](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/src/interfaces/Views.sol#L102), [action context](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/src/interfaces/Actions.sol). | Specify optional expiry in the typed content; evaluate at the named chain block/time. Pin all reads to the same block hash, handle reorg/unavailable basis, and distinguish absent, expired, withdrawn and unknown. No automatic on-chain timer required. |

## Efficiency and the actual boundary

For a queue of known revisions and opted-in reviewers, compute their exact binding keys and read the heads together. It is proportional to **visible revisions × subscribed issuers**, independent of how much strangers publish. [LedgerViews.heads](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/src/readers/LedgerViews.sol#L242) enforces layout and the live limit; it returns every requested head and a basis, not an authorization decision. Don't use a first-selected head as consensus. The [release configuration](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/tools/deploy-plan.mjs#L179) permits 64 keys per call: 40 proposals × 5 reviewers = 200 keys, **four calls for heads only**, not four calls for all bodies and provenance. Cache typed content by verified ID; cache *currentness* by basis, never just by ID.

The inverse question, “who anywhere has ever reviewed this?”, is different. [RealmIndex](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/src/index/RealmIndex.sol#L375) indexes typed reference positions on **first publication of unique content**; it cannot supply all issuers of identical bytes or current recommendations on its own. And the optimized [position-author lists](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/src/index/RealmIndex.sol#L486) apply to TAG/FOLDER or HEAD, **not arbitrary custom purposes**. For discovery try typed-reference pages, by-record/by-author history, current heads, or a rebuildable index with stated coverage. Don't recast a review as a filesystem entry merely to borrow its index. Never equate incomplete coverage with “no concerns.” No evidence yet that global discovery is necessary for the small subscribed inbox.

**Measured locally:** one populated head and otherwise empty keys; 1 / 8 / 64 keys returned **544 / 2,560 / 18,688 raw ABI bytes**, using **60,920 / 114,753 / 556,960** gas in the fixture's read call. Both temporary tests passed. These are view-execution units, not fees paid per read, HTTP sizes, chain deployment figures or mobile latency. The 200-key example would return 58,624 raw ABI bytes for heads alone (three full batches and one eight-key batch). This is a reason to measure practical inbox size, caching and compact readers **before** adding write-time indexing cost to every publication.

## Where this is routed, and what would change the verdict

- **SDK:** [verified record reader](https://github.com/efs-project/sdk-v2/blob/a2157b74cca224b22fb773b5b1edb0dffb7145cd/packages/sdk/src/content/records.ts#L149) exists internally; the [package surface](https://github.com/efs-project/sdk-v2/blob/a2157b74cca224b22fb773b5b1edb0dffb7145cd/packages/sdk/package.json) is not a supported end-to-end generic reader for arbitrary typed bodies, per-issuer heads, occurrence state and evidence at one block. Routed for triage alongside the *existing* non-File/Achievements need, not a second SDK. Forge-specific policy does not belong there.
- **Git/Forge:** prove exact base/revision IDs, issuer corrections, expiry, policy disagreement and host exit with **two fresh readers** and exported Git bundle **plus** proposal, policy/evidence and update material. Losing a forge is not the same as losing every replica. If witness/logs or a subscription feed can't be recovered, say unknown. Measure cold/warm RPC count, returned bytes and time, with both populated and sparse inboxes. Compare with signed, mirrored Git lists or AT labels. This follows native Git hosting; it does not block it.
- **v2 PM:** reconsider a generic reader facet if real readers must make too many sparse admission/evidence calls (current admissions batch is contiguous); consider an optional index if a required discovery query provably needs an unbounded scan and the replaceable index is insufficient. A kernel change needs an example of an essential correction, authority, or independently verifiable identity invariant that existing records/bindings genuinely cannot express. The tests here did not find one.
- Review feeds convey no merge, blocking, branch or CI authority. Keep sensitive allegations, identities, appeals and private subscriptions off the public ledger. A withdrawal is not erasure.

**Owner feedback:** EFS v2 PM agreed the regression belongs in consumer/SDK coverage, not a new Core primitive. EFS Git / Forge PM accepted the correction and exact-revision invariants as a later acceptance test, outside the native Git floor. Neither reply was an independent test run. Existing SDK [parity gap 18: open any record](https://github.com/efs-project/sdk-v2/blob/a2157b74cca224b22fb773b5b1edb0dffb7145cd/docs/design/v1-parity.md#L169) owns part of this need; decoding bytes alone does not answer whose statement is current.

## Reproduction and limits

The pinned [FacetsTest](https://github.com/efs-project/contracts-v2/blob/2a89a4d287f6280a675a49f74fb1ee7622f7a1c8/test/readers/Facets.t.sol) suite passed **24/24** in a fresh disposable checkout. The additional synthetic test below reused its native two-author fixture with a **new custom purpose**, two issuers binding identical content at one target, and a second target with no review. It demonstrates the semantics, not a real moderation deployment. The fixture uses the real kernel and reader facets with registry/acceptor and index doubles; it does not prove a live deployment's installed Types, real index coverage, network latency, host exit, or full client. No production files changed.

<details><summary>Exact disposable fixture and commands</summary>

At the pinned contracts checkout with its dependencies installed, save this as `test/readers/PortableReviewPM.t.sol`. Use the repo's pinned compiler, normal Foundry profile and watchdog:

```sh
forge test --match-path test/readers/Facets.t.sol --match-contract '^FacetsTest$'
forge test --match-path test/readers/PortableReviewPM.t.sol --match-test testPortableReview -vv
```

```solidity
// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;
import {FacetsTest} from "./Facets.t.sol";
import {Action} from "../../src/interfaces/Actions.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {Head, AdmissionRow} from "../../src/interfaces/Views.sol";
contract PortableReviewPMTest is FacetsTest {
    function testPortableReviewReadShape() public {
        uint256[3] memory ns = [uint256(1), 8, 64];
        for (uint256 batch = 0; batch < ns.length; ++batch) {
            bytes32[] memory keys = new bytes32[](ns[batch]);
            keys[0] = Keys.binding(p1,posName);
            for (uint256 i = 1; i < keys.length; ++i) keys[i]=keccak256(abi.encode(batch,i));
            bytes memory input = abi.encodeCall(views.heads,(k.proxy,keys));
            vm.cool(k.proxy);
            uint256 startGas = gasleft();
            (bool ok,bytes memory data) = address(views).staticcall(input);
            uint256 gasUsed = startGas - gasleft();
            assertTrue(ok);
            emit log_named_uint("n",keys.length);
            emit log_named_uint("local call gas",gasUsed);
            emit log_named_uint("raw ABI return bytes",data.length);
        }
    }
    function testPortableReviewDistinguishesRetractionFromRelease() public {
        bytes32 purpose = keccak256("example/review/v1");
        bytes32[] memory keys = new bytes32[](3);
        bytes32 position = Keys.position(purpose,r2,0);
        keys[0] = Keys.binding(p1,position);
        keys[1] = Keys.binding(p2,position);
        keys[2] = Keys.binding(p1,Keys.position(purpose,r3,0));
        Action[] memory a = new Action[](2);
        a[0] = _reuse(TYPE_OK,r1);
        a[1] = _bind(r2,0,r1,0);
        a[1].purpose = purpose;
        _exec(address(this),5,a,new bytes[](2)); // 21,22
        _exec(alice,3,a,new bytes[](2));         // 23,24
        Action[] memory single = new Action[](1);
        single[0] = _withdraw(21);
        _exec(address(this),6,single,new bytes[](1));
        (,AdmissionRow memory mine) = reads.admission(k.proxy,21);
        (,AdmissionRow memory theirs) = reads.admission(k.proxy,23);
        assertTrue(mine.withdrawn);
        assertFalse(theirs.withdrawn);
        (Head[] memory beforeRelease,) = views.heads(k.proxy,keys);
        assertEq(beforeRelease[0].target,r1);
        assertEq(beforeRelease[1].target,r1);
        assertEq(beforeRelease[2].state,0);
        single[0] = _release(r2,0,1);
        single[0].purpose = purpose;
        _exec(address(this),7,single,new bytes[](1));
        (Head[] memory afterRelease,) = views.heads(k.proxy,keys);
        assertEq(afterRelease[0].state,3);
        assertEq(afterRelease[0].target,bytes32(0));
        assertEq(afterRelease[1].target,r1);
        assertEq(afterRelease[2].state,0);
    }
}
```

</details>
