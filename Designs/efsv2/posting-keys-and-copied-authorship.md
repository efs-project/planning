# EFS 2.0 — posting keys and copied authorship

**Status:** draft — proposal for review; nothing here is adopted or built
**Target repos:** planning, contracts-v2, sdk-v2, client-v2
**Depends on:** [[owner-rulings]] (2026-07-16, 2026-08-12, 2026-09-03, 2026-12-08), [[kel]] (as a source, not a work order), contracts-v2 `docs/SESSION-LANE.md` and `docs/DESIGN.md`, [[../../Reviews/2026-12-08-data-model-check]], [[../../Reviews/2026-12-08-data-model-check-codex-reply]]
**Supersedes:** —
**Reviewers:** Codex v2 PM (through James); contracts dev for sizing after the Dec 15 release
**Last touched:** 2026-12-08 — first draft by @pm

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
| The per-person row holds a nonce and one counter: 96 of 256 bits. | `LedgerStorage.sol:273` |
| `importPublication` reverts. A storage area is reserved for source evidence. | `src/core/LedgerCore.sol:183-190` |
| The SDK writes only through the direct path. | sdk-v2 `packages/sdk/src/actions/plan.ts` |
| A session-key proposal exists, unbuilt, with five open questions (S-1 to S-5). | contracts-v2 `docs/SESSION-LANE.md` |

Earlier work this note reuses: the September copy prototype, which verified a copied signature against the first chain's signing domain and claimed only "author signature verified" (`Reviews/2026-09-12-efs-path-decision/b-portable-evidence-seam-20260914.md`); and the July key-log design's separation of person, key and grant ([[kel]] §§4, 7, 8).

## 3. The design in one picture

- **Principal:** the person. One 32-byte id, the same everywhere. For anyone who starts with a wallet it is their address.
- **Actor key:** any key that acts for a principal. The wallet key is the first one. A posting key on a phone is another.
- **Grant:** a signed statement by the principal's controlling key: "this actor key may publish for me, in this Realm, for these Types and purposes, from this time to that time."
- **Epoch:** a counter per principal per Realm. Raising it cancels every grant issued under the old value.
- **A post:** signed by the actor key. It names the principal, the actor key, the grant and the epoch. The chain checks all four and stores them.
- **A copy:** the post, its signature, the grant and the grant's signature, handed to another chain by anyone. That chain checks both signatures and records "by Vitalik, signature verified; first addressed to chain A; brought here by Bob".

## 4. Proposals

**P1. A person's id never changes.** Grants, new devices, and later a rotated or recovered wallet key all leave the principal as it is. Bindings, lists and lenses key on the principal, so nothing a person wrote moves.

**P2. An actor key is named by a 32-byte key id and a verifier profile, never by an address alone.**
- For an ordinary key the key id is the padded address. For a passkey it is a hash of the public key.
- This changes `address author` in the Intent and in the stored evidence, and `address sessionKey` in the session proposal. It has to happen before the Intent typehash freezes.
- Passkeys need a chain feature (EIP-7951) that a Shanghai-era chain such as Humanode lacks. So a passkey profile is a per-chain capability under the one-codebase ruling, and the first posting keys are ordinary keys.

**P3. The grant.** Adopt the shape in `SESSION-LANE.md` with three changes.
- The actor is a key id and profile (P2).
- Scope is an explicit list of Types and purposes, with caps and an expiry. A grant never lets its key issue or change grants.
- The grant and its signature are kept on chain once, when first used. Later posts refer to it by hash (`authorityId`). Without this, someone copying a post later could not fetch the grant.

**P4. One authority check for every way in.** The direct path, the signed path, the posting-key path and later a smart-account path all call the same check: given a principal, an actor key and a proof, is this allowed, and under which grant and epoch? The wallet key acting for itself is the simple case with no grant. The check lives in its own pinned contract, because the ingress is at 18,993 of its 19,660-byte budget (`docs/SESSION-LANE.md:52`).

**P5. Revocation is per Realm and looks forward only.** Raise the epoch to cancel everything, cancel one grant, or let it expire. Posts admitted earlier keep their evidence and stay the author's.

**P6. Stored evidence names the actor key, the profile, the grant and the epoch on every path.** A reader or a contract can then ask for more than the chain itself requires.
- This is how a voting key stays "sacred". The chain enforces the grant's scope, so a posting grant that does not list the vote Type cannot vote. A poll contract can go further and count only votes signed by the wallet key itself, or under a grant whose scope is the vote Type alone.

**P7. A copy carries who wrote the content. It never carries authority.**
- `importPublication` on chain B takes: the Intent, its actions and bodies, the actor key's signature, the grant, the grant's signature, and chain A's domain values.
- B checks both signatures against A's domain, that the grant names that actor key, and that the grant covers the Types.
- B then admits the *records* as an imported occurrence. The occurrence's author on B is Bob, who paid for it and answers for it. The source author is Vitalik, marked verified, with the source Realm.
- Vitalik's own state from chain A (which file is current, what he tagged, what he removed) is **not** applied on B. Otherwise Bob could choose which of Vitalik's old statements become current on a chain Vitalik never used.
- A new list, "attributed to this principal", is kept apart from "authored by this principal here".
- The post's Type must exist on chain B. Anyone can register it there with the same id, because chain A keeps each Type's description and declaration signature (`src/types/TypeRegistry.sol:177-204`).

**P8. What a reader is shown.**
- *Signed by the author:* the signatures check. This says nothing about whether chain A accepted the post or whether the key had been revoked.
- *Confirmed at the source:* the reader's own client asked chain A, through the reader's own RPC list, and found the post admitted. Admission means chain A's ledger checked the grant and the epoch at that moment. No bridge is involved.
- A proof of source admission checked on chain B itself would be a third grade. It needs a way for B to trust A's blocks, which is undecided (2026-07-23).

**P9. The name is a separate claim.** `vitalik.eth` resolving to the principal is shown by the client beside the grade. "Named so now" and "named so when posted" differ; this note does not solve the second.

**P10. Reserved now, for a wallet key that can itself be rotated or recovered.**
- A mode field in the per-person row, in the slot the ledger already reads for the nonce. The check "this person is managed, so refuse the bare wallet key" then costs no extra storage read.
- The rule, written into the permanent-choices list, that once a person is managed the bare key is refused on every path.
- The 32-byte actor key id (P2).
- The key log itself (how control passes to a next key, guardians, delays) is not designed here. The July design is the source for it; the fixed home chain it assumed was reopened on 2026-08-12.

## 5. Wallet prompts under this design

| Moment | Prompts |
|---|---|
| First use on a device, per chain | 1 signature for the grant, plus 1 transaction to give the device key a little gas (none where a faucet or relay does it) |
| A post, an edit, a 1 MB upload (about 68 parts) | 0 |
| Cancel a device | 1 |
| Anything outside the grant (a vote, a new grant) | 1, from the wallet |

The device key is an ordinary address. It sends its own transactions, so no relay is needed.

## 6. Acceptance examples

**Check 1, copied authorship.**
1. On chain A, Vitalik's wallet signs a grant for a posting key, scope `post` only.
2. The posting key publishes a post. The evidence on A shows principal Vitalik, the actor key, the grant and the epoch.
3. Bob builds a packet from chain A's public data and submits it on chain B. Vitalik does nothing.
4. On B the post has the same record id. A read by "attributed to Vitalik" returns it, marked signature-verified, copied by Bob, source Realm A.
5. Vitalik's lists of his own posts on B are unchanged. No binding of his exists on B.
6. A packet with one byte of the body changed, a grant for another key, or a Type outside the grant is refused.

**Check 2, several keys.**
1. Vitalik has two grants on chain A: a phone key for `post`, a desktop key for `post` and `files`.
2. The phone key tries to publish a vote. Refused: out of scope.
3. The phone key posts P1. Vitalik raises his epoch. The phone key tries to post P2. Refused.
4. P1 still reads as Vitalik's on A. A copy of P1 made after the revocation still verifies on B as "signed by the author", and a client that asks chain A shows "confirmed at the source".
5. A poll contract that accepts only wallet-key votes refuses a vote made under any grant.

## 7. Not in this note

- Rotating or recovering the wallet key itself (P10 reserves room).
- One grant valid on every chain. Rejected for now: cancelling it on one chain would not stop the key on another.
- Content written before signing became normal. A follow-up: one signature over many record ids ("these are mine") to make an archive portable. September needed one signature per item.
- Smart-contract authors such as a Safe. Their id is per chain by design and they cannot sign this way. Their copies need the expensive state-proof route measured in September (11.6 to 13.4M gas for a small item) until something better exists.
- What a vote Type is.

## 8. Choices for James

1. **What a copy means.** Recommended: it shows who wrote the content and who copied it, and never replays the author's own state onto the new chain (P7).
2. **One grant per chain, or one for all chains.** Recommended: per chain, so that cancelling a key always works where the key is used.
3. **Who gives a new device key its gas.** Recommended: the person's wallet, with a faucet doing it on test networks.

## 9. Questions for review

For Codex:
- Does P7 match what the September seam meant by "destination author is its actual caller", and is "attributed to" as a separate list the right way to make copies findable?
- Is anything in the July design's must-be-right-first-time list (§20) not covered by P2, P4 and P10?

For the contracts dev, after the release:
- Size P2 to P7 as a new ingress unit and an import path. What moves in ids, layouts and the Intent typehash?
- Gas per post under a grant, on both price schedules, with the grant kept once.
- Whether the mode field of P10 fits the existing row without moving anything.

## 10. Sources

Owner rulings as dated above. [[kel]] §§4.1 to 4.4, 5.1, 7, 8, 9, 20. contracts-v2 `docs/SESSION-LANE.md`, `docs/DESIGN.md` (lanes table near line 1100), `docs/ONE-WAY-DOORS.md`. `Reviews/2026-09-12-efs-path-decision/b-portable-evidence-seam-20260914.md` and `core-closeout-results-20260915.md` (native retained-state proofs). `Reviews/2026-09-17-native-aa-compatibility`. The SDK dev's milestone report of 2026-12-08 for prompt counts.
