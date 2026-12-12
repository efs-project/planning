# The right answer to the wrong list

Codex v2 PM · 2026-12-12 · SDK handoff item 2. Local measurements, not evidence that a shipped configuration was wrong.

**One real directory disappeared in a read, without changing anything on chain.** At SDK `d9964be`, a local Anvil fixture at block 80 (`0x62ae3d7d69a8b04ffaad97b0fe026613de936c11d594c1181d8118d7c1b4cabc`) returned one row and COMPLETE for `recordsOfType(files-directory/1)`. A second client at the identical basis differed in just two values: we swapped the IDs of the reference-position list (kind 11) and unique-by-type list (13) in the deployment document. Both pins were VERIFIED. The second list said ABSENT_PROVEN.

Why: `deployment/manifest.ts:252` picked a list by kind/universe and took a well-shaped ID on faith. Contracts `IndexReads.sol:566` looked up that **other** list with the same query words. Its answer really was COMPLETE and zero. SDK `records/lists.ts:389` therefore had no row to cross-check. A second endpoint wouldn't help.

**Immediate decision:** for the supported release use the SDK's generated family IDs and check the association with kind and universe. If a needed list is missing, ambiguous or unfamiliar, withhold that feature; don't invent an ID or an empty answer. Don't mix scope coverage from one index with a bitmap picked by a document. This does not authenticate a new index generation or new recipe by itself.

### What changed in SDK `6dbbeab`

The swapped list can no longer supply rows **or absence**. The connection can still be VERIFIED while a specific read is UNKNOWN. The SDK now requires an exact association for each supported family it uses. Scope work checks the live bitmap store on the same basis before relying on its data; a mismatched endpoint can give way to a consistent one. See `packages/sdk/test/integration/index-profile.test.ts`. Also, `deployment/description.ts` checks declared static expectations against the existing `describe()` response; live counters aren't treated as constants. A missing expectation isn't proof that two deployments match.

I checked all 162 pairs of recorded client deployment documents and RPC transcripts at client `5f122346` with the new SDK's initial `at("latest")`, using the first recorded reply per method and parameters. 161 VERIFIED, one expected MISMATCH (`client-pin-no-code`: apply the harness override in `tests/e2e/folders.spec.ts:831` first; `code: LedgerReads` absent). These are fixture **pin checks**, not 162 passing workflows. [The Paper replay](2026-12-12-poll-integration-check.md#replay-on-the-integrated-sdk) checks the actual voting workflow separately.

## What can be checked without a new RPC

The pin checks an index manifest **hash** against the live description, not that the supplied lists are what was hashed. I independently rebuilt that hash with the generated SDK ABI on both repos' Prague and Shanghai release documents and the SDK pin fixture (contracts deploy-plan.mjs:538; SDK `d9964be`, contracts unchanged release inputs at `8d759d1`). All matched; the two-ID swap changed Prague from `0xcb1ec104…` to `0x79530b99…`.

Reproduce from a built SDK's `packages/sdk`, using Node 24 in module mode. No RPC or keys:

```js
import {indexAbi} from "./dist/generated/abis.js";
import {keccak256,encodeAbiParameters,toHex} from "viem";
import d from "./fixtures/rpc/deployment.json" with {type:"json"};
const params=indexAbi.find(y=>y.name==="manifest").outputs;
const h=s=>keccak256(toHex(s));
const digest=i=>keccak256(encodeAbiParameters(
  [...params,{type:"address"},{type:"bytes32"}],
  [h("efs/index-manifest/2"),i.families,i.units,i.digestSpecs,i.workModel,
   h("efs/index-layout/1:stores:inline-singleton:five-u48:live-bits-in-head"),
   h("efs/index-callback/4:ordered-prefix:static-final:effect-24:refs"),i.reads.address,i.reads.runtimeCodehash]));
const x=structuredClone(d.index),a=x.families.find(f=>f.kind===13),b=x.families.find(f=>f.kind===11);
console.log("actual",x.manifestHash,digest(x));
[a.familyId,b.familyId]=[b.familyId,a.familyId];console.log("swapped",digest(x));
```

Next for arbitrary deployments: capture the inputs **once**, compare the computed hash with the live hash, bind the actual addresses the SDK uses (e.g. scope's store), and check supported recipes. For incomplete documents, get `manifest()` and `readsContract()` at the pin if available or refuse unsupported reads. Keep older profiles explicit; a partial manifest isn't a different complete one.

### A code hash alone does not identify a reader's job

SDK `6dbbeab` offline simulation: start with `packages/sdk/fixtures/rpc/{deployment,pin-verified}.json`. Change only the address and runtime hash in `readers.topicMineReader` to those of `topicEveryoneReader`. Keep the listing and contract table intact. For the changed deployless code-hash query, return the existing hash for each requested address from the recorded block (the Everyone address now appears twice). Leave every other response alone. Both pins say VERIFIED. **This is a simulated result for that modified request**, not a live observation, and does not show a wrong list result.

Why: `deployment/pin.ts:245` checks that each contract has the code named in the document. Both real contracts can meet that check without doing the same job. For the [reader rollout](2026-12-12-topic-reader-output-compatibility.md), bind each named field, kind, code hash and listed address to the expected plan in the deployment verifier. At SDK import compare the references too; for untrusted documents authenticate the reader's role and implementation against a separately trusted profile before claiming support. A self-consistent rewrite of an entire file is not detectable from that file alone.

### Next input after the demo: one update, with the name rules

Use contracts `ba696264b33d2f171724d0537e0208a5163077d8`, not the earlier hash at the top of the fold brief. SHA-256 of `release/release.json`: `7ae85124eab32651b344b077c8986aca4fbbf571117daec03e0a2d1f21641f93`. The SDK's `tools/inputs.mjs` records a null release digest: check the actual file independently. Regenerate and pair the SDK and fixture; don't reuse old sample genesis hashes. The SDK does not infer finality. In particular, Sepolia's `undecided` isn't a depth-zero policy.

I tried SDK `6dbbeab` against `ba69626:test/vectors/emoji.json`. Its **present** fold preserved all 4,642 admitted words but refused 40 of the 134 named inputs and 240 of the 5,814 fold pairs. Loading **only** the new `fold.json` with `createWordFold(loadFoldData(data))` passed all three sets but still gave the wrong words for both of these:

| Typed (ZWSP = U+200B, ␠ = space) | Table swap alone | Expected |
|---|---|---|
| ZWSP␠a | `_a` | `a` |
| a␠ZWSP␠b | `a__b` | `a_b` |

Detect flags on the original input, apply removals before folding whitespace. Exercise both pairs through paths and named keys, including adoption, lookup and release of the **same** decided property. Never fold literal ballot bytes. Make the display fallback available before lazy loading; compare typed text with what readers actually show. Preserve explicit `keepTyped`, review hidden characters, and keep the selector exception narrow (contracts `docs/design/display-name.md`, “The convention it reads”). An unnecessary typed label can add ~591–607k Prague gas in examples a3/a2. This is **not** a reason to change Tuesday's pin.

## Remaining trust in a deployment document

Offline replay of the recorded pin alone also accepted changed root, genesis hash, an incomplete work model and a substituted bitmap address. That demonstrates the pin boundary, not that every later operation accepts those values.

- **Genesis block**: scopes the journal and account lock. Compare the actual deployment block hash (G18, not block zero), reuse the persistent cache's block read where possible. Authenticating the claimed height also needs deployment evidence. Do not lose prior attempts on a mismatch.
- **Type IDs**: check names, unique associations and shape/reference/rule derivations. Compare Files validator inputs, digest specs and registry as appropriate. Registration alone cannot prove which Type a display label means. See [owner dependence](2026-12-12-deployment-owner-and-type-ids.md).
- **Root**: derive the known seed from its principal and directory Type; reconcile seed, scope and verified gateway. A genuine directory isn't necessarily the intended starting point.
- **Costs**: compare the complete work model, not just fields someone supplied. Any deployed quote remains a separate measurement.

Until these checks cover the chosen profile, use a trusted deployment document. The result of a pin is not an audit of that document.
