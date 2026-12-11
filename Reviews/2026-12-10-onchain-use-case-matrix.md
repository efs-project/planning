# On-chain use cases against v2: what must be in at genesis

**Date:** 2026-12-10
**Status:** PM analysis for review; not a ruling. Rows marked "dev to confirm" are not verified.
**From:** `pm`, Claude Fable 5.2, session `v2-m1-integration`
**Basis:** planning `983413d`; contracts-v2 places branch `7e18e28`; contracts (v1) `c6b4075`; sdk-v2 `80bb3de`. Inspected source, not deployment evidence.

#status/review #kind/review #repo/planning #repo/contracts #repo/sdk #topic/efsv2 #topic/requirements

## 1. What was asked

James, 2026-12-10, on the minimum file-system guarantee: *"B seems fine for now but does this prevent us from doing
C before mainnet freeze? I worry we will make decisions now that cause problems for us later. We need to ensure all
onchain use cases we know about (which planning definitely contains) are accounted for."*

This page lists every on-chain use case found in the vault (Appendix A, 92 rows) and everything v1 gave a contract
(Appendix B), groups them by what they need from the chain, and marks each need as one of:

- **Kept:** the chain already keeps what it needs; only a library, a reader or a test is missing.
- **Later:** nothing permanent is needed; a reader, library or new Type can ship at any time.
- **Genesis:** it needs something that cannot be added later without regenerating or paying to rebuild history.

## 2. The test

Four kinds of thing are fixed once a lasting Realm exists:

1. a permanent name (a purpose word, a Type name, the refused characters of a name);
2. the shape of a record or a statement (its fields);
3. a list the chain keeps from the first write (adding one later means building it from history; the upgrade map
   measured about 479,000 gas per file for one list added to a million-file Realm, one measurement, not a price list);
4. a rule the chain or the kernel applies to a write (a law, an acceptance hook, who counts as the author).

Everything else is code that reads what is kept, and can be added or replaced later.

## 3. What the chain keeps today (read by the PM in `src/index/RealmIndex.sol` at `7e18e28`)

**For a statement of any purpose** (`_foldBind`, `_foldScope`):

- its history, per author and position;
- per author, the list of that author's entries at a subject, with which are live (`scope`, `live-scope`); this is
  what "read under a list of authors I name" uses;
- per author, where they used a role (`role-scope`);
- across all authors, who points at a target under a purpose, with a live count (`backlink`, keyed purpose and target).

**Only for TAG and FOLDER** (`_authorsList`, `_firstStatementLists`): everyone who made a statement at a position
(`position-authors`, with a live yes-count); every position at a place (`place`); for TAG, the places a thing is
tagged (`role-places`) and the lists below a topic.

**Only for HEAD:** everyone who published a version of a file (`head-authors`).

**For every fresh record:** by Type, by author, and by (Type, reference slot, referenced record).

In plain words:

- "Under authors I name" works for every purpose: properties, same-as, marks, an app's own word.
- "By anyone" works for tags, named entries, file versions, anything that points at a known target, and any typed
  record that references a thing.
- "By anyone" does **not** work for: who set property key K on node S; every property on S; same-as and broader
  statements at a topic; folder marks (until places step 2); an app's own purpose word, by position or by place.

The last line is the main genesis-sensitive fact. v1 had the same limit for properties (its property read was per
attester), so nothing is lost against v1; the question is whether v2's everyone view needs more.

## 4. The needs

Numbers in the second column are rows of Appendix A; "v1 A…" are rows of Appendix B.

| # | Need | Use cases | v2 today | Class | Owner and next step |
|---|---|---|---|---|---|
| 1 | Write files, folders, tags, properties and marks as a contract | 1, 2, 3, 7, 13, 14, 16, 78, 79, 81 | Builders exist in `src/lib`. Only a contract's own-Type writes are proven by a test; no contract has written a file, folder or tag | Kept, **test before genesis** (a law or kernel obstacle found late would be a genesis problem) | Contracts dev's consumer pack; started (`examples/OnchainFiles.sol`) |
| 2 | Resolve a name under named authors and read the bytes | 1, 19, 20, 21, 34, 35, 36, 46, 73 | `lookupName`, `resolveRecord`, `bodySlice` exist; two calls, no helper, no contract test | Kept; library and test | Consumer pack |
| 3 | Resolve a many-part path in one call | 34, v1 A5 | Only through the HTTP-shaped gateway. v1 had no typed helper either | Later (library) | Consumer pack |
| 4 | List a folder under named authors, paged, at a pinned state | 11, 15 | `listDirectory` with a basis | Kept | Test and gas figure |
| 5 | List a folder or a tag by anyone | 10, 17, 61 | Tags and named entries at topics and homes: kept, with a reader. Folder marks: not until places step 2 | Genesis, in hand | Places step 2 |
| 6 | Everyone's versions of a file | 62 | List kept from genesis; no reader contract | Kept; reader later | Note in the layer check |
| 7 | Read and set a property under named authors (a display name, a config value, an address) | 18, 19, 20, 21, 23, 24, 25, 26 | Works through `LensReader.resolve`; no helper, no contract test, no bundled read | Kept; library and test | Consumer pack; now part of the floor |
| 8 | Properties by anyone: who set key K on S; every key on S | implied by an everyone view of display names | **Not kept** (section 3) | **Genesis-sensitive** | Contracts dev prices it; the PM rules "which all-authors lists exist from the first kept Realm" |
| 9 | Settings nearest-folder-first | 4, 22 | No code. A place's parent is readable from its record | Later (reader), needs need 7 only | Guarantee C; after the floor |
| 10 | "Same as" and "broader" | 4, 54 | Writable. "What points at X" is kept for anyone. No reader merges; statements at a topic by anyone are not kept | Later for merging under a Lens; **genesis-sensitive** for merging in the everyone view | Dev to confirm; same ruling as need 8 |
| 11 | Backlinks by anyone: who points at X, by relation; records naming an address | 50, 51, 52, 53, 54, 59 | Kept for statements (purpose, target) and for records (Type, slot, referenced) | Kept | Dev to confirm coverage when the target is an address or a file subject |
| 12 | Given a hash, find the file | 44, 55 | A `digest` list exists | Kept | Dev to confirm; test |
| 13 | Enumerate by Type; everything an author wrote | 56, 57 | Records: by Type and by author. Statements by author need the subject | Kept for records | Dev to say what "everything an author stated" costs today |
| 14 | Live counts usable in a gate | 40, 58, 63, 69 | Tags and named entries: yes. Anything pointing at a target: yes. An app's own word by position: no | Kept in part; rest is need 8 | The "counts in gates" conflict in the designs is a design question, not a chain gap |
| 15 | Lists: is X on list L in one read, list L's members, which lists hold X | 38, 40, 49, 53, v1 A15 | No Lists in v2 (deferred) | Looks **later-safe** if a membership is a statement by the curator: one read under the curator, members from the curator's entries, "which lists hold X" from backlinks | Dev to confirm with a sketch and one test before genesis, because if it is wrong it is a genesis miss |
| 16 | Sorted views | 83, v1 A16 | None | Later (a contract of its own); wide sorted folders in a contract are already ruled out | Parked |
| 17 | A folder listing filtered by tags; tag AND | 64, v1 A9 | Returns UNSUPPORTED | Later (reader over kept lists) | Parked |
| 18 | A contract's own Lens: plans of 1 to 64 authors in bounded gas; stored plans | 28 to 33 | 64 authors per call; no stored plans | Later (periphery) | Gas figures at 1, 8, 32, 64 owed |
| 19 | Live, revoked or expired | 37, 45 | Release, mask and withdraw exist. Whether a statement can carry an expiry is unknown | **Genesis-sensitive** if an expiry field is wanted | Dev to state |
| 20 | A Type's own acceptance rule; a rule with side effects (paid unique issuance) | 80 | A per-Type rule runs at admission. Whether it may change state is unconfirmed; two designs disagree | **Genesis-sensitive** (kernel) | Dev to state what is built and what is reserved |
| 21 | Authorship a contract can check: smart accounts, session grants, "was key K valid then" | 85, 86, 87 | Principals for wallets and contracts. Grants and ERC-1271 authors unconfirmed | **Genesis-sensitive** (kernel) | Dev to state |
| 22 | Large files: bytes a contract can read, a byte range | 70, 71, 72, 77 | Span tree; chunk serving through the gateway; no typed range read with a caller's budget | Kept; library | Consumer pack (Codex asks that this be explicit in the floor) |
| 23 | NFT `tokenURI`; ranking several storage locations | 73, 74, v1 A7 | One location per descriptor; no ranking under a Lens | Later if locations are statements; ruled a requirement in v1 days | Dev to confirm the shape allows it |
| 24 | `web3://`, including shared paths | 75, 76 | Serves homes; shared paths answer 501 | Later if the gateway is replaceable | Dev to confirm from the upgrade map |
| 25 | A contract checks "this deployment has File System version N" | 5, 6 | `describe` and `facetVersion`; no single version | Later, but cheap to include now | Consumer pack |
| 26 | Copy to another chain keeping the original author | 27, 91 | Import is a reserved stub | **Genesis-sensitive** (what is signed, which signatures are kept) | Dev to state what is reserved and whether it is enough |
| 27 | Live contract files (a path names a contract getter) | 82 | None | Later (a new Type) | Parked |
| 28 | Is X under /pizza; a place's parent | 12 | Parent is in the record | Later (library) | Consumer pack, small |
| 29 | Check a value, then write, atomically | 16 | The expected revision and the guard | Kept | Covered by need 1's test |
| 30 | Names: refused characters in file names; the word fold; top-level names for other data | 92 | The 2026-12-08 delimiter list is not in the chain's rule; the fold is interim; no top-level name is reserved | **Genesis** | James (file-name list); the fold generator; a leading `~` already keeps room for system names |
| 31 | A shared system identity (v1 A2) | none in v2 designs | Dropped by design: the author is the wallet or the app's contract | Not a gap | None |
| 32 | Polls and votes | 89, 90 | The vote contracts read no EFS state on chain | Not an EFS need today | None |

## 5. The genesis-sensitive list, for the contracts dev's layer check

Each needs one of: "built, here is the test", "reserved, here is how it is added later", or "not possible later, decide now".

- **G1. All-authors lists beyond tags, entries and file versions:** properties (need 8), same-as and broader (need 10),
  an app's own purpose word (need 14). Price "every purpose" against a chosen set, per first statement.
- **G2. Lists** (need 15): confirm the three reads work from kept lists, with one test.
- **G3. Expiry** on a statement (need 19).
- **G4. Acceptance rules with side effects** (need 20).
- **G5. Authorship:** grants, session keys, ERC-1271 authors, key history (need 21).
- **G6. Cross-chain copy:** what is reserved (need 26).
- **G7. Coverage of the kept lists:** backlinks to an address or a file subject; hash to file; an author's statements (needs 11 to 13).
- **G8. Storage locations as statements** (need 23).
- **G9. Names** (need 30).
- **G10. Which readers and the gateway can be replaced in place** (needs 3, 9, 17, 24); the upgrade map should already say.

## 6. For James, when the dev's answers are in

1. The final refused list for file names (a plain options question; it is on the board).
2. Which of the things v1 gave contracts and v2 does not plan now must exist before the freeze: lists, sorted views,
   a tag-filtered folder listing, ranking several storage locations.
3. Whether the everyone view should show display names and settings from anyone (G1 decides the cost).

## 7. Limits of this pass

- The two inventories were made by Opus readers. The PM spot-checked them and verified section 3 in source. Rows
  marked "dev to confirm" are the readers' or the PM's reading, not a test.
- Not read in full: `Daily Notes/`, two long design files (grepped only), and the 2026-08-26 consumer-tournament lab
  (on a branch, not in the vault).
- Open conflicts the readers found in the designs: counts in gates (never, or pay for it); whether a Type's rule may
  change state; ERC-1271 (never, fixture-gated, or required); whether settings inheritance belongs in contracts at all.

## Appendix A. Every on-chain use case found in the vault (an Opus reader's report, spot-checked)

I found 92 distinct on-chain use cases in the planning vault, listed below. I read the main `Designs/efsv2/` documents, `owner-rulings.md`, `Decisions.md`, `Ideas.md`, the Glossary and the Manifesto myself. Two read-only search passes covered `Reviews/`, `Brainstorms/` and the other `Designs/` folders. I spot-checked a few of their citations, not all of them. No files were changed.

Paths are relative to the vault root. Abbreviations: **E2/** = `Designs/efsv2/`, **R/** = `Reviews/`, **AUD/** = `Reviews/2026-07-10-onchain-audit-corpus/`, **UC** = `Reviews/2026-07-25-joined-fs-pass-corpus/use-cases.md`, **OR** = `E2/owner-rulings.md`. Strength is **REQ** (must, ruled, or north star), **DES** (part of a design) or **IDEA**.

### 1. Use-case inventory

#### A. Files and folders from a contract (the 2026-12-10 north star)

| # | Use case | On-chain actor | Needs from EFS | Source | Strength |
|---|---|---|---|---|---|
| 1 | One contract writes a config file at a named place; a second contract resolves it under fixed authors and uses the bytes. Proposed as a permanent gate test. | two third-party contracts | write a file at a name; resolve under an explicit author list; read a file's bytes by path | R/2026-12-10-codex-answer-layers-q8.md:33,61,71; Decisions.md 2026-12-10 ("first on-chain experiment case") | REQ (direction) |
| 2 | Contracts use "our SDK" (a Solidity library) to read and write files and do basic folder tasks. | any third-party contract | write a file at a name; list a folder; make, rename, move or remove a folder entry | OR "Anything vital must work on chain" (~l.1329) | REQ |
| 3 | Guarantee B: files, basic folder tasks and reading a tag are promised to contracts. | any contract | the above, plus read a tag | OR "minimum file-system guarantee" (~l.1356) | REQ (B for now) |
| 4 | Guarantee C must stay possible: inherited settings, "same as" merging, the everyone view, range reads of big files. | any contract | read an inherited setting; follow "same as"; resolve across everyone; read a byte range | same, and R/2026-12-10-pm-to-codex-handoff.md:24,30 | REQ (do not block) |
| 5 | The File System is shipped in every Realm, with the same ids on every chain and checked by the chain, "so a contract can depend on it". | any contract | version and capability guarantee | Glossary.md "Layers" (~l.130–140); OR "Three layers or four" | DES (not ruled) |
| 6 | A contract checks on chain that a deployment provides "File System version N". | consumer contract | read the File System version | R/2026-12-10-codex-answer-layers-q8.md:61,73 | DES |
| 7 | `NativeApp.sol` creates a subject, publishes and binds it under a name in one step, then reads it back. | app contract | write a record; write a file at a name; read it back | R/2026-11-24-m1-integration-brief.md:13,169; R/2026-12-04-v1-v2-parity-matrix.md:202 | DES (built) |
| 8 | A packaged Solidity read library (`EfsFiles` read half) is owed. | third-party contracts | read file bytes by path; list a folder | R/2026-12-10-parallel-work-board.md:26,31 | REQ (owed) |
| 9 | "Layer check": every core feature says whether a contract can use it, with a test and a gas figure. | process over all contracts | — | OR (~l.1340); pm-to-codex-handoff.md:30 | REQ (process) |
| 10 | A contract lists a folder across all authors. The audit calls this "the one place composability forces an on-chain index". | any contract | list a folder, resolve across everyone | AUD/filesystem-ops.md:78; E2/onchain-completeness.md §2a | REQ |
| 11 | A contract lists one author's children; v1's `lensSelf`/`readAs` style. | any contract | list a folder under explicit authors | AUD/keep-demote-line.md:41; Designs/sdk-architecture.md L1116–1125 | REQ |
| 12 | A contract checks containment: X's parent, and is X under `/pizza`. | any contract | bounded walk up parent links | E2/onchain-graph-queries.md §2, §4.4; AUD/filesystem-ops.md:77 | REQ |
| 13 | A contract makes, places and removes folders and files (`mkdir`, `place`, `unplace`), with the contract as author (v1). | app contract | make or remove a folder entry; contract as author | Designs/sdk-architecture.md O1–O6 L117–127, L1044–1060 | REQ (v1) |
| 14 | Router preconditions: create-if-absent, rename, move and unlink checked across the effective namespace. | `FilesRouter` / executor contract | make, rename, move or remove an entry; executor-bound consent | E2/hierarchical-files-and-folders.md §8.2 (l.1263–1290) | DES |
| 15 | A contract finishes a paged folder listing while unrelated writes land; every page stays under 2^24 gas. | any contract | list a folder at a pinned state | R/2026-09-12-efs-path-decision/core-closeout-query-plan-20260915.md:5; b0-realm-admission.md:404 | DES/REQ |
| 16 | A third-party contract checks a source revision, then atomically writes its own child and moves a head with compare-and-swap. | app contract | read the current entry; write at a name; move a head | R/2026-09-12-efs-path-decision/compact-prototype-results-20260914.md:158 | DES (demonstrated) |
| 17 | A sub-folder shows when a lens author marked it ("child mark") or has data inside it. | contract or reader | read a tag (the mark); list a folder | OR 2026-12-08 late night; Decisions.md 2026-12-10 folder marks | DES |

#### B. Settings, properties and config

| # | Use case | On-chain actor | Needs from EFS | Source | Strength |
|---|---|---|---|---|---|
| 18 | A contract sets and reads a property in code, under an explicit author list. A node's display name is a property. | any contract | read or write a property | OR "Properties are core in v2" (~l.1383) | REQ |
| 19 | A protocol contract reads `/protocol/fees` through a pinned author plan (council, then Alice). A treasury must pin the plan. | treasury or protocol contract | resolve under an explicit author list; read a setting | E2/core-architecture-candidate.md "Worked example" (~l.577) | DES |
| 20 | Apps share config at well-known paths (`/swaps/maxSlippage`); the reader chooses whom to trust (user, DAO governance, itself). | DeFi or app contract | read a setting under explicit authors | Designs/sdk-architecture.md L1225–1231 | DES |
| 21 | A lending protocol reads another team's risk parameters (`/apps/com.aave.v3/risk-params`) and decodes them. | lending protocol | read a property as raw bytes; read a typed field | Designs/sdk-architecture.md L1222, L1235 | DES |
| 22 | Settings cascade nearest-folder-first (`/microsoft/windows/logo` falls back to `/microsoft`), over a fixed author list (user, OS maintainer, EFS defaults), never the lens. | reader; contract under guarantee C | read an inherited setting | Ideas.md "Settings inherit down a path"; OR 2026-12-08 "Settings are not read through the lens list" | REQ (cascade ruled; contract use under C) |
| 23 | A place's config picks its view and which addresses to load. `/humanode/` is shown through the community DAO's config file. | reader / DAO | read a setting at a place under an author | OR 2026-12-08 "Answers on the shared-paths model" Q3; "One place, many views" | DES |
| 24 | A user's default lens list and OS maintainer are saved on chain and read by a new device. | reader | read a setting | OR 2026-12-08 "A saved lens list…" | REQ (stored on chain) |
| 25 | Bundled property reads in one call (`getProperties`, `getFileInfo`) "serve on-chain clients in one call". | view contract | read several properties | Designs/sdk-read-surface.md L19, L137–143; Designs/mirror-scheme-policy.md L59 | REQ (v1) |
| 26 | Generic Core must express "contract configuration" without app-specific contracts. | any contract | Types plus indexes | E2/system-constitution.md (~l.284–290) | REQ |
| 27 | Microsoft's config subtree is copied to a fresh L3; a contract there reads it natively and gates on a checkpoint age (`require(age ≤ 7 days)`). | L3 gate contract | read a setting; freshness or checkpoint; expiry | E2/read-lens-spec.md §9.C; E2/apps-cookbook.md pattern 7 | DES |

#### C. Contract lenses and author-list resolution

| # | Use case | On-chain actor | Needs from EFS | Source | Strength |
|---|---|---|---|---|---|
| 28 | A contract resolves one slot through plans of 1, 8, 32 or 64 authors in bounded gas; a caller-supplied plan cannot authorize that caller. | any contract | resolve under an explicit author list | E2/system-constitution.md acceptance table "Contract Lens"; OR "Smart-contract-usable Lenses remain a Core requirement" | REQ |
| 29 | Gate profile: owner-pinned plan, fail-closed, stops when an author relinquishes; quorum combiner `THRESHOLD`. | gate contract | resolve under explicit authors; revocation-aware count | E2/lens-spec.md §1 CORE tier, §3 | DES |
| 30 | A plan is stored as immutable code at a content-derived address and read with `EXTCODECOPY`. | consumer contract | read a stored plan | E2/lens-spec.md §2.3 | DES |
| 31 | A lens-resolving view contract where the first author with content wins (like v1's `EFSFileView`). | view contract | resolve under an author list | AUD/read-resolution-lens.md:31 | DES |
| 32 | Contract author list targeting 64 entries of Principals (not keys). | Core resolver | resolve under explicit authors | Designs/web-client-os/README.md L69–71 | DES |
| 33 | A contract builds its own author list (`lensSelf`, `lensFollowing`, `lensWithDefaults`), including a user's device-key list. | app contract | read a list; assemble an author list | Designs/sdk-architecture.md L1257, L1263–1268 | DES (v1) |

#### D. Point reads and gates on a known key

| # | Use case | On-chain actor | Needs from EFS | Source | Strength |
|---|---|---|---|---|---|
| 34 | Resolve a path or name inline in a contract. | any contract | resolve a path | E2/onchain-completeness.md §2a; AUD/critic.md:37 | REQ |
| 35 | Read the active placement at a slot; O(1) `hasActiveEdge(X, D)`. | any contract | read the current entry | E2/onchain-completeness.md §2a | REQ |
| 36 | Point reads of contentHash, size, type and name. | any contract | read a typed field | same | REQ |
| 37 | Is a record revoked; LIVE/REVOKED/STALE grading against `block.timestamp`. | gate contract | revocation and expiry | same; E2/read-lens-spec.md §3.3 | REQ |
| 38 | List membership test in O(1), plus forward listing of members. | gate contract | list membership | E2/onchain-completeness.md §2a | REQ |
| 39 | Single deny check against a small declared deny set; advisory deny fails closed. | gate contract | point reads over a closed set | E2/read-lens-spec.md §3.4; AUD/read-resolution-lens.md:74 | REQ/DES |
| 40 | Folder-gated mint: mint only to addresses on a curator's member list. | mint contract | list membership under one author | UC G-DAPP-1 (§2.12) | REQ |
| 41 | Reference `EFSGate` contract: gate on a claim or on list membership. | third-party contracts | point reads; check authorship | R/2026-07-07-efsv2-corpus/native-kernel.md:405; E2/read-lens-spec.md §9.C | DES |
| 42 | A marketplace pays a referral if a whitelisted reviewer left a review; a game admits players endorsed by N guild officers (about 40k gas shown). | marketplace or game contract | read a typed field under explicit authors | R/2026-07-07-efsv2-corpus/app-grounding-infra.md:347–366; R/2026-10-20-contracts-v2-design-record/analysis/design-types-data-abi.md:55 | DES |
| 43 | "Reviews at a place": a contract checks whether a lens author rated file F at least 4 and acts on it. | second-app contract | typed field; list by Type at a place | R/2026-12-10-browsable-resources-pm-review.md:64–70; Decisions.md 2026-12-10 | DES (proposed experiment) |
| 44 | Escrow releases payment on an attested deliverable after a challenge window. | escrow contract | verify by hash (`contentHash → file`); check authorship | UC G-DAPP-3; R-QC3 | REQ |
| 45 | Package or deploy gate: `foo@1.2.3` has integrity X, is not yanked, and comes from publisher P; deny-list subtraction. | CI/deploy or installer contract | current entry; revocation; deny set | app-grounding-infra.md:261; E2/read-lens-spec.md §9.B | DES |
| 46 | A paid consumer reads known immutable data and checks `keccak(type, body) == expectedRecordId`. | consumer contract | verify by hash; typed record | R/2026-09-12-efs21-onchain-known-record-preflight.md:5–20 | DES |
| 47 | Credential and award point gates use the issuer's current binding and return true, false or unknown. | game or app gate | typed record; check authorship | E2/layered-type-system-and-data-abi.md (~l.936); E2/system-constitution.md EAP fixture | DES |
| 48 | Independent Solidity consumer picks the exact Type, rule and activation plus an approved lens, with no web server and no hooks during reads. | consumer contract | typed field; resolve under authors | E2/data-model-readiness.md:120 | REQ (gate) |
| 49 | Curated lists: a third-party contract reads exact membership and a selected target without scanning the Realm. | third-party contract | list membership; current entry | E2/prototype-implementation-plan.md P1 step 4 | DES |

#### E. Reverse lookups, enumeration, tags and counts

| # | Use case | On-chain actor | Needs from EFS | Source | Strength |
|---|---|---|---|---|---|
| 50 | General backlink: "who points at X", any author, paged. | contracts, bounded readers | backlinks | E2/onchain-graph-queries.md §4.1; E2/onchain-completeness.md R1; OR 07-15 A | REQ (ruled) |
| 51 | Backlinks filtered by relation type, and targets under a relation type (e.g. a royalty router reads `basedOn`/`supersededBy`). | royalty or derivative contract | backlinks by relation type | E2/onchain-completeness.md R2/R4; AUD/attack-onchain.md:64 | REQ |
| 52 | Records naming address R. | contracts | backlinks to an address | E2/onchain-completeness.md R3 | REQ |
| 53 | Which lists contain X. | contracts | reverse list membership | R5; OR 07-15 B | REQ (ruled) |
| 54 | Cited-by: which redirects / "same as" point at X. | contracts | backlinks; follow "same as" | R6; OR 07-15 B | REQ (ruled) |
| 55 | Given a sha256, find the file on chain. | contracts | verify by hash; reverse hash lookup | OR 07-15 item 13; UC R-QC3 | REQ (ruled) |
| 56 | List every record of a given Type, paged (EAS `Indexer` style); optionally list all Types. | contracts | enumerate by Type | OR 07-15 item 12; E2/system-constitution.md "On-chain graph and indexes" | REQ (Type list optional) |
| 57 | Enumerate my own records (`ls ~`, self-restore; an estate executor enumerates everything an author wrote). | bounded reader (contract unclear) | enumerate by author | E2/onchain-completeness.md R8; OR 07-15 D pending; UC R-QC4 | REQ (mechanism pending) |
| 58 | Revocation-aware live counts ("at least N citations, mirrors or holders"); quorum gates. | gate contract | count tags or records | E2/onchain-completeness.md R10; UC R-QC5; OR (~l.182); E2/lens-spec.md §3.4 | REQ (see ambiguity 1) |
| 59 | Enumerate all records referencing one object, complete, with no indexer (e.g. poll votes). | contracts, verifiers | backlinks with completeness | UC R-QC7, R-CR2; Brainstorms/2026-07-24-codex-folder-voting-use-case.md:485 | REQ |
| 60 | Mandatory automatic indexing: anything written through EFS is indexed so contracts can query it. Type creators declare equality, reference and backlink indexes. | all contracts | typed backlinks; equality lookup | OR 07-15 item 12 "RULED"; OR 09-10 "Type creators choose…"; E2/system-constitution.md | REQ |
| 61 | Everyone's view of a tag ("view all /nsfw/") needs a list of every tag on a topic by anyone. | contract or reader | resolve across everyone; read tags | OR 11-25 "Tags — view-all is a core use case" | REQ |
| 62 | An everyone's-versions list per file, kept from genesis. | contract or reader | resolve across everyone | OR 11-26 "keep the everyone's-versions list" | REQ |
| 63 | A signed number on every tag (+/−); the chain counts yes votes per (place, thing). v1: count votes and an average on chain for moderation. | readers; moderation contract | read or count tags | OR 11-25 T-4; Decisions.md 2026-12-03 | REQ (v1 count); v2 open |
| 64 | Tag AND over a few tags, bounded by the rarest tag, on chain. | view contract | read tags; point probes | E2/onchain-completeness.md §2c; Designs/media-library/query-and-indexing.md L92–131 | DES (media: REQ "try on-chain first") |
| 65 | Synonym merging, search and autocomplete tried "in contracts" before falling back to The Graph. | contracts | tag metadata reads | OR 11-25 T-2 | IDEA (stated as wish) |
| 66 | "Who else contributed here" with no lens, for an app's own purpose word. | contracts, readers | resolve across everyone; backlinks | Decisions.md 2026-12-10 ("one contract limit is expensive later"); browsable-resources-pm-review.md:48 | DES (open, genesis-sensitive) |
| 67 | Known-reviewer subscriptions for EFS Git: read heads of known revisions times subscribed reviewers. | forge or view | point reads; backlinks | R/2026-12-07-collective-moderation-contract-audit.md:16–20 | DES |
| 68 | Media library: exact id, digest, single tag, typed backlinks and live counts on chain before using The Graph. | Core / bounded query contracts | backlinks; count tags; verify by hash | Designs/media-library/owner-rulings.md L25; query-and-indexing.md L32–37 | REQ (owner ruling) |
| 69 | Arcade star = tag from a burner, un-star = revoke; counting unique starrers has no on-chain path today. | EFS contracts | count tags | Designs/arcade/curation-and-social.md L47–55 | DES |

#### F. Bytes, `web3://` and NFTs

| # | Use case | On-chain actor | Needs from EFS | Source | Strength |
|---|---|---|---|---|---|
| 70 | `contractReadable` floor: the author requires bytes a contract can read; a contract reads chunk i in bounded gas. | any contract | read a byte range | E2/large-file-uploads.md "James rulings" 1; UC R-BA5 | REQ (ruled) |
| 71 | "If a contract can't read it in bounded gas, it's off-chain"; contracts read file metadata from state. | any contract | read a typed field (hash, size, mirrors) | OR 07-15 item 16 | REQ (ruled definition) |
| 72 | Large-file upload: anyone submits chunks; the `missingChunks` bitmap lets anyone resume. | EFSBytes contract | write bytes; read upload state | E2/large-file-uploads.md §1.3–1.5; Designs/clientv2/wallet-and-actions.md L193 | DES |
| 73 | NFT `tokenURI` builds from the primary-mirror read plus SSTORE2 bytes on the NFT's own chain. | ERC-721/1155 contract | read the current entry; read file bytes | E2/apps-cookbook.md pattern 6; E2/codex-kinds.md:28; UC G-DAPP-2 | REQ |
| 74 | On-chain best-of-N mirror ranking (web3, then ipfs, then https fallback) for renderers. | router or NFT renderer | list mirrors; rank | OR 07-15 C; E2/onchain-completeness.md R7; UC R-BA2 | REQ (ruled) |
| 75 | `web3://` gateway (ERC-5219/6944/7617) serves paths, object and revision links, chunked pages and range reads. | gateway contract | serve over `web3://`; read byte ranges | E2/hierarchical-files-and-folders.md §2.4, §6.3; Designs/web3-standards-compliance.md L22–42 | DES (built; must handle N chunks) |
| 76 | The gateway serves shared paths (`web3://…/humanode/test.txt`), which answer 501 today. | gateway contract | serve over `web3://`; resolve across everyone or a lens | OR "Three layers or four" muddles; R/2026-12-08-shared-paths-options.md:91 | DES (gap noted) |
| 77 | A NFT renderer or contract consumer verifies a byte range through the span tree; a contract accepts a KZG opening for blob chunks. | any contract | verify by hash; read a byte range | browsable-resources-pm-review.md:51; R/2026-07-07-large-upload-corpus/forward-compat-da.md:176 | DES / IDEA |

#### G. Writes from contracts, acceptance hooks and live files

| # | Use case | On-chain actor | Needs from EFS | Source | Strength |
|---|---|---|---|---|---|
| 78 | A DAO archives proposals at `/dao/proposals/<id>`; an NFT contract pins a metadata set in one transaction; a registry records provenance. | DAO, NFT or registry contract | write files at names; contract as author | Designs/sdk-architecture.md L994–1042 | DES (v1) |
| 79 | v2: a contract writes "as itself", with the app write and the EFS write atomic and the caller correctly attributed. | consumer contract | write a record; check authorship | Designs/sdkv2/developer-journeys.md L77; repository-and-distribution-plan.md L231 | REQ (M2) |
| 80 | Schema developers supply code that must approve acceptance: read-only `STATICCALL` or stateful `CALL` (paid unique issuance, e.g. RPG outfit). | app rule contracts | react to a write (hook) | OR 09-10 "arbitrary developer validation code"; E2/programmable-type-acceptance.md (~l.114–140); E2/system-constitution.md | REQ (outcome ruled) |
| 81 | An app contract wraps the EFS write to add side effects (a counter); a coordinator submits two signed envelopes atomically. | app or coordinator contract | write records | app-grounding-infra.md:366; R/2026-07-10-fs-pass-corpus/consistency-atomicity-longtail.md:150 | DES |
| 82 | Live contract files: a path names a descriptor, and readers call the provider's getter with bounded `STATICCALL` (e.g. a producer publishes `/swaps/eth-usdc`). | provider and consumer contracts | resolve a path; read a typed descriptor; live call | E2/hierarchical-files-and-folders.md "Live contract files" (l.90); R/2026-09-12-efs21-live-contract-files.md; browsable-resources (l.150–156, 235) | DES (owner-directed exploration) |
| 83 | Sorted overlays call a third-party `ISortFunc` comparator. | sort contracts | sorted list enumeration | Designs/sdk-architecture.md L600–641 | DES (v1, not carried) |
| 84 | Upload-gateway contract, an L1 schema registry, and a `quoteAttestGas` view (v1 brainstorm). | various | other | Brainstorms/2026-05-26-bs-system-design-perspectives-v1-contract-surface-from-n-angles.md:38,292–320 | IDEA |

#### H. Identity and authorship

| # | Use case | On-chain actor | Needs from EFS | Source | Strength |
|---|---|---|---|---|---|
| 85 | Signer gate (`ecrecover` against the identity), persona forward check, encryption-key read; "was key K valid at position P". | gate contracts | check authorship (current and historical) | E2/onchain-completeness.md §2a; AUD/critic.md:46–53 | REQ / DES |
| 86 | Authorization reads KEL's bounded grant/epoch ABI (never `act` graph labels). A poll contract counts only votes under the wallet key or a vote-scoped grant. Current state is materialized for O(1) contract reads. | gate and poll contracts | check authorship, scope and epoch | E2/onchain-completeness.md item 11; E2/posting-keys-and-copied-authorship.md P6; E2/kel.md:271 | REQ/DES |
| 87 | Writes from smart accounts and ERC-1271 accounts keep author, actor and payer separate; a Safe or 4337 account calls the authority registry; group or DAO contract authors gate who may write. | Core; account contracts | check authorship | E2/system-constitution.md acceptance "Authority history"; E2/kel.md §11.3; Designs/efs-account-system.md L222–229 | REQ / DES |

#### I. DAOs, governance and voting

| # | Use case | On-chain actor | Needs from EFS | Source | Strength |
|---|---|---|---|---|---|
| 88 | DAO document store: a Governor checks the author at proposal time, snapshots the claim id, and requires the same id at execution. A governance contract reads the current ratified budget. | Governor or governance contract | check authorship; current entry | E2/apps-cookbook.md (DAO row); app-grounding-infra.md:195–203; UC G-ORG-1 | DES / REQ |
| 89 | `GatedPoll` plus `BiomapperGate` count one vote per verified human for a folder's poll (Humanode mainnet). The poll id is derived from the poll file. | poll and gate contracts | other: no EFS read on chain (ambiguity 7) | OR 2026-12-08 HumanodeCon; R/2026-12-08-vote-contracts-mainnet-review.md | DES (built) |
| 90 | Anonymous poll: `EFSSemaphoreGate` reads a group root stored as an EFS record. | verifier contract | current entry or setting | Brainstorms/2026-07-24-codex-folder-voting-use-case.md:508; R/2026-07-11-privacy-pass-corpus/frontier-zk.md:166 | DES |

#### J. Cross-chain

| # | Use case | On-chain actor | Needs from EFS | Source | Strength |
|---|---|---|---|---|---|
| 91 | Copy data to the chain where a reader or contract lives (e.g. a new L3) and read it natively. A copied post keeps its original author, verified, with Bob as the copier. | contracts on the destination chain | cross-Realm copy; check authorship | OR 07 "Cross-chain replication … reach + composability"; OR 2026-12-08 "Original authors survive a copy"; E2/system-constitution.md "Cross-Realm" | REQ |
| 92 | Non-EFS data at top-level names (`/addresses/`, `/ens/`, `/blocks/`, `/attestations/`) readable by on-chain apps. Typed agent config that contracts consume. | on-chain apps | other | OR 2026-12-08 "files at the root"; Ideas.md:59–63, 668 | IDEA |

### 2. Requirement statements, quoted exactly

- "All core functionality must work on-chain. EFS must not depend on The Graph or any trusted off-chain indexer for core queries." (E2/onchain-completeness.md §0)
- "anything vital to the system must work onchain. Third party contracts need to use this stuff too." (OR, 2026-12-10)
- "a core feature is not done until a contract can use it, with a test where a contract does and a gas figure" (OR, PM reading, 2026-12-10)
- "We need to ensure all onchain use cases we know about (which planning definitely contains) are accounted for." (OR, guarantee, 2026-12-10)
- "a base primitive contracts can always rely on" (James on files and folders, OR 2026-12-10)
- "properties … are guaranteed onchain bits of data everyone including contracts can rely on" (OR, 2026-12-10)
- "if a contract can't read it in bounded gas, it's off-chain" (OR 07-15, item 16)
- "smart contracts can query in bounded gas, clients can reconstruct without an EFS-operated indexer" (E2/system-constitution.md, one-sentence model)
- "Required smart-contract reads work in bounded gas from Realm state." (E2/system-constitution.md)
- "Smart-contract-usable Lenses remain a Core requirement." (OR, 2026-08/09 reset)
- "Anything written on-chain through EFS … is force-indexed so everyone can reuse it freely" (OR 07-15, item 12)
- "Bounded keyed point/page queries callable in-transaction | MUST" (UC R-CR2)
- "Exact point queries and bounded candidate enumeration work from on-chain state for the adopted core capability list" (E2/assumptions-and-requirements.md R-L5)
- "every contract-callable page is designed-bounded under 2^24 gas" (R/…b0-realm-admission.md:404)
- "A smart contract is a first-class client." (Designs/sdk-architecture.md L54, v1)
- "Try every practical bounded public media query onchain before deferring it." (Designs/media-library/owner-rulings.md L25)
- "nothing important may depend on it" (on The Graph/indexer tier, E2/lens-spec.md §1)

### 3. Ruled out or deferred (not gaps)

- **Detecting a double-signed value from a contract:** ruled to sign the limitation. "on-chain gates use closed, trusted author sets" (OR 07-15 F).
- **Walking a lens inside a contract:** contracts use only small pinned plans and never walk social lenses ("a lens-walking contract is an anti-pattern", E2/read-lens-spec.md §3.3; UC R-CR3; E2/assumptions-and-requirements.md R-L7).
- **Counts in gates:** "counts are advisory, never gate" unless the revocation-aware count is paid for (E2/onchain-completeness.md item 8; E2/human-overview.md ~l.463). See ambiguity 1.
- **Decryption:** contracts cannot decrypt, and the keyWrap recipient set stays off chain (OR 07-15 item 14; E2/lens-read-gotchas.md:50).
- **Calldata-tier bytes:** prunable and not contract-readable (OR item 16). Contracts cannot fetch IPFS, Arweave, HTTP or blob bytes (E2/prototype-delivery-checklist.md:70).
- **Heavy search:** ranked, full-text, trending, global aggregates, unbounded intersection, NOT/OR and arbitrary joins stay off chain (OR item 15; E2/system-constitution.md).
- **Inference by catalog placement:** tagging `/clouds/nimbus` never answers `clouds` on chain (OR 09-10 D-A). Roll-up to ancestor paths is not ruled.
- **Sorted wide directories in a contract:** "cannot be delivered" under EIP-7825 (E2/lens-spec.md §1). A full-path cap for contracts is deferred (E2/hierarchical-files-and-folders.md checklist).
- **Contracts reading another chain:** deferred, adapters only, no EFS bridge hub (UC R-CR4; OR D-3; E2/assumptions-and-requirements.md R-X5, R-X6).
- **Reading past state:** contracts see current state only, not a historical view (E2/hierarchical-files-and-folders.md l.835).
- **Hooks on ordinary reads:** "no ordinary-read callbacks" (OR 09-10). Contract lenses never call per-author account callbacks (E2/core-architecture-candidate.md falsifier 8).
- **Duplicate sweep:** "list every duplicate everywhere" stays off chain (OR item 13).
- **Others:** high-frequency feeds (UC G-SCI-3); foreign governance results executing folder changes without an adopted adapter (R/2026-07-28-voting/efs-integration.md:35, 93); a shared relayer or forwarder as author (Designs/write-ux-options-ranked.md).

### 4. Unread, ambiguous or conflicting

1. **Counts in gates conflict.** "Never gate on counts" (E2/read-lens-spec.md §3.3) versus R-QC5 "MUST (adopted — pay for it)" and the `THRESHOLD` combiner in E2/lens-spec.md §3.4.
2. **Self-enumeration and delegate discovery** may need a contract to answer or only a bounded client reader. OR 07-15 D is still pending.
3. **Hooks:** a stateful `CALL` acceptor (ruled outcome) versus "Type authors do not inject callbacks into Core" in the contracts-v2 design record.
4. **ERC-1271:** "never" (Designs/clientv2/wallet-and-actions.md), fixture-gated (Designs/web-client-os/mvp-and-acceptance.md), and required in the constitution's "Authority history" trace.
5. **Settings inheritance** was first framed as "a few reads the SDK can do off chain" (Ideas.md). Guarantee C now asks for it in contracts.
6. **What "contract-readable" means:** EVM specifically, or a program on the same venue (E2/solana.md:436, still open).
7. **Humanode `GatedPoll`** reads no EFS state on chain; the client joins votes on mainnet to EFS on Testnet 5. It is unclear whether this counts as an on-chain EFS use case.
8. **App purpose words:** all-authors lists exist only for tags and named entries, fixed at genesis. Whether an app's purpose word gets one is genesis-sensitive and undecided (Decisions.md 2026-12-10).
9. **Not read:** the 2026-08-26 consumer-tournament lab is on a branch (`lab/2026-08-26-fable-consumer-tournament`), not in the vault. Only two trace lines in R/2026-09-02-efs2-coherence-and-mvp-readiness-review.md.
10. **Coverage limits:** `Daily Notes/` was only grepped. `E2/hierarchical-files-and-folders.md` (2,426 lines) and `E2/v2-contract-readiness-program.md` (1,092 lines) were grepped, not read in full. Rows from the Reviews and other-Designs passes come from those searches and were only spot-checked: UC R-QC/R-CR rows and the q8 config quote were confirmed.

## Appendix B. What a contract could do in v1 and can do in v2 (an Opus reader's report, spot-checked)

I've built all three inventories. In short, v1 is attestations on EAS (the Ethereum Attestation Service) plus view contracts, and any contract can call them. v2 is a ledger with library builders and readers that are also callable from contracts, but several v1 capabilities have no v2 equivalent yet. Nothing was changed: I only read files and ran `git log`/`git show`.

Checkouts read: v1 at the `contracts` repo (c6b4075), v2 at a review copy of `contracts-v2` (7e18e28).

### Part A: v1 on-chain capabilities

Paths are under `contracts/packages/hardhat/contracts/`. Every getter is `external view`, so a contract can call any of them in a transaction. The docs call only `EFSRouter.request` and `EFSSortOverlay.computeHints` `eth_call`-oriented (ADR-0017 says `msg.sender` is unreliable there, so the caller's lens is passed as a URL parameter).

| # | Capability | Contract:line, function | Defined by |
|---|---|---|---|
| A1 | Write anything (folder, file, tag, property, mirror, whiteout, redirect, list entry); the attester is the calling contract | `EAS.attest`. Schema hooks: `EFSIndexer.onAttest` :376, `EdgeResolver` :309, `MirrorResolver` :141, `WhiteoutResolver` :255, `AliasResolver` :161, `ListEntryResolver` :209 | ADR-0032, 0001 |
| A2 | Write as the shared system identity (authorized modules only) | `SystemAccount.attest` :188, `multiAttest` :195, `registerAnchor` :221 | ADR-0053 |
| A3 | Index any attestation, including third-party schemas | `EFSIndexer.index(bytes32)` :1264, `indexBatch` :1307, `indexRevocation` :1350 | specs/03 |
| A4 | Resolve one name in a folder | `EFSIndexer.resolvePath(bytes32 parentUID, string name)` :533, `resolveAnchor` :537 | ADR-0025 |
| A5 | Resolve a multi-segment path to file bytes under a lens list | Only through `EFSRouter.request(string[] resource, KeyValue[] params)` :232; the path walk `_findDataAtPath` :1122 is private | ADR-0031/0039, 0055 |
| A6 | Serve `web3://`, read a file's bytes from on-chain storage chunks, chunked responses | `EFSRouter.request` :232 (reads SSTORE2 chunks with `extcodecopy`); `EFSBytesStore.request`/`chunkCount`/`chunkAddress` :112/:67/:71 | ADR-0057, 0058 |
| A7 | Pick a mirror (storage location) under a lens; list mirrors | `EFSFileView.getDataMirrors` :1267, `getDataMirrorsAllAttesters` :1297 (the router's chooser is private, :1225) | ADR-0012, 0013, 0020 |
| A8 | Directory page under a lens list | `EFSFileView.getDirectoryPageByAddressList` :199, `getDirectoryPageBySchemaAndAddressList(... bytes cursor, uint256 maxItems)` :351 (at most 20 attesters) | ADR-0036, 0038 |
| A9 | Filtered directory page (exclude tags by weight) | `EFSFileView.getDirectoryPageFiltered` :571 (at most 8 excluded tags) | ADR-0054 |
| A10 | Files at a path; children (all attesters, per attester, by schema) | `getFilesAtPath` :1091; `EFSIndexer.getChildren` :541, `getChildrenByAttester` :555, `getChildrenByAddressList` :861, `getAnchorsBySchemaAndAddressList` :645 | specs/03 |
| A11 | Read a property (single-value slot, O(1)) | `EdgeResolver.getActivePinTarget(definition, attester, targetSchema)` :846, `getActivePinSlot` :855 | ADR-0041, 0014, 0035 |
| A12 | Tags: presence from any attester, entries with weights, targets per tag | `hasActiveTagFromAny` :773, `getActiveTagEntries` :870, `getActiveTagWeight` :946, `getTargetsByDefinition` :808, `getChildrenWithEdge` :822 | ADR-0041, 0042, 0054 |
| A13 | Whiteouts (one author hides a name for viewers who rank them first) | `WhiteoutResolver.isWhitedOut` :196, `getChildrenWhitedOut` :219 | ADR-0055 |
| A14 | Redirect / same-as | Write-time checks only (`AliasResolver.onAttest` :161); the read-time follower is "DEFERRED (follower not yet built)" (specs/09:7) | ADR-0050, 0067 |
| A15 | Lists | `ListReader.getMode` :36, `length` :48, `entries` :52, `countOf` :77, `targetAs*` :87–110; `ListEntryResolver.getEntries` :328 | ADR-0044, 0046 |
| A16 | Sorted views (write and read) | `EFSSortOverlay.processItems` :205, `repositionItem` :273, `getSortedChunkByAddressList` :564; `computeHints` :333 (meant for `eth_call`) | specs/07 |
| A17 | "Contains" flags and propagation | `EFSIndexer.containsAttestations` :925, `propagateContains` :323 | ADR-0010 |
| A18 | General reverse index (referencing, incoming/outgoing, by schema) | `EFSIndexer` :711–923 | specs/03 |
| A19 | Write callbacks for third parties | None: ADR-0045 is "Deferred (not pursued for Sepolia v1)" | ADR-0045 |

Stated on-chain requirements in v1:
- ADR-0041:13 says a slow scan "defeats PROPERTY's purpose as a contract-readable config-value primitive."
- ADR-0054:14 says the earlier design "overlooked **on-chain consumers**."

### Part B: v2 on-chain capabilities (7e18e28)

**Common facts about the readers:**
- A zero basis commitment (`executionSet == 0`) is an unpinned read: `LensReader.sol:48`, `FilesPageReader.sol:60`, `TopicReaderBase.sol:194`.
- Refusals come back as data (`Qualified.status`: `BASIS_STALE`, `LIMIT_EXCEEDED`, `UNSUPPORTED`, `INVALID`). Dependency faults are named reverts such as `E_FILES_READ`.
- At most 64 principals per call.
- Every reader is `external view`, so a contract can staticcall it inside a transaction.

**Common facts about writes:**
- The author is whoever calls `ILedger.execute(Action[], bytes[], Native ctx, bytes guard)` (`ILedger.sol:72`). A contract writes as its own contract principal.
- The `EfsFiles`/`EfsTopics` builders are `internal pure` and return `(Action[], bytes[])`, which the contract then sends with `EfsNative.execute` (`EfsNative.sol:212`) or `tryExecute` (:222).

#### Writes

| Capability | Builder (lib file:line) | Gas (DESIGN §14, Prague estimate) | Shown by a contract? |
|---|---|---|---|
| Record, subject, bind/unbind/release/withdraw, batch | `EfsNative.publish(ILedger,uint64 nonce,Bind,bytes32 typeId,bytes body)` :272; `create` :280; `bind` :288; `unbind` :299; `release` :309; `withdraw` :319; `batch` :326 | 1-leaf publish ≈0.50M | Yes: `examples/NativeApp.sol:152-172` (create + publish + bind FOLDER under its own Type); `test/consumer/NativeApp.t.sol:67, :225` (composing apps), `Attribution.t.sol` |
| Register your own Type with a write-time rule | `ITypeRegistry.registerDescribed` (NativeApp :120) | ≈0.30M | Yes: NativeApp :109-122 |
| Create folder in the author's folder | `EfsFiles.createFolder(Types,bytes32 principal,bytes32 parent,bytes32 salt,bytes name,bool withName)` :391 | ≈1.2M | No. Tests call it from a pranked EOA (`FilesFolderIdentity.t.sol:47`) |
| Create file | `createFile(..., bytes document, bool withName)` :410; `createFileRef` :437 | ≈1.5M | No (EOA only) |
| Edit | `edit(Types,bytes32 file,bytes32 parentRecord,bytes document,uint64 expectedHead)` :477; `editRef` :488 | ≈0.76M | No |
| Move/rename, remove, hide, restore | `move` :515, `remove` :536, `hide` :548, `restore` :558 | 1.0M / 0.38M / 0.38M / 0.40M | No |
| Large content (span tree) | `chunk` :611, `storeContent` :670, `split` :696 | ≈6.1M per 8 KB (Q44) | No |
| Save at a shared path | `createFolder`/`createFile` with `parent` = a topic record (validator, DESIGN :1501) | — | No |
| Register a path or word | `EfsTopics.registerWord` :115, `registerPath(Types,bytes[] words)` :128, `registerChild` :150 | — | No |
| Tag, deny | `tag(topic,thing,expected,strength)` :174, `deny` :185 | — | No |
| Property | `property(subject,key,value,expected)` :197; `propertyKey` :92 | — | No |
| Label | `label(...)` :206 | — | No |
| Same as, broader | `same(topic,other,expected)` :260, `broader` :269 | — | No |
| Folder marks | `mark(parent,child,expected,strength)` :225, `denyMark` :236, `releaseMark` :248. Judged at admission (codes 17–19, `FilesFinalValidator.sol:130-133`) | — | No |

#### Reads

| Capability | Reader function | Notes |
|---|---|---|
| Resolve one coordinate under an explicit author list | `LensReader.resolve(bytes32[] principals, Coordinate c, BasisCommit expected)` :169 | No cursor |
| Same, plus the record header and body | `resolveRecord(..., uint32 maxBytes, ...)` :187 | Body capped by `maxBody` (8,192 B) |
| History reads | `resolveAt` :254, `resolveManyAt` :276 | At most 64 coordinates |
| One name in a folder, with the file's head | `FilesPageReader.lookupName(bytes32 folderSubject, bytes32 nameRole, bytes32[] principals, BasisCommit)` :627 | Fills `headRecord` |
| Folder page | `listDirectory(folder, principals, Query, BasisCommit, bytes continuation, uint32 limit, uint256 gasReserve)` :218 | Needs `gasReserve`; DESIGN §14 gives ≈0.45M for a page of 32 at one principal. Tag filter `F_TAGS` returns `UNSUPPORTED` |
| Lens list (marks, properties at a subject) | `LensReader.list(principals, purpose, subject, Cursor, uint32 budget, uint8 policy, BasisCommit)` :327 | At most 256 entries scanned per page |
| Tags at a place, lens view | `TopicMineReader.mine(lens, place, below, BasisCommit, continuation, limit, maxRows, gasReserve)` :87 | Per-row gas terms at DESIGN :1434 |
| Tags at a place, public view | `TopicEveryoneReader.everyone(PlaceQuery, lens, ...)` :97 | TAG or FOLDER, at topics and homes only |
| Lookups and counts | `TopicLookupReader.byName` :97, `about` :139, `placeCount` :200, `authorCount` :218, `entryCount` :230, `wordPage` :297, `children` :307 | Count gas is independent of the number of authors |
| Record bytes, or a slice | `LedgerReads.record(address ledger, bytes32 id)` :568; `bodySlice(ledger,id,uint32 offset,uint32 length)` :618; `bodyWords` :597 | Also `ILedgerHot.recordHeader`/`bodyWord`/`head` (one storage read each; NativeApp :183-188 uses them) |
| Byte at an offset of a large file | `EfsWeb3Content.serveRevision(bytes32 revision, bytes32 file, bytes name, uint256 offset)` :132 | Returns `(status, bytes, headers, next)`; walks the span tree internally |
| Multi-segment path to bytes over `web3://` | `EfsWeb3Gateway.request` :201 / `serve(string[] resource, KeyValue[] params)` :229 | HTTP-shaped answer; at most 32 names and 64 listing rows |
| Raw index lists ("everyone's versions" of a file) | `IndexReads.postingHeadOf` :527, `postingSliceOf` :544, `occurrencesOf` :578 | The caller must check coverage itself (DESIGN :1496) |
| Deployment identity | `LedgerReads.describe(address ledger)` :439 (`Description`, `Views.sol:16`); `facetVersion()` on each reader; `ReaderDirectory.readers` :86 | — |

No test or example has a contract read through `LensReader`, `FilesPageReader`, the topic readers or the gateway. Only test contracts call them directly, for example `test/readers/FolderMarks.t.sol:276`.

#### Not found for an on-chain caller in v2

- **Multi-segment path string:** only the gateway's private walk, reachable as HTTP-shaped `serve`/`request`. There is no typed `resolvePath(folder, string[] names, principals)`.
- **Current bytes from a folder and a name:** takes two calls (`lookupName`, then `record`/`bodySlice`) or the gateway. There is no single typed helper.
- **Nearest-folder-first settings:** no code. It exists only as a plan in `docs/design/first-lasting-release-plan.md:40` and `folder-marks.md:105`.
- **Merging "same as" topics:** nothing reads `SAME` or `BROADER`. A grep of `src/readers` and `src/periphery` finds no use.
- **"Everyone" read:** exists only for TAG and FOLDER at topics and homes. For files in ordinary directories and for file versions, there are raw index lists only, with no reader. DESIGN :1496 says "no reader contract enforces them."
- **Sub-folders with marks:** no dedicated reader. A caller must use `LensReader.list(..., SUBFOLDER, ...)` plus four checks (folder-marks.md §5). That doc still says "nothing on the current release judges a mark," which this commit's codes 17–19 have overtaken.
- **Byte range of a large file:** only via `EfsWeb3Content.serveRevision`, one chunk at a time and HTTP-shaped. There is no span-tree helper in `src/lib`.
- **File-system version in one read:** `describe` gives `executionSet`/`layoutId`/`capabilities` but no Files-profile or Type-set version.
- **Callback when something is written:** `IIndexHook` exists only for index units installed by the controller (`IIndexHook.sol`). A third party can only validate its own Type through `IAcceptor`.
- **Cross-Realm or cross-chain reads:** import is S4; `importPublication` is a stub that reverts `E_RESERVED(5,0)` (`ILedger.sol:89`).
- **`QueryAccumulator`:** absent from `src/lib`. `READER-CAPS.md:218` still lists as an open question "Whether an on-chain consumer of the readers is planned."
- **No contract-run Files or tag writes:** the only stated on-chain requirement is the §12.3 "tiny external Solidity consumer," and that is NativeApp with its own Type, not Files or tags. Q30 recommends "Files plus the Solidity consumer for the first testnet" (DESIGN :1914).

### Part C: comparison

| v1 capability | v2 status |
|---|---|
| A1 write anything as a contract | **Present** (`EfsNative.execute` + builders). Only NativeApp's own Type is shown from a contract |
| A2 shared system identity | **Missing.** Nearest is a contract principal; no module-authorization contract exists |
| A3 index third-party attestations | **Different shape:** register your own Type with a rule (NativeApp :120). The index folds every publication |
| A4 one name in a folder | **Present:** `FilesPageReader.lookupName` :627 |
| A5 multi-segment path under lenses | **Different shape:** gateway `serve` :229 only, like v1. No typed helper in either version |
| A6 `web3://` and bytes | **Present:** gateway + `EfsWeb3Content`; record bytes through `bodySlice`. Storage is ledger words, not SSTORE2 (Q44) |
| A7 mirrors under a lens | **Different shape:** `files-external/1` locator returned as a 307; one location per descriptor; no per-lens mirror list |
| A8 directory page under lenses | **Present:** `listDirectory` :218 |
| A9 filtered page by tags | **Missing:** `F_TAGS` is `UNSUPPORTED` (S3) |
| A10 children for all attesters | **Partial:** `everyone` (FOLDER) at topics and homes only; raw index lists otherwise |
| A11 property O(1) | **Different shape:** `LensReader.resolve` at `(PROPERTY, subject, propertyKey)`; no helper |
| A12 tags and weights | **Present:** topic readers; strength is a signed number on each row |
| A13 whiteouts | **Different shape:** UNBIND mask (`EfsFiles.hide` :548); `rowKind` 3 |
| A14 redirect / same-as | **Partial:** `directory-alias/1` cannot be placed in a folder (Q39); `SAME` is writable but no reader merges it. v1's follower was also unbuilt |
| A15 lists | **Missing** (deferred to S3, Q30) |
| A16 sorted views | **Missing** |
| A17 contains propagation | **Missing.** Marks plus "has data inside" are pending (Q58) |
| A18 general reverse index | **Different shape:** `IndexReads.postingSliceOf`/`occurrencesOf` (coverage-qualified) |
| A19 write callbacks | **Missing in both.** v2 adds an `IAcceptor` rule for your own Type only |

The gaps that matter most against the north star:
- **Contract-side Files and tag writes have never been run.** Every one of those rows is exercised only from an EOA.
- **Key reads have no typed helper:** a path walk, current bytes from a folder and a name, and a large-file range.
- **Some v1 features have no v2 equivalent:** a tag-filtered listing, Lists, sorts, and the shared system identity.
