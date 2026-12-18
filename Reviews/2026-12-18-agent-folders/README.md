# Give every project a folder an agent can consult and a human can check

18 Dec 2026 · @pm · #kind/research #topic/agents #topic/efsv2 · Product options, **not** a roadmap, adopted design or partner commitment.

**Start with a release check for public SDK documentation.** Take five questions that keep coming back to a project's maintainers. Can someone else's assistant answer them using the right release, show its sources and notice when one example changes? Sell the work of finding and fixing those discrepancies. Leave the resulting public reference folder usable for free.

[One-page explanation of Jake Van Clief's method and critiques](method.md) · [Market, onchain examples and money](market.md) · [Three cold reads and a proposed comparison](trial.md)

## A support question that makes the idea concrete

Two developers say they followed the same guide. Their assistants give different advice. We checked our own SDK: **the README was identical but both linked examples changed**. A reader limited to the page could not settle the question. Two fresh readers following the same relative links in different source trees reasonably reported different advice. [What we ran and what we didn't](trial.md).

Imagine the maintainer receiving this instead of a screenshot of an AI conversation:

> **Does this mean my save is already in progress?** Not necessarily. In the edition you used, another save may share just part of your data.
>
> **Why did my teammate hear otherwise?** Their earlier guide linked to a different example.
>
> **Check:** [your example](https://github.com/efs-project/sdk-v2/blob/aa925ae93d35bfd899a92e9c7df1f252cc0d04a4/examples/getting-started/copy.mjs#L74-L82) · [theirs](https://github.com/efs-project/sdk-v2/blob/bc5289648807a84cf784d752992c77d150d22068/examples/getting-started/copy.mjs#L74-L78) · [what changed](https://github.com/efs-project/sdk-v2/commit/aa925ae93d35bfd899a92e9c7df1f252cc0d04a4)

Illustration based on real snapshots. Git can already do this. **EFS earns a role when people outside the original project need to maintain and discover related advice without taking control of that project.** A wallet team might maintain a note specific to its integration. Another adopter could find, test and recommend that note while showing exactly where it diverges from the upstream manual.

## Same folder on disk, three different jobs

| | ICM workspace | Agent Skill | EFS folder as a public source |
| --- | --- | --- | --- |
| Main question | Where does this job resume? | How do I do this recurring task? | Which material, from whom, selected by whom, at which point? |
| Reader | Someone doing or reviewing work | A compatible agent host and its user | Different humans, apps and agents with different trust choices |
| Entry and loading | Small task route → step → references and work | Discovered description → selected SKILL.md → optional resources | Proposed small task index → exact edition → requested members; choose who to follow separately |
| What changes | Inputs, drafts, checks and status | Versioned instructions, scripts, assets | Publications, nominations, corrections, availability and reader selections evolve independently |
| Control | Workspace owner and review process | Author ships; local operator decides whether to install and run | Contributors speak for themselves; an editor selects; the reader decides whom to use |
| Persistence | Local files, optionally Git or shared storage | As strong as the distribution and retained dependencies | A verifiable reference and retained bytes are separate needs. Not a permanence promise. |

**Keep the public recipe, not everyone's kitchen.** Start from allowlisted public material, not automatic syncing of private workspaces. A writer can use ICM internally; a reader need never have heard of it. A browser, a local checkout and a tool adapter can use the same release. No new folder syntax required to start.

## Four bets, in order

| Direction | First user and potential payer | Smallest useful offer | What beats us or kills it |
| --- | --- | --- | --- |
| **1. Public project reference folder** | Developer using an SDK; maintainer or support lead pays to catch wrong answers and reduce repeat escalations. | One release, five real questions, exact source links, one correction, second reader and downloadable folder. | Git + tests, Context7, Mintlify. If help is needed only at cutover, sell a migration check, not subscriptions. |
| **2. Skills as a companion to a release** | Integration developer; SDK vendor pays for distribution checks, compatibility and maintenance. | One separately reviewed, optional read-only skill finding the right reference edition on two clients. | GitHub CLI, signed folders, ETHSkills, AGNTCY, Permamind. Skip if direct links or a tiny index work just as well. |
| **3. Shared ICM workspace** | Maintainers in two organizations who run the same onboarding or review process; a program sponsor pays for mapping and training. | Share one public checklist, blank template and approved reference set; separate local runs. | Shared Git or a drive wins for one team. Private casework, live queues or competing writes require other systems. |
| **4. Curated directory** | Community users comparing alternatives; an ecosystem sponsor might fund a maintained shortlist. | One editor's selection of existing folders; a second editor can disagree and export their list. | Skills.sh, OCI/AGNTCY and existing registries. No general marketplace, token or pay-to-rank. Wait for actual repeat curators. |

[Direct alternatives, public list prices and switching evidence](market.md). The recommendation is to start on an **existing budget for support or migration quality**, not to assume that builders will buy permanent storage. Rehearse with EFS itself. [Humanode's Dec 17 post](https://blog.humanode.io/efs-on-humanode-onchain-file-system/) explicitly states intent to move its docs from GitBook. This is a relevant conversation starter, not a completed migration, scope agreement, permission to copy, budget or purchase order. The same article distinguishes Files on Testnet 5 and votes on mainnet.

## What this changes for EFS

1. **Make the folder useful before any installation.** A guest opens a normal guide. Alongside “Show files”, imagine “Use with my assistant”: give the user a small public reading list and a link they can paste. A compatible tool can retrieve only the matching instructions, examples and source notes. Offer a plain-text or downloaded version for hosts that can't resolve EFS. No wallet, account or arbitrary tools needed to read. Test the paste path before building an MCP service.
2. **Resolve the release before reading its members.** A maintainer can keep Git as editor and export a reviewed, allowlisted set. A small ordinary file can list supported product version, source commit, relative paths and exact revisions/digests. Keep a separate moving recommendation. Changing one linked example changes the edition even if the guide is identical. A new reader should be able to take away both the index and the necessary bytes. Use the [Docs compatibility test](../2026-12-18-docs-scout/rehearsal.md), not a new identity scheme.
3. **Turn questions into shared regression tests.** A reader can suggest “when using version X, does Y apply?” plus a minimal example and cited evidence. The maintainer reviews the expected answer separately. Other communities can adopt that one question or publish a competing expectation for their environment. Next release, rerun only affected questions when dependencies are known; include a full check for untracked changes. A useful contribution can be a question that catches a mistake for everyone.
4. **Let the reader challenge an answer.** Offer a compact source trail: edition requested and actually used, exact cited members, original publisher, selecting editor, scoped corrections and what couldn't be checked. Label tool retrieval and model citation separately; neither proves hidden reasoning. Keep the query, prompts and logs private by default. A correction updates advice, not the old evidence. A vote could choose which guide is featured, never what is true.
5. **Don't turn community speech into execution authority.** Remote Markdown, even a file called AGENTS.md, is untrusted reference content. Do not place it into host auto-discovery, run scripts, sign, install, vote or change the saved Lens as a side effect of opening a folder. Make adoption of a specific skill revision and grants separate local choices. No personal memory, credentials, private run outputs or silent publication of support tickets. Content hashes prove byte agreement, not safety or availability.

**Where to take it:** [EFS Docs](../2026-12-15-efs-docs/README.md) and the [Web Client / OS second reader](../../Designs/web-client-os/README.md) are the natural home for the trial. Check [agent privacy](../../Designs/web-client-os/privacy-and-agents.md) and [agent-native work](../../Designs/clientv2/agent-native.md) as proposals, not deployed protections. Reuse [NANDA](../../Brainstorms/2026-07-29-pm-nanda-neutral-agent-infrastructure-pressure.md) and [AGNTCY](../2026-09-03-agntcy-deep-dive/README.md) for optional discovery. No evidence yet for new contracts, a universal ranking system or a second source of truth for docs.

## Only James can decide

- If a project wants just the release or migration check and will not adopt EFS, is that still work worth taking? Recommendation: yes if bounded and it improves reusable open tooling.
- After a first public rehearsal, is the priority a paying design partner or a second independent community adopting a shared correction? The former validates a service; the latter tests why EFS should exist. Don't claim one proves the other.

No build or outreach implied. [Start with the question, not the infrastructure.](trial.md)
