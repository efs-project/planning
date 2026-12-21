# Reading the Memex as a trail

20 Dec 2026 · [EFS Memex](memex.md) · [Data Map](README.md) · [Product trial](trial.md)

**Question:** What work would a reader lose if we saved every document but threw away the links between them?

## A four-stop reading copy

Read these in order. Two stops use the same source on purpose. These are public web references checked on Dec 20, not pinned EFS records or archived copies. The connections below are the curator's interpretation.

1. [Bush, As We May Think, §7](https://www.w3.org/History/1945/vbush/vbush7.shtml). Follow the question about Turkish and English bows. A reader joins passages from different books, takes a detour through the properties of materials and adds his own analysis. Which of those steps would a bookmark capture?
2. [The Web's backlink problem](https://www.w3.org/DesignIssues/BuildingBackLinks). Suppose the publisher of a famous book has no interest in maintaining links from every reader. Who should preserve the connection? Separate the person making a link, the person hosting the book and the person finding the link useful.
3. [Back to §7, last two paragraphs](https://www.w3.org/History/1945/vbush/vbush7.shtml). The old investigation becomes useful to a friend interested in **why people resist innovation**. He can insert it into a larger trail. The second visit matters because the question changed. Deduplicating stops by URL would destroy the argument.
4. [Scalar's intersecting paths](https://scalar.usc.edu/works/guide2/reading-in-scalar.2). A reader can switch tracks on a page shared between paths in a book. What if the other path belonged to a different author, using another app, years later?

**Try extending this.** Keep stops 1 and 3. Replace the last stop with [Harvard H2O's remix process](https://about.opencasebook.org/making-casebooks/). Explain the difference between following another path and taking responsibility for your own edition. Credit both this selection and the original sources. A Markdown reader can attempt this today. The experiment is whether special software helps.

## Read further

- [Vannevar Bush, 1945](https://www.w3.org/History/1945/vbush/vbush-all.shtml). [§6](https://www.w3.org/History/1945/vbush/vbush6.shtml) describes a private desk, microfilm, fast retrieval and association. [§8](https://www.w3.org/History/1945/vbush/vbush8.shtml) imagines professional trail makers and students inheriting the research behind a conclusion. A public log of everything someone reads would defeat the premise.
- [Tim Berners-Lee's history](https://www.w3.org/People/Berners-Lee/1996/ppf.html) connects Bush, Engelbart's NLS, Ted Nelson and distributed hypertext. Read [link topology](https://www.w3.org/DesignIssues/Topology.html) with [private annotations over public documents](https://www.w3.org/DesignIssues/Multiuser.html). The Web's designers considered these tradeoffs. HTML links don't require a reciprocal entry, and a URL alone needn't identify a particular version.
- [Project Xanadu's model](https://xanadu.com/xuTheModel/) proposes two-way links, persistent addresses, branching versions and side-by-side comparison. Explore **transclusion**: include a passage while retaining its connection to its source. Distinguish a historical proposal from demonstrated availability or permission to reproduce material.
- [Brewster Kahle's 2019 comparison](https://brewster.kahle.org/2019/01/13/as-we-may-think-paper-memex-seen-through-eyes-of-the-current-web/) calls out the unfinished handoff between trail makers. Revisit that assessment against the products below.

## Which tools to try, and why

Documentation leads, not a ranking or a claim that we tested their UIs. Start with Scalar, H2O and Federated Wiki. Each covers a different part of the handoff. Record the version, input, output, lost context, account or server needed and what a reader can recover without that tool.

| Question | Comparison and what to try |
| --- | --- |
| Can I follow a different explanation without losing my place? | [Scalar](https://scalar.usc.edu/works/guide2/reading-in-scalar.2): switch between intersecting paths. [Tangent](https://www.tangentnotes.com/Features): compare sliding panels and an automatically growing map with a [Xanatoo-style branch list](trails.md). |
| Can I adapt a section and keep credit intact? | [H2O Open Casebooks](https://about.opencasebook.org/making-casebooks/): clone selections into a draft, rearrange and annotate. Check [credits](https://about.opencasebook.org/glossary/) separately from permission to reuse. |
| Can several authors keep their own homes? | [Federated Wiki](https://www.eu.wiki.org/federated-wiki.html): read across sites; compare [a page fork and a shared lineup](https://www.infoworld.com/article/2243053/wiki-creator-reinvents-collaboration-again.html) with preserving an entire cited edition. |
| Can I find and check one passage later? | [Zotero](https://www.zotero.org/support/pdf_reader): follow notes back to the PDF page. [Hypothesis](https://web.hypothes.is/help/annotating-with-groups/): compare group visibility. [Obsidian](https://help.obsidian.md/plugins/backlinks): distinguish actual links from unlinked mentions within a vault. |
| What can my assistant see? | [Memex Garden](https://memex.garden/): compare saved research, search and agent access. Ask whether an assistant can work on just the approved edition. The existing product also makes "Memex" a working name, not a cleared public brand. |
| Does a visual tour add anything? | [Internet Archive Tapestries and JSON Canvas](formats.md): compare missing media, guided order and layout with a linear reading copy. [Other browsers, boards and editors](field-guide.md) and [engine tradeoffs](trial.md) live in the Data Map review. |

**Standards worth testing before we invent anything.** Try [W3C Web Annotation](https://www.w3.org/TR/annotation-model/) for a body, target and exact passage. Change the source and repeat the quoted words twice. Does the reader flag ambiguity instead of attaching a note to the wrong paragraph? Compare [Webmention](https://www.w3.org/TR/webmention/) for notification of a link and [Microcosm](https://www.w3.org/History/19921103-hypertext/hypertext/Products/Microcosm/Microcosm.html) for links outside the text. Notification, mention and verified relationship are different evidence. None of these comparisons commits EFS to a format.
