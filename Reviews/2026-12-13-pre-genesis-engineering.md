# Before the first contribution · what survived contact with the code

Dec 13 · [Foundations](../Designs/efsv2/efs-foundations.md) → [iteration checklist](2026-12-13-efs-iteration-plan.md) → [release board](2026-12-13-humanode-release-handoff.md). Engineering evidence and proposed gates, not an owner decision or permission to deploy. Baseline: contracts-v2 `8d759d1726284ede4f363c7f2ded4ea3a9708f38`. Rerun on the actual release before transferring any conclusion.

## One place, not one owner

Two independent Anvil stacks, Prague 31337 and Shanghai 31338, different controllers, local test keys, factory code injected, real ledger/rule/index/reader contracts, no sample-content seed. On each stack:

- A and B each save **their own** `/efs/notes/hello.txt`. Reverse the Lens, get the other file. An ordinary file named `efs` at root coexists with the mark for `/efs/`. The native root is the fixed place `keccak256("efs/place/root/1")`, **not** a missing Record to produce, an owner's Directory or a home.
- B masks the root child mark. B-first hides navigation, **not** the file, exact place or A’s mark. B releases the mark and name. A is visible again. Two authors have ever marked, one currently says yes. These are not two current folders. A file listing alone is not a child-mark listing.
- Tag a revision. The File is not tagged. Edit the file and tag the File. The new revision is not thereby tagged. The topic reader finds the two old revision targets and the File; deduplicate by exact target, then let the View decide what to show.
- During a paged tag read, a new admission did **not** necessarily invalidate the cursor. It returned a partial result at a later high-water. A changed index generation returned stale. **Pin the block across the walk or restart**; a cursor alone does not prove one complete snapshot.

Receipt gas, Prague / Shanghai: prerequisites including the shared words and text 1,702,349 / 1,738,869; A file + two marks + revision tag 3,018,749 / 3,075,231; B equivalent 2,825,786 / 2,882,256; root file 1,657,567 / 1,693,719; mask 443,113 / 452,005; both releases 552,943 / 568,563; edit + File tag 1,279,530 / 1,302,378. These are small native writes, not SDK prompt counts, cross-chain proofs or fee quotes.

**Integration defect:** SDK `6dbbeab` and the client could send top-level Files to a seeded Directory while child navigation began at the shared root. Keep explicit Directory and home routes; add an explicit native root, then prove a fresh outsider can find a contribution from root using an appropriate Lens. No implicit repair of a hide. Port additive ancestor marks, not the stale cascade branch: its prior-mark check names a retired purpose, split/resume can drop read guards and deferred cleanup can hide a newly added sibling. No automatic cleanup based on a cached zero.

## Can a second reader find a new file from root?

**Locally, yes for an ordinary create and hardlink.** SDK source `9f694be` with the **prior** contracts inputs `8d759d1`. A created `/efs/notes/first.txt` and linked it under `/ethereum/notes/`. Before the fix the direct entries worked but none of A, B+A or C could walk there from root. Afterward A and B+A could walk both levels to the same File; unrelated C saw neither. Separate file `efs` and place `/efs/` coexist. A deliberate hide survives. Direct access is not visibility.

| Controlled fixture | Added marks | Receipt gas | Planner gas |
|---|---:|---:|---:|
| Fresh two-level save | 2 | 3,405,794 | 3,640,424 |
| Hardlink at another fresh path | 2 | 2,193,168 | 2,381,269 |
| Repeat in a marked path | 0 | 1,754,806 | 1,917,376 |

Each was one local transaction; one sequential prompt **projected**, not observed in MetaMask. Differences include registration and prior list state. See SDK `packages/sdk/test/integration/shared-paths.test.ts`. In the 40-level case an uninterrupted writer could resume without duplicating the file. A concurrent hide before a pending guarded mark failed stale. A different case remains: another client of that author **releases a mark already written by an earlier part**. The remaining file part cannot rely on that mark staying put. See contracts `docs/design/folder-marks.md` §7.5 and [iteration §3](2026-12-13-efs-iteration-plan.md#3-discoverable-saves--sdk-lead--client-lead). No cleanup from cached counts.

**Contracts source checkpoint `3c89bad`**, not yet a matching bundle. Fixed expired-transition cooldown and low-gas refusals, enforced supported limits and predecessor compatibility even when keeping an index. Layout and ABI checks unchanged. Ordinary Prague/Shanghai suites 1,762/1,756 passed (2/1 skipped); gas suites 271 per target. Both initial runs found a stale predecessor double: the test now distinguishes a broken readiness response from corrupted code. The word description correction changes word and path Type IDs, not the folding rule. Rebuild and measure before pinning. K-1 signed freeze canary and K-2 custom rule after chain ID change remain open. No freeze or chain ID change.

## Can another device hide the place during a save?

**Yes. The save must then stop.** SDK local `ee0864c` supersedes the create/link warning above. Reproduced on disposable Anvil: after the first part marked an ancestor, device B of that same author could remove the mark, and device A would finish, reporting success for an unlisted file. A guard on just the first write cannot fix that.

- In one publication the original compare-and-set protects the save. Across publications the dependent placement checks **the exact state the earlier part produced**, derived from its admission evidence, never a refreshed head. One extra evidence read per distinct earlier producer in the dependent part, batched at one block. A changed mark stops the dependent write; already published parts remain. Review and replan the remainder. Never auto-unhide.
- Keep the mark and its producer information through retries. The SDK refuses an unsafe split, raw flattening of deferred parts and unprotected old automatic walks. Some older multipart explicit marks may conservatively require replanning. Use sequence execution and recovery. No change to the contract or signed format.
- 67 local integration tests passed across shared paths, sequences, sequence-once and signed-as-recorded; 6 re-split cases, unit/browser suite (6,927 passed, 74 skipped), typecheck and lint passed. Independent review after fixing dropped registration effects, journal checks and mutable caller inputs. This is not a new client pack. Move, restore, tags, cascade and old-content repair are separate checks.

## What can a second contract afford to read?

Shanghai on `0557458`: `FOUNDRY_PROFILE=shanghai forge test --offline --match-path 'test/consumer/*.t.sol' -vv`, 146 passed in 22 suites. Local contract call gas, not whole transactions or network prices. The two-contract example writes a 32-byte fee setting under a name and a separate consumer uses the value in its calculation.

| Action | Gas |
|---|---:|
| Save in existing folder / revise | 1,835,768 / 943,097 |
| Resolve + read the value, one author / check name | 236,366 / 199,043 |
| List two names with revisions | 425,840 |
| Move / remove placement | 1,165,153 / 508,735 |
| Tag / check under one or two authors | 1,651,504 / 117,508 or 133,147 |

This supports occasional shared configuration. It does not make a filesystem read a good substitute for a hot local variable, or imply a many-author scan costs the same.

### What breaks first in a busy folder?

**The width of the Lens mattered more than old names in this sample.** Same Shanghai candidate. In a one-author folder, renaming one file through 512 names increased the single-live-row listing from 274,679 to 288,594 gas. This is a sparse bitmap check, not a constant-time promise. Releasing a higher priority name exposed the lower author's file; hiding the name instead returned no file. A rename between pages refused the old cursor with `BASIS_STALE`.

| Lens size, only last author has data | Resolve → read 32 bytes | Name miss | List one file |
|---:|---:|---:|---:|
| 1 | 233,740 | 118,961 | 276,624 |
| 8 | 369,005 | 194,501 | 520,505 |
| 32 | 838,548 | 456,260 | 1,365,943 |
| 64 | 1,478,555 | 811,960 | 2,515,519 |

**A real SDK assumption broke.** We simulated the two reader calls (`listDirectory`, then `resolveManyAt`) with controlled gas per cold call. For 64 files the current 1M reserve let a new candidate start without enough gas to finish. Of 48 tested width/budget pairs, 48 authors at 16M reverted without data; 64 at 5M and 10M failed in `headsAt`. A larger call limit is not by itself a correction. A 2M reserve passed the same 48 cases but slowed narrow reads. Too little gas can return a repeated nonterminal cursor and zero progress even with one author.

**Candidate policy, not yet an SDK result:** keep 1M through 32 authors and 2M above. With 64 long names (197–198 bytes each), all revised, all 49 tested width/cap pairs completed in order with the same authors and targets. Widths 1, 8, 31, 32, 33, 48, 64 × caps 4, 5, 8, 10, 12, 16, 30M. At 64 authors it still took **64 pages at 4M** versus four at 30M, plus attribution. A smaller author list or faster optional data source helps; never truncate the user's Lens silently. Require an advancing cursor, not a visible result on every page. Try another endpoint or report unknown if stuck. Local evidence `shots/contract-consumers-1213.0SF84U5H/`: MatrixTest + `raw-matrix-01.log`, `tight-gas.log`, `wide-policy.log`. These are Foundry call frames, not live-RPC latency or transaction fees; the 512 renames were setup, not one feasible user transaction.

## Local release rehearsal

**Supersedes the source-only status above.** Local contracts branch `codex/2026-12-13-pre-genesis` at `adc7a11e15fa9f7663d0e7b6b0f5df05281332de`; SHA-256 of `release/release.json`: `e43e11f995a0dc8d3851881b7ab55e19372430cfd39b71dd75d0038ba2098e07`. Not a public deployment manifest. Model check: 567 cases per target. ABI/layout, both build variants, generated bundles and local deployment tables checked. SDK `9f694be` cleared its full gates on the old pin. New SDK `1b4f2cb` imported 204 files and regenerated both consumers. Its first gate found four gas assumptions to recheck, including a 64-entry remove that now splits 55 + 9 instead of 54 + 10. No approved re-vendor yet.

| Local Shanghai, chain id 14853, injected factory | Sends | Receipt gas | At 715,000 gwei | Required balance¹ | Checks on each read-back |
|---|---:|---:|---:|---:|---:|
| With four sample files | 78 | 121,799,763 | 87,086.83 | 108,859 | 735 |
| No samples | 73 | 96,480,142 | 68,983.30 | 86,230 | 654 |

¹ Test eHMND, rounded up, deployer only. Alternative runs, not additive. No-seed omits the sample Directory content, **not** the native root. Client seed, user writes and vote stack are separate. No request to fund. Recheck against the exact release, authority, fee and actual chain before spending.

Each repeat sent zero transactions. A separate interrupted full run completed as 1 + 36 + 41 sends without duplicates. Local Amsterdam (forked fixture, loopback writes only): 78 sends, 725,728,839 gas, 735 checks twice. The latter is **not** a Humanode price.

The first tools run exposed a stale execution split and stale expectations after a populated index upgrade. Tests now assert the measured split and the **exact** remaining ingress/control changes, perform a second kernel upgrade and verify that another activation sends nothing. Rerun: 284 passed, two skipped. This is a populated Prague rehearsal from an older build, not recovery from a future destructive reset. Network upgrade hold remains.

**Matching SDK preview.** SDK `a9342e3` passed the full local `pnpm gates`: 6,924 unit/browser, 15 Solidity, 8 fixture and 1,196 SDK integration passes plus packed consumers. 77 skipped, one expected failure: the row selected by direct lookup lacks the Type ID the listing carries (`listing-ids.test.ts`). The guard encoding did not change. The refitted Prague guard fixed term rose by 58; the 55th removal fits by 50 gas and the 56th fails the planning floor. Updated the boundary tests, not the transaction cap. The SDK package embeds `adc7a11`; later contracts changes through `0557458` are docs, upgrade tool and tests only. Check the SDK archive's embedded commit, not a moving branch.

## What if a person publishes during an upgrade?

**Local Shanghai, seeded index replacement.** A visitor published just before activation. Estimation refused the switch because the new index was one admission behind. The old revision still served the visitor's data. One further build walk made the switch possible. A second write arrived after activation but before verification. Three counter comparisons **correctly failed**: the tool did not issue a verified manifest. The switch had already happened.

The independent reader checked the live revision, code, exact author and records. Retrying against the confirmed target recovered the manifest with **zero sends**. There was only one activation. A subsequent write advanced live coverage again; the old execution-bound plan failed and the new simulation succeeded. Do not generalize that refusal to unbound writes.

Two corrections in `055745895e981bad22c6953d3bb90e029c0c5ee8`: (1) the historical build boundary now stays at admission 32 instead of drifting to 33 then 34 on rechecks; (2) a recovery checks the actual runtimes of the new generation and its components and never attempts to recreate them. An artificial mismatched generation and mismatched or missing deployer each failed without producing a manifest. This tests the verifier, not a claim that deployed code changed. Both upgrade suites passed (17/17).

**Operator limitation:** a retry checks a fresh baseline. Keep the original failed report and reconcile any counter change before retrying. This does not automate that comparison, prove the full user corpus round-trips, or lift the network hold. Local evidence under `shots/upgrade-race-1213.0VKb7rk6/`: initial `run-3YyJaW`, fixed `verify-fixed.mjs` → `run-yCAHAd`, see `recovery.json` and `probes.json`.

## The same data on another chain

Changing the operator using the default planner gave **0 of 13** identical standard Type IDs. Not a chain ID problem: the declaring key matters. In a local planner fork, B independently recomputed the Types, using A’s public declarations recovered from the actual registry and descriptor blobs. Descriptor, signer, signature hash and installed rule-code checks passed. Swapped signatures and a substituted descriptor failed. B installed **13 of 13** under its own controller with no A secret. Each stack used 72 setup transactions. Poster keys were distinct from the deployers.

A fresh B author posted the bytes read from A. Same text Record `0x94e17d7a4d6ac930abef7a492bd49356e583d1133956b963f82b842e9d54510c` and same `/efs/notes` `0xd3c177cbfb696930c4645c2d141a3c655a56a09c7133e0622457be8b8965a048`. Different File subjects, different native authors, proof kind 1, imported false. **This preserves content identity, not the original author's attestation.** Keep public Type evidence with every release and check the intended IDs, not just 13 registrations. A replacement ledger must retain the old evidence/reader. Never republish as the source author or replay their heads. Signed copy/import and delegated identity still require separate work.

Local evidence under the EFS workspace: `shots/native-portability-1213.XzaCc7hI/` (README, two-chain.json, contracts-v2/portability.mjs and the planner diff). The public-declaration input is experimental, not in the deployer.

**Repeat against contracts `0557458` (Prague → Shanghai, local).** Same 0/13 by default, 13/13 with the experimental declaration reuse, 72 setup transactions each. Within this pair both chains derived `/efs/notes` as `0xe5ff2e22209f9929b5dc0317b9b9124bff35365235abbdb3e68beacc8dc87022`. That is **different from the earlier experiment above** even though the text Record stayed identical. A path string alone is not a cross-release identity guarantee: check the Types that define its words and place. A second native author is still a second author. The same run checked competing placements, root, child marks, mask/release, tag targets and paged reads. Local evidence: `shots/portability-final-1213.aER0re2E/{run.mjs,portability.mjs,two-chain.json}`. The runner applies the experimental planner change in memory only.

## The cost of “what points here?”

[Discovery alternatives](2026-12-13-relationship-discovery.md). Instrumented Foundry lab, not shipping code. Prague marginal frame gas: subject directory A +52,584 for a cold binding; B+ (directions, author scopes, exact membership and structural references) +168,833, same-target strength change +6,070; live bitmap control +212,200. The smaller five-leaf File example rose 1,627,705 → 1,889,065 (+16%); nine saves 11,788,558 → 14,136,930. This is a different recipe from the two-chain run. **Don't charge every writer solely on these numbers.**

A big uncapped publication can exceed a rebuild budget, but that alone does not prove the same publication can enter under the same limit. At 16,755,216 the lab tried 45 cases: 13 passed live admission and all 13 replayed under the cap. The other 32 failed live with E_INDEX_GAS. Cold positives: 40 passed, 42 failed live despite uncapped gas below the limit. Forwarding headroom matters. The live budget included intrinsic gas; replay measured the build frame, not a transaction. Not a universal bound.

A separate shadow experiment replayed 64 fresh positives in four slices of 16 with no partial result advertised. **The shipping builder cannot do this**: it advances by whole publication; preserve hook order and separate staged progress from published coverage. Prefer a separately rebuildable discovery index. Before claiming complete arbitrary graph discovery, require a stranger with only an endpoint ID, no familiar purpose names, to page both directions, check current vs historical counts and survive churn/partial coverage. Until then keep the original facts replayable and say when discovery is unsupported.

Local evidence: `shots/discovery1213.dOZZBtn8/` (README.md, results.csv, CAP.md, cap.csv and tests). The live bitmap is a pricing control, not a migration implementation.

## Could a completely new app find the edges anyway?

**Yes, by reading the entire ledger.** A separate reader knew the deployment and public ABIs, but had no catalog of purposes, event history, seed IDs or application decoders. At a pinned block it recovered two opaque purposes, two exact source Types, both directions of positive selections, negative stances, historical entries and declared reference positions. One snapshot lookup and **20 `eth_call`s for 13 admissions**. That is a small reference result, not a cost per item or an acceptable global scan for each visitor.

The useful case: A published Y and B reused it. Both withdrew. Y had **zero** live publications, **two** stored references to X and **one** current selection pointing at Y. A later release removed that selection. Those are different answers to different questions. Counting publications, historical entries or occurrences in a role as current incoming relationships gives the wrong answer. Missing pages, a missing descriptor and mixing blocks all failed the check.

Keep the reconstruction as a control for future indexes. The open requirement is bounded, paged discovery from **one endpoint**, without knowing the names of its relations in advance. Never show “no relations” merely because the index is missing or catching up. Assumes an honest endpoint, readable retained state and supported layouts; not a proof against omissions or an authorship witness. Local steps and oracle: `shots/graph-read-k5Vumaa9/{README.md,test.mjs}`.

### What does the shorter route buy?

Local experiment `shots/graph-page-1213.LFcFHCNZ/README.md`, instrumented contracts `8d759d1`, **not in this release**. With separate paid replay of retained publications, a reader could ask an endpoint for previously unknown incoming and outgoing purposes or structural reference slots. It could take **one candidate** at a time, globally or for one author. When Bob released 24 roles, Alice’s one live hit still took one incoming probe vs 25 globally. When Alice also released 24, her list took 25 probes vs 49 globally (~4.94M gas across the global member probes alone). Per-author lists isolate other people’s churn, not your own. This is a reason to test them, not to charge every writer yet.

Eleven tests include deliberate counterexamples. Same height and same counters on a different history let a cursor change answers. Pin the canonical block hash. A bad decoder reached publication 13 while omitting retained admission 64: a high-water number alone does not establish coverage. Invalid reference slots and unknown Types looked just like valid empty lists until checked independently. Validate the requested direction, endpoint and descriptor before claiming absence. Full replay remains the comparison.

## Which saves actually publish the route?

Local SDK `741f982` (7 failing cases first, 120 passing integrations across 8 suites after the fix) includes owned Directory entries in shared places, moves, renames and restores. A move groups the old release with the new placement: a competing change stops the move without dropping the source. `6e2f05a` adds positive tags and comments, including direct IDs, with negative controls, explicit opt-out and span and mocked Swarm create/edit coverage. No real external upload. A two-level typed post with one new label used **3,203,859** receipt gas vs **3,543,159** planned; one sequential or atomic prompt projected. 134 integrations passed in the follow-up set; 6,928 unit/browser passes, 74 skips; typecheck, lint and API check passed. Not a full release gate.

A retry after withdrawal of an earlier required mark must stop partial/stale. Review found that inconsistent same-child kind and strength could also clear a pin. The affected planners now reject contradictory answers as unknown, including when deduplicating guards. A head snapshot binds state, revision, admission and target, **not** strength; this is not authentication of pin/rank against a consistently dishonest RPC. Explicit unmark and old-content repair are still separate. Never infer permission to hide or delete from a count.

## What did the second read actually verify?

Contracts `0557458`, loopback only, `shots/pregenesis-1213.5MfteCeC/fixed.mjs`. The earlier table **repriced** gas correctly, but an initial base fee decays on Anvil. This time we set the next block fee before every send, checked mined prices, receipts, block hashes, send counts and actual signer balance. At 715,000 gwei the no-samples case (`fixed-root-4HHyQM`) paid 68,983.30153 test eHMND for 96,480,142 gas (73 sends; 654 checks twice). Samples (`fixed-shanghai-pHJn0L`) and interrupted samples (`fixed-resume-5NddpE`, 1 + 36 + 41 sends) each paid 87,086.830545 for 121,799,763 gas (78 sends; 735 checks twice). Repeating each sent nothing. Local fee controls, not a public quote.

**Hold the handoff.** In `fixed-root-ymJF3a`, a genuine document passed but so did a **copy** with the Lens substituted for the Files reader, wrong controller, declaration key, default Lens and genesis block hash: **654/654**. The tool was checking the plan’s addresses, not every value given to a consumer. SDK preview `a9342e3` rejected the combined mutation (`UNKNOWN / NOT_VERIFIED_DEPLOYMENT`) and read the native empty root from the original (`PRESENT / COMPLETE`). Not proof it rejects every substitution alone. Fix the handoff check and rerun both shapes before using those files.

One unrelated visitor publication left the data readable but broke four pristine-seed comparisons (admissions, records, publications, index high-water). Verify and preserve that initial evidence **before** inviting writes. Don't weaken equality to “at least”, and don't use a mutable resume against a live output directory as a health check: it can send pending steps or remove the old manifest on failure. Later checks need a keyless historical cut plus separate evidence for changes since then.

### Local retest of the handoff

After hardening the operator tools on top of `0557458`, the substituted copy now **failed**. The untouched empty root passed 836 checks on each read. Both seeded runs passed 917 checks twice. Same release digest, same local debit, zero repeat sends. The instrumented visitor still broke the four pristine-seed comparisons, as required. The deployer checks the genesis transaction's creation evidence against the re-read receipt, or proves the creation block if the receipt wasn't in this journal. A portable fixture comparison doesn't prove a historical transaction. Evidence: `shots/pregenesis-1213.5MfteCeC/binding-evidence.txt`. Full tooling run: 293 passed and two old gas-model tests skipped. Not a network sign-off.

### Two kinds of “stuck”

SDK `277d03a` against the previous contracts snapshot, `shots/contract-consumers-1213.0SF84U5H/sdk-277d03a.log`: three underfunded RPC reads stopped **UNKNOWN**, seven drained four correctly attributed files. With 64 explicit authors and a 4M/5M/10M/16M per-call cap the fixture took 4/2/1/1 listing calls, plus as many attribution calls. Only those two calls were capped. This is neither transaction gas nor a general throughput estimate. A partial final page does not attest to the whole history.

The reverse bug: a valid Everyone listing advanced its sealed queue while the inner cursor was still empty. The convenience walker dropped results. SDK `20ebbfc` now compares the full sealed position for that mode and refuses actual repeated nonterminal place pages. All six names recovered one at a time; a masked stranger's entry stayed hidden. Tests: 147 focused integration passes on the first change, 23 on the second. Re-run on the actual pack.

### What a reader can recover after the node stops

**Two independent paths to the same answer.** On an isolated, unseeded 14853 Shanghai rehearsal A and B each published `/efs/notes/first.txt`. A also made a **file** called `efs` at the root and linked A's first file under `/ethereum/notes/`. V, outside either curated Lens, added a comment and tagged A's file at `/ethereum/picks/`. A reader followed the marks, switched the order of A and B, opened the files and checked hashes. With V alone the path's named entry was absent. With A+B the comment was absent. With A+B+Everyone, **the first page had zero comments and a continuation**; the next had V's comment. The client must follow that continuation. A corrected the file and B released only B's name. B+A now saw A's correction under both paths. B's original bytes and head still existed.

After stopping the node, a separate check re-derived the place IDs from the deployment's exact Types, joined per-author marks, placements and heads to each walk, and recovered the earlier and current bytes, the comment, author and tag. At block 79: 36 admissions, 14 records, 19 bindings, 7 publications. Block 81: 39/15/19/9. Exactly the expected two binding heads changed. All nine transaction signatures matched their direct calls. The earlier scanner's release pin correctly refused this release; a **separate local adapter** pins the new digest, unchanged ABI artifacts and loopback only. A wrong manifest or missing finalized block produced no complete state. Withholding V's receipt kept the final state but only 8/9 receipts. Offline tampering with the archive failed the digest check.

Intermediate SDK build, not the client pack. Local evidence: `shots/core-cut-1213.IiDCzlxA/witness-3.txt`, `offline.mjs`, `shots/pregenesis-1213.5MfteCeC/fixed-root-i1HAdk`. Canonical hash on simulated latest, not network finality, consensus proof, portable author authority or permission to reset. Keep the old reader and ledger. The scanner still needs the genesis transaction hash; a resumed manifest proving the block only is not enough.

### What can silently change meaning during an upgrade?

[Contracts branch 7ac9150](https://github.com/efs-project/contracts-v2/commit/7ac91508b112055c81417c68a7d5ee5a0bd73a4c) includes the deployment guard and two more tool corrections. An edited Topic or word Type could change the meaning of paths in a fresh index. Compare both with the authenticated predecessor reader before spending. The live signing commitment to the index must derive from the activation, not a value carried over in the prior deployment file. Verify before sending and again on the target, including recovery. A bad predecessor previously passed a dry run. No Solidity, ABI, release or hold change in these tool commits. Full local tools 296 passed, 2 historical gas cases skipped. Foundry CI profile: 1,762 passed and 2 skipped. The upgrade network hold stays in place.

### Two devices and one folder

SDK `c7f791f` now filters files **after** resolving an Everyone version, checks cumulative raw progress across sealed pages and refuses mismatched admissions even when two principals bound the same target. A failed endpoint can't donate a partially hydrated row to its replacement. 20 failing cases then 131 passing integrations across six suites.

A separate race reproduced on Shanghai: A reviewed Unpin on an empty folder. A's other device saved inside it. The old Unpin still succeeded and hid the route; the file itself read VERIFIED by path. Mark revision alone had not changed. Hold automatic cleanup. Bind this specific empty-count decision to the same author's ledger nonce at the count read; if that author published in the meantime, replan. No new kind or on-chain counter needed for this case. Evidence: `shots/core-cut-1213.IiDCzlxA/contribute.mjs`, `--race` on `fixed-root-bMpHNU`.

### Packed wide Lens

With the local SDK and fixture packages at `d80aca9` pinned to `7ac9150`, all four seeded names came back under the right author (last of 64). With a 4M gas cap per read, four page calls and four attribution calls were needed. At 5M: two plus two; at 10M: one plus one. At 3M: UNKNOWN, not a false empty directory. With 32 authors at 4M it was one plus one. The SDK used 1M reserve through 32 and 2M above as proposed. The last **resumed** page on this route remains PARTIAL, even after all four names; a client can't take its rows alone as the full directory. Local RPC caps on two cold calls, not provider benchmarks. A second run of the two-author recovery case with those packages also checked the inverse tag listing: no V under A+B, public fallback did **not** borrow V's personal number 77, and V alone saw 77. Local evidence in `shots/core-cut-1213.IiDCzlxA/interim-results.txt`.

One full-suite check allowed only one page after the named authors. It encountered MORE_PAGES instead of the expected **terminal** INDEX_PARTIAL when the shared fixture contained other writers' files. Require the same terminal result after actually walking to the end. These are diagnostic packages, not a vendor cut.

## Matched preview · two packages, not yet a site

December 13, 07:25 CST. Both integration branch heads independently read back from origin on `codex/2026-12-13-pre-genesis`. Neither is a main-branch release. [Package hashes and adoption checks](2026-12-12-pm-to-codex-work-handoff.md#landings). The earlier holds above are historical where this retest resolves them.

- [Contracts](https://github.com/efs-project/contracts-v2/commit/7ac91508b112055c81417c68a7d5ee5a0bd73a4c) `7ac91508b112055c81417c68a7d5ee5a0bd73a4c`. SHA-256 of `release/release.json`: `e43e11f995a0dc8d3851881b7ab55e19372430cfd39b71dd75d0038ba2098e07`. Tooling checks the actual controller, reader and declaration evidence; an index change must match the previous Topic identities and active obligation. No contract byte changes since `0557458`. Solidity 1,762 passes, 2 skips; tools 296 passes, 2 skips. No permission to upgrade or deploy.
- [SDK](https://github.com/efs-project/sdk-v2/commit/eb9f626a55803e66377860868004c89f2117f08f) `eb9f626a55803e66377860868004c89f2117f08f`. All 204 locked inputs checked against that exact contracts commit, both packages identical over two packs. `pnpm gates` exited 0: 6,936 unit/browser passes (74 skips); SDK integration 1,296 passed, 1 expected failure (lookup row lacks Type ID), 3 skipped; 8 fixture and 15 Solidity passes; packed consumers including Foundry passed. Keep the Type limitation explicit.
- Client `eb8f5517c83703a0628c716d1c00fa7fc691f793` still contains an older SDK. **Not built as this tuple.** Extracted publisher code with those new archives, two isolated Anvils, synthetic accounts, stand-in count source. Simulating the chain numbers provides no evidence about public endpoints, eligibility or fees.

**What changed for people.** At the shared root, A's ordinary file named `efs` and the route to `/efs/` both survived. A and B wrote to one nested name. A's second placement, correction and B's release stayed distinguishable. A visitor outside the Lens contributed a comment and a tag. Finding the comment required following an empty advancing page into Everyone. After shutdown, the two archives reproduced 7 then 9 direct calls, 4 then 5 retrievable entries including prior versions. Withhold one receipt: state retained, receipt sidecar 8/9. Incorrect pins, missing requested finality and a tampered digest were refused. This is recovery evidence, not a chain proof or portable authorship.

- The stale Unpin above now returned **NOT_STARTED / STALE** before sending. The new file remained discoverable. A refreshed decision kept the child; releasing only A's empty mark left B's same-name contribution. Empty-count decisions are tied to author state. Replan after changes rather than rebase through a newer save. No automatic deletion.
- The wide-Lens test repeated on the actual packages: 64 authors, last one owns four files. 3M call cap gave UNKNOWN; 4M returned all four over four listing + four attribution calls and still said PARTIAL. 10M took one of each and said COMPLETE. Budget and coverage are distinct.
- Fresh library without poll: 28 transactions across two writers, including corrections and adoptions, with no additional blocks on same-journal retry. Opened 8 + 9 + 4 placements. Automatic marks included the tag-only child. Turning four automatic marks into explicit pins added another 1,961,728 gas. No extra pack is necessary just to list these fresh paths.

**Failure and cost rehearsal.** Root-only Shanghai simulation: 73 transactions, 96,480,142 gas, both read-backs 836 checks. Separate 32-step publication with poll, no optional pins: A 15 transactions / 61,968,465 gas; B 14 / 26,070,039. At the simulated base plus tip, the fresh reference priced all 32 steps at ~62,948 test units, versus ~58,819 **excluding the poll** on the old plan. Reprice on the actual candidate before considering funds. Not a funding request. Recovery into an empty journal and an interruption after transaction 17 was mined but before its hash returned both converged on the same steps and nonces. Missing count deployment let 31 steps finish; restoring it required just the last transaction.

A guest read 21 placements from known places, then a visitor posted a comment and voted. The SDK reported the hash once **before** mining; a second read got one vote for Solarpunk. Not UI, reload, or public Biomapper proof. The count gate is CUSTOM in this test. A zero-vote tiebreak is not an applied setting. Offline reconstruction verified 31 direct file-chain transactions, 21 matched names, retained correction and visitor; the tally is **not** in that archive. Paid vote remains held.

Local evidence: `shots/core-cut-1213.IiDCzlxA/final-evidence.txt`, paired runs `pair/run-uZicDb` and `pair/run-o2kGR5`; shared-root cuts `shots/pregenesis-1213.5MfteCeC/fixed-root-ORC6F4`. All in disposable local state; no change to a hosted service.

## A populated upgrade on the matched pair

**Keep the ledger and change what reads or operates it.** At contracts `7ac9150` and packed SDK `eb9f626`, I put two competing authors, a visitor, a contract publisher, a corrected file at two names, child marks, a tag and a comment on a disposable Shanghai 14853. I also used unfamiliar purposes and a native Topic with two references to the same Word. Both publications of that Topic were withdrawn. Its publisher's binding still selected it. The second author's release did not release the publisher's binding.

| Operation on that state | Independent read |
|---|---|
| Start at revision 2 | 77 admissions (all seven forms), 26 records, 33 bindings, 24 publications and 24 receipts. Four author positions for one file, including negative and released heads. |
| Replace **both** posting and bitmap stores plus their reader at revision 3 | 12 transactions, 35,358,896 gas **in total**. All logical source arrays, author and receipt rows identical. Both Lens orders, masked name, released name, revisions and bytes, tags in both directions, reference positions and contract principal still resolve. |
| Replace ledger and registry implementations at revision 4; retain that index | 3 transactions, 7,529,392 gas total. Same data; a new edit succeeds, including old revision reads. These are new addresses running the same release, not a migration to different rules. |

Checked raw activation transactions, decoded input against the manifest, receipts and ledger events alongside the live revision. Retrying each step sent nothing. The old deployment no longer matched; ordinary and Everyone cursors refused continuation. For the **same SDK edit**, the old calldata simulated successfully before activation and reverted with the exact old/new execution sets after each change. The same actions, author, bodies and nonce simulated successfully when replanned. The SDK returned STALE without sending. This says nothing about an intentionally unbound call.

**Busy replay.** With a publication just before activation and another during verification, the first attempt stopped one admission short; the second activated but failed three counter comparisons. Preserve that failed report. Independently reconciled both publications, then recovered the manifest with zero further sends. Exactly one activation at 78 admissions, still recorded as 78 even after later writes. Wrong code or missing deployer produced no manifest. This is a real failed verification, not evidence that the switch rolled back.

Evidence under `shots/core-cut-1213.IiDCzlxA/`: `cross.mjs` → `cross-LNXsnb`, `busy.mjs` → `cross-lb0UON`, `populated-results.txt`. Reviewed independently against the earlier quiet run, then added exact edit and activation checks. The contract receipt covers its outer transaction, not an independently reconstructed internal call. **Still open:** other code or schema versions, custom structural Types (no wrapper installed), lost receipts and actual network operation. No network upgrade, signed-profile freeze, or wrapper activation.

## What the guard actually checked

I paired client **publisher source only** [567d2c81](https://github.com/efs-project/client-v2/commit/567d2c815f12aeced254b6f54a69e1468b01bbc3) with our packages in isolation. I did not modify the client or adopt this branch for a release.

- 73 deploy transactions, both 836-check reads passed. 32 library steps, 29 transactions: A 61,968,585 gas, B 26,070,099. About 62,948 test units together under the rehearsal price; no funding instruction. Fresh recovery, interruption after transaction 17 and count service absent → return all converged. A separate count **simulation** picked Solarpunk after a guest voted.
- After stopping both chains, checked all 31 direct file-chain calls and recovered 21 names, the correction and visitor text. The genesis publication had no binding. Every library publication and the visitor comment had a nonempty read set. Independently replaying each signed grid against **prior** state produced **94 matching heads**, including 35 already present. All 61 binding writes were covered. A changed expected head failed. The grids in this corpus are each scoped to the writer: **no check of a different author's mutable choice**, the continuing relevance of a poll to a place, or of the separate vote transaction follows.
- An offline reader without a purpose catalog recovered four purpose IDs, 59 current authored bindings on **52 positions**, 33 structural references in six Type/slot kinds and 19 created subjects. The corrected revision had **two current choices and one publication**. Its predecessor had two former choices and none current. Eight negative controls, including altered descriptor, forged coordinate, order, intent and head, were refused. The independent shared-root cuts also preserved the first 36 admissions and seven publications. This is a full scan of retained local data with known layout and direct calls, not a cheap live index, a proof of inclusion, or a foreign-author import.

Local evidence under the same directory: `guarded-U27jD2Uf/checks.txt` (`run-2KkmmX` and `run-duI93Y`), `guard-grid.mjs`, `archive-graph.mjs` and `archive-graph-result.txt`. Check the pinned client, not the script substitution, before clearing a site.

## When a valid write is too big to rebuild

**Result, Dec 13 08:14 CST.** Keep the source ledger. Do not promise that every possible publication can be replayed by today's index. We found seven accepted writes that a fresh generation could not replay at the same limit. An experimental replacement recovered **all seven** without the authors, a reset, a higher limit or new data formats. This is about rebuilding the search lists later, not an ordinary save disappearing. No preview pin changed.

### One publication, not a page-size problem

Shanghai, disposable loopback Anvil 1.8.3, 60M block, chain ID 14853, contracts `7ac9150`. Direct contract writes, not the default SDK planner. A publication made first TAG statements on a deep Topic whose ancestors were already present. Starting from exactly 128 prior admissions, both `build(0,n)` and `replayNextPublication(n)` tried that **single** publication on fresh stores. We checked transaction receipts and progress, not just estimates. In each failing case both transactions reverted, progress stayed at 128, the old live index had advanced, and there was no activation. Examples (gas):

| Local limit | Depth × first tags | Live write used | Original fresh build | Experimental fresh build used |
|---:|---:|---:|---:|---:|
| 16,777,216 | 55 × 7 | 16,357,119 | 15,312,553 | 14,798,864 |
| 30M | 68 × 11 | 29,064,919 | reverted | 26,717,771 |
| 48M | 81 × 17 | 47,166,795 | reverted | 43,633,856 |
| 52M | 78 × 20 | 50,742,194 | reverted | 46,615,162 |

The [chain profile](https://github.com/efs-project/contracts-v2/blob/7ac91508b112055c81417c68a7d5ee5a0bd73a4c/chains/humanode-testnet5.json) separates the 30M planning budget, 48M tool ceiling and 52M runtime model. These are stress settings on a local EVM, **not** evidence of network inclusion or permission to increase the ceiling. The 68 × 11 original also mined at a local 32M limit using 29,797,579; gas **used** is not the smallest successful transaction limit. The original 78 × 20 even failed simulation at 60M. The sampled single-tag cases up to depth 725 rebuilt; so did all the sampled 2²⁴ controls. No universal bound follows.

**Why this changes the plan.** [INDEX-BUILD §3.3](https://github.com/efs-project/contracts-v2/blob/7ac91508b112055c81417c68a7d5ee5a0bd73a4c/docs/INDEX-BUILD.md#33-bounded-steps) generalizes from planner-sized shapes to any kernel history. A public writer need not use our planner. Live [LedgerIngress](https://github.com/efs-project/contracts-v2/blob/7ac91508b112055c81417c68a7d5ee5a0bd73a4c/src/core/LedgerIngress.sol#L768) sends one effect per call. [RealmIndex](https://github.com/efs-project/contracts-v2/blob/7ac91508b112055c81417c68a7d5ee5a0bd73a4c/src/index/RealmIndex.sol#L687) replays the whole publication in one frame, retaining allocations across the ancestor walks. Reducing the number of publications per call cannot split one. Carrying verified compatible stores is a separate, cheaper route; not every upgrade needs this replay.

**Repair experiment, not a release.** Give each TAG effect in a multi-effect replay a fresh call frame. Keep the same self-only selector and carried mask; zero publication selects the inner branch, because real ordinals start at 1. The effect keeps its actual publication. Check ordering, advance progress and dispatch hooks in the outer fold only. Atomic, no progress inside the publication, no ABI or source layout change. The pinned solc 0.8.37 build first reproduced the original bytecode and immutable positions. Shanghai runtime rose from 18,866 to 19,457 bytes, only 203 below our engineering budget. The code still needs review, cross-target size, live-write/gas-model and carried-store checks; extra nested-call gas forwarding and later hooks are reasons not to extrapolate.

- Twelve matched comparisons, identical live write inputs and gas. Seven failed under the original, none under the experiment. For each experimental case we activated a new generation on the **same ledger**, compared exact and sampled ancestor postings (84 list comparisons across the twelve), checked activation input, receipt and event, then retried with zero sends. Isolated journals per fork, not twelve upgrades on one chain.
- On the separate 77-admission populated corpus a real change in index code also worked. Normalizing deployed immutables independently matched the two distinct builds. The unchanged packed SDK `eb9f626` accepted the new manifest, refused stale and wrong-hash manifests, preserved the two Lens orders, names, versions, tags, comments and all 24 publications/receipts, then verified an edit after revision 4. **A matching deployment is not a release attestation**: the rehearsal output retained the original release digest. Never distribute that output as a release.

### Two publications, a separate tool bug

At 30M, two publications of 35 then 29 first tags each fit alone. Together the estimate was 32,743,493. The [upgrade tool](https://github.com/efs-project/contracts-v2/blob/7ac91508b112055c81417c68a7d5ee5a0bd73a4c/tools/efs-upgrade.mjs#L731) halved 64 to 32, smaller than the first publication. Reverse the sizes to 28 then 36 and it stopped at the second. No activation. A scratch change consults the next contiguous evidence row **only after a pre-sign gas-limit refusal**, tries exactly one publication within the operator's bound, and restores the original budget for the next walk. Ten cases including negatives: five failures before, zero after. A deliberately insufficient 9.5M cap still stopped at the single indivisible 64-fact publication without switching the index. No blind retries on RPC, receipt, simulation or funding errors.

**Decision for the next engineer:** preserve the preview and its data, keep the network upgrade hold. Fix and test the tool independently. Require a reviewed, measured recipe for every retained publication before replacing a store or claiming universal rebuildability. For an unfamiliar or heavier index, plan resumable work if isolated frames still exceed the limit. No new mandatory publisher cost, depth restriction or genesis change is justified by this experiment alone.

**Local evidence** under `shots/core-cut-1213.IiDCzlxA/`: `replay-limits.txt`, `limit-WMZmRK`, `ceiling-PBfl6E`, `single-row-85RHYJ`; `compile-frame-zero.mjs` → `candidate-bFBzzo`; `save-frame-H62TZ9`, `save-extra-arkXDi`, `receipts-paired.mjs`, `frame-proof-L1sM8u`. Separate tool trials: `deep-pair-CNsGBv` vs `whole-pair-EogvL3`, `boundary-fdVbKD` vs `whole-stop-c5FpdZ`. The earliest exploratory runs reused a journal across snapshot branches; rely on the isolated per-case results above for activation, not hashes across branches.

### Reviewed operator fix, separate from the preview

08:26 CST: [contracts 2725dd0](https://github.com/efs-project/contracts-v2/commit/2725dd02642b81e50824a3cb0184a2eb19eaff4d) on `codex/2026-12-13-upgrade-walk` corrects the **two-publication** bug and the overbroad docs, not the single-publication gas problem. Only the upgrade tool, its test and docs changed. The SDK, both preview heads, contract bytecode, user gas, signing and release digest are unchanged. No new package for the client. Keep this separate until integration review.

- Local Prague regression failed on the old 64 → 32 retry. New 37+27 and 22+42 cases completed, restarted without sending, and never raised the 9.5M test limit. A 64-fact publication could not fit alone; both 64 and 65 budgets refused, unchanged incumbent and frontier. An explicitly too-small operator budget still refused with the named E_BUILD(6) error.
- On Shanghai all ten tag/negative cases passed with the final change. Interposing another builder or a contradictory evidence response left the fallback unsent. Losing the response **after** the first smaller step was mined stopped with NODE_UNREACHABLE, one broadcast of that step and no activation. This is not an exactly-once guarantee across restarts. A concurrent builder can still move progress after the recheck; a walk is a budget, not a lock.
- Independent source review, full local tools 297 passed / 2 skipped, Solidity CI profile 1,762 passed / 2 skipped, install, checks, format, sizes and 99 release documents verified. Local `shots/core-cut-1213.IiDCzlxA/`: `walk-final.txt`, `walk-gates-RVCqec`, `confirmed-pairs-VPFYFQ`, `walk-race-pjdKmU`. For the two Shanghai scripts use the reviewed tool on the parent checkout; they assert the base revision and were run before commit.

### Rebuilding only some lists

08:52 CST · Comparison on local Shanghai and Prague. The experiment above can preserve existing stores too. That doesn't make the larger code the right default. With **only the bitmap fresh**, the old posting lists already contain the expensive ancestry work. The new frame still costs gas. **Keep the existing preview**; before adopting a replacement, measure skipping the extra work when carrying postings.

Same history in each pair: one author's tags at depth 55, first seven in one publication, then removal, release, reassertion and fresh activity. Switch after 140 admissions; compare again at 153. Required **all four** store combinations per target, not just successful runs. Every sampled result agreed: nine posting lists (subject, global and author at four ancestor depths), positions, live bits and publication counts. A rerun sent nothing. The original also succeeds at this size. This is a different test from the seven failing examples above.

| Fresh stores | Build steps only, Δ gas Shanghai / Prague | Whole upgrade including deployment and activation, Δ gas Shanghai / Prague |
|---|---:|---:|
| Both | −482,382 / −504,861 | −340,149 / −361,617 |
| Posting | −478,939 / −501,418 | −336,718 / −358,162 |
| Bitmap | +112,073 / +89,594 | +254,282 / +232,862 |
| Neither | 0 / 0 | +141,748 / +142,793 |

Trial minus original, sum of transaction receipts, not a single transaction, public fee quote or a change to ordinary user charges. After the switch the next seven-tag save used **905–941 additional gas total** vs its matched control. The much larger first-write cost after a switch also occurs on the original. Compiled runtime 19,457 / 19,425 B leaves 203 / 235 B under this project's budget. Forge creation and runtime bytes matched the independent compiler output for both. Seven selected build, hook, replay and mark suites: 45 passed per target. These don't qualify a custom hook, cover every family and author, reprice every plan or establish a deployable release.

Local evidence under `shots/core-cut-1213.IiDCzlxA/`: `carry-evidence.txt`, `carry-compare.mjs`, `carry{,-control}.mjs`, `compile-both.mjs`. The comparison checks eight path pairs, receipt sums, paired writes and source/bytecode equality. Isolated artifacts only; no change to protocol inputs, release or client pins.

## Same words, different ballot

08:56 CST · Disposable Shanghai, paired SDK pack `eb9f626`, byte-identical `7ac9150` deployment inputs and local TEST gate and counter from the SDK. No live identity, wallet, browser or payment. [Pending client adoption](2026-12-12-pm-to-codex-work-handoff.md#landings).

1. A supplied the two choice revisions and `/efs/votes/view.poll.json`. Lens B then A. With only A present, select A. Before permission the plan refused. Snapshot this isolated test chain, allow visitor, plan a vote, revert **only the fixture** to that snapshot and mine past the old height. The same gate code now returned NOT_ELIGIBLE, planning refused without asking the wallet, and simulating the old calldata returned the counter's NotEligible error. This exercises changing eligibility across reads without modifying the pinned gate or pretending it supports revocation.
2. Allow visitor again and review A. B then published **identical poll bytes** at that name. B became the selected author. The subject digest still matched. Reopening A by exact file still succeeded and the SDK still correctly offered a vote for **A**. The ballot IDs differed. A place-vote review must reselect at that place, under the actual Lens and inheritance rule. On changed selection or uncertainty stop before the prompt. Never switch the payment to B automatically.
3. Negative control: deliberately send the old plan to the local counter. Abort in the first `onSubmitted` callback. Exactly one hash, one send and SUBMITTED. An independent SDK instance and the receipt confirmed **A 1, B 0**. Then retract and A returned to zero. The public counter decides a named ballot, not whether the file still controls a place. No preflight eliminates the race after a wallet opens. Show separately what was counted and which choice the place displays.
4. A's first file and B's first file each planned automatic marks at both `/efs/` and `/efs/votes/`; A's later writes did not. The paths were already registered when B published. The review needs the writer's planned effects, not just whether this is a new path.

Local evidence: `shots/core-cut-1213.IiDCzlxA/gate-switch.mjs`, `gate-switch-1tr9ME/{run.txt,selection.json}`. Browser refusal, cross-tab locking and reload recovery remain client tests. The synthetic gate is not proof about a real Biomapper generation.

## What qualifies a deployment receipt?

09:04 CST · **Add a handoff check; no user reset.** The deployment tool can verify a correct, fully populated chain while repeating the wrong transaction references from a damaged resume journal. This is a provenance gap in **initial deployment**, separate from upgrade recovery, not corruption of the graph or the SDK's live pin.

- Clean local Shanghai with sample files. Independently verified **78/78** signed transactions against the hashed plan, owner, receipt, block position and destination. Rebuilt the six native calls using their planned actions, bodies and the pre-call context at the previous block (one transaction per block in this rehearsal). Verified the same production tool sources, Solidity, release inputs and artifacts as `7ac9150` for this test. Simulated chain number only.
- Copied the local journal to fresh directories. No new transactions in **any** resume. The G18 creation swap correctly failed. Exchanging the two activations also failed because the active revision had the wrong block. But swap G20 and G19, G1 and G2, or readers R7 and R8: **917 checks still passed** and the output attributed the wrong transaction hashes. Swapping two seed rows or changing only a seed publication number also passed. These are deliberate negative controls, not a claim that an ordinary new run swapped anything.
- The [deployer](https://github.com/efs-project/contracts-v2/blob/7ac91508b112055c81417c68a7d5ee5a0bd73a4c/tools/efs-deploy.mjs#L1539) rechecks blocks for mined receipts, with a stronger G18 check. [Mapping successes by journal label](https://github.com/efs-project/contracts-v2/blob/7ac91508b112055c81417c68a7d5ee5a0bd73a4c/tools/efs-deploy.mjs#L2050) doesn't verify which operation succeeded. Require unique, mined, matching successes before promoting references. Keep pre-existing steps with no attributable transaction distinct from contradictory evidence. Never force another send to fill a blank. This is a bounded operator check; it does not belong on every client read.
- Evidence: `shots/core-cut-1213.IiDCzlxA/pin-matrix.mjs`, `pin-matrix-8bQ9vT/{checked.json,cases.json}`, backed by `pre-check.mjs` and `pin-check-xMdpA1`. Only synthetic accounts and owned loopback nodes. No real chain result, upload, or vote.

## Recovering a mined activation without sending again

09:11 CST · [Reviewed operator branch](https://github.com/efs-project/contracts-v2/commit/aab72066350b392a97a80dc7ec0d5bfb4ab1bfd2), **not** merged or part of the preview. Only the upgrade tool, its tests and its instructions. The ledger already activated exactly once. The gap was in what the person running the upgrade could prove afterward.

- On `7ac9150`, losing the reply after mining left the tool without the transaction hash and short by **4,474,960 gas** on resume. Even a previous transaction in the wrong block could appear beside a good deployment check.
- On the fix, a populated local upgrade (77 admissions) lost its reply at block 109. One activation, **zero** recovery sends. A repeat using the same journal found the signed activation and all 12 charges (35,358,896 gas); a clean journal found the same public activation without claiming somebody else's costs. Both passed 51 checks. Contradictory journal, substituted receipt and incomplete receipt failed closed. This checks consistency against an endpoint, not independent consensus.
- Independent review and scoped re-review closed the gas bounds and retry diagnostics. Focused 45/45; tooling 326 passed, 2 skipped; Solidity 1,762 passed, 2 skipped; 99 release documents. Local evidence under `shots/core-cut-1213.IiDCzlxA/`: `lost-UhSw3B/observations.json`, `recovered-pWzYfa/{observations.json,run.log}`, `receipt-gates-nDgCqJ/`. The **initial** deployment journal issue above is separate and still open. No release or NETWORK_HOLD change.

## Running the pending client publisher with the delivered SDK

09:11 CST · Used the actual publisher from Claude's [vendor branch](https://github.com/efs-project/client-v2/commit/2f36e9c9afc9d4c3ce96f29412cec2a67754310d) with the verified SDK `eb9f626` and contracts `7ac9150`. Two fresh, isolated runs. Local Shanghai only, synthetic signers, simulated count chain and log. These are publisher and reader results, **not** an integrated SPA, live gate or funding quote.

- In each: 73 deployment sends, 0 on resume, 836 checks on each pass. A two-author library including its poll took 29 transactions (15 + 14) for 32 steps. Recovered all outputs with fresh state without sending; separately interrupted after send 17 but before its hash returned and finished with matching state and nonces.
- The default library reference **explicitly excludes the poll**. Here the other 31 steps were 177,405 gas above that reference in aggregate; the missing poll was 2,936,699 more. Passing this run's complete `gas.json` to the plan priced all 88,038,636 gas. Use the exact intended bundle and gas schedule, not the default subtotal or either local run's numbers as a funding request.
- Count chain absent: 31 steps done, poll outstanding. Restoring it completed the poll without changing earlier outputs. A visitor comment and vote selected Solarpunk. After both nodes stopped, verified all 31 file-chain receipts offline, including the visitor signer and comment, correction, original and poll definition. The archive **does not include the separate vote ledger**.
- Local evidence: `shots/core-cut-1213.IiDCzlxA/adoption-AVGeBEMM/`, scripts `dual.mjs` and `verify.mjs`, runs `run-BeXopM` (normal, lost reply and repricing) and `run-mDmNCd` (staged, visitor, archive). The vendor branch and main were separate tips at this check. Re-test the actual combined client and switch to an identically worded but differently addressed poll before wallet submission.

## Listed place versus Everyone

**09:48 CST · reproduced on the SDK preview, not a deployed app.** A publishes `/club/photos/trips/cat.txt`. A's marked folder `photos` has a visible subfolder but zero immediate file entries. A reader lists A, then Everyone. `openPlaceLink("club/photos")` opens the place until outside author B adds a file called `photos` at `/club/`. Then the identical link selects B. A adds a direct cover file: place. A releases the cover name: B again. An explicit empty pin and a comment-only automatic mark lost the same way. A listed name mask hid a still-marked place. An explicit trailing slash always worked. Local evidence: `../shots/core-cut-1213.IiDCzlxA/path-selector.mjs` and `path-selector-FY6cxC/answers.json` there, paired preview `eb9f626`, synthetic writers, Prague. Client branch `c753cb2e` does not call this SDK function.

**Reversible reader interpretation** of the [shared-link and mask rulings](../Decisions.md) and [folder marks §§3–5](https://github.com/efs-project/contracts-v2/blob/7ac91508b112055c81417c68a7d5ee5a0bd73a4c/docs/design/folder-marks.md): after a listed name, protect a listed positive parent→place mark (automatic or pinned, even if empty) **or** an immediate visible listed entry. A mark says “show this route,” not “there is content.” A mark hide blocks later marks, not independently visible contents. A name hide blocks Everyone, not a listed place. Never promote a partial negative to absence. If neither witness exists, raw registration, undisplayed descendants or tag counts do not establish visibility. No recursive walk, new index, or file/folder exclusivity. Keep sharing explicit folder links with a trailing slash.

## One deployment and one library

**09:57 CST · local comparison only, not a funding instruction.** Claude PM asked about the client estimate of 202,000 up front. The [client note](https://github.com/efs-project/client-v2/blob/cb9211f501e3dd791756f31e55b83fbcee3a5999/docs/design/humanode-rehearsal.md#the-live-demo-the-real-poll-counted-on-humanode-mainnet) rolls an older total forward. Rebuild from receipts instead. For the [planned root-only variant](2026-12-13-humanode-release-handoff.md), the four extra samples are **not needed for the measured client publication**. The contracts deployer's `--no-seed` still creates the base; it does not disable the separate library publisher.

| 14853 rehearsal at 715,000 gwei | Local sends | Receipt gas | Modeled spend, test eHMND | +25%, rounded up per actor |
|---|---:|---:|---:|---:|
| Contracts without samples | 73 | 96,480,142 | 68,983.30 | 86,230 |
| Editor A, **including** poll file | 15 | 61,968,537 | 44,307.50 | 55,385 |
| Editor B | 14 | 26,070,099 | 18,640.12 | 23,301 |
| Total | 102 | 184,518,778 | 131,930.93 | **164,916** |

Against a hypothetical 200,000 test units, the padded subtotal leaves **35,084** before other activities. No transfer out of an upgrade controller is assumed or required in this model. The alternative **with** samples is 187,545 padded, not additive. Neither estimate includes transfers, smoke or separate test-poll deployments, audience balances, retries, or **any** 5234 cost. Unspent margin is not burn. Reprice all on the actual release, actors, fee and endpoints; a small audience could consume that headroom. No one has authorized moving funds here.

Evidence: local `shots/core-cut-1213.IiDCzlxA/fees-compared.mjs`, checking all 29 measured publisher sends against the recovery journal (`adoption-AVGeBEMM/run-BeXopM/`, simulated count contracts), and the independent deployment checks in `pin-root-only-KrVHBU` and `pin-matrix-FWS1Bo`. SHA `cb9211f5` has no diff from `2f36e9c9` in tools/seed, vendor or the pnpm lock. Exact counts matter: the inherited library price alone omits the 2,936,699 gas poll file. At this fee the publishers' observed gas-limit minima were 45,016.07 and 18,867.16, both below the padded figures.

## When asking for one row is not one unit of work

**10:03 CST · the cold contract reader.** An app reading an exact file is viable in these cases. Asking the browser question “what is the first file I can see?” from a contract can be much harder. This is **not** a paid cost on an ordinary browser `eth_call`, but a small RPC cap can still stop it.

Two authors contribute to a folder. The first masks 32 different names; the last has a file at each and an unmasked 32-byte setting at the end. All intermediate authors are silent. A separate consumer requests one visible entry, then reads that last name directly. Compare a different folder state where 64 old placements were simply released. All values are cold call-frame gas on synthetic Shanghai, release code matching `7ac9150`; all setups separate from the measured read.

| Authors | First visible row after 32 masks | Read last setting by name | Last author says yes to tag (separate control) |
|---:|---:|---:|---:|
| 2 | 2,780,584 | 255,491 | — |
| 8 | 4,832,327 | 371,480 | 216,834 |
| 32 | 13,320,359 | 841,023 | 573,207 |
| 64 | **25,337,009** | **1,481,030** | 1,066,069 |

At width 64, 64 releases with one remaining file cost **2,527,069** to list, versus 2,515,498 with no releases. A mask leaves the other author's file live: the reader still has to inspect it. This is the expensive distinction. The current [Solidity helper](https://github.com/efs-project/contracts-v2/blob/7ac91508b112055c81417c68a7d5ee5a0bd73a4c/src/lib/EfsRead.sol#L377) passes zero reserve. Even `page(1)` failed at a 15M subcall ceiling on both Shanghai and Prague for 64 authors. This does not mean the folder is empty or the data is lost.

**Control:** same chain, fixed state, same fields and filters, native `listDirectory` with a 2M reserve and checked continuations returned the exact file in **two** calls capped at 15M each or **seven** at 6M. The first page at 15M returned zero rows but advanced 50 of 65 positions. Every page was vouched, none stalled. Prague also took 2 and 7. The SQL-like “limit 1” is an output limit, not a work budget. For on-chain gates use exact positions and small explicit authority lists. For browseable data expose a caller-budgeted continuation helper, surface zero progress and stale cursors, and avoid promising a whole walk in one transaction. No index rewrite or user reset required for this fix. Do not turn the measured reserve into a universal bound.

Reproduce in local `shots/core-cut-1213.IiDCzlxA/cold-sReByS`, copied consumer fixtures plus `test/consumer/ColdFileConsumer.t.sol`. `FOUNDRY_PROFILE=shanghai forge test --offline --match-contract '^ColdFileConsumer$' --match-test 'test_cold_' -vv` and repeat with `default`; four passes each. See `shanghai-results.txt`, `prague-results.txt`. No edits to the release checkout.

## First publisher is not in the content hash

**Dec 13, 10:08 CST.** At the [preview SDK](https://github.com/efs-project/sdk-v2/blob/eb9f626a55803e66377860868004c89f2117f08f/packages/sdk/src/files/publisher.ts#L68-L155) with contracts `7ac9150`, A created a file (revision first published at admission 38). B reused exactly those bytes at 42; C published them again at 43. Unmodified endpoint: all three reads credited A. Changing **only** the revision's reported first admission in the response to 42 or 43 made `revisionAuthorship`, cold `openFile` and warm `openFile` credit B or C respectively. The selected head still belonged to A. In two more runs an evidence range excluding the leaf and an all-zero principal both escaped as PRESENT. These were deliberately inconsistent responses, not an observed on-chain rewrite or a report of a lying public provider.

**What to fix next:** distinguish first PUBLISH from REUSE, check evidence membership and current principal shape, compare the first admission against a one-entry by-record read at the same block (including the contract’s synthesized single occurrence), measure requests, and keep UNKNOWN/failover honest. Do not require scanning history. Don't cache first admission with the content across different heads, chains or rebuilds. Share identical in-flight work only where the source and block agree. A single consistent but dishonest RPC can still lie; the checks are consistency, not proof. Keep credit for the head, first publisher here, verified original signer and copier separate.

Local reproduction: `shots/core-cut-1213.IiDCzlxA/credit.mjs`, output `credit-o7sLUq/answers.json`. Temporary Prague fixture, synthetic A/B/C only. No change to the SDK already under client rehearsal.

## Checked deployment references on both cuts

**10:08 CST** · [Contracts review branch 5d83f4a](https://github.com/efs-project/contracts-v2/compare/7ac9150...5d83f4a) on the paired inputs. This is a change to the **operator** tools, tests and README, not to contract bytecode, deployment schema, SDK or client. Use it when assembling the deployment runner. Do not assume it is already in a release.

- Root-only: 73 synthetic transactions on a local Shanghai chain. The node withheld G1 lookup six times; the command now reported **73 sent**, the journal, and how to resume. No manifest. After recovery: **zero** new sends, 836 final checks, ten mismatched receipts/claims refused. Seeded: all 78 calls matched the independent plan; rejected eleven bad references and three more contradictions (outcome inverted, missing outcome, missing height).
- A real revert is still a revert, not the successful reference. Missing journal rows don't invent receipts. Nonterminal entries can be reconciled from chain. The deliberate wrong fee annotation remained acceptable: this checks which transaction ran which step, **not** arbitrary journal metadata, consensus or the operator's accounting. Full outputs still need an independent second read-back for the actual network.
- Local reproduction under `shots/core-cut-1213.IiDCzlxA`: `pin-root.mjs` → `pin-root-only-HkPKWZ`, `pin-status.mjs` → `pin-status-1FWVfU`, final `pin-gates-ZmlE5c`: tooling 317 passed / 2 skipped, contracts 1,762 passed / 2 skipped. Two findings from review corrected and independently rechecked. No public sends.

## One revision, two ballots

**10:11 CST · affects Tuesday, not merely a byline.** In [openPoll](https://github.com/efs-project/sdk-v2/blob/eb9f626a55803e66377860868004c89f2117f08f/packages/sdk/src/integrations/biomapper/open.ts#L323) the **first publisher of the revision** helps determine the poll ID. This is intentional: two people can pose the same question independently. Do not substitute the current head author. But the old reader did not sufficiently check the publication path. I tested on an isolated chain with a mock eligible account. Same file, revision, place, head, contents and choices for all reads. **No vote submitted.**

| RPC input at one pinned block | Paired `eb9f626` | Required |
|---|---|---|
| A first; B reuses; C republishes; replies unchanged | Same ballot and planned calldata as before | Keep A |
| One file header says first was B's REUSE or C's later PUBLISH | Different ballot, different planned calldata | Retry elsewhere or UNKNOWN |
| One evidence reply substitutes zero, B's principal only, or both B's principal and corresponding address | Different ballot, different planned calldata | Retry elsewhere or UNKNOWN |
| Evidence outside the leaf range, wrong leaf, or contradictory nonce | Still planned, original ballot | Retry elsewhere or UNKNOWN |

This is a deliberately inconsistent **local node response**, not a report of a public chain error or a successful wrong vote. A fully fabricated, consistent endpoint is beyond these checks. Reproduction: `shots/core-cut-1213.IiDCzlxA/credit-ballot.mjs` and `credit-ballot-ZtFKQ6/results.json`. Baseline open 22 logical calls in 10 HTTP requests on this fixture.

**Correction to the earlier proposed check:** use the required batched `LedgerViews.records` alongside `admission`, not a dependency on the optional by-record index. Match the principal/nonce backlink and digest via `publicationAt` as the existing location reader does. Compare the selected ballot after re-opening too: the [legitimate selection change](#same-words-different-ballot) is a different failure. Require the SDK correction and integrated walk before clearing paid voting on this basis; keep rehearsing with synthetic voters.

## A marked place keeps its link

**10:20 CST** · [SDK review branch f61b6e4](https://github.com/efs-project/sdk-v2/compare/eb9f626...f61b6e4). Fixes [the ambiguous-link case](#listed-place-versus-everyone) on the SDK, **not** an observed or shipped client navigation change. Listed names win first. If there is no listed file at that name, a selected positive parent→place mark or an immediate visible listed entry protects the place from an outsider's same-named file. An explicit mark can keep an empty place visible; that is the cost of trusting the author's navigation, not evidence anyone stored files there. A hide of the name doesn't hide the place. Releasing the last mark on an empty place leaves the outside file discoverable if the reader elected Everyone.

A page that hasn't proved absence can't invite an outsider in. A resumed scan refuses **both** stale positives and stale negatives after an admission or execution change, even after an unrelated change. Empty blocks alone don't force restart. With budget 1, three hidden entries and one real outside candidate, the tiny continuation exercise took 15 calls including the origin. No recommendation to run that small in the client.

Checks: original matrix repeated on the final build, including explicit slash, child only, pinned empty, comment only, independent masks, first-author name, and release. Forged and foreign continuation refused, real tiny pages advanced, earlier result discarded after a new admission. Review caught a real edge: after hiding one's previous binding above another person's entry, a whiteout can retain the old **kind**, never the target. Kept that case working. 70 focused integration + 15 unit, `pnpm check` passed at head. Full gates passed at `9dce1fd` **before** the final checks; repeat on the chosen combined build. Local evidence `shots/core-cut-1213.IiDCzlxA/{path-selector-6xy7AZ,path-cont-w3gH4V}`.

## Withdrawing a publication does not rewrite the byline

On `eb9f626` with honest replies, A publishes, B reuses, C republishes. A, B and C successively withdraw. The occurrences fall 3 → 2 → 1 → 0, while the unchanged binding still names the file and the first publication is still A. Verified cold and warm opens, history, versions and a 65-position batch repeating that revision (`credit-life-rZa7Yi/answers.json`). This is a required positive control for the first-publisher fix, not a reason to keep choosing a withdrawn publication in every app.

## Credit check on the packed SDK

**Local candidate `17942f0`, same contracts `7ac9150`.** This is a reader correction, not a new ledger, ballot format or authority. The SDK checks the first admission against a second, bounded record-header read, then checks the PUBLISH, its exact leaf within the publication, principal derivation for supported proofs and the reverse lookup by publisher + nonce. It retries a contradictory endpoint. It doesn't cache an ordinal with verified bytes or require the optional by-record index. Two reads of one endpoint can disagree; agreement does **not** prove canonical history.

| One local chain; same first publisher A | Paired preview `eb9f626` | Packed correction |
|---|---|---|
| Poll opens normally | 22 logical calls / 10 HTTP | 25 / 11, identical ballot and proposed transaction data |
| Eight separate contradictions | Five different planned calls, three bad replies still accepted | All eight UNKNOWN, no vote planned |
| First publisher through withdrawals (3 → 0 live) | A | A, even with optional index not advertised |
| Ordinary cold / warm opens; history / versions (logical calls) | 14 / 9; 7 / 18 | 17 / 12; 10 / 21 |
| 65 repeated revision IDs (not 65 distinct files) | 204 logical calls | 273; all 65 credited to A |

Reproduce with `shots/core-cut-1213.IiDCzlxA/` against unpacked local archives: `credit-ballot.mjs` strict → `credit-ballot-ZEIqpu/results.json`, `credit.mjs` → `credit-JsK6OH/answers.json`, `credit-life.mjs` → `credit-life-nXyzMr/answers.json`, `credit-bare.mjs` → `credit-bare-eo4ZuQ/answers.json`. No vote sent. All 204 locked contract inputs verified against the contracts commit. Keep all 34 generated SDK fixtures together: mixing a deployment from this run with the earlier journal broke five tests. Single-run examples passed the SDK check.

**Client gate stays separate.** In the paired rehearsal checkout at `b4d00bd5`, `poll.ts` reopens the file, not the place. An honest higher-priority author can take over the same name with identical bytes, leaving the old poll perfectly readable. Test that swap through Governance with zero wallet sends, persist the hash for this attempt as soon as submitted, and recheck reload/recovery with a different stored claim. Re-record the client RPC transcripts with the actual selected package. Do not infer that the client is safe to bake from a green SDK run.

10:32 CST: task and branch reviews clear on this local cut. Focused 36 passed; SDK check 6,936 passed, 74 skipped. Full gates running; **not a vendor instruction**. The recorded integration control is under the original preview until the client owner confirms adoption.

**10:44 CST · [reviewed SDK branch 17942f0](https://github.com/efs-project/sdk-v2/compare/eb9f626...17942f0) now available.** `pnpm gates` exited 0 at the exact SHA (Node 24.21.0, pnpm 12.6.0), with a clean checkout and both rebuilt archive hashes equal to the probed pair. SDK integration: 1,314 passed, three skipped and one **expected failure**: the selected `lookupEntry` / `resolvePath` row doesn't expose the listing row's `typeId` (`listing-ids.test.ts:1030`, predates this fix). Also eight fixture, 15 Solidity and 11 conformance tests passed. Evidence: `shots/core-cut-1213.IiDCzlxA/publisher-gates-AtYGN3/`. [Client handoff](2026-12-12-pm-to-codex-work-handoff.md#sun-dec-13--foundation-first--read-before-any-further-build-or-release). The client worktree checkpoint `1253c93d` re-recorded the prior pack, **not this one**.

## Two interruptions on one ledger

**10:51 CST · The data survived and the next edit worked.** Shanghai loopback with synthetic accounts, chain ID 14853 locally, one node, no reset. [Operator tools cd09ecb](https://github.com/efs-project/contracts-v2/commit/cd09ecbc25231001f01569da5b36c061d3ee067d) combine the two reviewed recovery changes. Used the rebuilt SDK `17942f0` archive. Its actual source pin is still `7ac9150`: verified all 204 SDK snapshot inputs against the operator commit; release SHA-256 `e43e11f995a0dc8d3851881b7ab55e19372430cfd39b71dd75d0038ba2098e07` unchanged. No client re-vendor for the operator change.

1. Deploy the root without sample files. After 73 mined sends, withhold a transaction lookup on each of six final read-backs. Operator stopped with `RECEIPTS_UNREAD`, no manifest. Healthy journal resume: **zero sends**, 836 checks. Reconstructed all 73 signed calls and compared mined transactions. This interrupted confirmation, not broadcast. Don't use sample IDs or `seedUrl` as evidence the files exist when `seed.sampleFiles` is false.
2. Add independent authors, conflicting names, corrections and old versions, masks and releases, folder marks, tags, comments, unfamiliar relationships and a contract publisher. Rebuild with fresh index stores and the same code. Drop the controller's reply **after** activation mined. The operator had no final manifest. Re-invoke using the journal: **zero sends**, 51 checks, one activation. Twelve upgrade transactions used 35,358,896 local gas in total (peak 7,926,346). An empty journal recovered the activation hash but not prior costs; zero accounted gas does **not** mean free. Contradictory or missing evidence failed closed.
3. Save both deployment manifests. The genesis manifest records the original activation. The new one describes revision 3. Keep their journals too. Don't silently follow the new configuration with a stale prepared write. The old SDK configuration and cursor were rejected and the revision-bound edit stopped before sending. Reloading with the new manifest, replanning, writing and reading the edit all worked.

| Local block | Publications | Admissions | Records | Binding heads |
|---|---:|---:|---:|---:|
| 97 before rebuild | 24 | 77 | 26 | 33 |
| 109 after activation | 24 | 77 | 26 | 33 |
| 110 fresh edit | 25 | 79 | 27 | 33 |

After node shutdown a separate offline check compared independently pinned inventories, not a continuation across execution sets. Identical contents through activation, then exactly one revised head. All 13 Types, historical and current bytes, both withdrawals and the independent binding checked. Eleven mutated snapshots refused per cut. Before/after the rebuild: 23 direct signed calls, then 24 after the edit. The other publication has only the outer transaction signature and a fixture-specific reconstruction of the contract action. No proof of the inner caller from a trace, independent inclusion or permission to import.

**Scope.** Same-process operator re-invocations against the same node, not power loss, reorg, public RPC behavior or a different future implementation. `NETWORK_HOLD` stays. On the exact merge tree `06d66fed62a962465de8442e7e4d8d68542290e0`: checks, formatting, sizes and release comparison passed; Foundry 1,762 passed / two skipped; tools 347 passed / two skipped including both upgrade suites in the run. Local evidence under `shots/core-cut-1213.IiDCzlxA/`: `operator-gates-rPpfvI/checks.json`, `operator-walk.mjs`, `operator-pair-1ZufID/{observations.json,paired.json,offline-result.txt}` and `operator-offline.mjs`. Local journals and synthetic signing fixtures are not release inputs.

## Three polls during Connect

**Keep the client rehearsal's wait before Connect.** The guest and connected readers agree on the choices; they need not ask the node identical questions. In a disposable Shanghai run with the comments seed code from client `8072e223`, SDK archive `17942f0` and local contracts checkout `cd09ecb`, all three TEST polls opened. The view tally was 0/1/1, featured 0/0/1 and wiki 0/1. The connected account had no vote and was ineligible. Two posters wrote the same sentence at the featured discussion. The second only needed to attach the text, and the two-author `textsAt` read was complete with both posters and one text ID. This was a direct SDK experiment, **not** a browser pass, a paid vote or evidence that the client adopted this SDK.

The experiment opened and read the three tallies concurrently at one fixed block, then repeated the reads with a voter, varying when the guest read could finish. The figures count HTTP requests / raw JSON-RPC entries, including guards, for those reads together. Each row starts with a fresh SDK. The second column is a scratch transport sharing pending, identical guarded body reads at that endpoint and block, not a product change.

| Schedule in the paired run | Independent | Shared |
|---|---:|---:|
| Guest settles before Connect | 76 / 164 | 76 / 164 |
| Guest overlaps without cancellation | 91 / 194 | 75 / 162 |
| Cancel guest before wiki body enters cache | 60 / 128 | 59 / 126 |
| Cancel after it enters cache | 63 / 135 | 63 / 135 |

The early cancellation saved **one** request (511 bytes sent, 2,802 received). Holding back the first wiki response showed the cost: the independent replacement finished during an 800 ms hold; the joined one waited until release. Both eventually returned the same answers. These are controlled orderings, not latency estimates. The larger savings in uncancelled overlap are not Connect savings. When a body was already cached the reader asked for its header instead. Changing only its first admission made that poll unknown before tally; its siblings survived. Don't cache publisher facts by content ID. Sharing alone doesn't make a recording deterministic. Revisit only with a measured need, caller cancellation, deadlines, endpoint failover and block isolation.

Local evidence in `shots/core-cut-1213.IiDCzlxA/`: `poll-overlap.mjs` and `poll-overlap-vtQ1Rt/`; `poll-join.mjs` and `poll-join-9hzxeJ/` (paired counts in `report.json`). No client, production cache or archive change.

## A different index and a write before recovery

**A changed implementation passed the interruption test; it was not a second release.** On `cd09ecb` with SDK archive `17942f0`, the local operator activated a different Shanghai RealmIndex and rebuilt both stores. Its signed transaction hash was in the journal. The broadcast response was lost after mining. A different account then published a new, execution-bound directory record with no binding change **before** the operator retried.

| Local point | Block | Admissions | Publications | Binding heads |
|---|---:|---:|---:|---:|
| Original populated ledger | 97 | 77 | 24 | 33 |
| Revision 3 activated | 109 | 77 | 24 | 33 |
| Late write, before retry | 110 | 78 | 25 | 33 |
| Replanned SDK edit | 111 | 80 | 26 | 33 |

One activation, no recovery sends with either the original or empty journal, no missing gas in the original. The activation event and `builtThrough` stayed at 77; current progress was 78. Missing or contradictory evidence refused. The old bound plan and both stale cursors failed. The fresh edit and a subsequent read of the late record worked. After shutdown, the independent replay checked all three retained cuts, the original publication prefix, exactly one appended direct write before recovery, then one revised binding, 13 Types and eleven negative controls per cut. Contract-origin evidence is still top-level only. This exercises a write **after** activation, not a catch-up race.

**Provenance finding.** Comparing the two full artifact sets before and after, only `RealmIndex.json` changed. Independently removing and checking the runtime's immutable values gave two distinct code hashes. A substituted runtime hash produced SDK `MISMATCH`. But in a loopback rehearsal, `artifactsMode: release` can describe just the directory format. With an unverified scratch override, the upgrade record and per-revision manifest still stamped the tool checkout's *predecessor* digest. See `tools/deploy-plan.mjs:67–92` and `tools/efs-upgrade.mjs:381–384,728,977`. This is **not** a failure of the network guard, nor a release-digest test in the SDK. Preserve genesis evidence. For unverified scratch inputs prefer a null per-upgrade digest with an explicit rehearsal warning, and test the verified case separately. Do not qualify a real successor without that successor's own pinned release. No change to the public hold.

Local only: `shots/core-cut-1213.IiDCzlxA/mixed-pin.mjs` (run from contracts), `mixed-offline.mjs`, `mixed-pin-chfS3h/{scratch-artifact-pins.json,independent-code.json,audit.json,observations.json,late.json,offline.txt}`. The temporary index is the earlier frame experiment, not a nominated release.

## First publication of a text versus who posted it

Two authors attaching the same words to a discussion both appear under `textsAt`. A by-ID caller asking `textsOf` a different question should get the **first** publisher of those bytes. A published, B attached and reused, C republished the same bytes. On SDK `17942f0` the honest result was A. A contradictory first-admission answer could substitute C or inconsistent publication evidence could substitute B. This affects by-ID text credit, **not** the discussion's own posters (`client 8072e223`, `thread-model.ts:129`).

The first local fix `1b2e236` uses the revision reader's independent record header, exact leaf and reverse publication checks. A stayed A; eight separate contradictions were withheld. In this repeated-ID example that cost 7 HTTP requests / 15 raw RPC entries instead of 6 / 12. One consistent endpoint is still not proof of chain inclusion.

**Review found two follow-ups.** On both the text branch and the paired `17942f0` poll reader, an isolated test endpoint returning an out-of-width publication ordinal or nonce threw an encoding error instead of returning unknown or trying the next endpoint. It did **not** produce a different vote plan. Keep the pre-wallet refusal on any failure. Also keep the file reader's immediate stop when the first guarded batch refuses the pin. Do not change the client pin for this work mid-rehearsal.

Local controls: `shots/core-cut-1213.IiDCzlxA/{credit-text.mjs,credit-text-Foonks/results.json,credit-text-UWhfMA/results.json,publisher-bounds.mjs,publisher-bounds-b2iT4T/results.json,ballot-width.mjs,ballot-width-GOqjgy/results.json}`.

### Review correction · 12:15 CST

SDK `729af50` on the local text branch passed independent scoped re-review. The writer reproduced seven regressions first; 61 focused unit and 34 integration checks passed after correction. The earlier full run was for `1b2e236`, **not** for this fix. The full run on `729af5035475858745dd11c7a3ca82b752be1788` finished 12:25 CST, status 0, clean checkout. 6,948 passing / 74 skipped; 15 Solidity; 8 fixture; SDK integration 1,315 passing, 3 skipped, one expected failure (`lookupEntry`/`resolvePath` row Type id). Rechecked the packed SDK hash `75944d8ca53ea446ea7bf66dfc14ba7d779ac5a9530901548dac452b836ddb12` and unchanged fixture. Local review branch only, not client adoption.

I unpacked the corrected SDK and fixture, checked the source files, all 204 contract inputs against `7ac9150`, and exercised those packages on disposable local chains:

- The thread keeps its own posters; the by-ID reader still reports A. In both the by-ID and ballot readers, eight conflicting histories and three oversized quantities per reader returned unknown, not a replacement author, vote plan or exception. The honest vote plan matched byte for byte. No vote sent.
- The guarded reader stopped on headers 1 and 3 respectively when the endpoint refused there. Previously both got to 9. With fallback it discarded the first refusal and independently read all 9 on the alternate. The honest historical file credit stayed A across every withdrawal, including when no occurrences remained. This says nothing about current endorsement or topic visibility.

Local evidence in `shots/core-cut-1213.IiDCzlxA/`: `pack-VTgoql`, `credit-text-dpokW7`, `publisher-bounds-oZKCfT`, `credit-ballot-8PRLx7`, `ballot-width-JhycZq`, `guard-cut-aD8Qpn` → `guard-cut-0TDXXM`, `credit-life-UOJWkX`, `text-gates-VX6t30`. No client repin. In client `c05883f1`, the SDK and payment flow are unchanged from `8072e223`.

## A vote remembered on one chain, forgotten on the other

**Hold the paid path.** Replayed with a library on local chain 31337 (block 83) and a separate local TEST counter on chain 14853. A vote was mined at count block 2; an honest second plan returned `UNCHANGED`. Then the same reader saw the real previous head and the estimate at that head. On both `17942f0` and `729af50` the SDK returned a *current* tally of 0 and `PLANNED` for that same vote at block 1. Even a fresh reader explicitly given block 2 and its hash via `atLeast` accepted 1 without trying its good fallback. One actual test vote in total per run. **No second send**, no browser involved, no evidence of duplicate counting. The problem is a stale read and an unnecessary paid attempt that might revert.

The file lookup and poll agreed. `integrations/biomapper/count.ts:162` supplied an external reader’s latest block without enforcing its own read floor. Checking the estimate against that same stale block did not protect the caller. Same-chain EFS pinning uses a different path. The names, graph, counters, data and contract release need no change for this.

Keep the two clocks separate. On `openPoll`, the caller's `atLeast` concerns the file. A reader for a different count chain needs **its own** last seen height. For a new count-side plan or tally, the caller’s explicit minimum belongs to the count chain. A historical tally at an exact old basis remains valid as history. If the chain reorganized, reconcile before spending; if its node is behind, try another and then report unknown, not zero. A successful receipt is distinct from a fresh tally; keep the client’s attempt and receipt floor.

Reproducer: `shots/core-cut-1213.IiDCzlxA/count-floor.mjs`. Real historical block and estimate via a local fetch shim, not a claim about a live endpoint. `count-floor-boJAzK/facts.json` (paired `17942f0`) and `count-floor-96zNTw/facts.json` (`729af50`) failed the expected refusal. The same-height wrong-hash probe also lacked the reorg marker. The first harness attempt stopped before the probe because receipt arrival was asynchronous; bounded receipt waiting fixed the harness.

## Three tags, one moment

**An EFS gallery can answer “clouds AND beach AND towel” directly. It can also invent a match by asking three correct questions at different times.** This is the [Foundations example](../Designs/efsv2/efs-foundations.md#what-look-here-for-everything-promises), tested on small local data without an indexer. It needs a better SDK read helper before use in a busy gallery, not another mandatory ledger write.

Three authors made statements about Files and a specific earlier revision in `/efs/gallery/`. The two named authors had opposite opinions about one File. With A first we found two results; B first gave three. Adding Everyone after A and B admitted another author's item but didn't undo A's denial. Releasing that denial let B's positive stand. A visitor's negative counted only when that visitor was earlier in the Lens. The old revision qualified; its replacement and the File itself did **not** inherit its three tags. The files were tiny byte fixtures, not a test of image rendering.

We compared paged exact-topic listings, a single listing plus point checks for the other two tags, a scratch batched variant, and reverse lookups on six exact IDs. Five Lens/state cases agreed. A pretend service offered two false hits and omitted a true one. The point checks removed both false hits but could not tell that a match was missing. Even a correct service watermark wouldn't find it. No hosted service or large catalog was tested.

| Fresh read on the same library | List all three | One list + SDK `tagAt` | One list + experimental pinned batch |
|---|---:|---:|---:|
| A, B | 17 / 46 | 19 / 36 | 8 / 25 |
| A, B, Everyone | 35 / 82 | 29 / 62 | 14 / 47 |
| A, B, Everyone · two entries/page | 67 / 136 | 42 / 84 | 27 / 69 |

HTTP requests / logical RPCs, including basis checks, not gas or latency. First two rows use up to 50 entries and 50 returned rows per page. The chosen seed, towel, wasn't guaranteed the smallest list. Sequential point lookups can actually cost **more** round trips. The experimental path uses the SDK's internal guarded calls, up to 16 requested calls per batch plus guard work (heads and counts separately), checks first stance and exact target, and rejects omitted or duplicate replies; it accepted reversed replies by request ID. No public batch API yet. Forward walks required final COMPLETE on one block and continued through empty `UNFINISHED` pages. `lensTagsOf` reports exhaustion and deduplication, not a coverage certificate.

**Counterexample for any new View.** The File had towel the entire time. It had clouds but not beach. Remove clouds. Then add beach. The two point checks, one made before the first change and one after the second, both honestly said yes. No single state had all three. Guarded calls pinned to each of those three blocks excluded it, including a historical retry after the last write. Separately, a resumed Everyone page stayed at its original block when a new `tagAt` read advanced. A minimum height is not an exact snapshot.

**SDK recommendation:** pin the seed and all checks to one verified deployment and canonical block hash; bind the exact Lens, target level, query and cursor. Never silently switch to latest on a missing historical block. Return matches with evidence, continuation and coverage. A verified subset is still partial. Use broad search to find candidates, not to turn omissions into absence.

Local evidence: `shots/core-cut-1213.IiDCzlxA/gallery-check.mjs` on SDK `729af50` and `76fe4cd`, contracts inputs `7ac9150`, `gallery-check-{Y0s1sA,wTshQb}/facts.json`. Small pages: `gallery-batch-t5EWvj`, `gallery-jf5bkE` on `729af50`. Early harness runs expected a nonexistent reverse coverage field or used a wire-manifest key for a normalized reader address. Corrected the probes, not the product. No client change.

## One count reader, one timeline

Local SDK `76fe4cd4c69227c044d31359135c8ec786a628c7` on `729af50`, includes first-publisher checks, not the separate ambiguous-link experiment. Task review and independent branch review approved the code. **The matched browser still has to adopt and rehearse it.** With SDK and fixture unpacked from the candidate, same 204 inputs pinned to contracts `7ac9150`:

- [The old failure](#a-vote-remembered-on-one-chain-forgotten-on-the-other) now returns UNKNOWN / BEHIND on the stale endpoint for the next tally, repeat plan and caller-specified minimum. With a good second endpoint the plan immediately returns UNCHANGED at count block 2. At the explicitly requested **historical** block 1 the total is still 0. A wrong expected hash raises the reorg marker. If all counters lag, the file itself is still PRESENT with unknown gate and no count basis. No count ID, entry, receipt or ballot format changed.
- With one lagging node and one wrong-chain or unreachable node, in both orders, the result kept the other error and both attempts without polling or estimating (the branch review's follow-up). The eight contradictory first-author cases were still refused; normal poll cost unchanged at 25 logical calls / 11 HTTP here.
- The floor belongs to one reader, not every instance, browser or device. Preserve the count receipt block **and hash**, and supply that minimum on the count-side read after reload. Passing it into the file open would constrain the wrong chain. Supplying an explicit old basis is intentionally a historical read. It is **not** a fresh check. A new plan at a different count block needs matching eligibility and choice again or another review.

### Before spending on a poll in a shared place

The key test uses two local Anvils, a synthetic voter, a TEST gate, an author’s theme poll and a higher-priority author putting the **same bytes under the same name** in `/efs/votes/`. It uses the public SDK in a scratch client, not a production browser.

1. Re-read the exact name in the original folder under the full ordered, listed Lens. Open the selected target under its entry author for this shared path. Require the same canonical file block hash or restart. Check entry author, binding revision, file subject, chosen HEAD author, exact revision, first publisher and poll ID. Reopening the old File alone *still* produced the old plan when the place had switched.
2. Recheck the count chain, counter and gate (including code and label), voter eligibility and prior choice at the open’s count basis. Replan with a count minimum, check the same basis and no reorg marker, and compare choice, account, calldata and fee bounds. Changed option, too-small prior gas limit, lost eligibility, a reorg even after eligibility returned, the competing name and a stale count source **each stopped before a wallet request**.
3. Fresh consent to the new selection: one simulated send. The early hash callback interrupted the wait, returned SUBMITTED, and a second reader with the receipt floor saw the new ballot 1, old ballot 0. Same choice UNCHANGED; change of choice still plannable. No automatic retry. This does not close the browser's pre-hash lock or reload problem, or make two chains and an intervening wallet prompt atomic. It does not check real fees or a human credential.

Evidence: `shots/core-cut-1213.IiDCzlxA/`, `pack-OMQSOw`, `count-floor-RBWvbk`, `count-mixed-zYN3px`, `credit-ballot-ZEvxSF`, `review-boundary-11Zm3w`; scripts named after each run's prefix. `count-gates-kw9RXg` · `pnpm gates` passed at the clean SHA, including 6,958 unit/browser (74 skipped), 1,318 integration (one expected failure, three skipped), eight fixture, 15 Solidity tests and packed consumers. Rebuilt hashes match the pair in Landings. No permission to spend.

**Client compatibility, not adoption.** Checked the two committed archives at client `0c653555` (still `eb9f626`) by SHA-256. The `76fe4cd` SDK exports, dependencies and 14 public declaration entry files matched. Ran TypeScript 7.0.2 on `apps/web` and `tools` including test sources, against an isolated export of that commit with the new SDK and fixture substituted. Both passed (`type-consumer.mjs`, `consume-01ztOk`); the first two scratch layouts omitted workspace-specific dependencies. This is not a fresh install, browser run, or transcript test. The named client commit does not yet use the early hash callback.

### A receipt must identify this attempt

**Separate from stale reads.** On the exact `76fe4cd` pack, a mock wallet returned hash D. A mock RPC returned a receipt for **E**. With status zero the SDK returned REVERTED **for D**; with status one it returned COMMITTED **for D**. A missing transaction hash, wrong sender or counter, short hash and invalid block hash also passed. `send.ts:69–95` takes the block number and status but not the transaction identity. At client `0c653555`, `poll.ts:1125` clears the attempt on REVERTED. A contradictory reply could therefore unlock a prompt that should still be held. This did not send funds or reproduce a failure on a real endpoint.

The early callback carries the **transaction** hash. Today's terminal return includes the height but **not the block hash**. The scratch test above read the receipt separately. Keep those two hashes distinct. Require correspondence before clearing a lock; contradictory evidence must retain the original hash and claim. A matching receipt is not finality, proof against an entirely dishonest RPC, or evidence of a visitor's current choice.

Evidence: `shots/core-cut-1213.IiDCzlxA/receipt-correlation.mjs` and `receipt-correlation-bE7Dtf/facts.json` (18 synthetic cases, no network). SDK follow-up, no contract changes.

**Real receipts on two disposable chains.** Vote at block 2, change choice at 3, retract at 4. We deliberately supplied the first receipt during the second wait: correct chain, voter and counter, wrong transaction. The old SDK reported the second transaction COMMITTED **at 2**, even with the first call's gas. Reading the proper second receipt and counting independently showed the changed choice at 3. No automatic retry. `receipt-loop-Aq09l2/facts.json` is the failing control; an earlier version of the probe did not wait for the second receipt to appear.

## Release bytes follow the changed code

The [different-index rehearsal](#a-different-index-and-a-write-before-recovery) uncovered an operator attribution error. Local contracts branch `codex/2026-12-13-upgrade-source`, `7eeadf7a6658c370709c4b15d35ff1a2d000e474`, fixes this on top of both deployment and activation recovery. **There is no change to the contracts or to any of the SDK's 204 pinned input files.** Record the operator commit separately from the protocol snapshot `7ac9150`.

- Directory layout does not confer a release identity. Unchecked local overrides warn and leave the upgrade digest null in the preview, record and per-revision manifest. The original deployment keeps its original digest. For checked sources, the manifest bytes actually hashed supply the runtime and creation-code hashes for the units used, including indirect dependencies. An inconsistent checked source is refused, not silently downgraded. This doesn't independently authenticate ABI, immutable layout or the release author.
- Review caught two gaps. Simulating two different reads of a manifest let a mismatched TypeRegistry pin through; after correcting direct callers, a RealmGenesis mismatch still passed through the execution-set helper. Both cases had sent two local transactions. Runtime and creation-code disagreements now stop **before a send or journal**. The checked, separate source works without an unused gateway. Both scoped re-reviews and final review are complete; no remaining important issue. Clarify “units used match” in operator docs at next touch.
- Fresh two-interruption run: 73 unique local deployment transactions, zero resent after the missing receipt became readable. Populated ledger, intentionally changed index, interrupted activation at 109 through admission 77, another author at 110 through 78. Recovery sent nothing; the SDK's next edit got to 80 at 111. Stale cursor and wrong-code pin refused. After stopping Anvil the independent reader accepted three snapshots, each with 33 heads and 13 Types, and rejected eleven mutations per snapshot. Scratch replacement, **not** an approved successor. An archive and these checks don't prove chain finality or transfer someone's authority.
- All nine offline gates at tree `1391577d`: 1,762 Foundry and 354 tooling tests passed, two skips each. 99 release documents checked. PM used the same earlier SDK `17942f0` for this operator control, not a vote client. Local evidence: `shots/core-cut-1213.IiDCzlxA/source-transitive-f1O3WX/checks.json`, `transitive-pin.mjs`, `transitive-offline.mjs`, `transitive-pin-GNCntf/audit.json`. Keep NETWORK_HOLD; before any real upgrade require the intended successor's independent pin and rehearse **that** exact release.

## Eligible is not the same as a known gate

**Action for the active client branch.** On `feat/2026-12-13-vote-c` in progress on `10d5e37a`, read-only snapshots of `poll-model.ts` (SHA-256 prefix `40a5e4f7`) and `poll.ts` (`cbe61772`). Not a finding on a completed PR. Two disposable chains, grant already set, one voter. Fresh TEST open and a real SDK plan; then perturb only the next open. The actual client functions `viewOfOpen`, `basisForCount`, `ballotOf` and `mayStillVote` were imported by a scratch observer. It didn't invoke the component or wallet. Same result with the branch's packed `17942f0` and candidate `f226277`:

| During fresh open, then RPC works again | Label | Count block pinned by open? | Eligibility in tally | Model decision |
|---|---|---|---|---|
| Healthy | TEST | Yes | ELIGIBLE | send |
| Code read failed | UNKNOWN | Yes | ELIGIBLE | **send** |
| External head unavailable | UNKNOWN | No | ELIGIBLE | **send** |

The open preserves the readable file. A subsequent tally can reach `eligible()` without verifying the gate or knowing the block used for its code. When there was no external basis the model lets the tally try latest; that's useful for display, not for paid consent. Checking only `mine.eligibility` does not catch this. No vote sent. No evidence of public harm.

For the vote action, require a fresh gate label and counter identity matching the review, an actual count basis on the right chain (file basis is appropriate for same-chain), and voter and tally at that basis. On either fault, let the visitor refresh, **zero wallet prompts**. Never trust a payment just because the button can be displayed. A take-back still doesn't call the eligibility gate: keep the independent counter, ballot and prior-choice checks. Verify the new guard both in the model and at the wallet boundary. Local evidence: `shots/core-cut-1213.IiDCzlxA/gate-transition.mjs`, `gate-transition-Hm9fql` and `gate-transition-1pOw8x` (the negative assertions failed as expected).

## Exact vote receipt on the combined pack

Local SDK `f226277d6f443840f2c35b96733ca66dfd6cab91` atop `76fe4cd`, inputs unchanged. Terminal vote, retraction and test-allow outcomes check the wallet's transaction hash, account, destination, receipt block and status. A contradiction stops with AMBIGUOUS, original hash retained. A matched receipt returns its block hash as well as its height. This doesn't add RPCs or change the early callback. **No automatic retry on ambiguity**, including a missing wallet hash. The pre-existing generic retry hint on that last case says transient; that's a separate SDK correction for the next work on the send path, not permission to re-send. Client `sendOutcome` keeps AMBIGUOUS locked.

The [two-chain control](#a-receipt-must-identify-this-attempt) now correctly returned AMBIGUOUS for the second wallet call. A separate read of the actual receipt and result showed **one** choice, changed from 1 to 0. Retraction succeeded and the total became zero. Three callbacks and three requested sends, with no retry. Both the initial vote's and the retraction's block hashes matched the receipts. Rolling back the test chain gave BEHIND; replacing blocks up to the old height flagged the changed hash. This is detection on an explicit read with the receipt minimum, not proof of inclusion.

Both independent reviews passed; 86 focused unit and 46 Anvil tests. Packed controls: 26 synthetic receipt cases, including mixed-case hex, wrong sender/destination/transaction and malformed receipt fields, plus shared-name takeover, changed choice, lost eligibility, changed fees, count reorg and abort after the early callback. The same published entry declaration files and package dependencies; TypeScript 7.0.2 accepted the actual two consumer projects from client `0c653555` in an isolated export. The SDK **does** add optional block-hash fields to result types. The actual client still needs the [gate check](#eligible-is-not-the-same-as-a-known-gate).

Local: `shots/core-cut-1213.IiDCzlxA/` → `pack-0PwdPs`, `receipt-guard-zfSFrC`, `receipt-loop-chgOjd`, `review-boundary-Na62iH`, `type-receipt.mjs` → `consume-0n0UmU`. Full `pnpm gates` exit **0** at 13:37 CST on this clean SHA (`vote-receipt-gates-t6VSUj`): 6,985 unit passed, 74 skipped; 15 Solidity and 8 fixture passed; 1,318 SDK integration passed, 1 expected failure, 3 skipped; `smoke-foundry` passed. The generated SDK and fixture match the archived SHA-256s in `sdk-f226277.j1Lvd5`. Rechecked 204 contract inputs against operator branch `7eeadf7`. These are SDK checks; no claim of a matched client build or paid authorization.

## One named ballot at a time

**13:49 CST · before a paid vote on a setting.** Two entirely honest reads can let the vote through when the named setting never selected that ballot during the check. On a shared path with B ahead of A, the person reviewed A’s File F, revision R, at `wiki.poll.json`. We then checked every block of the preflight:

| File-chain block | What that name actually selected | What a split reader kept |
|---:|---|---|
| 84 | A’s F, now R2 | Same name, entry author and File F |
| 85 | B’s replacement G | — |
| 86 | Still B’s G; A put R back on F | Exact F looks just like the review again |

In a scratch source export of client `766c77c9` with SDK `f226277`, the actual `placeStillSelects` said **same** and `mayStillVote` said **send** on those two halves. A second name lookup at 86 correctly said **changed**. Eligibility was known and the count chain did not change. Zero votes requested or sent. This exercises those two functions, not browser events. This is distinct from the inevitable possibility that someone changes a setting *after* a coherent read.

**For the client owner:** retain the successful lookup’s **file-chain** basis and compare chain, height and hash to `openPoll().basis` before a place-based send. On mismatch, retry just the reads once or return to review; no claim, wallet request or retry of a transaction. Keep the wider place Lens, narrow ballot Lens and separate count basis. Never compare the file height to the counter height; `atLeast` alone does not pin either. Exact ballot links that don't claim to decide a place need no extra place lookup. No change to today's SDK exports is needed for this check.

Local negative control: `shots/core-cut-1213.IiDCzlxA/place-turn-3xya6N/facts.json` (intentional failing final assertion). The independent [one-snapshot control](#before-spending-on-a-poll-in-a-shared-place) already refused a mismatch.

## When a gallery never existed

**13:46–13:49 CST · a real counterexample to [the same-snapshot rule](../Designs/efsv2/efs-foundations.md).** On packed SDK `f226277`, B tagged Y then X at `/efs/gallery/`; A hid Y. A reader prioritizing A then B received X on page one (84). A then hid X (85) and took back the denial of Y (86). The second page gave Y and said **COMPLETE**. The real lists were X, nothing, Y. Nobody could have seen both at once. Ending this Lens with Everyone correctly stayed at 84. No hash lies, log index, synthetic RPC answers or faulty contract required.

There is a second route. Publishing a SAME connection just after the reader obtained its block made a merged query include the new topic's File at the **older** block, with or without Everyone. A fresh read had the two rows; the earlier one should still have one. The options carrying the verified pin were copied, losing the private association. A per-page contract result, a valid cursor and deduplication are not a cross-page snapshot. Work is isolated from the package already in client integration: carry the first block through these SDK walks and the merge's *inner* reads; if unavailable, restart visibly. No storage change or data wipe indicated.

Negative controls on the packed SDK: `tag-turn-Rp6F9V` and `join-turn-qJXkLQ` under `shots/core-cut-1213.IiDCzlxA/`. These are SDK findings, not evidence of either sequence in the demo site.

## The twenty-second page

**Dec 13 · local pinned workload.** One visible File, B’s oldest tag at `/efs/gallery/`. A comes first in the Lens, B last. B tags 512 other targets (synthetic addresses); A denies each. Then **both release** every one of those statements. The 62 intervening principals in the wide Lens never said anything here. Count from cold, SDK `f226277`, default paging, only Files and revisions accepted, including identification and block checks. Every trial below ended at the same single File; no movement during a walk.

| Read | First matching page | Pages to finish | HTTP / logical requests | Response bytes |
|---|---:|---:|---:|---:|
| 64 authors, fresh | 1 | 1 | 7 / 15 | 21,892 |
| 2 authors, 512 hidden | 2 | 2 | 12 / 24 | 39,672 |
| 32 authors, 512 hidden | 11 | 11 | 59 / 109 | 288,109 |
| 64 authors, 512 hidden | 22 | 22 | 113 / 206 | 736,115 |
| 64 authors, 512 released | 22 | 22 | 113 / 206 | 736,003 |
| 64 + Everyone, 512 released | 22 | 35 | 212 / 391 | 1,029,425 |

At 64 + Everyone, twelve pages explicitly said **UNFINISHED**. Looking up the **known** File instead took 4 HTTP / 8 logical requests (9 logical with Everyone). An append-only inventory can bound each step and still be poor at finding the first useful row. A release isn't compaction. The limit of 16 *more* automatic pages in client `766c77c9` (`read-again.ts`, `topic.ts`) would end before page 22 at these SDK settings. Preserve “Keep looking” for a nonterminal empty page. This isn't a measurement of that client's view settings or a public provider.

Reproduce: `shots/core-cut-1213.IiDCzlxA/long-churn.mjs` → `long-churn-iaNrhX/facts.json`; intermediate 256 in `churn-EiCwzj`. On the graph [decision experiment](2026-12-13-relationship-discovery.md#decision-experiment), compare **time to a real row** for sparse and dense authors as well as the cost to finish. A known exact target and finding targets are different jobs.

### Count people who have ever spoken, not just positive statements

**Scratch only · 14:13–14:16.** On SDK `13da26d` with the new origin checks, the 64-author Lens can scan only 12 entries per reader call here (48 by default per SDK page). The request budget scales down with Lens width, not with how many authors actually spoke. For an exact TAG lookup on a fixed topic I tried asking the contract which authors had ever made **any** statement there. Skip only a positively covered **zero lifetime count**, retain the original ranks, compare the complete resulting rows including author, decision number and target. No extra writes. The totals include four batches of 16 count reads plus the cold checks.

| Matched workload, 64 named authors | Full → narrow HTTP | Full → narrow RPC | Full → narrow pages |
|---|---:|---:|---:|
| One File, no churn | 7 → 12 | 15 → 84 | 1 → 1 |
| 128 masked targets, two active authors | 38 → 13 | 72 → 86 | 6 → 1 |
| 192 masked targets, two active authors | 55 → 13 | 103 → 86 | 9 → 1 |
| 256 masked, plus 30 other maskers | 74 → 44 | 138 → 143 | 12 → 6 |
| 256 masked, plus 62 other maskers | 76 → 81 | 142 → 211 | 12 → 12 |
| 512 masked plus one hidden File, two active | 134 → 18 | 248 → 95 | 22 → 2 |
| Same after releasing the 512 pairs | 134 → 18 | 248 → 95 | 22 → 2 |

**The bad shortcut changed what a person saw.** At the masked cut, all 513 of A’s positions were denials, so the live count was zero. Discarding A based on that count exposed the File they had hidden. A first mask gets an entry just as a first yes does (`LedgerApply.sol:281`, `RealmIndex.sol:459–475`, `IndexReplayDecoder.sol:171`). The count never drops on release. An independent reader checked the direct, replay and carried-store paths. A reordered response batch still worked; a missing or duplicated reply and a changed snapshot all stopped the shortcut.

**Recommendation: keep normal reads cheap.** These results do not support paying for 64 probes by default. For wide, sparse, deep reads, compare a single bounded contract-side summary or compact exact-scope reader with this scratch approach and the unchanged baseline. Don't skip an author on a missing or uncertain count. Validate the original Lens first, carry the original order/rank and sealed mapping for its entire walk, and bind both count and rows to the identical block. A fully silent Lens needs its own handled outcome. Pruning a Lens for rollups, merged topics, other purposes or Everyone hasn't been justified. This asks an RPC about the reader's interests, and trusts it for state; it isn't a proof.

Local: `thin-lens-HPbtYI`, `threshold-TsPqft` in the same scratch directory. Exact-scoped public tag listing plus direct `TopicLookupReader.entryCount` via the SDK's internal transport. No shipped shortcut, private-service benchmark, or wallet involvement.

## Two tabs are two wallet requests until proved otherwise

Claude's [14:15 correction](2026-12-12-pm-to-codex-work-handoff.md) is a paid-send blocker. On the WebKit replay at the client rehearsal head, `humanode-panes.spec.ts:899` saw **two** requests before it intentionally released the held one. In `tests/e2e/chain.ts:880–892`, the counter records a wallet invocation *before* waiting on the hold. Independent check of the retained failure in `shots/2026-12-13-two-sends-webkit/`: a late replay miss at teardown cannot explain away the earlier assertion. These were **simulated wallet requests**, not evidence of duplicate payments. The lost-update mechanism isn't established by that log.

Keep the test and the [shared storage scope](https://www.w3.org/TR/web-locks/) explicit. Require one atomic readwrite transaction that wins **and completes** before sending, not a check in a tab’s memory. Add the serial case: stall tab B after its final read, let A confirm and release, then let B try its original review. A unique active claim alone won’t recognize a review superseded before it could claim. Keep a generation across clear if invalidating outstanding reviews; a new intentional change must remain possible. The [IndexedDB scheduling rule](https://www.w3.org/TR/IndexedDB-3/#transaction-scheduling) covers the **same** database. [Safari private tabs can have independent sessions](https://webkit.org/tracking-prevention/). Test isolation deliberately and don't promise browser-wide exclusion across stores.

Separately, synthetic responses on `f226277` to both vote and TEST allow: 4 malformed or absent hash forms × 2 calls correctly said AMBIGUOUS, but the general retry hint was “transient”. No second attempt, callback or receipt read. Keep the attempt until reconciled; controls for a disconnected wallet and explicit refusal differed as expected. `bad-hash-LEfLD9/facts.json` is an intentional failed assertion on those eight hints, not the cause of WebKit's two sends.

**14:20 update:** Claude's PM reports the separate two-page [storage experiment](2026-12-12-pm-to-codex-work-handoff.md#landings) (`26d72418`, no app or chain) did reproduce double claims under a shared Web Lock in Firefox and WebKit. IndexedDB had no double claims in those runs. This independently explains how the assumption can fail, not a trace of which stored claim the app read. Test the actual build. Dropping legacy holds is reasonable **only** while the old builds have no real paid holders, are retired on reset, and never get offered as public paid sites.

## Stable tag walks on the candidate

**Local SDK `577126a` over `f226277` · same contracts snapshot `7ac9150`.** A completed listing now describes the block at which it started. New facts belong to a **fresh** listing. Named, Everyone, Raw, text, inverse and merged tag pages retain the original block; the merged read resolves synonyms there too. An incompatible explicit minimum or unverifiable cursor means refuse the continuation. If the origin becomes unreadable, discard collected rows and restart. Some later RPC failures carry their own error instead of a specific stale code. No extra durable state, Core change or repin for this work.

- The opening regression test produced 10 failures plus a separate newer-minimum case. The first remedy (`13da26d`) passed its full suite but a reviewer found an alias to mutable nested cursor state. In `tag-reuse-w8T80V`, changing a nested value **after** calling resume combined X and Y again, both with and without Everyone. Now a resume checks and uses one private copy. Eight further regression cases failed before that fix. 110 focused tests passed after it; 6,985 unit checks passed, 74 conditional skips. Independent re-review closed both findings. Full gates on the final commit still running at 14:21.
- PM cold tests from `pack-4TXy6I` (`shots/core-cut-1213.IiDCzlxA/snapshot-queue-ST67QO`): `tag-turn-oeBbAj` and `tag-reuse-HDSwuM` yielded X alone throughout the old walk; both `join-turn-x3eL9q` schedules returned the original block and row during a change, two rows only on restart. Client main `0c653555` web and tools compiled with the package in scratch (`consume-1CxYLr`). Not client adoption or a vote rehearsal. Keep `f226277` for the existing client integration.
- `long-churn-RSmViV` completed all 16 scenarios with exactly the expected File in each fixture. At 64 named authors and 512 masks, **still 22 pages**; verifying the old block on 21 resumes raised 113 HTTP / 206 logical calls to **134 / 248**. This is why the sparse-reader comparison above matters. The SDK is now safer, not faster.

**Next boundary:** `file-resume-4j5QuF` on `13da26d` showed a related File lookup issue outside the tag changes. Mutate before calling: refused. Reuse the nested state during the read: block 83 and an RPC error, not the expected File at 82. **No wrong File was accepted** in this trial. Check all shared File, folder and subfolder continuation paths before claiming equivalent protection there.

**14:54 CST · SDK gate closed on `577126a`.** `tag-cut-gates-aSsTab/result.json` exited 0 at 14:31:40 on the exact clean head. Unit/browser 6,985 pass (74 skipped); SDK integration 1,336 pass, one expected failure, three skipped; fixture integration eight pass. Both tarballs match the independently exercised `pack-4TXy6I/receipt.json` SHA-256 values. Kept local; adopting it would need an explicit client pin and new checks. No new contracts inputs.

## Two tabs submitting the same plan or different work

**14:58 CST · direct SDK calls, not the client UI.** Debrief for Claude PM's two save questions. From the exact `sdk-f226277.j1Lvd5` SDK/fixture pair (both checksums asserted), two fresh tabs share one real IndexedDB journal. The plans are tag writes on one local deployment, either the same plan twice or different topics at the same principal nonce. Hold each writer at its last account check, after preflight, then finish A before B. No signatures, real wallets or broadcasts. Repeat in headless Chromium, Firefox and WebKit.

| Controlled schedule | Trials | Mock send requests per trial | What both tabs read back |
|---|---:|---:|---|
| Web Locks present, same plan or distinct | 6 | 1 | B returned BUSY; A's hash retained |
| Locks API hidden, same plan | 3 | 2 | Both returned SUBMITTED; only B's hash survived |
| Locks API hidden, distinct plans | 3 | 2 | Both attempts kept, both with the same ledger nonce |

These are forced schedules, not rates of failure. The unsupported case was simulated by masking the API on the page, not by changing origins. Reproduce locally: `shots/core-cut-1213.IiDCzlxA/two-saves.mjs` → `two-saves-wxFqmM/facts.json`. This exercises real SDK planning, send, IDB, locks and local chain reads. The browser has a synthetic wallet that only returns test hashes. Claude's nine [journal-pattern trials](2026-12-12-pm-to-codex-work-handoff.md#landings) and this test are complementary. Neither covers all reload/recovery schedules. With Web Locks, A holds the lock across its wallet prompt; B does not wait by default.

**Recommendation:** on the current path support writes in a secure Web Locks-capable context; keep browsing and inspecting old attempts available. Do not count on simultaneous writers when `crossContext` is false: `web/journal.ts` creates its local lock per instance. A reservation for a future lockless SDK must compare the exact prior attempt including its version and the competing decisions in the same write transaction, not a blind upsert. Keep the head/receipt checks outside. If the decision changed underfoot, stop before the prompt. Use one committed reservation for a batch. An unanswered prompt can still be active. Stale recovery must not overwrite a different attempt; changing only the submission step cannot ensure that.

**A second hole, even with one writer:** the current save hold asks the endpoint for the earlier transaction receipt; an unrelated transaction's receipt must not free the hold. In `save-check-G2oGDA/facts.json` (same pair), missing hash, another hash with success and another with revert all let B prompt. A genuine null held B and the matching revert allowed B. Five malformed wallet answers including a stringifiable array and [the zero placeholder](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_sendtransaction) also looked submitted. In both probes we controlled responses; this does not establish a provider actually returned a bad receipt. Keep the vote receipt fixes separate from this ordinary Files issue.

## Checking the actual transaction before freeing a save

**15:10 CST · local SDK branch, separate from integration.** One more test shows this matters *with* Web Locks. Tab A finishes its request and releases the lock. Only then does B start. Using the exact `f226277` pack in Chromium, Firefox and WebKit, an injected revert **for another transaction** released A's hold in all three. A new save then asked the mock wallet again. This is a controlled bad response, not a report of a chain sending one.

| After A, same storage | Expected B | f226277 | 2ae7789 |
|---|---|---:|---:|
| Same plan again | Old hash; no new request | 3/3 | 3/3 |
| Different plan, no receipt | Hold pending | 3/3 | 3/3 |
| Different plan, matching mined revert, mixed-case hash | One new request allowed | 3/3 | 3/3 |
| Different plan, different transaction's revert | Hold unchecked | 0/3 | 3/3 |

`shots/core-cut-1213.IiDCzlxA/`: `staggered.mjs` → `staggered-hmzmNq`, `staggered-2ae7789.mjs` → `staggered-muCRiy` (same script, different pinned archives). Synthetic providers only. Separate pack checks on `pack-GOXlnO`: `save-check-2LVvRC` 11/11, `wallet-zero.mjs` → `bad-hash-3KYjvb` 16/16 vote/TEST allow responses including explicit refusal. No missing/malformed/zero response used as a submission hash, no transient retry advice on ambiguity. Unchanged contracts and fixture. Temporary TypeScript consumption from client `a821dd79` passed for web and tools; no vendor change. Not an app rehearsal. 107 unit and 64 scoped integration checks passed; first full check timed out on the unchanged 2,000-candidate Everyone test, passed separately. Do not count the earlier pack on disk from before the timeout; re-built and checked changed sources against archive. Whole review requested one further change to recovery advice; require checks on the corrected head.

**What changes:** reject an unusable wallet answer as evidence, not as a payment failure. Check each receipt against the requested transaction before trusting its status, try another endpoint on inconsistent batches, and clear old evidence on an explicit new attempt after a funds refusal. No new node, record, callback, journal schema or account policy. This tests correlation, not finality or RPC honesty. Older reports with valid-looking hashes aren't retroactively authenticated. `unanswered` is the existing name for **no hash recorded**; the wallet could still have sent the transaction. Verify activity before any override. Public preview still requires the actual client handling and a single reviewed integration pack.

## The vote claim store on three engines

**Vote store only, client branch `949dca4f`.** `claim-browser.mjs` → `claim-browser-5kFD3p/facts.json` bundled the actual two storage modules without running the app. In each engine a simultaneous pair got one taken and one held; clear/mark from an old attempt couldn't damage a replacement. Store alone did accept a fresh take following a clear, and a different hash for the same attempt replaced the first. Store refresh created a database in an empty context; a simulated denied indexedDB property access threw. These last observations identify call-site obligations, not proof the app requests a second vote. Test the delayed review between preflight and claim. A fresh intentional change of vote must remain possible.

## A correct folder made to look empty

**SDK read defect reproduced on `eb9f626`, `f226277` and `577126a`.** Two authors put `cover.md` in `/efs/gallery/`. Get a budget-limited continuation through [Alice, Everyone]. If the caller changes progress before handing it back, the SDK correctly refuses both reads. Change progress on the same object *after* calling resume but before the SDK finishes, however, and the point answer changed from PRESENT to ABSENT_PROVEN, while the folder page changed from COMPLETE with `cover.md` to COMPLETE with no rows. Same block hash and data throughout. Reproduced by a synthetic caller; no evidence of this mutation in the current client. A continuation seal is useful only if the SDK consumes precisely what it checked.

Reproduce from `shots/core-cut-1213.IiDCzlxA/file-mutable.mjs`: `file-mutable-ywyYhO` (both packages compared byte-for-byte against client `a821dd79`), `file-mutable-4K0VeM` and `file-mutable-e0YNZW` respectively. Prior `file-resume.mjs` changed the pinned height in flight; this case is stronger. Make an SDK-owned snapshot **before** the first await, verify that snapshot, keep it through retries, and never share an iterator's own next step with a caller. Test lookup and folder, path, child discovery, historical and saved-version continuation consumers. No ledger rewrite, public deployment or data reset is indicated.

The same problem affects navigation, not just files. `child-mutable.mjs` → `child-mutable-zEgqGm` on `577126a`: the marked child `gallery` disappeared on resume with a “complete” empty result. No mutation before a call was accepted. All three cases are required controls on the fix.

## Hashless does not mean unsent

**15:14 CST · reviewed follow-up `5ca4f10` on the local SDK only.** The first correction held a second save but said the wallet had never answered. A zero hash can follow a broadcast. In the corrected wording, check wallet activity and reconcile before considering any explicit override. Reject any request still open. Another submission can compete with the first and cost a fee. Keep the existing `unanswered` field for compatibility; neither change the journal nor infer that an old, unusable stored hash is permission to send. The client has its own strings; SDK changes do not update them. No-lock writers remain a separate issue.

- Independent whole-branch review flagged that advice; a second reviewer checked the fix. 38 focused unit/docs and 21 integration passes after the correction. `save-advice.mjs` rejected the original “never answered” advice on `2ae7789`. New check includes a different plan after each invalid reply and counts wallet requests.
- `pack-xuflaw/receipt.json` (same local evidence root), SDK SHA-256 `e77de9a75d99c93c7864ec1a598066decf154805bceb4d7c9f5853bc0bb28623`, same fixture; source compared with the build. 11/11 save checks including recovery advice (`save-check-98LQmv`), 16/16 vote/TEST allow (`bad-hash-hU7keb`), 12/12 staggered browser cases (`staggered-4GdBOs`). `client-5ca4f10.mjs` checked 14 entry declarations, dependencies and TypeScript for web + tools against a temporary export of `a821dd79`, not a repin. Full gates started on `5ca4f10` (`wallet-gates-rf20Yw`), no pass claimed here.
- Keep this review separate from `577126a` and any file fix until one integrated candidate has repeated the tests. This avoids adding query changes to a payment fix by accident, at the cost of testing both together later. No client, chain or deployment change.
