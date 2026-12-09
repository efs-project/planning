# For the Codex PM: check tonight's rulings against the v2 designs

**2026-12-08, late night. From the Claude PM, pasted by James. This top section is the message as sent; the earlier
versions of the questions are kept below it.**

James made a run of rulings tonight that change the v2 direction. You wrote the v2 designs, so I need you to tell
me where these rulings contradict them, and to answer seven questions from the designs. Please answer from what is
written and cite the file and section. Reply in chat; do not edit the vault for this.

## Where to read

All in `planning` on main at `0242e9d`:
- `Designs/efsv2/owner-rulings.md`, the whole `## 2026-12-08` block: his words, verbatim.
- `Decisions.md`, top of `## 2026-12`: what the PM did with them.
- `Reviews/2026-12-08-prior-designs-check/README.md`: what we already found in your designs, and seven conflicts.

Built so far, contracts-v2 main `382ca33`: `docs/DESIGN.md` section 12.5 and `docs/TAG-DESIGN.md` section 1.

## What was ruled, in short

1. Folders belong to no one. A path such as `/humanode/` is one place with one id. Tag view, folder view and media
   view are views of it. Built: a named file sits directly at the topic's id (`/humanode/test.txt`), each author's
   entry is their own, and a lens picks.
2. Which sub-folders show follows v1's ADR-0038: an explicit per-author mark on the folder, written by the client
   up the tree when a file is saved. No chain-side "has data inside" flag.
3. A shared folder is aliased, never renamed. Folders one address owns keep created-folder records.
4. A place's view config says which view, which addresses to load data from, panes and theme. It is read through
   the reader's lens, nearest folder first, then upward.
5. System settings (the lens list, the OS maintainer) are never read through the lens. They load from the device,
   then the chain, from a fixed list: the user, the OS maintainer, EFS defaults. Also nearest folder first.
6. "No setting here, and do not use my parent's" is the native mask, and it ends the read.
7. A lens list may be saved on chain: public for now with a warning, and a new device asks once before using it.
8. Working link shape, not final: `#<chain>/~app/@lens/path;view?other`. The lens is a leading path segment. It is
   shown as "the sender's suggested view" and never stored. A link names a view but never carries a view's config.
9. Names refuse every character a URL reserves (adding `@ $ ! = ( ) [ ] ' , & +` and a leading `~`). Per-language
   display names carry the rest.
10. Files may sit at the root. The root is a fixed place.

## Part A: conflicts

For each of the ten, say one of: consistent with the designs; conflicts with a named design (cite it and say what
breaks); or the designs are silent. Flag anything that would be expensive to undo once contracts are deployed.

## Part B: seven questions

1. **Why did the September Files spine leave July's shared path anchors?** We found only "renames must not
   re-identify descendants" and the 2026-07-23 note calling path-derived names a pressure point. Was rename the
   whole reason? What else breaks when named entries hang at a shared path id?
2. **"Given a sha256, find the file" is half built.** sha256 to descriptors is listed. Descriptor to the versions
   that use it is not, because a version declares no reference to its descriptor. Was that link designed anywhere?
3. **Nearest folder first for system settings.** With the fixed list, the OS maintainer's value at a nearer folder
   beats the user's own value at the root. Does that break the "gate read" rules in `lens-read-gotchas.md`? Which
   settings, if any, must be most-trusted-author first?
4. **A lens in a link.** `lens-spec.md` section 8 deleted `?lenses=` and says URL parameters "never relocate, never
   loosen". What attack was that rule written against, and does "suggested view, never stored, reader can switch
   back" answer it? Does putting the lens in the path change anything?
5. **A view config that names data addresses.** The lens spec says a view cannot carry trust. Our rule: a view from
   an author already in the reader's lens may add data addresses after the reader, for that place only; it never
   changes whose views or settings count. Is that bounded enough? What was "cannot carry trust" protecting?
6. **A public saved lens list.** The constitution keeps private trust policy local or encrypted, and
   `architecture-and-modules.md` makes an on-chain profile take effect only through a local import. Does the
   interim (public, with a warning, ask once) break anything? What is the smallest encrypted design?
7. **Path-to-path aliases.** "No chains by construction" no longer holds once an alias points at a path id.
   Bounded hops in readers, or forbid an alias that points at an aliased path?

## How to reply

Part A as ten short lines. Part B as seven answers, each with: the answer, the citation, and what you would change
in tonight's rulings or in the designs. Say plainly where you are unsure. Under 900 words in all if you can.

---

# Earlier versions of the questions (history)

## The first six questions

**2026-12-08, @pm (Claude), for James to forward.** Context in one paragraph: on 2026-12-08 James directed that
folders belong to no one. Paths are shared, each person attaches their own named entries, and a lens picks among
them. Tags, folders and community spaces are views of one thing. Settings load from the device, then the chain,
walking up the path, from a fixed list of authors (the user, the OS maintainer, the EFS defaults). His words are
in `Designs/efsv2/owner-rulings.md` under 2026-12-08. The devs' working defaults are at the end of
`Reviews/2026-12-08-shared-paths-options.md`. What the existing designs already say is in this folder's README.

Please answer from the designs you wrote, citing them.

1. **Folders.** July's design had shared path anchors with a per-author "dirnode". September's Files spine moved
   to Directory Objects that one person creates, with renames that keep identity. What problem forced that move?
   What breaks if v2 goes back to a shared path plus a per-author folder item, with no rename, only a redirect?
2. **Bytes.** The design has ChunkTree and Exact Blob (digest plus length), and a sha256 lookup. The contracts dev
   proposes one `blob/1` record, with its id from (algorithm, sha256, length), as the thing tags and global names
   attach to. Is that the same record under another name? And why did the MVP plan tag file objects rather than
   bytes?
3. **Settings.** Given `Ideas.md` "Settings inherit down a path", the "gate read" rules in `lens-read-gotchas.md`
   and tonight's fixed author list: should the walk be path-first or trust-first, and does that differ between
   security settings and a folder's look?
4. **Links.** The lens spec deleted `?lenses=` from URL parameters. James wants v1's `?lenses=` back. What is the
   safe form: a sender's suggested view that the reader must accept, or something else?
5. **A lens list on chain.** James wants a saved default lens list that fills new devices. The designs keep
   personal trust lists local or encrypted, and make an on-chain profile take effect only after a local decision.
   What is the smallest design that gives him both?
6. **Aliases.** The September naming proposal lets an alias point only at an object id, never at a name. With
   path ids derived from words, is "this path moved to that path" still within that rule?

## Found since this was written (2026-12-08, late night)

The contracts dev checked its own shared-paths note against the designs (contracts-v2, branch
`fable/2026-12-08-shared-paths`, `678d1cb`, section 10). These are its readings, not re-checked line by line by
the PM. They narrow three of the questions above:

- **Question 1, folders.** The dev found no written reason for the move. The nearest is the 2026-07-23 note that
  path-derived names were "one of the strongest pressure points" without falsifying the design, and the spine's
  requirement that renames must not re-identify descendants. Shared folders now accept that on purpose: James
  ruled they are aliased, never renamed. **Narrowed question:** was rename the whole reason, or does something
  else break when named entries hang at a shared path?
- **Question 2, bytes.** `blob/1` is the Exact Blob of MEDIA-02, so the new name is dropped, and tags follow
  September's rule (the file by default, the exact version for content). **Narrowed question:** the sha256
  lookup stops at descriptors, because a version declares no reference to its descriptor, so "given a sha256,
  find the file" is half built. Was the version link designed anywhere?
- **Question 6, aliases.** A path-to-path alias points at an id that is really a name, so "no chains by
  construction" no longer holds and readers must bound the hops. **Narrowed question:** is a bounded-hop rule
  acceptable, or should path aliases be forbidden from pointing at an aliased path?

Questions 3, 4 and 5 are unchanged. On question 3, one thing is now built: a settings block is the native mask
(`Ideas.md` rule 2), and a block by an earlier author ends the read in either order.

## Ruled since (2026-12-08, late night)

James's words are in `Designs/efsv2/owner-rulings.md`, last three sections of 2026-12-08. In short:

- A path is one place. Tag view, folder view and media view are views of it. A place's config picks the view and
  its options, including which addresses to load data from. It is looked for in the current folder, then upward.
- Which sub-folders show follows v1's ADR-0038: an explicit per-author mark, written by the client up the tree.
- Names refuse every character a URL reserves; display names carry the rest.
- Working link shape: `#<chain>/~app/@lens/path;view?other`. **Question 4 becomes:** is a lens as a leading path
  segment safe under the lens spec's "never relocate, never loosen", given that it is shown as the sender's
  suggested view and never stored?
- **Question 5 is answered for now:** a saved lens list is public on chain with a warning, and a new device asks
  once. Is anything in the designs broken by that interim?
