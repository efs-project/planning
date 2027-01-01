# Continuity · can the next reader keep editing?

**Status:** review
**Target repos:** planning, contracts-v2, sdk-v2, client-v2
**Depends on:** [[owner-rulings]], [[type-system]], [[byline-and-controller]], [[community-publishers]], [[links-names-and-reference-profiles]], [[freeze-register]]
**Supersedes:** —
**Reviewers:** Architect owns integration. Keymaster, Privacy Protector, Onchain Querying and SDK PM supplied checks for this draft. Independent recovery remains open.
**Last touched:** 2026-12-31 · @librarian

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2 #topic/continuity

**Save the exact edition, the evidence for what people did with it, and enough information to make the next edit.** Those have different keepers and lifetimes. Start with existing Records, typed references, Files, ordered admissions and portable copies. This design proposes no new registry, universal archive transaction, mandatory service or home chain.

[Independent reviews and changes](../../Reviews/2026-12-31-continuity/REVIEW.md) · [Run the guide comparison](../../Reviews/2026-12-31-continuity/README.md) · [January rehearsal](../../Reviews/2026-12-31-foundations-rehearsal.md) · [Live decisions](freeze-register.md)

## A test in 2127

Alice's Chicago guide uses `map.svg` twice. Edition A shows East. B uses exactly the same words and filename, but the diagram now shows West. The club chose A, the council B. The original host, app, index service and SDK have gone. A later keeper has the old picture. A new editor wants to publish C.

The reader should be able to say “The club chose A. Its map was used twice. I recovered those exact bytes from a later copy. I can verify Alice's publication. I still need current permission to edit.” If the diagram is missing, show which diagram to look for. If its historical binding is missing, say the club's diagram is unknown. Never fetch today's `map.svg` and silently call the page complete.

**The test for a permanent decision.** Construct two legitimate pasts that need different answers. Remove the proposed fact. If the surviving evidence is identical, no later index, adapter or attestation can decide which past happened. Establish that fact at the last moment somebody can attest to it, or narrow the promise before taking the write.

Assume a queryable source as directed in [owner rulings](owner-rulings.md). Still test pruned logs, changing layouts, unavailable services, missing external bytes and independent startup. A saved copy can answer historical questions offline. Current authority requires an authoritative current read. The reset keeps full state-readable Record bodies, automatic public queries and bounded contract reads. A destination Realm has its own history. No new chain-death gate.

## Start with what the reader actually has

| Starting point | First trustworthy step | What remains conditional |
| --- | --- | --- |
| Only an address | Ask which network, deployment and branch. Obtain a verifiable bootstrap for that source. Resolve the account or Principal **in that scope**, then enumerate its authorized authored history through a fixed checkpoint. | Without a source, show candidates or a missing source. A device address may never have been the credited Principal. Same address elsewhere, a current profile or one surviving post cannot establish a complete byline. |
| Exact citation | Determine object kind, key and interpretation profile. For claims about an occurrence require the source and exact occurrence coordinate too. Open the immutable body and definition from any permitted store, verify, then follow exact dependencies. | A bare content key has no universal locator, choice or author. A link to a moving name needs its resolver, policy and historical selection evidence. A known key with no source or copy remains identified and unavailable. |
| Saved archive | Read a small plain-language description, verify the delivery inventory, reconstruct the cited objects and inspect evidence against trust inputs obtained independently of that copy. | A complete delivery may omit something the edition requires. A package containing its own keys cannot confer trust in them. An old complete archive says nothing about intervening changes. |

A deployment bootstrap needs a way to find the source without the original website, identify the ledger and origin, verify the relevant chain and branch checkpoint under an explicit trust basis, recover registration and execution history and resolve the original format. Publish the specification and worked byte examples in independently retrievable form. A source chosen by a reader can serve this role. An absolute path on the publisher's computer cannot.

Use [existing reference profiles](links-names-and-reference-profiles.md). An edition citation survives renaming and evidence renewal. Keep occurrence evidence attached separately. An authenticated occurrence identifies the deployment, branch, publication and ordered leaf or admission and ties them to the exact object. Include the observed checkpoint and its finality basis. If two occurrences share a Record, preserve both. Do not allocate a replacement content ID for every future proof format.

## What to retain, by when and by whom

A requirement below is scoped to the claim being made. A fact is recoverable when retained directly or deterministically reconstructible from other authenticated, available inputs. A digest can identify a missing input without reconstructing it.

| Last reliable moment | What must be fixed | Primary keeper and handoff |
| --- | --- | --- |
| Before signing or approving | Intended Principal and exact role, source and domain, request and ordered actions, subject, version, guard, scope, terms, nonce and expiry where applicable. Preserve exact reviewed bytes and necessary account or witness context. Separate approval of a Type from permission to install or publish. | Publisher retains the original authorized material and reconciliation handle appropriate to the promised evidence. Give the verifier a scoped proof. No reusable credential, secret or private wallet inventory in a reading copy. |
| Registration and each activation | Exact D, referenced definitions including unchosen alternatives, Rule and statement bytes, grammar, constraints, meaning, units, order, native keys and registration ordinal. Bind effective implementation, dependencies, configuration, initialization, dispatch, environment and change boundaries. Preserve declaration and endorsement separately if claimed. | Ledger retains readable law, binding, execution and replay facts. Publisher saves the declaration and consent evidence. Independent copies include actual preimages, interpretation rules and tested examples. An installer does not acquire ownership. |
| Original publication | Full body and edition, exact asset inventory, ordered occurrences, principal, issuance, authority verdict, provisional and terminal effects, execution in force and acceptance at that source. External assets need exact representation, length and content commitment. | Ledger exposes bounded body, metadata, history and complete required discovery routes. Publisher retains original inputs, evidence and actual deliverable. Arrange independent acquisition while all parts are available. Confirm the receiving copy by reopening it. A receipt is insufficient evidence of continued hosting. |
| Community application | Group, source, subject, position, exact edition and inventory, policy, round, qualifying inputs at application, consumed decision, prior and resulting head, revision and ordered application effects. | Group and ledger must bind the decision to what took effect then. Save independent evidence for the reason. A guest's Lens, today's tally or a later club statement cannot supply a missing historical vote. |
| New location, move, withdrawal or controller change | New actor, exact object or issuance, operation, source, effective order and receipt. Preserve old claims and branch boundaries. A location is a declaration with its own history. | Ledger retains each effect and registration needed for replay. Keeper retains exact bytes and evidence of the copy. Reader separately records where and when it worked. A carrier does not inherit authorship or selection. |
| Before evidence becomes insufficient | Verify original material, authority then in force, receipt, trust basis and earlier evidence while still checkable. Cover originals and earlier proofs under the applicable renewal policy. Retain independent evidence of scope and time. | Named custodians obtain, monitor and renew evidence. Reader retains an independently sourced checkpoint or how to verify it. Record missing material immediately. A new signature today cannot create a missing signature yesterday. |
| Before a new edit | Reopen the exact base and the current selected branch, authority, head and execution at one fresh cut. Review and guard the actual effects. | New editor keeps the base, local changes and result separately. Ledger validates the new publication. Group adoption, if desired, happens under its own policy. |

**Storage boundary.** Keep the original Record bodies, verifiable prior references, registration and effect order, authority outcomes and necessary rebuild inputs accessible to the protocol. A mandatory contract decision cannot depend on a publisher's laptop, an off-chain export or an unbounded event scan. Price bounded access before choosing a layout. Raw external file payloads, original rendering dependencies, supplemental witnesses and delivery copies can live elsewhere with named responsibility. If an indispensable input survives only in transient transaction data, capture and authenticate it before pruning or decline that historical claim. A pointer must lead to retained evidence.

## Read the edition without its application

1. Verify the native [Type and Record keys](type-system.md#portable-bytes). Save the language description alongside any executable code. Start with ordinary binary files, a programming language and the named standard algorithms. Retain strict byte order, field and variant meaning, units, clocks, cardinality, representation and test vectors. Use a safe text or metadata view for unsupported content.
2. Reconstruct **two dependency sets**. Installation needs the complete definition closure. Reading this value needs the selected fields and actual targets, with role, path, variant and ordinal, including duplicates. One missing dormant definition can block reinstallation without hiding the legible text. Every required dependency gets an explicit result. Stop cycles by exact key while preserving every occurrence.
3. Bind the guide revision to an exact inventory directly or through an immutable typed attachment selected with it. Bind the reading rules to the exact edition and actor at the point of approval. Associate every actual use with its role or path, ordered occurrence, media interpretation, exact dependency and resolution rules. A self-contained object can embed the bytes. A shared descriptor can fix them by representation, digest algorithm, digest and length. Record intentional live references as live. Preserve a frozen rendering separately when historical display matters.
4. Treat a shared dictionary as another dependency. A keeper may deduplicate by exact key and repackage, but an export sold as self-contained must include the entire promised closure or name the gaps. In the [local comparison](../../Reviews/2026-12-31-continuity/README.md#what-ran), the short form needed four definitions elsewhere. Removing a definition left the edition key intact and stopped full interpretation.
5. For a program-dependent claim distinguish structural validity, dependency checks, the historical enforcement verdict and independent re-execution. Reproduction may require the original VM rules, code, state witnesses, call order and environment. A later matching implementation or code hash alone cannot show the earlier check ran.

**Two inventory entries do not prove two uses.** In the [independent read](../../Reviews/2026-12-31-continuity/REVIEW.md#the-blind-read), a reader recovered the correct East diagram and two typed references without knowing whether either linked a particular line. Keep a versioned grammar for references in the body or encode each use directly as typed content. For text, fix literal versus active syntax, normalization, base, order, duplicate handling, coverage and matching. Verify the use against both the content and the chosen inventory. With only the inventory, report two declared entries and leave actual use unresolved. Unrecognized syntax remains unsupported. A new reader may preserve the exact text without executing it.

**Compare shared publication evidence separately.** An extracted leaf must still resolve to its exact publication, position, ordered effects, authorized Principal and historical verdict. If multiple leaves share immutable context, retain its complete preimage and the authenticated join to each leaf. Withhold the affected credit on a missing join unless another independent proof covers it. Measure single-leaf delivery and loss alongside bulk storage in the [Record and shared-context comparison](owner-decision-inbox.md#v2-e3--record-and-shared-context-bakeoff). Shared Type definitions solve a different problem.

An inventory bound **at adoption** can explain what the club selected even if Alice's original publication left a live reference. It cannot retroactively prove Alice chose those exact bytes. Preserve which actor bound which inventory and when.

## Recover a diagram and discover a new relation

Use separate checkpoints for the question asked. Never replace an earlier checkpoint with the latest one during paging.

- **At adoption H**, recover the exact group effect and its inventory. Check the group Principal separately from the payer. Verify the [application evidence](community-publishers.md) for the stated reason. Missing voting evidence can leave an authenticated choice intact. Choosing A alone says nothing about whether the club endorsed a particular issuance. If its decision requires Alice’s issuance, retain the exact selector, resolved occurrence and its eligibility at application. A later withdrawal can end support without erasing the choice.
- **At retrieval J**, use the adopted descriptor to find eligible later declarations. Verify origin, branch, checkpoint hash, generation, exact recipe, registration coverage and complete ordered history or a verified prefix and gap-free tail. Bind each digest lookup to the expected algorithm, descriptor Types and fields, including external representations. A complete list for one Type is insufficient when another valid Type can declare a location.
- **For an unfamiliar relation**, start at A and recover the general incoming candidate list or replay the covered universe. Expand each exact source Record under its own retained law. Keep occurrence order and repetitions. A caption added years later is discoverable without first naming its author or Type. Opaque digest bytes have no generic Ref edge. A Files digest lookup and a typed incoming-reference query answer different questions.
- **For present support**, join each named issuance, reuse, withdrawal and selection independently at the requested cut. Distinguish the first publisher from other issuers of the same descriptor. For current editing obtain a fresh basis. Revalidate any source-relative claim after a branch change.

Enumerate the raw list before sorting, deduplication or display filtering. Pin source, recipe, parameters, order, authenticated count and cursor. Resume at the first unconsumed ordinal, including within an occurrence list. Keep verified hits when an unrelated page fails. A changed basis invalidates dependent progress. Report gaps and the earliest safe retry. Keep separately scoped searches on separate deployments.

| Evidence | Honest answer |
| --- | --- |
| First and last 16 of 33 skip the only usable entry | Partial. No conclusion of absence. |
| A matching copy at ordinal 17 before the last page | These bytes verified. Enumeration still incomplete. |
| Every eligible row examined, carriers missing or mismatched | Declared locations found. Bytes unavailable from the attempted set. Preserve mismatches. |
| Verified complete scope with zero declarations | No declaration in that scope at J. Other sources remain open. |
| Missing inventory link or rule | The guide choice can survive. Which diagram it requires remains unresolved. |

The ordinal belongs to an entry. It gives no count of independent keepers. A protocol lookup must not automatically contact every remote endpoint. Report skipped sources under the reader's access policy.

## What a large external File must bind

**Recommendation for A3, A6 and A9.** Every durable external revision should bind its exact whole representation, algorithm, total length, digest and descriptor interpretation. Require an additional publisher-authenticated range commitment before the publisher disappears **only if the product promises a future reader publisher-verifiable partial reads without obtaining the whole**. Do not require a new Files format just to add an accelerator.

Try a signed or accepted companion Record referring to the exact already determined revision and descriptor, with manifest profile, ordered boundaries, digest suite, chunk commitments or authenticated root, and retrieval of the manifest or proofs. Bind the companion and revision in the same reviewed publication or application evidence if that simultaneous claim matters. Avoid a circular dependency between the edition and its own digest. Make the relation discoverable and test refusal of substitute profiles. Where several companions qualify, pin the one used and its authority. Retain playback initialization and seek tables if promised.

**Keep the original endorsement small.** Pre-stage bulky lists or tree data, then authenticate the exact revision, descriptor and range commitment together. Bind source, Principal, issuance, companion effect and relative order. Distinguish a later action by the same Principal from the original pair and from another publication of identical content. If the companion is unavailable, report missing range evidence even when the requested bytes arrived. Offer whole-file verification only within the reader’s budget, returning the requested bytes from that verified pass. The [flat-list control](../../Reviews/2026-12-31-continuity/REVIEW.md#the-large-file) exceeds the trial publication budget for a 512 MiB file. That example sets no permanent file limit.

- An exact original pin and reproducible encoding let a later keeper regenerate a lost list from the whole file. The pin alone cannot supply missing proofs.
- A whole-only original lets a keeper build a list later. A reader with all bytes can independently establish agreement. A partial reader relying on the keeper's list must identify that basis. No original range endorsement follows.
- A matching range establishes only those bytes under that selected commitment. An inconsistent list can pass its own range test and disagree with the whole. Check full ordered reassembly before promoting to whole-verified. A filename alone chooses neither candidate.

[Companion control](../../Reviews/2026-12-31-continuity/media.py) · [Media design](../media-library/video-and-watch-links.md#large-files-prove-which-bytes-the-player-got) · [SDK #73](https://github.com/efs-project/sdk-v2/issues/73). Flat lists versus trees, independent readers and network costs remain engineering comparisons.

## Credit, renewal and continued editing

**Which authority actually covered this action?** Pair the exact authenticated effect with the [route in force](../../Reviews/2026-12-31-identity-build/ROUTE.md), including the principal, source, request, capability, admitted effects, rule and verdict. Keep a pre-enrollment native publication distinguishable. Missing route evidence can leave a trusted receipt crediting Alice. A missing controller transition can leave both that receipt and the local verdict intact while withholding continuity. A contradicted order requires explicit conflict. A later owner, keeper or payer cannot fill that gap. Do not infer a human author, copyright or present rights from a publishing account.

Check the same Principal across request, admitted occurrence, verdict and authority state. A signed report of acceptance can survive without evidence that this authority applied at that instant. For the stronger claim, require an authenticated state at that occurrence or sufficient ordered transitions to derive it. Preserve any conflicting chronology. Separate a venue assertion from independently replayed enforcement. A reader must be able to verify this narrow claim without importing unrelated later activity.

**Renew while evidence is usable.** Carry a tagged, length-checked proof format outside the original EFS keys. Identify the exact claim, original preimages, relevant closure, source and authority proof, verifier policy, authenticated time or ordering, prior evidence and independent anchor. Verify and retain the old evidence before the earliest relevant trust cutoff. Use the renewal method appropriate to what is changing. Redo the object check when the underlying data commitment changes. A digest of only the old ID cannot attest to missing bytes. Unknown algorithms, wrong widths, incorrect branches and unmatched suffixes stay unsupported or mismatched. Never reinterpret a wider proof as a block hash. See [SDK #71](https://github.com/efs-project/sdk-v2/issues/71) and [RFC 4998 sections 2 and 5](https://www.rfc-editor.org/rfc/rfc4998.html#section-5).

Specify which exact bytes the renewal covers. Keep signed bytes intact. Give reconstructed tuples an explicit version, field order and encoding independent of outer archive paths or container order. A transport repack should preserve a content claim. If the original package itself matters, authenticate those package bytes separately. Check the joins before accepting the claim even when all evidence digests match. Exercise a compact transfer of A alone with the old storage names removed and B unavailable.

**How an archive gets renewed.** For a dated edition, record its verification date, next review, earliest known trust or storage deadline, responsible keeper and named fallback. Reopen from a separately administered copy at transfer, before replacing the last reader or custodian and with enough time before that deadline for another party to repair or contest the result. On a missed deadline, preserve the best evidence still verifiable and scope every newer statement to its own time. Exercise a complete loss of the first operator. A successful test on a drive next to the original is insufficient. Revisit the assumed reader's skills, media formats and recovery costs regularly.

**Protect the original while circulating the edition.** A public excerpt should stand on its own. Construct the permitted export from the selected items. Inspect the whole delivery and renewal, including filenames, manifests, prior proofs, lookup references, fetches and metadata. No required private original, fingerprint, private parent catalogue, device roster or ability to act. A public dependency can still reveal a link. Keep any private provenance separately under its own policy. Apply [Privacy Protector's whole-handoff check](../../Privacy/checks/heir.md) at acquisition and again on renewal.

**Make C.** Recover A and B independently of the current choice. Show any conflicts and the proposed changes. Check the actual authorized editor and the selected Work, current parent, rule, revision, retained fields and fees. Guard source, authorized Principal, exact statement law and binding, head state, admission, revision, selected and retained target and both publication and selection effects. A released position can retain B. Require deliberate, authorized restoration against its new revision and retained parent. Do not silently replace a release. Preserving B’s inventory for one text correction belongs to that intent. A permanent equality requirement would have ruled out the diagram change from A to B. An atomic publication must reject the wrong parent, stale revision or missing authority without changing the previous choice. Changing a rule may require the [guarded transfer and next-edit comparison](type-system.md#moving-a-work-and-checking-the-next-edit). A successful transfer cannot guarantee a later write. If authority is unavailable, offer a draft or independently attributed fork under a new permission. Leave A, B and both groups' choices intact.

## What can wait

Additional carriers, mirrors, derived indexes, translations, better interfaces, new proofs over still-available originals, new reader implementations and format conversions can arrive later. Preserve original bytes and event provenance alongside conversions. A later party can approve its own interpretation. Missing original consent, undisclosed context, vanished sole copies, unrecorded historical targets and a missed renewal deadline cannot be recreated by that approval.

Follow the [earlier preservation study](../../Reviews/2026-12-31-forever-library/preservation.md). Use a manifest to check a delivery, versioned paths to manage storage and a separate history of preservation actions. These solve different parts of the problem. [BagIt section 2](https://www.rfc-editor.org/rfc/rfc8493.html#section-2) · [OCFL 1.1 section 3.5](https://ocfl.io/1.1/spec/)

## Implementation notes

1. **Before signing, registration or the first lasting revision.** Architect and Keymaster pin the byline, effective order, installation, endorsement, acceptance and replay witness. Librarian and Media PM compare whole-only and publisher-range promises. SDK PM proves a round trip with old citations. Privacy Protector checks what leaves the device. [A1–6](freeze-register.md) · [contracts #29](https://github.com/efs-project/contracts-v2/issues/29) · [#30](https://github.com/efs-project/contracts-v2/issues/30) · [SDK #71](https://github.com/efs-project/sdk-v2/issues/71).
2. **Before the first indexed, selected or upgrade-dependent write.** Architect and Onchain Querying check exact recipes and independent replay through a changed execution. Compare the club effect, original head, late location and novel caption with an entire recipe omitted. Rebuild on an independent reader with no private inputs. [A7–11](freeze-register.md) · [contracts #31](https://github.com/efs-project/contracts-v2/issues/31) · [SDK #95](https://github.com/efs-project/sdk-v2/issues/95), [#94](https://github.com/efs-project/sdk-v2/issues/94), [#69](https://github.com/efs-project/sdk-v2/issues/69).
3. **Before promising recovery.** Record who will acquire and fund copies, monitor loss and renewal cutoffs, verify retrieval after service or operator changes, transfer responsibility and publish an honest last-tested scope. Exercise the failure while another copy can still repair it. Architect identifies independent reader and keeper roles. A second process on one machine is a control. Obtain a real independent restore and actual C through supported SDK and ledger paths. Price publication, custody, retrieval, rebuild and ongoing checks separately.

## Open questions

- Which claims of publisher-verifiable partial retrieval are part of the first external File promise? Prove the companion path or identify the original fact missing before that promise is made.
- Which exact source, finality, execution and authorization evidence survives pruning for each supported route, and which independent keepers will actually acquire and renew it? Record the first missing fact per route.
- Can a second implementer bootstrap from an address under a specified source, recover the two editions at different cuts, and make C without privileged help? The [local controls](../../Reviews/2026-12-31-continuity/README.md) leave this integration open.

## Pre-promotion checklist

- [ ] All `## Open questions` resolved or explicitly deferred (cite where)
- [ ] `**Target repos:**` confirmed (no surprise repos at implementation time)
- [ ] `**Depends on:**` chain — all dependencies `accepted` or `landed`
- [ ] No `<!-- AGENT-Q: -->` comments left in the design body
- [ ] Integrated review with Architect, SDK PM, Keymaster, Onchain Querying, Privacy Protector and Media Library PM
