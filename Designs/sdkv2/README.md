# EFS v2 SDKs — current design spine

**Status:** draft set — the v2 preview uses the SDK. Permanent protocol, SDK support and release commitments remain open.
**Target repos:** planning, sdk, contracts, client
**Depends on:** [[../efsv2/README]], [[../efsv2/system-constitution]], [[../efsv2/core-architecture-candidate]], [[../efsv2/layered-type-system-and-data-abi]], [[../web-client-os/README]], [[../web-client-os/type-data-abi-boundary-pressure]]
**Inputs:** the existing `sdk/` repository and older SDK designs as historical evidence only; exact K10/storage/Fable reconciliation snapshot `aae282df72f214d791963aeac1cf3c38d162c56e` documented in [[files-integration-pressure]]; Data Explorer's initial draft input was `08bb5f2906191f0d87624d9a6ecc6788a8b2754d`; its fuller design set is now reconciled on main at [[../data-explorer/README]]
**Last touched:** 2026-12-15

#status/draft #kind/design #repo/planning #repo/sdk #repo/contracts #repo/client #topic/efsv2 #topic/read-path #topic/onchain

## Read this on a phone

**December 15 · [[../../Reviews/2026-12-15-sdk-reconciliation|SDK after the Humanode preview]].**
Keep the TypeScript SDK, contracts-owned Solidity libraries and optional
Biomapper integration. The rebuilt TypeScript package matched the client's
copy. Two contract apps agreed with it locally after adding three missing
Solidity sources to the test compile. A third-party installer still needs
[the packaging fix](https://github.com/efs-project/sdk-v2/issues/68).

- **Smart contracts** need real consumer builds and
  [bounded folder paging](https://github.com/efs-project/contracts-v2/issues/32).
  Use a contract's Realm principal in an author list. A bare address selects
  a different identity.
- **App developers** can already read and publish arbitrary Records.
  [Issuer evidence at one block](https://github.com/efs-project/sdk-v2/issues/69)
  and [decision versus publication](https://github.com/efs-project/sdk-v2/issues/66)
  are separate gaps. Keep Testnet 5 Files and mainnet vote evidence distinct.
- **For the next review**, compare a second reader with the browser using
  only packed exports. Preserve raw data, masks, effective authors, partial
  pages and both chain observations. No new SDK owner answer is due.

Use [[../efsv2/efs-foundations|EFS foundations]], the
[[../efsv2/owner-rulings|dated rulings]] and the December review for today's
product. The setup and lab records below describe earlier milestones.

## Earlier design and experiment checkpoints

**October 1 — ergonomics reconciliation:** the
[[experiment-program#October 1 ergonomics delta acceptance matrix|delta-only acceptance matrix]]
separates existing coverage from missing diagnostic/recovery assertions. It
uses the qualified review packet at `440bb6197c897da5dac1bad9df31fc8233b7b5c3`,
not new test results. [[files-integration-pressure#October 1 recovery and diagnostic refinement|Recovery refinements]]
preserve attempt-local versus canonical facts, exact nonce/deadline/finality
evidence and no automatic resend. This is future public-API conformance work,
not additional S0 setup, a v1 repair or a new owner decision.

**September 26 — SDK repository planning:** [[repository-and-distribution-plan]]
was the SDK-specific input to Claude's initialization plan, with a
[[sdk-repository-planning-prompt|copyable developer assignment]]. It recommends
one repository with independently consumable TypeScript and Solidity artifacts,
shared vectors, and optional Node/native/CLI/MCP/HTTP adapters. It covers builds,
packed-consumer tests, publishing, compatibility and exact-release recovery.
It is a proposal for review, not repository creation or package publication.

For the original prototype sequence, see [[../efsv2/prototype-delivery-checklist]]
and the September 24–25 closeout.
The September 10 integration snapshot below remains historical. A reversible
upgradeable MVP and permanent protocol/conformance freeze have different gates;
the older freeze language must not block an explicitly authorized MVP.

**Verdict:** experiment with a hybrid SDK, not a production API.

- Offchain, keep exact raw evidence and qualified outcomes in a small runtime;
  generate Type-specific DTOs, codecs, validators, reference extractors,
  builders, docs, vectors, and compatibility reports.
- Onchain, generate small exact-Type `internal` Solidity libraries over narrow,
  versioned Core interfaces. Keep a bounded generic probe structural only.
- Do not require a deployed helper. Test one only as a stateless,
  direct-code/dependency/basis-pinned read optimization after inline code has a
  measured size or gas problem.
- Package names, Type bytes and IDs, View and QueryProfile grammar, limits,
  Core module topology, contract ABI, helper deployment, and release topology
  all wait for evidence and the normal owner freeze ceremony.

**Retained-snapshot integration truth:** the August C0 lab independently preserves five
serialized Core artifacts, including its literal fixture `ResultV0`, without
importing Core implementation code. That remains source-locked comparison
evidence, not the presumed universal SDK result API. The stronger September
direction is operation-specific read/page/byte/plan/submission/read-back result
families carrying one non-loss qualification and evidence contract.

At the exact retained snapshot, the pinned Files-screen prototype exercises
real guest File-metadata listing through a fixture-local reader and local upgradeable
contracts, but it does not import the SDK lab. It does not read File content or
complete browser write, canonical-effect recovery and reload-after-write. The
next SDK contribution is
a declaration-only Files adapter plus reusable conformance packet attached to
that one browser path—not a second runtime or demo. See
[[files-integration-pressure]] and the retained August fixture
[[exp-c0-mvp-packet]].

The durable idea is not “a TypeScript library.” It is a reproducible contract
between exact evidence and replaceable tools: historical bytes remain usable
after today’s npm packages, RPC providers, indexers, build systems, and EFS
maintainers disappear. No current v2 bytes are frozen; the design obligation is
that once the protocol is frozen, its evidence and independent implementation
path remain usable across the full 100-year / century horizon.

### App teams may safely design now

This means reversible interface design and pressure fixtures only. It does not
authorize product implementation, durable data, or a public dependency on the
candidate SDK.

1. Exact-Type-first boundaries with raw canonical evidence retained beside any
   decoded value.
2. Exhaustive read results that keep `UNKNOWN`, `PARTIAL`, `ABSENT_PROVEN`,
   `CONFLICT`, `INVALID`, `UNSUPPORTED`, byte availability, authority, basis,
   completeness, and currentness separate.
3. Explicit read capabilities, signers, submitters, payers, Realm admission,
   and policy inputs; no ambient wallet, indexer, Commons, or OS dependency.
4. Offline reconstruction from an exact retained closure and deterministic
   regeneration from pinned compiler inputs.
5. Generated application façades behind adapters, so experiments can change
   bytes and contract calls without changing every product component.
6. Separate accepted and observed Ethereum execution/RPC/account capability
   profiles, block-hash-qualified read bases, basis-aware signature-verification
   and account-authorization/submission receipts, and exact deployment
   manifests. These are candidate evidence contracts, not frozen public names
   or bytes.
7. Operation-specific results with a common non-loss qualification/evidence
   contract, claim-specific assurance checks, checked portable export/restore,
   and reconcile-before-retry after ambiguous submission.

The Web Client/OS and Data Explorer are now two distinct first-party product
consumers of that common seam. Web Client/OS owns the direct Files/shell path;
Data Explorer owns the independent general typed-data workspace and views; the
SDK owns the lossless semantic adapter beneath both, with consumer-specific
generated façades above it.

### App teams must wait for freeze

- Canonical Type, Record, Occurrence, Realm, Binding, Lens, Principal, View, or
  QueryProfile bytes and IDs.
- The exact signature and authorship model, index limits, page/completeness
  proofs, module ABI, deployment addresses, upgrade rules, or first Commons.
- Permanent generated package names, public exports, Solidity interfaces,
  helper addresses, exact supported chain/fork/provider/wallet/account matrix,
  media types, conformance claims, migration guarantees, or a promise that the
  current layered Type proposal will ship.

### Highest-leverage disposable work proposed after this review

1. **One integrated Files adapter:** attach declaration-only read/byte/action
   seams and parameterized conformance tests to the one Files path Fable will
   integrate, using the pinned Files-screen checkpoint as starting evidence;
   exercise verified open, lost-response restart/reconcile and a fresh
   independent consumer without copying the fixture reader into a second SDK.
2. **One compiler fixture:** compile one small Type and one additive revision
   to TypeScript, Solidity, docs, vectors, bounds, and a reproducibility
   manifest; compare two independent encoders and retain unknown raw bytes.
3. **One Solidity three-arm measurement:** compare generated inline code, a
   bounded structural reader, and a stateless helper against the same three
   workloads, including cold calls and adversarial inputs.
4. **One evidence/reconstruction harness:** inject missing pages, stale or
   dishonest indexers, tampered bytes, an unavailable publisher, and an
   unknown profile; prove none becomes absence or success and reconstruct with
   zero mutable network requests.

The three packets also carry the Ethereum standards corpus in
[[ethereum-standards-census]]: liar providers, pinned-read fork changes,
EOA/contract/counterfactual/delegated-account transitions, clear-signing
substitution, returndata bombs, history expiry, absent precompiles/opcodes, and
deterministic-deployment dependency drift.

Exact fixtures, gates, and stop conditions are in [[experiment-program]].

## Current recommendation

Keep the working package boundaries. The diagram below is the long-term
generation proposal. Today's SDK imports pinned contracts inputs and exposes
curated operations. A general Type compiler and a new deployed SDK helper
would each need independent evidence.

```mermaid
flowchart TB
    CLOSURE["Exact retained Type and protocol closure"]
    COMPILER["Deterministic Type compiler"]
    TS["Generated TypeScript facade<br/>DTO + codec + validator + docs + vectors"]
    SOL["Generated Solidity leaf<br/>internal exact codec + bounded validator"]
    RUNTIME["Small offchain evidence runtime<br/>raw bytes + outcomes + reconstruction"]
    CORE["Narrow versioned Core interfaces<br/>candidate; not frozen"]
    PROBE["Bounded generic onchain probe<br/>structure/status only"]
    HELPER["Optional stateless helper<br/>measured optimization only"]

    CLOSURE --> COMPILER
    COMPILER --> TS
    COMPILER --> SOL
    TS --> RUNTIME
    RUNTIME --> CORE
    SOL --> CORE
    SOL --> PROBE
    SOL -. only after a measured win .-> HELPER
    HELPER --> CORE
```

This is architecture arm C in [[architecture-candidate]]. It combines the
safe parts of generated bindings with the raw-preserving behavior required for
unknown Types, future runtimes, evidence forwarding, and clean-room recovery.
Its common semantic adapter serves both the direct Web Client/OS Files shell
and the independent Data Explorer product without forcing either product's DTO
or navigation model onto the other.

## Authority map

| Standing | SDK consequence |
|---|---|
| **Owner-ratified** | EFS v2 is greenfield; Core is standalone in a qualifying Realm; Commons is optional; contract-readable bounded Lenses, declared automatic indexes, full state-readable Records, a direct guest File Browser, and cross-platform read-only mounts are required outcomes. |
| **Owner-directed product baseline** | The guest path does not wait on wallet, profile, Commons, hosted indexer, or OS boot. The Web Client uses one `PrincipalId` product surface and targets a 64-Principal Lens if measurement supports it. This does not freeze the Core authority mechanism. |
| **Instantiated product coordination input** | Data Explorer is an independent general-purpose typed-data product, not a File Browser panel. The initial input at `08bb5f2906191f0d87624d9a6ecc6788a8b2754d` is historical; [[../data-explorer/README]] now routes the reconciled main-visible corpus. It remains `#status/draft` and does not freeze SDK or protocol mechanisms. |
| **Current candidate** | Realm, TypeSchema/TypeRevision, Record, Envelope/Context, Occurrence, admission, Binding, ResolutionPlan, layered Types, Views, QueryProfiles, exact-Type generated adapters, and accepted-versus-observed execution/RPC/account/signature/deployment profiles are comparison vocabulary and experiment inputs. |
| **Historical evidence** | The current `sdk/` monorepo, its viem seam, source injection, profile stamps, typed errors, compile-in Solidity choice, and EAS integration can inform experiments. Its EAS identities, attester defaults, write graph, and package/API shape do not carry into v2. |
| **Unknown / owner-frozen later** | Exact bytes, IDs, codecs, limits, authority model, validator grades, indexes, contract split, deployment and upgrade form, helper policy, package topology, compatibility promise, migration promise, and release scope. |

Source precedence is the one in [[../efsv2/system-constitution]]: dated owner
rulings first, then promoted specifications and ADRs, then current draft
constitution/candidates, then older evidence. This set cannot override Core.

## Documents in this set

| Document | Owns |
|---|---|
| `README.md` | Phone checkpoint, authority map, current recommendation, and routing |
| [[../../Reviews/2026-12-15-sdk-reconciliation]] | Reviewed artifacts, Solidity and TypeScript checks, Humanode semantics, issue handoff and owner watch list |
| [[repository-and-distribution-plan]] | Original SDK repo proposal for independent TS/Solidity/native-agent consumption, build/generation, artifacts, MCP/OpenAPI, publishing and staged acceptance |
| [[sdk-repository-planning-prompt]] | Copyable assignment for Claude's concrete initialization plan and SDK PM review |
| [[research-precedents]] | Official-source SDK, schema, codegen, Ethereum, and negotiation precedents; evidence only |
| [[ethereum-standards-census]] | Exact dated EIP/ERC registry snapshot, integration classifications, requirements, falsifiers, exit paths, and cross-PM routing |
| [[developer-journeys]] | Exact developer flows and their non-loss invariants |
| [[architecture-candidate]] | Three arms, recommended experiment, generation/runtime/onchain split, logical modules, topology candidates, compatibility, result model, and security invariants |
| [[sdk-pm-charter]] | Durable SDK PM mandate, ownership boundaries, coordination contracts, and release discipline |
| [[experiment-program]] | Adversarial matrix, proposed measurement tripwires, kill criteria, and production stop conditions |
| [[exp-c0-mvp-packet]] | Retained August source-locked shared-envelope comparison fixture and clean-room preservation evidence; not the presumed production result API |
| [[files-integration-pressure]] | Exact K10/storage/Fable disposition, operation-specific assurance seam, restart/retry contract, and smallest integrated Files handoff |
| [[mvp-interface]] | Retained September five-seam MVP-C0 consumer contract; reconciled alongside, not in place of, the newer integration-pressure direction |
| [[web-client-os-boundary-pressure]] | Web Client/OS direct Files/shell, independent Data Explorer, confined-app consumption, their common semantic adapter, and runtime-neutral CapabilityRPC assessment |
| [[owner-rulings]] | Dated founder mandate and retained authority boundaries |
| [[owner-decision-inbox]] | Evidence-gated choices; nothing needs an immediate founder answer |

## Hard boundaries

- Friendly APIs may simplify syntax, never evidence. A decoded DTO is a view
  over retained bytes, not their replacement.
- An indexer, cache, GraphQL response, generated package, catalog, registry,
  EAS schema, ERC-165 answer, helper address, or npm version is never Core
  truth or proof of completeness.
- Protocol/profile versions, Type revision, generator version, runtime package
  version, contract code identity, Realm, and observation basis are different
  clocks and remain separately named.
- Durable reads do not resolve `latest` silently. State-changing paths fail
  closed on unknown required capabilities, mismatched bytes, incomplete basis,
  or unsupported versions.
- No generic onchain schema VM, arbitrary validator callback, `delegatecall`
  extension, global mutable codec registry, or proxy helper is in the
  recommended experimental lane.
- An EIP/ERC's `Final` status, a provider's `eth_config`, wallet capability,
  interface answer, registry entry, address, code presence, receipt, or
  successful call never proves chain support or EFS truth on its own.
- No implementation may present this draft's illustrative names or result
  shapes as an adopted EFS API.

## Current phase

SDK design and review now follow the [[../../Reviews/2026-12-15-sdk-reconciliation|three-repo checkpoint]]
and the [[../../AGENTS#EFS v2 coordination|current coordination split]].
Use the linked repository issues for delivery status. The original lab
records remain useful for independent reconstruction.

### Historical lab phase

At the retained snapshot, the research spine has two bounded preservation
checks plus one real browser-to-fixture-reader-to-local-contract guest-read
checkpoint: the six-case semantic fixture, the clean-room consumer of five
exact serialized Core artifacts, and guest metadata listing through that
fixture reader and contracts. The browser checkpoint is separate from the SDK lab; these are not
one integrated SDK path, and no claim is made about Fable's changing worktree.
None publishes a package, compiles a production leaf, deploys a durable helper,
promotes a design, or adopts protocol choices.

The nearest gate is one declaration-and-conformance packet for that retained
Files browser adapter path: list, verified bytes, plan/submit/reconcile and
independently qualified effect read-back, including checked serialization
boundaries and whole-journey
measurements. In parallel, the unpublished compiler and Solidity experiments
may proceed against retained fixtures. Arbitrary fixture caps and component gas
results are measurements, not product or protocol limits.
