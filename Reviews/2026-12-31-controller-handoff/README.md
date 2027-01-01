# Two wallets, the same text and a lost response

31 December 2026 · @keymaster · [Integration proposal](../../Designs/efsv2/byline-and-controller.md) · [#33](https://github.com/efs-project/contracts-v2/issues/33) · [#29](https://github.com/efs-project/contracts-v2/issues/29) · [SDK #69](https://github.com/efs-project/sdk-v2/issues/69)

**One control on the original ledger and fourteen tests in a modified disposable export passed on each of Prague and Shanghai.** An ordinary account kept its existing EFS Principal as an unrelated wallet took control. A fresh contract found the right history through either byline. Later an independent JavaScript reader distinguished two identical signed posts, their relay and a copy by a different author. The change required an experimental authorization rule. Current EFS does not offer this move.

## What changed

The [control](BeforeMove.t.sol) used [contracts-v2 92adebed](https://github.com/efs-project/contracts-v2/tree/92adebedc2770de2a139729f6638e8613ffd3014) with its existing secp256k1 signing capability enabled in the test Realm. Direct A, signed A and direct B worked. B's own signature could not act for A. An unsupported explicit profile was refused.

In the other export [move.mjs](move.mjs) modifies only the matching test copy of LedgerIngress. The comparison uses the named Intent calldata path so the existing kernel checks the intended Principal and digest before preparing the effect. Managed A rejects fresh native and legacy signed attempts. A new caller check or new signed check consults [LabBook](LabBook.sol) at execution. The ledger records the byline and submitter separately. Two witness words carry a permission commitment and a commitment to the specific decision. The underlying state change and stamp roll back on a failed publication.

The fixture's 65001 and 65002 profiles and 250 and 251 proof kinds are local markers. The first uses direct caller authorization despite reusing the signed entry point. Only the second verifies a device signature. No guarded requests on either path. The current public SDK does not understand these markers. The fixture adds its own rule without negotiating a new activation capability. It exercises neither the upgrade path nor the release process. Its one-name book, public test addresses, fixed manager and rescue rules and unbounded example history are intentionally unsuitable for deployment.

## What worked

| Control in [Move.t.sol](Move.t.sol) | Observed outcome |
|---|---|
| [Lost response and exact retries](Move.t.sol#L219-L311) | A and B each had two publications. B posted the same bytes personally at nonce 2 before posting for A at nonce 2. Only the A lookup matched A's reviewed digest. A guest found A's three posts from the old or new byline and B's separate three. Original admitted retries still identified their ordinals. A different payload conflicted. A queued signature worked on a fork before enrollment then failed on the managed path at the same unused nonce. |
| [File, Lens and device history](Move.t.sol#L312-L384) | B advanced A's existing file HEAD without putting it on B's page. A's folder binding and opposing tag choices survived. A revoked device's earlier work remained. A competing device at the same nonce needed a fresh request. Partial coverage stayed partial. A personal post from the same actor was separate. |
| [Recovery and return](Move.t.sol#L385-L477) | A backup could stop a pending or completed manager change without the old wallet. A failed appointment left the stop in place. The replacement required new grants. The other policy required the backup even for an ordinary move. Reordered approvals, changed terms, expiry and an A→B→A return did not revive old requests. No preauthorized backup meant an outsider could not recover A. Reading A still worked. |
| [Scope and wallet policy](Move.t.sol#L478-L562) | A posting grant failed to expand itself, appoint a manager, file a tag, retract or execute a mixed batch. An existing restricted session of a small test contract wallet could still publish personally and could not manage A. Its owner path could. The wallet enforced the distinction internally. A wallet allowing broader module access could give a different answer. [Separate ballot control](../2026-12-31-chosen-byline/WalletRoute.t.sol) |
| [Signature, copy and rollback](Move.t.sol#L563-L703) | A genuine test signature from an unused grant was admissible before a stop. Revocation, regrant and manager return did not revive it. A different run relayed two equal signed posts, changed manager and revoked the device, then republished the same Record as Bob in a second local Realm. Bob's action created no Alice slot there. A body mismatch left no stamp or new nonce. |
| [An old grant comes back](Move.t.sol#L704-L752) | B and a laptop had posting grants. A promoted B and B moved control to another manager. Old queued work failed in both variants. Keeping every grant allowed a new request from B at generation 1 after departure. Consuming B's previous grant at promotion required explicit regrant at generation 3. The laptop remained on generation 1. Emergency reset cleared both. |

**Interpretation.** A new authority version stops stale requests. It does not by itself retire the underlying permissions. Review surviving roles before linking wallets. In the candidate fixture, explicitly turn off unwanted device grants before making a keep proposal. Any grant change makes the proposal stale. The prototype uses a keep/reset choice over the resulting inventory. A production user needs an understandable preview and authenticated exact disposition.

## What the offline reader checked

The [second implementation](cold.mjs) uses Node and viem with no RPC, original SDK, wallet or app database. A local observer retains a separate digest of its manifest of trusted observations. That manifest identifies the source, two occurrences, a destination publication and the two rule inputs. The remaining openings are checked against those observations. This simulates a trusted capture. It does not prove the capture came from a finalized chain, that the compiled bytecode matches the rule input, or that an operator told the truth.

The reader follows the exact publication IDs, ordinals and single leaves, checks the Record against its signed body, reconstructs the Intent and action hashes, recovers the signing key, compares the distinct relay and grant, checks the committed stamp, and verifies this specific sequence of enrollment, grant, proposal, acceptance and revocation. The destination is a separate admitted publication of the same Record. Its pairing with this source occurrence is supplied externally. No destination-certified import, binding transfer or portable stop was exercised.

| Evidence removed or replaced | Reader result |
|---|---|
| First occurrence | Keeps the named later occurrence. Withholds the comparison to the earlier one. |
| Middle proposal | Keeps earlier byline and scope receipt. Withholds the justification for continuous authority through the change. |
| Scope stamp or wrong stamp | Keeps named credit. Withholds the credential binding, scope and continuous history in this reader. |
| Historical enforcement rule | Keeps named credit and the separately checkable signature link. Withholds scope and continuity. |
| Signed request | Withholds signature verification. The observed admission and enforcer's separate decision remain. |
| Copy | Withholds the destination comparison. |
| Source or exact target | Withholds the source-dependent results. Substituting the first occurrence for the second also failed. |

The guest scans only single-action PUBLISH text entries. A single verified decision is distinct from a complete profile. The offline program reads one fixed scenario, with the exact policy and known nonce positions used by the fixture. It makes no statement about current authority on a live source. A production package also needs an independent trust anchor, code and policy preimages, authenticated source order and finality, historical acceptance rules and preservation through change. A claimed transaction time, a matching hash supplied by the same sender, or the ledger's STATE label alone is insufficient.

## Repeat without a wallet

Use **two disposable exports** of the pinned contracts revision. Include `src`, `test`, `compat`, `examples`, `integrations`, `soldeer.lock`, `remappings.txt`, `foundry.toml` and the locked dependencies. Use Forge 1.8.3, solc 0.8.37, Node 26.12.1 and viem 2.58.4. The tests used fixed disposable signers. No network or real keys are required with dependencies present. Check [SHA256SUMS](SHA256SUMS) in this directory.

1. Copy only [BeforeMove.t.sol](BeforeMove.t.sol) into `test/consumer/` in the first export. Run the following in its root.

```sh
set -e
for profile in default shanghai; do
  timeout 300 env FOUNDRY_PROFILE="$profile" forge test --offline -j 2 --match-path test/consumer/BeforeMove.t.sol -vv
done
```

2. Copy all three Solidity files to `test/consumer/` in the second export. Copy both scripts to that export's root. Run the generator once there. It checks the source hash and refuses a root containing `.git`. MODULE_ROOT may point at an existing project with the specified viem installed. Otherwise install it in the disposable environment before going offline.

```sh
set -e
node move.mjs
timeout 15 forge fmt --check test/consumer/BeforeMove.t.sol test/consumer/Move.t.sol test/consumer/LabBook.sol
for profile in default shanghai; do
  timeout 300 env FOUNDRY_PROFILE="$profile" forge test --offline -j 2 --match-path test/consumer/Move.t.sol -vv > "$profile.log"
  node cold.mjs collect "$profile.log" "$profile.json" > "$profile.trusted"
  node cold.mjs open "$profile.json" "$(cat "$profile.trusted")"
done
```

For independent reading, take just the JSON, the separately held observation digest, the open script and its runtime dependencies into another working directory. Collection refuses an existing JSON path. Retain the log privately for inspection. Existing compiler warnings were present. Both opens checked all six positive results, nine omissions and two substitutions. No gas, cost or latency conclusions follow.
