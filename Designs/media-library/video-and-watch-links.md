# Video files and watch links

**Status:** draft
**Target repos:** planning, client, sdk, contracts
**Depends on:** [[media-infrastructure]], [[Designs/efsv2/README]]
**Reviewers:** —
**Last touched:** 2026-12-17

#status/draft #kind/design #repo/planning #repo/client #repo/sdk #repo/contracts #topic/media-library #topic/content

First draft by the Claude PM, for joint design with the Codex PM. Nothing here is built or decided.

## Problem

James, 2026-12-17: he wants "a way to post YouTube links so people can easily watch the EFS videos in the client itself". The preview would use YouTube's own embedded player, "but we also need to use our EFS infrastructure so we can have copies on IPFS, Arweave, etc in case it gets taken down from YouTube". He asked whether YouTube is a mirror, a file type or something else, and for "a foundation that can be used well into the future" that "passes the 50 year and YouTube competitor test".

The first three videos are the EFS overview from Web3 Weekends, the [Devcon 8 talk](https://www.youtube.com/watch?v=mOTi8iu3bfs) and the [HumanodeCon V talk](https://www.youtube.com/watch?v=CWbOD9pfNOg).

## What v2 has today

- **Copies already work.** A file's content records its SHA-256 and length. Anyone can add another location of those exact bytes, and a read that fails at one location tries the others and checks every byte.
- **Watching a stored video works up to a size.** The client plays MP4, WebM and QuickTime after checking the whole file: up to 100 MB in the app, with a 50 MiB read limit in the SDK.
- **Properties exist.** An author can set one value per key on a file, and a Lens decides whose value counts. The thumbnail design already uses this to point at a second file.
- **Missing:** any notion of a place to watch that is not a place to fetch bytes, any allowed outside frame, and checked playback of part of a large file.

## Proposal

Keep three facts apart:

| Fact | Where it lives | Who can check it |
|---|---|---|
| **The video**, the thing people name, place, tag, comment on and vote for | an ordinary File | it is an identity, not a claim |
| **Its bytes** | the File's content, with any number of checked copies on IPFS, Arweave, Swarm or the ledger | anyone, by hash |
| **Where it can be watched** | a *watch link*: a URL an author says shows this video | nobody; it is that author's word |

So YouTube is neither a mirror nor a file type. It is a watch link.

### Rules

1. **A platform page is never a location.** A location promises exact bytes. YouTube re-encodes what it is given and serves a player, so no hash can ever match. Filing it as a mirror would make the one promise of a location false.
2. **A link alone is still a File.** Most people who post a video will have only the URL. They publish a *link file*: media type `text/uri-list`, one URL in one fixed spelling. That type is IANA-registered and plain text, so it needs no EFS format and no new chain Type. It also serves any other web link.
3. **Bytes arrive as a new version of the same File.** When someone has the real video, it becomes the next version. The File's identity does not change, so its name, comments, tags and votes stay. The same save sets the watch link as a property on the File, so the YouTube link is not lost.
4. **Anyone can rescue a video.** A curator who holds a copy can publish it as their version of someone else's File, and readers who follow that curator see it. "This is the same video" is then the curator's claim, shown with their name.
5. **The chain knows no platform.** It stores a plain URL. Recognizing YouTube, and building its player address, belongs to the client. Platforms come and go without a contract or data change.
6. **No request to a platform before the reader presses Play.** James, 2026-12-17: "users have to click to play the video which protects privacy". Until the press, the preview shows a still picture, the length and two choices. The still picture is a file in EFS that the author picked, never YouTube's own thumbnail address, because loading that would already tell Google. With no still picture, the preview shows a plain video card. James's own site, jamescarnley.eth.limo, already loads its video this way and is the reference for how it should feel.
7. **Say what is saved.** "Saved copy" only when checked bytes exist; otherwise "Only on YouTube".

### What a reader sees

```text
+------------------------------------------+
|  (still picture, stored in EFS)          |
|                 > Play                   |
+------------------------------------------+
 EFS overview          12:54
 Playing from: YouTube | Saved copy
 Saved copy: IPFS, Arweave
```

Play uses YouTube by default, because it seeks and adapts better. "Saved copy" plays the checked bytes. The choice stays beside the player at all times, because the page cannot always tell that an embed has failed. A reader can make "Saved copy" their default.

### Posting

"Add a video link": paste a URL. The client recognizes it, shows the preview, asks for a name and saves a link file. "Add a saved copy" on an existing video takes the original file, stores it and publishes the next version with the watch link kept. The client never downloads from a platform.

### The YouTube frame

- The client reads the 11-character video id out of the known URL shapes and builds the player address itself. A record can never supply a frame address.
- The page policy names one exact outside origin in `frame-src`. A site's config can leave it out, and the preview then offers a link that opens YouTube.
- It is Google's page at Google's origin. It cannot read the app, its storage or the wallet. YouTube's script is never loaded into our page.
- YouTube requires the `Referer` header ([requirements](https://developers.google.com/youtube/terms/required-minimum-functionality)), so this frame uses `strict-origin-when-cross-origin`: YouTube learns which site embeds it, after the press.
- YouTube also forbids anything drawn over the player and requires at least 200 by 200 pixels. Our still picture is replaced by the player, our buttons sit beside it, and on a 320-pixel screen the frame is taller than 16:9.
- To measure before building: which `sandbox` flags still let it play, `youtube-nocookie.com` against `youtube.com`, and all three engines plus a real phone.

### Large files: the one part that may touch permanent bytes

A 25-minute talk can be several hundred megabytes. Today a read must fetch and hash the whole file before showing any of it, so a long video cannot start quickly or seek. Checking a part needs a commitment to the parts.

- **Recommended:** a new external-content Type that carries a root over fixed-size chunks beside the whole-file SHA-256. A SHA-256 tree keeps it checkable by a contract and independent of IPFS or Arweave. It serves every large file, not only video.
- **Not enough:** a separate list of chunk hashes published by someone else. A false list would make wrong bytes look checked, so the commitment has to be inside the record the author signs.
- **Not chosen:** relying on IPFS's or Arweave's own trees. Each works for one network only, so the copies would stop being equal.

`files-external/1` cannot take another field, so this is a new Type. Nothing in the first stage waits for it, but it belongs before any freeze.

## Approaches considered

| Approach | Why not |
|---|---|
| YouTube as a mirror | False promise: the bytes can never match. |
| A new "video" document that lists sources | Every reader would need our format to find the video. After YouTube is gone, the thing in the folder is a pointer, not the video. |
| The link file stays, with the copy attached as a property | Simple clients, gateways and contracts would open a dead link while the real video hides behind it. |
| Two files, one link and one video, joined as "same" | Two rows in the folder, and comments and votes split between them. |
| **The File is the video; links are statements about it** | Recommended. |

## The 50-year test

| What happens | Result |
|---|---|
| YouTube removes the video, or YouTube ends | The File still opens: its content is the video. The watch link remains as history. |
| YouTube changes its player address | A client update. No record changes, because records hold the public URL. |
| IPFS copies lapse | Arweave, Swarm or any newly added location serves the same checked bytes. |
| Our client is gone | The chain holds an ordinary file with a standard media type, or a plain-text URL list. |
| A browser drops today's video format | The original stays. Someone publishes a new encoding that says what it was made from. |
| Nobody ever saved a copy | The link, name, author and date remain, and the client says no copy was saved. |

## The YouTube-competitor test

Stage 1 must not block any of these, and none should need a kernel change:

| Need | How it fits |
|---|---|
| Channel | A home folder, or a curated folder several people add to |
| Several qualities | Files derived from the original, named by properties on it, as thumbnails are |
| Captions in many languages, from many people | One property per language; a Lens picks whose |
| Playlists | An ordered list of Files |
| Comments, likes, votes | On the File, so they survive a re-encode or a rescue |
| Fast start and seeking | The chunk commitment above |
| "Who else posted this?" | Link files with one fixed spelling have equal bytes, so the existing digest list finds them |
| Live streams | A link file while live, then the recording as its next version |

## Stages

1. **Watch.** Link files, the watch link property, press-to-play YouTube, saved copies up to today's size limit, and both posting actions. The three EFS videos go in a local library first.
2. **Large files.** The chunk commitment, then start-and-seek playback from checked parts.
3. **More of a video service.** Qualities, captions, playlists.

Stage 1 looks buildable with no contract change. A contract can read both the content and the property; a chain test should prove it.

## Open questions

- [ ] Is the watch link one property holding a URL list, or one property per platform? A single value is simple, but a Lens then takes one author's whole list.
- [ ] Does the watch link sit on the File or on the exact version? YouTube cannot replace a video in place, so a new cut means a new URL.
- [ ] `text/uri-list` was registered for limited use and asks for CRLF line endings. Is it the right 50-year choice against `text/plain` with a profile?
- [ ] How does a rescued copy say it came from a platform's re-encode and not from the maker's original?
- [ ] How does a folder listing know a row is a video when its name has no extension, without a read per row?
- [ ] Chunk commitment: tree shape, chunk size, and whether the new Type replaces `files-external/1` before the freeze or joins it.
- [ ] Should the default be YouTube or the saved copy once a saved copy starts quickly?

## Pre-promotion checklist

- [ ] All `## Open questions` resolved or explicitly deferred (cite where)
- [ ] `**Target repos:**` confirmed (no surprise repos at implementation time)
- [ ] `**Depends on:**` chain — all dependencies `accepted` or `landed`
- [ ] No `<!-- AGENT-Q: -->` comments left in the design body
- [ ] At least one round of `#status/review` with another agent or human comment
