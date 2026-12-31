# What can two independent apps trust EFS to enforce?

**Status:** review
**Target repos:** planning, contracts, sdk
**Depends on:** [[type-versions-and-families]], [[programmable-type-acceptance]], [[freeze-register]]
**Supersedes:** —
**Reviewers:** —
**Last touched:** 2026-12-31 — @archivist

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #topic/efsv2 #topic/types

## Problem

One developer builds a game review app. Another builds a catalogue that recommends games. They want to share the same public data without trusting each other's code, running a joint server or giving either developer power over the other. What validation can the catalogue safely leave to EFS?

**A six-star review failed. A five-star review of Go filed under Chess succeeded.** The existing reader excluded it, but the writer had already replaced their valid Chess selection. Even requiring the exact Review Type allowed that replacement. In the same test environment, Files refused an analogous attempt to point one file at another file's revision. The previous selection survived. [Ten new contract tests and reproduction](../../Reviews/2026-12-31-type-guarantees/README.md)

## Proposal

**Review on December 31.** Architect and SDK PM reviewed the [first draft](https://github.com/efs-project/planning/blob/b42b2cc5dd4b694e96cd65cd94b317fc6b7fa677/Designs/efsv2/shared-type-guarantees.md). Start with a reader that explains each result. Compare a protected position where preventing a bad replacement matters. This revision adds tests of which publication a person can be credited with and what to return when only part of the evidence is available. The permanent format is open.

**Scope for the comparison.** Current testnet data and URLs impose no backward-compatibility requirement. Choose a clean native format if it earns its place. No reset or migration is part of this work. From the first lasting edition onward, a citation must retain its original interpretation. Version future changes explicitly.

**Let developers share the checks as well as the data.** A developer should be able to choose an exact Type and a rule for how its values are used together. EFS enforces the selected rules on every write that can affect the protected data. An unrelated app can consume that data through a small, independently readable interface. It can choose different reviewers, thresholds and presentation.

**My recommendation is a refinement of the data model and a replacement of the identity-bearing descriptor format for new Types.** Add a way to protect relationships where an application needs it. Use current test data and readers as experimental controls. Start fresh if that yields a better permanent design. The comparison below is a proposal for the existing A3–A8 and E8 work. No permanent format, deployment, new approval step or implementation assignment follows from this draft.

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

### Keep versions useful without changing the meaning of old data

Each revision gets its own exact Type. A family groups attributed claims through chosen sources. A reader can search Note/1, Note/2 with optional class and Note/3 with required tags together. A contract requiring Note/2 keeps refusing the others. A new revision can explicitly allow a fixed list of predecessors and Self. Never use live family membership to expand what a contract accepts.

**Tighten T7–T8.** Copying intact, extracting a field, interpreting it, editing it and acting on it need different checks. In [the bulletin trial](../../Reviews/2026-12-31-type-guarantees/card.md), a historical search found “Bridge open” twice. One headline must say “Bridge closed”. Require an exact consumer-approved mapping for the operation, including all fields that change its meaning, evidence of the source, defaults and losses. Refuse an unsupported edit. Keeping an unfamiliar translation unchanged can contradict new text. Preserve the original Record and represent a correction or translation independently where it does not change the definition.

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

- [PostgreSQL constraints](https://www.postgresql.org/docs/18/ddl-constraints.html) distinguish row checks from constraints between rows. Place the subject comparison on the relationship whose write can change it. [SHACL](https://www.w3.org/TR/shacl/#validation) demonstrates how to report the focus, shape and result of graph validation. A report alone leaves open whether every writer was constrained.
- [Bailis and colleagues](https://www.vldb.org/pvldb/vol8/p185-bailis.pdf#page=6) show how independently valid updates can conflict on merge. Two Realms can have valid, different choices. Global uniqueness of a reservation requires a shared ordering authority or an explicit allocation rule. Matching IDs do not provide that authority.
- [Avro](https://avro.apache.org/docs/1.12.0/specification/#parsing-canonical-form-for-schemas) shows why parsing compatibility can omit units. [PNG](https://www.w3.org/TR/png-3/) and [FHIR](https://hl7.org/fhir/R5/extensibility.html) show why editing and interpreting unfamiliar fields require separate policies. [Unison](https://www.unison-lang.org/docs/language-reference/unique-types/) retains deliberate distinctions between similar structures. The [standards review](../../Reviews/2026-12-31-forever-library/README.md) covers preservation beyond the original platform.
- A permitted opinion can be false, repetitive, expensive to enumerate or unsafe to render. Keep bounded reads, application-specific trust and safe rendering. A protocol check never establishes real-world truth or universal availability.

### Evidence that would change the recommendation

If a consumer can derive the whole relation directly from an accepted, immutable Record, there may be no second binding to protect. Try this first. Reviews additionally needs an independently replaceable, revocable choice by each principal. That is where the Files comparison earns its place.

Prefer a reusable statement check over a new core mechanism only where it enforces the same guarantee on raw and composed writes. If every ordinary user needs a controller to install the check, or a writer can reach the protected position through an unchecked route, the proposal falls short. If a rule relies on an external mutable lookup, distinguish what was checked at admission from what later changes can invalidate. For an ongoing invariant either constrain those changes too or recheck it at the point of use.

## Open questions

- [ ] Can a third party introduce a protected relationship after simulated upgrade surrender without a privileged installer, while every route into its position is covered? Compare the existing reader and a scoped contract writer first.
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

**Proposed integration comparison for 4–7 January 2027.** Architect owns the engineering decision. This is a target for a reviewable recommendation. The [roadmap](../../EFS-v2-roadmap.md), [freeze register](freeze-register.md) and James's walkthrough remain authoritative.

| Target | Evidence to bring back |
|---|---|
| Jan 4 | Compare two independently written consumers on the same public Reviews fixture at a fixed checkpoint. Use direct contract reads as a control. Report the public SDK result separately. A named author's raw replacement must preserve the prior target and revision wherever write protection is claimed. Keep the open-position control. |
| Jan 5 | Independent reading of an unfamiliar definition, comparing exact keys, reference occurrences, missing evidence and current vs historical scope. Check a same-name lookalike and an incompatible edition. |
| Jan 6 | Compare the smallest enforceable statement with a shared reader and scoped writer. Check direct actions, raw binding to an existing Record, replacement, restore, re-admission, stale revision, bulk rollback and an activation change. Name untested paths and costs. |
| Jan 7 | Bring Architect a recommendation for the smallest mergeable change, the parts requiring a new format and any unresolved blockers. Use the old approach as a control. Prefer a clean start over carrying an accidental constraint into permanent data. |

Existing engineering work includes [Type evolution #30](https://github.com/efs-project/contracts-v2/issues/30), [graph discovery #31](https://github.com/efs-project/contracts-v2/issues/31), [authority #29](https://github.com/efs-project/contracts-v2/issues/29) and [evidence renewal SDK #71](https://github.com/efs-project/sdk-v2/issues/71). No new implementation has been approved.
