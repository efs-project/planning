# The network can change; the declaration can't silently change with it

#kind/review #repo/contracts #repo/sdk #topic/efsv2 #topic/types

**Finding, not a new owner ruling.** While checking the decision-poll reader, I found the fixture and a second ledger had different Files Type IDs. Four unsigned local plans using the committed artifacts isolate why. This confirms [[../Designs/efsv2/type-versions-and-families#4. The stalled decision: what a Type's id is|the identity question in §4]]; it doesn't block the current /1 rehearsal.

| Change from first row | Matching Type IDs / 13 | Matching rule runtime hashes / 13 | Matching rule initcode hashes / 13 | Record ID prefix for text/1 body `Hi` |
| --- | ---: | ---: | ---: | --- |
| Prague, chain 31337, owner A | 13 | 13 | 13 | `0xd5f7caf8c615` |
| Only chain → 31338 | 13 | 13 | 13 | `0xd5f7caf8c615` |
| Only owner → B | **0** | 13 | 7 | `0x6b11a49916e3` |
| Shanghai, chain 31338, owner A | 13 | 13 | 13 | `0xd5f7caf8c615` |

The deploy planner uses the controller owner as the declaration key, inside the descriptor. Changing it changes the shape hash; sibling Type IDs can also enter rule constructor arguments. The kernel faithfully assigns different IDs to different declarations. An ownership transfer later doesn't rewrite historical IDs. These are plans, not four deployments, imports or proof of the same validation behavior.

## What to do

- **Now:** take exact Files IDs from the consumer's trusted deployment profile alongside ledger and reader. Never bake local sample IDs into a general verifier or accept these trust anchors from the proof submitter. Exercise the library against a second real local ledger with different pins, and reject the wrong set. Same choice for SDK text IDs when recomputing votes. A poll on chain A counted on B still commits A's values.
- **Before a lasting deployment:** require an independent operator to reproduce or admit the original exact declarations, with a different controller, and rederive an unchanged record ID. Keep source attribution and source admission evidence separate. Do not treat a second local Type with the same display name as equivalent. Prefer convergence for unstamped definitions per §4; a narrower option to test is importing the original public declarations independently of control. Sharing private keys is never the fix.
- **Not proposed here:** changing the hash, registry, counter, deployed data or release. A new deployment's default Type set differing is not proof that importing a particular declaration is impossible. Realm-local selection, tally venue and the ballot's realm remain separate.

## Reproduce without a node, wallet or signing key

Contracts `c2ee084`, Node 24.21.0, installed locked dependencies. Inspect `tools/deploy-plan.mjs` (descriptor, computePlan G10), `tools/efs-deploy.mjs` (owner is signer), `src/lib/Keys.sol` (shape, typeId, record). In the contracts repo, evaluate this as an ES module. After the owner marker the output is: unsigned flag, Type, runtime and initcode matches, then the record prefix.

```js
import {buildPlan,keys} from "./tools/deploy-plan.mjs";
const rows=[["prague",31337,"12"],["prague",31338,"12"],["prague",31337,"34"],["shanghai",31338,"12"]];
let base;
for (const [target,chainId,byte] of rows) {
 const {profile,local}=await buildPlan({key:null,owner:"0x"+byte.repeat(20),chainId,artifacts:"artifacts/"+target});
 base ??= profile;
 const matching = k=>profile.filter((p,i)=>p[k]===base[i][k]).length;
 console.log(target,chainId,byte,local.unsigned,matching("typeId"),matching("ruleCodehash"),matching("ruleInitcodeHash"),keys.record(profile[12].typeId,"0x4869").slice(0,14));
}
```
