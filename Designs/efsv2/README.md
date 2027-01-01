# EFS 2.0 — greenfield design set

EFS 2.0 is the one active successor design. “EFS 1.5,” “Genesis,” and “vNext”
were temporary reasoning labels, not additional products. The deployed EAS
system is v1 evidence; the EFS 1.5 bridge and July native-envelope/five-kind v2
round are historical design evidence. Nothing inherits a place in EFS 2.0
without passing the greenfield requirements and product traces.

> **Current status:** James has ratified the greenfield direction and the Core / optional Commons / Web Client and OS layer boundary. Sepolia is the first development Commons, not a permanent or canonical venue selection. The constitution and architecture below are drafts for engineering review, not ceremony-final bytes or permission to deploy permanent contracts.

## Read this on a phone

**[Discovery · look here for everything](discovery.md)** · [The last subtitle and the family tree](../../Reviews/2027-01-01-discovery.md). Start at an item, find unfamiliar connections and follow competing continuations. Compares ordinary backlinks with a directory of kinds. Under review; cost and A7 stay open.

**[Portability and succession](portability-and-succession.md)** · [Two libraries, a remix and a disputed influence](../../Reviews/2027-01-01-portability/README.md). Continue the same public work, trace the original credits and choose a branch without inheriting anyone's authority. Under review.

**[Continuity](continuity.md)** · [A Chicago guide after the host is gone](../../Reviews/2026-12-31-continuity/README.md). What to keep at publication and adoption so a new reader can recover the right diagram, verify credit and make the next edit. Under review.

**Identity · December 31** · [Alice changes wallets and keeps her byline](byline-and-controller.md) · [A lost response, an old grant and an offline reader](../../Reviews/2026-12-31-controller-handoff/README.md). [Implementation handoff and runnable checks](../../Reviews/2026-12-31-identity-build/README.md). A1 and A2 stay open.

**[Type system implementation specification](type-system.md)** · [Byte vectors and executable comparisons](../../Reviews/2026-12-31-types-spec/README.md) · [Twelve review perspectives and revisions](../../Reviews/2026-12-31-types-spec/REVIEW.md) · A fresh build covering native IDs, admission, protected relationships, indexing and SDK behavior. Under review.

**Shared Types · December 31** · [What two independent apps can trust EFS to enforce](shared-type-guarantees.md) · [A six-star review, a wrong subject and the Files control](../../Reviews/2026-12-31-type-guarantees/README.md). [Notes across versions, checked edits and portable IDs](../../Reviews/2026-12-31-note-evolution/README.md). Under review.

**What we build next:** [Living engineering roadmap](../../EFS-v2-roadmap.md) · [Achievement and guest address home](../../Reviews/2026-12-21-achievement-and-home.md) · [research decisions](../../Reviews/2026-12-21-engineering-research.md).

**Before anything becomes permanent:** [[freeze-register|Live freeze register]] — what needs proof before keeping data, fixing protocol bytes or giving up upgrades. Add new one-way decisions here; the July checklist is historical.

**Contracts · December 15:** [[../../Reviews/2026-12-15-contracts-reconciliation|What is built, what standard deployments enable, and what still needs proof]]. Start there for the contracts issues and the [[../../Reviews/2026-12-15-web-client-reconciliation|Web Client comparison]]. A dated implementation check is not a change to the protocol.

**Adoption first · December 29:** [[community-publishers#People publish their work. Groups publish their choices.|People publish their work. Groups publish their choices.]] · [[../../Reviews/2026-12-29-community-adoption|Who builds what, what we tested and what remains]].

**Collective authorship · December 20:** [[community-publishers#Governance in a box|Governance in a box: community contract templates and DAO tooling]] · [[community-publishers#One guide, two governments|One guide, two governments]] · [[living-elections|Voting and liquid delegation]]. See [[living-elections#Let the community name a place|a community-elected name]], [[community-publishers#Vote on a relationship|a featured release]], [[living-elections#Delivery checks|delivery checks]] and [[../../Reviews/2026-12-15-community-decisions|ranking, delays, generation changes and quadratic voting]]. The fixed polls don't implement living elections.

**What actually works · December 13:** [[../../Reviews/2026-12-13-humanode-release-handoff|Tuesday's release board]] for the specific preview; [[../../Reviews/2026-12-13-efs-iteration-plan|keep what people made]] for testing changes against populated data. The September prototype queue below is historical, not the production repo checklist.

**Start here · December 13:** [[efs-foundations|EFS foundations: one place, many ways to use it]] and the [[../../Glossary|glossary]]. Use this review draft for the common vocabulary across contracts, SDK and apps. For the unknown-app discovery requirement, read [[owner-rulings#Explore relationships|James's answer]] and [[../../Reviews/2026-12-13-relationship-discovery|the three index options]]. The dated entries below describe their own snapshots, not today's release.

**December10 — links, names and the native floor (review):** [[links-names-and-reference-profiles|One reference model, explicit place/entry/member operations and three URI carriers]] proposes readable durable links without confusing shared Topics and authored files; Lens-read display properties; reversible host mounts. [[../../Reviews/2026-12-10-codex-permanent-names-reply|Priority release reply]] is dispositioned in the PM handoff. [[system-constitution#Native filesystem and property floor — December draft|B plus properties draft]] awaits the on-chain use-case matrix before final wording. No URI/profile bytes or deployment approved by these drafts.

**December10 — graph-first browsable resources (new proposal):** [[browsable-resources-and-topic-graph|Shared Topics, many applications, and browsable resource interiors]] preserves common discovery while separating shared-place traversal, authored entries and interpreted members. Archives, datasets, live contract values, agents and OS-drive projections; no new Core kind or permanent URI adopted. Uses December rulings and current folder-mark semantics. [[../../Reviews/2026-12-10-browsable-resources-design-review|Research and review evidence]].

**September26 — contracts repository design input:** [[contracts-repository-and-development|Module boundaries, toolchain decision, release artifacts and development workflow]] turns the prototype's caller-context, required-index, upgrade, storage and build-identity lessons into a concrete clean-repo proposal. Hardhat 3 versus Foundry remains an initialization choice to validate; no product repository or permanent protocol is selected by this draft.

**September24 — one living delivery queue:** [[prototype-delivery-checklist|What is done, what remains, and the next dispatch]] is now the execution-status entry point. [[prototype-implementation-plan|Packet instructions and bounded agent workflow]] separate the remaining discriminators from real MVP implementation and permanent-freeze work. Earlier reports below remain dated evidence, not competing next-task queues. The recommendation is to begin the real upgradeable vertical once its environment is authorized; this planning update creates no product repository or deployment.

**September17 — the Files journey now runs on the compact v2 core:**
[[../../Reviews/2026-09-12-efs-path-decision/prototype-finish-results-20260917|Working browser, measured costs and clean-slate handoff]]
covers create/edit/rename/move, link versus copy, cold history/restore,
own-placement release, exact tag stances and ordered Lens fallback. AR/IPFS
retrieval and the built static SPA were exercised; required indexes stayed on.
The local demo uses UI60627/RPC8545. A small text create used about2.04M gas,
modeled at $0.49 L1 / $0.030 Base / $0.101 Arbitrum at the dated snapshot.
Actual MetaMask/public-chain costs and paid permanent-storage uploading remain
separate gates. No Core feature or permanent protocol decision changed in this
pass; use its limits matrix rather than treating a working browser as universal
parity or permission to freeze the design.

**September17 — bounded account compatibility review:**
[[../../Reviews/2026-09-17-native-aa-compatibility|Ethereum/Base support matrix and owners]]
routes SDK, wallet UX and authority continuity review without pausing prototype
delivery or adopting either native-AA draft. It does not revive the old KEL topology.

**September16 — bounded core prototype closeout complete:**
[[../../Reviews/2026-09-12-efs-path-decision/core-closeout-results-20260915|Final results through reviewed c9cc15b]]
include ordered acceptance, required indexing/replay, qualified reads, described
Types, wallet authority, live Files, stance tags and bounded retained-state proofs.
The [[../../Reviews/2026-09-12-efs-path-decision/core-closeout-final-review-20260916|combined review]]
found no Critical/Important defect in the inspected scope, with six nonblocking
evidence/test findings. Small inline File creation costs 2.17M gas; broad reads
and native proof recovery remain expensive, and the proof joint maximum fails.
Exact archive/build compatibility and real-wallet/public-provider validation
remain explicit. Next is the
[[../../Reviews/2026-09-12-efs-path-decision/compact-mvp-build-plan-20260914|sequenced real-code handoff]],
including module packaging, production profiles and the SDK/Files/native vertical.
Earlier dated status below is historical. The owner demo is unchanged; this is
not permanent protocol adoption or public-deployment authority.

**September15 — audit closeout is being implemented:**
[[../../Reviews/2026-09-12-efs-path-decision/core-closeout-results-20260915|live closeout evidence]]
tracks the six required packets. The valid-long-name callback failure and
quadratic substring work are repaired and independently reviewed at`deb2d96`;
the expensive worst-case32-row search remains a warm diagnostic, not a cheap
paid-query claim. Coherent in-batch index-backed validation is now being
implemented. Owner demo and production scope remain unchanged. Use this live
ledger for current repair status; the audit below records the starting risks.

**September 15 — whole-core audit finds four open limitations:**
[[../../Reviews/2026-09-12-efs-path-decision/core-design-audit-20260915|the current audit and six-packet prototype finish line]]
supersede treating the completed smaller passes as whole-prototype completion.
Focused reproductions show stale index-backed validation within a batch,
single-action index exhaustion for a valid long filename, a severe long-name
filter cost cliff, and continued contract listings invalidated by unrelated
Realm writes. No runtime behavior was changed. Keep the compact direction,
but close these composition/resource gaps and the explicit index, Type and
authority-profile requirements before claiming the prototype is de-risked.
Earlier working evidence below remains valid within its stated scope.

**September 15 — source-off recovery now works in a bounded slice:**
[[../../Reviews/2026-09-12-efs-path-decision/original-author-recovery-20260915|nine signed Files operations were restored on another deployment]],
then read and extended by the original owner and a native application. Ledger
is unchanged. This needs fresh EOA approval per claim and an unused destination
author namespace; generalized import, withdrawals and authenticated source-state
proofs remain unproven. Archive retention plus restoration costs 24.42M gas
across transactions in the small measured recipe, excluding setup. This is
feasibility evidence, not cheap bulk migration. The
[[../../Reviews/2026-09-12-efs21-live-contract-files#Compact prototype preflight — September 15|live-file preflight]]
also found an explicit Files-profile extension is needed; changing live output
cannot masquerade as immutable bytes. No UI work or owner-demo replacement.

**September 14 — current build direction:** the
[[../../Reviews/2026-09-12-efs-path-decision/compact-prototype-results-20260914|compact Files browser is connected and measured]].
It exercises real named Files, Lenses, lifecycle operations, a third-party
contract and a separate mandatory live-folder index. Start with the
[[../../Reviews/2026-09-12-efs-path-decision/compact-mvp-build-plan-20260914|concrete MVP build plan]]:
the stable identity/execution-version and atomic dependency gates are now joined
to the reviewed guarded SDK. Typed directories, binary uploads, verified PNG
opening, retained tag labels and bounded encrypted-content handling are also
reviewed in the prototype. Bounded joined pages and scale tests are also reviewed,
including real paid-reader limits and fixes for uncertain/continued results.
Cold signed-claim recovery is now reviewed too: the source can be stopped after
export, another account can retain the bundle without taking destination
authority, and missing Type/rule material stays explicitly incomplete. The
maximum archive call fails the transaction cap; bounded staging succeeds and
its full cost is retained. The actual three-Type Note experiment and final core
review are complete at local code `abf0ab1`; the
[[../../Reviews/2026-09-12-efs-path-decision/compact-core-feasibility-20260914|core feasibility handoff]]
separates working capabilities, optimization work, impractical large operations
and unproven requirements. That pass did not yet implement original-author live
reconstruction; the September 15 result above closes its narrow EOA slice,
not generalized migration. Archive retention is still distinct. James has deferred ordinary
multi-tab host/UI hardening. This is a credible upgradeable MVP starting point,
not a completed portable filesystem or a permanence-ready protocol.
Compact B is the recommendation, not
a permanent freeze. The [[../../Reviews/2026-09-12-efs-path-decision/README|three-road comparison]]
is retained evidence, not authority to restart Claude work or another tournament.

**2026-09-12:** [[../../Reviews/2026-09-11-efs21-overnight|EFS2.1 cost experiments]]
compare physical reductions in the fuller model with a narrower working native
Files/kernel/index split; these are not a protocol rename or freeze.
James also requested [[../../Reviews/2026-09-12-efs21-live-contract-files|live contract-backed files]]:
register a path once and read existing app state instead of duplicating every
update. Files/Type designs now carry that explicit, unimplemented comparison,
including live-result, snapshot, indexing and provider-authority boundaries.

**2026-09-11:** [[../../Reviews/2026-09-11-pragmatic-browser-pass|Pragmatic browser pass]] is the approved execution map: one clickable prototype, complete action gas/USD accounting, safe recovery and independent Files-effect read-back, followed by measured scale and foundation gates. Progress and remaining gaps live there; this is not a protocol freeze.

**2026-09-10: [[data-model-readiness|Capability and build-readiness map]]** is
the short answer to what useful peer features EFS covers and what remains.
The latest [reply after Fable's economics/index/tag work](https://github.com/efs-project/planning/blob/aae282df72f214d791963aeac1cf3c38d162c56e/Reviews/2026-09-10-foundation-reply-after-economics.md)
reviews `cb6e76e`, supports a revised prototype split and identifies the tag/placement,
Lens-filter, K10 ordinal and coverage tests that must accompany it. It retires
the unused [earlier launch prompts](https://github.com/efs-project/planning/blob/aae282df72f214d791963aeac1cf3c38d162c56e/Reviews/2026-09-10-next-foundation-round/README.md).
This is reviewed planning; no new runtime experiment ran in either intake.
[[programmable-type-acceptance]] now has separate lab evidence at `e358ad66`;
Fable's `5ec070ce` repairs internal export integrity and adds a sponsored wallet
harness. Neither closes the joined foundation. The
[expert foundation review](https://github.com/efs-project/planning/blob/aae282df72f214d791963aeac1cf3c38d162c56e/Reviews/2026-09-10-foundation-design-review.md) integrates
qualified read composition, current-versus-history enumeration, derived identity
and recovery, exact rule activation, private visibility, all-in costs and
authenticated recovery into the drafts. Its conclusions distinguish source
inspection, retained test results and unrun comparisons. No permanent protocol,
new repository, main merge or public deployment is authorized by that review.

The retained [[programmable-acceptance-experiment|acceptance experiment note]]
records its separate implementation evidence and remaining integration gates.
The [[owner-rulings#Tags — rulings on the tag deep dive|September 10 tag rulings]]
and engineering delegation are also retained in the owner ledger; the pending
indexing question remains routed through [[owner-decision-inbox#V2-E4 — Type and index budget|V2-E4]].

**2026-09-08: [[testnet-files-mvp-plan|The testnet Files MVP build plan]]** is
the short path from the current prototypes to a browser the owner can verify:
sixteen observable journeys, controlled testnet upgrades, five build
checkpoints and a 15-minute walkthrough. Upgradeability is required;
Transparent proxies are a recommendation, not an adopted permanent policy.
The full browser and upgrade tests are not implemented by this planning pass.

**This README is the phone summary.** Read through “The current shape,” then
stop unless you want the engineering detail. For a deep pass:

1. [[system-constitution]] — detailed requirements synthesis;
2. [[core-architecture-candidate]] — technical model, alternatives, and falsifiers;
3. [[owner-rulings]] — what James actually adopted; and
4. [[owner-decision-inbox]] — evidence gates, not a questionnaire.

Earlier bounded control: [[disposable-mvp-profile]] with the ordered
[[mvp-c0-genesis-manifest]]. The earlier focused review prompt remains
[[fable-efs2-core-engineering-kickoff]].

## The current shape

```mermaid
flowchart TB
    CORE["EFS Core<br/>standalone typed graph/filesystem contracts in a qualifying EVM Realm"]
    WEB["EFS Web Client<br/>direct guest Files + verified content"]
    OS["EFS OS<br/>optional capabilities, apps, identity, local/private state"]
    COMMONS["EFS Commons<br/>optional shared Realm and community services<br/>Sepolia first for development; no canonical venue"]
    APPS["Contracts and third-party clients"]
    CORE --> WEB
    CORE --> OS
    CORE --> APPS
    CORE --> COMMONS
    COMMONS -. optional .-> WEB
    COMMONS -. optional .-> OS
```

- **Core** is the main Ethereum value: deterministic identities, reusable typed
  Records, authored Occurrences, Realm admission, bounded graph indexes,
  current bindings, contract Lenses, exact bytes, honest completeness, and
  independent reconstruction.
- **Commons** may add public network effects, but Core and durable links cannot
  depend on it. Sepolia is the first development Commons because it is the
  active, near-free shared venue. No permanent/canonical chain is chosen; a
  candidate must earn trust under cypherpunk/CROPS criteria.
- **Web Client** is a self-hostable direct guest reader and File Browser. A
  person can open a fresh qualifying L3 without booting an OS or creating an
  account. Its active product-layer architecture and MVP packet are in
  [[../web-client-os/README]].
- **EFS OS** is the optional higher environment for rich personal policy,
  local/encrypted state, accounts/recovery, sandboxed apps, agents, and signing.

## Earlier technical candidate and retained semantic reference

The C0 mechanism descriptions below explain earlier design experiments; they
are not the current compact prototype's storage layout, signed ABI or execution
instructions. Use the September 14 build plan above for current implementation
work. Semantic requirements remain subject to the owner rulings; no passing
prototype silently freezes or waives them.

That comparison target was deliberately smaller than the July design:

```text
immutable Type Schema
        +
author-neutral exact Record
        +
signed Envelope / immutable shared Context
        =
authored Occurrence
        +
Realm-qualified admission receipt, generic indexes, Binding, and Lens resolution
```

Names and exact bytes are open. `TypeSchema` is the current plain-language
name; older files call similar concepts `TypeRevision`. EAS is not Core. An EAS
import/export adapter remains possible if it provides real interoperability.

Focused Type proposal: [[layered-type-system-and-data-abi]] compares the bundled
B0 Type with a layered exact Type/Data ABI: nominal semantic commitments,
logical shapes, representations, bounded contract-facing Views, separately
covered QueryProfiles, ordinary compatibility/projection evidence, and
human-readable Files/catalog aliases outside canonical identity. It is a
review/experiment target, not an adopted Type system or frozen byte format.

Focused Files proposal: [[hierarchical-files-and-folders]] defines the current
greenfield candidate for stable File/Directory Objects, per-name Bindings,
mount-local namespace/content Plans, complete directory enumeration, canonical
URLs, exact views, immutable file revisions, verified bytes, and the shared
Web/OS/mount resolver. Complete listing and certified filesystem writes depend
on the draft's generic `BindingScope` and executor/operation-bound consent
experiments; neither is current B0. It is a draft experiment target, not a
frozen profile or owner decision packet.

### Disposable MVP-C0 control

[[disposable-mvp-profile]] selects one visibly namespaced, throwaway Stage B
control so permanent questions do not block measurement. It uses the bundled
B0 Type/index arm, genesis-time `BindingScope`, an intrinsic account Principal,
a separately identified state-readable small-byte carrier, and the canonical
four-outcome point law. [[mvp-c0-genesis-manifest]] orders Core initialization,
using a non-cyclic predeployment seed followed by a postdeployment
address/code-bound experiment commitment and one-time seal, then index
activation, SR-17 Type admission, Principal/root/Plans/Mount/Route creation,
and independently verified seal-transaction post-state roots before runtime
writes are enabled.

The normal relayed EOA path has one composite EIP-712 `WritePlan` approval that
commits to both a portable publication digest and exact Realm effects. Their
receipts and meanings remain separate; this realm-bound signature does not
claim detachable realm-neutral authorship. Direct EOA fallback uses one
transaction prompt with weaker chain/transaction-bound authorship evidence.
A bounded revocable delegation from the bootstrap EOA targets zero routine
wallet prompts for the same Principal after recorded setup/grant approval;
first-use totals retain that cost. In every arm, wallet acknowledgement and a
transaction receipt precede canonical read-back and are not EFS success.
Point outcome stays separate from authority, currentness, finality, integrity,
availability, returned bytes, and canonical effect; receipt progress never
masquerades as committed effect.

These are temporary experiment choices only. James's 2026-09-04 direction now
authorizes local SDK/browser/Files/data/Arcade prototypes as well; permanent
product/repository/release work is not adopted. No Type/query axis, carrier limit, Principal model, product,
venue, contract topology, deployment, or freeze is adopted.

The [joined workflow rehearsal](https://github.com/efs-project/planning/blob/aae282df72f214d791963aeac1cf3c38d162c56e/Reviews/2026-09-04-mvp-rehearsal/README.md)
now connects real local Solidity, the five-seam SDK, browser Files/data and an
explicitly launched verified game, with a compiled-in Solidity consumer.
It is separately namespaced `efs-lab/1`, not the full C0 Type/admission/index/
Binding/Lens/genesis implementation. Its passes do not replace any M0/C0 row.
See [build readiness](https://github.com/efs-project/planning/blob/aae282df72f214d791963aeac1cf3c38d162c56e/Reviews/2026-09-04-mvp-rehearsal/build-readiness.md)
for measured limits and the ordered full-C0 implementation slices.

## Evidence map

These are inputs, not competing active architectures:

| Evidence | What to preserve |
|---|---|
| [[assumptions-and-requirements]] | Large pre-greenfield requirements/assumptions inventory. Read its correction banner first. |
| [[human-overview]] | July whole-system explanation and failure analysis. Historical synthesis until rewritten from the new constitution. |
| [[onchain-completeness]] and [[onchain-graph-queries]] | Required on-chain capability inventory and honest bounded-read pressure. Mechanisms re-opened. |
| [[lens-spec]], [[lens-pass-synthesis]], and [[lens-read-gotchas]] | Lens use cases, risk-bearer rule, typed policy, basis/completeness, and scale evidence. Old grammar is not frozen. |
| [[keys-and-accounts]] | Starting paper for the joint KEL design (2026-12-17, draft): backup key, stops that travel, one table of cases. |
| [[kel]] and KEL/account review corpus | Rotation, recovery, delegation, temporal-authority, and smart-account failure analysis. Full KEL/topology must re-earn inclusion. |
| [[mountable-filesystem-semantics]] | Adopted three-host read-only outcome and projection acceptance gates. |
| [[hierarchical-files-and-folders]] | Current greenfield hierarchical Files/1 proposal; replaces July namespace mechanisms while preserving the adopted mount outcome. |
| [[privacy-pass-synthesis]] and privacy corpus | Payload/read/metadata distinctions, privacy seams, and honest limitations. Old crypto/profile bytes are candidates. |
| [[layered-type-system-and-data-abi]] | Current Type-system proposal: exact nominal Types, bounded Data Views, directional compatibility, query-profile evolution, tags/catalog paths, projections, modular EVM deployment, and falsifying experiments. |
| [[programmable-type-acceptance]] | Mandatory developer-code acceptance, Type versus profile attachment, read-only/stateful modes, atomic failure, historical evidence, application-action scope and concrete falsifiers. |
| [[data-model-readiness]] | Capability placement/evidence ledger, five joined use cases and ordered next implementation gates; not a feature-parity claim. |
| [[ethereum-standards-and-execution-profile]] | Retained standards pressure: source/status, accepted execution profile, actual venue support, signature observations, read basis and modular deployment limits remain distinct. Its August `EXP-C0` mechanism choices are not the September MVP-C0 overlay. |
| [[disposable-mvp-profile]] | Namespaced Core/Files Stage B control: exact temporary scope, one-approval write law, result law, state-readable small bytes, and stop/destruction rules. |
| [[mvp-c0-genesis-manifest]] | Ordered C0 Realm/application bootstrap and independently verifiable post-state-root contract. |
| [[deterministic-ids]], [[codex-envelope]], [[codex-kinds]], [[codex-kernel]] | July native v2 formulas and implementation hypotheses. Useful but superseded as an automatic baseline. |
| [`../efs15/`](../efs15/) | Fully reviewed EAS-backed contraction and exact vectors. Historical evidence showing what semantic IDs, schemas, admission, and reads require. |
| [Arcade](../arcade/README.md) | Project/release/artifact, verified runner, curation, rights, comments, and direct guest pressure test. |
| [EFS Git deep dive](../../Reviews/2026-08-07-efs-git-deep-dive.md) | Native Git identity, atomic ref history, Markdown/wiki editing, collaboration, reconstruction, and hosting pressure. |
| [2026-08-13 venue/L1 evidence](../../Reviews/2026-08-13-claude-evidence-round/README.md#realm-venue-and-l1-evidence) | Dated Realm/Commons inputs for reconstruction, DA retention, shutdown/read-path, governance, exit, node-operation, and cost gates. Read its correction register; it selects no venue, requirement, or mechanism. |
| [Nanda pressure](../../Brainstorms/2026-07-29-pm-nanda-neutral-agent-infrastructure-pressure.md) | Provider/skill/release/closure/discovery needs without Nanda-specific Core kinds. |

## Earlier C0 build order (historical)

Retained for tracing the earlier experiment. The current sequence is the
[[../../Reviews/2026-09-12-efs-path-decision/compact-mvp-build-plan-20260914|compact MVP build plan]];
this list does not restart a bakeoff, Fable run or freeze ceremony.

1. Instantiate [[disposable-mvp-profile]] through the ordered
   [[mvp-c0-genesis-manifest]] on a fresh local Realm with synthetic data.
2. Implement the C0 Core, five-seam SDK boundary, state-readable byte carrier,
   one-approval WritePlan paths, canonical read-back, and a clean-room second
   reader. Measure complete write, read, state, prompt, and reconstruction
   costs—not isolated happy paths.
3. Stop or create a new namespaced Realm whenever an identity, result,
   capability, or authorization rule changes; retain falsifiers and exact
   evidence without promoting the control to a default.
4. Use C0 results to resume the permanent Record/context, Type/query,
   Principal, index, carrier, and physical-contract bakeoffs.
5. Run the focused Fable 5 pass plus independent database, EVM/security,
   standards, privacy, and long-horizon reviews.
6. Integrate accepted findings, close only irreducible owner-sized choices,
   and only then prepare the freeze bundle and contracts/SDK plan.

Permanent Web Client/product repository and release work remain separately
gated. The September 4 local SDK/browser/Files/data/Arcade prototype authority
above does not select those permanent products. Arcade remains an optional
application fixture, not an MVP dependency or first-product selection.

## Hard holds

- No EAS carrier, kind table, Type/Record formula, Principal/KEL mechanism,
  Lens grammar, index layout, Realm descriptor, or contract split is frozen.
- No Commons venue or canonical EFS home chain is selected.
- No v1 compatibility, migration, coexistence, or legacy-read requirement.
- No durable Arcade, EAP, Nanda, or other production seed before the relevant
  semantic IDs and reconstruction contracts freeze.
- No product implementation is authorized by the disposable MVP-C0 Core/Files
  control or by its future SDK/acceptance overlays.
- Upgradeable prototype contracts are acceptable; silent reinterpretation of
  old admitted data is not.

## Status

The constitution and Core candidate remain `#status/draft`; the Files proposal
remains `#status/review`; and the two MVP-C0 documents are `#status/draft`.
Passing a disposable run produces evidence, not promotion. Any status change
still follows the owner's normal human-gated ceremony.
