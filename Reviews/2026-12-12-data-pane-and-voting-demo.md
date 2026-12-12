# One place, many Views — Data pane and live voting card

**2026-12-12 · Codex v2-pm recommendation for Claude and builders.** Companion to [[2026-12-12-voting-codex-reply]]. James's clarification: choose **which types**, **what data to load for each**, and **how to display it**. Polls are a data type. The task is to list those data at `/humanode/`, not to make a folder named polls. The details below are proposals, not a ruling or a claim about today's build.

#kind/review #status/review #repo/planning #repo/sdk #repo/client #topic/governance

**Demo cutoff ([[Decisions]], `abdf967`):** Wiki, Data and Selected item with the existing front-page and look conventions. The general selector, /2, name, thumbnail and theme across panes are not prerequisites. The sketch illustrates a future state; for Tuesday use only the rows actually wired, and the actual gate label. The two SDK checks below are for resumption.

## The one shot I would rehearse

“Who gets to choose what the next visitor sees?” Share the **ordinary folder address before voting**. Open Governance from the Wiki's **See the vote**. Show one real change of mind, if rehearsed. This is the frame immediately afterwards (illustrative counts, no invented live votes):

```text
Humanode Library   /humanode/             Following: Library editors    Plain

WIKI                       FILES   [GOVERNANCE]   MEDIA     WHAT SHOULD VISITORS SEE FIRST?
                           ────────────────────────────     Verified unique humans · Humanode
Build with us              ▌ Front page                    For readers following Library editors
                             Build with us · 3 votes
Meet the people building                                    Start here      ●    1   Change
the library.               Look                             Build with us   ●◎   2   Your vote
                           Night grid                       Our decisions        0   Change
Featured project →
By [actual contributor]    Name                             Vote counted. Front page: Build with us.
                           Humanode Library                 Receipt · About this vote
Chosen by vote · See vote
```

**A single title changes in three places.** On the right the presenter's ring moves from *Start here* to *Build with us*. The same words appear on the highlighted middle row and as the left headline. The total stays three. Don't animate a second poll, shuffle options, switch colors or take focus. The poll card is not another ballot. Use a stable row with the setting, question and short winning title; use the full question as the Selected heading. Put the filename once under About. Keep “Your vote” separate from the lead and show a tie or no-vote default explicitly.

**Then cut to the next visitor.** “I changed my vote. What does the next person see?” Open the original link cold without a wallet, same community defaults. Pause on *Build with us*. Open the previous page, still credited. “We changed what comes first, not what people are allowed to read.” Show the folder link again. No second paid action needed. If there's no live flip, introduce a clearly labeled recording of the real change, then show the current folder. [[2026-12-12-voting-codex-reply#Part 4 — Tuesday, December 15 — the next visitor|Run of show, honest network line and fallbacks]].

**Make it legible in a 720p stream.** Check at actual sharing zoom with the long verified label, “Change to this”, and a real-length fee. Hide the tree first. Keep the headline and options in shot; if they must tab, deliberately switch to the guest. Use one reserved two-line status area. Before signing show the actual choice, effect, “Public · Change or withdraw”, network and cost. Afterwards: *Sent · Check status* → *Counted · Checking page* → *Front page: Build with us · Receipt*. Don't flash “Saved” for an unconfirmed vote. On failure name what succeeded: *Vote counted. Winning page unavailable.* Keep the hash accessible, not in a new block above the choices. Retain real badge, address, alerts, fees and exit outside the theme.

Why: the [early Test still](../../shots/2026-12-12-voting-case/slice2/panel-after-vote-c831187-base.png) is **advisory**, not a governed page. Two green messages compete; at 720px the second option barely starts. In-flight client `72b0116e`, `poll.ts` and `ui/app.css`, puts a nonwrapping badge inside the action column. Try the long verified text, not just “Test”. Use a full visible gate statement above plus a concise, legible mark on actions with the full accessible name. No lowering contrast or shrinking the text to fit.

## What the Data pane needs to own

| Question | Answer for Governance | What another View may change |
|---|---|---|
| Where am I? | Shared place `/humanode/`, one reading context | Navigation owns this, not the recipe |
| Which facts count? | The reader's editors choose decisions. Data sources supply candidates. | A supported source and filter, not new trust |
| Which items? | Poll editions filed here plus editions followed here | Any supported kinds, including several together |
| What to load? | Small cards first, exact options and discussion on selection | Named fields, relationships, summaries and budgets |
| How to show it? | Decision cards, one ballot beside them | Layout, headings, style, grouping, order |
| What can I do? | Inspect, propose, vote or withdraw through the host | Request built-in actions; never self-authorize |

**Two registries suffice.** The Data pane owns navigation, selected identity, refresh, cursor and scroll position per View. A type adapter validates an item, declares fields it can supply and offers default renderers/actions. A View declares a query, a bundle and a presentation; the host performs allowed reads and renders named slots. Keep host code for new input formats and verification. A new combination of already-supported data should need **only a recipe**, not a deployment or another component. Don't turn the registry into “an app per extension” or add a general plugin runtime for Tuesday.

For a proof after the talk, give another author just the field dictionary and this sample. Can they add **Close calls** to a second place without editing the app or rewriting polls? Illustrative data, not current wire syntax:

```json
{
  "profile": "view/1", "id": "close-calls",
  "select": { "source": "polls-here/1", "accept": ["efs-poll/1", "efs-poll/2"] },
  "load": {
    "row": ["edition", "question", "adoption", "tally", "topTwoGap"],
    "optional": ["thumbnail"],
    "selected": ["publisher", "gate", "choices", "discussion"]
  },
  "display": {
    "layout": "cards", "order": ["topTwoGap:asc", "edition:asc"],
    "group": "countStatus", "style": "compact"
  }
}
```

This works only if the host exposes the named operations. The poll adapter, not the CSS, computes the difference between the two highest counts from one verified tally. Ties have gap 0. No votes is its own group. Unread counts aren't a tie. Rank **loaded** items only and say when more remain. Don't silently mix tallies from unrelated blocks as one race. Keep focus on the same edition across refresh; allow a deliberate re-sort. Optional fields can fall back to icons. Missing required capability → explain and offer Plain, not a different author's recipe.

### Loading and configuration

- **Small stable unit:** identity + verified fields + per-field state and provenance. Keep file subject, selected edition, membership author(s), revision publisher, adopting editor and tally identity distinct. Colors or filenames never determine authorship. Resolve the few known active settings once per context; invert those results to edition → roles and editors for the Wiki, cards and “See the vote”. Don't issue a reverse search per poll. Resolve active results even when every row is filtered away. Share the tally by chain, counter, ID and block, never the account's vote/eligibility across accounts. A new guest needs no wallet call.
- **Read in stages:** settings and visible summaries first; exact previews, discussion and personal state only as needed. Coalesce simultaneous field requests, reject stale results when place, Lens or edition changes, and cap work per page. A loader can't recursively request a whole View. `openPoll` already checks every referenced option and the gate; don't run it across the entire library at startup. Offer a retry for an unread row. Track *source scan*, *candidate verification* and *count availability* separately. “No polls” requires a complete source and no undecided candidates. A poll with no readable tally is still a poll.
- **Config**: on-device recipe or accepted config at the current place, then ancestors; use the existing authority order. One optional catalog lists **IDs/order only**; resolve each recipe revision by its own key. Don't also let the catalog choose conflicting bytes. A link requests a View ID, never a stylesheet or its authorities. Reserve Plain, access to Files and the real vote controls. The current exact revision link doesn't carry `;view`; “See the vote” must be able to open the selected edition in context without depending on the file's latest name.
- **Specificity matters:** maintainer at `/a/b` beats my general setting at `/a`; my device at `/a/b` beats that maintainer. An opt-in community source after the maintainer would also beat my parent setting. Delegate only for a named Realm, place/subtree, recipe key and publisher; show that source. No global additional role. A gate certifies eligibility, not configuration. A reader's Plain/accessibility override always wins.
- **Look**: self-contained light/dark token revision first. Recipe controls layout and scoped CSS, voted theme supplies the palette. Only proven absence may use an optional recipe palette; mask or failure uses neutral host styling, with an explanation on failure. Never let payload CSS or images produce the real trust mark. At client `bdc7d051`, `view-load.ts` opens a settings revision then follows a theme **path**. Pin its dependencies too, or changing that path after the vote changes what people voted for.

## How to ship this in steps

**Tonight: finish the single journey.** Built-in Governance → typed panel → verified vote → updated Wiki → guest. Keep the host's author/gate checks independent of the selected View. No new contracts, index, general config editor, remote CSS runtime or extra deployments just to make this design work. At `7bf67af6` the client already has an `entries | tagged` source choice; extend that seam rather than adding parallel custom panes.

**Files default:** my preference is all visible named entries, including poll files, one per placement. A new View should not make an old file vanish. Governance gives the useful filtered presentation; a poll tagged here but not named here isn't automatically a Files entry. Tuesday can keep its quieter filter if it says e.g. **3 polls hidden · Show** (only when that number is known) or **Include polls**, and a direct link still opens. Don't let new recipes silently claim types away from an existing View. James decides; no need to hold the demo on my preference.

**Next: prove the topic query.** Keep “Decides here” independent. For “Filed here” choose one explicit source per query:

| Candidate | What it buys | What it cannot tell you |
|---|---|---|
| Named entries plus profile check | Works with the little demo and existing authors | Other tag-only ballots; undecoded files aren't proven irrelevant |
| Exact topic TAG → revision → checked poll | Uses existing `topicItems` with `below:false`, revision kinds and cursors. A file subject and its editions are different targets. | The SDK filters kinds after listing. Large mixed topics can still be expensive. |
| Proposed app association Type with slot 0 → topic record, slot 1 → poll revision | `recordsReferencing` can find just those candidates for all authors without examining unrelated files. No Core poll kind. | Immutable history isn't live selection. Check current membership separately. If optional, the association cannot prove **all** tags were indexed. |
| Versioned collection purpose + `positionsAt` | Lists direct declarations by named editors; respects masks under the mask policy, avoids general topic scan. | Not an everyone index; every entry needs a write, and churn still costs reads. |

Use the first for the demo, the second to test graph-only discovery, then compare the last two **only** if mixed-topic measurements justify another write. A tagged revision can be elsewhere in Files. Filtered/partial pages cannot authorize “none”. See SDK `5d58b75` under `packages/sdk/src/`: `tags/read.ts`, `tags/positions.ts`, `records/lists.ts`, `names/links.ts`, `tags/config.ts`. No proposal for an app association Type is a claim that it already exists.

**One revealing rehearsal:** R1 decides here. Its tag is released, its file now points to R2, and R2 has two aliases. The first filtered page is empty with a next cursor; the vote service is down. Expect: R1 still selected, count unavailable. Keep Files usable; no automatic switch. Continue to find R2; one proposal with two names. Restore counts, switch to a guest, confirm R1 once with no sign of the presenter's personal choice. Then change the selector during a pending vote: the old result cannot take the page back.

**Review basis.** Specialists independently checked SDK discovery, View authority and the presentation. I also exercised the SDK builder's in-flight `decideGrid` against an independently ranked model for 65,536 input grids in each of nearest-first and author-first order: zero differences. That checks the pure selection function, not deployed reads. [[Decisions]] at `5d5ca8c` has the PM's updated working rules (including the commitment inside the file, separate theme, explicit adoption and guest). The full demo still needs a real integration rehearsal.

## Two small integration checks to send to the SDK lead

1. **Reproduced between the two in-flight branches, not a bug in a released SDK.** At `wt-decided` `e3efdc3`, `tags/decided.ts:decisionPlaces` returns the padded 32-byte home as `id` but the 20-byte address as `expect.id`. The `wt-poll2` draft over `5d58b75` (`integrations/biomapper/poll.ts`) requires a 32-byte home in `effect.subject.id`. I ran its actual `encodePoll → parsePoll` on a two-text-choice address poll with a synthetic nonzero address, then passed the result into `readingRefusal` with the other branch's actual home expectation. Parse accepted; check: **“the poll decides another subject”**. Using the same home's 32-byte ID passed. Normalize once to the 32-byte home for the comparison; keep the 20-byte address for input/display. I changed the last digit of the padded ID and the check correctly refused the other address. Keep that negative case. No wire change, not on the shared-topic demo path.
2. **Give the client enough evidence to say “verified.”** At `e3efdc3`, `integrations/biomapper/decide.ts:createPollReader` returns counts but drops the opened gate verdict and calls `pollResult` without the opening count basis. `openPoll` can succeed with an unknown verdict. A tally is not a verified-human claim. Preserve the verdict, publisher and tally identity from the exact decision, read the result against the opened count basis (own-chain files basis only if same chain) or refresh both together. Keep a generic tally distinct from the community's requirement for a verified-human result. Check that a failed gate read plus a responding counter cannot paint the verified badge. This is a merge check, not a claim that the client already mislabels it.
