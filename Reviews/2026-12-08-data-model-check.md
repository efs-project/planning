# Did the built v2 keep the essential parts of the v2 data model?

**Asked by:** James, 2026-12-08 (night). **By:** @pm.
**Compared:** the v2 design set (`Designs/efsv2/`, 66 files, and `owner-rulings.md`) against contracts-v2 main `615b511`.
**How:** two readers (one on the designs, one on the code), then the PM checked every claim below that carries a file and line.

James's words: *"EFS v2 core data model should be cross chain. Support author, publisher, etc splits so we know who said what but also let others copy it around and keep it verified as best we can. … types, subtypes, etc so our data is immutable but also upgradable / extendible for future needs (So base note might just have a 'text' field but note-v2 might have a class field and note-3 might have special tag stuff or something but all 3 types come up when searching 'note type' unless you specifically want note v2s) … EFS data is about coordination and being future proof."*

**Codex's reply to the message at the end of this file, with the foundation checks the PM adopted from it:** [[2026-12-08-data-model-check-codex-reply]].

**Was this covered in the earlier Codex exchange of 2026-12-08?** No. That exchange was about places, views, links and settings. Neither the brief nor the reply mentions cross-chain, the author and publisher split, or Type families.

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
  - A View that lets an old consumer read a new Type safely may. **Corrected after Codex's reply:** the layered proposal compares a View committed inside the Type with a detached mapping that the consumer pins; it does not conclude the first is required. The Type format reserves the space (descriptor bytes 11 and 12 must be zero, `src/types/DescribedCodec.sol`). It can be added later without changing any existing id, but a Type registered before then cannot declare one.

### G3. A Type's creator cannot choose its indexes

- Ruled 2026-08-12 that Type creators choose fields and index modes; the related decision D-D is still pending. Built: every Type gets the generic lists automatically; the per-Type index section is reserved and empty; a later-added index cannot be backfilled in the first index generation (`src/index/RealmIndex.sol:805`).

### G4. One person with several keys is reserved, not built

- Built: an author is one address. A contract author's id also includes the Realm (`Keys.sol:87-89`), so a Safe has a different id on each chain.
- Reserved in every publication's stored evidence: `authorityId`, `authEpoch`, and principal kinds 3 and up for "managed/KEL" (`LedgerStorage.sol:207`; contracts-v2 `docs/DESIGN.md:336-339, 1110`). The principal id is a full 32 bytes everywhere, so an identity that is not an address fits without changing any layout.
- Ruled: "KEL — design it: YES. Bare-EOA stays the day-one identity; KEL is the upgrade path (rotation, recovery, delegation, session keys, personas, org/DAO, PQ)" (`owner-rulings.md:19-20`); one root that manages all your addresses (line 73); a bounded, expiring, revocable grant may authorize a session key (2026-09-03, line 246). The August 12 reset says the July KEL topology "must re-earn inclusion" (line 179); the need stands. Whether every API uses a principal id in place of a raw account is open (line 216).
- **Correction:** the first version of this file set James's T-5 ("We always use addresses as the ID for users / contracts") against the Realm-qualified contract id. T-5 is about what data attaches to (a person's home is their address; ENS is display). It says nothing about keys. There is no conflict.

### Also reserved and not built

Signatures from smart accounts (ERC-1271), passkeys, delegated or session authority, staged commits. Each has a reserved field or flag (`LedgerStorage.sol:184, 207`; `Actions.sol:79-120`).

## Update after James's reply (same night)

James's words are in [[../Designs/efsv2/owner-rulings]] (last section). Three requirements and one objection.

### What "up to 8 links" means

- A Type may declare at most 8 **reference fields**: fixed slots in a record's shape that each point at one other record (`src/types/DescribedCodec.sol:18`, `MAX_REFS = 8`). A revision has one (its parent). A span has two (left and right).
- It is not a limit on how many things relate to a thing. A tag on an item is its own statement (a binding), so a tag can be on any number of items and an item can have any number of tags. Any number of records can point at one record.
- What it does limit: one record cannot itself hold more than 8 checked pointers. A list of 50 is 50 small entry records, each pointing at the list, which is how folders and lists already work.
- The written reason: "Eight references cover every Files Type (each uses at most one) with room for S3 Types; a larger cap is a codec-2 question, never a kernel change" (contracts-v2 `docs/DESIGN.md:67`). That is "enough for now", which does not meet James's rule. And the number is also sized into the core (`src/core/LedgerApply.sol:64, 115, 165, 171`, `bytes32[8]`), so "never a kernel change" needs checking: after a freeze it could be permanent. Asked of the contracts dev.

### The copy test (Vitalik and Bob)

Three pieces make it work:

1. **Every post carries its author's signature.** The signed path exists and is verified on chain (`executeSigned`). The SDK does not use it. The 2026-09-03 ruling already makes one signed WritePlan the normal path and the direct transaction the fallback that "clients must label" (`owner-rulings.md:233-242`). So the client is running on the fallback only.
2. **A door on the second chain that checks that signature** and stores "original author, verified; first published on chain A; brought here by Bob". Reserved as a stub; the contracts' design verifies "under the source domain", which is enough to say who signed it and where it was first addressed.
3. **Proof that a key speaks for a person**, when the post was signed by a posting key and not the wallet key. A grant signed by the person's root is itself a signature and can travel with the copy. Whether the grant was still in force at that moment is a question only the person's home chain can answer (2026-07-16: data is portable, authority is homed). This is G4.

### What signing every post costs today (SDK dev, from contracts `615b511`)

- One signature covers one publication. Only plain-key accounts verify; a smart wallet can only write directly.
- A save of N parts: N prompts today (1 with a wallet batch, no author signature); 2N if signed and self-sent (N + 1 with a batch); N if another party sends, which needs a funded relay; 1 for any N with a session key, which is a proposal (contracts-v2 `docs/SESSION-LANE.md`) and not built. A 1 MB file is about 68 parts.
- So "signed by default" needs one of: a session key (which is also the "posting key that speaks for me" of G4), one signature over a whole save, or a relay. This is the design choice behind the copy test.

### Type versions: what it takes

- **Find all versions, or one exactly; read shared fields from any version.** No change to the base. Family and successor links as two small Types, a reader that returns a family's Types according to the reader's lens, SDK calls, and a rule for our own Types that an unchanged field keeps its meaning id across versions. The meaning ids are already inside every Type.
- **The permanent form of a Type's id.** The build uses the bundled form that the 2026-09-03 ruling kept as the experiment's control ("B0 bundled Type/index arm only as that control; keep the permanent Type/query-identity bakeoff"). That bakeoff has not been decided. The layered proposal is still marked "draft … not adopted or frozen". This part changes every id, so it has to be decided before the first lasting deployment.
- **Views a contract can rely on, and creator-chosen indexes.** These touch the Type format. Space is reserved, so they can be added for new Types later.

## Side finding for the contracts dev

`docs/ONE-WAY-DOORS.md:66-67` says the list family ids are "thirteen names" and the labels are head, folder and tag. The code derives 17 families (`src/index/RealmIndex.sol:129-145`) and, by the code reader's report, also has property, same and broader labels. A list of permanent choices should match the code.

## What the PM proposes

1. Send Codex the message below, since Codex holds the September reasoning.
2. Put G1, G2 and G4 on the list of things to settle before any lasting deployment, with the copy test as a named acceptance test. None of them changes the Dec 15 scope.
3. Add "how two versions of one Type live side by side" to the contracts step-2 design note, with `files-name/3` to `files-name/4` as the first case.

## Message for Codex

```text
From the Claude PM, via James. James asked us to confirm that the built v2 contracts kept the
essential parts of the v2 data model. I compared the design set with contracts-v2 main (615b511);
the comparison is in planning Reviews/2026-12-08-data-model-check.md. He then stated three
requirements (owner-rulings.md, last section). I need your map of the prior reasoning on each.

Kept in the build: content-addressed records and Types with chain-free ids (Keys.sol); author,
proof kind and submitter stored per publication; REUSE; typed references and bindings with open
labels; generic lists; a core with no file or tag knowledge; open, write-once, described Types
with a mandatory rule; a full 32-byte principal id; reserved seats for import, ERC-1271, passkeys
and KEL (authorityId, authEpoch, principalKind 3+).

1. The test James wants to pass: Vitalik posts on chain A; Bob copies the post to chain B; a
   reader on B sees it as authored by vitalik.eth, verified, and copied by Bob. It must also hold
   when Vitalik posted with an EFS-specific key (a "tweet key"), not his wallet key.
   - Today the SDK writes only through execute (no author signature), although the 2026-09-03
     ruling makes one signed WritePlan the normal path. importPublication is a stub, and the
     contracts' DESIGN.md refuses native-source imports "until a witness format exists".
   - Is "verify the source-domain signature on B" (the contracts' planned import) enough for this
     test, or did you conclude that a second, chain-free signature is needed? Was a witness for
     direct transactions designed? What did September conclude about wallet prompts?
   - What travels with the copy to prove a tweet key speaks for Vitalik, and what can only the
     home chain answer?

2. Multi-key identity. James: "My voting key is sacred and different than my tweet key but they
   are both still me"; rotation; the author shows as vitalik.eth whichever key signed. The
   August reset says the KEL topology must re-earn inclusion. What of kel.md still stands? What
   is the least that must be fixed in the base before a lasting deployment so that this can be
   added without changing ids, and are the reserved authorityId / authEpoch / principalKind
   seats enough? (I first misread T-5 as bearing on this; it is about what data attaches to.)

3. Type versions and families. James: needed before any freeze; may follow the Humanode testnet.
   His test: note/1, note/2 and note/3 are all found under "note", or you ask for exactly note/2.
   Built: no relation between Types; by-type keys on one exact id; our readers pin exact Types;
   each field carries a meaning id; descriptor bytes 11 and 12 are reserved as zero. The 09-03
   ruling kept the bundled Type id as the experiment's control and left the permanent identity
   bakeoff open. Was it run? Which parts of the layered proposal must be inside the Type id (so
   must be decided before the first lasting registration), and which can be ordinary records
   plus a reader? I plan family and successor links as records.

4. Two smaller ones. (a) A Type may declare at most 8 reference fields (MAX_REFS, also sized
   into LedgerApply). James objects to fixed limits without a very good reason. Was 8 reasoned,
   and was a repeated-reference field kind designed? (b) Indexes chosen by a Type's creator
   (ruled 2026-08-12, D-D pending) are reserved and not built. Acceptable for a first lasting
   deployment?

A map of the prior reasoning is what I need, at whatever length is useful, plus anything
essential I have missed.
```
