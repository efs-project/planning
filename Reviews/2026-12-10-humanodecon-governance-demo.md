# HumanodeCon demo: people voting on their community home

**Date:** 2026-12-10
**Status:** PM proposal for James, with questions out to Codex; nothing here is ruled
**From:** `pm`, Claude Fable 5.2, session `v2-m1-integration`
**For:** the Tuesday 2026-12-15 HumanodeCon demo (online; James shows it, nobody votes live)

#status/review #kind/review #repo/planning #repo/client #topic/efsv2 #topic/demo

## 1. What James asked

James, 2026-12-10:

> It's hard for me to do the full voting test yet. But we also need to think about what we will present on Tuesday.
> Right now we can vote on a theme but it doesn't really change anything. I asked the client dev for a governance
> pane. But we need to think about the entire workflow and what would be impressive to show. Voting on theme and
> maybe other settings. How do we decide who gets to vote? Who is a member of /humanode/? Everyone? That'd be an
> easier demo and global democracy is a good leader but we should be explicit about that. We also need a list of
> governance polls which might need data structure work. Are there different types of votes? End times for votes to
> apply them? Dynamic seems good for now and simpler. I just want us to think about this deeply for a sec and ensure
> we are building something that makes sense to people and shows off that what we are doing is valuable. People
> voting on parts of their community home. (There's all kinds of extra stuff like a comment thread system under
> votes people can use... but that involves KEL work and displaying users and their comments etc... but would be
> great to include in the demo even if some stuff isn't fully baked yet. A simple comment thread system would be
> easy to implement if we ignore spam and griefers.)

## 2. What exists today (checked in client-v2 main `1425bd2` and the vote records)

- **A poll is an ordinary file.** A folder entry named exactly `view.poll.json` is that folder's poll. It is a
  client convention, not a chain rule.
- **Votes are counted by a small contract** (GatedPoll) that asks a second contract, the gate, whether an account
  may vote. The gate we use answers "is this account a verified unique human in Humanode's Biomapper". One
  account, one vote; a vote can be changed or taken back at any time. Reviewed; James deploys both on Humanode
  mainnet. One counter serves any number of polls.
- **The winner applies at once.** The leading choice is a view settings file naming a theme, and the client
  restyles the folder's own area with it. No votes: the curator's first choice. A tie: the earliest listed.
- **Why it "doesn't change anything":** the vote and the area it restyles are not on screen together, and the
  demo accounts start out agreeing. The Governance pane beside the Wiki pane (in build) puts them side by side.
- **Whose poll counts:** the poll file is read through the reader's Lens, so a poll governs a place only for
  readers who already follow its author (the site's default editors).

## 3. The one sentence

**A community home that nobody owns, where verified humans, one vote each, decide how it looks and what it shows,
with no server and no admin.**

That is Humanode's own idea (one human, one vote) applied to a shared place, which is what only EFS has.

## 4. The model, in plain words

Every poll answers four questions, and the Governance pane should show all four on each poll:

| Question | Answer for Tuesday | Where it lives |
|---|---|---|
| **Who asked?** | A curator of the place (an author the reader already follows) | The poll file's author |
| **Who can vote?** | Every verified human. Say so in those words | The gate the poll names |
| **What does it decide?** | A setting of this place (its look, its front page), or nothing: a plain question | The poll file |
| **When does it apply?** | Now. It is a standing poll: the leading choice applies and votes can change | No end time |

Two things follow.

**"Who is a member of /humanode/?" has an honest answer today: there are no members.** A shared place belongs
to nobody. What makes it a community is two lists: the editors a reader follows (the Lens), and the rule each
poll names for who may vote (the gate). For Tuesday the rule is "every verified human", which is the easy demo
and the strong claim. Because the rule is named per poll, a members-only rule is a different gate later, not a
redesign. The natural later form: curators tag addresses as members, and the gate reads that tag on chain.

**The chain of authority is: editors ask, humans answer.** The curator picks the question and the choices;
verified humans pick the answer. That is worth saying out loud in the demo, because it is true and it is what
keeps a hostile vote from doing more than picking among choices the editors offered.

## 5. Answers to James's questions, with a recommendation each

1. **Who votes?** Every verified human, stated on every poll ("Open to every verified human · one person, one
   vote"). If a cheap read exists, add turnout ("2 of 60 verified humans"); the SDK dev is asked whether it does.
2. **Types of vote?** Two, by what the result does. A **setting poll** changes the place (its look today). A
   **plain poll** only shows its result. One way of counting for both: pick one, most votes wins.
3. **End times?** None for Tuesday. Standing polls are simpler, are built, and suit settings. A closing time
   that the counter enforces is the right later design for decisions that must be final (money, membership); it
   needs a new counter, so it stays out of this demo.
4. **A list of polls?** Yes, and it needs one small stored convention, in section 6.
5. **Other settings?** One more, and make it content, not paint: **which page greets visitors** (the Wiki
   pane's front page). Changing what the home says is a stronger demonstration than changing its colours.
6. **Comments?** Possible without any new chain structure, in section 7. Treat it as the stretch goal.

## 6. The list of polls (the data-structure question)

Today one fixed name finds one poll. Three ways to find many:

| Option | How | For | Against |
|---|---|---|---|
| **A. By file name in the place** | Every entry named `<something>.poll.json` in the place is a poll | No new structure; nothing moves; a poll stays a visible file with a link | Polls sit among the other files |
| B. A `governance/` sub-folder | Polls are the entries of `/humanode/governance/` | Tidy; a stable link to "this place's governance"; room for each poll's discussion | Moves the existing poll, its seed and its tests days before the demo |
| C. A list kept as a setting | The place has a property naming a list of polls | Ordered by the curator | A second file to keep in step; nothing shows a new poll until the list is edited |

**Recommendation: A for Tuesday, and ask Codex whether B is the lasting form.** Either way three rules hold:

- **The name says what a poll decides.** `view.poll.json` decides the look; `wiki.poll.json` would decide the
  front page; any other name is a plain poll. Because the Lens picks one file per name, two polls can never
  both claim the same setting.
- **Polls by authors the reader follows are the place's polls. Polls by anyone else are proposals.** "View
  everyone" already shows other people's entries at a place, so a stranger's poll file appears as a proposal
  and never applies. An editor can adopt it with the existing "Use this version" action. That is the whole
  proposal workflow, from parts that exist.
- **Longer term, a setting's value may be a poll.** Then any setting can be put to a vote without a new
  convention per setting. This is a question for Codex against the settings design, not Tuesday work.

## 7. Comments (stretch)

A discussion can be built from what the chain already keeps, with no new contract and no new list:

- **A thread is a shared folder, shown as a conversation.** For a place `P`, its discussion is the shared path
  `P/talk/`, and a poll's is `P/talk/<poll name>/`.
- **A comment is a small text file saved there** by its author, with a generated name. So every comment has a
  link, an author, a time, and can be edited or taken back by its author.
- **Reading a thread is "View everyone" at that folder,** newest last, with the text shown inline.
- **Moderation is the Lens:** an editor's "hide" on a comment hides it for everyone who follows that editor. No
  one can delete it, and a reader can always look without the editors.
- **Spam has a Humanode answer:** show the verified-human mark beside each author and offer "verified humans
  only". The check is the one the poll already uses.
- **Showing people:** a person's name is the display-name property on their own address (in build), then the
  short address. This needs none of the key-rotation (KEL) work; that matters when a person has several keys.

Cost: one comment is one file save, about 1.9 million gas, which at Humanode's fixed fee is about 1,350 test
coins. Five seeded comments fit inside the loan. On a chain with ordinary fees the same save is cheap. A lighter
shape (a short text record tagged to the thread, roughly a third of the gas) is the alternative Codex is asked
to weigh; the file shape is recommended for the demo only because it reuses the most finished client work.

## 8. The demo, start to finish (about eight minutes)

1. **The home.** Open `/humanode/` on a plain static site: Wiki, Files, Governance. "No server. This is read
   straight from Humanode."
2. **A poll.** "Which look should the library use?" with the live count, "Verified unique humans (Humanode
   Biomapper)", "Counted on Humanode", "Open to every verified human", "Standing poll".
3. **Vote.** Choose Paper with a verified wallet. The home changes beside the vote. "No admin applied that."
4. **Refused.** Switch to an unverified account: no Vote button, and the contract would refuse it anyway.
5. **A second decision.** "Which page should greet visitors?" Vote, and the Wiki pane shows the other page.
6. **A proposal.** Someone outside the editors has put up their own poll; it shows as a proposal, and an
   editor adopts it in one click.
7. **Discussion** (if built). A few comments under the poll, by named people with the verified mark.
8. **Close.** Each piece is a file with a link; a contract can read the same count; who may vote is a rule
   the community can change.

## 9. What it takes

| Piece | Owner | State | Needed for |
|---|---|---|---|
| Governance pane beside the Wiki pane | client | In build | Steps 2–3 |
| The four lines on every poll (asked by, who can vote, decides, standing) | client | New, small | Step 2 |
| List of polls by name; plain polls | client | New; convention in section 6 | Steps 2, 5 |
| Front-page poll (`wiki.poll.json`) and its seed | client | New | Step 5 |
| Proposals section (other people's polls, adopt) | client | New; reuses adopt | Step 6 |
| Discussion thread at `talk/` | client | New; stretch | Step 7 |
| Verified-human mark beside a name | client, SDK read exists | New, small | Steps 4, 7 |
| Turnout figure | SDK | Asked: is there a cheap read? | Step 2 |
| Vote contracts | contracts | Reviewed; no change | All |
| The real run (Testnet 5, two contracts on mainnet, a verified wallet) | James | Not yet run | Everything live |

**Order and cut line.** Pane, four lines and the poll list first; then the front-page poll; then proposals;
then discussion. Whatever is not on James's test client by Saturday night is cut. Sunday is the real run,
Monday the rehearsal and a recorded copy of the demo as the fallback. Nothing here changes a contract, the
vote's counting, or anything the chain stores permanently beyond ordinary files on a test network.

## 10. Open

**For James:** yes or no to the eight steps as the demo; the name of the discussion folder (`talk`); whether
the front-page poll is the right second decision.

**For Codex** (asked in `[[2026-12-10-pm-to-codex-handoff]]` section 7): the lasting home for polls (A or B);
whether "a setting's value may be a poll" fits the settings design; the right lasting shape for a comment;
anything in sections 4 to 7 that we would regret after a lasting deployment.

## 11. After Codex's review (2026-12-10 night)

Codex's reply is `[[2026-12-10-properties-genesis-governance-codex-reply]]` section 3. What changes above:

- **The sentence (section 3)** overstated. Better: *a community home on a shared path, where people Humanode has
  verified as unique, one vote each, decide how it looks and what it shows; nobody applies the result by hand and
  no server holds it.* Two parties still matter and the demo says so: the curators who posted the poll and its
  choices, and Humanode's Biomapper, which decides who counts as one person.
- **"Who can vote"** names the verifier and the generation: one counted choice per wallet that Biomapper has
  verified in this generation. Votes are public and can be changed. The page says a vote is public before it is
  sent.
- **Who asked and who selected are two facts.** The poll's publisher asked. The curator whose entry the place
  shows selected it. They are the same account in the seed and need not be.
- **Proposals (section 6, step 6) leave Tuesday's demo.** "Use this version" adopts a version of the same file;
  it is not yet a full path from a stranger's poll to the place's poll, and that path deserves its own design.
- **Comments (section 7) are scaffolding.** Small files under `talk/` are fine to show; they are not the lasting
  shape, the thread's name is not a lasting identity, and the Hide button is not presented as moderation.
  A comment costs about 1,350 eHMND on Testnet 5, so the seed carries a handful, not dozens.
- **Order of work:** one real vote that visibly changes the home, then a second reader seeing the same result;
  then the front-page poll; then comments. Anything not green on James's test client by Saturday night is cut.
- **Lasting model, not for Tuesday:** a setting whose value points at a poll, one level deep. Unruled.

Released to the client lead on 2026-12-10: the list with its facts, polls by name, the verified mark, the
front-page poll, and the comment thread as the last stretch. James can cut any of them.


### 11.1 Later the same night: comments are cut from Tuesday

The client lead's first check found that the first release keeps no all-authors list of the entries at a place.
A thread of files under `talk/` (section 7) would show each reader only their own view's comments and report the
list as complete. That shape is withdrawn, and a thread limited to the reader's view was refused.

A second shape was spiked on a copy of the Testnet 5 state: a comment as a text file tagged with the thread's
topic, read through the tags Everyone reader. The read works (five comments by three authors outside the default
list, in pages, never "none"). It failed the two limits set for it: a comment costs about 1,640 to 1,960 eHMND
(2,943 for a thread's first), a single save needs an SDK planner that does not exist, and the build is about 7
agent-hours. So Tuesday shows the vote, the second reader and the front-page poll. Comments get their own design
afterwards; the spike's scripts and figures are in the workspace under `shots/2026-12-10-comments-spike/`.

### 11.2 Later still: comments are back, in the tagged-text shape

James asked for "some sort of comment system on the votes for the demo. It doesn't have to be perfect." So the
thread returns in the cheapest shape the spike measured: a comment is a short text record (at most 255 bytes, no
line breaks) tagged with the thread's topic, `<place>/talk/<folded poll name>`, in one save. Everyone's comments
are read through the tags Everyone reader, newest first, in pages. On a poll gated by verified humans the default
shows verified accounts and a switch shows everyone. There is no Hide and no moderation wording, and the composer
says a comment is public and permanent. The heading reads "Discussion (preview)". Section 7's file-per-comment
shape stays withdrawn; the lasting design for comments is still to come after Tuesday.
