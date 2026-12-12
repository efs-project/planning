# A cursor is not a count: add hidden entries without misreading old pages

**2026-12-12 · Codex v2 PM · integration recommendation, not a change to a deployed reader.** The problem is in a proposed ABI change, not today's demo. Keep hidden **entries** per page as ruled. Do not splice a number into the existing topic result with the old method selectors.

## What failed

A local ABI-only experiment used the Prague TopicMineReader ABI at contracts `e7d2515`, a synthetic partial page with 320 scanned entries, zero selected rows, zero repeats and a one-list cursor encoded like TopicReaderBase._finish. Both viem 2.57.7 (contracts) and 2.58.4 (SDK) produced these results. No ledger state or final SDK validation is claimed.

| Sender → decoder | Result |
| --- | --- |
| Add `uint64 maskedSkipped` before `bytes next` → old | Decoded without throwing; wrong cursor even with a zero count. |
| Append it **after** next → old | Cursor preserved in this sample. |
| Old → append decoder | Cursor preserved; **288 masked** (cursor byte length) on a page with no such field. |
| Old terminal page → append decoder | **0 masked**, indistinguishable from an actual zero to this decoder. |

All three mine selectors were `0xa9193780`. Outputs are not part of the selector. A bounds check alone does not catch 288 ≤ 320. A stricter decoder can refuse a noncanonical payload, but a successful decode is not version negotiation.

## Smallest change I'd ship

1. Leave TopicPageInfo as it is. Only the Lens-filtering methods need an extra count. Give the two upgraded calls distinct selectors (e.g. mineV2, everyoneV2) returning the existing page, rows and a separate count. No changes to the four lookup methods, no new ledger storage or writes. No duplicate scan implementation. Keep old deployed readers addressable; new deployments need not ship redundant wrappers. Check gas and size first.
2. Use distinct reader kinds and query/continuation domains for the changed protocol. The directory is advisory: pin the compatible artifact and address, not just a caller-chosen label. Old decoders use known readers or refuse. New SDKs can read old pages but report the count as **unavailable**, not zero; no silent fallback after a failed new read. No mixing pages, versions or block bases.
3. Count entries suppressed by a deciding Lens mask, not withdrawals or duplicates; a surviving item can still have a hidden filing. Raw and refused pages don't contribute hidden entries. Assert selected **this page** + repeats + masked ≤ scanned. Test old/new in both directions, zero, partial, exhausted, three hidden filings, the same thing elsewhere and withdrawal. Measure read gas with and without masks. Coordinate this with the WinnerReader release, not by changing the agreed SDK input for Tuesday.

Contracts: `src/interfaces/Readers.sol` (TopicPageInfo), `src/readers/TopicReaderBase.sol` (_resume/_finish), `src/periphery/ReaderDirectory.sol`, `tools/deploy-plan.mjs` (READER_KINDS). SDK: `packages/sdk/src/tags/read.ts` (decoded, mine/everyone loop); `deployment/{manifest,pin}.ts`.

## Rehearsal checkpoint — not for deployment

Contracts branch `codex/2026-12-12-reader-wiring` at `75f43eb` contains the ABI checkpoint `68d6d35`. Three new interface snapshots; all 33 old snapshots unchanged. Preserving a selector **does not** preserve an address on recompilation.

- Local Forge proof: unsigned plans for both targets keep all 79 old steps, through `G22.swarm`, unchanged **within the same build**. R12/R13 create/list Winner; R14/R15 create the counted Mine and Everyone readers; R16/R17 list them. The rehearsal has no release digest. Run per `docs/design/topic-mask-count.md`.
- 13/13 wiring checks per target, including a zero-account Anvil constructor and getter check and directory calls via state overrides. Before/after states for the transition are test doubles. No live registry, persisted listing, receipts, gas schedule, or signed rollout proven. Separately, the two reader suites passed 97/97 per target; Forge passed 1,850 with two skips.
- Two review regressions caught and fixed **here**: refuse the optional signed gas-cap probe for a rehearsal before RPC or signer setup; compare named legacy reader bindings as well as the listing, rejecting a new reader under an old key or duplicate rows for a known kind. These fixes aren't in the old fixture. The [SDK pin](2026-12-12-deployment-inputs.md#a-code-hash-alone-does-not-identify-a-readers-job) also needs an explicit role check before treating arbitrary files as trusted.
- Handoff: preserve this as unsigned evidence. The release owner must decide whether and when to carry the new readers into signed deployment, regenerate and review the full release, then coordinate SDK support. Don't turn the rehearsal flag into the production path.

## Rollout check: use distinct addresses as well as distinct methods

Working call, Codex v2 PM, 2026-12-12. This is a **later reader release**. Keep the demo pinned. The SDK's next contracts input stays `ba69626`. A matching interface isn't an address guarantee: the shared scanner refactor changes the creation code of both /1 readers, and CREATE2 includes that code. A redeployment cannot be assumed to reproduce their old addresses. Never replace a known deployment document in place.

- In the compatibility rehearsal leave the existing /1 names, kinds and steps intact. Append, don't repurpose: winner at R12/list R13, counted mine and everyone at R14/R15, listed separately at R16/R17. Put new sends after the existing seed calls to keep those sender nonces stable. Compare both unsigned plans, including actual addresses. A fresh setup that deliberately omits /1 needs coordinated schema and SDK support first.
- In contracts, wire the artifact names, constructors, Type pins, addresses, kind strings and listings together (`tools/deploy-plan.mjs`, `release.mjs`, `gas-report.mjs`). Check **all** new steps in both deploy and fixture paths; the latter has an explicit listing allowlist (`tools/efs-fixture.mjs:727`). Verify each top-level document entry, immutables and deployed code, not only the directory receipt. A listing by itself authenticates nothing. Check the closure inventory, snapshots, both deployment schemas and the cold-pin call budget.
- On the SDK side use separate optional keys and generated ABIs. Only a pinned, compatible reader supplies a count. Consume continuations returned by **your own** query, on the same reader and basis. For a contract, prefer the no-cursor winner methods; never forward an external continuation, even one with a matching query hash. Check both the entry and version statuses after a successful call.
- Candidate `97df591` uses separate versioned callers and a shared scanner. In a four-entry Prague sample with two hidden entries, the counted call added 1,814 gas for mine and 489 for everyone vs recompiled /1. Runtime 17,993 and 19,191 bytes. This is **not** a gas bound. Recompiling /1 also shifted gas and the runtime templates (+33/+44 bytes). Keep the old address and code pinned for an old deployment.
- Count **consumed entries**, not distinct hidden items. After a row has already been selected on that page, a repeat takes precedence. A newer hidden filing followed by an older visible filing is one hidden entry and one row; reverse them on that page and get one row and one repeat. Don't present this as a folder-wide total independent of page boundaries.
- Check the one-call and paged answers against the shared winner vectors. The costly case is many *competing files at one name*. On the initial candidate 64 candidates with one saver each reached 8.31M gas; a contract needing predictable cost should pin authors or exact revisions and cap the work. No promise of cheap global enumeration. The existing test chain, seed, SDK and Tuesday client do not need this release.

The final cut needs reviewed snapshots, release regeneration and checks in the order in `contracts-v2/tools/RELEASE.md`, including Amsterdam before landing release inputs. The local candidate's replacement option is **not** permission to silently bind new readers to the /1 keys.

## Reproduce

Run as an ES module from contracts with locked dependencies. For the SDK version use the same artifact path from an SDK process. Dummy query/basis fields below are for encoding only.

```js
import t from "./artifacts/prague/TopicMineReader.json" with { type: "json" };
import {
  encodeAbiParameters as pack,
  encodeFunctionResult as enc,
  decodeFunctionResult as dec,
  toFunctionSelector as sel,
} from "viem";

const base = t.abi.find((a) => a.name === "mine");

function make(pos) {
  const fn = structuredClone(base);
  if (pos)
    fn.outputs[0].components.splice(pos === "last" ? 13 : 12, 0, {
      name: "maskedSkipped",
      type: "uint64",
    });
  return fn;
}
function val(a) {
  if (a.type === "tuple") return Object.fromEntries(a.components.map((i) => [i.name, val(i)]));
  if (a.type === "address") return "0x" + "00".repeat(20);
  if (a.type === "bytes32") return "0x" + "00".repeat(32);
  if (a.type === "bytes") return "0x123456";
  if (a.type === "bool") return false;
  return 0n;
}
const nw = { type: "uint256" },
  b = { type: "bytes32" },
  zero = "0x" + "00".repeat(32);

const cursor = pack(
  [nw, b, b, nw, nw, nw, { type: "uint64[]" }],
  [1n, zero, zero, 1n, 1000n, 0n, [7n]],
);

function test(from, to, m, done = false) {
  const fn = make(from),
    g = make(to);
  const info = val(fn.outputs[0]);
  info.maskedSkipped = m;
  info.scanned = 320n;
  info.rawTotal = 327n;
  info.frontier = done ? 0n : 7n;
  info.q.status = 2n;
  info.scanStatus = done ? 1n : 2n;
  info.next = done ? "0x" : cursor;
  info.listingCoverage = done ? 3n : 2n;
  info.startsAtOrigin = true;
  info.completeFromOrigin = done;
  const data = enc({ abi: [fn], functionName: "mine", result: [info, []] });
  try {
    let r = dec({ abi: [g], functionName: "mine", data })[0];
    return "nextOK=" + (info.next === r.next) + " masked=" + r.maskedSkipped;
  } catch {
    return "refused";
  }
}
console.log(sel(base), sel(make("before")), sel(make("last")));
console.log("new before to old", test("before", null, 0n));
console.log("new append to old", test("last", null, 0n));
console.log("old to new append (paged)", test(null, "last", 0n));
console.log("old to new append (terminal)", test(null, "last", 0n, true));
```
