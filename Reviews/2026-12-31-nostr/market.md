# Who shows up, what goes wrong and who pays?

[Overview](README.md) · [Product map](products.md) · [First comparison](trial.md) · 31 Dec 2026

## Adoption: use a denominator

[Wei and Tyson](https://arxiv.org/html/2402.05709v2) observed **July–December 2023**, not today's network. They obtained 17,851,871 distinct short posts from 1,558,891 publishing keys across 712 of 911 discovered relays. About 93% of posts appeared on multiple relays. During their shorter availability window they counted 132 relays offline for over a week and still down at the end. Redundancy and operator turnover can coexist. This was not Wiki retention, human active users or our [December read](receipts.md).

[Amethyst](https://play.google.com/store/apps/details?id=com.vitorpamplona.amethyst) and [Primal](https://play.google.com/store/apps/details?id=net.primal.android) showed 100K+ and 50K+ Android downloads respectively when checked. They overlap and include lapsed users. [Nostrmap's method](https://nostrmap.com/about/) checks reachable relays with a single event request, not independent ownership or recoverability. **No defensible current human MAU here.** Stronger evidence for this decision is that independent developers ship hosts, people try the same records in multiple apps, and tools use the network to release themselves.

## Six times a reader had to guess

Purposeful sample of six public issue threads across three clients, selected for first-hand accounts of following, feed gaps, missing notifications, cross-client delivery and conflicting list writes. One incident per thread, not one per commenter. No reproduced client bugs, survey, prevalence estimate or inference of switching intent. Search biased toward English-language GitHub users and historical failures. Some are fixed; those are tests to copy, not competitive talking points.

| Job and first report | Consequence, workaround and follow-up | EFS question |
|---|---|---|
| Keep my follows · [Damus #787](https://github.com/damus-io/damus/issues/787), 18 Mar 2023, 1.3.0 | Following appeared empty on two devices. Reinstall did not help; reporter tried adding relays via someone else's profile and saw recovery. Closed; cause unclear. | Can a new device distinguish “not yet recovered” from “you follow nobody” before saving? |
| Know I've caught up · [Primal #56](https://github.com/PrimalHQ/primal-android-app/issues/56), 17 Nov 2023 | A few notes followed by a long gap. Compared other clients. Maintainer identified a cause and planned a backend fix; no release verified here. | Does a finite edition show its window and missing pages? |
| Find one missing item · [Primal #88](https://github.com/PrimalHQ/primal-android-app/issues/88), 26 Feb 2024 | A different client showed a note missing from Home. Looking up the author's profile found it in Primal. | Can a reader tell the difference between “exists,” “recommended” and “shown here”? |
| Mute someone once · [Damus #2223](https://github.com/damus-io/damus/issues/2223), 6 May 2024, 1.9 | Relaunch brought a conflicting list and an overwrite choice despite reported single-client use. Retested and reported fixed. | Can a partial or stale client replace a more complete personal Lens? |
| Recover older notifications · [Amethyst #1454](https://github.com/vitorpamplona/amethyst/issues/1454), 1 Sep 2025, 1.02.1 | Reporter compared noStrudel. Discussion considered inbox/outbox selection, not a confirmed diagnosis. | If the user adds more sources for resilience, can we explain what was actually searched? |
| Talk across apps · [Amethyst #4261](https://github.com/vitorpamplona/amethyst/issues/4261), 29 Sep 2026 | Group messages reportedly delayed or missing in another client. Compared the same room across apps. Maintainer expected a fix in 1.19; closed. | Do two clients agree on root and audience, not just accept a valid message? |

Some reporters tried workarounds. Other options include: try a second client, examine the author directly, change providers, keep a backup or install a newer version. [Relay hints and completeness](protocol.md#follow-one-publication) can help. EFS would add fees, account choices and another source of stale data. Make the next action obvious **without requiring a second client to diagnose the first**. Test with two readers, one missing page and a known saved choice. No silent destructive save. If a conventional export and a simple reader give equally clear answers, prefer them.

## Funding is not one number

| Evidence checked | What it supports | Do not infer |
|---|---|---|
| [OpenSats 2025 review](https://opensats.org/blog/2025-year-in-review), published Jan 2026 | More than $10M allocated from the Nostr Fund since July 2023; sustained developer and infrastructure support. [General intake](https://opensats.org/apply) displayed closed at review. | Neither recurring customer revenue nor an available EFS grant. Don't add incoming gifts and downstream allocations. |
| [AOS Collective](https://opencollective.com/aos-collective) and [Nyves](https://opencollective.com/nyves) | AOS lists $10M from #startsmall. Nyves, bringing back Dutch Hyves profiles through Nostr, records a **paid $15,100.99 credit** from AOS on 2 Oct 2026. | Not a separate $15K to add to the fund, a customer sale, proved adoption, personal income or evidence EFS qualifies. A concrete recovery story attracted support. |
| [nostr.wine](https://nostr.wine/) and [filter service](https://docs.nostr.wine/filter/readme) | 18,888 sats one-time admission and a distinct filtering subscription listed at 10,000 sats a month. | Published terms, not audited revenue. Data access, reach, noise reduction and retention have different value. |
| [nostr.build](https://account.nostr.build/plans) | $18 for 12 months at the first tier: 5 GB, personal relay and monthly downloadable media backup among the benefits. | Not an endowment. One point of comparison for pricing; margin unknown. |
| [Zaps](https://github.com/nostr-protocol/nips/blob/8b67ed190132be48668d8d0e04384e25f842435c/57.md) | Low-friction patronage tied to a person or event. The design itself cautions against treating the receipt as payment proof. | Not an escrow, storage reserve or proof of a paid deliverable. |

## Who might buy the first thing?

**My first choice: a community that maintains a public guide and worries about its next editor.** Sell a supervised handoff rather than gigabytes. Fixed-scope result: two authorized editions, an inventory with media and credit, one outside maintainer recovering them and publishing a correction after the original provider goes away. The community keeps a readable export and a free way to check the work. Optional renewals pay for repeat checks, replacement hosting and real editorial assistance. A sponsor can fund a shelf for others without acquiring editorial control.

Test willingness to pay before building a hosted service. Ask a prospective sponsor which failure cost them time last year, who signs off on recovery, and whether they would pay for the next drill after the free export worked. Compare with ordinary backup and editorial labor. Track staff time, hosted bytes, third-party charges, fixes required and renewals. No customer, price, funding request or commitment assumed. Funding PM owns qualification; keep application status in [Grants](../../Grants/proposals.md).
