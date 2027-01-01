# Can a guest verify one old post without a device list?

**Yes in this bounded experiment, given an independently held test checkpoint and a trusted interpretation of the active rule.** The guest uses a single text publication, an expected reference and account and storage proofs. The guest needs neither a wallet database nor a list of signers, devices or approvals. This does not establish anonymity, a live chain's finality or production support.

**Four tests passed on each of Prague and Shanghai.** Two runs per target produced identical checkpoints, requests and serialized packages within that target. A fresh process with read access restricted to its runtime dependencies, the reader and only three input files verified the revision 1 post as POST-only against the other run's checkpoint. With only the revision 1 rule omitted, the earlier route became unknown and revision 2 still verified. These repeat runs are a reproducibility check with one toolchain. The approved rule list represents an independent review of the named activation and text law. The fixture derives that list from a trusted run for comparison. A production reader must authenticate the rule separately.

## Compare the same words

[RouteStudy.t.sol](RouteStudy.t.sol) starts one local EFS implementation twice from the same snapshot. The first branch publishes “picnic” through the manager. The second has exactly the same byline, nonce, ordinal, action, text, effect, relayer and signed verification profile. A posting key authorized that occurrence. The reviewed requests and decision commitments differ. Both publications verify under their own checkpoints. Only the latter proves POST-only use.

In the second branch the reader opens **one later state after an upgrade**.

| Alice's publication slot | Text | Accepted through | Reader with both rules | Reader missing only the old route rule |
|---|---|---|---|---|
| 0 | picnic | first device, revision 1 | POST-only | credit verified, route unknown |
| 1 | sunday | first device, revision 1 | POST-only | credit verified, route unknown |
| 2 | picnic | second device, revision 1 | POST-only | credit verified, route unknown |
| 3 | picnic | new manager acting for Alice, revision 2 | manager | manager |

The first device was revoked and a queued write refused. A same-index implementation upgrade preserved the authority book. The second device made a fresh request for the same Type under the new execution rules. Its prior review no longer qualified. The manager changed. A different author published the same Record in a second local Realm. Their own credit and manager route verified independently. These facts alone establish neither copy causality nor a destination-certified import.

Other cases cover revocation before the first publication with the laptop still able to use nonce zero, the same words under a different Type accepted for the manager and refused for a device, permission expiry one tick before, at and after the boundary, and a rejected body leaving neither commitment nor consumed slot. The exact law fixture pins execution, text Type, acceptance profile, index obligations, generation and expiry. That provides a way to enforce a reviewed choice. It cannot decide whether an arbitrary app interprets a string as a command. The builder must admit only a reviewed inert rule with no additional app authority.

## What is verified

1. [instrument.mjs](instrument.mjs) extends the [activation experiment](ACTIVATION.md) in a **separate export**. The test rule checks its current grant inside the publication lock. The signed path carries a manager or limited verdict through the execution. Only after all effects and final checks succeed does the kernel write two experimental commitments to that publication's existing witness positions. One binds the actual occurrence and ordered effects. The other binds the enforced result to the first. A reverted call keeps neither. This is one test representation. Any production representation must preserve separately needed signature evidence and negotiate its own activated capability.
2. The capture builds Ethereum-format account and storage tries over the test's state dump using EthereumJS. It exports a short list of inclusion paths, the text and occurrence fields. The observer separately retains the test root, source identity, last revision, approved rule contexts and expected occurrence. This fixture trusts that observer for the execution rules and checkpoint. A second deterministic run checks reproducibility. A sender's self-declared checkpoint is insufficient.
3. [route.mjs](route.mjs) authenticates the ledger account and its storage root. It checks the exact Principal and nonce lookup, admission ordinal, leaf zero, Record, Type and body, canonical single action, publication ID and credit commitment. For each occurrence it checks the retained revision's accepted chain ID, execution set and admission and publication boundaries, including the next revision when needed. The two revisions share the same Realm identity and chain. The test permits at most two revisions. Missing credit evidence withholds that credit.
4. The guest checks the separately recognized route rule for that occurrence and the decision slot at the same root. Removing or exchanging a decision across publications, copies or branches never establishes the missing permission. No negative result implies a manager action. The older [full diagnostic](../2026-12-31-controller-handoff/README.md) also verifies a credential and relayer. A valid full stamp needs a separate check of its limited flag. This smaller export makes neither credential nor submitter claims.

**Disclosure check.** The first two posts have the same original permit, the third a different one. Capture scans every serialized packet, including proof nodes and the separate publication elsewhere, for both permit values, both delegated keys, the relayer, backup and replacement. None of these literal values occurred. Publication identifiers, public byline and content, timing inferable from order, source and commitments remain observable. The same root and shared trie nodes can group packets. A public transaction, low-entropy candidate inputs, a known enrollment or a single eligible key can reveal more. Keep raw logs, dumps, complete receipts and approval material out of ordinary guest copies. A privileged audit export needs a separate preview.

**Trust boundary.** This is a local proof of inclusion under a synthetic state root. Production requires an independently authenticated finalized header or equivalent checkpoint, actual source and fork rules, historical enforcement code and configuration, the relevant rule preimages and evidence that upgrades preserved history. Test a fresh operator and an independently preserved package. Preserve branch-specific proofs and support an unknown answer on gaps. See [Ethereum's trie description](https://ethereum.org/en/developers/docs/data-structures-and-encoding/patricia-merkle-trie/), [proof format](https://eips.ethereum.org/EIPS/eip-1186), [block pinning](https://eips.ethereum.org/EIPS/eip-1898) and [the ledger layout](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/layout/Layout.sol#L280-L370).

## Reproduce

Use a fresh disposable export of [contracts 92adebed](https://github.com/efs-project/contracts-v2/tree/92adebed) prepared through the earlier [move.mjs step](../2026-12-31-controller-handoff/README.md#repeat-without-a-wallet), with the locked Solidity dependencies. Copy this study's files into an empty working directory with that export under `work/`. Install exact dependencies `@ethereumjs/mpt@10.1.0`, `@ethereumjs/rlp@10.1.0` and `viem@2.58.4` in the working directory. Use Node 26.12.1, Forge 1.8.3 and solc 0.8.37. Run offline with the shared build slot where applicable.

```sh
set -e
mkdir work/captures
cp RouteStudy.t.sol work/test/consumer/
(cd work && node ../activation.mjs && node ../instrument.mjs)
for profile in default shanghai; do
  for run in first second; do
    name="$profile-$run"
    (cd work && timeout 300 env FOUNDRY_PROFILE="$profile" forge test --offline -j 2 \
      --match-path test/consumer/RouteStudy.t.sol --match-test test_guest -vv) > "$name.log"
    node route.mjs capture "$name" "$name.log" work/captures
  done
  diff -qr "$profile-first" "$profile-second"
  node route.mjs open "$profile-first" "$profile-second"
  node route.mjs one "$profile-first/source0.json" \
    "$profile-second/source.checkpoint" "$profile-second/source0.request"
done
```

The named tests exercise only this experimental path. Other handoff tests use a different witness format and belong in their original unmodified comparison export. The command for one packet can run with only those three input files plus the reader and its runtime dependencies. Keep the test-only trust files separate from the packet in transit.
