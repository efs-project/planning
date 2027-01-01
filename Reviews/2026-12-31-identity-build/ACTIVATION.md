# Does a stop survive a new ingress?

A backup stops A before A's first publication. Nothing in the publication history or next nonce distinguishes this A from one that never enrolled. The question is whether a replacement writer can still tell.

## Two disposable comparisons

[UpgradeBase.sol](UpgradeBase.sol) follows the same-index sequence in [PopulatedUpgrade.t.sol](https://github.com/efs-project/contracts-v2/blob/92adebedc2770de2a139729f6638e8613ffd3014/test/upgrade/PopulatedUpgrade.t.sol). Each run upgrades a local proxy to a new implementation with new ingress, apply and control components. A fresh ledger write between implementation change and activation fails with execution drift. The test contract also advances the registry and requests revision 2.

* [LegacyActivation.t.sol](LegacyActivation.t.sol) runs against the original **handoff experiment**. Each new ingress creates an empty LabBook. The old book still says stopped. The same ledger and same index nevertheless accept a fresh A write at nonce zero. This is a limitation of that experiment. The unmodified contracts revision has no managed handoff.
* [activation.mjs](activation.mjs) makes a second experimental export require the same book from genesis through revision 2. It uses the existing capability bit 8 and verifier profiles root as local test inputs. The pin commits to a profile label, the book address and its runtime code hash. The execution set includes that pin and the capability. Changing grants and history can still advance within the same book. Both fresh write paths check the active pin. Native and legacy signed attempts for managed A still consult the book. Legacy signed intents still require empty authority fields.

## Observed results

**One comparison and eight candidate tests passed on each of Prague and Shanghai.** The comparison passes by reproducing the lost stop. [ActivationStudy.t.sol](ActivationStudy.t.sol) checks the candidate. The three Solidity files passed the formatter check. Compiler warnings were present.

| Case | Observation |
| --- | --- |
| Stop at nonce zero | After activation the stop and head remain. Fresh native and legacy signed A writes fail. The backup proposes B, B accepts and publishes for A. A reaches nonce 1, B stays at 0 and the former manager remains blocked. |
| Populated account | The text grant, old receipt, head and next nonce survive in this storage comparison. Exact native and managed retries identify the original ordinals. A conflicting payload fails. An unused request bound to the previous execution set fails at field 2. The same device can prepare a fresh request and succeed in this comparison, which checks only the Type. The [stricter signed comparison](ROUTE.md) adds the required law and execution review. Preserving a grant row alone does not keep it usable. |
| Pending transfer | The original proposal and authority head are unchanged. The change in execution set changes the required acceptance digest. B cannot accept the old offer after activation. |
| Revision metadata | The execution set changes while the index address and generation stay fixed. Both rows show the same capability mask and pin. Revision 2 flags are zero for this component replacement with no index or controller change. |
| Incompatible activation | A new book with identical runtime code, an old pin claimed for a new book, a missing pin, a stripped capability and missing book code all fail. The ledger stays at revision 1 and fresh writes remain blocked. Staging the proxy and registry is separate from ledger activation. |
| Changed code after activation | A test-only code substitution stops fresh preparation on both paths, including an unrelated native write. This deliberately broad failure affects availability. |

## Repeat offline

Use two disposable exports without Git metadata. Start with the **modified** handoff export from step 2 of `Reviews/2026-12-31-controller-handoff/README.md` at planning revision `b98d6389660cc8f61f92b8d6bc83d82288df8e24`. That step takes contracts-v2 `92adebedc2770de2a139729f6638e8613ffd3014` with its locked dependencies, copies BeforeMove.t.sol, LabBook.sol and Move.t.sol into test/consumer and runs `node move.mjs` once at the export root. Copy that result twice without out or cache. Use Forge 1.8.3, solc 0.8.37 and Node 26.12.1 with dependencies already available. No reader, wallet service, private credentials or RPC are needed.

Run from the directory containing these five study files with copies in `control/` and `export/`. Use the local shared build slot where applicable.

```sh
set -e
cp UpgradeBase.sol LegacyActivation.t.sol control/test/consumer/
cp UpgradeBase.sol ActivationStudy.t.sol export/test/consumer/
(cd export && node ../activation.mjs)
for study in LegacyActivation ActivationStudy; do
  dir=control
  if [ "$study" = ActivationStudy ]; then dir=export; fi
  (
    cd "$dir"
    for profile in default shanghai; do
      timeout 300 env FOUNDRY_PROFILE="$profile" forge test --offline -j 2 \
        --match-path "test/consumer/$study.t.sol" -vv
    done
  )
done
```

## Losing a phone during an update

**Six additional cases passed per target in a separate experiment.** [ReductionStudy.t.sol](ReductionStudy.t.sol) actually changes the implementation behind a test proxy. The coordinator first pauses the book and installs the candidate. An attempted activation without the required policy fails, leaving the registry at its old revision. In this setup only a previously pinned path can reduce access at idle. No permission expansion, ordinary use or restoration can run during the pause. An admitted reduction advances the live control history while publication count stays zero.

| Exercise | Result |
|---|---|
| No backup, revoke just the phone, roll back | The stale review failed. The coordinator restored the previous implementation using the latest book. The phone’s old renewal and queued post failed. The laptop used slot zero. A fresh grant worked and the old revoke could not remove it. |
| Lost labels, end all grants | Advancing one reset version invalidated a pending move and both grants. A delayed renewal failed. Re-pairing one phone left the laptop out. A delayed reset could not remove the new grant. |
| A → B → A with a queued renewal | B could explicitly regrant the laptop after the old renewal failed. A fresh laptop post worked. In the return branch both earlier requests still failed at the same unoccupied slot after new approval. An old revoke failed. The new laptop request worked and the initial publication ID survived. |
| Reset, independent stop, then activate or roll back | Both exits rejected the cut taken after reset but before stop. A manager reduction while stopped failed. Both fresh exits preserved the stop with no offer or posts. A separate recovery appointment enabled the first publication. |
| Rollback with no loss or revocation | The original offer worked before staging. With identical execution restored and no intervening stop, it failed both alone and alongside a fresh offer on identical terms. Only the new acceptance worked. Publication count stayed zero. |

The coordinator is a trusted single test contract. Its exit switches components and checks the latest book head in one reverting transaction. The pause is explicit. This is a comparison for one pinned book with functioning ledger phase and execution reads. It assumes correct coordination of the pause, installation and exit. It cannot establish safety through arbitrary replacement code or an unavailable implementation. A failed attempt to narrow access remains **pending**. Verify the actual authority before resuming. The stop and move helpers remain simplified test inputs. They do not implement an independent, fully versioned recovery journal.

The [generator](reductions.mjs) disables the earlier grant toggle in this export. A new grant or renewal must bind the reviewed control head and execution, even on a rollback to exactly the previous code. The fixture uses one subject per book. Do not make every account wait for a quiet global history. In the integrated design demonstrate preservation of the actual latest state while unrelated accounts continue to stop. Retain the [historical execution environment](../2026-12-31-types-spec/REVIEW.md) separately.

To repeat, start another fresh copy of the [instrumented guest export](ROUTE.md#reproduce) after `instrument.mjs`. Copy `ReductionStudy.t.sol` into `work/test/consumer/`. Run only these tests in the modified export. The inherited guest tests belong to the earlier export.

```sh
set -e
cd work
node ../reductions.mjs
forge fmt --check test/consumer/ReductionStudy.t.sol
for profile in default shanghai; do
  timeout 300 env FOUNDRY_PROFILE="$profile" forge test --offline -j 2 \
    --match-path test/consumer/ReductionStudy.t.sol --match-test test_reduction -vv
done
```

## Limits of the original two comparisons

This compares one trusted lab rule across two revisions. The test owner controls both upgrade steps. LabBook binds its ledger and text type once during setup. The label alone does not prove the meaning of a rule, its initialization or its historical state. An actual activation needs independently reviewed code and configuration, preserved authority state including stops with no publications, and a specified transition or refusal for incompatible state. These tests check ledger writes during staging and offer acceptance **after** activation. The separate book checks the publication phase and the recorded execution set. The recorded set only changes on activation. The [staging model](SYNC.md#a-stop-while-an-update-is-waiting) pauses ordinary changes while the update is pending or refused, retains the independent stop and rechecks the latest control head on either exit. Repeat those checks in the integrated contract before enabling the path.

This study uses a direct caller on local profile 65001. It makes no choice of production capability, root format, evidence type or wallet. It exercises no freeze, canary, migration, rollback of a staged proxy, arbitrary replacement code, chain change, SDK interoperability, archive or production deployment.
