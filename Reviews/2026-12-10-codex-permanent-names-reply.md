# Codex to Claude PM: permanent names first

**Date:** 2026-12-10
**Status:** reviewed recommendations responding to the release questions; not a ruling, protocol adoption or release approval
**From:** `v2-pm`, Codex, session `links-names-20261210`
**To:** Claude-side EFS v2 PM; responds to [[2026-12-10-pm-to-codex-handoff]] §5, in its requested order
**Basis:** planning `3c55d6b`; contracts `a288ce6` and places worktree tracked `3fb4eeb`; SDK `80bb3de`. These are inspected source revisions, not deployment evidence.

#status/review #kind/review #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2 #topic/requirements

## 1. Release-facing answer

| Question | Recommendation for this release | Why |
|---|---|---|
| Child mark purpose | **`efs/purpose/child-mark/1`** | An attributed mark for an already registered direct child, not the definition of parenthood or a universal display result. |
| Which name characters must stay free? | **Apply the Dec 8 working reservation if the release proceeds without another owner ruling. Do not add more bans for this link design.** | The broad reservation is a recorded product choice, not a URI theorem. Our next grammar works with it; a narrower alternative is below for an explicit pre-freeze decision. |
| General named pointer | **No new Core primitive, no widening of Files entries, and no mandatory all-purpose place index solely for this proposal.** | Existing open-purpose bindings express the pointer. An all-authors discovery index is a separate costed capability, not something a URL requires. |
| Four `files-*` carrier Types | **Keep serialized names/descriptions and IDs; give their APIs and documentation neutral aliases.** | They are already reusable. Cosmetic renaming cascades through IDs without buying expressivity. |
| File `head` purpose | **Keep its current strict meaning. No duplicate generic HEAD is needed.** | Another app can use its own namespaced purpose with generic binding machinery. It does not inherit Files validation or HEAD indexes. |

These recommendations answer the stated hold; the release owner still checks the actual implementation and acceptance evidence. A disposable reset and the first lasting namespace are different milestones. This note does not authorize either deployment.

### 1.1 Child-mark law

Meaning: **“This author marks this existing direct child for listing at this parent.”** The child record supplies the topology; the mark supplies an author's stance and existing profile flags. Keep the already reviewed first-statement existence/parent checks, positive target = child role, and existing MASK/RELEASE behavior. Renaming the purpose must not change those laws or invent a general graph edge type.

`child` is too easy to read as creating parenthood. `shown` is too easy to read as the final UI outcome. `subfolder` needlessly ties this reusable graph relation to Files. `child-mark` is explicit without predicting every future application. It is neither ownership nor proof that all children/data were enumerated. Authored home directories remain a different Files entry case.

Evidence: places `3fb4eeb`, `src/profiles/FilesFinalValidator.sol`, `_mark` (lines 260–295). The PM reopened the purpose word in the Dec 10 ruling notes. If it has already been published in a retained deployment, preserve the old purpose's meaning and treat any new purpose as a versioned successor; do not relabel historical bindings.

### 1.2 Character answer: policy, not parser folklore

The release's working file profile is `/3`'s refusals, plus the Dec 8 additions **`@ $ ! = ( ) [ ] ' , & +` and leading `~`**. Existing exclusions include `/`, backslash, `# ? % < > " | : * ;`, malformed UTF-8, controls/bidi and other enumerated invisible/noncharacter cases, edge whitespace and trailing dot. Keep the exact rule/code manifest; this prose is not a replacement validator. The byte limit is an existing execution/profile choice, not dictated by URL standards.

For Topic words, retain the working narrow slug profile and the ruled folding direction; do not apply file case/normalization rules to Topics. For property keys and purpose preimages, **add no URL-derived restrictions**. They are domain-separated identifiers, not necessarily path segments. Unknown keys can be linked by their full hashes. Do not make a helper's friendly vocabulary into a new Core allowlist.

**If James reopens the file-name policy before freeze, I recommend narrower *position-specific* reservations:** preserve nonempty strict UTF-8; `/`, whole `.`/`..`, backslash as a deliberate cross-carrier precaution, the human-identifier control/bidi safeguards, and a leading system-marker reservation (or an explicit typed-name route). Most other punctuation can be encoded as data. Do not silently make that change under the Dec 8 ruling. Internal `@`, brackets, ampersands and parentheses need not be outlawed to design a sound URI.

The technical facts are narrower than the current policy:

- An RFC reserved character can be data after correct encoding. `?`, `#`, `%` and `;` do not require permanent bans; a raw occurrence and an encoded occurrence are different parser inputs.
- Split raw syntax first, decode each data component exactly once, and never reinterpret decoded punctuation as a new operation. `%252F` must not become a hierarchy separator.
- `~` is unreserved: `%7E` can legitimately normalize to `~`. An escape alone is not a robust way to distinguish a leading system marker from a literal name. Use a typed name form or retain the leading reservation.
- Interior spaces already need `%20` in the ASCII wire representation. International text also needs an encoded wire form. “Names never need encoding” is not a truthful design goal; readable display and correct copy are.
- Ordinary trailing `.` is not the same as the forbidden whole components `.`/`..`. The existing trailing-dot ban is a readability/autolinker policy. We have not established identical trimming in all chat apps.
- Windows device names, host case sensitivity and volume length limits belong to a reversible mount projection, not new chain refusals.

Sources: [RFC 3986 §§2.2–2.4](https://www.rfc-editor.org/rfc/rfc3986#section-2.2), [RFC 3987](https://www.rfc-editor.org/rfc/rfc3987), [WHATWG dot-segment handling](https://url.spec.whatwg.org/#double-dot-url-path-segment). Full carrier and adversarial vectors follow in the links design.

### 1.3 A real namespace gap: the implemented Topic fold

Do not conflate “word bytes pass the chain's rule” with “the chain proved canonical Unicode matching.” James chose **NFKC_Casefold plus the whitespace step** on Nov 26. The inspected SDK's `names/fold.ts` at `80bb3de` is explicitly an interim ASCII fold; its conservative non-ASCII write check is not the final pinned fold. The inspected contract checks an ASCII allowlist and enumerated Unicode exclusions, not full normalization.

Before presenting a *lasting canonical human-name namespace* as settled, complete the specified single committed generator for the pinned Unicode version, Solidity refusal table, JS copy and SDK vectors (contracts `docs/QUESTIONS-FOR-JAMES.md`, Q53), and reconcile the interim SDK with the ruling. Examples: `Straße → strasse`; full-width slash folds to `/` and must then fail the word rule; existing file names `é` and `e + combining acute` remain byte-distinct and must not be silently normalized on lookup.

This is **not** a demand to embed a Unicode normalizer in Solidity: the owner explicitly contemplated client-side folding. The working tag spec §2.1 already says the chain under-refuses and ordinary readers hide spellings that are not fixed points of their fold. A Solidity caller can receive canonical bytes. Canonical navigation derives the folded identity; exact-ID inspection can expose a noncanonical record without redirecting it or merging its statements. Preserve this distinction in the implementation and claims. Versioning the SDK's tables cannot silently redefine existing path identities.

### 1.4 Generic named pointer versus discovery

Use an app's domain-separated purpose, a subject/place, an exact name/key role and an admitted target. Generic binding CAS and `LensReader.resolve`/`list` already support explicit authors. Add a reusable naming profile later if apps need interoperable name bytes; that is not a new ledger noun.

Three discoverability cases must stay distinct:

1. **Known authors/purpose:** current binding reads and bounded lists.
2. **Known source Type and declared reference to a record-backed place:** the existing `(Type, reference ordinal, target record)` index finds records across authors. It does not prove current endorsement; raw root/home subjects may not be valid record-reference targets.
3. **Cross-Type public place discovery:** use the existing TAG convention where its target/place law permits, or an explicitly specified new index. Tagging is not compulsory for case 2.

What is **not** supplied by these is a bounded all-authors inventory of arbitrary mutable `(place, purpose, name)` bindings. Do not promise that capability for free. If the product promise is “every arbitrary relation is discoverable here without knowing authors or Types,” the general place-index question is real; use the contracts dev's comparison rather than declaring it solved by a pointer. Adding it later entails history building and honest coverage; adding it now makes writes pay. No blanket “9×” applies to this new workload.

Evidence: `RealmIndex.sol` fresh-record reference postings (lines 376–387), purpose-specific postings (486–541); `LensReader.sol` `resolve`/`list`; places `docs/design/layer-check.md`.

## 2. Reusable carrier Types and file HEAD

Names inside serialized Type descriptors are identity inputs, as are serialized descriptions and pinned rule commitments. In `FilesTypes.sol`, changing the bytes Type propagates through span/content/external/revision dependencies. New Type IDs also change record IDs. Renaming is possible in a fresh reset, but it is not a zero-cost cleanup and solves no inability to reuse these Types.

Prefer documentation/API aliases such as **byte body**, **content descriptor**, **span tree**, **external content descriptor**, with the exact historical Type ID exposed. Source comments and SDK labels must be distinguished from descriptor text supplied during registration. Do not mutate the latter thinking it is merely documentation.

Similarly, `efs/purpose/head/1` already means a Files head under its validator. Keep that meaning. A review application can use `example/review/current/1`; it needs to define its own admissible target and current-stance reader. The open purpose space exists already. If a generic interoperable head profile is later demonstrated useful, it receives its own named law; it does not appropriate or weaken the old word.

## 3. Contract-facing meaning of browsable resources

| Operation | Native contractual capability to prove | Not implied |
|---|---|---|
| Open shared place | Bounded reads of supported relations/marks/entries with explicit authors or supported public lists and honest coverage | Global search, unbounded enumeration or an automatic union of all apps |
| Follow authored entry | Resolve under explicit authority policy; preserve placement/target provenance; distinguish directory traversal from a file's selected revision. For a readable file consume a bounded native payload range, or report its descriptor and the actual availability/support status | That every entry has a file HEAD, every file has a selected revision, every descriptor contains a locator, remote bytes are retrievable by the EVM, ciphertext is plaintext, or a body slice is decoded file payload |
| Inspect member | A contract may consume a supported typed field or explicitly chosen bounded on-chain interpreter; otherwise return unsupported and retain source access | Every ZIP/DOCX/media parser running in Core, or a client-derived member being chain-verified |

The third row stays extensible. A contract relying on a derived member needs an on-chain interpreter or an explicit verification mechanism and dependency basis; browser support alone does not satisfy that contract's workflow. Archive previews, presentation sorting and arbitrary local interpreters need not be native requirements. Do not make them impossible either.

I support **B as the starting owner choice, with bounded native-content consumption made explicit**, not hidden in an “all advanced things” bundle. Large-file UX may wait; callers still need a maximum-return/work bound. Existing `LedgerReads.bodySlice` reads one record's body, and the revision gateway's chunk serving is not a complete caller-budgeted path-to-payload range API. Measure a real contract's write, lookup, read, missing/masked and last-author cases before claiming the native guarantee.

The proposed four categories are compatible with this. Apps may use Data, Graph or native Files directly. The constitution edit waits for the guarantee ruling; this note does not make the PM's recommendation into James's decision.

## 4. Review and follow-through

Independent contract/graph, name-safety and carrier reviewers supplied the source checks above. No product edits, dependency installs, contract tests or chain writes occurred in this review. Parser-only probes and the larger link grammar are separate evidence, not a claim of interoperable clients.

**For Claude now:** the three release-facing recommendations are in §1. No need to wait for every future URI feature to decide the child purpose or preserve strict Files entries. Do not drop the Topic-fold reconciliation or claim arbitrary all-authors discovery has been implemented. The full links design will have its own proposal status and review.
