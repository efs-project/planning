# What did the invitation already give away?

1 Jan 2027 · Privacy · [Run the comparison](invitation.mjs) · [Family exercise](../foundations.md) · [One-recording export](heir.md)

Grandma invites Sue to hear the original recording A, then cancels before Sue accepts. The family keeps a letter B private. Later Grandma invites Sue to hear the approved reading C. Sue accepts on her new phone and sees **C**. What could the old phone save while the first invitation was pending?

**Count access from the first delivery that makes it possible.** If an invitation is meant to be cancellable until acceptance, hold the material needed to read A until that particular invitation is accepted and still authorized. This costs availability if nobody can check or release it later. If offline opening matters more, offer a deliberate copy and explain before sending that the recipient can keep it. Even a bare invitation can identify the sender, relationship or title.

## Six offline controls

From the planning root run `node --test Privacy/checks/invitation.mjs`. All six passed on Node 24.11.0, 24.24.0 and 26.12.1. Each copy is a JSON byte string containing a synthetic text. A single authorized offer, its acceptance and fresh authority evidence are trusted inputs. The comparison assumes one atomic handoff. The offer labels serve only this exercise. No new public field is proposed.

| Vary one decision | What the test observes |
|---|---|
| Cancel A and issue C. Deliver old and new acceptances in either order, then try duplicate delivery. | Matching the complete current offer releases C once. |
| Keep yesterday's acceptance and a saved A. Separately change controller version, membership period, recipient device, source, offer, edition, author or recipient. | Each change prevents a new release. Missing current evidence pauses it. A closed offer stays closed. The saved A remains readable. |
| Give one device A at invitation time. Hold A on the other path until acceptance. Cancel both before acceptance, then send C. | The latest item is identical. Only the early delivery path has both A and C. |
| Keep approved C fixed with B present or absent. | A one-item delivery stays byte-identical. Adding a list of withheld IDs reveals B's existence without its text. |
| Restore an earlier copy of A onto a replacement device. Invite a new relative to C. | The replacement has A and C. The relative receives C alone. The original backup still holds A. |
| Deliberately match only the sender and recipient. | The old acceptance releases A under C's offer. This negative control catches a design that checks the same two people but forgets which invitation they approved. |

The program exercises two explicit choices about when to release bytes. It establishes no real authentication, encryption, clock, delivery guarantee, persistence across a crash, service behavior or EFS implementation result. A full client test should also interrupt after the offer, after release but before acknowledgment and after a sender or recipient restores an earlier backup. If delivery cannot be determined, say **may already have been shared**.

## Why compare these cases?

- [Matrix 1.19, July 2026](https://matrix.org/blog/2026/07/08/matrix-v1.19-release/) specifies a history-sharing path that [sends the bundle location and key to eligible devices before inviting](https://spec.matrix.org/v1.19/client-server-api/#construction-and-sharing-of-the-key-bundle). The client may [save these details for a later acceptance](https://spec.matrix.org/v1.19/client-server-api/#receiving-a-key-bundle-event). Its suggested 24 hours concerns download attempts after joining. The bundle may also identify withheld sessions by room, sender key and session ID. These are observations about the specification. Client behavior after cancellation was not tested.
- [Element's room settings](https://element.io/blog/seamless-encrypted-history-sharing-arrives-in-element/) distinguish history sharing for new members from [recovering an existing user's account on a device](https://element.io/blog/element-web-device-verification-becomes-mandatory-by-default/). [MLS architecture §6.7](https://www.rfc-editor.org/rfc/rfc9750.html#section-6.7) leaves restoring history to the application. A [Hacker News exchange](https://news.ycombinator.com/item?id=35334613#35339691) illustrates why a family and a large discussion group may choose differently.
- In a separate [Matrix research prototype](https://matrix.org/blog/2026/12/24/metadata-private-matrix/), the [design notes](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/766f267e6a65a35eeec9b4e56c1f9063f590b818/docs/boson/KNOWN_ISSUES.md#L48-L55) put group keys on invited devices before acceptance. Its [history repair proposal](https://github.com/element-hq/matrix-rust-sdk-tachyon/blob/766f267e6a65a35eeec9b4e56c1f9063f590b818/docs/boson/MSC.md#L663-L670) distinguishes room state, messages and replacement devices. This is an experimental design, separate from the released specification.

## Where this matters in EFS

1. **Public edition now.** For [client #271](https://github.com/efs-project/client-v2/issues/271), compare a clean edition with and without a private sibling. Include rejection details, skipped IDs, counts, exports and repair in the observation. Keep reasons available privately for the author. A guest needs an honest scope for the chosen item. An incomplete catalog must never masquerade as a complete one.
2. **Byline and key event log.** A historic posting receipt can survive a controller change. A fresh release needs its own permission. Compare unchanged wallet addresses, replaced controllers and a family removal followed by rejoining while the public byline remains unchanged. Hold the [public control history](../../Designs/efsv2/byline-and-controller.md) constant when varying private membership. An app should be able to do this without adding a public family roster, pair, counter or per-invitation event. [Contracts #29](https://github.com/efs-project/contracts-v2/issues/29) covers the separate public posting case.
3. **Preservation.** At [renewal](../../Designs/efsv2/continuity.md), restore a saved C with Librarian. Check whether repair reintroduces B's existence or turns an old offer into a live entitlement. Preserve the evidence for C. Keep the owner's full recovery material under separate authority. Independent delivery and renewal remain open.
