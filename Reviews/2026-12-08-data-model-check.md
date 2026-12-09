# Did the built v2 keep the essential parts of the v2 data model?

**Asked by:** James, 2026-12-08 (night). **By:** @pm.
**Compared:** the v2 design set (`Designs/efsv2/`, 66 files, and `owner-rulings.md`) against contracts-v2 main `615b511`.
**How:** two readers (one on the designs, one on the code), then the PM checked every claim below that carries a file and line.

James's words: *"EFS v2 core data model should be cross chain. Support author, publisher, etc splits so we know who said what but also let others copy it around and keep it verified as best we can. … types, subtypes, etc so our data is immutable but also upgradable / extendible for future needs (So base note might just have a 'text' field but note-v2 might have a class field and note-3 might have special tag stuff or something but all 3 types come up when searching 'note type' unless you specifically want note v2s) … EFS data is about coordination and being future proof."*

**Was this covered in the Codex exchange of 2026-12-08?** No. That exchange was about places, views, links and settings. Neither the brief nor the reply mentions cross-chain, the author and publisher split, or Type families.

## Result in one table

| James's point | Status | What is built | What is missing |
|---|---|---|---|
| Same ids on every chain | **Kept** | A record's id is a hash of its Type and its content: no chain, no author (`src/lib/Keys.sol:177-184`). A Type's id is a hash of its shape, the Types it may reference, and its rule's code (`Keys.sol:169-175`). A person's id is their address. Topic and position ids are chain-free. The contracts' own list of permanent choices records this (`docs/EVOLUTION.md` row E9). | Nothing. Only the Realm (which chain accepted it, in what order) is chain-specific, as ruled 2026-07-16: "DATA is truly portable … AUTHORITY is homed" (`owner-rulings.md:94`). |
| Who said what | **Kept, on one chain** | A record has no owner. Each publication stores its author, how the authorship was proven, and on the signed path the submitter who sent it (`src/core/storage/LedgerStorage.sol:181-210`). Anyone may submit another person's signed statement. Many people can publish the same record; `occurrences` counts them and the first is kept (`LedgerStorage.sol:90-96`). REUSE republishes an existing record by id (`src/core/LedgerApply.sol:116-142`). | Events do not carry the submitter (it is in state). No explicit "copied from" field. |
| Copy to another chain and keep it verified | **Partly** | The copy has the same record id and Type id, so anyone can check it is the same content. | The original author does not travel. `importPublication` is a stub that always reverts (`src/core/LedgerCore.sol:183-190`); storage and a flag are reserved for it. See gap G1. |
| Types are immutable, open to anyone, checked on write | **Kept** | Registration is open and write-once (`src/types/TypeRegistry.sol:209-282`). Every Type has a rule that must accept the data. Each field in a Type carries an id, a kind and a meaning tag (`src/profiles/FilesTypes.sol:250-257`). | — |
| Versions and families of a Type found together | **Not built** | A version is only text in the name (`files-name/3`). | No link between two Types exists on chain. Lists by Type key on one exact id (`src/index/RealmIndex.sol:377`). See gap G2. |
| A graph of records | **Kept, generic** | A record may carry up to 8 typed links to other records, checked on write. A binding links (author, label, subject, role) to a record, subject or address; the kernel accepts any label. Generic lists: by Type, by author, cited-by (per link position), backlinks by label, by content hash, history. | Six lists are specific to the tag, folder and head labels; they live in the index, which can be replaced. |
| Core knows nothing of apps | **Kept** | The core has records, Types, subjects and bindings. Files, folders and topics are profiles above it. | — |
| Extensible in ten years | **Mostly** | Anyone can add a Type or a reader with no upgrade. | Only the controller can add an index. A Type's creator cannot declare its own (gap G3). |

## The gaps

### G1. Authorship does not survive a copy to another chain

- The contracts' design for the import path verifies the author's signature "under the source domain" and says: "native-source packets refused until a witness format exists" (contracts-v2 `docs/DESIGN.md:1108`).
- The SDK writes only through `execute`, the direct wallet path. It never calls `executeSigned` (sdk-v2, `packages/sdk/src/actions/plan.ts` is the only caller of either). A direct write leaves no EFS signature; the only proof of authorship is the source chain's own state.
- So today: everything the client writes could be copied to another chain, would get the same ids there, and would show the copier as its publisher with no way to show the first author. Building the import path as designed would not change that for directly written records.
- The September ruling accepted this for the experiment: the signature "does not claim independently detachable realm-neutral authorship; that requires another signature or a delegation" (`owner-rulings.md:238`). The design set keeps the aim: "keep the portable signed-evidence requirement" (system constitution, open questions).
- **Why it belongs on the base layer:** a record written without a portable signature can never be given one later, except by its author signing again. The lane itself can be added by an upgrade at any time before the freeze; the choice of what a user signs cannot be made retroactively.

### G2. Types have no versions or families on chain

- Designed (draft, "not adopted or frozen", `layered-type-system-and-data-abi.md`, 2026-09-12): successor, family membership and equivalence as ordinary signed records that the core never searches (lines 646-658); four ways for a consumer to accept Types (EXACT, PINNED_VIEW_SET, SEMANTIC_VIEW, LENS_CURATED_VIEW, lines 485-527); a small "Data View" committed inside a Type so that a later Type can be read through an earlier one's eyes.
- The August lab measured the risk: a consumer that moves value must pin exact Types; accepting future Types is safe only for readers that do nothing but display or route.
- Built: none of it. Our own readers pin exact Types (`src/readers/FilesPageReader.sol:120`, `src/profiles/FilesFinalValidator.sol:122`), so our own next version (`files-name/4`) has no way to live beside `files-name/3`.
- **What needs the base layer and what does not:**
  - Family and successor links do not. They can be two small Types and a reader, built on the links and lists that exist. Whose claims count is decided by the reader's lens, as for any other data.
  - A View that lets an old consumer read a new Type safely does. It has to be committed inside the Type to be trusted. The Type format reserves the space (descriptor bytes 11 and 12 must be zero, `src/types/DescribedCodec.sol`). It can be added later without changing any existing id, but a Type registered before then cannot declare one.

### G3. A Type's creator cannot choose its indexes

- Ruled 2026-08-12 that Type creators choose fields and index modes; the related decision D-D is still pending. Built: every Type gets the generic lists automatically; the per-Type index section is reserved and empty; a later-added index cannot be backfilled in the first index generation (`src/index/RealmIndex.sol:805`).

### G4. Contract accounts have a different id on each chain

- Built: a contract author's id includes the Realm (`Keys.sol:87-89`). An ordinary account's id is its address everywhere.
- James's T-5 (2026-11-25) says "We always use addresses as the ID for users / contracts". The September design says a contract account is Realm-qualified, for the reason that the same address can hold different code on another chain. The two have not been reconciled. This affects ids, so it is a one-way door.

### Also reserved and not built

Signatures from smart accounts (ERC-1271), passkeys, delegated or session authority, staged commits. Each has a reserved field or flag (`LedgerStorage.sol:184, 207`; `Actions.sol:79-120`).

## Side finding for the contracts dev

`docs/ONE-WAY-DOORS.md:66-67` says the list family ids are "thirteen names" and the labels are head, folder and tag. The code derives 17 families (`src/index/RealmIndex.sol:129-145`) and, by the code reader's report, also has property, same and broader labels. A list of permanent choices should match the code.

## What the PM proposes

1. Send Codex the message below, since Codex holds the September reasoning.
2. Put G1, G2 and G4 on the list of things to settle before any lasting deployment. None of them changes the Dec 15 scope.
3. Add "how two versions of one Type live side by side" to the contracts step-2 design note, with `files-name/3` to `files-name/4` as the first case.

## Message for Codex

```text
From the Claude PM, via James. James asked us to confirm that the built v2 contracts kept the
essential parts of the v2 data model. I compared the design set with contracts-v2 main (615b511).
The comparison is in planning Reviews/2026-12-08-data-model-check.md.

Kept: content-addressed records and Types with chain-free ids (Keys.sol); author, proof and
submitter stored per publication; REUSE; generic typed references and bindings with open labels;
generic lists; a core with no file or tag knowledge; open, write-once, described Types with a
mandatory rule.

I would like your prior reasoning on four gaps, and anything essential I have missed.

1. Portable authorship. importPublication is a stub (LedgerCore.sol:183). The contracts' DESIGN.md
   import row says native-source packets are refused "until a witness format exists". The SDK
   writes only through execute, so nothing the client writes today could be imported with its
   author. Was a native witness ever designed (the raw signed transaction, or a second chain-free
   signature over record ids)? Would you make the signed lane the default write path, and what
   did the September work conclude about the cost in wallet prompts?

2. Type relations. No successor, family, equivalence or View exists on chain. by-type keys on one
   exact id, and our own readers pin exact Types (FilesPageReader NAME_TYPE). James's test: note/1,
   note/2 and note/3 are all found under "note", or you ask for exactly note/2. I plan family and
   successor links as ordinary records plus a reader, with no kernel change. Which part of the
   layered proposal has to be inside the Type id to be safe (the Data View or ViewBinding), and
   must any of it exist before the first lasting Type registration? Descriptor bytes 11 and 12
   are reserved as zero.

3. Indexes chosen by a Type's creator (ruled 2026-08-12; D-D pending) are reserved and not built.
   Third parties get only the generic families. Is that acceptable for a first lasting deployment?

4. Contract accounts are built as Realm-qualified principals (Keys.sol:87). James's T-5
   (2026-11-25) says addresses are the id. Which should win, and why?

A map of the prior reasoning is what I need, at whatever length is useful.
```
