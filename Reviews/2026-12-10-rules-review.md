# Rules review: what limits the product, and whether it should

**Date:** 2026-12-10 (night). **By:** the PM, at James's request. **Status:** working list; James decides anything marked "James".

James, verbatim: "there have been many times today where something I've had to fix was because of a random rule you made. What other rules are there? Try not to make rules unless they are really justified. I want this to work well and be useful AND INTERESTING. So let's review the rules and ensure we are kneecapping ourselves needlessly".

**The test from now on.** A rule that refuses, hides, hedges or renames something stays only if someone can name the concrete harm it prevents: lost money, spoofing, a privacy leak, or a write that confirms and never shows. Caution and taste are not reasons. The PM does not add a rule on top of something James asked for.

**How this list was made.** Three independent readers went through client-v2 (about 290 places that cite a PM rule, plus limits with no citation), sdk-v2 and contracts-v2 at their mains. Their full tables are local files beside the repos: `shots/2026-12-10-rules-review/client-sweep.md`, `sdk-sweep.md`, `contracts-sweep.md`. The PM spot-checked the rows used below in the code. The SDK and contracts also keep their own registers of numeric limits (`sdk-v2 docs/design/limits-0.1.md`, `contracts-v2 docs/LIMITS.md`).

## 1. Reversed by James on 2026-12-10

| Rule | Whose | Now |
|---|---|---|
| Generic "Editor A", "Editor B" in the demo; nobody real named | PM, 2026-12-06 | v1's cypherpunk names; five more accounts vote and comment |
| No seeded comments under Hal Finney or Tim May; the library's text names no person | PM, 2026-12-10 | Withdrawn: "Hal Finney is in. He's important and it's actually honoring him." |
| A line saying the votes and words are not those people's | PM, 2026-12-10 | Dropped: "Just a list of cypherpunk names is fine. People aren't dumb." |
| Comments cut from Tuesday's demo | PM | Back in |
| The client's SDK version frozen until Tuesday | PM | Lifted; the client follows SDK main |
| A pane stands alone only at its ideal width | PM | Amended; Files and the Preview keep their own panes |
| Ask James before every restart of his test client | PM | Standing yes: "A reset / restart is okay. Okay in the future too without waiting on me." |

## 2. PM rules withdrawn in this review (no concrete harm named)

| Rule | Where it bites | Now |
|---|---|---|
| The themed page sits in a dashed frame under a caption explaining it | The folder's front page | Frame and caption go; in build. The real control stays: a theme cannot load from outside, paint outside its area, or hold the app's buttons and costs |
| On a verified-humans poll, comments show verified people only by default | A thread looks empty | Everyone by default, a Verified badge, the filter kept; in build |
| "Posted by more people than shown" with no way to read on | Discussion | "Show more"; in build |
| "Copy permanent link" put off until after the demo | A readable link can open a different file for another reader | Being sized (small) |
| README Markdown: images show as their alt text, no tables | READMEs | Verified EFS images and tables; raw HTML stays text. Being sized |
| Over the 1 MiB default a file is refused unless a setting is raised | Uploads | Show the cost, the person decides; about 2 agent hours |
| A suggested view (`@…` link) is ignored at a shared path | Sharing "see it as I do" | Not a rule any more; it is unbuilt work. To be sized after Tuesday. What stays: a sender's view never silently becomes the reader's own |
| Shared-path links off by default in the SDK "until James confirms the model" | Any app using the SDK | He ruled places on 2026-12-08: default on at the next SDK change |

## 3. Gaps, not rules: what would make it more useful and interesting

| Gap | Size (agent hours) | State |
|---|---|---|
| Start a poll from the app | 5 to 6 | Next after comments and the named accounts |
| Over the 1 MiB default: show the cost, the person decides | 2 | After Start a poll |
| README tables | 2 | Queued |
| README images, when the image is a verified EFS file | 4 | After tables; no change to the page's security policy is needed |
| "Copy permanent link" on a file | 2 | Queued |
| Several files in one upload, one review | 4 to 5 | Queued |
| A lens editor: add, remove, reorder whose view you read; "Add to my view" wherever an account is named | 6 to 8 | Queued; every read depends on the lens, so it gets a full test run of its own |
| A time on each comment | 2 to 3 in the SDK, 1 in the client | Sized; no contracts change |
| Comments that follow the poll (keyed on the file, not the place), so they work in homes and created folders too | 1 to 2 in the SDK, 2 in the client plus a re-seed | Go given; the PM reviews the key's shape; switch before the public run |
| Longer, multi-line comments | About 9 on contracts, then SDK and client | Next release; see section 5 |
| Polls with a description or a closing date | Not sized | The poll file admits a question and choices only; it needs the format first |
| Authoring as a Safe or other contract account | Not sized | The SDK writer assumes a key account |
| A new folder several levels deep in one step; "Link to my collection" | Not sized | v1 had the first; the SDK has the second |

The client's order (changed 2026-12-10 night after James asked where the lens picker is, and ruled previews): comments, the SDK update with the named accounts (one restart), then PDF and web-page previews, Start a poll and the lens editor as the top three, then the cost confirm, tables, images, Copy permanent link, several-file upload, and the switch to comments that follow the poll.

## 4. Held for James: old holds that block features

| Held item | What it blocks | The PM's read |
|---|---|---|
| "Everyone" for folder listings (v1-parity T9) | Seeing what people outside your view put in a folder | James ruled on 2026-12-03 that everyone is one more lens, last. The hold looks stale; what is left is the wider all-authors list on chain |
| Display names (T10 ENS, T11 EFS names) | Everything public shows hex addresses | **RULED 2026-12-10:** ENS, then EFS name, then a list built into the client (the cypherpunk names), then the address. The list is being built now; EFS names are being sized |
| PDF and HTML preview (F17) | Whitepapers and web games open only as "Save a copy" | **RULED 2026-12-10: yes to all three** (PDF in the browser's viewer; web pages with scripts off; scripts on after a press). Top priority beside Start a poll |
| Files at a publisher's own https address need a click per host | Seamless web-hosted files | The harm is real but small: that host sees the reader's IP. One click is cheap; James's call |
| Offline use and install (two questions queued) | An installable app | Deferred on purpose |
| Phone wallets (WalletConnect) | Mobile | Needs a third-party relay; James's call |

## 5. Chain choices a person would feel (nothing is frozen; all for the walkthrough)

| Rule | Value | Source |
|---|---|---|
| A short text (`text/1`) is one line, at most 255 bytes | Comments use it today, so a comment is one line of 255 bytes | Designer's choice: "a label is one line". Right for a label, wrong for a comment. **PM, 2026-12-10 night: longer, multi-line comments come as a second text Type in the next release.** It is additive on a live deployment, so waiting loses nothing, and its grammar is permanent with four questions for James (which line breaks, direction marks, normal form, plain or marked up); the contracts dev writes the note. Measured alternatives, not taken: a comment as a small file costs 2.1 to 3.4 times as much and two wallet prompts; a bare bytes record costs the same as text but the chain checks nothing about it **PM working ruling, 2026-12-10 late night: "one line" is dropped from the chain rule.** A text becomes 1 to 255 bytes of RFC 9839 "Unicode Assignables": tab and line breaks are admitted, and so are bidi controls, invisible characters and tag characters; only the legacy controls and the noncharacters are refused. The 255 bytes stay (the Type's shape); the longer comment Type is still its own later design. For the walkthrough: is a line break in a 255-byte text what James wants (the PM's reading of "as raw as we can keep it" is yes) **RULED by James 2026-12-11: one line stays.** "No line breaks in short texts seem good for this humanode demo. Line breaks and markdown and such in later dev is good when we have time to design it and the UI better." The PM's admission of line breaks is reversed; a tab stays admitted |
| File and folder names refuse `/ \ # ? %` and seven more (`< > " : * ;` and the vertical bar) | | James ruled the principle; which seven is the designer's pick. A longer proposed list (`@ $ ! = ( ) [ ] ' , & +`) is not built |
| A name may not end with a full stop or start with `~efs` | | Not James's ruling **PM, 2026-12-10 late night: the full-stop rule is struck** (it was the PM's own; the link writer percent-encodes a final full stop). `~efs` stays: those are the system's own entries. Also struck from names the same night: bidi controls, invisible characters, white space at either end. A name now refuses only the 12 ASCII characters, controls, noncharacters, the whole names `.` and `..`, and the `~efs` prefix (Decisions, 2026-12-10) |
| A tag or folder word uses only `a-z 0-9 - _ .` from ASCII | No capitals, spaces or other punctuation in the word itself; a label carries those | James ruled it |
| A word may not start with `-`, end with `.`, or look like an address | | Defaults, "not a ruling" |
| A word drops invisible joiners and emoji style marks | A joined emoji typed as a word (rainbow flag, a family) is saved as its parts, and a Persian or Indic word typed with its joiner is saved without it. The typed form can live on in the word's name. Two spellings that differ only by a joiner are one word. Run by the SDK dev 2026-12-10 night (`shots/2026-12-11-emoji-vectors/` in the workspace): on SDK main today a heart with its style mark, a keycap or any joined emoji typed as a tag is REFUSED (code 7); once the ruled fold is switched on with the new release it folds and saves. PM go the same night: a tag whose typed form differs from its id also saves the typed form as the word's name (language `und`), so an emoji tag shows as typed | James's ruled fold (Unicode's matching rule, 2026-11-26) does this; the chain refuses a joiner in a stored word. PM working ruling 2026-12-10 night: keep it, since refusing instead would refuse correct Persian plurals and every joined emoji. Alternative for the walkthrough: a word rule that admits a joiner where it shows (between emoji, after a virama, between joining Arabic letters), as domain names have done since 2008; the contracts dev writes its cost **Sized by the contracts dev 2026-12-10 late night, not built, waits on the research report:** keep a joiner between two pictographs (Unicode's grapheme rule, no list of approved emoji, so next year's emoji work), keep the joiners in letters where IDNA2008 allows them (Persian, Indic), keep tag characters only as a flag, keep dropping the emoji style mark so an emoji has one id (the reader puts it back when showing). About 16 agent hours in contracts, a new table contract (the word rule is 1,829 bytes from the size limit), about 76,000 gas more for a family of four with skin tones than an ASCII word of the same length **RULED by the PM 2026-12-11 on the research report (working ruling; Decisions, 2026-12-11): build it.** A word keeps a joiner between pictographs, the joiners Persian and Indic words need, and tag characters inside a flag; it still drops the emoji style mark, so an emoji has one id. No approved list. The row's title is now only true of the style mark |
| A text (a comment, a display name) refuses every tag character | The flags of England, Scotland and Wales are built from them, so those three flags are refused in a comment or a name. File names are documented as allowing tag characters anywhere. Confirmed by the SDK dev's run: a text refuses the flag of Scotland (code 23), a file name takes it; every other emoji on the list is carried whole by comments, names and file names, and the SDK agrees with the chain's tables on every character | Found by the PM in the text table 2026-12-10 night. The PM first proposed admitting them only inside a flag, to stop hidden text; **James overruled that the same night**: "Steganography isn't bad and I don't want to police text or content unless there's a good technical reason for it like URI syntax or something". So for the next release the contracts dev goes through every refusal in texts and file names and strikes each one without a technical reason: invisible, format and direction-control characters are expected to go; valid UTF-8, the length, one line, and his URI and delimiter characters stay **Being built 2026-12-10 late night:** the contracts dev went through every refusal; the result is the RFC 9839 rule in the row above and the short name list, on branch `builder/text-raw`. The flag of Scotland, a family with skin tones and a text holding a right-to-left override are its acceptance tests |
| 64 actions per publication; 8 reference fields and 16 fields per described Type | | Designer; the contracts' own register calls the reasons weak |
| A lens holds at most 64 accounts | | Reader limit; changeable by a new reader |
| A person can post at a word, a path or a home, not at a file | So a file's comment thread is the two-word path `talk` then the file's id (66 characters), which the first commenter on each file pays to register (about 219,000 gas more than a short word) | Chain rule (a tag's topic must be a registered word or path, or a home). SDK shape accepted by the PM as a working ruling 2026-12-10 night. For the walkthrough: the word `talk`, and whether a file should itself be a place to post at |
| A folder entry cannot be an alias, so a rename leaves no working old name | | Open question 39 |
| A poll has at most 256 choices | | Designer |

## 6. Lifts with the new contracts release (target: Saturday night)

- "New folder isn't available at a shared path yet": folder marks ship with it.
- A tag, topic or named key outside ASCII is refused by the SDK writer today when it has capitals, is not in normal form, or would be changed by the fold ("École"); a named property key outside ASCII is refused outright. The fold rule was ruled on 2026-11-26. At the re-vendor of the release's fold data such a word is folded and saved, not refused, and the key refusal ends (SDK dev, 2026-12-10).

## 7. Kept, each with the harm it prevents

| Rule | Harm |
|---|---|
| A test poll says "Test"; only a Biomapper poll says verified humans | The demo's claim would be false |
| A link cannot apply a look, a front page or a lens from someone the reader does not follow | A link could dress a page up as something else |
| A theme cannot load from outside, paint outside its area, or draw text | A fake vote button, a fake cost, tracking |
| The second local chain never uses Humanode's real chain id | A wallet would send real HMND |
| Read-only on a shared IPFS or Swarm path gateway | Every site on that origin can read and change the app's storage |
| Never "Saved" before the chain says so; a damaged save record is discarded, not re-sent | A save that never landed, or one sent twice |
| A linked address is read back before it is published; mutable names and encrypted Swarm references are refused | A file that confirms and never opens; a published key |
| Nothing is sent without a gas estimate; writes refused on a chain with no measured gas model | Gas lost on a revert |
| Folder-mark writes stay off main until the check ships in the same release | Folders that confirm and never show |
| Dev accounts exist only for a chain on this computer | Test keys on a real network |
| Site settings are read only from a fixed list of authorities | A stranger could set your configuration |
| No Swarm gateway or upload by default (James, 2026-12-01) | His own rule |
| Rename, move and remove act only on your own entries | How the chain works |
| No live network, no public upload, no download without James's yes; nothing freezes before his walkthrough | His own rules |

## 8. SDK choices the SDK dev is asked to confirm or correct

- The writer publishes only schemes an SDK reader can fetch (https, http, ipfs, ar, bzz, data, web3). The chain has no such list.
- A Shanghai chain whose deployment document states no cap is planned at 2^24 gas per transaction; such chains allow more.
- A save stops at 64 parts by default (about 1 MiB).
- No authoring as a contract account.
- A label's language tag must look like a standard language code; one-letter private tags are refused. Caution only: being relaxed to the chain's own word rule.
- The 93 punctuation-like characters the chain admits (the middle dot and others): the SDK writer admits them too, and no refusal is being added.
