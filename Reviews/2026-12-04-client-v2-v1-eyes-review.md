# v1-eyes review of client-v2: A1, F3, F4, F5, T1, F1, F9

**Status:** reference. A v1 user's review of client-v2's parity work, run by the v1 Dev on a local demo chain; copied here by @pm so it survives the scratchpad. The "`v1-baselines.md` next to this file" it cites was not copied. Routed to the client dev 2026-12-04: B1, B2 and the small copy and a11y fixes now; F1 with the SDK re-pin; B3 (names on link-open) and F5 (finality on a quiet chain) as proposals to @pm first.
**Related:** [[Reviews/2026-12-04-v1-v2-parity-matrix]]; client-v2 `docs/v1-parity.md`.

#status/reference #kind/review #repo/client

[claude-opus-5.5 · dev], 2026-12-04.

**Setup:**
- Code: client-v2 `23737ac`, as a `git archive` copy in my scratchpad. main is now `f2d4c25`, which only touches e2e tests, so everything below still applies.
- Run: `pnpm demo` on UI :5288 and RPC :8688 (chain 3133706), in the in-app browser at 1024 px wide. At that width the Overview, Entries and Preview panes show as tabs.
- Personas: Satoshi Nakamoto (0xf39F…2266), then Hal Finney (0x7099…79c8).
- Writes: local demo chain only. Read-only otherwise; nothing pushed.
- v1 baseline: contracts main `5ebb75d`, with file:line references in `v1-baselines.md` next to this file.

## Three bugs that cut across items

**B1. P2. The Entries row keeps the old size after an edit or a new version in the same tab.**
- Steps for the edit:
  1. As Satoshi, open Guides, then Overview, then Edit README.
  2. Add text, then Review and save, then Send.
  3. Open the Entries tab. `README.md` still shows 223 bytes, though the save was 369.
  4. Reload. It now shows 369.
- New version, same result: Upload a new version on `getting-started.txt` (56 bytes) leaves the row at 330 bytes until a reload.
- The Preview and Overview update at once. Only the listing is stale, and "Largest first" sorts by the stale size.
- v1 refetches the grid after an upload.

**B2. P2. "Recently changed" doesn't move a file whose content changed.**
- Steps:
  1. Edit README.md and upload a new version of getting-started.txt (as in B1).
  2. Reload, so the read is fresh.
  3. In Entries, set Sort to Recently changed.
- Result: faq.md, getting-started.txt, README.md. Both files changed a moment ago, and they are not on top; README is last.
- Cause:
  - `sort.ts:55` orders by `FolderRow.admission`, which the SDK documents as "the admission (ledger order) of the entry's latest change" (`folders.d.ts:76`). That is the folder entry: placing, renaming or moving it.
  - A new revision moves the file's HEAD, not its folder entry.
- `docs/v1-parity.md` T1 calls this sort "recently added (ledger order)", but the menu says "changed".
- Fix: rename it to match what it does (for example "Recently added or moved"), or sort by the HEAD revision's admission.

**B3. P2 for parity. A file opened by its link loses its name, its tab title and its markdown rendering.**
- Steps:
  1. Open `faq.md` from the Guides listing. It renders formatted, Details shows "Listed as faq.md", and the title is "faq.md · EFS".
  2. Reload the page, or open the same `#/r/dev/~efs/o/0x708e…` link in a new tab.
- Result:
  - The title is "EFS".
  - The markdown shows as raw source.
  - There is no "Listed as" row.
  - Save a copy would name the file `efs-<12 hex>.txt` (`preview.ts #save`).
- The same happens to `README.md` reloaded on its object link, which the Overview's README.md link opens. Not checked: whether clicking that link after a fresh folder load shows the name, since the listing may teach it again.
- Cause:
  - The name is tab memory (`nav.rememberName`).
  - Small inline files can't carry a media type, because only a descriptor does (SDK `edit.d.ts:24`). That covers every seeded file and every in-place edit, and the PM's F5 ruling keeps README untyped for gas.
  - So `isMarkdown(type, name)` has neither input.
- The parity doc lists this limitation only for raw web3:// links outside the client. It also happens inside the client.
- v1: file links are paths, so the name is always known.

## Per item

### A1, the tab title

| Where | v1 | v2 |
|---|---|---|
| Root | "Topics - EFS" | "EFS" |
| Folder | "Guides - EFS" | "Guides · EFS" |
| File opened from the listing | stays the folder's title | "faq.md · EFS" |
| File opened by link or after a reload | the folder's title | "EFS" (B3) |
| Tag page | n/a | "photos/sunsets · EFS" |
| Word page | n/a | "sunsets · EFS" |
| Address page | ENS or name, else short hex | "0x7099…79c8 · EFS" |

- P3: `document.title` carries the U+2068/U+2069 isolate characters around the name. The browser pane's tab strip showed "Guides  · EFS" with a double space. Suggest leaving the isolates out of `document.title`.
- v2 is better than v1 for a file opened from the listing.

### F3, name, type and named download in the Preview

- Details show:
  - Listed as (only when the tab knows the name; B3)
  - Size (v1 doesn't show size)
  - SHA-256
  - Stored as
  - Revision
  - Checked at block
  - a VERIFIED badge
- Type: v2 shows a "Media type" row only when the file declares one. Uploads with a type do. Inline files can't, which covers all seeded files and every in-place edit, so most demo files have no type row.
  - v1 always shows a type, from the contentType PROPERTY, and falls back to text/plain.
- Named download: "Save a copy" uses the listed name, else `efs-<12 hex>.<ext>`. v1's Download always uses the anchor name (`safeDownloadName`).

### F4, markdown in the Preview

- Works for a file opened from the listing. "Show source" switches to the raw text; v1 has no such toggle.
- The supported subset leaves out tables, images (only the alt text shows), raw HTML and setext headings (`markdown.ts:6`, on purpose). Typed GFM tables render as literal pipes, for example `| a | b | |---|---| | 1 | 2 |`.
  - v1 renders GFM tables, strikethrough and task lists, and shows images as a "🖼 alt" placeholder.
  - Existing v1 READMEs with tables will look broken in v2.
- Links: http(s) links are live, open in a new tab and carry noopener. Relative links are inert text. Both match v1.
- Detection uses the media type or a .md name, so B3 applies.

### F5, Write or Edit the README from the Overview

- Edit README in the Overview opens README.md in the Preview pane's editor. At 1024 px the view switches tabs.
- The editor is a plain textarea with a "Show formatted" / "Back to editing" toggle.
  - v1 has a side-by-side editor with a live preview, which is the bigger difference here.
- "Review and save" shows:
  - size
  - SHA-256
  - stored inline
  - Saved as
  - parts
  - the new revision
  - overwrite protection
  - "Your edit appears to anyone whose lens includes you."
- One approval. The Overview showed the new text at once.
- The banner said "Saved · confirming" and never changed to "Saved" during my session.
  - "Final" means the save's block is finalized (`save-outcome.ts:241`).
  - The demo anvil mines only when a transaction arrives, and its finalized block lags the head by about 56. On a quiet local chain the save never finalizes; on Sepolia it takes about 13–15 minutes.
  - This is by design under the copy rules. A v1 user, though, sees success at the receipt and will read a long "confirming" as stuck.
- README.md is listed in Entries as an ordinary file. v1 hides it with the system tag and the default system filter.
- P3, accessibility: the accessible name of "Saved as" is the 32-byte padded principal (`0x000000000000000000000000f39f…`), while the screen shows `0xf39f…2266`.
- Not exercised: "Write a README" on a folder without one (the button shows at Root).

### T1, sort

- A visible Sort menu with: As listed, Name A to Z, Name Z to A, Recently changed, Folders first, Largest first.
- It sorts only the rows read so far, and says so ("There may be more: Keep looking finds them").
- The choice resets on reload.
- Bug: B2.
- Compared with v1:
  - v1's default order is the index order (folders, then files, then lists).
  - v1's "Sort order" menu renders on every chain but can't work. Its sort contracts have no code; its deployed-check misreads viem's `undefined` (a separate contracts PR is coming).
  - So for a v1 user, v2's sort is a real gain. There is no reverse toggle; the Z to A option covers the name case.

### F1, upload a new version

- "Upload a new version" in the Preview of a file opened by its object link works:
  - The picked file is reviewed ("hal.txt becomes the new version of getting-started.txt: the same name and place, with new content."), then "Saves a new version of X. It's text; its type is stored as text/plain. 22 bytes. One approval."
  - The Preview and Details update at once.
  - A typed upload is stored as a chunk under a descriptor, so the Media type row appears.
- Another person's file, as Hal on Satoshi's getting-started.txt:
  - The dialog doesn't say whose file it is or who will see the new version. The README edit review says "appears to anyone whose lens includes you"; this review has no such line.
  - After Send: "Versions · 2", Hal "Showing here", Satoshi "creator", and a "Show Satoshi Nakamoto's version" button. That part is good.
  - v1 warns 'A file named "X" already exists here…' even for someone else's file.
- Naming clash: the Versions section counts people's copies, not revisions.
  - After Satoshi's own new version it still reads "Versions · 1", and the old content can't be reached in the UI.
  - The Guides README promises "every version is kept", and the button says "new version", so a v1 user will look for the old one under Versions.
- v1 offers a new version from Add File in the folder (Update Existing, after a name-collision warning). v2 offers it only from the Preview; per the parity doc, an upload to a taken name is refused. I didn't test that refusal.
- Bugs: B1, plus B2 (the version doesn't count as "changed").
- Nit: Versions shows `0x7099…79C8` (checksum case), while the persona list shows `0x7099…79c8`.

### F9, link a web3:// file

- The link step ("Upload a file", then "Store it elsewhere and link it") needs the file on this device. It fingerprints it locally, then reads the address once to check.
  - v1's Paste Link takes any URI with no local copy; the hash is optional.
  - So in v2 you can't link something you don't hold. That's deliberate (the fingerprint is required), but it's a v1 capability gone.

| Typed address | Result |
|---|---|
| `web3://0x1111…:11155111/` (another chain) | Clear refusal: "That web3:// address is on another network… Use an address on this network." No override. |
| `web3://0x1111…/` (no chain id) | Refused: "This address can't be published as it is: remove any #part, give a web3:// address its chain id, or use a shorter one." |
| `web3://efs.eth/` (ENS) | Refused: "That's a name, which can be pointed at other content later. Use the content's own address (for Swarm, its 64-character reference)." |
| `web3://0x1111…:3133706/` and `web3://0x5FbD…:3133706/` (this chain, no code) | "Couldn't read it at that address on this network yet. If it was just written, check again in a moment." plus Check again. |

- P3 copy, no chain id: the message lists three fixes; it should name the one that applies.
- P3 copy, ENS: the Swarm hint reads oddly for a web3:// address; suggest "the contract's 0x address".
- P3, empty address: "yet" and "check again" suggest a timing problem when nothing is deployed there. An `eth_getCode` check could say "no contract at this address on this network".
- Not tested: a successful web3:// link. The demo chain has no ERC-5219 store holding bytes that match the file.
- v1 accepts web3:// with no chain check and no read-back. v2 is stricter, as the PM's D13 ruling intends.

## Other things a v1 user will hit

- **No folder path links yet** (`route.ts:9`, "path later").
  - Folders and files are `#/r/<realm>/~efs/o/<id>` object links.
  - A v1-style path such as `#/r/dev/Guides/` opens the word page for "guides" instead: lowercased, refused under "rule 3" because of the capital G, and titled "guides  · EFS".
  - v1 links like `/#/whitepapers/bitcoin.pdf` have no v2 equivalent.
- A reload drops the wallet connection. Connect then reconnects the remembered persona in one click.

## Not covered

- Real wallets: only the dev-accounts provider was used.
- Swarm and IPFS links.
- Viewports other than 1024 px.
- "Write a README" on a folder without one.
- The F1 refusal of an upload to a taken name.
