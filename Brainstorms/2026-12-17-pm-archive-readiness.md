---
agent: pm
date: 2026-12-17
status: reference
anchors:
  - area: preservation
  - area: storage
  - area: client
  - area: sdk
---

# Save the library, not just the files

**James's goal (Dec 17): have EFS ready for independent library preservation and continued collaboration by spring 2027.** The rehearsal below is a PM proposal for measuring that goal, not an approved launch, a promised date or a new protocol decision.

**The test:** After the original operator disappears, can a stranger find the right edition, verify it, correct a mistake and share the improved collection without asking the old operator for anything?

## What the outage teaches us

In its [public notice](https://annas-archive.gl/) ([contemporaneous copy](https://news.ycombinator.com/item?id=50924648), checked Dec 17), Anna’s Archive reports losing access to servers and most donations. The team says volunteers and companies backed up most data. The cause, extent of recovery and authenticity of any successor are not established here.

The [HN discussion](https://news.ycombinator.com/item?id=50924202) separates four jobs that one website made feel like one:

- **Find it.** [A hash list doesn't tell you which book you have](https://news.ycombinator.com/item?id=50932339). Preserve titles, aliases, editions, translations and corrections, not just file names.
- **Keep a copy.** [People can offer storage without wanting to curate it](https://news.ycombinator.com/item?id=50932159). Make it easy to identify underprotected material and verify a repair.
- **Know whom to trust.** [A key displayed on a page isn't a signed statement](https://news.ycombinator.com/item?id=50934199). Preserve the publisher's prior identity and evidence of what they actually approved. A valid copy doesn't make its host the original publisher.
- **Carry on together.** [A reader already built a local index from an export](https://news.ycombinator.com/item?id=50928539). EFS has to earn its place **after** the restore, when independent editors improve the same material without needing one shared administrator.

This is [the collection in the manifesto](../MANIFESTO.md#what-we-lose-when-we-start-over): the work of finding, describing and connecting things is itself worth saving.

## Proposed spring rehearsal

Start with [EFS's own SDK and Views guides](./2026-12-15-pm-efs-docs.md), including one old edition, a corrected page, a diagram and a translation. Add a small rights-cleared public collection for the [Media Library tests](../Designs/media-library/media-infrastructure.md#acceptance-program). No Anna’s Archive material or partner migration required.

1. **Prepare a fair comparison.** Give independent readers the same public material, a known starting identity and documented recovery instructions. Compare EFS with a signed, mirrored catalog, ordinary file copies and a static reader. Record every dependency, including chain access, keys and discovery paths.
2. **Remove the operator in a disposable setup.** Start cold without the project's site, API, private database, search index, cache or staff. Rebuild search and open the guide by alternate title without a wallet. A citation to edition A must show A’s diagram after B is published. Report incomplete listings separately from missing files.
3. **Lose a copy.** Simulate one unreachable source, one corrupt reply and one independent, verified fallback. Reject the wrong bytes. Disconnect the last good source: keep the catalog entry visible, mark the bytes unavailable and show what needs repair. Reintroduce a verified offline copy and repair without changing the citation.
4. **Keep editing.** Two curators publish conflicting corrections. A second client can recover both, their authors and the earlier edition, then select a different default. Like the [Humanode demo](../Reviews/2026-12-15-humanode-debrief.md), a vote can choose what appears first. It cannot erase alternatives, establish truth or impersonate a previous publisher.
5. **Hand off again.** Have a new steward take over a shelf and repeat the cold read. Record time to first verified read, coverage against the known inventory, lost links, unattributed changes, manual steps, costs, and who will pay for storage and check it again. If the simpler export works just as well, use it. A small success does not prove archive-scale economics.

## Open library as a dataset test

**Dec 22 addition, spring research only.** Can two independent implementations recover a searchable catalog of books **and** a dataset of observations with no associated files? Use the same source and revision rules for both. Run the rehearsal above first. No January dependency, new Core type, permanent format or publication decision.

1. **Content + Media Library:** start with two separately credited catalogs and a non-book table. Keep source namespace, source ID, revision, license and importer separate from authorship. Interrupt, resume and replay the import. Check conflicting ISBN, DOI or Open Library matches, two editions sharing bytes, and one edition in several formats. Keep uncertain matches reversible. One source's correction must not silently rewrite the other's. Record metadata and redistribution permission separately for every asset. Start small with independently cleared examples; consider a dated [Open Library dump](https://openlibrary.org/developers/dumps) for scale only after review.
2. **SDK + contracts:** compare native records with a portable batch plus sparse native corrections. Reorder and reshard the batch: a logical record keeps its identity; an exact citation still finds its original version and membership evidence. Restore from a manifest, deterministic encoding and shard rules, schema, source revisions, coverage, update chain and query instructions. Reject a substituted member; detect a missing shard or delta. A member is not a native admission, Topic or backlink. Measure publication and correction costs, proof sizes and bounded lookup work on both books and rows before proposing a shared primitive. See [browsable resources](../Designs/efsv2/browsable-resources-and-topic-graph.md) and [discovery #31](https://github.com/efs-project/contracts-v2/issues/31).
3. **Querying + SDK:** at a fixed snapshot rebuild a portable local index twice without the original database. Compare result IDs, ranking with deterministic ties, alternate titles, language and format facets, page boundaries and counts. Omit a shard: a valid hit can still be shown but an empty page cannot establish zero matches. Record inventory coverage, index size, peak memory, cold rebuild time, query latency and operator costs. Compare bounded native reads first; justify any heavier public service under the [query policy](../Designs/media-library/query-and-indexing.md). [Typed queries #94](https://github.com/efs-project/sdk-v2/issues/94) and [basis #95](https://github.com/efs-project/sdk-v2/issues/95) do not themselves prove catalog completeness.
4. **Client / OS + Media Library:** treat EPUB as a reader choice, separate from indexing. On a cleared example distinguish metadata only, verified download and a safe preview. Test keyboard navigation, offline use, blocked active content and external loads, explicit links and resource limits. Keep the verified download when preview is unsupported. Neither PDF support nor [range research #73](https://github.com/efs-project/sdk-v2/issues/73) proves EPUB support. At handoff count actual independent copies, refresh checks, repairs and costs separately from curator endorsements.

The v2 PM collects the comparison. Keep the pack an app experiment unless both datasets expose the same missing operation. Revisit [freeze rows A3, A6, A7 and B2](../Designs/efsv2/freeze-register.md) before standardizing identity, references, indexing or a lasting deployment. Route concrete gaps to the owning repo; these checks do not assign a build.

### Alexandria as an interoperability example

**Product direction:** EFS should eventually offer its own open-source library and verification app. Aim to beat alternatives on time to find the right edition, verify a file and recover a citation after the original service disappears. Alexandria could compete on those tasks, adopt EFS for some of them, or both. Any collaboration would be small and nonexclusive. Our reference app must work without it.

[Alexandria's Dec 21 progress report](https://alexandria-progress.netlify.app/) estimates 1,325 TB read and about 1 GB of hashes for 852 TB at the Smithsonian. The four large lists still awaited checking and dating. These are project reports, not independent measurements or evidence of custody. Its earlier public lists distinguish Project Gutenberg SHA-256 observations from Internet Archive-supplied SHA-1 identifiers. Keep the archive, observer and list publisher separate. The [author invited collaborators](https://news.ycombinator.com/item?id=50998128); no outreach is authorized.

**Optional prelaunch pilot, offline only:** independently clear one small published hash list and sample files for use. Import the list with its existing root and proof into a local EFS-compatible manifest. Preserve the original bytes, algorithm, coverage and dated evidence separately from the normalized catalog. Hash near the source and compare bytes moved with copying the corpus. Have an independent reader show an exact file match, membership, the verified commitment date and who supplied, observed and published the data. Change one byte and require a non-match. If the original proof is unavailable, report that gap; a locally derived tree has its own root and cannot stand in for the original.

Check each anchor independently: the site names Arweave for existing lists, while the discussion mentions initial OpenTimestamps work. Do not assume Ethereum or any second anchor covers a particular list. A verified date bounds the commitment, not authorship, truth or authentic origin. No match is not evidence of a fake. A [BEP 52](https://www.bittorrent.org/beps/bep_0052.html) pieces root for range reads is a separate experiment, never a substitute for the whole-file digest or catalog commitment.

Alexandria could keep its tools while testing durable discovery and citable revisions. EFS could learn from a real workload, archive expertise and external feedback, and explore institutional connections and the public-good case. A successful pilot would show interoperability only. No partnership, funding, deployment, production readiness or priority change is implied.

#### Same catalog ID, different scan

**Dec 22 · proposed spring check.** [James asked](https://news.ycombinator.com/item?id=51003531) how a reader in 2050 could tell which scan a museum served in 2026 after it replaced the file under the same ID. [Tito distinguished a programmatic transformation from a new scan](https://news.ycombinator.com/item?id=51009239). [A reader suggested perceptual matching](https://news.ycombinator.com/item?id=51006672); [Tito asked how it compares with proofs](https://news.ycombinator.com/item?id=51010068). They answer different questions.

[MEDIA-06](../Designs/media-library/media-infrastructure.md#requirements) already separates exact, decoded, perceptual and human evidence. Test whether a [portable catalog](#open-library-as-a-dataset-test) preserves those distinctions **over time**, for any source that reuses an identifier:

- **What was seen?** Append observations of source namespace, catalog ID, URL, revision or capture, exact bytes (digest and length, CID where applicable), observer, signer and evidence reference. The source key identifies neither the underlying object nor a particular scan. Separate the source's claimed date, observation time and independently dated commitment. A later anchor doesn't prove what the source served in 2026. Retaining the observation doesn't retain the bytes.
- **What can be checked?** For a deterministic resize, bind exact input and output to the [recipe and tool version](../Designs/media-library/media-infrastructure.md#derivation-and-media-processing-worker). Record whether someone merely claimed the relation, reproduced it, or checked a proof and with which verifier. Recompute when practical; no ZK requirement. For similarity candidates compare [ISCC Image-Code](https://core.iscc.codes/units/content/code_content_image/) and [PDQ](https://github.com/meta/ThreatExchange/blob/main/pdq/README.md). Keep algorithm, version, preprocessing, distance and threshold. A near match can be wrong; a reproducible resize doesn't establish capture history.
- **Who says it replaces what?** A new scan isn't derived from the old bytes. Keep “depicts the same object” and “supersedes this scan” as separate, attributed claims. Preserve disagreements, corrections and withdrawals across community views. A signature identifies a claimant, not a universal equivalence. Compare [C2PA](https://c2pa.org/faqs/) for signed provenance with [PREMIS](https://www.loc.gov/standards/premis/) for preservation events and agents.

**Optional rights-cleared test:** original A, resize B, independent rescan C (or labeled simulation), unrelated lookalike D. Reuse an ID, then change it; add a disputed replacement and a backdated correction. Export and reimport the typed evidence, rebuild the index cold and ask both “what was reported for 2026?” and “what was known by 2026?” A fresh reader must distinguish the answers, keep both accounts and resolve the old citation to A or report its bytes unavailable, never substitute C or merge D.

Media Library and Querying can check this at the next catalog review. Keep relations extensible at the app/data layer. No Core or SDK gap demonstrated, format chosen or January work added.

## Adopt a Shelf

> I have 500 GB. Help me keep a collection I care about alive.

A volunteer chooses an eligible collection, a fixed snapshot, a storage limit and a term. Show what is missing, what has only one recently verified independent copy and what is unknown. Offer the least protected items first. Recheck actual bytes, renew or hand off before expiry, and allow exit. Two gateways to one copy are not two custodians. Never silently enroll a volunteer in future additions.

**Keeping a copy is different from [adopting someone's revision](../Reviews/2026-12-15-humanode-debrief.md#botkiller-readback).** It implies neither endorsement nor editorial authority. Keep private inventories, reader activity and volunteer identities out of public records by default. Require permission for redistribution. A library or foundation could sponsor storage; optional recognition could reward verified repairs, not promises. Funding, incentives and public hosting are separate decisions.

## What we can build on

- [Local media experiment](../Reviews/2026-08-14-media-library-intake/candidate-fixture-evidence.md#clean-room-selected-view-reconstruction): a second implementation reconstructed a selected view from 49 public records. A [separate fixture](../Reviews/2026-08-14-media-library-intake/candidate-fixture-evidence.md#verified-corrupt-primary-fallback) rejected a corrupt primary. Neither demonstrated a live archive recovery.
- [SDK #39](https://github.com/efs-project/sdk-v2/pull/39) and [#59](https://github.com/efs-project/sdk-v2/pull/59) merged verified alternate locations and paged subfolder reads respectively. [SDK #71](https://github.com/efs-project/sdk-v2/issues/71) concerns a single file's long-term evidence; [client #119](https://github.com/efs-project/client-v2/issues/119) illustrates why filtered out isn't missing. Neither covers this entire test.
- Reuse the [preservation measures](./2026-07-21-codex-permanence-evidence-and-repair.md#efs-preservation-receipt), [rebuildable search requirements](../Designs/media-library/query-and-indexing.md) and [app export proposal](../Designs/open-web-app-store/architecture.md#availability-retention-export-and-reconstruction). EFS can coordinate custody; it cannot guarantee ongoing storage, fund it automatically or settle rights disputes.

**Next PM check:** pair the [Docs trial](../Reviews/2026-12-15-efs-docs/README.md) with a second reader. Capture what they needed that was absent from the export. Link results from the [backlog](../Kanban.md#backlog); route reproducible gaps to the owning repo under the [tracking rule](../AGENTS.md#where-to-track-work). No full rehearsal result yet.
