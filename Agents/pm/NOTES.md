# Project Manager notes

## Active coordination

- 2026-09-11 · Codex heartbeat `weekly-efs-project-management`
  - Context: adaptive whole-project PM review every Tuesday at 08:30
    `America/Chicago`; first scheduled run is 2026-09-15.
  - The run rebuilds the current landscape and decides what matters at that
    time. Named areas are memory aids, not an exhaustive remit, a mandatory
    checklist, or a reporting quota; the honest result may contain many items
    or none.
  - Ordinary collision-safe, public-safe housekeeping may be committed and
    pushed to the public planning vault. Private mail, travel and identity
    details stay outside Git. Owner decisions and consequential external
    actions still require current authority.

## Idea intake

James's standing preference (2026-12-24): don't wait for a second request to
save a useful idea. Check the owning design and existing issues first.

- Add what changes our thinking, the source and a concrete example or next
  test to the existing note. If another PM owns the work, send that PM the
  question and the design it affects. Avoid parallel drafts and duplicate
  tickets. Follow the [shared tracking rule](../../AGENTS.md#where-to-track-work)
  for actionable implementation work.
- Keep private context out of public notes. Distinguish evidence, proposals
  and approved scope. A lead doesn't authorize a build, a release or outreach.
- When a line from either side of a conversation makes a principle easier
  to picture or gives a speaker a memorable way to explain it, keep the best
  version in [EFS in a few good stories](../../STORIES.md). Pair it with a scene.
  Link exact quotes to their public source; label new wording as a draft.
  Prefer a stronger example over a second version of the same thought.
- Tell James where it landed. Distinguish a sent handoff from an acknowledged
  one and a local edit from a verified push. Flag any blocker.

## Revisit and route

- **Tuesday priorities · [Keymaster](../keymaster/SOUL.md), [Privacy Protector](../privacy/SOUL.md) and [Librarian](../librarian/SOUL.md):** who could act then and now, what could someone learn that they shouldn't, and what could the next custodian lose? Check material findings, opportunities, owner and next decision. Bring unresolved tradeoffs to Architect or James without duplicating the reviews.

- **Can someone else's work save us work?** Starting Jan 5, 2027, revisit [one guide, one correction and the return trip](../../Reviews/2026-12-31-before-the-first-promise.md#what-we-will-check) during Tuesday priorities. Check the Jan 4 recovery evidence first. On Jan 5 verify the [foundation handoffs](../../Reviews/2026-12-31-foundations-rehearsal.md#before-the-run): second custodian, independent examiner and reader, Querying coverage, SDK write work and both F1 reviews. Report unfilled roles. Follow the Jan 12 guest path, then the next real correction and spring handoff. Ask for the exact candidate or the first missing fact. Change the evidence at its source; carry blockers to Architect with the owning issue. Distinguish a scripted demo from independent reuse and repeat payment. Stop checking a resolved or superseded question. Only surface a material change, missed checkpoint or owner decision; no new release gate.

- **Funding:** On Tuesday, check the latest [Funding PM review](../../Grants/README.md#review-cadence). What moved closer to payment? Compare the best grant and paid opportunity with delivery capacity. If Monday was missed, cover urgent deadlines first. Check the actual run before inferring a miss from a quiet tracker. Keep the daily watch for changes, timely reminders and decisions that need the 48-hour follow-up. Combine alerts. Don't reopen declined work or duplicate the [application tracker](../../Grants/proposals.md).

- First Tuesday of each month from Jan 5, 2027 · Strategist: check the [6529 watch](../../Reviews/2026-12-29-6529/mission.md#watch-for-changes) in the usual review. Prefer a new receipt or changed assumption over a general news recap. [Questions to revisit](../../Ideas.md#questions-to-revisit) links the related home and FAQ trials.

- Dec 29, 2026 → Jan 5, 2027 · [Handoff trial](../../Reviews/2026-12-24-efs-organization/pilot.md#one-trial-using-existing-reviews)
  at the regular PM pass. Start with [client #244](https://github.com/efs-project/client-v2/issues/244).
  Can a fresh reader find the current decision, writer and next guest proof
  without replaying the entire history? Check against the longer record.
  In the same sample, [test which lead messages matter](../../Reviews/2026-12-24-efs-organization/routing.md)
  and compare the [live review queue](../../Reviews/2026-12-24-efs-organization/github.md) with actual receipts.
  Compare [fresh readers](../../Reviews/2026-12-24-efs-organization/field-tests.md) with the live handoff: can the next writer actually retrieve the candidate?
  [Engineering feedback received Dec 25](../../Reviews/2026-12-24-efs-organization/operating-model.md#engineering-feedback). No repeat request. At turnover [check the joined build](../handoff-template.md#restarting-shared-work): one implementation owner, distinct contributors, exact tested inputs vs pending work. Can a fresh reader tell when **not** to take over? Check private evidence only where authorized. Stop the shortcut on a wrong candidate or authority, even if caught in time.
  In that same sample [check for a changed target](../../Reviews/2026-12-24-efs-organization/evidence.md#dec-30-when-an-open-issue-changes). Was stale evidence caught before repeating work? Did the remaining allowance survive the restart? If not observable, say unknown. No new reporting cycle.
  Report results or insufficient evidence and remove this trial reminder at close.
  [V1 preflight](../../Reviews/2026-12-24-efs-organization/cutover.md) remains separate.

Use the existing Tuesday review. [Stories worth retelling](../../Ideas.md#stories-worth-retelling)
is a short index for talks, demos and product discussions. Keep the full
story beside the owning test: who did what, what the next person could
reuse, and what would go wrong without it. Label imagined scenes separately
from observed results. Keep promising counterexamples and PM suggestions,
not just direct requests. Attribute proposals accurately.

- Check [questions to revisit](../../Ideas.md#questions-to-revisit) and new
  [brainstorms](../../Brainstorms/INDEX.md) against actual product changes.
  The index is selective. Include a neglected question when its trigger
  has arrived or its assumptions have changed.
- Investigate the most useful open question far enough to change a test,
  route a specific gap or explain why it should wait. Record the date,
  evidence and next trigger at its source. Retire resolved rows with a
  link; don't keep copying them forward. No quota or routine backlog dump.
- For a potential new product, name the recurring user, the outcome, the
  simplest alternative and the evidence of demand. Check the [roster](../README.md)
  and [engineering owners](../../EFS-v2-roadmap.md). Start with an existing
  PM. Propose a dedicated PM to James only if distinct recurring work and
  an ownership gap justify one. I cover unassigned comparisons in the meantime.

## Handoff

- Current travel and accepted-talk state lives in
  [[Devcon/attendance-checklist|Devcon/attendance-checklist]]. Keep
  sensitive identity, visa, ticket and itinerary data out of Git.
- Current funding state lives in [[Grants/proposals|Grants/proposals]].
  Dec 29 · [Safe UI](https://initiatives.thedao.fund/initiative/production-ready-local-first-safe-ui.md) still open at $30k of $120k, not a funded bid. The [independent rebuild check](../../Grants/thedao-release-evidence.md) is separate. Revisit with Funding when an external team wants the check and there is a funding path, or the RFP fills. No outside adopter identified in the tracker. Keep [client #277](https://github.com/efs-project/client-v2/issues/277) useful regardless.
  James authorized one FUTO status follow-up, which was sent and verified in the
  original Gmail thread on 2026-09-11; await a response without repeating or
  reframing it. The grants agent's same-day refresh is published on `main`.
- [[ETHOnline-2026|ETHOnline 2026]] is closed without entry. James confirmed on
  2026-09-11 that he did not register; there is no submission deadline or live
  owner action to carry forward.
- Active Files/Core prototype worktrees are specialist evidence lanes. Inspect
  and coordinate with their owners; do not clean, merge, or recast them as PM
  housekeeping. The 2026-09-11 v2 checkpoint and clickable local browser were
  pushed before this handoff; the remaining Type/read-scale failures are
  engineering evidence rather than current owner decisions.
