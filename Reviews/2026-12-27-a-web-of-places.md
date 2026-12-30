# What if you could walk into a folder?

27 December 2026 · Strategist · Product research. One public viewer check and a metadata exercise. No EFS integration, partner, release or new January requirement.

A collector sends a folder of games to a teacher. On Monday the class opens it as an arcade. On Friday the teacher gets a link back. The students have built a museum about how games teach you to play. At one cabinet there's a door into a different school's exhibit on accessibility. Nobody had to move either collection.

**The most interesting door in that museum is the one the original curator didn't build.**

Here’s the product question: **“What other tours stop here?”** An exhibit is a meeting point between independently authored guides. A reader might follow a trail from a game to its manual, then switch to a translator's tour at that same page. Back should restore the first guide, at that stop, with the reader's choices intact. A keyboard user gets the same door as a link. The community can invite a guest curator without giving them edit access to its collection.

## Try it today

- [Enter a two-painting gallery](https://kasane.ldas.jp/en/gallery/?u=https%3A%2F%2Fiiif.io%2Fapi%2Fcookbook%2Frecipe%2F0032-collection%2Fcollection.json). [Kasane](https://kasane.ldas.jp/en/usecases/gallery-walk/) takes a museum collection URL and builds a room. In a desktop browser I saw *Northeaster* on a wall and opened *The Gulf Stream* from **Contents** without signing in. The index is a first-class entrance.
- [Try Chicago's *The Bedroom* in that same viewer](https://kasane.ldas.jp/en/gallery/?u=https%3A%2F%2Fapi.artic.edu%2Fapi%2Fv1%2Fartworks%2F28560%2Fmanifest.json). **Contents** showed two thumbnails with the same title: one included the physical frame, one didn't. The wall I checked was still blank when observed. Cause unknown. Show a useful caption, source and next stop even when a texture never arrives.
- [Museum of All Things](https://github.com/m4ym4y/museum-of-all-things) turns Wikipedia articles into rooms and links into hallways. This is a remarkably close precedent for a Wiki View. Its README lists multiplayer as a wish, not evidence that a group can visit together.

The following comparisons are from documentation, not runtime tests. No headset, live event, room creation or cross-host transfer was tested.

## Three artworks, five canvases, four stops

A small [Memex](2026-12-20-data-map/memex.md) comparison. The [Art Institute API](https://api.artic.edu/docs/) marked all three [object records](https://api.artic.edu/api/v1/artworks?ids=27992,28560,24645&fields=id,title,artist_title,is_public_domain,image_id) public domain. Its live [IIIF Presentation 2](https://iiif.io/api/presentation/2.1/) manifests describe the views of each object as canvases. Across the three manifests the first sequences contained 2 + 2 + 1 canvases. A curator can choose four stops:

| Stop | Work and source manifest | Canvas ID suffix (abbreviated) | Curator's prompt |
|---|---|---|---|
| A | [Van Gogh, The Bedroom](https://api.artic.edu/api/v1/artworks/28560/manifest.json) | 6644829f… | Who lives here? |
| B | [Seurat, La Grande Jatte](https://api.artic.edu/api/v1/artworks/27992/manifest.json) | 2d484387… | Which stranger would you follow? |
| C | [Hokusai, The Great Wave](https://api.artic.edu/api/v1/artworks/24645/manifest.json) | b3974542… | Where would you stand? |
| D | [The Bedroom, again](https://api.artic.edu/api/v1/artworks/28560/manifest.json) | 12a7fe87… | What changes when the frame appears? |

**What I checked.** In memory, I matched the three primary image IDs to the manifests, selected the four stops above by full canvas ID and reversed the source canvas lists. All four selections held. Withholding the framed image's canvas from the lookup left only D unavailable. Collapsing by artwork ID loses a stop; hanging every canvas invents a fifth. This checks selection logic on public metadata, not an EFS reader, a verified edition of the image bytes or a four-stop Kasane show.

**Why it matters.** Save the curator's stop separately from the work, the precise representation and the room placement. A second tour about framing could start at D. A reader at A might want to know someone else discussed this painting; mark that as “same work, different image.” An annotation on the frame should never float onto the unframed image. A source URL is a lead, not an immutable revision. Preserve a credited, rights-reviewed snapshot and its dependencies only when permitted. The museum distinguishes descriptions from other data; check each image and its terms before reuse. No artwork copied into this vault.

## Which parts can we borrow?

| Question | Evidence and implication |
|---|---|
| Can we turn a room into a link? | [Frame named arrivals](https://framevr.io/tutorials/voice-zones/connect-to-voice-zone) and [web links](https://framevr.io/tutorials/links) suggest a round trip: placard → ordinary public guide → named spot → sign back to that stop. Use a new tab if framing is blocked. A named spot is local to Frame. Its [Automate API](https://framevr.io/blog/automate-api-v2) can switch scenes by ID and change assets with permission. Try placing the sign manually before automating an approved show. |
| Do we need 3D on both sides? | [WorkAdventure](https://docs.workadventu.re/map-building/inline-editor/area-editor/open-link/) can open a web page from a 2D area. [New Art City](https://info.newart.city/faq) pairs a 3D space with a 2D catalog. Its [game exhibits](https://info.newart.city/game-engines-new-art-city/) suggest a practical Arcade option: a small diorama and a link to a separately launched game. Never execute a game just by entering a room. |
| Does a world survive its host? | New Art City's [export guide](https://info.newart.city/world-export-archive) documents a static site ZIP for supporters, despite the FAQ's older-sounding “in progress” wording. Test an authorized export with the original host absent; do not promise multiplayer, streaming or editing. Hubs [distinguishes a compiled GLB from an editable Spoke scene](https://docs.hubsfoundation.org/spoke-publish-scenes). Archive the editable source too when allowed. [Decentraland](https://docs.decentraland.org/contributor/content/entities) distinguishes exact packages from active pointers and allows servers to drop files of deleted entities. A digest cannot host an exhibition. |
| Can people walk between independent worlds? | [OpenSimulator's conference](https://conference.opensimulator.org/login-info/) gives instructions to teleport from a home grid while restricting guest scripts. [A-Frame](https://aframe.io/docs/1.8.0/components/link.html) offers a portal-like web link; remaining in VR across sites is experimental. Treat the [Web of Worlds whitepaper](https://webofworlds.github.io/initial_MSF_Whitepaper/) as a proposal. [OMI](https://github.com/omigroup/gltf-extensions) lists `OMI_link` as archived and `OMI_spawn_point` at Stage 1. Start with ordinary links, a visible destination and a reliable return. |

## A neighborhood without a landlord

The [Chicago example](../Ideas.md#what-goes-home-from-a-hybrid-workshop) suggests two different jobs. The event host makes tonight feel alive. A neighborhood guide makes next Thursday worth coming back for. [imnotArt's retrospective](https://imnotart.medium.com/imnotart-vision-dac16b6bf958) describes twelve consecutive Thursday shows online before taking the idea into a Chicago gallery. Borrow the recurring invitation. At the next workshop, give someone five minutes for **“What came back?”** Show what another group did with last week's work.

1. Put a reviewed blank order form on the organizer's own page. A printed QR and a remote link open it without a wallet. A visitor on either side can point to **this field** and ask a question. Share the focus by choice, not a feed of people's positions. No customer data, address book, attendance log or public chat archive.
2. Another organizer features a florist's adaptation. A translator adds Spanish instructions. Starting with the original, can the baker find both, borrow one improvement with credit and leave both other editions alone? [Cabal](https://github.com/dance-hq/cabal-city) already has local communication and events. Don't rebuild them. Keep [Spawn](https://www.spawn.co/about/what-spawn-is-for) outside the dependency chain: it prohibits in-game wallets. Its [Git export](https://www.spawn.co/about/spawn-7) is not its hosted services. No confirmed workshop slot or in-game bridge.
3. Extend the idea to a [city walk](2026-12-20-city-wikis-and-efs.md#6-a-small-experiment-attached-to-existing-efs-work). A storefront changes tenants. The old tour still tells the old story; the current guide offers the new destination. Keep place, business, event and room separate. Two groups can link the same shops in different orders. A physical neighbor is a fact to check. A virtual neighbor is an editorial choice.

**Who might pay?** A recurring organizer might pay for someone to turn a rights-cleared program into an accessible guide, check links and copies, then prove another host can reopen it. Offer the exit package as part of the service. A second booking or a request to restage the show is a better signal than visitors admiring a room. No buyer or budget established.

## The Museum of Us

**Dec 30 · Showcase idea, not a build or launch decision.** A tiny magpie in a bow tie takes its job as museum curator far too seriously. Someone sends you a postcard: *An entirely accurate account of our camping trip*. Under museum lighting: a tent peg, one flip-flop and a marshmallow. The label reads, “The only survivor of breakfast.”

Your invitation: **“That’s not how it happened.”** Pick one exhibit. Give the magpie your version in one sentence. It makes a rival tour and a postcard you can edit before sending back. The first storyteller can borrow a better joke with credit. The original tour remains. A third friend arriving at the marshmallow can discover two stories and add a third. The best moment is getting your own link back with a door you didn't put there.

- **Smallest experiment:** a phone link to a prepared fictional story, three original props, one visible guide, a plain caption list and a second telling. No blank canvas, account, wallet, download or model call to visit. A few hand-written labels can test the joke. If nobody sends an answer back, more elaborate 3D won't fix it.
- **Give the character one real job.** In the agent variant it chooses the order, titles and captions from selected material and explains the connection. Preview, edit or reject before sharing. No crawling a folder, reading private history, uploading a friend's photo, publishing on its own or moving money. A static tour is not a running agent. Start with invented content; a public share and its costs need separate consent.
- **What EFS must earn:** two credited guides can refer to the same exhibits, not screenshots of them. Turn off the magpie and the first viewer. From retained copies, can a different reader open both tours, follow a link back to that exhibit and make another version? Distinguish direct links from [discovery starting with the object](#the-next-comparison). A second tour isn't an endorsement. Compare a normal postcard link and portable export. Look for a reply, a voluntary reshare and actual reuse outside the room, not just opens.

[Vensan's Dec 29 prediction](https://x.com/Vensan123/status/2138053659250581505) is inspiration, not evidence of demand or novelty. [Manny AI](https://ethglobal.com/showcase/manny-ai-7xgdg) already describes 3D elephants with AI agents and testnet NFTs. [NVIDIA SimReady](https://huggingface.co/datasets/nvidia/simready-assets) lists 3,285 USD assets and a CC BY 4.0 dataset label; these are simulation assets, not a ready-made character cast. No assets imported. Test the [forum-to-tool journey](../Designs/efsv2/browsable-resources-and-topic-graph.md#from-a-reply-to-a-shared-tool) without a token, market or new world engine.

## The next comparison

**Start with a curator who runs a second show.** At the next [Memex check](https://github.com/efs-project/client-v2/issues/238), try the four stops as a plain Markdown guide with a signed export, two independent copies and a small published link list. Then compare an EFS-backed guide with the same input. Use [the same View boundaries](2026-12-20-view-contract-v0.md) for a list and an optional room. Let a nonprogrammer arrange stops, label a door, preview on a phone and share the tour without having to model a building. No new URI syntax or Core type assumed.

- **Known door:** a guest at D follows another curator's link. Show who put it there, the destination, and whether it refers to this exact image. Don't imply the museum recommends it. Return to D, not A. Compare [client #202](https://github.com/efs-project/client-v2/issues/202) and the narrower [SDK link check](https://github.com/efs-project/sdk-v2/issues/92).
- **New door:** a third curator publishes a guide after the first two shows. Give a fresh reader only the item. Can they find it without the first organizer updating a directory? This is the hard [discovery question, contracts #31](https://github.com/efs-project/contracts-v2/issues/31). Label the sources searched and any gaps. Let readers filter suggestions, ignore spam and decline to enter. Publishing a backlink buys no wall space, endorsement, access or execution.
- **Lost room:** retire the first venue and its index in the exercise. Can someone reopen the exact public tour, credit and correction history elsewhere? Check independent copies, scripts, fonts, textures and rights, not just the entry file. A missing item stays labeled; no silent replacement. Separately ask whether the live experience could be restaged. Never assume a saved room preserves a meeting.

Record wrong stops, missing credits, time to restage, manual introductions needed and whether a second organizer actually brings an improvement home. If ordinary links and exports do as well, use them. If discovery helps but walking doesn't, keep the guide. If curators repeatedly need spatial storytelling, compare an existing gallery reader before building a new one. No separate world engine, real estate registry or mandatory identity.

[Presentation scene](../STORIES.md#what-if-you-could-walk-into-a-folder) · [Rooms later](2026-12-20-data-map/trails.md#rooms-later) · [The neighborhood guide](2026-12-20-city-wikis-and-efs.md) · [The larger ambition](../MANIFESTO.md)
