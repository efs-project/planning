# Layered Web Client / OS architecture and module system

**Status:** draft — working architecture for iteration; interface names, package shapes, runners, repository topology, and implementation tools are not adopted
**Target repos:** planning, client, sdk
**Depends on:** [[Designs/web-client-os/README]], [[Designs/web-client-os/ethereum-standards-and-interop]], [[Designs/open-web-app-store/architecture]], [[Designs/efsv2/hierarchical-files-and-folders]]
**Standards profile:** [[Designs/web-client-os/web-platform-standards-and-forward-profile]]
**Reviewers:** @historical-client-architecture (2026-08-14), @current-v2-read-path (2026-08-14), @web-platform-standards (2026-08-14), @os-drives-pm boundary review (2026-08-14)
**Last touched:** 2026-12-25 — reader controls across Views and an example of a replaceable change finder

#status/draft #kind/design #repo/planning #repo/client #repo/sdk #topic/cypherpunk-os #topic/app-model #topic/read-path #topic/privacy

## Problem

The direct client must be extremely small and fast, while the intended product
horizon includes replaceable retrieval, policy, presentation, storage,
identity, signing, package, agent, Shell, and runtime services. A monolithic
SPA would make every link pay for that horizon. Two independently implemented
clients would make resolver, verification, action, privacy, and diagnostic
semantics drift.

The architecture needs an understandable OS-like hierarchy, a small conserved
trust root, route-shaped lazy boot, exact module generations, explicit
capability flow, and enough shims to keep the product moving while EFS v2 and
browser mechanisms are still changing.

## Architecture alternatives

| Approach | Benefit | Failure | Disposition |
|---|---|---|---|
| Full historical `Bootstrapper -> Kernel -> System Chrome -> Shell -> Apps` on every navigation | One coherent generation and policy environment | Public links pay full startup, profile, storage, wallet, and Shell cost; violates direct guest independence | Reject as the universal boot path |
| Separate lightweight Web Client and separately implemented OS | Simple initial organization and very small guest bundle | Resolver, verification, diagnostics, action planning, accessibility, and cache semantics fork; later integration becomes redesign | Reject as product architecture |
| **One module graph with guest and full boot profiles** | Shared truth and interfaces; minimal route cost; gradual promotion; replaceable services | Requires strict dependency direction, lifecycle contracts, and performance budgets | **Recommended** |

For shareable whole-system configuration, this becomes an exact locked public
profile plus a separate local activation generation. A monolithic image that
folds in authority/private state and a live stack of independently moving slot
pointers are both rejected. See [[system-profiles-and-generations]].

## Layer model

`BIOS`, `Kernel`, `Shell`, and `Apps` are browser software roles. They do not
pretend the web origin is a hardware trust root or that a same-origin Worker is
a cryptographic enclave. The browser, selected client generation, origin,
operating system, and sufficiently privileged extensions remain part of the
trusted computing base.

```mermaid
flowchart TB
    subgraph B["Layer 0 — BIOS / Boot Core"]
      LINK["Link ingress and BootRoute"]
      GEN["Exact BootGeneration"]
      HEALTH["Health, rollback, rescue"]
    end

    subgraph K["Layer 1 — Kernel"]
      RK["Reader Kernel"]
      PREP["Direct App handoff + entry preparer<br/>pure, inert, no install"]
      CAP["Capability and service router"]
      SYS["Lazy system services"]
    end

    subgraph C["Layer 1.5 — conserved System Chrome"]
      SEC["Permissions, signing, install, recovery"]
    end

    subgraph S["Layer 2 — Shell profiles"]
      MIN["Minimal Viewer Shell"]
      APPHOST["Minimal App Host"]
      SESSION["Session Shell"]
    end

    subgraph A["Layer 3 — Apps and modules"]
      PRESENT["Presentation modules"]
      APP["Apps, agents, services"]
    end

    LINK --> GEN --> RK --> MIN
    GEN --> PREP --> APPHOST
    RK --> APPHOST
    MIN -->|"default Data Explorer guest entry"| APP
    APPHOST --> APP
    HEALTH --> GEN
    RK --> CAP
    CAP --> SYS --> SEC --> SESSION
    MIN --> PRESENT
    SESSION --> PRESENT
    SESSION --> APP
```

### Layer 0 — BIOS / Boot Core

The Boot Core is the smallest conserved client role. It should be auditable as
one unit and change only through exact client-generation activation.

Responsibilities:

- capture and sanitize the incoming URL before optional modules see it;
- split chain, Core, Realm, route profile/config, root Mount, mount-local
  namespace/content/metadata Plans, basis, path, action, and non-secret boot
  hints into a typed `BootRoute`;
- remove or sequester fragment capabilities before logging, analytics,
  referrers, or module dispatch;
- start an untrusted/external link in `GuestRead`; admit `FullSession` or
  `Recovery` initially only from an explicit locally trusted launch context,
  and transition to `FilesWrite` only after GuestRead has established a pinned
  useful context plus an explicit authorized human-or-agent action (post-paint
  in visual sessions, structured progress in headless sessions);
- from the deployment trust anchor, verify the exact manifest and every
  subsequently loaded executable artifact before use;
- start the Reader Kernel and honest resolving frame;
- expose boot-health, last-known-good generation, and independent-export links.

It must not load accounts, query a wallet, open private stores, contact an
ambient package registry, execute a link-nominated module, or initialize the
general Session Shell.

The initially delivered document and embedded Boot Core are part of the
deployment trust anchor. Once running, they can verify every subsequently
loaded executable against an independently pinned manifest, but they cannot
attest their own delivery after the fact; [Subresource
Integrity](https://www.w3.org/TR/SRI/) anchors child resources, not the
document that declares the anchor. A stable HTTPS origin relies on that
origin/TLS and release process; an exact CID entry relies on how the user or
rescue tool obtained and checked the CID; an independently retained local
rescue relies on its own signature/hash and distribution. The UI must not turn
child-resource verification into the stronger claim that the bootstrap was
independently verified.

Conceptual interface:

```text
parseLink(url) -> BootRoute                 # requested mode is inert input
selectInitialBootProfile(route, launchTrust, localPolicySummary) -> BootProfile
promoteBootProfile(current, explicitAction, localPolicy) -> BootTransition
verifyBootSlice(generation, requiredInterfaces) -> VerifiedBootSet
startModule(verifiedEntry, interfaceVersion, endowments) -> ModuleHandle
reportBootHealth() -> BootHealth
rollbackBaseGeneration(exactGeneration) -> RecoveryPlan
```

### Layer 1A — Reader Kernel

The Reader Kernel is the shared substrate for the direct Web Client, full OS,
agents, and native adapters. It contains no product-specific View and no
wallet requirement.

Logical packages/interfaces:

| Interface | Responsibility | Must not own |
|---|---|---|
| Protocol SDK | IDs, canonical codecs, runtime validators, Core ABI, proofs, low-level index reads, exact-basis Ethereum RPC/signature/receipt evidence | Files paths, browser UI, wallet/provider policy |
| Realm Reader | Explicit read contexts, admitted typed Records/Occurrences/Bindings, pagination, basis and completeness | Product reducers, global search, hidden endpoint authority |
| Artifact Reader / Verifier | Exact manifests/closures, Locator attempts, verified whole bytes/ranges, fallback evidence | Release identity, presentation selection, execution grants |
| Direct App handoff / entry preparer | Validate inert `PackageHandoff`, exact `ResolvedPackageSet` and canonical entry manifest; use Artifact Reader to reconstruct and verify the selected entry's full activation closure; emit prepared evidence and launch inputs | Catalog search, install/update policy, grants, activation, runner construction or code execution |
| Files Resolver | Stable Files view, point lookup, complete-or-qualified directory pages, properties, opened files, transcripts | URL grammar, HTTP status, browser cache, native host aliases |
| Presentation Router | Trusted mapping from resolved input profile and local handler policy to a presentation plan | Remote self-registration, installation, grants, execution |
| Diagnostics | Stable result/error codes, provenance, explanation, resumption hints, structured progress | UI prose as the canonical error model |

The generic Reader must not become path-only. Files, EAP, Git/Forge, packages,
Arcade, Media, and other typed reducers are siblings over generic Records,
Occurrences, Bindings, and artifacts.

The direct App preparer is a small pure route slice adjacent to Artifact
Reader, not the package manager. It consumes an already selected exact
handoff/set, validates the entry and produces no authority-bearing or mutable
installation object. Catalog discovery, updates, retention policy, activation
selection and install lifecycle remain lazy system services, so a direct App
route can be audited without pulling those services into guest boot.

The Reader's identity surface is uniformly `PrincipalId`. A contract Lens is
expected to carry Principal entries—targeting 64 if the evidence supports
it—not each controller key. Verifying the actual signer descriptor and any
involved account against a Principal's historical controller state is an
authority operation beneath that surface. Signer, account sender, delegated
account/code, outer sender, submitter/bundler/relayer and payer are independent
roles; [[ethereum-standards-and-interop]] defines the common role schema.

Conceptual result:

```text
ReadContext
  purpose: INTERACTIVE | GATE | BACKGROUND | ACTION_PLAN
  chain + Core + Realm + exact basis/finality/freshness policy
  generic reader policy + coverage/query budgets
  FilesRouteContext? {
    routeConfig + rootMount
    namespacePlan + contentPlan + metadataPlan?
    filesProfile + path
  }
  endpoint/transport policy + cancellation/deadline

Resolved<T> =
  value? +
  semanticIdentity +
  provenance + historicalAuthority +
  Realm + exactBasis + finality + freshness +
  coverage + completeness + verification +
  diagnostics[] + resumption?
```

#### Type/Data-ABI consumer boundary

`Resolved<T>` is the qualification payload around an exhaustive discriminated
result, not permission to return an optional value plus an arbitrary error
string. The File Browser consumes the shared `ResourceOutcome<T>` and
`ByteOutcome` laws in [[type-data-abi-boundary-pressure]]. `PRESENT`, `PARTIAL`,
`UNKNOWN`, complete-basis `ABSENT`, `MASKED`, `CONFLICT`, `INVALID` and
`UNSUPPORTED` remain distinct; byte availability and each Locator attempt are
separate from semantic Record identity.

One finite versioned Files consumer adapter is the only ordinary boundary from
candidate EFS Type/Data machinery into the Web Client. Its generated codecs
validate a pinned exact Type set, preserve unknown canonical bodies and project
to stable Files domain DTOs. UI components, agent schemas, WIT ports and later
native adapters receive those DTOs and qualified outcomes, never raw
`SemanticSpec`, `LogicalShape`, `Representation`, `DataView`, `QueryProfile` or
caller-selected schema objects. Those layers remain available through a lazy,
read-only Inspector.

Type packages, generators and arbitrary generated components execute neither
on guest boot nor during decode. Any generated output used in a later build is
trusted release input only after exact retention and the mandatory modern-Web
evidence gate. Write plans bind a known adapter, interface revision and
operation plus exact roles, effects, preconditions and read-back; remote Type
metadata cannot manufacture an action or permission prompt. This is an
exact-Type-first adapter recommendation, not adoption of the layered proposal
or its bytes.

`GATE` is an enforced Reader context, not a caller convention. Its evaluator
must mechanically apply the requested finality/freshness/completeness policy
and return `SATISFIED`, `NOT_SATISFIED` only at a complete basis, or typed
`UNKNOWN`. A domain module such as EAP supplies the reducer/policy; the generic
Reader owns the qualified read and cannot learn an Achievement-specific Core
noun.

### Layer 1B — capability and service router

The smallest guest build may call trusted Reader packages directly, but the
architecture exposes the same operations as versioned service contracts so
Workers, Wasm modules, agents, Apps, and later native hosts can receive scoped
handles rather than ambient objects.

The router owns:

- interface discovery by stable service ID and version range;
- local binding from a service slot to an exact activated module;
- scoped `MessagePort`/handle creation, attenuation, revocation, cancellation,
  deadlines, quotas, and invocation receipts;
- lifecycle and health state;
- capability and dependency diffs across activation;
- explicit failure/fallback routing.

It does not define package identity or catalog trust; it consumes the exact
runtime-neutral `PackageHandoff` from
[[Designs/open-web-app-store/architecture#Runtime-neutral handoff]].

### Layer 1C — lazy system services

These modules are absent from the guest critical path and load only for an
explicit boot/action profile:

- local/private storage and encrypted namespaces;
- single-writer journal, materialized views, outbox, migrations, and recovery;
- identity, controller history, account, wallet, signer, and relayer adapters;
- action planning, authorization, submission, monitoring, and receipts;
- package installation, exact activation generations, updates, and rollback;
- background sync, custody, retention, and storage-health services;
- agent sessions, tool registry, memory, inference providers, and mandates;
- indexing/search adapters and optional hosted-service connectors.

System services may be replaceable, but security-critical changes require an
explicit high-risk review and often atomic activation with the conserved base
generation.

### Layer 1.5 — System Chrome

System Chrome is conserved authority UI, not general desktop layout. It owns:

- permission and capability review;
- module install/activation/update/rollback review;
- signer/wallet ceremony and exact action preview;
- recovery, key export, privacy disclosure, and destructive actions;
- trusted origin, module identity, full target, amount, Realm, and risk display;
- interaction gating and external confirmation where policy requires it.

An App, Presentation, Session Shell, file, package, catalog, or agent cannot
supply or control the canonical content, plan digest, or result of these
ceremonies. Replacing System Chrome is possible only by activating a different
explicitly trusted base generation, not by filling an ordinary module slot.

Within one web page, malicious pixels can still visually imitate any in-page
chrome. Authority never follows from appearance alone: modules cannot supply
or control the canonical plan digest or authorization result. High-risk
confirmation uses a recognizably isolated surface such as a separate
origin/top-level context, wallet or browser UI, native companion, or external
device, according to the selected profile. Visual phishing remains an explicit
residual even then.

### Layer 2 — Shell profiles

There are three Shell profiles over the same Reader Kernel:

1. **Minimal Viewer Shell** — trusted route/progress/qualification, safe raw
   inspection/download, recovery/fallback, and explicit Create/Launch/Open-in-
   OS transitions. The ordinary file/folder list, workspace and projections
   belong to the built-in Data Explorer guest entry, which is selected by this
   Shell for unqualified Files/data links and is part of the MVP critical
   closure. If Data Explorer fails, the smaller raw rescue remains usable.
2. **Minimal App Host** — trusted route/progress/identity, direct launch,
   exit/restart, focus return, permission escalation, provenance and raw/Data
   Explorer fallback around one named App. It is part of the small generic App
   path, not the full desktop.
3. **Session Shell** — layout, launcher, workspaces, focus, windowing or
   non-window modes, notifications, activity, customization, and product
   navigation after full-session promotion.

Session Shell policy can be replaceable. It does not own raw compositor access
to security ceremonies or acquire capabilities merely because it arranges
their surfaces. A small first-party Rescue/Recovery surface remains available
if the selected Session Shell fails.

#### The same controls in a different place

**Proposed design comparison · Dec 25.** A community gives a place character.
A reader brings their controls with them. A View can suggest useful actions
without drawing the window frame. For example, a classroom reader asks for
“Contents” and an archive reader for “Compare editions”. Try a host-drawn
space for these actions. On a narrow screen, move them into a clearly
labelled menu before displacing reader choices. An app suggestion cannot
replace Back, the real location, Plain view or an approval surface.

Borrow [Tokamak's distinction between content, temporary surfaces, controls
and focus](https://nicco.love/tokamak/design/), not a requirement for glass.
Try these roles on custom-drawn rows as well as standard widgets. Keep the
selected file legible when its menu opens. Motion can tell the reader where
to return; closing the menu must return focus even with no animation. If a
live update removes the target, don't quietly act on its neighbour.

**Compare before adopting.** Use the [existing screenshot setup](https://github.com/efs-project/client-v2/blob/caea2f6fe45afa6bdbbd094b6113e27d13088023/tests/e2e/theme-shots.spec.ts#L1-L8)
as a starting point for a [side-by-side gallery](https://nicco.love/plasma-mockups/?style=tokamak).
Hold one guide revision still while changing one thing at a time: reader,
community look, then personal Shell. Compare a quiet library and a bright
arcade at 320 px and desktop, with keyboard, touch, zoom and motion off.
Include a custom list, menu, focused link and host review, not just buttons.
Then test interaction: delay the place theme until pointer-down, switch
readers, try Plain view and Back. Check what actually opened and where
focus returned. A screenshot can't tell us which file a press activated.

See [the existing View boundary](../../Reviews/2026-12-20-view-contract-v0.md#visual-themes-and-interactive-views)
and [source discussion](../../Ideas.md#retro-os-and-playful-shell-themes).
No new theme powers, executable styles, public interface or release gate.

### Layer 3 — Apps and Presentation modules

Apps and Presentations consume exact verified resources and scoped services.
They do not become authority over the resources they display. A named App link
may branch from Boot Core/Reader into the Minimal App Host and that exact
eligible `guestEntry`; Apps are not structurally forced behind Session Shell.
Data Explorer is the built-in default for unqualified Files/data routes and a
fallback, not an intermediary for a named App route. See
[[app-runtime-and-direct-launch]].

Useful package entry modes are:

- `guestEntry` — useful behavior with no account, private state, or ambient
  authority assumption;
- `sessionEntry` — behavior after explicit OS promotion and grants;
- `agentEntry` — structured tools/events over the same domain services;
- `headlessEntry` — optional non-visual compute/service behavior.

Not every package needs every entry mode. A package with no safe guest entry
cannot become the automatic handler for a public hyperlink.

## Module model

The names below are runtime concepts, not proposed Core Types or frozen package
schemas.

### Module descriptor

An activated module needs:

```text
ModuleDescriptor
  exact Project/Release/ResolvedPackageSet/ArtifactClosure
  provided interfaces + versions
  required interfaces + versions
  entrypoints and runner profiles
  selected exact RunnerRealization reference(s)
  inert requested capability ceiling
  configuration schema + migration identity
  resource-cost hints
  lifecycle and health contract
  provenance, compatibility, rights, advisory, and completeness evidence
```

The generic package facts come from `PackageHandoff`.
[[system-profiles-and-generations#RunnerRealization]] defines the exact
platform/ABI/adapter description selected for an executable slot. Runtime-local
fields such as effective grants, health, activation state, configuration
secrets, state bindings and live instances stay outside both objects.

### Service slots

A service slot names a function the system needs, not one implementation.

James wants readers to be able to change **one operation inside an App**
without waiting for a Shell release. See [A web of components](../../Reviews/2026-12-24-web-of-components.md)
for the proposed JS and Wasm comparison. Keep an explicitly replaceable
slot separate from an internal dependency. Try ordering already-read rows
before [loading data](../../Reviews/2026-12-24-web-of-components.md#then-let-the-user-change-how-data-loads).
The host still checks the bytes and can recover without the chosen loader.

**Later example: find what changed.** A school and a museum annotate
the same guide offline. Let a swappable function compare two public
inventories and suggest which records to request. Give it no network or
publication authority. [Replay notices out of order](../../Reviews/2026-12-25-freenet-design-checks.md#let-two-clubs-meet-offline),
omit a withdrawal and compare with a full read. A host unable to check
coverage must fall back or say “partial”. Agreement on the evidence
need not mean choosing the same front page.

Illustrative slots include:

```text
efs.realm.transport
efs.realm.reader
efs.ethereum.read
efs.ethereum.resource
efs.files.resolver
efs.artifact.retrieval
efs.presentation.handler
efs.wallet.connector
efs.identity.principal
efs.signer.broker
efs.ethereum.signature.verify
efs.actions.planner
efs.actions.submitter
efs.local.storage
efs.search.provider
efs.inference.provider
efs.agent.bridge
efs.shell.session
```

Profiles may define narrower subprofiles such as an artifact-retrieval handler
for `magnet:`/torrent sources. Interface names and media/scheme matching must be
versioned and must not rely only on file extensions or publisher-provided MIME
hints.

### Module trust and replaceability classes

| Class | Examples | Replacement rule |
|---|---|---|
| Conserved boot trust | Boot Core, verification semantics, Reader Kernel result law, System Chrome, base recovery | Only by explicit exact base-generation activation and health-gated rollback |
| Privileged system module | signer, identity driver, storage encryption, capability broker, update service | Replaceable behind a narrow interface; high-risk review, state migration, capability diff, restart/atomic coupling as required |
| Ordinary service module | transport, retrieval, cache, search, conversion, inference provider | Scoped capability; may switch per resource/session; no silent fallback |
| Presentation policy/module | renderer, folder Presentation, theme, locale pack, Session Shell | Exact verified package; bounded data/action surface; no inherited authority |
| App/agent/service | Arcade, Media, Forge, user modules, automation | Confined runner; explicit grants; exact activation and teardown |

“First-party” is provenance, not a trust class. A third-party implementation
may occupy a privileged slot only after the user deliberately admits it into
the corresponding trust class.

### Lifecycle

Every executable module should support the applicable subset of:

```text
inspect -> prepare -> activate -> healthy
                         |          |
                         v          v
                       failed <- degraded
                         |
                  deactivate -> dispose
```

- `inspect` and dependency resolution execute no package code.
- `prepare` verifies exact bytes, performs static import/feature/memory checks,
  may compile already verified Core Wasm without instantiating it, and builds
  inert host configuration. It does not evaluate an adapter entry module,
  instantiate a component/module, run a Wasm start function, execute a package
  hook or migration, or grant a live capability. Those actions begin only
  after a frozen grant/limit plan at explicit Try, Activate, or Play.
- `activate` selects exact broker-mediated module bindings under an attenuated
  `ActivationHealthLease`; it does not make ordinary module grants live yet.
- Preflight is host-observed and non-activating; `PREFLIGHT_FAILED` leaves the
  current selection untouched;
- `healthy` is profile-specific and cannot be self-attested by the module
  alone. Its successful transaction may issue ordinary epoch-bound leases from
  already authorized decisions. In runner lanes, before then there is no
  signer, public EFS write, secret, live mutable volume or general-network
  authority; a component that needs irreversible health effects cannot claim
  atomic rollback. Trusted same-origin App/Boot code is outside that
  attenuation: it executes only after explicit base acceptance and its
  post-start rollback cannot claim to undo ambient/remote effects. A
  post-selection failure is
  `POST_START_FAILED_ROLLED_BACK` only after the predecessor tuple is actually
  restored; otherwise the result is explicit activation recovery.
- `deactivate` revokes ports, removes routes/listeners, tears down frames and
  Workers, and releases object URLs/resources.
- `dispose` does not delete retained release bytes or user data without a
  separate action.

At the system-profile level the only automatic edge is `Open -> Inspect`.
From Inspect, `{Try | Adopt | Fork | Plan Activate}` are independent branches
with separate plans and receipts; none implicitly performs another.

### Spatiotemporal composition and owned-resource law

The pinned DeepSeek Harness/Cordis and wider plugin-system pressure pass is in
[[Reviews/2026-08-26-module-plugin-systems-pressure/README]]. Its disposition is
**take the lifecycle laws, not the framework**. Cordis is credible evidence
for trusted control-plane composition; it is not selected as the EFS public
ABI, configuration language, package identity, browser loader, security
boundary or production runtime.

The runtime must distinguish four concepts that a simple service registry
often collapses:

```text
ServiceContract
  semantic interface + exact version/profile + conformance obligations

ServiceSlot
  user/system role requiring a ServiceContract under one selection law

ProviderBinding
  exact Release/Set + RunnerRealization + config/grant/state binding
  selected for one activation generation

ServiceLease
  one consumer's scoped, revocable live handle to one provider generation
```

These are proposal names, not new Core Types or frozen runtime bytes. A flat
string key, TypeScript declaration merge, package name, URL, catalog slug or
mutable EFS path cannot carry all four identities. WIT-shaped contracts remain
the leading language-neutral direction, with generated in-process,
`MessagePort`, SES, Wasm and native bindings; the semantic contract, not one
transport, is the API.

Every dependency edge declares its meaning. At minimum, preparation-required,
live-required, optional-fixed, optional-live/discoverable, membership/want,
startup/teardown order, exclusion/conflict, exclusive singleton, brokered
many-provider service and deterministic list/UI contribution cannot collapse
into one `dependsOn` relation. Exact resolution records provider, interface,
edge kind, cardinality, selection rationale and conflict provenance. It is
permutation-invariant or fails; import order and callback-registration timing
do not decide the graph. Unsupported cycles are visible before code runs.

Dependency satisfaction may produce `PREPARED` or `AWAITING_GRANT`. It never
confers authority or automatically starts untrusted code. Each activation or
instance freezes one exact committed provider view. A direct provider change
creates a new view even when the returned value is equal; a stable broker may
absorb backend churn only when its contract explicitly defines selection,
draining and in-flight failure.

Every host resource for which the OS claims revocation or cleanup belongs to
one generation-fenced lease. Ownership is registered before guest setup can
re-enter teardown; new host effects are rejected after revocation begins.
Guest cleanup is cooperative optimization. The host still revokes ports,
aborts brokered work, removes frames, terminates Workers, releases URLs and
handles, tears down children, and rejects late completions when guest cleanup
throws or hangs.

Provider retirement uses consumer-first barriers:

1. fence the provider and issue no new calls or leases;
2. remove it from new dependency resolution;
3. notify and revoke, drain or restart dependent instances according to the
   contract;
4. retain only host-held binding metadata plus close/cancel-only handles needed
   for teardown;
5. close dependent handles and children;
6. release provider-owned resources; and
7. ledger `QUIESCENT`, `FAILED`, `TIMED_OUT`, `LEAKED` or `UNKNOWN` against the
   observed generation.

Ordinary invoke, subscribe, acquisition and external dispatch are fenced before
guest notification. A service that genuinely needs a drain operation exposes a
distinct attenuated cleanup interface with an operation allowlist, deadline,
budget and final revocation; it cannot acquire new authority or dispatch a new
network, chain, signing or public-write effect.

Only host-mediated acquisition can claim structural cleanup. A timer,
listener, port, temporary handle or execution surface may be released. A chain
submission, public EFS write, network send, payment or export another party
observed is an external emission. It remains in `ActionReceipt` or operation
status as dispatched/confirmed/rejected/`REMOTE_STATUS_UNKNOWN`; disposing the
module prevents future effects and never rewrites the prior one.

Desired profile, exact resolved lock, accepted activation generation,
observed status and last-healthy selection stay separate. Public/shareable
configuration is finite inert data. Executable authoring languages, HMR and
file watchers may compile/test a profile during development, but never become
the canonical public config or production update mechanism. Reconciliation
uses one versioned pure semantics and one implementation within each live path
to prevent online/offline drift, while independent conforming evaluators remain
freeze evidence. It uses detached candidate preparation, capability/state
diff, explicit authority, coherent selector commit, host-observed health and
proved predecessor restoration or explicit recovery.

Any compiled minimum-route boot index is a derived optimization, not a second
selector. It binds the accepted `SystemActivationGeneration`, exact resolved-
lock/root digest, evaluator/conformance version, platform profile and route
key. Its exact whole-index digest is retained in trusted local selection/cache
evidence, or each route entry carries a proof against the accepted lock root;
self-declared tuple fields do not authenticate the index body. Boot verifies
the bytes plus tuple and entry membership before package fetch or evaluation.
Stale, swapped, tampered or unsupported input falls back to the conserved
Reader/minimal route.

This control plane sits above the execution lanes. Same-realm ESM/Web
Components are trusted-base code; SES in a Dedicated Worker is the leading
untrusted-JavaScript service lane; Wasm/WIT in a Dedicated Worker is the
leading portable service/compute lane; and an opaque-origin iframe is the
full-Web UI lane with explicit egress/DoS residuals. Cordis service realms,
JavaScript globals, Workers, isolated worlds and Web Components do not become
security boundaries merely by naming them.

### Everything.dev composition evidence — 2026-12-09

[[Reviews/2026-12-09-everything-modularity/README]] adds source-backed evidence
for independently published contracts, explicit required slots, generated
clients, host-supplied dependencies, scoped lifecycle and inspectable exact
composition. Borrow those patterns; no adoption of its Module Federation,
Effect/oRPC runtime, shared-library ABI or trusted-plugin authority model is
implied.

The first experiment should compose a non-UI identity/eligibility/voting
workflow, replace an eligibility provider and its discovery source, and keep
the workflow binary and shared data unchanged. Start with exact supported
contracts and required acyclic dependencies rather than the full optional/live
resolver vocabulary above. Contract shape, behavioral conformance, exact
artifact identity, runtime compatibility and state compatibility are separate
checks. Discovery never grants or activates; private state and external
effects do not roll back merely because code does. The linked report owns the
post-HumanodeCon fixture and pass/fail conditions; it has not been run.

### Authoring a replacement

Give a provider author and their agent the same local explanation of a
mismatch. Identify the source revision and field, the requested service
contract and the incompatible declaration. A validator can serve a CLI,
editor or OS authoring surface. Add an adapter when a consumer needs it.
Keep the source and contract usable without a particular checker or catalog.

For example, a checker can reject the wrong Eligibility interface version.
A provider claiming the right version can still turn stale evidence into a
negative answer. Test that behavior separately when substituting providers.
Keep the exact checker and inputs with any reported result. A check conveys
no provider selection, grant or lease. Files and catalog entries cannot
choose an executable checker. See the [compiler trials and Store boundary](../../Reviews/2026-12-20-typescript-content-mappers.md#what-belongs-in-the-os-and-store).

### Dependency and authority rules

- Dependency graphs are locked before activation; runtime follows no bare
  name, range, tag, branch, URL, or ambient registry.
- Required dependency cycles are rejected unless a later interface explicitly
  defines a cycle-safe protocol. The generic App Store
  `ResolvedPackageSet` may validly encode profile-defined SCCs; the initial Web
  runner supports only a DAG and returns typed `UNSUPPORTED_DEPENDENCY_SCC`
  rather than rejecting or reinterpreting the package Set itself.
- A caller can invoke another module only through a granted service handle.
  Dependency does not imply capability inheritance.
- A module returning a handle receives no authority beyond the handle's
  explicit scope. Returned objects remain behind the same membrane.
- Updates create new exact activation generations and never silently inherit
  grants, local secrets, or mutable state compatibility.

### Generation and update acceptance

The first package/runtime fixture must prove all of these before optional
updates or rollback are claimed:

- discovering a channel candidate changes no installed/active state; refusal
  leaves the prior exact generation runnable with no nag-based forced upgrade;
- accepting an update creates a new exact capsule/generation and requires an
  explicit capability and data-migration diff; grants, secrets, publisher
  succession, forks, and identical bytes do not inherit silently;
- the candidate is prepared and preflight-checked before the local selection
  tuple changes; preflight failure leaves it untouched, while post-start
  failure reports rollback only after the predecessor tuple is restored and
  otherwise enters explicit recovery;
- rollback reactivates an exact retained generation only when mutable-state
  compatibility is proved, or requires an explicit restore/migration recovery
  plan; it never silently rolls user data backward;
- removing every catalog, channel, update service, and original operator still
  leaves retained exact generations inspectable and runnable under local
  execution policy.

## User-owned configuration

James's example `/extensions/fileretrieval/torrent` captures the desired user
experience: system function is visibly mapped to a selected implementation in
a user-owned namespace. The architecture preserves that idea without making a
public path the only boot authority.

[[system-profiles-and-generations]] owns the full Nix/Guix-informed object,
sharing, composition, state/grant, activation, rollback, GC/export and trusted
System Configuration Manager model. This section records how it intersects the
Boot architecture.

### Configuration objects

Keep these distinct:

1. `AppReleaseGeneration` — one exact EFS Web Client delivery envelope. It
   contains exactly one `BootGeneration` plus the complete first-party static
   asset closure and release manifest needed by that Boot generation. A Worker
   bootstrap artifact may be retained or referenced in that closure, but its
   browser registration lifecycle remains separate.
2. `BootGeneration` — exact conserved base, Reader Kernel, trusted Viewer
   Shell, System Chrome, fallback handlers, and recovery information.
3. `NetworkBootstrapGeneration` — the tiny release-neutral HTML/JavaScript
   entry served at the deployment scope for clean navigation, force reload and
   missing-Worker recovery. Ordinary App releases do not change it. It reads
   `LocalSelectionState.currentSelection.app` (the logical
   `AcceptedAppState` view) before importing App code or registering a Worker
   and selects no App, Boot or install-binding generation by itself. It remains part
   of same-origin bootstrap trust rather than a cryptographic anchor.
4. `WorkerBootstrapGeneration` — the separately registered, immutable,
   scope-relative and release-neutral
   Service Worker bootstrap for an installed stable-origin profile. Browser
   update or activation of it selects neither an `AppReleaseGeneration` /
   `BootGeneration` nor an `InstallBindingGeneration`.
5. `SystemProfileRecipe` — optional editable exact/follow intent. It is inert,
   may contain unresolved choices, and is never a boot or activation input.
6. `SystemProfileLockId` / `SystemProfileGeneration` /
   `ProfileEvidenceSnapshot` — respectively: canonical semantic configuration;
   publisher-qualified authored occurrence binding that lock; and separately
   versioned basis-qualified Locator/advisory/availability/provenance evidence.
   The lock contains one nominated exact App/Boot plus separate compatibility
   constraints, service slots, Shell and
   HandlerPolicy, exact package/dependency/runner-realization IDs,
   locale/theme, privacy/network/request ceilings, platform mapping and public
   state-schema requirements. None contains effective grants, secrets, private
   state, health or session data, and mutable handoff evidence never changes
   the lock.
7. `ProfileAdoption` / `PreparedPackageSet` — local inert retention intent and
   complete verified package bytes. Neither executes or grants.
8. `StateBranch` / `GrantDecisionGeneration` / `GrantRevocationLedger` —
   separately versioned local mutable state, immutable scoped grant decisions
   and monotonic expiry/revocation. They start fresh/empty for a foreign
   profile; rollback never resurrects a revoked lease.
9. `InstallBindingGeneration` — the OS-owned immutable exact package-set,
   runner-realization, grant-decision, configuration/compatibility/migration
   and state-attachment binding. Mutable health, retained-byte completeness,
   runtime instance, update-candidate, failure and teardown state live in a
   separate `InstallStatusLedger`. The App Store PM confirmed this split on
   2026-08-15 and retired its umbrella-term intent; neither local object is
   folded into `PackageHandoff` or the first-party `AppReleaseGeneration`.
10. `SystemActivationGeneration` / `SystemActivationStatus` /
    `LocalSelectionState` — one immutable local coherent
    App/profile-lock/install/state/grant wiring with an optional authored
    profile-generation reference, a mutable preflight/start/health /
    rollback/recovery ledger, and one installation-scoped transactional
    coordinator whose `AcceptedAppState` and `ActiveSystemState` views cannot
    race as independent records. A local exact lock can activate without being
    published first.
11. `SessionGeneration` / `SessionLeaseLedger` / `SessionOverride` — one
    immutable local runtime pin and policy, a mutable ledger for live handles /
    expiry / revocation / teardown, and ephemeral attenuating changes for one
    route/action/session. None can move either selection field.

One installation-scoped `LocalSelectionState` record in one IndexedDB
transaction contains exact current and last-healthy `{app,
systemActivation?}` tuples, tuple rollback candidates, epoch and a pending
transaction that freezes transaction ID, monotonic fence,
predecessor/candidate tuples, phase, attempt and health policy.
`AcceptedAppState` and
`ActiveSystemState` are logical projections of that record, not separately
committed mutable pointers. The accepted App still selects exactly one
`AppReleaseGeneration`/contained `BootGeneration` and remains a separate
authority decision. Normal profile activation changes only the System field
under the lock's exact nominated App/Boot precondition; compatibility permits
an explicit adaptation to a new lock, not silent substitution. An App change
while a System is active first derives a new exact local lock nominating the
candidate App/Boot (or blocks), then creates newly authorized App-scoped
grant/install bindings and a compatible successor
`SystemActivationGeneration`. Package, configuration and state refs may remain
unchanged, but neither the old lock nor old App-scoped grant decision is
silently reused; the transaction then changes the coherent tuple. A compound
base-plus-profile plan may change both fields only after presenting two
separate authority effects. Worker activation and network bootstrap delivery
change neither field.

The CAS, multi-tab ownership and crash protocol is defined in
[[system-profiles-and-generations#LocalSelectionState and SessionGeneration]];
ordinary interruption resolves to old or new, while explicit recovery is
reserved for unreadable/corrupt selection or unreconcilable external state.

### Domain-neutral accepted-release boot

The installed stable-origin profile uses the browser origin it was loaded
from; no EFS, gateway, ENS, GitHub Pages, or other deployment hostname is
compiled into the boot contract. The Boot Core derives its base and Worker
scope from standards URL/scope inputs and uses relative release members.

Keep four artifacts/states distinct:

1. `ReleaseClosure` is the immutable, self-contained body of one
   `AppReleaseGeneration`. Its canonical manifest enumerates every sorted
   member path, digest, byte length, media type, execution role and required
   compatibility input. Plural retrieval Locators and an enclosing IPFS CID
   are evidence about where to obtain that body, not its identity-bearing
   manifest fields.
2. `ChannelEnvelope` is mutable, replaceable discovery data that may nominate
   an exact candidate release and its Locators. Reading it installs, grants,
   migrates and activates nothing.
3. `LocalSelectionState` is the origin- and installation-scoped durable
   coordinator containing exact current/last-healthy
   `{app, systemActivation?}` tuples, tuple rollback candidates, epoch,
   state-schema compatibility and a pending transaction with frozen transaction
   ID/fence, predecessor/candidate tuples, phase, attempt and health policy.
   `AcceptedAppState` and `ActiveSystemState` are read views over this one
   record. The accepted-App view is phase-discriminated: `BOOTING` returns
   `ACTIVATION_IN_PROGRESS`, not an ordinary launchable candidate.
   Public/shareable profile data may nominate a release, but cannot move the
   tuple merely by resolving.
4. `ReleaseStore` retains verified closure members under exact release keys.
   Same-origin scope-relative `releases/<ReleaseId>/...` resources may support
   network rehydration when the deployment retains them; Worker-served
   synthetic paths are only local cache mounts and are never claimed as public
   availability.

Every local database, Cache namespace, OPFS subtree, lock, channel and pointer
is additionally namespaced by an `InstallationScopeId` derived from the
canonical same-origin manifest ID plus normalized deployment/Worker scope.
This prevents accidental collision between `/a/` and `/b/` installations on
one origin; it is not a security boundary, because same-origin sibling code can
still access origin-wide storage. A stateful installed profile therefore
requires an exclusive trusted origin. Deployments on a shared origin such as a
generic repository Pages hostname are stateless mirrors/rescue profiles unless
that entire origin is controlled for this application.

On an ordinary returning launch, `NetworkBootstrapGeneration` or the accepted
Worker bootstrap reads the `AcceptedAppState` view of `LocalSelectionState`
before considering a channel candidate and launches only the complete verified
accepted closure. If the accepted closure is missing or
corrupt, it offers exact-release rehydration, explicit upgrade, export/rescue,
or a typed unavailable outcome; it does not silently run the channel head.
If a frozen transaction is `BOOTING`, ordinary navigations render conserved
`ACTIVATION_IN_PROGRESS`/recovery UI and import no candidate App code; only the
current monotonic-fence coordinator may resume the exact candidate attempt.
The network bootstrap must remain byte-identical across ordinary App-release
publishes. A force reload may bypass Worker interception, but the network
bootstrap still imports no App code until it has applied this rule. With no
readable accepted state it exposes a fresh-visit/default-release or typed
recovery path; it cannot pretend to have preserved a local pin it cannot read.

Upgrade is a transaction rather than a Worker lifecycle event:

1. discover an exact candidate without changing active state;
2. fetch, verify and stage its complete `ReleaseClosure`;
3. run static/isolated preflight; failure leaves the current tuple untouched;
4. show release, trusted-base residual, capability, compatibility and
   data-migration differences;
5. checkpoint/export mutable state when required and obtain explicit human or
   authorized-agent acceptance;
6. coordinate all controlled tabs, explicitly
   derive/review a new exact local profile lock plus App-scoped successor
   grant/install bindings and a compatible successor System activation if one
   is active, then atomically
   record the candidate tuple as `BOOTING` in one IndexedDB transaction;
7. let only the fenced coordinator start it and run post-start host health.
   Broker-mediated modules use `ActivationHealthLease`; trusted same-origin
   App/Boot execution is explicitly accepted but ambient-effect-unconfined.
   Mark `HEALTHY` or CAS-restore the predecessor before reporting rollback;
   existing documents remain pinned to old release-member URLs; and
8. retain the last healthy closure until rollback and mutable-state
   compatibility are proved.

An ordinary App update does not register or update a Worker. If a candidate
App requires a newer `WorkerBootstrapGeneration`, that bootstrap is a separate
explicit transaction and must first prove it can serve the candidate plus every
App closure reachable from current, last-healthy, pending, running-session and
retained rollback selection tuples. If it cannot, removing/exporting the
affected rollback roots is a separately disclosed and authorized effect rather
than silent compatibility loss. Registration, install, waiting and automatic
activation move no selection field. Only after the compatible Worker is active
and healthy may the App transaction change the coherent selection tuple.
Failure or a crash therefore recovers to a coherent old tuple, a coherent new
tuple, or an explicit blocked/rollback state—never a mixed graph.

This produces a conditional returning-browser guarantee, not an unbreakable
Web pin: browser storage can be evicted or cleared, a force reload may bypass a
Worker, and executable code delivered by a compromised same origin remains
inside the browser trust boundary. Stronger protection needs an external
anchor such as an independently verified immutable URL, extension, native
launcher, or future signed/isolated Web application profile.

### Configuration sources and precedence

Load candidate sources in this order, but never apply a generic
“last writer wins” object merge:

1. built-in last-known-good rescue defaults;
2. exact locally accepted `AppReleaseGeneration` and its contained
   `BootGeneration`;
3. exact local `SystemActivationGeneration` and referenced
   `SystemProfileLockId`, with only an optional authored
   `SystemProfileGeneration` lineage reference;
4. optional user-owned EFS profile resolved and verified after Reader Kernel
   starts;
5. explicit one-shot session choice.

Per-field rules define the effective profile:

- `BootGeneration` fixes the route parser, verifier/result law, conserved
  System Chrome, capability-broker ceiling, rescue entry, and allowed interface
  versions. No later source can replace or widen those fields.
- A local `SystemActivationGeneration` realizes declared lock slots through
  exact verified `InstallBindingGeneration`s. An authored
  `SystemProfileGeneration` only binds immutable public identity/metadata to a
  lock; it never becomes installation-state-dependent.
- A user-owned EFS profile is remote data after resolution. It may propose
  bindings and configuration, but becomes effective only through an exact
  local import/activation decision; it cannot directly grant, install, open
  private state, or alter recovery.
- Network, storage, signer, wallet, private-data, and agent authority is always
  an intersection with the base/client/user ceiling. Later layers may
  attenuate it, never broaden it.
- A `SessionOverride` may choose among already approved compatible modules or
  narrow behavior for one route/action. It cannot persist, activate a new
  Release, or weaken a denial.
- Unknown fields, incompatible schema versions, cyclic references, and
  ambiguous conflicts fail closed with field-level diagnostics. Fallback is
  explicit and never broadens authority.

An EFS projection might expose bindings under a friendly tree such as:

```text
/extensions/artifact-retrieval/torrent
/extensions/presentation/image
/extensions/wallet/connector
/extensions/inference/local
/system/shell
```

The exact paths are not frozen. A private/local overlay is required because a
public EFS tree would reveal installed modules, handlers, identities, and
preferences. The canonical runtime configuration is a typed exact profile;
the Files tree is one inspectable/editable projection of it.

A `defaultAccount` under a Principal profile is a mutable local or deliberately
published UX/routing preference. It is not a Principal identifier, authority
proof, or signer capability. Every operation independently resolves and
records its signer descriptor, every involved account and historical
authorization basis.

### Bootstrap recursion rule

A module cannot be required to retrieve or verify itself. Everything needed to
load the first configured retrieval module must be:

- present in the exact boot closure;
- already retained and verified locally; or
- obtainable through a conserved baseline transport/retrieval implementation.

Custom retrieval modules extend the system after bootstrap. The rescue
implementation remains available even when the user's default changes.

### Link and query configuration

A URL may request a boot mode, endpoint, exact policy, or profile candidate.
It cannot silently:

- access private account/profile state;
- install or activate a module;
- persist a default;
- grant wallet, signing, network, storage, agent, or EFS-write authority;
- force full OS hydration when the requested resource has a guest path; or
- carry secrets in the query string.

An exact nominated profile always enters inert inspection. The Boot Core may
already be using safe read bindings from an independently selected local
`LocalSelectionState` before this navigation; a matching link merely observes
and compares that fact and does not cause those bindings to load or become
active. Otherwise the Minimal Viewer Shell uses rescue defaults and offers
independent Try, Adopt, Fork and Plan Activate actions after useful data
appears.

## Route-shaped loading architecture

### Load phases

| Phase | Allowed work | Examples |
|---|---|---|
| Critical | Required to parse, verify, resolve, and paint the route | Boot Core, Reader Kernel slice, minimal CSS, built-in safe viewer |
| Interactive | Directly requested route behavior after first useful frame | directory continuation, selected preview, raw inspector, exact-link controls, or a completely verified confined `guestEntry` admitted under an exact all-denied local grant decision |
| Background | Optional warm-up permitted by local privacy/resource policy | fallback Locator probes, cache persistence, likely module prefetch, profile refresh |
| Explicit | Code or authority requiring a user action or agent mandate | wallet connector, action planner, signer, new grants, private/state attachment, package install, full Shell, inference model, Arcade Play, and full-Web/direct-egress launches not already accepted by exact local policy |

### Performance rules

- Every package/module is assigned to one phase per boot profile.
- Every route also selects a named EFS Web Profile slice. Parse-level syntax,
  delivery headers and advanced browser adapters absent from that slice stay
  out of its critical closure; this does not weaken the source architecture or
  prevent a richer profile from using them immediately.
- No guest-critical module imports an explicit-phase module, even indirectly.
- Exact dependency locks allow parallel fetch and verification; avoid
  serial package-discovery waterfalls.
- A named-App route begins exact App selection/critical-closure work and its
  qualified initial resource read in parallel, then supplies the same pinned
  Reader result to the App. An exact route performs no catalog search.
- Domain packages have no top-level network, wallet, storage, DOM, or
  registration side effects.
- Present a stable trusted frame immediately; stream rows and verified ranges
  without making partial state look complete.
- Heavy decode, hash, proof, query, archive, inference, and transformation work
  runs in dedicated Workers when beneficial.
- Prefetching is conditional. It may leak interests and consume metered data,
  so it is never an unconditional performance trick.
- Cached module bytes are keyed by exact closure commitment; cached semantic
  facts include exact basis/policy. Current conclusions are recomputed.
- The full OS contributes zero unrequested executable bytes, compilation,
  instantiation, evaluation, Worker startup or memory allocation—JavaScript,
  Wasm or generated glue—to the ordinary guest-read critical path.

## Read and promotion flows

### Guest read

```text
URL
 -> BootRoute
 -> exact ReadContext
 -> Realm Reader
 -> Files Resolver / typed reducer
 -> exact ArtifactRef
 -> Locator attempts + verification
 -> trusted PresentationPlan
 -> Minimal Viewer Shell
```

### Write promotion

```text
existing pinned guest context
 -> explicit New folder / New file / Publish revision intent
 -> lazy wallet/action module load
 -> explicitly discover/select an EIP-6963 provider
 -> connect its narrow EIP-1193 adapter and recheck chain/account
 -> resolve author PrincipalId, suggested default account, actual signer
    descriptor, controller basis, execution sender, submitter and payer roles
 -> build deterministic ActionPlan
 -> trusted System Chrome preview
 -> authorize every adapter-required artifact
 -> sign authored publication plus Realm admission/CAS intent separately
 -> submit/monitor
 -> canonical exact-basis Reader Kernel read-back
 -> structured ActionReceipt
 -> return to Minimal Viewer Shell
```

Promotion preserves the route, exact basis, selected resource, and verified
handles as inputs. It creates a new authority context; it does not retroactively
make the guest session authorized or silently change Lens policy.

The illustrative `efs.ethereum.*` slots are interoperability adapters, not a
second protocol model. Their exact-block, provider, signature, receipt,
external-resource and contract-realization evidence is defined in
[[ethereum-standards-and-interop]]. Guest boot never binds or probes the wallet
slot, and Apps never receive a raw provider, signer, RPC or registry object as
ambient authority.

The first official Web Client includes this write promotion in its normal File
Browser. A raw diagnostic inspector can support contract bring-up, but a
separate debug page is not an MVP substitute. Proposal-bound direct-Core writes
stay quarantined and visibly non-certified until a Files-level precondition
path passes.

`Open in OS` is a separate explicit transition. Completing a File write does
not initialize the Session Shell, package manager, private stores, agents, or
unrelated system services.

### App direct launch and activation

```text
PackageHandoff
 -> exact dependency/closure verification
 -> compatibility and policy evaluation
 -> effective capability intersection
 -> host start decision: eligible confined guest | prior exact authorization
                         | explicit Play/Launch | blocked
 -> runner creation
 -> scoped service ports
 -> health / exit / teardown / receipt
```

Whole-profile activation is the larger transaction in
[[system-profiles-and-generations#Activation, health and rollback]]. App
activation or explicit Play remains separate: package presence and a configured
handler do not execute an application. A URL may request Launch, but only a
trusted host `OPEN`, retained exact policy or matching agent mandate supplies
Launch intent for an exact confined guest entry. The URL supplies neither
authority nor a browser transient-activation token: the OS records an exact
all-denied local grant decision and passes only bounded initial data by value.
The complete route, performance, runner and lease contract is in
[[app-runtime-and-direct-launch]].

## Error and fallback model

Typed module/runtime outcomes include at least:

```text
NOT_INSTALLED
UNSUPPORTED_INTERFACE
UNSUPPORTED_PLATFORM
INCOMPLETE_DEPENDENCY_GRAPH
BYTES_UNAVAILABLE
TAMPERED
POLICY_DENIED
CAPABILITY_DENIED
VERSION_MISMATCH
CONFIG_INVALID
MIGRATION_REQUIRED
TIMEOUT
CRASHED
UNHEALTHY
CANCELLED
UNKNOWN
```

Fallback families remain separate:

1. **Content fallback:** corrupt/unavailable Locator to another eligible
   Locator; commitment stays fixed.
2. **Presentation fallback:** preferred handler to built-in raw/safe
   presentation; semantic resource stays reachable.
3. **Service fallback:** selected implementation to a locally allowed rescue
   implementation; provenance and behavior change are shown.
4. **Generation fallback:** failed update to the prior exact generation;
   mutable user data is not rolled back implicitly.
5. **Independent rescue:** exported static viewer, CLI/native tool, or offline
   image outside the compromised/evicted origin.

No fallback may broaden authority, reinterpret a Release, follow “latest,” or
turn `UNKNOWN` into absence.

### Independent rescue contract

Independent rescue is not merely the prior generation cached under the same
origin. At least one rescue artifact must be retained outside the primary
origin and update path as an exact immutable release with source revision,
build instructions, digest/signature, dependency lock, license/SBOM, supported
protocol/store schema ranges, and a plain verification procedure.

The first rescue profile should:

- boot from a separately controlled origin, local loopback launcher, or
  independently downloaded viewer/CLI/native package;
- require no primary EFS domain, Commons, catalog, update service, profile, or
  custom module to open an exact public Realm/resource;
- carry one built-in minimal transport, Reader/verifier, raw Files view, and
  export path, with all optional authority disabled by default;
- inspect/export compatible local state or explain why origin isolation makes
  it unavailable; never silently migrate, submit, or delete it;
- reject unsupported newer schemas/generations honestly and point to the exact
  required rescue generation without following mutable latest.

Fixed recovery fixtures kill the primary origin, trap a controlling service
worker in a boot loop, corrupt the active profile, remove every catalog/update
endpoint, interrupt storage migration, and make the newest generation fail
health checks. Recovery passes only when the independently retained artifact
still opens/exports what its declared compatibility covers.

## Browser mechanism posture

[[technology-foundation]] owns the detailed dynamic-SPA, component, design
language, responsive, PWA/offline, i18n/accessibility and build posture.
[[web-platform-standards-and-forward-profile]] owns the complete standards
screen, forward dispositions, named Web profiles and conformance ledger. This
section records how those choices sit in the OS layers and trust boundary.

### First-class standards-shaped foundations

- semantic HTML and modern CSS Grid/container-query/logical-property layout;
- autonomous Web Components as a public UI integration boundary;
- document ES modules and import maps for trusted-shell resolution;
- the official [TC39 Signals](https://github.com/tc39/proposal-signals) shape as
  the selected in-process state primitive, through one exact compatible
  polyfill until native;
- dedicated module Workers and `MessagePort` RPC for heavy work and
  capability-shaped interfaces;
- Core WebAssembly with explicit imports as a foundational portable compute
  and non-DOM service substrate;
- WIT-shaped interfaces as the selected direction for portable service
  contracts, with the Component Model as the target composition ABI through
  replaceable browser adapters and selectively granted WASI profiles;
- standard URL, Fetch, Streams, WebCrypto, Web App Manifest, Service Worker,
  Cache API, IndexedDB, OPFS and ECMA-402 `Intl` where their explicit delivery,
  durability, privacy and compatibility profile fits.

Signals are selected product direction even while the TC39 process continues;
the proposal/polyfill revision is an adapter seam, and Signals never cross
storage, Worker, capability, module or authority boundaries. Web Components
provide composition, not security. Document import maps do not govern Worker
dependency resolution and do not prove package integrity. Workers isolate
event loops and DOM access, not ambient network/storage authority. Wasm linear
memory does not define filesystem, network, identity, or signing capability.

### Conditional, emerging, and tooling lanes — not implicit Kernel authority

- **Forward/conditional Web profiles:** Navigation API/URLPattern, native
  popover/commands, modern CSS scoping/layout/color/overlay facilities,
  scheduler and storage-bucket adapters, View Transitions,
  File/Protocol/Share/Launch handlers and Window Controls Overlay for enhanced
  navigation and installed-OS integration; WebGPU for optional acceleration;
  Trusted Types together with CSP enforcement for origins/profiles that can
  deploy it.
- **Emerging:** WebMCP for page-tool adapters, WebNN for optional inference,
  and new browser-hosted agent/inference integration standards.
- **Foundational target through current tooling:** browsers execute Core Wasm
  today, while WIT/Component artifacts currently require exact generated glue
  such as a pinned `jco` representation. The adapter is replaceable tooling;
  WIT-shaped EFS semantics and deny-by-default capability routing are the
  durable direction. No generic `wasi:cli`/POSIX world is ambient authority.

The EFS agent/action contract remains an owned versioned schema over
capability-mediated RPC, with adapters to standards as they ship.

## Greenfield repository and tooling recommendation

No repository creation is authorized. When authorized, prefer one Web platform
workspace with separately buildable entrypoints rather than an OS monolith or
two unrelated clients.

Illustrative logical layout:

```text
apps/
  webclient/          # guest-critical entry plus explicit lazy Files-write chunks
  os/                 # added only with an authorized OS slice
packages/
  boot/
  route/
  reader/
  artifacts/
  app-entry-preparer/ # inert exact handoff/set validation; no installer
  files/
  actions/
  viewer-shell/
  system-chrome/      # later
  browser-cache/
  runtime-host/       # later
  os-sdk/             # later
tests/
  fixtures/
  conformance/
  browser/
experiments/          # disposable evidence, never product imports
```

Environment-neutral protocol/Reader/artifact/Files packages should have a
public package boundary suitable for Web, OS, and Drive consumption. Their
final repository placement should follow the EFS v2 SDK/repository design;
physical co-location during an experiment must not become an accidental API.

### Product and repository boundaries

| Boundary | Owns | Must not own |
|---|---|---|
| Protocol SDK | canonical IDs/codecs, Core ABI, validation, low-level Realm/index/proof calls, Principal verification primitives | Files paths, DOM/browser storage, Shell, wallet policy, product reducers |
| Shared Reader/artifact/Files modules | `ReadContext`, `Resolved<T>`, artifact verification/fallback, stable Files resolution/listing/revisions, generic action inputs | Web routes/chrome, native host aliases, catalog policy, app semantics |
| Web Client | static Boot Core, Minimal Viewer Shell, File Browser, browser cache/adapters, trusted write/install/permission chrome | Core truth, generic catalogs, native mount behavior, app-specific nouns |
| OS runtime SDK | capability ports, module lifecycle, action/tool interfaces, grants, session services, trusted chrome bridges | package discovery truth, Core/Files reimplementation, ambient signer/network |
| Apps/Presentations | domain reducers, UI, declared actions and runtime requests over shared services | installation authority, self-grants, hidden protocol/index semantics |
| Drive adapters | native process/daemon, handles, aliases, host error/metadata/locking projection | divergent Files identity/completeness semantics or client-owned cache truth |

The first four may begin in one workspace for iteration, but browser-neutral
SDK/Reader/Files packages need export maps and conformance tests that do not
import the Web Client. Native Drive work remains separately owned even if it
consumes the same packages.

James's repository direction is eventually to rename legacy repositories to
`*-v1` and reclaim `contracts`, `sdk`, `webclient`, and `drive` for active v2
work. No rename or repository creation is authorized. The migration must be
coordinated with active SDK work and should not happen until the package/API
boundaries and collision-safe transition plan are reviewed.

### Reversible tooling recommendation

This is a dated 2026-08-14 starting recommendation, not a dependency approval.
Exact versions are chosen and pinned only when repository creation is
authorized.

| Concern | Start with | Why / limit |
|---|---|---|
| Runtime/toolchain | current Active LTS Node pinned exactly | broad tooling support; Node is build/test infrastructure, never client runtime correctness |
| Workspace/package manager | [pnpm workspace](https://pnpm.io/workspaces) with one committed lockfile | simple multi-package graph and current supply-chain controls; do not add Nx/Turborepo until task-graph timing proves need |
| Static build | [Vite 8](https://vite.dev/blog/announcing-vite8) with relative `base`, explicit WebProfile targets, app/rescue/Worker entrypoints and capability-aligned splitting | current best initial static builder; output must pass clean static-host, IPFS, alternative-builder and hash-route tests; Vite owns no runtime/public contract |
| Language | strict TypeScript with erasable-syntax/verbatim-module discipline for shipped control/domain code; tiny plain-JS boot/config only when measured | emitted standards JavaScript is runtime; avoid TS runtime/module features and validate every URL, chain response, package, store, RPC, and cross-realm message |
| Reactive state | TC39 Signals API plus one exact compatible polyfill until native | selected future-JavaScript model; pure computed state and owned effects; only plain versioned data crosses durable/authority boundaries |
| UI boundary/renderer | autonomous Web Components; plain DOM for Boot/rescue/tiny elements; thin Lit inside nontrivial owned components when the fixed benchmark wins | standards-owned properties/events/slots/parts remain ABI; Lit reduces private rendering/lifecycle complexity but is replaceable and not automatically guest-critical |
| Controls/design language | EFS semantic tokens and native root shell; selectively imported, pinned/self-hosted Web Awesome Core behind adapters | reusable accessible-oriented controls without vendor ownership of Kernel, routes, stored config, critical icons or root layout; `<wa-page>` is an optional Session Shell/comparator |
| Format/basic lint | [Biome](https://biomejs.dev/) plus `tsc --noEmit` | one fast deterministic formatter/linter and type checker; add a narrow [type-aware typescript-eslint](https://typescript-eslint.io/getting-started/typed-linting/) pass only for rules Biome/TypeScript cannot express |
| Unit/conformance | [Vitest](https://vitest.dev/guide/) | fast TypeScript-compatible tests for codecs, reducers, policy, fixtures, and module contracts; browser behavior still needs real browsers |
| Browser/end-to-end | [Playwright](https://playwright.dev/docs/browsers) projects for Chromium, Firefox, and WebKit | one reproducible cross-engine harness; its patched WebKit is not branded Safari, so add real macOS Safari/iOS and Android/device runs |
| Documentation | checked-in Markdown for architecture/ADRs/how-to; TypeDoc only for exported public APIs | keeps the active spine reviewable without a docs framework or server; generated docs never replace semantics/conformance fixtures |

### Standards-first, no application framework

The product direction is no React/Vue/Svelte-style application framework and
no home-grown equivalent—not an absolutist ban on libraries. Signals provide
one real reactive graph. Custom elements provide the component boundary. The
hash URL provides the correctness router. EFS tokens plus native semantic CSS
own the design language. Lit may implement nontrivial elements and Web Awesome
Core may supply audited controls without entering any of those contracts.

The Boot Core/resolving frame and independent rescue baseline use native
HTML/CSS/DOM only. Compare direct Signals-to-DOM and thin Lit implementations
of the same Minimal Viewer custom-element interface before deciding whether Lit
enters that route's critical chunk. Compare the EFS native shell with current
Core/MIT `<wa-page>` before using Page as an optional Session Shell. Keep
properties/events, state inputs and domain services identical, then decide on
measured bytes, main-thread work, focus/accessibility, privacy/failure behavior,
security review burden and maintenance complexity.

Do not start with another router, global store, dependency-injection framework,
CSS-in-JS runtime, SSR/meta framework, Storybook requirement or opaque PWA
generator. Add a replaceable tool only when a fixed workload demonstrates a
gap and unrelated routes do not pay for it.

### Reproducibility and supply-chain floor

- Pin the Node and standalone package-manager release plus every direct and
  transitive dependency; use a frozen shared lockfile in CI and retain the
  exact dependency/build closure, not only registry coordinates.
- Configure current pnpm controls such as delayed new releases,
  `blockExoticSubdeps`, lockfile trust/integrity, strict dependency builds, and
  an explicit `allowBuilds` list, after verifying their exact names against the
  selected [pnpm settings version](https://pnpm.io/settings). Run no dependency
  lifecycle script merely because it is present.
- Prefer registry tarballs with ordinary provenance; require deliberate review
  for git URLs, local patches, native binaries, Wasm blobs, code generators,
  and packages with install scripts.
- Produce dependency/license inventories and an SBOM for release candidates;
  pin CI actions by immutable commit; scan secrets; review dependency and
  capability diffs; keep production credentials out of builds.
- Rebuild release artifacts in a clean environment, compare hashes or explain
  deterministic differences, sign/attest the exact output and source revision,
  and archive source/patches, all dependency tarballs, exact package-manager
  and build-tool/native artifacts (or reproducible source), lockfile, integrity
  map, licenses/SBOM and bootstrap instructions alongside it. Archive a
  `BuildPlatformDescriptor` naming architecture, OS/kernel compatibility,
  libc/userland, filesystem assumptions, locale, timezone and all relevant
  environment inputs. Retain either an immutable complete base image/VM/rootfs
  including every base layer or a reproducible source/bootstrap path for that
  environment; do not treat an unnamed host system as part of the closure.
- Run a cold air-gapped rebuild using only that retained closure—no
  pre-populated registry cache, Corepack assumption, mutable download or
  original service—from the retained environment on a fresh compatible host.
  No build step contacts an unlisted service or resolves a mutable “latest.”

### Static SPA and deployment floor

The Web Client is a static hash-routed build with relative assets and no
application server. Vite explicitly supports relative `base` values when the
deployment base is unknown, including content-addressed hosting. Hash routes
are the portable baseline; clean-path rewrites are a host-specific enhancement.

Deployment profiles are materially different:

The [IPFS gateway security
model](https://docs.ipfs.tech/concepts/ipfs-gateway/) is especially important:
path gateways share an origin, while subdomain gateways provide origin
isolation.

| Profile | Origin/storage consequence | Trust/header consequence |
|---|---|---|
| Ordinary static HTTPS or stable custom domain | stable origin can retain Cache, IndexedDB, OPFS, service-worker registration, and browser grants | initial document trusts DNS/TLS/host release process; operator may supply full security headers |
| IPFS CID-subdomain gateway | each release CID is a distinct isolated origin, so local stores, workers, grants, and service-worker identity do not carry to the next release | exact CID is immutable once independently selected; gateway/header behavior still needs measurement |
| DNSLink/custom-domain IPFS site | stable origin continuity is possible | DNSLink/domain becomes a mutable bootstrap pointer; loaded generation must still be pinned/verified and recovery must survive operator loss |
| IPFS path gateway | shared origin across unrelated content | unsafe for executing web applications; use only for passive retrieval/download, never as the OS/Web Client origin |
| Local loopback or independently retained rescue | origin and persistence depend on the launcher/profile | strongest independent byte pinning is possible, but browser restrictions and update ceremony differ |

The built directory must therefore execute unchanged through ordinary static
hosting, a CID-subdomain or appropriately configured DNSLink/custom-domain IPFS
profile, local loopback hosting, and a separately retained offline copy. A path
gateway may serve the same passive files but does not pass active-app hosting.

[`Worker()` entry scripts are
same-origin](https://developer.mozilla.org/en-US/docs/Web/API/Worker/Worker),
and document import maps do not resolve Worker graphs. Executable packages
loaded from a CID therefore need a
defined same-origin verified loader/bundle, a measured Blob-worker profile with
CSP caveats, or a separate confined iframe/runtime profile. CSP, Permissions
Policy, COOP/COEP, Trusted Types enforcement, and reporting also depend partly
on response headers; [meta CSP covers only a
subset](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP), so arbitrary gateways
cannot satisfy every hardening or runner profile.

Runtime chain/Realm/endpoint choices come from the typed link, built-in rescue
configuration, or explicit local settings—not build-time secrets or a hosted
configuration service. CSP and other headers vary across static gateways, so
the baseline must remain safe without assuming arbitrary response-header
control; stronger origin profiles may add headers with measured capability
labels.

The build carries standards-based install metadata from the first product
slice. A generation-safe Service Worker and offline shell are a first-class
stable-origin delivery profile once their corrupt/partial install,
old-client/new-worker skew, rollback and out-of-scope rescue fixtures pass.
The byte-conserved Network bootstrap and browser-managed, content-named Worker
bootstrap generations remain separate from the inert exact App release closure
and EFS-owned `LocalSelectionState`; neither automatic network delivery nor
Worker checking/activation can select an App or System generation. They never
participate in Realm/Files/artifact/action correctness: guest reads
and supported foreground writes still pass after worker removal. Browser caches
are disposable acceleration; exact retained resources, local journals and
private state have separate qualified completeness, versioned storage,
migration, export and recovery contracts. Exact CID releases are separate
origins and do not silently inherit install identity, stores or grants.

## Architecture falsifiers

Revisit this architecture if any of the following occurs:

- showing a linked file requires loading wallet, package, private-state, agent,
  or full-Shell code;
- the OS and guest client need different Realm/Files/artifact semantics;
- a module cannot be changed without reading or editing unrelated consumers;
- a link/catalog/EFS path can activate code or grant authority;
- opening a system-profile link performs Try, Adopt, Fork, closure fetch,
  resource attachment or Activate rather than inert bounded inspection;
- a shared profile carries effective grants, secrets, private state or agent
  mandates, or a fork/update inherits them;
- independently movable service-slot pointers can create a mixed system
  generation or rollback silently changes mutable data;
- a custom retrieval module is required to retrieve itself without a rescue
  bootstrap path;
- an agent needs a hidden action API different from the human UI path;
- third-party code can supply/control canonical authorization or reach the
  isolated high-risk confirmation surface, rather than merely imitate pixels;
- clearing cache changes identity or converts uncertainty into absence;
- safe fallback silently follows a new Release, widens network access, or
  changes Lens policy; or
- the critical path cannot meet its budgets because interfaces create serial
  discovery or RPC waterfalls.

## Open questions

- [ ] Name and version the smallest Reader Kernel interface after two
      independent Files/EAP or Files/Git consumers exercise it.
- [ ] Determine whether trusted in-process modules and confined out-of-process
      modules can share one service IDL without forcing all hot-path calls
      through serialization.
- [ ] Compare a tiny custom owned-resource/reconciliation kernel with a
      Cordis-style reference in disposable browser fixtures; selection needs
      measured bytes, main-thread work, reentrant teardown, dependency
      withdrawal, rollback failure and auditability rather than feature count.
- [ ] Measure document import maps, bundle-time splitting, and verified dynamic
      module loading against IPFS/static hosting before selecting a loader.
- [ ] Select and test the stable-origin, exact-CID, DNSLink, and independent
      rescue profiles without conflating origin continuity with immutable
      bootstrap trust.
- [ ] Define health evidence and atomic update-coupling groups for Boot Core,
      Reader Kernel, System Chrome, capability broker, signer, and storage.
- [ ] Test whether the inspectable EFS configuration-tree projection remains
      usable when canonical configuration is private, encrypted, versioned,
      and partly unavailable.
- [ ] Independently implement the canonical profile evaluator and run the
      Inspect/Try/Adopt/Fork/Activate, state-branch, activation-epoch and
      thousand-module fixtures in [[system-profiles-and-generations]].
- [ ] Select initial Core Wasm feature, WIT world, Component adapter and
      minimal WASI profiles only after browser/native semantic, budget,
      revocation and ambient-authority conformance.

## Pre-promotion checklist

- [ ] All `## Open questions` resolved or explicitly deferred.
- [ ] `**Target repos:**` and package ownership confirmed.
- [ ] `**Depends on:**` designs accepted or dependency risk explicitly
      acknowledged.
- [ ] No `<!-- AGENT-Q: -->` comments remain.
- [ ] Two independent module implementations pass one interface/conformance
      suite without authority or semantic drift.
- [ ] Guest/read, write promotion, app activation, module failure, rollback,
      privacy, accessibility, and agent traces are measured.
- [ ] At least one `#status/review` round receives another agent or human
      comment.
