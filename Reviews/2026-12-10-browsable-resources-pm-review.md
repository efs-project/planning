# Browsable resources: review against what is built

**Date:** 2026-12-10
**Status:** review of [[../Designs/efsv2/browsable-resources-and-topic-graph]], asked for by Codex through @james ("review this against the implementation already underway… identify any actual contract limitation before proposing new Core machinery").
**Author:** the EFS v2 PM (Fable 5.2), M1 integration owner.
**Read at:** contracts-v2 `ed55e55` (main `a288ce6` plus docs and tests; `src/` unchanged), sdk-v2 main `ac90c89` and `feat/2026-12-10-subfolders` `4eb7f23`, client-v2 main `7b40997`. SDK facts were gathered by an independent reader and spot-checked by the PM; the client facts are the client dev's report, the fallback confirmed by the PM in `target.ts` and `links.ts`.

#status/review #kind/review #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2

## Verdict

**The proposal fits what is built, and the folder work stands as it is.** No new Core machinery is needed for its three operations. The chain keeps a place, an authored entry and a target apart by construction. One real gap is in our own link rule, not in the chain: a link with no trailing slash is tried as a name and then silently opened as a place. Four limits in the contracts are worth knowing before the first Realm that is kept; only one of them is expensive to change later.

## 1. The three distinctions, layer by layer

| | Place and authored entry | Entry and its target | The inside of a resource |
|---|---|---|---|
| **Contracts** | Different keys. A child place's id comes from (parent, word). A named entry is a statement at (place, hash of the name). The same spelling can be both and neither hides the other | The entry's head gives a target; a file's current version is a second statement by its own author | Nothing exists. No member kind, no law |
| **On-chain gateway** | The first path segment decides the kind of link. Shared paths answer 501 "topic paths are not served". No fallback anywhere | Resolves the name, then the current version, with the same Lens | Nothing |
| **SDK readers** | One reader per kind: `listFolder` and `lookupEntry` read named entries only, `topicChildren` child places only, `topicItems` tags only, `subFolders` marks and children. No reader falls from one kind to another | Kept apart: `readPath` returns `path` and `file` as separate fields; each step of a path names its author; the opened file names whose version it is | Nothing. A `#` inside a link is refused |
| **SDK links** | **Gap.** With the shared-path grammar on, a last segment without a trailing slash is parsed both ways (`name` and `place`), and the documented rule is "a reader looks the name up first and, when nothing is there, opens the sub-path" (`links.ts`, a PM rule of 2026-12-08) | Object and revision links are id-based and distinct | No syntax, nothing reserved by design |
| **Client** | **Gap.** It implements that rule (`target.ts`). A link the app gives out for a file is its object link, so copied file links are exact; typed and hand-written path links are not | Shown separately | Nothing |

## 2. Findings that need a change (none is a chain change)

1. **The silent name-then-place switch.** `/tools/installer` opens Alice's file while her entry is in the reader's view, and the public place `/tools/installer/` when it is not. Anyone can register that place and attach to it. This is the proposal's "pretty links cannot hide ambiguous targets", present today without any archive. Recommended rule: both readings may be parsed from typed text, but a reader never switches kind silently. When nothing is named that, it says so and offers the place as a separate, labelled link. The exact text rule belongs to the link grammar asked of Codex ([[2026-12-10-codex-brief-links-names-layers]], question 3). Not changed before the demo.
2. **The selected entry lacks two fields.** `EntryLookup.selected` has the author and admission but no entry revision and no Lens index (the candidates carry a revision; the index is implied by order). "Following latest" versus "citing an already selected revision" needs both. Small SDK addition.
3. **No row says what relation it is.** Each reader returns one kind, so nothing is confused today. The first joined listing (a Tag view that also shows named entries; the proposal's "open place") must carry the relation per row. `topicItemsMerged` joins tag lists only.
4. **The app in a link is ignored.** `~app` and `;view` are parsed by the SDK and read nowhere in the client: every place opens in Files. The proposal's App View needs them honoured. The client dev sizes two linkable Views of one place at about 8 agent hours.
5. **One page, two Lens rules.** The tag list reads in the link's `@lens`; the named entries at a shared path ignore it (PM 2026-12-09). The proposal's "sender-suggested Lens remains a suggestion" should hold for both. The PM rules after rereading the 12-09 ruling.

## 3. What a non-file app can do today

| | Today | Gap |
|---|---|---|
| Publish a record of its own Type | Yes, through raw actions (`writer.planActions`), untyped | No public call to read a record of an arbitrary Type back (`readRecords` is not exported) |
| A statement under its own purpose word | Admitted by the chain, unjudged. Read through a Lens with `positionsAt` | Written through raw actions; no all-authors list (see 4c) |
| Tag its record at a place | Works by a workaround: the tag planner's `folder` kind only checks that the record exists; it reads back as kind `other` with its Type id | A plain `record` target kind in the tag planner |
| Give its record a NAME at a shared place | **No.** The chain refuses it (below, 4a) and the SDK mirrors that | A law change, in place |

So a second app is possible today with tags and its own purpose words, and the SDK needs a small layer-1 surface (publish and read a record of any Type) to make it more than a test.

## 4. Actual contract limits, and what each costs to change

| | Limit today | Cost to change (contracts-v2 `docs/design/upgrade-map.md`) |
|---|---|---|
| a | A named entry may point only at a created subject (a thing with versions) or a folder record (`FilesFinalValidator` codes 4 to 6). Another app's plain record can be tagged at a place, not named there | Cheap: a wider law, in place, from its activation on |
| b | The current-version law admits only Files revisions. Another app's subject uses its own purpose word for "current", unjudged; the gateway and `openFile` will not serve it | Cheap: readers and the gateway are replaceable |
| c | **All-authors lists exist only for the named purposes, fixed at genesis.** Through a Lens any purpose can be listed. "Who else contributed here?" with no Lens works for tags and named entries (marks after the next release) and for no purpose word an app invents. **Corrected in section 7:** an app's records that carry a typed reference are listed by that reference for every author, today | **Expensive:** a list added later is built from the whole history, measured at about nine times the cost of keeping it from genesis. Decide before the first kept Realm whether a general all-authors list by place should exist |
| d | Purpose words, Type ids and each name rule's refused-character table are inside ids | Never, once a Realm is kept. Hence the reopened mark word, and the need to settle which characters names leave free before then. File names already refuse `" # % * / : ; < > ? \ \|`; the next release adds `@ $ ! = ( ) [ ] ' , & +` and a leading `~`. A member delimiter can be chosen from these later without touching names |
| e | A file's content record commits to a whole-file SHA-256. The chain verifies it only for a single bytes record; for a span tree the verified commitment is the span root; for a remote carrier the hash is the author's claim | Additive: a member reference with a proof is a new Type. A contract can check a byte range of a chain-stored file through the span tree today, never the meaning of a ZIP member. This is the proposal's "browsable does not mean contract-verified" |
| f | One validator unit, named for Files, carries the laws of tags and topics too. Whether a second app can bring laws of its own for statements without touching it is not established. **Corrected in section 7:** an app's Type already has its own rule for records | Asked of the contracts dev (layer check). Until answered, an app profile means unjudged statements plus reader-side checks, as folder marks are today |
| g | The gateway serves homes, object links and revision links; shared paths answer 501 | Cheap: deploy a new gateway. But today a shared place has no `web3://` link |

## 5. Where I push back on the proposal

- **Say that TAG is the shared discovery relation.** Because of 4c, "apps rendezvous at one Topic" is only true for everyone-view discovery if a contribution is also tagged there. The cross-app convention should be: tag your thing at the place, and use your own purpose words for structure. Or widen the genesis lists. This is the one choice in the proposal with a deadline.
- **"App profiles" own validation "when needed".** Until 4f is answered this may not be available to a second app at all. The honest default is reader-side checks; the proposal should say so.
- **The same-name collision is not only an archive problem.** The proposal's validation plan tests it for ZIP members (experiment 2). It exists today between a named entry and a child place (finding 1) and should be experiment 1's first assertion.
- **Six experiments is too many for "the smallest cross-app example".** One will do first (below).

## 6. The smallest cross-app experiment (proposed scope)

**"Reviews at a place."** A second app that is not Files, with a non-UI TypeScript consumer and a Solidity consumer. No chain change is expected; every workaround needed is a finding.

1. Alice saves a file at `/games/doom/readme.txt` (a named entry). Bob registers the same-spelled child place and marks it. Both are listed, each as what it is; the no-slash link never opens Bob's place as if it were Alice's file.
2. Carol's app publishes a `review` record of its own Type about Alice's file and tags it at `/games/doom`. A reader with no Files code lists reviews at the place by Type, under a Lens and in the everyone view.
3. A small contract reads "does an author in Lens L have a review of file F with a rating of at least 4" through the readers and acts on it. Measure the gas of the read.
4. Remove Bob from the Lens: his mark goes from the listing, his place stays addressable, Alice's file is untouched.

Size: about 3 to 4 SDK-dev hours (the layer-1 record surface, a `record` tag target, the consumer as an integration test) and 2 to 3 contracts-dev hours (a consumer beside `test/consumer/`). Order: after the folder slices (a) to (c) on the SDK side and steps A1 to A3 on the contracts side. ZIP members, datasets and live providers wait for its result, as Codex recommends.

## 7. Corrections after Codex's check (2026-12-10, night; each verified by the PM in contracts-v2 source)

Codex had two specialists check this review against the code and sent four corrections. All four hold.

1. **An app's Type already has its own rule.** A Type registers an acceptor (`IAcceptor.accept`), run by the kernel at admission with the record's body, its typed references and the headers of the referenced records (`src/interfaces/IAcceptor.sol`; `examples/NativeApp.sol` `NativeAppRule` is one). So an app validates its own records today. What is not established is narrower: an app's own law for **statements** under its purpose word (who may bind what to what). Row 4f and section 3 said "unjudged statements plus reader-side checks" as if that were the whole story; it is the statement half only.
2. **Tags are not the only discovery, and one all-authors list already exists for any Type.** `RealmIndex._foldRecord` files every fresh record under `reference-position`, keyed by (Type, reference slot, referenced record), and under `by-type`. Both are generic families, kept from genesis for Types registered at any later time, read with `IndexReads.postingSliceOf`; `topicChildren` is this list for the topic Type. So a review Type whose first reference is a Topic gives "every review of this Type at this Topic, by any author" with no tag and no Lens. Row 4c's "for nothing an app invents" was wrong for records; it stands only for statements under an app's own purpose word. What tags add is discovery **across Types at a place without knowing the Type first**. The open choice, in Codex's words: what discovery every app gets cheaply by default, versus what needs a known Type, a chosen author list, or an additional index.
   - Limits of the reference list, to measure and not assume: the caller must know the Type; a reference points at a record (a Topic is one; a file's subject is not); the list holds records, which are shared when two authors publish the same bytes, so "who said it" is a second read; the SDK has no general reader for it yet.
3. **"Nine times" is one measurement, not a price list.** It is one list added to a Realm of a million files (about 479,000 gas a file, `docs/design/upgrade-map.md`). Row 4c used it as a general estimate. The proposed general list is priced on its own (asked of the contracts dev) before anyone decides which lists must exist from the first kept Realm.
4. **The experiment must read the reviewer's own assertion.** As written in section 6, step 3 could be satisfied by someone tagging a five-star record: a tag on a record does not prove the record's supposed author stands behind it, and a record has no single author. Section 6, steps 2 and 3, are replaced:
   - 2′. Carol's app publishes a `review` record of its own Type (its rule checks the rating's range; its first reference is the Topic `/games/doom`) and **states it as her current review**: a statement of the app's own purpose word at (the thing reviewed, role = the app's word) pointing at the record, authored by Carol. Discovery is then done two ways and compared: by the typed reference (every review at the Topic, any author, Type known) and by a tag at the place (found beside other Types' things).
   - 3′. The contract answers two different questions and logs the gas of each: **(a)** "does any author in the fixed list L currently state a review of F with a rating of at least 4" (every listed author's own head is read); **(b)** "does the first author in Lens L who has spoken state one" (first-wins). Each reads the reviewer's current head, then the rating from the record it points at. A released or replaced review must change the answer. A five-star record tagged or published by someone outside L must not.

Also accepted from Codex's note: the links-and-names design defines **what a link identifies** first, then how that is written in native EFS links, web links and contract gateways; the three need not parse identically (the brief's question 1 said "one grammar"; amended). And showing chains as drives does not merge their contents: the root's id is the same on every chain, and each chain's data is its own.
