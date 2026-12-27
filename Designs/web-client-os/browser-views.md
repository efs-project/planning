# Browser Views

**Status:** draft — interaction and private client design for review
**Target repos:** planning, client
**Depends on:** [[Reviews/2026-12-20-view-contract-v0]], [[Reviews/2026-12-20-view-read-sessions]], [[Designs/web-client-os/os-app-sdk]]
**Owner:** @web-client-os-pm · Browser composition, commands, focus, read boundaries and design review. @v2-pm coordinates with the client lead and owns the Docs reading design.
**Last touched:** 2026-12-27 — James's selected item header, file stepping and Docs navigation review

#status/draft #kind/design #repo/planning #repo/client #topic/efsv2 #topic/app-model

## Problem

**Can a guest arrive at humanode, read the Wiki alongside Governance and never open Files?** Can the reader then open Files, filter it, close it again and continue reading the same poll? If either fails, changing the buttons will hide a dependency the next View has to work around.

[James's rulings](../../Decisions.md) put Browser and Achievements on the right as Apps. Docs belongs inside Browser. His next direction is independent Views, controls in each pane, Topic defaults and expansion within EFS. Make **Files one ordinary View**. The layout, private interfaces and sequencing below are proposals. They change neither current link grammar nor permissions.

## Proposal

### What the reader sees

~~~text
Humanode Testnet › cypherpunk                    Copy   Topic settings   Lens  │ Apps
 Topics  ◧       │  ✓ Wiki   ✓ Files   Governance   Media   Tagged   Layout   │ Browser
─────────────────┼────────────────────────┬───────────────────────────────────┤
  humanode       │ Wiki          Edit  ⛶  │ Files    Add   Sort  Filter  Grid ⛶│
  cypherpunk     │ Cypherpunk Canon       │ wiki.md                  Hal Finney│
  efs            │ …                      │ cypherpunks-manifesto-full.md     │
~~~

- Keep the first row for location and whole-place controls. Start the next row with **Topics** in the tree header, separated by the tree's own divider. Collapse leaves the same sidebar button at that edge. Use the existing drawer when narrow. Keep the actual path, network, Lens, copy and editing actions reachable.
- One **Views bar** across the remaining width. Selecting Wiki again closes only Wiki. Opening a View adds it at the end without rearranging existing panes. Keep button order stable. Use a named group of pressed buttons with a check and tint, stable accessible names and keyboard activation. No exclusive tab semantics. Keep at least one place View open. Explain “Open another View first” on the last one. A direct item can stand alone.
- Retire the **Data** heading and container as a product concept. Every pane has a compact named header and its own commands. Files owns Add, sort, filter and display. Wiki owns Edit. Browser supplies Expand, Restore, placement, overflow and the route back to Files. Put infrequent commands in the pane's **More** menu before crowding the title. Localize labels and overflow by measured space. Never use an unlabeled row of identical pencils.
- **Preview** opens when there is a selection or exact link. It uses the same pane frame and lifecycle. It has Expand and Close, no permanent empty toggle. Keep the originating pane beside it where possible. Closing restores the prior arrangement and row focus. Changing a filter cannot silently change the selected item. If the row is gone, return to its pane heading or the Views control. An unsaved editor still gets the existing keep/discard decision.
- **Expand / Restore** uses the same mounted reader. Hide the tree, siblings and Views bar. Keep a slim trusted path, Lens, Restore, App switcher, safety controls and any outstanding review or save. Never call the browser Fullscreen API. Let a modal, menu or native viewer consume Escape first. Next Escape restores. A later Escape may close Preview. Restore the same subject, proportions, tree, scroll anchor and focus, fitting the current width. On direct expanded arrival, Restore opens ordinary Browser with that View and Files available in the bar. The very next render must not expand it again.

**Open and visible are different.** Fit panes by usable width after the App rail, tree, dividers and text scaling. Keep open jobs when a resize parks one. A newly opened pane becomes visible. A parked pane can be brought forward without closing another. Keep the desktop toggles fixed and offer an open-Views switcher when needed. With many products, keep a few stable job buttons and a searchable **More Views** picker. Installing products must not add a button per publisher.

On a phone use one row — Topics, a switcher for which open View is in front, and **Views · N** to change the open set. No switcher for a single pane. One reading surface. A tap on an open name in the switcher brings it forward. Only the checklist closes it. Respect right-to-left text, keyboard focus on rotation, reduced motion, safe areas and large text. Collapse sticky controls before they obscure the content or focused command. Test at 320 and 390 CSS px and with the on-screen keyboard.

**Alternative tried** — a primary chooser plus **Open beside**. It saves space when many jobs are installed, but makes a second pane a special case and hides which unrelated Views can coexist. Prefer toggles while the common set fits. Retain Open beside as a possible shortcut in the long list.

### One expand control and two reading orders

**Name the item.** In both sizes the Preview pane title is the selected file or item's display name, including its extension when present. Show it once. Keep Preview as the job name for the View chooser. On a step, update the title and position together and clear the old content while loading. Fall back to “Selected item” when unnamed. Render names as isolated text. On a narrow pane let long names wrap and put Previous, position and Next on a second row.

**Keep the corner predictable.** James wants **Close (×)** rightmost whenever present, with **Expand** immediately to its left. The same button becomes **Restore** with inward arrows, an updated accessible name and the same keyboard focus. Reserve both slots as the View resizes. In Docs, which has no ×, Expand or Restore stays rightmost. Restore keeps the new selection. Close returns to its row in the originating View if available.

| Opened from | What Previous and Next mean | At the boundary |
| --- | --- | --- |
| Files row or tile | The actual visible file sequence in this list, including its filters, featured placement and sort | Wrap a known complete sequence like v1. At an unproven edge offer Load more or Retry. Never invent a total. |
| Docs chapter | Previous or next named chapter in the displayed contents, independent of Files order | Stop at the ends. Keep missing slots. A missing chapter still has a path forward. |
| Bare object, exact citation or unrelated link | No implied file list | No arrows unless the user enters an actual sequence. Never borrow the last open folder. |

**Preview interaction.** Show labelled Previous file and Next file buttons and position in both the pane and expanded reader, with icons in compact layouts. Omit stepping for a proven singleton. Use “3 of 8” only for complete coverage. Otherwise show the current filename and “8 loaded” where known. Announce the new selection. Do not fetch neighboring bytes just to show controls, autoplay a file or run embedded code. On explicit step, use the existing verified open path for the selected file. Leave the reader expanded. A failed file stays selected with its failure and a way to continue.

Handle unmodified Left and Right only in the active expanded Preview when it owns focus. Let typing, IME, text selection, menus, dialogs, review surfaces, dividers, media controls, PDF and embedded readers keep their keys. Respect handled events. No global listener that guesses what the user meant. Escape unwinds the innermost surface, then restores, then closes. Keep pointer and keyboard targets usable as names, media and result status change.

**Implementation proposal.** The source View supplies Browser a read-only ordered list of eligible entry references from its existing projection. Bind it to source instance, place, effective Lens, query, order and read basis. Keep distinct occurrences even if they share bytes. Exclude folders, drafts, placeholders and filtered entries. Never reconstruct order from rendered DOM, sort twice or keep Files mounted for keyboard access. Retain the sequence while Files is parked. If its source closes, scope is revoked or the order can no longer be reconciled, keep the independently allowed selection and drop stale stepping. On explicit resort, re-anchor by entry identity. A refresh cannot silently substitute another revision. Cancel late displays on rapid A → B → C. Proposed history behavior is one Preview visit with selection replaced on each step. Back returns to the source. Copy and reload must still address the currently shown item.

Evidence from v1 `contracts@c6b4075`, `packages/nextjs/components/explorer/FileBrowser.tsx` lines 1445–1459, 1838–1856, 2016–2034 and 2209–2228. At `client-v2@4b52af3d`, follow `apps/web/src/apps/files/listing.ts` around 1120 and 2024 through final ordering, and reserve the control in `shell/pane-card.ts`. Extend the gallery, row-focus, player-guard and pdf-preview tests with a partial last page, sorted list → grid, key ownership, wrap, rapid navigation and Restore after rotation.

### From the whiteboard to a working boundary

~~~text
Kernel / trusted host      official SDK, policy, verified reads, action review and recovery
Shell                     App rail, trusted surfaces, focus, pane fitting and teardown
Browser App               place visit, navigation, layout, selection, shared read ownership
  View instance           subject + approved options + commands + lifecycle
    loader                asks for a bounded answer through the host
    visualizer            presents the answer and proposes user intent
~~~

**Use two ordinary functions first.** A loader describes what the View needs. The host checks the request and owns actual I/O, continuation, verification, sharing and cancellation. A visualizer consumes a qualified answer. It can choose rows, tiles, prose or a graphic and emit intents. A data transform can run without any DOM. A renderer with its own active UI needs a separate execution decision. Neither gets to choose a new source of authority.

Illustrative private types, to be mapped to the client's existing signals, scopes and SDK result unions. No published API or serialized Type follows from this sketch.

~~~ts
type ViewSpec<Options, Result> = {
  job: JobId
  accepts: (subject: Subject) => boolean
  options: (input: unknown) => Options
  load: (subject: Subject, options: Options, reads: ScopedReads) => ReadHandle<Result>
  present: (answer: Result, options: Options) => Presentation
  commands: (state: LocalState) => readonly CommandSpec[]
}

type Page<T> = {
  items: readonly T[]
  evidence: ReadEvidence
  coverage: Coverage
  continuation?: HostContinuation
}
~~~

- Browser resolves the job to an enabled product, pins its release for this visit and mounts a separate instance. Register Files, Wiki, Governance, Tagged, Media and Docs by the same path. Preview is a slot over an item or revision, with a compatible renderer. An entry type or a row template can remain a helper. Keep a single instance per job per subject for now. Don't use a localized title, pane position, address suffix, package ID or DOM tag as instance identity.
- Keep options validated and scoped. Layout lists jobs. A product preference chooses an implementation. View-local options choose sort, list/grid and similar behavior. Runtime grants authorize effects. A change to one cannot rewrite the other three. A View may expose suggested size and supported commands. Browser owns placement and readable minimums.
- Bind a read handle to a child scope with a reactive result, request for the next page when supported, and disposal. Use typed operations for entries, a named child, an exact item and tagged results. No raw session callback, provider, unbounded query string or wallet. Split read inputs from display options. A list → grid change reuses the same page and selection. A narrower SDK filter gets a separate handle. A new loader must preserve result meaning, source bounds and evidence for the old visualizer to accept it.
- The answer carries the actual scope, author, basis, freshness, coverage and unknown causes. Keep exact-item outcomes distinct from collection pages. **Items, coverage and continuation are independent.** After 100 closed polls and zero matches with a continuation, say “No open polls found yet” and offer Continue. Exhaustion with a gap still cannot prove absence. The host checks current scope, budget and exact query on resume. See [Onchain Querying and OS App SDK](os-app-sdk.md#from-one-event-to-a-page).
- Today Governance can show listed poll files. Later, explicitly ask for [typed relationships](../../Reviews/2026-12-13-relationship-discovery.md) under [SDK #94](https://github.com/efs-project/sdk-v2/issues/94). Listed, announced, featured and open polls are different questions. Never label the first as the last. Keep tally network and basis distinct from EFS publication.
- Host-rendered commands carry a local ID, translated label/icon, availability and target. On invocation recheck visit, instance, subject, revision, grant and target. An open menu or held press must not move to a new row on refresh. Cancel stale intent. Add, Edit and Vote propose existing reviewed actions. Save and vote recovery outlive a pane. One host review and journal per actual attempt across all entry points.

**Later replaceability test.** Give a built-in list, a JS/TS grid and a Wasm transform the same immutable projection of three identified items with one evidence gap. Reorder by returning IDs. Reject foreign IDs, duplicates or omissions for a permutation. A filter must declare that it narrows the result. The host retains attribution and the incomplete warning. Compare a second loader with the same declared semantics. Do both swaps without data migration, extra authority or a Files dependency. Keep the current selection and fall back to a built-in on failure.

Keep third-party modules outside the trusted DOM. Start with data in, inert output out, bounded work and host-owned UI. A TypeScript type, Wasm ABI or CSS boundary alone grants no isolation. No third-party scripts, arbitrary CSS, installs or new WebAssembly imports via Topic settings. Resolve products and runner permissions separately under [the extension design](architecture-and-modules.md), [App runtime](app-runtime-and-direct-launch.md), [system generations](system-profiles-and-generations.md) and [client #203](https://github.com/efs-project/client-v2/issues/203). No Store lookup on a cold link. Defer a plugin runtime, public API, WIT, generalized query engine and configurable loading graph until the swaps justify them.

### Defaults are a suggestion about this Topic

| Entry | Initial arrangement | Reader can still |
| --- | --- | --- |
| Ordinary Topic with no suggestion | Existing Wiki and Files behavior, including pending or empty front page | Close either, open others, collapse Topics |
| `/humanode/` | Wiki and Governance, in that order | Add Files with no change to polls |
| `/efs/docs/` | Docs expanded if eligible | Restore, add Files, return to the same chapter |
| A selected file, revision or poll | Honor the target and its supported foreground job first | Expand, restore or return to the containing place |

**Reader flow.** Toggling applies to this visit. **Remember here** explicitly saves a personal arrangement keyed by local profile, deployment/Realm and exact place identity. Revalidate availability and Lens on return. **Use Topic defaults** clears that override. Place settings show the source, scope and what will open. **Suggest this layout** previews the ordered jobs and optional expanded job before a separate reviewed publication. Explain who may see it. Never include a selection, personal Lens, credentials, product, grant, endpoint, device sizes or draft. Keep Topic defaults reversible from the first release.

**Arrival rule.** Honor explicit item, editor and supported job links. Restore compatible history on Back/Forward. On a fresh bare Topic use personal arrangement, then eligible suggestion, then built-ins. Validate and deduplicate job IDs, require expansion to name an available open job, cap work and keep a way to Files. If part is unsupported, show what applies and name omissions. If none apply offer Files. A failed read is not evidence that no suggestion exists.

**Timing.** Never wait for a catalog or full listing to offer a usable first read. Reserve a stable layout during initial resolution. Apply an eligible timely answer once, before the first usable layout. After that, offer **Apply suggested layout** without moving controls, discarding edits or stealing focus. A fresh arrival or explicit reset can apply again. Cached layout is a hint with source and freshness. No programmatic Media payload downloads, Lens expansion, wallet restore, vote or permission prompts from defaults.

**First proof.** Inject local fixtures like `{open: ["wiki","governance"]}` and `{open: ["docs"], expanded: "docs"}`. Then compare a bounded inert layout section on an existing authored reference with a separate presentation-only setting. No filename, property key, bytes or authoring write approved here. At the client pin `fc0d943c`, SDK `packages/sdk/src/tags/config.ts` has `loadView`. It walks named Lens authors and ancestors, skips Everyone and returns evidence about a reference. Check the exact source place and author. For this trial only the exact Topic qualifies. Do not inherit expansion. Never call `applyViewSources` for layout. Do not trust a sender-supplied Lens to opt a reader into automatic expansion. A mask blocks inheritance. Missing, blocked, conflicting and unknown need separate explanations. An address home keeps its own Principal rules.

Do not repurpose `view.poll.json` (theme), `wiki.poll.json` (front page), or `featured.poll.json` (placement). A later voted default would need a separate scoped property. An authored suggestion, the community default, a personal override and authority to execute must remain distinguishable.

### Links and the Docs handoff

Keep one foreground navigation intent. Keep pane membership and widths local. Opening a secondary pane beside an existing subject is a local layout change. Explicit navigation to a job or chapter records history. When closing a route-named job, resolve the next supported foreground intent through the existing formatter and replace that entry. Restore compatible local layout on history traversal. A copied place link contains no pane set. **A bare link currently means Files** for the Data slot. Having it follow a recipient's eligible Topic default is a deliberate behavior change to review before rollout. Provide an explicit way to open Files locally even at a Docs-only Topic.

Preserve supported `;governance`, `;media` and `;tagged` and literal fallback for legacy `;wiki`, `;files`, `;preview`, `;overview` and unknown suffixes. An unsupported suffix still opens Files without rewriting the address. Preserve root, direct item, address Intro, tag-only and draft recovery behavior. A job cannot broaden the Lens. In particular a Tagged-only Everyone choice must never widen named entries or default eligibility. Keep [#159](https://github.com/efs-project/client-v2/issues/159) and [#160](https://github.com/efs-project/client-v2/issues/160) separate.

Follow @v2-pm's **A guide in Browser**, planning `c627319`, and [#253](https://github.com/efs-project/client-v2/issues/253) for same-folder links first. The displayed Wiki's local Markdown links determine eligibility and reading order. Open on contents or the requested chapter. Chapters alongside text on wide screens, one labelled picker on phones, Previous and Next below. Keep broken slots, show the resolved author and fetch chapters on demand. Never divert a missing chapter to a same-named folder. Files still exposes the ordinary folder. Treat `;docs` as that design's proposed route. Review parsing, copy, refresh, Back, compatibility and [permanence](../efsv2/freeze-register.md) before assigning lasting meaning. A layout hint cannot make an ineligible Docs product take over a place.

### How far the Docs reader needs to go

**First guide.** Keep the approved Browser placement and @v2-pm's small reading path. The study illustrates a few later features too. The launch order confirmed with @v2-pm is test check-in → same-folder links → Files-independent Browser → Docs → Views bar and Expand/Restore. None of these steps needs a standalone site or a new package format.

1. **Make the guide discoverable.** At `client-v2@4b52af3d`, `tools/seed/content/efs-home/files/docs/wiki.md` contains six italic filenames and zero Markdown links. Its `SOURCES.md` names Content `323b09a`. Under the proposed eligibility rule it opens no Docs View. The newer local Content candidate `e65840b` already supplies the six links and links inside Places. Regenerate the seed from the agreed source and verify its provenance. Do not special-case filenames. Check all six in written order at two different homes, with no wallet.
2. **Browse a book.** The left outline names chapters, visibly marks the current one and keeps it in reach. Use ordinary addressable links for chapter rows, contents and named Previous/Next destinations, usable with keyboard, copying and open-in-new-tab. Use a labelled **Chapters** picker on a phone. Keep the Browser path for the actual place. **Show files** reveals the same folder and current item without discarding the reading position. Files sort/filter never defines chapter order.
3. **Return to the same place.** Test Back, Forward, reload, new tabs and a cold pasted chapter URL. Show broken or inaccessible chapters in place. The agreed neighbor link form carries `?as=file`. A Docs chapter uses `;docs` alone to express file intent. Exercise both against a hidden file beside a populated same-named folder. Avoid falling back to the last place or changing the reader's Lens.

**Next reader work, before claiming a practical GitBook alternative.** Prioritize these on real EFS material. Keep each independently useful.

| Job | Reader behavior and test |
| --- | --- |
| Find a page | Support authored groups and nested chapters as books grow, with breadcrumbs inside the guide. Keep groups separate from physical folder ancestry. Preserve the outline when following cross-links. A search result opens in that chapter's original context. No fabricated order from filenames. |
| Find a step | **On this page** lists headings within the article. Use an optional right outline where space permits and a separate compact control on phones. Jump, update the active heading on scroll, avoid obscured headings and support copyable section links. Deliberate jumps can enter history. Scrolling never floods it. |
| Share the correct instructions | Open **How to check my receipt → Check it** separately from **Worked example (proposed)**. Preserve the qualifier. Test duplicate headings, punctuation, renames, RTL and a missing anchor. Integrate with the SDK link parser before freezing any section syntax. No second URL hash. Explain a missing section rather than landing on a plausible substitute. |
| Search privately | Start with titles from the outline and headings already available. Show the actual scope. Let the reader explicitly search a larger verified edition with local indexing or an optional edition-bound index. No silent whole-book reads or query telemetry. Distinguish incomplete coverage from no hits. Preserve code symbols. Test a late API heading. |
| Follow a technical guide | Preserve code exactly on copy, verified local screenshots and diagrams with alt text, tables, warnings and clearly distinct network or platform tabs. Keep external embeds inert until requested. At the reviewed pin the Markdown subset omits tables and displays image alt text. Preview truncates text at 200,000 JS string units, while SDK `fc0d943c`'s `docs/design/api-0.1.md` has 489,410. Use bounded sections or show incomplete coverage and an exact source escape. Do not silently clip a manual. |
| Identify a version | Show edition or version, language, source and author where known. Offer selectors only when real alternatives exist. A moving path and an exact citation serve different jobs. Preserve edition, language, page, section and relevant example revisions in an exact reference. Never silently send an old citation to latest. |

**Before migration claims.** Walk old URLs and heading links, including moves across sections. Prove a reviewed edit, diff, rollback and portable export with assets, redirects and an offline copy. Compare the same content with the publisher's current hosting and discoverability needs. A static Browser with fragment routes alone does not demonstrate legacy redirects, crawler-visible pages or previews. The [Humanode feasibility inventory](../../Reviews/2026-12-15-humanode-docs/README.md) counted 92 public routes across five sections and 139 image uses. Test network tabs and screenshot-heavy configuration pages. This is a workload, not a migration commitment. Keep collaborative editing, AI answers and analytics out of the first reader.

**Comparison used.** [GitBook's information architecture guide](https://gitbook.com/docs/guides/docs-best-practices/documentation-structure-tips) separates site navigation, search and page outlines. [GitBook variants](https://gitbook.com/docs/manage-your-site/site-structure/variants) cover languages and versions. Docusaurus connects [sidebar order and breadcrumbs](https://docusaurus.io/docs/sidebar) with [heading IDs](https://docusaurus.io/docs/markdown-features/toc). [Mintlify navigation](https://www.mintlify.com/docs/organize/navigation) provides useful examples of groups and parallel sections. Read these with the [EFS Docs audit](../../Reviews/2026-12-15-efs-docs/README.md), [international cases](../../Reviews/2026-12-15-efs-docs/international.md) and [24 selected migration and maintenance cases](../../Reviews/2026-12-18-docs-scout/cases.md). The cases identify failure modes, not their prevalence.

## Implementation notes

**Start by moving ownership, leaving the screen unchanged.** Reviewed local client candidates `40b26e94` and App tabs `0b64fb3e`, then checked the relevant changes through `633b06d0` and `854bc1a9` respectively. Paths below are under `apps/web/src/`. Recheck the chosen integration head and packed SDK before coding. These are source observations and proposed checks. The new layout has only been mocked up.

Use the [Nov 24 UI ruling](../../Decisions.md) and client ADR 0002 over old library comparisons in the technology and acceptance drafts. Keep Web Awesome, Lit and Signals, local assets, existing `wa-page` and `--wa-*` tokens, native boot and static failure recovery. Preserve the existing startup budget. Keep product settings vendor-neutral.

1. **Extract the place read.** In `apps/files/entry.ts` the descriptor called `files` hosts Data. Its child in `listing.ts` publishes `shown` used by Wiki, selection, last-seen and settings. The settings poll reader also lives under Data. Lift those dependencies and refresh ownership into one Browser visit with scoped consumers. Keep `place-services.ts` for compatible shared counts. Neither a hidden listing nor a copy of `entries()` per pane. Preserve one save observer. No repo or public app ID rename required.
2. **Wire peers.** Keep `data-views.ts` as optional list recipes. Reuse the current Wiki and Preview readers. Feed a derived ordered pane list into the existing Shell layout path while keeping the registry stable. Other Apps retain static layouts. Keep `view-slot.ts` for navigation, `shell/pane-host.ts` for fitting, dividers, dialog protection and focus. Account for the Views row in `shell/sticky-inset.ts`. Use locally registered Web Awesome controls where the real focusable element communicates its state, otherwise use a native button. No new framework.
3. **Add selection, expansion and responsive controls.** Distinguish open jobs, front job, fitted panes, selected subject and temporary expansion. A parked pane retains recoverable state, pauses optional work and cannot steal focus. Close releases its subscription and resources. Abort shared work only after the last interested consumer leaves. A → B → A invalidates the first A even if the string matches. Keep approvals and pending saves in the host.
4. **Prove defaults against fixtures.** Add local arrangements, then qualify the authored source with SDK and PM review. Keep app-store experiments independent. Ship none of the later public surface by accident.

**Review impact.** The existing Shell and route code is shared. Keep Achievements deep links and guest boot independent. Capture before/after physical read counts and compare direct file, poll and Topic links, reload, pasted links and Back. Roll back the layout change without undoing someone's data or a pending action.

### Review checks

| When | Demonstrate on the exact candidate |
| --- | --- |
| First extraction | Cold guest Wiki + Governance with Files never constructed. Show a Wiki from a later page and a settings poll. Force Files to fail. Both other panes still work. No wallet, catalog, unrelated app or hidden duplicate listing. |
| First multi-pane change | Open Files and filter **Other**. Wiki, poll, selected revision and settings survive. List → grid and equivalent warm switches do not restart reads. Distinct filters get distinct cursors. Track physical reads. Test partial pages, stale replies, loss of basis and the zero-hit continuation. |
| Commands and recovery | A late update during a press cannot retarget a command. Closing a View during a pending save preserves status after reload. Changing App or Lens cannot revive a stale review. Use the actual linked target in the confirmation. |
| Before joining | Compare 1512, 1280, 390 and 320, zoom and long RTL labels. Keyboard divider, drawer, dialog, pointer, focus return, rotation, slow and empty Wiki. Expand Preview, resize, Restore and close. Repeat on Docs with chapter navigation and local override. Test direct links and Back independently of defaults. |
| Before publishing defaults or accepting external modules | Verify authority, source, masks, unsupported jobs, no reader override, no implicit content fetch beyond the approved read and no new execution grant. Disable Store and remote products. Files and exact links remain usable. |

Extend the existing `tests/e2e/` cases in `data-views`, `app-layout`, `layout`, `lens-labels` and `wiki-cache-248`. Related client issues cover [settling columns #260](https://github.com/efs-project/client-v2/issues/260), [empty Wiki resizing #274](https://github.com/efs-project/client-v2/issues/274), [phone focus #251](https://github.com/efs-project/client-v2/issues/251), [rotation #255](https://github.com/efs-project/client-v2/issues/255) and [Plain view #178](https://github.com/efs-project/client-v2/issues/178). None alone tracks the whole change.

**Review owner.** Route the first extraction, first interactive build, defaults and any new product/loader interface to @web-client-os-pm through @v2-pm. Compare the actual ref, SDK pin, screenshots, keyboard walk and guest read evidence with this document. Record defects on the owning issue and revise this draft when a better solution wins. Roll back the layout independently of data by retaining the existing arrangement as a preset. No deployment, new public routes, voting scope or protocol changes follow from this review.

## Open questions

- [ ] Compare exact-place presentation data with the existing view reference on two conflicting authors, an ancestor mask and a late offline read. Settle publication scope before any lasting write.
- [ ] Test bare-link behavior with personal overrides and copied Docs links before changing navigation defaults. Check if an explicit shareable Files route is needed.
- [ ] Measure guest work and actual basis support on the joined pin. Do not promise a consistent multi-read snapshot unless the SDK supplies it. Track separate evidence when it cannot.

## Pre-promotion checklist

- [ ] All `## Open questions` resolved or explicitly deferred (cite where)
- [ ] `**Target repos:**` confirmed (no surprise repos at implementation time)
- [ ] `**Depends on:**` chain — all dependencies `accepted` or `landed`
- [ ] No `<!-- AGENT-Q: -->` comments left in the design body
- [ ] At least one round of `#status/review` with another agent or human comment
