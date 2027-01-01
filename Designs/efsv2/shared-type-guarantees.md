# What can two independent apps trust EFS to enforce?

**Status:** review
**Target repos:** planning, contracts, sdk
**Depends on:** [[type-versions-and-families]], [[programmable-type-acceptance]], [[freeze-register]]
**Supersedes:** —
**Reviewers:** —
**Last touched:** 2026-12-31 — @librarian

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #topic/efsv2 #topic/types

**Build from the [Type system specification](type-system.md) and [conformance packet](../../Reviews/2026-12-31-types-spec/README.md).** This page records the research, alternatives and earlier trials.

## Problem

One developer builds a game review app. Another builds a catalogue that recommends games. They want to share the same public data without trusting each other's code, running a joint server or giving either developer power over the other. What validation can the catalogue safely leave to EFS?

**A six-star review failed. A five-star review of Go filed under Chess succeeded.** The existing reader excluded it, but the writer had already replaced their valid Chess selection. Even requiring the exact Review Type allowed that replacement. In the same test environment, Files refused an analogous attempt to point one file at another file's revision. The previous selection survived. [Ten new contract tests and reproduction](../../Reviews/2026-12-31-type-guarantees/README.md)

## Proposal

**Keep immutable typed Records. Replace the definition format. Make shared write rules a first-class part of the design.** A developer should be able to give a second app a portable definition, the exact rules enforced by the Realm and a small list of operations the app can safely perform. Both can publish without a joint server. Either can extend the format without changing what existing consumers must accept.

| Need | Recommended unit | Where to start |
|---|---|---|
| Add a field in a future version | New exact Type, immutable old citations, explicit predecessor set | [Notes and two independent forks](#how-an-app-adds-a-field) |
| Find all the Notes, or only one edition | Attributed family, chosen sources, exact member inventory, separate search coverage | [Discovery](#finding-notes-from-a-word-an-edition-or-an-exact-id) |
| Rely on data from another writer | Mandatory contract checks on values, references and protected changes | [Write guarantees](#put-each-check-at-the-point-where-it-can-hold) |
| Let an older app use part of a newer edition | A checked operation with a specific result and an explicit source | [Edits and projections](#what-the-evm-should-guarantee-for-an-edit) |
| Recover the system after its original tools disappear | Retained rules, canonical bytes, exact evidence of enforcement and independent readers | [Portable identity](#keep-the-definition-portable-and-enforcement-local-to-the-evidence) |

**Evidence so far.** An offline writer, a separately written reader and two EVM builds agreed on seven law-based Type keys and eleven Record keys, including both branches of a merge. In a separate query model, a reader found all eight Records in a selected Note family yet could search only three. [Reproducible trials, results and limits](../../Reviews/2026-12-31-note-evolution/README.md)

**Integration recommendation.** [The four follow-up trials](../../Reviews/2026-12-31-type-integration/README.md) support a small engineering comparison. Two independent validators and two local chains used the same seven native Type keys and eleven Record keys directly. A previously unseen interpreter worked after simulated surrender. The real ledger priced a mandatory subject check for one app at 3,879 extra gas per replacement on both targets. The graph still has a gap. A mandatory rule checked ten links and generic discovery exposed none of them. Keep the format under review.

**Discovery and relationship follow-through.** The [integration addendum](../../Reviews/2026-12-31-type-discovery-and-relationships/README.md) specifies complete scoped discovery, inner occurrence continuations and activation continuity for protected statements. Independent readers recover sixteen ordered references from eleven exact Records on both EVM targets. A family walk and a separate raw graph comparison agree with origin replay for the tested scopes. A merge model preserves prefetched rows across family pages. Architect and SDK PM contributed acceptance cases. Start with session-bound exact-Type inventory and full bodies, then a bounded scope walk for family claims. The [sample shared rule](../../Reviews/2026-12-31-type-discovery-and-relationships/ledger.md) added 40,558 gas to a single replacement and 12,174 to an unrelated publication. Compare mandatory dispatch only for the relevant effects. Permanent encoding, activation continuity and authenticated remote coverage still need integration evidence.

**Review scope.** Architect and SDK PM reviewed the [initial proposal](https://github.com/efs-project/planning/blob/b42b2cc5dd4b694e96cd65cd94b317fc6b7fa677/Designs/efsv2/shared-type-guarantees.md) and supplied cases for the [next comparison](https://github.com/efs-project/planning/blob/73640cb2ec7aa281f495dfb374eddfbe280f1d25/Designs/efsv2/shared-type-guarantees.md). This revision proposes changes to the [December family design](type-versions-and-families.md) and the existing A3–A8 and E8 comparisons. Current testnet formats, data and URLs impose no compatibility requirement. No reset, migration, deployment, assignment or freeze follows. Once the first lasting edition exists, citations must retain their original interpretation.

### Which promises must work on day one?

| Before permanent data | Can improve later without reinterpreting those bytes |
|---|---|
| Exact portable definition and Record keys, reproducible body encoding, operator-independent installation rules, field and occurrence identities | Better authoring syntax, code generation, linting and display names |
| Contract enforcement across all direct and composed paths, explicit subject and position rules, historical activation and authority evidence | More useful protected operations under new, explicit laws |
| Durable membership claims, ordering, replayable edits and withdrawals, mandatory index obligations, a way to reconstruct both directions of a claim | Ranking, faster reverse indexes with explicit coverage, suggested mappings and broader catalogues |

Before first use, demonstrate the minimum complete path for the chosen product. A later index is only a safe option when the earlier evidence suffices to rebuild it and meet the product's current needs. The [freeze register](freeze-register.md) owns the actual gates.

### The first ten minutes for a developer

Illustrative source, with names resolved to exact definitions. This is not syntax accepted by today's SDK.

```text
type Review {
    thing    Ref<Record>
    stars    UInt in 1..5
}

statement CurrentReview {
    position  (author, subject, fixedRole)
    target    Ref<Review>
    require   target.thing == subject
    replace   expectedRevision
}
```

1. The first developer defines a review and uses it to review Chess. A generated writer takes the subject from the review itself. A second developer can produce the same keys before connecting a wallet. Neither has to ask the first developer for an account or a private schema.
2. The second developer imports the exact definitions and checks that the intended Realm enforces them. It asks for Alice's current review of Chess. It gets a checked value and the evidence for the answer, or a reason that a decision is unavailable.
3. A third developer submits raw actions, skips both clients, uses an existing Record, or attempts to replace a stale revision. For a protected statement the same obligations apply. The catalogue doesn't need to guess which front end was used.
4. The catalogue can recommend games based on Alice, Bob or both. EFS can ensure the score lies between one and five and belongs to Chess. It cannot guarantee that Alice played Chess, that the score was fair, or that ten different keys represent ten people.

**A developer should be able to inspect why an answer is dependable.** For example, “1–5 enforced by this Type. Subject matched by this statement rule. Current for Alice at this checkpoint. Reviewer chosen by your catalogue.” Show any step for which the evidence is missing. Never infer credible neutrality from a contract address alone.

### Put each check at the point where it can hold

| Question | Where to enforce it | What another app may reuse |
|---|---|---|
| Is the body canonical? Is the score 1–5? | Intrinsic Type checks on an exact definition and body | A checked immutable value under that rule |
| Does the reviewed object exist and have the required Type? | Ordered reference check at the action that uses it | Evidence of the prior admission. It may be earlier in the same successful publication. |
| Can this author act under this grant and policy? | Every publication or reuse, in the relevant activation and state | That occurrence's decision at that time |
| Does the target review concern this subject? | A protected statement checks each proposed binding, including replacement and restoration | The selected target matched the subject under the identified rule |
| Does the whole change satisfy its invariant? | The declared transaction or final check, before any effects commit | A successful atomic publication. Any refusal must leave the old state intact. |
| Which current statement wins? Who is trusted? | Read the relevant heads at one checkpoint. Apply the consumer's explicit policy. | A result scoped to those sources and that checkpoint |

Some rules concern earlier actions. Others can rely on the publication's final state. A Type must not get to refer to a future action by accident. A later failure rolls back every staged success. A mutable eligibility check at publication cannot prove eligibility today.

### A protected statement, alongside ordinary statements

**Today.** A [review rule](https://github.com/efs-project/contracts-v2/blob/92adebed/examples/Reviews.sol#L56-L71) enforces its body. [BIND has a separate path](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerCore.sol#L392-L410). A configured role can constrain the target Type. The [Files HEAD check](https://github.com/efs-project/contracts-v2/blob/92adebed/src/profiles/FilesFinalValidator.sol#L298-L319) also compares a value in the target to the subject. This stronger protection depends on the active profile. Registering a Type does not give its creator general control over bindings.

**First candidate.** Let anyone describe a small, immutable rule for a new kind of statement. Bind its identity to the purpose, allowed role, subject kind, target kind, exact Type or finite set, field checks, timing, revision and allowed transitions. For CurrentReview, the writer derives the subject from the target. The contract checks equality even if the caller supplies the subject directly. Derive a distinct position from the exact immutable statement rule. A changed rule gets a different position. A plain BIND that can overwrite the same slot would invalidate the guarantee. A compatible implementation could reuse the existing statement machinery if it can unambiguously dispatch and enforce the rule on every route. The exact encoding and cost are open.

- Bind, rebind and restore must check the target. Mask and release may carry no target. Define their authority, revision and effect explicitly. Check each governed effect even if a later effect replaces it, or limit the promise explicitly to terminal state.
- Keep the writer's expected revision and complete rule basis bound to the submitted action. Do not let an intervening change quietly strengthen, weaken or substitute its obligations.
- Where policy allows a person to change their own choice, they can still choose a different valid review or release it. A different principal cannot overwrite that choice merely by publishing the same Record. Duplicate publications do not establish distinct people or current support.
- Keep a way to make open statements where no shared guarantee is desired. A raw claim about Chess must never be able to occupy the protected position. After a standalone release, a refused restoration must preserve RELEASED and its revision. Resurrecting the previous review would undo a deliberate choice. Do not relabel historical open links as protected.
- Test first with a bounded equality check against a declared field. A general hook that can read or alter arbitrary state raises harder questions about work, ordering and replay. It should earn its place against concrete applications.

| Option | Strength | Cost or failure mode |
|---|---|---|
| Shared checked reader over existing open statements | Available as a pattern today. Makes a bad reference recognizable. | The wrong write can displace the last good choice. A reader cannot restore it by guessing. |
| One app contract acting for its own principal | All accepted choices for that principal can go through its own checks if it has exclusive control. | Does not constrain direct statements by others. Keep that scope explicit. |
| Protected statement under a public rule | Can preserve the prior good state for every covered writer. | Requires an enforceable position, all write paths, transition tests, predictable cost and replay. |

Start with the reader as the comparison control. **For protecting the previous choice, pursue the third option.** If today's machinery cannot isolate the position or enforce all its writers, say so before treating it as shared infrastructure. A checked reader is useful on its own.

### Keep the definition portable and enforcement local to the evidence

Keep one exact native Type key and the exact Record key derived from that Type and its canonical body. Use those same keys for publishing, referencing, storing and reading. A portable key is independently computable. The key alone proves neither acceptance nor a particular history.

| Commit in the new exact definition | Keep separate and verifiable where needed |
|---|---|
| Grammar and encoding versions, field identities, meanings, units, precision, presence and order | Source spelling, labels, translations of documentation, explanatory text and examples |
| Constraints, tagged alternatives, reference targets, occurrence positions and conditional dependencies | Query indexes, local costs, body-event delivery and search |
| Mandatory law or explicit absence, fixed parameters, execution semantics where intrinsic and required dependencies | Endorsements, registrant, actual implementation, configuration, authorizations and activation history |

The current [descriptor](https://github.com/efs-project/contracts-v2/blob/92adebed/src/types/DescribedCodec.sol#L68-L104) includes the declaring key, gas floor, event flag and implementation hashes. [The shape hashes the entire descriptor](https://github.com/efs-project/contracts-v2/blob/92adebed/src/lib/Keys.sol#L158-L184). Swapping only the outer rule hash leaves implementation dependence inside. [The probe](../../Reviews/2026-12-31-type-guarantees/README.md#other-controls-behind-the-draft) changed each of 13 fixture keys by flipping the event flag alone. Version the definition bytes themselves. A rule that can observe execution costs still needs a pinned execution profile.

The Type author can require arbitrary developer validation before acceptance, including checks beyond a declarative grammar. Require those checks across every route granting the same status, with explicit dependencies, refusal modes and atomic rollback. Ordinary reads should need no application callback. For a reservation, the interval can be a portable value. Whether it overlapped a booking when accepted depends on the state of that particular calendar. A copy elsewhere cannot reserve the seat again.

I would retain the [December draft](type-versions-and-families.md)'s single exact ID, detached views and index profiles. Adjust R3. A precise portable grammar can have multiple checked implementations. Where a program is the only complete law, commit to that program and its execution requirements. A changed program in that mode is a new exact Type. Arbitrary implementations do not become equivalent by claiming the same rule name or passing a handful of examples.

**Developers need a rule they can verify and nobody can quietly change on their behalf.** Publish the rule, every required dependency and the independent verification procedure. No first registrar should be able to choose a permissive executor, seize the namespace or add mandatory cost to everyone else's writes. Allow the same definitions before and after a simulated surrender of upgrades. Retain the authority actually able to change local behavior, how it can do so and when changes took effect. A reader can decline an unfamiliar activation without losing the ability to identify the Record. Never upgrade an earlier receipt to a stronger promise after the fact.

#### A common contract for ordinary Types

**First choice for the next prototype.** Provide a shared deterministic interpreter for a small, versioned language. Two developers declaring ordinary Types should not each need to write, deploy and maintain a Solidity validator. Accept an unfamiliar definition only through an interpreter whose semantics are already supported at that venue. Anyone can supply the exact bytes. Nobody gets to choose the rule implementation for a shared key by arriving first.

| Stage | Required outcome in the proposed system |
|---|---|
| Define offline | A versioned, self-delimiting canonical definition. Specify text, byte order, integer and length rules, field identities, values, presence, iteration order, choices, references, constraints and any external inputs. Domain-separate Type and Record keys. Hash the complete normative bytes. Use exact raw keys throughout the graph. |
| Admit a definition | Validate its grammar, reference forms, dependency declarations, closure and work requirements. Reject unknown mandatory features and ambiguous encodings. Retain the complete definition and all required dependencies. A commitment alone cannot recover missing bytes. Installation must be idempotent. Reject a different implementation or cost profile smuggled in under an existing activation. |
| Check a publication | Derive the keys inside the contract. Decode once under the exact law. Produce the ordered occurrences consumed by validation and by the required indexes. Run intrinsic constraints, prior-dependency checks, per-action policy and protected transitions at their declared points. Validate terminal conditions before commit. Every entry point, including reuse of existing bytes, must satisfy the applicable rules. |
| Commit | Store the same native keys. Make the checked action, ordered effects, applicable implementation and configuration recoverable. Preserve all state on refusal, including nonce, revision and list entries. A positive inclusion and proof of a complete inventory are different results. |
| Extend | Anyone may add a definition using existing operations after upgrades are surrendered. A new primitive requires an explicitly supported new language version or an exact program under an already supported execution profile. An old Realm can decline unsupported writes while readers retain the bytes and exact citation. |

For simple constraints prefer canonical parsing, ranges, closed alternatives, presence, exact references, equality, preserving selected fields and declared ordered state transitions. No hidden effectful calls while deriving immutable meaning. A reusable operation that depends on state lists its reads, writes, authorization, ordering, revert conditions, work bound and replay inputs. For example, a booking must atomically check and reserve capacity. A read-only predicate that observes a free seat cannot do that alone. Compare with [programmable acceptance](programmable-type-acceptance.md). Keep a program-defined Type available when this small language would force a developer to weaken a guarantee.

**What a second app should be able to verify.** A contract can pin one immutable shared reader or call the enforcing venue directly. Its checks should amount to the operation, exact Type or transition law, permitted deployment and activation, required subject and current authority. It must reject unknown mandatory dependencies or an unsupported activation. If the application relies on a current selection, the same transaction checks that selection. A generated client can explain each rejection in advance, but its prediction confers no privilege. If code is replaced, replay old admissions with the old inputs and retain when the new one became effective. A registration event emitted by an arbitrary contract cannot establish any of this.

**Who chooses the extra work?** Keep the [creator's choice of index fields and modes](owner-rulings.md) in a separately identified, bounded profile. The proposed unit of local admission is an exact definition with its declared profile and rule activation. All writers using that admission pay for the same mandatory lists. A signed action commits the active profile. No generic call or alternate route can publish under that admission while skipping its indexes. Every admission still contributes to the baseline exact lists. A later sponsored index must report its actual coverage.

Two creators can independently derive the same Type and choose different lists. The Type key cannot decide between their proposals. For the first comparison use one admitted write profile per Type at a time in a Realm. The installer supplies proof of the profile selected under the Realm's published rules. Registration alone grants no power to pick it. A later proposal cannot silently change the obligations on existing writers. Compare a deterministic baseline for conflicting declarations with explicit admission by a precommitted policy. If neither works without a privileged first registrant, the design needs revision. This choice is open.

Keep institutional endorsement distinct. Prefer a separate attributed endorsement to a stamp in every definition. If the issuer genuinely changes a value's meaning, require a stable principal or signed statement in the appropriate law and preserve its authority history. Never make the current signing key the permanent concept.

**Why test a new carrier.** After recompilation across Prague and Shanghai, the [existing carrier experiment](../../Reviews/2026-12-31-note-evolution/README.md) changed all seven Type IDs. Runtime and construction hashes changed. That changed keys inside later definitions and Record bodies. Fixing only the outermost hash leaves that dependency in place. The law-only trials kept exact native keys through the entire graph. Both targets used the same Solidity source. The independent reader supports the tested grammar. Safety still depends on establishing that each concrete interpreter, including its configuration, implements the law. A matching key is insufficient.

### Make the Type sufficient to recover the graph

Begin with integers of fixed width and signedness, booleans, fixed and variable bytes, specified UTF-8 profiles, enumerations, records, tagged choices, explicit optionals, ordered lists, references and bounded constraints. Generate a canonical encoder, decoder, reference extractor, validation plan, refusal examples and explanation from one definition. Keep field identifiers stable when the meaning stays stable. A new concept with the same representation can carry a distinct concept declaration, like two different kinds of account number. Simply renaming an alias need not change the Type.

```text
type FileEdit {
    parent   Ref<FileRoot | Self>
    file     SubjectId
    payload  choice {
        0 inline(Bytes)
        1 content(Ref<Content | External>)
    }
    require parent.file == file
}
```

The [current descriptor](https://github.com/efs-project/contracts-v2/blob/92adebed/src/profiles/FilesTypes.sol#L161-L169) exposes the parent as ANY. The [native rule](https://github.com/efs-project/contracts-v2/blob/92adebed/src/profiles/FilesChildRule.sol#L46-L77) knows that the last 32 bytes can be inline data or a required reference. The [generic reader](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/read.ts#L248-L265) sees the declared prefix. Make conditional relationships legible in the next definition language.

- `Bytes32` is data. `Id<T>` cites a target that might be missing. `Ref<T>` requires an earlier admitted Record meeting the exact rule. Keep a reference to a Type definition distinct from a reference to its instances.
- Reconstruct each occurrence with its field, role, variant, ordinal, target kind and key. Preserve duplicates, absence and empty lists. Separate a discovered dependency from evidence it was checked and from whether an index covers it.
- For recursion use Self and finite alternatives. A path can start with Word, then refer to Word or an earlier Path. A mandatory Self alone cannot start an empty ledger. Compare explicit member numbers in a shared group for mutually recursive definitions before widening the grammar. Never silently substitute ANY.
- Drop eight leading references as a language limit. Check count, occurrence ordinal and byte offset together. Widening just the count can leave a late occurrence unreachable. Measure per-write and per-publication budgets across codec, ledger, index and replay. Require the same identity and logical order with nine references, repeated targets and different local page sizes. Separate semantic limits from venue capacity. Page large collections. Let Type creators specify bounded indexes, enforce the admitted obligations for every writer and report later indexes' actual coverage.

#### What must agree even if we change the physical index

The reference projection is part of the law. Define its output for each exact Record as a sequence of field paths, roles, selected variants, ordinals, target kinds and target keys in value order. Specify the boundary for required prior admission, including an earlier leaf in the same publication. The ledger must check each obligation. Its work budget must include the actual path taken. A reader with the law and body must recover the same sequence independently. Require the live index and a cold rebuild to reproduce every answer their recipe promises.

[The occurrence trial](../../Reviews/2026-12-31-type-integration/README.md#the-missing-link-between-validation-and-discovery) makes this test concrete. Last-tag failure must roll back the earlier staged Tag. Ten valid occurrences must survive page sizes 1, 3, 8 and 11. Resume within a vector when whole-record replay is too large, or decline unsupported work before admission. Support cannot be inferred from a zero count for a different recipe.

Compare one stored entry per occurrence with one entry per matching source Record for each exact Type, field and target. In the second design, re-read each candidate's immutable body for all ordered positions. Require independent evidence for coverage of the source list. The [model](../../Reviews/2026-12-31-type-integration/references.mjs) recovered 19 occurrences from nine entries. Removing one whole candidate concealed nine positions while every surviving candidate verified. Test the cost of both strategies on identical workloads before choosing one.

### Keep versions useful without changing the meaning of old data

Each revision gets its own exact Type. A family groups attributed claims through chosen sources. A reader can search Note/1, Note/2 with optional class and Note/3 with required tags together. A contract requiring Note/2 keeps refusing the others. A new revision can explicitly allow a fixed list of predecessors and Self. Never use live family membership to expand what a contract accepts.

**Tighten T7–T8.** Copying intact, extracting a field, interpreting it, editing it and acting on it need different checks. In [the bulletin trial](../../Reviews/2026-12-31-type-guarantees/card.md), a historical search found “Bridge open” twice. One headline must say “Bridge closed”. Require an exact consumer-approved mapping for the operation, including all fields that change its meaning, evidence of the source, defaults and losses. Refuse an unsupported edit. Keeping an unfamiliar translation unchanged can contradict new text. Preserve the original Record and represent a correction or translation independently where it does not change the definition.

### How an app adds a field

Imagine three apps sharing Notes. A plain editor writes text. A field guide adds a class and tags. A reading list collects excerpts. Anyone can add an edition. The plain editor can keep reading its old editions. The field guide can enforce a stronger promise about its edits. The reading list can verify an excerpt without trusting the guide.

| What the developer wants | What to create | Effect on existing data |
|---|---|---|
| Better name, documentation, translation of a label or search alias | Attributed catalogue entry | Same exact Type and Records |
| Add a comment, rating, independent translation or other separately authored fact | Its own Type with a checked reference to the existing Record | Original remains readable and separately attributable |
| Class and tags must travel with this exact edition and validate atomically | New exact Note Type | No rewrite. The two editions can coexist. |
| Constrain how the shared selection changes | A statement law and an explicit position using it | Free-standing valid Records cannot overwrite a protected choice |
| Let an earlier app use a narrow result from a new edition | An operation-specific checked projection from the exact source | Preserve both the source citation and the evidence of what was selected or left out |

**Use composition by default for independent facts.** A tag applied by a reader can change without changing the Note. Tags that are part of what an author signed into a particular edition belong in that edition. This distinction prevents both endless forks for every optional annotation and accidental detachment of essential information.

Here is the proposed developer experience. These are illustrative definitions. The [lab grammar](../../Reviews/2026-12-31-note-evolution/wire.md) is much smaller than a production language.

```text
Note/1       text: Text
Note/2a      text: Text, class: Optional<Text>
Note/2b      text: Text, delay: Seconds(0..60)
Note/3       text: Text, class: Optional<Text>,
             previous: Optional<Ref<Note/1 | Note/2a | Self>>,
             tags: List<Ref<Tag>>
Note/merge   text: Text, class: Optional<Text>,
             previous: Optional<Ref<Note/2a | Note/2b | Note/3 | Self>>,
             tags: List<Ref<Tag>>, delay: Seconds(0..60)
```

Each symbol resolves to exact retained bytes before use. Both forks can call themselves “Note/2”. The merger can declare two schema parents but a particular example above has at most one previous **Record**. A true multi-parent Record requires a different field. Reading an old edition, writing a new one, citing history and choosing the current edition are four independent operations.

1. **Define.** Author the new fields and law. Compile to one canonical definition, verify it without a registrar and derive its native Type key. Generate encoders, the required-reference plan, EVM checks, query metadata and examples from that definition. Editing a display alias cannot change the key. An optional field changes the exact Type even on a Record that omits it.
2. **Compare.** The authoring tool should show obligations added, removed or narrowed, by operation. For 2a → 3, text and class can still be extracted under an approved mapping. A writer must now supply the tags field. An explicit empty list is a choice. Preserve whether it came from the user, a conversion or a declared default.
3. **Publish.** The contract checks every value and occurrence, including direct calls. A user who needs guaranteed referential integrity writes a `Ref` with exact allowed targets. The optional parent can be explicitly absent. A present wrong parent fails. One new Tag followed by a Note in a single atomic publication works. Reversing those actions fails. The check cannot infer a parent from the most recent or most popular Note.
4. **Announce.** Publish an attributed membership claim, branch history and any proposed mappings. Others can endorse the same exact ID or publish alternatives. The definition remains usable without an announcement. There is no name reservation or first registrant privilege.
5. **Adopt.** A writer, user or contract selects an exact permitted destination and operation. No catalogue update can opt it into a different write law. Where an old version should no longer be written in one Realm, explicitly change admission policy there. Keep historical bytes, rules, status and citations readable.

#### Field continuity and migration

Give each field a stable identity and a precise meaning including units, cardinality, presence, encoding and treatment of unknown values. Distinguish field identity from wire order. A compact ordinal belongs to one definition. A practical default is to carry forward the original field identity when extending a known definition and introduce a fresh identity for a new concept. Avoid referring to the enclosing Type's future hash. Use a local declaration in the defining edition, and cite that completed definition and slot from subsequent ones. A later revision must never silently recycle a retired identity.

The contract can check declarations and exact references. A shared field name still cannot settle semantics. Two independent additions at slot 2 can mean class and delay. The merge places delay at slot 5. A fork that reuses the delay encoding for minutes has a different meaning even at zero. Reject an unsupported union, or require an explicit conversion with rounding, overflow and loss rules. The [trial](../../Reviews/2026-12-31-note-evolution/README.md) deliberately gives omitted class, zero seconds and zero minutes identical bodies. Their keys differ.

**Decide which order has meaning.** A rule accepting a reference to any one of three exact Types is a set when all alternatives have equal standing. Resolve names first. Reject duplicate members. Specify one canonical order for encoding, such as a distinct Self marker first and then ascending raw Type keys. Have the contract reject noncanonical definition bytes before granting that status. Writers should canonicalize source declarations before hashing or signing. A reader must never silently reorder bytes already bound by a citation.

In the [alternative-order experiment](../../Reviews/2026-12-31-note-evolution/README.md#when-order-should-change-a-key), listing the same alternatives in a different order gave two different keys to the same membership test. Independent producers converged under a small revised convention. This convention applies only to unordered alternatives. Preserve repeated references, ordered tags, tuple positions, explicit choice discriminants and priority or fallback order exactly. An ordered check is a different operation. There is no attempt to identify arbitrary programs that happen to agree.

**Test each source directly.** Suppose 1 lacks language, 2 adds it with a read default of `und` and 3 requires it without a default. A reader for 2 can display 1. A reader for 3 can read a 2 that stored language. Neither fact supplies the missing value for 1. Do not turn a default into testimony from the author. Record source, destination, exact transform, operation, chosen inputs, inferred values and losses. A transformed Record has its own ID. Require an explicit act to adopt it. Re-running the conversion never changes an old citation.

### Finding Notes from a word, an edition or an exact ID

**Offer three entry points.** Searching “Notes” shows candidate families and their sources. Opening a family offers **All versions** and an exact edition filter. An exact citation bypasses the catalogue. Opening an unfamiliar Record offers other families that explicitly include its exact Type, with the coverage of that search. Users may include more catalogues or inspect unendorsed claims separately. A copied name, the largest version label and a long list of claims confer no standing.

Proposed minimum, revising [T2–T6](type-versions-and-families.md#5-versions-and-families):

- **Name → candidates.** Resolve labels and aliases in chosen, named directories at a checkpoint. Begin with exact label matches under a declared language and matching policy. Search ranking and fuzzy matching are replaceable aids. Show the root, scope and source before grouping. Two communities can call themselves Notes and use the exact same root. An unavailable directory leaves name discovery incomplete. Users can always supply a direct anchor.
- **Anchor → editions.** Allow the exact root Type as a simple shared family. If independent lineages need distinct addresses, use a small immutable family Record naming the root Type and an explicit public scope identifier. Its Record key is the anchor. Keep names and endorsements outside it. The anchor explicitly includes its root. Neither an anchor nor its creator grants write authority. Changing who endorses a member never changes a Type ID.
- **Each member is a direct claim.** At a purpose reserved for family claims, use anchor as subject, exact member Type key as role and a typed detail Record as target. Compare the detail's anchor and member to the position on every protected bind and restore. Require evidence of the named definitions. Keep branch parents, version label, direction of compatibility claims and lifecycle separate from membership. Do not follow parent links automatically to import members or permissions. On open positions verify the join at read time and disclose mismatches. A current, verifiable mismatch excludes the claim. Missing evidence makes the claim unresolved.
- **Member → candidates.** Query a reverse listing of those same checked claims, or reconstruct it from retained evidence for the specified sources. Storing an ID as a role creates no generic backlink. With just a member ID and no covered reverse route, return “other families unknown”. Scanning only catalogues named Notes missed a third family named Journal in the trial. Do not build an independent assertion in each direction that can drift.
- **Combine sources explicitly.** Default comparison uses the union of positive, checked memberships across the chosen sources. Retain every claimant. A mask denies that source's contribution. A release withdraws it. Neither cancels another source. Keep both distinguishable from UNSET, a missing response and historical membership. An ordered FIRST policy, where selected, stops at the first mask or binding. Never silently switch to union. A detail mismatch cannot turn a positive answer into authority. A missing detail leaves an unresolved row.
- **Historical scope.** All versions at H means all directly included editions under this policy at H, including those marked retired. Retirement can stop recommendations for new writes while preserving discoverability. Offer a separately labelled historical search through H for previously claimed members, even after release. This requires claim history, not just today's heads. Historical extraction, present support and new-write eligibility are separate.

A Type family identifies definitions. **It cannot identify which community a Record was meant for.** Two families sharing a Type will both find its Records in a Type search. “Field guide contributions” needs separate evidence of inclusion or adoption by that guide. Similarly, a keyword match inside text does not establish that a Note belongs to the family.

#### What must be enumerated

**Known members.** With a supplied list of exact Type IDs, the SDK can compare inventories for those IDs. Even perfect point reads of every named head leave open the possibility of another member. Label this result “selected editions” unless the member set itself has completeness evidence.

**Known claimants and family anchors.** To offer “all versions from these sources”, give each selected claimant and anchor a bounded walk of its entire membership scope at H. Verify coverage from origin through H, follow every ordinal to its position and current head, and qualify the exact detail of each bound target. Keep masked and released rows distinguishable. Join all pages at H. A missing page leaves membership incomplete even with complete lists for every known Type. Test a restoration of the identical target at a later revision, then withhold the last page of its history. The old target alone cannot establish the new revision.

The [contract comparison](../../Reviews/2026-12-31-type-integration/DiscoveryTrial.t.sol#L40-L81) uses this scope walk. The public [Records API](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/index.ts#L13-L36) still needs a generic session-bound operation for it. Adapt the bounded checks used by [removed Files](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/files/removed.ts#L310-L335) and [tag synonyms](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/tags/synonyms.ts#L244-L309). Keep this requirement separate from pinning exact lists and bodies.

**Reverse lookup within a known edition.** A complete Note/3 inventory can coexist with zero declared slots for ten contract-checked links. A reader can answer “which Note/3 Records reference this Tag?” by enumerating every exact Note/3 Record at H, verifying all bodies and applying the exact reference extractor with its required inputs. A missing body or unsupported definition leaves this query incomplete. The [full-scan control](../../Reviews/2026-12-31-type-integration/references.mjs) can detect a missing source where rechecking only the index results cannot. This proves nothing about other Types, purposes or Realms.

#### How a complete page is established

For one Realm and authenticated checkpoint H, begin with distinct immutable Records, newest first by first admission. Keep exact Type, Record key, admission location and all membership reasons. A second author issuing the same bytes adds a publication. The inventory row stays unique. A separate query can ask for issuances, active support or adopted Notes grouped by explicit subject and choice. Equal text never collapses editions.

1. Pin the source, branch, H, directory versions, family anchor, selected principals, rule for combining them, membership evidence including head revisions and admissions, exact member set, index generations, query, mappings and ordering. Finish every required membership page from its origin. If the user started with an exact ID, skip the membership step.
2. Check installation, slot semantics, indexing recipe and coverage for each distinct Type before treating an empty list as evidence. Keep installed-empty, known uninstalled, unreadable, unsupported and behind H distinct. Fetch one sorted stream per exact member. Verify each returned Record and its joins. A list without gap-free evidence can supply candidates. It cannot establish absence.
3. Merge the leading eligible row from every stream in order. A continuation saves consumed positions or unused lookahead in each stream. Tying only the downstream next-page tokens together can skip rows. Keep continuations local or protect and revalidate them. If an unseen row could outrank the next, withhold the ordered page or label it provisional with a retry point. Refreshing to another checkpoint starts another walk.
4. Return coverage separately for **catalogues and members**, **exact inventories**, **field or predicate evaluation**, and, only if asked, **current choices or issuance evidence**. Include unresolved scopes and a continuation. An exhaustive negative requires complete coverage for every applicable dimension. Missing fast indexes can be replaced by a verified scan within budget. An unsupported meaning cannot.
5. Never confuse exhaustion of a page with exhaustion of a query. A bounded first implementation can accept an explicit, small source list. Broader, unrostered discovery remains a separate test for [#31](https://github.com/efs-project/contracts-v2/issues/31). Use verified exact reads at the same checkpoint until a public SDK session covers every list and join. The pinned [list reader](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/lists.ts#L306-L318) repins latest. Its [cursor](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/lists.ts#L541-L551) alone cannot carry this proof. Compare [#94](https://github.com/efs-project/sdk-v2/issues/94) with [#95](https://github.com/efs-project/sdk-v2/issues/95).

**What the user sees in the example.** “Field Notes · all versions · 8 Records in 5 editions from A and B.” Selecting the class-bearing Note/2 returns two. An older text mapping reports “3 matches for Chicago · 5 Records could not be searched”. All five mappings find four matches. An unfamiliar edition still appears in browse with its exact citation. An ordinary editor must never silently save an older, lossy version over it.

On a small [real ledger fixture](../../Reviews/2026-12-31-type-integration/README.md#what-can-a-reader-find), current heads over named scopes agreed with a replay of all admissions. A mask and a release gave the same number of matching families but different states. A reader knowing the purpose and detail grammar could also start with a member and recover two roots by replay. This is the comparison standard for a faster index. Broad discovery from a bare key and a verified public SDK walk remain open.

### What the EVM should guarantee for an edit

**A valid new value is only half of a valid change.** Reserve an immutable statement rule for a named operation when data must be preserved. A text-correction policy can require the following checks. Other actions such as reclassification or changing tags need their own explicit permission and constraints.

| Operation in the trial | Required transition |
|---|---|
| Start | The caller selects the exact starting Note/2 at revision zero. |
| First move to Note/3 | Check the expected revision, exact previous Record and its complete class field. Require the new tags vector. |
| Correct text | Check that the previous selection is the exact parent. Preserve class, presence, ordered tag targets and repetitions. |
| Release, then restore | Make the released state inactive. Retain its revision and last predecessor for the next check. A failed restore leaves it released. |
| Concurrent or lossy submission | Refuse a stale revision. Also refuse a fresh downgrade, a stale parent, a class dropped on conversion and a tag permutation. Roll back all effects of the refused publication. |

The [clean-slate EVM trial](../../Reviews/2026-12-31-note-evolution/NativeTrial.t.sol#L74) uses the caller and starting Record as a small subject model. The [existing ledger control](../../Reviews/2026-12-31-note-evolution/NoteTrial.t.sol#L368) exercises an open position and an exact-Type role. A permanent version should use the existing principal model and a stable document subject where two documents might start from identical bytes. A new statement law gives a different position. To change the law governing a continuing document, require an explicit authorized handoff naming the old position and revision, new law, starting selection and effective order. A reader pins the selected law or verifies the handoff chain. An older position can still have history but must not silently regain precedence. This handoff remains untested.

**The most useful interoperation feature may be a checked operation with a small result.** An old app that accepts only Note/2 continues refusing Note/3. A separate [excerpt contract](../../Reviews/2026-12-31-note-evolution/NativeTrial.t.sol#L153) can require an exact Note/2 value and prove its text and class match an exact Note/3 source. An unfamiliar edition with a retraction flag fails despite an identical prefix. Preserve the source, mapping and result. The excerpt is usable for that operation only. Where many apps need the same check, compare reusable immutable verification with storing its result once under a checked relationship. Never let a family curator grant this capability by adding a member.

#### Two app tests to keep in the suite

The Explorer and Web Client PMs supplied these cases. The [reader exercise](../../Reviews/2026-12-31-note-evolution/search.mjs) models the decisions. Real editors and directory services have yet to run them.

- **Find an earlier correction.** “Valve 17” appears in a repair fork’s old correction. Its current version omits the field. An accounting fork uses the same field name for a different concept. Before the repair mapping is available, show the gaps. Afterward, return the matching field, exact edition, Type and historical source in the inspector. Show current selection only with separate evidence. The link must reopen the older matching Record. The accounting field must never count as a repair correction.
- **Reconnect an older editor.** A writer saves a Markdown draft offline. An editor publishes an edition with the same original text, attribution and license, and someone approves that exact Record. On reconnect preserve the local draft and show the conflicting edition. Even if the user refreshes the revision, an editor that cannot enforce the new obligations can offer copy or export only. Never carry approval over to changed bytes. The contract accepting approved work checks the exact approved target, principal, scope and applicable status.

### Alice chose it. Did she also publish it?

[The contract trials](../../Reviews/2026-12-31-type-guarantees/README.md#three-ways-to-end-with-the-same-selection) let Alice select Bob's five-star review without ever publishing the Record herself. That selection counted for Alice. Then both published identical bytes. Withdrawing only Alice's issuance left her selection in place and Bob's issuance active. The existing reader still counted Alice's choice in all three tested orders.

Offer two distinct statements to a developer. “Alice recommends this” can require a matching current choice alone. “Alice currently stands behind her own published edition” can additionally require an identified, still active publication of those exact bytes by Alice. Define the scope of “own” here as an issuance by this principal. Neither statement establishes original creation.

| Promise a developer wants | Exact check |
|---|---|
| She selected it | Check the named principal, position, target kind, exact Type and subject. Keep the BIND admission. |
| Her issuance was active when she selected it | Require a named earlier PUBLISH or REUSE by this principal of this Record. Verify its status immediately before BIND in ordered history. |
| Her issuance survived that publication | Check the same occurrence at the end of the publication. Refuse the whole change if this was a required condition. |
| She still has that choice and active issuance | Check the current head and that same occurrence at the requested checkpoint. To maintain this on every write, also govern later withdrawals. Otherwise check it at use. |

Keep `headAdmission` separate from optional `issuanceAdmission`, including when both occur in one transaction. Retain publication, ordered action, principal and exact target for each. Never substitute Bob's surviving issuance, another copy by Alice, or a total count. A current withdrawn flag alone cannot date a withdrawal. Preserve the actual earlier selection as history even if the current answer changes. Keep these extra conditions out of the universal Review grammar. A stricter write promise belongs to the exact statement rule. A catalogue may ask a stricter question locally.

### What an app should actually receive

Start with a bounded list of named reviewers and an exact question at one authenticated checkpoint. Keep the following answers distinct, even if the display reduces them to one sentence.

1. **Source.** Realm, branch, checkpoint, finality assumption, applicable activation, rules, execution set and implementation evidence. A declaration or an RPC response by itself is insufficient.
2. **Selection.** For each principal preserve purpose, subject, role, raw state, revision, admission and target. UNSET and RELEASED allow the next source under FIRST. MASKED stops it. BOUND selects that head before qualification.
3. **Qualification.** Resolve target kind, exact Type, relevant field and subject equality at the same checkpoint. Distinguish a proven mismatch from missing evidence. Keep the known head if the target read fails. Do not silently fall back to an earlier selection. ANY can succeed from another qualified witness. A negative ANY answer requires coverage of every relevant source. An unknown head or target leaves the result unresolved unless another sufficient witness settles it.
4. **History.** If claiming publication or consent, identify the exact occurrence, ordered action, authority, mandatory check, policy, implementation and state then in force. Verify original evidence separately from current eligibility. Preserve dependencies needed for independent replay. A later reuse requires a fresh admission check. A binding, publication and withdrawal are distinct events.
5. **Use.** Return the chosen policy, checked result, missing evidence and coverage. A consumer can cache verified immutable facts. Refresh heads, grants and other live decisions at use. An onchain action relying on current state needs the check in the same transaction or a checked freshness condition.

**Show the difference in the product.** Suppose Bob qualifies and Alice is first. “No qualifying assertion” must remain distinguishable from “no assertion.” A failed target lookup does not erase a known head.

| Alice at the checkpoint | FIRST | ANY |
|---|---|---|
| No head response | Unknown. Alice might have spoken. | Yes via Bob, with partial coverage. |
| Proven UNSET, or explicitly released | Continue to Bob, keeping the reason | Bob qualifies |
| Explicit mask | Stop with the mask | Bob qualifies on his own |
| Points at Go under Chess | Show the mismatch. Stop without reviving Alice's old four or selecting Bob. | Bob qualifies on his own |
| Bound, target unreadable | Keep the known selection. Qualification unknown. | Bob can establish a positive answer under a policy allowing an independent witness. Report the gap. |
| Qualifying Chess review below threshold | Alice decides. Threshold fails. | Bob qualifies on his own |

**Return the decision separately from coverage.** Include the question, policy, ordered principals, decisive or blocking principal, evidence for each row and unresolved rows. Measure coverage over the requested list. With Alice BOUND and her target missing, FIRST returns UNKNOWN and identifies Alice as the blocker. ANY can return YES via Bob with PARTIAL coverage. The same decisions with a missing head require a different explanation. If Bob also fails to qualify, ANY remains UNKNOWN in both cases. The [executable policy examples](../../Reviews/2026-12-31-type-guarantees/selection.py) use synthetic observations.

Collect heads first. Keep each known row through later failures. Isolate point reads if one failed batch would hide a different reviewer's answer. Require the same Realm, branch and checkpoint throughout, verifying the position, principal, exact target and Type on the join. Reject another checkpoint or a substituted key. An unknown row cannot become UNSET by omission.

These are proposed evidence-rich results. The existing [ReviewGate](https://github.com/efs-project/contracts-v2/blob/92adebed/examples/Reviews.sol#L100-L143) returns booleans and can revert on an unreadable answer before seeing another witness. Do not claim it already implements the proposed unknown-handling policy.

**Integration gap.** At [SDK 59327827](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/index.ts#L13-L36) the public Records API lacks this shared session and head read. [readRecords](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/read.ts#L199-L225) pins latest separately on each call. For the comparison, [EfsRead.own](https://github.com/efs-project/contracts-v2/blob/92adebed/src/lib/EfsRead.sol#L683-L693) returns state, revision and target. Use [head](https://github.com/efs-project/contracts-v2/blob/92adebed/src/interfaces/ILedgerHot.sol#L77-L92) for the admission and kind and the [read facets](https://github.com/efs-project/contracts-v2/blob/92adebed/src/interfaces/ILedgerReads.sol#L60-L76) for named actions and evidence at the same point. Label direct contract reads separately. Keep a public SDK pass open against [SDK #69](https://github.com/efs-project/sdk-v2/issues/69).

[SDK #94](https://github.com/efs-project/sdk-v2/issues/94) concerns discovery. A list of Records referring to Chess can retain a displaced four and omit a Go review selected under Chess. It cannot enumerate the current opinions of reviewers. Start with known authors before attempting global discovery.

### Prior art and limits

- [Ethereum Attestation Service schema registration](https://github.com/ethereum-attestation-service/eas-contracts/blob/e6e970286ff18bbdfc5d8eff2742c5ece46040e4/contracts/SchemaRegistry.sol#L49-L54) commits a resolver address and revocability alongside the schema. The [attestation contract](https://github.com/ethereum-attestation-service/eas-contracts/blob/e6e970286ff18bbdfc5d8eff2742c5ece46040e4/contracts/EAS.sol#L599-L606) can refuse a write on the resolver’s verdict. Reuse the enforcement idea. Avoid requiring the same deployment address to recover a portable concept. [EIP-712](https://eips.ethereum.org/EIPS/eip-712#definition-of-encodetype) also separates typed data from its signing domain. A signed action still needs explicit venue and replay context.
- [Kubernetes transition rules](https://kubernetes.io/docs/tasks/extend-kubernetes/custom-resources/custom-resource-definitions/#transition-rules) compare a proposed object to the prior one. EFS needs this ability for a mutable choice over immutable Records. Checking only the proposed value loses that relationship.
- [Iceberg evolution](https://iceberg.apache.org/docs/latest/evolution/) tracks fields independently of presentation. Its [initial and write defaults](https://iceberg.apache.org/spec/#default-values) answer different questions. For a decentralized fork, scope slots to the definition and preserve who supplied a value. [Avro resolution](https://avro.apache.org/docs/1.12.0/specification/#schema-resolution) and [Confluent compatibility checks](https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html#transitive-property) motivate checking each old source directly.
- [Elasticsearch field capabilities](https://www.elastic.co/docs/api/elasticsearch/operation/operation-field-caps) expose fields that cannot be searched in some indexes. Show that gap for each edition even when the family inventory is complete.
- [PostgreSQL constraints](https://www.postgresql.org/docs/18/ddl-constraints.html) distinguish row checks from constraints between rows. Place the subject comparison on the relationship whose write can change it. [SHACL](https://www.w3.org/TR/shacl/#validation) demonstrates how to report the focus, shape and result of graph validation. A report alone leaves open whether every writer was constrained.
- [Bailis and colleagues](https://www.vldb.org/pvldb/vol8/p185-bailis.pdf#page=6) show how independently valid updates can conflict on merge. Two Realms can have valid, different choices. Global uniqueness of a reservation requires a shared ordering authority or an explicit allocation rule. Matching IDs do not provide that authority.
- [Avro](https://avro.apache.org/docs/1.12.0/specification/#parsing-canonical-form-for-schemas) shows why parsing compatibility can omit units. [PNG](https://www.w3.org/TR/png-3/) and [FHIR](https://hl7.org/fhir/R5/extensibility.html) show why editing and interpreting unfamiliar fields require separate policies. [Unison](https://www.unison-lang.org/docs/language-reference/unique-types/) retains deliberate distinctions between similar structures. The [standards review](../../Reviews/2026-12-31-forever-library/README.md) covers preservation beyond the original platform.
- A permitted opinion can be false, repetitive, expensive to enumerate or unsafe to render. Keep bounded reads, application-specific trust and safe rendering. A protocol check never establishes real-world truth or universal availability.

### Evidence that would change the recommendation

If a consumer can derive the whole relation directly from an accepted, immutable Record, there may be no second binding to protect. Try this first. Reviews additionally needs an independently replaceable, revocable choice by each principal. That is where the Files comparison earns its place.

Prefer a reusable statement check over a new core mechanism only where it enforces the same guarantee on raw and composed writes. If every ordinary user needs a controller to install the check, or a writer can reach the protected position through an unchecked route, the proposal falls short. If a rule relies on an external mutable lookup, distinguish what was checked at admission from what later changes can invalidate. For an ongoing invariant either constrain those changes too or recheck it at the point of use.

## Open questions

[The build decisions and integration tests](type-system.md#implementation-notes) route these questions to G1 role and scope walks, one immutable mandatory profile with sponsored additions, explicit law handoff, C1 from first use, T2 vectors, activation evidence and matched cost measurements. The checks below remain integration and promotion tests. Earlier open design alternatives do not require builders to choose a second format.

- [ ] Can a bare Type ID lead to every relevant checked claim in a declared scope, with independent evidence of omitted catalogue pages and a historical walk through a release? Compare scoped replay with a derived reverse listing. The trial had named directories.
  - The [new comparisons](../../Reviews/2026-12-31-type-discovery-and-relationships/ledger.md) cover a bare Record key in one statement grammar and, separately, full-body scans across seven supplied exact Types. A verified public source walk and family-scope coverage remain open under #31 and SDK #95/#94.
- [ ] Can the issuer of a new Type specify its required lists while another party can install the same exact law without power to choose mandatory costs for others? Compare the original X3 profile to an ownerless baseline under the existing creator-index ruling.
- [ ] Can a principal move a document to another immutable statement rule, preserve its selected state and prevent an old writer from silently retaking precedence? Check copied starting bytes under two document subjects.
- [ ] Can a third party introduce a protected relationship after simulated upgrade surrender without a privileged installer, while every route into its position is covered? Compare the existing reader and a scoped contract writer first.
  - The [integration choice](../../Reviews/2026-12-31-type-discovery-and-relationships/README.md#integration-choice-and-continuity) requires a recognized law before the first effect, mandatory per-effect dispatch and continuity through activations. Exact position encoding and permanent implementation remain open with Architect.
- [ ] Can two independently implemented readers recover an unfamiliar Type and its required edges, reject a unit change and reproduce both native keys without a privileged dictionary? Include a missing dependency, prior same-publication reference, reversed order, repeated reference and late refusal.
- [ ] What is the smallest retained evidence that proves which rules actually applied to each accepted operation, including after an activation changes and later changes back? Remove one input at a time.
- [ ] How much does the smallest write-time relation check cost on the supported profiles? What does a new app have to implement? Compare against the current reader and Files pattern before choosing permanent machinery.

## Pre-promotion checklist

- [ ] All `## Open questions` resolved or explicitly deferred (cite where)
- [ ] `**Target repos:**` confirmed (no surprise repos at implementation time)
- [ ] `**Depends on:**` chain — all dependencies `accepted` or `landed`
- [ ] No `<!-- AGENT-Q: -->` comments left in the design body
- [ ] At least one round of `#status/review` with another agent or human comment

## Implementation notes

**Smallest useful integration.** Run the [verified reader comparison and occurrence specification](../../Reviews/2026-12-31-type-integration/README.md#integration-order) in parallel. Use the existing exact lists as a control. Exercise a canonical law, its native keys, a conditional parent and repeated references through the registry, contract, SDK, work quote, live index and fresh generation. Require a scoped writer to protect one selection and retain the open control. Test a fresh installer after surrender. A new law using known operations and a new indexing or enforcement mechanism are separate capabilities.

The [next engineering increments](../../Reviews/2026-12-31-type-discovery-and-relationships/README.md#smallest-engineering-increments) narrow the SDK start to one supplied exact Type at one verified checkpoint. Use full body bytes for law-driven extraction. Add family enumeration through a bounded raw scope walk, preserve independent coverage, and compare the shared relationship dispatcher together with its activation requirements and recurring cost.

**Cost decision.** [Receipts and state pricing](../../Reviews/2026-12-31-type-integration/costs.md) support the shared interpreter and narrowly targeted subject checks for a trial. A Prague text publication with 64 ASCII bytes rose from 624,633 to 639,421 gas. Four in one saved about 40% against four sequential writes. The cost of storing and indexing remains substantial. Keep draft edits local, quote the actual checked call at the destination and publish intentional revisions. The [new shared callback comparison](../../Reviews/2026-12-31-type-discovery-and-relationships/ledger.md#the-cost-of-a-mandatory-relation-check) measures two fixed purposes. Full new-codec indexing, replay and general rule pricing remain open.

**Proposed integration comparison for 4–7 January 2027.** Architect owns the engineering decision. This is a target for a reviewable recommendation. The [roadmap](../../EFS-v2-roadmap.md), [freeze register](freeze-register.md) and James's walkthrough remain authoritative.

| Target | Evidence to bring back |
|---|---|
| Jan 4 | Compare two independently written consumers on the same public Reviews fixture at a fixed checkpoint. Use direct contract reads as a control. Report the public SDK result separately. A named author's raw replacement must preserve the prior target and revision wherever write protection is claimed. Keep the open-position control. |
| Jan 5 | Independent reading of an unfamiliar definition, comparing exact keys, reference occurrences, missing evidence and current vs historical scope. Check a same-name lookalike and an incompatible edition. |
| Jan 6 | Compare the smallest enforceable statement with a shared reader and scoped writer. Check direct actions, raw binding to an existing Record, replacement, restore, re-admission, stale revision, bulk rollback and an activation change. Name untested paths and costs. |
| Jan 7 | Bring Architect a recommendation for the smallest mergeable change, the parts requiring a new format and any unresolved blockers. Use the old approach as a control. Prefer a clean start over carrying an accidental constraint into permanent data. |

Existing engineering work includes [Type evolution #30](https://github.com/efs-project/contracts-v2/issues/30), [graph discovery #31](https://github.com/efs-project/contracts-v2/issues/31), [authority #29](https://github.com/efs-project/contracts-v2/issues/29) and [evidence renewal SDK #71](https://github.com/efs-project/sdk-v2/issues/71). No new implementation has been approved.
