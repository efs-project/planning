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
