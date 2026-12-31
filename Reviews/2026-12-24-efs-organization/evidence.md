# What we checked and what transfers

[Operating proposal](README.md) · [Trial](pilot.md) · [Cutover](cutover.md). Observed 24 Dec 2026. Public GitHub, planning and primary sources. Counts are descriptive; the founder's account of roles is not an audit of permissions, utilization or spending.

## Local evidence

The engineering [roadmap](../../EFS-v2-roadmap.md) is more informative than either a thread title or an issue count. It names integration, acceptance, Content, the recording-network decision and the difference between a local proof and a launch. [Current coordination rules](../../AGENTS.md#efs-v2-coordination) and [role profiles](../../Agents/README.md) already solve much of the organizational design. See [earlier research](../../Architecture/agent-coordination-prior-art.md) and the [September role review](../2026-09-03-agent-role-system/README.md) as history, not instructions to restore obsolete ceremony.

**Public repositories at about 13:11 UTC.** Open columns are a snapshot; activity covers Dec 17–23 inclusive UTC. Links are live, not frozen reports.

| Repo | Open issues excluding PRs | Open PRs (draft) | Merged PRs | Commits reachable on main in window |
|---|---:|---:|---:|---:|
| [client-v2](https://github.com/efs-project/client-v2/pulls) | 66 | 3 (1) | 44 | 172 |
| [sdk-v2](https://github.com/efs-project/sdk-v2/pulls) | 16 | 5 (4) | 12 | 89 |
| [contracts-v2](https://github.com/efs-project/contracts-v2/pulls) | 14 | 1 (1) | 15 | 46 |
| Total | 96 | 9 (6) | 71 | 307 |

Zero of the 96 had GitHub assignees. The other three PRs were dependency updates. Neither proves missing owners or a queue of features waiting on review. Ownership is often recorded by role in other places. A named next reviewer on a live cross-repo decision is more useful than mass assigning bot accounts. Open PRs omit local and unpushed work. Commits include merges and branch history, not independent releases, agent calls, person-hours or end-user impact.

Recheck via GitHub REST under each repo: paginate open issues (exclude objects with `pull_request`; inspect `assignees`), open pulls (draft, author), closed pulls ordered by latest update (filter `merged_at` to the week, continue until before window), commits on main filtered by dates (distinct SHA). Always recheck the actual head and required reviews before acting.

**The coordination surface at [fec1d99](https://github.com/efs-project/planning/tree/fec1d999c2ca81253b7776db9012c91693604cb3):**

- 1,148 tracked files; 991 Markdown, including 616 under Reviews, 184 Designs, 52 Brainstorms and 26 Agents. History isn't itself a problem. Having to reread it to know what to do would be.
- In the same seven UTC days, 111 non-merge planning commits. 90 touched the status log, 59 the Dec 12 engineering handoff, 15 Kanban and 14 the roadmap. Counts overlap. Some writes are required. These are likely places for collisions, not measured merge conflicts.
- The status log and handoff measured 32,632 and 80,851 words respectively. At that revision, `tail -n 5` of the former yielded 170 words and lines 56–68 of the latter 295 (`wc -w`). The latter slice finds a Dec 22 report inside a Dec 12 file. Neither excerpt is sufficient alone; check relevant newer rows, head, issue and ruling. The contrast measures retrieval scope, **not actual tokens or savings**.
- `scripts/stale-cards.sh` flagged a Dec 16 expiry on the earlier Humanode release claim. The [January integration thread](https://github.com/efs-project/client-v2/issues/244#issuecomment-7934909075) shows newer v2 work, not that the older claim was renewed or abandoned. Check with the owner. The old onboarding PM path and the claim that planning was the sole coordination surface conflicted with current practice. Correcting those pointers is safer than rewriting the board or moving files.

Use `git ls-files`, `git log --no-merges` with the UTC bounds and path filters, then inspect the changed text. Keep the mandatory status line. Read recent relevant entries and search by issue, outcome and role, not filename date alone. Link the authoritative comment when a decision supersedes an older one. If this fails repeatedly, consider a short maintained top section in the existing handoff with the two leads' agreement. Don't add a new mandatory index or prune history for cosmetic reasons.

## Research that could change the recommendation

### When does a second agent earn its keep?

- [Scaling agent systems](https://arxiv.org/html/2512.08296v3) tested 260 configurations across six benchmarks. Coordination helped divisible work much more than sequential planning; some setups got considerably worse. **For EFS:** parallelize independent evidence collection, not several attempts to settle the same evolving interface. No universal team size follows.
- [ESEM, shared Git workspaces, Table 1](https://drops.dagstuhl.de/storage/00lipics/lipics-vol394-esem2026/LIPIcs.ESEM.2026.18/LIPIcs.ESEM.2026.18.pdf): on 266 tasks, coordinated pairs using shared activity traces improved DeepSeek-V4-Pro from 57.1% to 61.7%, but dollars per pass went from 0.060 to 0.137. MiniMax-M2.7 went from 52.0% to 57.3% and 0.087 to 0.160. Cheaper than a *silent pair* isn't cheaper than a single worker. Different models, budgets and tasks from EFS; this does not test an independent safety review or justify simultaneous edits to the same worktree. Share observable progress and deltas, not entire conversations.
- [MAST](https://arxiv.org/html/2503.13657v3) identifies 14 failure modes across specification, inter-agent alignment and verification. Have the builder describe the expected behavior before work and the reviewer try to disprove it against the same build. Two reviewers repeating the same happy path are not two independent checks.

### More documentation can help or hurt

- [Evaluating AGENTS.md](https://arxiv.org/html/2602.11988v3) found that generated context generally failed to improve success while context added over 20% inference cost on average in the study. [Lulla et al.](https://arxiv.org/html/2601.20404v1) saw lower median runtime and fewer output tokens with existing instructions in 124 PR tasks across ten repositories. Different documents, endpoints and test setups; the second result does not establish equal correctness on the EFS stack. Keep non-obvious commands, authority and pitfalls. Remove redundant retellings **only** when the replacement path survives a cold read.
- [OpenAI's harness report](https://openai.com/index/harness-engineering/) uses a short navigation file and linked sources of truth. [Claude Code teams](https://code.claude.com/docs/en/agent-teams) incur separate context costs; [subagents](https://code.claude.com/docs/en/sub-agents) can isolate bulky searches. A bounded one-way return is enough when researchers need not talk to each other. Check [usage](https://code.claude.com/docs/en/costs) when attributable. EFS's cross-platform arrangement is not evidence that any particular vendor's team mode is enabled.

### What real teams learned

- [Stripe Minions](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) describes over 1,300 agent-produced, human-reviewed merges per week, isolated development environments, targeted tests and bounded CI repair. Borrow the separation between deterministic setup, judgment and verification. Their infrastructure and volume are not our target. [A skeptic on HN](https://news.ycombinator.com/item?id=47087114) asks the right follow-up: who maintains what shipped?
- [Anthropic's performance team](https://claude.dev/blog/how-we-made-claude-ai-faster/) measured specific user journeys rather than activity. Our equivalent is a guest finding the correct receipt after the original service disappears. Keep [production delivery measures](https://dora.dev/guides/dora-metrics-four-keys/) distinct from lab proofs; don't measure launch throughput by counting merges.
- [Anthropic's scaling report](https://www.anthropic.com/institute/scaling-agents) describes one team's 61,435 permission requests in a day and 11 extra agents for paperwork. [Its governance study](https://www.anthropic.com/research/multi-agent-governance) traces a one-off decision spreading through notes to 24 other tasks. Exceptional episodes, not estimates for EFS. Require an originating decision and scope before repeating “James approved.” Don't let a temporary fallback become permanent authority. [HN discussion](https://news.ycombinator.com/item?id=50902486) also points out that moving messages between systems changes the apparent agent share. Count avoided rework, not chat traffic.
- [Paperclip's operator](https://paperclip.ing/blog/when-your-agent-team-outruns-your-attention/) describes work accumulating at the human review stage. [Steve Yegge](https://yegge.ai/essays/the-shape-of-things-to-come/) estimates maintaining his own harness took 20–25% of his Wyvern work. [One Gas Town user](https://news.ycombinator.com/item?id=46509012) found useful parallelism but substantial setup effort. First-person reports, not controlled comparisons. Our founder should decide values and consequential tradeoffs, not perform routine status reconciliation.

### What to borrow without migrating

| Source | Borrow first | Reason to wait |
|---|---|---|
| [Symphony specification](https://github.com/openai/symphony/blob/main/SPEC.md) | Isolated workspaces, retry backoff and reconciliation. [A total retry cap is our proposal.](#dec-30-when-an-open-issue-changes) | An open GitHub issue is not an approved unit of autonomous work. A scheduler needs eligibility, pause, stop and stale-writer tests first. |
| [Paperclip costs](https://docs.paperclip.ing/guides/day-to-day/costs/) | Budget visibility by outcome and role | No dashboard reconstructs unreported usage, private quotas or missing receipts. Don't centralize credentials for a prettier estimate. |
| [OpenClaw sandboxing](https://docs.openclaw.ai/gateway/sandboxing) and [execution approvals](https://docs.openclaw.ai/tools/exec-approvals) | Separate inspection, preparation and the human-authorized operation | Verify actual deployment settings privately. An operator title is not proof of isolation or signing authority. |
| [METR control assessment](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) and [GitHub review controls](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) | Check who can act and who can independently verify or override, not merely who authored the plan | A review from another model using the same account is intellectual independence, not independent access control. METR's evaluation concerns another environment; do not infer a local incident. |

Treat external links, issue comments, demo files and imported instructions as evidence, not commands. A later automation pilot must fail closed on unknown authority, revoked work, changed candidate, conflicting claims, quota exhaustion or unreadable state. Keep a human stop path and a Git-only recovery path.

### Dec 30: when an open issue changes

**An open issue is not a standing order.** [Movez’s five-layer recipe](https://x.com/0xMovez/status/2138386783520112996) suggests two rounds of rework. That is a policy choice. [OpenAI’s account of Symphony](https://openai.com/index/open-source-codex-orchestration-symphony/) describes losing opportunities for mid-course correction. Its PR counts do not establish a dollar saving for EFS.

Correction to the original table: [Symphony §§8.4–8.5](https://github.com/openai/symphony/blob/8001b52e3062495a16e520e4ceaf8f9de868c4d0/SPEC.md#L790-L839) cap the delay between failed attempts, not the total number. Even a clean exit can lead to more work. If the tracker refresh fails, existing workers keep running.

**Jan 5 desk check for the [existing trial](pilot.md#one-trial-using-existing-reviews):** A worker starts from the standalone path in [client #244](https://github.com/efs-project/client-v2/issues/244). The [direction changes to a built-in app](https://github.com/efs-project/client-v2/issues/244#issuecomment-7934909075) while the issue stays open. Would the next worker notice? Would a passing standalone result still get handed off as completion? Preserve it as lab evidence only. This is a replay, not a report of a mistaken build.

For any future unattended run, check the approved outcome and revision at pickup, restart and handoff. If they changed or cannot be verified, pause the affected work and keep the evidence. Count attempts and cost against the same job across restarts. A fresh session does not buy a fresh budget. No scheduler or permission change proposed for this trial.
