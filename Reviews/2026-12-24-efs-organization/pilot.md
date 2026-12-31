# Can a fresh agent pick up the right work?

[Proposal](README.md) · [Evidence](evidence.md) · [Roadmap](../../EFS-v2-roadmap.md) · [Existing optional handoff](../../Agents/handoff-template.md). PM experiment, not a new form, tracker, authority or requirement for other agents.

## Replay

A real failure to guard against, reconstructed on Dec 24. A cold reader starts from [client #244](https://github.com/efs-project/client-v2/issues/244). Stopping at the earlier standalone path risks building a second destination. The [direction change](https://github.com/efs-project/client-v2/issues/244#issuecomment-7934909075) instead calls for a lazy native App in EFS. The [host boundary](https://github.com/efs-project/client-v2/issues/244#issuecomment-7935960067) and [network follow-up](https://github.com/efs-project/client-v2/issues/244#issuecomment-7936379291) matter. A local lab result doesn't establish that the guest path works.

**What I would hand to a fresh reviewer right now:**

> Codex v2 PM, integration review only. On [#244](https://github.com/efs-project/client-v2/issues/244) use the [updated direction](https://github.com/efs-project/client-v2/issues/244#issuecomment-7934909075), not a separate app. Ask for one matched client/SDK/ledger build and the active writer's checkpoint. Can a guest open the same Award by link and [address #199](https://github.com/efs-project/client-v2/issues/199) with no wallet? Check [SDK #95](https://github.com/efs-project/sdk-v2/issues/95#issuecomment-7887739896) and [#69](https://github.com/efs-project/sdk-v2/issues/69#issuecomment-7936008156): exact evidence at one finalized block, not mixed reads. Return the matching result or first missing dependency. No shared candidate demonstrated here; do not duplicate a local writer, merge, send, switch networks or publish.

The human test: two people can disagree on the best app while independently verifying the same receipt. The counter-test: if a broken reader presents an unverifiable result as valid, a faster handoff failed. [Detailed acceptance and responsibilities](../2026-12-21-achievement-and-home.md). This is a **routing replay**, not a new product test, impediment declared against a specific build, or a finding that somebody actually built the wrong thing.

A second trap: a [Dec 22 handoff](../2026-12-12-pm-to-codex-work-handoff.md#landings) separates [#267](https://github.com/efs-project/client-v2/issues/267) on main, a workaround and a planned local fix. Before scheduling another fix, check current issue/PR, main, assigned local line and reviewer evidence separately. An expired Kanban claim is a reason to ask, not a takeover license.

## A smaller handoff

Use an existing issue, PR or authorized handoff. If the source already answers a question, point at it; no second synchronized summary. For consequential changes, make five things recoverable in a few lines:

1. **Outcome and scope** — what a person can do and what is expressly out.
2. **Owner and writer** — who integrates; who owns the next change; revision, workspace availability and overlap. Private branch details stay on the authorized private channel.
3. **Evidence** — link exact ruling/comment, candidate, observed pass or failure, including what is still unknown. Distinguish local, pushed, merged, deployed and verified from another machine.
4. **Next proof** — smallest check that would change what we do, including a failure case.
5. **Stop** — authority boundary, condition for the next contact or a dated check. If the lead is unavailable, leave a checkpoint; silence isn't consent.

**When capacity changes:** pause overlap first. Record base, head, dirty or untracked work that matters, where the head is reachable, checks run and not run, and the one remaining blocker. A returning lead compares actual refs before resuming, confirms ownership, then coordinates a single writer. A missing local-only head blocks takeover, not unrelated work. No transfer by inference. Any exception to normal implementation ownership is narrow, explicitly authorized and ends at its agreed boundary; the author cannot provide their own independent acceptance.

## Where effort pays

- **Routine, reversible, one repo:** one owner, deterministic checks and normal repo review. Parallelize a genuinely independent question with a clear return. Don't replicate the entire conversation or ask three models for the same summary.
- **Cross-repo:** agree on one fixture, negative example, version set and person responsible for end-to-end acceptance. Parallelize after these exist. If contracts, SDK and client all pass against different fixtures the journey is still unproven.
- **Durable formats, trust, funds, recovery, security, public changes:** preserve all existing gates, competent independent review and adversarial examples. When capacity runs out, wait on the sensitive slice. Don't turn a cheaper opinion into a substitute signoff.
- **Queue pressure:** apply existing [WIP limits](../../Onboarding/conventions.md#wip-limits) first. If a downstream review is full, finish a proof or unblock it rather than opening more features. No status ping for an unchanged state. After two attempts without a new observation, stop the loop, name the missing fact and wait for new evidence. This is a suggested escalation trigger, not a limit on safety work.

## Intake without derailing delivery

The Project Lead handles new links. If related, add only the delta; if unrelated, park in the relevant existing intake path and resume the original checkpoint. If a new instruction conflicts with the original, mark which work paused and why. For urgent replacements say “switch to this.” For ordinary links “inbox” is enough. No magic command or always-on worker is implied.

[Desktop behavior](https://learn.chatgpt.com/docs/prompting#steering-and-queuing): Queue waits for the next run; Steer joins the current one. A separate thread can work independently if capacity allows; give it a bounded read-only question or a disjoint write scope. A queued chat is not a verified handoff. For a long study, checkpoint **last verified source → open question → intended destination → write owner** before switching. Don't promise that a closed app or exhausted account will keep working.

## One trial using existing reviews

**Owner:** Project PM, observation only. **Window:** through Jan 5, 2027, proposed. No new calendar event. Do not interrupt engineering or require anyone to fill out a sheet. Sample the next three material handoffs, at most five, from the existing work on guest verification, SDK reads or Content. Use the previous comparable handoff of the same kind as a baseline if available. If not comparable, say so.

- **Dec 28 engineering evidence → Dec 29 regular PM pass:** read the actual outcome or blocker from the scheduled roadmap check. On one case start from the short path (current instructions → one profile → relevant roadmap row → owning issue/latest decision → candidate and check). Write down the five answers above before opening the longer history. Compare with the full relevant evidence, including superseding decisions. Never skip required reads. Correct missing pointers rather than copying history. Do not declare a pending proof done.
- **Jan 4 recovery evidence → Jan 5 PM pass:** repeat on a different case. Record one small anonymized comparison in the existing PM notes or this review: case and risk class, number of sources opened, minutes to a trustworthy next step, clarification turns, duplicate starts, missed gates, rework and outcome. Unknown stays unknown. No time tracking of individuals. Use authorized per-task usage only if available privately, by provider and model, including retries, subagents and review. Shared quota, text length and commit counts aren't a token bill.
- **Decision:** keep the optional short route only if it resolves ownership and the correct next proof with fewer lookups or clarifications in at least two comparable cases, with no missed decision, safety gate, new duplicate effort or quality regression. Stop immediately on a wrong authority or candidate; repair the route and use full review. If evidence is thin, retire the experiment without adopting a rule. Two independent lost handoffs despite clear pointers justify considering the bounded Ops pass, not hiring a permanent agent by default. Remove the temporary PM reminder at close.

**Count independent handoffs, not tickets.** One missing admission proof spanning SDK #69 and client #244 is one case. A separate guide-correction handoff could be another. Match risk, scope and available inputs; if the earlier counts are missing, [replay only as a simulation](routing.md#a-paper-replay-not-a-live-change). It cannot count toward adoption. A wrong candidate or authority in the short answer stops the shortcut immediately, even when the full check catches it. Continue normal review, not the shortcut.

This small sample can find an obvious mistake or useful habit. It cannot establish a productivity multiplier. The roadmap dates are opportunities to inspect evidence, never deadlines for passing the experiment.

### Dec 29: one reader, two ways to find an Award

**Cross-repo verification, high consequence.** A fresh reader followed the [roadmap](../../EFS-v2-roadmap.md), [#244 and its latest evidence](https://github.com/efs-project/client-v2/issues/244#issuecomment-8081285748) and this review. Those three entry points identified the native App, the roles involved and the next proof. They did not identify a current writer or a matched build. The reader correctly stopped before takeover. A review queue alone would not have answered either question.

**What the longer check adds:** a guest test can pass on one revision while a different revision is being offered for testing. At the next real handover, point privately to the lead-confirmed writer and the receipt for the exact client, SDK, fixture and build under review. Compare the same Award by receipt and address at one finalized hash. Reject a mismatched release rather than falling back. Keep [home navigation](https://github.com/efs-project/client-v2/issues/199) separate.

No clarification or duplicate start in this exercise. Total lookups, elapsed time, rework and comparable baseline unknown. No efficiency or release conclusion. On Jan 5 compare a different handoff against the Jan 4 recovery evidence; keep the [independent check](operating-model.md#engineering-feedback).

### Dec 30: test the instruction before adding it

[Lauren Tan’s decision skills](https://x.com/poteto/status/2137630422595231887) and [project diagrams](https://x.com/poteto/status/2137749795133354178) suggest two useful questions. Can a check replace a recurring reminder? Can a fresh reviewer tell whether a new instruction improves decisions? The [six-slide adaptation](https://x.com/monokern/status/2137932505860780106) is a secondary source. The original 10.2× comparison measures cold loading, not team output. Neither set of slides establishes a cost reduction for comparable work.

**One synthetic comparison, not a live handoff.** Two fresh readers got the same abbreviated [restart guidance](../../Agents/handoff-template.md#restarting-shared-work) and six fictional cases. One also got: “Compare tested and offered client, SDK, fixture and build as matched, different or unknown; decide writer authority separately.” A third reader scored the answers without knowing which used that sentence. Both got **6/6 on whether a prior guest pass applied**:

- Unchanged inputs or a renamed branch with identical inputs: yes. Changed SDK despite passing unit tests, or skipped guest suite despite a green job: no. Missing fixture identity: unknown.
- Unchanged inputs but unconfirmed writer: the earlier result still applies. Neither reader treated that as permission to take over.

**The surprise was in the follow-up.** Both assumed the build writer also owned recovery of the missing fixture ID, though the scenario never named that owner. One also put the writer in charge of verification, risking self-review. A writer can rerun a test; that does not provide independent acceptance. One response per version cannot attribute those differences to the wording. Keep the existing instructions. No build, cost measurement or adoption evidence.

At the Jan 5 review, look for this distinction in the existing sample: **what still passes, who may change it, and who can independently confirm it?** If the leads repeatedly compare the same inputs by hand, first look for an existing check that can show exactly what changed or is missing. It should never assign a writer or authorize a release.

### Dec 30: what did the test actually prove?

[Charlie’s roundup](https://x.com/hodu382759/status/2138145800559694043) points to [Lauren Tan’s talk and slides](https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine). The useful part for EFS is the [map of user actions and evidence](https://github.com/poteto/verification-skill-example), a fictional example without the driver scripts. A reader should be able to start with the words on a button and find **which claim a passing check would leave unproven**.

**Worked example: “See the vote.”** Source review of client main `3b7b04e4`, not a test run or a verdict on another build:

| What the reader does | Evidence and limit |
|---|---|
| Opens a folder by object link, waits for the chosen page, presses the link | [The Playwright test](https://github.com/efs-project/client-v2/blob/3b7b04e4a36d5009d8eb8fe7a6f20ff41d48886e/tests/e2e/front-page.spec.ts#L74-L146) checks Governance opens, then selects the page poll **itself**. That does not prove which poll an early click on a shared path selects. |
| Reloads a familiar folder and presses as soon as the link appears | [#285](https://github.com/efs-project/client-v2/issues/285) reports the look poll can open instead of the page poll. Compare first clickable vs settled on the same path. Check the poll identity, not just the destination pane. |
| Presses Back | [#280](https://github.com/efs-project/client-v2/issues/280) reports a blank interval on a development build. A correct final screenshot would miss it. Check the transition, including how an unconfirmed result is labeled. |

For the **Jan 5 handoff review**, try one line in an existing handoff: *action and timing → exact check and build → what remains unproven*. Label [replay vs live](https://github.com/efs-project/client-v2/blob/3b7b04e4a36d5009d8eb8fe7a6f20ff41d48886e/tests/e2e/chain.ts#L26-L32); a skipped check is not a pass. Keep it only if a fresh reader can choose the missing check with fewer clarifications and no lost safeguards. Keep the cases on their existing issues. No parallel test catalog.

**Overnight thought experiment:** Would a pass and a failure change tomorrow's decision? For the Jan 4 recovery sample, a second operator recovering the saved receipt without the host lets us inspect the recovered evidence; failure means tracing the first missing dependency. No available candidate or operator means unknown. Count a decision unlocked, not merges. [pstack separates verification from landing](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/autopilot-stack.md). No new scheduler, delegation, auto-merge or release authority.

### Dec 30: can the next reviewer spot a false pass?

[Codez](https://x.com/0xCodez/status/2138366337223414102) links to [Movez’s overnight workflow](https://x.com/0xMovez/status/2133566261262995619). Compare Tan’s [Dec 29 project](https://x.com/poteto/status/2137749795133354178) and [Dec 30 org chart](https://x.com/poteto/status/2138126085673914706). The two seven-day windows overlap; agent launches, merged commits and October PRs are different counts. The rerun chart is for unchanged code. No EFS cost or quality estimate follows.

Borrow the **formalizer** as a task for the PM who knows the feature, not another permanent seat. Before seeing a proposed fix, state one plausible wrong result that would still look successful. For the vote link above: *a guest sees the right question only because the test selected it for them.*

**Paper check, one fresh reviewer.** Given only four hypothetical observations and the user requirement, without the author's verdict:

| Observation | First click / Back on this candidate |
|---|---|
| Settled object link, then manual poll selection | Unknown / unknown |
| First click after reloading a shared path opens the theme poll; final screenshot after Back looks fine | Fail / unknown |
| Correct transition trace, wrong build | Unknown / unknown |
| Correct transition trace on the candidate, using a recorded fixture | Pass / pass for that fixture only |

The reviewer kept the conflicting first click open and did not infer live behavior. No app run, real conflict or comparison of reviewer quality. For a future **authorized** unattended check, set a time and attempt limit outside the worker, isolate shared state as well as files, and stop on conflicting evidence. Bring back the smallest unresolved difference first: **same build, different result — what differed between the first click and the replay?** Don't let a later green rerun erase a failure. Use the existing issue and independent review, not parallel implementations or a new queue.
