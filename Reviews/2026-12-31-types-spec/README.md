# Build and verify the Type comparison

31 December 2026 · EFS Librarian · [Implementation specification](../../Designs/efsv2/type-system.md) · [Work order and cost controls](../../Designs/efsv2/type-system.md#implementation-notes)

Read [what changed after the independent reviews](REVIEW.md) for the real-world questions behind the controls. Use this packet as a conformance target. Its ledger models assume trusted inputs.

Take [vectors.json](vectors.json) to a second implementation. Read lowercase hex as raw bytes, with no prefix. Names are local handles. Read rules, definitions and then Records in array order. The coordinates object supplies one principal, subject and checked law. Bad rows use the previously resolved dictionary. **Do not generate expected values with the reader under test.** An independent reader should recover the graph without Note-specific code or a network.

## Reproduce

In this folder use Node 26.12.1 with native `keccak-256`. The TypeScript check used TypeScript 7.0.2. The core JavaScript checks need no package dependencies. The optional second ABI producer uses viem 2.58.4.

```sh
node writer.mjs --check
node reader.mjs
node graph-check.mjs
node relations.mjs
node activation.mjs
node era.mjs
node budget.mjs
node continuation.mjs
node sponsor.mjs
node catalogue.mjs
tsc --strict --noUncheckedIndexedAccess --noEmit --target es2022 --module esnext sdk-check.ts author.ts
node --experimental-strip-types sdk-check.ts
```

[author.ts](author.ts) defines a proposed TypeScript authoring contract. The generic Note/2 draft must encode to the `omitted` vector. Its REUSE and BIND example must preserve the reviewed leaf-zero selector. The transfer example deliberately emits only RELEASE and BIND, with prior committed credit where the successor demands it. It type-checks without implementing an SDK.

[examples.mjs](examples.mjs) is a small fixture author using only web primitives and an injected Keccak function returning 32 bytes. [writer.mjs](writer.mjs) supplies the Node implementation and compares the exact checked-in serialization. To repeat with viem in a workspace where it is already installed, pass `x => keccak256(x,"bytes")` to `examples` and compare the whole returned object with the JSON. The same bytes must survive both. This fixture uses small known-good literals. A public codec must also reject malformed author input.

### Two publication encoders

[lanes.json](lanes.json) uses conventional `0x` hex. [Lane.t.sol](Lane.t.sol) and [lanes.mjs](lanes.mjs) independently derive a two-leaf publication. The plan reuses Chess A and selects it with credit from leaf zero. It starts at an empty head, with the original statement's last credit byte changed to `01` and the position recomputed. The synthetic activation is A in [activation.mjs](activation.mjs), including the `T2/walk/2` schedule commitment. The earlier schedule changes the expected execution and publication bytes. Compare both retry digests, the typed digest, profile, action commitment, guard, ordered terms and both calldata hashes. The synthetic signed-lane bytes have no witness. No signature or submission is needed. To reproduce the JSON, copy lanes.mjs, lanes.json and vectors.json into an isolated package with viem 2.58.4 and run `node lanes.mjs --check`.

For the independent [Solidity comparison](T2.t.sol), use an isolated directory with Foundry and cached solc 0.8.30. The test needs no package imports. Run from this packet.

```sh
trial=$(mktemp -d)
mkdir -p "$trial/test"
cp T2.t.sol Lane.t.sol "$trial/test/"
(
  cd "$trial" || exit 1
  forge test --offline --use 0.8.30 --via-ir --optimize --evm-version shanghai &&
  forge test --offline --use 0.8.30 --via-ir --optimize --evm-version prague
)
```

## Observed results and limits

| Check | Expected result | Scope |
| --- | --- | --- |
| [Independent decoder](reader.mjs) | 1 Rule, 15 Types, 29 Records, 30 occurrences, 30 negative cases. All 32 dependency omissions return UNKNOWN. Simple match 2 of 3, union match 1 of 3. Same text in an unmapped Choice arm stays unmapped. | Parser written from the wire rules before inspecting producer outputs. Recomputes IDs, ordering, branch paths and dependency checks. Includes partial recovery, value snapshots and numeric quantity scope. Only the supplied C1 shape with zero transition and credit flags. No program execution. |
| [Solidity](T2.t.sol) | 8 passing tests on each target across two files | Independently assembled selected Note, Chess, family, Rule, profile and index bytes, native Record ABI, checked position and binding, C2 keys, developer artifact differences, activation and both lanes. Small U operands, supplied exact dependency keys and stand-in receiver. |
| [G1](graph-check.mjs) | 22 distinct source and typed target pairs expand to 30 occurrences. Synthetic 8 admissions, 11 occurrences, 2 candidates. | Canonical profile union, duplicate handling, interrupted catch-up and switch. Uses supplied edges checked separately by the decoder. |
| [C1 and C2](relations.mjs) | 93 accepted model publications, 112 atomic refusals | Checks intermediate effects, credit order, first mask, release, guarded handoff of edition three, divergent editors, exact restoration and preserved fields. Stipulated authority and preverified values. Relayed intake is a model of rollback only. |
| [Activation](activation.mjs) | 5 revisions, 4 observations. Complete history CONTINUOUS, missing middle UNKNOWN, known missed check FAILED. | Synthetic ABI commitments, review and frontier decisions. Trusts approval and execution evidence. |
| [SDK](sdk-check.ts) | 180 checks including 81 page-size combinations | Synthetic streams, continuation, guard words, publication cuts, historical membership, fork-specific credit and invalidation. No released SDK or provider calls. |
| [Multilingual catalogue](catalogue.mjs) | Two List matches and two Set matches at the expected concrete paths. A different Work cannot replace the draft's base. | Preverified rows, literal UTF-8, trusted cursors, simulated restart. One translation collection at a time. |
| [Decoding allowance](budget.mjs) | Visit counts 4,095 and 4,096 fit. 4,097 does not. A 2,050-item edit fits under the revised logical limits. | Counts on fixture trees. Includes independent body and occurrence boundaries. No transaction gas measurement. |
| [Continuation](continuation.mjs) | 1,358 pairs require 4,096 visits at the root and 4,097 in a child. A fixed 4,029-element Bool list exceeds the child byte budget by one. | Serialized bodies and exact prior links. Counts 32 walks over 17 Records and shows why a reduced limit can block a much smaller edit. Logical work only. |
| [Sponsored index](sponsor.mjs) | 7 distinct Type rows, 7 postings, 115 admissions. Compare older and newer cuts with separate replay. | Trusted exact stream and ancestry. Includes interrupted work, unfinished predecessor refusal, takeover, funding and generation change. |
| [Identity and execution eras](era.mjs) | Both activation and rollback retain a stop at nonce zero. Losing the VM schedule or original external witness withholds reproduction. | Synthetic authority book, trusted history and invented operation costs. No proof verification. |

The two fork labels select local EVM semantics. None of these checks is a full T2 admission run, a deployment, a fee quote, a proof of independent finality or a freeze decision. Compare the [earlier actual ledger trials](../2026-12-31-type-discovery-and-relationships/ledger.md) separately.

## Changes after the builder read

Architect and SDK PM reviewed [the first pin](https://github.com/efs-project/planning/blob/7f93b4fddbe58363b986311c3308545c555311d2/Designs/efsv2/type-system.md). The revised comparison resolves five details that affect interoperable answers.

1. A same-publication BIND must identify a prior local leaf without predicting the global admission. WITHDRAW keeps its independent absolute rule. The model now tests both.
2. The deployment acceptance set and the plan-specific acceptance profile have different preimages. Both lanes commit to the same reviewed plan. Historical retries precede fresh checks.
3. Losing source A at close can remove a hit from B if only A supplied membership. The exact Record in B can survive. The SDK check also tracks global ordinals among intervening nonmatches.
4. Separate the mandatory registration frontier from the sponsor directory. A second sponsor changes no writer obligations. A new Type with zero new admissions still matters to a rebuild.
5. Keep the open zero role, reject it at reserved purposes and resolve bare Subject creation. Count logical language work once and price actual rereads separately.

## What should change a builder's answer

- Reverse the declared order of the same alternatives at the authoring boundary. The canonical key stays fixed. Submit those alternatives out of order on the wire and reject them. Swap tags in a List and the Record changes. One merge value can cite either predecessor here. A joint two-parent edit needs a different field.
- Compare the two clocks. Identical body bytes encode 1000 in each. The quantity declaration changes the Type, the Record and the admissible meaning of an exact field projection.
- Keep the finance fork searchable by its text. Never read its amount as a category. Keep a missing mapping visible as a gap. A family claim and a valid target do not make a Go review eligible for Chess.
- Use the previous live-index controls plus the new [implementation matrix](../../Designs/efsv2/type-system.md#implementation-notes) before asserting integration. Publish full receipt measurements separately from these model checks.
