# EFS Planning Vault

> **I want humanity’s progress to accumulate.**<br>
> *I want the freedom to move forward without having to go backward.*<br>
> **I want to give humanity a better save system.**

— James Carnley, founder of Ethereum File System · [Read the EFS manifesto](./MANIFESTO.md)

**One reason to build EFS is a [decentralized archive for humanity](./Brainstorms/2026-12-17-pm-archive-readiness.md#who-gets-to-keep-it-alive).** Someone who discovers a recording decades from now should be able to help keep it available, even if the person who put it online is long gone.

**This README is for humans. Agents start at [`AGENTS.md`](./AGENTS.md).**

**What are we building next?** [EFS v2 engineering roadmap](./EFS-v2-roadmap.md) · [evidence and research](./Reviews/2026-12-21-engineering-research.md) · [milestones](./Milestones.md)

**How does EFS v2 work?** Start with [one place, many ways to use it](./Designs/efsv2/efs-foundations.md) and the [glossary](./Glossary.md). The design distinguishes goals from what the contracts already do.

This is the planning vault for [Ethereum File System](https://github.com/efs-project). It coordinates designs spanning multiple repos, tracks cross-repo work, and holds system-level knowledge. It's a plain folder of Markdown: read in Obsidian, versioned in git. Implementation tickets live in the owning GitHub repositories.

**Community:** [X (@efs_project)](https://x.com/efs_project) · [Discord](https://discord.gg/yREVdeC5U5) · [GitHub (efs-project)](https://github.com/efs-project)

## Where do I look?

| I want to… | Go to |
|---|---|
| **See what needs my decision** | [`Open-Decisions.md`](./Open-Decisions.md) — generated; every open decision across all queues, active holds first |
| Answer a **design** decision | [`Designs/owner-decision-inbox.md`](./Designs/owner-decision-inbox.md) → the folder queue it routes to |
| See **everything else** needing me | [`Owner-Inbox.md`](./Owner-Inbox.md) — operational forks, deadlines, FYI |
| See what's **being worked on** | [Engineering roadmap](./EFS-v2-roadmap.md) for outcomes, [Kanban](./Kanban.md) for coordination, owning issues and PRs for implementation evidence |
| Protect **private family and organization data** | [Privacy research, community map and checks](./Privacy/README.md) |
| Check **which rulings haven't landed in the docs yet** | `./scripts/needs-integration.sh` |
| Remember **what we decided and why** | [`Decisions.md`](./Decisions.md), plus `Designs/<folder>/owner-rulings.md` for design-set history |
| Look up a **term** | [`Glossary.md`](./Glossary.md) |
| Know **who may decide what** | [`Onboarding/authority.md`](./Onboarding/authority.md) |

Answer a decision by replying with its code (`R1A`, `FJ-1a`) — in chat to an agent, or by editing the queue directly. An agent then records the ruling in the owning history and propagates it into the affected designs.

## How the agent side works (the short version)

Agents read [the shared rules](./AGENTS.md), work in the relevant design, and route decisions to you. Design promotion, milestone scope and owner rulings remain yours. [Planning keeps the why; the owning repo tracks the work](./AGENTS.md#where-to-track-work). A chat alone isn't a handoff.

[How the teams fit together](./Reviews/2026-12-24-efs-organization/operating-model.md) — proposed EFS Operating Model 1.0, tested against handoffs and GitHub records; not a change of authority.

The full protocol, conventions, and hard rules live in [`AGENTS.md`](./AGENTS.md) and [`Onboarding/`](./Onboarding/). You don't need to read them to use this vault.

## Directory structure

| Path | Purpose |
|---|---|
| `README.md` | This file — entry point. |
| `AGENTS.md` | Universal agent brief (for tools that auto-detect this filename); redirects here. |
| `Kanban.md` | Cross-repo task board (Obsidian Kanban plugin). |
| `Owner-Inbox.md` | Broader cross-project attention dashboard, including deadlines and operational items; live design choices route through the Designs owner inbox. |
| `Retirements.md` | What rulings retired, and what replaced it. Input to `./scripts/needs-integration.sh` — the "decided but not yet integrated" work order. |
| `Open-Decisions.md` | **Generated** roll-up of every open owner decision across all queues, holds first. Regenerate with `./scripts/open-decisions.sh`; never hand-edit. |
| `Decisions.md` | Append-only one-line decisions log. |
| `Ideas.md` | Parking lot for future "someday" ideas + things-to-account-for (PM-curated; graduate to Brainstorm/Design). |
| `Tasks.md` | Global rollups via the Obsidian Tasks plugin (open questions, blocked items, pre-promotion checklists). |
| [`Milestones.md`](./Milestones.md) | Cross-repo readiness goals and completed milestones, including the [spring 2027 archive goal](./Milestones.md#readiness-goal-by-spring-2027). |
| `ETHOnline-2026.md` | Dated ETHGlobal opportunity, deadline discrepancy, candidate EFS slice, and follow-up checklist. Not a milestone. |
| `Devcon/` | Devcon 8 accepted-talk record, submitted-application research, and delivery and attendance follow-ups. Not an EFS design or launch commitment. See [`Devcon/README.md`](./Devcon/README.md). |
| `_Index.base` | Obsidian Bases queries (starter views shipped; tune in Obsidian). |
| `_Notes.canvas` | Obsidian Canvas — freeform whiteboard. |
| `Daily Notes/` | Human's per-day notes; also catch-all for uncategorized content. |
| `Designs/` | Design proposals plus the canonical [owner decision routing inbox](./Designs/owner-decision-inbox.md). Name-first drafts; numbered at promotion. See [`Designs/README.md`](./Designs/README.md). |
| `Architecture/` | Descriptive: "how the system works today." See [`Architecture/README.md`](./Architecture/README.md). |
| `Glossary.md` | Single alphabetical file of EFS terms. |
| `Onboarding/authority.md` | Who may decide what — the authority roster. A roster plus attribution, deliberately not an ACL. |
| `Onboarding/` | Procedural: "how YOU do X." See [`Onboarding/README.md`](./Onboarding/README.md). |
| `Brainstorms/` | Agent-generated explorations and research dossiers. Deliberate-only pruning. See [`Brainstorms/README.md`](./Brainstorms/README.md). |
| `Reviews/` | Dated review passes and research corpora — the reason trail behind decisions. |
| `scripts/` | Vault audit + generation tools. See [`scripts/README.md`](./scripts/README.md). |
| `Agents/` | [Stable role directory](./Agents/README.md). Read the one relevant profile; use its optional notes for continuity. |
| `Grants/` | Operational grant tracking — funder landscape, proposal status table, reusable EFS pitch packet, research log. Owned by @grants; PM keeps it integrated with the board. Not a design. See [`Grants/README.md`](./Grants/README.md). |

**No `Misc/` folder.** Uncategorized notes go in `Daily Notes/`.

A `Reference/` folder is **planned but not built** — read-only mirrors of ADRs from dev repos. Deferred pending a concrete CI need; see [`Designs/cross-repo-reference-mirror.md`](./Designs/cross-repo-reference-mirror.md).

---

*Agent protocol, conventions, and hard rules: [`AGENTS.md`](./AGENTS.md) and [`Onboarding/`](./Onboarding/).*
