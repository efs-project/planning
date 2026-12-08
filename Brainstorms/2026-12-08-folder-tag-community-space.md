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

## Later the same night: James's direction, and the PM's reading of it

**James, verbatim:**

> Folders can't "belong" to anyone. At least in my mental model. Tag names / topics are global and shared. The
> data attached to them can have a publisher, author, etc but the tag names themselves are schelling points.

> Again, "tag view", "folder view", and "community view" are all similar to maybe even the same thing. The
> config file determines what it shown and the EFS web client has a default config file if no config file is
> set by anyone.

> We have time to iterate a code. Don't wait on big changes if we need them. This is core dev time. […] part of
> this Humanode sprint is to get EFS v2 ready for Sepolia too and give me the push to actually build it. So we
> do need to build. We need to build it right. We need to do the hard and big things.

> Let's worry about optimizations for when we deploy and I don't plan on deploying until we are ready. We can
> do everything locally for now. So just put the files onchain and I'll let you know what I think.

**What v2 does today, and why it clashes.** "Humanode projects" is a folder that Editor A created, with its own
id, inside Editor A's address (`/0x7099…/Humanode projects`). The client adds a folder's creator to the lens,
and the vote is attached to that one folder. That is why it can't be found from `/`: it is not at `/humanode/`.
The PM's "demo on the folder, move it to the shared space later" was a stopgap around that. James's model has
no owned folders at all.

**The PM's reading of his model, version 1, for him to confirm.** Items marked (ruled) are already his rulings.

1. **One namespace of shared paths.** Every folder is a path, like `/humanode/` or `/humanode/projects/`. Nobody
   owns a path, and its id comes from its words (ruled 2026-11-25/26). An address path `/0x7099…/…` is an
   ordinary path, and that address is added to the reader's lens right after the reader (ruled 2026-11-25).
2. **Putting a file in a folder means attaching it to a path under a name.** Each attachment records its
   author, with the publisher kept separate. Two people can attach different files under the same name. The
   lens picks which one a reader sees, and "everyone" shows all the versions (ruled).
3. **A tag is the same act.** A file can sit at many paths.
4. **A view config file at the path, read through the lens, decides what a path shows.** The order is the
   reader's own saved view, then the place's own entry (the community vote for a shared space), then
   everyone's if that is on, then the app's built-in default: overview, file list, default theme (ruled
   2026-12-08). Tag view, folder view and community view are all just configs.
5. **Files keep a permanent id**, which is the permalink. Paths are the readable way to reach them.
6. **What goes:** folders that one person creates with their own id.

**What the chain has and lacks** (contracts dev, 2026-12-08, contracts-v2 `docs/TESTNET5-COST-MAP.md` part e):

- Built already:
  - topics as places nobody owns;
  - items tagged into a topic, with per-author and everyone lists;
  - a view setting per author, read through the lens.
- Missing: a name directly under a topic. Today a file can be tagged into `/humanode/` but cannot sit there
  by name.

**Questions for James** (they change the design):

1. Is version 1 right? In particular, do folders with their own id and one creator go away completely?
2. Can a tag have no name, in which case the item is listed under its own name? Or does every attachment carry
   a name?
3. A place nobody owns needs a community vote, so who sets up the ballot? PM's suggestion: the poll is
   attached to the path like any file, and the lens picks which poll a reader follows.

**Questions for the devs** (engineering):

- Topic words are case-folded, while file names are byte-exact. How does one path segment work as both a
  sub-path and a file name?
- What changes: the validator, the index generation, and the folder record Type?
- What do the SDK's link grammar, planners and reads assume about owned folders?
