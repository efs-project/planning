# EFS 2.0 — Type versions, families and the permanent Type id

**Status:** draft — proposal, revised after one Codex review; nothing here is adopted or built
**Target repos:** planning, contracts-v2, sdk-v2
**Depends on:** [[owner-rulings]] (2026-07-15, 2026-08-12, 2026-09-03, 2026-09-10, 2026-12-08), [[layered-type-system-and-data-abi]] (as a source, not a work order), contracts-v2 `docs/DESIGN.md` §9 and §10, [[../../Reviews/2026-12-08-data-model-check]], [[../../Reviews/2026-12-08-data-model-check-codex-reply]]
**Supersedes:** —
**Reviewers:** Codex v2 PM, reviewed 2026-12-08 ([[../../Reviews/2026-12-08-foundation-notes-codex-review]]); contracts dev for sizing after the Dec 15 release
**Last touched:** 2026-12-08 — revised by @pm after the Codex review

#status/draft #kind/design #repo/planning #repo/contracts #repo/sdk #topic/efsv2 #topic/types

## 1. What James asked for

- **Versions that are found together.** "base note might just have a 'text' field but note-v2 might have a class field and note-3 might have special tag stuff or something but all 3 types come up when searching 'note type' unless you specifically want note v2s."
- **Not stuck forever.** "the ability to extend data types so we aren't stuck with bad data types forever in 10 years."
- **When.** "Definitely feels needed before mainnet or any kind of freeze but I guess could be added later for our humanode testnet stuff."
- **The link limit.** On "up to 8 links": "No idea what this limit even means or why it exists but it sounds bad."
- **Earlier rulings this must satisfy.** Type creators choose their Type's indexes, and no writer can opt out (2026-08-12). No fixed limit without a very good written reason (2026-12-08).

These are foundation checks 3, 5 and 6 ([[../../Decisions]], 2026-12-08). Section 8 spells them out as test scripts.

## 2. Where the build stands (contracts-v2 `615b511`)

| Fact | Where |
|---|---|
| A Type's id is a hash of three things: its whole description, the Types its link fields point to, and the hash of its checking code. | `src/lib/Keys.sol` (`typeId`, `shape` at line 159) |
| The whole description is hashed: name, description text, namespace, declaring key, field rows, and a gas number. Correcting a typo in the description makes a new Type. | `Keys.sol:159-161`; `src/types/DescribedCodec.sol:43-46, 83-91` |
| The declaring key is an address and must be set. Two people who declare the identical Type get two ids. | `DescribedCodec.sol:88-91` |
| The gas number is a floor: the rule is refused early if less is available, and is otherwise given all the gas there is. | `src/core/LedgerIngress.sol` (`_accept`) |
| A rule states what it reads: nothing beyond its input, the Realm's state, or other contracts. | `docs/DESIGN.md:1339` (`dependencyClass`) |
| Index choices are not in the id today (the two bytes for them must be zero). The plan for the next codec puts index specs inside the description, which would put them inside the id. | `docs/DESIGN.md:1339` |
| Each field has a field id and a meaning id (32 bytes each) besides its kind. | `src/profiles/FilesTypes.sol:250-257`; `DescribedCodec.sol:113` |
| A link field's target is one of: any Type, this same Type, or one exact Type. Link fields must come first, be required, and hold one link each. | `DescribedCodec.sol:31-33, 133-139` |
| At most 8 link fields per record shape. The number is in the codec, in the kernel's fixed arrays, in the per-action blob size, in the index decoder, and as a Realm limit deployed as 8. | `DescribedCodec.sol:18`; `src/core/LedgerApply.sol:64,115,165,171`; `src/core/LedgerCore.sol:66,262`; `src/index/IndexReplayDecoder.sol:41`; `tools/deploy-plan.mjs:177` |
| A Type's description and its declaration signature are kept on chain, so anyone can register the same Type, with the same id, on another chain. | `src/types/TypeRegistry.sol:177-204` |
| A Type id cannot be the target of a link or of a binding. A binding's subject and role are free 32-byte values. | `LedgerIngress.sol` (`_resolveRefs`); `src/core/LedgerApply.sol:199-206`; `LedgerCore.sol` (`_checkShape`) |
| A signed write names the list obligations it was signed under, and is refused if they have changed. | `LedgerIngress.sol:219` |
| The lists the chain keeps are fixed when the index is built, and chosen by the Realm's controller. `backfill` reverts. Building one new list from history into a fresh store has landed (steps 1 to 4). | `src/index/RealmIndex.sol:129-145, 805`; `docs/INDEX-BUILD.md` §10 |
| All 13 Types are native. No Type has a second version. Readers pin exact Types. | `src/profiles/FilesTypes.sol`; `src/readers/FilesPageReader.sol:120` |

## 3. What the design weeks found

- **The layered proposal** (August, never adopted) splits a Type into up to eight ids and commits its views inside the Type.
- **Three labs tested it** (`experiments/efs2-*-2026-08-22/`).
  - Over a 50-year timeline of 951 changes, the layered form forced a new Type 799 times, the fully bundled form 810, a minimal form 762, and the best form 754. The best form was a minimal id, index choices kept separately, and views kept separately and pinned by whoever uses them. That lab's verdict on the layered form: "not wrong, it is over-built."
  - Both forms that commit views inside the Type were ruled out, because the view names the Type that contains it. Two forms survived: a flat id with detached views, and a layered id with detached views.
  - An index change inside the id turned 999 existing records into candidates for re-issue. Kept outside the id, it turned none.
- **The formal comparison ended with no decision.** The evidence favours a flat id with separate indexes and consumer-pinned views. The layered form's extra ids did not earn their cost in those experiments; it was not eliminated.
- **The consumer tournament** (2026-08-26) found that a contract acting on data is safe only when it pins exact Types, a fixed list of them, or a view set it pinned itself.
- **The card has sat on the board since 2026-08-14.**

## 4. The stalled decision: what a Type's id is

**Recommendation: one exact id per Type, as built. No separately registered meaning, shape or representation ids.** Those parts can stay inside the description, or be computed for analysis, without each becoming its own registered identity. Four rules keep the one id sound.

| Rule | What it means | State |
|---|---|---|
| R1 | Index choices never enter a Type's id. | True today. The next codec's plan must change: index specs go outside the hashed description. |
| R2 | Mappings between Types (views) never enter a Type's id. They are separate records that the user of the mapping pins. | True today (none exist). |
| R3 | The id pins the exact checking code, the same bytes on every chain. Each rule also names everything it reads beyond its own input, and a fixed interpretation is told apart from a check against state at admission time. | The bytes are being fixed in the release in progress (foundation check 4). The dependency statement exists as a class; it needs to be exact. |
| R4 | What changes which data is valid, or what it means, is in the id. How much work a Realm allows is the Realm's policy and is never in the id. | Mostly true today. |

Notes on the rules:
- **R3 is a first portability profile with a known cost.** The same bytes can still behave differently if they read different state or call something that differs between chains. And a chain that cannot run those bytes, or lacks something they call, cannot host that exact Type.
- **R4 by example.** "This field holds at most ten players" changes what is valid, so it is in the Type. "This Realm allows this much checking and listing per transaction" is not. A gas floor does not make a Type safe from price changes; checking can still become too costly or exceed a transaction limit.

**What else goes into the id. Recommendation changed after the Codex review.**
- **Today:** the name, the description text, a namespace and the declaring key are all inside.
- **Proposed:**
  - The exact normative meaning stays inside. Moving text out must never allow a silent change of meaning.
  - Display names and editorial text move out, into ordinary records that can be corrected and translated.
  - Identical definitions are the same Type whoever registers them. No first registrant owns a shared Type.
  - A publisher who wants a Type to be theirs may stamp it. The stamp is the stable principal, never a key, because keys rotate ([[posting-keys-and-copied-authorship]]).
- **Why:** a key inside a permanent id cannot rotate. An owner of a Type that a whole network uses holds power over everyone using it. The August grammar and the Codex review both recommend this default.
- **Consequence:** "the declarer" exists only for a stamped Type. Sections 5 and 7 are written so that nothing depends on there being one.
- **Needed first:** the contracts dev's account of why the key and the namespace are mandatory today.

## 5. Versions and families

**T1. A new version is a new Type with a new id.** The old Type is untouched. Its records stay valid forever and are never rewritten.

**T2. A family is a list of exact Type ids under one root.** The root is the first Type's id. `note/2` and `note/3` join the family of `note/1`.

**T3. Membership is a statement by an author, read through sources the reader chose.**
- Proposed carrier: a binding with the family root as subject and the member Type's id as role, pointing at a small record with the details. The per-author lists the chain already keeps then answer "this author's members of this family". The contracts dev confirms whether this needs any kernel change.
- Anyone may state membership.
- The reader's lens decides whose statements count. A client may offer the root's publisher as one more source, shown to the reader and removable. It is never added silently ahead of the reader's own choices.
- A look-alike Type claimed into a family by a stranger does not appear unless the reader's sources include that stranger.

**T4. Each statement says how the new Type relates to an earlier one.** These are claims that help discovery. They never replace the reader's own check (T7).
- Four relations, from the August grammar: compatible addition, breaking, same meaning re-issued, retired.
- Compatibility has a direction, stated separately: whether an older reader can read the newer data, and whether an older writer can produce valid newer data. Adding a required field breaks old writers without stopping an old reader from showing existing text.

**T5. A statement is a claim and never a permission.** The chain never accepts a `note/2` where `note/1` was required because someone said they are compatible. A contract that acts on data pins exact ids or a list it chose.

**T6. Reading.**
- *By family:* resolve the member list through the reader's sources, run the exact query for each member, merge. Every item carries its exact Type.
- The answer pins and reports what it used, at one block: the finite member set and whose statements produced it, any mappings applied, and each member list's generation and coverage.
- If coverage is missing for any one member, the combined answer says it is not complete.
- *By exact Type:* as today.

**T7. Fields keep their ids across versions, and a reader still checks.** A field that means the same keeps its field id and meaning id. That helps a reader find `text` in a newer version. It does not guarantee the reader can read it. The reader must understand that field's kind and layout in the exact Type, and check the mapping or rule it relies on. A retired field id is never reused in the family; this is a convention, because the chain cannot police other publishers.

**T8. An app that meets a version it does not know.**
- It shows the fields it has checked it can read.
- For the rest it shows "newer version" and offers the raw data.
- It never edits a record it cannot fully read. It keeps the unknown parts as they are, or refuses to edit.

**T9. Links across versions.** Today a "this same Type" link in `note/2` cannot point at a `note/1` record, so reply chains and edit chains break at every version. The 50-year lab counted 116 to 124 such breaks in every form.
- Add a fourth link target: *one of this fixed list of Type ids*. A new version lists its earlier versions, which exist when it is declared. The chain checks the list exactly.
- "This same Type" is a marker and not an id, so it can sit beside listed ids with no circular hash.
- Limits: it does not cover two Types that refer to each other, since neither id exists first. It does not admit future versions.
- For those cases a link is declared "any Type". The chain then checks only that the target exists, and the app checks its Type. That moves the guarantee from the chain to the app.

## 6. Links in a record (the limit of 8)

**What the 8 limits.** The number of link *fields* in one record shape. It does not limit how many things a tag applies to or how many files relate to a file; those are bindings and have no cap. But a Type with nine link fields cannot be declared, and no Type can have a list of links or an optional link.

**Why it exists.** It was carried over from the September prototype, whose own report says its field and link counts "are not permanent schema-language limits" (`Reviews/2026-09-12-efs-path-decision/core-closeout-results-20260915.md:295`). The design document's reason ("covers every Files Type") does not meet the 2026-12-08 rule, and its claim that raising it never touches the kernel is wrong.

**What really bounds it.** Work. Each link costs mandatory list writes, and a record's work must fit in a transaction with everything else in it. The gas cap alone does not give a safe count: cold storage, new list keys, checking, bodies and the rest of the batch all add up.

Proposals:
- **L1.** Replace the constant with a measured, versioned work budget that belongs to the Realm. It bounds one record and it bounds the whole transaction.
- **L2.** The budget is checked before any costly allocation or walk. The kernel carries links in variable-length arrays; no fixed-size array remains.
- **L3.** The next codec adds an optional link and a list of links.
- **L4.** A record can be valid for its Type and still be too much work for one Realm. It is then refused with a clear "over this Realm's budget", and the SDK planner refuses it before sending. Removing the 8 does not mean unbounded parsing, and it does not promise that every valid record fits every chain.
- **L5.** A list field is for the handful of links that belong to the record itself. A collection of thousands is a folder or a tag list, which pages and has no cap.

## 7. Lists chosen by a Type's creator

**Ruled:** creators choose (2026-08-12); every record is listed automatically and no writer can opt out (2026-07-15). **Still pending since 2026-09-10 (D-D):** whether extra lists are declared per Type.

Proposals:
- **X1.** The baseline lists stay automatic for every Type: by Type, by author, by record, links and backlinks, history.
- **X2.** Extra lists are declared as a list profile with its own id. It is never part of the Type's id (R1).
- **X3. The initial profile, admitted by the Realm.** When a Type is first registered in a Realm, the Realm admits one list profile for it, only if it fits the Realm's work budget (L1). Every record is then listed from the first one, and every writer pays for it; the cost is known before anyone writes. This is a one-time bounded choice for that Realm. It is not ownership: afterwards nobody, including the registrant, can add mandatory work to that Type.
- **X4. Added later: it adds no mandatory work to existing writes.** Anyone may declare a later list and pay to build it from history. Gas prices can still change for other reasons; what is promised is that a later list never changes what a write must do.
- **X5. What coverage means.** A later list reports a point N. Covered through N means every relevant admission and change up to N has been processed: publications, withdrawals, reuse and binding changes. It does not mean only that the records were scanned.
- **X6. A later list may lag, and says so.** It is never presented as complete when it is not, and stale coverage never proves that something is absent now. The first implementation refuses a read beyond its coverage; a result plainly marked partial is also allowed. If the builders stop, writes continue and the list visibly falls behind.
- **X7. What a later list cannot do.** It cannot enforce a fresh rule such as "no overlapping bookings". A consumer that needs that uses an authoritative lookup, a bounded catch-up, or a list in the initial profile.
- **X8.** A signed write names the obligations it was signed under. No change to a profile silently changes what an already signed write requires.

The alternative to X4, from the first review: a Type's publisher may add mandatory lists later, inside a Realm-admitted bound, with an explicit activation point. It gives complete lists sooner. It also lets one party raise the cost of a Type others already depend on, and it needs every Type to have an owner (§4). In its second reply Codex preferred X4 as the default.

## 8. Acceptance examples

**Check 3, versions.**
1. Alice declares `note/1` (a text field) and writes N1.
2. She declares `note/2` (text, optional class), states it a compatible addition to `note/1`, readable by older readers, and writes N2.
3. She declares `note/3` (text, class, a required list of tags), states it breaking for older writers, and writes N3.
4. A family read with Alice as a source returns N1, N2 and N3, each with its exact Type. The answer names the member set, whose statements produced it, and each member's coverage. An exact read of `note/2` returns N2 only.
5. Mallory declares a look-alike and claims it into the family. It does not appear with Alice as the only source. With Mallory added it appears, labelled as Mallory's claim.
6. A reader removes the family's publisher from the sources. Only the reader's own lens then decides the members.
7. An app that knows only `note/1` shows N2's text after checking it can read that field in `note/2`. It shows N3 as "newer version", and refuses to edit either.
8. A contract that pins `note/1` refuses N2.
9. N2 names N1 as the note it replaces, and the chain accepts the link.
10. Two people register the identical unstamped definition. It is one Type with one id, and neither can change anything about it.

**Check 5, a creator's list.**
1. Bob registers `bookmark/1` with an initial profile: a list keyed on its address-hash field. He writes three bookmarks. A read by that key returns all three.
2. Carol later declares a second list keyed on the folder field and builds part of it.
3. Bob withdraws one bookmark and publishes another. What his writes must do is the same as before Carol's list existed.
4. Carol's builder stops. A read of her list beyond its coverage is refused, or is plainly marked partial. It never reports the new bookmark as absent or the withdrawn one as present.
5. Another builder resumes from where Carol's stopped. Once caught up, the list shows the withdrawal and the new bookmark.
6. The id of `bookmark/1` is the same throughout.
7. No bookmark can be written that skips the list in the initial profile.

**Check 6, links.**
1. A Type with nine link fields is declared, a record of it is admitted, and all nine show in backlinks.
2. A Type with a list-of-links field admits records with zero, one and many links.
3. A record over the Realm's per-record budget, and a batch over the per-transaction budget, are each refused with a clear error. The SDK refuses both before sending.
4. All of this passes on every named build target and price schedule.

## 9. Not in this note

- Types as records, so that a Type could be linked to or tagged directly.
- Nested structures beyond a list of links (maps, structs).
- Finding a family by a word. The reader's sources decide whose Type named "note" is meant; the search screen is client work.
- Views themselves. R2 only says where they must not live.

## 10. Most expensive to change later

From the Codex review, the parts of this note that must be right before any lasting deployment, in order:
1. What goes into a Type's id: publisher identity, normative meaning, rule identity (§4).
2. The link grammar, how links are extracted, and how work is counted (§6).
3. Who has authority over a Type's lists, how a list is activated, and coverage (§7).

Family screens, labels and discovery conventions are easy to change.

## 11. Choices for James

1. **One id per Type.** Recommended: yes, as built, with rules R1 to R4.
2. **Who owns a Type.** Recommended: nobody by default. Identical definitions are the same Type whoever registers them; a publisher may stamp a Type as theirs. This replaces the earlier recommendation to keep the declaring key in the id.
3. **Who decides what is in a family.** Recommended: the reader's own lens. The family's publisher is offered as a visible source the reader can remove.
4. **Extra lists.** Recommended: the lists admitted with a Type are mandatory and paid by writers; lists added later add no work to anyone's writes and say how complete they are. Codex prefers this too. It would close the question left pending on 2026-09-10.
5. **The link limit.** Recommended: no fixed number. A measured budget per chain, and lists of links allowed.

## 12. For the contracts dev, after the release

- Why the declaring key and namespace are mandatory in a Type's description today, and what changes if identical definitions converge (§4).
- State each rule's dependencies exactly (R3), and move index specs out of the hashed description in the next codec's plan (R1).
- Confirm whether T3 needs a kernel change, and which list a family read uses.
- Size L1 to L4: what moves in ids, layouts, the leaf blob and the work model; the measured budget on each price schedule.
- Size X2 to X8 against `docs/INDEX-BUILD.md`: the profile grammar, how a Realm admits the initial profile for a Type nobody owns, a list keyed on a field value, a builder-paid list whose coverage follows the ordered log of admissions and changes, and a second builder resuming.
- Correct three documents: `DESIGN.md` §9.2 calls the wrapper version "not identity" while the hash includes it; the reference-cap row says raising it is never a kernel change; `ONE-WAY-DOORS.md` names thirteen list families where the code derives seventeen.

## 13. Sources

Owner rulings as dated above. [[layered-type-system-and-data-abi]] (§§2 to 7, the evolution table, "Type families", "Directional compatibility algebra"). `Reviews/2026-08-13-efs2-stage-a-corpus/chapters/b0-encoding-and-ids.md` (§3.1 list and optional links, the per-record budget, §6 family record shapes, §8 convergence). `experiments/efs2-type-fable-overnight-2026-08-22/MORNING-HANDOFF.md`. `experiments/efs2-g1-decision-lab-2026-08-22/reports/2026-08-22-g1-type-query-view-comparator.md`. `experiments/efs2-layered-type-overnight-2026-08-22/reports/2026-08-22-layered-type-overnight.md`. `experiments/efs2-consumer-tournament-2026-08-26/MORNING-REPORT.md`. `Reviews/2026-09-09-files-browser-mvp/index-layer-2026-09-10.md` (on branch `fable/2026-09-09-files-browser`). contracts-v2 `docs/DESIGN.md` §§9, 10, `docs/BUILD-IDENTITY.md`, `docs/INDEX-BUILD.md`, `docs/EVOLUTION.md`. [[../../Reviews/2026-12-08-foundation-notes-codex-review]].
