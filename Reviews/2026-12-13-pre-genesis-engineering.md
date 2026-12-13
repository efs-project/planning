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

## The same data on another chain

Changing the operator using the default planner gave **0 of 13** identical standard Type IDs. Not a chain ID problem: the declaring key matters. In a local planner fork, B independently recomputed the Types, using A’s public declarations recovered from the actual registry and descriptor blobs. Descriptor, signer, signature hash and installed rule-code checks passed. Swapped signatures and a substituted descriptor failed. B installed **13 of 13** under its own controller with no A secret. Each stack used 72 setup transactions. Poster keys were distinct from the deployers.

A fresh B author posted the bytes read from A. Same text Record `0x94e17d7a4d6ac930abef7a492bd49356e583d1133956b963f82b842e9d54510c` and same `/efs/notes` `0xd3c177cbfb696930c4645c2d141a3c655a56a09c7133e0622457be8b8965a048`. Different File subjects, different native authors, proof kind 1, imported false. **This preserves content identity, not the original author's attestation.** Keep public Type evidence with every release and check the intended IDs, not just 13 registrations. A replacement ledger must retain the old evidence/reader. Never republish as the source author or replay their heads. Signed copy/import and delegated identity still require separate work.

Local evidence under the EFS workspace: `shots/native-portability-1213.XzaCc7hI/` (README, two-chain.json, contracts-v2/portability.mjs and the planner diff). The public-declaration input is experimental, not in the deployer.

## The cost of “what points here?”

[Discovery alternatives](2026-12-13-relationship-discovery.md). Instrumented Foundry lab, not shipping code. Prague marginal frame gas: subject directory A +52,584 for a cold binding; B+ (directions, author scopes, exact membership and structural references) +168,833, same-target strength change +6,070; live bitmap control +212,200. The smaller five-leaf File example rose 1,627,705 → 1,889,065 (+16%); nine saves 11,788,558 → 14,136,930. This is a different recipe from the two-chain run. **Don't charge every writer solely on these numbers.**

A big uncapped publication can exceed a rebuild budget, but that alone does not prove the same publication can enter under the same limit. At 16,755,216 the lab tried 45 cases: 13 passed live admission and all 13 replayed under the cap. The other 32 failed live with E_INDEX_GAS. Cold positives: 40 passed, 42 failed live despite uncapped gas below the limit. Forwarding headroom matters. The live budget included intrinsic gas; replay measured the build frame, not a transaction. Not a universal bound.

A separate shadow experiment replayed 64 fresh positives in four slices of 16 with no partial result advertised. **The shipping builder cannot do this**: it advances by whole publication; preserve hook order and separate staged progress from published coverage. Prefer a separately rebuildable discovery index. Before claiming complete arbitrary graph discovery, require a stranger with only an endpoint ID, no familiar purpose names, to page both directions, check current vs historical counts and survive churn/partial coverage. Until then keep the original facts replayable and say when discovery is unsupported.

Local evidence: `shots/discovery1213.dOZZBtn8/` (README.md, results.csv, CAP.md, cap.csv and tests). The live bitmap is a pricing control, not a migration implementation.

## Could a completely new app find the edges anyway?

**Yes, by reading the entire ledger.** A separate reader knew the deployment and public ABIs, but had no catalog of purposes, event history, seed IDs or application decoders. At a pinned block it recovered two opaque purposes, two exact source Types, both directions of positive selections, negative stances, historical entries and declared reference positions. One snapshot lookup and **20 `eth_call`s for 13 admissions**. That is a small reference result, not a cost per item or an acceptable global scan for each visitor.

The useful case: A published Y and B reused it. Both withdrew. Y had **zero** live publications, **two** stored references to X and **one** current selection pointing at Y. A later release removed that selection. Those are different answers to different questions. Counting publications, historical entries or occurrences in a role as current incoming relationships gives the wrong answer. Missing pages, a missing descriptor and mixing blocks all failed the check.

Keep the reconstruction as a control for future indexes. The open requirement is bounded, paged discovery from **one endpoint**, without knowing the names of its relations in advance. Never show “no relations” merely because the index is missing or catching up. Assumes an honest endpoint, readable retained state and supported layouts; not a proof against omissions or an authorship witness. Local steps and oracle: `shots/graph-read-k5Vumaa9/{README.md,test.mjs}`.
