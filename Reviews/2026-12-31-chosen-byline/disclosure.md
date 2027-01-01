# Which permission produced the post?

31 December 2026 · Follow-up to the [January identity plan](README.md) and [first ten cases](evidence.md) · [Posting and copies #29](https://github.com/efs-project/contracts-v2/issues/29) · [Wallet changes #33](https://github.com/efs-project/contracts-v2/issues/33)

**A guest can credit the publishing account while the permission used remains unknown.** In two successful batches, Safe and EFS emitted exactly the same sequence of recorded logs. Only one batch used the second module to publish. A separate experiment found that a receipt can disclose which credential was used even when it contains no address for that credential.

For A1/A2, test three questions separately. Who published this occurrence? Which call produced it? What rule constrained that call? Preserve the smallest independently checkable answer the product promises. The OS should report the limits and avoid guessing a device. No field, wallet integration or freeze is approved here.

## Same logs, different work

[Pairing.t.sol](Pairing.t.sol) uses a local Safe v1.5.0 proxy with two owner-enabled test modules and Safe's [MultiSendCallOnly](https://github.com/safe-fndn/safe-smart-account/blob/dc437e8fba8b4805d76bcbd1c668c9fd3d1e83be/contracts/libraries/MultiSendCallOnly.sol). From the same snapshot, module A starts one of two fixed batches. B can do exactly two things through the Safe, publish a fixed note or read the ledger's Realm origin.

| A's batch | B's call through the Safe | Observed event order, omitting other EFS logs |
|---|---|---|
| Ask B to publish | Publish the note | Published → B succeeded → A succeeded |
| Publish the note, then ask B to read | Read the Realm origin | Published → B succeeded → A succeeded |

The test checks the different module call inputs, one publication in each branch, its exact Record and the entire `Published` event. The encoded publication views matched. **All recorded logs matched in order, including emitter, topics and data.** Both EFS rows had `Retention.STATE`. The outer call inputs differ. We compared neither signed transactions nor complete Ethereum receipts. Foundry recorded local calls without block inclusion proofs.

Both batches used A. The disputed claim is specifically “B authorized this publication.” Choosing the nearest success would give the wrong answer for the second batch. Counting one publication and two successes still leaves the question open. In this fixed example the authenticated input and known code would distinguish the two. This is ordinary batch behavior. The [direct-call comparison](evidence.md#what-safe-added) remains useful where the one possible path can be established.

[Safe's module execution](https://github.com/safe-fndn/safe-smart-account/blob/dc437e8fba8b4805d76bcbd1c668c9fd3d1e83be/contracts/base/ModuleManager.sol#L118-L124) emits success after the module guard's final check. [Owner execution](https://github.com/safe-fndn/safe-smart-account/blob/dc437e8fba8b4805d76bcbd1c668c9fd3d1e83be/contracts/Safe.sol#L199-L205) emits success before the transaction guard's final check. There were no guards in the experiment. Do not infer a call tree from event position.

## What a public proof adds

[Disclosure.t.sol](Disclosure.t.sol) compares the [original numbered result](WalletRoute.t.sol) with a second fixed account. Both verify the active caller and grant generation at execution. The second stores **owner** or **limited** for each successful post, keyed by ledger, Principal, publication, admission, nonce and Record. An absent entry means **unknown**. This account handles one immediate note. The [prior queue test](evidence.md#what-the-reader-got-back) used the original account. Each comparison between callers starts from the same snapshot within one implementation.

**Before anyone posts.** The earlier two-account test reused an owner and both callers. This time each account had a distinct owner and posting caller. We changed only whether they shared an unused standby posting credential. At zero admissions the public getter already reported that known credential on both accounts in the shared case. Stopping and re-enabling it on one left the other unchanged. The two guest histories stayed separate, one post each. The compared citation inputs and numbered results matched across the two scenarios. The getter permits checking a known address and does not enumerate credentials. The standby could post. It had no recovery power.

**At publication.** Suppose the observer knows exactly two possible posting credentials X and Y and their complete, authenticated status at execution. Odd generations are live. A stop advances the number to an even value. Regrant increments again. The table counts candidates with no sender or call data supplied to that observer.

| X, Y then | Limited path alone | With the original numbered result |
|---|---|---|
| 1, 1 | X or Y | Both produced the same result for 1 |
| 2, 1 | Y alone | Only Y could post |
| 3, 1 | X or Y | 3 distinguishes X and 1 distinguishes Y |

The first account's opening includes the generation. The second still refused X's old generation after regrant. X at 3 and Y at 1 produced the same limited result. The owner produced a distinct verdict for the same occurrence. This narrows the earlier statement that the receipt cannot identify a caller. **The number alone is local to a credential. Together with complete history it can pick one out.** Even a route alone can single out the last eligible caller. With incomplete enrollment history, withhold that inference.

**At copy.** In each version we re-enrolled X on Alice’s account, issued the same note a second time, stopped X and had Bob republish identical bytes as owner. Alice's second result remained at her account and Bob's result belonged to his own occurrence. In the smaller version the Record alone and the exchanged references returned unknown. A copy carrying Alice's numbered evidence can carry the extra inference. A reader needs the exact source occurrence and evidence to check it. This was same-ledger republication with access to source state. Independent export, cross-Realm import and recovery remain open.

**In the surrounding history.** Direct callers and grant numbers were visible to the test harness. If a retained transaction already exposes them, shrinking the result cannot undo that disclosure. [Safe setup](https://github.com/safe-fndn/safe-smart-account/blob/dc437e8fba8b4805d76bcbd1c668c9fd3d1e83be/contracts/Safe.sol#L97), [module changes](https://github.com/safe-fndn/safe-smart-account/blob/dc437e8fba8b4805d76bcbd1c668c9fd3d1e83be/contracts/base/ModuleManager.sol#L126-L149) and [owner changes](https://github.com/safe-fndn/safe-smart-account/blob/dc437e8fba8b4805d76bcbd1c668c9fd3d1e83be/contracts/base/OwnerManager.sol#L88-L103) also leave evidence outside the posting window. The [first test module](SafeByline.t.sol) embeds a [Solidity immutable](https://docs.soliditylang.org/en/v0.8.37/contracts.html#constant-and-immutable-state-variables) caller in runtime code. Separate module addresses can still expose reuse. A shared service can serve unrelated people. None of this authorizes joining profiles or establishes who held a device.

## The next independent reader

For a restricted direct-call wallet, try to recover the following from a retained package with the original service and app database gone. These are proof obligations, with equivalent forms allowed.

1. **Publication.** Authenticate the Realm, deployment, branch, ledger and applicable rules at the chosen finalized point. Match the ledger emitter, ordinal, publication ID, Principal, admission range, proof kind, effects hash and revision to the exact ordered actions, leaf and Record. [LedgerReads](https://github.com/efs-project/contracts-v2/blob/92adebed/src/readers/LedgerReads.sol#L361-L396) grades the retention of EFS authorship evidence. That grade says nothing about external wallet logs. For a native intent bound to an acceptance profile, preserve the input or reproduce the historical fold. The stored zero is insufficient to reconstruct the [digest](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerIngress.sol#L898-L918) in that case.
2. **Pairing.** For Ethereum transaction evidence, verify the canonical transaction and complete receipt, including applicable types, at the same index under the transaction and receipt roots of an authenticated header. Use receipt-local ordered log positions and match the exact Safe emitter and payload. A Safe transaction hash, external transaction hash and publication ID serve different purposes. [EIP-2718](https://eips.ethereum.org/EIPS/eip-2718#receipts) defines the index relationship. Geth distinguishes [log contents and derived RPC fields](https://github.com/ethereum/go-ethereum/blob/master/core/types/log.go#L29-L52). Prove a unique correspondence to the actual call. The two batches above fail this test with logs alone.
3. **Permission.** Authenticate the account instance and rules in force, including the proxy implementation, module code and configuration, enabled state, guard dependencies, owner or session policy, target, allowed effects and effective stop order. Prove that the policy governed execution. If necessary, retain a result from the enforcer tied to that exact effect and policy or replay from authenticated earlier state. Preserve the necessary code, state, inputs, block context, fork rules and earlier same-block changes. [Geth's tracing guide](https://geth.ethereum.org/docs/developers/evm-tracing#state-availability) explains the historical dependencies. Keep an account credit if this stronger test fails.

**Decision test for January.** Remove the transaction input, then the historical policy, then a source page in separate runs. The reader should lose only the affected claims. Repeat across a wallet implementation change and with a wider batch containing a refused action. Prefer wallet evidence when it passes. Where it fails, compare a small enforced result with ordered history. Require a credential-specific claim only for a stated use case. Keep wallet setup, recovery and device management outside the basic guest read.

## Repeat

**Six new checks and the ten earlier ones passed on both Prague and Shanghai.** Follow the [pinned setup](evidence.md#repeat), copying all five Solidity files from this directory into the disposable export's `test/consumer/`. Check [SHA256SUMS](SHA256SUMS) against the files here. In the export run the following.

```sh
timeout 15 forge fmt --check test/consumer/{ChosenByline,WalletRoute,SafeByline,Pairing,Disclosure}.t.sol
timeout 300 forge test --offline -j 2 --match-path 'test/consumer/{ChosenByline,WalletRoute,SafeByline,Pairing,Disclosure}.t.sol'
timeout 300 env FOUNDRY_PROFILE=shanghai forge test --offline -j 2 --match-path 'test/consumer/{ChosenByline,WalletRoute,SafeByline,Pairing,Disclosure}.t.sol'
```

An initial harness run attempted to register the same counted call expectation twice. The final test counts both calls together and checks each branch separately. Existing compiler warnings remain in dependencies. No live accounts, deployments, wallet UI, independently synchronized node or product changes.
