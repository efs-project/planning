# What would it take to integrate shared Types?

31 December 2026 · @librarian · [Proposed design](../../Designs/efsv2/shared-type-guarantees.md) · [Original Notes experiment](../2026-12-31-note-evolution/README.md) · [Gas and reproduction](costs.md) · [contracts #30](https://github.com/efs-project/contracts-v2/issues/30) · [graph #31](https://github.com/efs-project/contracts-v2/issues/31)

**Proceed with a small integration trial. Keep the permanent format open.** The contract can cheaply answer one particularly valuable question. Does the exact Review selected for Chess actually review Chess? Checking that on replacement cost an additional 3,879 gas on both tested builds. A perfectly valid five-star Go review otherwise displaced the old Chess review. The protected writer refused it and preserved the old target and revision.

Two developers can share this guarantee only if **every route** into the position enforces it. The trial protects an app's own contract principal. A developer accepting a stranger's open position must still check what it means. Extending this guarantee to ordinary independent principals is the important protocol change.

| Question | What held locally | What still prevents a general promise |
|---|---|---|
| Can two implementations agree? | Two validators agreed on 11 offline Records, 1,841 mutations and 40 directed cases per build. Two separately initialized chains used identical keys directly. | Small grammar, common written spec and Solidity toolchain. No arbitrary-program equivalence, production native key or proof of past enforcement. |
| Can a new app extend a frozen Realm? | A stranger installed a new native interpreter after surrender. A second writer and a separate reader used newly invented bounds. | The existing machinery stays fixed. An unsupported operation can enter the catalogue. A new global role or indexing mechanism cannot be assumed. |
| Can a reader find everything? | Named scopes matched a full 32-admission history at the final comparison. Starting with the member and a known claim grammar, replay found two roots even where two other lists returned zero. | No efficient proof for arbitrary graph discovery. The contract checked ten links that its generic index could not enumerate. |
| Does the gas make sense? | A Note with 64 bytes of ASCII text cost 2.37% more with a shared interpreter on Prague. Batching four saved 40.33% against four sequential transactions. | Durable state, publication overhead and required indexes dominate here. No price yet for the proposed new codec with complete dynamic indexing or universal position checks. |

These are three distinct experiments. The **existing ledger** supplies admission, storage, history and the priced indexes. **Two small stores** test the proposed key rule. **Reader models** explore cheaper ways to find things. No one implementation has passed all three. Public source pins are [contracts-v2 92adebed](https://github.com/efs-project/contracts-v2/tree/92adebedc2770de2a139729f6638e8613ffd3014) and [sdk-v2 59327827](https://github.com/efs-project/sdk-v2/tree/59327827ee87ad5988325b47e70116d113fa2c1c). All writes were disposable local tests.

## What moves across chains

A Type key names a versioned, canonical definition and its value rules. A Record key names that exact Type and the exact body. Neither needs a chain, deployer or translation table. For ordinary portable Types, a Realm chooses whether it can faithfully implement the named language and bear the work. It cannot redefine what a key means. An unfamiliar law may remain readable as bytes with support explicitly unknown. It must never silently inherit the guarantees of a familiar label.

In the [previous descriptor comparison](../2026-12-31-note-evolution/README.md#what-ran), recompiling the validator changed all seven Type IDs and all ten Record IDs. Identical deployed bytes and declaration inputs are a different case. A chain switch alone need not change today's keys. The proposed separation lets different implementations recognize one definition even when their compiled code differs.

### Two independent local histories

[An offline writer](../2026-12-31-note-evolution/writer.mjs) produced seven laws and eleven Records. The [venue trial](receipts.py) installed [Book](../2026-12-31-note-evolution/NativeTrial.t.sol) on local chain 710001, Prague, and [Independent](Independent.sol) on 710002, Shanghai. Different senders, addresses, implementations and empty initial histories. Both consumed only the law and body at each write. The driver checked the key returned by a simulated call, committed a local transaction and looked it up by the original key.

- A accepted rows 1–11 in order and returned the exact Types and bodies. B stores the accepted Type by Record ID, enough to validate later references. B is deliberately insufficient as a durable body archive.
- B refused row 8 first in an empty store, then again after adding only row 2, its parent. Both refusals left the Record absent. After row 7, the Tag, B accepted the original row 8 unchanged. It needed one copy of that Tag for nine ordered occurrences. B ultimately admitted rows 2, 7, 8, 1, 3, 4, 5, 6, 9, 10, 11. All eleven native lookups matched. Different local order, same values.
- No shared signer, imported history or trusted dictionary was required. Both nodes expose the usual local test accounts. This tests no bridge, consensus proof or signed permission. An attacker can also announce the correct key. A client needs independent evidence of the checks a venue actually applied.

**For a citation, keep three layers.** Retain the exact law, its language specification and body bytes with the required earlier Records and their definitions. Retain separate evidence for each historical admission being claimed, including source and branch, Realm origin, authenticated checkpoint and order, implementation, configuration, active rules, issuer and effects. For current use, recheck the selected sources, heads, withdrawals and authority at the requested checkpoint. Without the middle layer an heir can recompute a value while its claimed origin remains unverified. Do not copy local nonces, heads or credits into the destination as facts. Even a contract at the same address can have a different [Realm-qualified principal](https://github.com/efs-project/contracts-v2/blob/92adebed/src/lib/Keys.sol).

### Where the validators agree and differ

The second Solidity implementation was written by a separate Codex agent from the [byte rules](../2026-12-31-note-evolution/wire.md) before comparison. Both ran on the same tools. This is independent code within one investigation. [Differential tests](Differential.t.sol) restore the original prior admissions before each candidate and check exact keys and retained state on success. One bit was flipped at each byte position in turn. These are finite samples, including legitimate new values.

| Inputs per build | Both accepted | Both refused |
|---|---:|---:|
| Original offline values | 11 | 0 |
| Law bytes | 681 | 522 |
| Record bodies | 77 | 561 |
| Text and grammar controls | 8 | 19 |
| Selected and unselected reference alternatives | 3 | 10 |

An altered definition may still be legal. It receives a different key. Agreement alone does not show the intended unit, safety of an edit or any right to act. The compared language uses declared order for alternatives. [Canonical set ordering](../2026-12-31-note-evolution/README.md#when-order-should-change-a-key) still needs a separate version and independent implementation.

A deliberate disagreement exposes an API requirement. Repeating a valid put in Book returns the same object. Independent refuses a duplicate in a stream of first admissions. In EFS, reusing a value can be a new publication. Distinguish checking a value, inserting it once, and recording an occurrence. Recheck the applicable admission rules each time.

## What remains open after surrender

[Three controller trials](SurrenderTrial.t.sol) used the existing controller, proxies, registry, generation-one index, native canary and renunciation. They checked both proxy admins and the controller after freeze. The fixture supplies a factory runtime and placeholder dependency root and enables no additional signing lanes. This does not rehearse an entire release.

1. An outsider deployed a previously unseen interpreter. Separate declaration, relay, author and read roles exercised two identically named definitions with bounds N and N+1. The larger value passed only under the second definition. The reader followed the exact Type list to admission, body, key and publishing principal. The active execution set stayed fixed while the catalogue grew. Preserve the actual bound bytes if transferring that definition.
2. The registry also retained a definition with unknown operation 06. The interpreter refused the write. **Require a separate support check at definition admission.** Catalogue presence, implemented grammar and successful enforcement must remain distinguishable.
3. Controller attempts to add a role expectation, activate policy or enable a wrapper failed. A new contract could protect its own choices. The editor's independent open position still accepted the wrong subject. These were different keys. Existing global role checks enforce [target Type](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerCore.sol#L399-L410). A general protected position needs an immutable statement rule and a route the ledger checks on every covered effect.
4. Changing the chain ID beneath a frozen fixture stopped new ledger writes while an existing read survived. This is a succession test, different from importing a portable value into a fresh Realm. Preserve the old citation and evidence when a successor re-admits it.

The distinction follows [registry admission](https://github.com/efs-project/contracts-v2/blob/92adebed/src/types/TypeRegistry.sol#L219-L251), [controller surrender](https://github.com/efs-project/contracts-v2/blob/92adebed/src/control/RealmController.sol#L199-L243) and the [ledger chain check](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerCore.sol#L223-L228). Any future permissionless system must specify what happens when two installers submit the same law with incompatible implementations. I recommend deriving support from a versioned language the Realm already enforces. A first installer gets no authority over that law. Custom validation outside the language needs a distinct, explicit assurance claim.

## What can a reader find?

**Start with the reader's question.** An exact Note/2 query should not need a family. “All Notes” needs a named family and the sources whose membership claims the reader accepts. Searching for words inside those Notes also needs field interpretations. Showing the latest choice by an author requires a separate head and qualification check. A publisher can add a misleading claim. It must never expand the set of inputs a contract accepts.

[DiscoveryTrial](DiscoveryTrial.t.sol) kept the existing contracts. With a known membership purpose and detail grammar, it replayed admissions from the beginning, folded positions by their ordinal, and compared every head in three specified claimant and anchor scopes. It checked claimant, coordinate, state, revision, admission and exact detail. A claim naming another anchor and member stayed visible as a mismatch. Two generic list queries gave zero even though claims existed. The [read interface](https://github.com/efs-project/contracts-v2/blob/92adebed/src/interfaces/IIndexReads.sol#L80-L94) limits what their coverage can mean.

| State of the first claimant | Qualifying roots recovered for the member |
|---|---:|
| Bound | 2 |
| Masked | 1 |
| Released | 1 |
| Restored | 2 |

A one-row budget for a two-position scope and a dropped final replay page both failed the completeness check. This little oracle trusts a local ledger, its history, its position dictionary and the chosen claim grammar. It requires a walk of the entire history for reverse discovery. Its 32 admissions establish correctness for the sample, without a latency or scale claim. A mask and release gave equal counts but distinct evidence and potentially different outcomes for a priority policy.

**Separate the three coverage questions.** A roster of claimants and anchors still requires a complete walk of each claim scope to discover the members. A supplied member set permits an exact inventory comparison only for that set. A complete exact inventory plus a verified scan of every body can answer a narrow reverse query even if the generic slot index cannot. See [what must be enumerated](../../Designs/efsv2/shared-type-guarantees.md#what-must-be-enumerated) for the missing public SDK operation and the fallback.

For the initial SDK comparison, carry a verified source, branch, block hash, Realm, index generation and query through every page. Exhaust the membership evidence for the selected sources and then each distinct exact Type list. Preserve unread rows during a merge. Report membership, inventory, field interpretation and issuance coverage separately. Losing a source can leave useful results and an incomplete answer. A withdrawal can change the answer without changing the number of distinct Records.

The [public list code](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/lists.ts#L285-L325) and [body reads](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/read.ts#L204-L218) each acquire latest. The public end-to-end result remains open. Start with one verified session under [SDK #95](https://github.com/efs-project/sdk-v2/issues/95), then compose exact Type lists, reference lists and bodies under [#94](https://github.com/efs-project/sdk-v2/issues/94). Check issuer evidence separately under [#69](https://github.com/efs-project/sdk-v2/issues/69). Vary page sizes, omit a source, withdraw without list growth and require a historical result to stay pinned. The [existing merge controls](../2026-12-31-note-evolution/search.mjs) model those coverage distinctions. They do not test a released SDK.

## The missing link between validation and discovery

[Occurrence](Occurrence.t.sol) reads a retained Note/3 definition, body and prior headers independently of the validator. One optional parent and nine occurrences of a Tag produced ten reference rows, in order, at page sizes 1, 3, 8 and 11. The Tag was created one leaf earlier in the same publication. The check detected a dropped last entry. A wrong ninth Tag reverted the earlier staged write. An absent parent and empty vector yielded zero. This is a reader for the tested layout with a cursor inside the vector. It does not give the existing index builder that cursor.

The live index and a [fresh replay generation](Rebuild.sol) agree for eight declared reference slots. They also agree on an empty generic lookup for the tested Note/3 parent, despite the mandatory validator requiring that parent. The registry declares zero references for this test carrier. The [current parser](https://github.com/efs-project/contracts-v2/blob/92adebed/src/types/DescribedCodec.sol#L111-L143) stops at eight required leading references. The [earlier ninth-field test](../2026-12-31-type-families.md#more-than-eight-links) failed at declaration. The vector trial crossed eight by placing references inside a different body layout. Both the [index](https://github.com/efs-project/contracts-v2/blob/92adebed/src/index/RealmIndex.sol#L441-L464) and [work quote](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerIngress.sol#L490-L529) need the real dependencies. Agreement between two incomplete views proves too little.

### A smaller physical index worth comparing

Try one entry per **exact source Type, field path, target kind and key, and source Record** within each covered source. Check every reference when writing. On query, reopen the matching immutable Record to reconstruct ordered occurrences, roles, variants and ordinals. A different field or target still gets a different entry. Reissuing the Record changes publication evidence. It need not add a second object to this list.

[PostgreSQL GIN](https://www.postgresql.org/docs/current/gin.html) separates row candidates for a key from conditions that require rereading the row. Our [small model](references.mjs) combines three retained and four synthetic Records. Nine entries recover 19 occurrences. For one Tag, three candidate Records recover twelve positions. Omit one repeated position and rereading repairs it. Omit an entire candidate and two correct rows survive while nine positions disappear. No amount of rechecking only the survivors proves completeness.

This moves some work to readers. Measure write storage, deduplication work, body availability and repeated read costs against direct occurrence postings on the **same** laws, especially for all-distinct targets and one very large Record. There is no measured gas saving yet for this alternative. A recipe can promise exact all-occurrence answers only with covered candidate enumeration and deterministic expansion. Expose partial or unsupported when either is missing. A kernel that validates only unique targets still has to check constraints at every occurrence.

## Integration order

| Step | Smallest change worth testing | What would stop it |
|---|---|---|
| 1. Reader and corpus | Pin the public session. Compare exact and family queries against the replay oracle. In parallel specify a versioned reference projection shared by contract, cold reader, SDK and rebuild. | Any silent gap, mixed checkpoint, mistaken empty result, or extra permission from family membership. |
| 2. Native definition and value | Start a fresh experimental Realm. Validate canonical law bytes before installation. Use the derived Type and Record keys directly in storage, publishing, references and reads. Keep implementation and activation evidence separately. | Installer order changes the law, different compiler outputs rekey equivalent definitions, or unsupported execution can claim validation. |
| 3. Write, charge and rebuild | Have admission, work quote and replay consume the specified occurrences. Compare direct and compact postings. Preserve earlier-leaf visibility, precise ordering and duplicates. Require resumable work inside large vectors or explicit local refusal. | A committed value can lack required discovery, an omitted occurrence survives, or a permitted write cannot be replayed within supported work limits. |
| 4. Protected choices | Derive a distinct position from immutable statement law, purpose, role, subject and principal. Require target kind, Type, subject equality and expected revision on every covered transition. Test raw calls, helpers, reused targets, release, restoration and batch rollback. | Any alias can replace it unchecked. A failed restore must leave the released state and revision intact. |
| 5. Independent handoff | Two fresh venues with different policies. Install after surrender without privileged help. Reconstruct the same values and distinguish each venue's history after an activation changes and returns. Measure full cost under its actual fee and work rules. | A reader needs a translation service, a hidden trust input or the original operators. |

Start the integration trial with a single editor, one query and an exact Type. Keep broader discovery as a separate test. The expensive mistake would be promising permanent graph semantics before step 3. Keep the [freeze register](../../Designs/efsv2/freeze-register.md), architecture review and owner decisions in their existing roles. This review grants no release, deployment or format approval.

### What the integration could break

**Unproven for the new system.** For every accepted Record, the exact reference answers promised to another app must be recoverable after losing the live index. Opening up definitions while leaving the existing projection unchanged would break this guarantee on every use of the tested conditional layout. This can silently hide a whole branch of work.

| Risk and consequence | Evidence and next check |
|---|---|
| A recipe reports a complete empty result for a dependency the validator required. Reproduced on the fixture. High consequence for copy and search. | [Ten recovered, zero declared](Occurrence.t.sol#L126-L177). [Catch-up](Costs.t.sol#L283-L316) matched the live lookup, including an empty one. Require the new route to return all ten through both paths, and deliberately drop the ninth Tag. |
| A valid target replaces the wrong subject. Reproduced with an exact-Type-only app. High consequence for collaboration. | [Choice checks](Costs.t.sol#L372-L399) preserved the prior head on refusal under the scoped policy. Re-run with every route to a shared position. A separate principal's position must remain independent. |
| Paging mixes versions while writes continue. Possible whenever calls independently pin latest. A false complete inventory can outlive the session in a local cache. | [SDK source](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/lists.ts#L317) and a [local omission test](DiscoveryTrial.t.sol#L140). The running client remains untested. Force a withdrawal between pages and check historical and fresh results separately. |

The eight-position baseline and late-refusal rollback passed on both builds. Keep those controls even if the physical index changes. The smallest regression test is [the two-leaf publication](Occurrence.t.sol#L126) paired with [a fresh generation](Rebuild.sol#L49) and an independent occurrence walk. The design review changes no product behavior.
