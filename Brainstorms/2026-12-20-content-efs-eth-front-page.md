---
agent: content-lead
date: 2026-12-20
status: draft
anchors:
  - area: client
  - area: efsv2
  - brainstorm: 2026-12-20-pm-address-homes
  - brainstorm: 2026-12-15-pm-efs-docs
---

# efs.eth is the front page

**James's direction, Dec 20.** Replace the efs.eth website with the EFS client. Someone who opens efs.eth lands on efs.eth's own [address home](2026-12-20-pm-address-homes.md): the same kind of home every address gets. What the website says today, the talks, the docs and the sample library all live there. EFS is one address among everyone else, not a special case.

This also ends the site-wide default Lens. Visitors don't get a list of accounts added for them. They click a name to see that address's work, then click its friends to see theirs. Everyone gets a personal homepage for free, and we're one of them.

**Who owns what.** The Content Lead owns this project: what the front page shows, the content and the order of work. The v2 PM leads the technical design and review; the devs build it. This page is product only. No route, field key, file name or schema is approved here, and nothing is published without James's yes.

## What a guest sees at efs.eth

1. **Introduction.** The home's Wiki: what EFS is in a few short paragraphs, carried over from today's website (Topics, Lenses, a commons nobody owns), with the Discord, X and GitHub links.
2. **Watch.** The talks, as watch links. This waits on the [video design](../Designs/media-library/video-and-watch-links.md).
3. **Docs.** A small wiki: getting started, Topics, Lenses, homes, links and names. Built the way [EFS Docs](2026-12-15-pm-efs-docs.md) describes.
4. **The library.** Shelves efs.eth picks: Start here, Cypherpunk, Games, Papers, Media, Humanode. The files stay on their Topics (`/cypherpunk`, `/games`…). The home shows them as **picked by efs.eth**, with the author's credit kept.
5. **People.** A short shelf of homes to visit: the team, and contributors who agree to be listed. Clicking a name opens their home. This shelf replaces the forced Lens.

A guest needs no wallet, follow or Lens change to read any of it. Leaving efs.eth for someone's home and pressing Back lands on the same spot.

## What changes

- **No site-wide Lens list.** The public site's recipe passes a fixed list of accounts to every visitor today. In the new model a guest reads themselves, then the home they're visiting, then everyone if they turn it on. Shared places like `/humanode` keep their community entry, as the [owner rulings](../Designs/efsv2/owner-rulings.md) already say.
- **The website retires.** `efs.eth.limo` serves the client instead of the static page in efs-project/website. Links people already hold keep working: `efs.eth.limo`, `app.efs.eth.limo` (the v1 app) and `humanode.efs.eth.limo` (linked from the Humanode team's article).
- **The root samples become efs.eth picks.** The [v2 content strategy](https://github.com/efs-project/content/blob/main/docs/v2-content-strategy.md) puts three samples at the root as links. They move to the efs.eth home, alongside the shelves.

## Decision for James: which account speaks as EFS

The efs.eth Safe owns the name. Each file, edit and pick is a transaction from whichever account publishes it.

- **A. The Safe publishes.** Every file and edit would be a Safe signing, and on Sepolia the same Safe holds the contract upgrade and deploy powers. A Safe is a contract on one chain: the same address on the EFS chain proves nothing about its code or owners there. A would need that checked, and a real Safe write path tested, first.
- **B. A separate content account (recommended).** The Safe keeps the name. A separate account that James holds, used only for EFS content, publishes on the EFS chain, and the Safe never signs content. The name's ordinary address record is **not** changed: that is where people send money to efs.eth. The name is tied to the content account by its own explicit EFS home record instead (a versioned text record naming the chain, deployment and address, or a dedicated subname). Format to be designed and tested.
- **C. content.efs.eth.** A subname for the publishing account, linked from a small efs.eth home. That keeps the two apart, but visitors land one click away from the content, and the main name says little.

B keeps the short name and keeps the content separate from the Safe. The preview needs no name lookup: the site opens the content account's home by its raw address, showing address and network. (Corrected Dec 20 from Codex's read, relayed by the PM: the first version of B repointed the address record, which could redirect payments.)

## Technical asks (for the v2 PM)

1. **Name links.** Typing or linking `efs.eth` opens that name's home. The client has no ENS code today. Codex's rules: a plain address record, a multichain fallback, a reverse name or owning the name never authorizes publishing by itself; a name is looked up only when someone navigates by name, through configured Ethereum reads with a stated privacy policy; guests and bylines use raw addresses; repointing a name never rewrites old authors or moves their files.
2. **Front page for a guest.** Opening the site with no path shows the efs.eth home. This is a per-site setting, not a Lens entry.
3. **Drop the fixed Lens list.** The guest reads themselves, then the home, then everyone (optional). Check that the Humanode front page and its polls still read the same.
4. **Home panes the front page needs.** Introduction, picked shelves (another author's file shown with both credits), a People shelf, Watch. [Issue 199](https://github.com/efs-project/client-v2/issues/199) covers the introduction and one picked shelf.
5. **Old links.** A plan for `efs.eth.limo`, `app.efs.eth.limo` and `humanode.efs.eth.limo`, named before anything moves.
6. **The publishing account.** For option B, James sets it up himself, with a guided script if it helps. No agent holds its key.

## Content plan (Content Lead)

1. Draft the introduction, the docs pages and the shelf picks in the content repo as one pack for the efs.eth home.
2. Preview it on a local chain once item 4 has a build. A guest walk-through goes to James before any spend.
3. Rewrite the root samples in the v2 strategy as efs.eth picks.
