# Standards-first Web application technology foundation

**Status:** draft — owner-directed product posture and dated implementation recommendations. The client repository records the installed versions.
**Target repos:** planning, client, sdk
**Depends on:** [[Designs/web-client-os/README]], [[Designs/web-client-os/product-constitution-and-roadmap]], [[Designs/web-client-os/architecture-and-modules]], [[Designs/web-client-os/system-profiles-and-generations]], [[Designs/web-client-os/privacy-and-agents]], [[Designs/web-client-os/ethereum-standards-and-interop]]
**Standards profile:** [[Designs/web-client-os/web-platform-standards-and-forward-profile]]
**Reviewers:** @web-platform-standards (2026-08-14), @historical-client-architecture (2026-08-14), @current-v2-read-path (2026-08-14)
**Last touched:** 2026-12-20 — compared message argument checks with TypeScript content mappers

#status/draft #kind/design #repo/planning #repo/client #repo/sdk #topic/web-platform #topic/pwa #topic/i18n #topic/accessibility #topic/performance #topic/wasm #topic/wasi

## Installed baseline — 2026-12-15

The [web package at 7b668b0b](https://github.com/efs-project/client-v2/blob/7b668b0b/apps/web/package.json) now pins local Web Awesome **3.16.0**, Lit 3.3.3, signal-polyfill 0.2.3, the Lit Labs adapter 0.3.0 and messageformat 4.0.0. Use the package-matched component guidance and the Web Awesome component and design skills below. Keep assets local. Treat the Dec 9 version comparison as history. See [[Reviews/2026-12-15-web-client-reconciliation#Cold guest baseline|the first public guest measurements]] before drawing conclusions from replay budgets.

## Web Awesome 3.16 intake — 2026-12-09

James supplied the publisher's [3.16 announcement](https://x.com/webawesomer/status/2130734778634698773).
The post was retrieved through X's public syndication response; features were
checked against the [official changelog](https://webawesome.com/docs/resources/changelog)
and current component/AI documentation on 2026-12-09. This is release intake,
not a dependency upgrade or runtime test. The reviewed client at
`ced521f6d50ee1ee41b3f1faed1473e5c416c86f` uses 3.15.0.

Continue James's direction: use locally bundled Web Awesome components when
they fit; no CDN or remote autoloader. Raise concrete component problems for
evaluation instead of replacing suitable controls by default. Experimental
status calls for a pinned API and relevant checks, not automatic rejection.

| Addition | EFS use to consider | Integration detail |
|---|---|---|
| Experimental [`wa-timeline` / `wa-timeline-item`](https://webawesome.com/docs/components/timeline) | Revision, action-receipt, package-update and activity histories | Present qualified recorded events; keep unknown/partial history explicit. It is a history display, not the current-step model or replacement for persistent save status. |
| Experimental [`wa-ambiance`](https://webawesome.com/docs/components/ambiance/) | Image-derived palettes for media, collections and personal environments | Feed already verified image bytes; palette work is optional and cannot delay useful data. Check contrast/forced colors, fallback and decoding cost. Cross-origin image sampling needs CORS; prefer the existing verified-byte presentation path rather than an extra remote fetch. Keep authority/status chrome legible and independently styled. |
| Agent skills and `llms.txt` corrections | More accurate component selection and implementation | 3.16 fixes inaccurate API/import examples and deprecated/internal members in guidance. Refresh guidance alongside a deliberate package update. |
| Pro rich-text-editor table additions | Future rich editing, if selected | Separate licensing, package and content-safety evaluation; not a reason to add Pro to the base client. |

The important workflow correction from the [first-party skills documentation](https://webawesome.com/docs/ai/agent-skills):
installed skills are copies. A Web Awesome dependency update does not update
them, and `skills update` skips local-path skills. When updating the library,
reload/re-copy both `webawesome` and `webawesome-design` from that exact
package's `dist/skills/`, check their `metadata.version`, and remove stale
copied guidance. Direct package-relative references avoid that copy drift.
The development-branch registry copy may describe unreleased APIs; it is not
the version-matched source. No skill installer was run for this intake.

Use the current [llms.txt](https://webawesome.com/llms.txt) for discovery, not
as permission to apply its CDN examples or assume 3.16 APIs exist in 3.15.
At the next authorized dependency refresh, review changes affecting our actual
registered controls, retain the chosen version, and run the corresponding
CSP/Trusted Types, accessibility and static/offline checks. No new release
process or immediate conference-build change is proposed.

## Decision frame

James supplied the following product direction on 2026-08-14:

- design for a roughly 50-year maintenance horizon by making open Web
  standards—not a fashionable application framework—the durable surface;
- use modern and forward Web standards even when a lagging browser has not yet
  implemented them; one current iOS/Safari limitation does not veto the
  architecture;
- treat the official TC39 JavaScript Signals proposal and its polyfill as the
  application state primitive now, on the expectation that the API becomes
  JavaScript;
- use Web Components and seriously evaluate Lit and Web Awesome rather than
  inheriting or rejecting either by taste;
- build one sophisticated dynamic SPA that is installable on desktop and
  mobile, works online and offline at explicitly qualified levels, adapts to
  screen/window/input conditions, and has internationalization and
  accessibility in its foundations; and
- preserve the static SPA and IPFS/static-host deployment requirement.

James additionally directed on 2026-08-15 that WebAssembly, WASI and related
standards be treated as foundational, safe and recommended tools for portable,
performant Web code where appropriate. EFS interprets that as selecting Core
Wasm and WIT-shaped explicit interfaces for portable non-DOM modules, targeting
the Component Model through replaceable adapters, and granting named WASI
interfaces selectively. It does not mean ambient POSIX, direct DOM authority,
or rewriting the native Web Shell and Files path in Wasm.

On 2026-08-23 James explicitly broadened this from a technology shortlist to a
Web-wide standards obligation: inspect HTML, CSS, JavaScript and the rest of
the browser platform with the same high-recall discipline used for EIPs/ERCs,
and prefer valuable modern standards even when they are new. The pinned census,
dispositions and versioned `EfsWebProfile` contract live in
[[web-platform-standards-and-forward-profile]]. This file owns the concrete
application/tooling recommendation built on that profile.

“Fifty years” is a dependency and interface strategy, not a promise that an
unchanged 2026 binary or toolchain will run everywhere in 2076. HTML, CSS,
ECMAScript, URLs, HTTP, accessibility semantics, and the Web's compatibility
contract are the longest-lived foundation available to this product. EFS must
still retain source, exact builds, migration paths, rescue artifacts, and the
ability to replace tooling.

This direction changes the earlier neutral mechanism inventory. The Web
platform boundary, Signals model, custom-element boundary, installability,
responsive behavior, offline/online state model, and global-use requirements
are now **product-selected direction**. Lit, Web Awesome, Vite, exact packages,
and exact versions remain **dated replaceable implementation recommendations**
until an authorized repository experiment and dependency review proves them.

## Recommended foundation at a glance

| Layer | Working selection | Permanence posture |
|---|---|---|
| Browser ABI | semantic HTML; modern CSS; ES modules; DOM events; Custom Elements, Shadow DOM, slots, CSS Parts and `ElementInternals`; Fetch, Streams, Workers and standard storage | durable standards-owned product surface |
| Reactive state | [TC39 Signals](https://github.com/tc39/proposal-signals) API and official-compatible polyfill until native | owner-directed future-standard surface; no home-grown global store |
| Component renderer | plain DOM for Boot/rescue and very small one-shot elements; [Lit](https://lit.dev/docs/) inside nontrivial EFS custom elements where the fixed benchmark earns it | private replaceable implementation, never public ABI |
| Control library | selectively imported, pinned, self-hosted [Web Awesome Core](https://webawesome.com/docs/) behind EFS components/tokens | replaceable control pack; no CDN, autoloader, ambient icon fetch, or Kernel dependency |
| Application layout | EFS-owned semantic light DOM and native CSS Grid/container-query shell | durable product-owned shell contract; `<wa-page>` remains a benchmark/optional Session Shell implementation |
| Design language | EFS semantic tokens in the [DTCG token format](https://www.designtokens.org/tr/2025.10/format/) compiled to `--efs-*`; native HTML semantics and EFS icons | product-owned; vendor adapters map inward |
| Authoring language | strict TypeScript constrained to erasable JavaScript syntax; runtime validation at every untrusted/cross-realm boundary | replaceable development evidence; emitted standards JavaScript is the runtime |
| Builder | [Vite 8](https://vite.dev/blog/announcing-vite8) with relative assets, explicit app/rescue/Worker entrypoints, capability-aligned splitting, minimal plugins and EFS-owned release manifests | replaceable build tool, absent from runtime/public contracts |
| Delivery | one static hash-routed build; ordinary HTTPS, stable-origin IPFS/DNSLink, exact CID-subdomain release, local loopback and independent rescue profiles | no application server required for correctness |
| Installed/offline profile | Web App Manifest plus a generation-safe Service Worker, Cache API, IndexedDB and optional OPFS when their separate acceptance gates pass | install/offline enhancement; guest read and foreground write never depend on it |
| Portable service modules | Core WebAssembly in dedicated Workers; WIT-shaped interfaces; Component Model target through pinned browser adapters; selectively granted WASI/EFS resources | owner-directed foundational lane; exact WIT worlds, feature/WASI profiles, adapters and toolchains remain evidence-gated |
| Global use | BCP 47, Unicode, ECMA-402 `Intl`, versioned message catalogs, logical CSS, bidi/IME discipline and WCAG 2.2 AA | foundation from the first slice, not later translation polish |

The intended engineering posture is **no application framework**, not **no
libraries**. EFS should not recreate a virtual DOM, template language,
component lifecycle, router, state store, form system, or design system as one
private framework. It should combine small replaceable libraries where they
lower total complexity while keeping every durable boundary in plain standards
and versioned data.

## Modern Web guidance and evidence gate

James approved on 2026-08-21 that implementation agents must not fall back to
framework habits, stale training-data assumptions or the Web platform of five
years ago. This is a mandatory contribution and review gate for every
authorized HTML, CSS, client JavaScript, custom-element, browser-API, PWA,
accessibility and performance task. Protocol-only work is exempt until it
crosses a Web/client integration surface. The gate is design direction now; it
does not authorize a repository, package installation or product code.

The native decision order is:

1. semantic HTML and built-in control behavior;
2. modern CSS and the platform's layout, styling and interaction facilities;
3. a standard browser API and a small EFS-owned adapter where proposal/profile
   churn must be contained; then
4. the smallest library whose measured accessibility, byte, complexity,
   security and maintenance benefit earns its place.

“Native first” is not “write every abstraction ourselves.” Lit, a control
pack, a parser or another focused library can win its fixed comparison. It is
also not “Baseline only.” The selected EFS Web Profile may require newly
available, limited or experimental features. Each such use names feature
detection or a profile-selected negative outcome plus full, reduced,
unsupported and rescue behavior. Existence detection alone never proves
support; the recorded fixture/profile result does. No lagging engine gets an
architectural veto and no unsupported engine is allowed to fail silently.

### Authority and evidence ladder

| Rank | Input | What it may decide |
|---|---|---|
| 1 | This product constitution plus adopted threat, authority, accessibility, privacy and performance requirements | Product obligation and the bounds within which implementation choices are made |
| 2 | The EFS feature-policy row, conforming to rank 1 | Selected Web Profile, implementation criticality, acceptable degradation and whether a dependency is permitted; it may narrow an implementation or add safeguards but never weaken an adopted requirement |
| 3 | The applicable primary standards or proposal revision | Intended API and semantic contract; a draft/proposal is labeled honestly |
| 4 | An exact measured browser/device/assistive-technology profile, selected [Web Platform Tests](https://web-platform-tests.org/) evidence and EFS fixtures | Whether the declared product profile actually works; upstream WPT evidence is not itself EFS conformance |
| 5 | Pinned [web-features](https://github.com/web-platform-dx/web-features) and [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) snapshots | Discovery, compatibility evidence and drift alarms; Baseline is advisory rather than an EFS product gate |
| 6 | Pinned agent guidance, linters, validators and code-generation advice | Candidate implementation technique; never authority over the rows above |

Ethereum application and interface standards use the same evidence law with
one additional activation layer. A contributor records the exact official
EIP/ERC repository revision and proposal status, the selected chain/fork or
wallet/provider profile, measured implementation support, raw conformance
evidence, EFS disposition, and explicit unsupported behavior. Final text does
not prove chain activation, wallet/RPC support, safety, EFS adoption, or
semantic authority. The current corpus map and exact boundaries are in
[[ethereum-standards-and-interop]].

Web-platform work uses the same law. The complete four-catalog metadata screen,
pinned/manual primary-family sources and cross-family dispositions are in
[[web-platform-standards-and-forward-profile]]. An item being a Living
Standard, Recommendation, Working Draft, Community Group draft, TC39 stage,
Wasm phase or shipped feature reports evidence—not automatic adoption or
rejection. Product value and the named profile decide whether EFS uses it.

The initial broad guidance candidate is [Google Chrome Modern Web
Guidance](https://developer.chrome.com/docs/modern-web-guidance/get-started).
It covers far more than CSS, including HTML, native UI, performance,
accessibility, passkeys and local AI; its WebMCP material is a useful
implementation input. It does not establish EFS privacy, security,
agent-authority, release or network policy. The research snapshot used for
this design is the published
[tree at `460e553`](https://github.com/GoogleChrome/modern-web-guidance/tree/460e5536b8e61034d83ff4af24bb0bf1112d2cb0),
corresponding to package `0.0.184`; it is evidence, not the automatically
selected implementation snapshot. That package defaults to Baseline Widely
Available when a project supplies no target, so EFS must override it with its
explicit forward profile. Its package also supports update and telemetry
behavior. Any future authorized use must pin a retained source/artifact,
operate offline with telemetry disabled (the inspected release exposes
`DISABLE_TELEMETRY=1`), and verify the setting again when the snapshot changes.
The inspected source repository declares its software code
[Apache-2.0](https://github.com/GoogleChrome/modern-web-guidance-src/blob/main/LICENSE)
and its documentation/`guides/` content
[CC-BY-4.0](https://github.com/GoogleChrome/modern-web-guidance-src#license).
Record and comply with every exact retained snapshot's applicable license,
attribution and NOTICE material rather than treating the mixed closure as one
license.

[Paul Irish's `modern-css` skill at inspected commit
`b91fbe2`](https://github.com/paulirish/dotfiles/blob/b91fbe2b302e28ec4e9ea36830ed2e7f0a30e2c3/agents/skills/modern-css/SKILL.md)
is the initial focused CSS reference. The inspected repository exposes no
detected redistribution license, so EFS links to and records that immutable
source but does not vendor, copy or publish it unless permission/license is
established. A CSS task uses the accepted retained broad snapshot and primary
CSS/profile evidence. While Paul Irish's linked source remains accessible it is
also consulted as external discovery evidence and recorded by commit; if it is
unavailable, record `GUIDANCE_UNAVAILABLE` and continue with the retained and
primary evidence. It is not a required gate input, offline-build dependency or
part of the retained closure, and may become one only after permission or a
suitable license is established.

[Web Awesome's first-party Agent Skills](https://webawesome.com/docs/ai/agent-skills)
are the task-local guidance source for any future authorized Web Awesome
implementation. The documentation reviewed 2026-09-24 publishes two
complementary skills: `webawesome` for exact component APIs and
`webawesome-design` for layout, theming and composition. Use both when the
agent harness supports the Agent Skills format. They ship inside each installed
Web Awesome package under `dist/skills/`; the component skill is generated
from that release's Custom Elements Manifest, while the design skill is
hand-authored and checked against the library during its build. This is useful
version-coupled progressive disclosure, not a reason to install a floating
copy from the network.

The publisher labels the feature experimental. A future repository therefore
loads both skills from the exact pinned, retained Web Awesome package and
records that package identity in its contribution evidence. If the harness
cannot load them, the author consults the corresponding retained references
directly and records the limitation. These skills remain rank-6 guidance: they
do not select Web Awesome, override EFS design/security/accessibility rules,
prove component behavior, or replace primary documentation and measured EFS
fixtures.

Use a small complementary evidence set rather than a marketplace “skill zoo”:

- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/),
  [ARIA-AT](https://aria-at.w3.org/about) evidence and the
  [WAI evaluation approach](https://www.w3.org/WAI/test-evaluate/) for patterns
  and human/assistive-technology verification;
- [MDN's PWA best practices](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Best_practices),
  primary Manifest/Service Worker/storage specifications and EFS generation
  fixtures for install/offline behavior. This is portability/lifecycle
  evidence only: EFS's accepted-App generation, separate Worker-bootstrap
  acceptance, rollback and no-automatic-App-selection rules override generic
  advice about asset, Worker or background-update activation;
- selected upstream WPT cases and results, not a vendored execution of the
  entire test corpus;
- the [WebAssembly Component Model](https://component-model.bytecodealliance.org/)
  and [WASI](https://wasi.dev/) primary material for the portable-service lane;
  and
- the current [WebMCP Community Group draft](https://webmachinelearning.github.io/webmcp/)
  and its measured WPT evidence as a tracked agent-facing profile, never an
  assumed baseline or a replacement for EFS Action Plans and receipts.

Overlapping framework/front-end/design skill packs are not accumulated merely
for coverage. A new guidance source enters only when it fills a named gap,
brings primary or independently testable evidence, has an acceptable license
and network/privacy posture, and can be pinned and later removed. The present
known gaps—EFS exact generations, IPFS/static-host profiles, Unicode/bidi/IME,
typed authority and `UNKNOWN`, reproducible closures, WIT budgets and real
assistive-technology/mobile behavior—remain EFS-owned requirements even when a
guide has no matching rule.

### UI design skill shortlist (2026-10-01)

James supplied [Kailash's ten-skill list](https://x.com/kail_designs/status/2102265246325047711)
for the upcoming EFS UI work, without requesting installation. The post was
read through a public mirror after X refused the fetch; its linked catalog
entries and selected author sources were inspected. This is a dated shortlist,
not an installed, pinned or adopted guidance closure. No client code or C0
acceptance/authorization changes follow from it.

| Candidate / source | Useful EFS application | Disposition and constraint |
|---|---|---|
| Addy Osmani: [accessibility](https://github.com/addyosmani/web-quality-skills/blob/main/skills/accessibility/SKILL.md) | Keyboard/focus, semantic controls, live status, assistive-technology and zoom review of Files and action dialogs | High-priority review reference; pair with W3C requirements and actual browser/AT evidence, not a Lighthouse score alone. |
| Paul Bakaus: [adapt / Impeccable](https://github.com/pbakaus/impeccable) | Reconsider panes, density, controls and input for mobile, desktop and resized installed windows | High-priority adaptation reference; prefer content/container/input constraints over fixed device categories. Do not inherit blanket font bans or an entire design system. |
| Emil Kowalski: [emil-design-eng](https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md) | Responsive-feeling controls, interruption, repeated-action speed and purposeful motion | Strong craft reference; translate examples to native CSS/Web Animations/Web Components, not automatic React or Motion dependencies. Test its absolute aesthetic rules against the actual task. |
| Jakub Krehel: [better-interface](https://github.com/jakubkrehel/skills/blob/main/skills/better-interface/SKILL.md) | A ranked review across layout, writing, type, color, accessibility and polish | Strong review candidate; it orchestrates other `better-*` skills, so select the needed references rather than assuming this one file is self-contained or authorizes agent fan-out. |
| Anthropic: [frontend-design](https://www.ui-skills.com/skills/anthropics/frontend-design) | Deliberate visual identity and comparison of alternative EFS screen treatments | Useful art-direction reference. A data-first working OS is not a marketing hero page; visual novelty must not delay linked data or reduce clarity. |
| Emil Kowalski: [apple-design](https://github.com/emilkowalski/skills/blob/main/skills/apple-design/SKILL.md) | Spatial consistency, gesture feedback, interruption and restraint | Selective inspiration, not an Apple clone or Apple-only interaction policy. Preserve keyboard, pointer, touch, reduced motion and cross-platform behavior. |
| MengTo: [beautiful-shadows](https://www.ui-skills.com/skills/mengto/beautiful-shadows) | Small elevation/token experiments once the design language exists | Optional polish. The supplied recipes assume Tailwind; translate useful values into EFS CSS tokens without adding Tailwind or relying on shadows for meaning. |
| wshobson: [interaction-design](https://github.com/wshobson/agents/blob/main/plugins/ui-design/skills/interaction-design/SKILL.md) | Loading/empty/error feedback, transitions and drag alternatives | Useful pattern reference; framework examples do not select our stack. Never turn a pending EFS write into a success indication for visual smoothness. |
| Superfuture: [design-review](https://github.com/Superfuture/design-review) | Short, prioritized visual critique of a rendered view | Checklist-only candidate for now: the author's README and skill include a default usage ping. Do not execute that workflow unchanged or send EFS screenshots/content to an external service. |
| shadcn: [shadcn](https://www.ui-skills.com/skills/shadcn-ui/shadcn) | Comparison material for control ergonomics | Not selected for EFS implementation: its React/primitive-library/Tailwind workflow does not match the native/Web Components direction. It does not displace the release-matched Web Awesome skills. |

Source quality still needs judgment. The inspected `accessibility` source labels
large-text contrast thresholds as 18px / 14px bold, whereas
[WCAG's definition](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
uses 18pt / 14pt bold (24 / approximately 18.67 CSS px). Use the primary
standard, not that table. Likewise, aesthetic preferences such as banning
system fonts, requiring springs or changing every button on press are not EFS
requirements. Sources linked to a moving branch above must be rechecked and
version-pinned, with license and network behavior reviewed, before any later
installation, retention or workflow adoption.

For the next authorized UI design pass, the recommendation is to start with
the exact Web Awesome guidance where applicable, then consult one relevant
craft source plus accessibility/adaptation references. Compare the same real
Files/action surface across desktop/mobile, long international names, RTL,
keyboard, zoom, forced colors and reduced motion. Keep provenance,
`UNKNOWN`/`PARTIAL`, transaction progress and signing authority legible; a
generic "polish" pass cannot hide them. Evaluate actual screens with James;
do not load all ten packs or add a new runtime/tool dependency just for this
shortlist. Existing standards and contribution gates above remain controlling.

### Required contribution trace

For each applicable change, the author and an independent reviewer must:

1. identify the accepted guidance snapshot by source, version/commit and
   digest; query its relevant entries and record guide IDs or an explicit
   `NO_GUIDANCE_MATCH`;
2. inspect the applicable primary standard/proposal and pinned
   web-features/BCD data, then record standards body, exact revision/status,
   normative standing and whether the API is standard, draft, proposal or
   vendor-specific;
3. update or cite the EFS feature-policy row and measured Web Profile result.
   Keep `standardsStatus`, `productCriticality` (`required|enhancement`), each
   profile's `profileDisposition` (`full|reduced|unsupported|rescue`) and the
   `experimentalExitCondition` separate; a proposal-stage API may still be
   required in one selected forward profile;
4. record why native HTML/CSS/API is sufficient or why a library earned its
   exact runtime/build/maintenance cost;
5. run the applicable semantic validation, accessibility/keyboard/IME/RTL/
   forced-colors/reduced-motion, privacy/network, performance, PWA/offline and
   cross-profile fixtures; and
6. have review independently check the evidence and any adopted, overridden or
   rejected guidance rather than accepting generated code because a guide
   suggested it.

These fields belong in the future repository's contribution template and
release evidence bundle. A warning or tool failure is not waived merely by
labeling a feature modern; a deliberate product/profile exception carries its
reason, evidence, owner and review date.

### Reproducible repository boundary

Exact filenames remain an implementation detail, but an authorized greenfield
repository must carry semantically equivalent artifacts for:

- a repository-local agent/contributor rule that invokes this gate;
- a guidance lock containing source/artifact identity and digest, license and
  NOTICE material, telemetry/network settings, retrieval date, adopted/
  overridden/rejected notes and deliberate refresh history;
- a standards-evidence lock/closure containing source revision, digest,
  license, retrieval time and local path for the applicable spec/proposal,
  web-features/BCD snapshots and selected WPT source/results. Normal checks
  query this closure locally; refresh is a separately diff-reviewed action;
- a feature-policy ledger containing exact spec/proposal identity,
  web-features feature ID/version, BCD key/data path, Baseline result and as-of
  date, selected WPT revision/case and result URL, EFS fixture/result digest,
  separate standards status and product criticality, each profile disposition,
  detection/fallback, and experimental exit/review condition;
- a measured browser-profile ledger naming exact engine/channel/build,
  OS/device/input/assistive technology, cache/network state and required
  journeys; and
- machine-readable evidence receipts keyed by exact build digest, plus a
  required CI-equivalent `verify:web-evidence` gate (name provisional) that
  schema-validates the ledgers/receipts, verifies every referenced profile and
  fixture exists, rejects incomplete matrices, expired experimental reviews
  and missing result/build digests, and requires either a receipt or explicit
  `NO_WEB_SURFACE_CHANGE` for every changed Web-surface path.

The retained guidance closure is resolved deliberately before an implementation
milestone and release, diff-reviewed, and usable without its original registry
or site. It never auto-updates, executes install/build hooks without separate
authorization, or contacts a telemetry/search service during ordinary work.
No guidance package, guide text, search client, telemetry endpoint or remote
import may enter the application bundle, Service Worker, runtime dependency
graph or guest network trace. The shipped SPA must behave identically when all
guidance material is absent.

Guidance snapshots, search results, compatibility databases, review records and
build attestations are reproducibility/provenance evidence. Changing them alone
does not change `SystemProfileLockId`, package identity, App/Boot identity or
effective authority; an executable or profile-policy change is separately
identified, reviewed and activated.

## Application state and data flow

### Signals are the in-process state primitive

Use the official proposal's `Signal.State`, `Signal.Computed`, and watcher
semantics. Until browsers implement them, load one exact audited polyfill that
matches the selected proposal revision. A proposal-revision adapter is allowed;
a second EFS-specific observable/store abstraction is not.

The state graph follows these rules:

1. `Signal.State` holds current in-memory facts such as the parsed route,
   selected resource, visible pane, locale, progress, and action state.
2. `Signal.Computed` derives pure values such as breadcrumbs, capability
   availability, localized view models, effective layout mode, and button
   enablement. A computation performs no fetch, storage write, signing, or DOM
   mutation.
3. Effects/watchers are owned adapters. They initiate cancellable I/O, render
   a bounded DOM surface, synchronize a permitted URL field, or checkpoint
   explicitly durable state.
4. Async work carries an `AbortSignal` and route/action generation. A late
   result from an obsolete route or plan cannot commit to the live graph.
5. Cycles, effect re-entry, unbounded fan-out, and per-row watcher explosions
   fail development diagnostics and stress fixtures.

Signals never cross a durable or authority boundary. URLs, Worker messages,
capability ports, module handoffs, storage, exports, action plans, receipts,
and Wasm imports use validated plain versioned data. Signal graphs, watchers,
DOM nodes, class instances, closures, wallet providers, and live handles are
not serialized as product truth.

### State classes remain distinct

| State class | Examples | Authority and lifetime |
|---|---|---|
| URL/session ingress | chain, Core, Realm, path, requested locale/view | hostile input; session-scoped until decoded and pinned; cannot persist grants/configuration |
| Resolved immutable snapshot | `Resolved<File>`, exact basis, provenance, byte verification | Reader-owned qualified fact; replace atomically when context changes |
| Volatile interaction | open pane, focus target, selection, draft form fields, progress | in-memory Signals; recoverable or deliberately ephemeral |
| Durable local | locale/theme choice, trusted route defaults, journal, grants, retained release metadata | versioned plain records with explicit migration/export/recovery |
| Public/synced | admitted Records, Bindings, artifacts and exact citations | protocol/artifact semantics; never inferred from local UI state |

An untrusted link may request a nonpersistent locale, layout, or presentation
hint after validation. It may not activate a module, open private state,
persist a profile, select a signer, broaden network access, or trigger a write.

### Navigation and lifecycle

The correctness router remains `URL`/`URLSearchParams` plus a hash route so the
same build works without server rewrites. Back, forward, copied links, refresh,
and a new clean browser reconstruct the same route inputs. History entries
store only small serializable navigation state; canonical resources remain in
the URL/read context.

The [Navigation API](https://html.spec.whatwg.org/multipage/nav-history-apis.html#navigation-api)
is required for the Forward Shell profile through the routing adapter; the
same contract reduces to hash/History routing when it is unavailable. It owns
no unique route identity or authority. [View Transitions](https://www.w3.org/TR/css-view-transitions-1/)
remain a removable enhancement for continuity and motion. Reduced-motion
policy can remove every decorative transition.

Do not rely on `unload` or an always-running page. Browsers freeze, discard,
restore from back/forward cache, terminate Workers, and kill installed windows.
Checkpoint valuable drafts and journals incrementally; respond to visibility,
pagehide, pageshow and storage lifecycle as hints, not sole commit points. A
restored document revalidates its generation, route, basis freshness, ports,
and action state before enabling authority-bearing controls.

Multiple tabs/windows coordinate update and journal ownership with
`BroadcastChannel` and, where available, Web Locks. Coordination is not the
transaction: IndexedDB transactions, action IDs, CAS/preconditions and
idempotent replay establish correctness when a tab crashes or an API is absent.

## Components, design language, and application shell

### Durable custom-element contract

EFS-owned reusable UI exposes autonomous custom elements with:

- versioned semantic properties/attributes containing plain data;
- composed, documented `CustomEvent`s for user intent and progress, never raw
  signer/storage/network objects;
- named slots for composition and CSS Parts only where stable external styling
  is intentional;
- form participation through native form semantics and `ElementInternals`
  where applicable;
- deterministic upgrade/disconnect behavior and no network work in a
  constructor; and
- semantic light DOM for page landmarks and security-relevant text that must
  remain intelligible to accessibility tools and rescue modes.

The interface is `efs-*`, ordinary HTML, DOM events and plain data. It never
mentions Lit controllers, `wa-*`, a Vite chunk name, Signals watcher objects,
or framework context. Replacing the internal renderer must not change Kernel,
route, storage, module, capability, or action schemas.

The custom-element registry is not a package/runtime authority: a definition
cannot be replaced within one JavaScript realm, and untrusted markup must never
cause registration or import. One exact BootGeneration owns the reserved
`efs-*` names. A breaking element contract receives a new explicit interface
version/name or a whole compatible generation, not an attempted live
redefinition. Third-party modules render in their selected runner or request
host-owned presentation surfaces; they cannot claim an `efs-*` name or inject
arbitrary definitions into trusted System Chrome.

Use native elements before creating a custom one: links, buttons, inputs,
selects, textareas, forms/constraint validation, progress, details/summary and
`<dialog>` carry durable semantics and input behavior. The
[Popover API](https://html.spec.whatwg.org/multipage/popover.html), `inert`,
invoker commands and
[CSS anchor positioning](https://www.w3.org/TR/css-anchor-position-1/) may
implement richer forward profiles when their exact interaction/accessibility
fixtures pass; a missing enhancement falls back to the same host-owned action,
not custom keyboard semantics invented in domain code.

CSS is a product runtime, not generated component JavaScript. Use cascade
layers for reset/tokens/base/components/overrides, native nesting and `@scope`
where the selected profile supports them, custom properties for themes, and
Shadow DOM only when encapsulation improves the component without hiding
necessary semantics. CSS-in-JS, runtime utility generation and vendor global
resets stay out of the initial foundation.

### Where Lit earns a place

Lit is small, standards-aligned, renders real DOM, and implements custom
elements rather than replacing them. Its [Signals integration](https://lit.dev/docs/data/signals/)
provides a contained bridge to the selected state model. It earns a default
place **inside nontrivial owned components** when the alternative would create
EFS-specific template escaping, keyed-list reconciliation, reactive lifecycle
or repetitive DOM bookkeeping.

It does not enter:

- the inline resolving frame or independent rescue baseline;
- Protocol/Reader/Files/action packages;
- public component or module interfaces;
- persistent state, URL grammar, messages or release manifests; or
- a simple component whose native implementation is smaller and clearer.

The Minimal Viewer is the decision fixture: implement the same custom-element
contract with direct Signals-to-DOM effects and with thin Lit/Signals. Choose
per entry chunk using transferred bytes, parse/evaluation and render cost,
focus/accessibility behavior, unsafe-HTML surface, code volume and maintenance
review. The architecture accepts either result without changing an interface.

### Web Awesome and EFS design ownership

[Web Awesome Core](https://webawesome.com/license) is MIT, Web
Component-based, self-hostable, broad enough to avoid rebuilding every menu,
dialog, form and tree control, and has an accessibility-oriented component
contract. It is the current best control-library candidate. It does not become
the EFS design language or an accessibility certification.

Rules for use:

- pin one reviewed release and import individual Core components; never use a
  CDN, runtime autoloader, remote theme kit, unbounded icon library, or remote
  font;
- for agent-authored Web Awesome work, load both bundled `webawesome` and
  `webawesome-design` skills from that exact pinned package before choosing or
  composing components; never substitute a floating skill copy or its advice
  for the required API, accessibility, interaction and visual verification;
- replace the current default icon library before components load: Web
  Awesome's [icon guidance](https://webawesome.com/docs/components/icon/)
  allows self-hosting, while its default library may otherwise contact the Font
  Awesome CDN;
- wrap or directly consume a component only in presentation packages. Kernel,
  routes, manifests, configuration and modules know no `wa-*` name;
- EFS owns semantic tokens (`--efs-surface-*`, `--efs-text-*`,
  `--efs-accent-*`, spacing, type, focus, density, radii, elevation, motion,
  pane geometry and target size). One scoped adapter maps them to `--wa-*`;
- use native links/buttons and a small inline EFS icon set for resolving,
  recovery, open, download, close and other guest-critical controls;
- do not adopt Web Awesome Native Styles as the global document reset. EFS owns
  page typography, landmarks, layout, safe-area behavior and focus treatment;
- synchronize component `lang`/`dir` and Web Awesome's internal translations
  with EFS locale state, while retaining a separate application message system
  as its [localization documentation](https://webawesome.com/docs/localization/)
  requires;
- validate each component with EFS keyboard, accessibility-tree, touch, RTL,
  forced-colors, zoom and failure fixtures; and
- Pro-only assets/components, if ever considered, require a separate license,
  exit and fallback decision and cannot be required for direct reading.

#### Current control-pack comparison

Primary-source review on 2026-08-14 found no alternative that clearly beats
Web Awesome Core for EFS's provisional default, but it identified useful
challengers rather than granting Web Awesome incumbency:

| Candidate | Current evidence and EFS use |
|---|---|
| **Web Awesome Core** | Active MIT Lit-based project with per-component ESM/self-hosting and an explicit, non-binary accessibility posture. Best current balance of finished controls, selective use, EFS familiarity and styling freedom; remains provisional. |
| [Fluent Web Components v3 / FAST](https://github.com/microsoft/fast) | Strongest non-Lit challenger. Stable v3 supports direct/async definitions, extracted CSS, declarative-shadow templates and hydration, but the control release is young and brings Fluent visual/token coupling. Benchmark separately from the FAST runtime. |
| [Lion](https://github.com/ing-bank/lion) | Best white-label/forms/i18n/design-ownership benchmark. Active MIT/Lit, granular and behavior-focused, but intentionally leaves most finished visual design to EFS. |
| [Spectrum Web Components](https://github.com/adobe/spectrum-web-components), [UI5 Web Components](https://github.com/UI5/webcomponents), and [Vaadin](https://github.com/vaadin/web-components) | Serious accessibility/global/complex-control comparators. Their Adobe, SAP or Vaadin design/runtime ecosystems and, depending on the set, mobile or commercial-Pro constraints make them weaker default fits. |
| [Material Web](https://github.com/material-components/material-web) and [Shoelace](https://github.com/shoelace-style/shoelace) | Do not newly adopt: Material Web is maintenance-only, and Shoelace is archived in favor of Web Awesome. Retain as lineage/size/theming evidence. |

The default control-pack bakeoff is Web Awesome versus Fluent WC v3 versus
Lion on the same forms, dialog/drawer, menu, tabs/tree, tooltip/toast and Shell
fixture. Measure exact self-hosted transfer/module graph, parse/compile,
interaction, no-network behavior, form semantics, keyboard/AT, zoom, forced
colors, reduced motion, RTL/CJK/expansion and coarse-pointer mobile. Falsify Web
Awesome as default if a challenger passes without vendor leakage or correctness
loss and lowers cold transfer plus parse/compile cost by a provisional 25%, or
if Web Awesome requires Pro for a launch-critical control or fails a key
form/accessibility/mobile/globalization fixture.

#### EFS design-language contract

Author tokens as versioned semantic data using the DTCG format, then compile
deterministic CSS custom properties and any typed design tooling. Token families
cover at least surface/text/border/status color roles, typography, spacing,
density, target size, focus, radii, elevation, motion, pane geometry and
content measure. Components consume roles such as `--efs-text-danger`, never a
hard-coded palette value or a vendor token.

Theme packs are inert exact data/assets with schema, compatibility, provenance,
license and contrast/coverage evidence. They may select color, type, density,
motion and ordinary layout values within their declared profile; they do not
execute code, grant capabilities, replace semantic names, suppress visible
focus/status, change action meaning or control conserved authority ceremony.
System Chrome retains a recognizable protected focus/authority/error treatment
even when the surrounding Session Shell is highly customized.

The same logical component works in light/dark, forced-colors, increased
contrast, reduced motion, comfortable/compact density and RTL without branching
domain code. Brand and appearance are replaceable; component semantics and
action schemas are not.

Maintain a static, framework-independent component lab generated from the same
custom elements and tokens. Each component page records:

- purpose, semantic element/role and data/event API;
- empty/loading/partial/unknown/error/offline/disabled/read-only states;
- keyboard, focus, pointer/touch and assistive-technology behavior;
- localization, expansion, bidi, IME and writing-mode behavior;
- container-size, zoom, safe-area and installed-window behavior;
- token/part customization and protected invariants;
- privacy/network/storage side effects (normally none for a control); and
- visual, accessibility-tree, interaction and failure regression fixtures.

This lab is a static product artifact and conformance surface, not a requirement
to adopt Storybook or another documentation runtime.

#### Explicit `<wa-page>` assessment

`<wa-page>` is now a **stable Core/MIT component**; it
[moved from Pro to Core](https://webawesome.com/docs/resources/changelog) in
Web Awesome 3.5.0. Older pages describing it as Pro are stale. It offers a
useful header/navigation/main/aside/footer anatomy, a skip link, flexible
regions, and compact navigation. It is a serious reference—not a rejected
idea.

It should not own the EFS root or guest critical path. Its current
implementation statically brings Lit plus Web Awesome button, drawer and icon
dependencies; uses `ResizeObserver` and JavaScript to select mobile/desktop;
and requires JavaScript for its accessible compact drawer. Consumers must
still provide semantic landmarks, safe-area/fold/input policy, EFS tokens,
offline icon handling and OS-specific layout behavior. See the official
[Page documentation](https://webawesome.com/docs/components/page/) and
[reviewed implementation](https://github.com/shoelace-style/webawesome/blob/ecc6a94135d6d68d23fb59024be5cfdc0bd135ad/packages/webawesome/src/components/page/page.ts).

Use an EFS-owned `efs-shell-layout` contract backed first by semantic light DOM
and native CSS. Keep `<wa-page>` as:

1. a native-versus-library benchmark;
2. an optional implementation for a richer replaceable Session Shell; or
3. a source of proven interaction/anatomy requirements.

If later selected, it sits behind the EFS shell adapter. Stored user settings
say `navigation: auto|rail|drawer`, density, contrast and pane sizes—not Page
attributes, slots, CSS Parts or events.

### Responsive desktop, mobile, and installed layout

One semantic route and action model serves phone, tablet, desktop, installed
window, zoomed desktop, foldable and assistive technology. Do not branch the
product into “mobile” and “desktop” applications or infer input from width/UA.

The native shell uses:

- semantic `<header>`, named `<nav>`, one `<main>`, optional `<aside>` and
  `<footer>` plus a working skip link before optional components upgrade;
- CSS Grid/Subgrid for page and pane structure, with
  [container size queries](https://www.w3.org/TR/css-conditional-5/) for components
  placed in changing workspaces;
- logical properties and writing modes rather than left/right assumptions;
- `min()`, `max()`, `clamp()`, `minmax()`, intrinsic sizing and content-driven
  wrapping instead of fixed device breakpoints;
- stable/small/dynamic viewport units and
  [`env()` safe-area/viewport segments](https://www.w3.org/TR/css-env-1/)
  where relevant, without letting browser-chrome animation continuously reflow
  the reading document;
- pointer/hover capability queries and Pointer Events for mouse, touch, pen and
  hybrids; no essential hover-only or gesture-only action;
- `prefers-reduced-motion`, forced colors, contrast, color scheme and reduced
  data; and
- `display-mode` adaptation for installed windows without changing EFS
  semantics.

The baseline viewport preserves user zoom (`width=device-width,
initial-scale=1`; never `user-scalable=no` or a restrictive maximum scale) and
requests the tested
[`interactive-widget=resizes-content`](https://www.w3.org/TR/css-viewport-1/#interactive-widget-section)
profile where implemented. `VisualViewport` may keep focused fields and trusted
action controls visible when an engine resizes only the visual viewport. The
[VirtualKeyboard API](https://www.w3.org/TR/virtual-keyboard/) and
`keyboard-inset-*` environment variables are conditional installed/editor
enhancements, not the only keyboard-avoidance path. Opening, closing, floating
or splitting a software keyboard during rotation, zoom and active IME
composition must not hide the focused field, confirmation controls or errors.

Narrow contexts use one-pane drill-in and compact commands. Wide contexts may
show tree/list/detail panes and an inspector together. Both retain the same
route, selection, exact resource, action progress and inspectable provenance.
At 320 CSS px and 400% zoom, sticky regions may collapse and two-dimensional
scrolling remains local to media/tables—not the whole authority ceremony.

A selected modern standards profile is allowed to reject an inadequate engine
with `UNSUPPORTED_WEB_PROFILE` and a link to the basic/rescue reader. Use a
small semantic fallback when it is cheap; do not ship a legacy layout or
application-framework fork merely because one browser release lags. Current
Chromium, Gecko and WebKit plus real desktop/mobile assistive technology still
remain required evidence: a forward policy is not permission to ignore bugs.

## Installable PWA and static/IPFS delivery

### Four delivery profiles

| Profile | Required behavior |
|---|---|
| Static browser core | Relative assets and hash routes; guest read and supported foreground writes work without installation, Service Worker or retained state |
| Stable-origin PWA | Any qualifying exclusive ordinary HTTPS or stable DNSLink/custom origin; domain-neutral relative/scope-derived boot, manifest, optional offline shell, scope-namespaced origin-local accepted-release pointer, versioned stores and continuity across exact releases |
| Immutable-CID generation | Exact isolated origin and independently pinnable release; a new CID is a new origin with no implied storage, grant, install or Service Worker continuity |
| Independent rescue | Exact retained build/viewer outside the primary origin/update path, able to open/export its declared public/store compatibility without operator services |

An IPFS path gateway shares one origin across unrelated content and cannot host
the active client. CID-subdomain isolation or a carefully controlled stable
origin is required. The [IPFS gateway model](https://docs.ipfs.tech/concepts/ipfs-gateway/)
is a delivery/security input, never content authority.

### Manifest and installability

Ship a relative [Web App Manifest](https://www.w3.org/TR/appmanifest/) from the
first product build with an explicit same-origin fragment-free `id`, `name`,
`short_name`, hash-router `start_url`, bounded `scope`, `display: standalone`,
language/direction, colors and self-hosted maskable/ordinary icons. The manifest
is browser installation metadata; the EFS release manifest independently binds
exact executable artifacts.

Installation is never required to follow a link and is not proof of offline
readiness. User agents control install affordances, so
`beforeinstallprompt` and platform app-store packaging are optional adapters.
Shortcuts navigate to inert/read surfaces; no shortcut signs, submits, installs
or grants authority.

### Service Worker and exact generations

A Service Worker is a delivery/offline accelerator, not part of Realm, Files,
artifact, action or absence correctness. Removing it must restore the ordinary
online static client. Its [event-driven lifecycle](https://www.w3.org/TR/service-workers/)
allows termination at any time; correctness state cannot live only in memory.
The worker script itself is part of that deployment's bootstrap trust anchor:
it can verify staged child assets but cannot prove its own delivery after it is
already executing. Stable-origin TLS/release process, exact-CID selection and
independently retained rescue remain distinct trust profiles.

Do not map Service Worker lifecycle state to EFS application-release
acceptance. Browsers may check a registered worker script under user-agent
policy and automatically activate a waiting worker once the old registration
has no controlled clients, including after shutdown/restart. Separate:

- **`NetworkBootstrapGeneration`:** tiny release-neutral HTML/JavaScript at the
  deployment scope. It remains byte-identical across ordinary App releases and
  reads the `AcceptedAppState` projection of local `LocalSelectionState` before
  importing any App code or registering a Worker. It is the
  force-reload/missing-Worker path, but remains same-origin bootstrap trust.
  If the projection is `ACTIVATION_IN_PROGRESS`, ordinary navigation renders
  conserved progress/recovery UI and imports no candidate App; only the fenced
  coordinator resumes the frozen attempt.
- **`WorkerBootstrapGeneration`:** a small conserved, content-named scope-level
  worker script registered only after explicit PWA enablement or separate
  explicit Worker-bootstrap acceptance, and before any dependent App-selection
  change. Subsequent UA checks address that same immutable URL; its automatic
  activation cannot select a new app/module release or grant.
- **`AppReleaseGeneration`:** an inert exact manifest and complete asset closure
  staged under its own cache key. EFS verifies it and runs non-activating
  preflight before explicit acceptance. The tuple transaction then records it
  as `BOOTING`; post-start health later marks `HEALTHY` or restores the
  predecessor. Worker `install`/`waiting`/`activate` changes no selection field.

These generation names follow the single activation model in
[[architecture-and-modules#Configuration objects]]: an
`AppReleaseGeneration` contains exactly one `BootGeneration`; one
`LocalSelectionState` atomically coordinates its accepted App with an optional
active `SystemActivationGeneration`; `InstallBindingGeneration` remains separate
third-party/module identity; and neither bootstrap generation selects any of
them.

`ActivationHealthLease` is an enforceable pre-`HEALTHY` authority boundary for
broker-mediated runner code only. A candidate App/Boot release executing as
trusted same-origin ESM remains TCB with ambient Web APIs. Its isolated/static
preflight may fail before selection; after explicit base acceptance,
post-start health may restore the predecessor code/checkpointed state but
cannot claim to undo arbitrary origin, wallet, network or remote effects.

The installed boot is host-agnostic. It resolves relative assets and a
standards-derived registration scope from its current deployment rather than
testing for named EFS domains. An immutable `ReleaseClosure` manifest binds
every member's relative path, digest, length, media type and execution role.
IndexedDB databases, Cache names, OPFS directories, locks and channels are
namespaced by the canonical manifest ID plus normalized deployment scope, then
release members use the exact release commitment—never a mutable URL, slug or
channel name. Paths do not create Web security boundaries: the stateful PWA
profile requires an exclusive trusted origin, while a shared-origin project
path is a stateless mirror/rescue profile. Same-origin scope-relative
`releases/<ReleaseId>/...` paths are useful
rehydration locations only when the current static deployment or IPFS root DAG
actually retains them; a Worker-only synthetic path is local acceleration, not
evidence that another browser can retrieve the release. CID-subdomain copies
remain exact rescue/rehydration transports with separate origin state.

For the stable-origin offline profile:

1. the accepted Worker bootstrap stages, but does not select, a complete exact
   App release closure;
2. every staged child executable/static asset is checked against the EFS
   release manifest;
3. a partial/corrupt install leaves the accepted App generation untouched;
4. explicit App acceptance follows verification and non-activating preflight,
   then records one local selection tuple as `BOOTING` with a newly derived
   exact local lock, newly authorized App-scoped grant/install bindings and a
   compatible successor System activation when a full System is active;
   post-start health separately marks `HEALTHY` or restores the predecessor;
5. old documents remain pinned to matching assets until explicit safe reload;
   do not use `skipWaiting()`/`clients.claim()` to mix generations;
6. retain the prior healthy App generation and keep user-data migration
   separate;
7. failure, version skew and required reload are visible typed states; and
8. a rescue URL outside the worker scope/origin survives a bootstrap boot loop.

Ordinary App updates do not register a new Worker. Do not register a candidate
Worker merely to stage it. A waiting
Worker can activate automatically after the old clients close or the user
agent shuts down. Stage only inert App release bytes before acceptance. A
Worker-bootstrap change is a separate explicit transaction whose candidate
must serve the candidate and every App reachable from current, last-healthy,
pending, running-session and retained rollback selection tuples, and select no
App or System field when it installs or activates. Dropping an incompatible
rollback root requires separate disclosure, export/removal choice and
authorization. A stable scope-relative `sw.js` is acceptable only when it is
genuinely conserved and release-neutral, because changing its bytes invokes
browser-managed update and eventual activation. Content-looking filenames are
policy: browsers do not validate the advertised digest, so deployment
validation must reject changed bytes at an already published content-named
URL.

Application/channel update checks may discover exact candidates, but never
activate a release, inherit grants, delete the old release or force an upgrade.
After PWA enablement the browser may independently request the exact registered
Worker bootstrap URL under its lifecycle policy; that same-origin request and
the possibility of automatic waiting-worker activation are named installed-
profile network/trust residuals, not hidden EFS update semantics. Operator or
catalog death must not prevent launching a pinned retained App generation.

The resulting promise is deliberately precise: on a supported browser, while
that origin's persisted site data and complete verified accepted release
remain intact, ordinary launches and reloads keep running that release until
an explicit authorized acceptance selects another. A clean first visit, site-
data clearing, storage eviction/private mode, force reload behavior, or a
malicious same-origin loader may break that continuity. The client reports
those boundaries and never calls this an indefinite or cryptographic pin.

### Offline means several different things

The UI and action model distinguish:

- `SHELL_OFFLINE_READY`: one verified client generation can boot locally;
- `RESOURCE_RETAINED_VERIFIED`: exact bytes plus required semantic evidence are
  locally complete at a named basis;
- `RESOURCE_NOT_RETAINED`: the shell works but the requested bytes/evidence do
  not exist locally;
- `CACHED_STALE` or typed `UNKNOWN`: retained evidence cannot establish a
  current claim;
- `DRAFT_LOCAL`: work exists locally but has no admitted public effect;
- `SIGNED_QUEUED`: authorization is retained but submission/finality is
  unresolved; and
- `OFFLINE_ACTION_UNSUPPORTED`: the operation requires foreground network,
  fresh authority or a wallet ceremony.

`navigator.onLine` is only a hint. Each selected Realm/carrier operation
establishes availability through its own result. Cached 404/absence, stale
bindings, incomplete directory pages and missing transport never become proved
current absence merely because the shell is offline.

Storage responsibilities stay separate:

| Store | Appropriate use | Not a claim |
|---|---|---|
| Cache API | recoverable exact shell/public response bytes | authoritative journal, backup or current Realm truth |
| IndexedDB | versioned settings, receipts, indexes, journal/migration state and ordinary blobs | permanent custody merely because persistence was requested |
| OPFS | optional large local artifacts, staging and snapshots | EFS Files namespace, user-visible Drive or universally available primitive |

Irreplaceable local/private state requires checksums, versioned schemas,
copy-forward checkpointed migrations, explicit export/import, recovery tests,
quota/eviction health and a retained old-schema reader. No browser transaction
atomically spans all three stores; stage immutable data, verify it, and change
the local selection tuple in one IndexedDB transaction.
`navigator.storage.persist()` is a best-effort request, never backup.

Foreground replay on launch/focus and explicit retry is the baseline. Background
Sync, Periodic Sync, Push, notifications and badges are conditional attention
or replay adapters. They never choose a signer, request authority, guarantee a
time, create finality, or become the only submission/recovery route.

File/protocol/share/launch handlers and Window Controls Overlay are forward OS
integrations from the [manifest incubations](https://github.com/WICG/manifest-incubations).
They accept hostile inputs into an inert review screen and never become
required for HTTPS links, import/export, layout or authority.

## Global internationalization and accessibility foundation

### Locale and message contract

Use [BCP 47](https://datatracker.ietf.org/doc/bcp47/) locale tags,
[Unicode locale identifiers](https://www.unicode.org/reports/tr35/) and the
platform [ECMA-402 `Intl`](https://tc39.es/ecma402/) implementations. Store
structured preferences—`uiLanguage`, `formatLocale`, `timeZone`, `calendar`,
`numberingSystem`, `hourCycle`—rather than forcing every preference into one
regional language tag.

Locale precedence is field-scoped:

1. a validated URL may request a **nonpersistent session UI language**;
2. an explicit local user's choice, including “follow system,” controls future
   local sessions unless that session request is present;
3. an activated exact system profile may provide a default, never override a
   local explicit choice;
4. ordered `navigator.languages` informs “follow system” through a documented
   RFC 4647/pack fallback algorithm; and
5. an embedded minimal recovery pack always remains.

Do not upload the full language list for analytics. Set document `lang`, `dir`,
title, landmarks, accessible names and announcements together before useful
content. Embedded content can carry its own language/direction.

The durable message-pack contract contains stable semantic IDs/namespaces,
locale and explicit fallback, typed placeholders, permitted format operations,
full-message variants, allowlisted rich DOM parts, schema/runtime version,
source digest, translator/reviewer provenance and immutable pack hash.
Portable/downloaded packs are inert declarative MF2 data or a validated
non-executable IR with a bounded allowlist of host formatter functions.
Translator-provided HTML or JavaScript never executes, and a pack is never a
dynamic-import target merely because its digest verifies.

[Unicode MessageFormat 2](https://www.unicode.org/reports/tr35/tr35-78/tr35-messageFormat.html)
is the normatively stable message-syntax and data-model direction in UTS 35
Part 9. Freeze a tested EFS function subset and interpret/compile it with
pinned client-owned code backed by `Intl`; do not
expose a particular JavaScript MF2 runtime as the EFS ABI until its round-trip,
tooling and implementation evidence passes. Built-in catalogs may be
precompiled to JavaScript only as trusted App-release build output. Fluent/ICU
MF1 remain migration or tooling inputs, not public contracts.

### Checking what a message needs

Derive required argument names for literal calls from the existing MF2
catalog check. A translated message and its source can agree while both
have drifted from the caller. Preserve dynamic and rich-message handling.
[Client #217](https://github.com/efs-project/client-v2/issues/217) tracks
the regression test. The [compiler comparison](../../Reviews/2026-12-20-typescript-content-mappers.md)
caught the same stale caller on the current compiler. Keep JSON and the
runtime loader unchanged. Revisit an opt-in TypeScript content mapper for
a real custom format with cross-file diagnostics. Keep the underlying
checks usable with external code execution disabled.

### Exact content and localized presentation

- Verify signed/content-addressed text as exact bytes before decoding or
  translation. Never normalize or translate an authenticated value in place.
- A translated signed value is a distinct claim binding source digest, target
  locale, translator/issuer and translation rules. Unsigned/community
  translation is labeled and the authenticated original remains reachable.
- Protocol numbers, token base units, instants, canonical ordering, hashes,
  addresses, CIDs, permission scopes and link targets are locale-independent.
  `Intl` output is presentation and never feeds signing, IDs or equality.
- Use `Intl.NumberFormat`, `DateTimeFormat`, `RelativeTimeFormat`,
  `ListFormat`, `DisplayNames`, `PluralRules`, `Collator` and `Segmenter` for
  their presentation roles. Do not parse localized display back into truth.
- Preserve logical text order; use CSS logical properties, `dir`, `bdi` and
  bidi isolation. Reveal canonical ASCII host/action target for consequential
  links and apply [Unicode spoof guidance](https://www.unicode.org/reports/tr39/)
  to high-risk mixed-script/confusable identifiers.
- Canonical Files names follow the separate rich Unicode/NFC rule at their
  explicit schema boundary. Never normalize pre-existing signed bytes or a
  generic metadata field merely for display.
- Respect `compositionstart/update/end`, `beforeinput`, `input` and
  `KeyboardEvent.isComposing`. Do not validate/normalize every keystroke or let
  rerender/shortcuts corrupt an active IME composition.

Each immutable language-pack manifest binds locale, fallback graph,
catalog/schema/compiler version, hashes, translation authority, optional
font/license set and compatible client range. Ship a minimal complete pack with
the shell; load other packs lazily, verify fully, switch atomically and retain
last-known-good. Language-specific network requests disclose interest, so use
same-origin sources, no telemetry and no third-party fonts. The picker works
before authentication, labels languages with autonyms and does not use flags
as language identifiers.

The MVP production closure contains one complete built-in baseline/recovery
locale pack; `en` is the working content candidate, not a permanent language
privilege. Complete generated pseudo-locales and bounded real-script catalogs
are conformance fixtures, not claims that those languages are fully translated
for users. A locale appears in the user-facing supported list only when every
security, recovery, action and ordinary message in that release has reviewed
coverage. Independently fetched/updateable production locale generations remain
the near-term extension; the inert catalog and rendering architecture exist in
the MVP.

System font stacks are the baseline. An optional WOFF2 script/font pack is an
exact same-origin artifact with license, coverage tests and fallback; glyph
appearance never establishes identity or authority.

### Accessibility release floor

Official surfaces target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/), native
HTML first and ARIA only where native semantics cannot express the control.
Custom elements and Web Awesome controls must pass actual accessibility-tree
and assistive-technology tests; markup or a library claim alone is not proof.

Every route preserves logical DOM/reading order, landmarks, headings, skip
navigation, keyboard completion, visible/restored focus, accessible names,
localized errors/status, 400% zoom/reflow, text spacing, forced colors,
contrast, color independence, reduced motion, touch target size and orientation
changes. Modal dialogs deliberately contain focus and restore it on close;
non-modal dialogs remain reachable without trapping focus. Route/locale updates
announce once without stealing focus. Shortcuts are remappable/disableable and
do not consume printable or composing input.

Release evidence includes automated checks on every change plus manual desktop
and mobile screen-reader/keyboard/switch/zoom passes across current Chromium,
Gecko and WebKit. Pseudo-locales cover expansion, synthetic RTL, mixed
addresses/numbers, CJK/Thai segmentation, long unbreakable terms, emoji,
combining marks, missing messages and missing glyphs. Real release fixtures
include Arabic/Hebrew, Japanese/Chinese/Korean IMEs, an Indic script, Thai,
Turkish casing, German expansion and locale-specific numbers/calendars/time
zones. Automated audits are never represented as WCAG conformance.

## Portable computation and service-module foundation

[[system-profiles-and-generations#WebAssembly, WIT, Component Model and WASI foundation]]
owns the complete runner/profile model. The technology baseline is:

1. Trusted Boot, Reader, System Chrome and Shell remain native HTML/CSS/ESM
   plus Web Components. Wasm adds no mandatory guest boot or DOM bridge.
2. Portable non-DOM services preferentially use exact Core Wasm in a dedicated
   Worker behind WIT-shaped, versioned, plain-data/resource interfaces.
3. The Component Model is the target cross-language composition ABI. Browsers
   currently need an exact generated representation such as pinned `jco`
   output; that adapter/glue is TCB and replaceable tooling rather than EFS
   public ABI.
4. WASI 0.3.1 and 0.2 compatibility interfaces are selected individually under
   named runner profiles. The baseline grants no filesystem preopens, sockets/HTTP,
   environment, clock, randomness, locale, device, storage, wallet, signer or
   EFS-write authority.
5. Rich/legacy DOM applications remain in an opaque-origin iframe lane.
   Untrusted Wasm cannot register executable custom elements in the trusted
   Shell realm; it may drive an OS-owned semantic UI protocol.

The browser realization is:

```text
verified component/Core closure
 -> feature/profile validation
 -> dedicated Worker
 -> exact trusted binding adapter
 -> typed MessagePort
 -> Kernel capability/resource table
```

Verify each executable member and generated-glue asset before that member
enters a compiler or module loader; `compileStreaming()` does not prove an EFS
commitment. Launch readiness still requires the complete selected executable
closure. Retain canonical Core/component bytes separately from each exact
derived platform realization, including its WIT digest, feature/WASI profile,
adapter/generator/shims, provenance and build closure. Compiled engine caches
are performance only and never release identity unless explicitly published
and selected as a realization.

A WIT `resource` is an ABI handle, not a grant. The Kernel maps it to an opaque
scoped capability and rechecks activation epoch, scope, basis, expiry, budget
and revocation on every call. Dependencies still cannot inherit authority.

Core Wasm provides bounds-checked isolated linear memory and explicit imports.
When the host supplies only declared imports, this is a narrower authority
surface than executing publisher JavaScript in the trusted same-origin realm;
it is not a universal Wasm-versus-JavaScript safety ranking. It does not prove
provenance, correctness, determinism, reproducible source, faster execution,
host secrecy or immunity to infinite loops, memory/output bombs, side channels
and browser runtime vulnerabilities. The runner rejects disallowed/unbounded
memory, tables, features and imports before instantiation, enforces host-broker
byte/request/storage/concurrency ceilings, terminates runaway Workers by a
named deadline, revokes their epoch/handles, aborts cancellable host work and
prevents late completions from committing effects.

Threads, SIMD, shared memory, JSPI, GPU and other advanced features use named
forward profiles. Static/IPFS guest correctness never requires
cross-origin-isolation headers merely to support an optional high-performance
module.

## Greenfield build and release posture

No repository action is authorized. If implementation is authorized, begin
with this dated baseline and require every dependency to justify its place:

- one pnpm workspace and frozen lockfile; no task-graph framework until measured
  repository work proves it necessary;
- current Active LTS Node and package manager pinned exactly for build/test;
- strict TypeScript with `erasableSyntaxOnly` and `verbatimModuleSyntax`; avoid
  enums, namespaces, parameter properties, decorator metadata, path-alias
  magic and other TypeScript runtime/module semantics that obscure portable JS;
- Vite 8/Rolldown as the initial dated static builder, with explicit JS/CSS
  targets derived from the selected WebProfile, verified relative URLs
  (`base: "./"`), standard `import()` and
  `new Worker(new URL(..., import.meta.url), { type: "module" })` source forms,
  explicit application/rescue/Worker entrypoints, capability-aligned split
  boundaries, `assetsInlineLimit: 0`, an explicit module-preload-polyfill
  decision and only allowlisted plugins;
- no application framework, global state framework, router framework,
  dependency-injection framework, CSS-in-JS runtime, SSR requirement,
  Storybook requirement or opaque PWA generator in the initial closure;
- Biome plus `tsc --noEmit`, adding narrowly justified type-aware ESLint rules
  only for gaps;
- a profile-aware [Stylelint](https://stylelint.io/) configuration for authored
  CSS and the [Nu HTML Checker](https://validator.w3.org/nu/) over source and
  exact generated documents; neither may apply a generic compatibility rule
  that silently narrows the selected Web Profile;
- Vitest as Vite-coupled unit-test convenience, a builder-neutral pure-test
  lane, and Playwright against exact static output for reproducible
  Chromium/Firefox/WebKit automation, supplemented by real Safari/iOS/Android
  and assistive-technology runs; automated
  [axe-core](https://github.com/dequelabs/axe-core) smoke augments but never
  replaces those semantic and manual checks;
- checked-in Markdown/ADRs and generated TypeDoc only for exported APIs; and
- no production dependency install script unless explicitly allowlisted.

Vite's documented [build defaults](https://vite.dev/config/build-options.html)
include a selected Baseline target, a module-preload polyfill and small-asset
inlining. None may silently set EFS browser policy, inject an unreviewed runtime
helper, weaken CSP accounting or hide artifact identity.

Vite is selected because its [static build](https://vite.dev/guide/build)
owns HTML/CSS/JS asset-graph rewriting under unknown bases, standard dynamic
imports/Worker source forms, ESM code splitting and static multi-entry output.
EFS—not Vite—owns `index.html`, rescue output, Web App Manifest, Worker entries,
and any selected content-named Service Worker bootstrap entry and policy.

Only validated `dist/` is releasable. Vite, its dev/HMR clients, query imports,
environment substitutions, chunk names, module-preload helper and
`.vite/manifest.json` are neither runtime nor public ABI. Avoid Vite-specific
`?worker`/`?raw`/`?url`, `import.meta.glob`, `import.meta.env` and similar forms
at portable seams; isolate an unavoidable use in one build adapter. The Vite
manifest is intermediate. An EFS-owned deterministic post-build validator
binds every release path, digest/SRI value, size, media type, executable class
and provenance without making a plugin part of the release ABI.

A direct-Rolldown comparator may emit different bytes and chunk graphs; it must
emit the same EFS manifest schema/invariants and pass the same artifact,
static-host/IPFS and browser suites. Production conformance serves exact
`dist/` from a dumb static server with no Vite middleware, rewrite, dev client
or `vite preview` dependency.

### Builder comparison

| Candidate | 2026 assessment |
|---|---|
| **Vite 8 / Rolldown** | Best first experiment: one shipped tool for HTML entry processing, relative URL rewriting across HTML/CSS/JS, assets, CSS, standard-form Workers, multi-entry output and ESM splitting. Its target, preload helper, asset inlining and plugins must be explicit. |
| [Direct Rolldown](https://rolldown.rs/apis/cli) | Best replacement/conformance comparator. Strong TS/ESM, multiple inputs and hashed split output; EFS must own more HTML/CSS/base/PWA orchestration. |
| [esbuild](https://esbuild.github.io/api/#splitting) | Strong minimal/rescue or independent builder with TS/CSS/assets/metafile; main-build code splitting still carries documented limitations and EFS-owned HTML orchestration. |
| [Parcel](https://parceljs.org/features/production/) | Credible HTML-first all-in-one alternative, but brings more automatic transformation/optimizer/plugin behavior without a demonstrated durability advantage. |
| [Rollup](https://rollupjs.org/tutorial/) | Mature ESM fallback; direct Rolldown is the closer comparator to Vite 8's current production engine. |
| No-build native ESM | Correct for a tiny plain-JS rescue/Boot artifact with vendored relative modules, not the TypeScript application graph; browsers do not execute TypeScript and document import maps do not define Worker graphs. |

Every release retains source revision/patches, dependency lock, every exact
dependency archive, exact Node and standalone package-manager bytes, build-tool
and native binaries (or reproducible source), plugins, integrity map,
licenses/SBOM, bootstrap/build instructions, exact artifact manifest,
dependency/capability diff, build attestation and independent rebuild evidence.
It also retains a `BuildPlatformDescriptor` for architecture, OS/kernel
compatibility, libc/userland, filesystem assumptions, locale, timezone and all
relevant environment inputs, plus either an immutable complete base
image/VM/rootfs including every base layer or a reproducible source/bootstrap
path for it. A future host is an explicit compatibility requirement, not a
hidden build input.
Do not assume a registry, Corepack or a previously warm dependency cache still
exists. CI uses frozen installs, immutable actions and explicit lifecycle-script
allowlists. Two clean network-disabled rebuilds from only the retained closure
must succeed and compare outputs/invariants; at least one begins from that
retained environment on a fresh compatible host. Runtime has no CDN, mutable
`latest`, remote import, remote font/icon, build secret or hosted configuration
dependency.

## Critical-path and failure discipline

The static ingress document and a tiny Boot Core paint semantic resolving
chrome. Route decoding, Reader and selected safe renderer then load in explicit
chunks. Wallet, Web Awesome-rich controls, package/runtime host, private store,
general agent system, inference and full Session Shell remain outside the guest
closure until requested.

Code splitting follows capability/product boundaries, not one chunk per source
file. Lazy modules expose stable typed progress and reserve layout space; a
failed import, custom-element definition, locale pack or optional control never
turns the app blank. Each route/module has an error boundary with raw/safe
fallback, retry and diagnostics. Background preload is privacy/battery/data
policy, never an unconditional optimization.

Performance instrumentation is local by default. A release records transfer
bytes, module graph, parse/compile/evaluate/execute, main-thread long tasks,
layout shifts, memory, Worker startup, request waterfalls and useful-content
milestones by boot profile. Reporting those traces externally requires a named
telemetry capability and informed local opt-in.

## Maturity and commitment map

| Class | Examples | Design treatment |
|---|---|---|
| Product-selected standards surface | semantic HTML/CSS, Custom Elements/DOM events/plain data, ES modules, URL/hash routes, TC39 Signals shape, Core Wasm plus WIT-shaped portable-service interfaces, installable/responsive/offline/i18n/accessibility outcomes | architecture may depend on the interface/outcome; exact profile and conformance still measured |
| Broadly shipped platform foundation | Fetch/Streams, Workers/MessagePort, WebCrypto Level 1, Manifest core, Service Worker, Cache API, IndexedDB, CSS Grid/container size queries/logical properties, ECMA-402 Intl | use directly with explicit storage/lifecycle/security limits |
| Forward/conditional Web profile | Navigation API/URLPattern, native popover/commands, container style/scroll-state queries, modern CSS scoping/color/overlays, scheduling and Storage Bucket adapters, OPFS, File/Protocol/Share/Launch handlers, Window Controls Overlay, WebCrypto Level 2 algorithms, WebGPU, Trusted Types enforcement | design and adapter now; use semantic probes rather than existence alone; provide honest reduced/unsupported/rescue result; never silent authority expansion |
| Replaceable libraries/tooling | Signals polyfill, Lit, Web Awesome/Fluent/Lion control-pack candidates, Vite/Rolldown, pnpm, TypeScript, Biome, Vitest, Playwright, MF2 compiler | pin/audit; keep behind standards/data boundaries; replacement must pass the same fixtures |
| Foundational forward module target | Component Model through replaceable browser adapters; a WASI 0.3.1 async profile plus separate 0.2 compatibility realization; exact generated browser representations | design portable non-DOM modules toward it; pin every profile/adapter; never direct guest correctness or ambient authority |
| Active evidence-gated extension/runners | SES Worker Apps with an OS-owned outer Compartment, LavaMoat/Endo inner dependency isolation, opaque full-Web iframes, WebMCP, WebNN, pinned Component browser adapters and stronger delivery profiles; future native Component APIs only after exact profile evidence | route-selected lazy module lanes; exact adapters and residuals; never the trusted direct Files correctness path or ambient authority; see [[app-runtime-and-direct-launch]] |

The Signals row is intentionally unusual: its native implementation is still
a moving standards process, but James has directed EFS to treat its official
API/polyfill as the selected JavaScript future rather than waiting or inventing
an intermediate store.

## Required experiments before implementation selection

1. **Native-versus-Lit Minimal Viewer.** Same custom-element API, Signals
   graph, folder/file fixture and accessibility behavior. Measure Brotli bytes,
   requests, parse/evaluation, first useful content, update cost, focus, keyed
   lists, cancellation and maintenance/security surface.
2. **Control-pack bakeoff.** Run Web Awesome Core, Fluent WC v3 and Lion through
   the identical self-hosted controls/forms/accessibility/global/mobile/failure
   suite above; record adapter leakage and exact dependency/runtime cost.
3. **Native shell versus `<wa-page>`.** Same landmarks/panes across 320×568,
   390×844, 768×1024, 1280×720 and 2560×1440, RTL, 400% zoom and installed
   mode. Record dependency graph, observers, layout shift and focus during
   container resize. Block Web Awesome and icon sources; the native reader and
   recovery actions must survive.
4. **Static/PWA generation fixture.** Run one untouched `dist/` at origin root,
   a random nested prefix, ordinary static hosting, stable DNSLink/custom
   origin, CID-subdomain and loopback. Cold-test hash routes, lazy JS/CSS,
   module Workers, locale/assets, rescue, missing/corrupt chunks, full offline
   shell install, corrupt/partial App update refusal, automatic Worker
   activation without App selection, rollback and Service Worker removal. Scan
   for absolute `/assets`, Vite dev/HMR/WebSocket code, local filesystem paths,
   Node built-ins, remote imports/CDNs, undeclared output and unowned data URLs;
   run the same suite against direct Rolldown.
5. **Storage/recovery fixture.** Kill the page/Worker at every journal write and
   migration checkpoint; block an old tab on `versionchange`; exhaust quota;
   evict Cache/IDB/OPFS independently; export/import; verify no local loss is
   represented as protocol absence.
6. **Global-use fixture.** Atomic locale switching offline; MF2-subset catalog
   validation; pseudo-locales; real RTL/IME/script matrix; authenticated text
   versus translation provenance; bidi/confusable authority screens; no
   language/font third-party request.
7. **Forward-profile fixture.** Disable each conditional API independently.
   The selected action either works through its standard baseline or returns a
   typed unsupported/reduced result and reachable rescue. No lowest-common-
   denominator fork enters Kernel or domain packages.
8. **Cold reconstruction fixture.** On an air-gapped fresh compatible host with
   no package cache, registry, Corepack or original service, start from the
   retained immutable base image/VM/rootfs (including base layers) or
   reproducible environment bootstrap and its `BuildPlatformDescriptor`; use
   only retained source/dependency/toolchain/license/integrity inputs and
   bootstrap instructions to produce two clean builds and compare their
   declared release invariants.
9. **Core Wasm/WIT cross-runtime fixture.** Verify one exact module/component
   before compilation, then run the same WIT-shaped contract through a pinned
   browser Worker adapter and native runtime with canonical equivalent results
   and typed errors. Attack undeclared network/storage/env/clock/random imports,
   oversized memory/output/messages, infinite loop and stale handles; measure
   startup, transfers, memory, termination and revocation. Any publisher JS in
   generated glue or undeclared effect fails the lane. Before explicit run, an
   instrumented adapter top level and Wasm start function must record zero
   evaluation/instantiation through Inspect, Adopt, Keep Offline and Prepare.
10. **Component representation rebuild.** From only the retained exact
    toolchain closure, independently reproduce the canonical component and
    browser representation, WIT digest, adapter/shim graph and artifact
    manifest. A mismatch invalidates reproducibility evidence without changing
    the already verified deployment-byte identity.
11. **Modern-guidance gate conformance.** In a disposable future repository,
    pin and retain the accepted retainable guidance and standards-evidence
    closures with licenses and telemetry disabled; run a representative HTML,
    CSS, custom-element, experimental-API and PWA change through the required
    trace, machine gate and independent review. Invoke the pinned retained
    Google artifact directly with the pinned toolchain—never `@latest`. In an
    egress-permitting fully captured test, run its search/retrieve operations
    with `DISABLE_TELEMETRY=1` and assert zero DNS/HTTP attempts to
    `play.googleapis.com` or any telemetry endpoint; retain the capture and
    repeat after every guidance refresh. Disable each selected API, take the
    guidance source and registry offline, and capture the guest runtime
    network/bundle graph. Pass only if profile results remain explicit, the
    build is reproducible from retained inputs, no guidance byte/request
    reaches the product, and a no-match, unavailable external reference or
    overridden recommendation remains a normal reviewable outcome.

The working selection is falsified if:

- a public link needs the full OS, install state, Service Worker, wallet, Web
  Awesome, remote icon/font or private store before useful content, or Lit
  enters Boot/rescue or the Minimal Viewer without passing its fixed fixture;
- Signals objects leak into durable/public boundaries or EFS grows a competing
  global store;
- replacing Lit, Web Awesome, Vite or the MF2 compiler changes a route, action,
  module, storage or component contract;
- a vendor shell/component failure removes raw Files access or authority
  ceremony;
- mobile/desktop/installed modes use divergent resource/action semantics;
- an unsupported browser is silently misrendered rather than supported,
  reduced explicitly or routed to rescue;
- installation implies offline readiness, cached data implies current truth,
  or a new CID implies local-state/grant continuity;
- an update mixes executable generations, forces activation, inherits grants,
  strands user data or cannot roll back after health failure;
- locale/`Intl`/font output changes canonical IDs, signatures or equality;
- English concatenation, physical-direction CSS, an IME-destroying rerender or
  inaccessible custom control enters the shared component foundation; or
- a 2026 package/tool is necessary to reconstruct the application after its
  maintainer or registry disappears;
- Wasm enters the direct guest critical path without a measured user-visible
  benefit, or a WIT/Component adapter becomes runtime/public ABI rather than a
  replaceable exact representation; or
- a module receives undeclared WASI/EFS resources, blocks the main UI, evades
  revocation/budgets, or treats WIT resource ownership as authorization; or
- an applicable contribution omits its pinned guidance/spec/profile trace, a
  guide's Baseline default narrows the EFS forward profile, guidance updates
  without deliberate diff/review, telemetry or remote guidance enters the
  workflow unnoticed, or any guidance artifact enters runtime correctness.

## Open evidence questions

- Exact proposal revision and polyfill package/commit for the first Signals
  fixture, plus the cheapest stable Lit bridge.
- Minimal Viewer native-versus-Lit result and whether Lit enters that specific
  route's critical chunk.
- Which Web Awesome Core components survive the Fluent WC v3/Lion
  accessibility/size/privacy/global/mobile bakeoff; `<wa-page>` remains optional
  pending its separate shell comparator.
- Initial locale set, translation/review authorities, MF2 stable subset,
  catalog fallback rules and font coverage/byte budgets.
- Normative forward browser/device/assistive-technology profile and exact
  `UNSUPPORTED_WEB_PROFILE` rescue threshold.
- Whether the first MVP ships only manifest/install metadata or also a
  Service Worker after the exact-generation fixture. Guest and foreground
  writes remain Service-Worker-independent either way.
- Exact storage schema, export container and recovery UX before any offline
  authoring claim.
- Vite output/rebuild and alternative-builder conformance on the final
  authorized workspace graph.
- Initial Core Wasm feature profile, WIT worlds, Component adapter and minimal
  WASI imports after browser/native semantic, performance, quota and
  ambient-authority fixtures.
- Whether an OS-owned accessible semantic UI protocol is useful for portable
  Wasm components or whether nontrivial visual modules should remain native
  trusted Web Components/opaque iframes.
- Exact initial Google guidance source/artifact snapshot and refresh cadence,
  the first feature/browser-profile ledger encodings, and whether Paul Irish's
  focused CSS material gains a license that permits retention rather than an
  immutable external reference.

These are engineering evidence questions. None currently requires a new owner
product choice or a Core/Files mechanism change.
