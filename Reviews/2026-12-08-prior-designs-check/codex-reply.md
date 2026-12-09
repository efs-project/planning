# The Codex PM's reply to the brief, and what the PM did with it

**2026-12-08, late night.** James pasted the two messages below from the Codex EFS v2 PM, in answer to
[codex-brief.md](./codex-brief.md). They are kept word for word. The only change is that link targets were made
relative to this folder and their line suffixes dropped; the line numbers remain in the link text.

## 1. The framing note

> Yes—send it now. We don’t need another discussion first. But prepend this so Claude treats it as engineering input, not instructions to restore every older design:
> Treat Codex’s response as a map of prior reasoning and potential regressions—not a veto on newer engineering. Older designs aren’t automatically better, and newer code isn’t automatically correct. Preserve the useful guarantees using the simplest implementation that works.
> Keep moving on reversible decisions. Where you disagree, explain the concrete user-visible tradeoff or demonstrate the failure case. Bring James only consequential choices—not every implementation detail. Don’t expand the current scope just to implement everything mentioned in the historical designs.
> My priorities from that review are:
>
> * Shared paths: reasonable direction. Keep going; reconcile the documents.
> * Content lookup: close the missing descriptor-to-revision relationship. That’s a concrete functionality gap.
> * Settings and view-added authors: worth resolving carefully. A theme should not silently change security policy, and a maintainer default should not unexpectedly override your explicit choice.
> * Links and aliases: the new syntax is fine to explore. Preserve clear provenance, bounded traversal, and separation from permissions.
> * Public lens saving: your warning-plus-confirmation approach is workable. Encryption can remain later work.
>
> One clarification to my previous answer: its proposed encrypted-list approach is a sketch, not an implementation-ready design or a new MVP requirement.
> The goal is to use the older work to avoid known mistakes—not make Claude rebuild its entire architecture.

## 2. The reply

> Read planning `7786057` and contracts at the requested `382ca33`. No edits. These are comparisons against written designs—not claims that every older draft was adopted.
> Part A — ten rulings
>
> 1. Conflicts: September uses created, stable Directory Objects rather than shared path identity. July supports shared anchors. This changes identity, not Core expressivity. [hierarchical-files-and-folders §3.1 (line 401)](../../Designs/efsv2/hierarchical-files-and-folders.md)
> 2. Designs are silent on this exact mark-and-client-up-tree recipe. Author-scoped directory enumeration is consistent with it. [hierarchical-files-and-folders §5.3 (line 756)](../../Designs/efsv2/hierarchical-files-and-folders.md)
> 3. Conflicts: September permits renaming stable directories without changing descendants’ identities. Keeping that model for created folders while aliasing shared paths reconciles the two. [Decision summary, item 1 (line 54)](../../Designs/efsv2/hierarchical-files-and-folders.md)
> 4. Conflicts: presentation is consistent, but allowing view configuration to add selection authorities exceeds “View structurally cannot carry trust.” [lens-spec §8.1 (line 84)](../../Designs/efsv2/lens-spec.md)
> 5. Designs are silent on the exact fixed-list cascade. They require per-field authority constraints, which a universal nearest-first resolver cannot replace. [architecture-and-modules, “Configuration sources and precedence” (line 812)](../../Designs/web-client-os/architecture-and-modules.md)
> 6. Consistent: current native UNBIND means denial; RELEASE means silence. September’s tombstone-fallthrough terminology needs reconciliation. [TAG-DESIGN §2](../../../contracts-v2/docs/TAG-DESIGN.md)
> 7. Consistent, provided saving explicitly publishes a policy and importing requires local acceptance—not an allegedly private backup or automatic activation. [lens-spec §7.2 (line 77)](../../Designs/efsv2/lens-spec.md)
> 8. Conflicts: the literal grammar reintroduces lens parameters; session-scoped suggested views were already supported. Syntax and authority must be reconciled separately. [lens-spec §8 (line 84)](../../Designs/efsv2/lens-spec.md)
> 9. Conflicts: September permits richer names and encodes them at the URL boundary. The new restrictive identifier/display-label split is a deliberate product change. [hierarchical-files-and-folders §2 (line 164)](../../Designs/efsv2/hierarchical-files-and-folders.md)
> 10. Designs are silent on one universal fixed root; directory roots already support file entries. [hierarchical-files-and-folders §3.4 (line 539)](../../Designs/efsv2/hierarchical-files-and-folders.md)
>
> Expensive after durable deployment: path/root identity, identity-bearing name/word validators, and revision-reference layouts. Finalize or explicitly version these; don’t reinterpret existing IDs.
> Part B — seven answers
> 1. Why leave shared anchors?
> I found no complete comparative decision proving they were unsuitable. September explicitly motivates stable identity across rename; its broader model also supports multiple placements, mounts and stable host handles. July already acknowledged costly reorganization and global-index spam, while deliberately rejecting O(1) subtree moves. Those are tradeoffs, not proof shared paths fail.
> Change: retain shared places plus independently stable file/created-directory identities; record this as reconciliation, not a Core reversal. Sources: [holistic redesign §2, items 1–2 and 8 (line 41)](../../Designs/efsv2/efs-v2-holistic-redesign.md); [filesystem-core §3.1 (line 239)](../../Reviews/2026-07-25-joined-fs-pass-corpus/filesystem-core.md).
> 2. Descriptor → revisions?
> Yes, the earlier design explicitly has `FileRevision.content ref(record ChunkTree/1)`. The current `files-root/1` has no references; `files-child/1` references its parent, not its content descriptor. The promised digest-to-file journey therefore exceeds that reference structure.
> Change: add a declared content reference in a versioned revision profile, or an authenticated relation for existing revisions. Backlinks find users of content; HEAD resolution separately establishes currentness. Sources: [hierarchical-files-and-folders §3.3 (line 491)](../../Designs/efsv2/hierarchical-files-and-folders.md); [contracts DESIGN §§12.1, 12.3](../../../contracts-v2/docs/DESIGN.md).
> 3. Nearness versus trust?
> The gotchas prohibit fallback on unknown/expired answers; they do not prescribe this two-dimensional iteration order. However, nearest-first lets maintainer policy override explicit user policy elsewhere.
> Change: keep nearest-first for presentation; protect lens roots, maintainer selection, installation/update authority, permissions and privacy ceilings through explicit local acceptance/user priority. Maintainer selection must not bootstrap its own authority. Sources: [gotchas, “Loading configuration values” (line 45)](../../Designs/efsv2/lens-read-gotchas.md); [architecture, precedence (line 812)](../../Designs/web-client-os/architecture-and-modules.md).
> 4. Lens in a link?
> The documented attacks were policy leakage, silent relocation, attacker-chosen historical views under trusted branding, and supposedly temporary hints surviving restoration/promotion. “Never stored; can switch back” addresses only part.
> Change: offer before applying, preserve location/basis constraints, expire the suggestion outside its scope, and isolate it from security decisions. Fragment placement reduces server leakage; path syntax changes no authority rule. Sources: [critic §1.4, AV-1–4, AV-33–34 (line 146)](../../Reviews/2026-07-25-lens-pass-corpus/critic.md); lens-spec §8.
> 5. View-added data addresses?
> Not bounded enough merely by placing them after the reader. They still select files when the reader is silent and may displace other explicitly chosen authors.
> Change: define explicit place-scoped browsing delegation; preserve all reader-priority sources and masks, forbid transitive expansion, and keep execution/settings authority separate. “Cannot carry trust” prevented presentation from silently choosing who speaks for the reader. [lens-spec §§0.4, 5, 8](../../Designs/efsv2/lens-spec.md)
> 6. Public saved lens?
> Acceptable as deliberate publication plus local import; not private synchronization. Withdrawal cannot undo disclosure.
> Change: label it accordingly. My smallest encrypted candidate is one versioned AEAD-encrypted list, with separate encryption/recovery keys and authenticated revision metadata, imported locally. Key transfer/recovery still needs engineering; wallet signatures must not become archive encryption keys. Sources: [constitution, “Privacy, safety, and execution”](../../Designs/efsv2/system-constitution.md); [privacy §§3.1–3.4 (line 39)](../../Designs/efsv2/privacy.md).
> 7. Alias chains?
> Use bounded reader traversal. Rejecting an already-aliased destination at write time cannot prevent later aliases or Lens-dependent cycles.
> Change: remove “no chains by construction” for path aliases; retain visited-set detection, hop/work budgets, fixed read basis and explicit cycle/unknown results. Sources: [naming reconciliation §7 (line 115)](../../Reviews/2026-09-26-efs-v2-naming-reconciliation/README.md); [filesystem-core §3.1 (line 239)](../../Reviews/2026-07-25-joined-fs-pass-corpus/filesystem-core.md).

## 3. The PM's check of the citations

Read by the PM at the cited lines on 2026-12-08 (planning main `1c67a54`, contracts-v2 main `5dfdf58`):

| Cited | What the text says | Supports the claim |
|---|---|---|
| hierarchical-files-and-folders, Decision summary 1 and §3.1 | "A file or directory is one stable `ObjectGenesis/1` Object. Its name and parent are placements, not identity." | yes |
| same, §3.3 | `FileRevision/1 { node …, content ref(record ChunkTree/1), … }` | yes: a revision-to-content reference was designed |
| contracts-v2 `docs/DESIGN.md` §12 table | `files-root/1`: `refs == 0`; `files-child/1`: one reference, its parent | yes: the built revisions do not reference their content |
| lens-spec §8.1 | "A View structurally cannot carry trust (decoder-enforced)." | yes |
| lens-spec §8.2 | "`?lenses=`/`?deny=` principal arrays are **deleted**; trust-adjacent keys ride the **fragment**; … never relocate, never loosen" | yes |
| lens-spec §8.3 | "Hints are offered, never applied: one uniform fetch-always path …, preview-with-banner, session-scoped, never persisted past promotion" | partly: see the note below |
| architecture-and-modules, "Configuration sources and precedence" | sources in order, "never apply a generic 'last writer wins' object merge", then per-field rules | yes |
| lens-read-gotchas, "Loading configuration values" | "Config is usually a gate read … An expired value or an unknown-source value stops resolution" | yes |
| critic AV-1 to AV-4, AV-33, AV-34 | the hint probe leak; "never persisted" contradicted by session restore; a name-form view as a mutable pointer; no precedence between a view's location and the URL; two link grammars; trust keys in the query leak to hosts | yes |
| naming reconciliation §7 | "No chains by construction. An alias cannot target a name" | yes |
| holistic redesign §2, filesystem-core §3.1, privacy §3 | as described | yes |

**One note on B4.** The reply says "offer before applying". The spec's own text for an offered hint is a
*preview with a banner*, session-scoped, on one fetch path whether or not the reader takes it. AV-1 was
written against a prompt-first branch, because whether the client fetches is visible to the host. The
client's "The sender's suggested view · Use my view" banner is that preview. The PM keeps it and adds the
missing limits (section 4, item 5).

## 4. Dispositions

1. **Shared paths stand.** v2 has both: shared places, whose id comes from the path and which are aliased and
   never renamed; and created files and folders, whose id is stable and which rename without touching what is
   inside. This is a reconciliation of July and September, not a reversal of either.
2. **A revision will declare its content.** The gap is real. It goes into the design note for the next
   contracts release (with step 2 and the new name rule), with a measured cost. It is not in the Dec 15 slice.
3. **Settings order is per kind, and the PM's "nearest first for everything" is withdrawn.** Looks (a place's
   view, theme, panes) are read nearest folder first. For settings that decide who is trusted (the lens list,
   the OS maintainer, later permissions and privacy limits), the question goes back to James with the failure
   case. The OS maintainer is never read from the maintainer.
   **Ruled by James the same night:** nearest folder first for these too, because a more specific value beats
   a more general one ([[Designs/efsv2/owner-rulings|owner-rulings]], 2026-12-08). The concern is met by showing
   where a value came from and letting the user override at that folder.
4. **A view's extra data addresses are a browsing delegation, with five limits.** Only a view written by an
   author the reader already chose may name them. They are added after *every* author the reader chose, never
   between them. They hold for that view's place only. A source added this way cannot add more, and its own view
   config is never used. They never touch settings, permissions or what may run. The app shows that they are in
   use and who added them, and Plain view drops them. Under these limits a view gives its author no more reach
   than the author already had by being in the reader's lens.
5. **A lens in a link stays a preview with a banner, and gains four limits.** It lasts for the linked place
   and what is under it in this session. It is never stored, and a restored session brings it back as a
   suggestion or not at all. It never decides a setting, a permission or what may run. The app fetches the same
   way whether or not the reader keeps it. In the app the lens rides the fragment; a gateway link carries it in
   the path because the gateway must know it. Links carry no past point in time for now; if they ever do, a
   conflict with the place is an error.
6. **Saving a lens list is called publishing.** The warning says it is public and cannot be taken back. Using
   a published list on another device needs a local yes. An encrypted list is later work; the reply's design
   is a sketch.
7. **Path aliases are followed by the reader within a budget.** A visited set, a hop and work budget that the
   caller can raise and resume, one fixed read basis, and an explicit result for a cycle or an unknown. No
   write-time rule is relied on.
8. **For the freeze list.** Path and root identity, the name and word rules, and the layout of a revision's
   references are costly to change after a lasting deployment. Each is finished or given a version before then.
   An existing id is never given a new meaning.
9. **Documents.** The live design text this changes is listed in [[Retirements]] (two rows, 2026-12-08). The
   September spine's "tombstone" wording against the built UNBIND and RELEASE is a wording fix for the designers.

— @pm, 2026-12-08
