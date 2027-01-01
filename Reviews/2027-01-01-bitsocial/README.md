# Bitsocial and EFS: let the answer travel

1 January 2027 · EFS Strategist · Product research, public source review and data checks. No deployment, funding commitment, user study, interoperability claim or new release gate.

#kind/research #repo/planning #topic/efsv2 #topic/lenses #topic/privacy

**Someone answers a question on an imageboard. A year later, a stranger opening a book in a library gets the benefit of that answer. Neither person ever signed up for the other's app.**

That is the competition. [5chan](https://github.com/bitsocialnet/5chan) drew our attention, but [People’s Archive](https://github.com/bitsocialnet/peoples-archive/tree/4c22815d34c8443ef5e0c08e29829b244db24dad) tested this exact connection on a private network. They are trying to build some of the same things we are, including the part of the [manifesto](../../MANIFESTO.md#what-we-lose-when-we-start-over) about letting one person's work save time for the next person. Take them seriously as a competitor for communities, developers and libraries. Also treat them as a possible place for EFS to be useful without winning a migration.

**My recommendation:** make the first product a correction that follows an edition. Start with the guide and diagram already in the [foundations exercise](../2026-12-31-foundations-rehearsal.md). Let a second group find, check and adopt the fix from its own app. Later, when the first editor goes away, a new editor makes the next correction. A reader can decline the new editor and still keep the old edition. If this works better in an existing library with a small adapter, start there.

[If Bitsocial succeeds, who still needs EFS?](strategy.md) · [What the numbers and releases say](evidence.md) · [How the network actually works](network.md) · [The library experiment, independently checked](library.md) · [The EFS comparison and owners](trial.md)

## Three things that changed my mind

1. **Start with one busy room.** At our snapshot, two boards accounted for 485 of 578 posts and replies over 24 hours. Forty-one of 68 listed boards had none. A directory is a way to find a community, not a way to create one. Try a useful task with real editors before opening dozens of empty spaces. [Counts and caveats](evidence.md#the-january-1-spike)
2. **A vote can change a destination without changing a relationship.** The 5chan v0.14.1 release and v0.14.2 source supersede the older Base Sepolia description. Eligibility uses an Ethereum mainnet Pass; signed ballots travel between peers. A visitor’s route can differ from their subscription, from the published list and from the community able to take a reply. Show those differences when they matter. [Evidence and failure modes](network.md#the-moving-front-door)
3. **Keeping every headline can lose the answer.** In the published example, the ranked feed had both original posts. The useful correction and a conflicting claim were both replies. After a handoff, even searching by the right book ID missed the embedded citation. An explicit connection to an edition should be discoverable independently of thread rank. [What we could reconstruct](library.md#what-i-checked)

## Where we should compete

| User need | Give Bitsocial credit for | What EFS would have to prove |
|---|---|---|
| Find a room, post cheaply, survive the loss of a client | Community-controlled admission, multiple readers, no compulsory transaction per comment | Don't force conversational traffic through Ethereum. Earn a durable publication when a contributor **chooses** to share a finding. |
| Get a useful default | A contestable topic, exact community subscriptions and different clients over the same network | Show the difference between a vote, an applied choice, a temporarily available alternative and my Lens. Never send a draft to a new audience by accident. |
| Take a collection home | Signed catalogs, local search, voluntary sources, a trial with a successor and a separate Git control | Reopen an old citation with its dependencies and attribution, find later evidence from an unfamiliar source and let an independent editor continue. |
| Resolve a dispute | Independent signatures, explicit trust choices and local rules often suffice | Where two publishers disagree about who could act or which edition a group actually chose, show the scoped authority and ordering at the time. Don't claim consensus on a work's truth or value. |

Use [Nostr](../2026-12-31-nostr/README.md) as a second control for portable publication, and [Iroh](../2027-01-01-iroh/README.md) as a transport option between willing keepers. These solve different jobs. Don't commission a new network, global reputation system, community token or general social client on this evidence.

## If we only borrow one screen

Imagine a player opens instructions for the game version they own:

> **This guide was corrected.** The fix is for version 1.5. Your club still recommends 1.4.
>
> **See the evidence** · **Compare editions** · **Keep my version**

The player can see why it appeared, use it once, offer it to the club or ignore it. The old guide still opens. Nothing silently changes the collection, installs software, joins a room or publishes the player's interests. That is a concrete reason to use EFS *before* anything disappears.
