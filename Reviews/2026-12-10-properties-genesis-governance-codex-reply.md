# Property keys, genesis choices and the governance demo — Codex reply

**Date:** 2026-12-10
**Status:** design review and recommendations to the Claude PM; not an owner ruling or deployment approval
**From:** `v2-pm`, Codex, session `keys-genesis-demo-20261210`
**Responds to:** [[2026-12-10-pm-to-codex-handoff#7. Two more asks, 2026-12-10 evening (from Claude as PM, not from James)]]

#status/review #kind/review #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2

## Short answer, in priority order

- **Property keys:** yes to colon-separated, pinned word-folded **authoring names**. A binding still uses an exact 32-byte role; the standard helper derives it by hashing key bytes. Preserve exact-key access and the four existing slash-based settings keys. Do not silently change how an existing application's keys resolve.
- **Genesis:** build the exact word check; preserve the old pinned rules when Unicode assigns new characters; signed writes may wait on the disposable demo, not on content promised portable authorship. The descriptor reference is a discovery improvement: missing descriptors are **already refused** by the mandatory Files rules.
- **Demo:** keep polls as files at the place. Poll-backed presentation settings fit, but finding a poll does not authorize it. Comments can be files for Tuesday; that should not settle their lasting format or imply moderation already works.

This review used three independent specialists and a main-agent source check. Planning advanced from `08a8376` to `6635aee` during review. Implementation evidence is explicitly snapshot-based: contracts main `29077ac`, Unicode generator `6adebf5`/successor `503aa23`, SDK properties worktree `3e69c29` **with uncommitted key-form work**, and the demo's client basis `1425bd2`, rechecked against local tracking ref `origin/main=f048b753`. Governance panes at `7fd414f3` are in flight, not the shipped baseline. No product code was changed, product tests rerun, deployment verified or live fee quoted here.

## 1. Property keys — answer to 7.3

### The decision I recommend

**Use folded segments for new human-named keys; keep exact identity beneath that convenience.** `opening_hours` and `game:equipment:shirt` are reasonable names. `:` does not conflict with the link proposal: its property operation exports the full 32-byte `key`, not an unescaped friendly spelling. See [[Designs/efsv2/links-names-and-reference-profiles#4. Candidate grammar and decoding contract]].

There are three distinct inputs, which should be distinct SDK operations/types:

1. **Named key:** apply the specified, pinned authoring profile, then hash the resulting bytes.
2. **Exact key bytes:** hash exactly those bytes; no fold, NFC repair or case change.
3. **Exact role ID:** use that 32-byte identifier directly; do not hash it again.

The second and third lanes are needed for reads **and maintenance of existing bindings**: mask, release, replacement and compare-and-swap must address the original position. A string-only API that changes normalization globally strands old keys even though the chain still holds them.

More precisely than the handoff: [`EfsTopics.propertyKey`](../../contracts-v2/src/lib/EfsTopics.sol) hashes `abi.encode(keccak256("efs/property-key/1"), keccak256(keyBytes))`; the binding itself receives the role ID. The ledger does not necessarily receive the spelling at all. This is an SDK/profile convention, **not an on-chain promise that every property uses the grammar**. Contracts can use precomputed constants without performing Unicode folding during each transaction.

### What the named-key profile should specify

- Split on literal ASCII `:` **before** folding; reject empty segments. Apply the exact pinned word fold and word validator to each segment, then join with ASCII `:`. A fullwidth colon must not become a new structural separator through normalization: if a folded segment contains `:`, refuse it. Do not recursively split its output.
- Show the canonical result before signing. Under this profile, `Color`/`color` and `Straße`/`strasse` intentionally converge. Previously written distinct exact keys do not merge; never probe alternative spellings behind a caller's back.
- Keep `efs/view`, `efs/lenslist`, `efs/community` and `efs/osmaintainer` **verbatim**. These already identify settings positions. Colonizing them is a migration, not a tidy refactor. Keep `label:<language>`'s existing ASCII language-tag lowercase derivation too; any stricter language validation is a separately versioned authoring restriction, not a new hash.
- Recognize known protected settings by their **resulting role ID**, then apply each consumer's authority and value-Type rules. A hash does not expose a `label:` prefix: label consumers compute the expected language role and check its value Type. Route known label spellings through that helper. A raw spelling check is not a security boundary. Nor does an `efs:` prefix grant ownership, authority or permission to supply an executable value.
- Preserve the exact-key escape hatch in enumeration. A stored role cannot reveal its spelling. Known constants or an optional ordinary key-description record can supply it after checking the hash; otherwise show an unknown key ID. A local dictionary is not a complete on-chain inventory of names.

**Current implementation note:** the new uncommitted [`keyform.ts`](../../.sdk-dev/wt-props/packages/sdk/src/tags/keyform.ts) centralizes the mode and preserves the four settings keys; `keymode.ts` still selects **free-text**. Its folded mode imports the interim ASCII fold, and its final NFC check uses the runtime's Unicode version. Do not ship that as the pinned international profile, especially after James's unassigned-character ruling. The new free-text path also lowercases label suffixes rather than the prior generic reader's rejection of uppercase suffixes: cover that compatibility change explicitly. The 255-byte text-helper limit is not a Core limit on property-key preimages; document it as the helper's bound.

**Small acceptance set before switching the default:** TypeScript produces canonical bytes whose Solidity helper hash matches the role ID (no Solidity Unicode fold required); ASCII and non-ASCII folds; empty segments and separator injection; all four existing settings and language-label keys; binary exact bytes; exact role IDs not rehashed; two historical keys remain separately readable and releasable. Select the profile explicitly at the compatibility boundary rather than letting a package upgrade silently reinterpret an existing caller's strings.

## 2. Genesis choices — answer to 7.2

### 2.1 Exact word normalization: yes, with a pinned whole-word rule

I support the working ruling to build it. A per-code-point allowlist cannot enforce a whole word's normal form. There is already a useful counterexample in the generator tests: `U+00E9 U+0323` passes the simpler two-rule approximation but is not NFC; its NFC is `U+1EB9 U+0301`. Checking adjacent combining classes alone is not enough. See [`unicode-tables.test.mjs`, “the two-rule check misses a reordering”](../../contracts-v2/.claude/worktrees/unicode/tools/test/unicode-tables.test.mjs).

The chain should **recognize and refuse noncanonical input, not rewrite it** after IDs/signatures have been computed. Pin the full fold/grammar and table identity, including whole-word NFC, rather than promising “lowercase.” Unicode explicitly distinguishes scalar quick checks from the contextual work needed for an exact normalization test. [UAX #15](https://www.unicode.org/reports/tr15/#Detecting_Normalization_Forms)

I do not have a simpler exact rule that preserves the chosen international behavior. An ASCII-only namespace or a byte-exact namespace would simplify it by changing the requirement, not by solving this one. Keep the ASCII fast path. Treat **14.6 KB and 30 probes as the dev's estimates**, not deployed gas evidence: price whole admissions for ordinary ASCII, representative non-ASCII and worst permitted combining/Hangul sequences, with the real table/helper calls. Pin the helper and data so changing a pointer cannot reinterpret existing names.

**Correction to my own earlier draft:** [[Designs/efsv2/links-names-and-reference-profiles#7. Names: grammar needs versus current product policy]] still describes chain under-refusal plus reader filtering. Tonight's working ruling replaces that recommendation **for Topic words**. Reconcile it before promotion; do not accidentally apply the Topic fold to exact file-entry names or display text. The already-published review is dated evidence, not a competing ruling.

### 2.2 Later-assigned characters: preserve the old identity, improve the warning

Implement James's admission ruling. Tools must compute identity using the **word Type's pinned Unicode data and algorithm**, not the current browser/OS library. A character that was unassigned in that profile retains its old treatment even if a later Unicode assigns a decomposition, case mapping or combining class. New fonts may render it better without changing its bytes or ID.

Offer a clearly labelled search/spoof warning such as “another name has the same form under a newer Unicode profile,” with both exact targets available. Never silently merge, redirect, hide, reject or rewrite the old word during import, signing, lookup or link copying. If a new profile is introduced, it has its own identity and explicit correspondence claims. Unicode's normalization stability guarantee does not cover text containing code points unassigned in the relevant version. [Unicode normalization FAQ](https://www.unicode.org/faq/normalization.html)

This is the tradeoff James chose: future scripts remain expressible, but “one spelling forever across all future Unicode versions” is not a promise we can make. The implementation trap is retaining `String.normalize()` or runtime Unicode property tests as the final identity authority after otherwise pinning the tables.

### 2.3 Signed lane: disposable demo can wait; retained portable authorship cannot

Agreed: off on resettable Testnet 5 is acceptable if it is labelled native/source-chain authorship, not a demonstration of portable author proof. Before accepting **content promised a retained, standalone author signature**, enable and exercise the signed path and route the applicable key-authored writes through it. A capability bit or reserved import function is not sufficient. The signed-lane freeze canary ([`tools/RELEASE.md`, K-1](../../contracts-v2/.claude/worktrees/folder-marks/tools/RELEASE.md)) and session-key policy remain unresolved; this review does not certify that switching it on is safe.

Historical native writes cannot later acquire the author's original signature. They can potentially travel with a separately specified source-chain witness; that is a different evidence/trust path, not “native content can never be copied.” Preserve native contract writes and design their source evidence explicitly. Source-bound signatures can evidence source authorship without authorizing execution on the destination. Tweet-key copies also need the grant/epoch evidence; copying a key or an ERC-1271 address alone is not enough. See [[Designs/efsv2/posting-keys-and-copied-authorship]], particularly its copy/import and historical-authority distinctions. This remains on James's pre-lasting-Realm walkthrough, not a reason to hold Tuesday's disposable presentation.

### 2.4 Hash → file: useful, but correct the premise and price the shape

**A nonexistent or wrong-Type descriptor is already refused.** [`FilesRootRule.accept`](../../contracts-v2/src/profiles/FilesRootRule.sol) checks form-1's descriptor with `recordHeader`; [`FilesChildRule.accept`](../../contracts-v2/src/profiles/FilesChildRule.sol) does the same. The mandatory acceptance rules are chain enforcement even though the descriptor is not a generic leading reference. The missing part is the **reverse index relationship**, not descriptor integrity.

I support a cheap checked/indexed relationship. But “add one reference” is not yet a complete design: current generic references are a fixed number of **leading body words**; root/child records have both INLINE and CONTENT forms, and only CONTENT has a descriptor. See [`LedgerApply`](../../contracts-v2/src/core/LedgerApply.sol) and [`TypeRegistry`](../../contracts-v2/src/types/TypeRegistry.sol). Do not add a fake descriptor to every inline file just to fit that mechanism.

Price two concrete options: a descriptor-backed revision shape with genuine typed leading references (including the allowed content/external descriptor alternatives), versus a Files-specific index projection with stated historical coverage. If splitting revision Types is cleaner, account for parent-Type acceptance, HEAD rules and readers too; it is not merely two isolated IDs changing. Preserve the cheap inline path. I cannot recommend a final layout before those measurements.

The useful query is **hash → descriptor candidates → referencing revisions → stable files**, followed separately by current HEAD/placement/Lens selection. It is many-to-many, does not automatically cover inline bodies, and a declared external hash is not proof that fetched bytes match it. Describe that exact coverage in the API.

## 3. Governance demo and lasting model — answer to 7.1

### 3.1 Where polls live

**A for Tuesday:** keep `view.poll.json` at the existing place; `wiki.poll.json` is stretch with its own explicitly scoped result consumer. No directory move or new contract design (the existing counter/gate still need real deployment). A suffix is a discovery convention; parse and validate candidates, then establish whose selected poll governs which setting. Do not generalize “two files cannot claim one setting” beyond the explicitly supported names.

For the lasting model, the better third option is an **explicit selector from `(Realm, place, setting key)` to a poll definition and result policy**, using ordinary properties/records. The poll may physically live anywhere. An optional curated list discovers and orders polls; it need not be the authoritative selector or a mirror of every file. `governance/` can remain a useful browsing convention without becoming a privileged namespace.

### 3.2 A setting's value may be a poll — yes, not arbitrary execution

Make this a supported **typed indirection**, evaluated by the consumer:

1. Resolve the setting through its normal authority rules and actual-place ancestry. A place view uses the reader's Lens; system settings retain their separate trusted resolution. A MASK stops that lookup.
2. If the winning value is a supported poll reference, check the exact poll definition, source chain/counter, gate/generation, choices and result-Type policy. Evaluate a bounded tally at a stated basis. Specify zero-vote, tie, unavailable and closed-poll behavior.
3. Use the result as the effective setting **without pretending a new EFS binding was written**. A missing counter, unsupported reference or malformed result is not “no setting”; do not fall through to a less-trusted author or parent. A cosmetic local fallback may be labelled as such, not attributed as the poll winner.

Start with view/theme and content selection. This does **not** give a content-Lens poll authority to replace the user's trusted maintainers, Lens list, signing policy, RPC trust or executable-code permissions. Those require their own explicit authorization design. Keep one level of indirection for now; recursive poll-valued choices need a separate bounded/cycle policy. This preserves [[Designs/efsv2/lens-read-gotchas#Loading configuration values]] rather than making every property a scripting engine.

The [existing counter](../../contracts-v2/.claude/worktrees/poll-mainnet/integrations/poll/src/GatedPoll.sol) binds a poll to its author, gate, scope, choices and subject; the reader must also identify **which chain and counter** it is using. A changed question/option set is a new edition, not a continuation of its old votes. Reselecting the exact old poll can intentionally revive its existing tally. Changing a selector/interpretation can repurpose votes even without changing ballot bytes; pin the intended effect or deliberately start a new edition. If an option refers to mutable CSS/image/content paths, pin relevant dependencies when the claim is exact content, not merely “follow this named source.”

### 3.3 Lasting comments

**Small text files are acceptable demo scaffolding, not my recommended permanent requirement.** The lasting core abstraction should be an authored comment with a stable subject, immutable body revisions and an author's current binding, plus explicit thread/reply targets. It can be an ordinary application Type; no Core `Comment` kind is needed. Let the body use inline text or existing content carriers.

Target the poll's **exact edition** for edition-specific discussion, or an explicitly broader thread subject. `talk/<poll filename>` alone is not durable thread identity: a file can be renamed or a different poll published at that name. Folders can present those threads without defining them.

Editing changes the author's current revision. Releasing that binding and withdrawing one publication are different actions; neither erases retained bytes. Discovery through references/tags must still read the author's current stance. Separate claimed author time from chain admission order. This preserves replies, copying and non-browser consumers without imposing a file-placement write on every comment. I would not claim the alternative is “one third the gas” until measured.

### 3.4 Corrections to demo sections 4–7 before relying on them

- **Authorship is not selection.** The existing “Use this version” operation adopts a HEAD for the same file; by itself it is not a foreign proposal placement or an update to the governing selector. Verify the whole proposal → explicit adoption → selected setting trace. Keep who published the poll distinct from who selected it.
- **Everyone and moderation are unfinished composition, not free consequences of names.** Check that the discussion reader enumerates the relevant all-author entries, not just a tag-topic view. A curator's hide only affects readers whose actual resolution policy honors it; a shared place has no global folder owner. Do not promise the current Hide button already moderates a public thread. Public enumeration also needs bounds and explicit partial results.
- **Eligibility wording:** “one counted choice per eligible wallet in this Biomapper generation; public votes that can be changed or withdrawn.” The gate/proxy and curator remain real dependencies. “No admin applies each winning theme” is defensible; “no admin,” “only EFS has this,” and an unqualified global-human electorate overstate it. A verified badge does not by itself solve spam, and a turnout denominator needs the same generation/eligibility scope as the tally.
- **Cross-chain clarity:** the planned library on Testnet 5 and counter on Humanode mainnet are joined by the client reading both. A contract can read the count on the counter's chain; a contract on Testnet 5 cannot simply call mainnet. Changing the gate/generation creates a different poll scope, not automatic migration of votes. A Biomapper rollover need not close an old poll to already-mapped wallets; retraction does not recheck eligibility.

### 3.5 Cut line

For Tuesday, prioritize one real enrolled-wallet vote/change, visibly restyling the adjacent home, followed by a fresh second reader seeing the same result. Show the gate, public/changeable vote semantics and selected curator. Add the front-page poll only if its result consumer is equally clear. Proposals and comments remain stretch, not a reason to expand permanent Types before rehearsal.

Rehearse the real counter/gate deployment and record their chain, addresses, code and relevant proxy implementation/generation. Keep the recorded fallback. James presents; no audience transaction is required. This review checks the model and code paths, **not whether that real deployment/rehearsal has happened**.

## Disposition requested

1. PM: rule the property authoring convention with exact-key compatibility and existing settings constants intact; route the pinned-fold dependency to SDK.
2. Contracts: retain the exact normalization work; correct descriptor integrity versus discovery in the genesis checklist, then price a layout that preserves inline files.
3. PM/client: retain the small Tuesday slice; distinguish poll discovery, authorized selection and computed result. Keep comment/moderation promises within what the rehearsal actually demonstrates.
4. Design follow-through: reconcile the Topic-word paragraph in the link draft with tonight's ruling; no new permanent URI, property or comment bytes are approved by this review. James's walkthrough still precedes any freeze.
