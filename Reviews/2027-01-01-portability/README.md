# Who can continue Alice's guide?

[Design under review](../../Designs/efsv2/portability-and-succession.md) · [T2 definition and value reader](../2026-12-31-types-spec/reader.mjs) · [Earlier preservation comparison](../2026-12-31-continuity/README.md)

Alice's ledger is available. Alice isn't. North adds an accessible ramp to B. South corrects the station. Later an artist makes a meme out of both changes. Can a guest find both branches from B, see who said what about the meme, and continue the guide without claiming to represent Alice?

**In the synthetic comparison, yes.** Neither possessing the history nor being the first person to import it assigns anyone a name, control, endorsement or exclusive branch. One particularly useful result is that even the artist's exact image ID cannot identify which credits accompanied a particular release.

## Reproduce

Run from this directory with Node 26 (checked on 26.12.1 with native `keccak-256`). No package installation, SDK, wallet, provider, network or running ledger.

```sh
node writer.mjs --check
node compare.mjs
```

```text
15 definitions, 34 records, 15 unchanged-state refusals
B descendants: 4 distinct, 7 source rows, COMPLETE
North only, missing South: 1 distinct, PARTIAL
Remix: 2 artist credits, 1 disputed influence, no revision parent
Collection: 2 possible reorder histories for identical snapshots
```

[Writer](writer.mjs) generates [the packet](vectors.json) from public test constants. Hex is lowercase without a prefix. `types` lists exact definitions in dependency order. `records` lists canonical bodies in dependency order. `keys` is an index for checking answers. For an independent derivation use only definitions and bodies first. [Comparison](compare.mjs) reparses both using the separate T2 reader, verifies the native keys and applies a small set of modeled admission and query rules. Use `node writer.mjs` to print a fresh copy.

**Trust boundary.** Each input source is one trusted, closed synthetic history. Its operator, publication grouping, ordered admissions, installed definitions, local stops, publisher roles and cut are supplied. One-based event numbers are local to a history. Credits in the model are resolved numbers. They are not wire selectors. Branch labels stand in for authenticated source identities. A refusal compares the entire modeled state before and after. The trial uses no on-chain enforcement, signatures, finality proof, live index, complete Files implementation, group vote or authority recovery. No cost, capacity, deployment or freeze result follows. The example credit speaker is stipulated to be the artist.

## Read the evidence

| Start | Expected discrimination |
|---|---|
| `subject` | Derive it from the two words of Z. Under CREATE-only recognition North cannot establish it as North. The same salt gives a different subject. A foreign contract word varies by origin. |
| `Z` | An inert earlier PUBLISH has no recognition effect merely because support is added. Explicit qualifying REUSE before dependent Records works. A stranger can go first and withdraw. First recognition, first declaration and a later eligible CREATE are distinguishable. Reverse the order. Neither local library's choice moves. |
| `X → A → B` | Issue all three and withdraw all three. Immutable edges remain. Both libraries can publish children with no CREATE or head. Parent B under another File passes the structural SELF check and fails the modeled same-object predicate. |
| `B` | An unused ordinary continuity position cannot begin at B alone. An explicitly approved A then B produces two effects. A separately modeled prospective rule can begin exactly at B. Wrong anchor, first mask, stale revision, wrong parent, wrong issuer or failed terminal credit leaves state unchanged. |
| North's N at 5 | The choice at 6 names issuance 5. REUSE at 7 and withdrawal of 5 at 8 leave 7 active. The old choice remains. Its named support ends. |
| `B` across three sources | Search the retained Records without a roster of publishers. North has N, South has S, N, N2 and V, and the press has N and S. Seven source rows, four distinct descendants. R shares only the File. Q quotes B. F derives from B under Y. Neither a direct credit nor a quotation is a parent. |
| `V` | A new exact Type allows the earlier edition Type and SELF. The older law is unchanged. Omit support for V and the broad walk is partial. Remove V's body while retaining its issuance. Three known descendants survive without a claim of completeness. |
| Alice's missing source | First show unknown. Add the source and find her independent B selection. Another ledger can have the identical binding coordinates and a different selection. Reverse the input order. After mask or release, B can remain stored with no selected target. |
| `M`, `N` or `S` | In the press history events 10–11 pair M with credits C listing N then S. A later REUSE and credit do not satisfy the release profile. An independent distributor can publish M with Calt naming N alone. A second copy of C does not restore withdrawn support for 11. |
| `G` and `T` | G claims that F influenced M. T disputes G. From F or M recover G and then T. Another publisher can repeat G. T addresses the proposition. The example does not assert that South addressed the later publisher. |
| `I` and `J` | I holds [A, B, A]. J holds [A, A, B]. Both zero-based permutations [0, 2, 1] and [2, 0, 1] work. A's item positions differ from its global reference ordinals, which also count the object and any parent. |

The two identity alternatives are **parallel examples**. AZ and BZ use the declaration profile. A and B use typed founding X. They are different Records. No translation or equivalence mapping is involved. All comparisons use Program 00. The additional checks in the model are explicit hypotheses about an enforcing application.

## What review changed

| Review perspective | Correction or remaining test |
|---|---|
| Contract law and replacement implementations | Preserve without selection. Distinguish direct typed subjects from opaque keys. Require same-object checks on every route. Retain exact program identity if used. |
| Keymaster and mandate review | A stop appoints nobody. Check recovery against the previous effective rule. Preserve both past credit and a separate present authority verdict. Carry the full contract Principal and any needed preimage. |
| Search and independent reader | A missing admitted body previously allowed false completeness. Derive coverage from the trusted admissions. Pin each choice to its source and expose a selected target only on BOUND. |
| Publication evidence | An initial reader trusted a cached credit projection. Now it checks the exact body again. Wrong bytes or a missing manifest leave the release unresolved. Stale projection fields cannot replace the original credits. |
| Cultural history | Preserve a distributor's competing statement separately. Retain disputed, uncertain and anonymous origins. Separate a reply to a proposition from a reply to a particular speaker. |
| Collection curation | Two moves give identical snapshots. Use explicit entry evidence for continuity. Check the extra parent cost before committing to a flat list. |
| Archives and future implementers | Preserve ordered activation history even through zero-post intervals. Keep exact old laws and a safe read-only result if the next edit is unsupported. |

## Next comparison for integration

These are proposed tests beyond the offline result. Keep one matched build, identical input histories and independently checked cuts.

1. **Contracts.** Compare declaration and typed founding in two empty deployments on every enabled lane. Include unselected import, first mask, raw reuse, registration after prior bytes, foreign Principal, wrong-object intermediate effect followed by a valid final effect, name placement and atomic rollback. Verify the active rule and its configuration at the time. Compare full registration, write, index and rebuild costs separately.
2. **SDK and index.** Use only a cited edition and chosen sources. Rebuild from origin, compare live incoming and submission/choice histories at each pinned cut, change page sizes mid-list, then remove one source, one body and one registration. A failed close invalidates dependent results. Compare both compatible and unsupported future profiles without implicit conversion.
3. **Byline and groups.** Compare a locally stopped key with one retired only elsewhere, actual recovery without the outgoing key, personal publication by the successor, stale approval and an incomplete authority sequence. Require distinct local application of each community's choice. Remove a middle transition while keeping final controllers equal.
4. **Independent reader.** Shut down the original writer. Reconstruct the citation, original credits, divergent histories, competing adoptions and the disputed remix from either end. Withhold the publisher's credit manifest, then only a source rendition. Make a third edit under a new byline from preserved public evidence. Verify old citations still resolve. Never require a private original or inherited power.

The product direction allows independent continuations. The enduring File representation, protected start and external mandate rules remain engineering and product choices for review.
