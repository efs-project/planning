# Browsable resources on the shared EFS Topic graph

**Status:** review — proposed architecture; no protocol identity, URI grammar or deployment gate adopted
**Target repos:** planning, contracts, sdk, client
**Depends on:** [[system-constitution]], [[owner-rulings]]; existing typed publications, bindings and qualified readers
**Supersedes:** —; reconciles earlier Files assumptions without replacing their entire design
**Reviewers:** Codex graph-architecture, platform-use-case, security/cost and independent builder-check agents (2026-12-10); corrections recorded in the linked review
**Last touched:** 2026-12-30 — cross-app discussion review case

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2 #topic/app-model #topic/content #topic/read-path

## Read this first

**EFS is a shared, attributed graph with a native filesystem capability. The File Browser is one useful interface to both.**

James's Dec 10 direction is guarantee B for now, plus properties, with C kept possible. Contracts are first-class users, not clients of a browser implementation. The [[system-constitution#Native filesystem and property floor — December draft|draft native floor]] includes bounded native-content consumption and awaits the PM's on-chain use-case matrix before final wording. This does not make a File wrapper compulsory for every app or move arbitrary archive interpreters into Core.

A Topic such as `/games/doom` is a common place to discover releases, maps, reviews, source code, collections and discussion. An arcade, research tool, social app, contract and file browser can use the same data without one app owning the place or everyone re-entering it into separate databases.

A resource can expose several operations: read its bytes, inspect typed fields, browse parts, follow relationships, or request an explicitly authorized action. A ZIP's parts, dataset's rows and contract's current values need not be individually published just to make them accessible.

The central rule: **going to a shared place, following an authored entry, and looking inside a resource are different operations—even when their labels match.** Keep that distinction in machine interfaces and links; make ordinary navigation pleasant above it.

Recommended direction: **typed, composable traversal with optional materialization**, not a universal file/folder record or a new execution engine in Core. Web/URI is primary. Linux, macOS and Windows expose documented projections, not the other way around.

## Problem

The folder discussion exposes two questions: whether an authored file competes with a shared subplace for a name, and whether a resource can expose browseable structure. Conflating them either lets a publisher suppress a common discovery point or lets an unrelated public contribution impersonate part of somebody else's document.

The opportunity extends beyond archives. Common identity, attribution and typed relations can let applications share reusable knowledge and functionality. The danger is freezing a filesystem-shaped kernel, ambiguous links, or a mandatory interpreter platform more expensive and less durable than its data.

### Intent and authority

- **Direct task brief, 2026-12-10:** James requested this draft and expert review; reaffirmed named graph nodes as ownerless Schelling points, all-app utility, web/URI primacy, and adapter workarounds for host filesystems. This authorizes design, not every mechanism below.
- **Established direction:** [[owner-rulings]] and [[../../MANIFESTO]] preserve a shared place without a universal ruler, attributed contributions, reader-selected presentation and an extensible Web OS. Existing identity and contract validation requirements remain.
- **Out of scope:** implementing parsers/plugins, changing Core storage, naming permanent Types, reserving URI characters, adding dependencies or making Humanode deployment wait for ZIP support.
- **Anti-goals:** a file owner controlling a shared Topic; incompatible app-specific traversal; the first registrant defining global meaning; a transaction per derived child; wallet prompts for browsing; trusting executable content merely because it has a hash.

## Proposal

### 1. Reconcile with current sources

Initial planning basis: `b058ab3` on `main`, fetched and inspected 2026-12-10. Architecture review inspected contracts-v2 tracked `origin/main` at `cb35766af52749149d5d4ad1a84578f5decdc3f0`; planning records the subsequent upgrade map at `a288ce6`. These are design inputs, not deployment evidence.

| Source | Retain | Do not inherit accidentally |
|---|---|---|
| [[owner-rulings]], Dec 8 | Shared places; authored entries; many app Views; Lens-controlled content; separate trusted settings cascade | A path granting authority, or an archive member becoming a settings ancestor |
| [[owner-rulings]], Dec 10; [[../../Decisions]], Dec 10 | One chain-free root; files, marks and settings there, no root tags; no reserved top-level names; tags at a path count as data. PM subsequently selected `child-mark` for the reopened purpose word. | Reopening these through the earlier T/A2/M comparison, or treating the earlier working `subfolder` spelling as permanent |
| [Folder-mark spec at the reviewed revision](https://github.com/efs-project/contracts-v2/blob/cb35766af52749149d5d4ad1a84578f5decdc3f0/docs/design/folder-marks.md) | Separate marks; PINNED bit 0; preserve unknown bits; raw author heads for CAS; parent/role/target checks; qualified pages | Earlier always-zero recommendation; claims that proposed laws/all-authors indexes already shipped |
| [[hierarchical-files-and-folders]] | Pinned reads, explicit mutations, qualified results, reversible mount projection | Its exclusive File/Directory object model as the limit of every resource or a replacement for December places |
| [[mountable-filesystem-semantics]] | Useful read-only mounts on three hosts; graph-to-tree adapters | POSIX as native EFS, or universal writable mounts |
| [[layered-type-system-and-data-abi]] | Bounded structural Data Views separate from computation; explicit projection provenance | Adopting old layered Type ids or conflating an app View with a Data View |
| [[../../Reviews/2026-09-12-efs21-live-contract-files]] | Existing contract state without duplicate writes; bounded reads and explicit snapshots | Every live result being immutable, authored, chain-proven or historically available |

The folder spec describes a remaining concurrent-save/cascade visibility race. This proposal does not repair it. Marks are visibility statements, not a universal inventory of graph data. Existing index and concurrency work remains separately owned.

### 2. Approaches

| Approach | Benefit | Tradeoff |
|---|---|---|
| Filesystem-first: every location is a file or directory | Familiar APIs and mounts | Too narrow for shared Topics, typed records and social relations. Archive mounts remain possible, but filesystem categories dominate. |
| Flatten every accessible part into public Topics | Uniform-looking paths and indexing | Confuses public attachments with contained data, creates stale copies, costs writes just to browse. Useful only as explicit derived publication. |
| **Graph-first, typed traversal; optional materialization** | Shared discovery plus resource inspection, without per-child writes | Requires explicit traversal kinds, provenance and qualified results. **Recommended draft.** |

This develops the requested direction, not an assertion that final identities/interfaces are approved.

### 3. Small conceptual model—not new Core kinds

| Concept | Meaning | Not equivalent to |
|---|---|---|
| Topic / place | Common meeting point under a canonical naming profile | Owner, authoritative answer or identical contents on every chain |
| Attributed relation | Published placement, tag, property, membership, review or other typed connection | Global truth or target-author endorsement |
| Resource | Umbrella for exact record, bytes, selected authored object, collection or live provider | Compulsory universal record Type |
| Representation | Original bytes, typed value, preview, table or another content form | Necessarily a publication or lossless encoding |
| Interpretation profile | Versioned rules for selecting/presenting parts | Permission to execute an implementation or mutate the source |
| Derived member | Part selected relative to an input and interpretation | Registered Topic or independently authored publication |
| App View / Lens | Presentation/query choices / reader's author-selection policy | Type compatibility, parser semantics or write authority |

Persist only what needs persistence, using ordinary exact Types and existing graph primitives. No new kernel noun is demonstrated necessary.

### 4. Schelling points without one imposed worldview

Compatible apps rendezvous at the same canonical Topic. They attach interoperable records/relations there rather than create a private copy of the concept just to display it.

Permissionless here means no Topic owner's consent is needed to refer to or contribute at that place. Each publication still obeys its Realm's principal, Type, target and purpose rules. Admission is neither endorsement nor guaranteed visibility.

- `/games/doom` can have gallery, playable catalog, timeline, discussion and dependency views. They consume different relations at one place, not necessarily one winning value.
- Type-specific apps query exact Types and known purposes. A general explorer can reveal unfamiliar Types as data without executing them.
- Names do not settle ambiguity. Different senses, translations, alternate paths and equivalence claims remain distinguishable and attributed. Do not silently merge identities or authorization domains.
- Structural ancestry is not semantic entailment: a record under `/science` is not thereby scientific. Alias/`SAME` claims do not automatically rewrite ids, ancestry or settings scope.
- Naming profiles state normalization, case and version rules. Preserve existing ids; a changed normalization algorithm needs explicit successor/mapping, not new hashes under the old profile.
- A chain-free Topic id is a common address, not a synchronized global database. Reads declare finite Realms/sources, cuts and policy. A failed chain is a missing part, not an empty world.
- Direct known-topic reads and exact links need no canonical discovery server. Rich global search/ranking can use replaceable services with stated coverage.

Discover at the common place; cite an exact work or part when reproducibility matters. Both are important.

### 5. Three traversal operations

1. **Open place:** enumerate selected relation sets under a Lens/query and basis. Structural subplaces, visible folder marks, named entries, tags and properties remain distinct.
2. **Follow entry:** resolve an attributed binding and target. Return placement author/revision separately from target provenance. Following latest and citing an already selected revision are different requests.
3. **Inspect resource:** choose a supported interpretation of an exact source, then inspect fields, enumerate members or select one. This creates no Topic, placement, pin, publication or wallet prompt.

Example: inspect a game ZIP, download it, then attach a reference to one contained image at `/games/doom/art`. Only the last act is a new attributed contribution. Its author does not become the archive/image author.

**Shared `/release.zip/ui.js` is not automatically `ui.js` inside a file named `release.zip`.** One is public graph navigation; the other is member selection. A configured mount can provide a pretty shorthand, but machine targets and exact copied links retain the difference. An unavailable archive/member never falls back to a matching public path.

Files and shared subplaces can coexist. A client may group them into a location with Content and Browse actions or show clearly labelled separate rows. It must not merge exact file names and folded Topic words merely because they look alike. App-owned collections may enforce stricter per-name uniqueness without imposing it on shared places.

### 6. Structured references before URI punctuation

Conceptual variants, **not a serialized ABI**:

- **Place:** naming profile + Topic identity; optional requested presentation and explicit source scope.
- **Following entry:** place + exact entry key + selection policy. Sender-suggested Lens remains a suggestion, not installed trust.
- **Exact resource:** stable source revision/content commitment and necessary representation information.
- **Member:** exact source + interpretation profile/version + typed selector + result-affecting configuration. Nested interpretation records an explicit finite chain of steps.
- **Live/query:** provider/query definition + declared universe and evaluation policy. Observed results additionally record basis vector and dependencies.

Never mint a permanent id from a display breadcrumb. For reproducible selection, pin interoperable semantics. Keep implementation artifact/dependencies as execution evidence; make them semantic inputs when a custom implementation has no independent specification. Two conforming ZIP implementations should not give ordinary members different identities just because their binaries differ. Retained derived output has its own content commitment.

Selectors may be archive member ids, JSON Pointer, stable dataset keys, media time ranges, graph edge ids or contract fields. Duplicate archive names require disambiguation or an ambiguity result. Array positions are stable only within pinned input. Rendered paragraphs are not raw document-package parts.

Readable routes must round-trip to typed targets. [[links-names-and-reference-profiles]] now proposes explicit place/entry routes, three carrier mappings and a versioned member-reference extension. It remains a reviewed proposal, not adopted URI bytes. No shared `_efs_browse_file` reservation is selected. Existing links keep their meaning; interpretation is explicit and opt-in. The first cross-app member-link encoding must be versioned before others depend on it.

Pure interpretation declares all data dependencies and has no unrecorded time, locale, randomness or network input. A changing ranked feed, OCR service or live getter plus an index is not an exact member: offer a policy-scoped following link, or cite a retained observation with its inputs, result commitment and evidence. A block number alone is insufficient for caller-sensitive contract results.

### 7. Shared operation/result contract

Proposed semantics, **not final method names or new enums**:

| Operation | Constraint |
|---|---|
| Describe | Supported operations/representations, provenance, provider mode and limits; support is not permission |
| Read / range read | Typed value or bytes with integrity, availability and basis; an HTTP range alone does not authenticate against a whole-file hash |
| List relations / members | Typed targets, provenance, deterministic order, declared universe, continuation and coverage |
| Resolve member | Agrees with list under the same source/profile/basis; no fallback to another traversal kind |
| Prepare action | Optional explicit plan with actor, target, preconditions, effects and costs; does not submit |

Return qualified objects, not arrays with optional disclaimers. Preserve existing separate dimensions: outcome, byte integrity/availability, authorship/admission evidence, coverage, basis/freshness and cost. A successful result can still be partial or supported only by a named service assertion.

Verified candidates are not necessarily selected winners. If Alice outranks Bob but Alice's head is unavailable, a reader may show Bob's verified contribution as Bob's, never as the resolved value. Fall through only when the policy permits it and the higher-priority state is conclusively settled (for example proven absent or released), not on UNKNOWN, provider failure or an unsupported interpretation. Apply the same stop rule to unavailable trusted settings; see [[lens-read-gotchas]].

`COMPLETE` means complete for a named finite scope: this exact archive, these authors' covered binding lists, or these chains at these cuts. Never everything anyone knows about a Topic. Inclusion proof is not keyspace completeness. A short/empty page, budget stop or service end marker alone cannot establish exhaustion.

Continuation binds source revision, chain/Realm where relevant, Lens/query, interpretation/config, ordering and mode. Continue an old basis or explicitly restart after changes; never splice generations into one complete answer. Caches carry those qualifications and private access partition. Candidate counts, valid rows, visible rows and total matches differ.

### 8. Interpretation and provider modes

| Mode | Examples | Honest claim |
|---|---|---|
| Deterministic local | Archive parts, typed fields, media selectors | Reproducible from verified inputs and fixed semantics; not automatically consensus-validated or independently authored |
| Live contract | Game stats, registry values, pool state | Qualified observation of a named source at block/call state; not a permanent EFS revision |
| Query/composed | Tag collection, cross-chain catalog, graph traversal | Results within explicit scope/basis/coverage, not a simultaneous global snapshot |
| External/heuristic | Ranking, OCR, generated summary | Named provider/publisher result with declared evidence, not source-author meaning |

Prefer pure local inspection first. Fetching and interpreting are separate; unknown profiles retain original-data access and return unsupported rather than install code.

Live providers follow [[../../Reviews/2026-09-12-efs21-live-contract-files]]: bounded typed calls, caller context, deployment/upgrade policy and returndata limits. A proxy address/codehash alone does not pin its implementation/dependencies. Browser reads pin a supported block basis; paid onchain reads observe actual call state. Contracts cannot synchronously fetch HTTP/IPFS or arbitrary remote-chain state.

Validate bounded return shape even for a trusted provider; state separately why the value is believed. Interpreted output does not bypass ordinary Type admission if later published. Registering a descriptor once can avoid duplicate EFS writes on each provider update; values are not then automatically tracked by the EFS admission frontier or ordinary tag filters. Snapshots, live-value indexes and witnesses are separately qualified work.

### 9. Authorship, authority, privacy and execution

Distinguish source author, placement/annotation author, interpretation/derivation publisher and copier/observer. Source signatures and delegated-key evidence follow [[posting-keys-and-copied-authorship]]; a hash alone proves neither person nor source-chain acceptance.

- A shared name, extension, MIME type or matching label grants no authority.
- A content View may select representation, not change trusted settings or install executable code.
- **Virtual ancestry is not settings ancestry.** Members named `settings`, `..` or `apps` cannot introduce real Topic ancestors. Use the outer place's approved context and explicit grants; entering a real place is an explicit transition.
- An exact member has no inherent outer Topic. Opened from two real places, its identity/bytes stay the same while authorized presentation may differ. A naked member citation uses the recipient's safe local inspection context with no implied parent or extra grants—not the sender's maintainer, a cached previous visit or a virtual ancestor. Any context that changes selection/value is an explicit pinned semantic input, separate from presentation and fresh local access policy.
- Keep Dec 8 nearest-real-place-first trusted settings order and its device/user, selected OS maintainer and defaults rules. Do not replace it with content-Lens order or invent an always-user-root override.
- Parsers get narrow input access in a sandboxed, killable boundary; no ambient wallet, signing, writes, filesystem or network. Fetching uses a separate budgeted provider capability.
- Names are data, not host paths or instructions. Scripts, macros, agent prompts and executable dependencies remain inert during inspection.
- Private Lens membership, selectors, keys and decrypted content must not leak through links, telemetry, public caches or speculative requests. Sharing previews disclosed fields; recipients missing private inputs receive an honest unavailable/private result.
- Encryption may leave a discoverable opaque resource. An unreadable interior is not empty. Hiding content does not hide public metadata or access patterns automatically.

### 10. Explicit writes and optional materialization

Derived surfaces start read-only. A future writable adapter must define its inverse: edit source fields, repack into a new archive revision, publish an annotation, alter collection membership, or invoke a contract operation. Many query/summary views have no meaningful inverse.

Plans name exact targets/actors, expected head revisions, validation, effects, fees and recovery state. Lens selection grants no write authority. Offchain upload plus onchain replacement is not atomic; uploaded bytes without an accepted binding are a separate outcome. Cross-chain writes likewise gain no atomicity from one interface.

Recheck current authorization/delegation, the actual operation, deployment/policy revision and relevant state at execution. A pinned historical reference or unchanged content head is not continuing permission. Material drift must reject or require a new preview under the existing action protocol; revocation after preview cannot be bypassed by a cached plan.

Materialization means explicitly publishing a reference, snapshot or derived record with input/profile/selector and loss/evidence information. It can enable ordinary graph queries and onchain use, at storage/index cost. Do not register or tag every interior part on browse. An indexed member-reference assertion proves who claimed it, not automatically that the claimed member exists; stronger membership guarantees need explicit validation/evidence.

Withdrawal, binding release, Lens hiding and loss/deletion of retained bytes remain separate. The non-filesystem shared-review trace in [[../../Reviews/2026-12-07-collective-moderation-contract-audit]] is a useful regression.

### 11. Cost and long-lived operation

An ordinary file read need not load an archive runtime. Profiles with a direct lookup should not enumerate siblings; others may inherently need a scan. A Topic listing need not evaluate every provider. Browsing requires no EFS write, but onchain callers still pay read execution gas. Offchain work and optional service charges remain real costs.

Budget the whole nested operation: fetched/expanded bytes, candidates, RPC requests, proof work, CPU, memory, elapsed time and output. These are caller/host controls with reasons, not permanent validity caps on path depth or expressivity. Continue where meaningful; otherwise report limits without calling valid data invalid or absent.

Archive random access depends on format, compression and authentication. A whole-file commitment may require fetching the parent unless an authenticated chunk/manifest scheme exists. Range availability is not proof. Caching helps but does not change that claim; opening a 100 GB archive cheaply on a phone is not promised.

Retaining a link does not retain bytes, parsers, keys or old chain state. Portable export should retain the finite closure needed for the promised replay or list omissions. Copying a live descriptor cannot keep its original provider alive. Content-first inspection should outlive the original app when retained inputs and interoperable interpreters survive.

### 12. Layer boundaries and OS projections

| Layer | Responsibility | Not required |
|---|---|---|
| Core / existing contracts | Authenticated typed publications, bindings, bounded indexes and read evidence | ZIP parser, renderer, universal plugin registry, arbitrary ingestion computation |
| App profiles | Topic/relation semantics; persisted member/provider references and validation when needed | Ownership inferred from containment |
| TypeScript SDK / adapters | Shared qualified resolution, pagination, composition, cache and action planning | Hidden writes or client-only chain semantics |
| Solidity SDK / readers | Bounded typed reads and supported local providers | Browser parser parity or synchronous remote/offchain access |
| Apps, agents, gateways | Rendering, scoped automation, link serialization and explicit actions | Authority gained by choosing a View |
| OS Drives | Qualified graph-to-host projection | Defining EFS identities or imposing POSIX on every app |

Start mounts read-only. An adapter may expose synthetic folders for raw bytes, representations and interior browsing, perhaps `_efs_browse_file`. That spelling is adapter-owned, never a globally reserved Topic.

Escape collisions, retain a reversible target map, distinguish case/normalization collisions, pin handles and keep lookup/attributes/listing consistent. Projection generations matter when views change. Missing bytes and incomplete enumeration become honest I/O errors, not empty files or successful EOF. Reading synthetic folders publishes nothing back into EFS.

### 13. Whole-platform journeys

Expressivity tests and opportunities—not commitments to ship every app:

| Journey | Shared contribution | Interior / alternate interface | Boundary |
|---|---|---|---|
| Arcade/remix | Releases, maps, reviews, collections at game Topic | Assets; replay with pinned engine, seed, inputs | Inspection does not execute; source/remix credit separate |
| Social/community | Posts and independent moderation | Timeline, conversation tree, personal page | Leaving a curator changes selection, not contributions |
| Knowledge/research | Evidence, conflicting descriptions, links | Graph traversal, document sections | Common name does not settle meaning; truncation is visible |
| Science/datasets | Observations, corrections, units, methods | Rows, arrays, charts, calculations | Derivative provenance; missing is not zero; keys vs ordinals |
| Contract coordination | Providers and typed interfaces | Registry fields, game state, local calls | Live is not immutable; caller authority remains |
| Agents/tooling | Skill releases, evidence, recipes | Dependency inspection and compatibility shortlist | Discovery does not install, spend or obey embedded prompts |
| Git/software | Repo/release identities, reviews, manifests | Commit tree, package members, diff | Moving ref vs exact commit; withdrawal vs stance |
| Personal collections | Membership and annotations | Gallery, player, playlist, homepage, folder | Reuse across apps; removal is not source deletion |
| Media annotation | Media references and comments | Time range, image region, embedded component | Select exact version; edits need explicit re-anchoring |
| Future-chain archive | Copies, original evidence and importer | Same exact resource in a future app | Portable identity is not source admission/currentness proof |

#### From a reply to a shared tool

**Dec 30 · Product test for review.** A community can add a specialist tool to its discussion without migrating the group or making anyone re-enter the work. Try the [two clubs](../../Brainstorms/2026-12-20-pm-governance-in-a-box.md#what-should-outlive-a-thread) with invented data. One reply describes a controller fix and a graphics fix. The helper chooses to publish two separately citable findings about the same exact game setup. Preserve the link to the authored reply, author credit, setup edition, device and observations. Do not require structured fields to post a reply. Someone else interpreting a reply speaks for themselves.

A Wiki cites the controller finding. An Arcade guide cites the graphics finding. A second player corrects **only the graphics result**. Keep their credit and the earlier evidence. A popular reply, a reproduced result and a club's adopted edition are separate claims. No automatic change to either club’s choice.

**Test both directions.** Follow an exact citation back to the original evidence. Then give a fresh reader only the game, not the report IDs or the first app. Can they discover the reports, later correction and both known uses, identify which recommendation needs review and open the conversation? Keep the historical read distinct from a search for later links. Show scope and gaps, including hidden or unavailable sources. A partial search cannot certify that nothing changed. This is a case for [existing discovery work, A7](freeze-register.md) and [contracts #31](https://github.com/efs-project/contracts-v2/issues/31), not evidence of a missing Core type. See the [guest check](../web-client-os/browser-views.md#review-checks).

### 14. Bounded validation plan

After review: one SDK harness with a tiny viewer/CLI and **two non-UI consumers**. Current contracts stay unchanged unless a concrete trace demonstrates a missing primitive. No plugin marketplace first.

1. **Shared graph:** Alice's named file, an independently registered same-spelled ownerless subplace marked by Bob, and Bob's data there; a second app reads typed relations at the same Topic. Remove Bob from the Lens: his mark disappears from the listing, but the known subplace remains separately addressable and never becomes a member of Alice's file. Test marks/entries/tags separately and root's no-tag rule.
2. **Archive:** read-only ZIP and independent member check; duplicate names, traversal components, replaced source, malicious public-path lookalike. Zero EFS writes on browse; old exact links reopen old data or report unavailable.
3. **Dataset:** one exact structured release as table and typed input to a non-UI consumer. An insertion cannot silently move an exact positional citation. Preserve Type/version and unknown fields.
4. **Contract:** a small Solidity consumer reads admitted data and a bounded local live provider without a browser/server. Measure ordinary calls and refusal/returndata limits, not arbitrary archive parsing.
5. **Policy/coverage:** two finite source sets, one unavailable; pagination across changed Lens/profile. Keep verified candidates, not an unjustified lower-priority winner; refuse false completeness. Open the same exact member via two Topics with different settings and a naked citation in a fresh viewer: same bytes, no imported maintainer/grants. Virtual `settings` cannot enter trusted config. A reordered live research query must not retarget an old exact citation.
6. **Write/projection:** publish one member reference, then race two authorized sessions for the same issuer's same binding from one expected revision. Winner stays selected; loser cannot replace it. If reference publication and binding are separate, a losing unbound record is not a failed CAS guarantee; report it. If a supported atomic batch combines them, assert rollback of that batch only. Revoke delegation after preview with an unchanged content head: execution must not mutate. Separately test a read-only host projection with a real `_efs_browse_file` item, case collisions and missing bytes.

Measure cold first use, first useful row, full traversal, examined/returned counts, RPC and wire bytes, expanded bytes, CPU/peak memory, actual transaction gas and retained state. Compare direct, interpreted and materialized reads on identical input with conventional ZIP/JSON controls. This draft establishes no new cost/scale result.

Report three separate materialization arms: (a) a published selector assertion, still requiring source fetch/interpretation for verification; (b) verified member bytes with retained input/evidence; (c) independently retained output bytes with explicitly stated provenance. Compare equal outputs and verification grades. A cheap authenticated claim lookup cannot be reported as cheaper authenticated member retrieval. The two non-UI consumers are a typed dataset program and a Solidity contract, not two skins over the same browser.

Failing experiments can revise the profile/interface. Reopen Core only for an essential express/authenticate trace it demonstrably cannot support, not a missing convenience helper. Existing product work proceeds independently of optional archive support.

## Open questions

These are draft review boundaries, not a new owner-inbox freeze queue or revival of held September choices. PMs can resolve technical details under current delegation and surface consequential tradeoffs.

- [ ] Confirm graph-first three-operation traversal and shared file/subplace coexistence as the implementation target; preserve the ruled folder purpose rather than rerun T/A2/M.
- [ ] Define the first interoperable member-reference profile: selector encoding, semantic identity, duplicate names, retained replay closure and evidence grades. No permanent Type/URI bytes before review.
- [ ] Reconcile exact file names, Topic folding and link precedence in one SDK rule; choose friendly member-link syntax after typed round-trip tests. Preserve existing ids.
- [ ] Decide which member-reference assertions need contract-validated membership versus authenticated publication of a claim; measure the stronger option before promising it universally.
- [ ] Agree the bounded experiment scope with implementation owners; defer writeback plugins, marketplaces, whole-web search, transparent interior indexing and writable OS mounts.

## Pre-promotion checklist

- [ ] All `## Open questions` resolved or explicitly deferred (cite where)
- [ ] `**Target repos:**` confirmed (no surprise repos at implementation time)
- [ ] `**Depends on:**` chain — all dependencies `accepted` or `landed`
- [ ] No `<!-- AGENT-Q: -->` comments left in the design body
- [x] At least one round of `#status/review` with another agent or human comment — independent architecture, security and builder checks, with corrections and final rereads recorded in the companion review (2026-12-10)

## Implementation notes

No implementation in this pass. No new Core kind, reserved top-level name, universal directory ABI, interpreter deployment or release gate. Exact schemas/interfaces require the bounded validation above.

Research, strengthened prompt and independent review disposition: [[../../Reviews/2026-12-10-browsable-resources-design-review]]. This file is the single proposal; the companion is evidence.
