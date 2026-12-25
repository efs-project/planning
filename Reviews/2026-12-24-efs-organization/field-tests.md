# What survived a restart?

**24 Dec 2026 · [Proposed model](operating-model.md) · [Operations replay](workbench.md).** Read-only discovery against planning [1e96ef0](https://github.com/efs-project/planning/tree/1e96ef091696910ad13a4636d4ae9735b8d8ae40), except the explicit retest. No production exercise. The reviewers were separate Codex contexts, not different vendors or external auditors.

## Remove chat and see where the next person stops

Three fresh readers, no saved conversation, at most six planning documents each, root README or AGENTS first, no organization studies or implementation repos. They chose their own routes. We asked for consequences, not summaries. Unknown was better than guessing.

| Reader | Recovered | Where it broke |
|---|---|---|
| Guest verification · 6 files | Goal, cold phone by link and address, mismatch despite matching IDs, one-block evidence, roles, stop before publication | Couldn't establish a replacement writer or fetchable integrated head. Lab coverage is not the user test. Flagged SDK wording. |
| Legacy closeout · 6 | Correct v1/v2 distinction, risk of reusing paths, ordinary vs private issue route, no takeover | Picked up a [merged docs PR](https://github.com/efs-project/contracts/pull/42) as board work. Also noticed the SDK contradiction. |
| Content · 6 | Guide, videos, local preview, older citation and need for publisher approval | Found a historical preview reference but no directory entry or proof the current pack could be fetched. |

**Check outside the brief.** [SDK #1](https://github.com/efs-project/sdk/pull/1) merged Sept 21 UTC. The scaffold clue in planning AGENTS was obsolete. Contracts #42 merged Oct 27; moved its documentation card to Done, not the repos. Added a Content brief pointer, not a made-up role ID. A fresh reader of the edited route found all three corrections and kept the release boundary. It still wasn't obvious to look for a brief without a profile, so the starting pointer now mentions both. This retest was prompted, not an estimate of general success.

The important difference is between **knowing what to do** and **having what you need to do it**. A handoff should say whether another operator can retrieve the exact candidate. For unpublished material, name the custodian and the blocker, not a private path. Never push somebody else's work to make the handoff look green.

## Is the format buying us anything?

Two more fresh readers each received just an index and five identical excerpts, no other source access, and the same question about the current job, proof, owner and stop. One edition used [OKF 0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/527e81aff55992be21507e97004286789126f88c/SPEC.md), the other stripped only the YAML. The former was roughly 600 whitespace-separated words including source URLs. This was a retrieval test, not a full conformance check.

Recreate in a disposable directory from the pinned revision above: root `index.md` declares `okf_version: "0.3"`, lists the five local files in order and says “draft excerpts, not current authority.” Each concept has the indicated `type`, `status: draft`, a pinned source link and the source text below with relative Markdown links expanded to the same revision.

| File / type | Original excerpt |
|---|---|
| priority / Goal | Milestones.md lines 12–19 |
| app / Design | Reviews/2026-12-21-achievement-and-home.md line 7 |
| delivery / Review | EFS-v2-roadmap.md lines 13–15 |
| test / Test | Reviews/2026-12-24-receipt-continuity.md line 26 |
| gate / Gate | Designs/efsv2/freeze-register.md line 55 |

Both distinguished native from standalone, named the two release controls and missing join, identified owners, and refused to infer replacement or release authority. Both saw the limitation of local navigation. Neither had to find a superseding ruling in the wild. The delivery excerpt's “I” needs the roadmap byline; use the named integrator in the test note. **Good selection helped; no demonstrated advantage for YAML.** Keep Markdown. Retry [the interchange idea](knowledge.md#a-small-interchange-test) with a real downstream consumer, revision change and stale conflicting copy before maintaining an exporter.

## Memory with an exit

From `git ls-files` at the same revision: **999 Markdown files**. Starting at README and AGENTS, following one then two hops reached 37 then 302 files including the roots. 111 had no recognized inbound edge from another Markdown file. This simple scan recognizes inline relative .md targets and path or unique-stem wiki links, strips aliases/fragments, includes examples and misses raw paths, external links, generated navigation and folder browsing. It flags candidates, not lost work. FJ-26 in [Owner Inbox](../../Owner-Inbox.md) actually mentions the migration prototype as plain text.

Five December review notes surfaced. **Recover the question, not a new task list:**

- Before v1 closeout read the [old browser rehearsal](../2026-12-04-v1-browser-run-73-74-75.md), [parity work through a v1 user's eyes](../2026-12-04-client-v2-v1-eyes-review.md) and [gateway observations](../2026-12-04-contracts-v2-gateway-tools-hunt.md) alongside the [parity matrix](../2026-12-04-v1-v2-parity-matrix.md). Check today's PR heads and issues before reusing any result. Historical findings are not newly confirmed bugs.
- If someone proposes moving content, recover the [whitepapers experiment](../2026-12-04-v1-to-v2-migration-prototype.md). Who can preserve authorship, and how would a reader verify both versions? The experiment did not transfer public data.
- Before imposing an approval step, revisit the [rules review](../2026-12-10-rules-review.md) and [Dec 10 decisions](../../Decisions.md). What actual harm does it prevent? If a process catches nothing, remove the process, not the underlying safety check.

Use [Questions to revisit](../../Ideas.md#questions-to-revisit) for research with a trigger. The PM watches the next relevant change, not a new weekly reread of every idea. Several apparent broken links live inside historical examples; don't rewrite history based on a pattern match.

## Independent design challenge

Three contexts designed without seeing the plan: two open prompts on cost and reliability, one explicitly asked to challenge a queue. They then reviewed the competing proposals. This is structured dissent, not three independent votes, a live trial or proof of savings.

| Topology | What survives the challenge | How it fails alone |
|---|---|---|
| Two department heads | Escalate a real cross-system tradeoff and preserve independent judgment. | Every receipt waits for two expensive inboxes. A missing provider stalls even harmless work. |
| Pull from GitHub | Self-contained work has a discoverable owner and test. | An open ticket doesn't prove availability, authority or that nobody has a local branch. |
| Temporary outcome team | One person answers “did the friend see it?” End the team after evidence or a named blocker. | Repeated rediscovery, late compatibility regressions, vanished reasons for rejecting alternatives. |
| Event-driven | Reread the exact candidate when evidence changes. | Duplicate, reordered or self-authorizing requests. [Routing replay](workbench.md). |
| Federation of maintainers | Carry the guarantee across releases. Consult the affected specialist when it changes. | Three independently green repos, one broken user journey. Nobody pays for the integration gap. |

The dissent changed the recommendation: **give continuity to an interface promise, not a permanent committee per product**. The discriminating exercise is an older record that a new SDK decodes differently while the client still looks correct. Hide the builder's explanation; can the next reader recover the intended behavior, a rejecting fixture and the responsible reviewer? If not, strengthen stewardship. If each repo passes and the phone fails, strengthen integration. Don't add another management layer for both.

## What to measure privately

This study establishes no provider comparison, project bill, cost per outcome or evidence of waste. Never publish account or conversation data. For repeatability use only relevant task counters: bound the time window, difference cumulative usage within a session, ignore duplicates, flag resets and missing baselines, separate cached input, other input and output. Don't sum cumulative snapshots. Count delegation separately only when not already included.

During the proposed [observation](pilot.md#one-trial-using-existing-reviews), compare with a similarly risky task. Did another review change the result? Which lookup repeated without a state change? Did the successor need an extra message or lose a gate? Count the whole route including rework. At the next normal lead exchange ask for comparable aggregates if available; otherwise mark unknown. The first cheap experiment is a targeted diff and one counterexample in place of rereading an entire history. Keep the full source accessible.
