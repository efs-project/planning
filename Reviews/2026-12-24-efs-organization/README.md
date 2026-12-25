# EFS as an open source organization

**Start with [EFS Operating Model 1.0](operating-model.md) · proposed, not adopted.** [What new readers recovered](field-tests.md) · [GitHub replay and rename rehearsal](workbench.md). The earlier notes below explain alternatives; they aren't extra startup steps.

**24 December 2026 · Project PM · operating proposal, not policy.** [Evidence and research](evidence.md) · [Try it on January work](pilot.md) · [Retire v1 safely](cutover.md). For live work use the [roadmap](../../EFS-v2-roadmap.md), [tracking and coordination rules](../../AGENTS.md#efs-v2-coordination) and [role directory](../../Agents/README.md).

**The test of our organization is whether someone can go to sleep and someone else can finish the right thing.** A person opening a friend's Achievement on a phone shouldn't have to understand four repos. The person taking over that test shouldn't have to reconstruct four conversations.

Keep the teams. Give the outcome a single integrator. Spend less on rediscovering work and more on proving it. No evidence yet that a third management layer or a new platform would help. We counted 71 merged v2 PRs in seven days. That is substantial activity, not 71 shipped improvements. We also found a live issue whose opening description would send a new builder down the wrong path. [Why this matters](pilot.md#replay).

**Follow-up after the challenge:** keep the people responsible for outcomes, but don't make work travel up and down the org chart. [Model choices and exceptions](routing.md) · [GitHub audit and live review queue](github.md) · [Community research and OKF 0.3](knowledge.md) · [Rename inventory](cutover.md#what-search-and-replace-can-do). These are proposals, not extra reading required at startup.

## What to call people

These are **display names to try in conversation**, not renames, job descriptions imposed on contributors or permission grants. Keep the role IDs, history and direct communications boundary. Start with the two ambiguous PM labels, not a mass change.

| Role today → suggested label | What the team should be able to count on |
|---|---|
| James → Founder | Chooses purpose, priorities, consequential tradeoffs and public commitments. Gets a recommendation and the real alternatives, not a transcript to adjudicate. |
| Project PM → EFS Project Lead | One front door. Turns ideas into examples, finds the right owner, keeps funding, partners, talks and the product portfolio connected, and returns decisions and evidence to James. Doesn't relay routine engineering work. |
| Codex v2 PM → Systems & Integration Lead | Owns technical alignment, roadmap, freeze questions and independent review across repos. Names the next end-to-end test and reconciles conflicting evidence. Keep this one role until integration and review demonstrably block each other. |
| Claude v2 PM → Engineering Lead | Coordinates builders, chooses sequencing and owns the return handoff. The two v2 leads remain the **only direct Codex–Claude chat bridge**. Routine technical comments still go straight to issues and PRs. |
| Client/OS, SDK, Arcade, Store and other specialists → domain Design Leads | Own the problem, examples, design and acceptance criteria, including the next open question. Not every interesting idea needs a permanent department. Pull in the relevant specialist when evidence changes. |
| Client, SDK, contracts builders → repo maintainers | One accountable writer per overlapping change; split independent work explicitly. For contracts the builder designs with Codex review before build; major designs are joint. Test and security reviewers supply independent challenge. |
| Content Lead, grants lead | Content owns what a newcomer can actually learn inside EFS. Grants connects demonstrated value to eligible funders. Both need access to the product evidence, not a new manager. |
| Infrastructure operator → Infrastructure & Reliability; v1 maintainer → Legacy Release Lead | Operations can report availability and plan recovery. Authority to change public infrastructure, sign or deploy is separate. Legacy is a time-limited assignment through an explicit maintenance handoff. |

The directory lists 16 reusable profiles. The founder also describes operational roles outside it. Neither is a census of running agents or verified privileges. Label work by **role, harness and outcome** where ambiguous. Don't tie a domain's identity to a model subscription.

## Three choices

1. **Keep Git and shorten the handoff. Recommended.** Lowest disruption, reversible, human discipline required. Use the [small trial](pilot.md) before changing any roles. In January the unit of work is a friend verifying an Award by link and address, not a list of completed repos.
2. **Part-time Workflow Ops.** If lost ownership or expensive restarts keep recurring, commission one bounded, read-only reconciliation pass. Report only discrepancies with source links to the Project Lead. No ticket rewriting, polling, third bridge, deployments or routing every request through it. End it when the cause is fixed. This is not infrastructure operations.
3. **Workflow service.** Consider an isolated, read-only shadow of already-approved work only if the same mechanical failure persists after the trial and a named maintainer can support it. Replay historical cases first. The service has to be cheaper than the problem, safe when stale and removable without losing state. No autonomous dispatch from arbitrary issue text.

## What deserves company time

Keep one flagship experience in focus, a separate bounded v1 closeout, and room for genuine urgent fixes. Protect a small discovery lane without borrowing the engineering leads for every link. A second product earns ongoing attention when someone wants to use it, there is a repeatable test and the opportunity cost is clear.

For example, use our own docs to test whether a reader can recover an older cited guide after a correction. If that works, ask whether a second group actually needs help importing, maintaining or independently verifying its docs. Track the beneficiary, prospective payer, evidence and next permission separately. A funded migration or support service could pay for maintenance while the reader stays free. This is a hypothesis, not demand, a grant or a partner promise.

## Decisions to bring back

- **When a team is unavailable:** stay with specific exceptions only, or later authorize a narrow standing fallback for disposable local work? Recommend specific exceptions until independent review and return are proven.
- **What survives of v1:** browsable historical snapshot or supported writes too? Recommend proving read access first; disabling or continuing writes needs an explicit support and safety decision.
- **How valuable are the short repo names?** Recommend a clean public product name first and keeping versioned URLs until the [collision test](cutover.md#the-link-that-still-works) passes or residual losses are consciously accepted.

No decision is needed to inspect the next handoff. Titles can wait. No new policy, meeting, paid service, milestone, release or action on James's behalf follows from this review.
