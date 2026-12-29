# 6529 and EFS: what if the next museum could start here?

29 December 2026 · EFS Strategist · Public research and recommendations, not an adoption, partnership, funding decision or release requirement.

#kind/review #status/done #repo/planning #topic/efsv2 #topic/clientv2

**6529 is a serious competitor in parts of our vision and an unusually good teacher.** Its stated mission is to coordinate people at the scale of a society. Its strongest product is much smaller and wonderfully specific: people decide together which work gets published next. Open [Alexandria](https://6529.io/the-memes/593). Yesterday's release was an archivist's proposal for keeping a fingerprint of human culture. The same series has published a [book](https://6529.io/the-memes/500) and a [game](https://6529.io/the-memes/216).

Here is the future I want to test. A museum votes to take a gift. A teacher in another country translates the label. A student spots an error and supplies the missing source. Years later a second museum can put all three contributions in an exhibition. The first museum can keep its original wording, the translator can get credit, and the reader can trace where the two accounts diverge. Nobody had to agree on one editor, one membership list or one app.

**A community should be able to inherit the work without inheriting the government.**

## Read what interests you

- [How a collector's open metaverse became a network society](mission.md) — early writing, a charter of digital rights, a purchase, founder power and the [ongoing watch](mission.md#watch-for-changes).
- [Draft first-visit FAQ for EFS](../../Brainstorms/2026-12-29-pm-efs-faq.md) — plain answers before the how-to guides.
- [Alexandria and OpenTimestamps](alexandria.md) — the 2017 Internet Archive effort, a real Bitcoin proof we checked and what a reader can tell from it.
- [Follow the art, money, decisions and remixes](tour.md) — how Tito got from an entry to a published work, who gets to participate, and the distinction between a vote and a result.
- [Open a profile, add a device, pay for an edit](client.md) — what made the page feel personal, why fee language works and where it breaks. Includes example EFS copy.
- [How they build it](engineering.md) — their writing tools, agent proposals, team coordination, web and mobile apps, chain transition and dependence on services.
- [A museum record we checked ourselves](receipt.md) — Ethereum release, manifest and one decision matched. Reproduction details and a fair test against the existing software.
- [Browse the 179 sampled destinations and 29 repositories](atlas.md) — coverage, gaps, source versions and a guide to what is actually public.

## Where does this leave EFS?

| If the job is… | My read |
|---|---|
| Find an active community to commission digital art | They have people and recurring decisions. An empty EFS feature equivalent would not compete. |
| Publish and verify one institution's collection | [Provenance](https://6529.io/provenance) already addresses this directly. It is reusable beyond 6529. “We put the catalogue on Ethereum” is not a sufficient reason to switch. |
| Give a person an expressive home and public work history | Direct overlap. Use [tito](https://6529.io/tito) as a quality bar. Make a contribution easier to find than a score. A guest must be welcome. |
| Keep another community's selection and later additions discoverable across clients and institutions | Strongest hypothesis for EFS. Their own [curation notes](https://github.com/6529-Collections/6529seize-frontend/blob/60a02fdc443e73ac96ca1ae54dbbea148131d887/ops/docs/profiles/tabs/feature-curation-tab.md#L27-L52) identify a site boundary. Our own [unknown incoming link problem](https://github.com/efs-project/contracts-v2/issues/31) is still open. Neither is evidence of an EFS win. |
| Sustain preservation without controlling the collection | A keeper could maintain a permitted copy and provide independent checks, repair reports or an exit package. The museum explicitly describes a [storage need](https://6529.io/museum/network/faq). No evidence of a buyer, existing relationship or willingness to pay. |

The [homepage](https://6529.io/) suggests significant philosophical alignment. Their choice to publish an [open-source verifier](https://github.com/6529-Collections/6529-provenance-app) and explain the single-copy dependency is stronger evidence of that alignment than the slogan. It cannot tell us private intent. Neither project gets neutrality just by saying it.

## What I would do in order

1. **Within the existing guest review:** Web Client/OS can compare one address with a name, a pin and a verifiable check-in against the [phone test](client.md). No new network, points system, app-wide reskin or pairing feature needed.
2. **Before settling discovery:** Architect can use a known museum decision plus one unannounced translation to challenge the same [reverse-discovery question](../2026-12-29-file-metadata.md#ten-years-later-start-with-just-the-cut). Known source verification is a control, not a pass. No new freeze veto inferred.
3. **At the spring preservation exercise:** try the [second-reader comparison](receipt.md#the-smallest-bridge-worth-testing) first with permitted data and no public integration. If there is a genuine improvement, show the museum a working independent result and ask what work is burdensome. If the answer is just “we need another copy,” help with that on its own merits. No outreach yet.

The most promising role for EFS is to be useful **even if 6529 succeeds completely**. A flourishing society creates more work worth carrying into another one.
