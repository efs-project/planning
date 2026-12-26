# EFS Operating Model 1.0

**24 Dec 2026 · Project PM · proposal for review.** [Today's actual rules](../../AGENTS.md#efs-v2-coordination) · [priorities](../../EFS-v2-roadmap.md) · [read-only rehearsals](field-tests.md) · [GitHub and migration rehearsal](workbench.md) · [earlier options](README.md). No role, model, permission, project or release changed by this proposal.

**Keep the people who remember the promises. Assemble a team for the next thing someone should be able to do.**

A friend gets a link, opens it on a phone and sees the same Achievement they find by address. Nobody should need to know which three repos made that possible. If the person who built it disappears tomorrow, someone should still be able to tell which part worked, what they need to reproduce it and who can say yes.

## The smallest organization that could do that

- **James** chooses the destination, funding, consequential tradeoffs and public commitments. The **Project PM** takes incoming ideas, keeps one portfolio, and brings back a recommendation, evidence and the smallest decision needed. You can keep sending links. Capture a useful example in [Ideas](../../Ideas.md), attach it to existing work or let it go. Preserve the current handoff before switching tasks. A chat isn't a guaranteed background worker.
- **Codex v2 PM** integrates the outcome and coordinates independent design review. **Claude v2 PM** coordinates implementation and confirms who's writing where. Only these two v2 PMs may chat directly across teams. Use issues, PRs and Git for routine technical work. Contracts retain joint design and pre-build review. Keep [role IDs](../../Agents/README.md); try “Systems & Integration” and “Engineering” as spoken labels, not new agents.
- **Continuing specialists** remember the guarantees at the seams. For this case: contracts and Achievements own what counts, SDK owns evidence at one chain state, protected send and reconciliation, client owns the walletless experience and transaction review. The client and SDK leads check the claim boundary together. Content owns the explanation. Ask each for the affected guarantee and a counterexample, not a second report. Name one writer for the combined build, with one writer per contributing branch. Keep independent acceptance separate. The temporary team ends when the proof or named blocker is recorded.

## How a change travels

1. Start with the user's test on the existing owning issue. Link design and other tickets where work actually differs. Name the integrator and who owns the next missing result. Use the [board](../../Kanban.md) for existing coordination commitments, not a mirror of every PR.
2. Check the current decision and actual candidate before taking work. A role is not a branch assignment. A notification prompts a fresh read, never an authorization. Leave evidence on the PR at the reviewed head; keep the cross-repo outcome on the issue. If only one repo passes, say which.
3. Ask a specialist about a specific failed assumption. Escalate a disagreement as two predictions and one test. If a test can't settle it, route the tradeoff to its decision owner. No “noted” relays. After two exchanges with no new evidence, identify the missing input and wait. If an owner must decide now, go straight there.
4. At a real transition, leave enough for someone else to restart. Use a paragraph on the existing record; don't make a form. Advance only the claim that the evidence supports.

### A real handoff, not an assignment

> [Client #244](https://github.com/efs-project/client-v2/issues/244), planning [1e96ef0](https://github.com/efs-project/planning/tree/1e96ef091696910ad13a4636d4ae9735b8d8ae40). Native app, not the standalone lab. **Local only:** navigation and lab controls, no integrated candidate established by this snapshot. Next: client + SDK, Codex v2 PM integrates. Reconcile [admission lookup](https://github.com/efs-project/sdk-v2/issues/69) at one verified block; on a cold phone accept the matching announcement by link and address, reject the [other release even with matching IDs](../2026-12-24-receipt-continuity.md#next-proofs-and-owners). A missing read must not trigger another claim. Actual writer, recoverable head and independent result: **confirm before resuming**. No release authority.

For actual writer turnover add **base → head, branch and reachability, uncommitted work at risk, checks run/skipped, next owner and end of any exception**. Keep private recovery locations private. If the head or working diff is missing, recover with its owner; don't start a competing version. A provider outage changes capacity, not authority. Continue independent review or other authorized work. A specific implementation exception needs explicit scope; restore the normal split on return by reconciling actual refs and confirming one writer, with independent review of the exception.

## Where to spend attention

Use deterministic lookups for status, one capable specialist for a bounded change, stronger independent review for interfaces, trust, money, recovery and permanent data. A cosmetic change that can hide the signer is not cosmetic. [Model tradeoffs](routing.md) are hypotheses. Don't downgrade the two leads to routers; remove routing from their workload. Don't pay for a committee to agree with a test.

| Need | First owner and trigger | When to add capacity |
|---|---|---|
| Product and documentation | Project PM + domain owner when a real user story changes priorities. Content owns examples and education. | A second real audience with a repeatable support need can justify a dedicated developer relations or product lead. |
| Community and partnerships | PM commissions a narrow listening pass on a concrete problem. Return a useful example or unsent contribution, with source. | Repeat if people actually engage or use the result. Separate permission for accounts, contact and posts. |
| Funding | Grants specialist checks eligibility, dates and evidence; PM connects a fundable outcome to the roadmap. | Reuse the existing review cadence. James decides asks, submissions and promises. |
| Quality and operations | Existing test/security roles reproduce high-risk claims. Infrastructure operator handles approved operational tasks, not product decisions. | Repeated failed handoffs justify a short read-only workflow audit. No new permanent dispatcher or unattended actions. |

## Engineering feedback

**Dec 25 feedback via the v2 leads · incorporated Dec 26.** A branch list tells us where code exists, not who is assembling the version a person will try. Two teams can respect every branch boundary and still build the same thing twice. A passing preview can use a different base from the intended build.

Project PM will use the [restart guidance](../../Agents/handoff-template.md#restarting-shared-work) at real transfers: **one writer responsible for the combined result**, named contributors for separate parts, and an independent reviewer. When some evidence cannot travel on the issue, keep a short private checkpoint pointing to the original evidence. Confirm the next writer can actually retrieve it. If not, the handoff is incomplete.

The useful saving is skipping an unchanged relay, not the second read. Engineering identified cases where an independent reviewer found problems after a first pass. Keep that review for sends and recovery. This feedback is not adoption of the wider model.

## Next review

Use [the proposed Dec 29–Jan 5 observation](pilot.md#one-trial-using-existing-reviews). No extra meeting. PM compares three to five real handoffs against comparable predecessors, including misses and unknowns. Keep a shorter route only with improvements in two independent, observed comparisons and no lost authority, quality or recovery. A wrong candidate or authority stops the shortcut even if caught before action. Simulations cannot qualify it. If the evidence is thin, let the trial end. This is not a trial of lower review standards.

Compare private usage evidence only where available. Project PM reconciles objections and brings actual policy choices to James. **No response is not agreement.**
