# EFS v2 parallel work board

**Kept by:** the EFS v2 PM (`pm`). Updated from each dev's report; the top is always the current state.
**Last updated:** 2026-12-10, night.
**Rule it serves (James, 2026-12-10):** "The dev agents can use as many parallel subagents as needed… Subagents set at model and thinking level needed for the task. We need to move fast and do lots of things at once… keep everything coordinated."

#status/review #kind/review #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2

## In flight

| Stream | Where | State and what it waits on |
|---|---|---|
| **Client** (dev coordinates four Opus builders) | client-v2, main `7b40997` plus merges | |
| Panes: Overview, Wiki, Governance, File View, Preview | `feat/pane-roles` | Building. Step 1 (widths) to main under the usual rule. James picked dedicated panes |
| Files and Tagged as two linkable views | `feat/place-views` | Building. Comes to the PM as a branch (it touches links) |
| Place display names, the root shown as the chain | own branch | Building. One list of view and pane ids shared with the two rows above |
| Chains as drives, one open at a time, instant switching | own branch | Building |
| Other chains expandable without switching | not started | Waits on a re-vendor of the SDK (the sub-folders reader with the root is on SDK main) |
| Vote as its own app | not started | After the panes (Governance is its seam) and after HumanodeCon |
| **SDK** | sdk-v2, main `80bb3de` | |
| **Defect, ahead of slice d: a second save can be held by bytes it shares with an earlier one** | found 2026-12-11 by the SDK dev; **fix plan accepted by the PM, building as a PM-path draft PR** (4 to 5.5 agent hours); client part with a builder on main `9f8b225` | A new version of a file where only the end changed, saved before the first save is final, has its first part held (ALREADY_ATTEMPTED) and the save stops; so do two files that share their start, and the same bytes saved at two paths. Measured: the first part is two 8 KiB chunks on prague and shanghai and one on Sepolia's schedule, so files over 16,320 bytes (8,160 on Sepolia) are affected. The hold lasts until the first save is final: about 12 s on Humanode, about 13 min on Sepolia, about 64 s on James's test chain, and without end on a chain that mines no blocks. Ruled: a part whose every action publishes file bytes or a span is sent once its twin is COMMITTED; it is still held while the twin is on its way, because the two share the ledger nonce; every other part keeps today's guard. A repeated chunk is not free of effect (one more occurrence, an admission row and postings; the bytes, the id and every file read are unchanged; about 273k gas on prague against 6.08M for a new chunk), and this already happened after finality, so the fix removes a wait and adds no new kind of state. A held part must say which earlier attempt holds it and whether it is the same save. Client: "already being saved" only for the same content, a true message, Check again, Send comes back; live tests for the tail edit and the shared start. Open, not urgent: reusing chunks already on chain when planning a save (4 to 6 agent hours) waits on a PM ruling between skipping the chunk and keeping one occurrence of one's own; three facts about withdraw are owed first. Also raised: the SDK has no shanghai chain to test against |
| Comments that follow the file, and a time on each comment | draft PR #46 at `d7b2dfe`, run 48721083288 green | **Accepted by the PM 2026-12-10 night.** A file's thread is the path `talk` then the file's id, so comments survive a rename, a move, a second link and a new version, and work in homes and created folders. A contract can compute the same id. First comment on a file about 1.8M gas, later ones about 1.1M (before folder marks). Merges after the split-save guard (slice d). The word `talk` and this shape go on James's walkthrough list 2026-12-10 late night: the SDK dev has the new text and name rules and the link writer's new duties (percent-encode a space at either end, a final full stop, bidi controls, invisible characters; never strip or trim a text), to mirror when the contracts dev gives the sha |
| The ruled fold, switched on by the release data | draft PR #47 at `4b41f93`, not to merge before the re-vendor | On SDK main today a heart with its style mark or any joined emoji typed as a tag is refused; with the fold on it saves. Emoji vectors ride this PR. PM go given for: a tag saves its typed form as the word's name (language `und`), plans say what the fold changed, and `fitText` (on main `f0c7166`) **2026-12-11: green at `318bbc3` (run 48724583286, read by the PM), with five review fixes and the emoji vectors; stays unmerged until the re-vendor.** The fold reads joiner and style-mark removal from the data, so the word rule arrives as data plus one context rule. Six reads that throw when the fold data cannot load will answer UNKNOWN instead |
| Sub-folders reader (slice a) | main | Done, CI green |
| New folder and mark planners (slice b) | `feat/2026-12-10-folder-plans` `2fad908` | PM review done: one must-fix (a level the plan relies on but does not write has no guard) and two that go in with it; then main without a second review |
| Saves that mark their folders (slice c); cascade, repair and remove-mine (d) | `feat/2026-12-10-folder-walk`, `feat/2026-12-10-folder-cascade` | Building in parallel on b's shapes; each to the PM as a branch. Effects and docs (e) after |
| Entry result gains revision and Lens index; plain record tag target; public record publish and read | `feat/2026-12-10-records-surface` | Building; straight to main |
| Reader over the chain's by-reference and by-Type lists | `feat/2026-12-10-reference-reader` | Building; straight to main |
| The Solidity package as the published on-chain SDK | `feat/2026-12-10-solidity-package` | Building; the read half waits on contracts |
| A general property surface (set, read and list any key on any subject), labels as thin callers | **on main `3b5b6e4`** (PR #43), accepted by the PM with four changes, all in | Three key lanes (named, exact bytes, role id); an unusable label ends its own language only; the runtime's lower-casing no longer decides a key |
| The ruled word fold (NFKC_Casefold plus the white-space step) from one pinned generator | to size | Shares its generator with the contracts' refused-character table; before the release is regenerated |
| "Reviews at a place", TypeScript half | not started | After the contracts half |
| **Contracts** | contracts-v2, main `1a08a23`; the places line `fable/2026-12-10-places-recipe` at `11d62dd` (draft PR #16), **accepted by the PM**; the names branch (exact name check) stacked on it, reviewed with three changes asked | Main's release moves once, when the places line and the names are both accepted (2026-12-10 night, after James's "keep iterating"). The SDK and the client re-vendor at once. Sunday's run uses the new release only if the whole chain is rehearsed green by Saturday night; otherwise the first release, from the commit tagged `demo-fallback-1` |
| Places release steps 2 and 3 (marks in the all-authors lists, the everyone view of marks, readers say when scopes are complete, law 19 also asks for a record) | release branch `6b6a4b5` | **Accepted on the branch** by the PM (source read in full; an independent reviewer found no blocker). Dev's gate: prague 1,741 passed, shanghai 1,735 passed. Owed before regeneration: readers refuse a purpose the live index does not keep lists for (with the recipe rule), a twelve-transition table test, built-against-live equality for the mark lists, a paged everyone test |
| The places line: the recipe rule, the reader gate, the on-chain packs (EfsRead, EfsProperties, EfsFolders), the price suites, `--swap index` | draft PR #16 at `11d62dd` | **ACCEPTED 2026-12-10 night at `11d62dd`.** The blocker is closed: the tidy-up counts the whole publication, in order. The PM's run: 84 targeted tests pass; four planted faults (the original blocker among them) all fail named tests; a fresh independent reviewer could not build a publication that releases a mark it should keep. A reader answers unknown for an index recipe it cannot name. The upgrade tool is held to local rehearsal chains in code. Five library items ride on the next head (a folder's own mark is not removed while data stays; the tidy-up at a home returns nothing instead of failing; its cost for a big publication measured; remove-mine continues instead of refusing a long list; two missing tests). Ruled: the seeded root folder is retired in the NEXT release, a gate before any lasting deployment; the gas model becomes `efs-gas-model/4`. Order to the regeneration: CI speed to main, one head on the names line, the deployer split, the /4 refit, the dry run, then the PM's go. Earlier review, for the record: **not accepted yet (2026-12-10 late).** Two independent reviewers and the PM's own run (9 files, 106 tests pass). No fault in the index, the gate, the laws or the carried check. One blocker: `EfsFolders.cascade` counts what a publication removes and not what it adds, so a move to a sibling releases a parent's mark while the file sits below it. Before the regeneration: a recipe the reader cannot name answers UNKNOWN, never UNSUPPORTED; the gate also covers the lists read for TAG. The recipe rule is Etched |
| The exact name check (a word must be its own NFC, code 14; all three topic Type ids move) | draft PR #18 at `c1ad37b`, on the places line | **ACCEPTED at head `b5dd35e` (2026-12-10 night), on its run 48716541588 finishing green on both targets** (read by the PM when it ended: forge test green on both targets, the poll job and both gas jobs green; the only red steps are the two generated-file checks, expected until the release is regenerated. The deployer split and six items at `af45da8`, run 48718282849, ended the same way and are accepted). That head carries the accepted places head, the PM's eight review items on the names check and five on the folder tidy-up. No blocker from the PM's read or an independent reviewer's; six small items ride the next head. Two figures changed: the dearest word costs 3,267,813 gas to register (found by search, held by a test ceiling), and a publication holds at most 64 actions, so a tidy-up of 256 names is several publications. Corrected the same night: nothing refuses the 93 punctuation-like characters, the SDK writer included; no refusal is being added. Next: the deployer split, the gas refit to `efs-gas-model/4`, a dry run green on both targets, then the PM's go and sha for the one regeneration. The release must list `fold.json`, which the SDK needs to switch the ruled fold on. |
| CI speed | draft PR #17 at `6e7434f`, green on all five jobs | **On contracts main at `cebd2b5`** (2026-12-10 night): both small changes in; main's two runs (check 48713107531, amsterdam 48713107350) green. |
| Texts and file names keep what a person typed | branch `builder/text-raw`, on the release line | Building (2026-12-10 late night). A text is RFC 9839 "Unicode Assignables", 1 to 255 bytes; a file name refuses only the 12 ASCII characters, controls, noncharacters, `.`, `..` and the `~efs` prefix (Decisions, 2026-12-10). fold.json's bytes move; both Type ids move. The dry run reruns; the fallback is dry run 2 on `9c8505e` if it ends green (local line `8c8a1ed`, which adds `hexWord` and docs and changes no deployed code) |
| Word rule that holds whole emoji and the joiners of Persian and Indic words | **go given 2026-12-11** | Ruled on the research report (Decisions, 2026-12-11): no list of approved emoji, the IDNA2008 joiner rule in full, tag characters only as a flag, the style mark never in an id, private use refused, unassigned admitted. About 16 agent hours, one more table contract, its own regeneration after the text and name loosening (neither waits for the other). The SDK mirrors the fold and owns the one function that puts the style mark back for display; the client calls it |
| A display-name read for contracts: each language in order, then the typed form, then the word | proposed, about 2 agent hours, library only | PM: yes, and a label that is hidden or is not a text does not stop the read; it goes on to the next. The SDK reader falls back in the same order |
| Contract acceptance tests: two-contract config, folder tasks, reading a tag, reading and setting a property (a display name and an address value), gas logged | release branch, two builders (`consumer-props`, `consumer-folders`) | Six tests pass, first figures on prague from another contract: save a 32-byte file at a shared place 1,898,127; resolve its name under one author and read it 230,678; make a folder 1,421,768; list a folder of two 417,286; rename 1,129,527; tag 775,388. Properties, the path walk, the byte-range read and the Solidity twins in flight |
| Solidity read and write library, with twins of the two rules only TypeScript runs today (New folder's walk and Unpin's data rule; the child check when listing sub-folders) | release branch | With the tests above |
| Layer check page (four categories, "can a contract use it", leaks, powers an app cannot get) | docs | Owed |
| Prices: three ways to find an app's data; tags at the root; G1, G2 and G7 of the use-case matrix | builder `prices` | First figures (20 authors at one place): typed reference write 732,376, page 1,114,820; tag write 830,140, page 1,540,428; a first statement filed in the two all-authors lists 803,829 against 743,172 in neither |
| Facts for G3 to G10 (expiry, rule side effects, authorship, import stub, list coverage, names, what is replaceable) | an Opus reader | In flight |
| The reviews experiment (an app's own Type, rule and word) | dev | First run in flight |
| Word-fold generator: Unicode 18.0.0 pinned, Solidity table, JS copy, vectors and one fold JSON from one run; owned by the contracts dev, agreed with the SDK dev | builder `unicode` | Done on the real files (James said yes to the download, 2026-12-10); byte-identical to the SDK's four tables on the first run. Next: the exact normal-form check in the word rule (PM working ruling, 8 to 10 agent hours), then wiring into the word rule |
| Upgrade commands: U1 and U2 as one `--swap index` command, U3 rehearsal | builder `upgrade-tools` | Written; being brought to green |
| Not started: the seed makes the first statement; the single "File System N" version read; the written minimum | | |
| **Design (Codex)** | planning vault | Permanent names answered (`Reviews/2026-12-10-codex-permanent-names-reply.md`); links and names design next; constitution edit after the guarantee wording is final |
| **PM** | planning vault | On-chain use-case matrix written (`Reviews/2026-12-10-onchain-use-case-matrix.md`): 92 use cases, 32 needs, ten genesis-sensitive questions (G1 to G10) for the contracts dev's layer check |

## What waits on what

1. **Regenerating the contracts release** waits on: places steps 2 and 3, the contract consumer pack with its acceptance tests, the word-fold generator, the final refused list for file names (James said "revisit before freeze"; the 2026-12-08 additions `@ $ ! = ( ) [ ] ' , & +` and a leading `~` are not in the chain's name rule at `7e18e28`, and adding them is a new name Type), and anything the on-chain use-case matrix shows must be in at genesis. (The mark's word and the Type names are ruled.)
2. **The SDK's re-vendor of contracts** waits on 1.
3. **The client's re-vendor of the SDK** waits on SDK slices b, c and d (Unpin without its cascade must not reach a user). One re-vendor, as a PM-reviewed branch.
4. **Sepolia** waits on the gas refit and on 1 to 3. **Testnet 5** waits on James.
5. **Any freeze** (a lasting deployment, or a permanent name, shape, list or law called final) waits on James's deep walkthrough of how v2 works inside (his words, 2026-12-10). The walkthrough page is written: `Reviews/2026-12-10-v2-walkthrough-for-a-v1-mind.md` (section 11 lists the permanent choices for that conversation).

## Open rulings

| Who | What | Waits on |
|---|---|---|
| James | Minimum file-system guarantee | **Answered 2026-12-10: B for now**, on the condition that nothing frozen shuts C out and every known on-chain use case is accounted for. Properties are part of the floor |
| PM | The child mark's purpose word | **Ruled 2026-12-10: `efs/purpose/child-mark/1`** (James may still name another word before anything lasting is deployed) |
| PM | Tags at the root | contracts dev's cost and hazard answer |
| PM | Which all-authors lists exist from the first kept Realm | contracts dev's prices |
| PM | Rename the four storage Types, split the head word | **Ruled 2026-12-10: keep both.** Neutral names in docs and library aliases only; stands unless the layer check shows a concrete harm |
| PM | Should PROPERTY stay unjudged by the chain | contracts dev's case in the layer check |
| James | Unicode download: answered yes (to the contracts dev, 2026-12-10). Still his: the signed lane before a lasting Realm | his walkthrough |
| James | v1 SDK: merge sdk#31 (skip `web3://` mirrors that name a path, a query or another chain; the SDK half of contracts #74) | asked in chat 2026-12-10 night. A 2026-12-04 note says it ships only after he approves; his "merge all five" was given to the contracts PRs. sdk#32 (refuse a write the SDK could never read back) and sdk#33 (the same guard for removing a mirror and for the link and pin checks) are stacked on it. All held; the merge publishes nothing. **Parked:** James asked late on 2026-12-10 to keep his conversation on v2; do not raise it again until he returns to v1. sdk#31 to #33 stay held |
| James | Unassigned code points in words | **Ruled 2026-12-10: admit** (owner-rulings) |
| James | The final refused list for file names: the 2026-12-08 list everywhere in a name, or reserved by position (Codex's alternative). Real names it would refuse: `icon@2x.png`, `[id].js`, `Tom's notes (final).pdf` | the PM brings it as a plain options question with the use-case matrix |

## Where tests run (from 2026-12-10, 18:40)

James asked whether testing is the bottleneck and whether suites should run on main now and then instead of for
every small change. Measured at that hour: load 45 on 10 cores, 128 browser processes, 6 forge runs.

| Repo | Full suite in CI | Pushes to main, last 3 days | Local rule now |
|---|---|---|---|
| client-v2 | 22 min (39 spec files in three browsers) | 88 | Quick checks, plus the spec files for the change in Chromium only. No full suite locally |
| sdk-v2 | 9 min | 75 | Lint, types, unit tests, plus the integration files for the change. No full gates locally |
| contracts-v2 | 52 min (two build targets) | 29 | Builders: matching test files on one target. Full suite only at a review step, before regeneration, and in CI |

- CI runs on GitHub's machines (the repos are public, so it costs nothing) and cancels a superseded run on main.
- A red main is fixed by the next push, before new feature merges. A failure still gets a cause from evidence.
- A branch that needs the full suite before main gets it from a draft PR, not from a local run.
- `EFS/.heavy-slot/slot.sh report` shows how long heavy local runs waited and ran, so the next answer to "how much
  time goes to tests" is a number.
- Trimming, from the slowest-files lists (2026-12-10, no test dropped):
  - **contracts:** three gas-measuring suites are 94% of all test time (1,261 of 1,343 CPU seconds); the other 160
    suites take 82 seconds together. They move behind a profile and run when the diff touches `src/` or the gas
    model, on every main push, at a review step and before a regeneration. Compiling costs more than testing
    (15 to 19 minutes a build, and the Shanghai job builds twice): one build instead of two, and a CI build cache
    that release-producing jobs never use. Approved by the PM; comes as one small branch after the places line.
  - **SDK:** 463 seconds for the whole integration run, no file over 35 seconds. Nothing to trim.
  - **client:** list owed.

## Tuesday's demo (HumanodeCon, 2026-12-15)

Proposal: `Reviews/2026-12-10-humanodecon-governance-demo.md`; its section 11 is the current scope, after
Codex's review (`Reviews/2026-12-10-properties-genesis-governance-codex-reply.md`). It runs on main's release
and changes no contract.

| Piece | State |
|---|---|
| Panes (Overview, Wiki, Governance, Files, Preview) | **on main `f2c7eaf`** with governance and the vote-flow fixes; James's test client moved to it and he has a test card (`shots/2026-12-10-vote-flow/TEST-CARD.md` in the workspace). The pane layout rule is draft PR #50: the PM's run at `8dc378f` passed at 1280 to 1920 px with no file open (at 1512 both dividers moved the 100 px dragged; before, 22 and 0), but CI was **red** (11 tests): with a file open at 1280 px the file list went behind a tab. The rule is amended (below). Fixed at `5025887`: the PM's second run, with a file open, passes at 1280, 1366 and 1440 px (file list and preview each in a pane; dividers moved 64 and 63 px). The under-40-rem rule and the 2 rem squeezed-divider test are in at `1f030e0` (the PM read the diff: the rule file, its tests, the design note and two specs only); **on main at `1f030e0`** (run 48706248002 green on that commit; read by the PM) and on James's test client. James's Plain view control is in the Wiki pane's header, at its end: **on main at `d568242`** and on his test client (PR run 48710147128 green on that commit; the PM checked it at 1280, 1512 and 1920 px). **James found a bug while testing (2026-12-10 night): the mouse wheel did not scroll a view shown as a tab.** Cause: an inner box that had nothing to scroll still ended the wheel's scroll. Fixed in draft PR #54 at `21e45b4` with a test that fails without the fix; the PM confirmed it with a real wheel at 1512 and 1024 px; it goes to main first, on green. The PM's layout run had not turned the wheel; it does now. **Rules review (James, 2026-12-10 night):** every rule that limits the product is listed in `Reviews/2026-12-10-rules-review.md`; a rule stays only with a named harm. Client order after it: comments, SDK update with the named accounts (one restart; James gave a standing yes for restarts), Start a poll, the over-1-MiB cost confirm, README tables and images, Copy permanent link, several-file upload, a lens editor. **James asked for named test accounts (2026-12-10 night):** the local demo shows v1's cypherpunk names in place of Editor A and Editor B, and five more accounts (David Chaum, Phil Zimmermann, Adam Back, Tim May, James Carnley) vote and comment; scope is with the client lead and it needs one fresh-chain restart of James's test client, shared with the SDK update. Next, in order: the front-page vote (draft PR #53, the old #49 rebased), the SDK re-vendor, comments (wired on the lead's local stack: post, the same text twice refused, two authors, the 255-byte edge; heading "Discussion") |
| Governance list with four facts a poll; polls by name; verified mark | accepted by the PM; "who asked" is the publisher; on main `f2c7eaf` |
| One vote changes the look | the PM ran it at `f4b831f`: vote, change of vote, the look changing with no reload, the refusal for an account not let in. Seed changed so the two editors disagree (Dawn gradient, Paper); the same state was added to James's running chains by four transactions, no reset |
| Narrow windows (1280 to 1512 px) | three PM findings fixed on main `f2c7eaf`: the Wiki in front where it shares a pane, the themed README wraps to its pane, a vote's status goes when the account changes |
| Front-page poll (`wiki.poll.json`) | **on main `6730da6`** (2026-12-10 night; PR #55, run 48717164843 green on all four jobs), and James's test client is on it. The PM ran it at 1024: Governance in front with three polls, "Start here" shown on one vote, the Wiki shows that page and names the poll. Next on main: the keyboard-scroll fix and the removal of the theme's frame and caption (draft PR #56) |
| PDF and web-page previews | RULED by James 2026-12-10 night: yes. A web page runs in a sandbox when its preview opens, as in v1 (no press, no scripts-off mode). Builder started; PDFs first. The lead is closing one hole v1 did not have: the sandbox page on our own address renders only when it is sandboxed and takes content only from the app **Built locally (2026-12-11), five commits, lands as its own draft PR after the lens branch:** PDF in the browser's viewer from verified bytes with the type forced by the app; a web page runs when opened in a sandbox frame that allows scripts only and refuses unless it is framed and opaque; a scripts-off fallback only when the sandbox does not answer in 4 s, with the reason shown; a name bar with previous and next, and Details as one quiet line at the foot. Stated limits: a sandboxed page can still learn the reader's IP address through WebRTC and can keep the CPU busy; Safari not yet checked by hand; the wording about wallets is being made exact (a wallet extension may inject into any frame) |
| Names for addresses | RULED by James: ENS, then EFS name, then a list built into the client, then the address; the twenty v1 names show on every network ("global community owned fun accounts"). Built on the personas branch at `6013c4c` with ENS and EFS as stubs; the dev wallet that signs as them stays local-only. The PM runs it with the comments PR. EFS-name and ENS reads are being sized by the SDK dev **Accepted with draft PR #57** (the PM saw the names beside the asker, file owners, comment authors and in the dev account list) |
| Lens picker | James asked where it is: v2 had none. Moved up to land right after Start a poll: a header control that says whose view this is, an editor (add, remove, reorder, reset), "Add to my view" wherever an account is named. Builder started; draft PR, full run and a PM hands-on run before main 2026-12-11: editor built locally. Confirmed by the PM: the order is you, then the place's owner, then the list, stated in words; your list replaces the site's, so every account is removable; an emptied list means everyone; the cap comes from the reader's limit of 64 |
| Start a poll | builder started (form, gate per network under honest labels, save through the usual review, a live test that starts a poll and votes on it) 2026-12-11: built locally with file choices, in the integration branch with the lens editor and the path bar. **PM ruling: a choice may be text only** (a plain Yes or No question); the rule is per winner: a poll's effect is its winner's file, and a text choice winning changes nothing. The SDK makes a choice's file optional (2 to 3 agent hours, the format stays `efs-poll/1`, no contract change) and takes over the poll helpers the client wrote locally (about 6 agent hours) |
| Comment thread under a poll | BACK IN (James, 2026-12-10 night: "some sort of comment system on the votes for the demo. It doesn't have to be perfect."). Shape: a comment is a short text record tagged with the thread's topic `<place>/talk/<folded poll name>`, one save (the spike measured about 880 eHMND). The SDK builds a general planner and read (`planTextTag`, `textsAt`); the client calls it a comment and shows "Discussion (preview)" under each poll. Plain text, at most 255 bytes, newest first, no Hide, nothing claimed that is not true. Three seeded comments. The earlier cut (file-per-comment costs and the missing all-authors list of entries) stands as the reason for this shape. **SDK part on SDK main `b3f9792`** (PR #45, CI green on that commit): the PM read it whole and planted four faults; the fast tests caught three, and the fourth (a partly read page reported as whole) is now a pure function with its own test, re-checked by the PM on main. A row whose authors were not all read carries a way to read on (`textAuthorsAt`). A first post on a new thread is 0.156 of the single-send cap. The quoted price runs 1 to 3% under the real cost; that gap is with the contracts dev for the gas-model refit. Client part: being wired on a local stack; it moves shared transcripts, so it gets a draft PR and a full run before main **PM hands-on run of draft PR #57 at `59639c7`, 2026-12-10 late night: ACCEPTED; to main when its two e2e jobs end green, then James's test client restarts.** Run at 1440 and 1280 in the PM's own copy: both seeded threads read back; a 93-byte comment with a rainbow flag, a family, a skin-toned thumbs up, a heart and Arabic posted from a named dev account with one approval and read back identical; the same text again answered "You've already posted this here."; the byte counter was exact at 255 and 256 with a 25-byte emoji at the end. One finding to fix before Saturday: comment records show in a folder's tag list as nameless files (a raw id with a file icon, first on the front page) and opening one gives a format error; they should show their text and author and open to their thread **ON MAIN `9f8b225` (2026-12-11): PR #57, run 48724822428 green on all four jobs, read by the PM; James's test client restarted and re-seeded on it by the lead (his earlier test state is gone).** The tag-list finding is fixed locally (`925c8ad`): a comment row shows its text and author with a comment icon, sorts after files and folders, and opens to its text with a link to its thread; it lands as its own draft PR after previews. Two SDK asks from it are sized and queued: `openObject` answers RECORD with the Type for a record that is not a file (1 agent hour), and `textsOf(ids)` reads a text by id (2 agent hours) |
| Emoji and right-to-left text shown as written | built locally 2026-12-11 (11 commits, head `7506b63`), queued after previews and the comment rows; the PM reads its tests and runs it by hand when it is a draft PR. On today's pin every emoji tried saves and shows as one picture in a comment, file name, folder name, tag name and README in three engines, except Scotland's flag (refused until the contracts release) and joined emoji as a tag's word (refused until the word rule ships; 15 acceptance tests wait as fixme). A family-emoji file's link opens in three engines, percent-encoded. A person's text is drawn in its own isolating element, balanced for display, clipped to its box, with a quiet mark listing code points that cannot be seen. Three PM points back to the lead: a copy from the page gives the stored text; a file saved to disk keeps emoji whole; private-use characters in a README are shown, not replaced. Not checked: what a browser's address bar draws |
| Proposals from others | dropped from Tuesday; needs its own design |

Cut line: on James's test client by Saturday night, real run Sunday, rehearsal and a recording Monday. The
client lead moves James's test client (James asked it to, 2026-12-10), only to a commit whose CI is green.

How the demo is protected (PM, 2026-12-10 late night; replaces the pin freeze after James's "We need to keep
iterating especially with all of our data model changes"):

- The client follows SDK main: a re-vendor at every SDK milestone, at least once a day while the data model
  moves. Each is a PM-reviewed branch with a full CI run. The first goes straight to `b3f9792`
  (text tags) and wires nothing new: the accepted call-site commit `a6e3b7c` plus one vendor-only commit, pushed as one
  branch after the front-page vote, so James's chains restart once, not twice. The SDK tarball's hash the lead reports
  equals the SDK dev's own pack; the PM checks the tarball itself on the pushed branch.
- The demo is protected by a tag, not by a freeze: the client commit with the first re-vendor, green on main, is
  tagged `demo-fallback-1`. It runs on the first release.
- SDK main is safe against the release on contracts main at every commit. The folder-walk and cascade slices
  stay on their branches until the check that reads what the live index keeps is in the same merge.
- No client surface calls the folder-mark writers until those slices land.

Folder marks, the tidy-up after a remove or move (PM, 2026-12-10 late, on the SDK dev's design and its reviewer's
finding): releases that follow are never stored ahead. Each step is planned from a fresh read, deepest first; a
repair read plans the next one; depth never refuses. A stored release could hide a file saved in between. The
invariant, tested by name: between any two sends of a plan, no entry sits in a folder that does not show because
of that plan. The contracts library's twin (`EfsFolders.cascade`) gets the same shape. The SDK dev and the contracts dev have
agreed it (reported 2026-12-10 late): the tidy-up also stops at a mark the same publication states, and a reader answers
unknown, never empty, for an index recipe it cannot name, on tag lists as on mark lists. The SDK's slice (d), draft
PR #44, is being rebuilt to match and stays off main until the recipe check ships with it.

A real window, found by the review of the contracts tidy-up and proved by the SDK dev with a failing test (2026-12-10
night): a save sent in parts lands its folder marks first; a tidy-up from the same author's other device, between the
parts, releases those still-empty marks; the data then lands in a folder that does not show. The read-set guard did
not cover it. Being built in slice (d): each later part checks, at send, the marks an earlier part wrote and it relies
on, refuses unsent with a named code when one moved (the save is planned again), and otherwise pins them so the chain
refuses a move in between. PM conditions: it never refuses for depth; the refusal names the part and the place; the
failing test becomes the passing proof. A contract avoids the window by running the walk in the same transaction as
the data.

Cost to carry to James when the new release is rehearsed: with folder marks, a comment that also makes its thread uses
3,630,066 gas (three new words and three marks), against 2,577,826 without marks; each new author pays for their own
marks at the thread's levels on their first comment there. The SDK dev owes the figure for a later author's first
comment at an existing thread.

Pane layout rule (PM, 2026-12-10 night, from a run at 1512 px where the Wiki's box was 226 px and two dividers
moved 22 px and 0 px): a pane stands alone only when every pane then on screen gets its ideal width. If they do
not fit, Overview shares a pane with Wiki as tabs, then Governance joins. Minimums are what a drag may go down to,
never what the default is built from. Every divider shown has real travel and a name that says what it resizes.

Amended later the same night, after the first build of it (draft PR #50) failed CI: built strictly from ideals, the
rule put the file list behind a tab at 1280 px whenever a README and an open file were on screen. So: Files and the
Preview never join the reading group while the window holds the reading group, Files and the Preview at their
floors; the shortage comes out of the reading group first, then the Preview, then Files. Floors are the last resort
before anything a person is working in goes behind a tab. Which tab is in front when the person has not chosen:
the start folder's poll, else the README's Wiki, else a poll's Governance, else the Overview.
Under 40 rem of pane area there is one pane at a time, every pane a tab (measured at 600 px: a 14 rem Preview beside
a 23 rem tab group left neither readable). A divider's travel never wins over keeping Files and the Preview in
their own panes.

Re-read rule for a setting poll (PM, 2026-12-10 night): a winner read successfully stays shown while a re-read
is in flight; if that re-read fails for now, it still stays, labelled as what the chain last said, with Try
again; only with no successful read does the place show its default. A poll or Lens change keeps nothing. Polls
are read again when the window regains focus, never on a timer.

Testnet 5 budget (PM, 2026-12-10 night): the front-page poll and its two pages add about 7,900 eHMND to the real
run (approved). Three seeded comments come on top (about 880 each, the thread's first dearer; the seed's plan
total is owed to the PM). Roughly 16,000 stays above one full run before them.

Turnout ("2 of 60 verified humans") is dropped: Biomapper has no count read. The poll's own count is shown.

Codex answered the handoff's section 7; the PM's dispositions are the handoff's section 8. Property keys have a
PM working ruling (named keys are folded segments joined by `:`; exact bytes and exact role ids stay reachable).

## Rules for parallel work (all three devs)

- No cap on the number of subagents. Model and effort by task: Opus to build and to review code; Sonnet or Haiku to search, read logs and make mechanical edits. Fable subagents only where the task needs the extra power, such as a second read of a law, the index or the kernel (James, 2026-12-10: "if we think something needs Fable then we should just do it"); Opus otherwise, since the PM and the contracts dev share one Fable limit.
- Every builder has its own worktree in the dev's durable folder (never `/tmp`), commits before every long step, and never pushes to main, calls `gh`, or messages another session. The dev session does those.
- The dev reads every builder's diff before a merge. One merge to main at a time; CI read after each push.
- Heavy runs take a slot: `EFS/.heavy-slot/slot.sh run <who> -- <command>` (three at once across all devs; the rest queue; `slot.sh status` shows who holds what). Heavy means a Playwright run of more than one spec file, a forge build or test over the whole tree, a full integration suite. This replaced "start only under load 20" on 2026-12-10 at 18:30, when the load reached 36 with three Playwright suites and seven forge runs at once. One Playwright run per slot, workers capped at 3. WebKit trace screenshots, screencast and video stay off.
- Shared files have one writer: recorded transcripts and fixtures, the vendored bundles, release files. Builders do not regenerate them.
- Fixed ports by range. Reserved: James's test client 5390 and chain 18645; the PM's review copy 5391 and 18646. Client dev: 5400 to 5499 and 18700 to 18799. SDK dev: 18800 to 18899. Contracts dev: 18900 to 18999.
- Still a branch to the PM before main: consensus code, routing and links, stored data, the seed, the SDK pin. Send the branch and keep the other streams moving.
- A need from another repo goes in the report to the PM; it is not worked around locally.
- One report per merge or milestone, no acks. Each report ends with the dev's streams in flight: name, branch, blocked on.
