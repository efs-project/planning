# What did the contract checks cost?

[Integration findings](README.md) · [Prague receipts](prague.csv) · [Shanghai receipts](shanghai.csv) · [Alternate schedule frames](amsterdam.csv)

**The shared interpreter is affordable relative to this ledger's fixed rule. Whether the publication itself is affordable depends on the venue and workload.** A text editor should save drafts locally and publish deliberate revisions. A catalogue that already pays to replace a choice has a strong reason to check the subject during the same operation. None of these prices buys the entire proposed system.

## What was paid in the local simulations

Median transaction gas used from five alternating repetitions on each local Anvil target. Every minimum and maximum equalled its median. The replays measure deterministic work for specific inputs. Network prices vary. [Costs.t.sol](Costs.t.sol) uses the existing ledger, registry, required first-generation indexes, body storage, native publication lane and test declarations at [92adebed](https://github.com/efs-project/contracts-v2/tree/92adebedc2770de2a139729f6638e8613ffd3014). Every receipt has an expected status and post-state checks. No suite or deployment gas is folded into a publication.

| Transaction or stated sum | Prague | Shanghai |
|---|---:|---:|
| Retain a new definition, interpreter already present | 108,478 | 108,478 |
| Register that retained definition | 240,649 | 240,624 |
| 64 ASCII bytes, fixed rule | 624,633 | 633,731 |
| 64 ASCII bytes, shared interpreter | 639,421 | 649,495 |
| 512 ASCII bytes, fixed rule | 1,001,310 | 1,011,276 |
| 512 ASCII bytes, shared interpreter | 1,050,146 | 1,061,088 |
| Second occurrence of a 64-byte text, different writer, explicit REUSE | 556,957 | 567,031 |
| Four distinct 64-byte texts, four consecutive transactions | 2,385,742 | 2,426,038 |
| The same four in one publication | 1,423,478 | 1,457,342 |
| Replace an existing choice, require exact Type | 511,596 | 520,710 |
| Replace it under the additional subject check | 515,475 | 524,589 |
| Wrong subject, checked app refused | 39,098 | 39,098 |
| Wrong final Tag, ledger refused | 374,883 | 399,404 |
| Malformed UTF-8, ledger refused | 306,868 | 329,850 |

**Definitions and text.** Retaining and registering a separate small “body text” definition cost 349,127 on Prague. Interpreter deployment, catalogue curation and migration are excluded. Each text Type already has one seeded Record. A fresh writer sends 64 or 512 ASCII characters plus two length bytes. Both rules require exact nonempty UTF-8 and share the same scalar helper. The fixed validator is specialized. The interpreter loads its definition and dispatches the operations. Their local descriptor keys and dependency declarations differ. These receipts price today's carrier with the test rules, without the proposed change to native identity.

At 64 bytes on Prague, the inclusive acceptor frames cost 8,535 and 23,323. At 512 bytes they cost 62,295 and 111,131. The full receipt differences were 14,788 and 48,836. A flat lookup fee alone cannot explain the larger gap. No general Unicode, complexity or production ceiling follows from two ASCII lengths. The [validation gas field](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerIngress.sol#L725-L749) is an entry minimum.

**Batching.** The batch and sequential comparison begin from one snapshot with identical bodies in the same order. The serial lines keep all earlier transactions, including principal, nonce and posting changes. Each starts a fresh access set. The batch shares transaction overhead and warm accesses, and changes atomicity and publication grouping. Savings were 40.33% and 39.93%. Use only where the four values belong in the same transaction. REUSE materializes occurrence history and rechecks the rule. It is a paid statement even when storage already holds the value.

**Choices.** Two [app principals](Choice.sol) use the same source with an immutable switch. Both have a valid old selection at revision one and require the same editor and exact target Type. One also compares the first stored word against the proposed subject. Their 100-byte calls to select the same good target differ in recipient. Both reached revision two. Their valid replacement receipts differed by 3,879 gas on each build, under 0.8%. The unchecked app also accepted Go for Chess. The checked one retained its exact prior head, admission and revision. A contract's Realm-qualified principal was essential. Looking up its address as a key principal returned unset. This measures an app-level guard on an existing Record. No claim about cost or coverage of a future kernel mechanism.

## What the index buys

The first four rows use the same fixed-width rule, eight 32-byte words and different numbers of declared exact Tag references. The zero case treats them as opaque, the one case checks only the leading word as a reference. The remaining two cases change both body layout and validator. Read those as controls for an incomplete index.

| Body and declared references | Prague write | Prague catch-up | Shanghai write | Shanghai catch-up |
|---|---:|---:|---:|---:|
| Repeated, 0 | 721,949 | 242,727 | 731,369 | 252,388 |
| Repeated, 1 | 761,384 | 275,154 | 770,866 | 286,110 |
| Repeated, 8 | 977,588 | 481,249 | 987,504 | 501,476 |
| Distinct, 8 | 1,019,600 | 481,249 | 1,029,480 | 501,476 |
| Parent and 9 identical Tags checked internally, 0 declared | 908,745 | 242,964 | 920,234 | 253,655 |
| Parent and 9 distinct Tags checked internally, 0 declared | 940,745 | 242,964 | 952,210 | 253,655 |

The extra 255,639 gas from zero to eight repeated positions on Prague includes checking and writing the positions. The matching catch-up difference is 238,522. One more occurrence in a previously unseen position and one more reference to an already warm target are different kinds of work. Distinct targets raise the eight-position receipt by 42,012. After allowing for calldata composition the increase is 42,000 on both builds.

[Rebuild](Rebuild.sol) creates a candidate generation with its own fresh stores, replays the prior history one unit at a time and stops at H. A separate transaction calls `buildUnits(1)` for the single new leaf. The driver checks its new frontier, unique list and live versus rebuilt probes for each declared position. All eight contain the correct first admission. Current whole-leaf work succeeds for these shapes. The column covers that one extra step only, excluding deployment and the earlier build. It is **not** an extra charge on normal publication. A generic zero for the ten-link Note remains an inadequate graph answer.

**Quotes.** The Prague eight-repeat receipt used 977,588 against a local estimate of 1,432,513. The [kernel quote](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerIngress.sol#L490-L529) for its index work returned a 710,800 prefix floor and 22,800 final reserve, with 28 fresh slots and six rewrites budgeted. The zero case and the ten-link Note both budgeted four fresh and six rewrites. These are planning inputs. Do not add them to receipt gas or infer observed storage counts from them. The [SDK fallback](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/publish.ts#L141-L148) lacks custom rule costs and [dependent parts can be unsimulated](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/publish.ts#L548-L574). A [send-time estimate](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/actions/send.ts#L585-L603) can come from a later head. A missing simulation means the total is unknown.

## What changes with the chain

**State pricing can dominate the decision.** [The project's schedule notes](https://github.com/efs-project/contracts-v2/blob/92adebed/docs/GAS-SCHEDULES.md#L136-L150) warn that Anvil 1.8.3 accepts the Amsterdam flag without reliable state pricing. An exploratory run produced superficially similar receipts. I discarded that comparison. I also discarded a compiler-profile comparison when the experimental setting changed the validator keys. The retained [frame comparison](frames.py) holds the Prague compiler target and ordinary compiler settings, sets Forge's runtime hardfork to Amsterdam and uses the fixture's corresponding floor prices. It checks bytecode templates for nine named components and the rule addresses. It does not assert identical configuration, calldata or state across fee schedules.

| Isolated Forge operation | Regular gas | State gas | Sum before ordinary refunds |
|---|---:|---:|---:|
| Fixed 64 | 482,787 | 1,664,640 | 2,147,427 |
| Interpreted 64 | 498,075 | 1,664,640 | 2,162,715 |
| Interpreted 512 | 768,800 | 3,035,520 | 3,804,320 |
| Four in one | 1,063,518 | 3,818,880 | 4,882,398 |
| Opaque 256 bytes | 515,903 | 2,154,240 | 2,670,143 |
| Eight declared, repeated | 692,342 | 2,937,600 | 3,629,942 |
| Type and subject replacement | 472,941 | 979,200 | 1,452,141 |

Five full fixture runs gave identical frame rows. The [fresh slot control](https://github.com/efs-project/contracts-v2/blob/92adebed/test/integration/FloorPrices.t.sol#L175-L190) checks the schedule against the project's table. The 64-byte interpreted example consumed 17 × 97,920 in state gas. Only regular gas changed between its two rules. Forge's isolated frame includes intrinsic gas, reports regular gas before ordinary refunds and reports net state gas separately. On the Shanghai control, successful ledger writes showed a 19,900 difference between the pre-refund frame and the receipt. Use the receipts for paid gas on those two targets. The alternate table is a sensitivity test. It supplies no receipt, live fork assertion, inclusion or above-cap reservoir proof. See the [state gas proposal](https://eips.ethereum.org/EIPS/eip-8037).

For a sense of scale, at an **assumed** effective 1 gwei per gas on the Prague pricing model, the 64-byte publication would cost 0.000639421 ETH and the four-Record batch 0.001423478 ETH. Multiply by ten at 10 gwei. On the assumed [Humanode Testnet 5 profile](https://github.com/efs-project/contracts-v2/blob/92adebed/chains/humanode-testnet5.json), 649,495 × 0.000715 gives 464.39 test units, or about 260.50 per Record in that batch. These are test-token scenarios, with no exchange-rate assumption. The [Humanode mainnet profile](https://github.com/efs-project/contracts-v2/blob/92adebed/chains/humanode.json) separately records a factory blocker. Do not budget a rollout from an EVM gas comparison. [Ethereum gas accounting](https://ethereum.org/en/developers/docs/gas/) uses the effective gas price. On [Base](https://docs.base.org/base-chain/network-information/network-fees), include the L1 data charge as well as L2 execution. Remeasure the actual signed route and complete payload on the destination.

## Reproduce locally

For a quick check run [check.py](check.py) against the tables. For a full replay use Node 26.12.1 with Keccak support, Python 3.15, Forge and Anvil 1.8.3 (cae51ad), solc 0.8.37 available offline, optimizer 200, via IR. No public RPC endpoint, wallet, fork state, database or private credentials required. Use paths without spaces for the earlier writer's subprocess. Start in this review directory with a local contracts-v2 Git repository containing the pin and its [installed dependencies](https://github.com/efs-project/contracts-v2/blob/92adebed/README.md#L120-L136). Run with normal Python assertions enabled. The second argument must be a new directory outside your checkouts.

```sh
shasum -a 256 -c SHA256SUMS
python3 -I -B check.py
review="$PWD"
repo=/path/to/contracts-v2
trial="$(mktemp -d)/contracts"
python3 -I -B replay.py "$repo" "$trial"
cd "$trial"
for fork in prague shanghai
do
  python3 -I -B "$review/receipts.py" "$fork"
  python3 -I -B "$review/receipts.py" "$fork" venue
done
cmp scratch/default/prague.csv "$review/prague.csv"
cmp scratch/shanghai/shanghai.csv "$review/shanghai.csv"
cmp scratch/amsterdam.csv "$review/amsterdam.csv"
```

[replay.py](replay.py) archives the pinned commit into the new directory, copies the three pinned dependencies, the previous writer's vector and test sources, and adds a scratch write permission there. The only upstream source adjustment makes the test fixture's setup overridable so it runs in the same call as the state dump. The repository's application code is untouched. It bounds Forge subprocesses, runs eleven behavioral tests and exports one fixture on each build, then checks the separate frame schedule. It keeps logs under the new directory. Verify the tests and output counts. An earlier exact-name test pattern selected no export. The script now checks that the intended test actually passed.

[receipts.py](receipts.py) starts a disposable loopback Anvil node on a random port with a private temporary IPC path, 30 million local block gas limit, no fork and a watchdog. Only the generated test accounts are used. The receipt run starts with a synthetic initialized fixture on local chain 31337. The separate venue run starts from empty histories on the two test IDs. No gas inference uses those smaller stores. The script applies a local 16,777,216 limit for this comparison. Shanghai limits depend on the venue.

- Per receipt build, 31 transactions in a pass, including three expected refusals. A diagnostic pass records inclusive call frames for the three named test rules. Five measured passes alternate group order, restoring the same pre-state per group. Setup, four serial writes and each write followed by its candidate replay retain their internal order. Refusals compare the expected outer error, status, empty logs and selected state. Gas spent on a failed send is real in this model.
- The successful transaction uses its own local estimate as its limit with the same sender and calldata, no intervening write. A predicted refusal uses a generous explicit limit for observation. CSV `estimate` is blank for refusals. `bytes` and `zeros` refer to calldata. `ruleGas` is nested within the receipt and zero if no tracked rule ran. `probes` counts checked post-state reads. `indexFloor`, `reserve`, `fresh` and `rewrites` are prior budget outputs where collected.
- The fixture asserts submitted body words, headers, occurrence and Type counts, ordinals, selected head state and index results. The local driver compares its readbacks byte-for-byte against those expectations. This shares the same ledger code. Independent interpretation is tested separately. If a reproduction differs, inspect compiler settings, fixture state, bytecode, fork, calldata composition and probes before using its prices.

No deployment of a real Realm, live call, currency spend, end-user signing test, production endorsement or mainnet fee quote.
