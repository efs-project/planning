# Glossary

**EFS v2 in one example:** [[Designs/efsv2/efs-foundations|one place, many ways to use it]]. Quick paths:

- **What is it?** [[#Type Schema|Type]] · [[#Record]] · [[#Occurrence]] · [[#Principal]] · [[#Realm]]
- **How is it connected?** [[#Graph]] · [[#Node]] · [[#Topic]] · [[#Edge]] · [[#Reference]] · [[#Binding]] · [[#Purpose]] · [[#TAG]]
- **What am I opening?** [[#Place]] · [[#Folder]] · [[#Child mark (folder mark)|Child mark]] · [[#Named entry]] · [[#File]] · [[#Revision]] · [[#PROPERTY]]
- **Why do we see different things?** [[#Lens]] · [[#View]] · [[#Mask]] · [[#Release]] · [[#Withdrawal]] · [[#Basis]] · [[#Coverage]]

Single-file alphabetical glossary of EFS terms. Each term is an `## H2` anchor so wiki-links can target it precisely: `[[Glossary#TAG]]`.

**Growth rule.** A term whose definition exceeds ~300 words graduates to its own `Architecture/<term>.md` page; the Glossary entry becomes a 2-line stub linking to the page. Do NOT split this file into `Glossary-A-F.md` etc — section markers (`## A`, `## B`) are the splitting tool if scrolling becomes annoying.

**Source-of-truth note.** Where a term has a precise definition in the contracts repo's `specs/` or `docs/adr/`, the Glossary entry summarizes and links rather than re-stating. The contracts repo wins on contract-level precision; the Glossary's job is cross-cutting recognizability.

**Version rule (2026-08-12).** Deployed-v1 terms below are labeled explicitly.
The current EFS 2.0 vocabulary is governed by
[[Designs/efsv2/owner-rulings]] and synthesized in
[[Designs/efsv2/system-constitution]]. Candidate terms say candidate; a glossary
entry does not freeze protocol bytes.

---

## Anchor

**V1 term.** A path node stored as an `ANCHOR` EAS attestation, hierarchical via
`refUID = parentAnchor`. EFS 2.0 keeps stable linkable Topics/paths as a
requirement but has not frozen this carrier or formula.

## ANCHOR

**V1 frozen schema.** Stable path/name primitive registered on Sepolia. It is
evidence for EFS 2.0 Topics, not the active successor kind or ID formula.

## Attestation

**V1 term.** The deployed system uses EAS attestations for files, folders,
edges, and metadata. EFS 2.0 uses candidate Records, authored Occurrences, and
Realm admission; EAS may return only as an optional interoperability adapter.

## EFS Commons

Optional shared EFS Realm and/or replaceable services for public discovery,
catalogs, comments, profiles, relaying, endpoints, and other network effects.
It is not required by [[Glossary#EFS Core]], cannot mint semantic identity or
become the only index, and has no selected chain or operator.

## EFS Core

The standalone EVM protocol/contracts at the center of EFS 2.0: deterministic
semantic identities, reusable typed data, authored occurrences, Realm
admission, bounded on-chain graph indexes and Lenses, exact-byte commitments,
honest completeness, and independent reconstruction. Core never requires
Commons or EFS OS.

## EFS OS

Optional sovereign client environment above EFS Core: local/encrypted state,
accounts and recovery, rich personal Lenses, offline work, capability grants,
app installation/sandboxing, agents, and secure signing. The direct Web Client
and shared File Browser do not require the OS to boot.

## EFS Web Client

Candidate self-hostable first-party direct client for EFS Core. Its baseline is
a guest File Browser/verified-content path that can open an explicit Realm or
exact EFS link without Commons, an account, a wallet prompt, or EFS OS. “Guest”
does not mean network-anonymous.

## Backlink

The incoming direction of a link. “Which reviews point to this game?” is different from “which review does this person stand behind now?” An index entry can be historical. See [[#Reference]] and [[#Binding]].

## Basis

The snapshot and context a read is about: which deployment, block and applicable rules/index generation. Combine pages only for the same question and basis. See [[#Coverage]].

## Binding

One [[#Principal]]'s changeable answer at a [[#Position]]. Can point to a target, explicitly say “not this” or be released. Two people can give different answers in the same position. The author changes their own answer using its current revision, not the revision of a Lens winner.

## Coverage

How much of the requested question the evidence covers. Complete for Alice at one place does not mean complete for everyone. An empty page with a continuation isn't proof of absence. See [[#UNKNOWN]].

## DATA

**V1 frozen schema.** EAS attestation representing standalone file content
identity as `contentHash + size`; it is non-revocable and path-independent. EFS
2.0 does not inherit this schema or assume size is known when a Locator is first
published. See `contracts/specs/02` for v1.

## Design

A proposal for a feature or change to EFS that may span multiple repos. Lives in `Designs/` in this vault. Has a lifecycle: `draft → review → ready-for-promotion → accepted → landed | abandoned | rejected`. See [[design-system]] for the full state machine including the `rejected` (hard-veto, do not revive) vs `abandoned` (paused, may revive) distinction.

## Durable (permanence tier)

Expensive but recoverable surfaces. Includes devnet contracts, cross-package TypeScript APIs, the committed `deployedContracts.ts` shape. Karpathy-style simplicity applies; permanence wins ties. Contrast: [[Glossary#Etched (permanence tier)|Etched]], [[Glossary#Ephemeral (permanence tier)|Ephemeral]]. See `contracts/docs/agent-workflow.md` → Permanence tiers.

## EAS

Ethereum Attestation Service. It is the carrier for deployed EFS v1. EFS 2.0
does not assume EAS Core; a loss-aware import/export/projection adapter may be
added if a concrete interoperability benefit earns it.

## Edge

A connection between [[#Node|nodes]]. The two main forms for v2 exploration are declared [[#Reference|references]] inside immutable data and authored [[#Binding|Bindings]]. A tag assertion is one kind of edge. Not every hash, cursor or inferred connection is one.

## Edge (PIN, TAG)

**V1 term.** EAS attestation linking entities. PIN has cardinality one; TAG has
cardinality many. In the v2 build, many tag memberships are many [[#Binding|Bindings]], one position per thing at a Topic.

## EFS

Ethereum File System. EFS v1 is the deployed EAS-based evidence system. EFS 2.0
is the active greenfield EVM-native typed graph/filesystem design; see
[[Designs/efsv2/README]].

## Envelope

**EFS 2.0 candidate.** An immutable signed context that amortizes Principal,
actor/account authority witness, replay domain, and an ordered set of Record
leaves. It creates authored [[Glossary#Occurrence|Occurrences]] but does not
change a Record's semantic ID or automatically promise an application-level
transaction.

## ENOENT

Unix/macOS error name for “No such file or directory.” In an EFS mount it is valid only when the requested name is **proven absent** from the complete mounted lens/view at its basis. An incomplete RPC, page, author, or snapshot is [[Glossary#UNKNOWN]], not ENOENT. Windows adapters translate the same proven-absence result to the appropriate native file/path-not-found error. See [[mountable-filesystem-semantics]].

## Ephemeral (permanence tier)

Surfaces that change next commit. Includes the Scaffold-ETH-based debug UI in `contracts/packages/nextjs/`, deploy scripts, dev tooling, tests, docs prose. Karpathy's principles apply cleanly here.

## Etched (permanence tier)

Mathematically irreversible state. Includes mainnet contracts, schema field definitions (field strings hash into UIDs — change orphans prior attestations), append-only index shapes, ABI-visible function/event signatures. Subject to the 50-year test. See `contracts/docs/agent-workflow.md`.

## File

The thing whose contents can change without losing its identity. A [[#Named entry]] gives it a name here; an author's [[#Head|HEAD]] selects a [[#Revision]]. Read those answers separately. The writer of the entry, selector of the revision and publisher of the bytes needn't be the same.

## Folder

In ordinary shared navigation, a [[#Topic]] (or root) seen through Files. **New folder** says “list this path for me”, not “reserve this name”. An older created directory reached by object ID is different, not a competing meaning for the shared path. See [[Decisions|Dec 13 clarification]].

## Graph

Identifiable things and connections between them. EFS shares the public evidence, not one universal interpretation. See [[#Node]], [[#Edge]] and [[#Topic]]. An index is a way to find the evidence, not a vote for its truth. [[Designs/efsv2/owner-rulings#Explore relationships|Explore relationships]] starts at an item even when the app is unknown.

## Head

The latest state of one author's Binding, including whether it points somewhere, masks or has been released. Uppercase `HEAD` is also the particular purpose that selects a File revision. Don't confuse either with the head block of a chain.

## Kernel

In v1, the append-only lens-agnostic `EFSIndexer.sol`. In EFS 2.0, “Core” is
preferred for the whole protocol; exact contract decomposition is not frozen.

## Child mark (folder mark)

One author's statement that a folder should be listed inside its parent **for that author**: "show `docs` inside
`/efs/`". It is how a shared place gets sub-folders in a Lens view: a sub-folder shows when an author in the
reader's ordered Lens gives the first decisive yes, not a higher-priority mask. The broader Everyone listing can show other authors' positive marks, subject to its stated filter. Registered paths and marks are different lists.

- **It does not make the folder.** The folder's own record already says which parent it sits under. The mark only
  says "list it here". For a top-level word the parent is the fixed root.
- **Pinned or not.** A mark carries a number. 1 means the author pinned the folder on purpose (New folder); it shows
  even when empty. 0 means a save put it there on the way up, because the author has data inside.
- **"Not this"** masks the position for readers who follow that answer; releasing it lets the next author speak.
- **On chain** it is a statement of its own purpose, `efs/purpose/child-mark/1` (parent, child), not a tag. The word
  was ruled by the PM on 2026-12-10 and replaces the working word `subfolder`; "child" alone would read as creating
  the parent link, and "subfolder" is a file-system word on a relation that any place can have.
- **In the app** nobody sees "child mark". The words are folder, pin and hide.

Sources: `Designs/efsv2/owner-rulings.md` (2026-12-08 "which sub-folders show"; 2026-12-10 folder marks),
`Decisions.md` 2026-12-10, contracts-v2 `docs/design/folder-marks.md`.

## Layers (EFS 2.0 data layering)

**Candidate; three layers stated by James 2026-12-10, a fourth weighed the same
night and recommended by the PM and by Codex, not ruled.** Four categories of
what EFS provides, used as a test on every design and code decision: say which
one a thing sits in, and never let a higher one's need become a limit in a
lower one.

1. **EFS Data** — typed records, content identity, publication and validation;
   byte storage, commitments and locators.
2. **EFS Graph** — EFS’s property graph. In prose, use “the EFS graph” or
   “EFS’s property graph” to avoid confusion with The Graph, the external
   indexing protocol. The EFS graph includes places (Topics), tags, “same”,
   “broader”, the mark of a child
   place, and the general mechanism of an attributed statement at a place
   or another node ([[#Binding]]), plus traversal of declared [[#Reference|references]].
3. **EFS File System** — native. The file-specific rules on top of the EFS graph:
   file identities and revisions, what a file name may be, what a directory
   entry may point at, that a file's head selects a valid revision, bounded file
   operations. A versioned, chain-checked guarantee for full deployments;
   test support explicitly, not just by comparing Type IDs.
4. **App schemas** — whatever a third party registers, where it registers it.

Dependencies point down only, and these are categories, not steps: an app may
use Data, Graph or the File System directly and skip the others. Categories 3
and 4 use the same mechanism (Types and statements); the difference is the
guarantee. The File Browser, a Tags view and a Voting app are clients, not
layers. A setting spans three: its value is Data, attaching it to a place is
Graph, and its meaning and inheritance belong to whoever reads it.

This is a cut *inside* [[Glossary#EFS Core]] plus apps. It is a different cut
from the product boundaries in [[Designs/efsv2/system-constitution]] ("System
layers": Core, Web Client, OS, Commons) and does not replace them. Sources:
James's words in [[Designs/efsv2/owner-rulings]] (three sections dated
2026-12-10); [[Reviews/2026-12-10-codex-answer-layers-q8]]. Update: James chose [[Designs/efsv2/system-constitution#Native filesystem and property floor — December draft|B plus properties]]; see [[Designs/efsv2/efs-foundations]].

## Lens

A reader-selected trust policy describing whose authenticated claims contribute
to one purpose and how conflicts combine. EFS 2.0 requires a bounded public
contract profile (candidate name: Resolution Plan) and allows richer
Commons/OS policy above it. Lenses always expose basis/completeness and never
grant execution capability. The deployed v1 ordered-address list is evidence,
not the successor grammar.

## LIST

**V1 frozen schema.** A named ordered collection added by EFS Lists, paired with
[[Glossary#LIST_ENTRY]]. EFS 2.0 collection/query semantics must re-earn their
generic representation. See ADR-0044/0046/0047 for v1.

## LIST_ENTRY

**V1 frozen schema.** A single membership record in a [[Glossary#LIST]]—pure
identity; per-entry metadata was deliberately removed (ADR-0046).

## Mask

An explicit “not this” at a position (`UNBIND`). Stops fallback under the standard ordered, mask-stops policy. Not the same as [[#Release]]. The display-name convenience reader can look for another usable label; don't use that behavior for authority.

## MIRROR

**V1 schema.** A retrieval URI for DATA. EFS 2.0 uses generic Locator claims:
locations, exact content, provenance, availability, and independent custody are
separate facts, and bytes verify against already-selected exact identity.

## Named entry

An author's answer to “what goes by this filename here?” Called `FOLDER` in the contracts. Not a [[#Child mark (folder mark)|child mark]], [[#TAG]] or claim over a public path.

## Node

A thing with an identity that relationships can refer to. A Topic is a named node; a File or Record can also be a node. Different link forms support different endpoints. Not an RPC server or a new universal storage row.

## Occurrence

One publication of one Record by a Principal in a particular Realm. Alice and Bob can publish identical Records. Count the Record once and the publications separately. Older drafts describe a signed [[#Envelope]] plus leaf index; don't assume every native write carries a portable signature.

## Position

**[[#Purpose]] + [[#Subject]] + [[#Role]].** For a named entry: “what goes by this name, here?” For TAG: “does this thing belong here?” One answer per author, not one winner for the world.

## Principal

The identity whose statement this is. Distinguish the person or account, key acting for them, submitter, payer and any source author evidenced by a copy. Count Principals, not necessarily humans. Rotation, delegation and copied authorship are design goals: see [[Designs/efsv2/posting-keys-and-copied-authorship]].

## Owner (project role)

The person holding decision authority over some part of this vault — currently James (sole holder). Encodes a **role**, not an identity; the roster lives in [[authority]]. Used bare as a noun-adjunct: `owner-decision-inbox`, "the owner ruled." In documents that also discuss EFS resource ownership, write "project owner" on first mention. Not to be confused with [[Glossary#Owner (EFS resource)]].

## Owner (EFS resource)

The Principal or authority controlling a particular resource, gate or device. Public path Topics have no owner.
EFS 2.0 has not frozen which stable objects are Principal-qualified or their ID
formula. Always possessive-qualified in prose ("the container's owner", "gate
owner"). Not to be confused with [[Glossary#Owner (project role)]].

## PIN

**V1 term.** See [[Glossary#Edge (PIN, TAG)]]. EFS 2.0's candidate generic
Binding/current slot carries the surviving cardinality-one semantics.

## Place

Somewhere people can attach information. In the shared path tree that's a [[#Topic]] or the fixed root. An account Home is a separate context with its own supported operations. Same spelling on different deployments doesn't imply shared evidence. See [[#Schelling point]].

## Planning vault

This repository. Cross-repo coordination point for EFS: holds designs, kanban, glossary, architecture overviews, and onboarding. Filesystem-only contract; agents read/write `.md` directly. See vault [README](README.md).

## Promotion (of a design)

Human-gated, atomic ceremony that moves a design from `ready-for-promotion` to `accepted` and assigns it a permanent number. See [[design-system]] § Promotion ceremony.

## REDIRECT

**V1 frozen schema.** The 9th schema (ADR-0050), `bytes32 target, uint16
kind`, expresses canonical/sameAs/supersededBy/symlink relations. EFS 2.0 keeps
explicit successor/redirect evidence as a requirement but has not inherited
this schema or resolver taxonomy.

## Role

In a [[#Position]], the slot inside a purpose: a filename key, the thing tagged or a property key, for example. Not an access grant. The purpose determines how to interpret the slot.

## Resolved view

The deterministic tree/value projection produced by applying a lens, basis, evidence set, and explicit limits. A read-only EFS mount exposes a resolved view; it does not mount a blockchain as if the chain were literally a block device. See [[mountable-filesystem-semantics]].

## Revision

A File revision is a specific version of the File's contents, distinct from the File itself. A Binding revision is a counter used to reject stale edits, not a File version or a Type version.

## PROPERTY

**V2:** a standard [[#Binding]] for one key on a subject per author, e.g. a display label for a language. Check the target and expected Type. The consuming app defines what the value means; system settings keep their own authority rules. **V1:** a free-floating string placed by PIN.

## Purpose

The kind of question a Binding answers (named entry, tag, app review, etc.). An ID can be discovered without knowing its meaning. A description helps people read it but doesn't enforce a rule.

## Realm

One independently ordered EFS Core deployment and policy domain. Its descriptor
binds enough chain, deployment/genesis/config, profile, and basis information
to prevent confusion. Semantic Records may be copied between Realms;
admission, order, revocation, current bindings, authority, finality, and
completeness remain Realm-qualified.

## Record

Immutable typed data identified by its exact Type and canonical contents. The same data can be published by many authors across deployments with matching identity rules. Identity alone proves neither authorship nor availability.

## Reference

Here, a declared, checked link inside a Record. Changing it changes the Record. In the reviewed build it points to a Record, not an arbitrary endpoint. In a URL discussion “reference” can instead mean a link a reader follows.

## Release

As a Binding action: “I no longer give an answer here.” Preserves history and allows the next author under ordered fallback. It doesn't [[#Withdrawal|withdraw]] a publication.

## Schelling point

Somewhere people independently think to look without a private invitation. A shared path provides an identity for coordination, not a globally agreed meaning, owner or canon.

## Sort overlay

**V1 mechanism.** `EFSSortOverlay` uses per-parent sorted linked lists as a lazy
overlay on `EFSIndexer`. It is evidence, not the EFS 2.0 index design. See
`contracts/specs/07-Sort-Overlay-Architecture.md`.

## Subject

What a statement is about, e.g. the Topic under which an author places a file. Compare [[#Target]]. In contract code “created subject” has a narrower meaning, such as a File identity, not every possible graph node.

## SORT_INFO

**Deferred, never frozen.** Proposed during the schema freeze and explicitly left out (all deferrals are additive, so nothing is orphaned by adding it later). Docs that list it among the frozen schemas are stale — the frozen set is the 9 registered 2026-06-11 plus WHITEOUT.

## TAG

**V2:** the place you pick as a tag is a shared [[#Topic]] in ordinary navigation. Tagging means making an attributed assertion of membership there. Many things can belong; each author can change their own answer for each thing. No filename required. The current profile also supports Homes. **V1:** see [[#Edge (PIN, TAG)]].

## Target

The answer a positive Binding points to, e.g. the File named by an entry. An explicit mask has a subject and role but no positive target.

## Type Schema

**V2: exact Type.** Specifies what a Record's bytes mean, their shape, declared references and validation rule. Different meaning or shape needs a new exact Type. A family groups versions for discovery, not automatic compatibility. Which commitments belong in a lasting ID is a separate decision; don't assume later indexes or Views redefine data. See [[Designs/efsv2/type-versions-and-families]].

## Topic

A shared, ownerless place identified by a path of words. `/ethereum/merge/` and `/git/merge/` are different Topics using the same final word. A word page can show both without merging their contents. A place in one Realm does not include other Realms' data by default. The fixed root `/` is a place, not a taggable Topic in the reviewed contracts.

## Tombstone

A short stub replacing a landed design's body. Points at the canonical ADRs/specs that resulted from the design. Keeps `DESIGN-NNNN` references resolvable forever. See [[design-system]] § Designs lifecycle.

## Tri-sync invariant

The rule that a design's status must agree across three locations: prose `**Status:** X`, tag `#status/X`, and (post-promotion) filename `NNNN-<slug>.md`. All three change in the same commit. **Canonical definition: [[design-system]] § Tri-sync invariant.** Mechanical check: `scripts/tri-sync-check.sh`.

## UNKNOWN

An EFS resolver result meaning the available evidence is insufficient to prove presence or absence at the requested lens and basis. It is not a POSIX errno. A strict mount maps it to an explicit retry/I/O failure and never to [[Glossary#ENOENT]], a missing xattr, or silent lower-priority lens fallthrough. See [[mountable-filesystem-semantics]].

## View

A recipe for **which Types and relationships**, **what to load for each result**, and **how to display it**. Files, Gallery and Governance can look at the same place. A [[#Lens]] selects whose statements count; the [[#Resolved view|result]] is not the recipe. A proposed Type-level “Data View” is a compatibility interface, not this UI concept. See [[Reviews/2026-12-12-data-pane-and-voting-demo]].

## WHITEOUT

**V1 frozen schema.** Additive 10th schema (ADR-0055), a cross-lens per-name
negative mask that hides without mutating what it shadows. Negative masks remain
Lens/filesystem evidence; EFS 2.0 has not frozen this schema or fold.

## Withdrawal

Ends the active status of one publication. Doesn't erase the Record, other publications or history. Does **not** release the author's Binding. See [[Reviews/2026-12-07-collective-moderation-contract-audit]].

## Worktree

A git worktree under a repo, used to isolate per-task work without affecting `main`. Convention: `/efs/<repo>/.worktrees/<slug>`. See [[design-system]] § /efs/ agent home and [[repo-map]].

## xattr / extended attribute

Host filesystem name/value metadata attached to a file or directory. Resolved public scalar EFS properties and fixed diagnostics can project read-only to Linux/macOS xattrs and Windows EAs under bounded `user.efs.*` names. Xattrs are not the canonical or lossless EFS property system: they cannot portably carry arbitrary keys, multi-valued claims, provenance, grades, losing candidates, or unbounded enumeration. See [[mountable-filesystem-semantics]].
