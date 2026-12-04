# Humanode deployment assessment: EFS v1 or v2 by Tue 2026-12-08

**Date:** 2026-12-01 · **Author:** @pm (Claude Code), from four dev reports and @pm's own read-only probes · **Status:** assessment only; nothing is compiled into a release, deployed, funded or scheduled.

**Context:** @james, 2026-12-01: "My goal is to deploy EFS v1 or v2 onto Humanode by Tuesday of next week. See if there are any blockers on v1 and v2 for that. Using v2 would be nice but we'd need to have the MVP ready. v1 should work but I'd hate to build long term communities on v1 then need to migrate over to v2 later."

**Related:**
- The experiment and the target window: [[Brainstorms/2026-07-24-codex-folder-voting-use-case]] (section "Humanode and Biomapper").
- The Ideas entry: [[Ideas]].

## The chain (measured read-only by @pm and the devs)

| | Mainnet | Testnet 5 |
|---|---|---|
| EVM chain id | 5234 | 14853 |
| Client | `humanode/v135.1` (Substrate Frontier) | v134.1 (older) |
| Block gas limit | 60,000,000 | 60,000,000 |
| Base fee | fixed 715,000 gwei (0.000715 HMND/gas); priority fee 0 | same |
| EVM level | Shanghai: PUSH0 ok; MCOPY, TSTORE, TLOAD, BLOBHASH, BLOBBASEFEE, CLZ are `InvalidCode` | same |
| Block time | ~6 s, GRANDPA finality; `safe` and `finalized` tags work | same |

- **Present:** Multicall3, and the Safe singleton factory (0x914d…43d7).
- **Absent:**
  - EAS and SchemaRegistry;
  - CreateX and the Arachnid CREATE2 proxy. Neither can ever be created at its canonical address, because each presigned transaction's gas price is below the fixed base fee.
  - the Safe 1.3 and 1.4.1 singletons, Permit2, and P256 at 0x100.
- **RPC:**
  - What works: EIP-1898 `eth_call` by blockHash, `eth_getStorageAt` by blockHash, JSON-RPC batches, `eth_feeHistory`, and `eth_estimateGas`.
  - What doesn't: `eth_simulateV1` is missing, and `eth_call` silently ignores state overrides.
  - `eth_getLogs` times out above about 10k blocks.
  - No rate limiting was seen.
- **No forking:** anvil cannot fork Humanode. Rehearse instead on a local `anvil --hardfork shanghai --base-fee 715000000000000 --gas-limit 60000000`.
- **Unknown:**
  - whether a fresh EVM account needs Humanode bioauth or biomapping to transact (one Testnet 5 transaction answers it);
  - whether `eth_feeHistory`'s quote of 625,000 gwei for the next block makes any wallet under-bid;
  - the largest gas one extrinsic may use.

## v1: feasible

- **No rebuild is needed.** Hardhat 2.22.19 compiles v1 at `evmVersion: paris` (no PUSH0, MCOPY or TSTORE). The v1 Dev disassembled the live Sepolia implementations, views, EAS and SchemaRegistry: none contain those opcodes. The full suite under `hardfork: "shanghai"` gives 673 passing, 0 failing, 23 pending. A one-line explicit `paris` pin is proposed.
- **Work, v1 Dev, about 1.5–2 days:**
  - per-chain constants;
  - a pre-step that deploys EAS, SchemaRegistry and CreateX where absent (00_efs_core.ts refuses any chain except Sepolia, its fork and the devnet);
  - Explorer custom chains for 5234 and 14853, with the logs tab hidden or paged;
  - a local rehearsal.
- **SDK:** no code change. It needs a deployment record (addresses and the 9 schema UIDs, which change because resolver addresses change), about half a day.
- **Cost at 715,000 gwei:**

| Item | Gas | HMND |
|---|---:|---:|
| EAS + SchemaRegistry | 4.97M | ~3,550 |
| CreateX, at a new address | 2.68M | ~1,900 |
| v1 core, views and bootstrap (54 txs, largest 8.9M) | 43.9M | ~31,400 |
| Safe 1.4.1 singletons (optional) | ~7.55M | ~5,400 |
| **Full deploy** | **~59M** | **~42,000** |
| One more file in an existing folder | 8.17M | ~5,840 |
| The first file in a new folder | 10.5M | ~7,540 |
| A file two new folder levels deep | 12.2M | ~8,750 |

- **Timing (v1 Dev's call):** Testnet 5 by about Dec 4–5 and mainnet by Dec 8 are feasible, if v1 vs v2, HMND funding, and EOA vs Safe ownership are settled by about Dec 4.
- **Risks:**
  - a second legacy v1 deployment to keep alive;
  - an EOA owning the upgradeable proxies until a Safe exists;
  - per-chain schema UIDs;
  - wallet fee handling;
  - the bioauth unknown;
  - Testnet 5's older client.
- **The migration cost:** v2 was ruled greenfield (Decisions 2026-08-08: no v1 compatibility or migration). v2's `importPublication` lane is a stub that reverts `E_RESERVED`. File bytes move freely, since the sha256 is unchanged. Folders, tags and authorship would have to be published again on v2, ideally re-signed by each author.

## v2: a disposable preview is feasible but tight; a lasting deployment is not

- **Source changes needed (contracts dev, scratch build at main 62ca981 with `evm_version = shanghai`):**
  - 24 `mcopy` sites in assembly;
  - the publication lock in transient storage (`tload`/`tstore`).
- **A crude patch builds and passes almost everything.** It moved the lock to an ordinary slot and replaced each copy with a word loop. Every src contract compiles inside the 19,660 B budget, the largest being LedgerIngress at 19,058 B. Results: 1,616 passed, 1 failed (a gas band: 30,549 against 30,200), 1 skipped, and one test file excluded for stack depth.
- **Ids are portable.** All 13 rule contracts compile to byte-identical runtime on Shanghai and Prague. A Type id is keccak(shape, refs, rule runtime codehash), so Type ids and record ids would match across chains.
- **The port is a kernel design revision, not a build flag:**
  - The lock becomes a persistent slot cleared explicitly. There is exactly one successful return, after the clear.
  - It needs an invariant test that the slot is zero after every call that returns.
  - It costs about +2,300 gas per publication after refunds, and about 20k more to supply up front.
  - The layout id changes.
- **Deploy dependencies:**
  - Use the Safe singleton factory in place of the Arachnid proxy. Addresses change; Type ids don't.
  - There is no network deployer yet, only the anvil fixture tool. Building one is 1–2 days.
  - An EOA owner is enough for a preview.
  - v2 doesn't need EAS, Permit2 or P256.
- **Gas profile:**
  - Contracts: a third schedule beside prague and amsterdam, with no EIP-7825 cap, re-measured rows on the Shanghai bytecode, and the Realm's floor Limits. It must be calibrated on Testnet 5 itself, because Frontier's gas accounting may differ where the kernel floor is exact. About 1 day plus the measurement.
  - SDK: half a day after that. It needs a fee-schedule band-match fix, because Humanode's 22,108-gas fresh slot falls in Prague's band. It also needs maxFee = baseFee on a fixed-fee chain: the default 2 × baseFee doubles the balance a wallet must hold.
- **Cost:**
  - Genesis is about 105.6M gas, about 75,500 HMND.
  - A small file is about 2.3–2.5M gas, about 1,650–1,800 HMND, and this needs re-measuring on Shanghai.
- **Open gates before ANY lasting deployment:**
  - The three Topics Type ids stay provisional until the Unicode table is generated, which waits on @james's code-point answer.
  - The freeze, the upgrade wrapper, `dependencyRoot` and the reproducible-build attestation aren't done.
  - The Shanghai kernel would be new and unreviewed.
  - Q47 is unsettled (signed lane and session grants off, so every save is a wallet prompt).
  - The gas model's known gaps remain.
  - There's no external audit, and v2 has never run on a live chain; there isn't even a Sepolia v2 yet.
  - The one-bytecode decision is open: compile for Shanghai everywhere, or keep two editions (Prague and Shanghai).
- **Contracts dev's call:**
  - A lasting v2 on mainnet by Dec 8: **no.**
  - A Testnet 5 preview with disposable data: **feasible but tight**, about a 2-in-3 chance if it is that dev's only work. It takes 1.5–2 days for the port and review, 1–2 for the deployer, and 1 for the profile and calibration, then the SDK and client chain profiles.

## Follow-up: the Shanghai port note (contracts dev, same day)

- **Where:** branch `fable/2026-12-01-shanghai-port-note`, commit `df530ea`, file `docs/SHANGHAI-PORT.md`. It is a proposal for review; nothing is built.
- **What it covers:**
  - the lock in ordinary storage, with the zero-after-every-returning-call invariant;
  - a copy helper;
  - the layout id;
  - the gas rows;
  - the factory.
- **Correction:** 16 MCOPY sites are under `src/` and 8 more are in three test files, not 24 in the contracts.
- **The one-bytecode decision (a one-way door, before the first lasting deployment anywhere):**
  - The contracts dev recommends one bytecode compiled for Shanghai on every chain, and @pm agrees.
  - The cost is about 2,300 gas, about 0.1% of a typical 2.3M publication.
  - The saving is one kernel and one layout to review, audit and keep, instead of two.
  - Record ids are portable either way.
  - It is not asked of @james now. It goes with the lasting-deployment gates.

## Recommendation (@pm)

1. **Make Dec 8 a disposable Testnet 5 preview, not mainnet communities.**
   - A lasting v2 can't be ready.
   - A lasting v1 is the migration @james wants to avoid.
   - At HMND's recent price, about $0.0015–0.003 (unverified market quotes), a mainnet v1 file is about $9–26. A v2 file would be about a quarter of that, re-measured.
2. **Aim for v2 on Testnet 5, with v1 on Testnet 5 as a parallel fallback.**
   - The v2 contracts dev does the port, deployer and profile; the v1 Dev does the v1 per-chain work. They're independent, so they can run side by side.
   - Decide on Fri Dec 5 which one is shown on Dec 8.
3. **Plan a lasting mainnet deployment after the freeze gates close,** using what the preview teaches about gas, cost and the one-bytecode decision.
4. **Keep it outward-safe:**
   - Every deploy, testnet included, needs @james's yes.
   - Mainnet needs a key he holds.
   - A testnet deployer key is a throwaway, created only with his yes.

## Owner questions

1. **The goal for Tuesday:** a disposable Testnet 5 demo (recommended), or real communities on mainnet from day one (v1 only, with a later move)?
2. **The path:** v2 preview plus a v1 fallback in parallel (recommended), v2 only, or v1 only?
3. **Testnet tokens and keys:**
   - a source of Testnet 5 HMND: about 75.5k for the v2 genesis and about 42k for v1, if fees match mainnet;
   - yes or no to a throwaway deployer wallet for Testnet 5.
4. **Bioauth:** do fresh EVM accounts need it to transact? Victor may know.
5. **Why Humanode:** if it's for the Biomapper poll, Biomapper is also bridged to other chains, such as Base.

## Follow-up: Testnet 5 and mainnet probes (2026-12-04, contracts dev, read-only)

These are interim results; the contracts dev's full report is still being written. Nothing was sent to either chain.

- **The most gas one transaction may carry is 52,000,000, on both chains.** It is computed from the live runtime metadata and Humanode's source, which agree to the unit:
  - a normal extrinsic may use at most 1,299,886,362,000 ref_time;
  - an EVM transaction weighs gas_limit × 25,000 − 113,638,000;
  - the pool refuses anything heavier (ExhaustsResources).

  No mined transaction confirms it yet; the largest seen on Testnet 5 used 5.3M.
  - Simulation can't find the cap. eth_call and eth_estimateGas accept up to 600M, and eth_estimateGas can overshoot by about 10% with no error. So a planner must apply the cap itself.
  - Default to 30M. Go up to 48M if a step needs it. Nothing between 48M and 52M until a real Testnet 5 transaction proves inclusion, which needs @james's go.
- **Corrections to the chain section above:**
  - **The Arachnid CREATE2 proxy is on Testnet 5,** deployed 2023-08-03 when the base fee was 8 wei. It is not on mainnet.
  - **The Safe singleton factory is on both chains,** and its runtime is byte-identical to Arachnid's. The v2 deployer will use the Safe factory on both Humanode chains, so a Testnet 5 rehearsal predicts mainnet's addresses.
  - **The base fee has changed before and can change again.** It is a runtime constant, changed by upgrades: 10,000 gwei until autumn 2026, then 4,300,000 gwei for about six weeks, then 715,000 gwei since late October. It can move again, in either direction, at any upgrade. At 4,300,000 gwei the v2 genesis would have cost about six times more, so every HMND budget above is at 715,000 gwei only.
  - **eth_call honours a `code` state override on Testnet 5.** The section above says overrides are ignored.
  - **Also present on Testnet 5 only:** the Safe 1.3.0 singletons and the ERC-4337 EntryPoint v0.6 and v0.7.
- **eth_feeHistory under-predicts.** It forecasts 625,000 gwei for the next block while blocks charge 715,000 (measured by the v1 SDK Dev). Both SDKs price from the latest block's base fee on these chains, never from feeHistory.
