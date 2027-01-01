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

### What should outlive a thread?

**Dec 30, 2026 · Research question, not a change to the forum or Arcade scope.** [AJT on unbundling Reddit](https://x.com/ajt/status/2138184999593525655) suggests looking at what people come to a forum to accomplish. Look for the spreadsheet they keep beside it. **Let the tools specialize without making the community start over.**

- [Retroid Pocket 4 Pro, 2023](https://www.reddit.com/r/retroid/comments/18l3f93/retroid_pocket_4_pro_compatability_and_community/): a maintainer separated open tests from a curated sheet after trouble managing editors and undoing changes. A reader questioned the rating for *Hades* because of stutter. The test, the judgment and who gets to recommend it are different questions.
- [Retroid Pocket 5, Dec 17–18, 2025](https://www.reddit.com/r/retroid/comments/1poztuy/gamehub_lite_compatibility_chart_for_rp5_50_games/): one person tested 50 games, shared a sheet with two communities, credited a settings correction and discussed adding results to two more catalogs. We don't know whether they did. Two public examples, not a demand estimate. No gameplay verified.
- [Reddit already hosts custom tools](https://developers.reddit.com/apps/collab-map). Its [built-in Redis storage](https://developers.reddit.com/docs/capabilities/server/redis) is separate per installation; Reddit suggests a shared service across communities. [EmuReady](https://github.com/Producdevity/EmuReady) already handles reports, comparison and moderation and [documents an API](https://www.emuready.com/docs/api). A better table alone is a weak reason to switch.

**Try the return trip.** Imagine a player deliberately sharing one credited finding from a reply: game edition, device, runtime, settings, date and what actually worked. A club's Wiki cites it. A second club's Arcade uses the same report as a lead for a retest, not proof on different hardware. Their feeds can disagree on what's interesting. Then a correction appears. Starting from the game alone, can another reader find the correction, see the old result and tell which group adopted which edition? Can the helper see where their finding helped? Never imply all uses were found. Reactions, “worked for me” and a club recommendation are different statements.

Keep ordinary discussion easy. No compulsory forms, automatic conversion of comments into permanent records or copying Reddit content. Start with an invented report and a guest reader. Compare with a [linked sheet](https://support.google.com/docs/answer/3093340?hl=en) plus dated exports. Count repeated entries, stale recommendations, work to find and credit the correction, and any wallet, fee or hosting burden. If the sheet does as well, keep it. If EFS helps, try the same pattern on an SDK fix that two guides cite before imagining a general toolkit.

[Thread identity #200](https://github.com/efs-project/client-v2/issues/200) and [ranking #126](https://github.com/efs-project/client-v2/issues/126) are separate. [Choosing an exact Wiki edition](../Reviews/2026-12-29-community-adoption.md#two-decisions-at-one-address) has local evidence only. [Setup reports](../Reviews/2026-12-24-web-of-components.md#can-i-finish-my-campaign) and [discovering related contributions](../Reviews/2026-12-29-file-metadata.md#ten-years-later-start-with-just-the-cut) are leads, not a working correction feed.

### A newspaper I can finish

**Dec 31, 2026 · Follow-up to the club's watch list. Product experiment, not a shipping claim or a change to January scope.**

[Chrs56k's essay](https://chrs.wales/posts/rss-is-the-best-social-media-networkplatformprotocol,-heres-why.html) ends with an experiment worth copying. Friends from a Discord write on their own sites. [The International Freebooter](https://freebooters.uk/blog/) puts the pieces together and sends readers back to the writers. In the [RSS feed](https://freebooters.uk/blog/rss.xml) dated Dec 31, 08:00 UTC I counted 124 items across seven destination hostnames, all 124 GUIDs distinct and equal to the corresponding links. The page shows bylines; the items didn't carry author fields. You can make a paper together without moving everyone onto one platform.

Two [HN readers](https://news.ycombinator.com/item?id=51123718) want different promises. [One followed just two parents](https://news.ycombinator.com/item?id=51127511) and still missed their posts. [Another wants one piece in twenty](https://news.ycombinator.com/item?id=51125213) from some sources. A switch between newest and popular changes **order**. It doesn't say **what I asked to receive**.

- **Following:** all matching updates the reader asked for, with scope, filters and gaps visible. Follow an author, changes to one guide, or just new subtitles for one cut of a film. Discovery is bounded by the sources actually checked. Following an author doesn't add them to a Lens or notify them.
- **Club picks:** a short edition assembled by a person or a group. Keep the exact selections, credits and reasons. Readers can inspect, subscribe or leave without following every contributor. An editor can introduce a writer, not unsubscribe me from them.
- **My pace:** choose when to catch up. Freeze an edition while reading. New arrivals wait for the next one. Finish with “That's this week's issue.” Keep subscriptions, unread state and muting local by default. No public follow graph, wallet prompt, compulsory notifications or automatic network fetches from a shared list.

**Smallest guest test.** Alice posts a guide. A friend and a club pick the same revision. Show one reading card, both recommendations and the original byline. A week later the club drops it and Alice corrects it. Someone following Alice or the guide still sees the correction; someone following only the club gets no invented endorsement. Last week's edition still cites the old text. Turn off one source, then restore it: show the gap, catch up once, and never let a popular post bury the correction. A [reply on a different site](https://news.ycombinator.com/item?id=51123848) needs an explicit discoverable relation. Silence isn't evidence of no replies.

**Try the cheap version first.** Use two small public lists, one editor and manual refresh. Export one public selection to an ordinary reader before building a reader of our own. Use stable item IDs independent of gateways, public links to exact revisions, readable credit and separate identities for an editorial selection and a correction. A matching URL alone doesn't prove matching bytes. Don't publish a private Lens, personal history or a customized feed by default. A public feed projection needs someone to serve it; the host should be replaceable. [RSS items](https://www.rssboard.org/rss-specification), [Atom replies](https://www.rfc-editor.org/rfc/rfc4685) and [paging vs archives](https://www.rfc-editor.org/rfc/rfc5005) are prior art. None proves availability or exhaustive discovery.

**Decision test:** compare with ordinary RSS plus a curated link post. Can a guest recover the exact edition, tell who recommended which revision and find the later fix after switching readers? If plain feeds do the job, use them. [Ranking #126](https://github.com/efs-project/client-v2/issues/126) and [discussion #200](https://github.com/efs-project/client-v2/issues/200) are adjacent, not subscription tickets. Try this with the existing [Browser Views](../Designs/web-client-os/browser-views.md) and [guide correction](../Designs/web-client-os/mvp-and-acceptance.md) work. No new Core primitive assumed.

## A discussion wherever the decision matters

James wants a conspicuous speech bubble and count on each File and vote. Open the conversation in context, read as a guest, reply through the normal publishing flow, follow a byline home and return to the same spot. Keep reading, commenting and casting a vote distinct. Start with [client #200](https://github.com/efs-project/client-v2/issues/200) and [#199](https://github.com/efs-project/client-v2/issues/199).

- **What is the thread about?** Follow a File through rename, move and hard link. Let a reply cite a specific revision, especially when instructions change. A replacement at the same path must not inherit the first File's comments. Identify the proposal under discussion, not a changeable ballot caption. Show if the question or underlying revision changed. Test two authors posting identical text: preserve both attributions and decide whether replies target text or an authored occurrence.
- **What does “2” mean?** Say which replies count and where filters apply. Use an exact count only on complete evidence, “2+” for at least two, no invented zero on a failed read. Keep this cheap on a page full of Files. Reply volume is neither unique people nor a vote.
- **Don't lose earlier conversations.** [Poll Discussion](https://github.com/efs-project/client-v2/blob/1ae89daae11c714ed7186f2eb38fc94becdbb33f/apps/web/src/apps/files/thread.ts#L336-L371) already has a paged count. [Its place and name convention](https://github.com/efs-project/client-v2/blob/1ae89daae11c714ed7186f2eb38fc94becdbb33f/apps/web/src/apps/files/thread-source.ts#L1-L13) differs from [draft SDK #46](https://github.com/efs-project/sdk-v2/pull/46) keyed by File subject. Reconcile the two entry points when the poll is itself a File. Test old links; flag ambiguous history rather than merging it silently.

### The useful reply survives

A game archivist warns that a download is broken. A second archivist replies with a working link. A reader mutes the first author and the club hides the original warning. In this view keep the useful reply with “parent hidden”, not a cached preview of the hidden text. Check search, notifications, exported summaries and screen-reader labels. A new profile with the same name is not the muted author. An independent quotation has its own author and policy. Never promise network-wide erasure.

Let a second club show the whole exchange. Neither club's filter changes a ballot, the thread's identity or the reader's saved choice. An automated note based on recent replies must disclose that window, even if every request succeeded. [What prompted this test](../Reviews/2026-12-25-freenet-design-checks.md#the-surviving-reply) · [reader control #126](https://github.com/efs-project/client-v2/issues/126).

### Can we find each other again?

**Dec 31, 2026 · Forum research, not a release change.** [4chan's Global Rule 5](https://4chan.org/rules) now bars specified explicit depictions of identifiable people sitewide, including generated likenesses. The [notice quoted on HN](https://news.ycombinator.com/item?id=51131916) describes broader removal of real explicit material while distinguishing illustrations. The [Reddit discussion](https://www.reddit.com/r/technology/comments/1yy7wfa/4chan_has_now_banned_real_pornography_sitewide/) links back to HN. [California AB 1705](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1705) is real. Neither the rule nor the notice establishes that a law or payment company caused the change. No shutdown announced there.

[The FAQ](https://4chan.org/faq) describes short-lived threads. One [reader's observation](https://news.ycombinator.com/item?id=51132844) raises a preservation question: do the things people choose to save misrepresent everyday life there? Label a curated selection as such. Public at the time is not consent to permanent indexing. Adults choosing to share their own work and someone distributing another person's intimate material without consent are different cases. Preserve reporting, local removal and appeals. [No scraped corpus](../Reviews/2026-07-29-target-communities/adult-media-displacement-and-safety-boundaries.md).

**At the next discussion review, leave the first host running.** A game club stops allowing mod discussions. No redirect. Members start a mod board elsewhere.

1. Give a returning guest only a portable reference to a deliberately retained guide. In another client, ask “Where else are people discussing this?” Try an invitation, an impersonator claiming an official move, and a withdrawn invitation. Show the issuer, authority and sources checked. Discovery is not automatic promotion. Missing coverage is not “nobody left.”
2. Let the visitor read either board, refuse both or contribute a fresh correction. Keep personal mutes. No automatic follows, inherited audience, roster export or required link to a public wallet. A [temporary conversation](2026-12-22-pm-private-work-public-editions.md#what-survives-an-upgrade) can be public too. Keep it out of permanent storage and indexes by default. Copies may persist; a pseudonym is no anonymity guarantee.
3. Repeat with **only the old host URL**, no independent mapping. Record where the trail ends. Then remove our preferred directory and gateway. Compare a signed guide and independent feeds. If the only route needs an old moderator, EFS operator or personal introduction, rediscovery remains unsolved.

Use the existing [discussion](https://github.com/efs-project/client-v2/issues/200), [reader choice](https://github.com/efs-project/client-v2/issues/126) and [incoming links](https://github.com/efs-project/contracts-v2/issues/31) reviews. No new format assumed.

**Jan 1 · [5chan comparison](../Reviews/2027-01-01-bitsocial/network.md#the-moving-front-door).** I follow A, the group elects B, only C loads. Where will the draft I started in A go? Can I still find a [correction I chose to share](../Reviews/2027-01-01-bitsocial/trial.md) from the guide it fixes, without keeping the whole thread?

## The setup a steward should be able to explain

1. **Gather.** Pick a shared place, publish a charter and give guests one link with a clear invitation to contribute. Who can submit, edit a recommendation, vote, publish the result or replace the rules? Joining, having an address and being an eligible human are different.
2. **Choose.** Start with one scoped choice: feature a particular revision. Offer a named curator, a group of editors or an electorate as alternatives. Show the rule, eligibility source, effective period, how ties and missing evidence behave, who can override and whether the outcome is advisory. A vote should never silently change a reader's trust or install software.
3. **Show the outcome.** Link proposal → evidence and replies → decision → published selection. Distinguish “won” from “applied.” If the editor has to act or can ignore the result, say so. Link from the selection back to the original creator and history. Explain why this is the default.
4. **Stay or leave.** Let the visitor switch to a different editor, sort or plain Files and back. A change of majority, moderator or keys should leave older references intelligible. A losing contribution can still be linked; continued availability requires someone to keep the bytes.

**Missing social tools to test next, not scope commitments:** a watch list for replies, edits and outcomes with local unread state; mute, spam controls, reasoned moderation and appeal; invitations and tasks someone can pick up; transparent succession when a steward leaves. Avoid a global reputation score. The useful early observation is whether a stranger actually helps and comes back to see what happened.

**Reuse before inventing:** [Community desk](../Designs/efsv2/community-publishers.md#a-first-template-a-community-desk), [living elections](../Designs/efsv2/living-elections.md) and [Humanode debrief](../Reviews/2026-12-15-humanode-debrief.md#two-product-trials). [Client #126](https://github.com/efs-project/client-v2/issues/126) tests ranking, [SDK #66](https://github.com/efs-project/sdk-v2/issues/66) distinguishes a vote from publication, [contracts #25](https://github.com/efs-project/contracts-v2/issues/25) tests a group acting as itself. These are separate experiments, not a shipped kit. Have the v2 PM take one personal selection through the group case before proposing any new Core permission.
