---
aliases: [For-James]
---

# Owner Inbox

> **Non-design** attention: operational forks, deadlines, FYI.
> **Design decisions live in the [owner decision inbox](./Designs/owner-decision-inbox.md)** and are never restated here — only pointed at. Duplicating one breaks answers: you'd reply "3a" against this page's numbering while design agents read `R1` in theirs.
> **For the full picture of what's open, see [Open-Decisions.md](./Open-Decisions.md)** (generated — one page, all queues, holds included).
>
> Items carry stable IDs (`FJ-n`). IDs are never reused. Reply with the ID.

*Renamed from `For-James.md` 2026-07-23. The `For-James` alias above keeps every existing `[[For-James]]` link resolving in Obsidian, including the ones in frozen history — so nothing had to be rewritten and no stub file is needed.*

## ⚡ DECIDE NOW — James

### Queued 2026-12-05 for the Humanode / v2-testnet push (FJ-9 to FJ-31)

**Start here.** Only **FJ-9 to FJ-14** matter before Tuesday Dec 8. Everything after can wait until you've tried v2. Answer with the ID and letter ("FJ-10 a"). "Section B: recs" accepts every recommendation in a section. Design calls are listed here too, at your request, so everything is in one place; the detail stays in the linked docs.

#### A. Before Tuesday: the v2 test deployment and Humanode

- **FJ-9 — Humanode: which network, for Tuesday and for the Dec 15 demo?** **Answered 2026-12-08: Testnet 5** (a), for both ([[Decisions]]). James deploys and gets the test HMND himself on Dec 8. Earlier, on 2026-12-06: v2 on Humanode is Tuesday's goal, then a demo for HumanodeCon on Dec 15 ([[Decisions]]). Still open: which network. You've asked Victor for Testnet 5 HMND and about their EVM upgrade plans.
  - **a. Recommended:** Testnet 5 for both. Readers need nothing; writers need free test HMND. Mainnet would be a lasting deployment paid in real HMND, and v2 can't go there until the edition gets a deploy-time factory (below).
  - **b.** Testnet 5 on Tuesday, mainnet for the 15th: needs the factory change, about 110,000 real HMND, and the FJ-27 one-way doors settled first.
  - v1 on Testnet 5 stays a fallback only (contracts #75, draft #79), with no new v1 work unless v2 fails.
  - **Runbook ready (2026-12-06):** contracts-v2 `docs/HUMANODE-TESTNET5-RUNBOOK.md` on `fable/2026-12-04-shanghai-port` (a00ca2f). Seven steps you run with your own key, about 20 minutes. The deploying account needs **102,361 test HMND** to start and spends about 81,889; with `--no-seed` (no sample files) 78,892 and about 63,113. A dry run against the real Testnet 5 (no key, nothing sent) passed. The only blocker is the test HMND.
  - Cost at today's 715,000 gwei: v1 deploy measured at 51.8M gas ≈ 37,010 HMND, plus, measured in the Explorer on a local Humanode-like chain, about 1,350 per folder and 6,000 per small file. v2 measured end to end on a Humanode-shaped local chain (Shanghai build): 114.5M gas ≈ 81,900 HMND, and the tool asks for a balance of about 102,400 (hold about 110,000); then about 955 per folder, 1,250 per small file, 13,250 for a 20 KB file. The real chain can still differ; only Testnet 5 shows that. Testnet 5 eHMND comes from its Telegram faucet bot. Mainnet HMND is real money.
  - v2 on Humanode also needs a port to Humanode's older EVM (Shanghai). It is built on `fable/2026-12-04-shanghai-port` (ca8756e; all three test suites pass; file and tag ids are the same as main's) and under review; by your 2026-12-06 ruling it stays a separate edition and never merges into main; the contracts dev proposes how to keep it out of the core's way.
  - v2 on Humanode mainnet is blocked for now: the v2 registry has a deployment helper's address built in (Arachnid's), and mainnet doesn't have that helper. Testnet 5 does, so Testnet 5 works as it is.
- **FJ-10 — Deploy v2 to Sepolia as a throwaway preview?** **Answered 2026-12-08: not now.** Humanode only, unless Sepolia would tell us something Humanode needs ([[Decisions]]); the Sepolia runbook (contracts-v2 6c557b0) waits for that. Earlier: optional since 2026-12-06, when Humanode came first: worth doing on Monday as a dress rehearsal of the deploy tool on a real network, especially if the test HMND hasn't arrived, and it is the only real-network test of the core (modern) build.
  - **a. Recommended:** yes. It's disposable: nobody keeps data there, and it gets redeployed once the design calls below are settled. A plain wallet (EOA) owns it (contracts-v2 Q18), and the four sample files are seeded so the client shows something.
  - **b.** Wait.
  - Humanode Testnet 5 gets its own separate yes later (FJ-9).
- **FJ-11 — The deployer key and funds.** Agents never create or see keys.
  - **a. Recommended:** you create a throwaway key, fund it, and run the one deploy command yourself in your terminal, with the key in an environment variable.
  - **b.** You put the key in a local file and give the contracts dev the path. The tool reads it and never prints it, and the agent never opens the file.
  - **Sepolia ETH: have 1 ETH available.** Measured on 2026-12-05 in a practice run on a copy of Sepolia, priced as Sepolia prices it now:
    - the whole deploy plus the sample files is 79 transactions, 671M gas, about 16 minutes;
    - cost: about 0.7 ETH at the usual 1 gwei tip, or under 0.01 ETH with a deliberately low tip if Sepolia is quiet (it may be slower to be included);
    - the tool takes the tip as a setting (`--priority-fee`; use 1 gwei, because public nodes suggest about 2 wei, which may sit for a long time) and states the cost before it sends;
    - it must be your own funded key: the test key is public and already used on Sepolia.
    - **Use your Alchemy Sepolia URL for the deploy: Alchemy only.** publicnode refuses to estimate anything over 50M gas, and one deploy step needs 59M (measured read-only on 2026-12-05). Tenderly's public gateway refuses the tool's grouped reads, so the run stops at the start, before anything is sent (measured 2026-12-07; a fix is logged for the next tools batch).
    - **Runbook ready (2026-12-07):** contracts-v2 `docs/SEPOLIA-RUNBOOK.md` at 6c557b0 (branch `fable/2026-12-07-sepolia-runbook`, one docs commit on main 2a89a4d). Dry-run through Alchemy against live Sepolia with no key, nothing sent: 79 steps, 670,790,321 gas; needs 0.84 ETH, spends about 0.67 (with `--no-seed`: 0.71 needed, 0.56 spent).
    - The deploy tool is merged (contracts-v2 main 2a89a4d, PR #13, two independent reviews); the step-by-step run is in contracts-v2 `tools/RELEASE.md`. A full practice run with every real-network check switched on passed. The Humanode build carries the same tool (branch `fable/2026-12-04-shanghai-port`, ca8756e).
  - 18 of the transactions need a gas limit above 16,777,216 (the largest is 59M). Sepolia allows that because the excess pays for new storage. Measured: the rest of each transaction, which must stay under 16,777,216, is at most 7.3M. The copy doesn't enforce that rule itself, so the first transaction is the live proof; if it's mined, the rest will go through.
- **FJ-12 — Let the v2 client run on Sepolia and Humanode Testnet 5** (it is "local chain only" by your 2026-11-26 ruling). **Answered 2026-12-08: yes**, on every EVM network we care about ([[Decisions]]); `feat/humanode-network` (which carries the Sepolia path) goes to main. The Dec 15 demo needs Testnet 5, and a public link people can open; where to host it is asked in chat.
  - **a. Recommended:**
    - yes, for test networks only;
    - you open it locally with one command (`pnpm serve:sepolia`), with hosting later;
    - a free public Sepolia RPC is built in, and you add your own Alchemy key in Settings, so no key ever ships in files. The built-in one is Tenderly's, ahead of publicnode, because publicnode won't estimate the 59–78M a file piece needs;
    - you test with your own MetaMask, funded with Sepolia ETH. The built-in test accounts work only on local chains.
  - **b.** Keep local-only for now.
- **FJ-13 — Two five-minute MetaMask checks.**
  - **(i) Sepolia:** in the v1 Explorer, start an upload of about 24 KB, read the gas limit MetaMask shows, then reject. Does it keep a limit above 16,777,216, or cut it? This decides contracts #72 and sdk #21.
    - It matters for v2 on Sepolia too. Each 16 KiB piece of an on-chain file needs about 60M gas, so any v2 file over a few KiB needs a limit above 16,777,216. Small writes fit under it: a small file is 7.1M, a folder 4.3M, a tag 3.8M, an edit 3.6M. A 300 KiB file was 20 transactions, every one above 16,777,216 (the largest 99M). All measured with the SDK on a copy of the practice deploy; every read-back matched.
    - Cost on Sepolia: about 0.004 ETH per KiB stored on chain at a 1 gwei tip, so a 300 KiB file is about 1.2 ETH. Test with small files, or link big ones from Swarm or IPFS (FJ-24).
  - **(iii) After the v2 preview is up (Monday):** in the v2 client on Sepolia, save a file of about 20 KiB with MetaMask, then one of about 300 KiB. Does MetaMask offer to bundle the steps (its "smart account" upgrade), and does each save go through? If it offers the upgrade, try both yes and no.
    - Why these sizes: bundled, the 20 KiB save is ONE transaction of about 85M gas whose limit MetaMask picks itself, which is the riskiest case. The 300 KiB save is 20 separate transactions, each carrying the SDK's own limit (about 76M).
  - **(ii) Humanode Testnet 5:** connect MetaMask and look at the suggested fee. It should be at least 715,000 gwei, not 625,000. This matters if people will write with MetaMask on Humanode.
- **FJ-14 — If v1 goes on Humanode:**
  - owner: the deployer EOA (recommended for Testnet 5) or a Safe;
  - merge sdk #19, which pays exactly the fixed fee (recommended);
  - hide the Explorer's browser-stored burner wallet on mainnet 5234, where it would hold real HMND (recommended), and keep it on Testnet 5.

#### B. PRs to clear (all CI green)

- **FJ-15 — v1 contracts merges.**
  - **a. Recommended:** merge #73, #74, #76, #77 and #78. All are reviewed, and the UI ones were checked in a browser on a local Sepolia copy.
  - **b.** Hold some; say which.
  - The rest:
    - #75 (Humanode deploy path) and #79 (Humanode in the Explorer, behind a setting that is off by default; held draft on top of #75) follow FJ-9;
    - #72 follows FJ-13 (i);
    - #71 is FJ-17;
    - #69 closes once #71 is approved;
    - #48 (the content seeder, plus repairing 67 Sepolia files) needs live Sepolia writes, so later.
- **FJ-16 — Devnet** (devnet#2): redeploy v1 on the community devnet so its addresses work again (this wipes devnet data), and pin anvil with `--hardfork amsterdam` so it prices like Sepolia.
  - **a. Recommended:** yes, both, as one change.
  - **b.** Later.
- **FJ-17 — Contracts #71: "View everyone" plus on-chain tag votes (design only).** Approve the design, and pick:
  - (1) **What a plain link with no lens list shows.** **a. Recommended:** your defaults first, then everyone, so the official copy keeps winning. **b.** Everyone only, where a stranger's upload can replace the official file on every plain link.
  - (2) **Ask once per gateway before outside reads.** **a. Recommended:** now. **b.** With the later gateway-settings work.
  - (3) **May the crowd hide something a lens supplies?** **a. Recommended:** no (as drafted).
  - Approving it also partly supersedes ADR-0041 §4 and ADR-0054. Each Sepolia deploy step still needs its own yes.
- **FJ-18 — The v1 SDK's Release job fails on every merge** ("GitHub Actions is not permitted to create or approve pull requests").
  - **a.** Allow it in the repo's Actions settings.
  - **b.** Give the workflow a token.
  - **c. Recommended:** remove the job until you publish to npm; use (a) once you want versioned releases.
- **FJ-31 — Publish the v2 SDK ("EFS SDK v0.1") to npm?**
  - **a. Recommended:** not for Tuesday. The client keeps its vendored copy, which is checked by hash on every bump. Publish once the v2 design calls in section C are settled.
  - **b.** Publish now, as a pre-release.
- FJ-7 (the anvil bug report) and FJ-8 (deleting client-v2's 52 merged branches) below are still open.

#### C. v2 design calls: before any v2 deployment people keep data on (none blocks the throwaway preview)

- **FJ-19 — Unicode in names and tag words.** **a. Recommended:** admit code points Unicode hasn't assigned yet. **b.** Refuse them. The tag-word Type ids are provisional until you answer (contracts-v2 Q51/Q53).
- **FJ-20 — Two kernel-audit findings to fix before the freeze** (contracts-v2 `tools/RELEASE.md` §15).
  - K-1, the freeze canary. **a. Recommended:** a harmless "this lane works" notice any key may publish.
  - K-2: custom Types stop working after a chain-id change. **a. Recommended:** fix it before the freeze.
- **FJ-21 — Alias records in folders** (contracts-v2 Q39). Today an alias can't be placed in a folder.
  - **a. Recommended:** allow it in the first validator now; changing it later costs a new generation.
  - **b.** Leave it out.
- **FJ-22 — Read limits in v2.**
  - **a. Recommended:** extend your v1 ruling ("no fixed read limits", callers choose) to v2, as one reader release. Keep the lens cap at 64 and path depth at 32, read limits from config, and add no on-chain count/sum.
  - Detail: contracts-v2 `docs/READER-CAPS.md`.
- **FJ-23 — "Everyone" and tag filters in v2** (the client's T7/T9, e.g. hiding nsfw by default).
  - **a. Recommended:** port your v1 answer (on-chain yes/no counts, 50% or more applies, a lens's own tag wins) once #71's design is approved.
- **FJ-24 — Files over about 1 MiB.**
  - **a. Recommended:** keep the cap on public chains; bigger files are linked from IPFS, Arweave or Swarm, with the fingerprint checked.
  - **b.** Raise it; a 4 MB file is about 267 transactions.
- **FJ-25 — The rule for properties** (key/value labels on a file, e.g. `author = Satoshi`).
  - **a. Recommended (the SDK dev's proposal):**
    - keys follow the same rules as tag words;
    - values are plain text (`text/1`);
    - these keys are reserved, because the file's own fields already carry them: name, size, sha256, contenthash, mediatype, contenttype, label.
  - Detail: sdk-v2 branch `docs/2026-12-04-properties`, file `docs/design/properties-proposal.md`.
- **FJ-26 — Moving v1 content to v2** (`Reviews/2026-12-04-v1-to-v2-migration-prototype.md`).
  - **a. Recommended, all four:**
    - (1) the content account 0x11Cb…9912 runs the migration itself, because only the original key keeps authorship;
    - (2) fetch each file, check it against v1's keccak hash and size, and publish the sha256; never carry keccak into v2;
    - (3) external locations by default, inline only where you want on-chain proof;
    - (4) a tag points at the file, so it follows edits.
- **FJ-27 — The one-way doors before the first lasting v2 deployment.**
  - The list:
    - Q1 and Q2 (the structural rule id and the signing domain);
    - Q3 (how the freeze ends);
    - Q47 (the session lane: approve once, then no prompts);
    - Q44 (a cheaper way to store bytes on chain);
    - ~~one bytecode for every chain, or a separate Shanghai edition~~ Answered 2026-12-06: the core stays modern Ethereum; Shanghai is a derived edition ([[Designs/efsv2/owner-rulings]]). If Humanode mainnet is wanted, the edition gets a deploy-time factory in place of the built-in Arachnid address;
    - whether someone may withdraw their own later re-publication of a location;
    - S-3: `https://h` and `https://h/` are both accepted spellings of one address, so one location can have two records. Recommended: always write the "/" form. The SDK and the on-chain rule must change together.
  - **a. Recommended:** one sitting with the contracts dev after you've tried the preview.
  - The full list (about 50, each with a recommendation) is contracts-v2 `docs/QUESTIONS-FOR-JAMES.md`. "Accept all recommendations" is a valid answer.
- **FJ-28 — Keep a file's name when it's opened from a link.** The link would carry the folder it came from (`?in=<folder id>`), checked on chain. It's a public link format.
  - **a. Recommended:** yes.
  - **b.** No; a file opened by its link shows no name.
- **FJ-29 — v1 specs on folder vs file anchors** (Tier 2 forSchema). **a. Recommended:** fix the specs to match the code.

#### D. Later, no rush (the client's held items)

- **FJ-30 — Reply "D: recs" to accept all of these:**
  - PDF and sandboxed-HTML previews: keep "Save a copy" for now (client `docs/design/untrusted-previews.md`);
  - ENS names: reverse-ENS display first;
  - EFS names for addresses: hold;
  - phone wallets (WalletConnect): not now;
  - dev tools inside the client: no;
  - installable app: once there's a stable web address;
  - attaching an address to a file, and filtering a listing by Type: still unruled from your MVP brief, so hold.
  - The theme screenshots are under "When you have time".

### Older, still open


- **FJ-5 — Give the finished historical `hackathon/` repository a GitHub home?**
  - **a. Recommended:** create private `efs-project/hackathon`, preserve its full
    24-commit history, and add a planning pointer; review it separately before
    making anything public.
  - **b. Public archive now:** publish the historical kit as-is.
  - **c. Leave local-only:** remote agents will continue to see only the
    planning summaries, not the reusable event artifacts.
  - This is the one meaningful completed repository the 2026-08-21 visibility
    audit could not publish because no remote exists; creating one requires an
    explicit visibility choice.

- **FJ-6 — Are these three sessions yours?** "client-v2-writes-0a", "EFS Sepolia default" and the cloud session "EFS v2 design coherence and MVP readiness" were not started by the v2 PM and aren't in its team.
  - **a.** Yes, mine: leave them.
  - **b.** Not mine: the PM stops them (it asks you again before stopping each).
- **FJ-7 — Post the anvil bug report upstream?** The write-up is `sdk-v2/tools/anvil-blockhash-repro/README.md` (anvil 1.8.3 answers one block hash from two states; 43 of 1,893 pairs; it ships a repro script). Nothing is posted yet. Posting to Foundry's public GitHub is a public act.
  - **a. Recommended:** yes. Say which GitHub account posts it.
  - **b.** Not now.
- **FJ-8 — Delete the client-v2 repo's merged remote branches?** 52 are merged into main. One, `feat/external-files` `70ad381`, is unmerged but superseded by main's `a69b5a3`.
  - **a. Recommended:** delete the 52 merged ones and keep (or tag) `70ad381`.
  - **b.** Leave them all.

## 🕐 WHEN YOU HAVE TIME

- **EFS 2.0 consolidation is in engineering review** — the phone-readable README points to the detailed draft constitution and Core candidate; the old P/LP packet is superseded as a live queue. Nothing needs your answer until the evidence gates return a real fork. Start at [the EFS 2.0 README](./Designs/efsv2/README.md) only when you want the current model.
- **The two client themes, cypher and paper, are waiting for your reaction.** The screenshots are in `client-v2-writes/shots/themes/` (light and dark, desktop and 320 px). Nobody changes a theme until you say what to change. Brief: [[Reviews/2026-11-24-m1-integration-brief]].
- **A version other people can use** is now FJ-10 (Sepolia preview) and FJ-12 (the client on Sepolia).
- **Bigger SDK features** (export and restore, a CLI, an MCP connector) aren't in your MVP list, so they wait for your word.
- **The amsterdam CI cadence** defaults to once per release (about 39 minutes a run). Say if you want it more often.
- **Other design queues are held for evidence.** The old Client `OS1`/`OS2` and root `R1` packets are not live James decisions. See [Open-Decisions.md](./Open-Decisions.md) for the generated held/evidence inventory.
- Frame-review the proposed design process → [[Brainstorms/2026-05-28-pm-design-process-synthesis]] (then I formalize it)

## ℹ️ FYI (no action)

- **Audit scripts were blind to 77% of the design corpus** — `tri-sync-check.sh` and `designs-awaiting-promotion.sh` scanned `Designs/*.md` non-recursively, so all ~63 files in `efsv2/`/`clientv2/` were invisible and "promotion queue empty" was a false green. Fixed 2026-07-23; one metadata-only mismatch remains in the revalidated EFS v2 owner packet.
- **Entry-point docs pointed at a file that doesn't exist** — `Designs/design-system.md` (it's `0001-design-system.md`), referenced from `README.md`, `AGENTS.md`, and `repo-map.md`. Fixed.
- **Two items removed from this page as already-resolved:** the buildathon cancel-vs-lapse fork (the event's end date passed 07-08; [[Decisions]] records it wound down 07-01) and the SDK-corpus tombstone question (it *is* `R1` — answer it there, not here).

---

*(Agent docs below. Skip past unless you're an agent updating this file.)*

## How agents use this file

This file makes James's **non-design** queue scannable in 10 seconds. It is sorted by what it asks of him, not by date.

**Boundary (settled 2026-07-21, do not re-litigate):** design forks live in `Designs/**/owner-decision-inbox.md`; this file carries non-design operational forks + FYI, plus **one pointer line** per design queue. A question appears in exactly one live queue. If you catch an item here duplicating an inbox code, delete it here — the inbox wins.

**Multiple owners.** The file is role-named so it scales, but each owner gets their **own `## ⚡ DECIDE NOW — <name>` section** rather than a separate file. One file keeps the "exactly one live queue" invariant intact and keeps `Open-Decisions.md` able to see everything; per-owner sections keep each person's list short and personal. Route an item to the owner whose scope covers it per [[authority]]. Don't create `For-<person>.md` files — that's how you get four queues and answers landing on the wrong fork.

Place each item in the right section:

- **⚡ DECIDE NOW** — genuine non-design forks only. Stable ID, lettered options, a PM rec. James replies "FJ-1a" and is done. Keep it SHORT; past ~4 items the important ones are buried.
- **🕐 WHEN YOU HAVE TIME** — reviews/promotions that aren't time-critical, plus the design-queue pointer lines. One line each.
- **ℹ️ FYI** — no action needed. Collapse aggressively.

Rules:

- **Stable IDs, never bare ordinals.** Two PM harnesses share this file; renumbering while James composes an answer silently misroutes it. Never reuse a retired ID.
- **Prune ruthlessly.** When James acts, delete it (git history is the archive).
- **A decision is a fork James picks.** Status updates and observations go in [[Decisions]] or `Daily Notes/`.
- **Empty DECIDE NOW = nothing is blocking him.** That's the goal state.
- This file is **curated** by the PM, not owned by it — other agents (e.g. `@grants`) legitimately route items here. Prune, don't delete someone else's entry silently.
