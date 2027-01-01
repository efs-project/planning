# Does James have anything here?

31 December 2026 · @keymaster · Proposal for [Lens reads #72](https://github.com/efs-project/contracts-v2/issues/72) and [one chosen identity](../2026-12-31-chosen-byline/README.md) · [Results and reproduction](experiments.md)

**Give James one place in a Lens for the public identity he chose. Check his permission when he writes. When reading, use the exact counts EFS already keeps and walk the Lens in order. Leave any extra filter in disposable reader memory for now.**

The first-page test found the biggest saving in the order of the read. A small filter helped some workloads. The [second-page results](experiments.md#what-changed-in-a-read) explain why a reader still needs a fallback.

## From the phone to the guest

```text
phone  ── may post ──┐                   Lens in priority order
                     ├── James ──────►   [ me, James, museum ]
laptop ── may post ──┘                          │
                                                └── What belongs under Art?
agent  ── drafts for review

same phone ── a separate choice ──► Garden Club   (outside this Lens)
```

A Lens is the ordered list of **whose choices I want to use**. Posting a note and filing it under Art are different actions. The filing needs its own authority. A guest following a byline should still find the public note if nobody filed it, or if the guest's Lens hides it. A Lens says nothing about who can vote.

**One hundred keys.** In a disposable test, 100 simulated callers each tagged a different item through a single EFS account. All 100 items appeared under its one Principal, the ledger's identifier for the publisher. The first caller's personal count here was zero. When 100 independent authors acted directly, they had 100 separate histories. The pinned reader refused a 100-entry Lens because its call limit is 64. An index cannot manufacture a common author. These callers exercised routing and listing. They did not exercise real wallets or key rotation.

**Alice switches from A to B.** Start with Alice's ordinary address A as the public name. The design to test is an authorized change of controller to B, keeping the original publishing identity. A reader can then keep Alice in exactly the same Lens slot. Old A posts retain their credit. B's earlier personal filings stay outside. Require the enforcement path to accept B for that identity and to stop A where the transition took effect. For independent issuers, a reader needs proof of the chosen byline for each relevant issuance and a way to discover all those issuances. A later link or profile pin alone cannot establish that history. If A is lost without prior recovery authority, continuity cannot be promised. A connection on another chain needs its own evidence. [Owner direction](../../Designs/efsv2/owner-rulings.md#an-address-is-the-name-a-key-retirement-should-travel-identity-belongs-in-the-kel-design) · [Open identity questions](../../Designs/efsv2/freeze-register.md)

**If an address format changes**, keep the old source and identifier interpretable under their original rules. Test an explicit authorized transition to the new controller format. Never truncate a new identifier into an old address or treat matching text across sources as consent. Whether a future network can enforce that transition remains open.

## A walk down one Lens

Suppose I put my own choices first, then James's, then the museum's. Under Art, James includes a photograph. The museum also includes it.

| My action on the photograph | My total positions here, if this is the only one | My live inclusions | What I see under the policy that respects hides |
|---|---:|---:|---|
| I have never weighed in | 0 | 0 | James's choice |
| I hide it | 1 | 0 | No photograph |
| I release my choice | 1 | 0 | James's choice again |

That is the trap in a single “has data” bit. Hiding and releasing look alike in both counts. **Zero total** with complete evidence means this person has never weighed in here. A positive total only means to look closer. The Lens may instead use a policy that ignores hides. Reordering it can change the winner.

1. **Ask the precise question.** Within one trusted ledger snapshot, check the count for this author, purpose and place. The [writer](https://github.com/efs-project/contracts-v2/blob/92adebed/src/index/RealmIndex.sol#L517-L573) already records even the first hide. The [reader](https://github.com/efs-project/contracts-v2/blob/92adebed/src/readers/LensReader.sol#L387-L442) already checks the lists and their coverage. Skip repeated checks of proven empty authors only for this question. Still check those scopes for changes when resuming.
2. **Use priority once.** From the beginning, while coverage is complete, read each actual entry in Lens order. A show settles that exact item. A hide settles it if the policy honors hides. A release passes. Keep full identifiers of settled positions for this page. A temporary 256-bit word can say “maybe settled” and save some searches. Always compare full identifiers on a hit. This turns 64 choices by 64 people into 64 single-author head checks in the example, instead of asking about all 64 authors for every entry.
3. **On “load more,” preserve prior decisions.** An earlier hide may be on another page. The stateless ordered trial falls back to checking the eligible authors again. A different trial uses [the exact author count for this item](https://github.com/efs-project/contracts-v2/blob/92adebed/src/readers/TopicLookupReader.sol#L244-L302) to skip that work where only one author ever weighed in. One live inclusion is insufficient. If evidence is incomplete, retain all candidates and the underlying reader's uncertainty. If the basis changed, follow its restart rules.

A zero for Art alone says nothing about Art/Photography. An empty folder list for Bob still lets him choose the current revision of Alice's file. A TAG result cannot settle a child mark, folder entry, revision, prior publication, permission or the entire profile. Asking whether James has *anything below Art* needs matching subtree coverage. A filter for a known question cannot enumerate unknown children. [Earlier discussion](../2026-11-25-tag-discussion-round-3.md#L62) · [Files reader](https://github.com/efs-project/contracts-v2/blob/92adebed/src/readers/FilesPageReader.sol#L42-L73)

## If James saves many Lenses

For a **known** topic and a known set of 64 authors, try one local 64-bit word per topic. Each bit says an author has ever made a choice here, including a hide. If the authors in a saved Lens share no set bit with that topic, a complete snapshot lets us skip the whole view. If they overlap, apply its original priority order and check actual decisions. In a synthetic example with eight disjoint saved Lenses and one participating author per topic, we skipped seven out of eight views. With 32 authors per topic, we skipped none. All answers matched the full scan. New authors outside the dictionary need their own checks. This differs from the temporary bits used while reading one page. [The synthetic comparison](experiments.md#a-second-use-of-bits-for-many-saved-topics) shows when a Bloom filter trades less local storage for extra checks.

## What a person should see

- Show **“Post as James”** and **“Also file under Art”** as separate choices. Preview what becomes public, including a wallet link, and which actions an agent may take. A draft-only agent can prepare a post. Publishing, joining identities, changing control and granting a vote each require appropriate authority.
- **“Move control to B”** should show what stays, what stops, which devices and recovery routes survive, and where enforcement is pending. Ask for explicit confirmation of the handoff. Keep a separate persona a fresh choice. Separate bylines can still be correlated through public activity.
- **“No matches in this view”** requires complete coverage for the displayed question. Show **“Hidden by your choice”** only with evidence of that choice. An empty page with more to scan needs **“Keep looking”**. A missing source needs **“Still checking earlier entries”** and a way to retry. An agent gets the same distinctions and may not silently switch to a public Lens. A wallet-free guest should be able to inspect why the winning choice appeared.
- Keep private Lens order and any local summary on the user's side where feasible. Sending all the candidates to a remote reader, then sending only the survivors, can reveal interests and relationships even if the result is empty. [Privacy checks](../../Privacy/checks/README.md#L15-L24) · [Agent boundaries](../../Designs/web-client-os/privacy-and-agents.md#L593-L613)

## What to borrow

| Project | Practice worth copying | Test for EFS |
|---|---|---|
| [6529](../2026-12-29-6529/README.md) | A user can [look up one identity](https://6529.io/tools/api/reference/identities/get-identity-by-key) several ways. [Joining wallets](https://6529.io/safe-collecting) makes both sides sign. The [profile UI](https://github.com/6529-Collections/6529seize-frontend/blob/60a02fdc443e73ac96ca1ae54dbbea148131d887/ops/docs/profiles/feature-identity-on-6529-network.md#L252-L276) explains pending changes and cancellation. That UI also requires a wallet to sign its own departure. | Show the exact consequences before signing. Simulate losing the old signer. Test a preauthorized independent stop. Joining for display must never silently confer posting or voting authority. |
| [6529 Waves](https://github.com/6529-Collections/6529-client/blob/c1be805ff131b29e73d0a2c3f17312bcb30ab2ef/docs/waves.md#L30-L53) | A successful repair attempt can still leave a gap. The client also distinguishes the device grant, known revocations and membership in the conversation. | Check coverage after a retry. Remove the revocation source while keeping a valid grant. Which claims still hold? |
| [XMTP identity](https://xmtp.org/protocol/identity/) and [inboxes](https://xmtp.org/sdk/inboxes/) | Separate a lasting inbox, linked identifiers and installations. Moving an identifier does not carry conversations or retire old installations. | After moving the controller, check every grant that should stop. Preserve each historical byline without importing the new wallet's unrelated past. |
| [Farcaster IDs](https://docs.farcaster.xyz/reference/contracts/reference/id-registry) and [keys](https://docs.farcaster.xyz/reference/contracts/reference/key-registry) | Transferring an ID can leave its recovery address in place. Signing keys have a distinct lifecycle. | Put the surviving recovery route beside the new controller in the preview. Preserve the address-first path for an ordinary account. |
| [RocksDB](https://github.com/facebook/rocksdb/wiki/RocksDB-Bloom-Filter), [Git](https://git-scm.com/docs/commit-graph-format) and [Geth](https://github.com/ethereum/go-ethereum/blob/v1.16.7/eth/filters/filter.go#L328-L356) | Each optimization covers a specific unit, such as a file, a commit against its first parent, or a range of blocks. Geth [checks the logs](https://github.com/ethereum/go-ethereum/blob/v1.16.7/eth/filters/filter.go#L408-L421) behind candidate hits. | If remote reads dominate, try a local summary over a fully verified segment. Recheck positives. Read all uncovered ranges. Treat [EIP-7745](https://eips.ethereum.org/EIPS/eip-7745) as research, without assuming deployment or equivalent EFS semantics. |
| [Firefox CRLite](https://hacks.mozilla.org/2025/08/crlite-fast-private-and-comprehensive-certificate-revocation-checking-in-firefox/) and [the July Lens review](../2026-07-25-lens-pass-corpus/research.md#L210-L214) | A bounded population and trustworthy coverage make compressed local answers useful. | Try an exact bitmap with a verified local dictionary. Account for the dictionary, newly arriving authors and gaps. A source label and a few spot checks alone cannot prove completeness. |

These are design comparisons using published sources. We did not exercise those services. See the [wallet and KEL reading desk](../2026-12-31-chosen-byline/sources.md) for Ethereum account standards and implementation limits.

## What this changes for the freeze

Keep the public authorship fact and the evidence needed to resolve the chosen Principal stable across apps. Keep the ability to reconstruct exact scope entries, including hides and releases, and to check the basis and completeness of an ordered read. **No new permanent write, public key roster, wallet dependency or Bloom format is justified by these tests.** The same result can be computed in more than one way. Keep A1/A2 open.

- For [contracts #72](https://github.com/efs-project/contracts-v2/issues/72), compare the ordered first page against the best current baseline. Include second pages, shared items and incomplete coverage. Keep original ranks and invalidations. The [experiment](experiments.md) identifies where the cheaper paths stop helping.
- For [SDK topics #94](https://github.com/efs-project/sdk-v2/issues/94) and [directories #95](https://github.com/efs-project/sdk-v2/issues/95), test a local reader carrying exact prior decisions across consecutive verified pages. Drop its state, switch the Lens order, withhold one page or change a previously empty scope. Count requests, bytes and work to recover. Never trust a caller-supplied “seen” set.
- For [the address home #199](https://github.com/efs-project/client-v2/issues/199), have a guest and an agent each explain one omitted item and find its original publication. Separately prove the move from A to B and the delayed-write stop under [#33](https://github.com/efs-project/contracts-v2/issues/33) and [#29](https://github.com/efs-project/contracts-v2/issues/29). The listing trial does not settle that authority problem.

**Follow-up · [The empty page between people 64 and 65](boundary.md)** In both folders and tags, two histories returned identical listing pages and required opposite decisions about X. One earlier point lookup settled X under the policy that respects hides. The test also checks gaps, retry, eviction, priority changes and release.
