# EFS v2 freeze register

**Status:** draft — live PM register, not an adopted protocol or a release approval
**Target repos:** planning, contracts, sdk, client
**Depends on:** [[efs-foundations]], [[owner-rulings]], [[system-constitution]]
**Last touched:** 2026-12-17 — @v2-pm

#status/draft #kind/design #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2

**Not ready for lasting data or a freeze. Keep iterating on resettable networks.** Next: keep one person's files through a wallet change, reproduce one post under independent operators and rebuild its indexes from history. [Dec 17: the phone posts first](../../Reviews/2026-12-17-v2-pm-identity-and-replay.md) · [First measurements](../../Reviews/2026-12-15-freeze-baseline.md) · [contracts release check](https://github.com/efs-project/contracts-v2/issues/38).

## Problem

**The first promise to keep someone's data can lock us in before the contract's freeze button does.** Changing an implementation won't put a missing author witness into yesterday's signature, change the name in a shared link or add an omitted fact to the original ledger. Ask: *can another implementation recover this from facts we will actually have, at a cost someone could pay?*

## Proposal

### When to stop and check

1. **Before permanent bytes or data.** Check the relevant A rows **before the earlier of standardizing a format and its first lasting use**. Include genesis, Type registration, signed intents and lasting public links. A network called “testnet” is no exception if we promise to preserve it. No retroactive promotion of a disposable deployment.
2. **Before a permanent product promise.** Check B against the actual release scope. If a trace needs an earlier write, move the decision to A **now**. An optional faster reader can wait; a missing fact cannot.
3. **Before giving up upgrades.** Recheck A and B plus C against that exact Realm (one EFS deployment) and its final code. This is a separate, irreversible decision.

**James's gate applies at every stop.** [His walkthrough requirement](owner-rulings.md#nothing-freezes-before-james-has-walked-through-how-v2-works-inside-2026-12-10-night) includes names and laws. [The walkthrough draft](../../Reviews/2026-12-10-v2-walkthrough-for-a-v1-mind.md) is not his assent. Show him the consequences in ordinary words, the alternatives and the trace; record his explicit, dated decision and scope. Do not infer it from silence, elapsed time, a merge, a testnet or the state of this file.

**Minimum even for a narrow lasting deployment:** [Dec 8 requirements](owner-rulings.md#original-authors-survive-a-copy-one-person-with-several-keys-type-versions-before-any-freeze-2026-12-08-night) and [all six PM checks](../../Reviews/2026-12-08-data-model-check-codex-reply.md#foundation-checks-before-any-lasting-deployment) apply. Require (1) delegated copy, (2) two scoped device keys, wrong-scope refusal, rotation, revocation and old-post verification (A1–2), (3) compatible and deliberately incompatible Type revisions (A6), (4) equal IDs across targets (A4), (5) a creator-declared list backfilled over existing data (A7–8), (6) nine references and a repeated field (A6). Do not downgrade these by selecting a smaller product. Also verify C2's actual installed bytes, dependency closure and authority at A11, then verify again before surrender.

### A · Before anything has to last

Each row has an ID, current evidence, accountable review lane and the check that could change the answer. **Open** means not settled, **gap** means evidence or functionality missing, **reproduced** means a problem was observed, not fixed. All three block the stated commitment. Issue links carry implementation status; dates and exact revisions are in the linked evidence.

| ID · deadline | State · lead | What must be true |
|---|---|---|
| A1 · first author or signature | Reproduced in controls · contracts + SDK | [Wallet change #33](https://github.com/efs-project/contracts-v2/issues/33#issuecomment-7757985740). One person keeps their heads, nonce, Lens and history across supported transitions. Old credentials cannot bypass new authority. Distinguish an unrelated contract at the same address; unknown forms need an explicit outcome. [Draft #41](https://github.com/efs-project/contracts-v2/pull/41#issuecomment-7812291530): compare account-confirmed first use with third-party evidence; pin the intended author. Don't derive identity from an actor's nonce (E1). |
| A2 · before any lasting deployment | Gap · contracts + SDK | [Posting and copy #29](https://github.com/efs-project/contracts-v2/issues/29#issuecomment-7812335535) · [#69](https://github.com/efs-project/sdk-v2/issues/69). A scoped posting key speaks for Alice; revoke, rotate, copy to B as Bob. Preserve Alice's attribution, Bob's action and Alice's original history separately. Distinguish signature from source acceptance. Set retention, grants, retry coordinates, direct-transaction witness limits and Intent fields **before** signing. No replay of Alice's bindings. |
| A3 · ID, evidence and proof formats | Gap · SDK + contracts | [Renewal #71](https://github.com/efs-project/sdk-v2/issues/71). Old link still resolves; a new verifier can check original bytes, dependencies, authority and timely independent renewal. Keep proof formats separate from EFS IDs. Exercise obsolete algorithms and wider commitments, including missing originals and colliding prefixes. Decide what must be saved today, not what Ethereum must adopt. |
| A4 · first standard Type | Gap · contracts | [#28](https://github.com/efs-project/contracts-v2/issues/28) / [#35, a01fcd3](https://github.com/efs-project/contracts-v2/pull/35#issuecomment-7794432673): two local operators shared 13/13 Type IDs, Topic and Record IDs with independent authority; installed rule and declaration checks include another registrant first. [Call vs installation evidence](https://github.com/efs-project/contracts-v2/pull/40) separated at 64704ce. After declarer retirement test both fresh and repeated registrations vs reading existing Types. Decide declaring key, descriptive bytes and rule identity. |
| A5 · structured/custom rule registration | Reproduced · contracts | [Chain change #37](https://github.com/efs-project/contracts-v2/issues/37). A supported chain-ID transition preserves existing custom rule meaning and valid new writes without accepting old-domain writes. Otherwise explicitly exclude and enforce that scope. Decide structural rule identity before grade 1/2 registrations. |
| A6 · codec, references and acceptance | Open · contracts + SDK | [Families #30](https://github.com/efs-project/contracts-v2/issues/30) · [[programmable-type-acceptance]]. Exact note/2 and family reads must agree without loosening checks. Price optional/repeated links and limits. Prove developer rules on every supported lane, recursion bounds, failure rollback and the decision on stateful effects. Include rule upgrades and an old independent reader (E8). Before lasting external Files, decide whether original-publisher range evidence must exist at publication. [SDK #73](https://github.com/efs-project/sdk-v2/issues/73): prove a revision-bound companion suffices after publisher loss or test a versioned descriptor, ancestry, HEAD and reader transition (A3/A4/A9). No assumed Core change. |
| A7 · first graph facts and indexes | Gap · contracts | [Discovery #31](https://github.com/efs-project/contracts-v2/issues/31). Starting with one item, discover unfamiliar incoming/outgoing kinds and distinguish authors, current statements and withdrawals. Compare per-author counts vs enumeration, automatic vs declared lists (D-D), late backfill with churn, popularity and the full write bill (E4). No mandatory external indexer for the minimum. |
| A8 · first replay-dependent write | Gap · contracts | [#27](https://github.com/efs-project/contracts-v2/issues/27) / [#34, 7c45ec8](https://github.com/efs-project/contracts-v2/pull/34): two [CLI failures](https://github.com/efs-project/contracts-v2/pull/34#issuecomment-7794375974) addressed and covered in CI. [Layout changes](../../Reviews/2026-12-17-v2-pm-identity-and-replay.md#a-new-index-is-not-a-migration) still need historical decoding: a new generation alone refuses old revisions. Prove independent rebuild over populated old and new layouts, direct-write parity, catch-up under load and target budgets. No false complete pages or early activation. |
| A9 · first lasting name or Files registration | Open · Files + SDK + client | [Two spellings](../../Reviews/2026-12-15-contracts-reconciliation.md#what-not-to-build-twice). Settle exact file vs Topic identity, Unicode, reserved syntax, case and URL/drive round trips. Demonstrate root, same-name file and place, author marks, aliases, masks, tags on different subjects and an exact revision after rename. Confirm purpose words, hot ABI and acceptor before registering. |
| A10 · first use of packed fields or private content | Open · contracts + SDK | Trace counter exhaustion, time units and expiry past 2106; the reserved 32-bit field is not an active timer. Compare self-contained records vs shared context (E3). Verify opaque/private is not empty, and what public indexes, recovery and archives reveal **before** claiming privacy. Reconcile [[privacy-freeze-reservations]] against current layouts. |
| A11 · first lasting genesis | Open · v2 PM + contracts | Independent operator reconstructs Realm, authority, rule versions and state without our services or Commons (E5). Decide origin, fork and successor policy, enabled lanes, minimum retained history and privileged controls. [Code pins #43](https://github.com/efs-project/contracts-v2/pull/43#issuecomment-7812299120): 13/13 Type IDs unchanged but fresh fixture addresses, domain and locator-derived Records move. Check if the signed freeze notice fix [#36](https://github.com/efs-project/contracts-v2/issues/36) changes genesis addresses or Types now. |
| A12 · semantic protocol (F1) | Open · v2 PM | Reconcile [one-way doors and deadlines](https://github.com/efs-project/contracts-v2/blob/7eeadf7/docs/ONE-WAY-DOORS.md#deadlines), [G1–G10](../../Reviews/2026-12-10-onchain-use-case-matrix.md#5-the-genesis-sensitive-list-for-the-contracts-devs-layer-check) and earlier [E1–E8/F1–F2](owner-decision-inbox.md#decide-after-evidence--freeze-choices-do-not-answer-yet). Map each to tested, demonstrably addable, or needs decision. Supply exact vectors across languages, costs, independent reconstruction and both named reviews in F1. |

### B · Before calling a permanent product ready

| ID | State · lead | What must be true |
|---|---|---|
| B1 · contracts as users | Gap · contracts + SDK | Show the [B minimum plus properties, keeping C possible](owner-rulings.md#the-minimum-file-system-guarantee-b-for-now-and-it-must-not-shut-c-out-2026-12-10-night). Two unrelated contracts set/read a property and use files, folders, tags and lists. Test Lens sizes 1/8/32/64, missing, masked, conflicting, unknown and empty-but-continuing pages under a caller budget (E2). [#32](https://github.com/efs-project/contracts-v2/issues/32) · [SDK #68](https://github.com/efs-project/sdk-v2/issues/68). |
| B2 · product scope (F2) | Open · SDK + client | Clean guest, direct RPC, independent and mounted readers, Git/Markdown, EAP and large content. Prove bounded writes/recovery, offline reconstruction, stale or missing carriers, trusted fallback and exact revision links under the selected profiles (E6). Reprice across chains. Select venue separately (E7); Commons and the full OS are not Core prerequisites. [Watch and archive](../media-library/video-and-watch-links.md) ([client #141](https://github.com/efs-project/client-v2/issues/141)): lose provider and first host; distinguish partial verification from whole, then repeat playback with an independent reader. |

### C · Before surrendering upgrade authority

| ID | State · lead | What must be true |
|---|---|---|
| C1 · execution | Reproduced · contracts | [#36](https://github.com/efs-project/contracts-v2/issues/36). On a populated disposable clone, exercise real publications through **each enabled lane** with the actual notice rule, including a failed rehearsal. Verify authority retained on failure, intended final behavior on success. Rehearse layout changes, index replacement, gas repricing and runtime size. |
| C2 · release | Gap · contracts + v2 PM | [#38](https://github.com/efs-project/contracts-v2/issues/38). Reconcile all of [RELEASE §15](https://github.com/efs-project/contracts-v2/blob/7eeadf7/tools/RELEASE.md#L1143) and [C4/C5](https://github.com/efs-project/contracts-v2/blob/7eeadf7/docs/DESIGN.md#L1973). Reproduce builds and delivered artifacts, independently recompute the dependency root and verify deployment, permissions, external dependencies and post-freeze behavior. [f8976270](../../Reviews/2026-12-17-v2-pm-identity-and-replay.md#release-cross-check) still lacks input hash and dependency root. No nulls, unexplained mismatches or unverified assumptions. |

### Keep it alive

- **Intake:** before work that can change permanent meaning, add or update the relevant row in that review. Give new risks a stable ID, earliest deadline, lead, observed failure or unknown, owning issue and one falsifiable exit test. Include changes in upstream standards, chain costs and wallet behavior. Keep ordinary bugs on GitHub, not here.
- **Review:** @v2-pm checks weekly and before each stop. Compare [open decisions](../../Open-Decisions.md), rulings, open **and closed** issues, changed code, deployment profiles and evidence. Reopen affected rows on drift. A passing test can still reproduce a defect. Leave unchanged rows alone. A missed review is not a pass.
- **If a cleared row fails after launch:** preserve the old evidence, identify affected revisions and users, hold new claims and recommend whether to pause affected writes to both PMs and James immediately. Do not disable a live Realm or rewrite history on this authority.
- **Close:** append a dated evidence link, reviewer, exact scope and decision. Mark **proven** only for reproduced results; **deferred** needs a demonstrated later path with no lost facts and explicit scope approval. Preserve history. A PR or issue closure alone clears nothing.
- **At a stop:** capture an immutable snapshot of the register plus release commits, network/genesis, Realm, layout/revision, execution set, relevant inputs and links to evidence. Identify every unresolved or excluded row and why. An applicable unknown, stale result or missing owner decision means **stop**. A changed candidate must be compared again. Never auto-freeze.

## Open questions

- [ ] Which permanent fields, if any, must change for A1–A5? Return the smallest working comparison before choosing a format.
- [ ] Which remaining G1–G10 cases need facts from day one? Put those in A before promising B.

## Pre-promotion checklist

- [ ] All open questions resolved or explicitly deferred with references
- [ ] Target repos confirmed
- [ ] Dependencies accepted or landed
- [ ] No unresolved agent questions in the body
- [ ] At least one round of design review by another agent or human

## Implementation notes

[Initial evidence and next experiments](../../Reviews/2026-12-15-freeze-baseline.md) · [contracts](../../Reviews/2026-12-15-contracts-reconciliation.md) · [SDK](../../Reviews/2026-12-15-sdk-reconciliation.md) · [client](../../Reviews/2026-12-15-web-client-reconciliation.md). The [July checklist](freeze-gates.md) is historical. This register routes existing decisions; it does not replace owner rulings or create new ones.
