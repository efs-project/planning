# Everything.dev — module composition lessons for EFS

**Status:** done — source review and recommendations; no framework adoption or implementation
**Reviewed:** 2026-12-09
**Owner:** @web-client-os-pm
**Feeds:** [[Designs/web-client-os/architecture-and-modules]], [[Designs/web-client-os/system-profiles-and-generations]], [[Designs/open-web-app-store/architecture]]

#status/done #kind/research #repo/planning #repo/client #repo/sdk #topic/app-model #topic/cypherpunk-os

## Scope and evidence

James asked what EFS can learn from Everything.dev, then explicitly focused
the review on modularity and composability rather than client views. The
question is whether independent modules can declare interfaces and dependencies,
compose, and be replaced without rewriting workflow logic or migrating shared
data. The fixture below supersedes the earlier chat's folder-view experiment.

Source inspection only: no upstream dependencies installed, third-party code
executed, or conference/product build changed. Proposed tests have not run.

| Input | Pinned basis |
|---|---|
| Everything.dev | [`everything-project/everything-dev` at `f2d58245291d8588e26cb1aa6aafba9a120ea88f`](https://github.com/everything-project/everything-dev/tree/f2d58245291d8588e26cb1aa6aafba9a120ea88f); the supplied `nearbuilders/everything-dev` URL redirects here |
| EFS client implementation | [`client-v2` at `ced521f6d50ee1ee41b3f1faed1473e5c416c86f`](https://github.com/efs-project/client-v2/tree/ced521f6d50ee1ee41b3f1faed1473e5c416c86f); read the Git tree, because the local checkout was behind |
| Planning | `34338360004543175b8ceeea3ff07d0b19e95629` before this note; prior [[Reviews/2026-08-26-module-plugin-systems-pressure/README|Cordis and mature plugin-system review]] remains complementary evidence |

This is a dated source-level comparison, not a runtime conformance or security
audit. Older spine statements about absent repositories/implementation are
historical; current delivery and authorization belong to owner rulings and the
owning repositories. This review does not revalidate every older design claim.

## What actually composes

Everything is a server-backed application runtime with independently built
plugins. Its useful unit is a published contract plus implementation,
configuration, dependencies and lifecycle. It is more than UI customization.

| Mechanism inspected | EFS lesson | Limit to preserve |
|---|---|---|
| Plugin contract generates published type declarations and a contract hash [S1] | Publish an independently obtainable interface; generate consumer bindings rather than copying implementation types. | A type hash identifies a declaration, not behavioral conformance or authority. |
| `requires` names slots; the resolver rejects unknown names and cycles and sorts initialization deterministically [S2] | Begin with explicit bindings and a small dependency graph. Explain missing/conflicting requirements before execution. | This resolver wires named slots, not arbitrary providers discovered by abstract interface/version matching. |
| Host supplies dependency clients to each module [S3] | Depend on interfaces; choose providers in configuration. No implementation imports in workflow logic. | The root API implicitly receives all plugin dependencies when its list is empty/omitted. Do not copy that widening into an untrusted-module contract. |
| API-only attachments use typed RPC without loading remote implementation code [S4] | Keep the service contract usable across local and remote execution locations. | Raw-router consumers cannot transparently switch to a call-only provider. Remote behavior, availability and latency remain external dependencies. |
| Critical shared libraries have exact singleton versions [S5] | Diagnose ABI/runtime mismatch loudly and pin a coherent realization. | Sharing Effect/oRPC object identity ties modules to that runtime. Do not make those libraries the EFS public module ABI. |
| Child configuration declares its plugin usage rather than inheriting every parent plugin [S6] | Availability in a parent/catalog must not silently become composition, activation or authority. | Public configuration must remain inert; authoring conveniences are not runtime grants. |
| Scoped initialization and finalizers own plugin resources [S7] | Make setup, teardown and observed failure inspectable parts of the module contract. | Cooperative cleanup is not hostile-code termination or rollback of an already dispatched action. |
| Lockfile and composition reports compare frozen and serving selections [S8] | Expose desired, resolved, accepted and observed graphs separately, with reasons for drift. | Artifact pins do not freeze database state or a remote service's behavior. |
| Plugin-private databases are accessed across modules through APIs [S9] | Keep storage ownership behind interfaces; avoid dependencies on another module's internal tables. | Replacement is migration-free only if shared data semantics and state attachment remain compatible. |

One concrete non-UI path exists in upstream code: `registry` declares an
`auth` requirement in [the runtime config][S10], receives `plugins.auth`, then
calls its `nearRelay` API in [the registry implementation][S11]. This is real
dependency injection, not just a diagram or landing-page promise.

## What EFS should carry forward

The current [[Designs/web-client-os/architecture-and-modules#Spatiotemporal composition and owned-resource law|four service identities]] remain useful:
**contract**, **configurable slot**, **exact provider binding**, and **live
consumer lease**. Everything gives implementation evidence for keeping the
authoring experience simple while making that wiring visible.

1. **Contract-first modules.** Name inputs, outputs, errors, cancellation,
   subscriptions, time/basis semantics and externally observable effects.
   Keep interface compatibility separate from package version, exact bytes,
   runtime compatibility and state-schema compatibility. Initially require an
   exact supported interface/profile and shared conformance fixtures; do not
   build a speculative general compatibility solver.
2. **Explicit composition.** A finite recipe binds required slots to exact
   providers. The resolver records its choices and missing requirements;
   the host injects only the approved service handles. Start with required
   acyclic dependencies; add optional/live/multiple-provider edges when an
   actual consumer needs them. The richer edge vocabulary stays a roadmap.
3. **Stable shared data, replaceable computation.** Keep durable Principal,
   election, ballot and evidence identities independent of module IDs. An
   implementation can own private caches; replacing it must not redefine
   shared records. Stateful replacements still need an explicit attachment,
   compatible schema or migration. A different interpretation/policy is a
   semantic change, even if the JSON shape stays the same.
4. **Transport-independent contracts, honest transport differences.** A
   semantic contract can have trusted in-process, MessagePort/Wasm or remote
   adapters. Do not export library router/context objects across the public
   boundary. Remote verification/trust policy, timeouts, cancellation and
   idempotency must remain explicit rather than pretending RPC is a local call.
5. **Discovery is replaceable input.** Preserve the App Store's inert
   `PackageHandoff` and exact `ResolvedPackageSet`. Registry ordering or URLs
   cannot change an accepted graph. Discovery, binding, local grants and
   activation are separate operations; unchanged artifacts do not silently
   inherit another provider's grants.
6. **Cheap inspection and lazy activation.** Explain the graph from inert
   metadata without executing modules. Prepare the required closure, then
   activate only the workflow's necessary modules. Direct guest reads must
   remain independent of catalogs and the general composition manager.

The current client already injects host services through its
[first-party app boundary][E1], but that file explicitly says it is not a
plugin framework or service locator. This review does not claim that the
general module graph, confinement, or replaceable-provider lifecycle ships.

## Authority, portability and disappearance

Everything's loaded server plugins share a trusted process. The host can
[supply the platform root secret to every plugin][S12]. Schema-private
databases and injected clients are organizational boundaries, not malicious
code isolation. EFS should borrow the composition model while retaining its
own runner/grant/lease boundaries; neither an interface nor a dependency edge
confers signing, network, storage or public-write permission.

Independently hosted Everything runtimes are documented, but the default
[registry client][S13] uses fixed FastKV HTTP endpoints. A namespace override
does not replace that transport or prove chain inclusion. Its
[lockfile application][S14] stamps pins onto an already resolved config; it
does not reconstruct missing slots. A [retained boot snapshot][S15] can help
on registry failure, but is not proof of complete artifact/data retention.

For EFS, distinguish these substitutions:

| Change | Should stay unchanged | Must change or be checked |
|---|---|---|
| Mirror supplies identical bytes | Exact package/closure identity and interface | Locator evidence and successful verification |
| Conforming provider replaces another | Workflow binary, interface semantics and shared record identities | Exact provider binding/generation; conformance, grants and state compatibility |
| Registry/catalog replaced | Already selected exact package set and running workflow | Discovery source/evidence; no silent new release or publisher selection |
| Runtime moves to another host/origin | Retained packages, portable configuration and accessible shared data | Runtime compatibility; local secrets, grants and private-state attachment established separately |
| Remote service disappears | Inspectable contract and recorded results | Calls fail honestly until a compatible service and necessary state are available |

Survival after the original team/host/registry disappears requires retained
artifacts, a supported runtime, reconstructible configuration and available
data. A hash, source repository or chain-published configuration alone supplies
none of the missing bytes or service state. Code rollback never erases votes
or other externally observed effects.

## Proposed post-HumanodeCon experiment: one workflow, replaceable services

Disposable fixture only, not implementation authorization or a permanent ABI.
Use independently bundled, known fixture implementations; this experiment
tests composition and substitution, not arbitrary hostile-code confinement.

| Module contract (illustrative name) | Role |
|---|---|
| `Identity/1` | Verify supplied evidence into a Principal and authorization basis; never return a raw signer. |
| `Eligibility/1` | Evaluate an exact policy and evidence basis into SATISFIED / NOT_SATISFIED / UNKNOWN with reasons. |
| `Voting/1` | Prepare a ballot/action plan against one election, identity and policy; preserve idempotency and receipt identity. |

Compose one workflow from these interfaces. Supply two independently written
eligibility implementations, an explicit slot map, two module-discovery
sources and retained artifact copies on two hosts. Shared data uses one stable
fixture schema, not a new Core noun. Authorization/submission stays with the
trusted host; the actual voting protocol must enforce its rules, not accept
an arbitrary client module's eligibility assertion as authority.

Pass/fail conditions:

- A → B → A changes the provider binding without rebuilding the workflow or
  migrating shared identity/election/ballot/evidence data.
- Both providers pass identical policy, missing-evidence and stale-basis
  fixtures. A provider changing policy semantics is not a compatible swap.
- Missing dependencies, unsupported interface versions and cycles fail before
  activation. Shuffling descriptor order does not change resolution.
- A second host can reconstruct the retained exact graph while the original
  registry and artifact host are blocked. Replacing discovery alone leaves
  the selected Set identity unchanged; corruption fails verification.
- Mid-operation replacement explicitly drains or cancels old calls; no mixed
  generations, late authority recovery or duplicate ballot dispatch occurs.
- Composition/discovery does not grant capabilities or perform a public write.
  A provider asking for broader authority cannot inherit the old grant.

Use this to settle the minimum contract/adapter boundary before committing to
Cordis, Module Federation, Effect/oRPC, an IDL or a generalized plugin solver.
No Core change or mandatory backend follows from this review.

## Pinned source pointers

[S1]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/packages/every-plugin/src/build/rspack/plugin.ts
[S2]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/packages/everything-dev/src/services/registry/dag.ts
[S3]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/host/src/services/plugins.ts#L883-L942
[S4]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/host/src/services/rpc-plugin.ts
[S5]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/packages/every-plugin/src/shared-deps-spec.ts
[S6]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/docs/adr/0057-plugin-composition-policy.md
[S7]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/packages/every-plugin/src/runtime/services/plugin-lifecycle.service.ts
[S8]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/packages/everything-dev/src/services/compose/report.ts
[S9]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/docs/book/07-data.md
[S10]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/bos.app.ts#L131-L135
[S11]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/plugins/registry/src/index.ts#L40-L74
[S12]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/host/src/services/plugins.ts#L174-L215
[S13]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/packages/everything-dev/src/services/registry/client.ts
[S14]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/packages/everything-dev/src/services/lockfile/boot.ts
[S15]: https://github.com/everything-project/everything-dev/blob/f2d58245291d8588e26cb1aa6aafba9a120ea88f/packages/everything-dev/src/services/start/snapshot-source.ts
[E1]: https://github.com/efs-project/client-v2/blob/ced521f6d50ee1ee41b3f1faed1473e5c416c86f/apps/web/src/shell/apps.ts
