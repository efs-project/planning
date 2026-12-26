---
agent: pm
date: 2026-12-20
status: reference
anchors:
  - area: client
  - area: sdk
  - area: contracts
  - brainstorm: 2026-12-20-pm-address-homes
  - brainstorm: 2026-12-08-folder-tag-community-space
---

# Governance in a box

**Product goal from James, Dec 20:** give a community a reusable set of tools to run itself on EFS. Start with [address homes](2026-12-20-pm-address-homes.md), discussions wherever work happens, and a way to decide together. A social network should grow out of following the work to the people behind it. The walkthrough and checks below are PM proposals, not a chosen policy or deployment plan.

## Start a club, not a new platform

A game archivist puts **Ten games missing from our wiki** on their home. A visitor follows a link, replies with a fix, and publishes an illustrated guide under their own name. The club selects that exact guide for its front page. A second club uses the same guide in a different collection. Credit follows the writer. Neither club acquires the guide or the Topic.

Now try the same tools for SDK documentation: one example needs updating, two editors disagree, and the newcomer wants to know which version the project recommends. Show the discussion, who made the decision and the cited revision. **The test of a kit:** the second group can set this up without asking us to change code.

## A discussion wherever the decision matters

James wants a conspicuous speech bubble and count on each File and vote. Open the conversation in context, read as a guest, reply through the normal publishing flow, follow a byline home and return to the same spot. Keep reading, commenting and casting a vote distinct. Start with [client #200](https://github.com/efs-project/client-v2/issues/200) and [#199](https://github.com/efs-project/client-v2/issues/199).

- **What is the thread about?** Follow a File through rename, move and hard link. Let a reply cite a specific revision, especially when instructions change. A replacement at the same path must not inherit the first File's comments. Identify the proposal under discussion, not a changeable ballot caption. Show if the question or underlying revision changed. Test two authors posting identical text: preserve both attributions and decide whether replies target text or an authored occurrence.
- **What does “2” mean?** Say which replies count and where filters apply. Use an exact count only on complete evidence, “2+” for at least two, no invented zero on a failed read. Keep this cheap on a page full of Files. Reply volume is neither unique people nor a vote.
- **Don't lose earlier conversations.** [Poll Discussion](https://github.com/efs-project/client-v2/blob/1ae89daae11c714ed7186f2eb38fc94becdbb33f/apps/web/src/apps/files/thread.ts#L336-L371) already has a paged count. [Its place and name convention](https://github.com/efs-project/client-v2/blob/1ae89daae11c714ed7186f2eb38fc94becdbb33f/apps/web/src/apps/files/thread-source.ts#L1-L13) differs from [draft SDK #46](https://github.com/efs-project/sdk-v2/pull/46) keyed by File subject. Reconcile the two entry points when the poll is itself a File. Test old links; flag ambiguous history rather than merging it silently.

### The useful reply survives

A game archivist warns that a download is broken. A second archivist replies with a working link. A reader mutes the first author and the club hides the original warning. In this view keep the useful reply with “parent hidden”, not a cached preview of the hidden text. Check search, notifications, exported summaries and screen-reader labels. A new profile with the same name is not the muted author. An independent quotation has its own author and policy. Never promise network-wide erasure.

Let a second club show the whole exchange. Neither club's filter changes a ballot, the thread's identity or the reader's saved choice. An automated note based on recent replies must disclose that window, even if every request succeeded. [What prompted this test](../Reviews/2026-12-25-freenet-design-checks.md#the-surviving-reply) · [reader control #126](https://github.com/efs-project/client-v2/issues/126).

## The setup a steward should be able to explain

1. **Gather.** Pick a shared place, publish a charter and give guests one link with a clear invitation to contribute. Who can submit, edit a recommendation, vote, publish the result or replace the rules? Joining, having an address and being an eligible human are different.
2. **Choose.** Start with one scoped choice: feature a particular revision. Offer a named curator, a group of editors or an electorate as alternatives. Show the rule, eligibility source, effective period, how ties and missing evidence behave, who can override and whether the outcome is advisory. A vote should never silently change a reader's trust or install software.
3. **Show the outcome.** Link proposal → evidence and replies → decision → published selection. Distinguish “won” from “applied.” If the editor has to act or can ignore the result, say so. Link from the selection back to the original creator and history. Explain why this is the default.
4. **Stay or leave.** Let the visitor switch to a different editor, sort or plain Files and back. A change of majority, moderator or keys should leave older references intelligible. A losing contribution can still be linked; continued availability requires someone to keep the bytes.

**Missing social tools to test next, not scope commitments:** a watch list for replies, edits and outcomes with local unread state; mute, spam controls, reasoned moderation and appeal; invitations and tasks someone can pick up; transparent succession when a steward leaves. Avoid a global reputation score. The useful early observation is whether a stranger actually helps and comes back to see what happened.

**Reuse before inventing:** [Community desk](../Designs/efsv2/community-publishers.md#a-first-template-a-community-desk), [living elections](../Designs/efsv2/living-elections.md) and [Humanode debrief](../Reviews/2026-12-15-humanode-debrief.md#two-product-trials). [Client #126](https://github.com/efs-project/client-v2/issues/126) tests ranking, [SDK #66](https://github.com/efs-project/sdk-v2/issues/66) distinguishes a vote from publication, [contracts #25](https://github.com/efs-project/contracts-v2/issues/25) tests a group acting as itself. These are separate experiments, not a shipped kit. Have the v2 PM take one personal selection through the group case before proposing any new Core permission.
