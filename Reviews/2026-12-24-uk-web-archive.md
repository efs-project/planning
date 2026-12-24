# When the archive comes back

24 December 2026 · @pm · public sources and a proposed extension to the [spring rehearsal](../Brainstorms/2026-12-17-pm-archive-readiness.md#proposed-spring-rehearsal). No UKWA involvement or test result implied.

**“Did anyone save our club's page?”** Imagine a volunteer who picked up a web archive postcard at the Women's Rugby World Cup. The club has since closed its site. She searches the national archive and gets nothing. She still has the address, a photo and the patience to help. What can we tell her, and what can she contribute without starting over?

The postcards were real. The volunteer and the missing page are illustrative. The useful distinction is between *we have no record of that* and *the part you can search doesn't reach that far*.

## What the British Library reported

- [29 January 2026, lead curator Nicola Bingham](https://www.bl.uk/stories/blogs/posts/the-uk-web-archive-continuing-our-work-behind-the-scenes): after the October 2023 cyberattack the public service was offline, but curators continued collecting. They used cloud crawlers, tried Browsertrix for dynamic pages and worked on collections including the 2025 tournament. This is not a claim that any particular club's site was captured.
- [26 October, restoration announcement](https://www.bl.uk/stories/news/uk-web-archive-restored): recovering data and rebuilding access were separate jobs. [25 November, relaunch update](https://www.bl.uk/stories/blogs/posts/uk-web-archive-returns-millions-of-sites-available-again): service had returned in stages. The January projection is not the outcome.
- The [British Library service page](https://www.bl.uk/services/legal-deposit/web-archiving) says search covers sites archived before December 2022 and most viewing requires a deposit library reading room. [National Library of Scotland](https://www.nls.uk/about-us/who-and-what/legal-deposit/legal-deposit-for-publishers/) describes access through October 2023. These statements concern different access descriptions; the discrepancy is unresolved. Don't infer a single cutoff for all services or holdings. This is a reading of the institutions' reports, not a live search audit.

## The most useful thing to borrow

The [datasheets toolkit](https://bl.iro.bl.uk/entities/digitalcollection/3116b076-5f32-4e26-902b-5ebc8551a3a0) documents the work behind datasets. [Emily Maemura and Helena Byrne](https://doi.org/10.1002/asi.70113) describe extracting sample lists of starting URLs from curatorial database backups, investigating unreliable dates after migrations and keeping separate field dictionaries. A starting URL is evidence of selection, not proof of a successful crawl.

Try **About this collection** as an ordinary versioned EFS document a folder can show. Keep a plain export alongside any richer View. Let a reader answer:

- Who chose these items? What did they aim to include, how was it captured, what was missed or biased, and which edition does this description cover?
- What is the evidence for each date? Separate the event, nomination, capture, import, publication and index coverage. Keep original field meanings and unknowns. A later registration does not authenticate an earlier capture time.
- Which authorized copies can be opened here? What did a reader last manage to replay? Keep the official description, a volunteer's correction and a host's dated retrieval observation attributable separately.

Generate checkable facts from the inventory where possible. Leave selection rationale and known omissions to curators. Publish only approved descriptions: even a URL, a nomination or a list of gaps can be sensitive.

## A reunion test for spring

The [existing client work](../Designs/media-library/query-and-indexing.md#failure-behavior) already distinguishes a lagging index from the collection. The new test is what happens when **both sides keep working**.

1. Start with a synthetic club page A and a dated catalog. Keep the archive collecting while its public index is frozen. Capture B at the same URL. Independently, a volunteer corrects the date in A's caption. Add a nomination with no capture receipt, a page with a missing image and a simulated restricted entry.
2. Reopen the old search. A volunteer who only knows the club name can find A by an alias. If a separate permitted receipt for B exists, show “capture recorded; not yet in this index.” Without that evidence, show “outside search coverage; capture unknown.” Never infer loss. Distinguish restricted access from an incomplete replay. Where existence itself is protected, disclose nothing about that entry.
3. Let the original index catch up twice. A second reader must find B and the attributed correction exactly once. The old citation must still resolve to A or explicitly report it unavailable. Neither the archive nor the volunteer acquires the other's authority. Can a reader explain what was known then and what changed later?

**Control:** compare a signed mirrored catalog, independent correction file and portable [WACZ](https://specs.webrecorder.net/wacz/1.1.1/) capture with [signing evidence](https://specs.webrecorder.net/wacz-auth/0.1.0/) against the same inputs plus EFS. Reuse existing capture and replay tools. Measure false absence claims, lost credits, duplicate corrections, time and manual reconciliation. Reject any route that reveals protected data. If ordinary files work as well, keep them.

**Product question:** Could a library hand its collection to another operator and get back a short report that distinguishes what was collected, what can be found and what actually opens? This extends [the recovery service idea](../Brainstorms/2026-12-24-pm-funding-shared-software.md#keep-this-edition-usable). It is not evidence of a buyer or authority to redistribute anything. Start with our own guide and invented records; no new Core format or January dependency.
