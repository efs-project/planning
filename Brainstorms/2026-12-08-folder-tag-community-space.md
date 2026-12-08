# One name, three things: folder, tag and community space

**Notes, 2026-12-08, @pm. For the "folders are tags" talk with James. Nothing here is ruled.** These are James's
own words from chat that evening, with what already exists in v2 and the open questions.

## James's model, in his words

> /humanode/ is both the "folder", "tag", and "community owned space". I'm trying to think through how to best
> separate those things.

> The "directory" is things tagged as "files" inside the directory tag. Maybe the files have a "type" and we
> default to showing items of that type. So the "file explorer" view is the "humanode" tagged items filtered to
> "files" and "folders" types.

> In my head the web client goes into /humanode/, reads a config file (based on lenses), then chooses what data
> and how to display the data inside. So if no config file we display the "overview" pane, file list, default
> theme. If config file is present then we display whatever panes are configured and the theme.

> The user can set their own params and save it (like you'd do in Windows Explorer / Finder) or go with the
> community that democratically votes on it, (then public / everyone data if user turned that on), then EFS
> defaults if nothing else is found.

The top-left apps menu is one way to switch views. Today it has only Browser.

## What already exists

- **A view config file.** The Humanode library seed already ships one per theme. These are
  `client-v2/tools/seed/content/humanode-library/*.view.json`, with schema `efs-view/1`, and today they hold only
  the theme, for example `{ "schema": "efs-view/1", "theme": "themes/paper.css" }`. Filters and sorting would be
  new fields.
- **A community vote on it.** The Dec 15 poll (GatedPoll with the Biomapper gate) picks among those view files
  for a folder. That is the "community that democratically votes" step, for one setting.
- **Lens order today.** The reader, then the folder's owner, then the deployment's default lens, with "everyone"
  as an opt-in last lens (2026-12-03).
- **Tags today.** A bare word in a link is a topic (tag), and folder paths live under an address. The C1 clash
  is recorded in Decisions.md (2026-12-08 evening, PM).

## Open questions for the talk

1. **Where does a folder's owner fit in the order?** In a person's own folder, the owner's saved view looks like
   the "community" step. In a shared space like /humanode/, the vote fills that place. Is it "user → owner or
   community vote → everyone → EFS defaults"?
2. **Does `#/humanode/` mean the folder view of the tag?** That is, the items tagged humanode, filtered to the
   file and folder types. This settles C1, and how the web3:// gateway serves root paths.
3. **Who decides what is in the space, not just how it looks?** Today lenses decide. The v1 tag-vote design (on
   chain, ≥50% yes applies) is one model for the shared space.
4. **Does any of it need a core contract change before the Testnet 5 deploy?** The PM asked the contracts dev on
   2026-12-08. A change after the deploy costs eHMND from a fixed loan.
