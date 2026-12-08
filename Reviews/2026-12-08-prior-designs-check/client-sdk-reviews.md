# Prior designs check: client, SDK, Ideas, Brainstorms and Reviews

**2026-12-08, late night. Read-only research for @pm.** It checks tonight's positions against what the vault
already says. Tonight's positions are taken from `Designs/efsv2/owner-rulings.md` "## 2026-12-08" (lines 712–866),
`Reviews/2026-12-08-shared-paths-options.md` (especially "Working defaults", lines 118–164) and
`Brainstorms/2026-12-08-folder-tag-community-space.md`.

**Scope covered:** every file in `Designs/clientv2/` (by search; see "Not read in full"), `Designs/sdkv2/`,
`Designs/media-library/`, the top-level `Designs/*.md`, `Ideas.md`, `Brainstorms/` (via `INDEX.md` plus the
July–December files), and the 2026-07 onward Reviews on tags, names, the files browser, the client OS, lenses and
settings. `Designs/efsv2/` belongs to the other agent. I cite only its `owner-rulings.md`.

**Added outside the listed scope, because the clientv2 README sends readers there:**

- `Designs/web-client-os/`. `Designs/clientv2/README.md:8-16` names it the active client spine.
- One section of `Designs/open-web-app-store/architecture.md`, which `Ideas.md` links to.

**Status labels:**

- **RULED:** an owner ruling, with where it is recorded.
- **CURRENT:** an accepted plan or agreed interface.
- **DRAFT/PROPOSAL:** a design or recommendation that has not been ruled.
- **HISTORICAL/HELD:** superseded, v1-era or under a hold.

The whole of `Designs/clientv2/` is HISTORICAL/HELD. The clientv2 README:8 marks the July set as evidence
("Greenfield product-layer correction (2026-08-12)"), and `Open-Decisions.md:21` says "no July client/OS question is
currently answerable". Every clientv2 row below carries that caveat.

**The comparison column** says how tonight relates to the earlier text: SAME, EXTENDS, CONFLICT or GAP (nothing
found).

---

## T1. Settings and config loading

| What the existing design says | File and line | Status, date | Vs tonight | Note |
|---|---|---|---|---|
| **James's own words, recorded:** *"when we look up the 'config value' /microsoft/windows/logo we check if windows has a logo first and if not we check the parent and iterate until we get to root. This allows us to form organizations and communities and have them set specific settings while their parent configures more general things."* The PM's reading is beside it: the first level with a value wins. | `Ideas.md:27-34` | DRAFT (parked idea; James's words), 2026-11-25. The decision sheet listed it under "Can wait" (`Reviews/2026-11-25-tag-decision-sheet.md:108`) | **SAME** (the path walk) | This is the "loadConfig" write-up that `owner-rulings.md:832` says the PM could not find. It was filed under "settings inherit", not "config" or "cascade". |
| Three design rules for when the idea is picked up: (1) **an UNKNOWN read stops the walk**; (2) **a child can block inheritance** with an explicit statement; (3) choose **path-first or trust-first** for each kind of setting before building. | `Ideas.md:36-39` | DRAFT, 2026-11-25 | **GAP in tonight's synthesis** | Tonight's "chain of trust" (`shared-paths-options.md:139-144`) says nothing about rules 1 and 2. |
| The tag prior-art verdict recommends **"trust before nearness"**: a more trusted author's value on the parent beats a less trusted author's value on the child, and within one author's tree the nearest value wins. **"Settings attach to places, never to words."** "Microsoft owns /microsoft" comes from a home or from scoped trust, never from the name. | `Ideas.md:41-43`; `Reviews/2026-11-25-tag-prior-art/README.md:67-82` | DRAFT (recommendation), 2026-11-25 | **CONFLICT** | The PM's working default is depth first: "a setting at `/humanode/` beats one at the root, whoever of the three set it" (`shared-paths-options.md:142-144`). That is the opposite order. James's own description tonight (`owner-rulings.md:821-829`: check all authors at `bar`, then go up) also reads as depth first, so he may have chosen this. Nobody has said so explicitly. |
| Where it lands: "the Settings/Admin center and kernel policy" in system-surfaces #14. | `Ideas.md:45` | DRAFT, 2026-11-25 | EXTENDS | |
| **Config source order (active client spine):** (1) built-in rescue defaults, (2) the locally accepted release, (3) the local activation and profile lock, (4) an **optional user-owned EFS profile, resolved after the reader starts**, (5) a one-shot session choice. It says "never apply a generic 'last writer wins' object merge". | `Designs/web-client-os/architecture-and-modules.md:812-826` | DRAFT (active spine; no implementation authorized), last touched 2026-08-26 | **EXTENDS / partial CONFLICT** | It matches "device, then chain" only in shape. Here the on-chain profile is **remote data that becomes effective only through an exact local import or activation decision** (`:836-839`). Tonight's ruling says a chain-saved default should "auto-populate to new devices" (`owner-rulings.md:818-820`). |
| **Composition law per field.** Trust fields are fixed. Capability, privacy and network fields can only narrow. "Replaceable user preference: Last explicit locally authorized layer may replace only fields whose schema declares replacement safe." Every effective value keeps its provenance: who set it and which alternatives lost. | `Designs/web-client-os/system-profiles-and-generations.md:646-660` | DRAFT, 2026-08-22 | **EXTENDS** | Tonight has one rule ("the first found wins"). The design asks for one law per kind of setting, which fits James's "There might be multiple types of config" (`owner-rulings.md:851`). |
| **James's direction:** *"A trusted OS configuration manager should let people retain and switch among whole-system profiles … Experts should be able to build a configuration once and share it broadly **without becoming permanent infrastructure or authority for its users**."* | `Designs/web-client-os/system-profiles-and-generations.md:30-33`; `Designs/web-client-os/README.md:126-131` | Owner direction recorded in a DRAFT, 2026-08-14/15 | **CONFLICT (tension)** | Tonight's "OS maintainer" is a standing address on the fixed settings list (`owner-rulings.md:851-853`). The August direction says a configuration's author must not become a standing authority. Reconcile: is the maintainer chosen by the user and replaceable, like a profile? |
| **James's direction:** a user should be able to bind an interface (for example torrent retrieval) to an implementation, "potentially represented in a **user-owned EFS configuration namespace**". | `Designs/web-client-os/README.md:51-54` | Owner direction recorded in a DRAFT, 2026-08 | **SAME** (settings stored as EFS data under the user) | |
| A projection like `/extensions/…`, `/system/shell`: "A **private/local overlay is required** because a public EFS tree would reveal installed modules, handlers, identities, and preferences." | `Designs/web-client-os/architecture-and-modules.md:849-864` | DRAFT, 2026-08-26 | **CONFLICT (privacy)** | Tonight puts settings on the chain by default for the user tier. This design says settings that reveal a person must have a local overlay. See also `Designs/web-client-os/privacy-and-agents.md:57`: "A public system profile is deliberate disclosure, never implicit sync." |
| Storage classes: a **local preference** (locale, theme, default account hint, handler policy) is "export/sync optionally; loss changes convenience, not public truth". | `Designs/web-client-os/privacy-and-agents.md:184-190` | DRAFT, 2026-08/09 | EXTENDS | |
| Settings/Admin center (#14) shows **three stores, labelled honestly**: local preferences ("this device, dies with eviction"), kernel policy ("roams via encrypted journal") and signed user policy ("public EFS records — carries the permanence warning"). "Never: silently promote a local preference to a signed record." | `Designs/clientv2/system-surfaces.md:43`, `:83` | HISTORICAL/HELD, 2026-07-07 | **EXTENDS** | Tonight has two tiers (device, chain). This design adds a private roaming tier and a permanence warning before anything is published. |
| The client handoff asks "What is a 'system setting' in EFS: local-only preference, signed user policy, lens/default-trust config …?" The admin center holds "default lenses, trusted package channels". | `Designs/clientv2/fable-client-v2-handoff.md:230`, `:324` | HISTORICAL/HELD, 2026-07-07 | GAP answered tonight | |
| **The July lens pass already split config from the social lens.** "GATE … never the social lens". "Security-config point reads: `EXACT(owner)`". Release authority is `PRIORITY_FIRST_PRESENT` over a **closed** roster. | `Reviews/2026-07-25-lens-pass-corpus/profiles-composition.md:21-31`, `:79-81` | HISTORICAL/HELD, 2026-07-28 | **SAME** in principle | Matches James's ruling that config is sensitive and is not read through the lens list (`owner-rulings.md:851-853`): a fixed, closed list of authors. |
| v1 SDK: *"For unrelated teams sharing a config path (e.g. `/swaps/maxSlippage`)"* the reader picks whose value to trust: the user (`msg.sender`), the DAO or feature owner, or the app itself. There is no shared registry. | `Designs/sdk-architecture.md:1225-1235`, `:1312` (Q6) | Q6 RULED by James 2026-05-28 for v1; HISTORICAL for v2 | **SAME** (shape) | The three choices are user, owner and app default, close to tonight's user, OS maintainer and EFS defaults. |
| `efs.config.json` is "public, validated configuration: RPC endpoints, the expected chain ID and deployment identity, and the profile". The operator supplies it, and it is not part of the release identity. | `Reviews/2026-09-26-client-v2-initialization-plan/README.md:224`, `:651` | CURRENT (accepted plan rev 2), 2026-09-26 | **EXTENDS** | The PM's working default puts the OS maintainer address in this file (`shared-paths-options.md:160-161`). That would make it the first trust root in an operator file. |
| From James: "The RPC list is user-configurable … **A settings store is in the MVP**". Networks are operator-defined (`efs.config.json`) and users edit their endpoints. | `Reviews/2026-11-24-m1-integration-brief.md:153` | CURRENT (agreed interface), 2026-11-24 | SAME | Device-level settings already exist. |
| The July OS default is "a **published-on-EFS endpoint-set record** … signed by a named curator", pinned in the closure. It extends the read-lens default (LC6) from lenses to endpoints. | `Designs/clientv2/network-privacy.md:148` | HISTORICAL/HELD, 2026-07-07 | EXTENDS | This is an earlier "OS maintainer" in all but name: a named curator signs the defaults that ship with the system. |
| A `/efs/…` or `~efs` settings folder. | searched `Designs/`, `Brainstorms/`, `Ideas.md`, `Reviews/2026-11-2*`, `2026-12-0*` | — | **GAP** | `~efs` is reserved for system links only (`Reviews/2026-11-25-tag-model-spec.md:209-220`). No design puts settings under `/efs/` or `~efs`. The only `/efs/logo` is a v1 example of a moving path reference (`Designs/sdk-architecture.md:1286`). |

## T2. The lens list

| What the existing design says | File and line | Status, date | Vs tonight | Note |
|---|---|---|---|---|
| v1 default lens chain (ADR-0039, accepted): `connectedAddress → viewedAddress → webOfTrust[] → systemLenses[] (tail: bootstrap curator + deployer)`. A `?lenses=` link replaces the whole list. | `Designs/sdk-architecture.md:1249-1258` | HISTORICAL (v1 accepted ADR), 2026-06-10 | **SAME** | It has the same shape as "user, the place, …, EFS defaults". v1 had no public tier. The deployer tail is the v1 "EFS defaults". |
| v1 default is the connected wallet ("The deployer default was the original bug"). | `Designs/sdk-architecture.md:1308` (Q4) | RULED by James 2026-05-28 for v1; HISTORICAL | SAME (the user on top) | |
| v1 against v2 defaults: v1 used the wallet, the viewed address, a web-of-trust placeholder, `EFS_CONTENT_LENS` and `SystemAccount` (ADR-0053). v2 uses "you, the place's owner, the link's `?lens=` or else the deployment's `defaultLensPrincipals`, then public". | `Reviews/2026-12-04-v1-v2-parity-matrix.md:98` | Reference, 2026-12-04 | SAME | v2 puts public **after** the defaults. Tonight puts it before them (see conflicts). |
| **James (v1):** *"any read should go through the lens system and work the same with a lens or everyone … All features."* `everyone` is always the last lens, and a blank list is `everyone` alone. | `Decisions.md:100` | RULED for v1, 2026-12-03 | **CONFLICT** on order; EXTENDS for config | Tonight's order is "optional public, **then** efs defaults" (`owner-rulings.md:727`). Tonight's later ruling keeps config out of the lens and out of "everyone" (`:851`). `owner-rulings.md:733-735` already flags the order difference. |
| **James's ruling:** when viewing a home, insert its address "in the middle", after the reader and before public. | `Designs/efsv2/owner-rulings.md:474-492` | RULED, 2026-11-25 | **SAME** | Tonight extends it from homes to "the place's own entry" (`owner-rulings.md:728-731`). |
| A per-route default: "**Every route carries a default Lens** (the route config's namespace plan)". A link needs `?lens=` only when the sharer's view differs. | `Reviews/2026-09-26-efs-v2-naming-reconciliation/README.md:109` | DRAFT/PROPOSAL (contracts dev), 2026-09-26 | **SAME** idea as a place-specific entry | An earlier form of "a place names its community". |
| Files UI: **"Prefer this author for this subtree"** is a lens designation proposed from Files and approved in the Lens/Trust manager. A lens preview ("try another pair of glasses") is "never persisted as the default". | `Designs/clientv2/file-browser-requirements.md:100`, `:102` | HISTORICAL/HELD, 2026-07-29 | **EXTENDS** | This is a per-subtree lens entry, the same thing as `efs/community` at a place, but chosen by the user. |
| **Default lens as a versioned object:** "The default lens is a versioned, referencable object", with "Mount this view". | `Designs/clientv2/file-browser-requirements.md:104` | HISTORICAL/HELD, 2026-07-29 | EXTENDS | Tonight's chain-saved lens list fits this. |
| Lens/Trust manager: user-facing "Trust Order", pin-and-diff on curator updates. "Local trust-order edits are kernel policy … *publishing* a lens is an ordinary write". | `Designs/clientv2/system-surfaces.md:71` | HISTORICAL/HELD, 2026-07-07 | **SAME** (both places) | Matches "default lens list: both places" (`owner-rulings.md:818-820`). |
| Open in July: "Should lens/trust config live as EFS records under the user's address (restorable, attestable after wipe) rather than Tier B config?" | `Designs/clientv2/persistence-and-sync.md:176` | HISTORICAL/HELD, 2026-07-22 | Answered tonight (yes, as well) | |
| Personas: "The user's own default lens lists `[primary, persona₁ … personaₙ]`." | `Designs/clientv2/wallet-and-actions.md:95` | HISTORICAL/HELD, 2026-07-07 | SUPERSEDED in part | The August direction says several controller keys "do not consume multiple Lens positions" (`Designs/web-client-os/README.md:61-71`, item 8). |
| A **View** is "a saved, linkable lens … + presentation config". `?lenses=`/`?deny=` link arrays were deleted. | `Reviews/2026-07-25-lens-pass-corpus/profiles-composition.md:23`; `Reviews/2026-07-25-lens-pass.md:27` | HISTORICAL/HELD, 2026-07-28 | View: **SAME**; link arrays: SUPERSEDED | `?lenses=` is accepted again by ruling tonight (`Reviews/2026-12-08-v2-alpha-feedback.md:29`, row 8). |
| "**The default lens is soft governance.** … Who is in the default lens is an open product question." | `Reviews/2026-11-25-tag-discussion-round-2.md:67`; `Reviews/2026-11-25-tag-model-spec.md:251-253`; `Reviews/2026-11-25-tag-decision-sheet.md:107` | DRAFT (open), 2026-11-25 | EXTENDS | Tonight answers where the list lives, not who is in it. |
| Lens policy (which lenses, the default, the trust UI) belongs to the client; the SDK only resolves lenses. | `Designs/sdk-vs-client-responsibilities.md:31` | HISTORICAL (v1), 2026-06 | SAME | Matches "default lens list should be part of the web client". |
| Saving a lens to the chain, inserting a place's address, named or published lenses. | — | — | Covered above | Personas: see wallet-and-actions above. |

## T3. Folders, tags, topics and paths

| What the existing design says | File and line | Status, date | Vs tonight | Note |
|---|---|---|---|---|
| **James:** *"A folder is a tag. Copyright is a tag. Tags are hierarchical so /car/tesla/ and /person/tesla/ are both Tesla tags but are distinct."* The data has "metadata like who published the data, who created it, what time etc with tags being the main operational layer". | `Reviews/2026-11-24-james-v2-mvp-brief.md:25` | Owner brief, 2026-11-24 (the PM notes that the tag model was then opened, `:13`) | **SAME** | Tonight's "/humanode/ is both the folder, tag, and community space" restates it. |
| **James:** *"tag is system and folder is app … when you go to /cars/ you see everything tagged with the /cars/ tag regardless of type. You can filter to certain types... and maybe folder is a type."* | `Reviews/2026-11-25-tag-discussion-round-2.md:15` | RULED as T-1 (owner-rulings 2026-11-25) | **SAME** | Tonight: "Bottom is EFS v2 data model > tags > app concepts (files and folders)" and "/clouds/ should list all items tagged cloud by default" (`owner-rulings.md:797-800`). |
| The PM's reading the same day: "Minted ids stay right for one thing: **folders**, which somebody creates, owns the naming of, and may rename." The spec says "A **folder** is a Files Type: a minted, renamable container". | `Reviews/2026-11-25-tag-discussion-round-2.md:27`, `:102`; `Reviews/2026-11-25-tag-model-spec.md:18` | HISTORICAL (PM reading, not James's words), 2026-11-25 | **CONFLICT** | James tonight: *"Folders can't 'belong' to anyone"* (`owner-rulings.md:744`). The owned folder was the PM's addition, not his. |
| "**A bare path is a topic; folders and named files live under an address.** … The realm's shared root folder gets no link of its own." Also: "**Opening a folder from a link shows its creator's files**". | `Reviews/2026-11-25-tag-decision-sheet.md:103`, `:99`; `Reviews/2026-11-25-tag-model-spec.md:215-217` | Reference (decision sheet built on the 2026-11-25 rulings), 2026-11-25 | **CONFLICT** | Tonight: named files at shared paths (`/humanode/test.txt`), the root is a place that holds settings and sub-folders (`shared-paths-options.md:132-133`), and folders have no owner. |
| **The v1 model was already a shared namespace.** "Paths are global; writes are attester-keyed." When two apps write `/shared/config`, they land in "parallel overlays at the same path string"; "Disambiguation is by **lens, not by path**". | `Designs/sdk-architecture.md:1218-1223` | HISTORICAL (v1), 2026-05-28 | **SAME** | James tonight: "This is a shared namespace that we browse via apps and lenses" (`owner-rulings.md:769-771`). v1 is the precedent he means. |
| **v1's answer to empty folders:** a shared path node (ANCHOR) plus per-author "**folder-visibility TAGs**". `mkdir` creates "the ancestor anchor chain + folder-visibility TAGs". | `Designs/sdk-architecture.md:146`, `:1057-1059` | HISTORICAL (v1), 2026-06 | **SAME** | This is most likely what James means by *"We ran into this problem in v1 and solved it"* (`owner-rulings.md:812-814`): a folder is the author's statement at a shared path, and it can be empty. |
| July: "`/pizza` the folder and `#pizza` the label are the same tagId" (`kinds-ruling.md:167`). Later documents retired it. | `git show e6de414:Reviews/2026-09-09-files-browser-mvp/tag-system-2026-09-10.md` lines 383-386 (folder no longer in the working tree) | HISTORICAL, 2026-07 (retired by 2026-09-10) | SAME idea as tonight | The other agent owns `efsv2/kinds-ruling.md`. |
| Rename and alias: "aliases point at object ids, never at names", so there are "no redirect chains". The rename dialog offers "keep the old name as an alias", off by default. | `Reviews/2026-09-26-efs-v2-naming-reconciliation/README.md:20`, `:115-122` | DRAFT/PROPOSAL, 2026-09-26 | **CONFLICT** (for shared paths) | Tonight: "To rename one, alias the new path to the old one" (`owner-rulings.md:782-784`). That is a path-to-path alias, which this proposal forbids. For topics, the 2026-11-25 spec uses "moved to" and "same as" statements read through the lens (`tag-discussion-round-3.md:32`). |
| A topic can never be renamed or moved; it is aliased instead. | `Reviews/2026-11-25-tag-discussion-round-2.md:108` | RULED (path identity), 2026-11-25 | **SAME** | Q5 tonight (`owner-rulings.md:782`). |
| **Folders are not authority.** "The visible folder is organization and discovery, not authority by itself … not from being able to place something under a path." "A folder/lens must not be mistaken for an authorization boundary." | `Brainstorms/2026-07-24-codex-folder-voting-use-case.md:55`, `:356` | Reference brainstorm, 2026-07-24 | **SAME** | It supports "folders belong to no one" and warns against a community gaining power from a path. |
| "Collections" in media: `OrderedCollection` / `OrderedEntry` (target + version + position + author). | `Designs/media-library/media-infrastructure.md:87-88` | DRAFT, 2026-08-14 | EXTENDS | An app-level typed container over shared items, like "folders are typed things made from a tag". |

## T4. File names

| What the existing design says | File and line | Status, date | Vs tonight | Note |
|---|---|---|---|---|
| **Display-name order for a file in a topic:** "A tag has no name. The display name of a file shown in a topic is, in order: the name its tagger gave it in their own home or folders; the name its creator gave it; the first name from the lens; else its media type and a short id." | `Reviews/2026-11-25-tag-model-spec.md:162-164` | Working spec (applies 2026-11-25 rulings; "PM default" where it goes further), 2026-11-25 | **SAME / EXTENDS** | The PM's working default tonight is "this folder's name, then the global name, then a short id" (`shared-paths-options.md:126`). The spec's order is richer (tagger, creator, lens, then media type) and already written. Use it. |
| **Address display order:** v1 shows the ENS reverse name, then the lens-scoped `name` property, then hex (ADR-0034). James (2026-12-03, for v1) said: ENS, then an EFS name, then the bare address. | `Reviews/2026-12-04-v1-v2-parity-matrix.md:126` | v1 built; James's words relayed 2026-12-03 | **SAME** | Tonight repeats "ENS > EFS names > raw address" (`owner-rulings.md:803-806`). v2 is "missing" this per the same row. |
| A file's name "lives on its named link in a folder or home, and a tag link has no name". Proposed: every file gets "a named spot in its author's home … and tags go on top (Gmail's All Mail plus labels)". | `Reviews/2026-11-25-tag-discussion-round-2.md:73`, `:149` | DRAFT (PM proposal), 2026-11-25 | **EXTENDS** | Close to "name on the placement, plus an optional global name". The 11-25 version gave every file a home placement in place of a global name. |
| Parked: "Whether a file's name is its own mechanism (as built: a case-sensitive name on a folder entry) or simply the last word of a path … no link addresses a named file through a topic." | `Reviews/2026-11-25-tag-decision-sheet.md:109`; `Reviews/2026-11-25-tag-model-spec.md:217` | Open, 2026-11-25 | Answered tonight in direction | |
| Names are byte-exact and case-sensitive (`files-name/2`). The lookup role is `keccak256(nameBytes)` on the folder entry. | `Reviews/2026-09-26-efs-v2-naming-reconciliation/README.md:50`, `:166` | DRAFT/PROPOSAL, later built (files-name/2, /3) | EXTENDS | Tonight's "folded place, typed name" (`shared-paths-options.md:107-114`) adds a folded shared place beside the exact name. |
| Names must be projection-stable for mounts. No display-name magic that can't round-trip. | `Designs/clientv2/file-browser-requirements.md:112` | HISTORICAL/HELD, 2026-07-29 | EXTENDS | This applies to any global-name fallback. |
| Path-segment display: "a path-level label from the lens, else the word-level label in the reader's language, else the word." | `Reviews/2026-11-25-tag-model-spec.md:151` | Working spec, 2026-11-26 | SAME | Covers folder names shown as labels (`shared-paths-options.md:48-49`). |

## T5. Bytes and content identity

| What the existing design says | File and line | Status, date | Vs tonight | Note |
|---|---|---|---|---|
| **Exact Blob:** "Every Exact Blob binds algorithm-tagged digest, exact length and, when needed, a chunk/range commitment independently of every Locator." | `Designs/media-library/media-infrastructure.md:52` (MEDIA-02) | DRAFT set; James ruled the shared media foundation 2026-08-14 (`Designs/media-library/owner-rulings.md:15-21`) | **SAME** | The proposed `blob/1 = (hash algorithm, sha256, length)` (`shared-paths-options.md:99-104`) is this object. |
| **Identity rules:** "Work is not bytes", "Representation is not exact blob", "**Post is not Work.** Two communities may create separate submissions for the same Work or Exact Blob, preserving uploader, source, discussion and moderation histories", "Locator is not identity", "Selection is not identity". | `Designs/media-library/media-infrastructure.md:92-104`; `Designs/media-library/booru-app.md:79` (BOORU-01) | DRAFT, 2026-08-14 | **EXTENDS** | This answers "what a tag attaches to" in more depth: a ClassificationClaim on a Post, a Work or an exact blob (`media-infrastructure.md:84`). Tags on the bytes alone lose the Post and Work layers. |
| **Three tag subjects from James's own examples:** an image tag is about *this version* (REVISION); "efs" on `/docs/efs.doc` is about *this file* (FILE); "whatever is at this path" is about the *location* (LOCATION). Defaults: "Tag file" = FILE; image-content annotations = REVISION. | `git show e6de414:Reviews/2026-09-09-files-browser-mvp/tag-system-2026-09-10.md` lines 343-361 | Experiment doc on a codex branch, not in the working tree, 2026-09-10 | **EXTENDS / partial CONFLICT** | The PM recommends the bytes by default (`shared-paths-options.md:104-106`). The September defaults (from James's examples) say FILE by default and REVISION for content. Tonight's "blob" is close to REVISION. Reconcile before ruling. |
| "**Tag drift.** A tag on a file outlives edits to the file. Safety-type tags may need to target a revision. The SDK takes either; the client chooses per tag." | `Reviews/2026-11-25-tag-model-spec.md:250` | Working spec, 2026-11-25 | EXTENDS | |
| v1 standalone DATA, with dedup by `contentHash` ("skip re-attest if dedup applies") and a "hardlink / dedup short-circuit" for re-uploaded identical bytes. | `Designs/sdk-architecture.md:734`; `Designs/sdk-minimal-clicks.md:120` | HISTORICAL (v1), 2026-06 | **SAME** | `shared-paths-options.md:103` already says "This is v1's standalone DATA with the hash as its id". |
| **Author vs publisher:** James says the data model has "metadata like who published the data, who created it, what time". | `Reviews/2026-11-24-james-v2-mvp-brief.md:25` | Owner brief, 2026-11-24 | SAME | Tonight: "The data attached to them can have a publisher, author, etc" (`owner-rulings.md:744-746`). |

## T6. A place's look and community

| What the existing design says | File and line | Status, date | Vs tonight | Note |
|---|---|---|---|---|
| **James:** "Content to the right of the tree view in columns which will serve as 'views' and be configurable later … EFS v1 has a README.md markdown view pane first then the file list then the selected file as the 3 panes." | `Reviews/2026-11-24-james-v2-mvp-brief.md:23` | Owner brief, 2026-11-24 | **SAME** | Tonight's no-config default is the "overview" pane, file list and default theme (`Brainstorms/2026-12-08-folder-tag-community-space.md:15-17`). |
| **James:** "A folder should be able to specify a CSS file so the same EFS link can open as a useful application". Changing the CSS must not require republishing records, and styling must not impersonate the source. | `Ideas.md:11-17` | DRAFT (James's direction; filename, binding and **inheritance** open), 2026-12-07 | **SAME** | Tonight's `efs/view` (theme, panes) is this. The idea leaves inheritance open, and tonight's path walk would answer it. |
| **Folder Presentation:** a `PresentationOffer` "cannot self-install, select itself as default, grant capabilities, or become Lens authority". CSS and theme data are "sanitized and confined from external URLs, Shell chrome, hidden security states". | `Designs/open-web-app-store/architecture.md:589-611` | DRAFT, 2026-08-15 | **SAME** (guards) | Matches the PM guard "a look can never change whom the reader trusts" (`shared-paths-options.md:158-159`). It adds a ban on external URLs in CSS. |
| **James:** theme packs "must not restyle security-critical **System Chrome** or weaken accessibility, readability, and trusted-surface cues". | `Ideas.md:338-342` | DRAFT (idea), 2026-07-23 | EXTENDS | A community theme needs this guard too. |
| **Folder policy for a community:** `organizationAuthority: principal: efs:example-community, control: 2-of-3`, moderators and poll rules in a signed policy at the folder. James's 2026-12-01 note asks for one advisory Humanode/Biomapper poll in one community folder. | `Brainstorms/2026-07-24-codex-folder-voting-use-case.md:138-160`, `:300-302` | Reference brainstorm, 2026-07-24 (James's note 2026-12-01) | **EXTENDS** | An earlier answer to "how a path is tied to a community/DAO" (`owner-rulings.md:776-781`): a signed policy names the principal. The PM's `efs/community` setting set by the OS maintainer (`shared-paths-options.md:145-152`) is a different answer. |
| Per-device versus synced view storage: there are three stores (local, roaming, signed public), and a local preference is never promoted to a signed record silently. | `Designs/clientv2/system-surfaces.md:83` | HISTORICAL/HELD, 2026-07-07 | **EXTENDS** | Tonight ruled "both" (`owner-rulings.md:815-817`). The July design adds a private roaming tier and the permanence warning. |
| The **"Save my view"** recommendation was "your device for now". | `Reviews/2026-12-08-shared-paths-options.md:76-77` | Superseded tonight by the RULED "both" | — | |
| **Tag votes:** "≥ 50% yes applies", "a lens's own tag wins" (v1, on chain, counter contract). | `Decisions.md:80` | RULED for v1, 2026-12-03 | EXTENDS | The brainstorm's question 3 (`Brainstorms/2026-12-08-folder-tag-community-space.md:44-45`) already points to it. |
| App choice per folder ("open with"), file handlers. | `Designs/clientv2/boot-and-profiles.md:187` (file_handlers, share_target on the generation manifest) | HISTORICAL/HELD, 2026-07-07 | GAP (per-folder app choice) | Only system-wide handler registration exists. Nothing picks an app per folder, except Presentation offers (above). |

## T7. The "everyone" (public) tier and outbound privacy

| What the existing design says | File and line | Status, date | Vs tonight | Note |
|---|---|---|---|---|
| **James:** *"I do want 'view everything anyone has tagged' is a core use case … a lot of people are going to want to go to /my/specific/folder/ and just 'view all'"*. | `Reviews/2026-11-25-tag-discussion-round-3.md:17` | RULED (owner-rulings 2026-11-25, view-all) | SAME | |
| Three views: Mine, Everyone (minus what lens authors hide) and Raw. "**Synonyms come only from the lens**, never from the public tier." | `Reviews/2026-11-25-tag-model-spec.md:21`, `:144` | Working spec, 2026-11-25/26 | **SAME** in principle | It is the precedent for "settings and the lens list are never read from everyone". |
| **James (v1):** everyone applies "everywhere", to every read, including the README. | `Decisions.md:100` | RULED for v1, 2026-12-03 | CONFLICT for config only | Tonight's ruling (`owner-rulings.md:851`) narrows this for config. Data is still read through the lens and "everyone". |
| Public-tier media opens on type, size and author, with nothing fetched until "Show preview". | `Reviews/2026-12-04-v1-v2-parity-matrix.md:101` | Built in v2 client; reference 2026-12-04 | SAME | A public-tier view or look should follow the same gate. |
| The client fetches bytes only through the user's own gateways by default. A publisher's `https://` location is "blocked by your settings", with a one-time "Load from <host>". | `Reviews/2026-11-24-m1-integration-brief.md:163` | CURRENT (agreed interface, PM-approved), 2026-11-24 | **CONFLICT (partly superseded)** | Tonight's alpha ruling: preset Swarm/IPFS/Arweave gateways are "used automatically and editable in Settings" (`Reviews/2026-12-08-v2-alpha-feedback.md:27`, row 6; `Decisions.md:64-66`). The https opt-in still stands. |
| "**Zero baked-in vendor endpoints**", a first-run "Choose how EFS reaches the network", and "First network use requires the ack". | `Designs/clientv2/network-privacy.md:148-154` | HISTORICAL/HELD, 2026-07-07 | **CONFLICT** | James's ruling on automatic default gateways supersedes it. Record that. |
| **James:** "no outside HTTP without a click". | memory, not found in my scope's files | — | not verified | I did not find this wording in the files I read. |

## T8. Links and routing

| What the existing design says | File and line | Status, date | Vs tonight | Note |
|---|---|---|---|---|
| Routes: `#/r/<realm>/~efs/o/<subject>[?lens=…]`, `#/r/<realm>/~efs/v/<record>`, `#/r/<realm>/<path>` ("path held for the folder ruling"). OS app routes are `#/<app>/<rest>`. `<realm>` comes from `efs.config.json`, and `eip155:<chainId>/0x<ledger>` is always accepted. | `Reviews/2026-11-24-m1-integration-brief.md:159-160` | CURRENT then; partly SUPERSEDED 2026-12-08 | CONFLICT (superseded) | Ruled tonight: "`#/` is the default chain, `#sep/` a chain by short name, `#<chainId>/` a chain by number … `?lenses=` is accepted. Old `#/r/…` links redirect." (`Reviews/2026-12-08-v2-alpha-feedback.md:29`, row 8) |
| Path, object and revision links, and the copy actions "Copy link", "Copy exact link" and "Copy permanent link". | `Reviews/2026-09-26-efs-v2-naming-reconciliation/README.md:100-112` | DRAFT/PROPOSAL, 2026-09-26 | **SAME** | Row 8 tonight: readable paths in the bar, and "Copy permanent link" copies the object link. |
| One grammar for client links and `web3://`. "A path that starts with a plain word is a topic everywhere. The gateway does not serve topics yet". `~` segments are for system actions. | `Reviews/2026-11-25-tag-model-spec.md:214-221` | Working spec, 2026-11-25/26 | **EXTENDS** | Shared-paths step 6 (`shared-paths-options.md:91`) would serve `web3://…/humanode/test.txt`, a named file under a plain-word path. That changes "a plain word is a topic". |
| OS link classes as fragment tags (`p` path, `c` citation, `gf` generation follow, `pr` permission prompt). "web3:// grammar … is canonical for *what a link names*". | `Designs/clientv2/boot-and-profiles.md:36-46` | HISTORICAL/HELD, 2026-07-07 | GAP tonight | |
| A URL "cannot silently … **persist a default**". | `Designs/web-client-os/architecture-and-modules.md:883-893` | DRAFT, 2026-08-26 | EXTENDS | A link's `?lenses=` must not overwrite the saved lens list. |
| Guest deep links: a link "should open directly into the smallest useful viewer — … without account creation, wallet connection … profile hydration". | `Ideas.md:209-224` | DRAFT (James's idea), 2026-07-28 | EXTENDS | Tonight's settings walk (device, chain, the path walk, three authors) adds reads to the guest path. Its cost needs a budget. |

---

## James already said this (most important first)

1. **The `loadConfig` path walk is already written down, in James's own words.** `Ideas.md:27-45` (2026-11-25):
   "/microsoft/windows/logo … check the parent and iterate until we get to root". A copy with the prior-art verdict is
   at `Reviews/2026-11-25-tag-prior-art/README.md:67-82`. `owner-rulings.md:832` says the PM could not find it. Link it.
   Bring its three rules into the synthesis: UNKNOWN stops the walk, a child can block inheritance, and choose path
   first or trust first.
2. **The shared namespace browsed through lenses, with empty folders, is v1's model.** Paths are global and writes are
   keyed by author (`Designs/sdk-architecture.md:1218-1223`). Folders were shared path nodes plus per-author
   folder-visibility tags, so a folder can be empty (`:146`, `:1057-1059`). This is the "we solved it in v1" that
   James refers to.
3. **"Tag is system, folder is app; /cars/ shows everything tagged, filter by type."** James said this on 2026-11-25
   (`Reviews/2026-11-25-tag-discussion-round-2.md:15`), and the "folder is a tag" brief came on 2026-11-24
   (`Reviews/2026-11-24-james-v2-mvp-brief.md:25`). Tonight's "keep the layers apart" restates both.
4. **Lens order "user, the place, …, EFS defaults."** v1 ADR-0039 (`Designs/sdk-architecture.md:1254`), James's
   2026-11-25 home ruling (`owner-rulings.md:474-492`) and the v2 build (`parity-matrix:98`).
5. **Display-name orders.** For addresses, ENS, then the EFS name, then hex (v1 and James on 2026-12-03,
   `Reviews/2026-12-04-v1-v2-parity-matrix.md:126`). For files in a topic, the tagger's name, then the creator's,
   then the lens, then type and short id (`Reviews/2026-11-25-tag-model-spec.md:164`).
6. **Bytes as their own record.** `ExactBlob` = digest + length (`Designs/media-library/media-infrastructure.md:52`,
   2026-08-14), and v1's standalone DATA with dedup (`Designs/sdk-architecture.md:734`).
7. **Panes and per-folder look.** The README / file list / selected-file panes "configurable later"
   (`Reviews/2026-11-24-james-v2-mvp-brief.md:23`) and folder stylesheets (`Ideas.md:11-17`, 2026-12-07).
8. **Config kept apart from the social lens, read from a closed list.** The July lens pass:
   `profiles-composition.md:21-31`, `:79-81` (GATE, `EXACT(owner)` for security config).
9. **Saving a lens and settings both on the device and on the chain.** `Designs/clientv2/system-surfaces.md:71`,
   `:83` (three stores, publishing a lens is an ordinary write) and `persistence-and-sync.md:176`.
10. **Per-subtree trust.** "Prefer this author for this subtree" (`Designs/clientv2/file-browser-requirements.md:102`)
    and "Every route carries a default Lens" (`Reviews/2026-09-26-efs-v2-naming-reconciliation/README.md:109`).

## Conflicts, and what tonight's defaults should change

1. **Depth first or trust first.** The 2026-11-25 recommendation is trust before nearness (`Ideas.md:41-43`;
   `tag-prior-art/README.md:79`). The PM's working default is depth first (`shared-paths-options.md:142-144`).
   James's own description tonight reads as depth first. Ask him to confirm it per kind of setting, as `Ideas.md:39`
   asked.
2. **UNKNOWN and blocking are missing from the settings walk.** Add "an unreadable level stops the walk with UNKNOWN"
   and "a child can block inheritance" (`Ideas.md:37-38`). Without them, a dead RPC at `/humanode/` silently shows
   the root's theme, community or lens list. That is the silent-absence bug class.
3. **The OS maintainer as a standing authority** conflicts with James's August direction that configuration authors
   must not become "permanent infrastructure or authority for its users"
   (`Designs/web-client-os/system-profiles-and-generations.md:30-33`). The July design used a named curator whose
   record is pinned in the release (`Designs/clientv2/network-privacy.md:148`). Recommend that the maintainer
   address be shown in Settings and replaceable by the user, and that the client pin what it ships.
4. **Chain-saved settings auto-populating new devices** conflicts with the active spine. There, a user's EFS profile
   "becomes effective only through an exact local import/activation decision"
   (`Designs/web-client-os/architecture-and-modules.md:836-839`), and public settings need a private overlay
   (`:862-864`; `privacy-and-agents.md:57`). The default should show what the chain carries, and the user accepts it
   on a new device. The UI must say that chain settings are public and permanent (`system-surfaces.md:83`).
5. **Public before or after EFS defaults.** It comes after them in the 2026-12-03 v1 ruling (`Decisions.md:100`) and
   in today's v2 build (`parity-matrix:98`). It comes before them in tonight's ruling (`owner-rulings.md:727`).
   `owner-rulings.md:733-735` already notes this. One order should be picked for data reads.
6. **Owned folders and "creator in the lens"** (`tag-decision-sheet.md:99`, `:103`; `tag-model-spec.md:18`, `:210`,
   `:215`) are superseded by "folders belong to no one". Those Reviews need a superseded note. So do client and SDK
   behaviour that adds a folder's creator to the lens.
7. **Rename by path alias.** Tonight's "alias the new path to the old one" (`owner-rulings.md:782-784`) conflicts with
   the September rule "aliases point at object ids, never at names"
   (`naming-reconciliation/README.md:20`, `:118-121`). For topics, the 2026-11-25 spec uses "moved to" and "same as"
   statements read through the lens. Pick one.
8. **What a tag attaches to.** The PM default is the bytes. The September defaults from James's examples are "Tag
   file" = FILE and content annotations = REVISION (tag-system doc at `e6de414`, lines 343-361). The media design
   keeps Post, Work and Blob apart (`media-infrastructure.md:92-104`). Put the three-subject model in front of James
   before ruling "bytes by default".
9. **"A plain-word path is a topic everywhere"** (`tag-model-spec.md:216`) and "the shared root folder has no link"
   (`:215`) change once named files sit at `/humanode/test.txt` and the root becomes a place. The gateway and link
   specs need updating together.
10. **Gateway privacy.** `Designs/clientv2/network-privacy.md:148-154` and M1 D14
    (`m1-integration-brief.md:163`) are superseded by tonight's automatic default gateways (alpha row 6). Record that
    in the M1 brief's table so devs stop citing the old default.
11. **Community binding.** The July brainstorm ties a community to a folder with a signed folder policy that names the
    principal (`folder-voting-use-case.md:138-160`). The PM's synthesis uses an `efs/community` setting written by
    the OS maintainer. Both are open. Note that a folder is not an authorization boundary (`:55`, `:356`).

## Not read in full

These were read by search and by the sections named, not line by line:

- `Designs/sdk-architecture.md` (1450 lines; read 1-16, 1214-1312, plus grep);
- `Designs/clientv2/` except README, the system-surfaces lines cited and the file-browser-requirements sections read;
- `Designs/web-client-os/` (about 10.5k lines; config and privacy sections only);
- `Reviews/2026-07-11-efsv2-lens-architecture-and-scale-review.md` (2258 lines; header only);
- `Reviews/2026-11-25-tag-model-spec.md` (sections read: 1-21, 160-256 and the grep hits);
- the July corpora under `Reviews/2026-07-07-clientv2-corpus/` and `2026-07-25-lens-pass-corpus/` (only
  `profiles-composition.md` §1);
- `Reviews/2026-09-12-efs-path-decision/` (searched only).

`Reviews/2026-09-09-files-browser-mvp/` is no longer in the working tree. I read its tag document from git (`e6de414`).
I did not search contracts ADRs (ADR-0039, ADR-0053 SystemAccount) or `Designs/efsv2/` beyond `owner-rulings.md`.
