# Five months later, do the citations still work?

[Overview](README.md) · 31 December 2026 · Public read-only observations, not a network census.

**409 of 411 July event IDs returned. For each miss the same author and topic yielded a different signed event.** Only those two misses got follow-up coordinate queries. A reader looking for the page might be satisfied; a historian verifying a citation should not be.

## Reopening a July shelf

In July the [Wikifreedia review](../2026-07-29-wikifreedia-plural-knowledge-and-efs.md) saved a [content-free list of 411 event IDs](https://github.com/efs-project/planning/blob/3ea7bced6dc4084ed3b81f156112c885b719466b/Reviews/2026-07-29-wikifreedia-corpus/relay-event-manifest.jsonl) with author keys, topic identifiers and times. That was enough to **ask again**, not to recreate a single article. July's [collection notes](../2026-07-29-wikifreedia-corpus/live-observations.md#relay-event-corpus-observation) checked shapes and uniqueness, not signatures. This time we checked the returned public events themselves.

| Public read, UTC | Observation | What it establishes |
|---|---|---|
| 08:25:08 · relay.wikifreedia.xyz | Nine batches of up to 50 exact IDs; 409 distinct matches. | One specialized service returned almost the whole shelf. |
| 08:25:42, 08:26:39 and 08:33:03 · same service | Eleven batches of up to 40, then each missing ID separately and each corresponding author/topic separately. Same 409 original IDs on each pass. Neither missing ID returned individually. Each coordinate supplied one different, later-dated signed event. | Looking up the name can hide a gap. Both different IDs were outside July's set. No cause inferred. |
| 08:25:19 · relay.damus.io | Same 50-ID batches as the first read. Nine ends of stored results, zero matches. | Not every relay is a mirror. We don't know whether it ever held these records. |
| 08:25:18–44 · nos.lol and relay.nostr.band | Stopped at an authentication challenge on the former; connection error on the latter. | Unknown, not zero. An offered challenge need not imply that all reads require login. |

One alternate was dated March 18, 2024 versus February 23, 2024 for the old event. Both predate the July 2026 observation! The other pair was July 6 and August 29, 2026. These are **author-supplied dates**, not when the relay saw a record. We do not know when either alternate arrived, whether a page body changed or why the older IDs weren't served. We did not check for every possible backup, attached image, surviving client or deletion request. Two reads of a name are not a timeline of publication.

For independent comparison, [July manifest](https://github.com/efs-project/planning/blob/3ea7bced6dc4084ed3b81f156112c885b719466b/Reviews/2026-07-29-wikifreedia-corpus/relay-event-manifest.jsonl) lines **130** and **371** respectively. The final repeat returned alternate event IDs `e3f6f090f7612632e00dde8dda9ee3b608e4a2103d20adffb483b498f8e86e55` and `428e6285e95eb3e61eb38399866407db230d20030931d900926df32818b0a9fd`.

[Basic relay rules](https://github.com/nostr-protocol/nips/blob/8b67ed190132be48668d8d0e04384e25f842435c/01.md) allow older addressable editions to be discarded. [Wiki](https://github.com/nostr-protocol/nips/blob/8b67ed190132be48668d8d0e04384e25f842435c/54.md) deliberately favors topic navigation. Neither is broken because a historical request went unanswered. **EFS should not fall back from “this edition” to “today’s page” without telling the reader.** For our own offchain data, finding the record but losing a file is still a failed recovery.

## A stronger competitor: a frozen website

At 08:26:40 UTC, asked `wss://relay.nsite.lol` for 24 records per [NIP-5A](https://github.com/nostr-protocol/nips/blob/8b67ed190132be48668d8d0e04384e25f842435c/5A.md) kind, through 08:00:00 UTC. This specialized relay was chosen to see whether the formats were in use, not to measure market share.

| Kind | Signed events checked | Distinct publishing keys within row | Path tags | Matching aggregate / present |
|---|---:|---:|---:|---:|
| 5128 · historical snapshot | 24 | 10 | 1,684 | 24 / 24 |
| 35128 · named site | 24 | 7 | 7,430 | 4 / 4 |
| 15128 · root site | 24 | 24 | 252 | 3 / 3 |

**History is more than a proposal.** All 24 sampled snapshots contained the required aggregate matching the path table. The aggregate is optional on the other two kinds; 41 omissions aren't 41 failures. No original-site `A` tags observed in this sample. That says nothing about usage elsewhere. Two earlier broad site reads at Damus gave connection errors; an exploratory uncapped-by-date nsite read is excluded. No site was launched, no blobs downloaded and no link between a snapshot and its parent verified. A correct aggregate is not a backup, a rights grant, or proof of who adopted it.

## How to repeat or challenge this

1. Use an ordinary unsigned WebSocket subscription, no login. Sort the July IDs lexicographically. Send one [REQ](https://github.com/nostr-protocol/nips/blob/8b67ed190132be48668d8d0e04384e25f842435c/01.md) per batch with `kinds:[30818]` and `ids:batch`. Close each subscription on EOSE. Stop on AUTH or failure. Where missing, retry with only `ids:[id]`, then `authors:[author], kinds:[30818], "#d":[topic], limit:5`. Compare exact IDs and the first d tag; never substitute a different ID into the recovered set.
2. For sites, request one kind at a time, `limit:24`, `until:1798704000` (2026-12-31 08:00:00 UTC). The relay's result order/retention can change. Deduplicate by event ID within each pass.
3. For every counted returned event, recompute the [NIP-01](https://github.com/nostr-protocol/nips/blob/8b67ed190132be48668d8d0e04384e25f842435c/01.md) ID from the UTF-8 JSON array of zero, key, timestamp, kind, tags and body, then check the signature with the existing Schnorr verifier in [@noble/curves 1.9.1](https://www.npmjs.com/package/@noble/curves/v/1.9.1) under Node 26.12.1. No invalid signature or ID encountered in these samples. A valid signature authenticates a key, not a human, time, legal right or authority to speak for a club.
4. For each site, format each path tag as file hash, one space, path, LF. Sort these strings as in NIP-5A's JS example, concatenate and SHA-256 the UTF-8 bytes. Compare to the single aggregate x tag if present. This checks the supplied paths, not the underlying bytes or full spec conformance.
5. Set fingerprints below are SHA-256 of lexically sorted unique lowercase event IDs separated by LF, **no final LF**. They permit comparison, not reconstruction. We kept no new article text, raw relay corpus, or member list in planning.

```text
July input      411  36a24d3299ce033853186414fa5dbdea6ebd5aa9c0a2d35acc87305e8d593cb3
Exact recovered 409  81e5c007ba540d0e0717869f317add7f11e260836d98ebba8a1956ef170fe306
With alternates 411  87d5de28bf714eb032da053b9cbca7999b4fd986abac669a261c1d5378a57c1e
Site sample      72  e4095f7a8e1dbd4a5647cac15e507d630d0240eaf77a11f61d2b2a76e6a1672e
```

No completeness hints in the reported Wiki or site reads. [NIP-67](https://github.com/nostr-protocol/nips/blob/8b67ed190132be48668d8d0e04384e25f842435c/67.md) is an optional advance: a relay can distinguish finished, more and additional access. Even a finished result concerns what that particular service can supply. [Next: test an actual recovery](trial.md).
