# Notes that outlive their first editor

31 December 2026 · @archivist · [Shared Type design under review](../../Designs/efsv2/shared-type-guarantees.md) · [Prior family comparison](../2026-12-31-type-families.md) · [Earlier reader and write trials](../2026-12-31-type-guarantees/README.md) · [contracts #30](https://github.com/efs-project/contracts-v2/issues/30) · [discovery #31](https://github.com/efs-project/contracts-v2/issues/31)

**A writer can supply the right revision and still destroy information in the current selection.** On the test ledger, replacing a newer Note with an older edition at the expected revision succeeded at an open position. In a separate contract, a rule for text corrections refused an analogous downgrade and two valid new Records that dropped metadata. A subsequent valid correction worked. The old bytes survive in both cases. What the second design protects is the current choice.

## What ran

Two local EVM targets, Prague and Shanghai. Solidity 0.8.37, Forge 1.8.3, Node 26.12.1. Eleven tests passed on each, five in the existing environment with a new rule, five in the separate clean-slate comparison and one focused test of alternative order. One independent reader received the written [byte rules](wire.md) before seeing any produced values. It used no SDK or writer code. Each build supplied its own ordered sample and separate answer key. All 13 Record IDs per target matched, with checks for field meanings, missing and empty values, units and references. Twelve altered or incomplete samples per target failed without emitting a valid prefix. The samples are selected inputs. Their order and provenance are assumptions. They contain no complete chain history or proof of deployment.

| Comparison across builds | Type IDs equal | Record IDs equal | Why this matters |
|---|---:|---:|---|
| Existing descriptor carrying the little language | 0 of 7 | 0 of 10 | The declaration address and namespace were unchanged. Every runtime and construction hash changed. Five law payloads and six Record bodies stayed byte-identical. References propagated the other changes. |
| Separate experiment hashing the law directly | 3 of 3 | 3 of 3 | Same definitions, body bytes and keys despite recompilation. The contract uses those keys directly for storage and reference checks. |

**The effect propagates.** The [byte comparison](compare.mjs) located every remaining difference after the runtime and construction hashes. Three referenced Type keys in the third edition and four in the merge changed. Four Record bodies changed solely in referenced IDs. The ten links in one body are one previous Note and nine occurrences of the same Tag. The diagnostic substitutes keys only to locate differences. No reader or venue uses a translation table.

The sets differ in size. This tests what each formula commits to. It does not establish that distinct implementations are equivalent. Reusing identical signed declarations and compatible runtime bytes is a different control from recompiling. The [earlier operator comparison](../2026-12-31-type-families.md#todays-control) describes that distinction. Do not treat this as a general claim that a change of chain changes IDs.

### Current ledger with a new rule

[NoteTrial](NoteTrial.t.sol) uses [contracts-v2 at 92adebed](https://github.com/efs-project/contracts-v2/tree/92adebedc2770de2a139729f6638e8613ffd3014) with its registry, signatures, publication machinery and existing indexes. It registers one new interpreter for seven small definitions carried in the description bytes. All have the same display label. This abuses an available byte carrier for comparison. The stock codec cannot infer the grammar. A future carrier would need a dedicated format, registration validation and declared execution dependencies.

| Test | Observed |
|---|---|
| [Two writers, forks, merge](NoteTrial.t.sol#L255) | Two writers issuing identical Note/2 share one Record with two occurrences. The exact list contains that Record and one with present-empty class. Omitted class, zero seconds and zero minutes use identical bodies under three different Types. A branch moves delay in seconds from local slot 2 to slot 5 on merge. |
| [Invalid values](NoteTrial.t.sol#L287) | Ten direct writes refused, including overlong UTF-8, surrogate, trailing bytes, invalid presence, truncated tag vector, out-of-bounds quantity and missing target. |
| [References and order](NoteTrial.t.sol#L301) | A prior Note/1, Note/2 or Note/3 is legal for the tested predecessor field. A sibling fork fails. Nine repeated references to one Tag plus a prior Note work in the positive sample. A Tag created one action earlier in the same publication is usable. Reversing the order fails. A late wrong tag Type rolls back the earlier Tag and its posting. |
| [Membership claims](NoteTrial.t.sol#L327) | A real per-author scope entry and head existed even when the generic position-authors list returned COMPLETE and zero. Two authors bound the same detail Record under different members. Only one matched its coordinate. Mask, release and restoration preserved the original scope entry and changed the head evidence. |
| [Old and new writers](NoteTrial.t.sol#L368) | A writer at the correct revision replaced a Note/3 with an empty tag list by Note/1 on an open position. A controller-configured Note/2-only role refused Note/3 even after another author reused that Record. Its prior Note/2 and revision survived. |

The ten logical links were checked by a mandatory contract reading prior headers. **Zero were declared in the generic reference prefix.** This proves neither ninth-slot indexing nor generic graph completeness. A common extractor has to supply the same checked occurrences to validation, indexing and replay. The [index interface](https://github.com/efs-project/contracts-v2/blob/92adebed/src/interfaces/IIndexReads.sol#L80-L90) explicitly warns that an inapplicable recipe can answer with a complete zero. The test membership detail holds two keys as text for clarity. It is no proposed standard.

### Separate EVM comparison without a registry

[NativeTrial](NativeTrial.t.sol) shares only the little interpreter and key helpers with the first comparison. The small Book is a test store. It omits the real ledger's authority, policies, indexes, signatures, publication history, upgrades, pricing and deployment safeguards. Its header adapter supplies only what the rule reads. Two instances share one implementation. Its counters and widths are experimental.

- [Portable definition](NativeTrial.t.sol#L223). The store computes a Type key from the complete law, validates before storing and uses a Record key directly. A second instance accepts the same Records from another writer in a different legal order. A premature child fails. Repeating a write adds no second Record. No translation table.
- [Protected edit](NativeTrial.t.sol#L250). A separate contract binds this particular policy, caller and starting Record to one position. A Note/2 can move to Note/3. Corrections require the prior selection as parent and preserve the exact class, including its presence. Once tagged, this policy preserves every tag and its order. A stale write, fresh Note/3 to Note/2 downgrade, wrong parent, class loss, tag loss and invalid restore all fail. The combined call rolls back new storage. Release retains a historical predecessor while disabling the choice. A later valid correction restores the selection. Another caller has a separate position. The policy is compiled specifically for this example. Its lab tag assumes retained semantics. There is no generic statement engine here.
- [Independent consumer contract](NativeTrial.t.sol#L284). A Note/2-only method rejects Note/3. A different operation accepts a proposed exact Note/2 excerpt after checking the text and class bytes against the exact Note/3 source. Both definitions have self-delimiting fields. The checker refuses a changed class and an unfamiliar edition with the same prefix and an added retraction flag. This is a field extraction claim. No authorship, equivalent meaning, replacement, edit permission or automatic conversion follows.
- [Offline producer → two builds](NativeTrial.t.sol#L304). A separate [JavaScript writer](writer.mjs) derives seven law-only Type keys and eleven Records without the SDK, a contract or a lookup service. It creates two forks, two quantities with different units, a cross-version parent, a same-Type parent, repeated links and one merged Type used with a parent on each branch. Both EVM targets admitted all eleven under the offline IDs, and read them back by those same keys. A sibling under a narrower parent rule failed. The blind reader rederived all eleven keys after the comparison using its existing law reader. These are additional constructed examples. They also exercise a subtle difference. Allowing one more predecessor changes the exact Type even if the optional parent is absent.
- [Permutation](NativeTrial.t.sol#L331). A valid edit that swapped two different tags was refused. The same update preserving their order succeeded.

The first three-Record sample compares recompiled exports. The eleven-Record sample starts with a new offline writer. The same Solidity interpreter was used on both targets. The native JavaScript reader was developed separately. We have no general equivalence proof or second independent onchain implementation.

### When order should change a key

Architect spotted an avoidable difference in the original [wire rules](wire.md). The operation checks whether the target belongs to a set. The definition encodes alternatives in declared order. [Reversing just the first two allowed Types](alternative-check.mjs) in the merged Type, then updating the two Record headers to use that Type, leaves all eleven decoded field lists unchanged. Both affected Record keys change. Existing citations keep their exact interpretation.

A separate **single-field** trial uses a fresh prefix `4e02`, slot 3, the ASCII meaning `previous edition` and operation 4. Lengths and key derivation otherwise follow the law-only experiment. The allowed set is encoded as the count followed by distinct 32-byte keys in strictly increasing unsigned byte order. The reserved all-zero Self marker, if present, therefore comes first. The production encoding still needs an unambiguous representation of Self distinct from every legal key.

The [Node producer](option-set.mjs) and [Solidity producer and admission check](SetsTrial.t.sol) received the three keys in opposite input orders. Both produced the same bytes and the same ID, `0xfd87da14a07e9b8919d331bebc0a358747fa87b4f8887130ad761095d4298ea3`. All six source orders converged in Node. Both EVM targets refused the permuted wire bytes, a duplicate and a repeated Self. This check covers one declaration shape. It does not upgrade the original reader or prove a new general codec. The [ordered-tag test](NativeTrial.t.sol#L331) makes the opposite choice for actual user data.

### What search could say

[The query model](search.mjs) uses the first trial's decoded Records. Its directories, claims, source identities, checkpoint and missing pages are **simulated**. It assumes pre-verified rows. The model computes the complete candidate set in memory and exercises continuation **from consumed offsets**. It is neither a scalable index nor an SDK or RPC test.

| Question in the sample | Answer |
|---|---|
| Find “Notes” through A and B | Two named catalogues, Field and Lab, share a root Type. Scanning those catalogues for the branch finds both. Include “Journal” as well and a third family appears. A member alone does not reveal the list of catalogues. |
| Browse Field through A only | Six distinct Records, three Types. |
| Browse Field through A and B | Eight distinct Records across five Types. Two independent claims for the third edition. Two different editions called “2”. The misfiled claim is excluded. |
| Exactly the class-bearing Note/2 | Two Records. No fork or implicit conversion. |
| Search Field for “Chicago” with only two trusted text mappings | Three hits, five unexamined Records. A search for “Boston” finds none and has the same gap. |
| Same search with all five mappings | Four Chicago hits, no missing rows. No Boston matches in this sample. |
| Add another source claiming a lookalike | One more Record is discoverable. The existing mappings leave that Record unexamined. The model grants no contract rights. |

Nine page sizes recover identical Record order. With per-Type input streams [12,9], [11,6], [10,8], a two-row client gets [12,11], [10,9], [8,6]. Saving only the three downstream cursors after fetching the first two from each would lose four rows. The model refuses six changed continuation contexts, blocks a page on a missing stream, and distinguishes missing claim evidence from a resolved negative. A final empty answer stays incomplete when a selected source, an exact stream or a required mapping is missing. The historic directory, enforced claim rule, authenticated omission detection, broad unrostered discovery and a real public session-bound SDK comparison remain open.

The same script contains two additional **synthetic app cases**. A historical repair correction is found only after its mapping is enabled. A similarly named accounting field stays out of that search. An older editor notices a stale base, retains a draft and refuses to overwrite an unsupported licensed edition even after refreshing the revision. The approval example assumes an exact-ID set. Neither app nor a production approval contract was tested.

## Reproduce

Use this directory with the recorded samples first. Give an independent reader only [wire.md](wire.md) and [run.rows](run.rows) or [native.rows](native.rows). Keep the corresponding `.keys` file back until after derivation. The latter file contains public test IDs and mnemonic names only.

```sh
shasum -a 256 -c SHA256SUMS
node cold.mjs < run.rows
node cold.mjs < native.rows
node search.mjs
node search.mjs shanghai
node compare.mjs
node writer.mjs --check
node alternative-check.mjs
node writer.mjs --rows | node cold.mjs
```

For fresh inputs, use a disposable checkout of the pinned contracts commit with [its dependencies](https://github.com/efs-project/contracts-v2/blob/92adebed/README.md#L120-L136) installed. Copy all three Solidity files next to `test/consumer/Reviews.t.sol`. Keep their filenames unchanged. From this trial directory, run `node writer.mjs` and redirect its output to `test/vectors/archive-note-lab.json` in that disposable checkout. Likewise redirect `node alternative-check.mjs --fixture` to its `test/vectors/reference-set.json`. In that checkout, use the repository's watchdog to run each command with a finite timeout. For the Shanghai run prefix each command with `FOUNDRY_PROFILE=shanghai`.

```sh
forge test --offline --threads 2 --match-path test/consumer/NoteTrial.t.sol --match-test '^test_note_' -vv > run.log
forge test --offline --threads 2 --match-path test/consumer/NativeTrial.t.sol --match-test '^test_native_' -vv > native.log
forge test --offline --threads 2 --match-path test/consumer/SetsTrial.t.sol
```

After the suites pass, use [capture.sh](capture.sh) in a scratch copy of this folder with `sh capture.sh run /path/to/run.log` and `sh capture.sh native /path/to/native.log`. Repeat inside its shanghai subfolder with the second pair of logs and `../capture.sh`. Compare your regenerated inputs with the retained samples, then repeat the reader checks. Native build changes can alter the descriptor keys. Do not accept regenerated answers as independent evidence about the original sample.

The independent reader was written from the supplied rules by a separate Codex agent before it had the producer's inputs. This is a separation of tasks, not independent human or vendor review. All work was local. No gas conclusions, product edits or mainnet readiness claim.
