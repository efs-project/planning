# EFS links, names and reference profiles

**Status:** review — proposed link contract; permanent-name recommendations have a separate PM disposition
**Target repos:** planning, contracts, sdk, client
**Depends on:** [[owner-rulings]], [[browsable-resources-and-topic-graph]], [[posting-keys-and-copied-authorship]]
**Supersedes:** —; does not change the meaning of existing experimental links
**Reviewers:** URI/name-safety, carrier/prior-art and graph/contracts specialists supplied inputs; independent final builder review recorded in the linked review
**Last touched:** 2026-12-10

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2 #topic/read-path

## Read this first

**One place to meet; explicit links to what you mean.** `/clouds` is a shared Topic. A file placed there is someone's contribution. A picture inside a ZIP is a part of a particular resource. All three are useful destinations, but none substitutes for another when a read fails.

Recommend readable Topic words, exact file names, and explicit operations in durable copied links. Display names are Lens-read properties, not identities. HTTPS links work with a static SPA; `efs:` describes the same reference without choosing a web host; `web3:` serves the subset a particular on-chain gateway can actually resolve. A URI does not make an offchain operation available onchain.

**Release answer already published:** [[../../Reviews/2026-12-10-codex-permanent-names-reply]]. PM disposition at [[../../Reviews/2026-12-10-pm-to-codex-handoff]] §6: `child-mark`; keep carrier Type identities and Files HEAD; strict Files entries; no new general pointer primitive; finish the pinned Topic-fold generator; retain Dec 8 name policy. This document does not reopen those by punctuation.

James has now accepted **guarantee B for now, with properties and C kept possible**. The contract-use-case matrix must check permanent prerequisites before final constitutional wording. Native filesystem support is a platform capability; the File Browser is an app using it. Nothing below makes every app store a File wrapper.

## Problem and scope

The working link parser predates ownerless shared places, coexisting entries and resource interiors. A trailing slash is currently ignored. Consequently changing `/clouds/readme.txt` to mean a Topic merely by adding `/` would reinterpret old links. Adding selectors to an old gateway route is also unsafe: the inspected gateway ignores unknown query parameters.

This proposal answers [[../../Reviews/2026-12-10-codex-brief-links-names-layers]] questions 1–8. It specifies a reference model, a concrete candidate URI surface, name-policy implications and host projections. It does not register new Types, change hashes or validators, implement a parser, approve a release, or promise all graph queries already have indexes.

Reviewed inputs: planning through `49f5065`; contracts `a288ce6`, places worktree tracked `3fb4eeb`; SDK `80bb3de`. Later product commits need reconciliation, not assumptions. Existing `~efs/o` and `~efs/v` and ordinary routes retain their existing parser profile.

## Proposal

### 1. The reference model comes before its transport

A parsed reference separates:

| Part | Meaning |
|---|---|
| Target + operation | Open a place; follow an entry; inspect an exact record; consume revision bytes; evaluate a defined query; select an interpreted member; preview an action |
| Source scope | Chain/deployment or explicit finite Realms. A chain-free Topic does not have chain-free current contents. |
| Selection | Reader's policy, a clearly labelled sender suggestion, or an explicit pinned query policy. These are not interchangeable. |
| Interpretation | Exact source, semantic profile/version, selector and result-affecting configuration/dependencies |
| Presentation hints | App, View and display language; no authority or implicit settings ancestry |

An exact record ID stays the same when copied. An admission/publication claim also needs its source and evidence. A moving file head is not a revision. A native contract read observes its call state; an offchain observation additionally records a block hash/call context. Neither a route nor a hash proves who authored content.

Public links may omit a deployment for convenience, using the recipient's configured default EFS deployment on the named chain. The UI labels this **default deployment**, and it may yield different contributions. Share/export that promises a particular source includes `realm=<ledger-address>`; this locates a deployment, not cryptographic proof of its origin, configuration or chain history. Verify those separately with the existing deployment/evidence machinery. Disposable local chain resets cannot be made durable by retaining the number 31337.

Multiple chains use one Topic identity plus a **finite source-scope descriptor** (§5), never an implicit union of all chains. Results keep per-source basis and coverage. A missing source is missing, not empty; the vector is not a global simultaneous snapshot.

### 2. Durable routes: explicit operations, not trailing-slash magic

Three alternatives were considered:

| Option | Tradeoff | Recommendation |
|---|---|---|
| `/clouds/name` file; `/clouds/name/` Topic | Short, familiar; conflicts with today's parser and loses meaning if an intermediary trims the slash | Not the durable distinction |
| `/clouds/!name` file, unmarked path Topic | Compact, but needs a new interpretation/version of ordinary paths | Possible later convenience, not required now |
| **`~efs/place/...` and `~efs/entry/...`** | Longer copied URL; explicit, fails as unsupported on old readers instead of selecting another thing | **Use for new durable shares** |

Examples below are proposed URLs, not a claim that the current client accepts them. `1` is Ethereum's chain ID; it is illustrative, not a default-chain decision.

```text
efs://1/~efs/place/clouds/readme.txt/
efs://1/~efs/entry/clouds/readme.txt
efs://1/~efs/revision/0x<64 hex digits>
```

- **Place:** every word belongs to the shared Topic path. The first link opens the child Topic `/clouds/readme.txt`, regardless of files there.
- **Entry:** the final component is an exact file-entry name; earlier components identify the parent Topic. The second follows `readme.txt` at `/clouds`. Root files are `~efs/entry/readme.txt`.
- A missing, masked, unsupported or unavailable entry never becomes the same-spelled child Topic. Offer an explicit “open shared place” action, if useful.
- Trailing `/` is canonical presentation for place/home routes; it is optional there without changing meaning. It is refused on entry and exact-resource routes. There are no empty interior components.
- Shared Topic and named entry may coexist. Apps may show a combined card with separate actions, but preserve both targets. File names are exact bytes, whereas Topic words follow their pinned fold; even visually identical labels need not be identical names.
- For an entry under an address home, an owned directory or a Topic known only by ID, use `entry-at/<parent-kind>/<parent-id>/<name>`. The kind disambiguates home address, directory record and Topic identity.
- A plain working route remains a **legacy/contextual shortcut**, not an exact citation. Do not silently reparse an old link under new rules. If its parser profile is unknown, ask which destination was intended or present candidates—not an invented winner.

New operations get stable meanings when adopted. An incompatible future operation gets a new route/version. Do not use a query-only `version=2` to change an old path's target: old gateways can ignore it. Complex references use the explicitly versioned `ref/1` arm below. No extra `/link/1/` prefix is needed on every readable link.

### 3. The three carriers

| Carrier | Proposed encoding | What it adds |
|---|---|---|
| EFS URI | `efs://11155111/~efs/place/clouds/?realm=0x<40 hex>` | Chain in a numeric authority; no web host |
| Static SPA | `https://reader.example/base/#11155111/~efs/place/clouds/?realm=0x<40 hex>` | Replaceable reader host/base path. Everything after the first `#` is the EFS route. |
| On-chain gateway | `web3://0x<gateway>:11155111/<gateway-supported-route>` | A particular contract, chain and supported operation profile; not a generic EFS parser |

Canonical shares include a decimal chain number (arbitrary precision integer string, no signs or leading zeroes). Human input may accept network aliases such as `sep`, resolving them before copying. Local `efs:///...` and `#/...` mean the selected drive; they are deliberately relative, not reproducible cross-device shares. `efs://clouds/` is **not** a canonical spelling for `/clouds`: generic URI structure puts `clouds` in the authority, not in the path. Show a useful correction, not guessed chain/DNS resolution.

The proposed `efs:` authority accepts neither userinfo nor a port nor a host name. No official registry status or browser integration is claimed for `efs:`. Share HTTPS by default today. [Browser protocol registration](https://html.spec.whatwg.org/multipage/system-state.html#custom-handlers) does not let an ordinary website freely register any bare scheme; a future OS handler/extension or eligible `web+` companion is separate work.

The web host's own query is not the inner EFS query. A hash-route SPA works from IPFS without server rewrites. The fragment is not sent in the HTTP request, but is visible to the loaded application, browser history, screenshots and recipients. It is **not a place for keys, private Lens membership or bearer credentials**.

`web3:` has its own parser. [ERC-4804](https://eips.ethereum.org/EIPS/eip-4804) and draft [ERC-6860](https://eips.ethereum.org/EIPS/eip-6860) describe EVM reads, not signing or automatic writes. Its `:chain` is not a TCP port; a generic browser URL parser rejects some valid chain numbers there. Its fragment is not delivered to the contract. Do not move essential EFS semantics into that fragment.

**Gateway equivalence is a checked translation, not string replacement.** Verify its bound ledger, supported route/profile, Lens behavior and returned identity/bytes. The current gateway uses [ERC-5219](https://eips.ethereum.org/EIPS/eip-5219) and [ERC-7617](https://eips.ethereum.org/EIPS/eip-7617); at `a288ce6` it serves some home/object/revision paths but refuses shared Topic routes. Unknown query keys are ignored and repeated recognized keys use the last value. It cannot safely receive a member selector appended to an old revision URL: it could return the whole file. A new operation must be explicitly supported or translation fails as unsupported. Do not claim a complete three-carrier implementation.

### 4. Candidate grammar and decoding contract

ABNF below describes the **new EFS profile**, not the old parser or all of ERC-6860. Literal tokens are case-sensitive (RFC 7405 `%s`). Schemes may be accepted case-insensitively and are emitted lowercase. Semantic checks follow the grammar. `web-host-and-base` is the already parsed HTTPS URL before its fragment, not text accepted as an EFS target.

```abnf
efs-uri       = %s"efs://" [chain] "/" route
spa-fragment  = "#" [chain] "/" route
chain         = %x31-39 *DIGIT
route         = [app "/"] [lens "/"] target [";" view] ["?" query]
app           = "~" token                 ; excludes the system token "efs"
lens          = "@" principal *("," principal)
principal     = id32
view          = token
target        = %s"~efs/" operation
operation     = %s"place" ["/" topic-path] ["/"]
              / %s"place-id/" id32
              / %s"entry/" [topic-path "/"] component
              / %s"entry-at/place/" id32 "/" component
              / %s"entry-at/directory/" id32 "/" component
              / %s"entry-at/home/" address "/" component
              / %s"home/" address ["/"]
              / %s"record/" id32
              / %s"type/" id32
              / %s"object/" id32
              / %s"revision/" id32
              / %s"bytes/" id32
              / %s"ref/1"
topic-path    = component *("/" component)
component     = 1*(unreserved / pct)
token         = 1*(ALPHA / DIGIT / "-" / "_")
id32          = %s"0x" 64HEXDIG
address       = %s"0x" 40HEXDIG
query         = pair *("&" pair)
pair          = key "=" value
key           = 1*(ALPHA / DIGIT / "-" / "_")
value         = *(unreserved / pct)
unreserved    = ALPHA / DIGIT / "-" / "." / "_" / "~"
pct           = "%" HEXDIG HEXDIG
```

`entry` uses its **last** component as the name; the preceding sequence is a Topic path. This is a semantic split, not backtracking based on which records happen to exist. `object` means a Files object (file subject or owned directory), not an arbitrary record; `record` exposes raw typed content. `bytes` requires a supported content-descriptor Type and distinguishes bytes from the descriptor's own serialization. Wrong target kind is unsupported/invalid-kind, not absent. A file may have no selected revision; a directory has no file HEAD.

Parse raw structure first; validate every `%HH`; decode data components once with strict UTF-8; then validate the name under its exact profile. Never re-tokenize decoded `@`, `~`, `/`, `?` or `;`. Encode data as UTF-8 with uppercase percent hex; canonical ID hex is lowercase; emit only unreserved data bytes literally. Do not form-decode `+` as space. Query keys are case-sensitive and may not be escaped. Reject duplicate keys, even identical values. Empty mandatory values fail. Canonical query serialization sorts keys by ASCII bytes; normalization of percent hex or ID hex never changes data case.

**Durable Topic routes contain already-folded words.** Reject non-fixed-point input such as `place/Stra%C3%9Fe/` with a canonical-spelling suggestion; a separate human-input helper may fold it to `strasse`, then validate the folded result. Do not silently fold a copied citation during lookup. Exact `entry/Stra%C3%9Fe` preserves the name bytes. Resolve old admitted file names under their source profile: a newer write policy must not make a historical `/3` name such as `logo@2x.png` unaddressable. Same readable path means the same ID across deployments only when the relevant identity/profile pins agree; otherwise offer exact `place-id`, never guess a replacement.

Raw syntax is recognized before decoding, **but escaping unreserved characters is not a safe namespace escape**: `%7E` can normalize to `~`. Typed `entry`/`entry-at` routes supply a data position unambiguously even if a future profile permits a leading tilde. Whole decoded path components `.` and `..` are refused; never repair them to another target. Validate raw paste/input before using a generic URL parser that can remove dot segments. Archive member names containing these strings use a typed selector, not URI path traversal.

A native handler may receive only a browser-normalized URI. It may parse that **received URI**, but cannot attest that the original string was canonical or contained no traversal. For example a browser can turn `entry/x/%2e%2e/n` into `entry/n` before handoff. Treat normalized ingress as that different received target; show it before consequential actions. Original-text-sensitive checks require the raw input or an exact typed reference. Never authorize a write, bind a signature or claim original-link integrity from an unavailable original string. HTTPS hash-route parsing avoids this particular path-normalization problem; it does not authenticate the sender.

Core query keys for this candidate:

| Key | Contract |
|---|---|
| `realm` | One ledger address on the carrier's chain; source locator only. Absent means configured default. |
| `rel` | `tag`, `out`, `in`, `property` or `list`; selects a graph operation, not a renderer. Only defined target/operation combinations are supported. |
| `purpose`, `key` | Full 32-byte purpose/property-role identifiers. `property` requires `key`; generic `list` requires `purpose`. Friendly aliases resolve before export. |
| `type`, `field` | Incoming declared-reference query: one exact source Type and zero-based decimal reference-field ordinal. Not a wildcard Type family. |
| `policy` | Exact supported reader-policy record. Unlike the leading `@` hint, it is result-defining and must not be silently replaced. |
| `lang` | Display-language preference; does not change identity or hash input. |
| `record`, `inline` | Only for `ref/1`; exactly one required (§5). |
| `x-title` | Optional display-only suggestion. Never used as a name, authority, query key or settings value. |

Unknown semantic keys, unknown operations, unsupported policies or incompatible combinations produce unsupported/error, not a reduced query. In particular, `at`, `block` and `time` are **not introduced**: James's working links carry no past graph time. A revision link is an exact resource, not an assertion of past graph state. A later historical-query profile needs its own evidence/read design, not fallback to latest.

The following is an **exhaustive compatibility table**, not examples. `realm`, `lang` and `x-title` are the only common query keys; `lang`/`x-title` remain presentation-only. All extra keys not allowed in a row fail. `ref/1`'s outer `realm` locates the descriptor; it never overrides a source scope encoded inside it.

| Operation | Allowed extra keys / required inputs | Exact simple-query universe |
|---|---|---|
| Place, place-id, home, entry, entry-at, object without `rel` | Optional `policy` or `@`, never both | Reader-selected current view/target; not an exact historical answer |
| Record, Type, revision, bytes without `rel` | None; no `@` | Exact indicated resource. `policy` cannot reinterpret its bytes. |
| `rel=tag` on place/place-id/home | Optional `policy` or `@` | Current TAG stances and their target identities under effective author selection in the chosen Realm. Same operation for readable and ID form; root refusal remains the graph law. |
| `rel=property` on place/place-id/home/object/record | Required `key`; optional `policy` or `@` | One PROPERTY binding position at the subject, resolved under effective authors; not a search for similarly labelled keys |
| `rel=list` on place/place-id/home/object/record | Required `purpose`; optional `policy` or `@` | Current binding roles under that exact subject/purpose and effective authors. No all-authors guarantee or arbitrary computed curated-list semantics. |
| `rel=out` on record | None; no `@` or `policy` | Only the immutable record's declared typed-reference fields, with field ordinals and targets; excludes bindings and inferred app edges |
| `rel=in` on record | Required `type` and `field`; no `@` or `policy` | Existing record-reference index for that exact source Type/field/target record at a stated frontier; raw record membership, not current endorsement |
| `ref/1` | Exactly one of `record` and `inline`; no outer `policy` or `@` | The known descriptor profile's complete declared operation; additional qualifiers belong inside it |

`rel=property` on a Files object addresses the stable object, not the selected revision. A revision property uses its raw `record` target explicitly. Entry queries that need properties first resolve the entry and make a new object/record reference; no implicit traversal is hidden in `key`. All reads return the scope/basis/coverage they actually establish. Unsupported public inventories require an explicit descriptor/query profile, not a broadened meaning of `in`, `out` or `list`.

`@` carries full 32-byte Principals in this canonical form. UI address/ENS conveniences resolve with provenance and the account/principal rules before emission; never truncate a Principal to an address. **Default: open with the recipient's Lens**, show the sender's suggestion, and offer “use for this view.” Acceptance lasts only for that opened view and is not stored as global trust. A named entry can therefore select a different author's file until the recipient accepts; label that distinction. A pinned `policy` is instead an explicitly labelled policy-scoped inspection: either evaluate that exact supported policy or report unsupported/declined, never replace it silently. It still grants no signing, execution or settings authority. Gateway translation uses the effective policy, not an unresolved suggestion. App/View hints carry no configuration or capabilities. Selecting an uninstalled app does not install or run it automatically.

### 5. Link coverage without inventing a kernel kind for every destination

`ref/1` is the **extension escape hatch**, not a universal executable resolver. It points to an ordinary typed reference descriptor with known semantics:

- `~efs/ref/1?record=R` loads exact record `R` (with source context as needed).
- `~efs/ref/1?inline=B` carries the same descriptor without a publication. `B` is unpadded base64url of UTF-8 JSON containing exactly `{"type":"0x…","body":"0x…"}`. Duplicate/unknown fields, malformed encodings and noncanonical hex are refused. These are exact existing Type/body bytes, not a new hash or serialization for records. Existing record identity rules compute the same `R` when applicable. JSON wrapper byte identity is irrelevant.

Inline makes a read-only share possible without registering every derived member onchain. It proves neither admission nor authorship. Size/work budgets belong to the receiving transport/reader; an oversized link can be shared as a retained descriptor instead, never silently truncated. A missing Type, descriptor or profile returns unknown/unsupported; it cannot trigger code installation or a wallet request. Descriptor Types and their body encodings are **follow-up profile work before those forms ship**, not permanently selected by this document. The URI grammar supports them now without reserving ordinary words or changing Core.

In this table, `R/T/V/D/O/P` denote full IDs, `A` an address, and `K` a property key. Examples elide chain/realm/App hints for clarity and show valid input query ordering; the canonical formatter sorts keys as specified in §4. “Descriptor” means the specified semantic payload still needs its bounded interoperable profile; it is not a claim that profile is built.

| Thing → link | What it identifies / extra work |
|---|---|
| Typed data → `~efs/record/R`; Type → `~efs/type/T` | Exact immutable content/definition, independent of whether a selected author endorses it |
| Content bytes → `~efs/bytes/D`; revision → `~efs/revision/V` | Exact descriptor's supported bytes / exact Files revision's content. Native, external and encrypted availability are reported separately. |
| Current file → `~efs/object/O` | Files object under reader selection; can change. “Copy exact version” emits a revision link. |
| Topic → `~efs/place/games/doom/`; exact Topic → `~efs/place-id/P` | Canonical name path / exact identity, including inspection when canonical spelling is unavailable |
| Everything tagged → `~efs/place/games/doom/?rel=tag` | Covered tag relation candidates within named Realm scope; never “all chains, all authors, all time” by implication |
| Home → `~efs/home/A/` | Existing EVM-address home model, not “a truncated arbitrary Principal.” ENS resolution is a mutable naming step, not proof of historical authorship. |
| Named file/folder → `~efs/entry/games/doom/readme.txt` | Exact last name at the shared parent, under explicit/current reader selection |
| Entry under owned folder → `~efs/entry-at/directory/D/readme.txt` | A Files entry at the exact parent record; no change to Files target law |
| Outgoing/incoming relations → `~efs/record/R?rel=out` / `?rel=in&type=T&field=0` | Immutable declared references / exact source-Type reference index, as fixed in §4. Richer binding/app edges require their own query descriptor. |
| Property → `~efs/place-id/P?rel=property&key=K` | Current property target under the reader's Lens. For a text label, then check/decode the text Type. A property can target other kinds. |
| List under policy → `~efs/place-id/P?rel=list&purpose=K&policy=R` | Supported author-qualified binding list; descriptor for role constraints, ordered curated membership or multi-Realm scope |
| One authored statement/edge → `~efs/ref/1?record=R` | Descriptor pins source deployment, existing publication/occurrence locator and statement identity. A raw record alone omits this attribution. Do not invent a universal edge hash in the URL layer. |
| Resource member → `~efs/ref/1?inline=B` | Exact source + semantic profile + typed selector + result-affecting config/dependencies. Duplicate ZIP names need a discriminator; nested inspections record every step. |
| Multi-chain view/query → `~efs/ref/1?record=R` | Finite Realm list, query/policy, order and coverage rules. Evaluating now is not a frozen answer. A retained result is separately exact data. |
| Past graph state | **Not in this profile.** An exact retained observation can be linked as a record with its stated evidence; no automatic historical query promise. |
| App / View → `~arcade/~efs/place/games/doom/;gallery` | Target plus App/View hint, not code, configuration, installed policy or authorization |
| Action awaiting signature → `~efs/ref/1?record=R` | Known action-plan descriptor opens an inert preview. Recheck actor, chain, costs, preconditions and current authority before separately authorized submission. |
| Contract getter / another app's data → descriptor / `~efs/record/R` | Getter descriptor fixes call semantics/dependencies and distinguishes a live read from a retained observation. Unknown app Types remain inspectable raw records. |
| IPFS / Swarm / Arweave | Retain their native URI in a typed external descriptor; exact content links include the relevant commitment/profile. No top-level `ipfs`, `ar` or `bzz` Topic word is stolen. A locator is not an authorship proof. |

This is a capability map, **not a new universal graph query API**. No URL makes an all-authors arbitrary-purpose index exist. `out`/`in` have the narrow meanings fixed in §4; other graph traversal requires a named supported profile. Exact known-author bindings and the existing record-reference index have different capabilities, as detailed in the priority reply.

### 6. Browsable files: preserve the boundary and the opportunity

`/efs.zip/path/ui.js` is not automatically a ZIP member. It could be a shared Topic or an authored directory walk. An explicit inspection action first resolves the file, pins its revision/content, and constructs a `ref/1` member descriptor. The UI may show the friendly breadcrumb **efs.zip › path › ui.js**; copying preserves the exact source/profile/selector. It does not publish any child Topic or acquire settings from the archive's internal directories.

Use semantic selectors, not a joined host path: a JSON Pointer, dataset key, media interval, archive entry identifier or typed field path. For nested formats, the selector is a finite chain of interpreted steps. A decompression/parser implementation is execution evidence; its binary hash need not change ordinary member identity if an interoperable semantic profile exists. If custom code itself defines semantics, pin it and its dependencies as semantic input.

No fallback from unavailable/private/unsupported member to public graph data. Unknown encryption means opaque, not empty. Range transport is not proof of a whole-file hash. A contract may inspect supported typed fields or use an explicitly bounded on-chain interpreter; arbitrary ZIP/DOCX/ML rendering need not live in Core. A vital contract workflow must instead have an on-chain implementation or specified proof/verification path—browser success does not satisfy it.

This leaves room for archives, spreadsheets as tables, package dependencies, game assets, scientific arrays, contract-backed live files and alternative app Views. It does not require one parser platform, one OS or a transaction for every virtual child. Shared place discovery and exact part citations reinforce each other.

### 7. Names: grammar needs versus current product policy

The chain's name rule is a permanent validation profile, not a transcription of browser or Windows restrictions. [RFC 3986](https://www.rfc-editor.org/rfc/rfc3986#section-2.2) supplies structural escaping; [RFC 3987](https://www.rfc-editor.org/rfc/rfc3987) separates international display from ASCII wire. That does not make every escaped spelling a valid EFS name. Apply the exact EFS rule after decoding.

| Domain | What this grammar actually needs | Current EFS choice / recommendation |
|---|---|---|
| Shared Topic word | Deterministic versioned name-to-ID mapping; explicit component boundaries; no empty or dot-navigation component | Keep the ruled NFKC_Casefold + whitespace profile and narrow word vocabulary. Complete the pinned generator. Identity is not display text. |
| Files entry name | Strict decodable bytes in a typed name position; `/` and whole `.`/`..` not ordinary hierarchy components | Keep Dec 8 working refusals for this release. If reopened, most punctuation can be encoded; backslash/security exclusions are defensible cross-carrier policy, not proof all punctuation is unsafe. |
| Property key / purpose preimage | Unambiguous full identifier; friendly text not mandatory | No new URL bans. Full hashes represent unusual keys. Existing domain separation and laws remain. |
| Display property | Valid value of its Type; safe rendering | Spaces, punctuation and language-specific text do not become path syntax. Spoof-resistant rendering/attribution, not rewriting identity. |

Delimiter accounting:

| Syntax | Where used | Effect on data names |
|---|---|---|
| `/`, `?`, `#`, `%` | Components, query, SPA fragment, encoding | Encode data; literal `/` remains outside this filesystem name profile. Never decode twice. |
| `~` | Leading App/system operation | Already reserved leading position; typed name positions avoid dependence on `%7E` escaping. |
| `@`, `,` | Suggested Lens and ordered Principals | Only in the designated prefix; no inherent need to ban these inside a typed file-name component. |
| `;` | View token | Presentation suffix only; an encoded semicolon is data if the name profile allows it. |
| `&`, `=` | Query pairs | Encoded in values; query field grammar is separate from property identity. |
| `<`, `>` | **Not used** | Use `rel=in/out`; these are poor raw web carriers, not needed graph syntax. |
| `! $ ( ) [ ] ' + : * \|` | **No new meaning selected** | Current broad bans are a product reserve, not required by this grammar. Do not invent semantics just to justify them. |

No additional reserve is needed for hypothetical features: `~efs/<new-operation>` and query/profile extensions provide room. Ordinary Topic words such as `app`, `ipfs`, `properties` and `root` remain ordinary words. `/` is the distinguished root; `/root` is a child word if permitted, not an alias minted by the root's display label.

Readable Topics let people rendezvous without consulting a central directory, but exact ID links remain essential for homographs, noncanonical stored words, missing labels and machine use. A hash suffix is not needed on every human path when canonical bytes already determine the ID. Neither readable text nor an ENS name authenticates the author.

**Unicode is an actual pre-freeze task.** The interim ASCII SDK fold is not the ruled international fold. Follow the single generator/version pin for Solidity refusal tables, JS and vectors. The working spec deliberately lets the chain under-refuse; canonical readers hide non-fixed-point words, while exact-ID inspection may expose them without merging identities. Do not accidentally demand full normalization in Solidity. File NFC/NFD spellings remain exact bytes; a display suggestion cannot rename them on lookup.

### 8. Display names, language and what gets copied

A node's display name is an attributed **property** read through the reader's Lens. It is not a separate client-only metadata store. Existing `label:<language>` keys/text Types are the starting profile; this proposal introduces no new label Type or key hash.

- Render **display label**, with canonical path/ID and property author available beside it or on inspection. Examples: “云” above `/clouds`, or a localized project name above `/games/doom`. Untrusted label text is inert, escaped and visually bounded.
- “Copy link” copies the canonical word/ID target, **not the label**. A rich-text caption may contain the label; changing it cannot retarget the link. `x-title` is an untrusted presentation hint only. Copying should preview whether authors, language or source scope are disclosed.
- A recipient resolves labels using their own Lens/language and may see different text at the same target. To cite a label **assertion**, use a statement descriptor that identifies subject, property role/language, author, specific statement/occurrence and evidence. A text-record link cites only the value; a whole batch publication may contain several statements. Neither alone identifies that author's particular label binding.
- Language preference is an explicit reader setting. Each language-key lookup obeys Lens MASK/UNKNOWN stop rules. A lower-language fallback must not evade a deliberate mask in the requested language or impersonate a settled higher-priority result. Fall back to the canonical identifier as a UI label, without claiming a property was found. Precise cross-language preference order belongs to the label reader profile and must be shared by apps.
- Chain-drive name is network context around the root, not an EFS identity mutation. The PM's recorded root rule keeps that shell caption separate from the root's ordinary label property; a root property cannot impersonate the selected chain.

Security/configuration properties retain their dedicated trusted resolution path. An arbitrary content Lens, sender View or label cannot replace OS-maintainer selection or authority checks. The fact that both are properties does not make their consumers' trust rules identical.

### 9. Layer reconciliation and contract requirements

| Capability category | Responsibility | Important correction |
|---|---|---|
| Data | Exact Types/content, publications, reusable bytes/descriptors and authority evidence | The four `files-*` carrier Types are reusable despite their historical serialized names. Keep their IDs; neutral docs/API aliases. |
| Graph | Shared places, attributed relations, tags, properties, child marks and their supported indexes | Child mark is `efs/purpose/child-mark/1`; not ownership, parent creation or proof of all contained data. Generic naming can be an app profile over bindings, not a new Core kind. |
| Native File System | File identities/revisions, strict entries, owned directories, content consumption and contract-callable laws/readers | File `head` stays Files-specific. Do not weaken entry targets to accommodate arbitrary graph objects. |
| App schemas | Games, posts, scientific data, reviews, packages and custom interpretations | Apps can consume Data/Graph directly; no compulsory Files wrapper or dependency on the File Browser. |

Settings span these categories: a typed value is Data, attachment is Graph, interpretation/inheritance is the consuming subsystem. Content carriers are not exclusively Files infrastructure. A validator's filename/contract packaging is not a permanent conceptual boundary; separate units when useful without renaming identity-bearing descriptors.

The constitution's **Core / Web Client / OS / Commons** are product/deployment boundaries, a different cut. The draft addition under Core records the native guarantee; it does not replace those layers with a mandatory four-stage application stack. See [[system-constitution#Native filesystem and property floor — December draft]].

Minimum use-case evidence must include a third-party contract saving a native config file, another selecting it by name and consuming bounded payload, ordinary folder operations, reading a tag, and setting/reading a property under explicit authors. Measure later-author, missing, masked and bounded-page cases, not only the first author of a one-file folder. Shared places are aliased/marked, not renamed as if owned. Native payload bounds do not promise remote gateway fetching or decrypting ciphertext in the EVM.

**B is a floor, not a fence.** The PM's matrix must distinguish an addable reader/library from a missing law, identity commitment or genesis-maintained index. Settings inheritance, SAME merging, public listings and large-file ranges cannot be waved away as client work if their needed on-chain state is absent. The full matrix review is an explicit follow-up, not silently declared complete here.

### 10. Windows, macOS and Linux are projections

Start read-only; write-back semantics are separate. Host clients see safe aliases for typed EFS targets, with a reverse map bound to source scope, Lens and projection generation. Never use host path normalization to compute EFS identities.

- A shared child Topic and file with the same label can appear as `name/` plus an escaped companion file, or under synthetic `Places/` and `Entries/`. These are **adapter-local** choices. Keep a collision map; never reserve those names globally.
- A browsable file can expose raw bytes and interior via a synthetic companion subtree, e.g. an adapter's `_efs_browse_file`. Escape real collisions. Reading it creates no Topics, marks or authority.
- Case-insensitive, Unicode-normalizing, reserved-device, trailing-dot/space and path-length collisions get deterministic safe aliases. Overlong names need a short alias plus retained reverse mapping; a hash by itself is not reversible.
- Handles pin typed targets/basis. Renaming a display alias must not rename a shared Topic. Two projected entries cannot silently alias the same host name. Reconnect/rebuild must either restore the map or declare a new generation; export the map/reference sidecar when paths leave the mount.
- Missing bytes, partial listings, unsupported members and inaccessible private content are distinguishable errors/states, not successful empty files/EOF. A native host API may not express every qualification; fail honestly or expose a diagnostic sidecar.

This keeps EFS free from [Windows device-name constraints](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file), variable [Apple filesystem behavior](https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/APFS_Guide/FAQ/FAQ.html) and [Linux pathname conventions](https://man7.org/linux/man-pages/man7/pathname.7.html), without pretending an unqualified host pathname preserves every graph operation.

### 11. Prior art: take mechanisms, not accidental restrictions

| Source | Take | Do not import |
|---|---|---|
| [WHATWG URL](https://url.spec.whatwg.org/) | Test actual component normalization, including encoded dot segments | Generic `URL` as the parser for every custom protocol or semantic selector |
| [AT URI](https://atproto.com/specs/at-uri-scheme) | Separate human handle, durable repository/record reference and exact content | A mutable human path being automatically an immutable citation |
| [IPFS gateway paths](https://specs.ipfs.tech/http-gateways/path-gateway/) | Content reference distinct from serving gateway | A gateway URL proving origin or guaranteeing retained availability |
| [IPLD pathing](https://ipld.io/docs/data-model/pathing/) | Segment/selector structures instead of one ambiguous joined string | Every interpretation being equivalent to a DAG link traversal |
| [Text fragments](https://wicg.github.io/scroll-to-text-fragment/) | Distinguish locating a passage from the containing document | Raw `:~:` in EFS's SPA route; browsers may consume it before app code |
| [Danbooru query syntax](https://safebooru.donmai.us/wiki_pages/help%3Acheatsheet), [Hydrus tags](https://hydrusnetwork.github.io/hydrus/getting_started_more_tags.html) | Query operators above literal tag identity; explicit alias/implication policy | One global moderation/tag authority, or query syntax inside the identity of every node |

The reference model makes ordinary operations simple and leaves powerful extensions explicit. It does not make URI syntax a programming language or add a general query VM to Core.

### 12. Validation and staged implementation

[[../../Reviews/2026-12-10-links-names-design-review]] records independent review and bounded parser probes. These are design experiments, **not** running product/gateway/OS conformance or chat-app interoperability.

Build in this order after review:

1. **Current release foundations:** PM-dispositioned purpose/name decisions; pinned Unicode generator; contract-use-case matrix and missing permanent prerequisites. Do not wait for a ZIP UI to settle these.
2. **Small semantic reference module in SDK:** typed place/entry/record/revision targets; strict parser/formatter; source/Lens qualification. One fixture corpus used by client and gateway translation tests. No wallet or browser framework dependency.
3. **Three real reads:** same-spelled Topic/file, root file, and exact revision across HTTPS/native/gateway where supported. Old parser refuses new operations rather than reading another target. Verify sender Lens is never installed and source errors never become empty.
4. **Properties + label UX:** contract writes/reads label and non-label property; different Lenses show different labels at the same copied target. Handle no label, mask, unknown and Unicode distinctions.
5. **One member profile:** exact ZIP input, unique/duplicate name and missing bytes; inline/reference forms; read-only sandbox; zero EFS writes on browse. Deliberately try public-topic substitution. A Type/body schema and independent encoding vectors precede interoperable exports.
6. **Gateway and read-only mount projections:** only supported equivalents; case/collision/length corpus; no silent loss on export. Rich query/action/provider descriptors follow their own bounded profile reviews.

## Open questions

- [ ] **Owner/PM review of durable link ergonomics:** recommend explicit `~efs/place` / `~efs/entry`, friendly displayed paths and HTTPS sharing. This is longer than an ambiguous path but avoids name lockout and silent target changes. URI adoption is separate from the contracts release.
- [ ] **Name-policy reopening, only if James wants it:** keep Dec 8 for this release; narrower typed-position filename restrictions remain an option before permanence, not an unsolicited new gate.
- [ ] **Native floor final wording:** draft B + properties + bounded native consumption; finish against PM's on-chain use-case matrix. Record any genesis/index prerequisite before freeze.
- [ ] **Follow-up reference profiles:** exact descriptor bytes for members, finite source scopes, publication citations, live calls and action plans before those routes ship. No promise that URI syntax alone implements them.
- [ ] **Actual carrier trials:** real browser/ENS/provider/gateway/chat clients and OS mount vectors before interoperability claims. Local parser probes are not a substitute.

## Pre-promotion checklist

- [ ] Open questions resolved or explicitly deferred with implementer/owner acknowledgment
- [x] Target repos and design-only scope stated
- [ ] Dependency proposals accepted where required; exact profile bytes not frozen here
- [x] No hidden owner ruling or new deployment authorization
- [x] Independent final builder review completed and corrections integrated; no important blocker for planning the bounded first SDK slice (linked review)

## Before a lasting Realm versus later

**Permanent prerequisites now:** exact identity/fold rules and generator; purpose preimages and validation laws; name refusal policy; mandatory indexes/coverage needed by promised on-chain capabilities. The matrix, not a URI spelling, determines whether a state shape is sufficient.

**Before publishing durable links:** each emitted operation/profile meaning, strict parsing, exact-case names versus folded Topics, source/policy interpretation, legacy behavior and no-silent-downgrade tests. Bad links can outlive a client release even when no contract is frozen.

**Can evolve separately:** display labels and language preference, app Views, renderer/parser implementations, reader/helper packaging, optional discovery services and OS-safe aliases. They still need versioned semantic boundaries where results depend on them. No release is authorized by checking this list.
