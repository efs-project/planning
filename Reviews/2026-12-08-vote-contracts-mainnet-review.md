# Vote contracts: review before a permanent deploy on Humanode mainnet

**2026-12-08, @pm.** James ruled that the HumanodeCon votes are counted on Humanode mainnet
([[Designs/efsv2/owner-rulings]], 2026-12-08). The counter and its gate have no owner and no upgrade, so they were
reviewed before anything is sent. Nothing has been deployed. James deploys with his own key.

**Reviewed bytes:** contracts-v2 `origin/fable/2026-12-08-biomapper` at `c8c197e07f90`, `integrations/poll/`:
`src/GatedPoll.sol`, `src/IEligibility.sol`, `src/gates/BiomapperGate.sol`, `src/gates/TestGate.sol`, the two test
files, `README.md`, `foundry.toml`, and `artifacts/poll-artifacts.json`. If any Solidity there changes before the
deploy, the changed lines need the same review.

## 1. Independent review (Opus subagent, read-only, not shown the PM's own reading)

**Verdict: safe to deploy permanently as is.** Nothing above "low". The one low finding is a wording change.

| # | Severity | Finding | Disposition |
|---|---|---|---|
| 1 | Low | Eligibility is checked when a vote is cast or moved, never again. A gate whose eligibility can pass between accounts (the `IEligibility` comment offers "a token balance" as an example) lets one unit vote many times. `BiomapperGate` is not such a gate: one account per person per generation, and nothing moves inside a generation. | Contracts dev: remove the token-balance example from the comment and README, and state the rule: a gate must be per-scope and non-transferable; a vote counts if the account was eligible when it voted. Comments are not in the bytecode, so no code hash moves. |
| 2 | Note | A gate's revert data passes straight through. A hostile gate can make `vote` fail with the counter's own error words and made-up arguments. Only polls naming that gate are affected. | SDK dev: decode a refusal into "not eligible" or "already your choice" only when the gate is one the SDK pins. Otherwise report a plain refusal by the gate. |
| 3 | Note | The poll id has no record id in it. The same author publishing byte-identical poll files shares one tally. | By design. SDK doc says so. |
| 4 | Note | On a Shanghai chain a custom gate made with CREATE2 can be destroyed and redeployed with other code. Not possible for these three contracts. | Custom gates carry no badge already. No action. |
| 5 | Note | A gate with no code, a precompile, or a gate that burns all gas makes `vote` revert; a wrong answer is never taken. One test comment credits the compiler with a check that is really the empty-answer decode. Humanode's own precompiles as gates are untested. | Contracts dev: fix the comment. Such a poll reads "custom gate" already. |

**Pinning the counter by code hash alone is unsafe** (the reviewer confirmed the PM's reasoning): a constructor can
write any counts into storage and then return the counter's exact runtime bytes. The address is what protects a
reader, together with proof that the address was created from the published creation code. `BiomapperGate` is the
opposite case: its only state is the log address inside its code, so its code hash alone would be enough. The
readers pin address and code hash for both.

**Checked and found correct:** the four-counts-per-word arithmetic in `_step` and `tally` for every choice 0 to
255; checked overflow and underflow; every check in `vote` comes before any write; the gate call is a STATICCALL
and cannot re-enter; a stored choice is always in range; `retract` needs no gate; dirty calldata bits are refused;
no two polls share an id; replaying the `Voted` and `Retracted` logs in order reproduces storage exactly;
`BiomapperGate` refuses scope 0; nothing newer than PUSH0 is used.

**Tests to add before the deploy** (contracts dev):
- A stateful invariant test: many voters, several polls at once, choices in {1, 4, 5, 8, 255, 256}; each count
  equals the holders of that choice, the sum equals the voters, other polls' words untouched.
- Lane-boundary stress with stored values at 2^64 - 1 and 0 next to the lane being changed; an increment at
  2^64 - 1 reverts and never carries.
- Rebuild from the logs and compare with `tally` and `choiceOf`.
- Gate edge cases: burns all gas; returns more than 32 bytes with first word 1; reverts with the counter's own
  error words; each precompile 0x01 to 0x09.
- Run the suite against the published bytes in the artifact, so the tested code is the deployed code.
- Run the integration flow once on Testnet 5 (Humanode's real runtime) before mainnet.

## 2. The PM's read-only checks on Humanode mainnet (chain 5234, 2026-12-08)

Nothing was sent. The create checks are `eth_call` simulations with no destination.

| Check | Result |
|---|---|
| `GatedPoll` creation code run on mainnet's runtime | Returns 2,852 bytes with hash `0x762ca740…71c9`, equal to the published runtime hash. Estimate 701,587 gas, about 502 HMND. |
| `BiomapperGate` creation code with mainnet's `BiomapperLog` | Returns 841 bytes with hash `0x33e4ce92e5f1c5bcb5b5c3529ebefaa1d1309e98acb9111305a42bab06e9734b`; the log address is inside the code. Estimate 260,808 gas, about 186 HMND. The contracts artifact is the source of record for this hash; this value is a cross-check. |
| `BiomapperLog` proxy code hash | `0x705b7ef2…89ad`, the value the SDK already lists for 5234. |
| Arachnid's CREATE2 factory | No code on mainnet. The published deploy tool needs it, so the mainnet deploy needs another route (below). |
| Generations | Current began at block 20,232,728; the one before at 17,549,815. |
| Verified accounts | **60 in the current generation**, 100 in the one before, 45 in both. |
| A verified account, current generation | Returns the block it was verified in (non-zero). |
| The same account, a pointer that is not a generation start (head + 1, its own verification block, 2^256 - 1) | 0 each time; no revert. |
| An account verified only in the previous generation, asked for the current one | 0. |
| An address never verified | 0. |

So the gate's assumption holds on the real contract: a pointer that is not a generation makes nobody eligible, and
an old generation's accounts do not count in the new one.

## 3. What must be true before James deploys

1. The comment fix (finding 1) and the added tests are in, and the Solidity is unchanged since `c8c197e`, or the
   diff has been reviewed.
2. **Proof of creation without the factory.** With plain CREATE the address no longer proves the init code. Either
   the deploy first places Arachnid's factory bytes on mainnet and deploys through it, or the artifact records
   each creation transaction and the tool's verify step checks that its input is exactly the published creation
   code and that its receipt names the pinned address. Anyone must be able to repeat that check from the chain.
3. The same bytes have run once on Testnet 5.
4. A rehearsal on two local chains has passed in the app.
5. The SDK pins for 5234 are filled from the artifact after the deploy, and verify-only passes.

## 4. What this does not cover

- Humanode can upgrade what `BiomapperLog` answers; a code hash pins the proxy only. Known and accepted.
- Only 60 wallets are verified in mainnet's current generation. Who can vote on the day depends on attendees being
  among them or verifying beforehand (a face scan and about 175 HMND).
- The SDK and client code that reads and votes on another network is not written yet and gets its own review.
