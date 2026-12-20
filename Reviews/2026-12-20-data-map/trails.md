# The branch you nearly lost

20 Dec 2026 · Product research · [Overview](README.md) · [Source and format tests](formats.md)

## The comment that changes the experiment

James singled out [grumbel's reply](https://news.ycombinator.com/item?id=50976212) to [Canvas Browser](https://news.ycombinator.com/item?id=50975131). After trying spatial approaches, the commenter settled on a compact history panel resembling `git log --graph --oneline`. Many pages were incidental. Some destinations were hard to link. The proposed remedy was to mark the useful waypoints. The commenter also imagined persistent rooms of related material. Those are three different jobs: return, teach, and inhabit.

I inspected the [screenshot](https://i.imgur.com/o9SoM2F.png). A chronological list carries narrow colored lanes, dots, source cues and a tab scope. The thread stays visible without a second workspace. We don't need to copy reading percentages or record attention to get that benefit.

**The important distinction: saving a path for myself and publishing one for you require almost opposite defaults.** I need my false starts to find my way back. You need to understand why I picked three stops, not see which twenty I abandoned.

### What the linked project really does

The [Xanatoo demo](https://xanatoo.github.io/wasm/) describes a local document workspace with cross-origin limits. Its [source](https://github.com/xanatoo/xanatoo/blob/21a029c124f8d0522c6b94a975e236673ce92ce5/README.md) describes a hypertext reader, not a complete JavaScript browser. The [history note](https://github.com/xanatoo/xanatoo/blob/21a029c124f8d0522c6b94a975e236673ce92ce5/docs/HISTORY.md) distinguishes recording a visit, fingerprinting what was observed, keeping snapshots, and a future graph display. Treat the plan and older “today” descriptions as dated. Check the code:

- [A node records the visit and its source visit](https://github.com/xanatoo/xanatoo/blob/21a029c124f8d0522c6b94a975e236673ce92ce5/include/xanatoo/history_trail.hpp). A destination can occur twice. [Lane tests](https://github.com/xanatoo/xanatoo/blob/21a029c124f8d0522c6b94a975e236673ce92ce5/tests/history_trail_tests.cpp) cover branches, a source outside the visible list, reloads, filtering and reuse of columns. Source review, not tests run here.
- [The collapse rule](https://github.com/xanatoo/xanatoo/blob/21a029c124f8d0522c6b94a975e236673ce92ce5/src/history_trail.cpp#L64-L90) groups certain consecutive, directly connected visits that share the address before the fragment. That makes sense for many anchors. **Do not transplant it into EFS.** Our [routes](https://github.com/efs-project/client-v2/blob/42d305a3743d5377d3ec0f84be7b484e5f3a7b53/docs/design/links.md) put network, subject and sometimes Lens in the fragment.
- **Local check, Dec 20:** ran the pinned client's real [parseRoute and sameRoute](https://github.com/efs-project/client-v2/blob/42d305a3743d5377d3ec0f84be7b484e5f3a7b53/apps/web/src/boot/route.ts#L43-L77) in Node 24.11.0, no RPC. On `https://x.test/`, compare `#sep/guide/`, `#sep/poll/`, `#31337/guide/` and two `#sep/~efs/v/0x…` examples with 64 ones and 64 twos. All five parsed as distinct realm routes. Splitting at the first `#` produced one key. This tests the shortcut, not full SDK validity, a running Xanatoo session or an existing client defect. Conversely the *same* live route can show a different revision tomorrow.

Keep a visit distinct from the thing visited. Repeated visits to A do not turn the route A, B, A into a two-step story. Undo of a draft, browser Back, history of a File and withdrawal of an authored assertion must stay separate. [UndoTree](https://github.com/mbbill/undotree) is a visual analogy, not permission to reverse a published action.

## What to keep and what to leave out

Illustrative [Web of Contracts](../../Brainstorms/2026-12-20-pm-web-of-contracts.md) task. A player asks why the front page changed.

~~~text
Private activity                       Short published guide
League home                            1  Old guide    "Read the rule first."
├─ Search results                      2  Poll         "Here is what people chose."
│  ├─ Wrong year                       3  Adopted page "Check what the club used."
│  └─ Old guide ★                      4  Old guide    "Now reread the exception."
├─ Poll ★
│  └─ Discussion
└─ Adopted page ★
~~~

1. **Explore locally.** Keep ordinary Back and Forward. In an explicit research session, returning to a fork and opening a new child keeps the first branch reachable. Record only deliberate EFS navigation, not background fetches, wallet actions, unrelated tabs or global browser history. No account required. Start in memory. Let the reader explicitly keep, name, export, clear or forget a local trail. Shared devices need a clear off state.
2. **Mark a stop.** Star a visit, specific passage, media time or observation. Offer a short reason: evidence, question, counterexample or next step. Keep the source, publisher and order. Allow a deliberately repeated stop. Collapse routine UI noise reversibly. Never hide a distinct revision, source, chain, conflicting result or marked step as a duplicate.
3. **Handle missing links.** For an exact EFS revision keep the source context, not merely a folder path. For a changing destination offer both “as cited” and “current”. For an external app with no stable deep link, save a public landing URL if one exists, a description of how to reach the item, a permitted excerpt or separately authorized capture, and an explicit “manual step” or “source unavailable”. A bookmark cannot give a reader access. Avoid automatic copies, workarounds to access restrictions and replay of form submissions.
4. **Compose a new public artifact.** Start empty. Include only selected sources and author-written transitions. A skipped search page must not turn “I went from A to C” into “A cites C”. Preview as a guest. Remove incidental titles, search text, timestamps, private annotations, account context, credentials, tracking parameters and sensitive Lens choices. No hidden nodes, invisible layers, remote embeds or thumbnails copied by default. A reviewed, purpose-made edition can be shared. Never upload the history database.
5. **Follow or fork.** Readers can follow Next, branch, inspect the evidence, or return to the curator's route. A second curator can omit a stop, add a correction and publish their own account with credit and a pointer to the source edition. They cannot retroactively change the first one. The route can recommend a presentation, not replace the reader's Lens.

## Is there evidence for the small panel?

- [Vannevar Bush, 1945, sections 7](https://www.w3.org/History/1945/vbush/vbush7.shtml) [and 8](https://www.w3.org/History/1945/vbush/vbush8.shtml) imagined sharing an associative trail that a second person could extend. The authoring contribution is the selection and explanation. Today's question is whether a stranger can check and extend it.
- [PadPrints, 1998](https://www.cs.umd.edu/projects/hcil/pad%2B%2B/papers/hypertext-98-padprints/index.html) found a graphical history useful for returning to prior pages against a Netscape baseline. Test resumption separately from discovery. Neither modern mobile performance nor a reason to build an infinite canvas follows.
- [VIKI](https://people.engr.tamu.edu/shipman/projects.html) studied people expressing tentative structure through placement. Support putting two cards next to one another without declaring a relationship. [SearchBar](https://cs.stanford.edu/~merrie/papers/searchbar.pdf) treats search as a task to resume. Give the session a question.
- [Tree Style Tab](https://github.com/piroor/treestyletab) organizes open tabs. [Tab DAG](https://github.com/provenance-graph/tab-dag) tracks browsing provenance. [Forktrail](https://addons.mozilla.org/en-US/firefox/addon/forktrail/) makes the investigator record a hypothesis and outcome. [Tangent](https://www.tangentnotes.com/Features) pairs linked columns with an automatically assembled map. Try those patterns before asking visitors to drag boxes.
- [Canvas Browser](https://canvasbrowser.io/) offers adjacent pages and focus mode on Apple silicon Macs. [The publisher's policy](https://canvasbrowser.io/privacy) describes local storage of layouts, history and previews. It is a navigation reference, not evidence of EFS support. [One reader](https://news.ycombinator.com/item?id=50975725) cared about remembering the reason for a page, [another](https://news.ycombinator.com/item?id=50975746) reported conflicting scroll targets. [Miller columns](https://news.ycombinator.com/item?id=50975756) and [automatic history](https://news.ycombinator.com/item?id=50976253) are lower-effort comparisons.

## Rooms, later

[Galapix](https://www.youtube.com/watch?v=9-Mg6MkE-tg), [Seadragon](https://www.youtube.com/watch?v=uDwFY0jImUs) and [Photosynth](https://www.youtube.com/watch?v=ECNtHJevjmA) are the commenter's references. Verified their video metadata only, not the footage. [Microsoft's mixed reality home](https://learn.microsoft.com/en-gb/previous-versions/mixed-reality/enthusiast-guide/your-mixed-reality-home) is a precedent. [Research comparing dimensionality](https://www.csse.canterbury.ac.nz/andrew.cockburn/2d3d.html) doesn't establish a universal 3D advantage, and desktop depth is not a modern headset trial.

Try a room for a game's history, with builds on one wall, interviews on another and an optional guided walk. Can a returning visitor find a previously marked item faster, without losing access to the same material by keyboard or on a phone? Keep room coordinates optional. Do not commit the archive to a headset vendor or a particular renderer.
