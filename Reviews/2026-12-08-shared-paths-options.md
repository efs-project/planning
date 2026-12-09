# Shared paths: the options for James

**2026-12-08, late night, @pm.** One page that merges the three dev notes into James's decisions. Each question
has a recommendation. Nothing here is ruled until he answers.

**Answered the same night** ([[Designs/efsv2/owner-rulings]], "Layers, names per folder…"):

- 1, folders: a typed item attached to a path, which may be empty.
- 2, names: per folder, with a global name possible as well, and a display order like ENS > EFS name > address.
- 8, "Save my view": both this device and the chain.
- 9, the default lens list: in the client, and the user may save their own to the chain.
- Settings load device first, then chain, walking up the folders, with each lens author in order at each level.

Still open: 0 and 3–7.

Sources:

- Contracts: contracts-v2 `docs/design/shared-paths.md` on branch `fable/2026-12-08-shared-paths`, 2530b56.
  Section 15 holds its questions; section 14 the work.
- SDK: sdk-v2 `docs/design/shared-paths.md` on `docs/2026-12-08-shared-paths-analysis`, f2ac892. A first build of
  links and view reading is on `feat/2026-12-08-places`, f22741c.
- Client: client-v2 `docs/design/shared-paths.md` on `docs/shared-paths-analysis`, a0fb83f.
- His rulings so far: [[Designs/efsv2/owner-rulings]], 2026-12-08, all four sections.

## The headline

Most of his model is already built. Tags are already shared places nobody owns, and the chain's lists and readers
already work for a named file at any place. Only one validator rule stops `/humanode/test.txt` today. The kernel,
the ledger and the stores don't change in any option. The contracts dev is proving the one-rule claim with a test
tonight.

## The questions

0. **What do we show on Dec 15?** The whole model is about three weeks of work across the three devs: contracts
   about two weeks in seven steps, then the SDK, then the client's 4–6 days. So the choice is:
   - (i) today's build (library in the curators' folders), deployed to Testnet 5 this week;
   - (ii) a thin slice of the new model shown locally: a shared `/humanode/` that holds named files, with the
     vote through the Humanode community's lens. It is tight, and needs contracts steps 1–2, SDK attach and list,
     and a client listing;
   - (iii) the new model on Testnet 5, which won't be ready.

   **PM recommends (ii), with (i) kept ready as the fallback.** The current build already runs locally and
   rehearsed, so the fallback costs nothing extra.

1. **A folder is a shared path.** It shows in its parent because someone listed it there, and the lens decides
   whose listing a reader sees.
   - Two people's files in `/humanode/projects/` are in the same place.
   - Folder names become tag words: lower case, no spaces, so `humanode-projects`, with "Humanode projects" as the
     label people see.
   - No rename, only an alias (already ruled).
   - Why not "a folder is just a path": then anyone could make a path appear in every listing, and it could not be
     hidden.
   - **Recommend: yes.**
2. **A file's name lives where it is put, and a file may also carry a name of its own.**
   - "Tagged humanode, with the name test.txt" is one statement, so `/humanode/test.txt` is one direct lookup.
   - A nameless tag ("tagged clouds") lists the file under its own name if it has one, linked by its id.
   - A pure name tag on the file (his first instinct) would make `/humanode/test.txt` a search, not a lookup. For
     a common name like `README.md` that search has no bound, and the web3:// gateway could not serve it.
   - **Recommend: the name on the attachment, plus an optional own name.**
3. **Folders that one person creates go away entirely.** Nobody can rename or move a folder in one step, not even
   under their own address. An owned, movable bundle could come back later as its own Type if it is wanted.
   **Recommend: yes.**
4. **Under an address, sub-folders are that address's own tree.**
   - `/0xalice/notes/` is its own place under Alice. Anyone can attach there, and the reader still comes first in
     the lens. That is his Nov 25 example: "my image of a dog first, … then vitalik's image".
   - It is not the shared `/notes/` seen through Alice. That would put Bob's own `/notes/` files into Alice's home
     whenever Bob opened it.
   - It needs one new record Type.
   - **Recommend: yes.**
5. **"This folder and everything below" lists include files as well as tags.** About 0.06M gas more per folder
   level on each new file. Adding it later costs about nine times as much. **Recommend: yes.**
6. **The top of the tree is a place like any other, and holds only folders.** **Recommend: yes.**
7. **After the demo, a place names its community with a statement read through the lens**, so `/humanode/` points
   at the Humanode DAO's address. For the demo, the DAO's address sits in the default lens list (ruled).
   **Recommend: yes.**
8. **"Save my view"** goes on your own device, the way Finder works, or on chain. **Recommend: your device for
   now.** It is free, private and instant, and publishing a view can come later.
9. **The default lens list** lives in the website's settings file or in the deployed contracts. **Recommend: the
   website's settings file.** It is cheap to change, each site picks its own, and Settings shows it.

Settled, not asked: tags stay nameless; a trailing `/` means a folder; the view key is `efs/view`; anything a view
names (theme, images, poll) is read from that view's author only, so nobody can swap a community's stylesheet.

## The work, once answered

| Step | What | Size |
|---|---|---|
| 1–2 | A named file may sit under a path, and the root holds folders: one small release | ~2 days |
| 3–4 | Created folders removed; addresses get their own tree (`home-path/1`) | ~1 week |
| 5 | "And below" lists for files | ~2–3 days |
| 6 | The web3:// gateway serves shared paths (`web3://…/humanode/test.txt`) | ~3 days |
| 7 | Measure and document, at every release | ongoing |

The SDK builds attach, list and look-up as soon as steps 1–2 exist. The client follows the SDK: about 4–6 days for
the full views, less for a thin listing. The Humanode edition picks all of this up from main afterwards.

## Added later the same night

- **Bytes as their own record (contracts note dd5d330 §1.2).**
  - Today, stored bytes are already shared across authors. But no single id stands for "these bytes", and a tag
    attaches to the file, which has versions.
  - Proposed: `blob/1` = (hash algorithm, sha256, length), with its id taken from the bytes alone. This is v1's
    standalone DATA with the hash as its id. Tags, a global name and metadata attach to it, and a folder entry may
    point at a blob or a file.
  - **Question: does a tag attach to the bytes by default?** PM recommends yes, and the file for a document that
    gets new versions.
- **Folder names people type (contracts dev's feasibility answer: "yes, but").**
  - The folder entry's name is exactly what the person typed, for example "Meeting Notes". The shared place is the
    folded form, `meeting_notes`, so "Meeting notes" and "meeting Notes" land in the same place, and each author
    keeps their own capitals.
  - The "but": the chain cannot check that the name folds to the place. The SDK and the client check it, and the
    "everyone" view shows the real place beside a name that doesn't match.
  - Some names have no folder form ("C++ notes"); the fold rule must decide those.
  - **Question: use typed names this way?** PM recommends yes, over making people type `meeting-notes`.
- **Safety, settled by the PM** (Decisions.md 555229f): the lens list and a place's community are never read from
  "everyone", and a view from "everyone" needs the reader's own act.

## Working defaults (2026-12-08, late night, @pm)

James: "Don't wait on big changes if we need them … Feel free to ask me first but … we do need to build." Nothing
is deployed and everything runs locally, so the devs build to these until he objects. None is a ruling.

- **Dec 15:** a thin slice of the model, shown locally. His words: "I don't plan on deploying until we are ready.
  We can do everything locally for now." Today's build stays as the fallback.
- **Folder names:** the entry keeps what the person typed; the shared place is the folded form.
- **Names:** on the placement, plus an optional global name. Display order: this folder's name, then the global
  name, then a short id.
- **Bytes:** a `blob/1` record whose id comes from the bytes alone. Tags, a global name and metadata attach to
  the bytes (his words: "that binary can be tagged with a name and other metadata without being put into a
  folder"). Folder-specific names and metadata attach to the placement. File objects with versions stay, for
  documents that change.
- **From the page:** created folders go away (3); an address has its own tree (4); "and below" lists cover files
  (5); the root is a place that holds settings and sub-folders (6).

### Settings, the lens and a folder's look: one chain of trust

This puts his five statements of the night together. It is the PM's synthesis, for him to confirm.

1. **Settings** (`loadConfig`) come from this device, then the chain. On the chain the walk is deepest folder
   first, up to the root. At each folder only three authors count: the user, the OS maintainer, the EFS defaults
   (ruled). Never the lens, never "everyone".
   - Depth comes first, as he described it: a setting at `/humanode/` beats one at the root, whoever of the three
     set it. That is safe because the OS maintainer already ships the code the user runs. The fixed list keeps
     strangers out; the order inside it is a courtesy. The user overrides at any folder.
2. **Two settings feed the lens.**
   - `efs/lenslist`: the reader's base list.
   - `efs/community`: an address that belongs to a place. It is spliced into the lens right after the reader, the
     way an address is on its own page (ruled 2026-11-25).
   - This answers his open question, "How we know /humanode/ is associated with the DAO address": the OS
     maintainer says so with a setting at `/humanode/`, and the user can say otherwise. It also applies to
     everything below `/humanode/`.
   - It replaces H2 in the contracts note (a community read through the lens), which was circular: the lens would
     decide what goes into the lens.
3. **A folder's look is data** (`efs/view`: theme, panes, the poll). It is read through that lens with the same
   walk: the reader's saved view, then the community's, then a public one only if the reader asks, then the app's
   default. That is the order he gave first ("their own params … or go with the community … then public … then
   EFS defaults").
   - Two guards: a look can never change whom the reader trusts, and everything a look names is read from the
     look's author only.
4. **The OS maintainer** is the address named in the site's `efs.config.json`, shown in Settings. Locally it is
   the deployer.
5. **For the demo this is not a cheat.** The maintainer account sets `efs/community` at `/humanode/` to the
   Humanode community's account, and that account publishes the look and its poll. Putting the community in the
   client's default lens list stays the fallback.

### Corrections after the prior-designs check (same night)

See [[Reviews/2026-12-08-prior-designs-check/README]].

- **What a tag attaches to:** the whole file by default, and the exact bytes for a content tag ("clouds"). This
  is September's default from James's own examples. "The bytes by default" above is withdrawn. The bytes can
  still be tagged and named on their own, as he said tonight.
- **The settings walk has three rules from [[Ideas]] (2026-11-25):**
  - an unreadable level stops the walk and is never skipped;
  - a child can block inheritance with an explicit statement;
  - path-first or trust-first is chosen per kind of setting.
  "Depth comes first" above is therefore open, not settled. The SDK builds both orders as an option.
- **A file's display name:** use the order already in the tag model spec §3.7.
- **`blob/1`:** on hold until the contracts dev reconciles it with ChunkTree, Exact Blob and the sha256 lookup.

## For the tag talk (agenda, 2026-12-08 late night, @pm)

Collected from tonight's work so the talk has one list. Each has the PM's recommendation where there is one.

1. **Is `/humanode/` one place?** Since contracts step 1 the tag and the folder are the same id, and a view decides
   what shows (tags, named files, sub-paths). Recommended: yes, confirm it, which closes C1.
2. **Where "everyone" sits** in the lens list: before or after the defaults. James's order on 2026-12-08 put it
   after the community and before EFS defaults, and only if the reader turned it on.
3. **A bare `web3://` link to a file in a shared folder, with no lens named.** "Everyone" means the newest writer
   under that name can take over the link. Recommended: refuse and ask for a lens for now; it can be loosened
   later, and a loose rule cannot be tightened without breaking links.
4. **May the crowd hide what a lens supplies?** Drafted: no.
5. **What a tag attaches to:** the file by default, the exact version for a tag about content, the bytes once the
   Exact Blob exists. Confirm.
6. **Files at the root (`/test.txt`).** The contracts note recommends not in a first release, because a permission
   cannot be taken back. It is one more accepted parent if wanted.
7. **"We ran into this problem in v1 and solved it."** Does that mean v1's anchor: a name under a parent that
   exists once created, belongs to nobody and can be empty? This decides step 2 (folders as entries).
8. **Unicode:** admit code points not yet assigned (recommended) or refuse them.
9. **Links.** A link names the chain but not the EFS deployment on it; should the permanent form name both? And
   when do the old-link redirects go (they shadow topics named `files` and `r` on the default chain)?

**Closed the same night** (James, [[Designs/efsv2/owner-rulings|owner-rulings]] 2026-12-08): item 1 (one place,
many views); item 6 (files at the root are allowed); item 7 (it is v1's ADR-0038 rule: an explicit per-author
mark on a folder). Item 9 is partly settled: the working link shape is `#<chain>/~app/@lens/path;view?other`.
Still open: 2, 3, 4, 5, 8, and whether a link names the deployment.
