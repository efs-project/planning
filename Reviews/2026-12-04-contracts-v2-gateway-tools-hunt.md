# contracts-v2 gateway / tools / Swarm-release bug hunt (PM's Opus subagent, 2026-12-04)

**Status:** reference. Findings for the contracts dev, who owns every fix; nothing here is fixed or ruled yet. Run by the PM's Opus subagent while the contracts dev was stopped at its model limit (its own hunt of these areas died with no report). The PoCs are kept locally in `../experiments/pm-contracts-v2-hunt-2026-12-04/` (not pushed). v2 is not deployed on any public chain, so no live system is exposed.
**Related:** [[Reviews/2026-12-04-v1-v2-parity-matrix]].

#status/reference #kind/review #repo/contracts

Audited origin/main b2b7e2135c9903c7ac96feb776e124ab01b41c08 in a private extract (`src-copy/` here). Read-only toward
the contracts-v2 checkout. One public read: the seed's Swarm file, to check its sha256. Stands in for the
contracts dev's own hunt (agent ae8fb58be1fb0360c), which died at the Fable limit with no report.

3 Medium, 5 Low, 6 Info; all but T-6 reproduced by execution. Gateway clean apart from G-1..G-4.

| ID | Sev | Conf | Where | Problem |
|---|---|---|---|---|
| G-1 | Medium | CONFIRMED | EfsWeb3Gateway.sol:332, :528-540 | Chunked downloads can mix two revisions: `web3-next-chunk` repeats the request path, so each chunk re-looks-up the HEAD. An edit between chunks (or a load-balanced RPC at another height) gives 8,160 B of v1 + v2's bytes, all 200s, sha256 ≠ first header. Later-chunk error text (416 "offset out of range", 404 "not found: removed") becomes file bytes, since ERC-7617 clients ignore later statuses. Fix: next-chunk = `/~efs/v/<rev>?offset=n`. Gateway bytecode only (periphery redeploy). |
| T-1 | Medium | CONFIRMED | tools/deploy-plan.mjs:321 vs :324-327; tools/release.mjs:67-71, :339, :370 | release.json claims 41/41 units double-built and matched; 21 (no immutables, incl. every profile rule, whose codehash IS its Type id) return early before comparison. release:check drops the field; CI does no second build. Fix: compare every unit, count only compared. Tooling only. |
| T-2 | Medium | CONFIRMED | tools/gas-plan.mjs:156 | REUSE priced flat (measured on 64 B records) but the kernel loads the whole body (LedgerIngress.sol:591-595, :663-674). 32 REUSEs of 8,192 B "fit" at 6,077,436; measured 25,730,945 (> 2^24). Real ceiling ~20, planner allows 64. ~794k per large REUSE vs model 180,176. Fix: per-word REUSE term + record size into the planner. (SDK: no planner makes a REUSE today.) |
| T-3 | Low | CONFIRMED | tools/gas-plan.mjs:250-255 | No per-record body limit: a 16,384 B PUBLISH "fits"; kernel refuses (LedgerIngress.sol:587, E_BODY(leaf,1)). Fix: maxBody in planning.limits. |
| G-2 | Low | CONFIRMED | EfsWeb3Content.sol:160, :215 | Content-Length is always the whole file even with ?offset=n (40,000 B file, offset 12345: says 40000, streams 27,655). Fix: size − offset. Content-server change (codehash pinned in gateway → gateway redeploy too). |
| S-1 | Low | CONFIRMED | tools/locator-vectors.mjs:212, :218 | An Arweave id has 4 accepted canonical spellings (43 base64url chars = 258 bits; …Dt_U/V/W/X decode equal) → four records for one location. SDK at e65d0b5 and main 5046ab4 same. Fix: last char's alphabet index must be a multiple of 4. JS law == Solidity rule, so on-chain it is a Type change. |
| T-4 | Low | CONFIRMED | tools/fixture-registry.mjs:84-98 | Lease liveness compares local-time `ps lstart` strings and passes TZ through; under TZ=UTC every live lease reads dead and gc() deletes it and its port claim. Fix: pin TZ=UTC. |
| T-5 | Low | CONFIRMED | efs-fixture.mjs:1302 and other tool entry points | Via a symlinked path (macOS /tmp) `efs-fixture.mjs verify` exits 0 and checks nothing; `file://${argv[1]}` guard fails on paths with a space. pnpm scripts unaffected. Fix: realpathSync(process.argv[1]). |
| S-2 | Info | CONFIRMED | tools/locator-vectors.mjs:26-31 | Vectors claim to port sdk-v2 e65d0b5, which writes a spelling its own reader refuses (fixed on SDK main 5046ab4); citation stale, no vector covers it. |
| S-3 | Info | CONFIRMED | locator convention | `https://h` and `https://h/`, `web3://a:1` and `web3://a:1/` are both canonical: two records for one fetch. |
| G-3 | Info | CONFIRMED | EfsWeb3Gateway.sol:425 with :238 | Zero address's home routed as an object link, 404. Cosmetic. |
| G-4 | Info | CONFIRMED | EfsWeb3Content.sol:322-352 | .mjs .ico .xml .mp4 .mp3 .woff2 served octet-stream (browsers won't run .mjs modules); :332 caps extensions at 4 bytes, so woff2 can't be added as is. |
| D-1 | Info | reading | docs/LARGE-FILES.md:565-566; tools/RELEASE.md:3026 | Doc says 400 for a principal-id first segment; code and efs-fixture.mjs:1063-1064 say 501. RELEASE.md "36/36 units" vs release.json 41. |
| T-6 | Info | PLAUSIBLE | tools/checks.mjs:129 | Opcode lint stops at the first unlinked-library placeholder; no unit links a library today. |

Reproductions (paths relative to this folder):
- G-1..G-4: `cd src-copy && forge test --match-path test/periphery/HuntGatewayPoc.t.sol -vv` (6/6)
- T-2: `cd src-copy && forge test --match-path test/periphery/HuntReusePoc.t.sol -vv`
- T-1: `node poc/double-build-vacuous.mjs`
- T-2, T-3: `node poc/planner-reuse-maxbody.mjs`
- T-4: `node poc/registry-tz.mjs`
- T-5: run efs-fixture.mjs verify through /tmp; `node "poc/sp ace/guard.mjs"`
- S-1..S-3: `node poc/locator-diff.mjs`, `node poc/locator-diff-sdk-main.mjs`

Clean: URL and lens parsing (routing, slashes, empty segments, 32-name/255-byte limits, 0x/0X vs words, 64-principal
cap, malformed principals, contract-account refusal, offset overflow); head()/recordHeader() field positions; header
counts (≤3 gateway, ≤7 content + next-chunk); header injection (locators 0x21–0x7e, media types lowercase grammar,
names escaped); span-tree descent (lengths checked, terminates, 416 as documented); request() error path; Swarm release:
JS locator law == Solidity rule on 6,957 probes (poc/locator-law-probes.mjs + HuntLocatorLaw.t.sol 8/8), media-type
bitmaps match, locators.json regenerates byte-identical, seed bzz://b09360f9…/ returns 73 B with the expected sha256.

Not reproduced (dead audit's leads, plausible, tooling only): fixture-empty-claim (lease create/write race),
fixture-stray-file, fixture-range, fixture-ttl, fixture-args (`--ttl ""` → 0 = no TTL), gas-taglevel-boundary,
gas-nan-fits, plan-*.
