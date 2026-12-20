# client-v2 views inventory

Builder-side gaps against [View contract v0](./2026-12-20-view-contract-v0.md), with consumer journeys [client-v2 issue 199](https://github.com/efs-project/client-v2/issues/199) (address homes) and [client-v2 issue 200](https://github.com/efs-project/client-v2/issues/200) (counted discussions). Facts are about [client-v2](https://github.com/efs-project/client-v2/tree/42d305a3) at 42d305a3: every path below is in that repo, not in this vault.

What this is: an inventory of today's File Browser panes and parts, as input to the "everything is a view" design and the View contract v0 draft.

- Commit: client-v2 main `42d305a3`.
- Date: 2026-12-20.
- Read-only. Facts with file:line. No contract proposals beyond the Judgment page.
- SDK sources read: the vendored tarball `vendor/efs-sdk-0.0.0-c86c917.tgz` (its packed `package/src/`). The worktree has no `node_modules`. SDK citations read `vendor/…tgz: package/src/<file>:<line>`.
- Paths are relative to `apps/web/src/` unless they start with `tests/`, `tools/`, `docs/`, `vendor/` or `apps/web/public/`.

## The frame everything sits in

- One app ships: `files` (apps/registry.ts:4-9). It mounts three panes, `wiki`, `files` (titled Data), `preview` (titled Selected item) (apps/files/entry.ts:82-84, 791-856). Governance is no longer a pane: it is a Data View (apps/files/data-views.ts:77-84).
- Every pane is a `ViewDescriptor` whose `create(scope)` returns an element (shell/apps.ts:81-139). It gets no subject or options. Each pane's state reaches it through closures over one `Shared` object (apps/files/entry.ts:90-185, 811, 825, 853).
- The shell lays out `resolveLayout(slot.mount.defaultLayout, …)` (shell/shell.ts:1155). No stored layout is read. Only divider widths are kept (`savedWidths`, shell/shell.ts:1163; docs/design/shell.md "Divider widths").
- The pane host creates a view's element the first time it is shown and keeps it (shell/pane-host.ts:264-272). Tabbed panes render every non-hidden view in a `wa-tab-panel` (shell/pane-host.ts:379), so every non-hidden view exists once the app is mounted.
- The panes get `dataViews.host`, not the shell's host (apps/files/entry.ts:573-574). Its `location` has the `;view` slot taken out, and its `openLink` keeps the View in use (apps/files/view-slot.ts:72-96). `openRoute` is not wrapped (apps/files/view-slot.ts:87-96 spreads `...host`).
- The folder theme is the app's `area` (shell/apps.ts:511-517). The shell wraps the whole pane host in `.efs-area[data-efs-theme]` (shell/shell.ts:1147-1153), so a voted theme styles all three panes.

---

## Unit: the Wiki pane

1. **Subject:** a folder, a shared path, or the shared root, as `folderPage` (the Data pane's published listing when it is a folder page) (apps/files/wiki.ts:200-203; apps/files/entry.ts:660-663). Not a bare address: `notFolder` keeps a `home` place out (apps/files/folder-model.ts:68-70), and `wikiWritable` refuses one (apps/files/wiki-write.ts:64-72).
2. **Reads:**
   - Shared: the page row comes from `wikiPages.wikiAt` (apps/files/wiki.ts:206-213). That service answers from the listing's rows when it can (apps/files/wiki-page.ts:7-10, 169-173). Otherwise it calls `listFolder` itself, unfiltered, in the place Lens (apps/files/wiki-page.ts:95, 176-178).
   - Shared: the front page and the look come from place settings, `settingFor(place, 'front-page' | 'theme')`. The settings are found by `lookupEntry`, one per setting name (apps/files/place-settings.ts:1-10, 112, 138-141, 229-234). Outcomes come from the hidden setting reader in the Data pane (below).
   - Shared: the theme bytes, read by look.ts through `loadTheme`: `openFile` by revision, then `readBytes` (apps/files/theme-load.ts:114-130).
   - Shared: last-seen (`lastSeen.record`, `rememberSoon`) (apps/files/wiki.ts:276-297, 351-360).
   - Own: the page text, `openFile` plus `readBytes` through `runPreview` (apps/files/wiki.ts:73-76, 497-541). The front page's revision through `#readPage` (apps/files/wiki.ts:262-274).
   - Own: a re-read after its own `files.edit` or `files.adopt` save lands (apps/files/wiki.ts:234-253).
   - Rule: `wiki.md` outranks `README.md`, each exact first, then in any case, files only (apps/files/folder-model.ts:81-88).
3. **Draws:** the Markdown page inside the folder's themed area (`efs-files-folder-view`), plus one line about the vote: "Chosen by vote" or stale (apps/files/wiki.ts:760-800, 826-863; ui/messages/en.json:70, 75). "See the vote" opens Governance (apps/files/wiki.ts:896-898). It also draws a "Last seen, checking" body (apps/files/wiki.ts:386-397) and the no-front-page line with "Write the front page" (apps/files/wiki.ts:629-664).
   - Host must keep: "Chosen by vote" and "as last read" (stale and last-seen) labels. The Plain view switch, which is the reader's escape from a voted look, is a header action, chrome outside the themed area (apps/files/wiki.ts:681-730; apps/files/entry.ts:812-813).
4. **Keeps:**
   - State: `#readme`, `#frontRead`, `#frontLast` (holds the last page while a new winner reads), `#generation`, `#remembered` (apps/files/wiki.ts:175-194).
   - Last-seen: writes `wiki` parts and drops them when gone (apps/files/wiki.ts:276-297). The store is `efs-last-seen`, never on a shared gateway (apps/files/last-seen-service.ts:85-86).
   - Plain view: the reader's setting per network, `plainViews` in the settings record (shell/shell.ts:698-702, 942-965).
   - Layout: `quiet` shrinks it to its floor when there is no front page (apps/files/entry.ts:802-810). Caps come from `MIN_REM`, `IDEAL_REM` and `PROSE_MAX_REM` (apps/files/entry.ts:798-800).
5. **Assumes about neighbours:**
   - Reads `shared.shown`, which the Data pane's listing writes (apps/files/wiki.ts:200-203; apps/files/listing.ts:476-478).
   - Hidden at a place until the listing publishes a page, unless last-seen or a failed read keeps it (apps/files/entry.ts:962-975).
   - Its theme and front-page outcome depend on the hidden setting reader inside the Data pane's box (apps/files/entry.ts:245-263, 319, 414).
   - Edit wiki page asks the Selected item to open its editor through `nav.editOnOpen` (apps/files/wiki.ts:543-554).
   - A reveal brings it forward when the Selected item asks (`wikiAsked`) (apps/files/entry.ts:221-235, 759-769).
6. **Address:** reads the bare link. Writes none of its own slots. "See the vote" opens `withView(at, 'governance')` (apps/files/entry.ts:193-204). Edit opens the page's file link (apps/files/wiki.ts:553). Markdown links go through `resolveMarkdownLink` (apps/files/wiki.ts:542).
7. **Sends:**
   - "Write the front page" calls `writeWikiPage`, which starts the composer. The write itself is the Selected item editor's (apps/files/wiki.ts:640-645; apps/files/wiki-write.ts:45).
   - Plain view calls `host.setPlainView`, a local setting with no wallet (apps/files/wiki.ts:724).
   - Edit wiki page goes to the Preview editor (apps/files/wiki.ts:545-554).
   - It sends nothing to the wallet itself.
8. **Pinned by:**
   - e2e: tests/e2e/front-page.spec.ts, folder-themes.spec.ts, backdrop.spec.ts, data-views.spec.ts (`client-wiki-no-front`, tests/e2e/data-views.spec.ts:38), folders.spec.ts, layout.spec.ts, humanode-panes.spec.ts, governance-rows.spec.ts, count-chain.spec.ts, start-poll.spec.ts, root-file-place.spec.ts, privacy-security.spec.ts (all name the Wiki).
   - Unit: apps/files/wiki-page.test.ts, front-page.test.ts, look.test.ts, look-last-seen.test.ts, last-seen.test.ts, last-seen-db.test.ts, markdown.test.ts, place-settings.test.ts, theme-*.test.ts.
   - Transcripts: every folder-opening case, because the Wiki's reads ride every folder visit (see "Transcripts" below).

## Unit: the Data pane (shell of the four Views)

1. **Subject:** a place: a folder, shared path, tag or address (`shared.place`, `shared.folderPage`) (apps/files/entry.ts:586-591, 660-663).
2. **Reads:** the pane is a box of eight elements (apps/files/entry.ts:297-444, 414): View bar, Overview head, listing, subfolders, subpaths, topic, word, hidden setting reader.
   - Listing: `listFolder` (apps/files/listing.ts:153-156; apps/files/folder-model.ts:216, 248), with the kind filter as SDK `kinds` (apps/files/listing.ts:869-872, 899-905). Also `listRemoved` (apps/files/removed-list.ts:112-113) and `openFile` for featured revisions (apps/files/listing.ts:322-330).
   - Subfolders: `subFolders` with groups `marked` (apps/files/subfolders.ts:190-200). Subpaths: `topicChildren` (apps/files/subpaths.ts:134-135).
   - Shared out: its rows become `shared.shown`, the input for the Wiki, wiki pages, place settings key, look, last-seen and the Selected item (apps/files/entry.ts:614, 632-665).
   - Shared: `PlaceServicesHub`, with the Selected item (apps/files/place-services.ts:1-8; apps/files/listing.ts:997-1003).
3. **Draws:** the View bar, a `wa-radio-group` of button radios (apps/files/data-views-bar.ts:35-66). The head, which is the one reader notice (apps/files/entry.ts:305-318). Then the View in effect (apps/files/entry.ts:415-430).
   - Host must keep: "This file was opened by its link…" (`files.list.notBrowsing`, apps/files/listing.ts:1851; ui/messages/en.json:131). Who owns each row, the person's own included (apps/files/listing.ts:1-9).
4. **Keeps:**
   - Listing state: `#kind`, `#also`, `#sort`, `#selected` (multi-select), `#showRemoved`, `#removed`, `#compact` (apps/files/listing.ts:304-313, 334-360).
   - View slot state: `atRoot` and `chosen` (apps/files/view-slot.ts:48-51).
   - Tag views: `topicView` (apps/files/entry.ts:690).
   - Device settings: `folderView` for list or icons, details, show hidden or system (shell/shell.ts:672-676, 966-990).
   - Layout: `role: 'list'` (apps/files/entry.ts:824).
5. **Assumes about neighbours:**
   - It is the only writer of `shared.shown` (apps/files/listing.ts:476-478).
   - It hosts the setting reader for the Wiki and theme (apps/files/entry.ts:319).
   - Siblings are wired by property: `list.folders = subfolders.folders`, `list.othersLeft`, `list.taggedHere = topic.taggedHere`, `list.showTagged` (apps/files/entry.ts:354-364, 412).
   - Rows draw through `RowContext`: host, efs, folder, place, `lensFor`, `select`, `services`, `standard`, `selected`, `layout` (apps/files/data-types.ts:52-75; apps/files/listing.ts:960-994).
6. **Address:**
   - Reads and writes `;view`. `setView` pushes a history entry (apps/files/view-slot.ts:101-113). Files writes none (apps/files/data-views.ts:184-190).
   - Selecting a row opens `fileLink(folder, name, subject)` or a folder's object link (apps/files/listing.ts:1036-1048).
   - Follows a rename or move of the open file with `openLink(…, { replace: true })` (apps/files/listing.ts:504-536).
   - Lens: a listing never takes a link's Lens (docs/design/links.md:175-176; apps/files/listing.ts:840).
7. **Sends** (all through `efs-files-folder-save`, placed inside the listing, apps/files/listing.ts:2214-2227):
   - `#ask` with `createFolder`, `createFile` (text, upload), `videoLink`, `rename`, `move`, `remove`, `restore`, `hide`, `unhide`, `tag` (apps/files/listing.ts:683, 700, 726, 1152-1172, 1308-1368, 1547-1560, 1765-1795).
   - Subfolders sends `folderMark` (apps/files/subfolders.ts:231-232). "Start a poll" opens `efs-files-poll-start` (apps/files/listing.ts:2320).
   - Plan and send: `planRequest` (apps/files/folder-requests.ts:370-490), then `writer.runSequence` or `writer.resume` (apps/files/folder-save.ts:1453-1455), then `saving.track` (apps/files/folder-save.ts:1589).
   - Swarm uploads go through `uploadToSwarm` (apps/files/folder-save.ts:2363).
8. **Pinned by:**
   - e2e: tests/e2e/data-views.spec.ts, folders.spec.ts, folder-writes.spec.ts (48 named cases), a11y-files.spec.ts, layout.spec.ts, app-layout.spec.ts, tags.spec.ts, shared-folders.spec.ts, folder-is-path.spec.ts, gallery.spec.ts, media.spec.ts, governance-rows.spec.ts.
   - Unit: apps/files/data-views.test.ts, view-slot.test.ts, folder-model.test.ts, listing-sync.test.ts, sort.test.ts, subfolders.test.ts, out-of-the-way*.test.ts, folder-requests.test.ts, place-services.test.ts, link-view.test.ts, pane-fits.test.ts.
   - Transcripts: about 178 of 233 cases come from specs that open the listing or the Wiki (count below).

### Data View: Files

1. **Subject:** a place's entries whose type has no other home (`picks: 'unhomed'`) (apps/files/data-views.ts:66-74).
2. **Reads:** the listing's `listFolder`, plus subfolders (`subFolders`) and subpaths (`topicChildren`). Those two show only in this View (apps/files/entry.ts:425-427). It reads nothing of its own.
3. **Draws:** rows, or icon tiles when `folderView.layout === 'icons'` (apps/files/listing.ts:982-985, 1997). Dimmed hidden or system rows (apps/files/listing.ts:1921-1926). The "Chosen by vote" mark on the featured row, a host-level trust mark (apps/files/listing.ts:1013-1022). Its create menu: folder, text, readme, upload, videoLink (apps/files/data-views.ts:73).
4. **Keeps:** `#also`, Files' "Polls" switch (apps/files/listing.ts:312, 1628-1631).
5. **Assumes:** the Data pane's whole box. "Write the wiki page" is offered only when `wikiOf(wikiPages, s)` says there is none (apps/files/listing.ts:1760-1763).
6. **Address:** no `;view`.
7. **Sends:** every Data pane send above.
8. **Pinned by:** tests/e2e/folders.spec.ts, folder-writes.spec.ts, data-views.spec.ts, a11y-files.spec.ts.

### Data View: Governance

1. **Subject:** a place's polls (`picks: { types: ['poll'] }`, cards) (apps/files/data-views.ts:77-84).
2. **Reads:** shares `PollCounts` through the place service `poll-counts` (apps/files/data-types.ts:205, 216). Inside it: `openPoll` and `pollResult` (apps/files/poll-counts.ts:212, 251), with its own `createCountReader` per count network (apps/files/poll-counts.ts:188-196). The hidden setting reader counts the setting polls separately (below).
3. **Draws:** `efs-files-poll-row`: question, what it sets, votes, leader, who can vote, "You voted" (apps/files/poll-row.ts:1-9). No vote button in a row (apps/files/poll-row.ts:1-9; no `sendVote` there). Host must keep: the gate label ("Verified humans" or "Test") and "You voted".
4. **Keeps:** nothing of its own beyond the service.
5. **Assumes:** `RowContext.services` is keyed `place|reader|efs` and holds the last two keys (apps/files/place-services.ts:19-23).
6. **Address:** `;governance`. A row's link keeps the View (docs/design/links.md:136-138).
7. **Sends:** "Start a poll" (`POLL_TYPE.creates`, apps/files/data-types.ts:261) through `efs-files-poll-start`, then the folder dialog (apps/files/poll-start.ts:1-9).
8. **Pinned by:** tests/e2e/governance-rows.spec.ts, featured-poll.spec.ts, start-poll.spec.ts, count-chain*.spec.ts, poll-tally.spec.ts, data-views.spec.ts. Unit: apps/files/poll-tally.test.ts, polls.test.ts, poll-mark.test.ts.

### Data View: Media

1. **Subject:** image, audio and video entries as tiles (apps/files/data-views.ts:87-96). Their home is Files, so they also list there.
2. **Reads:** own picture reads: `openFile` plus `readBytes` per tile through `createTileReads` (apps/files/listing.ts:384-391). These are gated by `loadsPictures` (apps/files/data-views.ts:61-63) and by a limiter that honours `host.tilesHeld` and `listingPictures.readsAtOnce` (apps/files/listing.ts:378-382). Rows come from the shared listing.
3. **Draws:** a grid of tiles with pictures (apps/files/listing.ts:1246, 1997-1999).
4. **Keeps:** tile read queue and visit (apps/files/listing.ts:370-382).
5. **Assumes:** a vote in hand anywhere holds tile reads through `host.holdTiles` (shell/apps.ts:425-431; apps/files/poll.ts:571).
6. **Address:** `;media`.
7. **Sends:** upload only (apps/files/data-views.ts:94).
8. **Pinned by:** tests/e2e/gallery.spec.ts, media.spec.ts. Unit: apps/files/gallery-model.test.ts.

### Data View: Tagged

1. **Subject:** what people tagged at a shared path (`source: 'tagged'`) (apps/files/data-views.ts:99-108). Offered only where the place has a tag list (apps/files/entry.ts:625-629, 696).
2. **Reads:** own. In `efs-files-topic`: `topicItems` or `topicItemsMerged` (apps/files/topic.ts:475-478, 616-646), `topicChildren` (apps/files/topic.ts:676), `topicPath` (apps/files/topic.ts:1077), `openObject` (apps/files/topic.ts:345). In `efs-files-word`: `wordPage` and `topicPath` (apps/files/word.ts:171, 215). Nothing from the listing; the listing is hidden in this View (apps/files/entry.ts:424).
3. **Draws:** the tag list, or a one-word tag's word page (apps/files/entry.ts:379-413).
4. **Keeps:** `topicView` (People I trust, Everyone, Unfiltered) (apps/files/entry.ts:159-163). `plain` (apps/files/entry.ts:105-109). The word page's read stays per place (apps/files/entry.ts:402-410).
5. **Assumes:** the location row's view control sets its Everyone (apps/files/entry.ts:945-950). The listing reads `topic.taggedHere` (apps/files/entry.ts:412).
6. **Address:** `;tagged`. `openTag` writes `withView(placeLink(words), 'tagged')` (apps/files/entry.ts:597-605).
7. **Sends:** tag and label requests through the folder dialog (apps/files/topic.ts:355, 1308, 1449; apps/files/folder-requests.ts:82-110).
8. **Pinned by:** tests/e2e/tags.spec.ts (14 named cases), comments.spec.ts, shared-folders.spec.ts. Unit: apps/files/topic-model.test.ts, word-fold.test.ts.

---

## Unit: the Selected item pane

1. **Subject:** the route's link (`shared.link`), not a row handed to it (apps/files/entry.ts:456). `selected` is the listed entry the link names, when the folder on screen lists it (apps/files/entry.ts:632-648).
2. **Reads:**
   - The file: `openFile` plus `readBytes` through `runPreview` (apps/files/preview.ts:162-165, 535-542). It reuses `openObject`'s open once, in the same Lens (apps/files/preview.ts:519-527; apps/files/object-kind.ts:254-255).
   - Details, read only when opened: `fileVersions` (apps/files/file-versions.ts:181-186), `revisionHistory` (apps/files/file-history.ts:141), `otherLocations` (apps/files/file-locations.ts:133), `lensTagsOf` (apps/files/file-tags.ts:215).
   - Shared: `PlaceServices` with the Data pane, for a poll (apps/files/entry.ts:520-522).
3. **Draws:** the heading row, with its name and the Preview's `marks` (apps/files/entry.ts:463-501). Then the type's `selected` (apps/files/entry.ts:504-531; apps/files/data-types.ts:163-164).
   - Host must keep: the bytes mark (verified or not) (apps/files/preview.ts:1812). The outside-view chip (apps/files/preview.ts:1849). Why a file can't be shown, in words (docs/design/shell.md "The Preview is simple first").
4. **Keeps:** Preview state, `#usedOpens`, `#first`, `#reordered`, media blob URLs revoked with their run (apps/files/preview.ts:519-575). Unsaved edits live in `saving.drafts`, which is host-owned (shell/apps.ts:251-255).
5. **Assumes:**
   - `shared.selected` comes from `shared.shown` (apps/files/entry.ts:633).
   - `waiting` hides it while a self-drawing type is unlisted (apps/files/entry.ts:705-715).
   - `heading` and `label` come from `shared` (apps/files/entry.ts:836-850).
   - Hidden when nothing is selected (apps/files/entry.ts:976-988).
6. **Address:** the item is the route link. It writes none. A View in use is kept by the wrapped `openLink` (apps/files/view-slot.ts:90-95).
7. **Sends:**
   - Edit: the editor calls `planEditFile` or `planCreateFile`, then `writer.runSequence` or `writer.resume` (apps/files/editor.ts:187-192, 784-785).
   - Through the Preview's folder dialog: `newVersion` (apps/files/preview.ts:900), `addLocation` (apps/files/preview.ts:945-951), `adopt` (apps/files/preview.ts:977-981), `tag` (apps/files/preview.ts:2091-2096).
   - "Save a copy" is a local download (apps/files/preview.ts:1060-1072).
8. **Pinned by:**
   - e2e: tests/e2e/reads.spec.ts, edit.spec.ts, edit-failures.spec.ts (15), edit-drafts.spec.ts, drafts.spec.ts, versions.spec.ts, locations.spec.ts, adopt.spec.ts, layout.spec.ts.
   - Unit: apps/files/preview-model.test.ts, versions-model.test.ts, locations-model.test.ts, history-model.test.ts, bytes-mark.test.ts, fingerprint.test.ts.

Kinds (each is drawn inside the one `efs-files-preview` element, except the poll; every file type's `selected` returns `ctx.preview()`, apps/files/data-types.ts:305, 370):

- **Text:** the Preview's text content. Editable when `#editable` holds (apps/files/preview.ts:1335). Sends: the editor (above). Pinned: tests/e2e/edit*.spec.ts, drafts.spec.ts.
- **Markdown:** `renderMarkdown` with "Show source" or "Show formatted" (apps/files/preview.ts:1115-1130). It shares the Markdown path with the Wiki (apps/files/markdown-view.ts). Pinned: tests/e2e/folders.spec.ts, folder-writes.spec.ts, root-file-place.spec.ts.
- **Picture:** `<img>` of a `blob:` URL, or `data:` for SVG, from verified bytes. The cap is `listingPictures.maxBytes` (apps/files/preview.ts:548, 562-575, 626-634). Pinned: tests/e2e/media.spec.ts, gallery.spec.ts.
- **PDF:** chosen by `pdfViewer()` (apps/files/preview.ts:135-138). It is either a native unsandboxed `blob:` iframe (apps/files/preview.ts:613-618) or the sealed `pdf.html` frame (apps/files/pdf-view.ts:337-343). The place comes from `host.playerOrigin` (apps/files/preview.ts:595-600). Pinned: tests/e2e/pdf-preview.spec.ts (7), pdf-frame.spec.ts, pdf-policy.spec.ts. Unit: apps/files/pdf-model.test.ts.
- **Video and watch link:** a `<video>` of a `blob:` URL (apps/files/preview.ts:637-645). A watch link is a card first, then a frame only after "Play video", from `videoPlace(host.videoFrame, pagePolicy())` (apps/files/preview.ts:1137-1155; apps/files/video-view.ts:4, 69-74). Pinned: tests/e2e/video-link.spec.ts. Unit: apps/files/watch-link.test.ts.
- **Game:** `GamePlayerView` in `player.html` from `playerPlace(host.playerOrigin)` (apps/files/preview.ts:1159-1180; apps/files/game-view.ts:399-404). A caution line when the author is outside the view (apps/files/preview.ts:1183). Pinned: tests/e2e/game.spec.ts, player-guard.spec.ts. Unit: apps/files/game-model.test.ts.
- **Poll** (draws itself, `ownSelected`): `efs-files-poll` (apps/files/data-types.ts:189-253).
  - Reads: `openPoll` and `pollResult`, with count readers of its own (apps/files/poll.ts:429-437, 583-602). Its thread uses `textsAt` and `textAuthorsAt` (apps/files/thread-source.ts:55-66).
  - Draws its own review dialog, cost line ("Costs about … at most …") and Send vote button (apps/files/poll.ts:2416, 2538-2541, 2557, 2629).
  - Sends: `planVote` (apps/files/poll.ts:873), then `sendVote` (apps/files/poll.ts:1204). A comment goes through the folder dialog's `comment` (apps/files/thread.ts:296-308; apps/files/folder-requests.ts:484-486).
  - Pinned: tests/e2e/count-chain*.spec.ts, poll-tally.spec.ts, comments.spec.ts, governance-rows.spec.ts, humanode-panes.spec.ts. Unit: apps/files/poll-model.test.ts, poll-voter.test.ts, poll-switch.test.ts, vote-claim.test.ts, claim-db.test.ts, thread-*.test.ts.
- **Folder:** never the Selected item. A folder row navigates (apps/files/data-types.ts:264-272; apps/files/listing.ts:1038-1042). A folder link hides the pane (apps/files/entry.ts:976-988). The Preview's "This link is a folder" state is `case 'folder'` (apps/files/preview.ts:1485).

---

## Unit: the folder tree

1. **Subject:** the drive's root and the folders under it. It follows the trail (apps/files/tree.ts:1-16).
2. **Reads:** own. `listFolder` with `kinds: ['folder']` per opened node (apps/files/tree.ts:100-103, 364-365). `subFolders` with groups `marked`, but without `me` (apps/files/tree.ts:271-276). `openHome` (apps/files/tree.ts:392-403). `homeId` (apps/files/tree.ts:413). Shared with the path bar: `TrailState` (apps/files/entry.ts:579, 869, 872).
3. **Draws:** a `wa-tree` with drives (apps/files/tree.ts:732-752) and hidden or system badges (apps/files/tree.ts:313-330). No trust or money controls.
4. **Keeps:** `#nodes`, `#expanded`, `#marks` (apps/files/tree.ts:131-145). Column width is a device setting (shell/tree-width.ts; docs/design/shell.md "The tree's column").
5. **Assumes:** `nav` (FolderNav) and `trail`. `host.drives` and `openDrive` (shell/apps.ts:319-326).
6. **Address:** opens object, home and place links through the wrapped `openLink`, so `;view` is kept (apps/files/tree.ts:477-508).
7. **Sends:** none.
8. **Pinned by:** tests/e2e/tree-select.spec.ts, tree-resize.spec.ts, drives.spec.ts, folders.spec.ts, folder-writes.spec.ts, trail-shots.spec.ts. Unit: apps/files/tree-model.test.ts, shell/tree-width.test.ts.

## Unit: the path bar (location bar)

1. **Subject:** the place on screen, or a tag or address (apps/files/views.ts:1-6, 110).
2. **Reads:** none of its own SDK reads. Shared: `TrailState` (`folderNames`, `lookupEntry`, `openHome`, apps/files/folder-trail-state.ts:142, 180), `host.names` (apps/files/views.ts:200), and `object.kind` (apps/files/views.ts:519).
3. **Draws:** breadcrumb, Copy link, edit field and Go (apps/files/views.ts:578-737). Host must keep: "The sender's suggested view" with "Use my view", and the suggestion limits (apps/files/views.ts:519-525; docs/design/links.md:155-176). The shell's view control at its end (apps/files/views.ts:737; shell/apps.ts:380-384).
4. **Keeps:** `#narrow` and the edit state (apps/files/views.ts:121).
5. **Assumes:** `nav`, `trail`, `place`, `object` (apps/files/entry.ts:265-281).
6. **Address:**
   - Copy link copies `this.host.location`, the wrapped one with no `;view`, so a copied link drops the Data View (apps/files/views.ts:556-571; apps/files/view-slot.ts:72-80).
   - A typed link goes through `host.openRoute`, which is not wrapped (apps/files/views.ts:728).
   - Crumbs use the wrapped `openLink`, which keeps the View (apps/files/views.ts:156, 184, 261).
7. **Sends:** none. Clipboard only.
8. **Pinned by:** tests/e2e/path-bar.spec.ts, links.spec.ts, lens-editor.spec.ts, layout.spec.ts, drives.spec.ts, trail-shots.spec.ts. Unit: apps/files/path-bar.test.ts, folder-trail.test.ts, folder-trail-state.test.ts, target.test.ts, title.test.ts.

---

## Cross-cutting facts the draft asks about

**Read basis.**
- Every SDK logical read pins `latest` on its own: "Every logical read takes a pin at its own basis" (vendor/…tgz: package/src/client.ts:635-637). `listFolder` calls `efs.at("latest")` unless it is a token walk (vendor/…tgz: package/src/files/folders.ts:1248-1250).
- So the listing, `wiki-page`, the tree and place settings each read at whatever block they reach.
- Polls carry two bases, `pinned: { file, count }` (apps/files/poll-model.ts:193-196, 750-756).
- Hidden or system flags are keyed by `lens@snapshot` (apps/files/out-of-the-way.ts:154; apps/files/folder-model.ts:196).

**Request sharing in the SDK.**
- None for equivalent requests. Caches are a byte cache of verified record bodies (vendor/…tgz: package/src/client.ts:69-77, 573-582) and pin memory per endpoint and block hash (vendor/…tgz: package/src/client.ts:635-637).
- A folder query is keyed by folder, Lens and kinds, for cursor checks only (vendor/…tgz: package/src/files/folders.ts:1244-1247).
- Each `createCountReader` makes its own pool, and so its own read floor (vendor/…tgz: package/src/integrations/biomapper/count.ts:103; package/src/chain/pool.ts:78).

**Filters.**
- The kind filter is an SDK `kinds` re-read (apps/files/listing.ts:157-162, 869-872).
- Sort is client-side only (apps/files/listing.ts:313).
- A View is a client-side filter of the same rows (apps/files/data-views.ts:1-5, 133-142).
- `also` re-adds types homed elsewhere (apps/files/data-views.ts:144-152).

**Cancellation and late results.**
- Each reader keeps its own AbortController or child scope, and checks `aborted` or `verifiedEfs(...) !== efs` on return. Examples: apps/files/wiki.ts:497-541, apps/files/preview.ts:500-547, apps/files/wiki-page.ts:174-186, apps/files/tree.ts:278, apps/files/folder-save.ts:1365.
- There is no shared cancellation by view or by place.

**Focus and history.**
- `setView` pushes history (apps/files/view-slot.ts:108-111). Canonical links replace (apps/files/entry.ts:541-554).
- The pane host owns tabs, fronting (`linkView`, `frontKey` built from the raw route including `;view`, shell/shell.ts:1142-1159) and the hold while a dialog is open (shell/pane-host.ts:24-31).
- Views keep their own focus repair: apps/files/listing.ts:446-475, apps/files/preview.ts:696-725, apps/files/pdf-view.ts:26-29.

**Failure states.**
- Listing: `nothingShown` or `partialEmpty` when hidden (masked) or filtered rows exist (apps/files/folder-model.ts:309-316). The SDK counts masks as `skipped.hidden` (vendor/…tgz: package/src/files/folders.ts:308-311, 945).
- Wiki page: `found`, `none` (only after a complete scan), `reading`, `unknown` (apps/files/wiki-page.ts:11-13).
- Wiki text: `not-shown` because of `too-large`, `unavailable` or `not-text` (apps/files/wiki.ts:519-529).
- Preview phases: `opening`, `reading`, `load-failed`, `failed`, `not-present`, `gated`, `too-large`, `read` (apps/files/preview.ts:1586-1664).
- Poll: `invalid`, `other-chain`, `unavailable` (apps/files/poll-counts.ts:49-55).
- Reader notice: one per pane, the Data pane's head (apps/files/entry.ts:305-307).

**Module-level state (ambient, outside any scope).**
- Hidden or system flag store: `source`, `loaded`, `inFlight` (apps/files/out-of-the-way.ts:130-152).
- Poll: `PENDING` (by `saving`), `replies`, `CLAIMS`, `SHOWN_IN_PANEL`, `POLL_READ_EVENT` (apps/files/poll.ts:171-181, 251, 262).
- Document-wide events: `POLL_COUNTED_EVENT` (apps/files/poll-counts.ts:38; apps/files/entry.ts:256-260), `efs-poll-read` (apps/files/poll.ts:376, 792-793).

---

## Trying to disprove the seam

### Case 1: Files beside Wiki

The steps: filter, page and redraw Files while the Wiki stays correct; switch Views by keyboard, then Back.

**What happens today.**
- **Filter (kind):** `#kind.set` (apps/files/listing.ts:1637) re-reads `listFolder` with `kinds` (apps/files/listing.ts:869-872), and a new `shown` is published (apps/files/listing.ts:476-478). `wikiFromListing` can't answer from filtered rows, so `createWikiPages` calls `listFolder` unfiltered at its own pin (apps/files/wiki-page.ts:160-186). The same place keeps its last answer, so there is no flash (apps/files/wiki-page.ts:14-15, 166). Place settings don't re-run: their key compares by `parentKey` (apps/files/entry.ts:650-659).
- **Page:** `continueListing` (apps/files/listing.ts:899-905). With no filter, `wiki-page` reads on from the listing's own pages (apps/files/wiki-page.ts:8-10).
- **Redraw:** sort reads nothing (apps/files/listing.ts:313). Switching Views reads nothing: the panes' location drops `;view` (apps/files/view-slot.ts:72-80; docs/design/links.md:141-142).
- **Keyboard:** arrow keys move the radio group (apps/files/data-views-bar.ts:1-3). `choose`, then `setView`, then `host.openLink(to)` pushes history (apps/files/view-slot.ts:101-113). The group's value is bound plainly, not with `live()` (apps/files/data-views-bar.ts:5-9, 43).
- **Back:** only `;view` changes, so the wrapped location is equal (`sameLocation`) and the Wiki sees nothing (apps/files/view-slot.ts:34-40, 72-80). The shell's `frontKey` still changes, because it is built from the raw route (shell/shell.ts:1142-1159). `inData` turns false on a bare link once `chosen` clears (apps/files/view-slot.ts:58-71). So on a phone at the start link, Back can front the Wiki again (apps/files/entry.ts:873-875, 902-909).

**What today shares that the v0 draft would cut** ("A View never needs to find a sibling pane"):
1. `shared.shown`: the listing's rows are the Wiki's place (apps/files/wiki.ts:200-203). They are also the Wiki page's fast path (apps/files/wiki-page.ts:169-173), the place-settings key (apps/files/entry.ts:650-659), the look and last-seen input (apps/files/entry.ts:664, 689), and the Wiki's `hidden` and `quiet` (apps/files/entry.ts:802-810, 962-975).
2. The hidden setting reader inside Files' box, which feeds the theme and front-page outcomes (apps/files/entry.ts:245-263, 319, 414).
3. `FolderNav`, the tab memory, both read and written: `rememberLens`, `rememberName`, `editOnOpen` (apps/files/wiki.ts:545-552).
4. The composer, shared by Wiki and Files writes (apps/files/wiki.ts:640-645; apps/files/listing.ts:945-949).
5. `wikiPages`, used by both panes: Files offers "Write the wiki page" by it (apps/files/listing.ts:1760-1763).

**Does "share equivalent requests by deployment, block, subject, operation, Lens, filters and cursor" match the SDK today?**
- **No sharing exists.** Each call pins its own block (vendor/…tgz: package/src/client.ts:635-637; package/src/files/folders.ts:1248-1250).
- **Block is never a caller-side key.** No read takes a caller's block, except a token walk's internal `at` (vendor/…tgz: package/src/files/folders.ts:1232-1236) and a floor `atLeast` (vendor/…tgz: package/src/chain/floor.ts, `atLeastOf`). Two Views asking at once get two blocks.
- **The cursor key matches part of the rule:** `queryOf(efs, dir, lensKey(split), kinds)` (vendor/…tgz: package/src/files/folders.ts:1244-1247). `lensKey` keeps `[A]` and `[A, everyone]` apart (vendor/…tgz: package/src/client.ts:150-155).
- **Near-equal requests differ in options outside the draft's list:**
  - tree `subFolders` without `me`, against Data's with `me` (apps/files/tree.ts:273-277; apps/files/subfolders.ts:193-200);
  - tree `listFolder` with `kinds: ['folder']`, against the listing's (apps/files/tree.ts:364);
  - `limit`, defaulting to 50 (vendor/…tgz: package/src/files/folders.ts:1240).
- **Cursors are sealed per client** (vendor/…tgz: package/src/files/cursor-seal.ts:1-26). Sharing would have to happen inside one client instance.

### Case 2: the two-chain poll

Data lives on one chain; the vote and its count live on another, each pinned and fresh by itself.

**Pins.**
- The files chain is the reader session `efs`.
- The count chain uses readers built from `host.countNetworks` (shell/apps.ts:344-348). One set is built per `efs-files-poll` (apps/files/poll.ts:429-437) and one per `PollCounts` (apps/files/poll-counts.ts:188-196). Each has its own pool and floor (vendor/…tgz: package/src/integrations/biomapper/count.ts:103).
- So the Governance row and the Selected item's panel keep separate count floors. They share reads only through `PollCounts.offer` and `hold` (apps/files/poll.ts:440-465, 787-791).

**Freshness shown per chain:** `pinned.file` and `pinned.count` (apps/files/poll-model.ts:193-196). The count line says where votes are counted (apps/files/poll-model.ts:459-475).

**"A View proposes an action, the host reviews it", followed step by step:**
1. **Plan:** `planVote` inside the view (apps/files/poll.ts:873).
2. **Review:** drawn by the view itself. That covers the cost on the count network (apps/files/poll.ts:2538-2541), the dialog (apps/files/poll.ts:2557) and the paying Send vote button (apps/files/poll.ts:2629). The shell's `SavingHost` only lends `walletOn`, `switchWallet`, `addWalletChain` and `callWallet` (shell/apps.ts:181-208). No host review exists for votes. For saves, the review is also an app element (`efs-files-folder-save`), not the shell's (apps/files/folder-save.ts:1-9).
3. **Pre-send re-read:** `placeStillSelects`, at the same files-chain block as a fresh `openPoll` (`placeAndOpen`), then `mayStillVote` on the pinned count (apps/files/poll.ts:1042-1100). This needs the files chain and the count chain in one step.
4. **Claim:** `claimsFor(host)` is a module singleton (apps/files/poll.ts:181-186). It is `efs-vote-claims` in IndexedDB plus a BroadcastChannel (apps/files/vote-claim.ts:1-24, 649-668; apps/files/claim-db.ts:9). `claimedAlready` asks before any wallet switch (apps/files/poll.ts:980-995). `take` happens at the count basis (apps/files/poll.ts:1150-1162). `mark` with the hash happens in `onSubmitted` (apps/files/poll.ts:1204-1215). The key is `<count chainId>:<counter>:<poll id>:<voter>` (apps/files/vote-claim.ts:6-8, 291).
5. **Second tab:** "Checking whether a vote from this browser is already on its way…" (ui/messages/en.json:927; apps/files/poll.ts:1876). It is driven by the store's copy, re-read on a channel message, on page return or on Check again (apps/files/vote-claim.ts:18-24; apps/files/poll.ts:530-540).
6. **Network switch:** `walletOnCountChain` (apps/files/poll-switch.ts:44-72), from the view's click.
7. **Last-seen:** does not hold counts. "Poll counts are not kept until something shows them" (apps/files/last-seen.ts:12). Nothing that shapes a send reads it (apps/files/last-seen.ts:14-16; apps/files/last-seen-service.ts:4-6).
8. **After the count:** `POLL_COUNTED_EVENT` goes to `document` (apps/files/poll-counts.ts:33-38). The hidden setting reader re-reads (apps/files/entry.ts:256-260), and a winner change reveals the Wiki (apps/files/entry.ts:740-758). The tile hold is released (apps/files/poll.ts:571).

**What breaks, or needs a host service, if the poll becomes an isolated View:**
- The claim store, `PENDING` and `replies` are module state shared across poll elements (apps/files/poll.ts:171-186). A sealed or isolated View can't share them. They are the double-pay guard, so they would have to be a host service.
- The paying review is drawn inside the View (apps/files/poll.ts:2416-2629). The draft wants it host-drawn.
- The pre-send check is a two-chain atomic re-read (apps/files/poll.ts:1042-1100). A host review would have to run it or call back into the View.
- Per-element count readers break "pin each chain separately" as one per chain (apps/files/poll.ts:429-437).
- `holdTiles` and `POLL_COUNTED_EVENT` are cross-View side channels (shell/apps.ts:425-431; apps/files/poll-counts.ts:33-38).

---

## Other checks

**Front page, `wiki.md` over `README.md`, and the voted theme: host or View?**
- **Place-level reads (host-shaped today):**
  - settings lookups by name (apps/files/place-settings.ts:1-10, 104-141);
  - the setting polls' outcomes, from the hidden reader (apps/files/entry.ts:245-263);
  - the theme bytes and their validator (apps/files/look.ts:1-13; apps/files/theme-load.ts:114-130);
  - the area sheet, adopted by the shell (shell/shell.ts:239-250, 1147-1153);
  - last-seen (apps/files/last-seen-service.ts:1-11).
- **The page's own reads (View-shaped):** the page text (apps/files/wiki.ts:497-541) and the chosen revision (apps/files/wiki.ts:262-274).
- **Mixed:** the `wikiRow` rule (apps/files/folder-model.ts:81-88), which today is fed by the listing's rows.

**Hidden and system filter.**
- **Where it lives:** client-side, in a module-level store (apps/files/out-of-the-way.ts:130-152), applied by each consumer with `sortOut`:
  - listing (apps/files/listing.ts:1921-1926);
  - tree (apps/files/tree.ts:313-316, 534-535);
  - subfolders, subpaths, folder picker, overview, Preview (`grep out-of-the-way`: apps/files/subfolders.ts:28-32, subpaths.ts, folder-picker.ts:297, overview.ts:105-120, preview.ts).
- **Not applied** by `wiki-page` or `place-settings`, which have no flag calls (apps/files/wiki-page.ts; apps/files/place-settings.ts).
- **No product source yet:** every page reads `NOT_READ`, so nothing is hidden (apps/files/out-of-the-way.ts:13-15, 110). The flags are properties on the item, never names (apps/files/out-of-the-way.ts:4-7). Masks (hide) are separate: they are the SDK's `skipped.hidden` (vendor/…tgz: package/src/files/folders.ts:308-311).
- An address introduction (`SOUL.md`): not found (searched `apps/web/src` for "soul"). No config file is marked system by name. Only `efs:system` would mark one (apps/files/out-of-the-way.ts:4-7).
- **So:** any View with its own `listFolder` call lists flagged items unless it calls `sortOut` itself.

**Transcripts at the first port (Files beside Wiki).**
- **Replay rules:**
  - Replay matches calls by method and parameters, in recorded order per epoch (docs/design/writes.md:204, 211-213).
  - It fails on a call the recording lacks, and forgives extra recorded calls (docs/design/writes.md:210).
  - `transcripts:check` fails a re-record that dropped calls per contract and selector, unless the drop has a `--removed` reason (tools/transcripts/superset.ts:1; commit b3c72932).
  - A re-record rewrites every value (docs/design/writes.md:212).
- **What moves:** any re-keying of the listing's or `wiki-page`'s reads: a shared pin, a merged read, other `kinds` or `limit`. That touches every case that opens a folder. The specs that open the listing or the Wiki hold at least 178 of the 233 cases by literal name; template-named cases are uncounted. The biggest: folder-writes (48), humanode-panes (24), folders (14), tags (14), a11y-files (12), edit-failures (15), count-chain-verified (14).
- **Only removing reads:** replay stays green, but the next re-record needs `--removed` entries.
- **Is that issue 190's full re-record?** The issue's text is not in the worktree. Its commits add the guards a full re-record needs: no write on timeout or a busy page, superset checking, and `transcripts:smoke` in CI (commits fce59ca4, be2bba6a, b3c72932, f95051ef; tools/transcripts/record-smoke.ts:1). By scope, a port that re-keys the folder reads is close to a re-record of the folder suites, not of every suite. The PDF, video, game and wallet-only specs have few or no folder reads.

---

## Judgment

**Why "port the file view first, no behaviour change, replay as proof" is hard.**
- **The file view is not one unit.** It is a box of eight elements (apps/files/entry.ts:414). One of them, the hidden setting reader, feeds the Wiki and the theme (apps/files/entry.ts:319).
- **The listing publishes `shared.shown`, which drives:** the Wiki (apps/files/wiki.ts:200-203), wiki pages (apps/files/entry.ts:665), the place-settings key (apps/files/entry.ts:650-659), the look and last-seen (apps/files/entry.ts:664, 689), the Selected item (apps/files/entry.ts:632-648), and the app's `hidden`, `linkView` and `tabDefault` (apps/files/entry.ts:771-781, 915-922, 962-990).
- **Replay proves less than it seems.** It proves "no new call", not "same behaviour". Fewer calls pass silently (docs/design/writes.md:210). Any re-keying is a re-record of about 178 or more cases.
- **Dialogs live inside the listing** (apps/files/listing.ts:2214-2227), and the pane host must hold its arrangement while they are open (shell/pane-host.ts:24-31).
- **What to port first instead:** the Selected item's read-only file kinds (picture, PDF, Markdown).
  - Their subject is the route link (apps/files/entry.ts:456), and they read only `openFile` and `readBytes` (apps/files/preview.ts:162-165).
  - They already dispatch through `DataType.selected` with a context (apps/files/data-types.ts:77-99, 163-164).
  - They don't read `shown`, except for the heading (apps/files/entry.ts:463-501).
  - The cost: the 2,204-line Preview has to be split by kind (apps/files/data-types.ts:305).

**Where a View with its own loader would read twice or disagree today.**
- **Wiki against listing:** already two `listFolder` calls at two pins when filtered (apps/files/wiki-page.ts:176-186).
- **Tree against Data:** `listFolder` with folder kinds against all kinds, and `subFolders` with and without `me` (apps/files/tree.ts:273-277, 364; apps/files/subfolders.ts:193-200).
- **Poll row, panel and setting reader:** three readers with separate count floors (apps/files/poll.ts:429-437; apps/files/poll-counts.ts:188-196). Only `SHOWN_IN_PANEL` and events bridge them (apps/files/poll.ts:262, 516-540).
- **Preview against listing row:** a fresh `openFile` (apps/files/preview.ts:519-542).
- **What the SDK would need:** a session-level request cache with in-flight sharing, keyed by deployment, basis, op, subject, Lens key, kinds, limit and cursor; it has none (vendor/…tgz: package/src/client.ts:635-637). Also:
  - a way to hand several reads one basis;
  - one count reader, and so one floor, per chain per session (vendor/…tgz: package/src/integrations/biomapper/count.ts:103);
  - the flags read (apps/files/out-of-the-way.ts:13-15);
  - the settings read (apps/files/place-settings.ts:8-10).

**What in shell/apps.ts already is the view host.**
- **Already generic:** `ViewDescriptor` (`create(scope)`, `role`, `minRem`, `idealRem`, `maxRem`, `quiet`, `heading`, `label`, `headerActions`) and `PaneAction` as data (shell/apps.ts:53-139). The pane host draws every pane from its declaration (docs/design/shell.md "Every pane is drawn the same"; shell/pane-card.test.ts).
- **Files-only fields on `AppHost`:** `plainViews`, `setPlainView`, `folderView`, `setFolderView`, `listingPictures`, `tilesHeld`, `holdTiles`, `playerOrigin`, `videoFrame`, `countNetworks`, `saveSwarmUpload` (shell/apps.ts:344-360, 396-433).
- **Files-only fields on `AppMount`:** `placesViewControl`, `linkView`, `frontAgain`, `hidden`, `tabDefault` (keyed by `place`), `reveal.from`, `lensView.everyone`, `area` (shell/apps.ts:461-518).
- **Missing:** `PaneSpec` is `{ view, size }` only (shell/apps.ts:37-40), and the shell always lays out `defaultLayout` (shell/shell.ts:1155). No subject or options go to `create` (shell/apps.ts:129).

**Which sealed frame is closest to a host for untrusted View code: `pdf.html`.**
- **What it has:**
  - a sandbox of `allow-scripts` only, with an opaque origin (apps/files/pdf-model.ts:42; apps/files/pdf-view.ts:337-343);
  - its own CSP: `default-src 'none'`, a hash-pinned script, a `blob:` worker, Trusted Types (apps/web/public/pdf.html:5);
  - a typed message protocol: `efs-pdf-ready`, `working`, `pages`, `drawn`, `failed`, `link`, `slow`, accepted only from the frame it made (apps/files/pdf-model.ts:56-119, 269-291);
  - liveness: a 10 s answer deadline and Stop, which removes the frame (apps/files/pdf-model.ts:104, 166; apps/files/pdf-view.ts:11-16, 236-249);
  - one proposal path already shaped like "View proposes, host reviews": a link address, shown whole in a host dialog and opened only on press (apps/files/pdf-view.ts:16-21, 205-211).
- **What it lacks:**
  - The code is the build's own, hash-pinned. There is no way to load pinned third-party code.
  - The protocol is one push of bytes. There is no request channel for scoped reads, no capability grant, and no version negotiation beyond `pdfDrawsInWorker` (apps/files/pdf-view.ts:7-11).
  - No size or height messages. No focus handoff beyond the host's own (apps/files/pdf-view.ts:26-29).
  - `frame-src 'self'` can't be narrowed to one path (docs/design/shell.md, CSP section).
- **The other frames:** `player.html` allows `'unsafe-inline' 'unsafe-eval'` and pointer lock (apps/web/public/player.html:5; apps/files/game-model.ts:27). The video frame is a third-party origin with `allow-same-origin` (apps/files/watch-link.ts:171-173).

**Gaps against the v0 draft** (ranked by what would break first):
1. **Position 4, share equivalent requests by block:** the SDK shares nothing, and each read pins its own `latest` (vendor/…tgz: package/src/client.ts:635-637; apps/files/wiki-page.ts:176).
2. **Position 1, the Wiki survives a Files filter without a sibling:** today it survives only because it reads Files' published rows (apps/files/wiki.ts:200-203; apps/files/wiki-page.ts:7-10).
3. **Position 4, a failed View can't blank its neighbours:** the theme and front-page outcomes come from a reader mounted inside the Data pane (apps/files/entry.ts:319, 414).
4. **Position 7, actions go through host review:** the vote's review, cost and paying button are drawn by the poll View (apps/files/poll.ts:2538-2629), and the save review is an app element (apps/files/listing.ts:2217).
5. **Position 7 and Position 3, the double-pay guard:** the vote claim, `PENDING` and `replies` are module singletons that an isolated View can't share (apps/files/poll.ts:171-186).
6. **Position 4, pin each chain separately:** count readers and floors are per element, not per chain (apps/files/poll.ts:429-437; vendor/…tgz: package/src/integrations/biomapper/count.ts:103).
7. **Position 4, keep partial, masked, unavailable and empty distinct:** hidden or system filtering is per consumer and has no source yet (apps/files/out-of-the-way.ts:13-15; apps/files/listing.ts:1921).
8. **Position 2, the Selected item is a slot with Views:** one Preview element draws every file kind (apps/files/data-types.ts:305), and the selection is the route, not a subject (apps/files/entry.ts:456).
9. **Position 8, links:** Copy link drops `;view` (apps/files/views.ts:556-561), and a typed link doesn't keep the View (apps/files/view-slot.ts:87-96).
10. **Position 3, the host owns placement and Back:** the View choice pushes history from inside the app (apps/files/view-slot.ts:101-113). No saved arrangement is read (shell/shell.ts:1155).
11. **Position 5 and Position 6, configuration as data:** no layout or config is read from chain or settings, only `defaultLayout` (shell/apps.ts:463; shell/shell.ts:1155).
