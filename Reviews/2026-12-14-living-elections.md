# Living elections: design evidence and engineering review

**2026-12-14 · @v2-pm · design research, not a rollout.** Read [[../Designs/efsv2/living-elections|the voting design]] for current product choices; this note explains how to challenge them. All IDs and operations below describe semantics, not proposed permanent wire bytes.

## Stronger brief

> Can a newcomer add a fourth theme without invalidating three years of support, and can a represented voter disagree with one click, even if their representative voted first? Show exactly whose unit changed, who could have changed the ballot, who can replace its effect, and what an independent guest or contract can verify. Repeat with a second identity scheme, a new generation, a missing page and two communities at one Topic. Price the busiest reader as well as the cheapest writer.

This adds four tests to “make voting liquid”: amendments without substitution, voter agency without settings, identities without double counting, and reproducible results without a mandatory service.

## Baseline

- [[2026-12-13-humanode-release-handoff|Release board]] and [[2026-12-12-pm-to-codex-work-handoff#Landings|Wiki publication]] document the two-chain preview. These are historical records, not a fresh endpoint check.
- [GatedPoll](https://github.com/efs-project/contracts-v2/blob/7eeadf7a6658c370709c4b15d35ff1a2d000e474/integrations/poll/src/GatedPoll.sol) counts an index in a fixed set of 1–256. Author, gate, scope, choice count and subject determine the ID. The [SDK codec](https://github.com/efs-project/sdk-v2/blob/34dbaaa529d158fd38f8fe8340228375638b1723/packages/sdk/src/integrations/biomapper/poll.ts) binds the exact bytes. Changing JSON whitespace in /1 is not a safe metadata update. Don't reuse an index for a new option or treat a past tally as consent to a new counter.
- [Client rules at 59c27309](https://github.com/efs-project/client-v2/blob/59c27309b4d5e20241545865fec1f10c07f5b507/apps/web/src/apps/files/polls.ts): unvoted Wiki uses first; unvoted theme sets nothing; first tied choice wins. The [theme loader](https://github.com/efs-project/client-v2/blob/59c27309b4d5e20241545865fec1f10c07f5b507/apps/web/src/apps/files/theme-load.ts) reads a fixed theme revision but can resolve its images by path. File identity alone doesn't freeze the result.
- [[2026-12-12-voting-codex-reply#Contract correction after e84ddbf|Fixed /2 commitment]] + [[2026-12-12-poll-integration-check|integration evidence]]: authenticate the actual option-to-effect mapping. /2 is a useful baseline, not a variable candidate set. Preserve the [[2026-12-12-voting-codex-reply#8. What a contract must be able to do|bounded-read goal]] for contract use.
- [[../Brainstorms/2026-07-24-codex-folder-voting-use-case|July folder elections]] and [[2026-07-28-voting/efs-integration|integration profile]] keep secret, binding and civic elections separate. None of the public examples gains secret-ballot or coercion-resistance properties from identity verification.

## Approaches and precedents

| Choice | Why keep or reject it |
|---|---|
| Replace the fixed ballot on every addition | Simple, honest and compatible today. Good when the choice set itself matters. Bad for year-round discovery: everyone pays and decides again. |
| Continuously update a winner on every write | Attractive for Solidity readers. A single global delegate switch can affect many folders and open polls. Restrict simultaneous elections or pay for fan-out; never rely on an unbounded loop. |
| Live one-hop state + paged exact count | Proposed for reversible public preferences. No propagation transaction, no cycle algorithm. Reads grow with participation. Not a universal contract result. |
| Checkpoint a fixed electorate or delegate map | Useful for a finite vote or delayed result. Can preserve direct overrides, but a later change of delegate may not affect an already-open poll. Only under explicitly different terms. |
| Transitive delegation | Can keep more people represented. Adds unexpected representatives, ambiguous cycle exits and a new cost model. Not needed to get automatic direct priority. |

**What the research changes**

- [LiquidFeedback, §§2.3–2.4](https://principles.liquidfeedback.org/The_Principles_of_LiquidFeedback_1st_edition_online_version.pdf#page=28) already lets narrower mandates beat broad ones and suspends delegation for direct participation. Borrow the precedence and renewal idea. In EFS, suggesting or discussing a candidate must not spend a vote.
- [Democratic File Revision Control](https://liquid-democracy-journal.org/issue/4/The_Liquid_Democracy_Journal-Issue004-01-Democratic_Revision_Control_with_LiquidFeedback.html) demonstrated selecting and merging a Mercurial branch. EFS can select a revision at read time instead: the same library serves two outcomes, no merge or destructive checkout.
- [OpenZeppelin GovernorCountingOverridable](https://docs.openzeppelin.com/contracts/5.x/api/governance#GovernorCountingOverridable) explicitly separates overriding one's own weight from casting delegated weight. Borrow the accounting invariant. A token snapshot with separate override calls isn't our person/seat or standing-vote UX.
- [Maker's historical DSChief](https://github.com/dapphub/ds-chief/blob/master/src/chief.sol#L94-L101) distinguishes ongoing support from changing an incumbent via `lift`. Storing an incumbent is a deliberate additional state transition. Don't have each browser remember its own “last winner”.
- [LiquidFeedback field study](https://arxiv.org/abs/1503.07723) distinguishes potential concentration from how power was exercised. [Two experiments](https://arxiv.org/abs/2212.09715) found overdelegation can hurt decisions with correct answers. Neither proves which art is best. Show actual influence and inactivity. Don't rank prospective delegates by current power by default. Compare direct vs represented turnout, top representative's share, and changes after overrides; avoid “% of all humans” with no denominator.

## Counting without updating every poll

### Authority and data shape

For one count deployment, a **system** commits to its admission policy, exact source Realm, eligible setting classes, controller, counting rules and version. A **period** adds the fixed enrollment policy, uniqueness namespace and time bounds. A **series** fixes the system, exact Topic, publisher, question, typed effect (or none), admission authority, comparison/default rules, and unique salt. An **election** binds that series to one period on one deployment. Keep chain and deployment in the action and adoption context even where EFS content IDs intentionally converge across chains.

Use a single authenticated definition, not a readable question plus an unrelated onchain rule. A material edit requires a different commitment. Require both the system-approved election opener and an independent adoption of the effect by the selected settings author. For initial testing let the same named principal open and curate under explicit policy. A cloned folder, arbitrary file or unsolicited question can't invoke a grant. Never count a representative on an unsupported effect.

The count module owns the admitted set. A new candidate commits to the election, typed result, material label and immutable dependency manifest. A separate **value key** rejects an identical result re-captioned for extra rows. Keep a bounded, versioned canonical encoding and stable ID; list position is pagination only. No mutable candidate aliases. If an edit shares an old title, disambiguate by publisher and revision. Near-duplicates still split support; pin admission and moderation rules before opening. Append-only admission lets new options start at zero without changing the election ID. Do **not** sign a mutable catalog root as the voter's chosen value.

A low-stakes MVP can authenticate a curator's admission of an exact source reference on the count chain. That is not proof the foreign Files ledger accepted valid, readable content. The SDK checks the source and policy too. Without a proven remote link a Solidity caller sees a count for a commitment, not a verified file or an authorized cross-chain effect. Where possible test same-chain checked references first.

**Period boundary:** commit to a count-chain start block inclusive and an end block exclusive. Accept election, catalog, enrollment, delegation and ballot mutations only inside that interval. No overlap for periods of one system. Derive expiry from the verified count block, not the device clock or a missing response. Keep closed-period state addressable under its own keys so anyone can reproduce the settled counts after finality. No write to close, archive scan or handoff job required. A guest reading an expired adoption can display its neutral state without computing history. The first profile supports no early administrative close, expiring individual grants or per-seat key replacement.

### Minimal public operations

| State on count chain | Authorized action | Read a consumer needs |
|---|---|---|
| Enrollment and controller | Join once per period; later writes may combine join and first action | Seat, policy, evidence basis, bounds and controller |
| System, election and append-only catalog | Approved opener registers; curator admits | Definition, lookup by candidate ID, page by admission order |
| Global delegate per seat | Seat sets or clears | Current target; incoming global count by target |
| Exact folder per seat | Seat sets, blocks or clears | Current instruction; page active folder exceptions, including blocks |
| Election per seat | Seat chooses, abstains or clears | Current action; page active direct actions, including abstentions |

“Seat acts” means a verified voting authorization, never a display alias, editor key or posting grant. Distinguish voter from relayer. Prefer ordinary sender calls first. If signed intents are later supported, bind operation, exact subject and target, domain, chain, deployment, policy, period, controller/epoch, expected prior state or monotonic sequence and deadline. Keep sequence history on clear. [EIP-712](https://eips.ethereum.org/EIPS/eip-712) alone doesn't prevent replay. Conflicting edits from two devices must not both succeed from one stale version. An override doesn't need a specific delegate vote to be present. A withdraw preview shows the *current* fallback, which can change before inclusion. Refresh after inclusion.

### Reference count and faster read

At one count block for a single system and period, the reference sums **one resolved choice per enrolled origin** according to [[../Designs/efsv2/living-elections#What a voter experiences|the voter rule]]. Membership is stable once enrolled through this period. No arbitrary individual grant expiry, live provider lookup, per-question exclusions from the electorate, or silent seat revocation in this optimization.

Rather than loading all followers, count incoming instructions. For a representative `d`:

- `G[d]` = number of seats naming d globally. Update the old and new targets atomically when a seat changes its global grant. Not a cached “votes cast” total.
- `F` = active folder exceptions. For each seat in F subtract one from the **current** global delegate's adjustment, if any. For a local grant add one to its local target's adjustment; a block adds nothing. This gives `Δ[d]`, reusable across questions in that folder at the same block.
- `D` = all active direct choices **and explicit abstentions** for the election. For each such seat, resolve its otherwise-selected delegate (folder beats global, block means none) and add one to `R[d]` for that delegate, if any. It needn't be the delegate that was selected when the voter first voted.
- For each **direct candidate vote** by d, credit its candidate:

```text
    1 (d's own choice) + G[d] + Δ[d] − R[d]
```

No other contributions. A seat's provisional global edge is replaced at most once, then removed if the seat speaks for itself. Only a direct choice receives edges; a silent representative doesn't pass them on. Accumulate signed adjustments separately through full coverage. Require nonnegative effective followers per representative and total support ≤ seats. Compare against the reference; invariants alone aren't proof.

**Pressure check, Dec 14.** Two independent in-memory enumerations matched the direct reference across all **512,000** three-seat states. Reproduce: for each seat take the product of global {none,A,B,C}, folder {inherit,block,A,B,C}, and vote {none,abstain,Blue,Gold}; enumerate the cube of 80 combinations. Compare both totals, including mutual grants and self-grants (the latter stress the math; writes reject them). Zero mismatches. This checks static accounting only, not authorization, incremental storage, Solidity cost, public RPC or user behavior.

**Cost shape.** One active row per scope; keep dense per-scope indexes with deletion and reverse positions, or demonstrate equivalent bounded paging. One change touches a constant number of rows, excluding enrollment, proof verification and variable payload length. Pages need `(seat, currentGlobal, localInstruction)` for F and `(seat, directAction, selectedDelegate, globalIncoming)` for D. Read work across cards is O(|F| + Σ|D|), plus definitions and the candidate details shown. Example: 10,000 global followers, 40 folder exceptions and 3 questions with 8 direct/abstain rows each → **64 participant rows**, not 64 RPCs or measured gas. Ten thousand *folder* delegations or direct votes are still ten thousand rows. No need to scan every zero-support candidate for a plurality; do page the full ballot for discovery.

**Pinned pagination.** Expose active length, bounded page, next offset and terminal marker per scope. Bind cursor to mode, deployment, system, period, scope, election where applicable and block hash. Changing a dense index between pages is safe only if all pages see one state. Verify the node recognizes the block per [[../Decisions|Dec 11 pinned-read decision]] and [EIP-1898](https://eips.ethereum.org/EIPS/eip-1898). Reject gaps, duplicates, unexpected totals and basis changes. On a pruned or orphaned block restart. Keep the last complete answer dated, never mix old and new pages. Finish one valid snapshot before coalescing subsequent updates. Events and indexes can accelerate refresh; no dependence on a complete log archive. Honest RPC readback isn't a cryptographic completeness proof.

Return a result with the Files block and count block separately, finality/verification grade, scope, election, candidate and dependency status, direct and represented totals by candidate, tie/default reason and adoption source. Complete tallies may coexist with unavailable assets. Effective representation per person is a point read; missing authority for the active election stops application. A stale display is never proof a new vote landed. An aggregate can establish represented total; it cannot break down *why every other seat is silent* without more information.

## Eligibility adapters

An adapter isn't a boolean `isHuman(wallet)`. Pin a profile committing to **what is scarce** (person in generation, document, credential, address), trusted verifier and version, network and dependencies, duplicate key, evidence validity, recovery/revocation model, privacy and declared availability. An enrollment should resolve to:

- **Accept** → scoped duplicate key (a “nullifier” if proof-derived), authorized controller and evidence commitment under this policy, or
- **Reject** → known ineligible, duplicate or invalid, or
- **Unknown/unsupported** → cannot validate, no new seat. Existing seats follow the stated period policy, not the availability of today's API.

Bind enrollment evidence to the intended action and controller. Don't accept a copied proof for an unrelated account. Keep duplicate detection **stable across all folders and polls sharing global grants** in a system-period. Don't let a caller choose an extra salt, path, hostname, controller address, poll ID or proof mode to obtain another seat. If a scheme only deduplicates per poll, isolate it: no pooled global grants without a proven common seat. Keep provider identifiers out of arbitrary public files; no face images or documents in ballots. A public address, grant graph, issuance timing or reusable identifier can still link activity.

| Prior art | Adapter obligation | Do not infer |
|---|---|---|
| [Biomapper generations](https://docs.biomapper.hmnd.app/generations/) | Pin one generation and log. Prefer native reads. If bridged, specify the authoritative head, finality, lag and stop condition. Re-enroll on rollover, even if the same wallet returns. | One permanent human ID. A person can choose a different address next generation. |
| [Human Passport scores](https://docs.human.tech/passport) and [stamp deduplication](https://docs.passport.human.tech/building-with-passport/stamps/major-concepts/deduplicating-stamps) | Fix scorer/model, evidence issuer, threshold, freshness and expiry. As a standalone policy label **one qualifying address**, or use as an extra filter on another seat. | A score or a deduplicated stamp proves a unique human across wallets. |
| [Individual Verifications](https://docs.passport.human.tech/building-with-passport/individual-verifications/major-concepts/attestation-protocols) and [action IDs](https://docs.passport.human.tech/building-with-passport/individual-verifications/major-concepts/action-ids) | Distinguish these from scores. Verify schema, issuer, recipient, proof kind, action-specific nullifier, expiry and revocation. Verify an appropriate action namespace is available. | A phone, face and document proof automatically deduplicate one another. |
| [ZKPassport personhood](https://docs.zkpassport.id/examples/personhood), [SDK](https://docs.zkpassport.id/api), [salted identifiers](https://docs.zkpassport.id/examples/salted-identifiers) | Require a scoped identifier, production verifier and valid holder policy. Pin the verifier domain independent of the current gateway. Fix identifier mode and key policy; document any external blinding service. Test another document or renewal. | One passport per person, hidden votes, or complete revocation coverage. |
| [BrightID Node v6](https://github.com/BrightID/BrightID-Node/wiki/BrightID-Node-v6-Changelog) | Check app context, verification expression, trusted signature, timestamp, duplicate key and expiration window. Test relinking. | An app-specific UID is a permanent cross-app seat or a signed response is always fresh. |
| [Proof of Humanity v2](https://github.com/Proof-Of-Humanity/proof-of-humanity-v2-contracts) and [removal/challenges](https://docs.kleros.io/products/proof-of-humanity/proof-humanity-2.0-tutorial-remove-and-challenge) | Check the authoritative cross-chain proxy, active Humanity ID and controller, expiry, disputes, recovery and bridge state. Scope to a frozen registry basis where supported. | Separate identities for each chain or wallet; an old enrollment necessarily remains valid after recovery. |

These are integration hypotheses from published sources, **not** tested endorsements. Require an independent adapter fixture and disclosure of any server, issuer, administrator, verifier upgrades, costs and outages. No mandatory credential vendor in Core. An API-only check is not reproducible from chain state; require verifiable evidence for an onchain count or use a separately labeled trust profile.

**Why not OR?** Even a single wallet per seat does not prevent one person using different wallets with two credentials. AND can restrict entry, not reconcile people. If a provider can change keys, revoke an enrolled seat, or expire an individual grant mid-period, the aggregate algorithm needs explicit accounting for *every* affected edge or a different snapshot model. Don't merely filter the delegate at display time. Don't use fixed seats for a population promised immediate revocation. Protect privacy by allowing separate communities to choose independent periods and scopes; EFS identity portability doesn't require portable voting power.

## What to measure next

| Trace | Required result |
|---|---|
| A chooses X, B follows A then chooses X too | Totals unchanged, representation becomes direct. A moving to Y moves exactly A, not B. Repeat with actions in the opposite order. |
| B blocks global here, switches defaults, abstains, clears, releases | Check each intermediate personal explanation. Suppressed global changes become visible only when the local exception clears. |
| A follows B, B follows C, only C votes | Two counted, not three. A waits for B. Test a cycle with none, one and both voting. |
| Same folder string on another Realm; competing publishers at one Topic | No extra grants. Mirroring an election doesn't create another tally. Switching sites changes adoption, not votes. |
| Add a candidate, reorder list while clicking, attempt a duplicate caption/value and correction | Exact ID submitted; no existing vote moves. Replace a nested image path or governing role and reject the substitution. |
| Wrong controller, duplicate proof, old sequence after clear, wrong voting key, change of generation or provider | No second unit, no revived grant. Test outreach to an unenrolled delegate and provider unavailability. |
| Missing count page, chain reorg, changed order, endpoint ignores pin, winning payload unavailable | Distinct unknown count vs valid leader with rendering failure. Guests agree on the same complete inputs. |
| Mark a loser's foreign reference invalid, then let it lead; try an identical value with a corrected caption | No veto by the loser. Leader still counted but not applied. Use an erratum; no second listing. |
| Read on the last eligible block and at the exclusive end, then enroll in the next period | Old tally remains readable; old writes stop. Stale adoption goes neutral. Neither grants nor votes appear in the successor. |
| Curator disappears or site switches selector | Existing tally reproducible; show who can replace the adoption. A fork doesn't import consent. |

Benchmark 10 / 100 / 1,000 / 10,000 enrolled seats, one hotspot vs dispersed representatives, then mostly direct and mostly folder overrides. Record cold and warm gas per join, grant, replacement, direct override, clear and representative flip. Measure logical calls, batches, bytes and time to first explanation and full winner at ordinary RPC limits. Separate content writes and enrollment from repeat votes. Reject any hot write that scales with followers, catalog length or unrelated polls.

**Hardest gap:** a single-call Solidity consumer cannot assume this page reduction is cheap. Compare (a) a declared small, bounded electorate where all eligible seats fit a measured cold read, (b) bounded active polls with eager updates, (c) a permissionless checkpoint at a fixed block with authenticated coverage and visible lag. Don't cap by giving the first N registrants control. Don't require restarting every time a new vote arrives. If no option works, expose the living profile only for read-time applications, never as a substitute for the bounded fixed profile.

## Review record

- **2026-12-14 · governance review:** separated abstention from withdrawal, chose explicit scope over silent fallback, and made agenda power, turnout and concentration visible.
- **2026-12-14 · eligibility review:** separated Passport scores from individual verifications, fixed the duplicate namespace and excluded cross-provider union and unsupported revocation semantics.
- **2026-12-14 · counting review:** derived the folder corrections, reproduced the independent exhaustive count and separated guest pagination from a bounded contract call.
- **2026-12-14 · fresh builder review:** resolved three ambiguities for this draft: expired adoptions are neutral, source failures are candidate-local, and label-only corrections use annotations rather than competing copies of an identical result. These are proposed defaults, not owner rulings.
