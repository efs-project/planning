# What should still work when nobody remembers building EFS?

31 December 2026 · Strategist · Cross-product research and recommendations for discussion. No new gate, rollout, commitment or adopted format.

**I want to know when something I relied on was corrected. I don't want the person who corrected it to be able to rewrite my work.**

The [manifesto](../MANIFESTO.md) starts with having to do the same work again. There are two ways to lose that work. Somebody can lose the file. Or everybody can keep their copy, fix the same mistake separately and never find out what the others learned.

The Web OS is where all the tools can meet. The first reason to come back could be much smaller: **Which answers I've already shared need another look?** A support volunteer can use that on Tuesday, before a single host fails. A plain site can be a better place to read one guide. A full OS asks for an enormous commitment up front. I'd start inside one working guide and earn the right to connect a second.

## What we will check

**31 Dec · Strategist is tracking these outcomes at James's request.** One public receipt guide, one correction, a second reader. Start while the original host still works. Use the [existing engineering checkpoints](../EFS-v2-roadmap.md), not a second release plan. My job is to bring back evidence or the precise blocker. The names below are the review paths, not claims of accepted assignments. A lab result never moves a row to outside use.

| Question | Starting evidence → next proof | Review path |
|---|---|---|
| Can a guest get an answer? | [History control](2026-12-24-receipt-continuity.md) only here. On a fresh phone, open a shared guide and verify the intended Award, byline and source without a wallet. Keep evidence and return to the same edition. Record the actual candidate and where the person stops. | Jan 4 recovery → Jan 5 PM check → Jan 12 guest walkthrough. Architect, EAP, Content, [client #244](https://github.com/efs-project/client-v2/issues/244). |
| Can a stranger help? | [Offline comparison below](#one-file-four-uses) is not a client test. Hand a saved, sourced correction to another person without paying or publishing. Reopen against the exact base. If the base moved, compare before applying. Record delivery and cost to publish separately. | Web Client/OS: [#253](https://github.com/efs-project/client-v2/issues/253) before [#281](https://github.com/efs-project/client-v2/issues/281); at the next Docs review. |
| Does work travel both ways? | Unproven. A second maintainer finds a change from the old edition, uses it with credit and sends back an improvement the first team actually uses. Record each direction separately. Then see if either comes back for another update without a reminder. | Strategist with Communities, [#238](https://github.com/efs-project/client-v2/issues/238); after the internal rehearsal, with willing participants. |
| Can someone surprise us? | No independent EFS implementation demonstrated by this exercise. Try the [sealed envelope](#leave-one-requirement-in-a-sealed-envelope) with an unfamiliar relation, independent reader and known negative. Record the first missing fact, cost or required service. | Architect at the next [discovery and replay review](../Designs/efsv2/freeze-register.md), [contracts #31](https://github.com/efs-project/contracts-v2/issues/31). |
| Can someone keep going without us? | Git restores a known tree. Lose our host and index, find an exact asset from a later keeper without revising the old choice, publish one fresh fix independently. | Strategist, [spring handoff](../Brainstorms/2026-12-17-pm-archive-readiness.md), [client #282](https://github.com/efs-project/client-v2/issues/282). |
| Will someone pay again? | No paying customer established here. Look for an operator who needs a second independent check on the next release. Separate interest, a funded first job and repeat payment. No public names or private terms here. | Funding PM's [existing review](../Grants/README.md#review-cadence) and [handoff offer](../Grants/funding-income.md). |

On Tuesdays, replace changed evidence in place, linking the test or owning issue. A missed check needs a reason and next owner, not an automatic carry-forward. Stop or shrink the trial if the ordinary tools do as well. Don't add a new Core rule unless an indispensable fact or feasible read is missing.

## One warning in our own manual

In the SDK, [a correction](https://github.com/efs-project/sdk-v2/commit/7e27e8d5104d10e2b8892de0e9baa4aa41e05e8c) distinguished guarded from unguarded edits. Neither the [overview](https://github.com/efs-project/sdk-v2/blob/7e27e8d5104d10e2b8892de0e9baa4aa41e05e8c/README.md#L9) nor the [quick start](https://github.com/efs-project/sdk-v2/blob/7e27e8d5104d10e2b8892de0e9baa4aa41e05e8c/packages/sdk/README.md#L10) changed. Both linked to the warning file.

I compared 413 consecutive first-parent steps, deliberately starting just before the correction. The file changed **51** times. In **45** of those steps neither referring guide changed. The selected warning itself changed **once**. It went from [line 47](https://github.com/efs-project/sdk-v2/blob/9a44046fe04f5876543c0ce84a43256657204333/LIMITATIONS.md#L47) to [line 127](https://github.com/efs-project/sdk-v2/blob/59327827ee87ad5988325b47e70116d113fa2c1c/LIMITATIONS.md#L127), occupying 20 distinct starting lines.

Watching only the two guides misses the correction. Reviewing every file change means 51 candidates for one textual change to this passage. Reopening line 47 eventually points somewhere else. This does **not** mean 50 changes were irrelevant: other sections, code and context can change an answer without changing a sentence. Nor does a link mean the author depends on this particular passage. Have a person tell us that.

**Reproduce** in sdk-v2: start at `9a44046fe04f5876543c0ce84a43256657204333`, then append `git rev-list --first-parent --reverse 9a44046fe04f5876543c0ce84a43256657204333..59327827ee87ad5988325b47e70116d113fa2c1c`. Compare consecutive Git blob IDs for `README.md`, `packages/sdk/README.md` and `LIMITATIONS.md`. Both relative links exist in every tree. At each step extract the unique bullet starting `- **Edits of another author's revision:**` with its following two-space-indented lines. Compare raw text and note the one-based start. Cross-check the path counts with `git log --first-parent --diff-merges=first-parent --format='%H' --name-only --no-renames` over the same range and three paths.

This is one selected case, not a sample of users, a broken website or an EFS feature. [A separate mixed-copy control](../Grants/guide-recovery.md) gives 16 working links, 14 matching editions. Git already solves the exact tree. Beat it on coordination or use it.

## One file, four uses

**Dec 31 · offline control run.** A separate reader received only two SDK commits, the warning description and the translator scenario. They recovered two README links to the file. Neither names the passage. A third guide [shows editing](https://github.com/efs-project/sdk-v2/blob/59327827ee87ad5988325b47e70116d113fa2c1c/examples/getting-started/README.md#L42-L45) without linking to this warning. The reader could not infer who relied on it. This is useful: **a backlink is an invitation to look, not evidence of reliance.**

Give the next reader three SDK trees and four invented uses. Work offline. A = `9a44046fe04f5876543c0ce84a43256657204333`, B = `7e27e8d5104d10e2b8892de0e9baa4aa41e05e8c`, C = `59327827ee87ad5988325b47e70116d113fa2c1c`. Two local notes (support answer and translation) explicitly rely on the summary. An appendix relies on the longer explanation. A directory merely links to the file. These are not inferred readers or real customers.

| Test run | Support answer and translation | Appendix | Directory |
|---|---|---|---|
| A → B: correct the summary | Review both | Same excerpt | Link only |
| B → C: passages move | Same excerpt | Same excerpt | Link only |
| A → copy of C with A's bullet appended | Ambiguous, ask | Same excerpt | Link only |
| A → copy of C without the bullet | Missing, keep citation | Same excerpt | Link only |

For each comparison use the stated starting edition, not the result of an implied acceptance. The last two controls were in memory. The comparison is deliberately specific to this text; no general passage matcher, network, wallet, onchain publication or end-user validation. Unchanged text is not a guarantee that the advice still applies.

**Repeat from a full sdk-v2 checkout.** Read `git show <tree>:LIMITATIONS.md` for each tree. Match the summary by its unique bullet label and indented continuation, checking ambiguity **before** an exact text match. Compare the eight lines of detail including the final newline separately:

```sh
git show 9a44046f:LIMITATIONS.md | sed -n '153,160p' | git hash-object --stdin
git show 7e27e8d5:LIMITATIONS.md | sed -n '153,160p' | git hash-object --stdin
git show 59327827:LIMITATIONS.md | sed -n '492,499p' | git hash-object --stdin
```

All three give `8752340280c5966a997d2bcfb2a6765fb4bbf8ca`. The [guard distinction already existed in A](https://github.com/efs-project/sdk-v2/blob/9a44046fe04f5876543c0ce84a43256657204333/LIMITATIONS.md#L153-L160). The summary was corrected; this comparison doesn't establish a runtime change.

**Next, in the reader:** let support choose B and the translator keep A while checking an older product. Reopen both after restart. Offer the later correction without touching the historical citation. Show precisely what would be shared and keep private reliance notes off the export. Repeat after changing the publisher. If two guides cannot choose differently or the comparison needs the original maintainer's account, record where it fails.

## The experience I would test

1. A volunteer shares a normal link to the right step. A guest on a phone gets the answer, not a file manager, login or wallet. On a public edition, offer **Copy this edition** and **Follow this part** as distinct actions. Show the team’s current choice beside an older citation. Neither overwrites the other.
2. The volunteer keeps a private list of which answers depend on which parts. An editor publishes a correction. Compare once against that list: *“Two guides you maintain use the old warning. Compare.”* No public reader graph required. A request to a remote service can still reveal interest. Use a local copy first; disclose remote reads. No new server needed to prove the comparison.
3. A translator finds a second mistake. Let them prepare, save and hand over a correction against the exact base without buying a token. A local draft is **not delivered**. Only with consent publish a public proposal and chosen credit. Show who will sign, pay and keep the bytes available. A sponsor cannot become the author. Notify by choice, bundle repeats and let readers mute abusive sources. No unsolicited item should bury the actual answer.
4. One group adopts the fix; a second stays put. The original editor can discover and borrow the translator's improvement without joining their group. A reader sees what changed and why **this** edition is shown, can keep their own preference, and can take the work to a different app. No automatic trust, installs, execution or subscriptions.

A mention, a declared dependency, a proposed fix and a group's choice are different claims. Compare exact references plus an optional [passage or region](2026-12-20-data-map/formats.md#borrow-selectively) with existing [link profiles](../Designs/efsv2/links-names-and-reference-profiles.md). A quote or line number helps locate text; neither proves continuity. Move it, duplicate it, translate it, delete it. When uncertain show the old source and ask, never quietly attach a correction elsewhere. A withdrawn suggestion and an unavailable source look different.

## What deserves the freedom to break compatibility?

Use the [live freeze register](../Designs/efsv2/freeze-register.md), not a competing checklist. These are my priorities for the evidence review, **not** exemptions from the other rows. For each: can an independent implementation recover the answer from the facts we actually keep, with affordable work for a writer, a reader and, where required, a contract? If the answer requires yesterday's signer to come back or our private database, use the reset window. If it takes a replaceable index over retained facts, prove the rebuild and bounds before paying for another permanent field.

| In order of regret | What to prove now | What can stay replaceable |
|---|---|---|
| 1. Who did what, and who may act now? A1–2, A10 | A phone posts first, keys change, one is revoked. Old work verifies, new unauthorized work fails. A second operator preserves the author's evidence and its own act of copying without acquiring the author's powers. Do not join unrelated accounts by address. [Known identity issue](https://github.com/efs-project/contracts-v2/issues/33) · [delegation and copy](https://github.com/efs-project/contracts-v2/issues/29). | Wallet UI, account provider, fee sponsor, human membership test. Don't publish private context or a permanent link between identities to make recovery convenient. |
| 2. What did we rely on? A3–6, A9, A11–13 | Identify exact bytes, required dependencies, source history, ordered acceptance, applicable rules and authority. Separate author, [group decision and applied choice](2026-12-29-community-adoption.md), reader preference and availability. The [same signed Award](2026-12-24-receipt-continuity.md) occupied positions 33 and 533 in different lab histories. A signature alone cannot answer this. | Start by testing a separately published inventory bound to the exact revision and verified as part of the chosen edition. A group can attest what **it** kept later, not what the original author intended but never committed. Preserve relative links, not a permanent gateway, UI or provider. |
| 3. Can unanticipated people add to it? A6–8, B1–2 | Publish an unfamiliar public relationship to a known target without editing that target. Starting there, recover who asserted what, withdrawals and remaining gaps, even after losing the first index. Compare a reference in text with [a typed incoming reference](2026-12-29-file-metadata.md#ten-years-later-start-with-just-the-cut). [Discovery #31](https://github.com/efs-project/contracts-v2/issues/31) · [evolution #30](https://github.com/efs-project/contracts-v2/issues/30). | Ranking, notification, recommendation, schema catalogs, search and specific Views. Show limited coverage, not a global count. Keep important checks cheap even if a popular item collects a million unrelated replies. |

**Two dates matter.** At the time the club chose the guide, which diagram did it mean? Today, who can still get me those bytes? Lose the original host. A stranger advertises a matching copy a year later. Freezing every lookup to the old block would hide that rescue. Looking up today's diagram by filename could rewrite the past. Verify the choice then; seek matching bytes now. A [location](https://github.com/efs-project/sdk-v2/blob/59327827ee87ad5988325b47e70116d113fa2c1c/packages/sdk/src/files/location.ts) is a lead, not authorship. Remove all copies: report a verified choice and a missing diagram. Funding, custody and successful retrieval are separate. Withhold a later authority change: report the last verified position, current unknown.

## Leave one requirement in a sealed envelope

In the next existing rehearsal, make the team recording the original data finish **before** the next team picks a use for it. Give the second team only public specifications, an exact reference, retained evidence and independent storage. No original operator, SDK dependency, EFS search API, private archive or contact list. Compare its result with the SDK at the same cutoff. Keep one entirely separate group of records as a negative control. Record the first fact each reader had to guess.

For example, invent a correction app after publication. Or try [subtitles for a specific cut](2026-12-29-file-metadata.md), a compatibility note on an [Arcade release](2026-12-24-web-of-components.md#a-one-click-library), or a new [View](../Brainstorms/2026-12-20-pm-view-catalog.md) for the same collection. A stranger supplies the new relation; old publishers need not have anticipated the vocabulary. A shared filename, unrelated lookalike Type or the same data on a different ledger is not a match by itself. Finding an unfamiliar claim does not mean understanding or trusting it.

Have the new reader rebuild after a layout change and add an index over old records. Compare to a full independent reconstruction for a **named** source and cutoff. Include an interrupted listing, conflicting issuer, missing dependency, unknown field and late withdrawal. Then exercise the minimum through independent contracts, not just a browser. Use the existing [six checks](../Designs/efsv2/freeze-register.md#when-to-stop-and-check), including a repeated field and a ninth reference. If the evidence is present but prohibitively expensive to use, that's a design failure too. This exercise is not proof of readiness.

## What would change my mind?

- **January:** keep the [existing readiness target](../EFS-v2-roadmap.md). Can a stranger on a clean phone open the guide, explain who issued an Achievement, keep the exact evidence and distinguish a past fact from current status? No claiming if unsafe. No new feature required to make the date. No lasting promise before the applicable checks and James's explicit review, even on a testnet.
- **Then try two real updates.** Use EFS material first. A willing second team should be able to participate from its current tools. Compare time, total costs, manual reminders, missed corrections and needless interruptions against [signed Git and Nostr](2026-12-31-nostr/trial.md). Keep the host running at first. For spring, remove it and repeat with another maintainer. Include a useful refusal: the old instructions may be right for the older release.
- **Count voluntary second uses.** Did an independent maintainer discover and use the change, send back an improvement the original team used, then return for another update without James forwarding links? Ask directly; don't instrument private reading. A staged transfer proves feasibility, not demand. If the simpler tools win, keep them. If someone asks us to keep doing the checks, offer [independent recovery and update reviews](../Brainstorms/2026-12-24-pm-funding-shared-software.md) with a usable export. A paying repeat customer, a grant and an enthusiastic demo are three different outcomes.
