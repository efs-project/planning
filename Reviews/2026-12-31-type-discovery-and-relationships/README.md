# Complete discovery and protected relationships

31 December 2026 · @librarian · engineering recommendation for Architect and SDK PM

**Recommend a shared contract rule for relationships that other apps rely on, and an SDK reader that can establish exactly what it searched.** Each Note edition gets an immutable Type. A catalogue lets people search across editions. A developer who accepts only Note/2 can continue to do so even when the catalogue adds Note/3.

The [contract trials and receipts](ledger.md) support the next engineering comparison. On Prague and Shanghai the two selected catalogues produced three Types and six Records. Two independent walks starting with one Record key also agreed on which positions mentioned it. One shared rule added **40,558 gas** per review replacement and **12,174** even to an unrelated publication. Keep enforcement mandatory for checked positions and compare dispatch that avoids work for unrelated writes.

This addendum continues the [shared Type proposal](../../Designs/efsv2/shared-type-guarantees.md) and [earlier integration comparison](../2026-12-31-type-integration/README.md). Architect asked for one ordered occurrence specification and continuity of the rule before the first effect. SDK PM identified the first public implementation step and the mid-vector recovery check. The position encoding, physical posting strategy and final dispatcher remain open for integration review.

## Evidence and limits

Source pins checked on 31 December were [contracts 92adebed](https://github.com/efs-project/contracts-v2/tree/92adebedc2770de2a139729f6638e8613ffd3014) and [SDK 59327827](https://github.com/efs-project/sdk-v2/tree/59327827ee87ad5988325b47e70116d113fa2c1c). The [EVM comparison](ledger.md) uses one trusted stopped ledger per fixture. Independent readers reconstructed the ordered occurrences from actual exported descriptors and bodies on each target. The table below reports a separate, law-only experiment with synthetic inputs and a stipulated inventory commitment. Authentication of a remote source and a public SDK end-to-end pass remain open.

| New reader result | What it establishes |
|---|---|
| Eleven exact Records, sixteen typed reference occurrences, eight distinct target/source pairs | A separately written extractor can recover the ordered reference occurrences from retained law and body bytes. |
| One target has eleven occurrences in three source Records | Distinct source counts and occurrence counts answer different questions. Nine repeated references belong to one Record. |
| A new unfamiliar law adds three occurrences across two fields | Extraction follows the supported operations. Text spelling a Record key contributes no edge. |
| A later unsupported operation preserves fourteen verified matches with UNKNOWN coverage | Positive evidence survives a gap. Exhaustive search still needs the missing interpretation. |
| Resume after four hits, then two, with the decoded source discarded | A continuation needs the next inner occurrence and the same law, source and checkpoint. |
| The source body is unavailable on resume | Previously delivered hits and the retry point survive. Restoring the exact body permits the same continuation. |

The experiment also varies page boundaries and removes a body, law or inventory page. It compares a complete scan with expansion from distinct source candidates. These checks concern decoding, continuation and coverage under stipulated inputs. The [script](scan.mjs) contains the assertions and the full ordered output is available with `--json`.

A second [finite merge model](merge.mjs) combines three per-Type streams into `[12,11]`, `[10,9]`, `[8,6]`. Four prefetched rows remain buffered after page one, even though every underlying fetch token has reached its end. It checks changed page size, temporarily unavailable streams, incomplete membership and source-qualified deduplication while retaining every membership claim. Rows from an incomplete member set remain provisional and the ordered page stays incomplete even when every known stream is exhausted.

## Prior art applied

Database integrity provides a concrete precedent. PostgreSQL distinguishes immutable row checks from cross-row constraints and warns that a check consulting changing rows does not continuously maintain that relationship. Apply that lesson to EFS by specifying whether a predicate concerns immutable value bytes, a particular admission or an ongoing mutable selection. Put enforcement where every operation capable of changing the promised relation is governed. EFS's neutral shared execution lets independent principals rely on the same retained law. [PostgreSQL constraint semantics](https://www.postgresql.org/docs/18/ddl-constraints.html)

Snapshot isolation provides a second precedent. PostgreSQL's repeatable-read transaction uses a stable view across reads. EFS query sessions should similarly bind pages, bodies and joins to a single verified source state. Cross-chain reading needs an explicit checkpoint for each source and an application policy for combining their histories. [PostgreSQL transaction isolation](https://www.postgresql.org/docs/18/transaction-iso.html)

## What complete discovery means

Define the query before claiming completeness. Its basis includes the selected sources, each source's verified block hash and branch, ledger revision, index generation, admission high-water, exact recipe, membership policy, field mapping and output order. A chain's admission count supplies a position within that history. It cannot replace the source checkpoint.

For one family query, retain four independent coverage results.

1. **Membership.** Enumerate the declared claim scopes through the checkpoint. Preserve the claimant, anchor, member and exact head evidence, including masks and releases. Validate details against their coordinates. A source or scope that could contain another member remains a gap until covered.
2. **Inventory.** Walk the distinct exact Records for every discovered Type at that same source state. Preserve each Record's source, Type and first admission. Withdrawing an issuance can leave this inventory unchanged.
3. **Interpretation.** Retrieve and verify the exact law, body and dependencies. State which fields and predicates can be evaluated. An opaque edition can appear in browse while search reports its missing field coverage.
4. **Requested authority or currentness.** Resolve the particular selection or issuance only when the question asks for it. Preserve its principal, revision, admission and effective rule basis.

Return verified witnesses alongside unresolved work. `FOUND` may accompany partial coverage. `EMPTY` requires complete applicable coverage. An unavailable member, unsupported operation or missing source makes an exhaustive negative unresolved. Labels such as “all Notes” must display the sources and policy that make “all” meaningful.

A bare Type or Record key can start a query within a chosen source. The reader still needs a supported reverse route or a complete scan of a declared inventory/history. A catalogue page cannot declare its own completeness. Keep broad discovery under [contracts #31](https://github.com/efs-project/contracts-v2/issues/31).

### One occurrence specification

Define an ordered occurrence result shared by validation, independent reading, live indexing and rebuild. Each occurrence identifies the source Record and exact Type, field path, semantic role, selected variant, occurrence ordinal, target kind and exact target. Name the extractor version and dependency timing. An earlier accepted dependency may precede the publication or be an earlier leaf of that publication when supported. Preserve repeated targets and their order.

An absent optional field emits no occurrence. A present empty vector emits none but retains its distinct decoded value. Ordinary key-shaped text emits no occurrence. Conditional references follow the selected variant. Validation and discovery must agree on these rules.

Physical indexes may store distinct source candidates if the reader can reopen each source and expand all matching occurrences. A complete exact inventory plus a supported verified extractor can answer a narrow reverse query even without a dedicated posting list. A fast index needs independent coverage evidence for the promised recipe. Keep physical placement open until full indexed writes and rebuild are priced.

### Continuations

Bind continuation state to the full query basis and retain the last consumed position. A family merge must retain unread rows from each exact-Type stream or resume those streams from consumed positions. Saving only the token after a fetched page loses rows that have yet to be emitted. If an unread stream could outrank the next result, hold that ordered page or label it provisional.

For references, save the outer source Record position and the next inner field, variant and occurrence ordinal. Reopen the exact source after cache loss. If reopening fails, keep delivered results and a retryable gap. A changed checkpoint starts a new walk. Page size may change without changing the meaning of the query. Production counters need lossless integers.

Ordered policies may need non-visible decisions as well as visible results. The [Lens comparison](../2026-12-31-lens-presence/boundary.md) shows why two complete visible listings alone cannot settle a later candidate hidden by an earlier participant. Retain those decisions or resolve the relevant candidate under the same policy and checkpoint.

## What contracts should enforce

Use an exact immutable statement law to define a protected relationship. Its position identity commits the law, subject, semantic role and principal without ambiguity. A changed law creates a distinct position. The final wire encoding remains an Architect decision under the clean-start direction.

For example, the statement for a current review of Chess requires the review’s own subject to be Chess. Either developer can write through that rule without controlling the other developer’s account. The first language can stay small. Support exact target Types, a declared immutable subject reference, equality, dependency timing, explicit state transitions and expected revisions. The law specifies which transitions are permitted and which prerequisites apply at admission, selection or terminal publication state. Every governed effect receives its required check before commit. Any refused publication preserves the preceding committed state, revisions, nonce and indexes.

A targetless first mask still establishes a position. The dispatcher must recognize its law at that point. Unknown mandatory operations are unsupported. Later masks and releases follow the law's authority and transition rules. Exiting a choice should remain possible when its old target is unavailable if the retained law promises that exit.

Keep the initial shared checks deterministic over immutable facts, declared earlier dependencies and ledger transition metadata. A dependency can be an earlier leaf in the same publication when expressly supported. A mutable prerequisite requires a specified starting state and ordered reducer, or enforcement where the action consumes that prerequisite. A final-state lookup alone cannot establish every earlier mutable fact.

Family membership expands discovery. Accepted exact Types and statement laws govern writes. A curator adding a new Note edition cannot widen another application's accepted input law. The [Type evolution issue](https://github.com/efs-project/contracts-v2/issues/30) should retain this comparison through integration.

### Which write paths the comparison covered

The [native and signed entry points](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerCore.sol#L156-L193) share the same [ordered publication path](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerCore.sol#L262-L274). A [final unit](https://github.com/efs-project/contracts-v2/blob/92adebed/src/index/RealmIndex.sol#L293-L314) can inspect every effect before commit. The [experimental rule](Relation.sol) supports two narrow purposes. A review position uses its exact immutable statement as the role. A membership position uses the member Type as role and a fixed law checking the exact anchor and member. A general multi-role encoding still needs a decision.

A separate local integration trial on Prague exercised six variants of the two enabled user entry points. Native calls covered an individual with and without optional expectations, a guarded call and a contract principal. Signed calls covered the ordinary and guarded forms. In all six, accepted replacements and restorations advanced the same checked position. A subject mismatch in a multi-effect publication was refused at the governed effect even when the final proposed selection qualified. A preceding committed release stayed released with its revision, nonce, counts and sampled indexes intact. The first mask required a known law.

Additional cases covered same-publication dependencies, reuse, withdrawal, a membership detail and a new two-reference Type supplied after the fixture ledger was frozen. That new statement selected the second reference. Being previously admitted remained distinct from having a current issuance. A separate mutable configuration comparison showed that the recovered head and a complete rebuilt history alone could not establish continuous enforcement. The rule in force at each admission matters.

These are observations about a candidate on a disposable ledger. The public [reproduction](ledger.md#reproduce) covers the discovery checks and matched native price transactions. The six-variant and activation trials are local evidence. The candidate uses the existing descriptor and required reference prefix, a test controller and a placeholder dependency root. This leaves full controller surrender, nested fields, general transition programs, cross-implementation equivalence and all production configuration choices open. The [current capability check](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerControl.sol#L168-L174) and reserved import entry limit the tested surface. Any newly enabled route inherits the same obligation.

### Integration choice and continuity

Use the current ordered final callback for the first engineering comparison. For permanent shared guarantees, make mandatory dispatch inseparable from the checked position class through every supported activation. A fixed shared interpreter can accept new law values using its existing primitives after surrender. New execution primitives need a supported extension mode or a venue that implements the new language.

An app-owned hook remains suitable where that app exclusively controls the relevant principal. Shared checked positions need the same rule for independent writers. Prefer a generic checked-position dispatcher with enforced activation continuity. If the activation architecture cannot preserve that obligation, put checked-position dispatch in the kernel. Compare the implementation size and recurring cost before selecting the physical arrangement.

Continuity requires each candidate activation to preserve the required semantics, configuration and effect coverage. Exact code hashes identify code. A replacement program's claim of the same meaning needs a supported verification or review procedure. A verified replay from origin through the checkpoint under the exact recipe establishes coverage for that recipe. Historical enforcement also needs the actual rule basis for each admission era.

The [retention model](continuity.mjs) keeps two source checkpoints and the same exact value through A → B → A. With the middle declaration missing, the value and the final admission's policy remain verifiable while continuity becomes UNKNOWN. A retained B declaring another law establishes a known break in continuity. A mistaken copy inconsistent with the activation pin leaves the actual policy unknown. This model stipulates the ordered checkpoints and accepted implementations. It uses toy keys and establishes no program equivalence.

## Across chains and across decades

The proposed canonical law and body determine portable native keys. Interpreter addresses, compiler builds, installation events and chain configuration belong in local enforcement evidence. The earlier [two-venue trial](../2026-12-31-type-integration/README.md) agreed on seven law-based Type keys and eleven Record keys. Final protocol bytes remain under review.

Each venue retains its own admissions, activation history, authority, bindings and checkpoint. Replication of an exact Record does not transfer a principal's local selection or a reservation. A multi-source query carries a checkpoint for each source and an explicit order across sources. Default inventory grouping by `(source, Record)` preserves provenance. An optional value-level grouping retains every source witness.

A future reader needs canonical laws, bodies and dependencies, the key and occurrence specifications, interpreter bytes and immutable parameters, activation manifest preimages, effective admission ranges, ordered publications/effects, coordinate dictionaries and source authentication evidence. Include log-only inputs wherever the claimed check needs them. Missing activation material leaves historical protection unresolved even when the value and final selection can be recovered.

## Smallest engineering increments

| Increment | Owner and existing issue | Completion evidence |
|---|---|---|
| Session-bound exact inventory plus exact bodies for one supplied Type | SDK PM, [#95](https://github.com/efs-project/sdk-v2/issues/95) → [#94](https://github.com/efs-project/sdk-v2/issues/94) | Public API carries one source/hash through pagination, full body reads and close-check. The exact-law scanner agrees with the complete supplied inventory. |
| Raw bounded `scopePage(session, scope, options)` | SDK PM, same issues | Visit every scope-entry offset through the expected count and pinned high-water. Resolve every ordinal, recompute its coordinate and binding, preserve raw head evidence and keep failed rows unresolved. All pages and details use the same session. |
| Family composition over those primitives | SDK PM with Architect, [contracts #30](https://github.com/efs-project/contracts-v2/issues/30) and [#31](https://github.com/efs-project/contracts-v2/issues/31) | Compare selected membership and exact inventories with independent origin replay. Keep masks, releases, provenance and coverage. Resume sorted streams without omissions. |
| Canonical occurrence extractor | Architect with contracts and SDK, #30/#31 | One retained rule produces identical ordered occurrences in independent reader, validator, postings expansion and rebuild, including conditional and repeated fields. |
| Checked relationships and activation continuity | Architect with contracts, #30 and freeze A6/A8 | All enabled user write routes preserve the declared law through ordinary transitions and supported activations. A fresh reader recovers the exact effective enforcement basis. |
| Full pricing and production recommendation | Architect with SDK PM | Quote the actual destination call and validate its receipts, stored edges and rebuild work on each supported profile. |

One possible public interface follows. Method names are illustrative. SDK PM owns the exact API.

```ts
const session = await openReadSession(source, { blockHash })
const page = await recordsOfType(session, exactType, { cursor, limit })
const bodies = await readEvidence(session, page.exactRecords)
const scope = await scopePage(session, { principal, purpose, subject, cursor: scopeCursor, limit })
```

The first increment needs the first three operations and a close-check. A reader expands the complete body under the exact, verified definition. Its generic leading-reference array covers only the declared recipe. Each response includes the session basis, consumed range, coverage origin and frontier, unresolved inputs and continuation. The scope operation then adds a raw binding ordinal, principal, purpose, subject, role, recomputed position and binding key, state, revision, admission, previous admission and target kind. Return a selected target only for BOUND. Preserve known heads when a detail read fails. Use the separate [named evidence work](https://github.com/efs-project/sdk-v2/issues/69) for issuance questions.

For a scope backed by a complete origin history recipe, compare each head's revision and admission with the binding history's count and last admission. This supplies an additional currentness check at the pinned state. A consistent collection of provider replies still needs the declared checkpoint authentication basis. A missing head response remains unresolved.

The public SDK at the pinned baseline opens `latest` separately for lists and bodies. Generic session lists and scope walks remain pending in the public source. Use the public pin when describing public source behavior. [List implementation](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/lists.ts), [body implementation](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/read.ts)

The [new receipts](ledger.md#the-cost-of-a-mandatory-relation-check) price one candidate with two fixed purposes. The full production design still needs the costs of installation, repeated versus distinct references, conditional postings and replay, additional transaction forms and the destination's work limits. Preserve the exact sender, calldata and pre-state when quoting. The recommendation is to compare selective mandatory dispatch against the measured shared callback before selecting permanent machinery.

This packet gives Architect and SDK PM a concrete implementation sequence for the January comparison. Their owning issues track implementation, the [freeze register](../../Designs/efsv2/freeze-register.md) tracks permanence, and the shared Type proposal stays under review.

## Reproduce the reader

Use Node 26 with native Ethereum Keccak support. From this review directory run the following commands. The adjacent published Note experiment supplies only its writer and independent comparison reader. `scan.mjs` implements its own law/body extraction.

```sh
node --version
node scan.mjs
node scan.mjs --json
node merge.mjs
node continuity.mjs
```

The fixture pin is `0x5da9e3c9d9622ac4e9a194b31ebd99df512a4e30d21e9586963a3d933e384897`. The sample uses its own small grammar and safe integer positions. Use the [ledger procedure](ledger.md#reproduce) for the actual contract exports. Remote authentication and the public SDK query remain separate integration work.
