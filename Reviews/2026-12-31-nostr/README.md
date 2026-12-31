# Nostr is building our other future

31 December 2026 · EFS Strategist · Competitive review, not a roadmap change, a deployment or a partnership

#kind/review #status/done #repo/planning #topic/efsv2 #topic/clientv2

**Treat Nostr as a primary competitor for developers, communities and the Web OS. Also treat it as a possible way to reach those people without asking them to move.** Someone can publish software, a site, a Wiki article, a recommendation and a response without paying for a globally ordered transaction. Independent clients already have useful things to show. That's more threatening than a competing chain with a filesystem contract.

## The moment that changed my mind

We went back to 411 Wiki event IDs saved in July. On December 31 the same relay returned **409 exact signed records**. For each of the two misses it returned a different signed record under the same writer and topic. A reader looking up a page might be satisfied. A historian following a citation should not be.

It would be tempting to stop there and declare EFS the archive. We also checked **24 signed Nostr website snapshots**. All 24 had matching file-list hashes. Nostr has an answer to historical editions. We didn't retrieve the underlying files; making sure the bytes survive is work for both projects. [Methods, limits and repeatable checks](receipts.md).

> A library can have the right number of books and still be missing the edition you cited.

## Where I would place the bets

| A person asks… | Strongest existing answer to consider | What EFS must earn |
|---|---|---|
| Can I bring my friends and followers? | Nostr keys, relays, client choice and real communities | Don't ask for a migration before there's a useful artifact. Let a guest read and suggest a correction. |
| Can we run our club? | NIP-29, Concord, client filters and curated lists | An outgoing editor can lose power without losing credit. A reader can check the applied decision without inheriting the club's preferences. |
| Can anybody publish an app and let me pick the viewer? | Amethyst, Grimoire, napplets, Zapstore and nsites | Bring one exact piece of data to several tools. Carry the user's chosen handler and preserve the reviewed release. |
| Can my manual, site or repo survive the host? | Signed Git, ngit, Hashtree, Blossom and snapshot manifests | Recover both editions **and** the decision between them. Let another community continue the work. |
| Can I find the subtitle somebody added later? | External IDs, tagged comments, outbox routing and search | Bound the search honestly. Demonstrate starting from an unfamiliar item with no known author or app. [Still an open question](https://github.com/efs-project/contracts-v2/issues/31). |
| Why pay for a transaction at all? | A signed record often suffices; readers may accept a named editor. | Show the dispute that a shared, independently checkable order resolves. Don't charge every visitor to find out. |

**My product bet: the handoff.** A gaming club fixes a guide. A second club translates it. The lead leaves and returns with a competing edition. Can someone who never met the lead reconstruct the club's actual choice, recover the earlier source and make a correction the other club can find? A visible result would be a button labeled **Why this version?** with a short answer, a way to verify it, and a way to choose another. Start with our own receipt guide. This is a hypothesis; the integrated EFS path is not proven.

## Read by question

- [The field check](receipts.md) · What did the relays actually return? What did signatures prove?
- [The protocol and the politics](protocol.md) · What moves between apps? Who sets the rules? Which Nostr designs already handle disputed updates?
- [The products](products.md) · The Web OS, Wiki, app store, community feeds, file storage, Git, achievements and agents. Which parts are code and which are standards?
- [People and money](market.md) · Six reported problems, credible adoption measures, developer funding, service prices and a paid handoff idea.
- [The comparison to run](trial.md) · Give a Nostr team every advantage. Includes a reproduced NIP-73 URL mismatch, review owners, stop conditions and the watch list.

**Decision today:** use this comparison to sharpen existing reviews. No new Core type, permanent URI, signing scheme, live bridge, duplicate issue or January dependency. The [roadmap](../../EFS-v2-roadmap.md) already calls for a second reader and a spring handoff. Keep the public talk honest: [the group selection experiment](../2026-12-29-community-adoption.md#two-decisions-at-one-address) is local. Publishing an EFS record alone neither retains every attachment nor establishes community adoption.
