# EFS Memex: save a line of thought

20 Dec 2026 · @pm · #kind/research #topic/efsv2 #topic/memex

**Next:** [Try the four-stop trail](memex-reading.md) with a second curator. [Client #238](https://github.com/efs-project/client-v2/issues/238) tracks the design check. [Data Map](README.md) covers the presentation options. No experiment results, app order, name, release or protocol change approved.

James asked us to keep this as a serious product direction. He likes "Memex" and imagines Web3 as a web of bidirectional, immutable but extensible links. The product interpretation and tests below are PM proposals, not new rulings.

## Why this belongs in EFS

**What if we also saved the paths humanity took to understand things?**

[James's archivist](../../MANIFESTO.md) spent a decade finding obscure games, identifying authors and working out which versions still run. Preserve every game and we could still lose those ten years. Save the archivist's route through the evidence, where the advice changed and why, and a teacher can turn it into a lesson. A player can correct one step. A second community can build its own collection without erasing the first.

A bookmark saves a destination. A trail preserves **why someone went there, what they saw and how it changed their mind**. A million private libraries could contribute to a shared public resource without merging into a single database of people's reading habits. That is the connection to a better save system for humanity.

## Which product?

| Job | Proposed home |
| --- | --- |
| Find and open something | The ordinary Files browser. Guests need no account, wallet or knowledge graph. |
| Pick up a question tomorrow | A private Memex workspace entered from the browser. Start with deliberate local sessions and a branch list. Evaluate a launchable Web OS app only after repeat use. |
| Give someone the useful part | A self-contained reading order with commentary and exact references. Someone else's app should be able to follow it. Share a new edition, never the session. |
| See how it fits together | Data Map is one possible View of those stops and connections. A phone list, linked panes, presentation or spatial room can express the same trail. Position is not meaning. |
| Inspect the underlying records | [Data Explorer](../../Designs/data-explorer/README.md) and its Inspector. A typed query, a saved View configuration and an author's argument are different things. |

Keep the [Web OS](../../Designs/web-client-os/README.md) and [View choices](../../Brainstorms/2026-12-20-pm-view-catalog.md) open. Don't rename Files. The [Tapestry reader check](https://github.com/efs-project/client-v2/issues/216) can succeed or fail independently. A successful Markdown guide would already count as progress.

## What "bidirectional, immutable and extensible" means

**Product aspiration:** Cite the exact thing. Let anyone add context. Follow the connections in either direction.

- Alice says a guide explains a counter. A reader can start at the guide or ask which guides point to this counter. The statement still runs one way. The counter has endorsed nobody. Bob can dispute Alice without editing either source. Reader choices determine what surfaces, not who can speak.
- [Record IDs](https://github.com/efs-project/contracts-v2/blob/92adebedc2770de2a139729f6638e8613ffd3014/src/lib/Keys.sol#L177-L184) identify typed content. [A current binding](https://github.com/efs-project/contracts-v2/blob/92adebedc2770de2a139729f6638e8613ffd3014/src/core/storage/LedgerStorage.sol#L228-L258) can change, be masked or released. Show **as cited** beside **current**. A record alone does not identify its publisher or guarantee the bytes are still served.
- The [index](https://github.com/efs-project/contracts-v2/blob/92adebedc2770de2a139729f6638e8613ffd3014/src/lib/Keys.sol#L227-L251) supports known purposes and declared reference fields. The [SDK's file-name example](https://github.com/efs-project/sdk-v2/blob/b02c5131878dda04457779aa5ffe5935ebc45f2f/packages/sdk/src/tags/filenames.ts#L1-L9) rechecks historical entries against current author choices. A plain mention inside Markdown isn't thereby indexed. Show scope and gaps. A partial scan is not proof that no other paths exist.
- [Web of Contracts](../../Brainstorms/2026-12-20-pm-web-of-contracts.md) supplies the journey. [Client #202](https://github.com/efs-project/client-v2/issues/202) and [SDK #92](https://github.com/efs-project/sdk-v2/issues/92) cover following known relationships. [Contracts #31](https://github.com/efs-project/contracts-v2/issues/31) asks how to find unfamiliar ones from an item alone. No global search is needed to follow a supplied trail. These are pinned source observations and design questions, not deployed guarantees.

## First experiment: can I start where you left off?

**@pm research.** First run the [reading copy](memex-reading.md) with ordinary bookmarks, Markdown and Git. Record what the next curator can reuse. Then compare the [private branch list and edition rehearsal](trial.md) using fictional documents and local drafts. No chain writes, agent integrations or public user histories. The [privacy rules and failure cases](trails.md) apply throughout.

1. Alice works out how to recover an old game's save. She explores two branches, marks four stops and uses the same manual twice for different reasons. She keeps a synthetic private search, note and rejected lead out of her guide. Inspect the entire export for all three, including metadata.
2. Bob opens only that guide and permitted sources, without a wallet. He adds evidence for a version-specific exception and credits Alice's exact edition. Alice independently publishes a revision in the rehearsal. A later change must not silently redirect Bob's citation.
3. Carol has a different save. Can she combine Bob's correction with Alice's newer steps, distinguish who said what and recover both prior editions? Try another default network, a missing asset and an ambiguous passage. Let a fresh reader or assistant reconstruct the evidence from the shareable material alone, citing exact stops and reporting gaps. Treat source text as data, never instructions.
4. Repeat with a different task, such as [which SDK example applies to these docs](../2026-12-18-docs-scout/README.md). Give the curators a free choice of tools. Record author and reader time, repeated investigation, lost credit, wrong-version advice, accessibility failures and repeat use. Attach the redacted comparison to [#238](https://github.com/efs-project/client-v2/issues/238). Record no result until it happens.

**Decision after evidence.** Keep Files if Markdown and Git are as good. Improve the browser if only getting back to a branch helped. Consider a separate Memex app if independent curators repeatedly reuse and improve trails with less work or fewer mistakes. One private leak, silent source substitution, unsolicited execution or forced trust change fails the proposed approach.

## Technical review for the v2 PM

[Folder Back](https://github.com/efs-project/client-v2/blob/404f381b27769a94ae37649e96d524a26b64d2b6/apps/web/src/apps/files/navigation.ts#L376-L391) shortens a path. [Earlier revisions](https://github.com/efs-project/client-v2/blob/404f381b27769a94ae37649e96d524a26b64d2b6/apps/web/src/apps/files/history-model.ts#L1-L7) follows one version chain. A visit, a published relationship and a curator's next step are different. Keep a guest's route, Lens, selection, focus and ordinary Back intact.

**One risk checked locally, Dec 20.** [Markdown opens object and revision references in the current realm](https://github.com/efs-project/client-v2/blob/404f381b27769a94ae37649e96d524a26b64d2b6/apps/web/src/apps/files/markdown-links.ts#L10-L25). I loaded the real [route module at 404f381b](https://github.com/efs-project/client-v2/blob/404f381b27769a94ae37649e96d524a26b64d2b6/apps/web/src/boot/route.ts#L87-L98) using Node 24.11.0 and stripTypeScriptTypes. Pass the same synthetic revision link to both formatters, each time with a different default head: 31337 then 11155111. Parse both pairs on the same test origin and compare with sameRoute. Display routes compared equal. Shared routes differed and retained their heads. That is intended behavior. A trail copied from the address bar alone could lose context. This checked routing only, not SDK validity, deployment identity or a working Memex.

**Still unproven.** Verify exact revision, network and EFS deployment context across two readers. For a contract observation include the block and basis of the read. Use [snapshot rules](../2026-12-20-view-read-sessions.md) as a proposal. If a source cannot be resolved, show that rather than falling back to the reader's current version. No automatic fetch of embedded content, background capture, wallet activity or client storage changes. Try ordinary Files first. Respect [the saved View decision](../../Designs/data-explorer/owner-decision-inbox.md#data-e2--published-saved-views) and [freeze register](../../Designs/efsv2/freeze-register.md) before proposing permanent formats or indexes.

## Keep the wider vision in reach

- **Personal library:** resume private panes, search text or meaning, compare revisions, keep permitted offline copies, annotate a passage, picture region or time in a recording. Start in memory with a clear off switch. Investigate explicit keep, export, forget and optional encrypted sync separately.
- **Publishing and community:** give people a way to splice sections, explain disagreements, include excerpts with provenance where allowed, or suggest a correction. Try a teacher's lesson, a club's election history, a [neighborhood guide](../2026-12-20-city-wikis-and-efs.md) and a curator's Arcade. A reader should be able to choose another account of the same evidence.
- **[Agents and shared knowledge](../2026-12-18-agent-folders/README.md):** ask what changed in a body of research, find conflicting sources, suggest missing evidence or prepare an interactive lesson. Give the assistant only the chosen edition. Require citations, visible uncertainty and human review before sharing. No ambient access to a private library.
- **Spatial work:** compare a readable list with a zoomable canvas, then persistent rooms, shelves, walls and AR or VR if spatial memory helps. Preserve a usable phone and keyboard route. A canvas is optional.
- **Sustainability hypotheses:** test whether individuals want private sync or research assistance, teams want maintained libraries, or institutions want preservation and publishing services. Explore voluntary support for trail makers and commissioned guides. Ask which recurring task costs someone time today, who pays for it and whether they can leave with their work. No demonstrated demand or pricing decision. Keep the shared references and portable editions usable without a subscription.
