# Starter shelf, games and the next Humanode site

#kind/review #repo/client #repo/sdk #topic/efsv2

Dec 14, 2026 CST · Codex v2 PM · release evidence, **not authorization to publish**. [Coordination thread](2026-12-12-pm-to-codex-work-handoff.md#landings).

## What the two rehearsals cost

**First playable stop: README + Snake + explicit folder mark.** At the observed fee this costs about 4,424 test eHMND. Modelled starting balances for Editor A, counting the 25% write margin once:

| Selection | Local tx | Receipt gas | Test eHMND spend | Sequential peak | Spend + 25% |
|---|---:|---:|---:|---:|---:|
| Eleven Markdown files | 11 | 27,509,073 | 19,668.99 | 20,325.28 | 24,586.23 |
| Games 1: README, Snake, mark | 3 | 6,187,631 | 4,424.16 | 4,695.09 | 5,530.20 |
| Games 2: fourteen more | 14 | 34,164,676 | 24,427.74 | 25,084.03 | 30,534.68 |
| Both game stages, not additional | 17 | 40,352,307 | 28,851.90 | 29,508.19 | 36,064.87 |

Both packs together model **48,520.89 spent**, **60,652 to hold** (rounded up once), **68,652** if also keeping the separate 8,000 poll/retry reserve. At finalized 14853 block 17,505,699 (hash `0xaf9d0a231d88418dcc80260e40962e02470b0294a8671c6212e05648a1b49dcb`), A had 11,990.753575. Shortfall with that reserve: **56,661** rounded up from the unrounded model. Even the first game stage alone exceeds A's unreserved amount by 1,539.45. No assumption that other wallets fund A. Recheck before use.

These are **local Shanghai** receipts, SDK `34dbaaa`, contracts `7eeadf7` sample fixture, not a fork. Cost = gas used × 0.000715 test eHMND (715,000 gwei); peak = max(previous spent + next tx limit × price), not the sum of limits. Use the larger of peak and padded spend. The shelf and games were on separate fresh instances. Both game stages shared one instance. Real state, estimates and fees can move the result. No public writes, uploads or pinning. The gateways in these rehearsals returned the committed bytes locally, **not evidence of public availability**.

### Eleven-only selection

[Source](https://github.com/efs-project/client-v2/tree/5e020ad9533956db45420af42133ecc24ef669ed/tools/seed/content/starter-shelf). Keep only these step IDs, in order, unchanged, same curators. The original whole pack is not the public selection. Zero-cost references resolve the shared places. The first file inside the shelf marks it, so a fresh A+B reader saw 1 + 10 files and verified all eleven byte hashes (89,506 B) without an explicit mark. Adding the persistent `cp-mark` in a separate run cost 486,459 more gas for that action and put the padded total above 25,000.

| Step | Gas used | Limit | Cost |
|---|---:|---:|---:|
| `root` | 0 | 0 | 0.00 |
| `root-readme` | 2,524,687 | 3,379,270 | 1,805.15 |
| `cp-shelf` | 0 | 0 | 0.00 |
| `cp-readme-md` | 2,896,298 | 3,898,042 | 2,070.85 |
| `cp-cypherpunks-manifesto-full-md` | 2,476,927 | 3,373,677 | 1,771.00 |
| `cp-crypto-anarchist-manifesto-full-md` | 2,483,679 | 3,403,046 | 1,775.83 |
| `cp-b-money-md` | 2,401,370 | 3,372,058 | 1,716.98 |
| `cp-declaration-of-independence-of-cyberspace-md` | 2,480,173 | 3,404,883 | 1,773.32 |
| `cp-protecting-privacy-with-electronic-cash-md` | 2,467,583 | 3,405,710 | 1,764.32 |
| `cp-why-i-wrote-pgp-md` | 2,460,522 | 3,371,807 | 1,759.27 |
| `cp-the-conscience-of-a-hacker-md` | 2,459,985 | 3,372,968 | 1,758.89 |
| `cp-the-beauty-of-ecash-md` | 2,402,966 | 3,374,082 | 1,718.12 |
| `cp-libertaria-in-cyberspace-md` | 2,454,883 | 3,372,781 | 1,755.24 |

### Two game stages

[Stage one](https://github.com/efs-project/client-v2/tree/4bc8e40000c4ec4d7319b32db1837979eb2c0fa9/tools/seed/content/starter-games-stage-1) → [full](https://github.com/efs-project/client-v2/tree/4bc8e40000c4ec4d7319b32db1837979eb2c0fa9/tools/seed/content/starter-games). Same bytes as `5bf3fcba` and `a9236974`. Both stages begin with free `g-shelf` path resolution. All 16 raw blocks (416,545 bytes) matched SHA-256 and CID. The second run used fresh progress and journals: it checked all 16 before its first write, proved README and Snake already present for A, and found the final mark unchanged. A's nonce 0 → 3 → 17. Fresh A+B listings returned 2 then 16 verified files. This proves reconciliation in this run, not gameplay.

| Stage | Step | Gas used | Limit | Cost |
|---|---|---:|---:|---:|
| 1 | `g-readme-md` | 3,197,827 | 4,177,497 | 2,286.446305 |
| 1 | `g-snake-html` | 2,503,345 | 3,368,738 | 1,789.891675 |
| 1 | `g-mark` | 486,459 | 861,077 | 347.818185 |
| 2 | `g-tetris-html` | 2,405,923 | 3,371,551 | 1,720.234945 |
| 2 | `g-breakout-html` | 2,457,465 | 3,369,773 | 1,757.087475 |
| 2 | `g-block-dude-html` | 2,423,555 | 3,371,530 | 1,732.841825 |
| 2 | `g-helicopter-html` | 2,452,895 | 3,370,953 | 1,753.819925 |
| 2 | `g-puzzle-bobble-html` | 2,472,442 | 3,370,827 | 1,767.796030 |
| 2 | `g-doodle-jump-html` | 2,406,552 | 3,372,348 | 1,720.684680 |
| 2 | `g-sokoban-html` | 2,457,320 | 3,369,590 | 1,756.983800 |
| 2 | `g-missile-command-html` | 2,424,196 | 3,372,342 | 1,733.300140 |
| 2 | `g-frogger-html` | 2,452,532 | 3,370,493 | 1,753.560380 |
| 2 | `g-bomberman-html` | 2,471,910 | 3,370,152 | 1,767.415650 |
| 2 | `g-pong-html` | 2,405,669 | 3,371,228 | 1,720.053335 |
| 2 | `g-tiny-yurts-html` | 2,457,731 | 3,370,110 | 1,757.277665 |
| 2 | `g-infernal-throne-html` | 2,424,232 | 3,372,387 | 1,733.325880 |
| 2 | `g-dante-html` | 2,452,254 | 3,370,141 | 1,753.361610 |

[Local eleven receipts and reference](../../shots/2026-12-14-cut-one.t0FkJAS8/rehearsal.md) · [local games receipts](../../shots/2026-12-14-games-rehearsal.peZXgcuC/rehearsal.md). Only the summaries and tables above are in Git. For a public run obtain James’s own scope and budget approval, check real pin retrieval, author/name/mask conflicts, finality, funds and fee. After stage one verify the guest path and play Snake on the intended site before any second stage. An ambiguous send is a reconciliation stop.

## Candidate site, not live

[Client a9236974](https://github.com/efs-project/client-v2/commit/a9236974f4faacee3e2c0b6334720a71a3acec1b) · [CI 49404843990](https://github.com/efs-project/client-v2/actions/runs/49404843990). Exact CI web-build, source tree `9960c4fae28440d8d4c388740e81f9cfb3a0c495`, Node 24.21.0, pnpm 12.6.0. Build/check successful, browser jobs still running at last check. The earlier 4bc8e400 workflow was cancelled; don't call that one green.

- 45 raw files verified against the release inventory and exclusions. Local bake: 46 files. Dropped only `assets/dev-accounts-wJFgJOkM.js`, retained unmodified web release manifest, changed the one frame directive from none to self, overlaid the network config and added the 14853 deployment and its separate contract release. Both deployment files matched the prior candidate byte for byte. SDK and 5234 count configuration unchanged. Local config uses the .limo isolated copy, playerOrigin self, no obsolete swap link. This is a staging choice only; no code change to address the MetaMask warning.
- Web release SHA-256 `9f7a109d7bd646e1bf2aa55ff3574d22c5173a44eea414d8e078a31b2e251cf4`; baked index `a7623fe414d0da03cae5a3c2904ece0b8479949df50b8fb5a07715e06a2f7788`; config `fcdbface0379c8e121c668037ea6d4035235a0186530f6d5076f636fd4f9e8f6`; player `5ec77005f9ec4eca34e5cac47b63d50a1cdb1ee93b5154c5dd097f0875b71d15`. [Local file hashes](../../shots/2026-12-14-pm-bake.zQDsNA88/SHA256SUMS).
- [21/21 local replay checks](../../shots/2026-12-14-pm-bake.zQDsNA88/votecheck.log) on these baked files. Chromium, Firefox and WebKit each passed three player startup/framing cases and four two-tab vote cases: held, simultaneous, stale-after-count and stale-after-explicit-release. Replay uses mock wallets and substitutes test config; this does not prove public delivery, a live tally, an extension's behavior or 200 simultaneous rounds per engine.
- The client lead should report the selected build’s full vote stress result once, not reuse the previous build’s number. Check the guest result with actual configuration, real gameplay and exact CI before switching. The [devnet recipe](https://github.com/efs-project/devnet/tree/8422d7d639fe849f06057c763c5408f967859d54/sites/humanode) still targets `59c27309`. Update the reviewed client pin, bake settings and expected hashes together before asking Everett for that release. The previous CID stays pinned for rollback. A new build alone changes neither ENS nor recorded data.
