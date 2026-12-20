# What travels when you share a map?

20 Dec 2026 · [Product question](README.md) · [User evidence](field-guide.md) · [Tests for EFS](trial.md)

**Tapestry is a real, versioned application format.** The [Internet Archive project](https://github.com/internetarchive/tapestry-project/blob/f27fdb119a20466a1dfbbbae7d6e22cc0bac601d/README.md) publishes schemas, an editor and a reader. I found no evidence of a standards body governing it or broad interchange among independent editors. "Support the format" needn't mean "adopt their backend" or "use it for every map."

## Three files inspected, not three viewer tests

Read public JSON and a ZIP directory, not executable content. No live EFS transfers, no import into an editor, no UI or cross-tool round trip. Counts are checks of these files only. To repeat, read the linked revisions, list the ZIP entries and parse only the top-level JSON. Count node IDs, look up each edge endpoint, inspect source strings separately from thumbnails, then walk presentation predecessors. For the canvas files check exact file paths against the supplied directory, not filenames alone.

### Internet Archive Tapestry

The [format](https://github.com/internetarchive/tapestry-project/blob/f27fdb119a20466a1dfbbbae7d6e22cc0bac601d/core/README.md) allows a ZIP with `root.json` and `file:/` references, or distributed resources. [Version 7](https://github.com/internetarchive/tapestry-project/blob/f27fdb119a20466a1dfbbbae7d6e22cc0bac601d/core/src/data-format/export/v7/index.ts) includes text, images, audio, video, books, IIIF, PDFs, buttons and webpages. [Steps](https://github.com/internetarchive/tapestry-project/blob/f27fdb119a20466a1dfbbbae7d6e22cc0bac601d/core/src/data-format/schemas/presentation-step.ts) target items or groups and identify a previous step. [Relations](https://github.com/internetarchive/tapestry-project/blob/f27fdb119a20466a1dfbbbae7d6e22cc0bac601d/core/src/data-format/schemas/rel.ts) have visual arrow ends. Even their from/to names do not guarantee arrow direction, much less a factual claim.

[The independent Wikipedia converter](https://github.com/fuzheado/wikipedia-to-tapestries) demonstrates producing the format outside the editor. In its [citation graph ZIP](https://github.com/fuzheado/wikipedia-to-tapestries/blob/11a59099279d72f20ddd29ba72fea7f06a69a9f3/samples/Seven_dirty_words_citation_graph.zip), Git blob `a427abba8ee76ca39628ccaf65315d475ae4945e`, 3,226,748 bytes:

| Check | Observation |
| --- | --- |
| Contents | 17 members: descriptor, article image, board thumbnail and 14 page thumbnails. |
| Map | 48 unique items: 17 text, 15 external-link buttons, 14 webpages, one image and one PDF. Both endpoints of each of 16 relations name existing items. |
| Tour | 17 distinct item targets, 17 valid steps in predecessor order. The other 31 items are not stops. |
| Original media | The image has a package path. All 14 webpage sources and the PDF point outside the ZIP. A locally visible page thumbnail does not establish that the page was saved. |

A digest of the ZIP verifies the package you received. It cannot establish that the creator obtained every original. In the [exporter's recovery path](https://github.com/internetarchive/tapestry-project/blob/f27fdb119a20466a1dfbbbae7d6e22cc0bac601d/client/src/services/tapestry-exporter.ts#L181-L224) certain failed media downloads produce empty files. This is a code path, not a claim it happened to this sample. The [standalone reader](https://github.com/internetarchive/tapestry-project/blob/f27fdb119a20466a1dfbbbae7d6e22cc0bac601d/viewer/README.md#L63-L80) accepts a dropped ZIP or a reachable URL, caches state locally and needs no editor backend for that flow. Its [importer](https://github.com/internetarchive/tapestry-project/blob/f27fdb119a20466a1dfbbbae7d6e22cc0bac601d/viewer/src/services/import-service.ts#L40-L92) can keep a source URL when no packaged file resolves. Offline viewing is a separate test.

### JSON Canvas

[JSON Canvas 1.0](https://jsoncanvas.org/spec/1.0/) specifies small, inspectable text, file, URL and group nodes with geometry and labeled edges. It is [openly published](https://jsoncanvas.org/) with a [tool directory](https://jsoncanvas.org/docs/apps/). Better starting point for exchanging editable **arrangements**. The base format does not specify media bundling, a guided order, exact EFS revisions, credit for claims or a rule for inspecting missing files.

| Inspected file | What stood out |
| --- | --- |
| [Official sample](https://github.com/obsidianmd/jsoncanvas/blob/d23f60b99a33ae194711658d0750dd1bf066eaaa/sample.canvas) | Five nodes, one edge with valid endpoints, three file references. Two paths exist in the [repository tree](https://github.com/obsidianmd/jsoncanvas/tree/d23f60b99a33ae194711658d0750dd1bf066eaaa). `_site/logo.svg` doesn't exist there, although `logo.svg` does. A built site could supply it. Don't silently substitute. |
| [Independent viewer demo](https://github.com/hesprs/json-canvas-viewer/blob/972df0747d915d4dbef937b8b3db6e6510d04172/packages/shared/src/demo.canvas) | 31 nodes, 30 edges with valid endpoints. Its file node names a remote SVG URL. We also saw extra style and floating-end attributes beyond 1.0. A file card is not proof of a local file. |

A portable export needs an inventory of every dependency, even when all the edges join. Preserve the original artifact, unknown fields and source order. Provide a conversion report. Never overwrite an original with a lower-fidelity export.

## Which is better?

| Goal | Best candidate to test | What it cannot settle |
| --- | --- | --- |
| Share a narrated multimedia exhibit | Tapestry ZIP plus independent static reader | Source retention, neutral editorial authority or access to remote resources. |
| Edit in another note tool | JSON Canvas plus companion files and explicit loss report | A sequence, timed excerpt or verified claim has no standard native place in 1.0. |
| Reuse museum scans across collections | [IIIF Presentation 3](https://iiif.io/api/presentation/3.0/#54-range) and [Exhibition Editor](https://manifest-editor-docs.netlify.app/docs/getting-started) | An IIIF Canvas is a presentation space for content, not a freeform whiteboard. See the viewer caveat below. |
| Distribute a readable tour | A numbered HTML or Markdown guide with stable citations and bundled assets | No spatial editing. Often all the visitor needs. |
| Resume investigation in another session | Local visit trail and selected waypoints | Neither canvas format should be used as an automatic public record of browsing. |

[IIIF's alternative page sequence recipe](https://iiif.io/api/cookbook/recipe/0027-alternative-page-order/) is unusually close to multiple tours of the same material. Its [viewer matrix](https://iiif.io/api/cookbook/recipe/matrix/) lists support in Universal Viewer and Clover but not Mirador on the check date. Test one basic manifest per route, stops in default order, as a fallback. [TU Delft's exhibition work](https://digirati.com/showcasing-collections/delft-university-of-technology-library/) and [the viewer](https://github.com/digirati-co-uk/exhibition-viewer) are practical references. [CODH Curation](https://codh.rois.ac.jp/iiif/curation/index.html.en) lets curators select regions across manifests and retain source context. It is a project extension to IIIF 2.1, not a requirement of 3.0.

## Borrow selectively

- **Cite part of a resource.** [W3C Web Annotation](https://www.w3.org/TR/2017/REC-annotation-model-20170223/) separates a note from its target and describes selectors. First resolve the exact revision, then locate the quotation, page, image region or time. If two passages match, offer both or report ambiguity. Don't guess which passage a newer edition meant.
- **Describe what an edition contains.** [RO-Crate 1.3](https://www.researchobject.org/ro-crate/specification/1.3/index.html) can describe files, authors, provenance and rights. A list of parts alone is not a reading order. [JSON-LD lists](https://www.w3.org/TR/json-ld/#lists-and-sets) make that distinction explicit.
- **Preserve a web experience, where authorized.** [WACZ](https://specs.webrecorder.net/wacz/1.1.1/) and [ReplayWeb.page](https://replayweb.page/docs/user-guide/exploring/) address captured pages. A recording can be incomplete. Label what was captured and when. A remote link, a thumbnail, an authorized replay and a verified full file should look different.
- **Keep the cost down.** A first party map can be an ordinary versioned File with a short ordered guide, links to exact sources and optional arrangement data. Test reading existing packages first. Don't concatenate standards into a mandatory container, standardize new EFS IDs, or require every caller to install an editor.

### Translation rules to test

Keep a downloaded original available independently of any derived reading copy. A Tapestry to JSON Canvas conversion could preserve basic positions, notes and arrows, but should flag lost tour steps, controls, media behaviors, appearance or attribution. An ordinary file path needs the particular edition it was resolved against. A map converted back into a Tapestry needs a deliberate stop list, not inferred left-to-right order. Never reconstruct the tour by sorting a layout or assign a verified label to a relationship inferred from geometry.

A plain guide is the control. If a second reader needs a custom extension just to understand why stop 4 exists, the export needs work.
