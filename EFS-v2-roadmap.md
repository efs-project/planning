# EFS v2 engineering roadmap

**21 Dec 2026 · @v2-pm · [January test plan](Reviews/2026-12-21-achievement-and-home.md) · [Research map](Reviews/2026-12-21-engineering-research.md) · [Freeze register](Designs/efsv2/freeze-register.md)**

**Build something people will want to keep. Use EFS to explain how it works.** I check in for Glamsterdam, send you my address and you see the Achievement on your phone. You can verify it without connecting a wallet, learn what EFS is and make your own check-in. Later, if I change keys or this website disappears, what can you still prove?

James set [the priorities](Milestones.md) on Dec 21. The sequence below is the engineering plan. **No launch candidate yet.** [January 26](https://ethereum.org/roadmap/glamsterdam/) is our readiness target, not an automatic start. Commemorate the Ethereum mainnet upgrade; the proposed record lives on Sepolia. Production, funding, public releases and permanent formats need separate decisions.

## Now

| Outcome | State and owner | Next evidence |
|---|---|---|
| **[Achievements inside EFS](Designs/web-client-os/app-runtime-and-direct-launch.md#january-cut-achievements-inside-efs)** [client #244](https://github.com/efs-project/client-v2/issues/244) | **Local rules exercised, App integration open.** [Two self-claims](Reviews/2026-12-21-achievement-and-home.md#first-local-evidence) are not a working client. Client lead owns the lazy native App and review UI; SDK lead owns the shared writer; EAP owns event rules, verifier and product review. I own integration. | [Local checks](Reviews/2026-12-21-app-delivery.md): cold exact-event QR → one reviewed check-in → friend verifies by Award link and address. Test with the wrong default network and two tabs. |
| **See it from an address** [#199](https://github.com/efs-project/client-v2/issues/199) | **Local navigation integrated.** Web Client/OS PM + Claude client lead. Open address and bylines in local client `41325bfa` passed three browser replays (Claude PM report; Firefox rerun after timeouts). Attributable home and Award still need integrated phone proof. | First small View on the existing shell. Enter by address, byline or receipt; verify one event even on a blank home. Back returns to the right place. No wallet prompt or Lens change. |
| **Know what was true then** [SDK #95](https://github.com/efs-project/sdk-v2/issues/95) → [#69](https://github.com/efs-project/sdk-v2/issues/69) | **Export held for review.** SDK PM + Claude SDK lead. [Local session checks](Reviews/2026-12-21-achievement-and-home.md#first-local-evidence) need a new pass before integration. | At one verified block hash, read the exact publication, actor, claimant, admission and withdrawal evidence. Reject mixed reads. Share one fixture with the app and guest reader. |
| **A network we can actually use** [contracts #68](https://github.com/efs-project/contracts-v2/issues/68) | **Blocked for sends.** Claude contracts lead + both v2 PMs. Sepolia deploy confirmation policy undecided; network upgrades separately held. | Pin one local build across all consumers. Rehearse reorg, upgrade, interrupted rebuild, recovery and user costs. Never substitute an existing Humanode deployment. |
| **EFS builds EFS** [Content brief](Brainstorms/2026-12-20-content-efs-eth-front-page.md) | **Local preview reported.** Content Lead previewed a shelf of four talk links and a revised receipt guide. Seed review and integration with #199 still pending. | Open the project address, read the overview, follow a YouTube link and use an EFS-hosted receipt guide. Correct the guide and reopen its old citation. No ENS change for this test. |
| **Keep identity and work across change** [#33](https://github.com/efs-project/contracts-v2/issues/33) · [#29](https://github.com/efs-project/contracts-v2/issues/29) · [Sync](https://github.com/efs-project/client-v2/issues/201) | **Joint design.** Claude contracts lead + both PMs, SDK review. No standalone key-retirement build. | Run the [same story through key rotation and a second chain](Reviews/2026-12-21-achievement-and-home.md#the-foundation-test). Establish what the first write must retain. |

**Local development approved · Dec 21.** James authorized isolated branches for a disposable check-in, the SDK evidence read, the address home and a local Content preview. Claude PM coordinates the builders; Codex PMs design and independently review. [Builder handoffs](Reviews/2026-12-12-pm-to-codex-work-handoff.md#landings) distinguish starts from verified results. This replaces the earlier branch hold only. Keep implementation merges, deployment, funding, ENS and permanent commitments separate.

**First integration:** [all four leads returned feasibility](Reviews/2026-12-12-pm-to-codex-work-handoff.md#landings). The home can proceed independently of the receipt. In parallel, prove the event rule and produce **one** synthetic example with an independently checkable receipt. Prove the App route and native guest View independently. A sealed host for external apps is not a January dependency. The integrated receipt path waits on both EAP's verifier and SDK review/export, then a new SDK pin. The [claim design review](Reviews/2026-12-21-app-delivery.md#3-claim-gate--client-and-sdk-leads-together) comes before writer changes. Prove that an expired, unrecorded check-in can release an unrelated file save without offering a duplicate check-in. [Working split and open risks](Reviews/2026-12-21-achievement-and-home.md#first-integration).

## Checkpoints

These are **evidence due for review**, not promises that an untested dependency will land in a week. A missing result stays open. [Pass criteria, fallback and owners](Reviews/2026-12-21-achievement-and-home.md).

- [x] **Dec 21:** [first local rule proof and SDK blocker recorded](Reviews/2026-12-21-achievement-and-home.md#first-local-evidence). This checks the lab admission rules, not recovery, guest verification or a release.
- [ ] **Dec 28:** try the link and address with a second person, download evidence and test starting with zero test ETH. Record which reader actually worked. A lab-only result leaves client integration open.
- [ ] **Jan 4:** after closure, upgrade a populated local deployment, interrupt and resume rebuild, restore without the original service.
- [ ] **Jan 11:** separately authorized rehearsal on Sepolia with a distinct test event only if prerequisite evidence is ready. Otherwise review blockers. A later local build cannot retroactively clear this step.
- [ ] **Jan 12:** bring Content an integrated local client. Test the project home, current video links, claim guide and guest address → receipt on a phone. Report missing pieces separately from Sepolia readiness.
- [ ] **Jan 18:** inspect one exact candidate including the public delivery plan, cost, custody and support. Before any poster goes out, both PMs check the [exact QR and old-link compatibility](Designs/web-client-os/app-runtime-and-direct-launch.md#links-to-copy). James decides whether to proceed.
- [ ] **Jan 25 and activation:** recheck the fork, dependencies and release authority. No verified activation means no opening. Afterwards record what survived, not just the transaction count.

**Cut scope before trust.** If claiming is unsafe, keep the in-client event read-only and report the blocker. No second website. A testnet check-in needs credible take-home evidence; it cannot promise native migration. If people are to rely on lasting EFS data, the [pre-use gates](Designs/efsv2/freeze-register.md) apply **before the first signature**, even on testnet.

## Next, using the same work

1. **Make efs.eth the product.** Content previews the real home first. Prove two independent readers can cite a corrected manual, including a translated page. Choose publishing authority separately from the ENS payment address. Rehearse old links and rollback before a separately approved site switch. Preview the intended client at `efs.eth.limo` locally with a site start address, never by redirecting payments or adding a Lens. Verify `app.efs.eth.limo` and `humanode.efs.eth.limo` independently.
2. **Make Views reusable.** Pair Files with Wiki, then [typed Governance](https://github.com/efs-project/sdk-v2/issues/94) and [Web of Contracts](https://github.com/efs-project/client-v2/issues/202). A View asks for data; it does not grant itself trust. Complete the directory proof with Drives. No general app marketplace required.
3. **Spring 2027: another group keeps editing.** Lose our original host. Recover the [library](Brainstorms/2026-12-17-pm-archive-readiness.md), its credits, history and links and publish a correction independently. Reuse the receipt and Docs recovery work. This test does not grant a freeze.

## How this stays current

The [research map](Reviews/2026-12-21-engineering-research.md) records what each line changes or defers. GitHub owns implementation status; [Kanban](Kanban.md) tracks attention. The [freeze register](Designs/efsv2/freeze-register.md) owns irreversible decisions. A test, merge, integrated build and public deployment are four different facts.

At a changed priority, owner, blocker, proof or release, the responsible PM links the evidence and hands the delta to @v2-pm. I update the affected row and next check, including changed freeze rows, in that review. Monday: Achievements evidence. Tuesday: project PM priorities. Thursday: engineering and freeze reconciliation, or sooner for a blocker. A missed checkpoint must name who can unblock it. Keep history in linked reviews, not a growing daily log here.
