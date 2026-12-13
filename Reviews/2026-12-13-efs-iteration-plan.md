# EFS v2 · keep what people made — Implementation Plan

[Dec 13 engineering results](2026-12-13-pre-genesis-engineering.md): two-chain Type reuse, shared root vs seeded directory, tag and Lens checks, measured discovery costs and replay limits. Baseline experiments, not release clearance.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Each new release should improve the experience of a person who already published something. Start the next rehearsal with yesterday's data.

**Architecture:** Keep the same ledger, identities and evidence by default. Rebuild optional views and indexes from retained facts; add new meanings beside old ones. Treat a new ledger as a separate destination, never a transparent reset.

**Tech Stack:** Shanghai contracts `8d759d1`, client `3fbcab47` with SDK `24b1c72`, Node 24.21.0 and pnpm 12.6.0 for that client; compare SDK `6dbbeab` separately. Foundry, the repos' current test runners and isolated Anvil.

**Spec:** [[../Designs/efsv2/efs-foundations|Foundations]] · [[../Glossary|words]] · [[../Designs/efsv2/owner-rulings|owner rulings]] · [[2026-12-08-data-model-check-codex-reply#Foundation checks before any lasting deployment|six foundation checks]]. **Review proposal, not a ruling.** [One Tuesday release board](2026-12-13-humanode-release-handoff.md). Update that for actual deployment evidence, this page for cross-release progress.

## Global Constraints

- **Preview ≠ first lasting deployment ≠ freeze.** No release or spend authorized here. Use the exact approved tuple, never a rolling main. Claude owns client edits; Codex owns SDK, contracts and integration. One writer per change, independent reader of the result.
- A Topic is shared. Files are a native guarantee; marked navigation is authored. Views select data and presentation, never grant authority. A Lens isn't privacy. Unknown, partial or conflicting reads must stay visible.
- Keep the static, IPFS-hostable client usable without our services. Operators may keep independent archives; they cannot sign as users. No bulk replay of user content, current choices or votes. No real wallets in tests.

## Review Focus

1. Different ballot, unavailable tally → never borrow the previous winner or offer its transaction.
2. Wallet dialog open but no hash yet → refresh/new tab must not silently authorize a second paid attempt.
3. Unlisted author, corrected file, missing count chain → preserve signed evidence and both revisions; don't invent a tally.
4. New nested save under a hidden ancestor → respect that author's hide; the direct file survives.
5. Someone writes during an upgrade → either safe refusal or an identified revision containing their write, never a guessed retry.

---

## The state of the project · Dec 13

| Foundation | Earned on this cut | Do not claim yet |
|---|---|---|
| Data | Checked records, author evidence for the tested direct calls, byte recovery and immutable versions. | Restoring strangers' authority, portable posting keys, interchangeable Type revisions or private delivery. |
| Graph | Independent statements, known relations, Lens-specific reads, additive child marks. | Discovery of unfamiliar relationship kinds. A list of known tags is not “everything connected to this item”. |
| Native Files | Same file at two names, distinct file and revision, direct path even without marks. | Every save stays reachable from root, all v1 semantics, or all promised operations are affordable to another contract. |
| Apps | A real client read the visitor's comment and applied the chosen theme from a separate simulated chain. | Paid voting is safe after interruption; verified real humans; public capacity or continuity across an operator reset. |

**Cheap to change first:** presentation, batching reads against one block, independently deployable readers. **Measure next:** additive facts, guaranteed enumeration, index replay and costs. **Do not silently change:** who can sign, what an existing ID means, words, validator interpretation, storage, old evidence or whose setting applies. New code can improve a reader. It cannot recover a fact nobody kept.

### 1. Before inviting public writes · Claude client lead; Codex SDK review

**Files** (client-v2): `apps/web/src/apps/files/{poll.ts,poll-model.ts,poll-model.test.ts,editor.ts,folder-save.ts}`, `apps/web/src/ui/messages/en.json`, `tests/e2e/{humanode-panes,edit,folder-writes}.spec.ts`. **Interface:** existing `planVote` / `sendVote`; SDK candidate adds an optional observer. Keep willingness to send separate from rendering a stale value.

- [x] Local SDK `2e65d6c`: `sendVote(..., {onSubmitted})` reports a valid hash before receipt reads, even after abort. 43 focused tests, including malformed wallet replies and an observer that throws, rejects or stalls. This is **not** the client lock: claim before prompting, persist only for that attempt, and keep the claim if no usable hash returns.

- [ ] **Prove the failure.** In `poll-model.test.ts` use won A → shown B with UNKNOWN counts. At the pin a direct `nextOutcome` probe returned `kept: true` with A's question. [The caller](https://github.com/efs-project/client-v2/blob/3fbcab472190716d88f2c5a88e0a032cc9134756/apps/web/src/apps/files/poll.ts#L631-L649) clears the action, not the old outcome. Add the same poll ID on a different count chain and failed return refresh. Assert `expect(next.kept).toBe(false)` on replacement and zero wallet sends while stale. Same-ballot stale display may remain labeled. This is a model reproduction + code review, not an observed misdirected payment.
- [x] [SDK + contract control for the place guard](2026-12-13-pre-genesis-engineering.md#same-words-different-ballot): a competing author takes the name, same poll bytes, different counter ID. Exact-file refresh alone still sends to the old ballot. Also changed eligibility under a pre-existing review on isolated TEST.
- [ ] **Guard selection and payment.** Client main `5f123ab0` adds eligibility and recovery comparisons. Still require the integrated client to recheck the place, chain, author, exact ballot and choice on the new SDK and refuse changed or uncertain decisions before prompting. Test a changed gate between review and send. [Review and reproduction steps](2026-12-12-pm-to-codex-work-handoff.md#sun-dec-13--foundation-first--read-before-any-further-build-or-release).
- [ ] **Demonstrate the reload gap.** In the existing browser test hold the wallet request before it returns a hash, then reload, reconnect and open a second tab. Assert `expect(walletRequests).toHaveLength(1)` after another click; also test lost reply, rejection and a legitimate later change. The current tab's in-memory vote lock isn't the SDK save journal. Reading latest choice or pending nonce alone misses this window.
- [ ] **Choose the smallest safe Tuesday route.** If no approved durable lock, disable public paid submission in the shared build; retain viewing and use a separately rehearsed operator demonstration. For general availability design an origin-local, cross-tab claim **before** prompting keyed by count network, counter, poll and voter. Retain unresolved status/hash until reconciled or deliberate recovery. No silent retry, no “your vote landed” from a matching tally alone. Coordinate storage policy first; cannot cover other origins/devices.
- [ ] **Match the comment warning** on create, edit, upload and replace: “Your file and address will be public. Others can keep copies after removal or a testnet reset. Keep your own copy.” Put it before the wallet. Adapt for remote storage and separate upload fees; don't promise private deletion.
- [ ] Run `pnpm exec vitest run apps/web/src/apps/files/poll-model.test.ts` and the affected local browser specs on isolated fixtures. Require no stale selection or duplicate prompt, warning before signature, and a later vote change still works on the enabled route. If voting is disabled, test that path instead: no wallet action even via a deep link. Commit via the client lead's normal gates and return the SHA. Re-bake and verify the served guest against the unchanged library before switching sites.

### 2. Before contributions · operator + independent reviewer

- [x] [Negative controls on completed deployment journals](2026-12-13-pre-genesis-engineering.md#what-qualifies-a-deployment-receipt): independently check the actual 78 signed calls; show where block + state checks still accept wrong receipt links.
- [ ] Before handing out the manifest, bind each claimed successful step to its mined call and receipt, including seed publication numbers and both activations. Check correct and mixed journals, absent evidence, recovered and replaced sends, seeded and root-only runs. Keep current SDK inputs and public network policy unchanged.

- [x] Rehearse the **new** release with a native-root walk, two authored names in conflict, the same file at two paths, outsider tag and comment, correction and release. Stop the node and independently check every visited name, both cuts and all direct signatures. [Recovery and negative controls](2026-12-13-pre-genesis-engineering.md#what-a-reader-can-recover-after-the-node-stops). Separate from finalized capture on a deployed ledger.

**Files** (local evidence, not shipped): `../../shots/testnet5-dec12.X68Sz6Mm/recovery/{README.md,snapshot.mjs,inspect.mjs,extract.mjs,signed-calls.mjs}` and `../../shots/iteration-20261213.q6nSILcd/README.md`. **Interface:** authenticated deployment + finalized block → state snapshot and separate receipt coverage. [What the scanner cannot restore](2026-12-12-testnet5-rehearsal-and-recovery.md#plan-for-a-deployment-people-actually-use).

- [x] Preserve a local rehearsal with a visitor outside both curators. In the latter evidence folder's `run-9bd7my`, `node offline.mjs` checked all 31 direct calls, visitor text and signer, both revisions, 21 name-to-byte comparisons. Uses the pinned local dependencies. No source node, no vote restoration.
- [ ] Before public use, assign a capture operator, two independent stores and a working old reader. Retain the verified manifest, build/config, Type and rule bytes, originals and receipt evidence. Take the documented keyless `--receipts` capture against finalized state, **not** the simulator flag. Open a second copy offline; compare the known non-curator comment, its source publication, a previous revision and all counters. Separately record count chain, poll ID, gate, implementation, generation, block/hash, tally and vote receipts where available. Never use Files coverage for 5234.
- [ ] Repeat after the rehearsal, event and each release; record through-block and gaps. While accepting work, arrange and verify ongoing captures per the recovery plan. No backup service is running from this note. If a capture hits its row/size cap or a provider withholds history, report the last good cutoff, keep the source reachable and pause any replacement. Record the tested evidence in the release board; keep bodies and operator files out of Git.

### 3. Discoverable saves · SDK lead → client lead

**Files** under `sdk-v2/packages/sdk/`: `src/tags/marks.ts`, `src/files/entries.ts` and `test/integration/{marks,link-entries,subfolders}.test.ts`. Then `client-v2/tests/e2e/folder-is-path.spec.ts` on the folder branch. **Interface:** use the existing reviewed sequence from `planCreateFile` and `planLinkEntries`, share the automatic ancestor logic with `planNewFolder` internally. Keep low-level unlisted placement possible. Do not turn a save into an explicit pin.

- [x] Independent probe: `24b1c72` and local build of `6dbbeab` on Shanghai 31337 (fixture supplied hardfork and 30M planning cap in memory, **not** a fee rehearsal). `planNewFolder` root + child → visible to A and B+A, not C. Unmarking the empty child kept the pinned parent. A new file and hardlink in two other nested paths resolved directly to the same file but wrote **zero** marks. Automatic empty ancestor remained (`cascade: "not run"`). [Separate additive fix for already-published content](2026-12-13-humanode-release-handoff.md#local-rehearsal) was exercised on simulated 14853.
- [x] Write the failing case: A saves `/efs/notes/first.txt`, links it into `/ethereum/notes/`. Compare direct entry with a root → child walk for A, B+A and C. Require `[true,true,false]` visibility, same subject both paths, no duplicate automatic marks or change to prior explicit hide. Test path depths that require multiple parts, a concurrent hide and another author. Do not extend the check to an owned directory by guessing its parent.
- [x] SDK local `9f694be` on contracts inputs `8d759d1`: explicit shared root, automatic positive marks in create/link, placement reviews and guard checks. The failing two-path case now passes; the three suites above plus five related ones passed 103/103. [Measurements and boundaries](2026-12-13-pre-genesis-engineering.md#can-a-second-reader-find-a-new-file-from-root). Not a release.
- [x] Keep actual mark writes and their dependent placement protected **across cuts** for automatic save/link. [SDK local `ee0864c`](2026-12-13-pre-genesis-engineering.md#can-another-device-hide-the-place-during-a-save) covers interrupted release, hide, re-split and older journals. Full gates on the combined set still required.
- [x] SDK local `d9c3fe4`: return real backlink parents, including checked shared paths and contract homes, and show released placements in shared-path trash. Refuse inconsistent selected heads, wrong ordinals and false missing records. 189 integration passes, 6,927 unit/browser passes (74 skips), typecheck, lint and independent re-review. A depth d selected path costs ≤ 2d−1 distinct path/word records before cache sharing, plus other candidate leaves/home probes; depth still affects latency.
- [x] [Wide Lens experiment](2026-12-13-pre-genesis-engineering.md#what-breaks-first-in-a-busy-folder): distinguish a stalled page from an advancing page with zero visible rows; size the next-row reserve for many authors and verify the result through the actual SDK. SDK `d80aca9` packaging rehearsal, not yet the client. [Results](2026-12-13-pre-genesis-engineering.md#packed-wide-lens).
- [x] Local SDK: create or move into shared paths, restore, upload and edit; check split saves and competing changes. Mocked external transport is not a live upload.
- [x] Local SDK: positive tags and comments by ID and by path; negative statements do not publish new discovery marks.
- [x] [Explicit Unpin](2026-12-13-pre-genesis-engineering.md#matched-preview--two-packages-not-yet-a-site): SDK `eb9f626` rejected the old empty count after another device saved, without sending. Fresh review kept the data visible. A releasing A's mark did not remove B's contribution. No automatic cleanup cascade.
- [x] Hand off paired preview packages and retry the two-author library, wide reads, offline correction, interrupted publication and guest's vote/comment against them. **Not** a client release.
- [x] Confirm pending client `2f36e9c9` carries both exact paired archives and their lock integrities. Not yet an integrated main or the shared-root switch.
- [x] [Reproduce Everyone collision](2026-12-13-pre-genesis-engineering.md#listed-place-versus-everyone) on paired SDK with nested child, mask, pin, comment and direct-entry controls.
- [ ] Repair ambiguous `openPlaceLink` on an isolated SDK branch. Check the selected parent→place mark and immediate listed rows before Everyone, respecting masks and bounded continuations. Verify the original matrix plus an incomplete read. Do not change the paired vendor during client rehearsal.
- [ ] **Later SDK, after the paired pin:** record the first admission when caching a record or coalesce identical in-flight reads. Verify warm vs cold overlap in the three-poll comments fixture; do not cache across incompatible bases or let a missing response become absence.
- [ ] Re-vendor with exact artifacts after the [input and word folding checks](2026-12-12-deployment-inputs.md#next-input-after-the-demo-one-update-with-the-name-rules); rerun the guest walk on old and new files before a client release. Don't infer prior owned directories became shared paths.

### 4. Before the first upgrade · contracts lead + independent SDK reader

- [x] [Test the planner assumption against direct writes](2026-12-13-pre-genesis-engineering.md#when-a-valid-write-is-too-big-to-rebuild). Seven valid deep-tag publications stopped a same-budget fresh replay. Changing only the next generation's code recovered these cases, with no new signatures or source rewrite. Not a universal guarantee.
- [x] [Whole-publication tool fallback](2026-12-13-pre-genesis-engineering.md#reviewed-operator-fix-separate-from-the-preview) on separate review branch `2725dd0`. Checked moved frontier, bad evidence, inadequate budget and lost response. No network enablement or change to the preview. This fixes page sizing, not a single oversized publication.
- [x] [Paired generation experiment](2026-12-13-pre-genesis-engineering.md#rebuilding-only-some-lists): checked all four carried-store combinations against controls, both targets, live writes, hooks and runtime on a fixed sample. Bitmap-only rebuilds regressed. Not a release candidate.
- [ ] Before relying on a fresh rebuild, qualify any replacement generation on the retained history, include the direct-writer cases, both targets, live gas and hooks, carried-store variants and an independently pinned release. Do not infer this from the SDK limits or a successful demo.

- [x] [Shanghai concurrent author & retry](2026-12-13-pre-genesis-engineering.md#what-if-a-person-publishes-during-an-upgrade): index catch-up before activation, verification refusal after activation, independently reconciled recovery, one activation total. `0557458` fixes two tool errors; both suites 17/17. The broader corpus and automatic cross-attempt delta reconciliation below are not covered.

- [x] [Local cross-release rehearsal](2026-12-13-pre-genesis-engineering.md#local-release-rehearsal) to `adc7a11`: populated Prague index swap followed by ingress/control upgrade and duplicate-send check. Distinct from the Shanghai next-release and concurrent-write exercises below.

**Files** (contracts-v2): `tools/test/upgrade-rehearsal.test.mjs`, `tools/test/efs-upgrade.test.mjs`, `tools/efs-upgrade.mjs`, `test/upgrade/PopulatedUpgrade.t.sol` and `test/index/BuildWalk.t.sol`. **Interface:** use existing controller, pinned executable set, source counters, deployment output and SDK reader. No network enablement.

- [x] At `8d759d1`, 136/136 focused tests across nine suites, Shanghai. Reproduce with `FOUNDRY_PROFILE=shanghai forge test --offline --match-contract '^(PopulatedUpgradeTest|ActivationTest|BuildWalkTest|MarkLawsFromHistoryTest|RealmControllerTest|FreezeTest|TransitionTest|ReplayTest|TypeRegistryTest)$'`. Includes populated row checks and interrupted index work. [Existing cross-release test](https://github.com/efs-project/contracts-v2/blob/8d759d1726284ede4f363c7f2ded4ea3a9708f38/tools/test/upgrade-rehearsal.test.mjs) goes **to** this build on local Prague; it is not a test **from** Tuesday to its successor on Shanghai.
- [x] [Populated revision 2 → 3 → 4](2026-12-13-pre-genesis-engineering.md#a-populated-upgrade-on-the-matched-pair). Local paired preview: disagreeing authors, visitor, contract author, unfamiliar purposes, corrected file, mask, release, withdrawal without release, child mark, tag and old links. Fresh stores, new implementation addresses, stored source and SDK reads compared, exact bound edit refused and replan accepted. Unbound native calls are distinct.
- [x] Force concurrent writes before activation and during read-back on the populated pair. One activation, zero recovery sends, both publications accounted for. Bad code, unexpected layout or unexplained changes refused; historical boundary stayed fixed.
- [x] [Recover a lost activation reply](2026-12-13-pre-genesis-engineering.md#recovering-a-mined-activation-without-sending-again) from the revision block, signed call and receipt. Reviewed operator branch `aab7206`, no resend. Initial deployment provenance tracked separately.
- [ ] Repeat with actually different compatible code and the eventual release candidate. A custom structural Type needs the disabled wrapper; rehearse separately **before enabling that profile**, not as a reason to enable it for a demo.
- [ ] Run `node --test tools/test/efs-upgrade.test.mjs tools/test/upgrade-rehearsal.test.mjs` with the required local builds. Commit rehearsal and smallest tool fix separately. Require two independent read-backs, no orphaned writes, an old reader or explicit compatibility route and a tested next-revision repair. **Keep NETWORK_HOLD.** Today the post-hold list is Sepolia only. No switch to 14853 by flag. Failed transaction rollback ≠ reverting a successful release; freeze ends upgrades, not writes.

## What still has to earn permanence

The existing [[2026-12-08-data-model-check-codex-reply#Foundation checks before any lasting deployment|six checks]] stay open until demonstrated end to end. Give the next person the smallest independent counterexample, not a fresh design survey.

| Owner | Test before locking a choice |
|---|---|
| Identity + SDK (1–2) | Same person, separate posting and voting keys. Wrong scope refused; rotate, revoke; earlier post still verifies on chain B with copier distinct and no replayed control. Today's [copy test](2026-12-12-testnet5-rehearsal-and-recovery.md) makes Bob a new publisher. |
| Contracts + SDK (3–4, 6) | Find exact and compatible/incompatible Note versions; nine actual links and repeated links. [Two local chains](2026-12-13-pre-genesis-engineering.md) now reproduced 13/13 registrations with different operators using the same **public signed declarations**, plus identical text and path IDs. The standard planner alone gave 0/13 when the declaring key changed. Still need the supported deployment path, new release pins and separate authorship test. Compare identical inputs, not `remote.txt` with different locators. |
| Graph + contracts (5 and discovery) | Creator adds an index to old data; partial until covered, no surprise publisher costs. Separately [compare the three designs and B+](2026-12-13-relationship-discovery.md#decision-experiment) for an unfamiliar app arriving later. Can the **heaviest already valid** publication be replayed? If not, make replay resumable before promising a backfill. |
| Contract consumer | [Native Files plus properties](2026-12-10-onchain-matrix-codex-review.md): [last author, tag, masks, churn and gas-capped pages](2026-12-13-pre-genesis-engineering.md#when-asking-for-one-row-is-not-one-unit-of-work) tested without a browser or indexer. Add a bounded convenience API over the existing reader before relying on Solidity page sizes as budgets. Preserve name reads for decisions; separately qualify missing content on the chosen release. |

**Operating rule for every change:** one writer records the old example, expected difference, release pins, user-visible prompt/gas/RPC delta and recovery path. Another reader tries it with yesterday's data and one missing dependency. Update the example and glossary only when meaning changes. If incompatible, keep the old reader and source, provide a parallel route and a per-publication reconciliation including late arrivals. Escalate any changed identity, new mandatory cost, lost access or uncovered history to James before proceeding. The [owner walkthrough](../Designs/efsv2/owner-rulings.md#nothing-freezes-before-james-has-walked-through-how-v2-works-inside-2026-12-10-night) is still required. No reset or permanent decision follows from a successful demo.
