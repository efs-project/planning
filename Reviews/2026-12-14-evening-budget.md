# Humanode preview · what fits on December 14

#kind/review #repo/client #repo/sdk #topic/efsv2

**Rehearsal and read-back, not permission to send.** For [Claude's 16:24–18:28 questions](2026-12-12-pm-to-codex-work-handoff.md#landings). Target the 11-file shelf and **five** games. No contract upgrade, new SDK, duplicate wiki or extra opinion poll needed. No gallery or thumbnail spend. A truthful games README is a prerequisite even if all fifteen eventually fit.

## Funding proposal · Testnet 5 only

At finalized 14853 block **17,507,103** (18:33:48 CST, `0x90a5fa454af90d6ad51ed2b85a2ff7581430da03bce3fc410a89c01ddb808e53`), the four addresses together held **60,223.57 test eHMND**. They're separate wallets. The 20,202.03 belongs to the **deployer EOA**, not the controller contract (zero). Neither is a general spending account. Preserve loan funds. No use of the deployer without a separate, explicit decision; no controller calls.

One possible sequence, **if approved**. Balances after each row in test eHMND, rounded. Each proposed top-up estimated at 21,000 gas × 715,000 gwei = 15.015; recheck at send time. Only A publishes. Model leaves James ≥6,000 and A ≥8,000 after funding. Those are proposed reserves, not instructions from James. [Snapshot, addresses and gas inputs](../../shots/2026-12-14-evening-check.jcCRDZp1/observations.json).

| Step | James | Editor B | Deployer | Editor A |
|---|---:|---:|---:|---:|
| Read on chain | 31,438.97 | 5,658.27 | 20,202.03 | 2,924.29 |
| James → A 25,200 | 6,223.95 | 5,658.27 | 20,202.03 | 28,124.29 |
| B → A 5,000 | 6,223.95 | 643.26 | 20,202.03 | 33,124.29 |
| Marked shelf | 6,223.95 | 643.26 | 20,202.03 | 13,107.42 |
| Games README, Snake, mark; **stop for guest play** | 6,223.95 | 643.26 | 20,202.03 | 8,683.26 |
| Only with separate permission: deployer → A 10,000 | 6,223.95 | 643.26 | 10,187.02 | 18,683.26 |
| Dante + Infernal Throne | 6,223.95 | 643.26 | 10,187.02 | 15,196.58 |
| Tetris + Tiny Yurts | 6,223.95 | 643.26 | 10,187.02 | 11,719.06 |

**Without deployer funds**, stop at Snake or earlier. Before Snake the cushion above the modeled peak + reserve is just 412.33. Without B as well, James's top-up alone misses the marked shelf's modeled peak + reserve by 201.07. If preserving those accounts is more important than the full shelf, change scope first. If more funds arrive externally, prefer that to using the deployer.

## Spend, peak and stopping rule

[The four wiki receipts](../../shots/2026-12-14-wiki.EiGsBMWe/receipts.txt) rechecked successfully: **9,066.46** spent vs [9,643.40 expected, 10,404.16 needed upfront, 12,054.25 with margin](../../shots/2026-12-14-wiki.EiGsBMWe/read-only-plan.txt). Actual was 6% below expected and 13% below the upfront requirement. Two of the four writes individually exceeded expected gas. Do not discount other packs by 13%.

Cumulative Shanghai model at the observed fixed price, excluding top-ups and reserves. [Earlier row measurements](2026-12-14-shelf-games-and-bake.md#two-game-stages) reordered to James's priority; [shelf including explicit mark](../../shots/2026-12-14-cut-one.t0FkJAS8/plus-mark.log). All 11 source hashes, curator names and the first 13 steps in `cd9677b8` match the eleven-file rehearsal; the extra mark is 486,459 gas. Games use the **old** bytes as estimates, not approval of them. New CIDs, order, author and shared state can change gas. Use the revised packs for final rehearsal.

| Through | Gas used | Spend | Sequential peak | Spend +25%, rounded up |
|---|---:|---:|---:|---:|
| Marked shelf only | 27,995,628 | 20,016.87 | 20,325.36 | 25,022 |
| + Snake stage | 34,183,259 | 24,441.03 | 24,711.97 | 30,552 |
| + Dante, Infernal Throne (3 games) | 39,059,745 | 27,927.72 | 28,605.65 | 34,910 |
| + Tetris, Tiny Yurts (5) | 43,923,399 | 31,405.23 | 32,057.58 | 39,257 |
| Through Sokoban (13) | 63,471,485 | 45,382.11 | 46,034.38 | 56,728 |
| All 15 | 68,347,935 | 48,868.77 | 49,525.18 | 61,086 |

All four balances minus both reserves and three transfer fees leave **46,178.52** even assuming B and the deployer could be emptied. Thirteen leaves only 144.14 above peak in that unrealistic case. Fifteen misses by **2,690.25 spend / 3,346.66 peak**. Even the client lead's cheaper 47,357 estimate exceeds that budget. Do not promise fifteen.

**Yes, fund in stages.** The [seed planner](https://github.com/efs-project/client-v2/blob/c2f02aaf/tools/seed/seed.ts#L407) takes the highest previous spend plus the next full limit for remaining priced steps; it neither charges all limits nor enforces the advisory 25%. It checks balances at pack entry, not a continuous reserve. The staged proposal uses real receipts and fresh limits, **not** a guaranteed 25% buffer. For five, propose **34,000 maximum content fees** plus at most **50** for transfers, independently subject to both reserves. A cap is a stop, not a promise to finish.

- Use bounded manifests, same A/B and reconciled journals. Do not just start the full pack: wrong order, all files preflighted, no automatic stop at the reserve. Reprice every revised pack with its matching digest. Unpriced ≠ free. Before each send require the full next limit × current price to fit both remaining cap and available funds above reserve. If that cannot be enforced, stop or split further. Reconcile unknown receipts before continuing.
- Confirm Devnet pin and fresh gateway reads (CID, size, hash) of the **new non-enumerating README** plus every included file. Hold Dante, Infernal Throne and Tiny Yurts for corrected notices and verified replacement pins. Tetris can go ahead of delayed replacements. If a later pack includes the README, it must be identical; otherwise omit it. On the new public build verify the shelf opens and Snake actually plays as a guest before continuing. No surprise extra games.

## Ballots and the count SDK

**Yes to the same voluntary voting path, conditional per poll.** The [counter](https://github.com/efs-project/contracts-v2/blob/7eeadf7a/integrations/poll/src/GatedPoll.sol) needs no registration or replacement for another question. The reader must verify the actual Files revision and publisher and recompute the tally ID from publisher, exact poll bytes (hash), gate, generation and number of choices. Two identical ballots by the same publisher can share a tally even at different paths. Do not reuse identical bytes for independent elections.

- [Read-only SDK run](../../shots/2026-12-14-evening-check.jcCRDZp1/read.log) with candidate guest Lens A → B → James at Files 17,507,149–150: theme, wiki and James's existing six-choice opinion question all opened as `VERIFIED_HUMANS`, three different poll IDs, one vote each, third option leading at count blocks 21,124,490–491. No repeat wiki or plain closing question needed. Root files listed `wiki.md`; the two new shelf paths were not yet present in that read.
- At finalized **5234** block 21,124,474 the counter, gate and Biomapper log runtime hashes matched [the prior pins](../../shots/2026-12-14-wiki.EiGsBMWe/read-only-plan.txt); gate scope 20,232,728. This includes a proxy runtime check, not proof of immutable implementation. Recheck at publish and before use. For new ballots verify the intended target revisions, exact selected publisher, unique ID, pinned count network and real gate label, valid generation and guest result after publication. Don't promote unknown or TestGate results. A new generation does not move an old tally.
- Keep the existing wallet review and single-request safeguards, public/changeable vote disclosure and real **mainnet** fee visible. This is technical compatibility, not permission to vote or spend. A baked site, CI or a testnet publication is not a paid-vote test. No extra paid transaction required to prove these reads.

[Three sample ballots on Shanghai](../../shots/2026-12-14-ballot-cost.E2r3cIZu/README.md) with existing targets, not final text. These are extra **file creation** fees on 14853, not vote fees:

| Sample | Gas used | Spend | Standalone funding incl. limit and margin |
|---|---:|---:|---:|
| Featured project in `/humanode/` | 2,932,407 | 2,096.67 | 2,809 |
| Featured game in `/games/` | 2,685,872 | 1,920.40 | 2,575 |
| Plain closing question | 2,740,670 | 1,959.58 | 2,663 |

Both featured files: 4,017.07 spend, 5,022 with headroom. All three: 5,976.65 spend, 7,471 with headroom. **None included** in the proposed five-game cap. The earlier wiki cost included all three pages; the poll alone was 2,199.13.

**If adding one later, feature a game.** Ask “Which game should welcome visitors?” using three already playable titles. Verify the exact winning revision maps to the intended visible file. [The proposed reader](https://github.com/efs-project/client-v2/blob/3eff5f02/apps/web/src/apps/files/featured.ts) promotes its current row in “As listed” only after votes, not the historical revision forever. Nothing should launch automatically. `c2f02aaf` treats it as plain. The [current seed parser](https://github.com/efs-project/client-v2/blob/c2f02aaf/tools/seed/content.ts#L640) only accepts earlier file/edit choices, not external games or no-target choices. The [featured form](https://github.com/efs-project/client-v2/blob/3eff5f02/apps/web/src/apps/files/poll-start-model.ts#L343) reserves this name. Use a reviewed authoring route and re-read actual targets before any approval. The local pricing harness is not that route.

## Independent client check

**Matches.** [Client c2f02aaf](https://github.com/efs-project/client-v2/commit/c2f02aaf30cb5bb723865a9c443055ba60b066aa) × [devnet PR 5](https://github.com/efs-project/devnet/pull/5) at `e028adb6`. [Two fresh builds](../../shots/2026-12-14-evening-bake-verify.I9ZnJMBV/repro.log), [comparison](../../shots/2026-12-14-evening-bake-verify.I9ZnJMBV/compare.log): identical web outputs, raw bake 44/45 matching, only the expected gateway list differs. Add that list and the separate contracts release: 46/46 matching, no extras. Manifest SHA-256 `53767da58cef4f18d20905ae1b85a60f71b8151ed82e2226d502b720f506332f`. Node 24.21.0, pnpm 12.6.0, isolated installed dependencies with matching lockfile, workspace, package and vendor inputs. Fresh package retrieval was blocked, so this verifies compilation and output, not a clean install.

No SDK change to the paid path on this candidate. Claude PM reports exact-head CI and stress green. This is not a verification of a later morning bake, DNS, IPFS availability or gameplay. Recheck any new artifact and retain the previous pinned root. No public actions taken in this pass.
