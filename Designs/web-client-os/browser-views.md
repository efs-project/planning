# Browser Views

**Status:** draft — interaction and private client design for review
**Target repos:** planning, client
**Depends on:** [[Reviews/2026-12-20-view-contract-v0]], [[Reviews/2026-12-20-view-read-sessions]], [[Designs/web-client-os/os-app-sdk]]
**Owner:** @web-client-os-pm · Browser composition, commands, focus, read boundaries and design review. @v2-pm coordinates with the client lead and owns the Docs reading design.
**Last touched:** 2026-12-30 — proposed guest check for reusing a finding across Views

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
  product: ProductRef // separate from the job, even for a single built-in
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

**Reader flow.** Toggling applies to this visit. **Remember here** explicitly saves a personal arrangement keyed by local profile, deployment/Realm and exact place identity. Revalidate availability and Lens on return. **Use Topic defaults** clears that layout override and preserves personal product choices. Place settings show the source, scope and what will open. **Suggest this layout** previews the ordered jobs, optional expanded job and any explicitly suggested products before a separate reviewed publication. Explain who may see it. Never copy installed defaults, selections, personal Lens, credentials, grants, endpoints, device sizes or drafts into a suggestion.

**Arrival rule.** Honor explicit item, editor and supported job links. Restore compatible history on Back/Forward. On a fresh bare Topic use personal arrangement, then eligible suggestion, then built-ins. Reject ambiguous duplicates, cap work and keep a way to Files. If part is unsupported, show what applies and name omissions. If no open entry works, use the ordinary built-in layout. A failed read is not evidence that no suggestion exists.

**Timing.** Never wait for a catalog or full listing to offer a usable first read. Reserve a stable layout during initial resolution. Apply an eligible timely answer once, before the first usable layout. After that, offer **Apply suggested layout** without moving controls, discarding edits or stealing focus. A fresh arrival or explicit reset can apply again. Cached layout is a hint with source and freshness. No programmatic Media payload downloads, Lens expansion, wallet restore, vote or permission prompts from defaults.

**First proof.** Inject the local examples below. Later compare a bounded section on an existing authored reference with a separate presentation-only setting. At SDK [`fc0d943c`](https://github.com/efs-project/sdk-v2/blob/fc0d943c70d0724119648b281cd45fff805cb970/packages/sdk/src/tags/config.ts#L631-L674), `loadView` walks named Lens authors and ancestors and returns evidence about a reference. An Everyone-only Lens makes zero requests and reports no listed authors. It cannot discover a stranger's defaults this way. Check the exact Topic, author, revision and read basis. Do not combine settings across authors, inherit expansion, change a Lens or bypass a mask. Missing, blocked, conflicting and unknown need separate explanations. An address home keeps its own Principal rules.

Do not repurpose `view.poll.json` (theme), `wiki.poll.json` (front page), or `featured.poll.json` (placement). A later voted default would need a separate scoped property. An authored suggestion, the community default, a personal override and authority to execute must remain distinguishable.

#### One entry per View

**Draft after [three design reviews](../../Reviews/2026-12-27-topic-configuration.md).** Keep everything an author can suggest for one View together. The ordered `views` list replaces the separate `open`, `expanded`, `options` and `handlers` indexes in the earlier sketch. Only list Views this Topic configures. These are private examples. No filename, property key, public schema, registration or write has been approved.

This example opens `/efs/docs/` directly in expanded Docs.

~~~json
{
  "version": 1,
  "views": [
    { "job": "docs", "start": "expanded" }
  ]
}
~~~

List order gives the initial pane order. Each entry states its starting behavior explicitly.

| Start | On arrival |
| --- | --- |
| `open` | Join the open set. Browser fits panes to the screen. |
| `expanded` | Open and occupy the Browser area. Only one can start expanded. Restore reveals the other open panes. |
| `closed` | Keep the options for when the visitor opens it. No View import, read or permission prompt. |

Omitted Views remain available with ordinary defaults. An unconfigured Topic keeps its existing behavior. Keep toolbar order stable. When space is tight, show the expanded View or the first eligible open View first. Do not move keyboard focus merely because settings arrived. A View opened manually still joins at the end. Preview requires an actual selection.

**Whose data?** Start with the reader's own place Lens to find eligible settings. A Topic may separately point to a [published reading](#open-this-folder-as-james-sees-it) for that same place. It cannot bootstrap its own eligibility by naming its author in a Lens. The SDK's separate `applyViewSources` operation can append bounded sources from an already explicit author's resolved View after explicit authors and before Everyone. It cannot chain, write settings or reproduce a sender's ordering over a different reader's Lens. Keep ordinary layout independent of it. The public reading has its own scoped inputs.

#### A Topic can name its Wiki reader

**James's direction, Dec 27.** Put optional product choices and their public parameters in the same Topic configuration as the layout. This extends the earlier job-only suggestion. In Topic settings choose **Wiki → Recommend a reader**, select a product, set its options and preview both the intended result and the built-in fallback. Leaving the reader unspecified still works.

For `/humanode/`, open Wiki and Governance. If the visitor opens Files later, start in grid mode. These identifiers stand in for resolved identities.

~~~json
{
  "version": 1,
  "views": [
    {
      "job": "wiki",
      "start": "open",
      "options": { "showContents": true },
      "handler": {
        "product": { "publisher": "chad", "id": "my-wiki-code" },
        "release": "r7",
        "paramsVersion": 1,
        "params": { "infobox": "compact" }
      }
    },
    { "job": "governance", "start": "open" },
    {
      "job": "files",
      "start": "closed",
      "options": { "display": "grid", "sort": "name" }
    }
  ]
}
~~~

- **Resolve once.** The short key `wiki` names `browser.views.wiki`. Use the [same local lookup as Apps](app-runtime-and-direct-launch.md#choosing-an-app-or-view-by-name). The example stands for a verified publisher, stable product and exact release. A bare name, executable URL or mutable “latest” cannot select code. A handler entry cannot open another pane, redirect the enclosing Browser or set the system default.
- **Pass only matching fields.** Job options like **Show contents** travel with Wiki when the reader accepts the layout. **Compact infobox** goes only to the matching release when the reader accepts that recommendation and its public parameter schema matches. Choosing the same product independently confers no permission to apply those parameters. Never pass them to a replacement. Required read restrictions belong to the host. Preserve them or explain why the View cannot open.
- **Explain the result.** A visitor who already permits this reader here can see the intended page immediately. Someone who chose another reader keeps it. A clean guest gets built-in Wiki, with **Topic suggests my-wiki-code** available under **Open with…**. No download, prompt or Store lookup on arrival. A later **Use once** leaves the profile untouched. A [fixed public edition](#open-this-folder-as-james-sees-it) reports a presentation mismatch separately from content verification.

**At scale.** In Topic settings show one collapsible row per job, summarizing start state, recommended product and changes. Support search, filtering by start state, keyboard move controls and guest preview. Reordering moves the whole entry. Filtering the editor never reorders the file. Keep independent future concerns in their own sections when needed. Keep the installed catalog, runtime instances, pending writes, personal Lens and grants out of the document. A [public reading](#open-this-folder-as-james-sees-it) has its own evidence and scope.

**Validation and editing.** Require a supported version, one entry per canonical job, at least one open or expanded entry and at most one expansion. Reject duplicate object keys before they collapse. Reject ambiguous layouts as a whole and isolate a bad optional handler. If a valid layout asks for open Views this client cannot display, explain which are missing. If none work, fall back to ordinary browsing without applying closed entries' handlers or parameters. Bound size, count, depth and work before use. Preserve unfamiliar entries on editing or refuse a lossy save. See the [failure cases and editing rules](../../Reviews/2026-12-27-topic-configuration.md#failure-and-editing-rules).

### Links and the Docs handoff

Keep one foreground navigation intent. Keep pane membership and widths local. Opening a secondary pane beside an existing subject is a local layout change. Explicit navigation to a job or chapter records history. When closing a route-named job, resolve the next supported foreground intent through the existing formatter and replace that entry. Restore compatible local layout on history traversal. A copied place link contains no pane set. **A bare link currently means Files** for the Data slot. Having it follow a recipient's eligible Topic default is a deliberate behavior change to review before rollout. Provide an explicit way to open Files locally even at a Docs-only Topic.

Preserve supported `;governance`, `;media` and `;tagged` and literal fallback for legacy `;wiki`, `;files`, `;preview`, `;overview` and unknown suffixes. An unsupported suffix still opens Files without rewriting the address. Preserve root, direct item, address Intro, tag-only and draft recovery behavior. A job cannot broaden the Lens. In particular a Tagged-only Everyone choice must never widen named entries or default eligibility. Keep [#159](https://github.com/efs-project/client-v2/issues/159) and [#160](https://github.com/efs-project/client-v2/issues/160) separate.

Follow @v2-pm's **A guide in Browser**, local planning draft `c627319`, and [#253](https://github.com/efs-project/client-v2/issues/253) for same-folder links first. The displayed Wiki's local Markdown links determine eligibility and reading order. Open on contents or the requested chapter. Chapters alongside text on wide screens, one labelled picker on phones, Previous and Next below. Keep broken slots, show the resolved author and fetch chapters on demand. Never divert a missing chapter to a same-named folder. Files still exposes the ordinary folder. A layout hint cannot make an ineligible Docs product take over a place.

#### Humanode shares a guide

**Working examples, no live destination promised.** Keep the SDK's existing `;view` slot. Here `14853` is the example Testnet 5 network. Use the configured head when sharing. `#humanode/` works only where that short name is defined. A network head alone does not pin a ledger. Rebuild on the current static host's base path, including IPFS subpaths, without incidental host query or credentials.

| Fragment | Fresh visit |
| --- | --- |
| `#14853/humanode/docs/` | The Topic. Apply ordinary preferences and eligible defaults, including a published reading if selected. |
| `#14853/humanode/docs/;docs` | Open the guide at Contents, expanded inside Browser. No layout publication required. |
| `#14853/humanode/docs/getting-started.md;docs` | Open the named chapter in that folder with its outline. Keep the chapter readable if the outline fails. |

**First arrival only.** A direct Docs link asks for a reading experience. Browser can start the built-in reader expanded without an extra flag or the browser Fullscreen API. Keep the path, source and exit visible. **Restore** brings the other panes back without losing the chapter. Keep that choice through adjacent chapters, reload of the same history entry and Back. Opening Docs from the Views bar adds a peer pane. A new tab following a shared guide link gets the reading default. Leaving the guide drops its presentation options. A late layout never displaces the chosen chapter. If the guide cannot open, explain why and keep the requested file or place reachable.

**One formatter.** Shell owns the network and app dispatch. The SDK parses and formats the target, optional View and ordered `?key=value&key=value` fields inside the fragment. Browser owns the meaning of supported public navigation options. Keep the trailing slash on a Topic before `;docs`. A chapter takes the file branch only. Preserve existing link limits, decode once, reject ambiguous singleton fields and keep exact citations separate. A later section key needs stable authored IDs and a missing-section state. Never invent a second hash. Presentation changes must not reopen the read. Never carry Docs parameters into Media, another book, a save key or a different app.

**Copy guide link** shares a moving path under the recipient's Lens. Extend the local candidate's guest check for named files to compare the selected contents object and, for a chapter, its selected file at the same place. Check only those targets. If either differs or cannot be checked, explain that the guide may differ and offer the file's own link or exact revision, labelled with the loss of book context. Do not silently claim a matching guide. Even a match for this site's guest today cannot certify other readers, future revisions or Humanode authorship. Humanode can use a [publisher-qualified reading](#open-this-folder-as-james-sees-it) for that stronger promise.

#### Open this folder as James sees it

**James's direction, Dec 27.** A link or eligible Topic setting can open a complete, temporary read-only experience. Inside it, let the publisher specify the public sources and their order, Views, options, arrangement, theme within host limits, selected item and navigation. Do not mix in the visitor's favorite authors, personal sorting or saved layout. Keep an always-visible host label such as **JamesCarnley.eth · Read only** and **Use my view**. Reserve that name for verified attribution. A visitor can exit, inspect the source or fork the public setup without adopting it.

| What the sender shares | What the receiver opens |
| --- | --- |
| A place or guide | Current content under the visitor's Lens, optionally in a named View. |
| James's public perspective | A particular publisher's public recipe for this place. Resolve the selected publication and its inputs once per visit. A later visit may change. No subscription. |
| What James saw | One immutable edition of that reading, including the ordered result and its evidence. Never look up today's winner as a substitute. |

**Share flow.** In Share, choose **My public view**, review the included sources, order and visible material as a stranger, then choose **Latest** or **This edition**. Copy and QR use the same reviewed reference. Require a separate publication decision if the chosen material is only local. A Topic editor can choose the published reference as the opening experience in place of a simple pane list. Preview the publisher and whether it can change. Existing public editions can be shared without re-publishing.

**Entry and control.** A direct public reading link can display immediately through safe built-ins. An eligible exact-Topic default may name the same reading for a bare visit. Honor personal opt-outs and explicit item links. Resolve the outer setting once in the visitor's context. Only enter a matching subject, with no nested redirects or recursive settings reads. Resolve ENS to identify the publisher, then bind the share to the verified Principal and channel or edition. A later name transfer must not retarget an issued link. Show a changed name binding separately. A signature alone cannot establish an organization's official identity.

**For Humanode.** A publisher can make Latest point to successive reviewed editions. A new guest gets the newest verifiable edition while an open reader stays on the edition they started. If currentness is unknown, label any retained edition by its actual date and offer Retry. Verify the expected publisher independently before calling it official. Support can copy This edition at a specific step. An ordinary `;docs` link remains useful even when no one has published a perspective.

**One bounded visit.** Bind all panes and their loaders to the same read-only scope. For a book, Contents, Next, Previous, search and linked assets stay inside it. Outside links leave explicitly. Restore changes presentation only. **Use my view** reopens the subject under the visitor's policy and shows what changed. Back restores the original edition. Cancel late results on each switch. Separate caches, recents and last-seen state. Keep local safety exclusions, accessibility, browser controls and trusted Shell surfaces. No implicit downloads of executable modules, wallet, writes, grants, personal files or changes to defaults. Any action starts afresh outside replay.

**How an exact copy works.** Use the [Web OS profile model](system-profiles-and-generations.md#one-folder-as-a-public-profile) at folder scale. Keep two independently checkable sets of facts.

1. **Reading result.** Pin source Realm and deployment, per-source finalized basis, publisher evidence, public selection rules or their disclosed limits, order, filters, result IDs, exact file revisions and asset digests, chapter and section identities, coverage and gaps. A captured first page remains a first page. The author can share a fixed public selection without publishing a private Lens. In that case verify the selection as published and make no claim to have recomputed its ranking.
2. **Presentation.** Pin the View semantics, options, layout, locale and the exact implementations and dependencies required to reproduce it. A different accessible renderer can show the same verified content. Label a presentation difference independently. Devices can reflow. Reproducing an exact historical screen image needs a separate captured image.

Retain the referenced data and evidence independently of the original host. Load requested members on demand and show what was actually checked. If the index is complete but a screenshot is missing, show the text and the gap. If local exclusions apply, honor them and mark the difference. Never fill from latest. [Share and QR](app-runtime-and-direct-launch.md#share-this-place-or-show-what-i-saw) preview exactly what leaves the device. No private list, history, identity session or unreviewed publication. A one-file revision pins only that file.

**URL boundary.** Keep a live path short. A public perspective or edition needs an independently identifiable, versioned reference that an older reader refuses rather than opening ordinary live content. Compare the [typed reference proposal, §5](../efsv2/links-names-and-reference-profiles.md#5-link-coverage-without-inventing-a-kernel-kind-for-every-destination) before choosing any spelling. Do not overload `@`, a View suffix or an ignorable query flag with that guarantee. No new Core type, lasting route, config format or publication approved here. Review [A9 and the related gates](../efsv2/freeze-register.md) with SDK and v2 PM first.

**Reserve now.** Browser resolves each arrival once into a typed visit. Keep subject, reading mode (own, publisher or edition), resolved data basis, layout and permitted operations distinct. Pass the resulting read scope to each View, including Files. The loader cannot reach around it to the active account or a live fallback. Include scope in result reuse and cancellation. Make the first implementation work with the ordinary mode alone. The [OS App SDK](os-app-sdk.md#how-an-app-asks-for-data) can grow a typed share request later. A View supplies the subject and meaningful selection, never a serialized session.

**Smallest proof after the guide.** Two readers disagree on the author of one chapter. Share the same ordinary folder, a public reading and its exact edition. Check that the folder can differ, the public reading opens identically on both at first and the exact edition still returns the original order and revisions after a correction, ENS transfer and host loss. Remove one asset, disable the original renderer, then return to the visitor's own folder. Verify the two separate warnings, no silent replacement and zero changes to the visitor's Lens or grants. Use retained fixtures and built-ins before generalizing profiles.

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

**Dec 27 route check.** Local client `50e5402d`, packed SDK `61614c82`. Exercised `boot/route.ts`, `platform/settings/model.ts`, `@efs/sdk/links`, `apps/files/{target,view-slot,visitor-file}.ts` in Node, offline. No live book or UI tested.

- `link` → `formatSharedRoute` → `parseRoute` → `linkState` round-tripped both example Docs targets on a root and a subpath. `docs/` selects the Topic. Without the slash the name gets first try. `?view=docs;fs=true` parsed as a single value. The current View registry maps `;docs` to Files. A second hash and `~efs/ref/1` were refused.
- `withView` changed `;docs?section=setup` to `;media?section=setup`. `viewSlot` passed the section through to the underlying location. The SDK retained duplicate section keys. Test removing only presentation fields from read identity while preserving subject distinctions such as file-only intent. Prove no stale option follows a new job.
- With synthetic guest lookups, `visitorFileLink` kept the readable path for the same file and returned its object link on mismatch or unknown. That loses the guide context. Test the two-object check above before promising a book link. Keep [link hygiene #250](https://github.com/efs-project/client-v2/issues/250) and [network choice #272](https://github.com/efs-project/client-v2/issues/272) in the review. [#253](https://github.com/efs-project/client-v2/issues/253) covers neighbor links only.

**Start by moving ownership, leaving the screen unchanged.** Reviewed local client candidates `40b26e94` and App tabs `0b64fb3e`, then checked the relevant changes through `633b06d0` and `854bc1a9` respectively. Paths below are under `apps/web/src/`. Recheck the chosen integration head and packed SDK before coding. These are source observations and proposed checks. The new layout has only been mocked up.

Use the [Nov 24 UI ruling](../../Decisions.md) and client ADR 0002 over old library comparisons in the technology and acceptance drafts. Keep Web Awesome, Lit and Signals, local assets, existing `wa-page` and `--wa-*` tokens, native boot and static failure recovery. Preserve the existing startup budget. Keep product settings vendor-neutral.

**Reserve [App and View choice by name](app-runtime-and-direct-launch.md#choosing-an-app-or-view-by-name) when extracting dispatch.** At local client `1a1e8b37`, keep `apps/files/view-slot.ts` responsible for navigation. Resolve the requested job against a private built-in table before creating a pane in `apps/files/entry.ts`. Include Wiki and Preview even though they sit outside `DATA_VIEWS`. A button or Topic must never import a particular product. Keep job-level option validation independent of any one implementation.

For App dispatch, keep route, guest and network checks under Shell control. Keep `files` as the current Browser ID. When touching this path, separate job lookup from the lazy loader in `apps/registry.ts` before `shell/shell.ts` loads the entry. Preserve the registered Achievements target. Neither path needs a new public descriptor, persisted setting, chooser UI, catalog request or framework for the first cut.

1. **Extract the place read.** In `apps/files/entry.ts` the descriptor called `files` hosts Data. Its child in `listing.ts` publishes `shown` used by Wiki, selection, last-seen and settings. The settings poll reader also lives under Data. Lift those dependencies and refresh ownership into one Browser visit with scoped consumers. Keep `place-services.ts` for compatible shared counts. Neither a hidden listing nor a copy of `entries()` per pane. Preserve one save observer. No repo or public app ID rename required.
2. **Wire peers.** Keep `data-views.ts` as optional list recipes. Reuse the current Wiki and Preview readers. Feed a derived ordered pane list into the existing Shell layout path while keeping the registry stable. Other Apps retain static layouts. Keep `view-slot.ts` for navigation, `shell/pane-host.ts` for fitting, dividers, dialog protection and focus. Account for the Views row in `shell/sticky-inset.ts`. Use locally registered Web Awesome controls where the real focusable element communicates its state, otherwise use a native button. No new framework.
3. **Add selection, expansion and responsive controls.** Distinguish open jobs, front job, fitted panes, selected subject and temporary expansion. A parked pane retains recoverable state, pauses optional work and cannot steal focus. Close releases its subscription and resources. Abort shared work only after the last interested consumer leaves. A → B → A invalidates the first A even if the string matches. Keep approvals and pending saves in the host.
4. **Prove defaults against fixtures.** Add local arrangements, then qualify the authored source with SDK and PM review. Keep app-store experiments independent. Ship none of the later public surface by accident.

**Review impact.** The existing Shell and route code is shared. Keep Achievements deep links and guest boot independent. Capture before/after physical read counts and compare direct file, poll and Topic links, reload, pasted links and Back. Roll back the layout change without undoing someone's data or a pending action.

### Review checks

| When | Demonstrate on the exact candidate |
| --- | --- |
| First extraction | Cold guest Wiki + Governance with Files never constructed. Show a Wiki from a later page and a settings poll. Force Files to fail. Both other panes still work. No wallet, catalog, unrelated app or hidden duplicate listing. |
| When extracting each dispatch path | Substitute a second local test implementation for the same job. Only the chosen loader runs. Keep the same link, subject, revision, Lens, options and Back target. Check guest fallback with the preference disabled and Store offline. A Browser override cannot intercept a check-in. Save the full chooser exercise for [#203](https://github.com/efs-project/client-v2/issues/203). |
| First multi-pane change | Open Files and filter **Other**. Wiki, poll, selected revision and settings survive. List → grid and equivalent warm switches do not restart reads. Distinct filters get distinct cursors. Track physical reads. Test partial pages, stale replies, loss of basis and the zero-hit continuation. |
| Commands and recovery | A late update during a press cannot retarget a command. Closing a View during a pending save preserves status after reload. Changing App or Lens cannot revive a stale review. Use the actual linked target in the confirmation. |
| Before joining | Compare 1512, 1280, 390 and 320, zoom and long RTL labels. Keyboard divider, drawer, dialog, pointer, focus return, rotation, slow and empty Wiki. Expand Preview, resize, Restore and close. Repeat on Docs with chapter navigation and local override. Test direct links and Back independently of defaults. |
| Topic defaults trial | Use the [Wiki fixture](#a-topic-can-name-its-wiki-reader) with local adapters only. Compare guest, permitted reader and personal override, including the same product with suggestions disabled. Change the release or parameter schema. No inherited permission, wrong parameters or live swap. Keep the article, Lens, credits and Back destination. Repeat the [40-entry check](../../Reviews/2026-12-27-topic-configuration.md#forty-entry-check) with real import and read counters. |
| Before publishing defaults or accepting external modules | Verify authority, source, masks, unsupported jobs, no reader override, no implicit content fetch beyond the approved read and no new execution grant. Disable Store and remote products. Files and exact links remain usable. |
| Later community tool review | [One reply, two findings](../efsv2/browsable-resources-and-topic-graph.md#from-a-reply-to-a-shared-tool). A guest follows a reply → credited finding → Wiki or Arcade guide → original reply. Switch ranking, then disable the specialist View. Keep the same subject, exact citation, byline, reader’s Lens and Back destination. Offer a plain reader or explain what is missing. No wallet, forced install or code execution to inspect evidence. The correction affects only the graphics finding. Test separately from [ranking #126](https://github.com/efs-project/client-v2/issues/126) and [thread entry #200](https://github.com/efs-project/client-v2/issues/200). |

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
