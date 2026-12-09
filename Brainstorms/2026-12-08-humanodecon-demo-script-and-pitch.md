# HumanodeCon: demo script and pitch (draft for James)

**Draft, 2026-12-08, @pm; wording corrected the same night after an agent's review and Codex's confirmation
([[Reviews/2026-12-08-foundation-notes-codex-review]], second reply). Not published; edit freely.** Built on James's 2026-12-08 rulings in [[Decisions]]:
a Humanode community library on Testnet 5, and one-person-one-vote on a folder's CSS theme through Humanode's
Biomapper. **Ruled later the same day:** the votes are counted on Humanode mainnet by the real Biomapper and are
labelled verified ([[Designs/efsv2/owner-rulings]]). Earlier thinking: [[2026-12-06-humanodecon-overnight-refinement]] (its honesty rules apply:
say exactly what is a rehearsal, a test account, or ours).

## The two-minute demo

**Setup.** EFS v2 deployed on Humanode Testnet 5. The library seeded by two made-up curators, Editor A (project
cards) and Editor B (guides). The two vote contracts deployed on Humanode mainnet, where the real Biomapper is. Two
copies of the website: copy 1 (ours) and copy 2 (ideally run by someone at Humanode, see the asks). A phone or
laptop with a wallet that Biomapper has verified on Humanode mainnet and that holds a little HMND.

| Time | Show | Say (roughly) |
|---|---|---|
| 0:00 | Copy 1 open on the library | "This is a small Humanode community library. Every card and guide is saved on Humanode Testnet 5 with EFS, the Ethereum File System. No database behind it." |
| 0:15 | Editor A's "Humanode projects", then Editor B's "Getting started" | "Two people keep their own collections. B's folder links three of A's cards: the same files, not copies." |
| 0:35 | The BotKiller card, then its history | "A corrected this card: scores are self-reported, not proof of a fair run. The old version is still there, and you can see who changed what." |
| 0:50 | B's folder, the BotKiller card: "0x9FCA…EcCa's version, chosen by 0xC25c…06A4" (the app shows the two accounts' short addresses; point at each and name them A and B) | "B looked at the correction and adopted it with one approval. Nothing was copied; B points at A's version and stays there even if A edits again." |
| 1:05 | The theme poll beside "Humanode projects", badge "Verified unique humans (Humanode Biomapper)" | "How should this library look? Three themes. The vote is counted on Humanode mainnet by the real Biomapper. Each eligible wallet has one counted choice in this poll's Biomapper generation. Votes are public, and you can change or withdraw yours." |
| 1:15 | James votes from his own verified wallet (or shows the vote he cast earlier); the folder restyles | "One counted choice per verified wallet. The winning theme is what everyone sees by default, and anyone can switch to plain view." |
| 1:35 | Switch copy 1 off; open copy 2 | "Now our website is gone. This is a second copy, run by someone else. Same cards, same correction, same vote, same theme: it all comes from the chain." |
| 1:55 | Close | "No server of ours, and no private voter database operated by EFS. The votes are on the chain for anyone to count. Biomapper's check is what lets a shared library count one choice per verified person." |

**Honesty rules for the day.**
- The demo's poll is counted on Humanode mainnet through the real Biomapper gate and shows "Verified unique
  humans" with no test wording (James, 2026-12-08). Say it with confidence: it is real.
- Local rehearsal polls use the TEST gate, and the badge on screen says "Test". Only the real Biomapper gate on
  mainnet earns the "Verified unique humans" badge.
- Editor A and Editor B are made-up demo accounts. Say so if asked.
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
and say so on screen. If copy 2 isn't independent, show it as "a second copy" only.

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

**Numbers (estimates; Testnet 5, at Humanode's fixed fee of 715,000 gwei).** A vote: about 65 test HMND. Saving a small card:
about 1,900. Deploying EFS v2: about 82,000. Deploying the vote contracts: about 870. Mainnet would cost the same
in real HMND, and needs one more contract change first.

## Rehearsal of 2026-12-08 (local Humanode-shaped chain)

A fresh agent ran the client's rehearsal doc word for word: library seeded, two votes counted on the TEST gate,
Plain view with no wallet call, copy 1 switched off and copy 2 reading the same folder, theme, counts and adopted
card. Two things in this script did not match:
- **Beat 0:15 is broken today.** In B's folder, A's linked cards Biomapper and Vortex show as "Other" and can't be
  opened; only BotKiller (which B adopted) opens. The client dev is diagnosing; the likely fix is that B adopts A's
  version of each linked card in the seed, which also makes beat 0:50 a real before/after.
- **Beat 0:50** shows short addresses, not "Editor A" and "Editor B" (fixed above).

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
  Biomapper is. Only the two small vote contracts go to mainnet. Still to be built and rehearsed before beats 1:05
  and 1:15 are true: the SDK and the app reading and voting on a poll counted on another network, an independent
  review of the two contracts, James's deploy of them, and one real vote from his verified wallet.

- James's edits to tone and to the asks.
- Whether anyone at Humanode will run copy 2 and curate (ask Victor).
- Settled (James, 2026-12-08): no live audience voting. The conference is online and few wallets are verified (60
  in mainnet's current generation). A closing line may invite verified people to vote afterwards.
