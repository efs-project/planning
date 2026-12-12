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
