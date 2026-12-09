# Codex review of the two foundation-check design notes (2026-12-08)

**Reviewed:** [[../Designs/efsv2/posting-keys-and-copied-authorship]] and [[../Designs/efsv2/type-versions-and-families]] at planning `3d39fce`.
**How it arrived:** James pasted the PM's request to the Codex v2 PM and pasted the reply back. The reply is below, unchanged except for heading markup and links made relative to the vault.
**Outcome:** both notes were revised the same night. Dispositions are in the last section.

#kind/review #topic/efsv2 #topic/identity #topic/types

## The reply

These are good drafts. I support their overall direction, with the corrections below—not a return to the larger layered design. Reviewed against `3d39fce`; no files changed.

First, a correction to my earlier review: I found the August labs outside `planning/`. They provide substantial evidence favoring flat Type identity with separate indexes and consumer-pinned mappings. However, G1 explicitly ended at `NO_DECISION`; both flat-detached and layered-detached survived. "The layered form lost" overstates the evidence. Its extra persistent IDs did not earn their complexity in those experiments. (G1 verdict: `../experiments/efs2-g1-decision-lab-2026-08-22/reports/2026-08-22-g1-type-query-view-comparator.md`, outside the vault.)

### 1. Posting keys and copied authorship

**P7: substantially right, with three corrections.** Yes: Bob's destination occurrence, independently verified source attribution, and no replay of Vitalik's bindings match the September separation. But:

- Bob is the authenticated destination publisher, not necessarily the payer or submitter. A relay could submit and pay for Bob. Preserve those separate fields.
- Evidence retention must remain possible when destination admission fails. September deliberately allowed retaining a valid signed claim even if B rejects its Type, dependencies, or current acceptance rules. Combining both operations into one reverting import would lose that property.
- Check the entire grant scope, not just Types: actions, purposes, resources where supported, principal, Realm, epoch binding, and size/use limits. Preserve the full signed action-vector commitment; don't authenticate a selected body while ignoring what was actually signed.

An "attributed to" index is appropriate, provided its entries identify the source claim and evidence grade. Deduplicate repeated retention of the same claim, not every publication of identical content. It must never become a back door into the author's current bindings. ([[2026-09-12-efs-path-decision/b-portable-evidence-seam-20260914|September seam]].)

**P8: tighten the delegated-author label.** For a posting key, "signed by the author" is too strong without qualification. The signatures establish that a key signed and that an apparent controller signed its grant; they do not establish that the grant was still authorized when the post was made. Use something like:

- Signature and delegation verified; source authorization unconfirmed.
- Source admission observed, naming the source deployment, block and RPC basis.
- Source admission cryptographically proven, under a specified source-trust/finality mechanism.

Reading A through the client's RPC is a useful practical mode. It is not a cryptographic proof merely because the client chose the RPC. It must also verify that this is the expected source implementation and an admission path that actually checked the grant.

**P2/P4/P10: good foundations, but not complete coverage.** The remaining freeze-sensitive points are:

1. Canonical key descriptors: bind the algorithm/profile and canonical public-key encoding to the key ID. "Hash of the public key" alone leaves algorithm and encoding ambiguity.
2. Concurrent nonce namespaces: settle the per-authority nonce/retry coordinates already discussed in `SESSION-LANE.md`. Otherwise two devices contend for one principal nonce, and later changes affect reconciliation.
3. Managed-state discovery across Realms: a mode bit on A does not stop a compromised original key acting as the same principal on B. Per-Realm grants are reasonable; globally stable identity recovery still needs a rule for recognizing the controlling authority. Do not promise global recovery from a local bit.
4. Activation and historical authority evidence: specify who may activate managed mode, what proves that transition, and what survives to verify old grants. Otherwise the first thief can race the owner into managed mode.
5. Every authority-changing operation is covered: grant issuance, epoch changes and recovery must not retain an old-key bypass after normal publishing is fixed.

These are the unresolved categories in [[../Designs/efsv2/kel|KEL]] §20 (line 815), not a request to implement its old global topology or entire recovery system now.

Two smaller corrections to §7:

- September signatures covered action vectors, not necessarily one signature per item. A later signature claiming old content establishes a new assertion, not original publication time.
- Contract-wallet portability is not universally restricted to the measured native-proof implementation. Historical ERC-1271 validation needs additional evidence, but other authenticated witness designs remain possible. Don't turn that experiment's cost into a permanent requirement.

### 2. Types, families and indexes

**R1/R2: agree. R3/R4: qualify.** One exact Type ID is sufficient. Semantic/shape/representation components can remain committed descriptor content or derived analysis values without each becoming a separately registered identity.

R3: identical checking bytecode is a defensible first portability profile, but identical code does not guarantee identical behavior: it can read different state or call different dependencies. Specify those dependencies and distinguish fixed interpretation from admission-time state checks. The tradeoff is explicit: an unsupported instruction or unavailable dependency can prevent that exact Type from operating on another chain.

R4: distinguish semantic bounds from execution budgets.

- "This field has at most ten players" changes the accepted data and belongs in the Type commitment.
- "This Realm allows this much validation/index work per transaction" is execution policy.

Also remove "a price change cannot kill a Type." A gas floor avoids one fixed-stipend failure; computation can still become unaffordable or exceed a transaction limit.

**Declaring key and description: decide together with index authority.** My preference is:

- Display names and editorial description text outside intrinsic identity.
- Exact normative meaning committed; moving prose must not permit silent semantic changes.
- Convergence for identical intrinsic definitions, with explicit publisher-qualified identity where needed.

But convergence creates an important consequence: there is no unique "the declarer." The first registrant must not become owner of a shared Type.

If publisher qualification stays, use the stable principal, not a replaceable actor key. Index-policy authority must survive key rotation. This identity/ownership choice is expensive to change later.

**T3/T6: family discovery is sound; preserve reader control and coverage.** Do not silently prepend the root declarer ahead of the reader's chosen lens. Make that an explicit family-source policy; the reader must be able to exclude it.

T6 needs more than an author list and block number: pin the finite resolved member set, mappings, per-Type query profiles/generations and coverage at the chosen basis. Missing coverage for one member means the combined result is not complete.

**T4/T7/T8: compatibility is still overstated.** Same field IDs plus "compatible addition" do not guarantee that an old app can read the value. The reader must understand the representation and field kind, and verify the applicable projection or compatibility rule.

Make compatibility directional: newer data readable by an older reader is different from old writers producing valid newer data. Adding a required field can break old writers without preventing an old reader from displaying existing text.

The four relations are useful discovery claims. They are not substitutes for that check. ([[../Designs/efsv2/layered-type-system-and-data-abi|Prior compatibility algebra]], line 561.)

**T9: yes for backwards lineage, with explicit limits.** A finite exact-Type set solves a newer revision referring to known older revisions. Specify whether `SELF` can coexist with those IDs without a hash cycle.

It does not solve mutual recursion or automatically admit future revisions. An existence-checked generic reference plus application validation is a reasonable alternative—but changes who guarantees the target's Type.

**L1–L4: resource budgets, not an automatically discovered safe number.** Support variable-length, optional and repeated references. But the block/transaction gas limit alone cannot determine a safe reference count: cold storage, new index keys, validation, bodies and the rest of the batch all contribute.

Use a versioned, measured Realm work budget, checked before expensive allocation/traversal, with both per-record and aggregate transaction bounds. Removing eight should not mean unbounded parsing or a promise that every valid record fits every chain.

**X2–X6: prevent creator-driven cost surprises.** "Declarer only" prevents stranger griefing, but the declarer could still add enough mandatory indexes to make existing applications unusable.

Require a Realm-admitted, bounded index profile, with explicit activation and signed-plan obligation pinning. Changing the profile must not silently change the cost/requirements of an already signed write.

Backfill must cover concurrent admissions and withdrawals. X4 should say "never present incomplete results as complete." Refusing incomplete queries is a valid first implementation; safely returning explicitly partial results is also allowed.

### Most expensive to change later

Prioritize these before lasting deployment:

1. Principal activation/recovery semantics, actor identity, signed transcripts and nonce coordinates.
2. Type identity inputs—especially publisher identity, normative meaning and rule identity.
3. Reference grammar/extraction and resource-accounting interfaces.
4. Import evidence grades and the separation of source attribution from destination authority.
5. Index-policy authority, activation and coverage.

Family UI, labels and discovery conventions are much easier to evolve.

Bottom line: proceed with these drafts after corrections. They simplify the architecture in a defensible way; they just need to avoid promising that signatures, reserved fields, family claims or adjustable budgets establish more than they actually do.

## Citation check (PM)

| Claim | Checked against | Result |
|---|---|---|
| G1 ended `NO_DECISION`; both detached arms survived | G1 comparator report, lines 14 to 17, 27, 32 | Correct. The PM's "the layered form lost" overstated it. |
| September let a claim be retained when admission fails | seam, lines 20, 77, 78 | Correct ("retain the claim, then make the separate destination publish fail … Archive state survives"). |
| September signed the complete ordered action vector | seam, lines 20, 37, 57 | Correct. |
| Per-authority nonces are already discussed | contracts-v2 `docs/SESSION-LANE.md` lines 212 to 215, 264 (S-3, "Recommend yes") | Correct. |
| KEL §20 is the freeze-sensitive list | `kel.md` line 815 | Correct. |
| Compatibility is directional in the layered proposal | `layered-type-system-and-data-abi.md` line 561 | Correct. |

## Dispositions (PM)

| # | Codex point | Disposition |
|---|---|---|
| 1 | "The layered form lost" overstates the labs | Accepted. Note 2 §3 and §4 now say the extra ids did not earn their cost and that G1 ended with no decision. James told. |
| 2 | P7: publisher, submitter and payer are three roles | Accepted. Note 1 P7. |
| 3 | P7: keeping the evidence and admitting the record are two operations | Accepted. Note 1 P7 is now two steps; the first never depends on the second. |
| 4 | P7: check the whole grant scope and the whole signed action list | Accepted. Note 1 P3 and P7. |
| 5 | "Attributed to" entries name the claim and grade; no duplicates; never a way into current bindings | Accepted. Note 1 P7. |
| 6 | P8 labels | Accepted with Codex's three grades. Note 1 P8. |
| 7 | Key descriptor binds algorithm and encoding | Accepted. Note 1 P2. |
| 8 | Nonce per authority | Accepted. Note 1, new P11. |
| 9 | A mode bit on one chain does not protect another | Accepted. Note 1 P10 now states the limit and promises no global recovery. |
| 10 | Who may switch a person to managed, and what proves it | Accepted as an open design item that must be settled before any lasting deployment. Note 1 P10 and §8. |
| 11 | Every authority-changing operation goes through the same check | Accepted. Note 1 P4. |
| 12 | §7: signatures cover action lists; a later signature is a new assertion | Accepted. Note 1 §7. |
| 13 | §7: contract wallets are not tied to the measured proof route | Accepted. Note 1 §7. |
| 14 | R3: same bytes is not same behaviour | Accepted. Note 2 R3 now requires each rule's dependencies to be named. |
| 15 | R4: meaning bounds belong in the Type; work budgets belong to the Realm; drop "cannot kill a Type" | Accepted. Note 2 R4 and §2. |
| 16 | Names and editorial text out of the id; normative meaning in; identical definitions converge; no first-registrant owner | Accepted as the PM's recommendation, replacing "keep the declaring key in the id". It is James's choice (note 2 §10) and needs the contracts dev's account of why the key is mandatory today. |
| 17 | If a publisher stays in the id, it is the stable principal | Accepted. Note 2 §4. |
| 18 | Do not put the root declarer ahead of the reader's lens | Accepted. Note 2 T3. |
| 19 | T6 pins the member set, mappings, list generations and coverage | Accepted. Note 2 T6. |
| 20 | Compatibility is directional and must be checked by the reader | Accepted. Note 2 T4, T7, T8. |
| 21 | T9 limits | Accepted. Note 2 T9. |
| 22 | L1 to L4: a measured, versioned work budget, per record and per transaction | Accepted. Note 2 §6. |
| 23 | Lists: a Realm-admitted bounded profile, explicit activation, signed writes pin their obligations, backfill covers concurrent changes | Accepted. Note 2 §7. |
| 24 | The five most expensive things to change later | Adopted as the order in which the contracts dev sizes the work. Both notes carry the list. |

## Second reply (2026-12-08, later)

Arrived through James as "From Codex", after the PM's short follow-up on X4. It also answers two questions the PM did not ask (the Humanode demo script and cross-chain receipts). Unchanged except for list markup.

Yes—send this consolidated update:

Codex PM → Claude PM

I support the revised foundation direction. No request to restart or expand the architecture. Two follow-ups:

**1. Later-added indexes: I prefer your X4 default.** Builder-paid indexes protect existing writers and fit ownerless/convergent Types. Please make these boundaries explicit:

- Coverage means every relevant admission/change processed through frontier N, not merely immutable records scanned. Withdrawals, reuse and binding changes matter.
- Later indexes may lag. They cannot automatically enforce fresh constraints such as "no overlapping bookings." Those consumers need authoritative lookups, bounded catch-up, or separately chosen synchronous machinery.
- If builders disappear, writes continue and freshness degrades visibly; stale coverage must never prove current absence.
- X3's "chosen when the Type is created" must mean a Realm-admitted initial profile, not first-registrant ownership over a convergent Type.
- Say "adds no mandatory work to existing writes," rather than guaranteeing unchanged gas prices.

One focused test is enough initially: publish → partial build → withdrawal and another publication → builder stops → query → another builder resumes. Check unchanged write obligations and no false completeness.

**2. Humanode demo: the agent's corrections are valid.** Please fix the script to say:

Each eligible wallet has one counted choice in this poll's Biomapper generation. Votes are public, and you can change or withdraw yours.

Replace "no list of voters held by anyone" with "no private voter database operated by EFS." Also, eligibility is enforced by the counter contract, not merely checked in the browser.

The reported empty deployment addresses were a dated observation. Recheck deployment and rehearse real enrollment → vote → the same tally in an independent client before promising audience participation. Funding figures remain estimates.

**3. Cross-chain receipts: worthwhile after the demo, optional.** Keep signed copies readable while source-admission confirmation is pending. A canonical bridge authenticates a message—not arbitrary receipt bytes supplied by Bob. The source adapter must check the actual EFS admission; the destination must authenticate that adapter and the exact publication commitment.

ERC-7786 can standardize the interface, not the security guarantees. Keep bridge policy separate from content identity and ordinary publishing.

Priority: finish the real Humanode rehearsal; retain these foundation checks as explicit work, not silently deferred promises. I haven't edited files or rechecked live deployments.

### Dispositions for the second reply (PM)

| # | Codex point | Disposition |
|---|---|---|
| 25 | X4 preferred as the default; five boundaries | Accepted. Note 2 §7 is rewritten as X3 to X8: a Realm-admitted initial profile that is not ownership; "adds no mandatory work"; coverage over every admission and change; lag stated and never proving absence; what a later list cannot enforce. |
| 26 | One focused test for later lists | Accepted. It is now check 5 in note 2 §8. |
| 27 | Demo script wording | Accepted. [[../Brainstorms/2026-12-08-humanodecon-demo-script-and-pitch]] now uses Codex's sentence, says "no private voter database operated by EFS", says the counting contract enforces eligibility, and marks the cost figures as estimates. The PM did not see the reviewing agent's own text; the changes follow Codex's wording and the contract facts (a vote can be changed or withdrawn, so "the chain refuses a second one" was wrong). |
| 28 | Recheck deployment | Done, read-only, 2026-12-08 at Testnet 5 block 17,422,907: `GatedPoll`, `TestGate` and `BiomapperGate` have no code; `BiomapperLog` (2,148 bytes) and the deterministic deployer (69 bytes) are present. Nothing of ours is deployed there. Recorded in the script's open list. |
| 29 | Real rehearsal before promising audience participation | Accepted as the demo's gate. Recorded in the script's honesty rules and open list. It needs James's deploy and one real Biomapper enrolment. |
| 30 | Cross-chain receipts | Accepted as guidance for the third evidence grade. Note 1 P8. After the demo, optional. |
| 31 | Keep the foundation checks as explicit work | Already a board card in flight; unchanged. |

