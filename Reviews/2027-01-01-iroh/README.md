# Iroh and EFS: can the next reader reach the copy?

1 January 2027 · Strategist · Browser and preservation research, not a protocol decision, implementation request or new January gate.

A film club saves an old catalog. The original site closes. A stranger opens the **same link** on a phone, with no wallet, extension, keeper address or prior relationship. The club has the right file on a computer in someone's house. **Can the stranger get it?** Now turn off that computer. Did the community make a second copy, or did we just give everyone a better way to reach the first one?

**My recommendation:** keep ordinary verified downloads as the guest path. Test Iroh first **between independent keepers** and as a way to reach an online volunteer behind a home router. Compare WebRTC for a direct handoff between two open browsers and Helia for existing IPFS collections. Do not make a relay, browser extension, specific CID, Iroh ticket, or new account a prerequisite for reading EFS.

[Browser evidence and the phone experience](browser.md) · [How Iroh works, including global discovery](iroh.md) · [Alternatives by job](alternatives.md) · [Tests and design handoffs](trial.md)

## Three promises a community could make

| Action | What it would mean | What it must not imply |
|---|---|---|
| **Send this now** | A friend scans a pairing code. Her browser checks the downloaded edition against the reference she chose. | Joining a session gives neither side a publishing key, profile link, storage promise or future subscription. |
| **Help while open** | A reader volunteers to serve this public edition up to their chosen data limit. Show who can see the transfer and how to stop. | Reading is not consent to announce a file. A frozen tab is not a keeper. |
| **Keep this edition** | A club exports the exact edition with its dependencies, or hands it to an independent keeper. Another reader can check the result and the last successful restore. | A signed offer, payment, live endpoint, matching filename, cached page or copy on the same machine does not prove independent retention. |

The opportunity is to let a fan with five minutes, a librarian with a NAS and a donor with no disk help the **same** collection in different ways. The hardest-to-replace item may be a tiny subtitle file, manifest or receipt, not the movie everyone is watching. Show that hole first. See [Adopt a Shelf](../../Brainstorms/2026-12-17-pm-archive-readiness.md#adopt-a-shelf) and [funding a copy](../2026-12-27-keep-this-file-alive.md).

## Which problem did we actually hit?

- **We didn't find it.** In the [diagram exercise](../2026-12-31-type-families.md#the-adopted-diagram), the first 16 and last 16 entries missed the only useful one, number 17 of 33. A second transport does not complete a partial inventory.
- **We found it but couldn't reach it.** In the [Alexandria comparison](../2026-12-29-6529/alexandria.md#dec-29-pm-check-distinguish-discovery-from-delivery), EFS found a stranger's IPFS location. The isolated keeper wasn't reachable via the configured routes. Both files verified after manual setup or a reachable simulated gateway. Neither the public gateways nor an independent keeper were tested. **This is the case worth repeating with Iroh.**
- **We got bytes but can't establish the claim.** The [continuity comparison](../2026-12-31-continuity/README.md#external-range-comparison) distinguished the publisher's earlier commitment from a keeper's later one. A verified chunk against a provider's root does not prove which edition a club adopted. A matching file cannot reconstruct lost credit, the applicable rules or a vanished second occurrence.

## What matters before anything becomes permanent

Keep these answers independently recoverable: **which edition and use**, **what bytes**, **who asserted or chose it**, **where might another copy be**, **what did this reader actually check**. Preserve the original evidence when changing delivery. Let a later keeper offer a new route without the original author, and a reader refuse that route without losing the reference. Test this with one **unfamiliar** route, one **withheld** diagram and a second reader with no saved list of keepers.

No Iroh-specific Core change emerges from the reviewed contracts. The real question for [Architect's rehearsal](../2026-12-31-foundations-rehearsal.md) is whether original facts needed later, especially edition dependencies and any claimed **publisher** range evidence, survive without a particular transport. If not, identify the missing fact while it can still be recorded. If yes, defer protocol choice. Don't mistake permission to record a locator for permission to contact it.

> Draft line for the archive story: A link tells you what to ask for. A library is the people who can still answer.

*Evidence:* primary documentation and source review, current main revisions linked below, a local browser capability check, and prior EFS trials. No Iroh installation, live swarm, independent off-machine transfer, mobile test, external deployment or storage purchase.
