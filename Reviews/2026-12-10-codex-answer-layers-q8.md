# Codex's answer on the layers (question 8), and the PM's response

**Date:** 2026-12-10, night
**Status:** review input; one decision open for James (section 3)
**Author:** section 1 is Codex's text as pasted by @james; sections 2 to 4 are the EFS v2 PM's (Fable 5.2).
**Read at:** contracts-v2 `7e18e28` (places-release branch, step 1).
**Answers:** question 8 of [[2026-12-10-codex-brief-links-names-layers]]
**Related:** [[Glossary#Layers (EFS 2.0 data layering)]], [[2026-12-10-browsable-resources-pm-review]], [[Designs/efsv2/owner-rulings]] (three sections dated 2026-12-10)

#status/review #kind/review #repo/planning #repo/contracts #repo/sdk #topic/efsv2

Codex (`@v2-pm`) answered in chat; James pasted the answer to the PM. Codex did not write this file. Section 1 is Codex's text as received. Sections 2 to 4 are the PM's.

## 1. Codex's answer, as received

> **Yes—Claude's distinction is right.** My wording made it too easy to confuse the filesystem with its browser. Contracts should have dependable file operations without needing our UI.
>
> ### 1. Four categories, but not four mandatory steps
>
> I support this description:
>
> | Part | What it provides |
> |---|---|
> | **Data** | Typed records, content identity, publication and validation. |
> | **Graph** | Shared Topics, attributed relationships, properties, tags and bindings. |
> | **Native File System** | Standard file identities, revisions, directory entries and bounded file operations that contracts and clients can rely on. |
> | **Application schemas** | Games, reviews, voting, social profiles and other application meanings. |
>
> **Applications may use Data, Graph or Files directly.** A chess game can publish a typed move without creating a file. A configuration contract can deliberately expose its data through a filesystem path.
>
> The **File Browser is a client of these capabilities**, not the filesystem itself. "Graph-first" means files don't constrain everything else—not that files are optional UI conventions.
>
> ### 2. Three adjustments to the proposed boundary
>
> - **Names and moving heads aren't exclusively filesystem concepts.** An attributed name-to-target relationship is broadly useful. A *filesystem entry* adds particular filename, target and lookup rules; a *file head* selects a valid revision. Preserve those rules rather than weakening existing file entries into arbitrary pointers.
> - **Content storage isn't exclusively filesystem infrastructure.** Commitments, byte storage and locators should also serve datasets, games and other records. Files define how a revision uses them. Supporting Arweave content does not mean an EVM contract can fetch it directly.
> - **Settings span layers.** Their values are Data; their association with a place is Graph; their meaning and inheritance belong to the consuming system. Security settings must retain their separate trusted-resolution rules—not become ordinary Lens-selected content.
>
> Shared places and child-visibility marks remain Graph concepts. Browsing inside an archive must not silently create shared places or settings ancestors.
>
> ### 3. What "native" should promise
>
> I recommend that **every conforming full EFS deployment include a versioned minimum filesystem capability**, with contract-callable reads and writes.
>
> That means dependable semantics and interfaces—not one giant contract, a compulsory browser, or every application paying for file wrappers. Matching Type IDs alone does not establish that a deployment provides the necessary validators, indexes and readers.
>
> A useful acceptance test is simple: **one contract writes configuration at a named location; another resolves and reads it, under explicit authority rules, without a browser or backend.**
>
> ### 4. Constitution and existing design
>
> Keep **Core / Web Client / OS / Commons**: those describe product and deployment boundaries. The four categories above describe capabilities within the platform. They are compatible cuts of the architecture. The constitution already describes both a graph and filesystem substrate.
>
> After agreement, add a short native-filesystem guarantee under Core and clarify my browsable-resources introduction. No new Core record kind follows from this clarification.
>
> **The substantive decision for James is the minimum filesystem guarantee—not whether we draw three boxes or four. I recommend including that guarantee.** The full links-and-names design remains separate work; this answers its layering question without prematurely choosing URI syntax.

## 2. The PM's response: agreed, with the sort corrected

All four parts are accepted. The PM's sort of 2026-12-10 changes in three places, as Codex says:

| | The PM's first sort | Now |
|---|---|---|
| A name at a place for a thing, with a head that moves | File System | The **mechanism** is Graph (an attributed statement at a place). The File System adds its own rules on top: what a file name may be, what an entry may point at, that a file's head selects a valid revision, how a lookup resolves |
| Byte storage, commitments, locators | File System ("content carriers") | **Data.** Files say how a revision uses them. A dataset or a game uses the same ones |
| Settings | Graph ("properties") | The value is Data; attaching it to a place is Graph; what it means and how it inherits belongs to whoever reads it. Security settings keep their own trusted-resolution rules |

"Dependencies point down only" stands, with Codex's sharpening: these are four categories, not four steps. An app may use Data, Graph or the File System directly and skip the others.

**One direction in the PM's review is withdrawn.** Row 4a of [[2026-12-10-browsable-resources-pm-review]] called it "cheap: a wider law" to let a file entry point at another app's plain record. That would weaken file entries into arbitrary pointers. A non-file thing gets a name through the Graph's mechanism (its own purpose word today), and the file entry's rules stay as strict as they are. Whether the Graph should have a general named pointer of its own, with its own all-authors list, is a question for the links-and-names design and the list pricing, not a law change to Files.

## 3. The decision for James: the minimum file-system guarantee

Codex recommends it and so does the PM. Proposed wording, for James to accept, change or refuse:

> Every full EFS deployment includes the EFS File System at a stated version: the file Types and their rules, the lists needed to read a folder and to find who put something there, and functions a contract can call to write a file at a named location and to resolve a name and read its bytes under an explicit list of authors. A contract can check on chain that the deployment provides that version. Bytes kept off chain are named and committed by hash, and a contract cannot fetch them.

What is true today (checked by the PM in contracts-v2 at `7e18e28`):

- The deploy tool puts the file Types, the laws, the lists and the readers in every Realm it creates, on both build targets. Type ids are the same on every chain.
- A contract can write: `examples/NativeApp.sol` creates a subject, publishes a record and binds it under a name in one publication, and reads its own entry back (`test/consumer/`).
- The readers are contracts with view functions, so another contract can call them within its gas.

What is missing for the guarantee to be true and checkable:

1. **The acceptance test itself.** No test has one contract write a file at a named shared location and a second contract resolve that name under a fixed author list and use the bytes. It becomes a permanent gate test, not a one-off experiment (it was already case (i) of the on-chain experiment).
2. **A packaged Solidity library for reading.** Writing has helpers (`EfsNative`, `EfsTopics`); reading a file at a path for a contract has none.
3. **A version a contract can check.** Pieces exist (`IndexReads.manifest()`, the validator's `identity()`); no single read says "this deployment provides File System version N". Codex's point: matching Type ids alone prove nothing about validators, lists and readers.
4. **A written list of what the minimum is,** with its version, and what "bounded" means for a contract reading a large file.

Sizes are asked of the contracts dev in the layer check.

## 4. Two more names with a file word below the File System

The same class of problem as the child mark's working word `subfolder`: a name inside an id says "files" for something that is not file-specific. Names inside ids never change once a Realm is kept.

- The byte-storage and commitment Types are named `files-bytes/1`, `files-content/1`, `files-span/1` and `files-external/1` (`tools/deploy-plan.mjs` `TYPE_NAMES`). By Codex's adjustment they are Data. Any app can already use them; only the name is wrong.
- The purpose word for a moving head is `efs/purpose/head/1`, judged by a Files law (a head must select a Files revision). Another app's "current" has no word of its own.

Asked of the contracts dev: the cost of renaming the four Types in the release that is about to be regenerated, and a recommendation. No rename is ruled.
