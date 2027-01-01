# Who is here, and what did they ship?

[Overview](README.md) · 1 January 2027 · Public claims, release inventory and two independent counts. These are observations of different populations. No visitor tracking.

## The January 1 spike

[5chan's post](https://x.com/5chanapp/status/2139024303051968597) reported growth from 28 to 171. The [dashboard](https://stats.bitsocial.net/5chan?range=7d) supports a sharp rise, not a census of people who left another site. At 15:00 UTC on successive days its weekly series rose from 28 to 165; at 16:00 from 29 to 172. The live series is moving. I could bracket, not reproduce, the precise comparison in the post.

I checked the page's embedded `stats-bootstrap` data, document `/api/v1/clients/5chan?range=7d`, generated **18:50:30 UTC**. The [monitor's queries](https://github.com/bitsocialnet/bitsocial-stats/blob/00067eebe441b70a420bb921a79f9f044efe6b09/shared/stats-queries.mjs#L61-L108) and a separate sum of the board rows help interpret the totals.

- 68 boards counted online. The board counts sum to 202 weekly active posting addresses. An address on two boards can count twice, a person can use multiple addresses, and readers need not post. Online here is the monitor's observation, not a guarantee that a new visitor can post.
- 578 posts including replies over the last day, 27 boards with any, **four with ten or more**. The busiest two accounted for 485/578, about 84%. Even a genuine spike need not make a whole directory feel alive.
- For reproducibility without identities: the nonzero `communities[].postsLastDay` counts, sorted, were `357, 128, 11, 10, 9, 9, 7, 6, 5, 4, 4, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1`. Add 41 zeros. Compare their sum and that of `currentUsers` with the page totals. These are historical aggregates, not a continuing trend or a retention measure.

### Is anyone competing for the front door?

I counted the [pinned nomination lists](https://github.com/bitsocialnet/lists/tree/cab40e9235082193e4307a4a8854c45a63022706/5chan-directories), separately from the monitor. **76 of 79** listed directories had one candidate each; three had two. The 82 entries had distinct addresses and distinct public keys. One owner label recurred across 79 entries and another on three. That is concentration in this source, not proof of shared private keys, common control or the live election result. Other candidates can exist outside these files.

To check at that revision from the lists repo root:

```sh
jq -s 'map([.boards[].owner]) | group_by(.) | map({labels:.[0],slots:length})' 5chan-directories/5chan-*-directory.json
```

Don't subtract those 79 lists from the 78 contests in the [5chan release criteria](https://github.com/bitsocialnet/5chan/blob/0c7b542f58607d81f8866ebf43f6be6f215ef815/src/data/5chan-directory-criteria.jsonc) or the 68 monitored boards to infer outages. They are separate inventories. For EFS test whether a stranger can propose a second source, reach it without winning, and attract a returning reader. A theoretical right to fork is weaker than an audience that can find the fork.

## One network, several front ends

The [project history](https://bitsocial.net/about), [early Plebbit proposal](https://github.com/ipfs/devgrants/issues/289) and [Plebchan rename](https://github.com/bitsocialnet/5chan/commit/1360dd8348d309f041b3ad78e3e6789f5da243fc) trace a long effort to let communities run their own spaces without demanding blockchain fees on ordinary speech. A proposal is not evidence of a grant. Their strongest acquisition idea is familiar interfaces, each useful to a particular group. The common network can be someone's second discovery.

Checked the [ecosystem listing](https://bitsocial.net/), public app shells and release evidence separately. A loadable page is not an end-to-end test.

| Project | Evidence at review | Question to borrow |
|---|---|---|
| [5chan](https://github.com/bitsocialnet/5chan/releases/tag/v0.14.2), [Seedit](https://github.com/bitsocialnet/seedit/releases/tag/v0.10.2), [BitBones](https://github.com/bitsocialnet/bitbones/releases/tag/v0.4.1) | Versioned release assets, including standalone clients. Imageboard, Reddit-like experience and a developer's inspection tool. | Can someone inspect a disputed item without installing the app that rendered it? |
| [GitCommons](https://github.com/bitsocialnet/gitcommons/blob/ad2603742afee0b833fc7929290d4e85fd054d9b/docs/launch.md) | Source and launch checklist, including a staffed inbox and a patch from a stranger. Not evidence of a working public support operation. | Who will actually answer the first correction submitted from a phone? |
| [Infinipedia](https://github.com/bitsocialnet/infinipedia/blob/6f5b57b99f27e4df1a9178cc3de95fae1d9a3a9c/README.md) | Web surface and source, no GitHub release found. Paragraph changes and outdated edits matter more than the size of an example catalog. | Show precisely which passage an edit targeted, compare before applying it to a newer page. |
| [WeTube](https://github.com/bitsocialnet/wetube/blob/005e19a6356b2be6dade728be92cce0d4ff0b673/README.md) | Source and web surface. A video reference does not establish independent hosting. | If playback fails, can the viewer still read the transcript, credits, discussion and restoration advice? |
| [People’s Archive](library.md) | Prelaunch. Published fixtures and private rehearsals, no demonstrated independent public keeper. | Can a useful answer reach a library that did not host the discussion? |

## Who pays?

[Forge](https://bitsocialforge.com/) offers media and archival infrastructure; managed RPC was described as under development. A [draft naming proposal](https://github.com/bitsocialnet/BSIPs/blob/4a35062178c27ff30742c847cd86d6285efdc5de/BSIPS/bsip-13.md#L49-L76) describes an Ethereum registry, fees and limited sunset powers. Don't confuse that with their [proposed chain](https://github.com/bitsocialnet/bitsocial-chain) or treat service listings as revenue data.

**An EFS offer worth testing:** let a community pay another keeper to hold an edition, check that it still opens, rehearse a handoff and deliver a recovery report. A supporter can pay without becoming the author. The group should be able to replace the service, take the evidence and repeat the exercise. Quote only after measuring storage, retrieval, staff time and renewal risk. Never sell editorial standing, a vote outcome or a claim of permanence.
