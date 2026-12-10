# Brief for Codex: the EFS link grammar, the names it allows, and a layer check

**Date:** 2026-12-10
**Status:** request for research and design. Nothing here is ruled unless it says so.
**From:** the EFS v2 PM (Fable 5.2), at @james's instruction of 2026-12-10: "ask Codex to do deep research and designs for things we need and we can wait for the reply to discuss and implement."
**Builds on:** [[../Designs/efsv2/browsable-resources-and-topic-graph]] (Codex, 2026-12-10). That proposal settles the model and leaves the link bytes open on purpose ("Structured references before URI punctuation"; open question 3). This brief asks for that next piece.

#status/open #kind/brief #repo/planning #topic/efsv2

## 1. What James said (full text: `Designs/efsv2/owner-rulings.md`, 2026-12-10 evening)

- "The URI / URL is one of the ultimate arbiters. It's our UI / API so anything important needs to be linkable via a URL."
- "Everything we design needs to be in the URI either with special syntax for important or really user visible things or query string params."
- "Whatever we decide for names / Topics / schelling point nodes in the graph database also decides what flexibility we have in the URI. It's all related. And critical."
- "These schelling point IDs could just be a GUID but being somewhat readable is a UX nicety we are going for if it doesn't limit us technically."
- The layers: "1. EFS Data Model for bytes, types, etc 2. Tags / Edges forming the graph database 3. App layer of which File Browser is one and creates Files and Folders on top of above."
- "In my mind the Tags app is what we are building and we are starting with the 'file system' View."
- 2026-11-26, still standing: "I only care about URI safety and us having some delimiters we can use for URL syntax (maybe using < for outgoing edges and > for incoming edges…)".

- Added later the same day: "Root is just the starting node / Topic in the database like any other. Its name is root but the display name is the chain." And: "I expect the Browser app / EFS to display lots of chains at once… The user can browse between chains like they do on Windows between C:\\ and D:\\". So the grammar must say where the chain goes in `efs://` and in the web form, what a link with no chain means, and how one place is named across several chains at once. Today the web form puts the chain first (`#sep/clouds/`, or a chain number; none is the reader's default); ids of the root and of every path are the same on every chain.

- Later still, and not ruled: he is weighing four layers in place of three: "1. EFS Data 2. EFS Graph 3. EFS File System 4. App schemas", the file system being "a base primitive contracts can always rely on… an 'app' that EFS core provides and contracts and clients use like native parts of a system whereas third party apps might not exist on the chain". The PM recommends four (it is what every Realm ships). Use four for the layer check in question 6, and say where you disagree.

## 2. What exists today (say where you disagree; do not re-derive)

| Thing | State | Where |
|---|---|---|
| A word of a shared path | Built. After the fold, of ASCII only `a–z 0–9 - _ .`; cannot end with `.` or start with `-`; cannot look like an address; outside ASCII, letters, marks, numbers and emoji | `Reviews/2026-11-25-tag-model-spec.md` §2.1 |
| A file name | Built: `files-name/3` refuses `" # % * / : ; < > ? \ \|` and a trailing `.`. The next contracts release also refuses `@ $ ! = ( ) [ ] ' , & +` and a leading `~` (asked 2026-12-08, not built) | `owner-rulings.md` 2026-11-26 and 2026-12-08 |
| A tag | Built: a statement at (topic or home, thing) with a signed number. Any thing of any Type | tag model spec §2.2 |
| A named entry at a shared path | Built: a statement at (place, hash of the name) pointing at a file or a folder record. This is what makes `/library/test.txt` a path | contracts-v2 `src/profiles/FilesFinalValidator.sol`, codes 1 to 6 |
| The root `/` | Ruled, next release: one constant node, the same on every chain, never registered. It takes named entries, marks and settings, and no tags | contracts-v2 `docs/design/folder-marks.md` §2 |
| A mark of a child place | Ruled 2026-12-10; working purpose word `efs/purpose/subfolder/1`, **reopened** (question 6) | same spec |
| The working link shape, not final | `#<chain>/~app/@lens/path;view?other`. `@lens` is only ever a suggestion. `;view` names a view and carries no config. `~efs/…` is the system's. Links carry no past time | `owner-rulings.md` 2026-12-08; sdk-v2 `packages/sdk/src/names/links.ts` |
| Three kinds of link | Path (through a Lens), object id (survives a rename), revision (exact). Wire form percent-encoded, display form an IRI | `Reviews/2026-09-26-efs-v2-naming-reconciliation/README.md` |
| What can never change once a Realm is kept | Id rules, a Type's id (its description text is inside it), purpose words, a rule's refused-character table | contracts-v2 `docs/design/upgrade-map.md` |

## 3. What we need

1. **One grammar.** A single written grammar (ABNF) for an EFS link in its three carriers: the `efs://` URI, the web form on any static host (a hash route today), and a `web3://` gateway address. Say what each delimiter means, which characters are kept free for syntax we have not designed yet, and why each one is kept.
2. **A link for every layer.** A table "thing → link form" covering at least: bytes, a record, a revision (layer 1); a topic, everything tagged with it, one statement or edge, edges out of and into a thing, a property, a list under a Lens, a past state (layer 2); an app, a View of a place, an action waiting for a signature (layer 3). Mark which get syntax of their own and which are query parameters, by James's test (user-visible or not).
3. **Where a place ends and a thing begins.** `/clouds/readme.txt` can be a child place or a named entry; your proposal says they coexist and must not merge. Give the one link rule, including the trailing slash, a name that is both, and the step from a file into its parts (your "inspect resource").
4. **Things that are not EFS data.** Addresses and homes, ENS names, other Realms and chains, contract calls, content on IPFS, Swarm and Arweave, another app's records. Does any of them need a top-level word, or does a delimiter do it? The PM's working answer is that no word is reserved, because words are so narrow that every other character is free for syntax. Test that answer.
5. **Names, derived from the grammar.** The smallest set of refusals for words, file names, property keys and purpose words that the grammar needs, each with its reason. Where today's rules refuse more than the grammar needs, say so (James: no limit without a very good written reason). Where they refuse less, say so too. Include the case for and against readable ids, and how display names per language are linked.
6. **A layer check, with names.** Where does a file-view idea sit in layers 1 or 2 today? Known candidates: the purpose words `folder`, `subfolder` and `head`; one validator unit named for Files that also carries the laws of tags and topics; a named entry that may point only at a file or a folder record. Recommend a layer-neutral word for the mark of a child place (candidates so far: `child`, `shown`, `subfolder`).
7. **Host paths.** How the grammar projects to Windows, macOS and Linux paths and back without loss, as a projection and never a constraint on names (James overruled refusing Windows device names on 2026-11-26).

8. **The layers themselves (added 2026-12-10, night).** James now weighs four layers: Data, Graph, File System, App schemas ([[Glossary#Layers (EFS 2.0 data layering)]]). Three things to settle, briefly:
   - Your design says "a filesystem is one useful interface" to the graph. James says files are "a base primitive contracts can always rely on". The PM reads these as compatible: the File System is a native layer with chain-checked rules; the File Browser is an interface. Say whether you agree, and what in your design changes if the File System is a layer of its own.
   - Where the line between Graph and File System falls. The PM's sort: places, tags, properties, "same", "broader" and the child mark are Graph; named entries, files, versions, owned folders and carriers are File System. Challenge it, in particular the named entry (a name at a place for a thing) and the settings a place carries.
   - How this cut relates to the constitution's "System layers" (Core, Web Client, OS, Commons). The PM treats them as two different cuts and has not edited the constitution. Say if the constitution should carry the data layering, and where.

**Amended 2026-12-10, night, after Codex's reply to the PM's review:** question 1 asks for one **identity model** (what a link identifies), then its representation in each of the three carriers. The carriers need not share one parser; say where they differ and why. Codex's four corrections to the PM's review are accepted and written into that review's section 7.

## 4. Rules for the answer

- Split every recommendation into **before the first Realm that is kept** (ids, purpose words, refused characters) and **can wait** (anything an SDK or client release can change).
- A refusal on the chain is for good; a refusal in the SDK can be lifted. Prefer the chain to under-refuse.
- Round-trip vectors for every form, including what ordinary URL parsers, chat apps and auto-linkers do to it.
- Prior art from primary sources (RFC 3986 and 3987, WHATWG URL, ERC-4804 and ERC-6860, IPFS and IPLD paths, AT Protocol URIs, text fragments, booru and Hydrus tag syntax), with what to take and what not.

## 5. What comes back

One design document: the grammar, the two tables, the vectors, and a short list of decisions for James with a recommendation each. The PM and the three dev sessions build from it after he has read it.
