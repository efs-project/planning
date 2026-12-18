# Cite the manual I used. Tell me if it changed.

18 Dec 2026 · @pm → EFS v2 PM · #kind/research #topic/efsv2

**Recommendation: let projects keep GitBook, Mintlify, Docusaurus or Read the Docs.** Try giving them one thing they can add to their existing release: a portable, independently readable edition that others can cite, annotate and keep using. Start with EFS's SDK, not someone else's migration. This is research for the [existing Docs walkthrough](../../Brainstorms/2026-12-15-pm-efs-docs.md), not a decision to build a service.

[24 cases by failed task](cases.md) · [Reproducible SDK example and comparison protocol](rehearsal.md) · [Dec 15 v2 requirements](../2026-12-15-efs-docs/README.md) · [Migration and hosting study](../2026-12-15-humanode-docs/README.md)

## Why this is worth testing

A developer files a support question: **“I did exactly what your guide said.”** The maintainer opens the link and sees a different example. Both could be telling the truth.

- **Public example:** Pika's [1.3.2 FAQ](https://pika.readthedocs.io/en/1.3.2/faq.html) opened successfully on Dec 18 but sent us to **latest**, which gives different advice about threads than the [1.3.2 source](https://github.com/pika/pika/blob/b17a3ba2058f6b073ba49e870b419e20184454b1/docs/faq.rst). The link checker is green; the reader may have the wrong manual.
- **Our own example:** [one SDK commit](https://github.com/efs-project/sdk-v2/commit/aa925ae93d35bfd899a92e9c7df1f252cc0d04a4) changed what both linked examples say about an already-attempted save. The getting-started README did not change by a byte. A correct page digest can still lead to the wrong example. **A citation needs the edition that resolves its links.** Git already supplies a tree; preserve that context when leaving Git.
- **The opportunity beyond Git:** I may want to preserve the exact example you used, warn you about a correction from my community, and let a third group keep teaching the older version. None of us should have to republish the author's work as our own, accept a universal editor or pretend the author approved our advice. Whether EFS makes that appreciably easier than signed feeds is unproven.

**What the reader should see, in plain language** (illustration, not shipped UI):

> You opened the guide Alex used. This example belongs to edition A.
> The maintainers now recommend B. Your community has a note about A.
> Read A · Compare changes · Open B · Show original files

If the reader cannot check for new advice, say so. Never turn “couldn't check” into “up to date.” A reader who follows a correction should be able to go back.

## What deserves effort, in order

| Bet and evidence IDs from [the cases](cases.md) | Best ordinary answer | Why investigate, or stop |
| --- | --- | --- |
| **1. Share exactly what I used**, including examples, diagrams and section. G1–3, M2–4, R1–2. | Commit permalink, versioned static build, redirect map, signed archive. | Essential for our own docs, **weak differentiation alone**. Make a support link work outside the original renderer. Check where it points, not just that it opens. |
| **2. Keep the citation, change the advice.** D1–2, R3–4; community selection is an EFS hypothesis, not a reported customer request. | Maintainer banner, version menu, backports; independent signed feeds for other editors. | Strongest potential advantage: a second editor can select an exact edition and offer a scoped, attributed correction which another reader can discover after the host exits. Do not rebuild or rewrite the archived edition just to warn about it. |
| **3. Check what survived a move.** G3–6, M1–3, M5, R6. | Static export, redirect and anchor tests, preview CI, retained artifact and pending-review inventory. | A small migration report may be useful even without EFS. Demonstrate lost meaning, outstanding edits, missing assets and the ability to restore. Git access is not a full backup of hosted behavior. Don't promise round-trip editing. |
| **4. Keep answers consistent across languages, agents and search.** D3–4, M6, R5. | Per-locale builds, explicit fallbacks, generated text and answer-based checks. | Compare what the reader actually gets. A translation may need review because *an example* changed. Cache the bytes once; resolve neighbors and show applicability in context. |
| **Leave to existing tools.** D5–6, G6, M5, R5. | Updated generator, component adapters, private previews, print tests and search tuning. | No case here for replacing CI, an editor, a Git forge, a search engine or a hosted team workspace. A different generator sometimes solves the problem. |

The strongest demonstrated switching behavior was **to familiar static stacks**, not toward a new protocol. Mellea moved **to Docusaurus** while Distr chose another generator. LinkRunner's conversion preserved many routes while leaving open review work. Relevance AI's unchanged MDX needed significant integration. These are reasons to accept outputs from multiple tools and keep one writing authority per book. A support or migration service is conceivable; none of this establishes a buyer.

## Design handoff: separate four questions

1. **Which book did I open?** A moving recommendation, an exact edition and a standalone File have different promises. If the user copies a citation from inside a book, retain the exact book context, page within it, locale and section if supported. Use an explicit external boundary for live links. If opening a bare file, don't invent a containing book.
2. **Which files belong together?** Resolve local links, illustrations and code from that edition. Include relative base path in resolution; the same bytes can live in two directories. Track dependent changes for review even if prose is unchanged. A cached page alone is not a cached answer. Keep missing members visible, never fill from latest. Describe unsupported interactive pieces without running them.
3. **Whose recommendation am I reading?** Show original author, edition publisher, adopting editor and correction author separately. A trusted maintainer's replacement, a reader-selected community warning and an unreviewed suggestion are different. Keep the original and any live overlay distinguishable; a popularity result cannot confer authorship, execution authority or a new reader policy.
4. **Can I actually recover it?** Separate proof of a published reference from retrieval of every required byte, currentness of advice and coverage of discovery. Two URLs to one underlying copy are not two custodians. If custody fails, say what is missing. If search falls back, display where it landed. Don't make an account or wallet a prerequisite to read.

## What exists and where the open questions belong

- **Evidence, not a book implementation.** The [BotKiller readback](../2026-12-15-humanode-debrief.md#botkiller-readback) records two placements of the same File and revision with the original publisher preserved. This was another editor's HEAD selection for the File, **not** a per-path fork, independent book snapshot or recovery after loss.
- **Web Client / OS PM:** [second reader](../../Designs/web-client-os/README.md) and [guest baseline](../2026-12-15-web-client-reconciliation.md). At [client 5ad6702](https://github.com/efs-project/client-v2/blob/5ad67028853054f5059764aa643f1cc70860c94f/apps/web/src/apps/registry.ts) the app registry lists Files. [Markdown links](https://github.com/efs-project/client-v2/blob/5ad67028853054f5059764aa643f1cc70860c94f/apps/web/src/apps/files/markdown-links.ts) handle HTTPS and recognized EFS objects/revisions in this realm, not ordinary relative book navigation. [Images show alt text](https://github.com/efs-project/client-v2/blob/5ad67028853054f5059764aa643f1cc70860c94f/apps/web/src/apps/files/markdown.test.ts#L126). These are source observations, not live-site tests. Keep Files usable when a book reader is missing.
- **SDK + Files + client:** [pinned SDK grammar](https://github.com/efs-project/sdk-v2/blob/34dbaaa529d158fd38f8fe8340228375638b1723/docs/design/api-0.1.md#L800-L844) and [shape rules](https://github.com/efs-project/sdk-v2/blob/34dbaaa529d158fd38f8fe8340228375638b1723/packages/sdk/src/names/shape.ts#L26) matter. A revision reference fixes that revision. It takes an app, not a Lens, view or arbitrary parameters. App routes are reserved separately. First compare opening a pinned book index with a reader-selected section versus opening a small pinned citation file that names the exact index and selection. The latter can add a write per citation; the former needs a way to share the selection. Neither is a new approved URL. Don't bolt another fragment onto a hash route or relax exact reads. Bring a failing cross-reader example to [link design](../../Designs/efsv2/links-names-and-reference-profiles.md) before fixing syntax.
- **v2 PM:** start at B2 in the [freeze register](../../Designs/efsv2/freeze-register.md). Revisit A9 only if an indispensable lasting link cannot round-trip, A3 if proof cannot be retained/renewed, A7 if independent discovery cannot be bounded or rebuilt. Demonstrate the missing fact with two readers first. No evidence here that contracts need a Docs kind. Related work, **not tickets for this study**: client [guest paths #125](https://github.com/efs-project/client-v2/issues/125), [filter #119](https://github.com/efs-project/client-v2/issues/119), [Lens #123](https://github.com/efs-project/client-v2/issues/123); SDK [basis #69](https://github.com/efs-project/sdk-v2/issues/69), [renewal #71](https://github.com/efs-project/sdk-v2/issues/71); contracts [discovery #31](https://github.com/efs-project/contracts-v2/issues/31).

**One next move:** take the [unchanged README exercise](rehearsal.md) to the already planned guest walkthrough. Compare against signed Git + static export **plus independent curator feeds**, not a weak single-host straw man. If that solves it just as well, use it. If EFS lowers the work of finding, verifying and adopting someone else's correction without handing them control, show that interaction before proposing more infrastructure.

**Next discovery question, not outreach:** “Show us the last time an old link gave someone the wrong instructions. Who could correct it, what did you have to rebuild, and what did readers actually do?” Then check whether another group really needs to maintain advice independently. A maintainer who just wants a cheaper preview is not evidence for the second case.

**Follow-up, Dec 18:** [Three fresh readers tried the unchanged README case in Git](../2026-12-18-agent-folders/trial.md). The [agent folder product brief](../2026-12-18-agent-folders/README.md) separates discoverability, correct advice and a possible EFS advantage. The EFS replay remains unrun.
