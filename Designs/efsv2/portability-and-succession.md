# Portability and succession · who can continue the same work?

**Status:** review
**Target repos:** planning, contracts-v2, sdk-v2, client-v2
**Depends on:** [[continuity]], [[type-system]], [[byline-and-controller]], [[community-publishers]], [[links-names-and-reference-profiles]], [[freeze-register]]
**Supersedes:** —
**Reviewers:** @keymaster (2027-01-01) co-designed the authority and return cases. Architect owns integration.
**Last touched:** 2027-01-01 · @librarian

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2 #topic/continuity

**James's product direction.** Independent communities may continue the same public work under their own names. Readers choose which branch to follow. Continuing a work confers no authority over its creator. Preserve the original author, versions and offshoots, including cultural influence.

**Proposed mechanism.** Let anyone supply verifiable public history. Enforce the shape and ancestry of edits by contract. Give every adopter their own choice. Leave both the permanent identity encoding and the rules for transferring an actual mandate open for review. A public identifier says nothing about permission to redistribute a work, release private material or use someone's name.

[Run the comparison](../../Reviews/2027-01-01-portability/README.md) · [What to preserve](continuity.md) · [Control of a byline](byline-and-controller.md) · [Open decisions](owner-decision-inbox.md)

## Problem

Alice's Chicago guide is still available. Alice is gone. The North and South libraries have the same second edition. North adds a ramp. South corrects a station. A stranger has already published the guide's identifier on the new ledger.

```text
File X     A ── B ──┬── N   North adds a ramp
                    └── S   South corrects the station

File Y     F                A translation cites B
New File   M                A meme credits N and S
Research   G                A claim that F influenced M
Response   T                A disagreement with G
```

Only the lines under File X are revision links. A catalogue might place F and B under one Work. A reader who follows North may still want every branch in a history search.

A guest with the old citation should be able to find both corrections, open the original and see who recommends each one. The stranger should have gained nothing. If Alice returns, her choice can join the others. Nobody's phone should silently change its subscriptions.

A copy can pass every byte and parent check yet fail the destination's first write. Under a local CREATE requirement, a new keeper using the same salt creates a different subject. Changing only the subject changes a revision's ID and leaves its old parent in a different File. Restoring the old ledger, importing into a fresh Realm, and choosing a new editor are three different operations.

## Proposal

### What is the same?

| Question | Evidence that answers it | Common mistake |
|---|---|---|
| Same bytes? | Exact encoding, digest algorithm, digest and length, verified against the bytes | A matching filename or gateway |
| Same Record? | Format, exact Type and exact canonical body, with the native key recomputed | Same text under another Type |
| Same evolving object? | Object kind and exact founding key under the specified identity law | First publisher, title, address or latest head |
| Same line of work from edition B? | Same object and a verified path of exact revision parents back to B | A second parentless root using the same key |
| Same act? | Source, branch, publication and ordered leaf, Principal, action and exact target | Identical bytes reissued by another publisher |
| Whose choice? | Principal or group, purpose, subject, role, policy, head revision and decisive effect at a stated cut | Treating a child link or current vote count as adoption |
| Who can act now? | Fresh local authority for the entire proposed effect vector, including implicit effects | Authorship, possession of the archive, an old vote or the same address elsewhere |

A File is an evolving object with exact revisions. A Work can be an explicitly created project, or a cataloguer's assertion that independently identified editions belong together. Keep the latter as a sourced relationship. A collection has its own identity and exact snapshots. The owner of a listing controls that listing within its rules. No one owns all the histories that refer to an object.

Use **continuation of B** for a strict descendant under the same object law. Two children of B are competing branches. Either can be a valid continuation even when neither is recommended. A root with no path to B is another root. A **fork into a new object** has a different founding key and an explicit derivation link to the exact source edition. A missing parent gives unknown ancestry. It never turns a child into a root. A **successor** holds a particular mandate under an accepted rule. Content ancestry cannot appoint one.

### Compare before committing to a key

**Prefer an inert, typed founding Record for new public objects.** Its ordinary native Record ID is the object key. Keep the creator-and-salt declaration as the smallest serious Files alternative. Run both against the same protected editing and discovery tests before choosing lasting bytes. There is no requirement to migrate test data. Once durable, a key keeps its exact interpretation.

| Design | What a new library must supply | Consequence |
|---|---|---|
| Local CREATE only | The creating Principal must be locally available or already have created the subject | Simple local evidence. Blocks exact import into an empty destination without that Principal. |
| Public declaration of a subject | The complete Principal word and salt under one exact declaration Type | Preserves the existing subject formula. Requires separate recognition, subject lookup, target classification and history. A named Principal may never have acted. |
| Typed founding Record | The public definition and body, issued by anyone | Native T2 references and reverse lookup. No creator-shaped identity claim. Costs a Record and requires Files to accept an exact Record subject throughout. |
| First edition as object key | The first edition and every required dependency | Makes the root unique. Ties the identity to a specific first payload, makes an empty work or independent initial roots awkward and complicates direct subject references from the first edition. |
| New object with source link | New founding key, exact cited source and derivation evidence | Correct for an intentional split or incompatible conversion. Changes the object and cannot preserve a same-object parent link. |

#### Typed founding Record

Use a distinct, fixed, inert T2 definition per kind. In the comparison the only field is one fresh, nonzero public seed, T2 `08` ID32. Its entire body is 32 raw bytes. There is no length prefix or implied reference. Pin the exact founding definition bytes permanently. Even a relabelled definition gives different keys. Generate once and retain it before the first signature. A copied seed under that same law deliberately identifies the same object. Independent projects with identical contents use different seeds. A seed is public data and conveys no capability. Do not derive it from private material. The definition fixes what the seed means. Do not add the creator, venue, title, present policy, manager, compiler, or location.

Use [T2 framing](type-system.md#portable-bytes) directly. `object = H("efs/record/1", genesisType || K(genesisBody))`. No registration-order ID, preferred chain, alias table or duplicate object key. Reissuing the same founding Record is harmless. First admission says who supplied that copy here. Establish any claim of founding, publication or charter by a separate evidenced act, with a named source. This revisits [ObjectGenesis](core-architecture-candidate.md) while removing the [publisher charter prerequisite](hierarchical-files-and-folders.md) from the ability to continue public content.

Every revision's first field is a required direct Ref to the exact founding Type. Field 2 is an optional exact parent Ref. Field 3 carries the payload or a profile-defined descriptor. Install the exact law and its dependencies, then publish the founding Record and required revisions in parent order. Each is admitted only after its dependencies, including earlier leaves of the same atomic publication. Any issuer can restate them. A commitment to a large payload is separate from having its bytes.

**Preserve without adopting.** In the proposed profile a stranger may publish the founding Record, A and B into an empty destination with no local CREATE, folder, HEAD, vote, creator signature or other selection. Withdrawing all three issuances leaves the exact Records, edges and possibility of issuing children intact. Attach placement obligations to actual placement or selection effects. If a Files profile instead requires a terminal name for every revision, distinguish archive-only recovery from admitted Files use there. Test the two-effect release below against the same profile.

**Contract responsibility.** T2 alone checks the parent's Type. The active revision law must also compare the parent's object field with the child's at every admission. Apply this to raw writes, ordinary publication, repeat publication, reuse, relays, smart accounts and unselected Records. Distinguish exact structural validity from an installation that enforced this obligation. A full reader can recheck equality from the bodies. It cannot infer past execution from that equality. No alternate writer or indexing profile may skip a mandatory check.

The packet uses T2 Program 00 and a separate same-object predicate in the model. Claim enforcement only for an authenticated host profile that mandates this check. For a freely reusable common law I would compare a small declarative predicate, “the parent's field 1 equals my field 1”, against a retained mode 01 Rule that reads the prior Record. A new built-in requires a versioned grammar change. Mode 01 would need the exact artifact, installation and behavior with no reliance on creator, caller or mutable venue state. Static execution alone cannot prove that property. Changing the program changes the Type and every affected descendant key. Make that choice before lasting writes.

For Files the new profile must accept the exact founding Record as the folder target and HEAD subject. Enforce target kind and Type at every covered effect, require the chosen revision's object to equal the subject, retain exact name resolution, and check terminal obligations. A name points to an object. Pin a revision separately for an enduring citation. Resolve the exact Name from its literal bytes and role, preserving case. The hash of a length-prefixed Name body cannot replace the hash of the literal. Reserve the new semantics under an exact profile and disjoint position law from the first possible effect, including a first mask. Do not reinterpret existing open Files positions or assume today's Files readers understand Record subjects.

#### Subject declaration alternative

Retain `subject = H("efs/subject/1", principalWord || salt32)` from [Keys](https://github.com/efs-project/contracts-v2/blob/92adebed/src/lib/Keys.sol). Declare the two exact words in an inert Record. The subject remains the sole File key. The declaration's ID identifies evidence. Check framing, profile-specific validity and the derived subject. A contract Principal commits to its origin and address. Preserve the full word for derivation. To identify the contract also retain and verify the origin, address and applicable Principal rule. A File can be reproducible even when its account is unknown. Never strip to an address or recalculate against the destination.

Track four facts separately. Retain the raw publication, the earliest recognition under the applicable rule, the first qualifying declaration and an optional authenticated local CREATE. The first three may share one event. CREATE can precede or follow a declaration and remains independently available once to an eligible Principal. A stranger can neither consume that slot nor assign the creator a HEAD. A declaration supplies no authority, including if the named party never existed locally. Withdrawing the last declaration issuance removes its active support. Recognition of already admitted immutable facts survives.

Only recognize for the specified kind and operations. Do not silently authorize other subject uses, change generic target classification, acquire a name or allocate another person's first mask. Require a verified earlier recognition for the first root and any dependent subject use. Do not make a later name a prerequisite for an earlier immutable fact. Check named operations under their own exact terminal rule. A pre-activation inert publication is still inert at its historical cut. Only a later qualified reuse or separately authenticated recognition transition can introduce recognition then. Rebuilding an index alone cannot change admission. Keep the original first publication separately. Unknown support must never fall back to a weaker law.

A foreign contract named in a declaration might never be able to CREATE here. Keep the original full word as input even then. This option wins if the existing subject formula or an independent local CREATE slot matters enough to justify a second recognition path. It needs an automatic, replayable subject-to-revision lookup or a complete exact-Type scan. An opaque ID32 emits no reference. C1 and C2 require an earlier Record subject and a direct Ref to it. A ledger Subject or folder name hash cannot fill these roles. This alternative needs its own mandatory subject-aware Files law and reserved dispatch for every action. Substituting the declaration Record would silently change the coordinate. Use the exact nonzero salt required by T2 CREATE. The declaration Type alone cannot prove that an account exists.

### Continuing a cited branch

1. **Verify the citation.** At minimum retain a version, kind and exact revision key. A portable package adds the law, definition closure, original revision and parent bodies through the root, object preimage, dependency inventory, media and interpretation. Preserve the source-specific citation and occurrence separately. If all that survives is a bare key, search the explicitly selected sources for that key. Never guess a kind from the bytes alone.
2. **Import facts.** Recover and recheck the immutable closure. Use the destination's exact admission and capacity rules with its own issuer. Preserve original IDs, foreign evidence and local issuances independently. If the target lacks a required interpreter, prior dependency, history, budget or acceptance rule, keep the verified archive. Say which operation is unavailable. Never strip the parent, silently convert the body, or manufacture another Principal's local history. If needed offer an explicit, separately identified fork.
3. **Publish an edit.** Under North's authority, publish N with the exact object and parent B. South can publish S the same way. The two publishers need neither Alice's signature nor each other's permission. Another root R can coexist, but fails the test “continued B”. Reissuing N preserves its ID and creates a distinct occurrence. A no-change publication is not a new revision. Prove a relation's content, occurrence and current support separately.
4. **Choose.** A user or group may independently select B, N, S, a fork under its own key, or nothing. Store each recommendation in an explicitly scoped position. A group decision must name the exact group, policy, round, term, source, object, target, authority, expected prior head and resulting applied effect. A proposal, a successful vote, application and the current choice are different facts. Multiple communities operating through the same Principal need distinct protected roles or scopes. Two labels on the same binding share one head.
5. **Return.** If Alice later publishes or selects, retain it as her new act in that context. Recognition, return, a local CREATE and a new adoption do not move any other position. To change a subscription, require the reader's explicit policy. A move to a different Realm cannot be inferred from recency, popularity or temporary unavailability.

### Selecting an existing child safely

Separate the power to recommend any matching edition from a promise that every later edit extends the selected edition. The latter is stronger than same-object parentage. A valid sibling is still the wrong next change for a head that has already advanced.

- For the typed object use [C1 transition 00](type-system.md) for a recommendation with exact subject checks. Existing C1 transition 01 requires an absent parent on the first BIND. A new library cannot start 01 at B if B already has a parent. [C2](type-system.md#moving-a-work-and-checking-the-next-edit) requires an eligible local predecessor, same Principal and guarded transfer. A 00 recommendation, another group's choice and an imported foreign receipt are ineligible.
- An adopter willing to actually select A and then B can try guarded 01 BINDs in parent order under one rule if all prior Records, guards, credits, preserved values and limits allow it. The trial models both effects. In one atomic publication guard the unused position once and use provisional expected revisions 0 then 1. A is an authorized historical effect. Only B at revision 2 is visible as the resulting head. Two transactions could expose A. Never insert that intermediate effect on behalf of a reader who approved only B.
- **Proposed strict start.** Where needed, install a distinct versioned checked statement whose identity commits to the exact starting Record B, allowed target laws, object and parent selectors, preserved fields, role meaning and credit rule. Use a position distinct from ordinary 01 and C2. In the comparison the first effect must be an explicitly reviewed BIND to B from a truly unused position. Reject a first mask, release or alternate child. Require prior local acceptance of B under the exact law, declared subject equality, entry revision zero, guards and full authority. Waive only the parentless-first requirement. This promises prospective continuity from B. It proves nothing about earlier governance. The anchor participates in law identity and thus the role and position. Index that registration dependency separately from the value edges. Reject unknown law dispatch before allocating anything. No implicit compatibility with C2.
- Subsequent BIND must satisfy the unchanged 01 parent and preservation checks against the retained selection, including after mask or release. A guarded handoff between laws is a separate operation. A failed start or edit must leave old heads, revisions, support, postings and nonce unchanged. Recheck every intermediate effect and required terminal obligation on each enabled path. No fallback to open BIND and no automatic splitting of an indivisible edit plus selection.
- Name the exact prior issuance of that Record by the binding Principal at this source if credit is required. Resolve a same-publication selector to its earlier leaf. Check before BIND, at publication end when required, and at use for a current-support claim. A later withdrawal can end current support while leaving the historical choice intact. Another issuance of identical bytes cannot take its place, even from that same Principal. A mandate requiring continuous support needs explicit withdrawal rules.
- Before committing, verify both today's action and the intended next edit against the local byte, reference, work and fee limits. A valid import can be read-only here. Reject stale approvals after changes to applicable rules, heads or authority. A lost reply needs exact-attempt reconciliation before another write.

### Find both libraries from B

Use the [Discovery read protocol](discovery.md#read-protocol) for candidate enumeration. One signpost can cover several uses of a source edition within a single credit list. Expand every real position from the verified body, including repeats. Never count a directory entry as an endorsement.

The caller supplies B's exact citation and chosen sources, not a list of libraries. Define the requested answer first. “Descendants of B”, “everything filed under this object”, “who ever selected it”, “which choices stand” and “who supports it now” require different evidence.

1. For each source retain deployment, branch, authenticated block hash, activation, profile and generation, registration and admission frontiers. Pin the allowed revision laws and coverage recipe. A later keeper may supply matching bytes. It cannot move the source cut, fill a missing historical decision or extend an old proof. Never combine clocks into a global latest.
2. Resolve B and its object. To find unfamiliar relationships enumerate covered incoming G1 occurrences before filtering by known meanings. Keep unmatched evidence separate and mark broad semantic discovery incomplete. Starting at B, enumerate incoming **parent** occurrences across all eligible exact revision Types. Check Type, active variant, field path, ordinal, target, same object and exact body. Expand from each verified child, preserving divergent children and all distinct source occurrences. Alternatively scan every exact inventory and project from bodies. For cross-source walks, search every newly discovered key on every chosen source. Use a visited set and bounded continuation. A reference in a quotation or catalog entry is not a parent.
3. For “all histories”, separately enumerate direct object references or a declared subject recipe, including unrelated roots. Pin the member discovery evidence, retired definitions, source order, exact inventory, supported mappings and known gaps. Unknown future relation kinds are outside an explicitly narrow answer. Report unsupported coverage for a broader one.
4. For author or endorsement answers, replay eligible issuance and choice effects from origin or a verified complete checkpoint with a gap-free tail. Derive unknown selectors from that scope. Verify the decisive heads, masks, releases and named withdrawals independently. Point reads of known actors cannot prove nobody else acted. Index each distinct Record once. Retain every issuance and every repeated occurrence in its value. Preserve the version-specific recipe for reconstructing the ledger's effect commitment separately from index hits.
5. Resume with the full source basis, filter and policy, queue, unread rows, record and inner occurrence position. Advance verified coverage only at proved boundaries. Close each source at the original hash. Discard uncommitted answers and dependent conclusions from a failed close. A known hit can survive partial coverage elsewhere. Compare the supplied inventory with authenticated counts and ordered effects. Missing even one admitted body can hide a child. Select by source plus complete position and Principal. Never display a retained target on MASKED or RELEASED. A missing head response differs from a proved UNSET. Return an empty answer only for an exhausted, supported, verified scope. Distinguish a known absence from an unavailable source, missing body or denied operation.

Show “North continued B”, “South continued B” and “Alice's selection unknown” together if that is what the evidence supports. Each community has its own branch, and a reader may independently choose to follow neither.

### Succession of authority

**Keymaster's rule.** The person coming back must meet the rule for the exact Principal and action here, now. Keep the source creator, publisher of each revision, selector, controller, agent and editor separate. Equal Principal bytes on two ledgers do not carry authority. Even identical contract addresses and runtime can have different owners. A contract's authority depends on its historical account policy and the execution route that authorized this effect.

| Evidence available | Safe statement |
|---|---|
| Bytes, identity and parent closure only | “This continues B.” Original publisher, original choice and controller unknown. |
| Authenticated source S through H | “Issued or selected at S through H” for each proven act. No claim about later powers. |
| Source evidence arrives later | Attach it to its own occurrence. Keep earlier local acts, timestamps and uncertainty at earlier reads. |
| S retired A and installed B, destination has no stop for A | A might still act locally. Show the exact local Principal, source retirement and source cut separately. Do not say “Alice returned”. |
| Destination applied a stop | Refuse every new route for the stopped authority, including unused CREATE and queued requests. Preserve an exact historical receipt for an already applied attempt. Allow only the separately authorized recovery path. |
| Equal endpoint managers but an intermediate change missing | Preserve independent earlier credit and any self-contained decision. Continuity across the gap remains unknown. |

For every control transition retain the predecessor, authorizing rule and configuration, scope, grant disposition, term, acceptance where required, ordered effect and effective point. Today's B could have been installed under v1 or only after v2. The latter cannot prove permission under v1. Recheck the rule at use. No succession by inactivity, lost quorum, roster copying or possession of a backup.

Store authority and activation history independently of the publication count. Rules or controllers can change twice without a new post. Test A → B → A with a stale request from the first A. The last A does not revive old approvals. Verify an exact past retry against its original effect before applying current checks to new acts. A valid decision receipt can survive loss of some replay inputs. Explain exactly which result rests on trusted testimony, which was independently replayed and where a gap remains. Distinguish B acting under a verified mandate for A from B acting personally.

An instruction from S can influence a destination only under rules it accepted, sufficient evidence for that instruction and a separate local act. For a revocable mandate, the last known grant alone cannot establish freshness. Prefer independent adoption where that proof is unavailable. Require authorization under the predecessor's effective rule and successor acceptance for the named scope and term. A previously authorized recovery quorum may act without the outgoing key. A stop alone appoints nobody. For an exclusive mandate identify the authoritative branch, predecessor revision, scope, exact term, successor, effective boundary and old powers that cease. Consume the transition once against that state. Incompatible decisions on unresolved branches are a conflict. A missing transition leaves continuity unknown. Do not transfer votes, memberships, personal access or other mandates with the content. See [byline and controller](byline-and-controller.md) and [community publishers](community-publishers.md).

### The family tree of a story

Keep two views of the same evidence. **Revision history** follows validated parent edges. **Cultural history** adds remixes, translations, disputed sources, parodies and curatorial groupings. A tree is useful for display. The underlying graph permits several sources, shared ancestors, late discoveries and contradictory interpretations.

| Example | Record and evidence to keep | What a reader can say |
|---|---|---|
| North N and South S edit B | Exact children under File X, with separate local issuances and separate selections | Both continue B. They can belong to Work W. Either library can prefer either branch. |
| A translation or format conversion F | Root of File Y and explicit link to B. Catalogue entries for F under W and another Work W2. | A different File. One catalogue groups it with the original, another splits it. An attribution belongs to its issuer. |
| An artist turns the two changes into a meme M | New File and root. In the trial a catalogue groups it under W2. The artist's exact release pairs M with ordered credits [N, S]. | Two credited sources, no revision parent. A credit does not mean the source endorsed the meme. |
| A researcher sees F's influence on M | Independently issued claim G points to F and M with a reason. T disputes G. Retain both speakers and acts. | “North proposes F as an influence. South disagrees.” Withdrawing G ends support for that issuance. It does not amend M, erase T or settle the question. |

**Save the artist's own words when issued.** Keep credit for the original work as well as the byline on each edit. An origin citation can carry an exact edition, source, branch and issuance, a precise credit statement, roles, the evidence for who made it, the relevant original release and any supporting material. “Publisher P credited Alice as author”, “Alice issued it”, and “this is the earliest copy in these sources” are independent claims. Where the same words come from several people or the creator is unknown, show those alternatives. Never substitute the first uploader or the surviving chain for the author.

A minimal release profile in the comparison requires one authenticated publisher, exactly two ordered effects `PUBLISH output, PUBLISH credits(output, sources[])`, at a pinned publication under that profile. Cite that **occurrence**, including the exact ordered credit Record. Verify the actor and authority for both, role, order and completeness of the publication. This establishes the publisher's credits. Attribute them to the artist only with independent evidence of the artist's role and assent. A distributor might be able to publish the image without speaking for its creator. The output ID alone identifies no preferred credits. A second issue can carry different credits. A faithful copy of the same pair by another publisher cannot revive support for a withdrawn credit issuance. A bare upload makes no such promise. This avoids a circular commitment between the output and its credits. If an application promises that *every copy of this exact edition* carries those credits, commit to a source list inside the edition instead. Where publication grouping is unavailable, preserve a separately authenticated statement over output and ordered sources. Date and attribute it separately.

Use exact, role-bearing links where supported. For each source preserve its position, object, exact rendition, relevant passage, frame or region and the decoding profile where material. Retain repeats. If citing a particular person's act, also bind the exact source occurrence. The small trial lists editions only. A URL, a screenshot or a remembered oral source can still be cited as testimony with speaker, evidence and uncertainty. Keep unresolved leads discoverable as leads. Do not mint a verified parent from resemblance. A counterclaim against one person's assertion must name its issuance. The trial's disagreement addresses the proposition itself.

**Trace from either end.** From M find credit Records whose output is M. From N or S find credits listing that exact edition. Retain each list position. Identify a specific publication of N or S only when the credit binds that issuance. In either direction open the entire relation, check field roles, find each qualifying release and display publisher, ordered sources, historical status and current support separately. From F or M find G, then incoming replies to G. From T open G and both endpoints. Enumerate competing catalogue assertions the same way. Traverse with visited keys per relation, direction and source cut. Preserve distinct path occurrences and stop visibly at an unfinished frontier. A later researcher can add a link long after both artists disappear. A reader may hide disputed links or follow a trusted catalogue without changing the evidence or inheriting its policies.

Test a distributor who credits N alone in a separate release of M. From S, show only the release crediting S. From N, show both and identify who said what. Do not infer that the distributor spoke for the artist. A richer example puts two origin claims on the same image region. One points to Alice's 2012 upload, another to Jo's 2009 print. Store the claimed date separately from when the claim was made. Open the competing claim through that region from either candidate. Losing the print leaves one evidence gap. It cannot prove that Alice created the image.

If M's release is missing but N and S survive, keep their history. If the credit Record survives without its publication, show the named sources and withhold the artist attribution. If the publication is known but one source body is lost, show its exact citation with that dependency unresolved. An unavailable reply source means “disputes incompletely searched”. Dissent is neither a negative vote on admissibility nor proof of falsehood.

### Beyond a single File

- **Collections.** Freeze an ordered snapshot of exact members, including repetitions. [A, B, A] and [A, A, B] have the same membership counts and different meanings. Cite a particular placement by snapshot, field path and item index. Global reference ordinal changes when a parent is present. Either A could have moved. To follow it require a unique collection-scoped entry key or authenticated explicit predecessor. Retire a deleted key. Reinsertion starts a new entry unless an explicit restoration is proved. Without that evidence keep the note on its original placement. A saved search or mutable subscription is a recipe. Preserve the resulting inventory, order, scope and gaps if the promise is an exact gift.
- **Large collections.** In the comparison 126 exact references fit a 4,066-byte first snapshot but a parent makes the next one 4,098 bytes. Test immutable ordered segments with exact counts and a versioned root before adopting a layout. Keep page size independent. Withhold a middle segment and preserve known positions without renumbering or declaring absence. A foreign citation differs from a locally checked Ref. Declare which kinds the list can admit and index.
- **Books and translations.** Two catalogues may disagree about whether editions belong to one Work. A passage citation retains its exact edition, selector, interpretation and language. A translation can have an independent identity and an exact derivation link. Grouping cannot retarget citations. See [the last shelf](../../Reviews/2026-12-31-the-last-shelf.md).
- **Splits and merges.** Losing quorum can leave two valid content branches without an authorized successor group. A single-parent edit citing another branch as a source is not a checked two-parent merge. Require a separate law for multi-parent ancestry, carrying every parent in a declared order or canonical set, same-object checks and explicit conflict resolution. Distinct objects use derivation links. Merging content transfers no mandates.
- **External data.** A manifest proves only its precise scope. Carry reusable verified bytes, original endorsement and later hosting separately. Renew only the intended public package. No hidden material, access grant or list of withheld siblings is required for a public continuation. See [Continuity](continuity.md).

### Replacing our implementation

Under the old profile, preserve existing reader and writer decisions including refusal. Do not promote old generic publications into protected acts or silently downgrade new law requirements. A later edition Type can admit the old parent by explicitly including that exact Type alongside SELF. The packet uses that bridge for V. A reverse search limited to the old Type can finish within that scope. A broader search with the new Type unsupported stays partial. Accepting a parent is separate from a protected position allowing the new target.

An independent reader must be able to implement three operations from published bytes. `open(citation, evidence)` returns the exact object, edition, verified dependencies and gaps. `trace(citation, sources, policy, cuts)` adds scoped descendants, occurrences, choices and coverage. `planContinuation(parent, edit, localContext)` returns a draft and separately qualified local actions, prerequisites and refusal reasons. These are design interfaces. They do not send or sign.

Retain original key and field grammars, test vectors, decoding and dependency rules, effect and application semantics, law and activation history, source identification, authority evidence and historical verification parameters. Preserve unknown fields as exact bytes. An implementation that cannot reproduce their meaning may display a safe known projection and must decline a destructive edit. Build new indexes or proof packaging without changing citations. Renew evidence before old verification becomes unreliable. A later endorsement alone cannot recover missing original assurance.

A replacement can keep old identities by implementing the original laws and verifying their keys directly. A new algorithm gets a new version. Bind any equivalence claim to the exact old and new objects, method and evidence. Do not rewrite the original citation or assume all apps must migrate. If assumptions fail, retain recoverable bytes with a reduced assurance label. No identifier promises storage, continuing authorization or universal execution.

### Which facts cannot wait?

| Last reliable moment | Retain then | Can be supplied later |
|---|---|---|
| Before publishing a key | Exact identity law, definition bytes, seed or full Principal word and salt, format and public preimages | New lookup routes, independent copies and indexes |
| When issuing a revision | Exact subject, parent, payload commitments, interpretation, applicable enforcement and release credits. Record the authenticated speaker and scope of each claim. | Additional testimony, translations, disputes and new evidence clearly dated as such |
| When choosing or transferring a mandate | Prior state, complete application and authority evidence, order, acceptance and effective boundary. Preserve intervening changes even without posts. | New adoptions or a fresh mandate from a still-authorized party |
| Before a source or verification method disappears | Independent evidence, checkpoints and renewal chain covering the exact old citation and supporting facts | New storage or interpretation of the recovered evidence within its original limits |

A declaration can be supplied late **if** someone still has its complete preimage. A new publisher might recover a lost edition from any matching copy. Neither achievement proves that the originator chose that branch. The [Continuity retention table](continuity.md#what-to-retain-by-when-and-by-whom) assigns keeper responsibilities.

### What we borrowed

- [Radicle peer namespaces](https://radicle.dev/guides/protocol) allow several maintainers' histories to coexist in one project. Keep choices separate even when a community recommends a particular branch. [Git's expected old reference](https://git-scm.com/docs/git-update-ref) is a useful minimum for edits. Also guard the revision here, since A → B → A can leave an old value looking current.
- [Software Heritage's qualified identifiers](https://www.swhid.org/specification/v1.2/6.Qualified_identifiers/) show why a portable identifier needs optional context such as a path and anchor. Preserve the precise occurrence when the claim is about use or credit. Context needs evidence of its own.
- [W3C PROV-O](https://www.w3.org/TR/prov-o/#wasRevisionOf) distinguishes revision, quotation, attribution and influence. Keep the specific relation and its speaker. [Web Annotation](https://www.w3.org/TR/annotation-model/#specific-resources) provides a way to describe a region of an image or passage of text. Pin the exact source and interpretation before trying to move an annotation.

## Open questions

- [ ] Compare typed founding Records against subject declarations for the first lasting Files law. Include earliest usable admission, neutral enforcement, discovery, full write and rebuild costs, and how a contract Principal can return. No selection of permanent bytes here.
- [ ] Does the first product need a protected prospective start, or can it explicitly offer a recommendation and an independently checked edit? Keep stronger claims disabled until executable evidence.
- [ ] Which exact proof and support rules can a new Realm or group accept for external succession? Default to independent adoption.

## Pre-promotion checklist

- [ ] All open questions resolved or explicitly deferred
- [ ] Target repositories confirmed
- [ ] Dependency chain accepted or landed
- [ ] No open reviewer comments
- [ ] Review and integration evidence checked by the responsible teams

## Implementation notes

Architect owns the integrated comparison and [freeze register](freeze-register.md), including A4, A6 and A9. Keep the [rehearsal](../../Reviews/2026-12-31-foundations-rehearsal.md) on one matched build. The design is under review. No protocol, rollout or format approval follows.

[Contracts #30](https://github.com/efs-project/contracts-v2/issues/30), [#31](https://github.com/efs-project/contracts-v2/issues/31) and [#29](https://github.com/efs-project/contracts-v2/issues/29) cover related Type, discovery and attribution work. [SDK #95](https://github.com/efs-project/sdk-v2/issues/95), [#94](https://github.com/efs-project/sdk-v2/issues/94), [#69](https://github.com/efs-project/sdk-v2/issues/69) and [#71](https://github.com/efs-project/sdk-v2/issues/71) cover related reads and preservation. These links do not imply implementation or approval.
