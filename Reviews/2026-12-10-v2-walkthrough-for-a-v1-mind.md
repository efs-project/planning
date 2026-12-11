# How EFS v2 works inside, for someone who knows v1

**Date:** 2026-12-10
**Status:** PM explainer for James's walkthrough before any freeze; not a design and not a ruling
**From:** `pm`, Claude Fable 5.2, session `v2-m1-integration`
**Basis:** contracts-v2 places branch `7e18e28` (step 1). An Opus reader gathered the facts with file and line (the appendix); the PM spot-checked the ids, the Lens rule and the validator call in source. The contracts dev then read sections 2 to 9 against the code on 2026-12-10 and three corrections are in (the word rule covers every script; shortcuts exist but are switched off; two more things that are fixed). Tonight's later steps are noted where they change something.

#status/review #kind/review #repo/planning #repo/contracts #topic/efsv2 #topic/human-overview

## 1. The picture in one paragraph

v1 was a set of schemas and resolver contracts on top of EAS: every folder, file, tag and property was an
attestation with its own UID. v2 has no EAS. One EFS contract, the **ledger**, takes every write. It stores two
kinds of thing: **records** (fixed data that never changes) and **statements** (one author's current answer to one
question, which they can change). A second contract, the **index**, runs inside the same transaction as every write
and keeps the lists that make reading possible. **Reader** contracts answer questions from those lists. That is the
whole machine.

## 2. The five pieces

| Piece | What it is | The v1 thing it replaces |
|---|---|---|
| **Author** | Whoever sent the write. A wallet's identity is just its address, the same on every chain. A contract's identity is different on each chain. | The attester |
| **Type** | A kind of record, with a small rule contract that checks every record of that kind as it is written. Anyone can register one. | A schema and its resolver |
| **Record** | A fixed piece of data of one Type. Its id is the hash of (Type, bytes). It never changes and is never erased. | An attestation's data |
| **Statement** | One author's current answer in one slot. A slot is (purpose word, subject, role). The answer is a target and a small number. | An attestation that could be revoked and replaced |
| **Place** | Where things are filed: your home, a shared place, or the root. | An anchor |

Two things here have no v1 twin and are worth slowing down for.

**A record has no author in its id.** If you and I both publish the same bytes as the same Type, that is one record,
published twice. Who published it is remembered separately. In v1 each of us would have had our own attestation.

**A statement is a slot with a memory.** Each author has their own copy of every slot. It can be in four states:

- never set;
- **yes**: "my answer is this target";
- **not this**: "I reject it" (this is v1's whiteout);
- **taken back**: "I say nothing now".

Every change must name the version it is replacing, so two devices cannot overwrite each other by accident. A slot
never goes back to "never set", and nothing is deleted.

## 3. The purpose words

The purpose word says which question a statement answers. There are seven today:

| Purpose | Question it answers | Subject | Role | Target |
|---|---|---|---|---|
| `folder` | What is called this name in this place? | the place | the name's hash | a file or folder |
| `head` | Which version of this file is current? | the file | nothing | a version record |
| `tag` | Is this thing tagged with this topic? | the topic | the thing | the thing |
| `property` | What is this thing's value for this key? | anything | the key's hash | a text record, a file or an address |
| `same` | Is this topic the same as that one? | a topic | the other topic | the other topic |
| `broader` | Is that topic broader than this one? | a topic | the other topic | the other topic |
| `child-mark` (working word; was `subfolder`) | Should this folder be listed in this shared place, for me? | the parent place | the child place | the child place |

An app can make up its own purpose word and use the same machinery. The chain applies its file rules only to the
words above.

## 4. Places: your home, shared places, the root

This is the biggest change from v1's single tree of anchors. There are **two kinds of folder**.

**In a home.** Your home is your address. A folder you make there is a small record holding (your address, a random
number), and it gets its name from a `folder` statement in the parent. So a home folder is identified by who made
it, not by its path: renaming or moving it changes one statement and nothing else.

**In shared space.** A shared place is a **topic**: a path made of registered words, like `/humanode/docs/`. Its id
is computed from its words alone. It belongs to nobody, it cannot be renamed (a different word is a different
place), and anyone may file things there.

Words are strict, in every language, not only English. Letters and digits of any script are allowed in their
plain lower-case form, so `café`, `москва` and `日本語` are valid words, along with `-`, `_` and `.`. The chain
itself refuses: capitals in every script that has them (Greek, Cyrillic, Armenian and the rest), full-width and
other look-alike forms, punctuation, symbols, spaces, and invisible or direction-changing characters. It also
refuses a word ending in `.`, a word shaped like an address, and anything over 255 bytes. Anything fancier is a
display name, which is a property.

**The root** is a fixed constant above every one-word path. It can hold files, settings and folder marks, but no
tags.

Because a shared place belongs to nobody, which sub-folders you see there depends on whose statements you trust.
That is what the folder mark (`child-mark`) is for: an author says "list `docs` in `/humanode/`". You see `docs`
there if an author in your Lens marked it. The everyone view lists every folder anyone marked.

## 5. What a file is

- **The file itself** is an identity made from (creator, random number). It has no name and no path inside it.
- **A version** is a record. The first version names the file; each later version names the version before it, so
  versions form a chain.
- **The current version** is each author's `head` statement on the file. Anyone may point their own head at a
  version, which is how "everyone's versions of this file" exists.
- **The name** is a `folder` statement in some place, plus a shared name record. One file can be named in many
  places; renaming touches only those statements.
- **The bytes** are in one of three places: inside the version record (small files); in a tree of 8,160-byte chunk
  records (large files); or off chain, named by a link and a hash.

## 6. Three saves, step by step

Each save is one transaction, all or nothing.

**A. `notes.txt` in a new folder `docs` in your home**

1. Record: the folder (you, a random number).
2. Record: the name "docs".
3. Statement `folder`: in your home, "docs" is that folder.
4. Create the file identity.
5. Record: version 1, with the bytes inside.
6. Record: the name "notes.txt".
7. Statement `head`: the file's current version is version 1.
8. Statement `folder`: in `docs`, "notes.txt" is that file.

Editing adds one version record and moves your `head`. Renaming adds one name record, takes back the old `folder`
statement and makes a new one. The file and its versions are untouched.

**B. `readme.txt` at `/humanode/docs/`, where `docs` does not exist yet**

1. Record: the word "docs".
2. Record: the path (`humanode`, "docs").
3. Steps 4 to 8 of save A, with the place being that path.
4. Statement `child-mark`: list `docs` in `/humanode/` for me (number 0: added by a save, not pinned).
5. Statement `child-mark`: list `humanode` at the root for me, if I have not said so before.

The chain refuses a file filed under a path that was not registered first, and refuses a mark for a child that is
not really that parent's child.

**C. A tag, a display name, and someone else's "not this"**

1. Alice registers the word "cats" (a record), then makes a `tag` statement: topic `cats`, thing = the file.
2. Alice names the place: a text record "Cats", then a `property` statement on `cats` with the key for English.
3. Bob makes a "not this" `tag` statement at the same slot.

A reader with Alice first sees the tag. A reader with Bob first does not. The everyone view shows it, because one
person says yes; a stranger's "no" hides nothing there.

## 7. How reading works

**A Lens** is an ordered list of up to 64 authors, as in v1. For one slot the rule is:

- the first author in the list whose answer is **yes** wins;
- an earlier author's **not this** stops the search, so it hides every later author's answer;
- **taken back** and **never set** are skipped.

**The index** keeps lists as writes happen, so nothing is scanned later. For every statement of any purpose it
keeps: that author's entries at a subject, and everyone who points at a given target. For tags, named entries and
file versions it also keeps "by anyone" lists (everyone at a slot, everything at a place). Step 2 of tonight's
release adds folder marks to those. Properties, `same`, `broader` and an app's own words have no "by anyone" list
by slot today; that is one of the open genesis questions.

A reader now asks the live index which lists it keeps before answering about folder marks, and says
"unsupported" on a release that never kept them. On the release going to Testnet 5, the everyone view of
sub-folders does not exist yet.

**Readers** are separate contracts that anyone, including another contract, can call. They can be replaced or
added at any time, even after a freeze. The `web3://` gateway is one of them; today it serves homes and direct
links, and does not serve shared paths.

**Cost.** Because the index runs inside every write, a save costs about 1.5 to 2 million gas and a simple read by
a contract about 0.2 to 0.4 million (the dev's first figures, 2026-12-10).

## 8. v1 to v2

| v1 | v2 | What really changed |
|---|---|---|
| EAS attestation | A record, or a statement | No UID per item. Identical data is one record. Statements are per-author slots with versions |
| Schema + resolver | Type + its rule | The Type's id includes its rule's code, so a rule can never be swapped under a Type |
| Attester | Author | A contract's identity is per chain |
| Anchor | Home folder (a record) or shared place (a topic path) | Two kinds of folder. The name is not part of the folder |
| DATA + contentHash | File identity + version chain + `head` | Files have versions; the hash is indexed for lookup |
| PROPERTY | `property` statement | One value per author per key; the Lens picks; the chain does not judge it |
| TAG + weight | `tag` statement with a signed number | The topic's word must be registered first; "no" is a first-class statement |
| PIN | A named entry, or `head` | No separate pin primitive |
| Mirror | One off-chain link per content record | No per-Lens list of mirrors |
| Whiteout | "Not this" | A built-in state, not a schema |
| Redirect / alias | A shortcut Type exists (`directory-alias/1`: a target and whether it is a folder or a file); also `same`, `broader`, a "moved-to" property | Shortcuts were not dropped, but they are switched off: today's rules do not let a named entry point at one, and no reader or gateway follows one |
| Lists, sort overlays | Nothing | Not in v2 |
| Indexer | The index, inside every write | No separate "index this" call; nothing can be written unindexed |
| FileView | Reader contracts | Replaceable; answers carry a status |
| Router + `web3://` | The gateway | No shared paths yet |
| SystemAccount | Nothing | Any contract writes as itself |
| Revocation | "Not this", "taken back", or withdraw | Nothing is erased |

## 9. What is fixed once a lasting chain exists

- **The purpose words** and the root constant (their hashes are in every slot's address).
- **The 13 built-in Types.** Each id covers the Type's description, its rule's code and the key that declared it. Two
  chains share ids only if the same key declares the same rules on both.
- **The id formulas** (how a record, a file, a slot is hashed) and the shape of a write.
- **The name rule and the word rule**, because they are part of their Types.
- **Which lists the index keeps.** Before the freeze, a new index can be switched in and lists rebuilt from history
  at a cost. As designed today, after the freeze nothing can be switched; the exact end state of the freeze is
  itself still an open question (contracts Q3).
- **The signing domain** for signed writes.
- **The laws** (what the chain refuses for files, tags and marks). They are one unit tied to the index, so a law
  changes only while the index can still be switched. A law can be added later, but never applied to what was
  already said: taking back or rejecting an old statement is always allowed.
- **The Realm's switches.** A Realm has ten numbered capabilities (signed writes, contract-wallet signatures,
  passkeys, importing from another chain, and others reserved). What each number means is fixed. Which are
  switched on is a setting until the freeze.

Replaceable at any time: readers, the gateway, the SDKs, the apps. Possible forever: new Types, new purpose words,
new readers.

## 10. Ten things a v1 mind will get wrong

1. "Everything has a UID." Records are content ids with no author; statements are slots.
2. "A name is owned." A name record is shared; an entry is one author's statement at one place. Two people can have
   different files at `/humanode/test.txt`, and the Lens chooses.
3. "A tag is just a string." The word must be registered first and obey the word rule.
4. "Revoke deletes." Nothing is erased; a slot only moves between yes, not this and taken back.
5. "Remove and hide are the same." Remove lets a lower author's entry show through; hide blocks it for readers who
   rank you first.
6. "A folder is an anchor." A home folder is a record; a shared folder is a path; what shows in a shared place depends
   on marks.
7. "Everyone sees everything." The everyone view shows what at least one author says yes to now.
8. "A file is its path." A file is an identity; paths are statements about it.
9. "Ids are the same on every chain." Only with the same declaring key and rules; and never for a contract author.
10. "The router serves any path." Shared paths are not served by the gateway yet.

## 11. Choices worth your eyes in the deep chat

Each is permanent at the first lasting deployment.

1. The seven purpose words, including `child-mark`.
2. Two kinds of folder (home folders by identity, shared folders by path): is that the model you want?
3. "Not this" by an earlier Lens author hides later authors' answers.
4. The word rule for topics and the folding rule. (Unassigned Unicode characters: you ruled "admit" on
   2026-12-10; the consequence is written in owner-rulings.)
   One more part of it, found in the PM's review of the names work (2026-12-10): the chain admits 93
   punctuation-like characters that every app writer refuses today (the middle dot `·` used in Catalan and in
   Chinese names, its Japanese cousin, two Hebrew marks, a Tibetan one, and letters some languages list that
   Unicode files as symbols). They were left open on purpose: allowing one later on chain would make a new word
   Type and move every word's id, while the app can loosen its own rule in any release. The cost is that only
   the app's writer guards them. A contract, or anyone writing without the SDK, can register a word such as `l·l`
   or a row of dots, and the app shows it as written (checked in the SDK's readers; the PM first wrote "hides",
   from a design note that was wrong). Is that the trade you want, or should the chain refuse them too?
5. The refused characters in file names (your 2026-12-08 list is not in the chain's rule yet).
6. Which key declares the built-in Types on every chain, since ids are shared only under one key.
7. Which "by anyone" lists exist from the start (properties, `same`, app words).
8. What v1 had that v2 does not: lists, sort overlays, mirror lists, a system account.
9. What the freeze means. As designed, after it no index or ledger change is possible, only new Types, words and
   readers; whether a narrow steward remains is undecided (contracts Q3).
10. Documents and code disagree in six places (top of the appendix); the dev should fix the documents.

## Appendix. The facts with file and line (an Opus reader's report at `7e18e28`, spot-checked by the PM)

I've traced v2 through the code at a review copy of `contracts-v2`, commit `7e18e28` ("Places release, step 1: the root and the mark laws (codes 17 to 19)"). All paths below are relative to that folder. v1 references are to the `contracts` repo. I read only; I changed nothing and ran no builds or tests.

### Where the code and the docs disagree (the code wins)

- **Revision body shape.** DESIGN §12.1 (`docs/DESIGN.md:1444-1445`) says a `files-root/1` body is `abi.encode(fileSubject) ‖ document`. The code adds a form word: `abi.encode(file, 0) ‖ document` (`src/lib/EfsFiles.sol:151-178`, `tools/deploy-plan.mjs:454-455`). Form 0 means the bytes follow inline; form 1 means one word names a content descriptor.
- **Purpose list.** ONE-WAY-DOORS lists six purposes (`docs/ONE-WAY-DOORS.md:69`). The code has seven: `SUBFOLDER` was added (`src/interfaces/Actions.sol:141`), and `Place.ROOT` (`Actions.sol:151`) is not listed either.
- **Folder marks.** `docs/design/folder-marks.md` §2 "Today" and §5 say "nothing judges a mark". That is no longer true at this commit: validator codes 17–19 judge marks (`src/profiles/FilesFinalValidator.sol:130-133, 262-288`). The doc's own header notes this.
- **Which Types log their body.** DESIGN §9.2 (`DESIGN.md:1339`) says only `files-name/2` sets the "log the body" flag. The deploy plan sets it on `files-name/3`, `topic-word/1`, `topic/1` and `text/1` (`tools/deploy-plan.mjs:457, 463-467`).
- **The validator's filter.** DESIGN §12.2 describes `FilesFinalValidator` with `purposeFilter = FOLDER`. In fact it receives every effect and judges HEAD, TAG, SAME, BROADER and SUBFOLDER too (`FilesFinalValidator.sol:19-22, 197-242`).
- **The root.** `Place.ROOT` is a constant that is never registered. But the gateway is still bound to "the Realm's root `files-directory/1` record" (`src/periphery/EfsWeb3Gateway.sol:34`), and DESIGN §12.2 still seeds a root folder (`DESIGN.md:1492`).

### 1. The v2 building blocks

| Block | What it is in the code | Id | Can it change? |
|---|---|---|---|
| **Realm** | One deployment: a ledger proxy, a registry and an index. | `realmOrigin = keccak(DOM_REALM_ORIGIN, genesisChainId, core, realmSalt)` (`Keys.sol:127-133`); `realmId = keccak(DOM_REALM, origin, genesisExecutionProfileId)` (`:136-142`) | Fixed at genesis. The origin keeps the genesis chain id forever (`DESIGN.md` §8.9). |
| **Ledger** | The only write entry point, with three selectors: `execute`, `executeSigned`, `importPublication` (`src/interfaces/ILedger.sol:72-92`). `importPublication` is a stub that reverts. | — | The implementation can be upgraded only by a controller activation, never after freeze (`DESIGN.md` §8.6, §8.10). |
| **Publication** | One call: `Action[]` plus aligned `bodies[]` from one principal under one nonce. All of it is admitted, or none of it (`DESIGN.md:1091`). | `publicationId = keccak(DOM_PUBLICATION, principalId, intentDigest)`, emitted and never stored (`Keys.sol:145-151`). The ledger stores an ordinal. | Never. |
| **Action** | A nine-field leaf (`Actions.sol:23-33`). | — | — |
| **Effect** | What the kernel hands the index for each leaf: kind, admission, principal, record or subject, position, transition kind, target and old target, and so on (`src/interfaces/Index.sol:15-40`). | — | — |

**The seven action kinds** (`Actions.sol:80-90`; behaviour at `DESIGN.md:1074-1079`):

1. **PUBLISH** stores a record. The kernel checks the body hash, the record's references and the Type's rule. A repeat publish of the same record adds an occurrence; it is not a new record.
2. **REUSE** names an existing record as a new occurrence.
3. **BIND** asserts a target at a position (a "yes"). It does a compare-and-set on the head's revision.
4. **UNBIND** is a mask (a "not this"). It is allowed from every state, and from UNSET it is a first statement.
5. **CREATE** mints a subject from a salt.
6. **WITHDRAW** marks an earlier PUBLISH or REUSE of the same author as withdrawn and lowers its occurrence count. The bytes are never erased and heads are untouched.
7. **RELEASE** means "I say nothing". It is allowed only from BOUND or MASKED.

Kinds 8 and 9 (stage, commit) are reserved.

**Principal.** An EOA, or an exact 23-byte `ef0100` EIP-7702 designator, is the left-padded address: `principal(address)` = `bytes32(uint256(uint160(account)))` (`Keys.sol:82-84, 94-106`). Any other code is a contract principal: `keccak(DOM_PRINCIPAL, 2, realmOrigin, account)` (`:87-89`). "Origin-qualified" means a contract's identity is per-Realm, because the same contract address on another chain is a different principal. A key's identity is the same on every Realm (`Keys.sol:28-29`).

**Type.** Registration is permissionless through `registerDescribed` (`DESIGN.md` §9.3, line 1344).
- **Id:** `typeId = keccak(DOM_TYPE, shape, keccak(abi.encode(refTypes)), ruleId)`, where `shape = keccak(DOM_DESCRIBED_SHAPE, descriptorBytes)` (`Keys.sol:169-175, 159-161`).
- **Descriptor** (`DESIGN.md:1339`): a 134-byte header holding the grade (1 STRUCTURAL, 2 CUSTOM, 3 NATIVE), the field count, `dependencyClass` (the creator's unverified claim), `validationGas`, the `declarationKey` address, the namespace, `ruleCodehash`, the init-code hash, `refHeaderWords` and the flags. Then the name, the description and 164-byte field rows. 4,096 bytes at most.
- **Consequence:** because the `declarationKey` (`tools/deploy-plan.mjs:492, 646`, set to the owner) and the rule codehash are part of the descriptor, the "same id on every Realm" claim holds only for the same declaring key and the same rule bytes. Rules are built once at Shanghai for this reason (`ONE-WAY-DOORS.md:67`).
- **What a rule can check:** `IAcceptor.accept(ctx, body, refs, refHeaders)` is a view call (`src/interfaces/IAcceptor.sol`). It sees the body, the references already resolved to existing records of the declared Types with their header words, and the context (principal, admission, ledger). It can make read calls to the ledger.
- **Grades:** all 13 genesis Types are NATIVE (grade 3) (`deploy-plan.mjs:492`, grade byte = 3).
- **Immutability:** a changed descriptor is a new Type; a Type is never edited (`Keys.sol:31-34`, `DESIGN.md` §9.5).

**Record.**
- **Id:** `keccak(DOM_RECORD, typeId, keccak(body))` (`Keys.sol:177-179`). It is content-addressed, with no author in the id.
- **Header** (`src/interfaces/Views.sol:94-101`): `typeId`, `firstAdmission`, `length`, `occurrences`, `carrierKind`, `word0`.
- **References:** the leading `refCount` body words must be existing records of the declared Types (`DESIGN.md:1074`).
- **Write-once:** yes. WITHDRAW changes only the occurrence count.

**Subject.** `CREATE(salt)` makes `keccak(DOM_SUBJECT, creatorPrincipal, salt)` (`Keys.sol:186-188`). The salt must be nonzero and the subject unseen. A **file is a created subject**. A **folder is not a subject**: it is a `files-directory/1` record whose body is `(creator, salt)` (`EfsFiles.sol:22-24, 114-121, 180-184`). So whether a target is a file or a folder follows from which id domain it came from.

**Statement / binding.**
- **Coordinate:** `(purpose, subject, role)`. `position = keccak(DOM_POSITION, purpose, subject, role)` (`Keys.sol:190-196`).
- **Binding key:** `keccak(DOM_BINDING, principal, position)` (`:198-200`), so each author has their own head at each position.
- **The number (strength):** 0..65,535 in `saltOrStrength`. A BIND states `+strength`; an UNBIND states `-1 - strength`; a RELEASE states nothing (`Actions.sol:92-106`).
- **`expectedRevision`:** a compare-and-set against the head's revision (`E_CAS`).
- **The head** (`Views.sol:103-116`) holds state, revision, admission, target kind, previous admission, binding ordinal, target and strength. States are 0 UNSET, 1 BOUND, 2 MASKED, 3 RELEASED (`Actions.sol:100`).

What each action does to a head (`DESIGN.md:1075-1077`; transition codes at `src/core/LedgerApply.sol:38-43`):

| Action | Effect on the head | Transition code |
|---|---|---|
| BIND | → BOUND | FIRST_BIND 1 from UNSET; REBIND 2 when already BOUND; RESTORE 5 from MASKED or RELEASED |
| UNBIND | → MASKED; the target word is kept | FIRST_MASK 6 from UNSET (allocates a binding ordinal); MASK 3 otherwise |
| RELEASE | → RELEASED; target kept, strength 0 | 4 |
| WITHDRAW | no effect on heads | — |

A head never returns to UNSET.

**Ordinals.** The revision is per head and goes up by one on every transition. The admission ordinal goes up by one on every leaf (`DESIGN.md:1072`). The binding ordinal is minted once, when a binding key is first used (`:1075`). The publication ordinal is per publication.

**The validator ("laws").** `FilesFinalValidator` is the index generation's final hook. The index calls it by `STATICCALL` with all of a publication's effects after the last leaf (`src/index/RealmIndex.sol:249-250`). A refusal reverts the whole publication, wrapped as `E_INDEX_CALL(E_FILES_FINAL(code, leaf))` (`test/readers/FolderMarks.t.sol:408-412`).
- It judges only BIND effects and first statements. It never judges a mask or release of a binding that already exists (`FilesFinalValidator.sol:24-29`).
- PROPERTY and any unnamed purpose are not judged at all (`:99-100`).

Refusal codes (`FilesFinalValidator.sol:111-133`):

| Code | Purpose | Refused when |
|---|---|---|
| 1 | FOLDER | No `files-name/3` record for the role exists by the end of the publication |
| 2 | FOLDER | The parent is not the root, a directory record, a topic registered strictly before, or an address-shaped home |
| 3 | FOLDER | Self-link (target equals parent) |
| 4 | FOLDER | A subject target that was not created by then |
| 5 | FOLDER | A record target that is not a directory record |
| 6 | FOLDER | Any other target kind, an address included |
| 7 | HEAD | An address target |
| 8 | HEAD | The target is not a `files-root/1` or `files-child/1` record naming this file |
| 9 | TAG first statement | The subject is neither a home nor a topic registered strictly before |
| 10 | SAME/BROADER first statement | The subject is not a topic registered strictly before |
| 11 | SAME/BROADER first statement | The role is not a topic registered strictly before |
| 12 | SAME/BROADER first statement | Subject and role are the same topic |
| 13 | SAME/BROADER BIND | Target is not the role |
| 14 | TAG BIND | Target is not the role |
| 15 | TAG first mask | The role is zero, or names nothing that existed strictly before |
| 16 | HEAD first mask | The subject is not a created file |
| 17 | SUBFOLDER first statement | The parent is neither the root nor a registered topic |
| 18 | SUBFOLDER first statement | The role is not the parent's own registered child |
| 19 | SUBFOLDER BIND | Target is not the role |

Codes 1 and 2 also apply to a FOLDER first mask.

**The index.** Families are listed in `DESIGN.md:1364-1386`; posting keys are built in `Keys.sol:219-313`.

| Kind | Family | Key | One entry means | Fed by |
|---|---|---|---|---|
| 1 | by-type | Type | A PUBLISH or REUSE | All Types |
| 4 | by-author | principal | A PUBLISH or REUSE | All |
| 5 | backlink | (purpose, target) | A BIND naming the target; `live` = asserted heads | Every purpose |
| 8 | history | binding key | Every head-changing admission | Every purpose |
| 10 | scope (bitmap) | `scope(principal, purpose, subject)` | The author's binding at that subject | Every purpose |
| 18 | live-scope | the same key | A live bit per entry | Every purpose |
| 11 | reference-position | (Type, ordinal, target) | A new record referencing the target | All Types with references |
| 12 | by-record | record | Each occurrence | All |
| 13 | unique-by-type | Type | A new record | All |
| 15 | digest | (algorithm, value) | A sha256 in body word 5 | `files-content/1`, `files-external/1` |
| 16 | role-scope | (principal, purpose, role) | A new coordinate | Every purpose |
| 6 | place | (purpose, subject) | A filing: first statement at a fresh position, or a later author's first yes | TAG, FOLDER |
| 7 | place-below | (TAG, ancestor) | The same, per proper ancestor | TAG |
| 19 | scope-below | (author, TAG, ancestor) | — | TAG |
| 20 | position-authors | position | Each author's first statement; `live` = yes-count | TAG, FOLDER |
| 21 | role-places | (TAG, thing) | A fresh position about the thing | TAG |
| 22 | head-authors | HEAD position | Each author's first HEAD statement | HEAD |

Kinds 14 (scalar) and 17 (roster) are reserved and have no writer. The purpose routing is in code at `RealmIndex.sol:489-492, 521-542`. **SUBFOLDER feeds only the generic families (5, 8, 10, 16, 18), not families 6 or 20.**

**Readers and the Lens.** A Lens is `bytes32[] principals`, at most 64 (`src/readers/LensReader.sol:54`).
- **`resolve`** (`LensReader.sol:169-175`): the first principal in lens order whose head is BOUND wins. A MASKED head at an earlier principal beats every later principal ("mask beats fall-through"). RELEASED and UNSET fall through. An uninterpretable head is UNKNOWN and never falls through (`:36-41`). So an earlier author's mask erases a later author's yes for that reader.
- **`list(principals, purpose, subject, cursor, budget, policy, basis)`** (`:327`): it walks each lens author's family-10 scope list in order and returns a position under its winner. Policy 1 is MASK_BEATS_FALLTHROUGH (FOLDER, HEAD); policy 2 is SILENCE_FALLS_THROUGH (tag stances) (`:61-64`). The budget is at most 256 entries per page, with a cursor.
- **`BasisCommit`** (`src/interfaces/Results.sol:54-61`): `executionSet`, `revision`, `indexGeneration`, `registryMutations`, `admissionHighWater`, `phase`. A pinned read whose execution set or index generation differs gets BASIS_STALE.
- **`FilesPageReader.listDirectory` and `lookupName`** list one place's FOLDER entries under a lens (`src/readers/FilesPageReader.sol:40-57`). Row kinds are ENTRY, ALIAS (never produced), WHITEOUT (a higher lens author masked it) and INVALID.
- **Topic readers:** `TopicMineReader.mine`, `TopicEveryoneReader.everyone`, and `TopicLookupReader` (`byName`, `about`, `placeCount`, `authorCount`, `entryCount`, `wordPage`, `children`) (`src/interfaces/Readers.sol:347-449`). The lens-walk rule is at `DESIGN.md:1426`.

**web3 gateway.** `EfsWeb3Gateway` implements ERC-5219 (`src/periphery/EfsWeb3Gateway.sol:25-70`). It is outside the execution set, so it can be replaced at any time. It serves:
- `/0x<addr>/…`, a home, with the lens defaulting to that address;
- `/~efs/o/<id>`, a folder record or a file subject;
- `/~efs/v/<revision>`, exact bytes.

**Topic paths answer 501 "topic paths are not served".**

### 2. The files model

**The 13 genesis Types** (`tools/deploy-plan.mjs:431`; bodies at `:454-467` and `DESIGN.md:1442-1455`):

| Type | Body |
|---|---|
| `files-root/1` | `abi.encode(file, form) ‖ rest`: a file's first revision |
| `files-child/1` | `abi.encode(parentRevision, file, form) ‖ rest`: a later revision |
| `files-directory/1` | `abi.encode(creator, salt)`: a folder. Only the creator may publish it |
| `files-name/3` | Raw UTF-8 name, 1–255 bytes. Byte-exact and case-sensitive. Several characters are forbidden, `~efs` is reserved, and it may not end in `.` |
| `files-bytes/1` | `sha256(payload) ‖ payload`: one chunk |
| `files-content/1` | Ten words `[bytesRef, version, carrier, hashAlg, length, sha256, cipher, nonce12, plaintextLength, plaintextSha]`, then the media type. Carrier 0 = one bytes record, 1 = remote, 2 = a span root |
| `files-external/1` | `[emptyBytesRef, 2, 2, 1, length, sha256, locatorLength] ‖ URI ‖ media` |
| `directory-alias/1` | `(target, kind)`. Not admitted as a FOLDER target, so never used |
| `realm-notice/1` | `(kind, revision, note)` with kind frozen, successor or migration |
| `files-span/1` | `(left, right, length)`: a node of the chunk tree |
| `topic-word/1` | A word: `a-z 0-9 - _ .` in ASCII (plus non-ASCII UTF-8), no trailing `.`, no leading `-`, not `0x` followed by 40 hex characters |
| `topic/1` | `abi.encode(parent, wordPage)`: a path of two or more words |
| `text/1` | A display string of 1–255 bytes |

**Purposes** (`Actions.sol:125-142`):

| Purpose | Subject | Role | Target |
|---|---|---|---|
| HEAD | file subject | 0 | revision record |
| FOLDER | place (directory record, home, topic or ROOT) | `keccak(name)` | file subject or directory record |
| TAG | topic or home | the thing | the thing (record, subject or address) |
| PROPERTY | any id | `propertyKey(k)` | value record, file or address |
| SAME | topic | other topic | other topic |
| BROADER | topic | parent topic | parent topic |
| SUBFOLDER | parent place (ROOT or topic) | child place | child place |

**Homes and shared places.**
- **A home** is an address-shaped subject: `bytes32(uint160(addr))`. Nothing about the address is checked (`FilesFinalValidator.sol:48-56`). Homes take named entries and tags but have no marks (`docs/design/folder-marks.md` §1).
- **A word** is a top-level topic: `wordPageId = recordId(wordType, word)` (`src/lib/EfsTopics.sol:62-64`).
- **A path id:** `childId = recordId(topicType, abi.encode(parent, wordPage))`, folded word by word in `pathId` (`:72-89`). It depends only on the words and the Type ids.
- **`ROOT = keccak256("efs/place/root/1")`** is a constant and is never registered (`Actions.sol:151`). It takes entries, properties and marks, but no tags (code 9).
- **A file at a shared path** is `BIND(FOLDER, pathId, keccak(name) → file)`. Each author's entry is their own; the path belongs to no one (`FilesFinalValidator.sol:56-65`).

**A file.**
- **Identity:** the created subject `keccak(DOM_SUBJECT, creator, salt)`.
- **A revision:** a `files-root/1` or `files-child/1` record. A child links to its parent revision, which forms a chain.
- **HEAD:** `BIND(HEAD, file, 0 → revision)`, one head per author. Anyone may point their own HEAD at a revision of this file (that is family 22, "everyone's versions").
- **The bytes** live in one of three places:
  - inline, after the form-0 word;
  - form 1: one word naming a `files-content/1`, which points at one `files-bytes/1` or a `files-span/1` tree (8,160-byte chunks, `EfsFiles.sol:599-648`);
  - form 1 naming a `files-external/1` URI.
- **The name** is not in the file at all. It is the FOLDER role `keccak(name)`, plus a shared `files-name/3` record whose body hash equals the role (`EfsFiles.sol:104-112`).

### 3. Traced examples

**(a) Notes in the author's own home.** Let `H = bytes32(uint160(me))`.

Publication 1 can be `EfsFiles.concat` of the two recipes below (`:568`).
- `createFolder(t, me, H, s1, "docs", true)` (`EfsFiles.sol:391-406`):
  1. PUBLISH `files-directory/1` `(me, s1)` → `D`
  2. PUBLISH `files-name/3` "docs"
  3. BIND(FOLDER, H, keccak("docs") → D, expected 0)
- `createFile(t, me, D, s2, "notes.txt", bytes, true)` (`:410-474`):
  4. CREATE(s2) → `F = subject(me, s2)`
  5. PUBLISH `files-root/1` `abi.encode(F, 0) ‖ bytes` → `R0`
  6. PUBLISH `files-name/3` "notes.txt"
  7. BIND(HEAD, F, 0 → R0, expected 0)
  8. BIND(FOLDER, D, keccak("notes.txt") → F, expected 0)

Edit: `edit(t, F, R0, bytes2, 1)` (`:477-508`):
  1. PUBLISH `files-child/1` `abi.encode(R0, F, 0) ‖ bytes2` → `R1`
  2. BIND(HEAD, F, 0 → R1, expected 1). This is a REBIND.

Rename: `move(t, F, D, "notes.txt", 1, D, "new.txt", 0, true)` (`:515-531`):
  1. PUBLISH `files-name/3` "new.txt"
  2. RELEASE(FOLDER, D, keccak("notes.txt"), expected 1)
  3. BIND(FOLDER, D, keccak("new.txt") → F, expected 0)

HEAD and `F` are untouched by the rename. No marks are written, because homes have none.

**(b) `readme.txt` at `/humanode/docs/`, where `humanode` is registered and `docs` is not.** All in one publication, registrations first (folder-marks §7.2 step 5 and §7.7):
1. `EfsTopics.registerChild(t, humanodePage, "docs", true)` (`EfsTopics.sol:150-165`) publishes the `topic-word/1` "docs" (that action can be dropped if the word page already exists).
2. The same call publishes `topic/1` `(humanodePage, page(docs))` → `P`.
3. `createFile(t, me, P, salt, "readme.txt", bytes, true)` contributes CREATE; PUBLISH `files-root/1`; PUBLISH `files-name/3`; BIND HEAD; BIND(FOLDER, P, keccak("readme.txt") → F, 0). Code 2 requires that `P` was registered strictly before this, which steps 1–2 satisfy.
4. Marks by the save walk (§7.2), each only if the author's raw head is UNSET or RELEASED, read with `LedgerViews.heads`:
   - `EfsTopics.mark(humanodePage, P, 0, 0)` → BIND(SUBFOLDER, humanode, P → P)
   - `mark(ROOT, humanodePage, 0, 0)`

   Both use strength 0 (`EfsTopics.sol:225-232`). The chain refuses any mark whose child was not registered first: code 18 for a first "not this", `E_TARGET_MISSING` for a BIND (`FolderMarks.t.sol:388-422`, the same pattern with the marks after the path).

**Showing `/humanode/` to lens [alice, bob]** (folder-marks §5; `test/readers/SharedPaths.t.sol:139-187`):
- **Sub-folders:** `LensReader.list([alice, bob], SUBFOLDER, humanodePage, zeroCursor, ≤256, 1, basis)`. For each row the reader checks that the target equals the role, the target kind is 1, and the role is a `topic/1` whose body word 0 is `humanode`. The row's name is the word page body, reached through body word 1.
- **Files:** `FilesPageReader.listDirectory(humanodePage, lens, {F_NAME|F_KIND|F_HEADER}, …)`. This walks each author's family-10 FOLDER scope at that place.
- **Display name:** `LensReader.resolve(lens, (PROPERTY, humanodePage, labelKey("en")))`, then read the `text/1` record.
- **Optional extras:**
  - `TopicEveryoneReader.everyone(PlaceQuery(FOLDER, humanodePage, false, false, 0), …)` (families 6 and 20) for everyone's names;
  - `TopicLookupReader.children(humanodePage)` for every registered child path.
- **Not available:** there is no all-authors mark list in this release.

**(c) Tag, label and a "not this".**
- **Alice tags file F.**
  1. `registerWord(t, "cats")` → PUBLISH `topic-word/1` → `C` (`EfsTopics.sol:115-124`). This must come strictly before the tag (code 9).
  2. `tag(C, F, 0, 0)` → BIND(TAG, C, role F → F, expected 0, strength 0) (`:174-181`).
  3. Folder-marks §7.2 treats a tag as data at the path, so the walk adds `mark(ROOT, C, 0, 0)`.
- **A label on `/cats/`.** `label(t, C, "en", "Cats", 0)` (`:206-218`):
  1. PUBLISH `text/1` "Cats"
  2. BIND(PROPERTY, C, `labelKey("en")` → text record, 0)

  The validator does not judge this.
- **Bob says "not this".** `deny(C, F, 0, 0)` → UNBIND(TAG, C, role F), expected 0. This is FIRST_MASK, number −1 (`:185-193`). Codes 9 and 15 apply. Bob's statement is appended to family 20 without being counted; nothing is added to `place` (`RealmIndex.sol:529-537`).
- **What readers see:**
  - Lens [bob, …] hides the tag.
  - Lens [alice, …] shows it.
  - The everyone view shows it, because yes = 1. A stranger's "no" never hides anything (`DESIGN.md:1426`).

### 4. v1 to v2 map

| v1 | v2 | What genuinely changed |
|---|---|---|
| EAS attestation | Action leaf in a publication (`Actions.sol:23`) | No per-item UID. Records are content ids; statements are per-author heads. Atomic batches, CAS. |
| Schema (EAS UID) | Type (`Keys.sol:169`) | The id commits to the rule's code hash. Descriptors are on chain, registration is permissionless. |
| Schema resolver | Type rule (`IAcceptor`) plus `FilesFinalValidator` | The rule judges records. Statement laws live in the index hook. |
| Attester | Principal (`Keys.sol:82-106`) | Contracts are per-Realm principals. Signed and relayed lanes exist. |
| Anchor (name, parent, `forSchema`) | Folder = `files-directory/1` record; name = FOLDER role plus `files-name/3`; shared path = topic | The name is not part of the folder. A place can have many authors' entries under one name. No `forSchema`. |
| DATA + contentHash | File subject + revision chain; sha256 in `files-bytes/1` and `files-content/1` word 5 | A file has revisions and a HEAD per author. Hash lookup via the digest family (15). |
| PROPERTY | `PROPERTY` purpose → value record (`EfsTopics.sol:197`) | One value per author per key; the lens picks. Not judged. |
| TAG + weight | `TAG` with a number from −65,536 to 65,535 (`Actions.sol:92-106`) | The topic must be registered first. "No" is a first-class first statement. |
| PIN | FOLDER bind (placement), or HEAD | Placement is a named entry, not a pin. |
| Mirror | `files-external/1` URI (one per descriptor) | Not lens-scoped. There is no mirror list. |
| Whiteout | UNBIND (mask), surfaced as the WHITEOUT row (`FilesPageReader.sol:46`) | Same idea, but a kernel state, not a schema. |
| Redirect / alias | `directory-alias/1` (inert); SAME, BROADER; `moved-to` property | There is no symlink that is followed. |
| List; sort overlay | No v2 equivalent | — |
| EFSIndexer | `RealmIndex` generation plus stores (`DESIGN.md` §10.1) | Immutable. The index is required by every write and runs in the same transaction. |
| EFSFileView | `FilesPageReader`, `LensReader`, topic readers | Stateless and replaceable. Statuses are returned as data. |
| EFSRouter + web3:// | `EfsWeb3Gateway` | Homes, object links and revision links only. No topic paths. |
| Lens (ordered attesters) | Lens (ordered principals, at most 64) | An earlier author's mask beats a later author's yes. |
| SystemAccount | No v2 equivalent; any contract can author as its contract principal | — |
| Revocation | RELEASE or UNBIND of a head; WITHDRAW of an occurrence | Records are never removed and heads never go back to UNSET. |

### 5. What cannot change after a lasting deployment

**Fixed at genesis:**
- Every `Keys` domain string and argument order (`Keys.sol:14-61`; `ONE-WAY-DOORS.md:12-32`).
- The purpose words and the `ROOT` preimage (`Actions.sol:125-151`).
- `propertyKey`'s domain, and lowercase labels (`EfsTopics.sol:46, 92-108`).
- The 13 Type ids. These fold in the descriptor bytes, the declaration key and the Shanghai-built rule code hashes (`ONE-WAY-DOORS.md:67`).
- The record ids under those Types.
- The descriptor codec and the `IAcceptor/2` and `ILedgerHot` ABIs (`ONE-WAY-DOORS.md:47-82`).
- The 19 family ids (`ONE-WAY-DOORS.md:68`).
- The revision form word and the span tree shape (`:71-72`).
- The realm origin's genesis chain id (`DESIGN.md` §8.9).
- The EIP-712 signing domain "EFS"/"1" and the Intent typehash once S2 freezes (`DESIGN.md:1114`).
- The storage layout id (`ONE-WAY-DOORS.md:39-43`).

**Pinned per index generation:** the validator. Its identity folds in its six Type ids (`FilesFinalValidator.sol:176-188`), the topic Type ids (`RealmIndex.sol:152-153`) and the manifest hash. A different validator needs a new generation through an activation.

**Replaceable in place:**
- Readers and the gateway, at any time, even after freeze. They are not components of the execution set (`DESIGN.md:1136`; `EfsWeb3Gateway.sol:26-27`).
- Index generations, by activation and only before freeze. Building a later family is not yet written, and its absence is a stated release gate (`DESIGN.md:1360, 1362`).
- The ledger and registry implementations, by activation before freeze (§8.6).

**After freeze:** writes, reads, Type registration and new readers continue. Activations end (`DESIGN.md` §8.10).

### 6. Likely v1-model mistakes

1. **"Every item has an attestation UID."** No. Records are content-addressed with no author (`Keys.sol:177`). Authorship lives in heads and admission rows, so identical bytes from two people are one record.
2. **"Names are global or owned."** A name record is shared by everyone, but an entry is per author per place. Alice and Bob can have different files at `/humanode/test.txt`; the lens chooses (`SharedPaths.t.sol:139-156`).
3. **"A tag needs only a string."** The topic must be a registered word or path, or a home, admitted strictly earlier (code 9). Words have a strict grammar; uppercase is refused (`TopicProfile.sol:131-145`).
4. **"Delete or revoke removes data."** Nothing is erased. WITHDRAW lowers a count; heads only move between BOUND, MASKED and RELEASED (`DESIGN.md:1076-1079`).
5. **"Remove and hide are the same."** RELEASE lets a lower-ranked author's entry show through. UNBIND blocks every later author for readers who rank you first (`EfsFiles.sol:25-27, 533-555`).
6. **"Folders are anchors with names."** A folder in a home is a `(creator, salt)` record named by a FOLDER entry. A shared path is a topic. The "folder" a reader shows depends on marks, which are per-author statements written by the client's walk (folder-marks §7).
7. **"Everyone sees everything."** The everyone view shows a position when at least one author says yes now, minus what lens authors hide. A stranger's "no" hides nothing. Marks have no all-authors list yet, and `children()` cannot be filtered (folder-marks §6).
8. **"A file's name or path is its identity."** The file is `subject(creator, salt)`. Rename and move change only FOLDER entries (`EfsFiles.sol:515-531`).
9. **"Ids are the same on every chain."** Paths, words and records are the same only if the Type ids match, and those depend on the declaration key and the rule code bytes. A contract's principal is per Realm (`Keys.sol:87-89`).
10. **"The web3 router serves paths."** The gateway serves homes and object links only; topic paths answer 501 (`EfsWeb3Gateway.sol:69-70`).

**Not determined from the code:** a v2 equivalent of v1 lists or sort overlays (none was found), and how the seeded root folder is retired. The plan says it "goes", but the gateway and DESIGN §12.2 still use it.
