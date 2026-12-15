---
date: 2026-12-05
status: proposed
---

# Humanode pilot: one verified record, then one real handoff

**Dec 15 recording.** [One Person, One Vote: A Democratic Library on Humanode and EFS](https://www.youtube.com/watch?v=CWbOD9pfNOg) · James Carnley, HumanodeCon V · 12:54. Jump to the [library demo](https://www.youtube.com/watch?v=CWbOD9pfNOg&t=247s), [theme vote](https://www.youtube.com/watch?v=CWbOD9pfNOg&t=314s), [front-page vote](https://www.youtube.com/watch?v=CWbOD9pfNOg&t=388s) or [what happens to the losing page](https://www.youtube.com/watch?v=CWbOD9pfNOg&t=476s). The vote changes what visitors see first without deleting the alternatives.

**Dec 15 checkpoint.** The [public demo](https://humanode.efs.eth.limo/) is past the rehearsal described below. The [publication and guest checks](../Reviews/2026-12-12-pm-to-codex-work-handoff.md#landings) record 38 successful Testnet 5 content writes. A visitor without a wallet could see three polls and four games, and Tiny Yurts reached its start screen. The [vote counter and Biomapper gate](../Reviews/2026-12-14-evening-budget.md#ballots-and-the-count-sdk) are on Humanode mainnet. Reading results does not require casting a paid vote.

**Next evidence to seek:** Can a second editor correct one entry and can an independent reader verify what changed? Capture what help the editor needed and whether they would do it again. No reseed needed for the demo. A successful guest read does not establish independent maintenance, a sponsor or a general v2 release. The dates and options below are the original proposal.

**Dec 15 follow-up:** [Documentation as an editor handoff](../Reviews/2026-12-15-humanode-docs/README.md) proposes trying the flow on EFS's own guides first. Includes public route inventory, alternatives to GitBook, cost assumptions and conditions for a private partner preview. No migration agreed.

See the [December 5 Humanode research dossier](../Reviews/2026-12-05-humanode/README.md) for funding evidence, product maturity, the incident record and pilot options. For deployment estimates and approvals, the [current owner queue](../Owner-Inbox.md) takes precedence over the earlier estimates below.

For the Dec 15 event, see [The Last Boss Is the Server: HumanodeCon integration ideas](2026-12-05-humanodecon-integration-ideas.md) for the demo choices, fallback, and funding options.

Planning option only. No deployment, sponsor, event slot, or redistribution permission is assumed. Keep the two-week exercise reversible and separate from the v2 release and from any migration commitment.

## Dec 7–8: disposable testnet rehearsal

The [owner decision queue, FJ-9–14](../Owner-Inbox.md) and EFS PM recommend trying v2 on Sepolia first and going to Humanode Testnet 5 only if Sepolia passes and separate Humanode approval, the reviewed Shanghai port, test funding and fresh client read-back are ready. The Shanghai branch is built and under review, not a released or live deployment. Fall back to the [v1 draft runbook](https://github.com/efs-project/contracts/pull/75) only if the v1 read path and disposable deployment are ready. Verify chain ID 14853, current fee and exact prerequisites at a finalized block and test-only funding before signing. December 4 measurements put v1 deploy at about 37,010 test eHMND and a small file at about 5,007 in the narrow local rehearsal, before headroom; the owner queue reports a separate Explorer scenario at about 6,000 for a file and 1,350 for a folder. Size wallets for the exact path. The owner queue's v2 envelope is about 81,400 estimated deploy cost and about 120,000 test eHMND held, not a live quote. No funded wallet is assumed. If neither path clears, record and label a local demo. No mainnet fallback.

Acceptance: publish one tiny synthetic file, record the deployment identifiers and write receipt, then have a fresh reader follow documented instructions to retrieve and match the content digest. Record actual gas and open blockers. This does not prove durable content retention, game portability, or a working BioMapper vote. The v2 Shanghai kernel, tooling, and gas calibration remain a separate decision.

## Dec 9–12: choose one useful pilot

1. **Recommendation: Humanode community knowledge base.** Start with one original BotKiller card with source attribution and an official play link. Add chain setup and testnet getting-started pointers only if the first card works. Do not copy the underlying docs. Two curators can show different collections over the same entries. Publish one versioned correction (e.g., verified replacement for a stale public URL) with a reason and source. See whether a second operator can use it without changing their editorial choices and whether a fresh reader recovers the current record with the first frontend unavailable. Requiring a second operator makes this a handoff test, not a demo of two lists controlled by one account.
2. **Arcade link-only.** [BotKiller](https://botkiller.club/) can be a link card to an existing guest game. The site describes wallet-authenticated, self-reported scores on Humanode mainnet 5234, separate from character progress. Guest progress stays on-device; the site exposes an export and advertises an optional cloud profile. Do not call these scores verified gameplay or proof of a unique participant. A link card is discovery, not a mirror or a score integration.
3. **Playable mirror, conditional.** The current [Arcade design](../Designs/arcade/README.md) is a reversible one-game pressure test, currently Andromeda Invaders, not the historical big catalog. Its desktop artifact has favorable reproduction evidence; mobile/input, full asset/font provenance, licensing notice, exact release and independent serving custody are gates. BotKiller has a different and less certain dependency/rights profile. Do not host its build or assets without clear code and asset redistribution permission, a pinned artifact, guest-mode dependence checks, and a second independent host. A separate experiment may read published leaderboard data with terms/schema confirmed and origin pinned; that does not make guest progress portable.

## Dec 14–18: review evidence and optionally show it

If rehearsal passes, make a short demo of the successor reader and ask one real Humanode editor to try the correction. [HumanodeCon V](https://blog.humanode.io/humanodecon-v-the-date-is-set-the-debates-are-lined-up/) is Dec 15, an optional moment to share only if a slot or channel is confirmed. Measure maintenance effort, recovery success and whether the other editor wants to return; a small test is evidence, not adoption proof. Reserve this week for one small pilot and handoff, not a production launch.

If there is an operator and time after that, use [the folder-poll design](2026-07-24-codex-folder-voting-use-case.md) for one voluntary, non-binding poll, such as which guide or game to feature. Pin Humanode chain, verifier/generation, eligibility and tally policy; check the official [BioMapper generation rules](https://docs.biomapper.hmnd.app/generations/) and verify the tally independently. Keep play/read access open, no stakes or rewards, no biometric payloads in EFS, no identity semantics in the kernel. If identity or tally gates fail, label it as a mock and leave it out of the deployment.

## What the Vitalik clip changes

[Waterloo excerpt](https://www.youtube.com/watch?v=xQz0DYPnV8Y): design for different motivations without forcing them into one incentive. People can discover a game or guide because it's fun or useful, while maintainers receive funding for defined service (verify releases, retain an independent copy, repair and document links). The evidence question is whether a second curator uses a fix without surrendering their judgment. No EFS token, trading model, pay-per-vote, or permanent public free-text surface is part of this pilot.

Possible funding: propose a fixed-scope paid integration or a milestone grant for independent hosting and published verification. Ask for a named buyer/sponsor, budget, acceptance and maintenance owner before expanding work. Treat ecosystem funding as a lead, not a promise; never count token price, liquidity programs, traffic or marketing as revenue.

## Checkpoints and ownership

The EFS PM is the lead for project context, evidence, sequencing and recommendations. James decides scope and approvals and handles signing. The coordinating assistant keeps checkpoints and relays decisions or blockers; it does not maintain a parallel technical plan. Use this note for the pilot and the owner queue for deployment decisions.

| Checkpoint | Evidence or decision to record | Status |
|---|---|---|
| Dec 8: rehearsal | Record chain/version, write receipt and independent digest match, or the blocker and fallback. | Pending live evidence |
| Dec 10: card and correction | Name the first reader/steward, record whether a fresh reader and second curator can reuse one update, and select the one next step. | Proposed |
| Dec 17: continue, narrow or park | Record outside reuse, upkeep effort, demo outcome, and whether a paid milestone, authorized mirror, or optional BioMapper poll is worth pursuing. | Proposed |

Put outcome and evidence links alongside each checkpoint when known. Keep partner correspondence and commercial discussions out of public planning. No task here authorizes deployment, public announcements, spending, or outreach.
