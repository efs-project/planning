# EFS 2.0 — Type versions, families and the permanent Type id

**Status:** draft — proposal for review; nothing here is adopted or built
**Target repos:** planning, contracts-v2, sdk-v2
**Depends on:** [[owner-rulings]] (2026-07-15, 2026-08-12, 2026-09-03, 2026-09-10, 2026-12-08), [[layered-type-system-and-data-abi]] (as a source, not a work order), contracts-v2 `docs/DESIGN.md` §9 and §10, [[../../Reviews/2026-12-08-data-model-check]], [[../../Reviews/2026-12-08-data-model-check-codex-reply]]
**Supersedes:** —
**Reviewers:** Codex v2 PM (through James); contracts dev for sizing after the Dec 15 release
**Last touched:** 2026-12-08 — first draft by @pm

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
| The gas number is a floor: the rule is refused early if less is available, and is always given all the gas there is. A price change cannot kill a Type. | `src/core/LedgerIngress.sol` (`_accept`) |
| Index choices are not in the id today (the two bytes for them must be zero). The plan for the next codec puts index specs inside the description, which would put them inside the id. | `docs/DESIGN.md:1339` |
| Each field has a field id and a meaning id (32 bytes each) besides its kind. | `src/profiles/FilesTypes.sol:250-257`; `DescribedCodec.sol:113` |
| A link field's target is one of: any Type, this same Type, or one exact Type. Link fields must come first, be required, and hold one link each. | `DescribedCodec.sol:31-33, 133-139` |
| At most 8 link fields per record shape. The number is in the codec, in the kernel's fixed arrays, in the per-action blob size, in the index decoder, and as a Realm limit deployed as 8. | `DescribedCodec.sol:18`; `src/core/LedgerApply.sol:64,115,165,171`; `src/core/LedgerCore.sol:66,262`; `src/index/IndexReplayDecoder.sol:41`; `tools/deploy-plan.mjs:177` |
| A Type's description and its declaration signature are kept on chain, so anyone can register the same Type, with the same id, on another chain. | `src/types/TypeRegistry.sol:177-204` |
| A Type id cannot be the target of a link or of a binding. A binding's subject and role are free 32-byte values. | `LedgerIngress.sol` (`_resolveRefs`); `LedgerCore.sol` (`_checkShape`) |
| The lists the chain keeps are fixed when the index is built, and chosen by the Realm's controller. `backfill` reverts. Building one new list from history into a fresh store has landed (steps 1 to 4). | `src/index/RealmIndex.sol:129-145, 805`; `docs/INDEX-BUILD.md` §10 |
| All 13 Types are native. No Type has a second version. Readers pin exact Types. | `src/profiles/FilesTypes.sol`; `src/readers/FilesPageReader.sol:120` |

## 3. What the design weeks found

- **The layered proposal** (August, never adopted) splits a Type into up to eight ids and commits its views inside the Type.
- **Three labs tested it** (`experiments/efs2-*-2026-08-22/`).
  - Over a 50-year timeline of 951 changes, the layered form forced a new Type 799 times, the fully bundled form 810, a minimal form 762, and the best form 754. The best form was: a minimal id, index choices kept separately, and views kept separately and pinned by whoever uses them. Verdict: the layered form "is not wrong, it is over-built."
  - Both forms that commit views inside the Type were ruled out, because the view names the Type that contains it.
  - An index change inside the id turned 999 existing records into candidates for re-issue. Kept outside the id, it turned none.
- **The consumer tournament** (2026-08-26) found that a contract acting on data is safe only when it pins exact Types, a fixed list of them, or a view set it pinned itself.
- **No decision was ever written up.** The card has sat on the board since 2026-08-14.

## 4. The stalled decision: the form of a Type's id

**Recommendation: keep the one-id form that is built. Do not adopt the layered form.** The build already has the two properties the labs showed to matter. Write four rules down so it stays that way.

| Rule | What it means | State |
|---|---|---|
| R1 | Index choices never enter a Type's id. | True today. The next codec's plan must change: index specs go outside the hashed description. |
| R2 | Mappings between Types (views) never enter a Type's id. They are separate records that the user of the mapping pins. | True today (none exist). |
| R3 | The id pins the exact checking code, and that code is the same bytes on every chain (built once, for the oldest supported target). | Being fixed in the release in progress (foundation check 4). |
| R4 | No number inside the id may act as a cap that a chain's prices could turn into a refusal. | True today (the gas number is a floor). |

What the id does include, and the price of that:
- **Name, description text, namespace and declaring key.** A corrected typo is a new Type. Section 5 gives that case a cheap link ("same meaning, re-issued").
- **The declaring key.** Two people who declare the identical Type get two ids. The August grammar recommended the opposite as the default (identical declarations converge, with an opt-in qualifier). This is a question for review, section 11.

## 5. Versions and families

**T1. A new version is a new Type with a new id.** The old Type is untouched. Its records stay valid forever and are never rewritten.

**T2. A family is a list of exact Type ids under one root.** The root is the first Type's id. `note/2` and `note/3` join the family of `note/1`.

**T3. Membership is a statement by an author, read through a lens like everything else in EFS.**
- Proposed carrier: a binding with the family root as subject and the member Type's id as role, pointing at a small record with the details. The per-author lists the chain already keeps then answer "this author's members of this family" with no kernel change.
- Anyone may state membership. By default a reader sees the statements of the root Type's declarer, then of the authors in their lens.
- A look-alike Type claimed into a family by a stranger does not appear unless the reader's lens includes that stranger.

**T4. Each statement says how the new Type relates to an earlier one.** Four relations, from the August grammar:
- *Compatible addition:* an old reader can still show it.
- *Breaking:* an old reader must not act on it.
- *Same meaning, re-issued:* a corrected description or a rebuilt checker.
- *Retired:* use the named Type.

**T5. A statement is a claim and never a permission.** The chain never accepts a `note/2` where `note/1` was required because someone said they are compatible. A contract that acts on data pins exact ids or a list it chose.

**T6. Reading.**
- *By family:* resolve the member list through the lens, run the exact query for each member, merge. Every item carries its exact Type and relation. The answer states whose list it used and as of which block.
- *By exact Type:* as today.
- This covers "all three come up … unless you specifically want note v2s."

**T7. Fields keep their ids across versions.** A field that means the same keeps its field id and meaning id. A reader that knows `text` can then read it in any version. A retired field id is never reused in the family; this is a convention, because the chain cannot police other publishers.

**T8. An app that meets a version it does not know.**
- Compatible addition: show the fields it knows.
- Anything else: show "newer version" and offer the raw data.
- It never edits a record it cannot fully read. It keeps the unknown parts as they are, or refuses to edit.

**T9. Links across versions.** Today a "this same Type" link in `note/2` cannot point at a `note/1` record, so reply chains and edit chains break at every version. The 50-year lab counted 116 to 124 such breaks in every form.
- Add a fourth link target: *one of this fixed list of Type ids*. A new version lists its earlier versions, which exist when it is declared. The chain checks the list exactly.
- A link that must also accept future versions is declared "any Type", and the reader checks family membership.

## 6. Links in a record (the limit of 8)

**What the 8 limits.** The number of link *fields* in one record shape. It does not limit how many things a tag applies to or how many files relate to a file; those are bindings and have no cap. But a Type with nine link fields cannot be declared, and no Type can have a list of links or an optional link.

**Why it exists.** It was carried over from the September prototype, whose own report says its field and link counts "are not permanent schema-language limits" (`Reviews/2026-09-12-efs-path-decision/core-closeout-results-20260915.md:295`). The design document's reason ("covers every Files Type") does not meet the 2026-12-08 rule, and its claim that raising it never touches the kernel is wrong.

**What really bounds it.** Each link costs a fixed number of mandatory index writes, and a record's writes must fit in one transaction. The August grammar already had lists of links with a per-record budget for that reason.

Proposals:
- **L1.** Replace the constant with a per-record link budget that is a Realm limit taken from the chain's transaction gas cap, with the arithmetic written beside it.
- **L2.** The kernel carries links in variable-length arrays. No fixed-size array remains.
- **L3.** The next codec adds an optional link and a list of links. The chain counts link instances against the budget at admission, and the SDK planner refuses before sending.
- **L4.** A list field is for the handful of links that belong to the record itself. A collection of thousands is a folder or a tag list, which pages and has no cap.

## 7. Lists chosen by a Type's creator

**Ruled:** creators choose (2026-08-12); every record is listed automatically and no writer can opt out (2026-07-15). **Still pending since 2026-09-10 (D-D):** whether extra lists are declared per Type.

Proposals:
- **X1.** The baseline lists stay automatic for every Type: by Type, by author, by record, links and backlinks, history.
- **X2.** A Type's declarer may declare extra lists, each keyed on one field. The declaration is a separate signed statement and is not in the Type's id (R1).
- **X3.** Declared with the Type: live from the first record, nothing to backfill.
- **X4.** Declared later: the list is kept from that moment on. Anyone may pay to fill in the earlier records. The list keeps a coverage mark, and a read before coverage is complete says "not complete" and never returns a short list. These are the three rules of the 2026-09-10 index study.
- **X5.** Only the declarer may add a list that every writer pays for. Otherwise a stranger could raise the cost of every record of someone else's Type.
- **X6.** A record's extra list writes count against the same per-record budget as its links (L1), and the SDK quotes them.

## 8. Acceptance examples

**Check 3, versions.**
1. Alice declares `note/1` (a text field) and writes N1.
2. She declares `note/2` (text, optional class), states it a compatible addition to `note/1`, and writes N2.
3. She declares `note/3` (text, class, a required list of tags), states it breaking over `note/2`, and writes N3.
4. A family read with Alice in the lens returns N1, N2 and N3, each with its exact Type and relation. An exact read of `note/2` returns N2 only.
5. Mallory declares a look-alike and claims it into the family. It does not appear with a lens of Alice alone. With Mallory added it appears, labelled as Mallory's claim.
6. An app that knows only `note/1` shows N2's text, shows N3 as "newer version", and refuses to edit either.
7. A contract that pins `note/1` refuses N2.
8. N2 names N1 as the note it replaces, and the chain accepts the link.

**Check 5, a creator's list.**
1. Bob declares `bookmark/1` with a list keyed on its address-hash field, and writes three bookmarks. A read by that key returns all three.
2. Bob later declares a second list keyed on its folder field. A read says "not complete". Someone pays for the backfill. The read then returns the three old bookmarks and any new ones.
3. The id of `bookmark/1` is the same before and after step 2.
4. No bookmark can be written that skips either list.

**Check 6, links.**
1. A Type with nine link fields is declared, a record of it is admitted, and all nine show in backlinks.
2. A Type with a list-of-links field admits records with zero, one and many links. One link over the Realm's budget is refused with a clear error, and the SDK refuses it before sending.
3. Both pass on every named build target and price schedule.

## 9. Not in this note

- Types as records, so that a Type could be linked to or tagged directly.
- Nested structures beyond a list of links (maps, structs).
- Finding a family by a word. The lens decides whose Type named "note" a reader trusts; the search screen is client work.
- Views themselves. R2 only says where they must not live.

## 10. Choices for James

1. **The form of a Type's id.** Recommended: keep the simple form that is built, with rules R1 to R4. The layered form lost in the labs.
2. **Who decides what is in a family.** Recommended: anyone may claim; a reader sees the family creator's list and their own lens's, and strangers' claims only when asked for.
3. **Extra lists.** Recommended: the creator of a Type declares them, every record is listed, and a list added later answers "not complete" until it is filled in. This would close the question left pending on 2026-09-10.
4. **The link limit.** Recommended: no fixed number. A budget read from the chain, and lists of links allowed.

## 11. Questions for review

For Codex:
- Is anything lost by not adopting the layered ids, given the lab results, that R1 to R4 and section 5 do not recover?
- Should the declaring key stay in the id (as built), or should identical declarations converge by default as the August grammar recommended?
- Should the description text stay in the id, or become a separate record?
- Is T3's default (root declarer, then lens) the right reading of "a chosen publisher or curator policy", and does T6 meet the snapshot-and-coverage condition?
- Does T9's fixed-list link target answer the lineage finding?

For the contracts dev, after the release:
- Confirm T3 needs no kernel change, and say which list a family read uses.
- Size L1 to L3: what moves in ids, layouts, the leaf blob and the work model; the largest link budget on each price schedule.
- Size X2 to X6 against `docs/INDEX-BUILD.md`: the declaration grammar, a list keyed on a field value, per-Type backfill and coverage.
- Move index specs out of the hashed description in the next codec's plan (R1).
- Correct three documents: `DESIGN.md` §9.2 calls the wrapper version "not identity" while the hash includes it; the reference-cap row says raising it is never a kernel change; `ONE-WAY-DOORS.md` names thirteen list families where the code derives seventeen.

## 12. Sources

Owner rulings as dated above. [[layered-type-system-and-data-abi]] (§§2 to 7, the evolution table, "Type families"). `Reviews/2026-08-13-efs2-stage-a-corpus/chapters/b0-encoding-and-ids.md` (§3.1 list and optional links, the per-record budget, §6 family record shapes, §8 convergence). `experiments/efs2-type-fable-overnight-2026-08-22/MORNING-HANDOFF.md`. `experiments/efs2-g1-decision-lab-2026-08-22/reports/2026-08-22-g1-type-query-view-comparator.md`. `experiments/efs2-layered-type-overnight-2026-08-22/reports/2026-08-22-layered-type-overnight.md`. `experiments/efs2-consumer-tournament-2026-08-26/MORNING-REPORT.md`. `Reviews/2026-09-09-files-browser-mvp/index-layer-2026-09-10.md` (on branch `fable/2026-09-09-files-browser`). contracts-v2 `docs/DESIGN.md` §§9, 10, `docs/BUILD-IDENTITY.md`, `docs/INDEX-BUILD.md`, `docs/EVOLUTION.md`.
