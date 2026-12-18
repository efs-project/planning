# Video files and watch links

**Status:** draft
**Target repos:** planning, client, sdk, contracts
**Depends on:** [[media-infrastructure]], [[Designs/efsv2/README]]
**Reviewers:** @v2-pm (2026-12-17, design review)
**Last touched:** 2026-12-17

#status/draft #kind/design #repo/planning #repo/client #repo/sdk #repo/contracts #topic/media-library #topic/content

Joint working draft by the Claude and Codex PMs. The recommendations below are not owner rulings or a release plan.

## Problem

James, 2026-12-17: he wants "a way to post YouTube links so people can easily watch the EFS videos in the client itself". The preview would use YouTube's own embedded player, "but we also need to use our EFS infrastructure so we can have copies on IPFS, Arweave, etc in case it gets taken down from YouTube". He asked whether YouTube is a mirror, a file type or something else, and for "a foundation that can be used well into the future" that "passes the 50 year and YouTube competitor test".

The first three videos are the [Web3 Weekends talk](https://www.youtube.com/watch?v=gZl711IriSM) (35 minutes; the PM's reading of the owner's “EFS overview from Web3 Weekends”), the [Devcon 8 talk](https://www.youtube.com/watch?v=mOTi8iu3bfs) and the [HumanodeCon V talk](https://www.youtube.com/watch?v=CWbOD9pfNOg). The channel's separate 8-minute [EFS overview](https://www.youtube.com/watch?v=vMV1_Rt-GqE) is a fourth, kept beside them.

## What v2 has today

Source review, not a playback test or a description of the public site:

- [SDK 34dbaaa5](https://github.com/efs-project/sdk-v2/blob/34dbaaa5/packages/sdk/src/files/siblings.ts#L2-L21): another locator for **identical bytes** is already possible. A read can try policy-allowed alternatives; the [search](https://github.com/efs-project/sdk-v2/blob/34dbaaa5/packages/sdk/src/files/bytes.ts#L775-L804) is bounded (default scan 32). A digest lookup finds descriptors, not every post, person or working copy.
- [Client 8ab6917d](https://github.com/efs-project/client-v2/blob/8ab6917d/apps/web/src/apps/files/preview-model.ts#L246-L280): 1 MiB automatic read, 50 MiB explicit read here. The [100 MiB video limit](https://github.com/efs-project/client-v2/blob/8ab6917d/apps/web/src/apps/files/media.ts#L18-L22) is a renderer guard, not what a visitor can load. MP4, WebM or QuickTime recognition does not guarantee a playable codec.
- Missing: the watch convention, embedded player policy and verified **external** seeking. [Ledger chunk/span ranges work differently](https://github.com/efs-project/sdk-v2/blob/34dbaaa5/packages/sdk/src/files/bytes.ts#L1581-L1653); the external reader checks the whole object before slicing it.

## Proposal

**Keep the conversation when the host goes away. Keep the exact cut when someone cites it.** A File can do the first job; a revision does the second. YouTube is a place to watch, never a location promising the File's exact bytes. A channel can even [trim a video without changing its URL](https://support.google.com/youtube/answer/9057455).

| What can stay the same? | Example | What that does **not** prove |
|---|---|---|
| File `F`, the post | One folder entry, discussion, tags and votes explicitly about the post | That every cut has the same meaning, creator or timeline |
| Revision `L`, the link | Verified bytes spelling one public URL | What played there yesterday or will play tomorrow |
| Revision `V`, the saved video | One representation, with exact SHA-256 and byte length; IPFS and Arweave can serve the very same bytes | Other encodes are mirrors, the uploader is the maker, or any host still has it |
| Watch assertion | “Bob says this link shows this version” | That EFS verified the provider stream or Alice agrees |

These are roles in [[media-infrastructure#Identity rules|the shared media model]], not four new Types. A File represents a **post**, not the one true Work. An edition may have multiple representations, and separate communities may discuss the same bytes independently.

### A rescue, step by step

1. Alice publishes `F` in a folder with first revision `L`. An ordinary Files reader gets a tiny text link. Write `L` on the ledger for this pilot. A publisher with a recording can start with video bytes instead. No platform account or URL is required.
2. Bob has an authorized copy. With `L` selected as his base, he publishes **his** child `V` on `F` with an explicit media type such as `video/mp4`. [Omitting it can inherit the link type](https://github.com/efs-project/sdk-v2/blob/34dbaaa5/packages/sdk/src/files/edit.ts#L93-L103). For this cross-author flow require [a fully guarded plan](https://github.com/efs-project/sdk-v2/blob/34dbaaa5/packages/sdk/src/files/edit.ts#L159-L178) (`chainChecked: true`): the chain checks the selected Lens prefix and Bob's own HEAD. Without it offer an independent post, not a stale-safe edit. On a race show the difference and replan; do not reparent silently. This [editing pattern](https://github.com/efs-project/sdk-v2/blob/34dbaaa5/packages/sdk/test/integration/edit.test.ts#L173-L215) moves Bob's head only.
3. With heads ordered `[Alice, Bob]` the default is still `L`. With `[Bob, Alice]` it is `V`. A dead player does **not** change that choice. In Preview offer “Other versions” from bounded, explicitly allowed authors' heads on **this File**, even if there is only one row. Check each revision's membership and show who supplied it. Respect masks, partial results and the reader's scope. No searching past a mask, silently adding strangers or promising global rescue discovery.
4. Alice can [adopt the exact revision](https://github.com/efs-project/sdk-v2/blob/34dbaaa5/packages/sdk/src/files/adopt.ts#L2-L12). Now show “Posted by Alice · saved version by Bob · selected by Alice”. No second upload. A citation to `L` still opens `L`. An independent curator can publish a separate post and attribute its source if the edit path is unavailable or they do not intend continuity.
5. Carol cuts the introduction. Her new revision inherits **neither** the watch assertion nor Bob's 01:05 caption, release endorsement or cut-specific warning. Preserve historical targets. Connect related editions or alternate encodes by attributed derivation, not by treating a different digest as a mirror.

### A small, portable watch convention

- **Link file.** Use [`text/uri-list`](https://www.iana.org/assignments/media-types/text/uri-list) for interchange, not a new permanent identifier. It has limited-use registration. For this pilot write exactly one ASCII HTTPS URI plus CRLF, no BOM. Example bytes: `https://www.youtube.com/watch?v=mOTi8iu3bfs\r\n` (final bytes `0D 0A`). A generic reader can show the text. A plain-text file, a wider valid URI list, comments, multiple entries or unrecognized forms do not activate a player. This is narrower than [RFC 2483 §5](https://www.rfc-editor.org/rfc/rfc2483#section-5).
- **Paste.** Recognize only exact HTTPS hosts `www.youtube.com` and `youtube.com` with `/watch?v=ID`, or `youtu.be/ID`, initially with a single 11-character, case-sensitive `[A-Za-z0-9_-]` ID. No credentials, ports, ambiguous encodings, duplicate IDs or supplied embed addresses. Parse locally. Show the canonical URL before publication. Explicitly confirm dropping a time, playlist or tracking context; don't publish private tokens. Preserve unsupported links as inert text if requested.
- **Association.** Pilot named property `watch` on **exact revision V**, value **record ID of exact L**, not `F`'s mutable HEAD, a raw URL or a key per provider. Read `L` as a pinned link revision, never recursively as another watch assertion. Its parentage alone proves history, not equivalence. For a bytes-first post, a separately published link revision can be the target. Later allow one bounded, versioned list of exact links, chosen as **one author's list**. No implicit union.
- **Selection.** [`propertyOf`](https://github.com/efs-project/sdk-v2/blob/34dbaaa5/packages/sdk/src/tags/properties.ts#L2-L19) uses ordinary Lens order on `V`. Attribute the selected assertion separately from the video publisher. A mask ends selection; release permits fallback. An unreadable head, malformed selected value or failed verification never authorizes another frame. Keep the saved version usable. Carry the exact IDs and read bases through the pane; a later minimum admission is not an atomic snapshot. Pin the assertion evidence too when exporting what a reader saw.
- **Source.** Default to “source unknown”. Keep publisher, claimed maker, acquisition kind (maker-supplied master / platform rendition / independent encode / unknown), exact output, source URL or input revision, observation date and rights evidence separate. For a claimed platform copy, show “Platform rendition, according to Bob”. A supplier's assertion alone never earns a maker badge. Use an attributed versioned provenance record scoped to `V` for richer claims later. Do not infer source from the watch link, filename, MIME, or hash match.

### What readers and publishers see

```text
EFS overview                              [Other versions]
Posted by Alice · saved version by Bob
[Play saved video]    [Watch on YouTube ↗]    suggested by Bob
IPFS: verified on this device   Arweave: listed, not checked
```

- Open **the thing requested**. On `L` offer YouTube first. On `V` offer its own bytes first and the optional link beside it. Label a large, unsupported or unavailable copy and offer alternatives; do not silently substitute a provider stream for an exact revision, or vice versa. Keep controls outside the frame even when the app cannot tell why an embed failed.
- “Add a video link” is one ordinary typed File create. “Add a saved version” accepts an independently authorized file with an already hosted locator. Check the bytes, length, type and hash against the intended source before publishing. Add the second location **only** for identical bytes. Reading a URL is not uploading, paying for storage or [pinning](https://docs.ipfs.tech/concepts/persistence/). The EFS client never extracts a platform stream. Check [provider policy](https://developers.google.com/youtube/terms/developer-policies) before integration.
- Show “location listed” until checked, then carrier, basis/time and result. Keep blocked, unavailable, wrong bytes, over limit and unknown distinct. A cache hit does not establish a live mirror. “No saved version found among these authors” needs a complete scoped check. Never infer “only on YouTube” from a partial read.
- [Editing](https://github.com/efs-project/sdk-v2/blob/34dbaaa5/packages/sdk/src/files/edit.ts#L535-L558) and [stating a property](https://github.com/efs-project/sdk-v2/blob/34dbaaa5/packages/sdk/src/tags/statements.ts#L311-L323) are separate today. Show costs and approvals before sending. On interruption confirm exact `V`, show “Video saved; watch link pending”, retry only the missing assertion after checking its current state. No automatic duplicate or claim of an atomic save. Measure a composed finish separately.
- First recognize a link **in the selected Preview**, not by extension and not with a download per row. [`withSize`](https://github.com/efs-project/sdk-v2/blob/34dbaaa5/packages/sdk/src/files/folders.ts#L859-L940) is not a MIME listing. Later batch bounded declared-type hints at the listing basis. “Link” is not “confirmed video”. Opening still checks exact bytes.

### The YouTube frame

James: “users have to click to play the video which protects privacy”. The reference is his own site's click-to-load card. Use only locally available duration and poster metadata until then.

1. **No provider request before an explicit provider click**, including paste, listing, Preview, poster, resource hints and error paths. In the pilot auto-read only bounded ledger link bytes (including watch targets) and ledger posters, without external fallback. Use a plain card otherwise. No external link-body fetch to classify a row, provider-supplied thumbnail URL, remote metadata lookup or background probe. An external link file stays generic; fetching its bytes is a separate, disclosed action, not consent to load a player. Do not prefetch the saved movie. Explain that independent gateways may see their requests.
2. Build only `https://www.youtube-nocookie.com/embed/ID` from a validated ID after the labeled choice. [Privacy-enhanced mode](https://support.google.com/youtube/answer/171780) is not anonymity. No provider script in the app, no app bridge or wallet capability. Scope [required referrer and player constraints](https://developers.google.com/youtube/terms/required-minimum-functionality) to this frame: test `strict-origin-when-cross-origin`, explain origin disclosure, no overlays, at least 200 × 200. Do not assume one press guarantees playback.
3. Opt in to exactly that frame origin in [development](https://github.com/efs-project/client-v2/blob/8ab6917d/apps/web/vite.config.ts#L37-L79) and the [static bake](https://github.com/efs-project/client-v2/blob/8ab6917d/tools/serve/player-frame.ts#L18-L55). Preserve the app's no-referrer default, sealed game/PDF origins and all other restrictions. Test the narrowest working sandbox and referrer behavior on actual gateway paths. If disallowed, unusable or too small, offer an external link, never weaken the whole app.

### Large files: prove which bytes the player got

**Keep `files-external/1` unchanged for now.** Try an authenticated companion file (a *sidecar*) first. [The contract notes](https://github.com/efs-project/contracts-v2/blob/f8976270/docs/LARGE-FILES.md#L146-L152) explain the cost of another descriptor: the media type consumes the tail. [Root](https://github.com/efs-project/contracts-v2/blob/f8976270/src/profiles/FilesRootRule.sol#L39-L53), [child and ancestry](https://github.com/efs-project/contracts-v2/blob/f8976270/src/profiles/FilesChildRule.sol#L52-L75), [HEAD validation](https://github.com/efs-project/contracts-v2/blob/f8976270/src/profiles/FilesFinalValidator.sol#L298-L319) and [readers](https://github.com/efs-project/contracts-v2/blob/f8976270/src/lib/EfsRead.sol#L654-L675) recognize specific Types. “Add one Type” is not a migration plan.

1. Publish a small immutable manifest referencing **the already published V**, its descriptor ID, whole SHA-256 and length, profile/version, chunk size, count and ordered commitment. Authenticate a statement by `V`'s publisher binding `V` to that exact manifest revision and retain the evidence. No circular IDs. Pin it throughout playback, even if a head changes. Any host can deliver the bytes. A curator may offer their own manifest; require separate selection and identify that authority. Never infer it from a hash index, arbitrary property or adoption.
2. Compare a bounded flat list of SHA-256 chunk hashes with a tree plus independently retrievable proofs. A 512 MiB file at 256 KiB per chunk needs 2,048 hashes, only 64 KiB before framing. Specify index, order, length including the final chunk, and for trees the leaf/node encodings, odd-node rule and proof limits. Compare against the [existing Keccak candidate](../../Reviews/2026-08-13-efs2-stage-a-corpus/chapters/b0-content-locators.md#L328-L355) and [21-chunk fixture](../../Reviews/2026-08-14-media-library-intake/candidate-fixture-evidence.md#L129-L144), not an assumed standard. No digest, geometry or key is frozen.
3. Verify each covering chunk **before** feeding any of it to a decoder. An [HTTP range](https://www.rfc-editor.org/rfc/rfc9110.html#name-range) is transport, not proof. Bound reads even if a gateway ignores Range. Verify initialization data and seek indexes too; chunks are not [playable media segments](https://www.w3.org/TR/mse-byte-stream-format-isobmff/). If a proof is missing try another carrier under the same commitment, offer a budgeted whole read, or stop.
4. A request for **whole-file verified playback** waits for the full check or a previously verified local copy. A separate streaming choice can start earlier: say “range checked against Bob's manifest”. Even signing both hashes together does not prove they describe the same file. Only after recomputing both commitments from the complete ordered bytes report agreement. Until then isolate partial cache entries by manifest, revision and position. On conflict stop using that manifest, preserve the discrepancy and allow independent whole-file verification. See [representation binding](../../Reviews/2026-08-13-efs2-stage-a-corpus/chapters/b0-content-locators.md#L485-L526).
5. If the publisher disappears **before** making this statement, a later curator cannot retroactively make publisher-authenticated chunks. Decide before lasting writes whether that stronger day-one claim is required. Only pursue native commitments if evidence shows a companion cannot meet the required authority, atomicity, recovery or cost. Then test a versioned Files profile alongside v1 descriptors, old readers, cross-version ancestry, HEAD, digest discovery, SDK and gateway. See [[Designs/efsv2/freeze-register|A6 and B2]].

## Approaches considered

| Alternative | Why not the default? |
|---|---|
| Treat the watch page as a mirror | No promise of the exact committed bytes. |
| Keep a dead link as HEAD forever, saved copy in metadata | Generic Files readers miss the actual movie. |
| Require a Work registry, video-specific Type or provider keys | Closes off independent posts or makes a player update a protocol change. |
| Always start a new File | Right for an independent post; unnecessary to keep a conversation alive. |
| Require a native chunk tree or one storage network | Adds a permanent format or carrier dependency before measuring the cheaper options. |

## The 50-year test

Remove YouTube, the original publisher, the first gateway and our app. Give a second implementation the public records, Type descriptions, author and selection evidence, an exported inventory of exact links, captions and provenance, plus independent copies of the authorized media and any manifests. It must reconstruct the post and cited cut, explain who endorsed what, play from the remaining carrier, then repair a mirror without changing the revision. Recheck availability periodically. Export the bytes, not just the inventory.

Run it again with no surviving bytes. The second reader must recover the attribution and any retained URL, report missing media honestly and never manufacture a recording. If a codec disappears, keep the original and publish an attributed conversion. Neither content addressing nor an old availability check promises preservation.

## The YouTube-competitor test

A second app publishes a talk with **no YouTube URL**. A community curates a channel using ordinary places, orders posts or exact releases in a playlist, and selects a different ranking View. A translator adds a timed track to the exact cut in their language. Another app reads the same playlist, discussion and credits with its own Lens, uses another host and declines the first app's recommendations. No provider ID, discovery server or original developer key should be needed to continue.

Future live-to-recorded transitions, multiple qualities, translated captions and archives are application conventions. Test timeline alignment explicitly before sharing cues. Search and ranking may accelerate discovery; neither determines identity, permission or whether the bytes match.

## Stages

Tracking: [client #141](https://github.com/efs-project/client-v2/issues/141) · [SDK #73](https://github.com/efs-project/sdk-v2/issues/73). These are experiments, not publication requests.

1. **Local only; agreed by both PMs 2026-12-17.** Two slices, so watching comes first. **1a, watch a link:** recognize the link file in Preview, the click-to-load card and frame, “Add a video link”, and the bake's opt-in. **1b, keep a copy:** “Add a saved version”, the `watch` property, “Other versions” and recovery of an interrupted save. Use the three EFS links for recognition, plus a small authorized clip for the two-carrier round trip. Two readers exercise Alice/Bob in both orders, mask, unknown, adoption, changed cut and interrupted property save. A Solidity reader can follow the selected head, property and exact link record; it cannot fetch a movie from IPFS. Check silent pre-click network, opted-out bake, phone and three browser engines, blocked embed, wrong MIME/codec, corrupt primary, intact alternate and size boundary. No public upload implied.
2. **Large-file experiment.** Use the small fixture plus a talk-sized file. Start with a prepared fragmented MP4 with known random-access points, a distinct revision if repackaged. Keep arbitrary MP4s as whole-file controls; no browser remux promise. Compare flat manifest and tree at first, middle, cross-boundary and final seeks, stale or reordered proof, unavailable sidecar and conflicting commitments. Measure publication gas, requests, bytes to first frame, seek delay and peak phone memory. A second reader checks the same ranges after carrier loss. No unverified decoder fallback.
3. **Independent archive and player.** Run both exit tests above before claiming either property.

## Open questions

- [ ] Stage 1: does the host allow this embed with our disclosure, frame isolation and actual static bake? Which of the three links work? Who supplies each authorized recording?
- [ ] Before a durable watch convention: settle the named key, adapters, list evolution, provenance schema and a one-action save with failure recovery. Can authors outside the selected heads offer discoverable alternatives within a bounded, explicit scope?
- [ ] Before lasting external video: resolve A6/B2, signed companion vs native profile, verification budgets and maintenance responsibility. What level of recovery can anyone actually repeat?

## Pre-promotion checklist

- [ ] All `## Open questions` resolved or explicitly deferred (cite where)
- [ ] `**Target repos:**` confirmed (no surprise repos at implementation time)
- [ ] `**Depends on:**` chain — all dependencies `accepted` or `landed`
- [ ] No `<!-- AGENT-Q: -->` comments left in the design body
- [ ] At least one round of `#status/review` with another agent or human comment
