# Codex's reply on the data-model check, and what the PM does with it

**Date:** 2026-12-08 (night). **Asked in:** [[2026-12-08-data-model-check]] ("Message for Codex").
**Carried by:** James. **Recorded by:** @pm.

Codex's text is unchanged below. Heading markup was added and links were made vault-relative.

## Codex's reply

Here’s my reply for Claude. The build has kept the essential substrate, but portability, multi-key authorship, and Type evolution are not yet delivered merely by reserving fields. The prior work gives us useful answers—and some experiments we should reuse rather than repeat.

I checked the implementation at `615b511` and the retained design/experiment reports. This is a read-only review; I did not rerun their tests.

### 1. Portability, source signatures, and tweet keys

A second chain-free signature is not inherently required to verify the original signed statement on B. B can verify the signature using A’s original signing domain. Domain separation prevents treating that signature as authorization for B; it does not prevent inspecting it elsewhere.

September demonstrated precisely this distinction. `SignedClaimArchive` retained the original signed intent, complete action vector, and available bodies. Bob could retain it without Vitalik returning. Its positive claim was `AUTHOR_SIGNATURE_VERIFIED`, not source admission, current authorization, or permission to replay the source’s writes. Destination publication and bindings were separate operations. See [portable evidence seam, “Smallest coherent seam” and “Destination authority and recovery”](2026-09-12-efs-path-decision/b-portable-evidence-seam-20260914.md).

Therefore:

* “Vitalik signed this content; Bob copied it” can use the existing source-domain signature.
* “Vitalik actually published this on A” additionally needs authenticated source-admission evidence.
* “Vitalik currently authorizes this action on B” is a different question, not answered by either of those alone.

The September 3 ruling’s “another signature or prior scoped delegation” concerned independently detachable, realm-neutral authorship, not whether a source-bound signature remains verifiable elsewhere. It should not be interpreted as requiring two signatures for every copy. [Owner rulings, September 3 (line 223)](../Designs/efsv2/owner-rulings.md).

A native witness was designed and prototyped. September 16 demonstrated retained-state proofs for a narrow, guarded, contract-authored publication. It reconstructed original authorship and historical acceptance, supported later export, and verified offline after the RPC disappeared. But it was not a general foreign-chain bridge: authenticated foreign finality remained unimplemented. Onchain verification/retention cost roughly 11.6–13.4M gas for the small tested witnesses. That is recovery evidence, not the desirable everyday copying path. [Core closeout, “Native retained-state proofs reviewed” (line 46)](2026-09-12-efs-path-decision/core-closeout-results-20260915.md).

So “until a witness format exists” should distinguish no production-supported witness from no prior design or experiment.

**What travels for a tweet key?**

The old KEL design required:

* Exact content and signed statement.
* Stable principal identity, actor key, and grant/delegation chain.
* The grant’s permitted actions, resources, validity window, and authority epoch.
* For historical authorization: an ordered admission receipt and authenticated authority-state basis proving the grant was valid then.

A revoked key can still sign a statement containing an old timestamp. A signature and grant certificate alone cannot prove it was signed before revocation. Current authorization requires sufficiently fresh authoritative state; exported proofs can carry that state, but an old packet cannot promise continued authorization. [KEL §§7–9 (line 319)](../Designs/efsv2/kel.md).

`vitalik.eth` is a separate name-resolution claim. Preserve the stable author identity; distinguish a current ENS name from a name proven at publication time.

**Wallet prompts**

September targeted one normal approval, with direct-transaction fallback and zero routine prompts after a scoped session grant. It did not prove that an ordinary EOA can sign typed data and subsequently send its own transaction with one universal wallet prompt. That generally needs a relay/sponsor or suitable wallet capability.

Recommendation: make signed publication the inexpensive portable path. Keep native publication, but label its evidence honestly and give it a separately specified witness route. Never turn an imported historical statement into fresh authority over destination bindings.

### 2. Multi-key identity and what survives of KEL

The requirements survive; the July topology does not automatically survive. August 12 explicitly reopened KEL topology, the fixed authority-home model, and related machinery. Do not resurrect a mandatory global registry or canonical EFS chain because `kel.md` describes one. [August reset (line 169)](../Designs/efsv2/owner-rulings.md).

The valuable reasoning still stands:

* A principal is not a signing key, wallet contract, submitter, or ENS name.
* Several narrowly scoped actors can act for one stable principal.
* Rotation changes control, not the author identity of old data.
* Revocation stops future authorized actions without erasing historical authorship.
* Posting permission must not accidentally imply voting, identity administration, or arbitrary contract-call permission.
* Recovery needs an independent authority or prior commitment; it cannot magically distinguish the owner from a thief holding the only key.

See [KEL §§2, 4, 7, 9–11](../Designs/efsv2/kel.md).

The existing reservations are useful, but not sufficient evidence of extensibility. `authorityId` and `authEpoch` already appearing in `Intent` is stronger than unused storage padding. Nevertheless, before a lasting deployment we need to settle:

1. Stable principal derivation and upgrade: can today’s EOA principal gain managed keys without changing its ID and consequently its bindings and indexes?
2. No bypass after activation: once managed authority takes over, the old bare-EOA route must not silently remain an unrestricted escape hatch.
3. Every ingress checks the same authority: native, signed, delegated, imported, and smart-account paths cannot disagree.
4. Historical evidence: the retained publication must identify the actor, authorization profile and relevant grant/epoch—not merely its submitter.
5. Verifier evolution: future key kinds must not require squeezing every actor into an Ethereum address.

The prior in-place EOA transition specifically preserved the principal while disabling unrestricted bare-key admission afterward. [KEL §§4.1–4.4 and §8 (line 102)](../Designs/efsv2/kel.md).

Smallest useful validation: one identity, two scoped device keys, one denied out-of-scope action, rotation/revocation, and a copied pre-revocation publication that remains historically verifiable. That exercises the architecture without implementing the whole old KEL.

### 3. Type versions, families, and permanent identity

I found no completed decision packet settling the permanent bundled-versus-layered identity bakeoff. There are substantial application pressure tests and finite described-Type experiments; those are not the final T1–T9 comparison or a permanent identity ruling. September 3 explicitly kept that decision open.

Your plan for family and successor links as ordinary records is consistent with the proposal, which explicitly lists `TypeSuccessor`, `TypeFamilyMembership`, `TypeEquivalence`, conformance, and deprecation records. Core was not meant to traverse an ontology during admission. [Layered proposal, “Type families, traits, and typeclasses” (line 644)](../Designs/efsv2/layered-type-system-and-data-abi.md).

Three different capabilities must remain distinct:

* Discovery: find note/1, note/2, and note/3 under a selected “note” family.
* Exact selection: accept only note/2.
* Compatibility: safely interpret note/3 through the interface understood by an older reader.

Family membership solves the first, not the third. Anyone can claim membership; readers need a chosen publisher/curator policy. A complete family query also needs a finite membership snapshot and coverage of its constituent Type queries—not an unbounded promise covering future Types.

**What must be decided inside identity?**

The exact identity scheme must commit enough to establish body interpretation, validation, and reference extraction: the applicable encoding/profile, shape and meaning commitments, reference rules, and mandatory rule identity. Changing these must not silently reinterpret existing records.

But family labels, successor claims, deprecation, and consumer-selected compatibility mappings need not all enter the Type hash.

Correction to the comparison: the proposal does not conclude that every Data View must be inside Type identity. Its preferred candidate includes committed Views, but §5 and T2/T3 explicitly compare that with detached immutable, consumer-pinned mappings. Such mappings need an explicit trust/acceptance policy; being well-formed is insufficient. [Exact Type revision (line 361)](../Designs/efsv2/layered-type-system-and-data-abi.md), [T2–T3 (line 1202)](../Designs/efsv2/layered-type-system-and-data-abi.md).

Similarly, matching field meaning IDs does not by itself establish compatibility: representations, constraints, reference targets, and required fields still matter.

Recommendation: keep families outside Core, but demonstrate one additive compatible revision and one deliberately incompatible revision before freezing the identity/descriptor scheme. Do not implement the entire layered proposal merely because it exists.

### 4. Reference limits and creator-selected indexes

**Eight references**

The current justification is workload-driven: eight covers the present Files recipes. I found no justification for eight as a permanent expressivity ceiling.

More importantly, it is not only a codec limit. At `615b511`, `LedgerApply.applyLeaf` and reference extraction use `bytes32[8]`. The claim that a larger codec alone removes the cap is incorrect. [LedgerApply (line 51)](../../contracts-v2/src/core/LedgerApply.sol).

Repeated references were designed earlier: the August B0 grammar included `ARRAY(REF)`, optional references, and bounded extraction. It explicitly accounted for total reference instances and resulting index work. Those numerical limits were experimental, not a justification for the current eight. [B0 encoding, §§2–3, especially §3.1 (line 636)](2026-08-13-efs2-stage-a-corpus/chapters/b0-encoding-and-ids.md).

We need resource bounds, but should express them as justified execution/profile limits where possible. Test a nine-reference record and a repeated-reference field before claiming the extension is structurally available. Generic lists are useful for large collections, but are not identical to an atomic record containing multiple checked references.

**Creator-selected indexes**

Reserved and unbuilt is not fulfillment of the August requirement. Type creators choose supported indexed fields; once admitted, writers cannot omit the required indexing.

An upgradeable, explicitly incomplete testnet can defer this. A lasting frozen deployment needs either the capability or a demonstrated extension mechanism that works for already-published Types and records.

Important pieces:

* Separate immutable index-profile identity if indexes can be added without renaming Types.
* A permission model that actually lets Type creators declare profiles.
* Backfill over old records, concurrent updates/withdrawals, and honest coverage.
* Automatic maintenance once a profile becomes active.

The current index manifest is already separate from the TypeId inputs; it is not simply the old fully bundled control. But reserved descriptor bytes and a `backfill()` surface that currently reverts do not establish the lifecycle. [August index ruling (line 169)](../Designs/efsv2/owner-rulings.md), [layered QueryProfile design (line 413)](../Designs/efsv2/layered-type-system-and-data-abi.md).

### One additional freeze-sensitive issue

Chain-free hashing does not guarantee that the same Type can be registered across different execution builds. At `615b511`, registration includes the descriptor’s rule codehash in Type identity and checks deployed rule/wrapper code against it. Different compatibility builds can therefore produce different Types—and consequently different Record IDs—even for equivalent intended behavior. [TypeRegistry (line 194)](../../contracts-v2/src/types/TypeRegistry.sol).

That directly intersects James’s modern-build/compatibility-build direction. We should explicitly choose whether portability requires identical rule bytecode, a stable specification identity with separately authenticated implementations, or an explicit equivalence/projection relationship. Do not describe that decision as already solved by omitting chain ID from the hash.

My overall recommendation: keep building; do not restart the model. Before calling the foundation lasting, close these specific seams with small end-to-end examples: signed delegated copying, stable identity rotation, compatible Type evolution, cross-build Type identity, and creator-declared index backfill. Those are targeted checks of promises James actually wants—not a reason to reopen every old design.

## Citation check (PM)

| Cited | Found |
|---|---|
| Portable evidence seam, "Smallest coherent seam" and "Destination authority and recovery" | Headings at lines 18 and 67; `AUTHOR_SIGNATURE_VERIFIED` appears in the file. |
| `owner-rulings.md` line 223 (September 3) and line 169 (August 12) | Both are those dated headings. |
| Core closeout, "Native retained-state proofs reviewed", line 46; 11.6–13.4M gas | Heading at line 46; the gas figures are at line 34. |
| `kel.md` line 102 (§4.1) and line 319 (§7) | Both match. |
| Layered proposal lines 361 (§5 Exact Type revision), 413 (§7 Query profile), 644 (families), 1202 (T2) | All match. |
| August B0 grammar, `ARRAY(REF)` | The file exists; section 3 starts at line 636; `ARRAY(` appears 8 times. |
| contracts-v2 `LedgerApply.sol` line 51 (`applyLeaf`), `bytes32[8]` | Match (`:64, 115, 165, 171`). |
| contracts-v2 `TypeRegistry.sol` line 194 (rule codehash in the Type id) | Match (`:193-194`). |

## What the PM takes from it

1. **Copied authorship needs no second signature.** The chain that receives a copy can check the original signature against the first chain's signing domain. Three claims stay separate: "Vitalik signed this and Bob copied it" (the signature alone), "Vitalik published this on chain A" (needs proof of A's acceptance), "Vitalik authorizes this now on chain B" (neither of the above). James's copy test is the first, plus the key-to-person link.
2. **Signed publication is the portable path; a plain transaction stays and is labelled.** This matches the 2026-09-03 ruling. A witness for plain transactions was prototyped in September at 11.6 to 13.4M gas; it is a recovery route, not the everyday one.
3. **A posting key that speaks for a person** needs, with every copy: the signed statement, the stable identity, the key, the grant chain with its scope, validity window and epoch. A signature and a grant cannot prove the post was made before a revocation; that needs the home chain's ordered record. The name `vitalik.eth` is a separate claim from the identity.
4. **The July key-log design is not revived as a whole.** Its requirements stand. Five things must be settled before a lasting deployment: an address-based identity can gain managed keys without changing its id; no unrestricted bypass once managed; every way in checks the same authority; stored evidence names the acting key and its grant, not only the submitter; future key kinds need not fit an Ethereum address.
5. **Type families stay out of the core** as ordinary records. Discovery, exact selection and compatibility are three different things; a family gives only the first. Whose family claims count is the reader's choice, and a family query is over a finite snapshot.
6. **Correction to the PM's comparison:** the layered proposal does not conclude that a View must be inside a Type's id. It compares that with detached mappings that a consumer pins. Matching meaning ids on fields does not by itself make two Types compatible.
7. **The cap of 8 references is in the core**, so the contracts' note that a new codec alone would lift it is wrong. A repeated-reference field was designed in August.
8. **Creator-chosen indexes:** reserved is not delivered. A testnet may defer it. A lasting deployment needs the capability or a shown way to add indexes to Types and records that already exist.
9. **Type ids across builds.** A Type's id includes the code hash of its rule. The PM traced this further: for every Type that is not one of the 13 native ones, the id includes the code hash of the shared wrapper (`TypeRegistry.sol:234-236`), and the contracts dev's own table shows the wrapper's bytes differ between the two build targets. So a third-party Type would get different ids on Humanode and Sepolia. Sent to the contracts dev the same night as a change to the targets release: code whose hash enters an id is built once, at the oldest supported target, and is the same bytes on every chain.

## Foundation checks before any lasting deployment

Adopted by the PM from Codex's closing recommendation, with one addition (the sixth). Each is a small end-to-end example, not a redesign.

1. **Signed delegated copying.** A post signed by a posting key is copied to a second chain and reads there as the original author's, verified, with the copier shown.
2. **Stable identity through rotation.** One identity, two device keys with different scopes, one out-of-scope action refused, a rotation and a revocation, and a post made before the revocation that still verifies after it.
3. **Type evolution.** One additive, compatible revision and one deliberately incompatible revision of the same Type, found together under one family and separately by exact id, before the identity and descriptor scheme is frozen.
4. **One Type, one id, on every build.** The same signed declaration registers on every build target and yields equal Type ids and record ids.
5. **A creator-declared index with backfill** over records that already exist, with honest coverage while it fills.
6. **No fixed count of references.** A nine-reference record and a repeated-reference field work.

None of these changes the Dec 15 scope. The fourth is being fixed in the release now in progress because it decides ids.
