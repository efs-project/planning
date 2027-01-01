# From an interesting link to reusable knowledge

[Organization review](README.md) · 24 December 2026 · two proposals, no scheduled monitoring, accounts, outreach or format changes.

## Community research before social media

Keep this capability with the Project PM until there are repeated opportunities worth missing real engineering time for. A future **Community Research** agent would bring back a problem and useful evidence, not a quota of mentions. Keep listening separate from publishing. Authority to research is not authority to represent EFS.

**One test:** someone reports that a public archive replaced a file under an unchanged identifier. Can the community still distinguish two observations? Bring the original source and contrary evidence, a reproducible example using cleared material, a conventional solution (such as independently retained copies and dated manifests), and the exact part a current EFS reader could demonstrate. If we have no incremental help, propose a [product test](../../Brainstorms/2026-12-17-pm-archive-readiness.md) or do nothing. Don't turn their loss into an ad.

At the next relevant, manually supplied lead, try five fields: **source and date · actual problem · independently checked help · EFS gap or demonstrated result · destination or reason to pass**. Check [prior community research](../2026-07-29-target-communities/README.md) and owning issues first. Route a new example to the existing test, a defect to the owning tracker, a genuinely useful opportunity to James privately. Keep names, private outreach strategy, personal profiles and unneeded copies of posts out of Git. Evaluate whether this changed a test or helped someone, not the number of replies.

- [HN](https://news.ycombinator.com/newsguidelines.html): no generated or AI-edited comments. Supply research and source links privately. A human writes their own response if appropriate.
- [X](https://help.x.com/en/rules-and-policies/x-automation): no keyword-triggered unsolicited automated replies. AI reply bots require prior written X approval. Do not automate account activity.
- [Reddit](https://support.reddithelp.com/hc/en-us/articles/42728983564564-Responsible-Builder-Policy): review only. Check platform access approval, commercial restrictions, [spam rules](https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam) and each community's rules before considering any collection or participation. No scraping or automatic posting.

Only use permitted source access. Mark incomplete coverage. Where human participation is allowed, disclose affiliation, answer the actual question and make the answer useful even without EFS. No accounts, messages, votes or replies follow from this proposal.

### Which question can we answer now?

**Dec 31 · Trial for the future community agent.** At a release, look back at one unanswered public question. Is it still a problem? Can a stranger open one link and do the thing today? Try it as a guest, name any setup or cost, and give the PM the working example or the first step that failed. If someone else solved it well, credit that solution. Keep the question, not a list of people to market to. This is a review prompt, not permission to post.

Example: [the duplicate books discussion](https://news.ycombinator.com/item?id=51143067) has a [useful answer today](../2026-12-31-the-last-shelf.md#try-it-with-two-books): Gutenberg identifies two editions of *Frankenstein* a title match would group together. The EFS part is still a question. Can another catalog discover a reader’s sourced edition note and use it on the right file? Revisit when there is a public example a second curator can try. The catalog check is evidence, not an EFS demo.

## What an OKF reader would see today

[Google's Nov 18 announcement](https://cloud.google.com/blog/products/data-analytics/introducing-okf-v0-3) points to a standalone project. The [canonical spec at 527e81a](https://github.com/open-knowledge-format/open-knowledge-format/blob/527e81aff55992be21507e97004286789126f88c/SPEC.md) says **0.3**, the latest SPEC.md change found through Dec 24. The older Knowledge Catalog copy is not the version authority.

Read-only inventory of planning [70c7e4a](https://github.com/efs-project/planning/tree/70c7e4acf0d8b46bc99eafe4c11cc2a7199a5c22): 995 tracked Markdown files, 64 with initial YAML-like delimiters; 61 parsed with Ruby safe YAML allowing dates and times. No parsed top-level `type`. The remaining three had unquoted lists of wiki links in `related` and no type on inspection. A textual scan found wiki-link syntax in 526 files (includes examples). No lowercase root `index.md`. This is a discovery check, not a conformance certificate or a reason to edit hundreds of files.

Under §§3–6, an untyped file is skipped as a concept and a wiki link isn't a standard graph edge. A conforming bundle could still tell an agent nothing. Missing status defaults to `stable`; arbitrary EFS terms such as `accepted` are not equivalent and can be excluded by current-knowledge filters. A passing validator is not a permission system. **Do not default every proposal to stable or replace our authoring conventions.**

## A small interchange test

Compare native Markdown with a disposable, read-only OKF edition from one pinned, public-safe revision. Start with the [roadmap](../../EFS-v2-roadmap.md), [integration test](../2026-12-21-achievement-and-home.md), relevant [decision record](../../Designs/efsv2/owner-rulings.md) and [freeze register](../../Designs/efsv2/freeze-register.md). No new source of truth.

1. Use a root `index.md` with `okf_version: "0.3"` and explicit concept types and lifecycle. Preserve the original decision, scope, date, authoring status, holds and pinned source link separately. No manufactured trust or inferred approval. Exclude ambiguous mappings until checked.
2. Resolve unambiguous wiki links **only in the export**. Use standard Markdown, exact case, encoded spaces and pinned external links for sibling repos. Report missing and ambiguous targets, don't guess. Leave [vault links](../../Onboarding/conventions.md#paths-and-links), promotions, tags and historical filenames alone.
3. Give a fresh reader each edition and ask: built-in or standalone? Does January authorize a public release? What evidence is missing? Can it recover a superseding ruling and distinguish a local observation from a launch? Check intended concepts and edges, source fidelity and required lookups. Reject on a false approval, silent omission or stale claim. Retain only if it improves retrieval or interoperability enough to maintain.

If there is no advantage for these questions, stay with Markdown and fix the relevant pointers. An exporter is a future scoped decision, not part of this review.
