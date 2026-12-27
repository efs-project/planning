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

## Who gets to keep it alive?

**Founder direction · Dec 27, 2026.** A credibly neutral, decentralized Internet Archive is a foundational use case for EFS, whether or not it becomes a separate product. The ambition is a shared archive for humanity that can survive successive generations of caretakers. Make it easy to publish a file, rank viable upload choices by effort for that person, and let others help pay. This is a goal, not a guarantee that any file will last forever.

Work alongside libraries and archives. Even an exceptional institution should not have to be the only place a work can survive. For talks, [Hachette v. Internet Archive](https://www.copyright.gov/fair-use/summaries/Hachette%20Book%20Grp.%20Inc%20v.%20Internet%20Archive%2C%20115%20F.%204th%20163%20%282d%20Cir.%202024%29.pdf) concerned digitizing and lending copyrighted books. It illustrates a limit on access through one institution, not evidence that preservation copies were destroyed. Separate permission to preserve from permission to redistribute.

**PM proposal for the spring rehearsal · [Files design check #282](https://github.com/efs-project/client-v2/issues/282).** Use a public note and a rights-cleared recording. Ask two people:

1. **“How easy is this to put online?”** Show the fewest steps that actually work with this file, wallet and available funding. A small note might go straight on chain and cost more. A community might already cover the recording's first upload. Show why, the remaining total including fees, what becomes public, and who has to pay again. Let the uploader choose differently. Don't rank by who pays EFS.
2. **“How easy is this to keep online?”** A listener without a server should be able to [fund an independent copy](../Reviews/2026-12-27-keep-this-file-alive.md) of this exact edition and its dependencies. Show what the payment covers, what remains at risk and when to recheck. Money buys storage, not a byline, placement, veto or control of the next edition.

**Neutrality test:** The largest sponsor walks away. The default catalog drops the item. The original host is gone. Give a new reader the old citation and one surviving independent copy to find. Can they verify it, help keep it, and let the next reader press Play without the old publisher, sponsor or EFS staff? No catalog has to feature it. Check the result from a second client. Repeat with no reachable copy: ask for matching bytes, not a payment. A receipt is not a successful read.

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

### The least popular file on the shelf

**Dec 25 variant, same exercise.** Leave the busy guide and thumbnail online but quietly drop an older accessible audio description from one copy. A volunteer with only a public inventory and the right to help should be able to identify exactly what is missing, supply that one item and let a stranger verify it without the operator. Try again with no surviving copy: preserve the citation, report the gap, never quietly substitute the popular edition. Watch both **missing items a newcomer can identify** and **items independently restored**. Do not collect people's reading histories. [Freenet comparison](../Reviews/2026-12-25-freenet-design-checks.md#the-quiet-shelf).

## Adopt a Shelf

> I have 500 GB. Help me keep a collection I care about alive.

**Dec 27 · Another way to help:** [pay to retain a specific file or edition](../Reviews/2026-12-27-keep-this-file-alive.md) even if you cannot run a node. Compare a second Filecoin-backed IPFS pin, independent Swarm postage and an Arweave copy. Keep the file, funder and curator distinct.

A volunteer chooses an eligible collection, a fixed snapshot, a storage limit and a term. Show what is missing, what has only one recently verified independent copy and what is unknown. Offer the least protected items first. Recheck actual bytes, renew or hand off before expiry, and allow exit. Two gateways to one copy are not two custodians. Never silently enroll a volunteer in future additions.

**Keeping a copy is different from [adopting someone's revision](../Reviews/2026-12-15-humanode-debrief.md#botkiller-readback).** It implies neither endorsement nor editorial authority. Keep private inventories, reader activity and volunteer identities out of public records by default. Require permission for redistribution. A library or foundation could sponsor storage; optional recognition could reward verified repairs, not promises. Funding, incentives and public hosting are separate decisions.

## What we can build on

- [Local media experiment](../Reviews/2026-08-14-media-library-intake/candidate-fixture-evidence.md#clean-room-selected-view-reconstruction): a second implementation reconstructed a selected view from 49 public records. A [separate fixture](../Reviews/2026-08-14-media-library-intake/candidate-fixture-evidence.md#verified-corrupt-primary-fallback) rejected a corrupt primary. Neither demonstrated a live archive recovery.
- [SDK #39](https://github.com/efs-project/sdk-v2/pull/39) and [#59](https://github.com/efs-project/sdk-v2/pull/59) merged verified alternate locations and paged subfolder reads respectively. [SDK #71](https://github.com/efs-project/sdk-v2/issues/71) concerns a single file's long-term evidence; [client #119](https://github.com/efs-project/client-v2/issues/119) illustrates why filtered out isn't missing. Neither covers this entire test.
- Reuse the [preservation measures](./2026-07-21-codex-permanence-evidence-and-repair.md#efs-preservation-receipt), [rebuildable search requirements](../Designs/media-library/query-and-indexing.md) and [app export proposal](../Designs/open-web-app-store/architecture.md#availability-retention-export-and-reconstruction). EFS can coordinate custody; it cannot guarantee ongoing storage, fund it automatically or settle rights disputes.

**Next PM check:** pair the [Docs trial](../Reviews/2026-12-15-efs-docs/README.md) with a second reader. Capture what they needed that was absent from the export. Link results from the [backlog](../Kanban.md#backlog); route reproducible gaps to the owning repo under the [tracking rule](../AGENTS.md#where-to-track-work). No full rehearsal result yet.
