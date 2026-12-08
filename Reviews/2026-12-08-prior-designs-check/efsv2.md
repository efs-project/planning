# Prior-designs check: Designs/efsv2 against tonight's positions

**2026-12-08, late night. Read-only research for the v2 PM.** Scope: `Designs/efsv2/` (all files; see "What
was read" at the end), `Glossary.md`, `Architecture/`, `Designs/owner-decision-inbox.md`, `Open-Decisions.md`.
Clientv2, sdkv2, Reviews and Brainstorms are covered by another agent.

Compared against: `Designs/efsv2/owner-rulings.md` 2026-12-08 sections (lines 712–866), the "Working defaults"
of `Reviews/2026-12-08-shared-paths-options.md` (lines 118–164, PM synthesis, not ruled) and
`Brainstorms/2026-12-08-folder-tag-community-space.md`.

**Status labels.** RULED = in `owner-rulings.md` with its date. CURRENT-SPINE = the greenfield drafts the
README names as the active candidate (README lines 151–158, 218–232: `system-constitution`,
`core-architecture-candidate`, `hierarchical-files-and-folders`, `layered-type-system-and-data-abi`, plus
`testnet-files-mvp-plan` and the live owner inbox). DRAFT = a design that the README neither names as
current nor marks historical. HISTORICAL = carries its own historical/superseded banner, or the README evidence
map says "superseded as an automatic baseline" (README line 293).

**No "current spine" block exists.** `grep -i "current spine"` over `Designs/efsv2/` finds only an unrelated
sentence (`fable-efs2-core-engineering-kickoff.md:173`). The README's newest status item is 2026-09-26
(README line 13). Nothing in `Designs/efsv2/` other than `owner-rulings.md` has been updated since the
2026-11-25 tag rulings; every spine document predates the shared-paths model. The `owner-rulings.md` header still
says "Last touched: 2026-09-10" (line 4).

**`loadConfig` does not appear anywhere in scope** except `owner-rulings.md:822` and the PM's note at
`owner-rulings.md:832-834`. The cascade is not written down in `Designs/efsv2/`, the Glossary or `Architecture/`.

---

## T1. Settings and config loading

| What the existing design says | File:line | Status, date | vs tonight | Note |
|---|---|---|---|---|
| James: a "sensitivity policy layer": the OS/app declares which record classes or paths are sensitive by default, naming "admin config" among them; "sensitive folders make children sensitive by inheritance". "Client/OS convention, iterable, NOT freeze-bound." | owner-rulings.md:30-33 | RULED 2026-07-10 | SAME in spirit; EXTENDS | James already said config is sensitive, and that a folder-level setting inherits down the tree. Tonight's walk-up-the-folders cascade is the same inheritance shape, applied to settings in general. |
| Config is "usually a *gate read* — stricter than browsing": an expired or unknown-source value "stops" resolution and "never falls through to a less-trusted answer". | lens-read-gotchas.md:45-48 | DRAFT 2026-07-28 | SAME | Matches "config is sensitive; not read through the lens list" (owner-rulings.md:851-853). Adds a rule tonight lacks: an *unknown* (not proven absent) setting must stop the walk, not continue up the tree. |
| "Packages, updates, security configuration, and gates stop by default; ordinary filesystem overlays may declare fallthrough." | human-overview.md:449 | HISTORICAL (banner, 2026-08-12) | SAME | The same data-versus-config split James drew tonight ("data and config are different", owner-rulings.md:853). |
| Data classes: "safety-critical config" (30–90 day expiry class) versus trust lists versus ordinary data; GATE readers use closed author sets and never walk lenses. | read-lens-spec.md:63, 218 | HISTORICAL as entry point (replaced 2026-07-28, line 16) | SAME | Closed author sets for config = tonight's fixed list (user, OS maintainer, EFS defaults). |
| Five client needs include "cross-device roaming of profiles/lens-config/settings"; asks for an encrypted local/roaming tier that is NOT public records, and lens/trust config "restorable (exportable or as records under the user's address)". | client-os-pressure-report.md:130 | DRAFT 2026-07-07 | SAME; CONFLICT on privacy | Same need as "save to this device and to the chain" (owner-rulings.md:815-820), but it says roaming settings are encrypted, not public. |
| Privacy pass launch tier lists "config/lens-state roaming (P9)". | privacy-pass-synthesis.md:21 | DRAFT 2026-07-11 (pending James) | SAME | Points to `Reviews/2026-07-11-privacy-pass-corpus/os-private-tier.md` ("config classes"), outside this scope. |
| "Update-channel trust is purpose-specific policy, not ambient vendor authority"; R-O4 "Update trust is a typed purpose-specific lens, not a vendor key with ambient authority". | assumptions-and-requirements.md:120, 230 | DRAFT 2026-08-12 (R-O4 "Proposed") | CONFLICT (soft) | Tonight's "OS maintainer" address sits above EFS defaults for every setting. The PM justifies it as "the OS maintainer already ships the code the user runs" (shared-paths-options.md:142-144). That is the ambient vendor authority this requirement warns against, unless the maintainer's scope is limited to named setting keys. |
| "Trust-root stewardship": the system leans on "mortal authorities nobody has designed" (EFS.eth Safe, SystemAccount's "curation policy", the conventions registry); publish the chain list "on EFS as a signed lens-scoped document". | efs-v2-holistic-redesign.md:59 | HISTORICAL (banner line 12, 2026-07-01) | EXTENDS | This is the nearest earlier text to an "OS maintainer" or "EFS defaults" authority. It asks who that authority is and how it is replaced. Tonight that question is still open (owner-rulings.md:864). |
| Network endpoints, RPCs, gateways, caches and proof providers are "local transport configuration". | hierarchical-files-and-folders.md:629-630 | CURRENT-SPINE (review, 2026-09-12) | SAME | Device-only settings already have a category. |
| A read-only control entry: `/.efs/` is unsafe because a real `.efs` entry can exist; "a presented `~efs` control entry is a promising collision-free candidate". | mountable-filesystem-semantics.md:426 | DRAFT around an adopted requirement | CONFLICT | Tonight's settings live at real paths (`/efs/lenslist`, keys `efs/view`, `efs/community`; owner-rulings.md:822-825, shared-paths-options.md:81, 146-147). The Files spine says "No path prefix is reserved" (hierarchical-files-and-folders.md:246-247). A user folder named `efs` would collide. James called the names "just for conversation purposes" (owner-rulings.md:822), so this is open, but a reserved spelling should be chosen deliberately. |
| A device-then-chain source order, a deepest-folder-first walk, a fixed user / maintainer / defaults author list | (searched: loadConfig, load config, cascade, preference, settings, inherit, maintainer, distribution, vendor, `/efs/`, `~efs`, default account) | — | GAP | Not written in this scope. If James's earlier write-up exists, it is in clientv2, Reviews or Brainstorms, or outside the vault. |

## T2. The lens list

| What the existing design says | File:line | Status, date | vs tonight | Note |
|---|---|---|---|---|
| James on lens scale: about 50 attesters per lens; the "lens-object canonical encoding" is "also what lets 'what I see' survive device loss". | owner-rulings.md:25-28 | RULED (direction) 2026-07-10 | SAME | James already asked for a lens that survives device loss, which is tonight's "save my default lens list to the chain and have it auto-populate to new devices" (owner-rulings.md:818-820). |
| Address homes: James: *"addresses / users … special form of a folder / tag … automatically add vitalik to our lens list automatically in the middle"*. The client inserts the home's address after the reader and before "public". | owner-rulings.md:476-488 | RULED 2026-11-25 | SAME | Tonight restates it (owner-rulings.md:714-731). |
| "Named lenses (lens-as-LIST)": a published lens is a LIST at a reserved anchor under the publisher's container; `?lens=<listId>` dereferences at read time; "subscribe" = one entry appended to your own lens list. | efs-v2-holistic-redesign.md:51 | HISTORICAL 2026-07-01 | EXTENDS | Named or published lenses were designed already. Tonight's chain-saved lens list is the personal case of the same object. |
| Default order "author-first" for address containers: `[segmentAddr, caller, system]` replaces `[caller, segmentAddr, system]`. Same in read-lens-spec: `[containerAuthor, viewer, …]`. | efs-v2-holistic-redesign.md:50; read-lens-spec.md:59 | HISTORICAL | CONFLICT (superseded) | Overruled by the reader-first ruling (owner-rulings.md:479-488, 722-731). The trailing `system` principal is the old form of "efs defaults". Neither file is marked as superseded on this point. |
| "Genesis ships no protocol default lens"; "no protocol default lens, ever". | lens-spec.md:19; read-lens-spec.md:48 | DRAFT 2026-07-28 / HISTORICAL | SAME | Tonight's default list lives in the client, not the contracts (owner-rulings.md:818-819). |
| LC2: "a client's shipped default lens MUST be a published lens ON EFS — inspectable, subscribable, forkable, diffable. Never opaque embedded config." LC6: the SDK ships no default lens. LC3: removing the default is a one-interaction setting. | read-lens-spec.md:471-475 | HISTORICAL entry point (2026-07-12); lens-spec 2026-07-28 does not restate LC2 | CONFLICT (soft) | PM default: the default list lives in the site's settings file `efs.config.json` (shared-paths-options.md:78-79, 160-161). LC2 asked for the same default to also be published on EFS as an inspectable object. James's ruling ("part of the web client") fits either reading. |
| "The risk bearer picks the policy … a caller never supplies the policy that authorizes itself." The party bearing risk selects the Lens. | lens-spec.md:19; system-constitution.md:212-213 | DRAFT / CURRENT-SPINE 2026-09-10 | SAME | This is the principle behind tonight's guard that "a look can never change whom the reader trusts" (shared-paths-options.md:158-159). |
| "The reserved user band: the user's directly-authored rules occupy a priority band above all imports, unconditionally." | lens-spec.md:59 | DRAFT 2026-07-28 | SAME with a difference | Tonight: the user is on top "unless they remove themselves from the top" (owner-rulings.md:725-726). The July text has no way out of the top band. |
| AMBIENT/1 (owed): "the owner baseline as a compiled object, defined per root class … with no-baseline classes rendering labelled discovery only". | lens-spec.md:52, 107 | DRAFT 2026-07-28; never written | EXTENDS | A designed slot for "the place's own entry" (an owner baseline per root). It was never filled in. Tonight fills it with the owner or the community. |
| Personal policy is "local/encrypted"; publishing is "a deliberate ceremony"; LP-7 replacement: "Rich personal policy is OS/client-local and encrypted by default." "Private personal trust policy stays local/encrypted." | lens-spec.md:80; Designs/efsv2/owner-decision-inbox.md:300-303; system-constitution.md:214-215; assumptions-and-requirements.md:118; human-overview.md:318-322 | DRAFT / owner inbox reference 2026-09-10 / CURRENT-SPINE | CONFLICT | James ruled the user can "save their default lens list to the chain" (owner-rulings.md:818-820). Every design in scope says a person's own lens is private (local or encrypted) by default, because it publishes who they trust. Neither the ruling nor the working defaults say whether the chain copy is public or encrypted. |
| Lens = "typed, purpose-scoped, reproducibly compiled policy … never merely an ordered author list". | lens-spec.md:16; Glossary.md:122-129 | DRAFT 2026-07-28; owner inbox says LP-1 "old Lens grammar is not inherited" (owner-decision-inbox.md:272-275) | EXTENDS | Tonight's model is the plain ordered list, which lens-spec keeps as "the simplest source form". Not a conflict. |
| Owner guide open choice 5: "Should guests initially see raw plural evidence, or an accessible default Lens/catalog with a clear path to inspect and replace it?" | owner-guide.md:201-203 | Reference (August snapshot, 2026-09-10 note) | SAME | Answered in effect by 2026-11-25 and 2026-12-08 (a default lens list, with "public" optional). |

## T3. Folders, tags, topics and paths

| What the existing design says | File:line | Status, date | vs tonight | Note |
|---|---|---|---|---|
| July tag-core: "drop ANCHOR-as-graph-object; keep a thin registration record (TAGDEF)". "A path becomes a derived `tagId`"; `tagId = keccak(DOMAIN, parentTagId, keccak(name), kind)`; "Rename/subsume = REDIRECT over immutable IDs"; "one derived-tagId space for paths/folders/tags"; tags "unowned"; "path permanence". | fable-handoff-v2-tag-core.md:68-72 | HISTORICAL (2026-07-02; superseded by hierarchical-files-and-folders.md:9) | SAME | This is tonight's shared-paths model: one unowned path namespace, ids from words, no rename, only an alias. It was designed in July and then replaced in September. |
| "Folder node objects (dirnodes)": per-attester typed item pinned at the shared path anchor; "All mutable folder state (description, icon, sort preference …) binds to the dirnode"; "Anchors stay pure deterministic path IDs"; "Children deliberately do NOT hang off the dirnode … destroys the global-path Schelling property". Move = REDIRECT at the old path, "the web's 301". | efs-v2-holistic-redesign.md:45-46 | HISTORICAL 2026-07-01 | SAME | James tonight: "folder as a typed item attached to a path can have items and be empty … We ran into this problem in v1 and solved it" (owner-rulings.md:812-814). This is that solution. It also gives a per-author home for a folder's look (T6). |
| Files spine: "A file or directory is one stable `ObjectGenesis/1` Object. Its name and parent are placements, not identity." Directory Objects are created with a publisher and salt; renames keep identity; "Directory Objects may have several placements". | hierarchical-files-and-folders.md:56-58, 401-429, 488-489 | CURRENT-SPINE (review, 2026-09-12) | CONFLICT | Tonight: folders belong to no one, created folders go away, shared folders can't be renamed (owner-rulings.md:744-748, 782-784; shared-paths-options.md:60-62, 132). The spine's Directory Object is the "folder with its own id and one creator" that tonight removes. Its text: "`publisher` is not an owner field" (line 423-424). |
| MVP acceptance: "Rename a file, move it, then move its containing folder. File and descendant identities stay unchanged". | testnet-files-mvp-plan.md:139 | CURRENT-SPINE draft 2026-09-09 | CONFLICT | The acceptance row assumes movable created folders. |
| T-1: *"tag is system and folder is app"*. PM application: "a folder stays a Files Type with a minted id, named entries and renames; it is not a topic." | owner-rulings.md:385-391 | RULED 2026-11-25 (the PM application is not his words) | CONFLICT inside the ledger | The 2026-11-25 PM application is reversed by tonight's direction and Q5 (owner-rulings.md:744-748, 782-784). Nobody has marked it superseded. |
| T-2: topic identity is its path of words; topics shared and unowned; can't be renamed, only aliased; D-A (tagging `/cars/tesla` doesn't make a thing answer `/cars`). | owner-rulings.md:392-408 | RULED 2026-11-25 | SAME | Tonight's Q5 "no renaming shared folders" applies T-2 to folders. |
| Roll-up (`/cars/tesla` also lists under `/cars`): "Not ruled". | owner-rulings.md:464-467 | Not ruled 2026-11-25 | EXTENDS | "And below" lists (shared-paths-options.md:70-71) are the same idea. Note D-A (owner-rulings.md:334-340) forbids inference on chain unless a roll-up is adopted. |
| Semantic Tags or Topics are "ordinary stable Objects and authored relationship Records such as `TagAssertion(tag, target)`". | layered-type-system-and-data-abi.md:739-741 | CURRENT-SPINE draft 2026-09-12 | CONFLICT (stale) | Pre-dates T-2's path-of-words identity. |
| "Topics and ownerless literals can use separate canonical genesis/value profiles rather than fake owners." | core-architecture-candidate.md:149-151 | CURRENT-SPINE draft 2026-09-10 | SAME | The spine already allowed ownerless places. |
| Glossary "Topic": "In v1, James chose 'Topic' as the user term for Anchor … EFS 2.0 must preserve universal linkable Topics but has not frozen their Type, path grammar, or ID." | Glossary.md:244-249 | Reference (undated) | GAP (stale) | Doesn't reflect T-2 or tonight's model. No Glossary entry for Folder, View, Place or Community. |
| Empty folders | hierarchical-files-and-folders.md (a Directory Object exists without children); efs-v2-holistic-redesign.md:45 ("mints an empty DATA (their dirnode)") | CURRENT-SPINE / HISTORICAL | SAME | Both designs handle empty folders. |

## T4. File names

| What the existing design says | File:line | Status, date | vs tonight | Note |
|---|---|---|---|---|
| A name is a Principal-qualified Binding at a position under its parent: `DirectoryEntry/1 { parent, name, child, … }`; position = `(PURPOSE_FILES_NAME_SLOT_V1, D, nameRole(N))`. | hierarchical-files-and-folders.md:56-59, 458-464, 664-669 | CURRENT-SPINE 2026-09-12 | SAME | "Names are per folder" (owner-rulings.md:802) is the spine's model. Tonight changes the parent from a created Directory Object to a shared path. |
| July: "naming-slot = TAGDEF + one PIN"; PIN (cardinality-1) vs TAG (cardinality-N) must stay separate edges, or O(1) file-placement reads break. | fable-handoff-v2-tag-core.md:72, 76 | HISTORICAL 2026-07-02 | SAME | Same reasoning as the PM's recommendation for a name on the attachment, which makes `/humanode/test.txt` a direct lookup (shared-paths-options.md:54-59). |
| FilesName/1: case-sensitive, "byte-exact, case-sensitive equality … no case folding, NFKC". D-B: "Files names stay unfolded — a different object." | hierarchical-files-and-folders.md:181-183; owner-rulings.md:341-344; layered-type-system-and-data-abi.md:731-732 | CURRENT-SPINE; RULED 2026-09-10 | CONFLICT | Working default: "the entry keeps what the person typed; the shared place is the folded form" (shared-paths-options.md:107-114, 125). Once a folder is a shared path, folder names fall under the tag fold, but file names stay unfolded. No ruling yet says which rule applies to a segment that is both. The brainstorm asks this (folder-tag-community-space.md:109-110). |
| Display names, translations and catalog paths stay outside the identifier; renaming a display label changes no semantic id. | layered-type-system-and-data-abi.md:277-278, 607 | CURRENT-SPINE draft | SAME | Fits "display name metadata, not identity" (owner-rulings.md:402-404). |
| "ENS as display sugar verified bidirectionally; petnames never serialized into links." "No global human-name registry at root (recreates ENS's squatting economy; paths-under-address + ENS + petnames cover naming)." | efs-v2-holistic-redesign.md:49, 65 | HISTORICAL 2026-07-01 | EXTENDS | James's display order "ENS > EFS names > raw address" (owner-rulings.md:806-807) was half-designed here. A per-author global name read through the lens is not a registry, so it is compatible. |
| Character rules: the spine admits `Q&A #1.jpg` (URL example). | hierarchical-files-and-folders.md:240-241 | CURRENT-SPINE | CONFLICT (superseded) | Overruled by "URI safety and free delimiters" (owner-rulings.md:603-609, 640-650). Not marked in the spine. |
| A display-name fallback order for files (folder name, then global name, then short id) | (searched: display name, displayName, petname, fallback, hierarchy) | — | GAP | Only the address-name analogue exists (holistic line 49). |

## T5. Bytes and content identity

| What the existing design says | File:line | Status, date | vs tonight | Note |
|---|---|---|---|---|
| `RecordId = H(domain, typeSchemaId, canonicalBody)`: "immutable, author-neutral exact typed content". The spine separates `RecordId` ("what exact typed semantic content") from `OccurrenceRef` ("who published this exact Record"). | core-architecture-candidate.md:57-58, 137-145 | CURRENT-SPINE draft 2026-09-10 | SAME | Author and publisher are already separate, and any record's id comes from its content alone. |
| "File Object = stable identity; FileRevision = immutable generation; ChunkTree = exact byte commitment; Locator = authored claim about where bytes may be." "Locators never become content identity." A copy "may reuse the same ChunkTree". | hierarchical-files-and-folders.md:72-73, 535-537, 1084-1094 | CURRENT-SPINE 2026-09-12 | SAME | `ChunkTree/1` (plus `ByteDigest/1`, core-architecture-candidate.md:446) is the author-neutral bytes record. The proposed `blob/1` (shared-paths-options.md:99-106, 127-131) re-invents it under a new name. Reuse the spine's object, or say why it differs. |
| James: "given a sha256, find the file on-chain" → add a `contentHash → DATA/file` index; only the global dedup sweep stays off-chain. | owner-rulings.md:63, 69 | RULED 2026-07-15 | SAME | James asked for bytes as a shared reference point five months ago. Tonight: "for deduplication and schelling point reasons" (owner-rulings.md:808-809). |
| Chunk-level content dedup: "1, 2, 3 sound like engineering problems and I guess I say Yes". | owner-rulings.md:315-325 | DELEGATED 2026-09-10 | SAME | |
| July: "Identity ≠ content … content-addressed dataId rejected again — the chain cannot verify content it never sees"; "No content-addressed identity (ADR-0049 philosophy retained)". | deterministic-ids.md:200; efs-v2-holistic-redesign.md:65 | HISTORICAL 2026-07-01 | CONFLICT (superseded) | That July rule was about the *file* id, and the spine keeps it: File Objects are salted, while ChunkTree is content-derived. `blob/1` is fine as long as the File Object stays separate. |
| Tags target "stable Objects"; tag relations use "a closed tagged target union" over Type, View, package, Record, Object, Occurrence…; "No one unconstrained `ANY` reference". | testnet-files-mvp-plan.md:185-187; layered-type-system-and-data-abi.md:745-748 | CURRENT-SPINE | CONFLICT (default) | The working default puts tags on the bytes by default (shared-paths-options.md:105-106, 127-131). The MVP plan puts them on the file object. The layered Type doc allows both as separate target types, so the choice is open, but it isn't recorded as a change. James asked for both (owner-rulings.md:809-811). The open item is at owner-rulings.md:843. |
| Data is portable; authority is homed. | owner-rulings.md:93-97 | RULED-ish 2026-07-16 (portability model; the D-2 choices reopened 2026-08-12, lines 178-187) | SAME | Tonight's "Type ids stay identical across editions" (owner-rulings.md:697-698) is consistent. |

## T6. A place's look and its community

| What the existing design says | File:line | Status, date | vs tonight | Note |
|---|---|---|---|---|
| **View** = "lens-ref + location + presentation + completeness policy … A View structurally cannot carry trust (decoder-enforced)." | lens-spec.md:17, 86; lens-pass-synthesis.md:23 | DRAFT 2026-07-28; LP-3 naming superseded (owner-decision-inbox.md:282-285) | SAME | `efs/view` (theme, panes, poll) is this View. Tonight's guard "a look can never change whom the reader trusts" (shared-paths-options.md:158-159) is the July rule. |
| "Hints are offered, never applied": preview-with-banner, session-scoped; promotion offers only explicitly saved Views. | lens-spec.md:88 | DRAFT 2026-07-28; LP-8/9 kept as client UX evidence (owner-decision-inbox.md:305-311) | CONFLICT (soft) | Tonight a community's view applies automatically when the community is in the lens (shared-paths-options.md:154-157). The July rule was about views offered by a link's sender, but it shows the risk. |
| Dirnode carries per-author folder state ("description, icon, sort preference"). | efs-v2-holistic-redesign.md:45 | HISTORICAL 2026-07-01 | SAME | The per-author folder-look record already existed. |
| A mount's config carries its own plans: `PublicFilesMountConfig/1 { namespacePlan, contentPlan, metadataPlan, propertyProfile }`; "Plans are immutable and mount-local"; "a directory curator may place Alice's File Object while mounting Alice's content plan at that leaf". | hierarchical-files-and-folders.md:548-553, 589-593 | CURRENT-SPINE 2026-09-12 | EXTENDS | A place-level statement of whose names count: the spine's answer to "a place names its community". The PM's `efs/community` setting (shared-paths-options.md:146-151) is a lighter version. |
| "Org-as-lens-list doctrine": an organisation is represented as a lens list. | identity.md:18 | HISTORICAL (banner 2026-07-11) | EXTENDS | One July answer to "a DAO in the lens". |
| Counting: "Counting is not a combiner: threshold gates read the kernel's revocation-aware count over a closed Roster and apply their own threshold." James: live revocation-aware counts, "PAY for it". | lens-spec.md:45; owner-rulings.md:49 | DRAFT / RULED 2026-07-15 | EXTENDS | Background for folder polls. A vote over everyone is a count over an open set. The July rule puts it outside lens resolution. |
| Themes, panes, a "community space", how a path names its community, polls on a folder's metadata, weights on such votes | (searched: theme, pane, stylesheet, community, poll, vote, DAO, presentation) | — | GAP | Only the View object and the dirnode exist. Commons is "optional shared community Realm/services" (system-constitution.md:53), a venue, not a per-folder space. |

## T7. "Everyone" / public

| What the existing design says | File:line | Status, date | vs tonight | Note |
|---|---|---|---|---|
| James: "View everything anyone has tagged with a topic" is "a core use case" for "censorship resistance and UX". | owner-rulings.md:455-463 | RULED 2026-11-25 | SAME | |
| James: *"… then anyone's image if public / all data is turned on."* | owner-rulings.md:479-481 | RULED 2026-11-25 | SAME | "Public" as an optional tier. |
| Keep the everyone's-versions list from the start. | owner-rulings.md:579-584 | RULED 2026-11-26 | SAME | |
| Public lists are newest first. | owner-rulings.md:522-523 | RULED 2026-11-25 | SAME | |
| Discovery output "MUST NOT: enter slot resolution; promote an author into a lens; satisfy a PROVEN-ABSENT check … or render unlabeled next to lens-resolved content". | read-lens-spec.md:456-458 | HISTORICAL entry point (2026-07-12) | Mixed | "Promote an author into a lens" = SAME as the PM's rule that the lens list and a place's community are never read from everyone (shared-paths-options.md:115-116). "Enter slot resolution" = CONFLICT (superseded) with the ruled "public" tier that picks a named entry (owner-rulings.md:479-481). |
| LC5: "the opt-in untrusted/discovery view is visually distinct and never the default render for a shared namespace". LC1: display the active lens chain. | read-lens-spec.md:470, 474 | HISTORICAL entry point | SAME | Matches "optional public" and "a view from everyone needs the reader's own act". Adds a rule tonight doesn't state: an everyone-sourced result must look different. |
| Settings never from everyone. | owner-rulings.md:851-856 | RULED 2026-12-08 | SAME as lens-read-gotchas.md:47 | |
| Which data kinds may be read from "everyone" (names, tags, versions, views, polls), and what "anyone's" returns for a name with several authors | owner-rulings.md:491-492 lists it as open; nothing else in scope | — | GAP | |

## T8. Links

| What the existing design says | File:line | Status, date | vs tonight | Note |
|---|---|---|---|---|
| Friendly `web3://efs.eth/path` resolves through ENS's ERC-6821 `contentcontract` record "including its effective chain override"; address fallback `web3://0x<adapter>:<chainId>/...`. | hierarchical-files-and-folders.md:342-347 | CURRENT-SPINE 2026-09-12 | GAP vs tonight | Tonight's papers don't discuss chain selection. The spine's answer: the chain comes from ENS or from `:<chainId>`. |
| The exact citation form "forbids ENS names … an omitted/default chain"; it pins chain, Core, Realm, block hash, route config, path hash. | hierarchical-files-and-folders.md:948-974 | CURRENT-SPINE | EXTENDS | This is the "permanent id link". Tonight: "Files keep a permanent id, which is the permalink" (folder-tag-community-space.md:87). |
| Two link forms: "mutable *path form* vs reproducible *citation form* (ID + explicit lenses + chain), git branch-vs-commit"; per-chain subdomains (ADR-0060); share links carry no `?lenses=`. | efs-v2-holistic-redesign.md:49; read-lens-spec.md:67-70, 426, 430-437 | HISTORICAL | SAME | |
| Link grammar: `?lenses=`/`?deny=` principal arrays "deleted"; "trust-adjacent keys ride the fragment"; "URL params may narrow, pin, or decorate; never relocate, never loosen". | lens-spec.md:87 | DRAFT 2026-07-28 | EXTENDS | Constrains any lens parameter tonight's links add. |
| James: *"Readable URIs seem like a good thing worth fighting for."* Direction: EFS syntax in the path (`<`, `>` "maybe"). | owner-rulings.md:400-401, 651-654 | RULED 2026-11-25 / direction 2026-11-26 | SAME | |
| Files gateways reserve only the query key `efs-control`; "No path prefix is reserved". | hierarchical-files-and-folders.md:246-249 | CURRENT-SPINE | CONFLICT (soft) | Conflicts with path syntax in the path and with `/efs/...` settings paths (T1). |
| The web3:// gateway serving shared paths (step 6) | shared-paths-options.md:91 | PM plan | EXTENDS | The spine's ERC-5219 adapter (hierarchical-files-and-folders.md:313-354) is the existing design for that step. |

---

## James already said this

Most important first.

1. **Shared, ownerless paths with ids from their words, no rename, only an alias.** Designed in July: "one
   derived-tagId space for paths/folders/tags", path permanence, "Rename/subsume = REDIRECT"
   (fable-handoff-v2-tag-core.md:68-72); paths as "permanent commitments, not mutable handles"
   (efs-v2-holistic-redesign.md:46). Tonight's model is this July model, which the September Files spine replaced
   (hierarchical-files-and-folders.md:9).
2. **A folder is a typed item attached to a path, may be empty, and holds per-author folder state.** This is the
   July "dirnode" (efs-v2-holistic-redesign.md:45). It is very likely what James means by "We ran into this
   problem in v1 and solved it" (owner-rulings.md:813-814).
3. **Bytes as an author-neutral shared reference point.** James ruled a sha256 → file index on 2026-07-15
   (owner-rulings.md:63) and delegated chunk dedup on 2026-09-10 (owner-rulings.md:315-325). The spine already has
   `ChunkTree/1` and `ByteDigest/1` with content-derived, author-neutral ids (core-architecture-candidate.md:137-145;
   hierarchical-files-and-folders.md:1084-1094). Proposed `blob/1` duplicates them.
4. **Config is sensitive and inherits down folders.** James ruled a sensitivity policy layer naming "admin config"
   and folder inheritance (owner-rulings.md:30-33). The July lens pass made config a strict gate read with closed
   author sets and no fallthrough (lens-read-gotchas.md:45-48).
5. **A View holds presentation and can never carry trust** (lens-spec.md:86). Tonight's `efs/view` and its guard
   repeat it.
6. **A lens that survives device loss and roams across devices** (owner-rulings.md:28; client-os-pressure-report.md:130).
7. **Named, subscribable lenses** (lens-as-LIST, efs-v2-holistic-redesign.md:51), and a slot for "the place's
   own entry" (AMBIENT/1 owner baseline per root, lens-spec.md:52).
8. **Path form versus permanent citation form** (efs-v2-holistic-redesign.md:49; read-lens-spec.md:67-70;
   hierarchical-files-and-folders.md:931-974).
9. **Everyone-sourced data never promotes anyone into the lens** (read-lens-spec.md:458). That is the PM's
   555229f rule.

## Conflicts, and things tonight's defaults should change

1. **The current Files spine contradicts tonight's model and isn't marked.** `hierarchical-files-and-folders.md`
   (created Directory Objects with publisher charters, renames that keep identity, lines 56-58, 401-429) and
   `testnet-files-mvp-plan.md:139` (move a folder, identities unchanged) are what the devs built to. Tonight removes
   created folders. The 2026-11-25 PM application in T-1 ("a folder stays a Files Type with a minted id … and
   renames", owner-rulings.md:389-391) is reversed too. Both need a superseded note and `Retirements.md` rows.
2. **A personal lens list saved to the chain is public unless designed otherwise.** Every design in scope says
   personal trust policy is local or encrypted by default (system-constitution.md:214-215;
   owner-decision-inbox.md:300-303; lens-spec.md:80; assumptions-and-requirements.md:118). The ruling
   (owner-rulings.md:818-820) doesn't say which. Ask James, or default the chain copy to encrypted.
3. **The "OS maintainer" sits above EFS defaults for every setting.** That is ambient vendor authority, which the
   requirements warn against (assumptions-and-requirements.md:120, 230 R-O4; efs-v2-holistic-redesign.md:59).
   Suggest limiting the maintainer to named setting keys, showing it in Settings (already planned), and making it
   replaceable by the user.
4. **`/efs/...` as real settings paths collides with a user folder named `efs`.** The designs proposed `~efs`
   as the collision-free control name (mountable-filesystem-semantics.md:426) and the spine reserves no path prefix
   (hierarchical-files-and-folders.md:246-247). Pick a reserved spelling (for example `~efs`) before data is
   written.
5. **Folded folder names against byte-exact file names.** D-B says "Files names stay unfolded"
   (owner-rulings.md:341-344) and the spine is case-sensitive (hierarchical-files-and-folders.md:181-183). The
   working default "the shared place is the folded form" (shared-paths-options.md:107-114) needs James's ruling,
   because a path segment is now both a folder (folded) and a file name (exact). Also, D-B's fold uses
   space→underscore (owner-rulings.md:343, kept at 557), while option 1's example is `humanode-projects`
   (shared-paths-options.md:48).
6. **What a tag attaches to.** The MVP plan puts tags on stable file Objects (testnet-files-mvp-plan.md:185-187).
   The working default puts them on the bytes. Record the change, and check it against the spine's closed target
   union (layered-type-system-and-data-abi.md:745-748). James's own words ask for both (owner-rulings.md:809-811).
7. **Unknown versus absent in the settings walk.** The July rule: an unknown-source or expired value stops; it
   doesn't fall through (lens-read-gotchas.md:47). The working default "if nothing found continue up"
   (owner-rulings.md:826) should only continue on a proven absence.
8. **The client default lens: a settings file or a published object.** LC2 required the shipped default to be an
   inspectable published object on EFS (read-lens-spec.md:471). The working default is a site settings file only
   (shared-paths-options.md:78-79). Both can hold: ship the file, and publish the same list.
9. **Old lens orders still in the designs.** Author-first `[segmentAddr, caller, system]`
   (efs-v2-holistic-redesign.md:50; read-lens-spec.md:59) and "discovery never enters slot resolution"
   (read-lens-spec.md:458) are overruled by 2026-11-25 and 2026-12-08 but not marked. Both files are already
   historical, so this matters less.
10. **Communities and polls are a GAP in this scope.** Nothing designs how a place names its community, folder
    polls or weights. The nearest existing mechanism is the mount config's own plans
    (hierarchical-files-and-folders.md:548-553), worth comparing with `efs/community` before building.
11. **Glossary and Architecture lag.** Glossary "Topic" (Glossary.md:244-249) predates T-2. There are no
    entries for Folder, View, Place, Community or the settings cascade. `Architecture/README.md` is a placeholder
    (lines 7-22) that still lists "default lens chain" as a candidate article (line 12).

---

## What was read, and what was not

Read in full: `Designs/efsv2/README.md`; `owner-rulings.md`; `lens-spec.md`; `efs-v2-holistic-redesign.md`;
`fs-pass-james-decisions.md`; `Glossary.md` sections cited; `Architecture/README.md` (first 30 lines of a short
file); the two 2026-12-08 comparison documents.

Read in part (headers plus the sections cited): `hierarchical-files-and-folders.md` (lines 1-707, 929-1000,
1080-1115, 1712-1738 of 2426); `read-lens-spec.md`; `lens-read-gotchas.md`; `Designs/efsv2/owner-decision-inbox.md`;
`core-architecture-candidate.md`; `layered-type-system-and-data-abi.md`; `system-constitution.md`;
`testnet-files-mvp-plan.md`; `assumptions-and-requirements.md`; `client-os-pressure-report.md`;
`mountable-filesystem-semantics.md`; `fable-handoff-v2-tag-core.md`; `deterministic-ids.md`; `identity.md`;
`ops-doctrine.md`; `human-overview.md`; `owner-guide.md`; `privacy-james-decisions.md`;
`privacy-pass-synthesis.md`; `lens-pass-synthesis.md`.

Searched by keyword only (not read): the remaining `Designs/efsv2/` files, including `kel.md`, `solana.md`,
the `exp-c0-*` profiles, `v2-contract-readiness-program.md`, `mvp-c0-genesis-manifest.md`,
`disposable-mvp-profile.md` and `ethereum-standards-and-execution-profile.md`. Search terms: loadConfig, cascade,
settings, preference, config, inherit, maintainer, distribution, vendor, `/efs/`, `~efs`, default lens, lens
list, everyone, discovery, community, poll, vote, theme, pane, presentation, dedup, content-address, publisher,
display name, petname, empty folder, rename, alias, web3://, chain. `Designs/owner-decision-inbox.md` and
`Open-Decisions.md` hold nothing on these topics beyond routing (Open-Decisions.md:52 lists V2-E2).
