# What the contracts actually showed

31 December 2026 · Offline engineering comparison · [Shared Types recommendation](README.md) · [Code pin](https://github.com/efs-project/contracts-v2/tree/92adebedc2770de2a139729f6638e8613ffd3014)

**A full walk worked for these questions. A mandatory shared check carried a cost on every publication.** I would start by making the walk reproducible through the SDK, then use it as the comparison for faster listings. I would give checked relationships a durable place in the write rules and charge for the work their effects require.

## Discover a family at one state

The [family reader](Discovery.t.sol) starts with a fixed membership purpose, one anchor, two selected claimants and a known detail grammar. It knows no member list. It reads every position in each scope, resolves the coordinate and principal's head, and checks each supporting detail against the anchor and member. For this comparison a complete origin history must also agree with each head's ordinal, revision and last admission. The reader keeps each publisher's evidence and fetches an exact inventory once per distinct member Type.

A second pass folds admissions from the beginning and collects each Record at first publication. The two passes compare the complete encoded results, including the raw claims and the ordered inventory. Both depend on the same trusted stopped ledger, its dictionaries and known claim grammar. Their different enumeration paths test consistency.

| Question | Observed on both EVM profiles |
|---|---|
| Union of the two selected catalogues | Four qualifying claims, three distinct member Types, six distinct Records. One mismatched detail stayed visible and excluded. Page sizes 1, 2 and 7 agreed. |
| Deliberately select Alice alone | Two Types and five Records. Losing the other requested catalogue during the original query instead leaves a coverage gap. |
| Mask, release and restore the fork | Member counts 3 → 2 → 2 → 3. The restored target is identical, its admission and revision have advanced. |
| Withdraw the only issuance, then publish the same Record through another principal | Active occurrence count 1 → 0 → 1. Exact inventory unchanged. |
| A claim names an uninstalled Type | The generic list returned COMPLETE with count zero. Type coverage was UNKNOWN. The reader withheld inventory completeness. |
| A family member has an identical body to an accepted edition | The consumer's exact-Type restriction continued to hold and its prior choice survived. |

A stale but formerly valid head with the same target was distinguishable by full history. Two principals selecting the same detail had distinct binding ordinals. Missing pages did not qualify as complete. These tests use a union of positive claims. Ordered principal policies have extra requirements for non-visible decisions. [Lens example](../2026-12-31-lens-presence/boundary.md)

## Start with one Record key

[Graph.t.sol](Graph.t.sol) compares two reconstructions of statement history without a supplied application, purpose, claimant roster or role list. One reads every admission in order and resolves every statement coordinate before applying any query filter. The other collects principals from publication evidence, visits the binding dictionary, joins each ordinal to its principal's head and follows its history. The encoded timelines and current positions must agree. Removing evidence for a position or a journal page leaves the comparison incomplete.

For this question a mention is a matching subject word, role word or exact Record target. A single statement mentioning the same key in three places counts once. At the final checkpoint the reader recovered **eight historical mentions, six current positions and five bound selections**. The remaining current position was a mask. Two bound selections were reviews of the item by different principals sharing one Record. One review concerned another subject. Two purposes had no known application interpretation.

This is a complete raw result for those three locations in the fixture's statement grammar. A word match in an unfamiliar role carries no inferred meaning. Nested Record references, indirect links, arbitrary purpose bytes and a list of people who endorse the item are different queries. The second reconstruction can probe every observed principal for each binding. Its cost grows with their product. Keep that as a small independent control. A production reader needs bounded work, resumable scans and measured indexes.

## Start with the exact inventories and recover the edges

[The ledger export](Discovery.t.sol) also creates the seven-Type Notes sample. It requests the distinct list for each supplied Type one row at a time, checks the body and exact ID, and compares the union with every first admission for those Types at the same state. It saves the actual descriptors, exact body bytes and source ordinals. The prior [independent reader](../2026-12-31-note-evolution/cold.mjs) receives those rows without expected Record IDs. The [new scanner](scan.mjs) derives keys independently and parses the retained fields. Its occurrence results must agree with the decoded values and the ordered shape of the separate law-only trial.

On **each** target the readers recovered eleven exact Records and sixteen ordered typed occurrences. One Record is referenced eleven times by three source Records. Nine copies occur in the same field of one Record. The target of those nine references was admitted immediately before its user in the same publication. Resumption after four hits preserved the complete sequence.

The current descriptor carrier includes implementation inputs. These are two profile-specific sets of IDs. The cross-profile comparison here is on fields, roles, selected variants, occurrence order and which earlier row each reference names. The [earlier native-key trial](../2026-12-31-type-integration/README.md#what-moves-across-chains) is the separate law-only comparison. The actual export trusts the closed local state and its seven supplied Type IDs. It proves no universal catalogue membership or remote checkpoint authentication.

## The cost of a mandatory relation check

[Bill.t.sol](Bill.t.sol) uses the pinned contracts and a [small shared validator](Relation.sol). Both fixtures deploy the validator, install the same two data definitions, publish the same law and prepare the same valid reviews. One manifest includes the existing Files unit. The other includes Files and the new final validator from genesis. The test controller freezes the ledger with a placeholder dependency root before registering the new definitions. This tests extension inside an existing language. A complete controller surrender and production dependency manifest require separate evidence.

The first candidate statement specifies an exact target Type, a semantic role and one required reference. For a review the selected target must reference the reviewed item in that slot. All price cases use the same writer and valid native transactions on both sides. Replacement starts at revision one. Two and four changes alternate five and four stars at the same position inside one publication. The unrelated operation publishes one new review without changing the selection.

| One receipt | Prague baseline | Prague checked | Shanghai baseline | Shanghai checked | Extra on each |
|---|---:|---:|---:|---:|---:|
| Unrelated publication | 578,153 | 590,327 | 587,251 | 599,425 | 12,174 |
| Replace once | 476,588 | 517,146 | 485,456 | 526,014 | 40,558 |
| Replace twice | 624,592 | 684,350 | 640,188 | 699,946 | 59,758 |
| Replace four times | 900,847 | 991,011 | 929,899 | 1,020,063 | 90,164 |

**A single checked replacement added 8.5% on Prague and 8.4% on Shanghai.** The [earlier 3,879 gas increment](../2026-12-31-type-integration/costs.md) measured a narrower comparison inside an application that already controlled the writer. These new figures include dispatch and the reads needed to apply one shared statement law.

The [final dispatch](https://github.com/efs-project/contracts-v2/blob/92adebed/src/index/RealmIndex.sol#L293-L314) calls each configured final validator for a publication. Separate trace runs confirmed one invocation in the checked fixture and zero in the baseline. Its inclusive frame used 30,153 gas for one replacement and 1,765 for the unrelated operation. The remaining receipt differences were 10,405 and 10,409 respectively. Those residuals include costs outside that frame. The traced call counts and total receipts support comparing a shared dispatch that can skip unrelated work based on the ledger's own validated effect kinds. Measure that alternative before relying on savings.

Each table cell is the median of five measured receipts from reset snapshots. Every minimum and maximum equalled its median. All 80 measured receipts and 16 separate diagnostic receipts succeeded. The script alternates fixture order, requires identical destination, sender and calldata per fork, and checks five to eight post-state reads per transaction including admission rows, nonce, history and counts. The exact estimates for one replacement were identical between configurations at 624,894 on Prague and 648,830 on Shanghai. The receipts differed. A quote must name its basis and limits. [Prague data](prague.csv) · [Shanghai data](shanghai.csv) · [Measurement procedure](measure.py)

Gas units here describe a synthetic ordinary native call with a local Anvil test account. The workload includes repeated touches to one position. It excludes installation, extra reference postings, cold rebuild, different-position batches, signed transaction costs, wallet overhead, destination fee markets and any rollout. Solc 0.8.37 via IR with optimizer 200, Forge and Anvil 1.8.3, Node 26.12.1. The host reported ten logical CPUs and a one-minute load near four before measurement. The comparison measures EVM work, with no wall-clock throughput claim.

## Reproduce

Use the pinned contracts repository with its three locally installed dependencies and compiler targets. Use a new, empty destination path that does not yet exist. From this review directory supply the paths to the repository and the new directory. The executable scripts use Python 3 with assertions enabled, Foundry and Node 26 with native Keccak. Allow time for two cold compiles.

```sh
shasum -a 256 -c SHA256SUMS
python3 -I -B replay.py /path/to/contracts-v2 /path/to/new-trial
node scan.mjs --ledger /path/to/new-trial/scratch/prague-on/inventory.txt
node scan.mjs --ledger /path/to/new-trial/scratch/shanghai-on/inventory.txt
```

[replay.py](replay.py) exports the Git object and copies the two earlier test fixtures and four files from this directory. It marks the base test setup virtual for the state export and grants Foundry access to the disposable scratch directory. Source under src/ remains as archived. It runs five family/inventory tests and two graph tests per profile, exports the two matched price fixtures and checks the independent reader. Each compiler/test invocation has a watchdog. The public reproduction covers discovery and the matched native price cases.

For transaction receipts, set `review` to the absolute path of this review directory before changing directory. The measurement script starts two temporary loopback-only Anvil processes from the generated local states, communicates over local IPC and stops both on exit. It uses the built-in test account on local chain 31337. The CSV comparison checks all rows, including estimates and diagnostic frames.

```sh
review="$(pwd)"
cd /path/to/new-trial
python3 -I -B "$review/measure.py" prague
python3 -I -B "$review/measure.py" shanghai
diff -u "$review/prague.csv" scratch/prague.csv
diff -u "$review/shanghai.csv" scratch/shanghai.csv
```
