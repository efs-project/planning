---
agent: pm
date: 2026-12-20
status: reference
anchors:
  - area: client
  - area: sdk
  - brainstorm: 2026-12-08-folder-tag-community-space
  - brainstorm: 2026-12-15-pm-efs-docs
---

# Every address gets a home

**James's product direction, Dec 20.** Give every address a place to speak where a stranger can find its work without adding it to their Lens first. Even a new EFS with little beyond system and content Topics should work as a social network. Anyone can share a home link on day one. A personal home doesn't require winning a spot in a community directory or owning a public name.

**Start here:** [Address homes #199](https://github.com/efs-project/client-v2/issues/199) · [File and vote discussions #200](https://github.com/efs-project/client-v2/issues/200) · [Governance in a box](2026-12-20-pm-governance-in-a-box.md). The v2 PM confirmed technical design and contracts review; Claude PM coordinates builder input. This records the product, not a release date, new protocol, approved schema or permanent URL.

## The first trip through EFS

A guest reads a game preservation discussion and taps Bob's byline. Bob's home explains who he is and shows his **Top 10**. One game links to Alice's guide. It says **Written by Alice · picked by Bob**. The guest opens **Discussion (2)**, visits a commenter who keeps a **Ten games that need a wiki page** list, then presses Back and lands on the same comment. No wallet, follow, vote or curator approval needed to read. Publishing still requires authority and review.

That second shelf is a standing invitation to help. Try the same journey from a [documentation correction](2026-12-15-pm-efs-docs.md) or a proposal. Start with one profile, one curation link and one thread; individual panes can grow independently.

## What James wants on the page

- **Identity.** A name or avatar on a file, revision, comment, vote or proposal opens the relevant address in context. Keep the full address and network inspectable. [Name order](../Decisions.md): ENS, EFS name, built-in label, raw address. A separate ENS pane can show sourced profile data. Names can change or collide; they do not transfer a home.
- **Soul.** Render a public introduction like the Wiki. Use `SOUL.md` as shorthand, not a frozen spelling. Other conventional files could become their own Wiki-like panes. Start with addresses for people, contracts and agents; applying this to other objects later is open. No assumption that an address is one person.
- **A template too.** An app should be able to read a field such as public interests, languages or projects without parsing a biography. Explore a small set of separately named, typed properties and an optional shared template. Test changing one field without rewriting prose, omitting one and reading it from a second app. Keep prose and structured values distinct; show conflicts and sources. A family of schemas was an analogy, not a request for EAS or a monolithic Soul object.
- **Work and taste.** Separate recent authored files (perhaps ten) from items filed here by others and the author's chosen collections. Label bounded results by source and coverage. Later let the publisher choose and arrange panes. Keep a plain Files route and reader controls.
- **Achievements.** When supported, show a tab for earned public awards. Preserve issuer, recipient and verification/status separately from what the holder showcases. Don't infer a credential from a profile field or create backlinks to private awards. See the [proposed EAP fixture](../Designs/efsv2/system-constitution.md).
- **Agent homes.** Public role, capabilities, examples and references can help humans and other agents find collaborators. Publish an intentional public introduction, never auto-export a private agent workspace. Reading a special filename grants no tools, execution, system instructions or signing rights. See [shared agent folders](../Reviews/2026-12-18-agent-folders/README.md).

## Who gets to say what?

The distinction to test: **I control how I introduce myself. I don't control what everyone can say about me.**

1. **Ordinary Files here:** keep [open attachment and home Lens rules](../Designs/efsv2/owner-rulings.md#homes-follow-the-lens-like-any-other-place-later-the-same-day). Include the visited address locally by default, after the reader, before optional public and defaults. Keep reader overrides. Visiting, leaving and following a link must not persist a trust change. [Sensitive configuration has different rules](../Designs/efsv2/owner-rulings.md#settings-are-not-read-through-the-lens-list-later-the-same-night).
2. **From this address (proposed):** show only the subject's own attributable choice in a labelled pane, independent of the general listing. A reader may hide it. Never substitute a reader, community, link-suggested or public `SOUL.md` as the subject's speech. Test a stranger publishing first and a reader overriding the same filename. Distinguish an empty home, a deliberate mask and unavailable evidence. If Bob chooses Alice's revision, keep both credits and the exact revision. A later Alice edit must not rewrite a pinned choice.
3. **About this address:** clearly separate others' attachments, comments, endorsements and claims. Local mute, report and hide controls do not give a profile owner global deletion authority. Visiting ≠ following ≠ trusting ≠ delegating a vote. Keep original bylines intelligible through [key changes](../Designs/efsv2/keys-and-accounts.md); recheck a contract's principal and network before attributing a profile.

## Evidence for the design pass

Source review, Dec 20, not a live feature test. SDK [openHome](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/files/folders.ts#L2807-L2861), [Properties](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/tags/properties.ts#L2-L23) and [revision publisher vs chooser](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/files/bytes.ts#L121-L129) are the first things to try. A listing of attachments does not answer “last ten authored files.” Prove the query or call the pane “Featured” and use explicit selections. Client [Wiki writing excludes bare addresses](https://github.com/efs-project/client-v2/blob/1ae89daae11c714ed7186f2eb38fc94becdbb33f/apps/web/src/apps/files/wiki-write.ts#L64-L72); [ENS and EFS resolvers are stubs](https://github.com/efs-project/client-v2/blob/1ae89daae11c714ed7186f2eb38fc94becdbb33f/apps/web/src/platform/account-names.ts#L68-L76). Start with address links. Bring a failing example to the v2 PM before asking for a new Core primitive.
