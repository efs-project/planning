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

## Limits

This compares one trusted lab rule across two revisions. The test owner controls both upgrade steps. LabBook binds its ledger and text type once during setup. The label alone does not prove the meaning of a rule, its initialization or its historical state. An actual activation needs independently reviewed code and configuration, preserved authority state including stops with no publications, and a specified transition or refusal for incompatible state. These tests check ledger writes during staging and offer acceptance **after** activation. The separate book checks the publication phase and the recorded execution set. The recorded set only changes on activation. The [staging model](SYNC.md#a-stop-while-an-update-is-waiting) pauses ordinary changes while the update is pending or refused, retains the independent stop and rechecks the latest control head on either exit. Repeat those checks in the integrated contract before enabling the path.

This study uses a direct caller on local profile 65001. It makes no choice of production capability, root format, evidence type or wallet. It exercises no freeze, canary, migration, rollback of a staged proxy, arbitrary replacement code, chain change, SDK interoperability, archive or production deployment.
