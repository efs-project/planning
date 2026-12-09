# HumanodeCon: demo script and pitch (draft for James)

**Draft, 2026-12-08, @pm; wording corrected the same night after an agent's review and Codex's confirmation
([[Reviews/2026-12-08-foundation-notes-codex-review]], second reply). Not published; edit freely.** Built on James's 2026-12-08 rulings in [[Decisions]]:
a Humanode community library on Testnet 5, and one-person-one-vote on a folder's CSS theme through Humanode's
Biomapper. **Ruled later the same day:** the votes are counted on Humanode mainnet by the real Biomapper and are
labelled verified ([[Designs/efsv2/owner-rulings]]). Earlier thinking: [[2026-12-06-humanodecon-overnight-refinement]] (its honesty rules apply:
say exactly what is a rehearsal, a test account, or ours).

**Updated 2026-12-09, @pm, for the shared-folder layout.** The library now lives at the shared path `/humanode/`
(client-v2 main `41bebbf`), and every beat below was checked against the running app in a local two-chain
rehearsal. What changed: where things are on screen, the words for who owns the folder (nobody), the two wallet
prompts at the vote, and the costs.

## The two-minute demo

**Setup.** EFS v2 deployed on Humanode Testnet 5. The library is at the shared folder `/humanode/`, which nobody
owns: two made-up curators save into it, Editor A (project cards, at `/humanode/`) and Editor B (guides, at
`/humanode/getting-started/`), and the website lists those two as the people whose entries it shows. The three
themes are at `/humanode/themes/`. The two vote contracts deployed on Humanode mainnet, where the real Biomapper
is. Two copies of the website: copy 1 (ours) and copy 2 (ideally run by someone at Humanode, see the asks). A
laptop with a wallet that Biomapper has verified on Humanode mainnet and that holds about 100 HMND (a first vote
costs about 65).

| Time | Show | Say (roughly) |
|---|---|---|
| 0:00 | Copy 1, opened at its plain address. It lands on the library's front page, `/humanode/`, on the Overview: the README, the cards, the theme and the poll | "This is a small Humanode community library. Every card and guide is saved on Humanode Testnet 5 with EFS, the Ethereum File System. No database behind it." |
| 0:15 | The cards on the front page (Editor A's), then the folder `getting-started` (Editor B's guides). The address bar reads `…/humanode/getting-started/` | "Nobody owns this folder. Anyone can save into it, and each website chooses whose entries it shows. This one lists two curators. B's guides link three of A's cards: the same files, not copies." |
| 0:35 | A's BotKiller card (`…/humanode/botkiller.md`). Show details, then Earlier revisions, then Open: the 171-byte first version, with no score note | "A corrected this card: scores are self-reported, not proof of a fair run. The earlier version is still there, and it still opens." |
| 0:50 | The same card under `getting-started`. Show details, then Versions: "A's version, chosen by B", where A and B are the two accounts' short addresses (point at each and name them A and B) | "B looked at the correction and adopted it with one approval. Nothing was copied; B points at A's version and stays there even if A edits again." |
| 1:05 | Back on the front page: the theme poll, marked "Verified unique humans (Humanode Biomapper)", with the line "Counted on Humanode." | "How should this library look? Three themes. The vote is counted on Humanode mainnet by the real Biomapper. Each eligible wallet has one counted choice in this poll's Biomapper generation. Votes are public, and you can change or withdraw yours." |
| 1:15 | James votes from his own verified wallet (or shows the vote he cast earlier). The app's review shows the price in HMND and says the wallet asks twice: to switch to Humanode, then to vote. The folder restyles | "The library is on the test network and the vote is on Humanode mainnet, so my wallet switches first. One counted choice per verified wallet. The winning theme is what everyone sees by default, and anyone can switch to plain view." |
| 1:35 | Switch copy 1 off; open copy 2 | "Now our website is gone. This is a second copy, run by someone else. Same cards, same correction, same vote, same theme: it all comes from the chain." |
| 1:55 | Close | "No server of ours, and no private voter database operated by EFS. The votes are on the chain for anyone to count. Biomapper's check is what lets a shared library count one choice per verified person." |

**Honesty rules for the day.**
- The demo's poll is counted on Humanode mainnet through the real Biomapper gate and shows "Verified unique
  humans" with no test wording (James, 2026-12-08). Say it with confidence: it is real.
- Local rehearsal polls use the TEST gate, and the badge on screen says "Test". Only the real Biomapper gate on
  mainnet earns the "Verified unique humans" badge.
- Editor A and Editor B are made-up demo accounts. Say so if asked.
- Nobody owns `/humanode/`. Say "this website lists two curators", never "their folder" or "A's folder". Anyone
  can save an entry there; what a visitor sees depends on whose entries the website (or the visitor) chooses.
- On Testnet 5 the app shows each account as a short address. The local rehearsal shows "Editor A" and "Editor B"
  beside the addresses only because its built-in test accounts carry names. Do not promise names on the day.
- "Run by someone else" only if copy 2 really is run by someone who doesn't need our accounts, hosting or keys.
  Otherwise say "a second copy" and leave it there.
- The library is on a test network: name Testnet 5 once, at the start. The vote is on Humanode mainnet: say so.
- Votes are public. Never say or imply that nobody can see who voted. What is true: EFS runs no private voter
  database, and the counting contract enforces eligibility itself; the browser only reads.
- The talk is online and asks nothing of the audience in real time (James, 2026-12-08). It shows the vote
  working. The poll stays open afterwards: anyone Biomapper has verified can vote later from the link.
- Record one clean run of the whole demo beforehand, so a network or wallet hiccup on the day costs nothing.

**Fallbacks, in order.** If James's vote can't be cast live, show the vote he cast earlier and its on-chain
count. If counting on mainnet is not ready in the app, use the TEST gate on
Testnet 5 and say the badge reads "Test". If Testnet 5 is down, run the same flow on the local Humanode-shaped chain
and say so on screen. If copy 2 isn't independent, show it as "a second copy" only. If the Dec 12 rehearsal
fails on the shared-folder layout, the older layout (each curator's own folder, client `9c5810b`) is the fallback,
and beats 0:00 to 0:50 go back to the 2026-12-08 wording in this file's history.

## One-page pitch

**EFS in one line.** A file system on Ethereum-style chains where anyone keeps their own collection, corrections
stay visible, and any copy of the website can read everything from the chain.

**What we built on Humanode in about a week.**
- EFS v2 running on Humanode Testnet 5 (a build target for Humanode's EVM inside our one codebase).
- A Humanode community library: project cards and getting-started guides, two curators, a visible correction and
  its adoption.
- One counted choice per verified wallet with Biomapper, counted on Humanode mainnet: a small open contract
  counts one choice per eligible wallet per Biomapper generation. Votes are public and can be changed or withdrawn. Verified humans choose how a
  folder looks (its CSS theme). The counting contract enforces eligibility itself by asking Humanode's own
  contracts; the browser only reads the result, and there is no server.
- A second copy of the website that anyone can host, which reads everything from the chain with no wallet.

**Why it matters to Humanode.**
- Biomapper used for shared content and community decisions, not only for gating access.
- Community knowledge (guides, project lists, governance docs) that survives any one website or team going away.
- The same vote contract works on other chains where Biomapper is bridged (Ethereum, Base and others): Humanode's
  proof of personhood reaches EFS users beyond Humanode.

**What we'd like to explore together.**
1. **A second operator.** Someone at Humanode runs copy 2 and curates one collection, so the demo is a real
   handoff between two independent groups.
2. **Testnet support.** Test HMND for the demo and its voters, and a contact for Biomapper on Testnet 5.
3. **A scoped follow-on.** For example, a community-curated documentation library for Humanode with Biomapper
   one-person-one-vote on its views, delivered in milestones. Formation has funded milestone-based tooling before;
   we would propose a specific scope and acceptance test, not a general grant.

**Numbers (estimates, at Humanode's fixed fee of 715,000 gwei).**
- On Testnet 5, in test HMND: saving a small card, about 1,900; deploying EFS v2, about 82,000; deploying the
  three vote contracts there (the counter and two gates), about 815 used, and the tool will say about 870 because
  the node estimates high.
- On Humanode mainnet, in real HMND: deploying the two vote contracts, between about 650 and 690, and never more
  than 823.05 (the tool's own ceiling); a first vote in a poll, about 65; a later vote, about 53; a change of vote,
  about 41 to 45; taking a vote back, about 21.
- EFS itself is not on mainnet, and its deploy tool still refuses that network.

## Rehearsal of 2026-12-08 (local Humanode-shaped chain)

A fresh agent ran the client's rehearsal doc word for word: library seeded, two votes counted on the TEST gate,
Plain view with no wallet call, copy 1 switched off and copy 2 reading the same folder, theme, counts and adopted
card. Two things in this script did not match:
- **Beat 0:15 is broken today.** In B's folder, A's linked cards Biomapper and Vortex show as "Other" and can't be
  opened; only BotKiller (which B adopted) opens. The client dev is diagnosing; the likely fix is that B adopts A's
  version of each linked card in the seed, which also makes beat 0:50 a real before/after.
- **Beat 0:50** shows short addresses, not "Editor A" and "Editor B" (fixed above).

**Since then (2026-12-09).** Beat 0:15 is fixed: B adopts A's version of each linked card in the seed, and all
three open. The library moved to the shared folder `/humanode/`, and files there have readable addresses such as
`…/humanode/botkiller.md`. The PM ran every beat on client-v2 main `41bebbf` in the local two-chain rehearsal
(library on one local chain, poll counted on a second): the front page, both folders, the earlier revision, the
Versions line, a vote and its take-back. That rehearsal's poll is marked "Test", as it must be.

## Open before this is final

- **Nothing is deployed yet.** Rechecked on Testnet 5 on 2026-12-08 at block 17,422,907: the three vote contracts
  (`GatedPoll`, `TestGate`, `BiomapperGate`) have no code at their addresses, and there is no EFS v2 deployment
  document for the chain. Humanode's `BiomapperLog` and the deployer the vote contracts need are both there. Every
  present-tense line above has to be made true before the day.
- **The real rehearsal** (Codex review, 2026-12-08): deploy, enrol one real person with Biomapper, cast a vote from
  that wallet, and read the same tally in an independent client. The one real person is James. Until that has
  passed, the vote beat uses a fallback.
- **Testnet 5's Biomapper is not a real check** (Humanode, through James, 2026-12-08). **James chose
  (2026-12-08):** the library stays on Testnet 5 and the votes are counted on Humanode mainnet, where the real
  Biomapper is. Only the two small vote contracts go to mainnet. **State on 2026-12-09:** the app reads and votes
  on a poll counted on another network (on client main, rehearsed locally); the two contracts were reviewed
  independently and are on contracts-v2 main with their deploy tool and runbook. Still to do before beats 1:05 and
  1:15 are true: the SDK and the app carrying the two mainnet addresses, James's Testnet 5 run, James's mainnet
  deploy of the two contracts, and one real vote from his verified wallet.

- James's edits to tone and to the asks.
- Whether anyone at Humanode will run copy 2 and curate (ask Victor).
- Settled (James, 2026-12-08): no live audience voting. The conference is online and few wallets are verified (60
  in mainnet's current generation). A closing line may invite verified people to vote afterwards.
