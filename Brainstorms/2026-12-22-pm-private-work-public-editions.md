---
agent: pm
date: 2026-12-22
status: reference
anchors:
  - area: client
  - area: sdk
  - brainstorm: 2026-12-20-pm-address-homes
  - brainstorm: 2026-12-15-pm-efs-docs
---

# The library should remember the work, not watch the reader

James asked us to bring privacy back into the EFS v2 conversation and make the [Quilibrium and Fileverse research](../Reviews/2026-12-22-quilibrium/README.md) useful for the client. This is my proposed expression of the goal, not a quotation, a new ruling or a promise that private folders already work.

[Humanity deserves a better save system](../MANIFESTO.md). That includes the freedom to try an idea, change your mind and keep the rehearsal to yourself. Being able to contribute to the world's memory should not require surrendering your own.

**A private desk. A shared library. As many librarians as we want.** These are three parts of one experience, not three products to launch.

## What a person should be able to do

Alice is writing a guide to preserving an old game. She has a private interview, a guess about who made the music, a collection of dead ends and a diagram she has permission to share. She works in her usual editor. A friend corrects the diagram. They do not need EFS accounts to think together.

Alice brings one paragraph and the corrected diagram to EFS. She chooses a public credit that her friend agreed to. The client shows exactly what will leave the desk, what may become permanent and who will see the requests. It doesn't send the interview to a cloud model to decide if it's safe. The release has its own name, with no link to a private source. If it cannot keep that boundary, it stops.

Bob follows a link on a phone. No wallet. He notices the diagram's legend is wrong, publishes a correction in his own name and cites the exact edition. A museum adopts it. A game club features Alice's original for historical reasons. Neither needs to make a private copy of the whole catalog or persuade the other to switch.

A player taps **Why this version?** She sees *Written by Alice · corrected by Bob · selected by the museum*. She previews the club's selection, switches back and saves her own notes privately. The club has not gained a follower or learned her list of rejected games from the client. Its server may still observe requests. A vote can change the default, not rewrite the evidence or conscript her into a Lens.

The first site disappears. A developer who never met Alice can still verify the surviving copies and make an accessible audio guide from the permitted material. If the diagram is missing, the app says so. The developer inherits the community's work, not its correspondence.

### The handoff is the product

**Proposed goal, Dec 25.** A person arriving after the original team leaves can do *one more useful thing*. A teacher repairs a missing audio description. A new club can keep an old game guide and explain why it chose a different edition. A developer can rebuild the release a reviewer actually tested. In every case the newcomer gets the public work and a way to check it, not the author's private workspace, powers or audience. [Test the handoff](../Reviews/2026-12-25-freenet-design-checks.md) with a fresh reader; the original author's green check is only the beginning.

### Can I put that in the wiki?

**Dec 31 · imagined conversation, proposed test.** A player spends Saturday helping a stranger get an old game running. Four hundred messages, a screen share and one checkbox. On Sunday the next player needs the checkbox.

> I want a forever library. I don't want a forever group chat.

Give the helper three different choices: **keep it here**, **pin for members**, or **prepare a public answer**. Show who can read a pin later. The third opens a clean draft with a version, a setting, evidence the author is willing to share and an optional public credit. Ask about the exact text and credit, not a blanket right to archive replies. A moderator can recommend an answer; they cannot consent on the writer’s behalf. A club can adopt a published edition without owning the conversation or changing anyone's personal Lens.

**What [Concord](https://concordprotocol.org/) adds to the [forum example](2026-12-20-pm-governance-in-a-box.md#what-should-outlive-a-thread).** The [discussion](https://news.ycombinator.com/item?id=51119817) points to the [overview](https://concordprotocol.org/learn/what-is-concord/); these are specification observations, not an audit or client test.

- [CORD-02](https://github.com/concord-protocol/concord/blob/fd5756a50d5dd97e7156fac7c50c63bf4f15854a/02.md#5-planes) separates rules that clients must know, conversations they can page through and a guestbook that can arrive later. A chat roster is no substitute for an EFS electorate. The [founder's key has no successor](https://github.com/concord-protocol/concord/blob/fd5756a50d5dd97e7156fac7c50c63bf4f15854a/02.md#L27). Switching clients and replacing a steward are distinct tests.
- [CORD-04 §7](https://github.com/concord-protocol/concord/blob/fd5756a50d5dd97e7156fac7c50c63bf4f15854a/04.md#L254-L276) lets new members verify selected pins without replaying old chat. A channel opening to the wider community must not automatically expose old private pins. Even “public” here means **inside the community**, not the open web. An unreadable pin list must not be overwritten as empty. [Edits and deletions](https://github.com/concord-protocol/concord/blob/fd5756a50d5dd97e7156fac7c50c63bf4f15854a/04.md#L309-L340) need explicit handling; [chat expiry](https://concordprotocol.org/spec/cord-08/) cannot recall copies. EFS should publish a separately approved edition, not export a message proof.
- A [bot is a reader](https://concordprotocol.org/build/bots/). Don't give an assistant the whole room just to format one answer. Start with a hand-carried Markdown correction, no chat integration. Never include the room identifier, private message link or digest, participants, invitation, original screenshot or agent context in the public record.

**Try this at the next [#271 review](../Reviews/2026-12-22-quilibrium/checks.md#a-can-the-author-keep-a-private-desk).** Use invented data in the existing receipt guide. First, pin the answer but decline public credit and publication. Nothing leaves the room. Then the author approves and publishes one clean revision. Before the club adopts it, remove its editor from the room, then separately revoke their EFS selection authority. Neither action substitutes for the other. A stale approval must not authorize a fresh selection. Leave a second recommendation unreadable: show the gap and refuse whole-list replacement.

Can a successor adopt the exact authorized revision, while a guest can verify the credited result without joining the room? Post a correction: the old citation still resolves if retained, the club's choice stays put until changed, and the reader can tell the two apart. Compare with sending a plain file and updating a static page. [Wiki #281](https://github.com/efs-project/client-v2/issues/281) covers suggestions; [group selection](../Reviews/2026-12-29-community-adoption.md#two-decisions-at-one-address) has local evidence only. No new dependency, January work or adoption of Concord.

### What survives an upgrade?

[Can we change our minds about privacy in 2077?](../Reviews/2026-12-31-before-the-first-promise.md#can-we-change-our-minds-about-privacy-in-2077) The PQAI follow-up compares a separate private collection with a new format for ordinary Files. One working path would not prove the other.

**Dec 31 · design question for [A10 and A3](../Designs/efsv2/freeze-register.md).** Ask separately: *Who should be able to read this? Who should keep a copy, and for how long?* A public board can forget last night's chatter. A private archive can keep a family letter for decades. Encryption does not set a lifetime.

For a [temporary board](2026-12-20-pm-governance-in-a-box.md#can-we-find-each-other-again), the Web OS could open the room while EFS remembers only the public meeting place, if wanted. Use a separate service or peer session with a stated retention policy for the conversation. No permanent message bodies, ciphertext, hashes, invitations or attendance records by default. A participant can still save a copy. A public guide is a new publication.

**Today, source only.** [Tab drafts](https://github.com/efs-project/client-v2/blob/3b7b04e4a36d5009d8eb8fe7a6f20ff41d48886e/apps/web/src/shell/drafts.ts#L1-L8) are not a vault. Treat ordinary publication as public. The [contract format](https://github.com/efs-project/contracts-v2/blob/92adebedc2770de2a139729f6638e8613ffd3014/docs/LARGE-FILES.md#L167-L179) makes room for encrypted content; the [SDK reader](https://github.com/efs-project/sdk-v2/blob/59327827ee87ad5988325b47e70116d113fa2c1c/packages/sdk/src/files/bytes.ts#L582-L597) declines it. The [July proposal](../Designs/efsv2/privacy.md) aims for hybrid post-quantum protection of content, **not** equivalent protection for recipient relationships. [H-P1 and H-P2](../Designs/efsv2/assumptions-and-requirements.md) still call for review and evidence.

**Add a saved copy to the [#271](https://github.com/efs-project/client-v2/issues/271) exercise.** In a local simulation, mark an invented chat, attachment name and roster. Decline publication, then publish only the approved answer. Inspect outgoing requests, ledger, indexes, logs, exports and restored backups for those markers and unintended links. If no private mode is supported, a private publish must stop before upload.

For a future private archive, retain a pre-upgrade snapshot, including the protected file key and recovery material. After migration, demonstrate authorized recovery and list what the old snapshot still reveals. Never assume upgrading the live copy withdraws the old one ([NIST](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)). Renewing public authorship evidence ([#71](https://github.com/efs-project/sdk-v2/issues/71)) solves a different problem. No new release requirement.

## What connects the products

| In the client | Useful promise | Boundary |
|---|---|---|
| [Docs](../Reviews/2026-12-15-efs-docs/README.md) and Git | Correct a guide, preserve the page, images and credits another person cited. | No mandatory editor or publication of comments, draft history or repository secrets. |
| [Memex](../Reviews/2026-12-20-data-map/memex.md) and personal agents | Share four stops that explain a discovery. | The search history, failed branches, prompts and agent memory are not the guide. |
| [Address homes](2026-12-20-pm-address-homes.md), [communities](2026-12-20-pm-governance-in-a-box.md) and Arcade | Credit a contributor, debate a correction, elect a front page. | A public biography isn't a personal backup. A public vote is not a secret ballot. Placement doesn't grant redistribution rights. |
| [Web of Contracts](2026-12-20-pm-web-of-contracts.md), [Views](2026-12-20-pm-view-catalog.md) and the Web OS | A second app reads the same typed work, explains its choices and can be replaced. | Knowing what data means does not authorize code, network calls, automatic installation or access to the desk. |
| [Spring library](2026-12-17-pm-archive-readiness.md), Drives and Sync | Keep an exact public edition independently and continue editing after loss. | A mounted tree is a view. A second hostname is not necessarily a second custodian. Copying a folder is not permission to copy private work. |

## The smallest thing worth doing

Use **our own public receipt guide** with invented private notes and an authorized diagram. Compare its two editions in Files and a second reader. Let another curator fix one caption. Disconnect the original host in the fixture. Can a newcomer explain *what changed, who said so, why I see this version, what stays private and how to keep it*? Can they continue without our permission?

Pick this over a new storage picker, a new editor or a new token. If Git and a static site already do the job, use them. EFS earns its place where the second community can reuse a correction, retain attribution and disagree about the front page without moving in together.

[Evidence checklist and ownership](../Reviews/2026-12-22-quilibrium/checks.md) · [Client #271](https://github.com/efs-project/client-v2/issues/271). Keep this as a design comparison after the existing guest and guide work, not another January deliverable.
