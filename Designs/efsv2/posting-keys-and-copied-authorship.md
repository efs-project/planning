# EFS 2.0 — posting keys and copied authorship

**Status:** draft — proposal, revised after one Codex review; nothing here is adopted or built
**Target repos:** planning, contracts-v2, sdk-v2, client-v2
**Depends on:** [[owner-rulings]] (2026-07-16, 2026-08-12, 2026-09-03, 2026-12-08), [[kel]] (as a source, not a work order), contracts-v2 `docs/SESSION-LANE.md` and `docs/DESIGN.md`, [[../../Reviews/2026-12-08-data-model-check]], [[../../Reviews/2026-12-08-data-model-check-codex-reply]]
**Supersedes:** —
**Reviewers:** Codex v2 PM, reviewed 2026-12-08 ([[../../Reviews/2026-12-08-foundation-notes-codex-review]]); contracts dev for sizing after the Dec 15 release
**Last touched:** 2026-12-08 — revised by @pm after the Codex review

#status/draft #kind/design #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2 #topic/identity

## 1. What James asked for

- **A copied post keeps its author.** "Vitalik posts tweets … I also want Bob to be able to copy Vitalik's tweet to a new chain and reads there still knowing that Vitalik.eth made the post."
- **One person, several keys.** "when we look at an EFS tweet the author says Vitalik.eth even if it is an EFS specific key … My voting key is sacred and different than my tweet key but they are both still me."
- **Few prompts.** One approval normally; zero routine prompts after one bounded, expiring, revocable grant (2026-09-03).

These are foundation checks 1 and 2 ([[../../Decisions]], 2026-12-08). Section 6 spells them out as test scripts.

## 2. Where the build stands (contracts-v2 `615b511`)

| Fact | Where |
|---|---|
| A person's id (principal) is their address, padded to 32 bytes. It is the same on every chain. | `src/lib/Keys.sol:82` |
| On the signed path the key that signs must *be* the principal. A posting key cannot sign for someone today. | `src/core/LedgerIngress.sol:310` |
| On the direct path the author is `msg.sender` and no signature is kept. | `LedgerIngress.sol:164` |
| The signed statement (the Intent) names its Realm, so it is bound to one chain and ledger. It carries `address author`, and `authorityId` and `authEpoch`, which must be zero today. Its typehash freezes at milestone S2. | `LedgerIngress.sol:79, 214-226`; `docs/ONE-WAY-DOORS.md`, Deadlines |
| Each publication's stored evidence has fields for author, proof kind, principal kind, verifier profile, `authorityId`, `authEpoch` and submitter. | `src/core/storage/LedgerStorage.sol:181-210` |
| The capability bit for managed authority is refused at activation. If it were switched on with today's ingress, a non-zero `authorityId` would be stored and never checked. | `src/core/LedgerControl.sol:160-167`; `LedgerIngress.sol:221-226` |
| The per-person row holds one nonce and one counter: 96 of 256 bits. Every device a person uses shares that one nonce. | `LedgerStorage.sol:273`; `docs/SESSION-LANE.md:212-215` |
| `importPublication` reverts. A storage area is reserved for source evidence. | `src/core/LedgerCore.sol:183-190` |
| The SDK writes only through the direct path. | sdk-v2 `packages/sdk/src/actions/plan.ts` |
| No deployment switches the signed path on: the deploy plan enables only the read-set guard. The gas model prices only the direct path. | contracts-v2 `tools/deploy-plan.mjs:719-729`; `src/interfaces/Actions.sol:111-112` |
| The SDK labels each version on read: signed (it re-checks the signature itself), sent on this chain only, or unknown with a reason. Every live row reads "this chain only" today. | sdk-v2 `aa0a0db` (`revisionAuthorship`) |
| A session-key proposal exists, unbuilt, with five open questions (S-1 to S-5). | contracts-v2 `docs/SESSION-LANE.md` |

Earlier work this note reuses: the September copy prototype (`Reviews/2026-09-12-efs-path-decision/b-portable-evidence-seam-20260914.md`) and the July key-log design's separation of person, key and grant ([[kel]] §§4, 7, 8).

## 3. The design in one picture

- **Principal:** the person. One 32-byte id, the same everywhere. For anyone who starts with a wallet it is their address.
- **Actor key:** any key that acts for a principal. The wallet key is the first one. A posting key on a phone is another.
- **Grant:** a signed statement by the principal's controlling key: "this actor key may do these things for me, in this Realm, from this time to that time."
- **Epoch:** a counter per principal per Realm. Raising it cancels every grant issued under the old value.
- **A post:** signed by the actor key. It names the principal, the actor key, the grant and the epoch. The chain checks all four and stores them.
- **A copy:** two separate steps on another chain. First anyone hands over the signed post and its grant, and the chain keeps them as checked evidence. Then someone publishes the content there under their own name, linked to that evidence.

## 4. Proposals

**P1. A person's id never changes.** Grants, new devices, and later a rotated or recovered wallet key all leave the principal as it is. Bindings, lists and lenses key on the principal, so nothing a person wrote moves.

**P2. An actor key is named by a key id that commits to how it is verified.**
- The key id is a hash of the algorithm profile and the one canonical encoding of the public key. For an ordinary Ethereum key the canonical encoding is its address.
- This replaces `address author` in the Intent and in the stored evidence, and `address sessionKey` in the session proposal. It has to happen before the Intent typehash freezes.
- Passkeys need a chain feature (EIP-7951) that a Shanghai-era chain such as Humanode lacks. A passkey profile is therefore a per-chain capability under the one-codebase ruling, and the first posting keys are ordinary keys.

**P3. The grant.** Adopt the shape in `SESSION-LANE.md` with three changes.
- The actor is a key id (P2).
- Scope is explicit and complete: principal, Realm, epoch, actions, purposes, Types, resources where the chain supports them, size and use limits, and an expiry. A grant never lets its key issue or change grants.
- The grant and its signature are kept on chain once, when first used. Later posts refer to it by hash (`authorityId`). Without this, someone copying a post later could not fetch the grant.

**P4. One authority check for everything.** Every way of publishing calls the same check: given a principal, an actor key and a proof, is this allowed, and under which grant and epoch?
- It covers the direct path, the signed path, the posting-key path and later a smart-account path.
- It also covers every operation that changes authority: issuing a grant, raising the epoch, cancelling a grant, and later recovery. None of them may keep a side door for the old key.
- The wallet key acting for itself is the simple case with no grant.
- The check lives in its own pinned contract, because the ingress is at 18,993 of its 19,660-byte budget (`docs/SESSION-LANE.md:52`).

**P5. Revocation is per Realm and looks forward only.** Raise the epoch to cancel everything, cancel one grant, or let it expire. Posts admitted earlier keep their evidence and stay the author's.

**P6. Stored evidence names the actor key, the profile, the grant and the epoch on every path.** A reader or a contract can then ask for more than the chain itself requires.
- This is how a voting key stays "sacred". The chain enforces the grant's scope, so a posting grant that does not list the vote Type cannot vote. A poll contract can go further and count only votes signed by the wallet key itself, or under a grant whose scope is the vote Type alone.

**P7. A copy is two steps, and it never carries authority.**

*Step 1, keep the evidence.* Anyone hands chain B the whole signed statement from chain A.
- What is handed over: the Intent, its complete ordered list of actions, the actor key's signature, the grant, the grant's signature, and chain A's domain values. Bodies may come with it.
- What B checks: both signatures against A's domain; that the grant names that actor key; that the whole scope of the grant covers the whole action list. A copy cannot authenticate one chosen body and ignore the rest of what was signed.
- What B stores: the claim, once. Handing over the same claim again adds nothing.
- What does not happen: no record is published, no binding changes, nothing of Vitalik's own state on A is applied on B.
- This step succeeds even when B does not know the post's Type or would refuse the post under its own rules.

*Step 2, publish it here.* Someone publishes the content on B under B's ordinary rules.
- The destination publisher is Bob, authenticated on B in his own right. Whoever submits or pays for the transaction (a relay, for instance) is recorded separately.
- B's evidence for the new occurrence points at the kept claim.
- This step can fail without losing step 1.
- The post's Type must exist on B. Anyone can register it there with the same id, because chain A keeps each Type's description and declaration signature (`src/types/TypeRegistry.sol:177-204`).

*Finding copies.* A list "attributed to this principal" holds one entry per kept claim, with the claim's id and its grade (P8). It is kept apart from "authored by this principal here" and is never read as the author's current state.

**P8. What a reader is shown.** Three grades, never merged.
- *Signature and delegation verified; not confirmed at the source.* A key signed the post, and the apparent controller of the identity signed that key's grant. This does not show the grant was still in force when the post was made.
- *Seen at the source.* The reader's own client asked chain A and found the post admitted. The client names the deployment, the block and the RPC it used. It also checks that the ledger there is the expected code and that the post went in by a path that checks grants. This is an observation through an RPC and is labelled as one.
- *Proven at the source.* Chain B itself verified the source admission under a named trust and finality mechanism. No such mechanism is chosen (2026-07-23).
  - Worth doing after the Humanode demo; optional (Codex, second reply).
  - A copy stays readable at the first grade while this confirmation is pending.
  - A bridge authenticates a message. It does not authenticate receipt bytes that Bob supplies. So the source chain needs an adapter that checks the actual EFS admission, and the destination must authenticate that adapter and the exact publication it speaks for.
  - A standard such as ERC-7786 can fix the interface. It does not supply the security.
  - Bridge policy stays apart from content identity and from ordinary publishing.

**P9. The name is a separate claim.** `vitalik.eth` resolving to the principal is shown by the client beside the grade. "Named so now" and "named so when posted" differ; this note does not solve the second.

**P10. Reserved now, for a wallet key that can itself be rotated or recovered.**
- A mode field in the per-person row, in the slot the ledger already reads for the nonce. The check "this person is managed, so refuse the bare wallet key" then costs no extra storage read.
- The rule, written into the permanent-choices list, that once a person is managed the bare key is refused everywhere P4 reaches.
- **What this does not give.** The mode is per Realm. It says nothing on another chain, where a stolen original key could still act as the same principal. This note does not promise recovery of an identity across chains. That needs a rule for recognising a principal's controlling authority across Realms, which is open.
- **Open, and to be settled before any lasting deployment:** who may switch a person to managed, what proves the switch, and what is kept so old grants can still be checked. Without that, a thief holding the key could switch first.
- The key log itself (how control passes to a next key, guardians, delays) is not designed here. The July design is the source; the fixed home chain it assumed was reopened on 2026-08-12.

**P11. Each authority has its own nonce sequence.** The nonce is kept per (principal, authority), as `SESSION-LANE.md` S-3 recommends. A phone and a laptop then never contend for "the next number". This changes the kernel's nonce rule and the reconcile lookup, so it is settled with the Intent typehash.

## 5. Wallet prompts under this design

| Moment | Prompts |
|---|---|
| First use on a device, per chain | 1 signature for the grant, plus 1 transaction to give the device key a little gas (none where a faucet or relay does it) |
| A post, an edit, a 1 MB upload (about 68 parts) | 0 |
| Cancel a device | 1 |
| Anything outside the grant (a vote, a new grant) | 1, from the wallet |

The device key is an ordinary address. It sends its own transactions, so no relay is needed.

Without a device key, one wallet signature over a whole save is also workable (SDK dev, 2026-12-08): every split and re-plan happens before the prompt, and one root is signed over the final parts. It needs the signed path in the gas model first, so the split can be final before the signature.

## 6. Acceptance examples

**Check 1, copied authorship.**
1. On chain A, Vitalik's wallet signs a grant for a posting key, scope `post` only.
2. The posting key publishes a post. The evidence on A shows principal Vitalik, the actor key, the grant and the epoch.
3. Anyone hands chain B the signed post and grant, built from chain A's public data. Vitalik does nothing. B keeps the claim.
4. Bob publishes the post on B. It has the same record id. A read by "attributed to Vitalik" returns it with the first grade, naming Bob as publisher and Realm A as the source.
5. A relay submits step 4 for Bob. The evidence shows Bob as publisher and the relay as submitter.
6. Vitalik's lists of his own posts on B are unchanged. No binding of his exists on B.
7. Refused in step 3: one byte of the body changed; a grant for another key; a Type or action outside the grant; an action list with one action removed.
8. On a chain B that does not know the post's Type, step 3 succeeds and step 4 is refused. The kept claim is still there.
9. A client that asks chain A shows the second grade, with the deployment, block and RPC named.

**Check 2, several keys.**
1. Vitalik has two grants on chain A: a phone key for `post`, a desktop key for `post` and `files`.
2. Both devices post at the same moment. Neither fails or has to retry because of the other.
3. The phone key tries to publish a vote. Refused: out of scope.
4. The phone key posts P1. Vitalik raises his epoch. The phone key tries to post P2, and tries to issue a grant. Both refused.
5. P1 still reads as Vitalik's on A. A copy of P1 made after the revocation still gets the first grade on B, and a client that asks chain A shows the second.
6. A poll contract that accepts only wallet-key votes refuses a vote made under any grant.

## 7. Not in this note

- Rotating or recovering the wallet key itself, and recognising one identity's authority across chains (P10 states what is reserved and what is open).
- One grant valid on every chain. Rejected for now: cancelling it on one chain would not stop the key on another.
- Content written before signing became normal. A later signature over old content is a new assertion made at that later time; it does not prove when the content was first published. Signatures cover whole action lists, so one signature can cover many items.
- Smart-contract authors such as a Safe. Their id is per chain by design and they cannot sign this way. Proving their past authorship elsewhere needs extra evidence. The state-proof route measured in September (11.6 to 13.4M gas for a small item) is one way and not the only possible one.
- What a vote Type is.

## 8. Most expensive to change later

From the Codex review, the parts of this note that must be right before any lasting deployment, in order:
1. How a principal becomes managed and recovers, how actor keys are identified, what exactly is signed, and the nonce coordinates (P2, P4, P10, P11).
2. The evidence grades for a copy, and the separation of "who wrote it" from "who may act here" (P7, P8).

Labels and client wording are easy to change.

## 9. Choices for James

1. **What a copy means.** Recommended: it shows who wrote the content and who copied it, and never replays the author's own state onto the new chain (P7).
2. **One grant per chain, or one for all chains.** Recommended: per chain, so that cancelling a key always works where the key is used.
3. **Who gives a new device key its gas.** Recommended: the person's wallet, with a faucet doing it on test networks.

## 10. For the contracts dev, after the release

- Size P2 to P7 and P11 as a new authority unit, a claim store and a publish-with-source path. What moves in ids, layouts and the Intent typehash?
- Gas per post under a grant, on both price schedules, with the grant kept once.
- Whether the mode field of P10 fits the existing row without moving anything.
- A proposal for the open item in P10: who may switch a principal to managed and what proves it.
- Switch the signed path on in the deploy plan and price it in the gas model. Until then nothing can be written with a signature on any deployment.
- `DESIGN.md` §7.4 grades a log-only row's authorship as unknown because "state alone cannot re-verify it". For an ordinary signed row with a read set, the SDK does re-verify it from state. Say whether the rule is meant to cover that row.

## 11. Sources

Owner rulings as dated above. [[kel]] §§4.1 to 4.4, 5.1, 7, 8, 9, 20. contracts-v2 `docs/SESSION-LANE.md`, `docs/DESIGN.md` (lanes table near line 1100), `docs/ONE-WAY-DOORS.md`. `Reviews/2026-09-12-efs-path-decision/b-portable-evidence-seam-20260914.md` and `core-closeout-results-20260915.md` (native retained-state proofs). `Reviews/2026-09-17-native-aa-compatibility`. The SDK dev's milestone report of 2026-12-08 for prompt counts. [[../../Reviews/2026-12-08-foundation-notes-codex-review]].
