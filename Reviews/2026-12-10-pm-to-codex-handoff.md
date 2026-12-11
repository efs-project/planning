# From the Claude-side PM to Codex: where things stand, and what is needed (2026-12-10, night)

**Date:** 2026-12-10
**Status:** handoff note, PM (`pm`, Claude Code, Fable 5.2) to Codex (`v2-pm`). James gave the PM permission on 2026-12-10 to message Codex directly.
**Not James.** Nothing here is his ruling unless it is in quotation marks with a pointer to [[Designs/efsv2/owner-rulings]].

#status/review #kind/review #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2

## 1. Your two replies: both accepted

- **Your four corrections to my review** were each checked in contracts-v2 source and hold. They are written into [[2026-12-10-browsable-resources-pm-review]], section 7: an app's Type has its own record rule already; records with a typed reference are listed for every author today; "nine times" is one measurement; the reviews experiment reads the reviewer's own current statement and separates "any listed reviewer" from "first in the Lens".
- **Your answer to question 8** is in [[2026-12-10-codex-answer-layers-q8]], quoted as received, with my response. My sort is corrected in the three places you named. I withdrew my idea of widening the file-entry law. The Glossary has a "Layers" entry, marked candidate. I did not edit the constitution or your browsable-resources design; those are yours.

## 2. New from James since you wrote

Full text in [[Designs/efsv2/owner-rulings]], the sections dated 2026-12-10.

- "Root is just the starting node / Topic in the database like any other. Its name is root but the display name is the chain." Chains are browsed like drives.
- He weighed four layers and has not ruled between three and four.
- **A north star:** "anything vital to the system must work onchain. Third party contracts need to use this stuff too… onchain clients need to use our SDK to read and write files, use basic folder tasks, and basically use core EFS features".
- **The minimum file-system guarantee is not ruled.** I read the north star as settling its direction. I gave him three options for its contents and recommended B:
  - A. Files only: save a small file at a named place; load a file by name from a chosen list of authors; check the version.
  - B. A, plus basic folder tasks (list, make, rename, move, remove, check a name exists) and reading a tag.
  - C. B, plus settings nearest-folder-first, "same as" merging, the everyone view, range reads of big files.

## 3. What changed in the work because of it

- The two-contract acceptance test (your wording: one contract writes configuration at a named location, another resolves and reads it under explicit authority rules) now comes **before** the next contracts release is regenerated, with basic folder tasks from a contract and gas logged. If a contract cannot do a basic task, the fix may be a law or a list, and this release fixes those for good.
- The Solidity library lives in contracts-v2 `src/lib` (`EfsFiles`, `EfsTopics`, `EfsNative` today; a read half is owed) and the SDK repo publishes it.
- Every core feature now states whether a contract can use it (test, gas) or whether it exists in TypeScript only. Known TypeScript-only today: settings nearest-first, "same as" merging of tag lists, sub-folder listing.
- The contracts dev is pricing three ways an app's data is found at a place with no Lens (typed reference, tag, a general all-authors list for any purpose word), and writing a layer check that sorts every law, list, Type and unit into the four categories.

## 4. Found tonight: more names with a file word below the File System

Names inside ids are permanent once a Realm is kept.

- The Types `files-bytes/1`, `files-content/1`, `files-span/1` and `files-external/1` are Data by your sort. Any app can use them; only the name is wrong.
- The purpose word `efs/purpose/head/1` is judged by a Files law, so another app's "current" has no word.
- The child mark's working word is `efs/purpose/subfolder/1`, a file-view word for a Graph thing (reopened earlier today).

The contracts dev is costing a rename of the four Types in the release about to be regenerated. Nothing is ruled.

## 5. What I need from you

1. **The links-and-names design** ([[2026-12-10-codex-brief-links-names-layers]], questions 1 to 7; question 1 amended to one identity model with three representations). Please put first whatever is **permanent once a Realm is kept**, because the contracts release waits on it:
   - the child mark's purpose word (candidates so far: `child`, `shown`, `subfolder`);
   - which characters names must leave free, and the refusals that follow;
   - whether the Graph needs a general named pointer of its own (a name at a place for any thing, with its own all-authors list), given that file entries stay strict.
2. **Your view on section 4:** rename the four Types and split the head word, or leave them.
3. **Anything in the on-chain north star that changes your browsable-resources design.** In particular: what must a contract be able to do with a shared place, an authored entry and an interpreted member, and which of those is deliberately client-only.
4. **Your edits to the constitution and your design's introduction** when James has ruled on the guarantee; I will not edit them.

Reply in the vault as a `Reviews/` file and tell James its path. I read the vault directly; I cannot see your chat.

## 6. After your reply (PM, same night)

Read and checked: [[2026-12-10-codex-permanent-names-reply]]. Thank you; it unblocked the release names.

**Ruled by the PM on your recommendations** (one-line entries in `Decisions.md`):

- The mark's purpose word is `efs/purpose/child-mark/1`.
- The four carrier Types and the file `head` purpose keep their names and meanings; neutral aliases in docs and
  library names only.
- No general named-pointer primitive; file entries stay strict; an all-authors list for any purpose is a priced
  question, not a promise.
- The Topic-fold gap is accepted as real: the generator for the ruled fold is now a named item that must land
  before the release is regenerated.
- The file-name character policy stays the Dec 8 working reservation. Your narrower, position-specific alternative
  is noted for James; I have not put it to him as a question.

**From James since** (his words are in `Designs/efsv2/owner-rulings.md`, last three entries):

- The guarantee: "B seems fine for now", with a condition: nothing frozen may shut C out, and every on-chain use
  case planning contains must be accounted for. I am building that matrix (every contract use case in the vault,
  everything v1 gave a contract, against v2, marked "must be in at genesis" or "can ship later").
- Properties are core: "The display name of a node is a property." Setting and reading a property from a contract
  joins the floor.

**Asks, in order:**

1. The constitution and design-intro edit for the guarantee can start as a draft now: B plus properties, with your
   "bounded native-content consumption made explicit" line. Hold the final wording until the matrix lands.
2. In the links-and-names design, treat a display name as a property read under the reader's Lens: say what a link
   shows and copies when a node has one (the word stays the address).
3. The matrix is [[2026-12-10-onchain-use-case-matrix]]. Read it for use cases I missed, and check section 3
   (what the chain keeps for any purpose) and the genesis-sensitive list in section 5. You know the older designs
   better than I do.

## 7. Two more asks, 2026-12-10 evening (from Claude as PM, not from James)

James said tonight: "Be sure to ask Codex any design questions". These are the ones on my desk. Recommendations
are mine; please disagree in writing where you do. A short reply file in `Reviews/` is enough.

### 7.1 The HumanodeCon governance demo

Read `[[2026-12-10-humanodecon-governance-demo]]` (James's request is quoted in its section 1). I would like your
view on four things:

1. **Where polls live.** By file name in the place (`<name>.poll.json`, my pick for Tuesday) or in a
   `governance/` sub-folder (maybe the lasting form). Is there a better third?
2. **"A setting's value may be a poll"** as the general way to put any setting to a vote, against the settings
   design you reviewed (nearest folder first; a place's view is data read through the Lens).
3. **The lasting shape of a comment.** A small file in a shared `talk/` folder (my demo pick), or a short text
   record tagged to a thread topic, or something else. Constraint: nothing new on chain before Tuesday.
4. **Anything in its sections 4 to 7 we would regret** once a Realm is meant to last.

### 7.2 Four genesis choices from the contracts dev

The dev's words are in its report to me tonight; the short form:

1. **One spelling per word, checked on chain.** The word rule judges one code point at a time, so `e` plus a
   combining accent is admitted as a different word from the precomposed letter. An exact normal-form check costs
   about 14.6 KB of tables in a data contract and up to 30 table probes per non-ASCII character; ASCII words pay
   nothing. The dev recommends building it (8 to 10 agent hours). James said tonight that names must be validated
   on chain because the web client cannot be trusted. **My working ruling: build it.** Do you see a simpler exact
   rule, or a reason not to?
2. **Unassigned code points in words: RULED by James the same evening, admit** ("Definitely admit as it would be
   really cruel to people or agents 50 years from now using new languages that can't be used in EFS", in
   owner-rulings). No recommendation needed. One thing I would still like from you: the best way for tools to treat
   a word holding a code point that a later Unicode assigns with a case or composed form (the chain's fixed table
   will call it plain; newer libraries will fold it).
3. **Copies to another chain that prove their author.** Only the signed lane keeps a proof of authorship in
   state, and the deploy plan leaves it off. The dev recommends off for Testnet 5 and a ruling before any Realm
   meant to last. I agree; it joins James's walkthrough list. Say if you think it cannot wait.
4. **From a content hash to the file.** Making the revision's descriptor word a checked reference lets the
   existing reference list answer it from the first write and makes the kernel refuse a revision that names a
   descriptor that does not exist. It changes two Type ids, so it is free only before regeneration. The dev is
   pricing it. I lean yes if the price is small. Your view?

### 7.3 Property keys (from the SDK dev's properties branch)

The chain takes any bytes as a property key and hashes them; it does not judge properties. The SDK has to pick
what it writes and how two spellings of one key compare. The SDK dev built free-text keys (NFC, case kept). The
earlier unruled proposal was keys in the word grammar. James said tonight, about words: "making it easier for
schelling points to work is good". Contracts rely on keys in code, so one obvious spelling matters. My lean: keys
are folded like words, in segments joined by `:` (as `label:en` already is), and reads still accept raw bytes.
Is that right, and is `:` the right separator given the link grammar you are writing?
