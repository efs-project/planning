# Who actually needs to wake up?

[Organization review](README.md) · [Existing trial](pilot.md) · [GitHub field check](github.md). **Dec 24 follow-up, proposal only.** Applies first to PM observation. No change to [authority or direct chat](../../AGENTS.md#efs-v2-coordination), staffing, required review, model settings or deployment.

**Keep the two leads for decisions. Remove them from delivery of routine messages.** A lead should learn that two readers disagree about one Award, not have to relay a test log to the person who asked for it.

## Change the unit of organization

A human org chart tells James who takes responsibility. An agent needs to know which fact is missing and what would establish it. Keep durable roles for judgment and continuity. Assemble temporary work around the missing fact. Let it end when the evidence arrives.

| Structure | Strength | How it fails here |
|---|---|---|
| Two leads review and relay every delta | Coherence when the system is changing rapidly | Re-reading, waiting, premature “looks good” and corrections; scarce review capacity tied up in acknowledgments |
| A cheap model reads everything and dispatches specialists | May help a large, noisy intake stream | Still pays to read everything, adds a third queue and can silently miss risk. No evidence yet of enough *unclassified* work to pay for it. |
| **Owners pull missing evidence; leads resolve exceptions** | No model required to forward most work. Domain experts see original evidence. | A silent queue can starve. At an existing checkpoint the responsible lead checks for missing or stale evidence; no assumed background subscription. |

Example: the January [guest journey](https://github.com/efs-project/client-v2/issues/244) belongs to the integration lead. One exact synthetic Award; one set of client, SDK and ledger inputs. Can a friend reach the same verdict from a link and an address without a wallet? The SDK owner can check the read basis; the client owner can check the visible result; Content can check that a stranger can follow the instructions. Nobody needs to review all three repos to answer those individual questions. A conflicting verdict, a new trust boundary or an unowned dependency goes to the leads. Joint acceptance still uses the same candidate.

Operationally: check authorization and existing owner first. In the existing issue or PR, name **what would disprove the claim** and link the exact evidence. A pull queue is a reading order for approved work, not permission to self-assign. The Claude lead still sequences writers; Codex specialists can respond directly in GitHub under their assignments. If the work is private, keep private receipts with the leads, never copy them into public GitHub. No new bot, chat channel or orchestration service.

## Cheap collection, strong judgment

Starting choices to test **where available**, not a claim about account entitlements, relative prices or actual usage. Preserve the effective model and effort with private observations, not in a permanent role ID. A shared vault states quality expectations; trusted local settings implement them per tool.

| Work | Starting point | Escalate when |
|---|---|---|
| Compare SHAs, check a link, list stale requests, find a matching test | Git, GitHub filters, existing checks. No LLM if exact. | Missing evidence, contradictory state or a change in authority |
| Sort leads, extract references, summarize a bounded diff | A single focused worker, e.g. Luna or Sonnet at ordinary effort, read-only | Unfamiliar boundary or source ambiguity; never clears a gate |
| Routine implementation, coordination and ordinary specialist review | Opus for engineering coordination; Sol for routine Codex work. Default/medium effort where supported. One owner, existing tests and required review. | No progress after a bounded attempt, changing requirements or a cross-repo mismatch |
| Contract invariants, data identity, reader truth, wallet behavior, offline recovery or durable compatibility | Independent high-effort review; Astra on Codex for difficult integration questions, Opus or Fable for difficult builder-side work. Preserve existing contracts co-design. | A real disagreement needs both leads; a consequential owner choice goes to James |
| Several independent hard questions | Consider Ultra for the bounded investigation, e.g. independent checks of recovery, provenance and UX against one fixture. | Stop when the specified evidence is in. Don't ask another panel to repeat the result. |

**For the current lead threads:** keep Opus as the engineering starting point. Keep Astra available for consequential integration, but compare a strong single-agent setting against always using Ultra. Reserve maximum parallel effort for separable work. If changing a thread's model is awkward, first change which messages reach it. No automatic fallback with less scrutiny on protected work.

[Codex model guide](https://learn.chatgpt.com/docs/models) and [delegation](https://learn.chatgpt.com/docs/agent-configuration/subagents): Ultra can proactively involve subagents; it isn't merely longer individual reasoning. [Claude Code model configuration](https://code.claude.com/docs/en/model-config) differentiates Opus for general engineering, Sonnet for lighter work and Fable for especially hard or long tasks. These are vendor descriptions, not EFS performance results. Pick for the *consequence of being wrong*, not title, file extension or diff size. A small model can add an escalation; it can't waive one.

## An example from Freenet

**Dec 25 comparison for the existing trial.** [Review guidance](https://github.com/freenet/freenet-agent-skills/blob/227258d6e55254e684c3ca124a88fcada20496f7/skills/pr-review/SKILL.md#L75-L98) routes by the actual diff, escalating uncertainty and changes to authority or data. [Debugging guidance](https://github.com/freenet/freenet-agent-skills/blob/227258d6e55254e684c3ca124a88fcada20496f7/skills/systematic-debugging/SKILL.md#L15-L30) asks for the smallest reproduction that still shows the failure. These documents describe a process, not measured savings. Don't copy their skip list: even a version or metadata edit can change an EFS release identity or trust decision.

In the same PM sample, try removing the PR title. Can the reviewer still name the risk, the smallest evidence needed and who can resolve it? Treat [zero meaningful checks](../2026-12-25-freenet-design-checks.md#teach-the-next-builder) as inconclusive even on a successful exit. No added reviewer, new tool, review waiver or second trial.

## A paper replay, not a live change

Three examples from the public record:

- **No lead relay:** spacing on a non-interactive information card with a checked visual comparison can stay with the maintainer and normal domain reviewer. A styling change hiding an issuer warning, fee, focus indicator or signing action is a different case. This contrast is illustrative; the [Dec 21 Open address case](https://github.com/efs-project/planning/blob/70c7e4acf0d8b46bc99eafe4c11cc2a7199a5c22/Reviews/2026-12-12-pm-to-codex-work-handoff.md#L249-L255) actually showed how a small interaction could outlive focus. Keep the negative test.
- **Lead intervention:** [06:22 → 06:47, Dec 21](https://github.com/efs-project/planning/blob/70c7e4acf0d8b46bc99eafe4c11cc2a7199a5c22/Reviews/2026-12-12-pm-to-codex-work-handoff.md#L140-L158) records an initial verifier assessment superseded by independent counterexamples. Preserve that second read. During review, say “review requested” once, not a provisional all-clear and then a correction. A newly found false positive merits an immediate hold. These were local findings, not deployed incidents.
- **No repeat review from the same evidence:** [SDK #98](https://github.com/efs-project/sdk-v2/pull/98#issuecomment-7888061278) already has a review specifying head, base, exercised control and CI condition. Link it. A different head, changed dependency or failing check reopens the affected question; unchanged green evidence does not require two PM summaries.

[SWE-Router](https://arxiv.org/html/2607.00053v1) studies escalation after exploratory work on measurable coding tasks. A [preliminary study of 601 PRs](https://conf.researchr.org/details/splash-issta-2026/splash-issta-2026-student-research-competition/19/Knowing-When-a-Cheap-Model-Is-Enough-An-Information-Limit-on-Pre-Review-Cost-Routing) found it hard to predict when cheaper review was sufficient. Neither establishes what EFS can safely skip. Route fact collection cheaply; keep responsibility for a risky verdict with a qualified independent reviewer.

**Use the same [PM sample](pilot.md#one-trial-using-existing-reviews), not a second experiment.** For each decisive message mark: evidence only, specialist question, cross-team decision or founder decision. Would anything have stalled if the leads had seen just the decision and the evidence link? Count avoidable relays, missing escalations, changes of mind and rework. Compare all-in usage per verified outcome including fresh context, retries, subsidiary work and review **within each provider** where measured. A message count isn't usage. Stop on any missed gate. No automated classifier, paid benchmark or model change approved.

**Counting rule:** only count an avoidable relay if the same recipient demonstrably had the same information on that candidate in time, with no new assignment, evidence, acknowledgment required, hold or decision. A public link alone does not establish delivery. Missing private context is **unknown**, not savings; don't collect private chats to score this. Never suppress a time-sensitive stop during a trial.

For the [pilot comparison](pilot.md#one-trial-using-existing-reviews), match the same risk class, scope and availability of inputs. Require observed counts on both routes for the metric being compared. If absent, replay both routes against one frozen set of sources available at that time and label it a simulation, not historical savings. A simulation can rule a shortcut out, not count toward adoption. With fewer than two comparable observed cases, don't promote the change.
