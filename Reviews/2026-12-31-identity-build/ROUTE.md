# Can a guest verify one old post without a device list?

**Yes in this bounded experiment, given an independently held test checkpoint and a trusted interpretation of the active rule.** The guest uses a single text publication, an expected reference and account and storage proofs. The guest needs neither a wallet database nor a list of signers, devices or approvals. This does not establish anonymity, a live chain's finality or production support.

**Six tests passed on each of Prague and Shanghai.** Two runs per target produced identical checkpoints, requests and serialized packages within that target. Fresh processes with read access restricted to runtime dependencies, the reader and three input files each checked the three individual claims below against the other run's checkpoint. These runs check reproducibility with one toolchain. The fixture derives its approved rules from a trusted run. A production reader must authenticate the rules separately.

## Start before Alice adds her first device

In the mixed history the same ordinary author publishes “picnic” three times. The test opens these three **named** occurrences at one later root. A separate profile check below verifies the supplied set for that author.

| Slot | What actually happened | Result at the later checkpoint |
|---|---|---|
| 0 | Ordinary direct call before enrollment | Credit verified. No managed permission claim. |
| 1 | Signed posting grant after enrollment | Same credit, POST-only permission verified even after revocation. |
| 2 | Manager B after the update and transfer | Same credit, manager route verified. B’s personal page is separate. |

The first post has no experimental receipt. Use the [original layout](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/storage/LedgerStorage.sol#L182-L210) and [reader rule](https://github.com/efs-project/contracts-v2/blob/92adebed/src/readers/LedgerReads.sol#L397-L409). Verify the ordinary key, native proof kind, revision, nonce, unguarded request, digest, action and Record, including the original index, code hash and manifest. Recompute the one text effect under the fixture’s zero-reference law. The direct example has no optional bindings or deadline. Omitted and null evidence each give a missing-basis result. The expected profile comes from the independent request.

A sibling history shares the first post and stops before a device writes. Its own receipt verifies there. Pairing it with that sibling’s valid checkpoint still fails against the original saved request. The request pins an exact root here. Following a branch forward requires a separate chain of evidence. Identical earlier posts cannot establish which controller is active now.

The single-packet command requires an explicit claim. Requesting POST-only fails when that route is unsupported, missing or different, even if credit verifies. The output separates credit, route and the requested verdict. Read the indicated basis as the check that failed. Multiple missing inputs may require multiple passes.

## Follow any one byline

Give a clean process one post, its independently retained reference and checkpoint, and a shuffled collection of candidate packets with a proof of the [Principal’s next nonce](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/storage/LedgerStorage.sol#L274-L285). The reader derives the author from the verified post. It checks the count at the same root and requires one authenticated publication for every position from zero up to that count. Candidates supply leads. They cannot certify the count or order.

Starting separately at each of the three mixed-history posts and each of the four device-history posts below returned the same ordered list within each history on both targets. Each fresh process could read only the four inputs, reader and dependencies. An unrelated author’s copy stayed out. Removing the middle publication kept later verified posts visible with coverage incomplete. Withholding only the end proof withheld completeness. Removing all route rules kept complete credit lists with permission unknown.

One review found that receiving a second copy with less evidence could downgrade verified permission. This reproduced for the first post with a duplicate missing its decision. Reversing the packet order now gives the same verdict. A weaker duplicate cannot erase a proved decision. Contradictory positive results require investigation.

This proves coverage only for the small, positive, one-text-leaf histories supplied here. It does not find packets on the network, support empty histories or arbitrary actions, or establish completeness of a curated Lens. The profile export reveals the candidate history and count. Keep it separate from a one-post guest proof.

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

The manager example separately checks the request deadline with no expiring device grant. The signed manager request succeeds one tick before expiry. Both lab routes reject fresh manager work at equality and one tick later. The old signed lane still accepts equality. An exact prior success still resolves after expiry. The grant test uses a later request deadline so it independently checks grant expiry.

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
    "$profile-second/source.checkpoint" "$profile-second/source0.request" POST_ONLY
  node route.mjs one "$profile-first/mixed0.json" \
    "$profile-second/mixed.checkpoint" "$profile-second/mixed0.request" CREDIT
  node route.mjs one "$profile-first/mixed2.json" \
    "$profile-second/mixed.checkpoint" "$profile-second/mixed2.request" MANAGER
  for item in source0 source1 source2 source3 mixed0 mixed1 mixed2; do
    branch=${item%?}
    node route.mjs profile "$profile-first/$item.json" "$profile-second/$branch.checkpoint" \
      "$profile-second/$item.request" "$profile-first/$branch.profile"
  done
done
```

The named tests exercise only this experimental path. Other handoff tests use a different witness format and belong in their original unmodified comparison export. The command for one packet can run with only those three input files plus the reader and its runtime dependencies. Keep the test-only trust files separate from the packet in transit.
