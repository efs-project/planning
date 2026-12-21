# EFS Data Map: save the trail, share the useful parts

20 Dec 2026 · @pm · #kind/research #topic/efsv2 · Input for James and the EFS v2 PM. No app order, format, standard, campaign or implementation approved.

**James's question.** Could a visitor browse EFS data visually, make a map from what they find and give it to someone else? He wants to explore viewing Tapestries. He sees Data Map as a possible second app beside the Data Browser, or a visualization inside it. His [follow-up on branching history](https://news.ycombinator.com/item?id=50976212) changes the first comparison I'd make.

**My recommendation: let the map grow while someone reads.** Start with a private branch list, not a blank canvas. Mark useful stops. Turn a handful into a guide. Let the next person follow it, challenge a step or make a different guide without starting over.

**Memex follow-up:** [What if we saved the paths people took to understand things?](memex.md) Try the [four-stop reading trail](memex-reading.md). [Client #238](https://github.com/efs-project/client-v2/issues/238) asks whether another curator can reuse and extend the work. A map is one way to read it.

[Why history comes first](trails.md) · [Six user stories and alternatives](field-guide.md) · [Three real files and the format comparison](formats.md) · [Build vs reuse, checks and stop conditions](trial.md) · [Tapestry reader question](https://github.com/efs-project/client-v2/issues/216)

## What would make this memorable?

A player opens a club's homepage. "Who picked this game?" She follows a ballot, reads the rules and discovers another club used the same result differently. She backs up, takes the other branch and finds the guide that explains why. The first branch is still there.

She sends her friends four stops, with her own one-line notes. On a phone they read it like a story. At a desk one zooms out, checks the actual links and adds a dissenting account. A month later the club changes the front page. Her guide still identifies the earlier choice, whether or not anyone still serves the game. This is a proposed [Web of Contracts](../../Brainstorms/2026-12-20-pm-web-of-contracts.md) demonstration, not a claim about a live club.

The powerful unit is the **route someone chose through the material**. A library can preserve every document and still lose the years somebody spent figuring out which ones matter. That's the [better save system](../../MANIFESTO.md) argument in one product.

## One browser, a possible second app

| Product option | What a user does | Tradeoff |
| --- | --- | --- |
| Browser only | Opens a file, follows a reference beside it, returns to a fork, marks a waypoint and opens an existing map. | Cheapest place to test demand. A reader alone won't help someone edit competing tours. |
| Data Map as a separate app immediately | Opens a workspace, gathers sources across folders, arranges, annotates, presents and remixes them. | Credible second app, but now needs draft recovery, imports, accessibility and an audience before we know why people come back. |
| **Shared reader, optional studio** | Start in Files. Choose "Make a guide" on selected stops. Later open the same edition in a dedicated editor, a simple list or someone else's map reader. | Best bet. Keep two distinct jobs without shipping two proof systems or making visitors install an app. Separate app does not imply separate repo. |

The existing [Data Explorer proposal](../../Designs/data-explorer/README.md) already includes graph projections and saved views. A bounded graph of **what sources say** fits there. **What I did** belongs to private history. **What I want you to understand** is an authored collection. Those can look alike but a click, spatial proximity or generated suggestion must never become an assertion from the source. Preserve [reader choice](../../Brainstorms/2026-12-20-pm-view-catalog.md) and the [existing publication decision boundary](../../Designs/data-explorer/owner-decision-inbox.md#data-e2--published-saved-views).

**Build the EFS-specific parts. Borrow the rest.** Try a compact list and existing Views, open original Tapestries outside the editor as the baseline, and test an inert reader. Treat JSON Canvas as a layout exchange, not a new EFS protocol. Borrow a layout engine only when simple columns fail. Use ordinary Files before proposing a new Type. No global crawler, shared database of private histories, compulsory app or new contract needed to test this.

## Why it could earn a second app

- **Docs and agent research:** publish a guide through the right SDK release, example and correction. An assistant proposes evidence and gaps. A person reviews the route. The next assistant can follow the structured sources without relying on screen coordinates. See [Docs](../2026-12-18-docs-scout/README.md) and [agent folders](../2026-12-18-agent-folders/README.md).
- **Contracts and communities:** start with an illustrated Humanode home. Follow documentation, BioMapper, a counter, the exact poll, proposal, discussion, adopted selection and contributor homes. A statement about a contract is different from its own assertion or a verified observation. No partner deliverable implied.
- **Archive, classroom and Arcade:** curate a history of a game's releases, influences, interviews and independent translations. A museum can arrange the same sources by era, a teacher by learning order and a club by favorite games. A route needn't copy media or grant execution rights.
- **Personal pages and the Web OS:** organize a collection or achievements by placing cards in a room. Give another reader a list, tour or zoomable canvas of the same stops. Let people choose a presentation without publishing their private workspace.

**First decision after evidence:** if people reliably return to a branch but never turn it into something another person can use, keep the browser improvement. If a second curator independently extends and republishes a guide while preserving its sources, Data Map has a job of its own. The strongest comparison is [the same task using ordinary files and Git](trial.md), not a blank screen.
