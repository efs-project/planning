# Item Properties Implementation Plan

> **Dec 29 · proposal for review, not an assignment.** [Client #292](https://github.com/efs-project/client-v2/issues/292) tracks the work. Recheck the current client, its SDK pin, open issues and the implementation owner before using the suggested paths or commands. No January dependency.

**Goal:** Show the picture and description a reader's Lens selects for any EFS item, with a way to see who supplied each value, what changed, and how to publish a different one.

**Architecture:** Extend Selected and the place header with one Properties section, not a new App or View. A shared reader resolves the two display keys; the ordinary file viewer handles real files. Add SDK history and unlisted file creation separately, without a new contract or a second wallet path.

**Tech Stack:** Client TypeScript, Lit, Web Awesome, Node 24.21.0, pnpm 12.6.0, EFS SDK v2, Vitest, Playwright.

**Spec:** [client-v2 #292](https://github.com/efs-project/client-v2/issues/292) plus the [proposed experience](#proposed-experience) below. Related: [profile header #291](https://github.com/efs-project/client-v2/issues/291). Planning only, 2026-12-29. No change to the running build.

## Global Constraints

- Two display keys only: `avatar` and `description`. No website property, editor field, link preview, URL discovery or automatic contact with a publisher's server.
- Use the viewed Realm and its ordinary ordered Lens for **both** keys. No owner-only rule. Authorship, account identity, verified names, settings and transaction facts are independent.
- A Lens changes what you see. Publishing changes public data; it is **not** a private override. Never write another person's statement.
- Skip the everyone token as the property reader does. Don't infer global absence or enumerate all authors. Only a complete applicable read can say there is no value in this view.
- Use the existing SDK, file checks, localization, review, journal and app boundaries. Keep shared gateways read-only. Any send-path change requires the PM's blast-radius review before join.

## Review Focus

1. A slow picture from the old Lens arrives after switching accounts, places or networks.
2. An address or empty folder is open with no Selected item, even with Files closed.
3. A description, nested image, redirect or arbitrary property tries to cause an external request.
4. A mask, a release, a vote or a cut-off history looks like the original author deleted a file.
5. Reload or a second tab interrupts a multi-part save just before the property is bound.

---

## Proposed experience

**What people see.** Open Sam's home: avatar, name, small copyable address, then a short description. If Sam supplied it, “I restore old photos” is Sam's statement. If Lee supplied it, show **Description by Lee** beside the text, and label the picture separately if its supplier differs. Do not make a guest open History to discover who is speaking. A longer description gets a short excerpt and **Read more**. The existing Introduction (`SOUL.md`) remains a separate authored page. Neither substitutes for or silently edits the other. Only the resolved principal speaks in [From this address](../../../Reviews/2026-12-20-view-contract-v0.md); a Lens-selected label never changes the principal, Introduction or Pinned selection. Use the same description on a folder or file. No empty biography, second Details dialog or automatic reads for every row in a directory.

**Properties** opens in Selected for a file or record, or in the place header for the address, folder or topic itself. Show the actual value, **By** (who set it), and **History** for each key. A file value has **Open file**; the usual viewer provides its content and file revisions. Other property keys are inspectable on demand, with unknown names shown by ID. An arbitrary key named “website” remains ordinary inert data, not a special link.

**Editing.** In this section choose **Edit description**, **Choose picture**, or **Remove my value** when applicable. You can set a picture for Sam without changing Sam's own choice. Your picture appears for readers whose Lens picks your statement, including you if you're first. Show whose statement will change even if a different author currently wins. Refresh through the Lens after confirmation. No extra folder entry, rename or move just to reuse a file.

| Value | Stored on chain | What opens |
| --- | --- | --- |
| Short description | A binding to a `text/1` record (valid single line, 1–255 UTF-8 bytes) | Text inline, no file |
| Longer or multiline description | A binding to an EFS text file | Plain excerpt; full text or Markdown in the file viewer |
| Avatar | A binding to an EFS image file | Picture; open the verified image at full quality |

**Two histories.** If Sam changes the description from text to file F, that's a new revision of Sam's description. If F later goes from v1 to v2, the property still points at F: only the file history changed. Default **Follow file** resolves its current version through the Lens. **Use this version** pins an exact revision. History shows what was referenced, never today's file bytes as yesterday's snapshot. Another author has a separate history. A Lens switch is not an edit.

**Storage and privacy.** Contracts can inspect the on-chain binding and available on-chain data; a reference doesn't put remote bytes on chain. Use the configured ledger reader for on-chain data. No automatic requests to publisher URLs or external gateways from properties, including Markdown embeds, even if ordinary file browsing allows HTTPS. For external bytes show a local fallback and **Load picture** or **Open file**. Ask before contacting the destination and verify bytes before display. A gateway can see the request. A possible future site feature for IPFS, Arweave or Swarm is separate, not a storage prerequisite or a feature of this plan.

## Delivery map

Paths below: `W` = client-v2 `apps/web/src`, `F` = `W/apps/files`, `S` = sdk-v2 `packages/sdk/src`. Run commands from the named repo root, expanding these path aliases literally. Interfaces below are proposals unless identified as existing.

Start with a read-only client review (1–2). The SDK could prove history (3) independently. Editing existing values (4) need not depend on a new upload provider. Only offer a new unlisted upload after the separate proof (5). Track the client in #292; check existing SDK issues and link the two SDK deliverables there before scheduling them. No release or deployment is implied.

### Task 1: Resolve the two display keys without loading their files

**Files:** Create `W/platform/item-properties.ts` and `W/platform/item-properties.test.ts`. Use the existing `@efs/sdk/tags` API.

**Interface:** `readItemProperties(efs: Efs, subject: PropertySubject, options: EffectiveOpts): Promise<ItemProperties>`. Return `{avatar: EffectiveResult, description: EffectiveResult}`; callers supply the current Lens, signal and existing poll reader where available.

- [ ] Write `selects per key`: authors A and B both supply a picture, B alone supplies a description. With A first expect A/B; with B first expect B/B. Assert a mask blocks lower authors, a release allows the next, and an unreadable decision never falls back to a literal.
- [ ] Run client `pnpm exec vitest run apps/web/src/platform/item-properties.test.ts`; expect the missing reader to fail.
- [ ] Read both via existing `effectiveProperty` and present together for this visit. Keep value, vote outcome, masked, unset, no listed authors and unknown distinct; do not turn a winning text into a file. Preserve each read's basis. Do not claim the two reads share a block.
- [ ] Add `lists current statements on demand` using `propertiesAt` with known key names and its cursor. This lists current Lens winners, not all authors, masks or past revisions. Distinguish the effective value from the underlying statement and vote. Keep opaque key IDs, continue empty unfinished pages, restart on stale basis and show incomplete reads with **Try again**.
- [ ] Rerun the focused command; require both tests green, no file fetch or wallet calls. Commit reader and tests together.

### Task 2: Show Properties where the item already lives

**Files:** Create `W/ui/item-properties.ts`, `W/platform/property-media.ts`, `W/platform/property-media.test.ts`, `tests/e2e/item-properties.spec.ts`. Integrate at `F/{entry,home-head,preview,panes/preview/pane}.ts`, `W/shell/apps.ts`, `W/apps/achievements/{entry,view}.ts`, `W/ui/messages/en.json` and `tools/testing/e2e-suites.ts`.

**Interface:** Trusted entries supply `itemProperties(model: PropertyPanel, actions: PropertyActions): TemplateResult` with plain display rows (key, value, author, state, source) and scoped callbacks. No SDK, wallet, raw server address or Files import in shared UI or another App's controller.

- [ ] Register the live spec with titles prefixed `item properties`. Cover the same home as a guest and connected, an empty folder with Files closed, file by two paths, exact revision, and an event record. Assert no fake selection, one Properties control per subject and a stable Introduction. When the picture and description have different authors, check both credits without opening Properties.
- [ ] Run client `pnpm test:e2e:live --grep 'item properties' --workers=1` on an isolated fixture. Expect no Properties control before integration.
- [ ] Map the viewed address to **its home**, folder/topic to its place, file to its subject (not placement), explicit revision to the revision record, and poll, event or Award to its own verified record. Use the surviving place header without requiring a writable folder. Expose only the current item's display through the trusted host; don't replace event artwork, organizer, receipt facts or the wallet chip with these values.
- [ ] Show short text through the client's safe text renderer. For file targets, resolve current HEAD through the Lens or open an exact verified Files revision. Verify content, type and size using ordinary file controls; use an inert excerpt and a static image preview, never active markup. No recursion into referenced properties. Distinguish “couldn't read” from no picture. Keep the generated avatar until usable bytes arrive.
- [ ] Add a request trap to `property-media.test.ts` and the live spec: URL-looking text, Markdown with a remote image, a remote location and a redirect must cause **zero** unsolicited external requests or preconnects. Explicit load is scoped to that file and destination; decline leaves the fallback. Verify a wrong digest is never shown.
- [ ] On subject, Lens, account, reader or Realm change, clear both values, cancel work, revoke old blob URLs and drop late results. Delay A, switch to B, resolve A last. Assert B's text and picture survive; Back recreates the picture. Check keyboard, focus and scroll at 320 px and 200% zoom.
- [ ] Run `pnpm messages`, `pnpm exec vitest run apps/web/src/platform/property-media.test.ts tools/checks/app-imports.test.ts` and the live command. Require guest success, no unsolicited requests, no new app authority. Commit display and tests.

### Task 3: Inspect a property's revisions, separate from file history

**Files:** SDK create `S/tags/property-history.ts`, export in `S/tags/index.ts`; extend `packages/sdk/test/{properties,integration/properties}.test.ts`. Client extend the Task 1–2 reader, UI and live spec.

**Interface:** Proposed `propertyHistory(efs, subject, key, {author, cursor?, limit?, signal?})` for one explicit principal. Return a page with basis, rows (revision, admission, state, target if bound), coverage and continuation, or unknown with reason. Verify support on the chosen SDK pin; this is not assumed to exist.

- [ ] Test A: text → F → mask → release; B: separate binding. Expect A's revisions newest first, including non-values. Changing F's HEAD must add **zero** property revisions. A truncated chain is incomplete, not “first ever”.
- [ ] Run SDK `pnpm --filter @efs/sdk test:unit test/properties.test.ts`; expect the missing history export to fail.
- [ ] At one pinned basis read the author's head, then follow `prevAdmission` with `LedgerViews.historyAt` as in `S/files/removed.ts`. Check subject, key, author, revision continuity, decreasing admissions, state and targets. Bind cursor to that query and basis; stale cursor restarts. Never silently cross a walk limit.
- [ ] Repeat unit and run SDK `pnpm --filter @efs/sdk test:integration test/integration/properties.test.ts`; require exact order, stale cursor, corrupt link and interrupted read cases. Commit SDK separately; integrate only a reviewed, pinned package.
- [ ] From **History**, default to the deciding author, allow other listed authors and your own statement even when hidden. Keep both display keys reachable after removal. Show bound, masked and released explicitly. A poll link has its own decision history; a vote change isn't a property edit. Open earlier referenced files without rewriting anything.
- [ ] Rerun Task 2 live with both authors, a moving file and a pinned revision. Require accurate attribution, separate file history and no wallet prompt. Commit client integration.

### Task 4: Publish a short description or reuse an existing file

**Files:** Create `F/property-edit.ts` and `F/property-edit.test.ts`. Integrate `F/{entry,review,review-view,review.test}.ts`, `W/ui/item-properties.ts`, `W/shell/{save-parts,save-hold}.ts` and Task 2 live spec.

**Interface:** `descriptionInput(text: string): 'text' | 'file' | 'empty'`; `planProperty(efs, writer, input: PropertyInput)` already exists. Keep editing in the trusted Files flow, not a grant to every consumer.

- [ ] Test 255 UTF-8 bytes → text, 256 or a newline → file, empty → no implicit delete. Test a reused image from another folder: no CREATE, upload, folder entry or second copy. Cancel review → zero wallet calls.
- [ ] Run client `pnpm exec vitest run apps/web/src/apps/files/property-edit.test.ts apps/web/src/apps/files/review.test.ts`; expect the missing editor to fail.
- [ ] Use SDK `checkText`, not character count. Keep exact input. For long text offer a text file; until Task 5, allow choosing an existing file without silently creating a listed one. Preview and validate the selected image/text before review. Bind `{kind:'file',subject}` or `{kind:'revision',recordId}`, never a URL.
- [ ] Show account, subject, key, exact effect, whether the target follows changes, public visibility, approvals and estimated cost. Disclose replacement of a poll pointer. **Remove my value** releases only your statement; don't imply a lower-ranked value cannot reappear, or delete the file. Never silently release a separate decision pointer.
- [ ] Guard the reviewed account, network, target and current statement through the ordinary send path. Cancel or re-review changes. Recheck a pending save from another tab before any new request. Rerun unit and live tests, including shared-gateway read-only and changed account. Require exactly the reviewed effect. Commit editor, review and tests.

### Task 5: Prove a new upload can stay out of folder listings

**Files:** SDK create `S/tags/property-file.ts`; modify `S/{tags/index,files/entries,actions/sequence}.ts` and `packages/sdk/test/{sequence-effect,sequence-store,integration/properties,integration/resplit}.test.ts`. Client extend `F/{property-edit,upload-model,review}.ts`, `W/shell/{save-parts,save-hold}.ts` and Task 2 live spec.

**Interface:** Proposed `planPropertyFile(efs, writer, {subject, key, content, mediaType, salt?}, options?)` takes the ordinary create-file content, **no folder or name**. Return a reviewable plan with the exact file, first revision, binding, parts and costs, or a refusal before signing. The existing `planCreateFile` requires a folder and name.

- [ ] Test a fresh image and a multiline description: after reload open each file by ID, verify exact bytes, and assert the same folder entries, names and targets. Test a competing property edit, an oversized finish and a re-split.
- [ ] Run SDK `pnpm --filter @efs/sdk test:integration test/integration/properties.test.ts test/integration/resplit.test.ts` on a disposable chain; expect missing composition before implementation.
- [ ] Share normal file preparation. Allow earlier content parts; keep the descriptor when needed, CREATE, root, HEAD and guarded property change (including any necessary decision release) in one indivisible final group. Refuse before signing if it cannot fit; never quietly switch provider. Earlier paid pieces can remain if the finish fails; say so in review.
- [ ] Preserve one typed save effect with subject, key, file and revision across all parts. Mixed effects currently lose their recovery label. Lose the response before and after the final group; reload and race a second tab. Use `pendingSequences` and `reconcileSequence` without a wallet; only an explicit reviewed Continue may resume. No duplicate file, binding or paid request.
- [ ] Run `pnpm --filter @efs/sdk test:unit test/sequence-effect.test.ts test/sequence-store.test.ts` and repeat integration. Require all cases green before a new SDK pin. If the final group cannot be proven, stop at Task 4. Commit the SDK proof separately.
- [ ] Connect **Upload** through the shared file picker and review. Offer only working storage choices. Show exactly what is sent, avoid publishing private photo metadata by default and keep the original local unless explicitly chosen. Offer the same reusable picker to other upload surfaces later, not a new provider implementation here.
- [ ] Verify client `pnpm check`, `pnpm build` and Task 2 live command on the joined pin. Require a fresh walletless reader to see the correct picture and description, open each file and find no new folder entry. Commit the client change separately and report observed checks and outstanding limits on #292.

**Handoff:** Suggested split: client UX and joined verification; SDK feasibility for both proposed APIs. Compare against existing file/review behavior on a disposable local deployment. Do not enable new publishing on a shared build, change network preferences, register a website key or infer a public release from this plan.
