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
