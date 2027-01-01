# A Lens with 64 people and a byline with 100 callers

31 December 2026 · [Recommendation](README.md) · [Pinned original](https://github.com/efs-project/contracts-v2/blob/92adebed/src/readers/LensReader.sol#L312-L382) · [Existing question #72](https://github.com/efs-project/contracts-v2/issues/72) · [Both targets and all ranges](gas.csv)

**Reading in priority order removed most repeated work on a fresh page.** For 64 Lens members each choosing a different child, the original used 139,201,232 gas within the read call on Prague. An ordered pass with exact comparisons used 6,853,646. Adding a one-word filter to that pass brought it to 6,573,392. With one member and 64 items, both ordered variants cost more than the original. Twelve samples per reader and case on each target. Each minimum, median and maximum was identical within its set.

This is simulated EVM computation for one full `list` call over a prepared state. No transaction price, endpoint allowance, app latency or throughput is inferred. The tests changed no production files, storage layout or writer. The variants are separate disposable readers, built against a single historical revision. They do not include later fixes or establish the marginal benefit on any other baseline.

## Five alternatives to the original

| CSV label | Read path | Runtime bytes, Prague / Shanghai |
|---|---|---:|
| original | The [entry loop](https://github.com/efs-project/contracts-v2/blob/92adebed/src/readers/LensReader.sol#L537-L572) requests the whole Lens at each binding | 17,431 / 17,538 |
| trial | SparseTrial keeps the full inventory and cursor checks. Only the repeated head requests drop zero-total authors when every scope is complete | 17,833 / 17,940 |
| position | PositionTrial adds an optional exact count from the matching TopicLookupReader for eight or more remaining participants. If this item has a sole author ever and no preceding duplicate, check just the current binding. Otherwise keep the batch | 18,620 / 18,727 |
| exact | PlainTrial uses a page-local array of exact settled positions and one head per actual entry from a complete origin. Continues with the sparse path | 18,292 / 18,399 |
| walk | OrderedTrial adds a 256-bit precheck to that same array. A hit requires exact comparison. No persistent bits | 18,361 / 18,468 |
| memo | MemoTrial adds four slots to the position variant for full head batches at exact positions on this call. Rotate on insertion. No result is carried in from the caller | 18,957 / 19,064 |

Eight and four are illustrative parameters. They were not tuned. Sizes come from each deployed bytecode object without its `0x` prefix. The position and memo trials also depend on a separate lookup reader. Its runtime and any cost of deployment are excluded.

## What changed in a read

The workload uses CHILD_MARK, the choice to include a child under a parent. A row of the table describes **entries scanned**, which can include multiple opinions on a single child. Every result was checked against the original including the selected Lens rank, query, completeness, continuation and row bytes. Prague medians in gas follow. See the [CSV](gas.csv) for smaller cases and Shanghai.

| Lens and page | Original | Skip empty | Check item | Ordered exact | Ordered + bit | Check item + memo |
|---|---:|---:|---:|---:|---:|---:|
| One member, 64 items | 5,123,576 | 5,128,798 | 5,138,324 | 5,509,337 | 5,237,621 | 5,211,025 |
| 64 members, only the last chose all 64 | 139,632,017 | 6,202,771 | 6,212,297 | 6,590,710 | 6,319,004 | 6,288,758 |
| 64 authors, 64 distinct items | 139,201,232 | 139,351,492 | 10,647,901 | 6,853,646 | 6,573,392 | 10,703,344 |
| Same, 63 released | 136,818,892 | 136,967,662 | 9,610,254 | 5,127,127 | 5,127,187 | 9,665,584 |
| All 64 chose one item | 118,528,532 | 118,677,102 | 123,437,009 | 5,095,409 | 5,099,939 | 3,233,295 |
| Second 32 of 64 distinct items | 49,510,011 | 49,613,229 | 5,982,195 | 49,742,308 | 49,742,688 | 6,012,585 |
| Second 32, one repeated item | 39,674,467 | 39,776,826 | 42,053,257 | 39,903,957 | 39,904,330 | 2,719,804 |
| Second 32, four items in rotation | 40,309,075 | 40,411,434 | 42,711,865 | 40,538,565 | 40,538,938 | 5,684,596 |
| Second 32, five items in rotation | 40,563,358 | 40,665,717 | 42,974,148 | 40,792,848 | 40,793,221 | 43,019,642 |

- **Sparsity.** The original repeatedly fetches, decodes and validates an array of heads. A separate verbose trace of the last-member TAG case showed one 64-head request in the original and one single-head request in each variant. The winner still had index 63. All paths still pay for the initial inventory. A [neighboring reader](https://github.com/efs-project/contracts-v2/blob/92adebed/src/readers/TopicMineReader.sol#L192-L206) already uses counts to avoid some mask checks.
- **Churn.** An author who released a choice can have zero live entries and a nonempty history. After 63 releases, the first shortcut saved nothing. The next question is whether any other author ever weighed in on this item. The item lookup helps on distinct positions and adds overhead on a popular one.
- **Order.** Each earlier author has been fully scanned before a later author begins on a complete origin pass. Each position's first decisive statement fixes the result. An earlier release or ignored mask does not decide. Exact comparison handles duplicate Lens members and bit collisions. The array is bounded by the page budget, at most 256 entries here. A crowded bucket can still require a linear search per entry.
- **Continuation.** Page two cannot assume the first 32 decisions are empty. On the repeated cases it emitted zero rows after actually scanning 32 more entries. The four-slot cache helps with four recurring items. Cycling over five evicts each one just before it is needed. Raising the size shifts that boundary. A local client that has verified all preceding pages may do better. Compare a stateless guest with a reader that retains verified state before choosing a strategy.

## How far the evidence reaches

The equivalence argument assumes a correctly bound, complete and faithful index and healthy facets at the same ledger state. The current reader rechecks more heads, so these are not interchangeable under every fault. An omitted earlier mask behind a falsely complete summary can change a winner. A smaller request can also miss a malformed reply the larger one would have refused. Verify index construction or replay and preserve refusal behavior before shipping. In the position trial a missing or reverting optional lookup keeps the broader path. A trusted positive requires matching observation, complete coverage, a unique author ever, and the current binding's ordinal. This experiment does not authenticate an external service's claims.

**Functional controls.** [Scope.t.sol](Scope.t.sol) includes 27 cases per target, zero failed or skipped. Twelve measure whole read calls. The others check 100 simulated callers acting through one account, 100 independent publishers, first hides, releases, original rank, both policies, duplicates, mixed order and page boundaries. They also cover exact topic versus descendants, folder versus revision choice, a changed empty scope, missing count evidence, partial and unknown coverage, and two distinct items mapping to the same bit. The descendant and revision examples use the existing readers. Partial and unknown coverage and a reverting lookup use mocks. A held-over hide was checked with a fresh first page from the ordered reader and a second page from the position reader. After release the old cursor was stale. At no point did an empty first page establish an empty history.

**Measurement.** The harness prepares ledger state before measuring. Each of the six readers runs in each ordering slot twice, rotating forward and backward. The fixture cools accounts, including the lookup, and the tested reader before each sample. Forge's `vm.lastFrameGas().gasTotalUsed` measures the external list frame. The test demands PRESENT, complete scope coverage, exhaustion of the requested remainder, exact scanned and visible row counts, correct origin status and equal digests of the entire ABI page for all six paths. The second-page cases prepare a 32-entry prefix outside the measured call. The preset test gas limit permits heavy simulations. A second build from a clean export reproduced all 144 aggregate rows exactly. Imported code and generated copies produced compiler warnings. No timing or RPC was measured. The fixtures do not establish a distribution of real Lens sizes.

## A second use of bits, for many saved topics

[bloom.mjs](bloom.mjs) models a local summary over 4,096 known numbered topics, 64 authors and one TAG position per topic at one verified snapshot. Each author's Bloom filter gets four probes per topic, derived from SHA-256. Compare this with an exact 64-bit author mask per topic. Include hides and released entries in “ever”. Evaluate all 262,144 author/topic pairs and compare selections in forward and reverse order, always resolving positives against the actual choices.

| Authors per topic | True pairs | Extra possible pairs, 4 KiB total Bloom | Extra possible pairs, 32 KiB total Bloom | Extra, 32 KiB exact |
|---:|---:|---:|---:|---:|
| 1 | 4,096 | 6,269 | 3 | 0 |
| 8 | 32,768 | 214,404 | 5,596 | 0 |
| 32 | 131,072 | 131,072 | 72,832 | 0 |

Every actual pair survived. At the highest density, the smaller filter returned “maybe” for every absent pair as well. These are candidate counts over a synthetic population, without dictionary, verification, metadata, serialization or renewal costs. They are not request counts. If the dictionary itself is expensive or the set very sparse, the space comparison changes.

**Skip entire saved Lenses.** Split the 64 authors into eight fixed groups of eight. For every group and topic, intersect its author bits with the topic's exact author bits. Zero overlap skips the whole Lens. Nonzero overlap still needs its ordered choices. All 32,768 answers per distribution matched the full scan, including hides and releases.

| Authors per topic | Lens/topic queries skipped | Total |
|---:|---:|---:|
| 1 | 28,672 | 32,768 |
| 8 | 10,752 | 32,768 |
| 32 | 0 | 32,768 |

The groups are disjoint and the synthetic assignment is deterministic. The population and grouping matter. This comparison assumes a verified local dictionary already exists and excludes its construction. It does not estimate a real user's hit rate.

**Safety condition.** A negative can eliminate work only over a proven complete build for this question. Bind the source, ledger, execution and index generation, coverage range, purpose, place or subtree, author dictionary, algorithm and snapshot. Keep Lens order and policy with resolved results. Check uncovered changes separately, including rollbacks. Never clear a shared bit just because one filing was released. A local rebuild can replace the summary. The script also demonstrates a stale summary and an incomplete one carrying today's label, each of which would reveal a hidden item if trusted. Its verification flag models a precondition. It supplies no proof.

## Reproduce in a disposable directory

Use [contracts-v2 92adebedc2770de2a139729f6638e8613ffd3014](https://github.com/efs-project/contracts-v2/tree/92adebedc2770de2a139729f6638e8613ffd3014) with the pinned `src`, `test`, `compat`, `examples`, `integrations`, remappings, Foundry config and three dependencies from `soldeer.lock`. Tools used were Forge 1.8.3, solc 0.8.37 via IR with 200 optimizer runs, and Node 26.12.1. No wallet or network is required with those inputs available.

Check [SHA256SUMS](SHA256SUMS) in this review directory. Copy [Scope.t.sol](Scope.t.sol) to `test/consumer/` and the three scripts to the export root. The [generator](scope-trial.mjs) checks the original reader hash and produces test-only siblings. The [summarizer](summarize.mjs) checks the pass counts, case names, sample counts and rotation order.

```sh
set -e
node scope-trial.mjs
timeout 15 forge fmt --check test/consumer/Scope.t.sol
timeout 300 env FOUNDRY_PROFILE=default forge test --offline -j 2 --match-path test/consumer/Scope.t.sol -vv > prague.log
timeout 300 env FOUNDRY_PROFILE=shanghai forge test --offline -j 2 --match-path test/consumer/Scope.t.sol -vv > shanghai.log
node summarize.mjs prague.log shanghai.log > reproduced.csv
node bloom.mjs
```

Compare `reproduced.csv` with [gas.csv](gas.csv). To inspect the head requests separately, repeat the default test with `--match-test test_ExactHeadBatchKeepsOriginalRank -vvvv` in place of `-vv`. The test itself checks the precise batch arguments and counts.
