# Build and verify the Type comparison

31 December 2026 · EFS Librarian · [Implementation specification](../../Designs/efsv2/type-system.md) · [Work order and cost controls](../../Designs/efsv2/type-system.md#implementation-notes)

Take [vectors.json](vectors.json) to a second implementation. Read lowercase hex as raw bytes, with no prefix. Names are local handles. Read rules, definitions and then Records in array order. The coordinates object supplies one principal, subject and checked law. Bad rows use the previously resolved dictionary. **Do not generate expected values with the reader under test.** An independent reader should recover the graph without Note-specific code or a network.

## Reproduce

In this folder use Node 26.12.1 with native `keccak-256`. The TypeScript check used TypeScript 7.0.2. The JavaScript checks have no package dependencies.

```sh
node writer.mjs --check
node reader.mjs
node graph-check.mjs
node relations.mjs
node activation.mjs
tsc --strict --noUncheckedIndexedAccess --noEmit --target es2022 --module esnext sdk-check.ts
node --experimental-strip-types sdk-check.ts
```

[examples.mjs](examples.mjs) is a small fixture author using only web primitives and an injected Keccak function returning 32 bytes. [writer.mjs](writer.mjs) supplies the Node implementation and compares the exact checked-in serialization. To repeat with viem in a workspace where it is already installed, pass `x => keccak256(x,"bytes")` to `examples` and compare the whole returned object with the JSON. The same bytes must survive both. This fixture uses small known-good literals. A public codec must also reject malformed author input.

For the independent [Solidity comparison](T2.t.sol), use an isolated directory with Foundry and cached solc 0.8.30. The test needs no package imports. Run from this packet.

```sh
trial=$(mktemp -d)
mkdir -p "$trial/test"
cp T2.t.sol "$trial/test/"
(
  cd "$trial" || exit 1
  forge test --offline --use 0.8.30 --via-ir --optimize --evm-version shanghai &&
  forge test --offline --use 0.8.30 --via-ir --optimize --evm-version prague
)
```

## Observed results and limits

| Check | Expected result | Scope |
| --- | --- | --- |
| [Independent decoder](reader.mjs) | 1 Rule, 13 Types, 24 Records, 27 occurrences, 26 negative cases. All 27 dependency omissions return UNKNOWN. Two matching reviews, one other subject. | Parser written from the wire rules before inspecting producer outputs. Recomputes IDs, ordering, branch paths and dependency checks. Only the supplied minimal C1 shape. No program execution. |
| [Solidity](T2.t.sol) | 5 passing tests on each target | Independently assembled selected Note, Chess, family, Rule, profile and index bytes, native Record ABI, checked position and binding. Small U operands, supplied exact dependency keys and stand-in receiver. |
| [G1](graph-check.mjs) | 19 distinct source and typed target pairs expand to 27 occurrences. Synthetic 8 admissions, 11 occurrences, 2 candidates. | Canonical profile union, duplicate handling, interrupted catch-up and switch. Uses supplied edges checked separately by the decoder. |
| [C1](relations.mjs) | 29 accepted model publications, 35 atomic refusals | Checks intermediate effects, credit order, first mask, release, handoff and preserved fields. Stipulated authority and preverified values. Relayed intake is a model of rollback only. |
| [Activation](activation.mjs) | 5 revisions, 4 observations. Complete history CONTINUOUS, missing middle UNKNOWN, known missed check FAILED. | Synthetic ABI commitments, review and frontier decisions. Trusts approval and execution evidence. |
| [SDK](sdk-check.ts) | 111 checks including 81 page-size combinations | Synthetic streams, partial results, continuation and guard words. No released SDK or provider calls. |

The two fork labels select local EVM semantics. None of these checks is a full T2 admission run, a deployment, a fee quote, a proof of independent finality or a freeze decision. Compare the [earlier actual ledger trials](../2026-12-31-type-discovery-and-relationships/ledger.md) separately.

## What should change a builder's answer

- Reverse the declared order of the same alternatives at the authoring boundary. The canonical key stays fixed. Submit those alternatives out of order on the wire and reject them. Swap tags in a List and the Record changes. One merge value can cite either predecessor here. A joint two-parent edit needs a different field.
- Compare the two clocks. Identical body bytes encode 1000 in each. The quantity declaration changes the Type, the Record and the admissible meaning of an exact field projection.
- Keep the finance fork searchable by its text. Never read its amount as a category. Keep a missing mapping visible as a gap. A family claim and a valid target do not make a Go review eligible for Chess.
- Use the previous live-index controls plus the new [implementation matrix](../../Designs/efsv2/type-system.md#implementation-notes) before asserting integration. Publish full receipt measurements separately from these model checks.
