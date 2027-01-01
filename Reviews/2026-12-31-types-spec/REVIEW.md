# What would a future EFS user wish we had fixed?

31 December 2026 · [Revised specification](../../Designs/efsv2/type-system.md) · [Run the comparisons](README.md#reproduce) · [Previous draft](https://github.com/efs-project/planning/blob/31a06c4081fb3856ec9744caf25ad209d86c7345/Designs/efsv2/type-system.md)

**Recommendation.** Build the comparison on a fresh Realm. Keep the Type and Record key formulas. Add an explicit way to move an edited document to a different rule, change how the comparison counts work, and require readers to show the scope of their answers. Keep permanent use open until two implementations agree on real, fully indexed publications and a third party can recover the result.

Twelve independent AI review assignments covered the perspectives below. Some readers returned to check revised text and controls. Architect, SDK PM and Keymaster contributed specific cases. This is design review. The scenarios are constructed examples, with no claim of user interviews, external audit or owner approval.

## The document that could never change its rule

A library has three editions of one Work. Each edition identifies its predecessor. The library wants a stricter editing rule that accepts edition three exactly as it stands. The previous comparison allowed a new rule to insist that its first selection have **no parent**. That protects new documents. It also prevents the library from carrying over a perfectly valid third edition.

Allowing any release to waive that check would let a permissive source determine which histories a stricter destination must accept. Copying the text into a new root would change the citation and lose a real link.

The [new checked statement C2](../../Designs/efsv2/type-system.md#changing-the-editing-rule-without-losing-a-revision) lets the destination name exact predecessor rules in its own identity. Its only first selection is a guarded release and selection in one publication, with an unchanged Work, Principal and edition. If either effect fails, neither takes effect. The new rule protects the document from this point forward. Ordinary C1 still works for a new document. Its strict continuity mode still cannot reselect an unchanged revision after release. Show this before release. C2 explicitly supports that restoration. Moving a document brings no authorship, controller succession or automatic endorsement.

| A second app sees | What it may conclude |
| --- | --- |
| A at revision 5 selects edition 3. The approved A → B pair succeeds. | A is released. B revision 1 selects the identical edition. Its next edit must cite edition 3. |
| A different rule selects that same edition. B never listed that rule. | Transfer fails. The original remains bound and fresh B remains unused. |
| An earlier issuance lost support. The new law requires active credit. | Check the exact issuance cited for B. A separate, reviewed reuse may be needed. It survives a later failed transfer. |
| Someone continues A with edition 4 and transfers it to C. B is released. | The collection following A → B sees a release. The collection following A → C sees edition 4. Without a verified decision show alternatives. |
| A → B → D is claimed, with the first pair missing. | A proven value in D remains readable. Its claimed route from A is unresolved. |

The [model](relations.mjs) tries both simulated lanes. Listing two approved sources works in either declaration order. Only one of them can initialize that destination for this Principal and Work. [Solidity](T2.t.sol) independently derives the predecessor, successor and third edition keys. A real contract must still reject a transfer from an unlisted source at the correct effect and show rollback on both enabled lanes. The collection's decision is a separate input to this comparison.

## Twelve perspectives and their consequences

| Perspective | User complaint or failure to reproduce | Decision and evidence |
| --- | --- | --- |
| 1. Language and measurements | “Every reading says 1000. Is that seconds, milliseconds, or a timestamp?” | Require quantity kind, unit and origin together on numeric fields. An annotation on a list describes each present number. Validate lineage in context. Equal local field numbers in different branches prove nothing. [Reader](reader.mjs) |
| 2. Document history | “Changing my editor breaks the citation on the third edition.” | Use the exact, opt-in C2 transfer above. No silent restart. [Model](relations.mjs) |
| 3. Historical queries | “It says this was selected before I submitted it.” | The old SDK example allowed a reference to admission 10 at a cut of 8. Now require its whole publication through 11. Keep support at selection, at publication end and today separate from proof that the check ran. [SDK controls](sdk-check.ts) |
| 4. EVM work and fees | “You let me save the list. Why can't I update it?” | Count decoding against each value walk and quote the whole transaction with its actual posting and execution work. [Work model](budget.mjs) |
| 5. Future custodian and identity | “The address is unchanged. How do I know an earlier stop survived an upgrade?” | Check the original live control history at activation and rollback, including changes without ledger activity. Separate historical acceptance, reproducibility and current control. [Era model](era.mjs) |
| 6. Multilingual and offline use | “My Spanish title was third. You skipped it, then reopened my draft on a different book.” | Scan every selected element and require language and title on the same element. Retain exact bytes and the original Work across a restart. [Catalogue checks](catalogue.mjs) |
| 7. Independent collaborators | “Our edits diverged. Did my co-editor accept the merge?” | One parent cannot extend both heads. Check separate endorsements of the exact proposal against a roster. A release can end agreement without changing either history. [Two editors](relations.mjs) |
| 8. SDK maintenance | “I changed an array after decoding it. Why did my saved references change?” | Verify IDs and take an owned snapshot before returning an iterator. Preserve legible values and verified edges when a dependency is missing. A known mismatch still wins in either order. [Authoring surface](author.ts) and [decoder](reader.mjs) |
| 9. Independent capacity review | “My list passed the first quote. Adding a selection broke it.” | Check a real atomic edit and its predecessor, including small changes near the allowance. Also vary repeated and distinct links. Leave physical feasibility explicit. [Boundary cases](budget.mjs) |
| 10. Second reading of succession | “Two collections followed different successors. Which one did I authorize?” | Check every original revision-one pair on the chosen path. A later rebind cannot fill a missing step. Exact restoration rechecks credit, including after a release and intervening mask. [Branch cases](relations.mjs) |
| 11. Search and indexing review | “All four Records were counted. Why is the fourth posting missing?” | Only a completed, verified build can seed another build. Keep provisional work on its own cursor. Verify the cut, generation and historical prefix. [Sponsored lists](sponsor.mjs) and [page checks](sdk-check.ts) |
| 12. Program evidence and portability | “The rule installed on both chains. Why can I publish on only one?” | An optional field can require an uninstalled dependency even when omitted. A static rule can consult a changing roster. Keep declaration closure, actual references, installation, eligibility and execution separate. [Rule bytes](T2.t.sol) and [environment](era.mjs) |

## Cases that changed the second draft

**Cost.** A Work has a subject, optional parent, preserved flag and editable checklist. With 2,050 entries the old value requires 2,068 visits and the replacement 2,069. Either fits alone. Reading both in a checked selection exceeded the previous shared 4,096 allowance. Even 1,400 entries failed an atomic publish and select because the new value is checked twice. The [revised schedule](../../Designs/efsv2/type-system.md#activations-surrender-and-cold-reconstruction) counts each walk independently. Its new commitment changes publication expectations and calldata, leaving the content keys alone. Sixteen effects can still demand up to 32 walks. Measure worst cases before choosing production budgets.

**Moving and editing are distinct decisions.** In a further check from Architect, the very first child exceeded the limit without adding any user content. We reproduced both cases with [serialized values](continuation.mjs). In a fixed list of 1,358 pairs, the required parent adds one visit to a root already at 4,096. In a fixed list of 4,029 flags, it adds 32 bytes to 4,065. The adjacent smaller examples fit. These laws have only one permitted child shape. The planner now checks a specific next edit in the simulated state after the transfer and asks for a deliberate move-only choice if editing cannot be demonstrated. A separate case shows why lowering a Realm's decoding allowance can strand its old values. Even a 167-byte child can require a 4,050-byte predecessor.

**Coverage.** A new sponsor took over a four-Record build after the third row. Trusting the unfinished build's intended count skipped a present zero in the fourth row. The corrected model refuses that input, resumes with the saved cursor and compares every result against separate publication replay. A Record with no indexed value must advance coverage too. Coverage of one immutable list cannot prove credit or a current selection.

**Meaning.** A Spanish language field on one translation and the requested English title on another used to be an easy false hit. A literal search now returns the third and fourth Spanish entries with distinct paths. When a full call can fit the next entry but the remaining bytes cannot, return MORE. Reserve LIMIT for an entry larger than a fresh budget. An unreadable suffix can leave a proven match and incomplete coverage at the same time.

**Permanence.** Two forks may retain the exact same head and inventory count while withdrawing different issuances. Another source may keep the bytes and none of the admission evidence. Report which facts survived. A missing middle change cannot be recovered from matching endpoints.

## Deliberate limits and next proof

- **Shared discovery has a scope.** “All versions” means every qualifying edition under the cited sources, claimants and cuts. It can include a retired edition. Membership today, membership at any past publication end, and a particular issuance while listed answer different questions. Never manufacture a common clock across chains.
- **Some choices need a different model.** One claimant cannot maintain two independently editable catalogues at the same anchor and member. Distinct read policies may choose subsets. There is no automatic multi-parent merge, permanent winner among forks or universal approval roster.
- **Portability has a cost.** The built-in language gives independent readers the strongest prospect of recovery. Choosing exact EVM code also commits to embedded metadata. A roster or external state may be needed for replay. New stateful programs need provisioning in this comparison. Treat venue-specific extensions as separate typed attachments when possible.
- **The build must still earn its claims.** Follow the [implementation matrix](../../Designs/efsv2/type-system.md#implementation-notes). Compare independent readers on an unfamiliar definition. Exercise actual native and signed writes, rejection and rollback, live indexes and cold rebuild with a missing source. Price full receipts and try again after a rule change. Check the same cases through public SDK imports. Keep the owner decision on creator-paid lists and the permanent-data review open.
