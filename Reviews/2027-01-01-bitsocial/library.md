# The correction hiding in a different book

[Overview](README.md) · [Turn it into an EFS trial](trial.md) · 1 January 2027

## What their team did

[People’s Archive](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/README.md#what-has-been-tested) is a prelaunch library. On December 26 its team [scripted a seminar question](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/research/cross-app.md#L13-L56) using four contributors on one Mac. Which *Frankenstein* should I open for Mary Shelley’s later introduction?

A Seedit post linked the [1818 edition](https://www.gutenberg.org/ebooks/41445). Another group posted a link to [1831](https://www.gutenberg.org/ebooks/42324). Someone using 5chan answered **in the 1818 thread** with the URL for 1831, the edition with the introduction. Later someone else supplied an incorrect date. A library reader, another discussion client and a separate indexer could use the contributions. The first post mentioned the other group. The test supplied transport peers; it did not conjure an unknown social network out of a hash.

The original groups were still available for the new contribution and initial indexing. After both disappeared, a retained index survived. A third group carried the correction forward with a purpose-built tool. Another reply reported a digest and locations in the text. They added evidence, not authority over either old group.

**Why it matters:** the parent thread, the work, the edition being recommended and the exact file someone checked are four different things. A perfectly preserved answer attached only to its parent can still be practically lost.

## What I checked

I read the upstream [four-record export](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/cross-app/example/indexer.json), [two-record continuation](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/cross-app/example/relay.json) and [edition rows](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/handoff/example/editions.jsonl) separately and compared the underlying JSON, rather than relying only on the write-up. No live query, signature verification, book download, independent host or end-user trial on our side. Results describe these saved responses, not all possible searches.

| Check on the retained data | Result |
|---|---|
| Select roots by missing `parentCid`; compare IDs with `hits.best` | Both roots, neither reply. Ranking behaved like a front page, not an evidence index. |
| Count structured links to Gutenberg 42324 | One. Scanning both `original.link` and `original.content` yields three distinct records: the root, the useful reply across the room boundary and the contradictory reply. |
| Look up `records[0].original.crosspost.cid` of the continuation in the earlier four | It is the prior correction. The nested `comment` matches its `original` object on JSON comparison. The wrapper is a new publication, not a fifth original opinion. |
| Look at the continuation's recorded `hits["q=42324"]` and `hits["url=42324"]` | Both empty. The citation survives **inside** the copied object. Checking the envelope alone misses it. |
| Read that nested URL and separately match the later reply text against `sha256` values from the catalog | Both point to the 1831 row. Following only the original parent reaches 1818. Withhold the 1831 row and the URL is still there but the digest no longer resolves in this catalog. |

This last join is a lead, not proof. An address or a digest in someone's message can be copied or mislabelled. Keep **cited by**, **verified against these bytes**, **chosen by this club** and **still available from** separate. A matching digest does not infer which edition a translation, introduction or correction applies to. See [Shazam for files](../2026-12-29-6529/alexandria.md#shazam-for-files).

## Three things worth borrowing

1. **Make rescue an ordinary menu item.** [Download a copy and Bring it back](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/indexers/README.md#L85-L106) move manifest, covers and catalog parts under another key without requiring the original site. Separate that from acquiring books. Their [1,394,226-entry inventory](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/catalogue/README.md) is a metadata list, not 1.39 million independently hosted books. Let an EFS reader see “list saved, 2 of 12 files available, one diagram missing” before a rescue is needed.
2. **Keep the dissent next to the evidence.** The team's [application code](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/talk/messages.ts#L61-L87) can associate a visible reply with the parent’s subject and one it names itself, within its [recognized formats](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/talk/about.ts) and traversal bounds. This is narrower than the experimental importer. A generic EFS client should keep a candidate match separate from a deliberate, attributable link. Don't mass-index people's private notes or silently publish a search for a sensitive title.
3. **Let people say no to a successor.** In their [handoff trial](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/research/handoff.md), a Mac and a fresh Linux guest could read a retained catalog and texts, refuse a successor and later choose an updated edition. One physical computer, explicit starting trust, reachable surviving copies. A signed Git alternative also worked with an explicit policy. Compare the cost and number of human decisions, not just which demo survives.

## What not to infer

The [project's own limits](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/README.md#what-is-missing) and [field study](https://github.com/bitsocialnet/peoples-archive/blob/4c22815d34c8443ef5e0c08e29829b244db24dad/research/field-study.md) matter. At the reviewed revision the communities were private trials, the available public files in their tests came from archive.org, and independent keepers and reader studies were outstanding. This is unusually valuable test material, not evidence of adoption. [5chan’s v0.14.2 migration](https://github.com/bitsocialnet/5chan/releases/tag/v0.14.2) also warns of descendants lost along with an invalid parent. A reader shouldn't need a surviving thread to understand a **separately published, authorized** finding. That is not permission to recover withdrawn conversations or republish somebody's messages.

If we want to contribute later, offer a tiny public-domain fixture with the missing nested citation, intentional contradiction and missing catalog row. Ask whether their existing reader can discover it without our index. No integration, contact or dependency assumed.
