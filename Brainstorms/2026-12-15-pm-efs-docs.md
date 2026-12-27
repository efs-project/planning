---
agent: pm
date: 2026-12-15
status: reference
anchors:
  - area: client
  - area: sdk
---

# EFS Docs: open a folder, read a book

**James's direction, Dec 15.** EFS is hard to explain. Make our own project, SDK and developer guides (especially Views) the first test of publishing documentation on EFS. We need them even if nobody else migrates. A person following a link should land in the explanation, not have to learn the file manager to find it.

**First question for the reader:** “How do I open a file with the SDK, and why can the same folder look different in two apps?” A link to our docs should let a new developer answer both. The test below is a PM proposal, not a release commitment.

## One link, two ways to look

- Open a folder link cold, without a wallet or OS setup. Give the article one large reading pane and show the current page in the navigation. Try a left outline on desktop and a collapsible contents list on a phone. Keep **Show files** available on the same folder. Layout is open.
- Follow a relative Markdown link, jump to a heading, go back and share the deep link. In a fresh browser it should return to the same section. Keep an ordinary HTTPS share path for people without a protocol handler.
- Show an inline screenshot and a diagram with meaningful alt text. Start with a static diagram image; no executable diagram language required. Resolve local assets relative to the page, verify their bytes, and show a useful fallback if missing. An article must not run embedded code or silently load tracking pixels.
- **Dec 27 clarification from James:** make EFS destinations clickable inside Markdown using the current [Browser and URL work](../Designs/web-client-os/browser-views.md#humanode-shares-a-guide). Exercise a folder, current file, exact revision and requested View. Keep the intended network and target or explain why they cannot open. `efs://` expresses the goal of a host-independent reference, including between chains. Its syntax is not settled. Don't substitute a prefix or introduce a Docs-only grammar. [Wiki and the host-loss test](../Reviews/2026-12-27-efs-wiki/links.md).

## Start with real pages

| Reader task | Source for the first walkthrough |
| --- | --- |
| Understand EFS | Turn one example from [EFS foundations](../Designs/efsv2/efs-foundations.md) into a short introduction. Show one collection as Files and Docs. Distinguish a Lens (whose statements count) from a View (how to present them). |
| Read a file | Keep the [SDK overview](https://github.com/efs-project/sdk-v2/blob/34dbaaa529d158fd38f8fe8340228375638b1723/README.md), [quick start](https://github.com/efs-project/sdk-v2/blob/34dbaaa529d158fd38f8fe8340228375638b1723/packages/sdk/README.md) and [getting started](https://github.com/efs-project/sdk-v2/blob/34dbaaa529d158fd38f8fe8340228375638b1723/examples/getting-started/README.md) in their original directory structure. Land on “2. Open and read a file”. Mark SDK prerequisites and version; do not imply an npm release. |
| Understand a View | Explain the [folder Wiki](https://github.com/efs-project/client-v2/blob/2bd882d2515ee2767b5a54df3a862430e9e36b87/apps/web/src/apps/files/wiki.ts) using a screenshot and a diagram of the same files rendered two ways. Label proposed extension points separately from APIs a developer can use today. |

**First check, verified in the source tree on Dec 15.** Resolve each inline relative link against its page's directory at SDK `34dbaaa5`, then compare the resulting paths with `git ls-tree -r`. All 16 link occurrences point to existing files (13 distinct targets). The overview's `examples/getting-started/README.md` and the quick start's `../../examples/getting-started/README.md` reach the same guide.

**What a three-page export would miss:** 11 distinct targets outside the sample, including code examples, limitations and API references. Include those dependencies or explicitly link to the matching source revision. Do not silently send someone reading an old guide to today's `main`. In each reader, try the two routes without hand-editing the Markdown; record the actual destinations and any failures. Browser behavior is untested.

**Baseline, Dec 15 (source inspection).** Client `2bd882d2` has a Wiki pane (`wiki.md`, then `README.md`). [Markdown tests](https://github.com/efs-project/client-v2/blob/2bd882d2515ee2767b5a54df3a862430e9e36b87/apps/web/src/apps/files/markdown.test.ts) expect alt text only for images. [Link handling](https://github.com/efs-project/client-v2/blob/2bd882d2515ee2767b5a54df3a862430e9e36b87/apps/web/src/apps/files/markdown-links.ts) allows HTTPS and SDK-recognized object and revision targets in the current realm. These are not general relative page navigation or literal `efs://` support. Test current behavior against [SDK link forms](https://github.com/efs-project/sdk-v2/blob/34dbaaa529d158fd38f8fe8340228375638b1723/docs/design/api-0.1.md#4-names-paths-links) before proposing protocol changes.

## Publish once, keep the history

**Keep one source per page.** Let the SDK team maintain examples with its code. For a Git-backed edition, record the reviewed source commit and path for each repo, include the linked media and navigation, and associate the edition with its EFS publication. A proposal or branch update alone must not change the published guide. Keep ordinary Markdown folders readable without Git.

**The test that connects Docs to the forge:** a reader spots a mistake on edition A, follows “Edit this page” to the right source and proposes a correction to the example and diagram together. A maintainer reviews it and publishes B. The current link should show B. A support ticket citing A should still open A with A's diagram and internal links, even if the chapter moved in B. Pinning one Markdown file does not pin its dependencies.

Use ordinary Git and a review on the existing host first. Then move the repository and check that the two original commits and their trees survive export, and that another reader can trace both published editions to their sources. Keep Git authorship, EFS publisher and editorial approval distinct. A contributor should be able to publish a translation from the same source without changing the official guide.

Use the existing [Git collaboration direction](../Designs/efsv2/owner-rulings.md#2026-08-07), [wiki workflow](../Reviews/2026-08-07-efs-git-corpus/wiki-and-collab.md#5-links) and [proposed Git checks](../Reviews/2026-08-07-efs-git-corpus/prototype-plan.md#wiki). A decentralized forge remains a product in its own right. Building its full review system is not a prerequisite for the reader.

## Follow-through

**Dec 17 update:** save the public inputs from this walkthrough for the [spring library handoff](./2026-12-17-pm-archive-readiness.md#proposed-spring-rehearsal). Can a second reader reconstruct the guide and its diagrams without our site or search index, then contribute a correction?

The [planning backlog](../Kanban.md#backlog) tracks the walkthrough for [the v2 PM's “A book we own” trial](../Reviews/2026-12-15-humanode-docs/README.md#proposed-sequence-and-stop-conditions). Compare **native folder reading** and **publishing a compiled site** on the same reviewed Git snapshot. Neither reader writes back. A working hosted site alone does not pass the folder test.

For each reader, record the source revision, which page and heading each link reached, whether search found the guide, what happened to the diagram, and the cost of publishing a correction. Route the smallest failing example to the client, SDK or Git owner. The [feasibility review](../Reviews/2026-12-15-humanode-docs/README.md) owns the publishing and partner questions. No migration, paid work, deployment or product deadline is assumed.
