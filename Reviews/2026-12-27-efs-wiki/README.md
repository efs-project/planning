# EFS Wiki: the answer comes first

27 December 2026 · @pm · Product brief and research, not an approved build or change to the [January goal](../../EFS-v2-roadmap.md).

## Who keeps this moving?

**Project PM owns Wiki as a community product and the follow-through.** James clarified Dec 27: Markdown is a document format. A wiki is how a community finds, corrects, reviews, organizes, argues about and preserves knowledge. Git can manage history. File bytes may live elsewhere. None of the three is the whole product.

| When | Who and what to check |
|---|---|
| Dec 29 PM check → next Docs review | [#281](https://github.com/efs-project/client-v2/issues/281) remains a design comparison. [Images](https://github.com/efs-project/client-v2/issues/295) and a [contents menu](https://github.com/efs-project/client-v2/issues/296) help people read a guide. Can they correct just one cell? Ask for [noon → dawn](corrections.md) with no other source changes, the exact old page still readable and a warning if the base moved. Try the same change with and without Git. A6 is open; no new format requirement or January dependency established. |
| Before a lasting File commitment | Architecture Lead with SDK / contracts owns [freeze register A6](../../Designs/efsv2/freeze-register.md) and [SDK #73](https://github.com/efs-project/sdk-v2/issues/73) on authenticated partial reads. Use the [two-edition recovery case](corrections.md#what-should-live-offchain) to distinguish an actual missing primitive from a better client or storage service. No new Core requirement established. |
| After [same-folder links #253](https://github.com/efs-project/client-v2/issues/253), at Wiki review | Web Client / OS PM acknowledged the visual editor comparison for #281. Git / Forge PM completed a read-only comparison and recommends optional Git. @pm will bring the same correction to both. A [Topic's reader recommendation](../../Designs/web-client-os/browser-views.md#a-topic-can-name-its-wiki-reader) is presentation, not editorial approval. |
| Before asking a community to move | @pm owns a small opt-in trial alongside their site, not a replacement promise. Two maintainers must recover history, credits and media, compare concurrent fixes, moderate abuse, redirect old names, hand off editorial control, restore elsewhere and explain recurring cost. Test the value of a shared file, discussion and community choice against a normal wiki with backups. |
| When a real publication cost or funding need is known | @pm retains the [sponsor question](sponsorship.md). Architecture was notified, not assigned a build. James retains decisions on money, operator and launch. |

**January boundary:** follow the [engineering roadmap](../../EFS-v2-roadmap.md) and [#244](https://github.com/efs-project/client-v2/issues/244): verify the check-in and guest address path. Exercise the guide correction and old citation in the Content trial where possible. A full wiki, Git host, storage subscription, permanent URI format or paymaster is not a prerequisite for that local exercise. This does not clear any public activation or permanent-data gate.

[Game wiki evidence, alternatives and edit counts](evidence.md) · [What survives a dead host?](links.md) · [Client design check #281](https://github.com/efs-project/client-v2/issues/281)

**How would an edit get there?** [Guest delivery, Git vs native edits and the visual editor test](corrections.md) · [Community gas sponsorship](sponsorship.md). The inbox is optional. Paying to publish doesn't settle what other people choose to read.

**James's direction:** treat Wiki as a community product. Ordinary people should be able to write illustrated, linked pages with tables about whatever their community cares about. Readers should see the article without ads. An EFS link should work between data, Views and networks without making a particular website indispensable. The current URL work wins over old examples.

**PM recommendation:** make it possible for two communities to share a correction without either having to move, give up editorial control or maintain the other community's site.

## The two-minute story

A player with a phone in one hand searches: *Can I cross Glasswater before I find the lantern?*

> **Yes, at low tide.** In 1.5 the crossing opens at dawn. Playing 1.4? Use the old route.

That's the first screen. The map is next, then a short table by version. A spoiler is folded away. The sources are one tap away. No wallet, install, video, poll or tour between the question and that sentence.

The player notices the table says noon. She selects the cell, types dawn and links the patch notes. She can preview her fix, save it locally or hand it to an editor. The editor checks the source and publishes. A second wiki takes the corrected table into its own guide, in another language, without taking the spoilers. The speedrun guide still cites 1.4. The next person who opens the map from the arcade benefits from work done by a stranger.

Now take the first website away. Can the second editor still open the citation, see who did the work and carry it forward? **That last minute is why this might belong on EFS.** Glasswater is fictional. Nothing here claims a working integration.

## What product means

- **One ordinary folder.** Files shows what's there. Wiki lets people answer questions, cite, edit and discuss. Docs is the separate guided reading View with chapter navigation. No separate App, mandatory special database, or parallel copy of the article. Follow [Dec 27 decisions](../../Decisions.md) and [Browser Views](../../Designs/web-client-os/browser-views.md#humanode-shares-a-guide). The [same-folder link check](https://github.com/efs-project/client-v2/issues/253) stays first.
- **One job, many readers and editors.** “Wiki” can be a first-class product experience without making one renderer canonical. Let someone choose a different accessible reader or a richer editor. A page can suggest a View, never grant code permission. Keep a readable portable source. See [View contract](../2026-12-20-view-contract-v0.md#wiki-is-a-job-not-a-product) and [#203](https://github.com/efs-project/client-v2/issues/203).
- **One maintainer problem at a time.** Start with EFS's own illustrated guide and a small original game guide. Don't start by cloning a fandom, competing for a search term or requiring volunteers to migrate. Test an existing free wiki and a static export against the same tasks.

## What to try, in order

1. **Read and find.** Cold link on a 360 × 800 phone and desktop. With no wallet, show the title, answer, applicable version and a path to evidence before scrolling. At large text sizes prioritize reflow over a pixel quota. No overlays or shifting the text when media arrives. Plain fallback; headings, anchors, version/language, redirects and aliases, a search box and a useful “not here” page. Back restores the sentence. Test a missing image, table headers with a screen reader and no automatic third-party fetches.
2. **Fix one fact.** Select text or a cell; offer familiar controls for links, sources, heading, table, image, caption, alt text and credit alongside Markdown. Round-trip without dropping unfamiliar markup. Preview before/after; show the exact base and save locally. A copyable proposed patch is enough to start. No account, public upload or automatic charge for drafting. A moved base requires comparison, never a silent overwrite. Separate the proposer, signer, payer and adopting editor. [#281](https://github.com/efs-project/client-v2/issues/281) owns this walkthrough, not every later idea.
3. **Run the community.** Show comparison, history, revision-specific discussion, watchlist, recent changes, suggested edits inbox, abuse controls, correction/revert and an accountable default. Reverting publishes a new choice. A moderator can exclude vandalism without inviting it back through an alternate rendering. Make inclusion deliberate, not a vote on every comma. A public contribution, a community's chosen edition and a reader's own Lens are distinct. Test two editors who disagree and a reader who elects neither. Reuse [discussion](https://github.com/efs-project/client-v2/issues/200) and [reader choice](https://github.com/efs-project/client-v2/issues/126).
4. **Reuse and leave.** Share a cited table or infobox as ordinary data plus a readable fallback. A game page, guide and Arcade filter can use one fact with independent acceptance. Show the exact source, publisher, time/basis and stale translation marker. Offer updates as a diff, not remote changes smuggled into an approved page. Reopen an old edition while offline from retained bytes. Export readable Markdown, HTML, media, redirects, provenance, credits, licensing and a machine-readable dependency list. Re-import or serve elsewhere with no EFS editor in the loop.

## How we'll know whether to continue

Bring [the design check](https://github.com/efs-project/client-v2/issues/281) to the next Browser/Docs review. Compare against a phone reading an ad-free MediaWiki page and editing with VisualEditor. Record time to answer, wrong answers, steps to a reviewable correction, payments/prompts, editor minutes, and what a second reader can actually recover. Record failures, not just working screenshots. Don't count a scripted demo as user validation.

**Continue** if the answer and correction are at least as straightforward and an independent community can adopt one sourced change or recover an edition more easily. **Narrow to an export and citation tool** if editors prefer their existing wiki. If ordinary mirrors and signed exports solve the problem just as well, don't ask them to operate a chain-backed wiki. Don't pursue a conversion until a maintainer wants it.

**Possible income, not a requirement:** charge for work someone would otherwise have to do: a migration rehearsal with a broken-link report, managed public search and domain, sponsored publication with a budget, or independently checked replicas with restore reports. Sell a successful recovery, not a badge of trust or control over the front page. Ask what the maintainer already spends and what they want to stop doing before assuming willingness to pay.

Reading on: [city wikis](../2026-12-20-city-wikis-and-efs.md) · [Wikifreedia](../2026-07-29-wikifreedia-plural-knowledge-and-efs.md) · [Docs evidence](../2026-12-18-docs-scout/README.md) · [privacy and publishing checklist](../2026-12-22-quilibrium/checks.md).
