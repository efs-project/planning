# If the phone goes missing, who owns the next edit?

2026-12-31 · @v2-pm · [Freeze register A1/A2](../Designs/efsv2/freeze-register.md) · [Identity #33](https://github.com/efs-project/contracts-v2/issues/33) · [Posting and copying #29](https://github.com/efs-project/contracts-v2/issues/29)

**Hold the first lasting author, grant or signature, including on testnet.** An upgrade can teach a reader new rules. It cannot establish after the fact which device was allowed to speak for Alice when an old edit went in. Keep disposable work separate.

[James’s requirement](../Designs/efsv2/owner-rulings.md#original-authors-survive-a-copy-one-person-with-several-keys-type-versions-before-any-freeze-2026-12-08-night): one author, several independently replaceable keys with different powers. [An address is the name](../Designs/efsv2/owner-rulings.md#an-address-is-the-name-a-key-retirement-should-travel-identity-belongs-in-the-kel-design). On one chain show both existing histories together, keeping control separate. The same contract address elsewhere need not be the same author. Never link different personas merely because they use one device.

## Compare the alternatives on one history

| Approach | What survives replacement | What a stranger can prove later |
|---|---|---|
| Change the connected account; show both in a Lens | Old revisions remain readable. New edits use different author positions. | Two publishers. No evidence one could act for the other. |
| Have one smart account publish from day one | Its EFS identity can survive controller changes while it keeps the same calling address and Realm. Not an automatic migration from a key or supported by today’s SDK writer. | Native EFS evidence identifies the account, not by itself the device or its historical permission. Repeat on another Realm separately. |
| Stable EFS author + explicit authority history | The target: keep the home, bindings and bylines. Devices and wallet controllers can change. | Require independently checkable permission at admission. Test a retained companion record against ledger-level evidence before deciding what must be permanent. |

I recommend testing the third approach first, with wallets free to manage keys. No requirement for a new wallet or registry has been established. [Keys and accounts](../Designs/efsv2/keys-and-accounts.md) and [posting keys](../Designs/efsv2/posting-keys-and-copied-authorship.md) are drafts. The [present #41](https://github.com/efs-project/contracts-v2/blob/eed5a662/docs/design/identity-after-key-retirement.md#L51-L73) fixes the [old nonce assumption](2026-12-17-v2-pm-identity-and-replay.md). It is design input, not a working delegation path. Compare a single Principal interface with separate account and managed-author references on setup, cost, migration and independent verification ([E1](../Designs/efsv2/owner-decision-inbox.md#v2-e1--principal-surface)).

**First test: revoke before the phone ever posts.** #41 allows an admitted grant to establish the author before a post. Posting P3 stores a grant on first use. Distinguish a privately signed, unused grant from one actually admitted. Only the latter can establish the author early. Show exactly where a reader finds that admission and cancellation, even at wallet nonce zero. A delayed first use must not resurrect a cancelled grant. If registration waits for first use, cancel before it. Is that cancellation itself the first authorized admission? Count it only if the account specifically authorized that identity choice; a device surrendering its own grant must not choose for Alice. Test this as a proposal, not an agreed rule.

### Two devices, the same publication

**Dec 31 · local control, not a proposed wallet.** From one snapshot, both a phone and a tablet could post text through a single contract account. In separate branches each posted the same note at nonce zero. Within each build target the entire native EFS publication evidence and first admission compared byte for byte equal. The contract account was the author. These rows cannot tell a reader which of the two devices acted. This comparison does not include external transaction history or wallet storage.

Adding a second, mandatory-in-the-test-account record to that same publication, naming the note, acting address and grant epoch, left the first admission identical but changed the actions hash and publication ID. A reader found the different actor. **A recorded statement is not proof of permission.** Someone must verify who enforced that account, the authorization that applied to those exact effects, and the ordering of any stop. Do not give an ordinary text record that standing.

The controller stopped the phone before its first use. The stale press failed without advancing the EFS nonce. At that point there were zero EFS publications: the fixture had permission state but EFS did not have the cancellation. The tablet posted at nonce zero. Controller replacement kept the same author. Regrant did not revive the old epoch; a later stop left the earlier note readable, and the tablet could still act. These are ordered calls in one simulated block, not recovery after losing a controller, device signatures, concurrent submissions or proof across Realms.

Next compare a retained, independently verifiable authority history against the same controls at the ledger boundary. Include [who can declare or bind a Type](2026-12-31-type-families.md#first-decision-what-is-permanent). Require the fresh reader to reject an unsupported device claim even while preserving verified account authorship. Missing permission history means unknown, not retrospective revocation.

### Authority boundaries to test, not defaults

| Key or action | Allowed in the comparison | Must not follow from that alone |
|---|---|---|
| Phone or laptop | Post or edit only within its grant. Surrender that grant. | Appoint devices, retire the owner, change recovery or vote for Alice. |
| Voting credential | Act only for an eligible voter, poll and generation. | Write files or inherit another chain’s authority. |
| Current controller | Issue and revoke scoped grants. Initiate a planned transition. | Override a recovery policy already committed independently. |
| Preselected recovery authority | Stop a stolen controller and authorize a new one. For theft, invalidate outstanding grants and require fresh ones. | Post as a device, rewrite old credit or recover wallet funds by virtue of EFS recovery. |

Compare [July’s single authority venue](../Designs/efsv2/kel.md) against an independently checked chain-local history with portable stops. For the latter, run two chains that see different first recovery appointments. A bare key cannot settle its own contested succession by assertion. Require an explicit conflict or stronger independent evidence; do not infer one global controller. Compare what the reader learns about the person’s other devices in each approach.

## What an address cannot tell us

The [Dec 15 control](2026-12-15-freeze-baseline.md) asked whether a change of code can split an author. The converse also matters: **unchanged code does not prove unchanged control**.

| Input to the current reader | Same address, two Realms | What to test before promising continuity |
|---|---|---|
| Empty or 23 bytes starting `ef0100` | One key Principal across both | [Draft 8585](https://eips.ethereum.org/EIPS/eip-8585) allows a change of credential with no code change. Test a stop on A with no corresponding change on B. Do not infer the acting credential from the address. |
| 23 bytes starting `ef0101` or `ef0102` | One contract Principal **per Realm**, not the key Principal | Compare [7851](https://eips.ethereum.org/EIPS/eip-7851), [8141](https://eips.ethereum.org/EIPS/eip-8141) and [8586](https://eips.ethereum.org/EIPS/eip-8586): the rules for authenticating a transaction and running an application can differ. A new prefix alone cannot establish who authorized a particular EFS edit. |
| 23 bytes starting `600000`, or 22 starting `ef0100` | Same two contract Principals as above | Negative controls: don't turn all code at that address into key authority. |

These are **alternative draft inputs**, not active fork rules or a request to implement them. [Upstream contract](https://github.com/efs-project/contracts-v2/blob/92adebed/src/lib/Keys.sol#L81-L105) and [SDK](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/files/folders.ts#L648-L659) agree on the current classification. The [standards snapshot](https://github.com/ethereum/EIPs/tree/49a74fd55cd4246b5ff9e9f5e225db29148aeb49/EIPS) changes our comparison, not the answer the current software gives. No proposed EVM behavior simulated.

Reproduce with the code-probe helper below, address `11` repeated 20 bytes and origins `ab`, `cd` repeated 32 bytes. Local SDKs `ac254ce7`, `742392c5` and `8ca3e578`, Node 24.11.0: six inputs × two origins **on each**, three distinct Principals per build, truncated reply rejected. The proposed changed credential is outside the probe. Never use the row alone to certify the original actor, today's controller or the validity of a queued action.

## The same person, in order

Next proof under #33/#29: @v2-pm owns the joint comparison. Contracts: admission and transitions. SDK: retry and historical verification. Client: open the original link in a fresh reader; check local drafts separately. Same inputs for every alternative; record the first failed assertion. These are acceptance cases, not shipped behavior.

1. **Establish.** Alice uses a wallet to authorize a fresh posting-only phone grant and a separate tablet grant. The phone writes first. Both devices and the wallet submit concurrently, including an interrupted save. Today’s ledger and SDK look up an attempt by author and nonce. Three independent counters all starting at zero would collide there. Compare serialization with per-authority numbering. Distinguish each attempt; settle exactly once or report uncertainty. Switch wallets with an open draft and a pending save; reload. Never transfer approval. A lost device’s unsent text needs a separate backup. Reopen the same home, folder entry, File HEAD, exact old revision, byline and followers’ saved Lens.
2. **Limit.** Test an allowed post and the same post bundled with an unauthorized action. Check the *whole* effect, including a rename into a settings poll, moving a live HEAD while a group has pinned an older edition, granting power and changing recovery. Specify what a reader trusts if the ledger cannot know an app’s convention. Permission to post does not confer Alice’s voting right. The existing counter uses the calling address, not a posting grant. Another address independently eligible in its own right is a different case. Independently verify eligibility on the counting chain: replacing a voting key must not mint a second vote or allow a posting key to retract Alice’s vote.
3. **Stop.** Order an edit, revocation and delayed edit in one block. The first remains attributable; the delayed one fails. The tablet still works. Reauthorizing the same phone must not revive its queue. Compare a planned wallet upgrade at the same address, two existing histories, a lost device and a stolen controller. Preserve both exact links with separate write checks. After recovery, try the retired controller directly as well as through the app and any signed or relayed route. Restore an accidental stop only under prior independent authority and a fresh authority version.
4. **Recover.** Compare one preselected backup (one more takeover point) with a threshold (more setup and possible lockout). Test a lost backup, competing changes and no prior recovery. No invented help-desk reset. Separate EFS control from funds. Avoid a mandatory public roster connecting devices and personas. Show exactly which Realm has learned a stop. Unseen state is unknown; incompatible successors are a conflict, not newest-wins.
5. **Prove.** After rotation and a rules upgrade, a fresh reader must distinguish the named author, actor, permission and version, exact ordered work, source deployment and admission order under the rules then in force. Do not infer the actor from the payer or current wallet. Omit the historical grant: withhold that claim, preserve any independently verified facts. Bob copying to B is the copier, not Alice, and imports neither her bindings nor power to write. A valid signature alone does not establish acceptance.
6. **Carry the stop separately.** Try the retired key before and after B admits the stop, including a direct call. Preserve earlier admissions; distinguish intervening posts from new refusals. Test out-of-order delivery, an authorized correction and an unrelated same-address contract. No global ordering by timestamps.

### Next permanent facts

After authority, test [Type evolution #30](https://github.com/efs-project/contracts-v2/issues/30), then [discovery #31](https://github.com/efs-project/contracts-v2/issues/31) against [independent replay #27](https://github.com/efs-project/contracts-v2/issues/27). I own the [two-cut comparison](2026-12-31-type-families.md#the-adopted-diagram) from [the first promise](2026-12-31-before-the-first-promise.md). The known-inventory example worked with explicit coverage. Now give a second implementer only the public grammar and the decision, with no maintainer or relation roster. A page alone need not commit its assets. Remove the inventory → unknown dependency; reuse the name → no substitution. Finding one digest does not demonstrate discovery of arbitrary relationships. Preserve the [January recovery and guest checks](../EFS-v2-roadmap.md#checkpoints); neither substitutes for this proof.

## What can be upgraded

Contracts `65b705b0` reserves two storage fields (`LedgerStorage.sol:208–210`), but `LedgerControl.sol:166–173` refuses that capability. The signed check requires the signer’s own principal (`LedgerIngress.sol:309–315`). Neither the current evidence writer (`LedgerCore.sol:340–367`) nor the public Evidence response (`Views.sol:139`) conveys the grant ID and epoch. The earlier local signed-history check (`a277762c`) verified unguarded signatures across three rule revisions, not a device acting for somebody else. Native evidence remains chain-specific.

**Do not silently change what an old retry means.** Under the proposed independent sequences, four requests produce only two distinct calls to today's reader. This is an ABI projection, not a double send or overwrite. The ledger serializes the author’s nonce and checks the digest. Compare keeping that global order with an additive lookup scoped to an authority. Retain the original `publicationAt(author, nonce)` answers for existing saves. Test both an old reader and a fresh one across an upgrade with a pending request; neither may substitute a different publication. A new field or interface for future grants cannot backfill old ones.

## Evidence and offline control

Short hashes below are local inputs, not links to published implementations. The small SDK control is separate from the two-device contract experiment.

Source checks: contracts `65b705b0` (`src/lib/Keys.sol`, `src/core/LedgerIngress.sol`, `LedgerControl.sol`, `LedgerCore.sol`, `integrations/poll/src/GatedPoll.sol`), client `9a0d0d2e` (under `apps/web/src`: `apps/files/polls.ts`, `shell/lens-control.ts`, `shell/drafts.ts`, `shell/standing.ts`). Existing CI and Shanghai logs each pass six controls across caller shape, direct, forwarded and proxy writes. The forwarder can be the author (`test/consumer/NativeApp.t.sol:150`). No delegated-grant or portable authority proof follows from those controls.

Offline check: SDK `ac254ce7`, `742392c5`, `8ca3e578`, Node 24.11.0. From built `packages/sdk` feed the following block to `node --permission --allow-fs-read=../.. --input-type=module` on stdin. Uses the repository’s interrupted-save fixture and synthetic code-probe replies; no wallet, RPC, real rotation or manifest validation. The same HEAD and FOLDER positions give three binding keys. In memory the same attempt is intact under its own lock, unrecoverable under the other account’s lock, and still intact under its own. This is not actual settlement. That protection is correct today. Do not move a journal row to simulate recovery.

```js
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {fromJson} from "./dist/core/json.js";
import {keyPrincipal,contractPrincipal,bindingKey,positionKey} from "./dist/protocol/keys.js";
import {PURPOSES} from "./dist/generated/constants.js";
import {decodePrincipal} from "./dist/files/folders.js";
import {checkPlan} from "./dist/actions/plan.js";
import {lookupOf} from "./dist/actions/lookup.js";
import {lockKey} from "./dist/actions/journal.js";
const attempt=fromJson(readFileSync("fixtures/journal-ambiguous-before.json","utf8")).result;
const p=attempt.plan;
const d={deployment:{...p,realmOrigin:"0x"+"ab".repeat(32)}};
const self=p.principal;
const {account}=p;
const otherAccount="0x"+"10".repeat(20);
const other=keyPrincipal(otherAccount);
const probe=(size,prefix,origin=d.deployment.realmOrigin)=>{
 const result="0x"+"0".repeat(64)+size.toString(16).padStart(64,"0")+prefix.padEnd(64,"0");
 const response=decodePrincipal({deployment:{realmOrigin:origin}},account,{ok:true,result});
 assert.equal(response.ok,true);
 return response.value;
};
assert.equal(probe(0,""),self);
assert.equal(probe(23,"ef0100"),self);
const contract=probe(23,"600000");
assert.equal(contract,contractPrincipal(d.deployment.realmOrigin,account));
assert.notEqual(self,contract);
assert.equal(probe(23,"ef0101"),contract);
// Also compare draft application code vs a codeless account on two Realms.
const a="0x"+"11".repeat(20), origins=["ab","cd"].map(x=>"0x"+x.repeat(32));
const codes=[[0,""],[23,"ef0100"],[23,"ef0101"],[23,"ef0102"],[23,"600000"],[22,"ef0100"]];
const found=origins.map(realmOrigin=>codes.map(([n,prefix],i)=>{
 const result="0x"+"0".repeat(64)+n.toString(16).padStart(64,"0")+prefix.padEnd(64,"0");
 const decoded=decodePrincipal({deployment:{realmOrigin}},a,{ok:true,result});
 assert.equal(decoded.ok,true);
 assert.equal(decoded.value,i<2?keyPrincipal(a):contractPrincipal(realmOrigin,a));
 return decoded.value;
}));
assert.equal(new Set(found.flat()).size,3);
console.log("PASS: profiles x Realms",codes.length,origins.length,"unique IDs",new Set(found.flat()).size);
assert.notEqual(probe(23,"600000","0x"+"dc".repeat(32)),contract);
assert.equal(probe(0,"","0x"+"dc".repeat(32)),self);
assert.equal(decodePrincipal(d,account,{ok:true,result:"0x"}).ok,false);
const ids=[self,other,contract];
for(const purpose of [PURPOSES.head,PURPOSES.folder]){
 const act=p.actions.find(a=>a.purpose===purpose);
 const position=positionKey(act.purpose,act.subject,act.role);
 assert.equal(new Set(ids.map(i=>bindingKey(i,position))).size,3);
}
const firstLock=lockKey(p);
const otherLock=lockKey({...p,account:otherAccount});
assert.notEqual(firstLock,otherLock);
checkPlan(d,p);
assert.equal(lookupOf(attempt,firstLock,p.id).status,"intact");
assert.equal(lookupOf(attempt,otherLock,p.id).status,"unrecoverable");
assert.throws(()=>checkPlan(d,{...p,account:otherAccount}),e=>e.code==="RECORD_DAMAGED"&&e.details.wrong.includes("principal"));
assert.equal(lookupOf(attempt,firstLock,p.id).status,"intact");
console.log("PASS",attempt.stage??attempt.status,p.id,"distinct HEAD + FOLDER per key/contract; lookup: intact, unrecoverable, intact. Synthetic probes only.");
// Three hypothetical authority-local first writes, then a second phone write.
// Only project onto the actual ABI: no claim these are admissible writes.
import {ledgerReadsAbi} from "./dist/generated/abis.js";
import {encodeFunctionData} from "viem";
const read = name => ledgerReadsAbi.find(x=>x.type==="function" && x.name===name);
assert.deepEqual(read("publicationAt").inputs.map(x=>x.name),["ledger","principalId","nonce"]);
const fields=read("evidence").outputs.find(x=>x.name==="e").components.map(x=>x.name);
for(const f of ["author","principalId","submitter"]) assert(fields.includes(f));
for(const f of ["authorityId","authEpoch"]) assert(!fields.includes(f));
const tasks=[["phone",0n],["tablet",0n],["wallet",0n],["phone",1n]];
const question=(principal,n)=>encodeFunctionData({
 abi:ledgerReadsAbi,functionName:"publicationAt",args:[p.ledger,principal,n]
});
assert.equal(new Set(tasks.map(([actor,n])=>actor+":"+n)).size,4);
assert.equal(new Set(tasks.map(([,n])=>question(self,n))).size,2);
assert.equal(new Set(tasks.map((_,i)=>question(self,BigInt(i)))).size,4);
assert.notEqual(question(self,0n),question(other,0n));
console.log("PASS four distinct attempts; 2 queries projecting local nonces, 4 if serialized.");
```
