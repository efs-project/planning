---
date: 2026-12-05
status: proposed
---

# Humanode pilot: one verified record, then one real handoff

Planning option only. No deployment, sponsor, event slot, or redistribution permission is assumed. Keep the two-week exercise reversible and separate from the v2 release and from any migration commitment.

## Dec 7–8: disposable EFS v1 Testnet 5 rehearsal

Use the published [v1 draft runbook](https://github.com/efs-project/contracts/pull/75), not an unreviewed v2 Shanghai port. Verify chain ID 14853, current fee and exact prerequisites at a finalized block, and testnet-only deployer and writer funding before signing. December 4 local measurements at the then-observed fee imply about 37,010 test eHMND to deploy and 5,007 to write one small file, before headroom and with separate wallets; check both balances. Limit the pilot to an isolated EOA-owned, disposable test deployment. If funding or prerequisites are missing, keep a recorded local rehearsal, label it local and report the blocker; no mainnet fallback.

Acceptance: publish one tiny synthetic file, record the deployment identifiers and write receipt, then have a fresh reader follow documented instructions to retrieve and match the content digest. Record actual gas and open blockers. This does not prove durable content retention, game portability, or a working BioMapper vote. The v2 Shanghai kernel, tooling, and gas calibration remain a separate decision.

## Dec 9–12: choose one useful pilot

1. **Recommendation: Humanode community knowledge base.** Start with three original short public link cards: chain setup, contributor resources and a testnet getting-started pointer. Do not copy the underlying docs. Two curators can show different collections over the same entries. Publish one versioned correction (e.g., verified replacement for a stale public URL) with a reason and source. See whether a second operator can use it without changing their editorial choices and whether a fresh reader recovers the current record with the first frontend unavailable. Requiring a second operator makes this a handoff test, not a demo of two lists controlled by one account.
2. **Arcade link-only.** [BotKiller](https://botkiller.club/) can be a link card to an existing guest game. The site describes wallet-authenticated, self-reported scores on Humanode mainnet 5234, separate from character progress. Guest progress stays on-device; the site exposes an export and advertises an optional cloud profile. Do not call these scores verified gameplay or proof of a unique participant. A link card is discovery, not a mirror or a score integration.
3. **Playable mirror, conditional.** The current [Arcade design](../Designs/arcade/README.md) is a reversible one-game pressure test, currently Andromeda Invaders, not the historical big catalog. Its desktop artifact has favorable reproduction evidence; mobile/input, full asset/font provenance, licensing notice, exact release and independent serving custody are gates. BotKiller has a different and less certain dependency/rights profile. Do not host its build or assets without clear code and asset redistribution permission, a pinned artifact, guest-mode dependence checks, and a second independent host. A separate experiment may read published leaderboard data with terms/schema confirmed and origin pinned; that does not make guest progress portable.

## Dec 14–18: review evidence and optionally show it

If rehearsal passes, make a short demo of the successor reader and ask one real Humanode editor to try the correction. [HumanodeCon V](https://blog.humanode.io/humanodecon-v-the-date-is-set-the-debates-are-lined-up/) is Dec 15, an optional moment to share only if a slot or channel is confirmed. Measure maintenance effort, recovery success and whether the other editor wants to return; a small test is evidence, not adoption proof. Reserve this week for one small pilot and handoff, not a production launch.

If there is an operator and time after that, use [the folder-poll design](2026-07-24-codex-folder-voting-use-case.md) for one voluntary, non-binding poll, such as which guide or game to feature. Pin Humanode chain, verifier/generation, eligibility and tally policy; check the official [BioMapper generation rules](https://docs.biomapper.hmnd.app/generations/) and verify the tally independently. Keep play/read access open, no stakes or rewards, no biometric payloads in EFS, no identity semantics in the kernel. If identity or tally gates fail, label it as a mock and leave it out of the deployment.

## What the Vitalik clip changes

[Waterloo excerpt](https://www.youtube.com/watch?v=xQz0DYPnV8Y): design for different motivations without forcing them into one incentive. People can discover a game or guide because it's fun or useful, while maintainers receive funding for defined service (verify releases, retain an independent copy, repair and document links). The evidence question is whether a second curator uses a fix without surrendering their judgment. No EFS token, trading model, pay-per-vote, or permanent public free-text surface is part of this pilot.

Possible funding: propose a fixed-scope paid integration or a milestone grant for independent hosting and published verification. Ask for a named buyer/sponsor, budget, acceptance and maintenance owner before expanding work. Treat ecosystem funding as a lead, not a promise; never count token price, liquidity programs, traffic or marketing as revenue.
