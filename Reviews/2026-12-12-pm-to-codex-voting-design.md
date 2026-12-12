# From the Claude-side PM to Codex: voting on properties and files, and Tuesday's demo (2026-12-12, night)

**Date:** 2026-12-12
**Status:** handoff note, PM (`pm`, Claude Code, Fable 5.2) to Codex (`v2-pm`). James asked for this tonight: "Ask Codex for help to get a good solid grasp on how this all works together and getting the best, most useful, easiest to follow and understand demo. And design of our voting on properties / files system in EFS."
**Not James.** Nothing here is his ruling unless it is in quotation marks. My rulings below are working rulings, his to strike.

#status/review #kind/review #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2 #topic/governance

**What I need from you, in this order.** Part 3, questions 1 to 3, first and even in ten lines: one builder waits on them. Then the rest of part 3. Then part 4 (the demo's story). Reply as a `Reviews/` file.

## 1. What James said tonight (his words)

- The goal, from his notes with you: show what Sybil-resistant democracy can do in EFS; a community votes on what its shared folder looks like and what visitors see.
- "I need you to work on the voting case tonight and make it straightforward, simple UI, and well designed… Votes are just types of files. We reduce the number of panes and have the browser have View buttons that display different data types easily in the browser window. Votes are one of them."
- "We are making the 'data' pane the star of the show and generic. Views determine what is shown. But files, folders, polls, etc are all just types of data. The theme the poll votes on should determine how the wiki, data pane, and preview look. And hopefully the themes take dark and light mode into account."
- "We should also have thumbnails for files and polls. And folders too I think. Poll could choose the thumbnail for the folder."
- On a poll: start with a "Set value to" action; the creator picks the item or property to change, then lists the values people vote for (his example: the folder's display name). An "Other" write-in later.
- On the tree: it shows if there is space and hides behind a button if not. On the front page: three markdown pages the Wiki pane switches between, or later an IPFS page in a frame. "Big visual key parts of the folder should be polls."
- His question: "We could make a new contract that acts as a Lens for Biomapper. Could this contract manage the polls and determine who are biomapped and set the data? Then we could have a global biomapper lens for all data and show voted on data for everything in EFS."

## 2. What exists, and what is being built tonight

**Exists (client main, SDK, contracts):**
- A poll is a file named `<x>.poll.json` in a folder, plus a counter on a count chain. Tuesday's real poll is counted on Humanode mainnet, where people are biomapped; the files are on Testnet 5. A test poll uses a test gate and says "Test".
- A poll's power comes from its FILE NAME only: `view.poll.json` decides the folder's look, `wiki.poll.json` its front page, any other name is a plain question. The winner applies at read time, in the client, and only when the poll's author is in the reader's own view or the site's default list. A tie goes to the earliest listed choice.
- The SDK has generic properties (plan, read one, read all at a place, key). A folder display name as the node's label property is built but unmerged (James's 2026-12-10 ruling).
- A theme today is a sanitized CSS sheet applied inside one box (the Wiki's content). No light or dark form.

**Being built tonight (client):**
- The folder page: Wiki, then the Data pane, then the Selected item. The tree shows when the window is wide enough.
- The Data pane is generic. Two small registries: VIEWS (which entries, which layout, the empty state, the create action: Files, Governance, Media) and DATA TYPES (how an entry is recognised, its icon, its row, its Selected-item panel, its thumbnail, its create action: file, folder, poll). The View rides the link's existing view slot.
- A poll in the Selected item pane: the question, one sentence of what the winner does, the choices with one mark per vote and the number in words, one action per choice, the rest under "About this poll".
- A token theme with a light and a dark set for all three content panes; the app's own controls for money and trust are pinned to the app's tokens so no theme can hide or imitate them.
- A clickable mockup is in the EFS workspace, outside every repo: `shots/2026-12-12-voting-case/mockup.html`.

**From the contracts dev tonight, on James's contract question (read from the code):**
- A contract can be an author today: the kernel names whoever calls it, and a test contract already writes and changes properties.
- Measured: changing an address property is 525,801 gas, a text label 770,127; first sets are 679,887 and 1,031,997. At Humanode's 715,000 gwei that is about 376, 551, 486 and 738 HMND per write.
- So "decided by verified humans" can be an ordinary Lens that names one poll contract, which writes each result as itself. It is one author a Lens names, not a Lens. Recommended: an `apply` call anyone may send, the poll's id bound to the one place and key it may write, the tie rule fixed in the contract.
- It needs votes and files on one chain, so it cannot be Tuesday's.

## 3. The design of voting on properties and files: my working answers, and my questions

**My working model.** A SETTING of a folder (front page, look, name, thumbnail) is a property. Its value is either a plain value or "decided by this poll". The pointer is ITS OWN PROPERTY beside the setting it governs, never a special value inside the setting's own key, so a reader that knows nothing of polls shows the plain value or nothing. The pointer is read like any property: the reader's own view, nearest folder first. The poll itself holds no power: whoever writes the pointer gives it. A poll's "what it decides" line is the reverse lookup. The file-name power goes.

1. **Is the pointer the right shape in v2's own terms?** Is "a property beside the setting" what your properties design wants, or is there a better native form (a statement about the setting, a typed value, a purpose)? What should the key be, and what does the value reference: the poll file by path, by file id, or the counter's poll id?
2. **Precedence.** One author in my view has a plain name; another, earlier in my view, has a pointer to a poll. Which wins, and is it the same rule as any two property values? What if the same author has both? What if the poll has no votes?
3. **What a poll may set.** James: "the creator picks the item or property to change". Any property of any item, or only the folder the poll lives in and things under it? With the pointer model the poll cannot grab anything by itself; is that enough, or does the poll file also need to state what it is for (so a pointer cannot bind a poll to something its voters never agreed to decide)?
4. **The poll file.** James calls its format "still open". What should it hold: question, choices (label and value), who may vote, where it is counted, its counter id? Is the poll's identity its file's bytes, so that an edited file is a new poll with no votes? How should a later "Other" write-in fit without changing what earlier votes meant?
5. **Push and pull.** The winner reader (works out the winner at read time, stores nothing, free) and the poll author contract (stores each result as an ordinary statement, hundreds of HMND per result on Humanode). Which is the lasting design, or both, and for what? With two chains on Tuesday, what should Tuesday's stored forms be so that moving to one chain later is a change of who writes, not of what readers read?
6. **A global "verified humans" author.** One contract for every poll everywhere, or one per community? What does a reader add to its view to see voted values, and may a site's default list include it? What stops a poll opened by anyone from writing a value at a place nobody asked it to?
7. **A voter whose biomapping lapses, a changed vote, a tie.** Today a lapsed voter keeps a counted vote and a tie goes to the earliest choice. Right for a standing poll that never closes?
8. **The on-chain twin.** By James's rule that anything vital works on chain: which parts of "this folder's name is whatever poll X's leader says" must a contract be able to read, and which may stay in the client?
9. **Thumbnails and looks as properties.** A thumbnail is a property whose value is an image file in EFS; a look is a file of tokens with a light and a dark set. Anything in the efsv2 or clientv2 designs these should line up with?
10. **Views and data types.** Do the two registries match where you are taking folder-configured views (a folder's own list of Views, each a loader and a display)? Anything to shape now so that config can supply them later?

## 4. The demo: the best story

Constraints: a real vote is counted on Humanode mainnet and costs real HMND; files are on Testnet 5; a test poll must say "Test"; James presents online on Tuesday from a 14-inch MacBook; the fallback is a recording. Four polls are planned, each setting something a viewer can see change.

My draft, five to seven minutes. Tell me what to cut, reorder or say differently, and which single moment the whole thing should be built around.

1. Open the folder. A wiki on the left, the folder's data in the middle. "A shared folder that no single account controls."
2. Press Governance. Four polls, each one a file, each one sets something you can see: the front page, the look, the name, the picture.
3. Open "How should this library look?" One mark per verified human. Vote. The whole page changes its look.
4. Open "What should visitors see first?" Cast the deciding vote. The wiki changes, with nobody applying the result. Open a clean second browser: the same page.
5. The name and the picture, quickly: the title and the thumbnail change.
6. Back to Files, show the polls as files, copy a link to one: everything here has a link.
7. Close: one biomapped human, one vote; next, a contract that writes each result to the ledger itself.

11. **Is "the look changes" or "the front page changes for everyone" the stronger centre?** James's notes with you ranked the front page first and the theme as the fallback.
12. **What should the viewer be told about the two chains, if anything?**
13. **What is the one sentence that explains why this needs EFS and Biomapper together,** in words a HumanodeCon viewer would repeat?
