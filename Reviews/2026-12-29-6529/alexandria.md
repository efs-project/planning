# Alexandria and OpenTimestamps: three dates, three different claims

[6529 dossier](README.md) · 29 December 2026 · Public sources, two independent read-only spot checks. No new time, storage or signature standard.

**The useful question isn't “which chain won?” It is “which evidence can the next librarian carry forward?”** A complete timestamp proof for an exact file can be tiny compared with a film. Preserving the proof is still different from preserving the film.

## What prompted the comparison

X's public embeds showed the start of [punk6529's Dec 28 post](https://x.com/punk6529/status/2137694131027915070) about Tito Jankowski's [Alexandria card](https://6529.io/the-memes/593) and [Riccardo Casatta's Dec 29 post](https://x.com/RCasatta/status/2137797721125724285) pointing to the 2017 Internet Archive effort. Not a full thread read; no inference of a technical disagreement, collaboration or reply order beyond the dated posts. [Tito on HN](https://news.ycombinator.com/item?id=50998967) points to [his project notes](https://alexandria-progress.netlify.app/), which acknowledge the earlier work and already describe using OpenTimestamps.

| Look at | What actually gets a date | Important limitation |
|---|---|---|
| [Peter Todd, 2017](https://petertodd.org/2017/carbon-dating-the-internet-archive-with-opentimestamps) | The team aggregated roughly 750 million file fingerprints obtained through the Internet Archive's public metadata, using a Bitcoin transaction for a batch. It didn't have to re-read every file. Todd credits Casatta and others with the interface. | Not an official Internet Archive program, not every Wayback capture. Todd reports missed directories in the initial build and gaps in the discovery metadata. Inclusion of a known item is not a completeness proof. |
| [The Alexandria browser checker](https://alexandria-check.netlify.app/index.md) | A separate lookup over 129,725,395 SHA-1 entries from a census labeled April 2016, using ranges of sorted lists posted to Arweave in December 2026. It distinguishes the archive's reported digest from checking the whole file. | **The date of the source census is not the date of its later anchor.** Don't show “proved in 2016” based on a 2026 publication. |
| [Alexandria progress and list receipts](https://alexandria-progress.netlify.app/) | New SHA-256 lists of files read, retaining identifiers where available. The project distinguishes reading, checking a list, dating and making it public. It describes Bitcoin via OpenTimestamps, Arweave and a possible Ethereum path. | Not every announced collection is through all four stages. This is independent of the 6529 Museum's Ethereum registry. A token mint doesn't by itself timestamp arbitrary files mentioned in its description. |

Bitcoin cross-check: [public transaction data](https://mempool.space/api/tx/8465d34ede9e3387cfd7aacae880cfc86a5bdc603d8822e3b0e7c1369f8acfa8) for the timestamp transaction named by Todd returned confirmed in block 465,751 (10 May 2017). This does not verify membership for any one file.


## Check a real list, not a slogan

I followed [Alexandria's worked example](https://alexandria-progress.netlify.app/) but didn't run its downloaded script. This was a public, read-only comparison with an independent local use of the [OpenTimestamps library](https://pypi.org/project/opentimestamps/0.5.0/). Results on 29 December:

1. Fetch the [Project Gutenberg list](https://ardrive.net/lRjS5W2E-yG89qFoDJn5N_-1K5dOPkqK83kVqlf8GSo) and [detached receipt](https://alexandria-progress.netlify.app/receipts/alexandria-project-gutenberg-2026-11-09.receipt.txt). Scope in the list: plaintext books in `txt-files.tar.zip`, not every format of every book. Counted 78,240 rows starting with 64 lower-case hex characters and whitespace, matching the listed count. This is a count, not validation of all rows.
2. SHA-256 of the 19,386,889 original bytes matched `List-File-SHA-256`: `9763d02cccb03067cc3f1ac8fe17655c2b0e45b476923cca20774e1e57f9d227`. Don't reformat, sort or normalize the file first. The receipt's `Ethereum-Proof` said `none`.
3. Decode `Bitcoin-Proof` from base64, deserialize with `DetachedTimestampFile` from opentimestamps 0.5.0. The operation was SHA-256 and the starting digest matched both values above. Enumerating `timestamp.all_attestations()` gave Bitcoin block header attestations for 980110, 980111 and 980118. Checked **the earliest**. Its computed Merkle root in explorer byte order was `8ea30ebbc8aed9fffe7a426818a216695812c917d9a410ac4d7fa8d38e7ee51f`.
4. Matched that root and height to the header reported by [mempool.space](https://mempool.space/api/block/00000000000000000000f0fa75254333efdfe053d40b13e6ebfd148c1b942180) and [Blockstream](https://blockstream.info/api/block/00000000000000000000f0fa75254333efdfe053d40b13e6ebfd148c1b942180). Block time: **14 December 2026, 09:07:40 UTC**. Two explorer reads, not local Bitcoin chain validation. A stronger repeat uses an independently synced node.

**What a reader can say:** this exact list matches evidence committed by that block, subject to the chain observation above. The block time is approximate. The date in the receipt filename isn't the proof date. We didn't verify the list's separate root, Arweave posting, publisher signature, individual books, or who made them. The evidence cannot certify human authorship, establish first publication, distinguish an original from a copy or recover a single missing page. Even a false catalogue can have a genuine timestamp.

## A useful job for EFS

Use the [existing existence research](../2026-07-02-substrate-corpus/research-consensus-existence-anchoring.md). The test is not another timestamp service. It is whether a reader can recover and explain the evidence, including other people's corrections, long after the hosting site or index changes.

- **Show three dates separately.** “The archive says …” (source date and who says so); “This exact list was committed by …” (independent evidence); “This copy matched when checked …” (a particular reader's observation). A signature and a stated role are separate again. Prefer “not checked” to a generic green check.
- **Preserve the original receipt.** Carry the native list, proof, algorithm, exact reference, record identifier, any relevant inclusion path and checking instructions as companion data. A timestamp of a list does not automatically apply to a file someone later associates with it. Check that row against the exact local copy and the dated list. Keep a pending submission distinct from a completed attestation. [Upgrade pending proofs](https://github.com/opentimestamps/opentimestamps-client) while the calendar can still supply the missing path. Preserve completed proof bytes and a way to check the chain.
- **Test the replacement case.** Same source identifier, new bytes. Keep both observations and show which matches the old list. Reject a changed list paired with the old receipt. A missing row may mean “not covered,” not “didn't exist.” Do not infer continuous availability between observations.
- **Test discovery separately.** Ten years later a volunteer finds a translation, attaches evidence and offers a permitted mirror. Start from the file alone without a list of contributors. Can another reader find both the dated list and the new contribution without the original website? Compare against a local folder with the same list and proof. Feed failures into [the existing discovery test](../2026-12-29-file-metadata.md#ten-years-later-start-with-just-the-cut) and [the museum exercise](receipt.md#the-smallest-bridge-worth-testing). No reason yet to add a Core field or pay for a separate transaction per book.
- **Offer help only after a useful result.** The project explicitly wants more homes for the lists. A small receipt reader and a restore report for one permitted list are better opening gifts than asking Alexandria to switch chains. Check current needs, rights and keeper commitment before any public copy. No partnership, outreach, hosting or publication of their data authorized by this review.

**A timestamp can tell you the catalogue was there. A library needs someone who can still hand you the book.**

## Lost Landscapes: can a stranger save the evidence?

**Local trial requested 29 December 2026 · [client #294](https://github.com/efs-project/client-v2/issues/294) owns status, tested revisions and results.** Architect coordinates with Engineering Lead and Files. One person records a reference. Another keeps the bytes. A third opens the *original* link after the first source disappears. Can the third person recover the evidence without knowing who kept it?

[Alexandria asks for additional homes for lists and receipts](https://alexandria-progress.netlify.app/). [Lost Landscapes](https://lost-landscapes-test.netlify.app/) is a better first exercise than Gutenberg: a small, current-format inventory of 1,104 distinct files across 12 films and a detached receipt. No need to copy the films. This does **not** rescue the reported 272 GB of source material or demonstrate long-term custody.

### Exact inputs checked on 29 December

| Object | Bytes | SHA-256 of the entire unmodified file |
|---|---:|---|
| [List](https://ardrive.net/B48326QQj2zTLFfsCmG5jhTRIiiMHM0Wj39RDXbROYo) | 117,094 | `b7a7a731321c9b3406e26d24f470353d89371593bea23d9f360dbf276c64c575` |
| [Use this receipt](https://ardrive.net/0nkggBAY9hTwgUka0cEx2NCQGK5YYaph1cCax5KY8QY) (worked example, separate post and bundle) | 6,865 | `4d4ee891227b7ddfa4a8037edb609ddad69d34654359558b3f6bebac352adf33` |
| [Comparison receipt](https://ardrive.net/4bXZYPBqHZn_Vr7IHgM_QckoQlM4yTNE9jH64dZvyxo) (combined field) | 6,848 | `d39e1244d7522e30e04dce31109e22cccf9c44ccfa7ded63a11d41d577b12e67` |

The Arweave list matched the [example download](https://lost-landscapes-test.netlify.app/lost-landscapes-2026-12-18.txt). Both receipts name the same list digest and root and contain identical signature and Bitcoin proof fields. The combined `Arweave-Proof` carries the same IDs as `Arweave-Post` and `Arweave-Bundle`. The [checker we read](https://alexandria-progress.netlify.app/check.py) looks for the separate fields. Retain original bytes; don't silently rewrite one receipt into the other or infer missing storage from an unrecognized field.

The list digest matched the input to the shared OpenTimestamps proof. Its path to Bitcoin block 981,022 matched the [Merkle root reported for that block](https://mempool.space/api/block/000000000000000000010ebf66037341a08da8e8e6b4d7a7f0e7cc8ef299d3f1) (21 December 2026). That's a separate read-only check using the library above, not an EFS restore, a signature audit, independent chain validation or a check of each film. A later EFS reference must not replace the earlier evidence.

### What would make a useful demonstration?

1. **Before:** on a disposable local chain, test publisher A records the two exact external files via their Arweave IDs. Capture exact EFS revision links. A is a test publisher, not Alexandria. Keep the original links unchanged. [Existing link behaviour](https://github.com/efs-project/client-v2/blob/3b7b04e4a36d5009d8eb8fe7a6f20ff41d48886e/apps/web/src/apps/files/link-model.ts#L1-L14).
2. **Handoff:** unrelated B holds an isolated IPFS copy and adds locations for the same bytes, without changing A's records. [Other locations](https://github.com/efs-project/client-v2/blob/3b7b04e4a36d5009d8eb8fe7a6f20ff41d48886e/docs/design/reads.md#L86-L89) is why this is worth trying now. The [existing test](https://github.com/efs-project/client-v2/blob/3b7b04e4a36d5009d8eb8fe7a6f20ff41d48886e/tests/e2e/locations.spec.ts#L1-L7) checks listing; we need retrieval.
3. **Show the difference:** deny the originating and fallback public sources in the test. A fresh guest C, without a wallet, saved Lens for B, warm cache or manually supplied mirror address, follows the same two EFS links. Identify the actual source and compare both complete downloads with the fingerprints above. Confirm the receipt names that list. Record extra steps, partial discovery or mismatches as observed. A fixture server is not an independent IPFS keeper.
4. **Make it fail honestly:** change a byte in a test copy, then remove the last reachable copy. Repeat cold each time. Don't accept wrong bytes or confuse a retained fingerprint with a recoverable file. Save a brief, reproducible before/after and first blocker on #294; a short local recording is useful if the path works.

No shared release changes, public pins, externally visible writes of the test data, spend, real credentials or outreach. No partnership implied. This is an early rehearsal of the [spring handoff](../../EFS-v2-roadmap.md#next-using-the-same-work), not a January gate. Leave [preservation funding #282](https://github.com/efs-project/client-v2/issues/282) design-only.

### Dec 29 PM check: distinguish discovery from delivery

For [#294](https://github.com/efs-project/client-v2/issues/294), hold the links, guest and keeper constant. Compare a keeper outside the reader's configured gateways, a gateway added manually, and an already configured gateway that can retrieve the copy. Record the first successful step for **each** file. A substitute gateway tests the client, not public availability. Keep the original links-only test scored separately.

Can a reader tell “another location is recorded but I couldn't reach it” from “no other location was found” and “the bytes didn't match”? Don't imply that an unreachable copy is gone, or send the reader to an untrusted server automatically. Look for the reproducible result on the issue before treating the exercise as complete.

**Jan 1 · Next comparison, not another result.** [Try the original links again](../2027-01-01-iroh/trial.md#one-experiment-three-scorecards) with independent mirrors, a peer behind a home router and the same keeper gone. Report manual tickets, gateway setup and local imports as assisted rescue, not a links-only pass.

### Can a browser read just one entry?

**Dec 29, 2026 · transport check only.** [A reader on HN](https://news.ycombinator.com/item?id=51111497) suggests replacing a query backend with static data and local queries. [DuckDB-Wasm](https://duckdb.org/docs/2.0/clients/wasm/data_ingestion) can read Parquet in a browser; [DuckDB documents selective reads](https://duckdb.org/docs/lts/core_extensions/httpfs/https). [PMTiles](https://docs.protomaps.com/pmtiles/) applies the idea to read-only maps. The original host can stop running the database, but somebody must still supply the bytes.

I checked the **original list**, not the receipt, a film, a converted index or the EFS client. Its complete SHA-256 matched the [reference above](#exact-inputs-checked-on-29-december). This edition has a 70-byte prefix and 1,104 sorted, distinct 106-byte rows including LF. Row 553 starts at 70 + 552 × 106 = 58,582. Offsets describe one encoding, never a durable row identity.

- Request `Range: bytes=58582-58687` from the [example host](https://lost-landscapes-test.netlify.app/lost-landscapes-2026-12-18.txt) and [ArDrive](https://ardrive.net/B48326QQj2zTLFfsCmG5jhTRIiiMHM0Wj39RDXbROYo), following redirects. Both returned HTTP 206 and the same 106 bytes as the local slice. My initial, misaligned request makes a useful negative control: 58570–58675 also returned 206 and 106 bytes but crossed two records.
- Repeat from an empty localhost page in Chromium 153 with ordinary [cross-origin fetch](https://fetch.spec.whatwg.org/#http-cors-protocol), no credentials or referrer. The example host lacked `Access-Control-Allow-Origin`; the browser blocked access. ArDrive exposed the expected range and the bytes matched. This is one observation from that origin, not a permanent property of either provider. It does not test the client's redirect policy.
- The comparison depended on a checked **whole list**. A fresh reader with only its digest cannot authenticate a row from HTTP headers. Prefer the small complete list here. For larger data compare verified shards or [authenticated range reads, SDK #73](https://github.com/efs-project/sdk-v2/issues/73). Don't give a viewer arbitrary network access to work around a failed fetch.

**Spring catalog exercise:** keep the unmodified list and evidence; rebuild a disposable search index from it. Lose the server, then the index. Can two readers find the same entry, distinguish a missing shard from a negative result, and check a citation using an authorized copy? A ranged lookup can reveal what someone is looking for; include an offline option. No format change or extra acceptance gate for #294.

### After the first proof

- **Possible Alexandria View:** let a visitor pick a file locally, without uploading it. Show whether its exact fingerprint occurs on this particular list, its source and date evidence, with raw list and receipt available. Distinguish “not on this list” from “not authentic” and “list not checked.” No checker build in #294.
- **New scans under one identifier:** preserve both observations. An archive could separately attest that a new scan supersedes an older one. A volunteer can report what they saw, not speak for the archive. Neither claim edits the original list. Can a future reader starting with one version discover the other? See [late additions](../2026-12-29-file-metadata.md#ten-years-later-start-with-just-the-cut). Separate this from finding another location for identical bytes.
- **If useful:** test the larger Gutenberg pair, attributed metadata, independent keeper support and requests to rescue missing material. A working local restore is a reason to compare notes, not permission to promise hosting or contact anyone.

## Shazam for files

**Jan 1, 2027 · Research for Files, upload and Media Library.** Start with a file, not the name of the archive. What can a stranger discover that someone else learned about these bytes yesterday? James wants recognition in the ordinary workflow, including when a phone has only a link. These are comparisons, not a selected implementation or January gate.

### One match, two histories

Rename the [Detroit thumbnail](https://github.com/6529-Collections/alexandria#try-titos-example) to `photo.jpg`. Its reported SHA-256 starts `009dfb59`; the pair is on line 8 of the checked Lost Landscapes list. Start with the complete local list, no upload, remote fingerprint query or wallet. Show the exact row, the list receipt (December 2026) and the separate [earlier SHA-1 evidence](https://github.com/6529-Collections/alexandria#check-the-same-frame-in-2017) (May 2017). Don't date the film, assert authorship, or backdate the stronger digest. The two-column list alone doesn't tell you the film. Show a separately sourced identification, or say what's missing. A one-byte edit must stop the exact match.

Then try a harder case. Rechecking [Coronet](https://github.com/6529-Collections/alexandria/blob/08bf1dac0caef460e955b46b97fd8731e6af4ab5/evidence/lists/coronet.tsv#L444) and [Commercials](https://github.com/6529-Collections/alexandria/blob/08bf1dac0caef460e955b46b97fd8731e6af4ab5/evidence/lists/commercials.tsv#L308) at that revision, I counted **9,975 rows and 9,972 distinct pairs**. Count tab-separated rows with 64 and 40 hex characters and group by both columns across lists. Three pairs occur in both, including `121f1149ca8c0…`. Lists only; no film bytes inspected. Show one fingerprint with both memberships, dates and credits, not one winning filename. Keep each publication, rights claim and use separate. Identical bytes don't imply the same work or permission.

**What EFS would add:** after the original list is sealed, a second cataloguer attaches a correction. A reader starting with the fingerprint alone finds both accounts and can inspect who said what, even when they disagree. Compare with a local search of the signed lists alone. Test a missing catalog, a stale index and a late correction by an unfamiliar publisher. Say “not found in these two lists” only after checking both. See [discovery from one item](../2026-12-29-file-metadata.md#ten-years-later-start-with-just-the-cut) and [contracts #31](https://github.com/efs-project/contracts-v2/issues/31). Finding an EFS Record's incoming references doesn't itself solve finding all Records from a raw digest. Measure a rebuildable reverse index first; no mandatory global registry assumed.

### Who already does this?

- [Shoko + AniDB](https://docs.shokoanime.com/shoko-server/concepts/how-files-are-imported) recognizes renamed video releases by ED2K and size. [Modrinth](https://docs.modrinth.com/api/operations/versionfromhash/) resolves a mod file to a version. Borrow the recognition step during import, including an honest unknown result.
- [Software Heritage](https://archive.softwareheritage.org/api/1/content/doc/) looks up archived source contents by several digest schemes. [MediaWiki](https://www.mediawiki.org/wiki/API:Allimages/en) can filter uploads by SHA-1. [CIRCL](https://www.circl.lu/services/hashlookup/) aggregates known-file catalogs. Each answers for its own coverage. Keep the algorithm and what was hashed, not an unqualified hex string.
- [AcoustID](https://acoustid.org/chromaprint) fingerprints decoded audio. That's a different question: a re-encode might be the same recording but is not the same byte sequence. Keep similarity, edition relationships and exact checks separate.

### A 10 GB file on a phone

Compare three choices: require a whole download (costly and sometimes impossible), accept a provider's answer as final (misleading), or **recognize what we can now and keep the evidence for each step**. The last fits the [existing large content principle](../../Designs/efsv2/system-constitution.md#files-bytes-and-large-content). A reference can precede an exact File.

| What I have | Useful now | What still needs checking |
|---|---|---|
| A local file, or bytes already passing through upload | Feed ordered chunks from [File.stream](https://developer.mozilla.org/en-US/docs/Web/API/Blob/stream) to one [incremental SHA-256](https://github.com/paulmillr/noble-hashes) in a worker. Bound queued data, show progress, cancel cleanly. Reuse the pass, not a second read just for identification. | Still reads every byte. Finish only at exact EOF and check size. Retry, reordering or a changed source must not mix two reads. Don't replace independent retrieval checks with an upload checksum. |
| An EFS revision | Search selected catalogs using its declared digest and length without fetching the body. Attribute the claim and preserve the revision. | Separate “catalog match for declared hash” from checking the bytes here. |
| An IPFS link | Save CID plus path. Search that reference; optionally resolve [path metadata](https://specs.ipfs.tech/http-gateways/trustless-gateway/) with consent. | [CID normally identifies a block or tree](https://docs.ipfs.tech/concepts/content-addressing/#cids-are-not-file-hashes), not the flat file digest. Different layouts can carry identical bytes. A single raw block with the matching hash scheme is a special case. |
| A magnet or torrent | Keep infohash scheme and value. After [metadata](https://www.bittorrent.org/beps/bep_0009.html) identify the exact member; a nonempty [v2 file](https://www.bittorrent.org/beps/bep_0052.html) can match by pieces root and length across bundles. | An infohash identifies the torrent's info dictionary, not a member. [V1 pieces](https://www.bittorrent.org/beps/bep_0003.html) may span files. Don't relabel a v2 tree root as a flat SHA-256. |

**The community shortcut:** a keeper already holding the file checks the named reference and the raw bytes in the same job, then shares a dated, attributed mapping to whole-file SHA-256 and length. A second keeper can corroborate or dispute it. [Metalink](https://www.rfc-editor.org/rfc/rfc5854.html) is a precedent for describing hashes and multiple retrieval options together. Nobody needs to republish the film or change the original list. That evidence saves others a speculative download; it never means “your copy verified”. A checked excerpt authenticates only its covered bytes against the named commitment.

**Privacy:** separate local identification, querying an outside catalog, contacting a gateway or swarm, and publishing a mapping. A digest or range query can reveal interest. Don't send private filenames, credentials, tracker tokens, plaintext digests or membership without informed choice. Offer local catalog packs; never auto-publish a match.

### Where this fits today

- **Files / Link / Upload:** [Link](https://github.com/efs-project/client-v2/blob/3b7b04e4/apps/web/src/apps/files/link-model.ts#L14-L30) caps local fingerprinting at 1 GiB. [The picker](https://github.com/efs-project/client-v2/blob/3b7b04e4/apps/web/src/apps/files/folder-save.ts#L1945-L1955) reads a whole buffer; [Web Crypto digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) isn't incremental. Compare opt-in Identify here and on existing Files, before asking for a wallet. No limit increase as a substitute for streaming. Compare with [upload #282](https://github.com/efs-project/client-v2/issues/282).
- **SDK:** [ExternalContent](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/files/plan.ts#L26-L43) requires length and SHA-256; skipping retrieval doesn't fill them in. Keep a link-only lead separate rather than minting a fake digest or promising torrent support. [Verified external reads](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/files/stream.ts#L1-L14) buffer first. [Opt-in streaming](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/files/unverified.ts#L1-L15) checks at the end. [#97](https://github.com/efs-project/sdk-v2/issues/97) / [draft #101](https://github.com/efs-project/sdk-v2/pull/101) address staged verification of a *known* file, not recognition, and [#73](https://github.com/efs-project/sdk-v2/issues/73) addresses authenticated ranges. Reuse existing work, test interrupted and conflicting claims.
- **Next comparison:** no wallet, no network on local identify; no payload fetch on paste. Let a stranger start from either the file or one known reference and find the late correction. Keep [#294](https://github.com/efs-project/client-v2/issues/294) about recovery, not recognition. No new issue, assignment, protocol or implementation decision here.
