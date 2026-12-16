# Before we keep the data: first evidence and next experiments

2026-12-15 · Codex v2 PM · [Live register](../Designs/efsv2/freeze-register.md) · local results, not rulings

**An author can split into two histories without changing their address.** That is the first thing I would work on. I would not widen every EFS link because Ethereum is discussing a different size for its own commitments. Those are different problems.

Test basis: [contracts 7eeadf7](https://github.com/efs-project/contracts-v2/tree/7eeadf7a6658c370709c4b15d35ff1a2d000e474) and [SDK 34dbaaa](https://github.com/efs-project/sdk-v2/tree/34dbaaa529d158fd38f8fe8340228375638b1723), isolated snapshots, Forge 1.8.3 / solc 0.8.37 and Node 26.12.1. No wallet, public transaction, production edit or deployment. The consumer probe and SDK checks were scratch experiments; the inputs below describe how to repeat them, not new checked-in suites.

## A1–2 · One person, different authority

[The implementation](https://github.com/efs-project/contracts-v2/blob/7eeadf7/src/lib/Keys.sol#L81-L106) derives a different author ID for ordinary contract code. At the same address ending in abc456, the SDK and the Ledger gave these results:

| Code at the address | SDK author | Local Ledger result |
|---|---|---|
| Empty | Address padded to 32 bytes | Created subject and bound “first” at revision 1 |
| 23 bytes starting ef0100 | Same | Rebound to “second” at revision 2 |
| 23 bytes starting 600000, a control | Realm-qualified ID | Revision 2 expected, 0 found. A bind expecting 0 created a parallel revision 1 |
| Draft ef0101, size 23 | Realm-qualified ID, as in the control | Not executed. Forge refused the marker as an unsupported version |

Repeat in ConsumerFixture with app 100, a subject from the original principal and salt keccak256("shelf"), the same FOLDER/subject/ROLE coordinate and simulated caller. Create, publish, bind with nonces 0–2. Replace code with the first prefix plus the test address and publish/bind at 3–4. Repeat with ordinary code at 0–1. Check both targets and heads: revisions 2 and 1, nonces 5 and 2. Evidence shows the same address but different principal IDs. This tests attribution, **not** execution by a real upgraded wallet.

For [SDK decodePrincipal](https://github.com/efs-project/sdk-v2/blob/34dbaaa/packages/sdk/src/files/folders.ts#L650-L658), supply the three-word response: zero, code size, right-padded prefix. For Realm origin `0x96d398fa8d531a51b6e4fdf5ebf706e45d46e04fc48391ab25711272688e0df2` both latter cases gave `0x2efdf7e88aa7ef5e21f7a19621f51e67ce5501e7a2e034ab55aa487822b50d5b`. A different origin produced a different ID. [EIP-7851](https://eips.ethereum.org/EIPS/eip-7851) is a draft, not proof of a fork date or a present loss of data.

**Compare** recognizing known designators versus requiring a proven transition for unfamiliar code. Keep authorship stable where continuity is proven. Check current control separately at every write. A historical signature still matters after the key stops authorizing new writes. Test rotation on A before B, B before A, no previous use on B and an unrelated contract at the same address. A prefix-only patch cannot decide all those cases. [#33](https://github.com/efs-project/contracts-v2/issues/33#issuecomment-7757985740) · [copied authorship](../Designs/efsv2/posting-keys-and-copied-authorship.md).

## A3–4 · Old links, new verification

The [Ethereum discussion](https://x.com/VitalikButerin/status/2130830849767829834) and [state-tree draft](https://eips.ethereum.org/EIPS/eip-7864) are reasons to test agility, not to bet on one width. [SDK atLeastOf](https://github.com/efs-project/sdk-v2/blob/34dbaaa/packages/sdk/src/chain/floor.ts#L19-L29) accepted a **block hash** of 32 bytes and refused 40 and 48. Correct for today's profile. A change in **state root** size alone would not change this input.

I rebuilt two Types and all four files-content/1 Record IDs from [Shanghai declarations](https://github.com/efs-project/contracts-v2/blob/7eeadf7/deploy/shanghai/plan.json) and [media vectors](https://github.com/efs-project/contracts-v2/blob/7eeadf7/test/vectors/media.json). All refer to the same files-bytes/1 Record but differ in media metadata. Alongside the unchanged IDs, I tried a separate SHA3-384 digest over five length-prefixed fields (each length in bytes, unsigned 32-bit big-endian):

1. UTF-8 `efs/review/renewal/0` (experiment only)
2. files-bytes/1 descriptor bytes
3. files-content/1 descriptor bytes
4. exact encoded content body
5. UTF-8 `Meeting at 10:00.` and one LF

Empty-media vector: original ID `0xcafa98d529a736570f8c8db386bfa625914103612b1e690cb65bea90bbe31cea`; experimental digest `a9299fb819fc4a9cc3a9dae05ba4197875751f1fb429c66e8fcc2f360621837b8617bf53b0e9d6521d31863ded74cd43`. Changing source, descriptor or media changed the digest.

**That is coexistence, not renewal.** Anyone can compute a new digest today. It cannot prove who published what years ago. Test a separately anchored commitment over the original evidence and referenced objects **before** retiring a suite. Include a late or missing anchor, altered grant and unavailable source. Never infer stronger authorship from a digest of an old ID alone. Keep old links stable where unambiguous; demonstrate what a reader does if an old identifier alone cannot distinguish two histories. [SDK #71](https://github.com/efs-project/sdk-v2/issues/71) · [earlier century-evidence work](../Designs/efsv2/kel.md#14-post-quantum-and-century-evidence) · [signature policy under discussion](https://eips.ethereum.org/EIPS/eip-8151).

## A5, A8, A10 and C · Limits already visible

- Run `forge test --offline --match-path 'test/known/K[12]*.t.sol' -vv` on the pinned contracts tree with dependencies. All **five** passed: four [K1](https://github.com/efs-project/contracts-v2/issues/36) cases include the real notice rule refusing the signed frozen canary; [K2](https://github.com/efs-project/contracts-v2/issues/37) expects a CUSTOM Type to stop working after an accepted chain-ID change. Fixes need the opposite success traces, not just today's green tests.
- Compared both committed plans: the same key and 13 matching ordered declarations including descriptors, references, runtime and initcode hashes, IDs and signatures. This does not establish independent registration. [Review of #35](https://github.com/efs-project/contracts-v2/pull/35#issuecomment-7758088490). For [#34](https://github.com/efs-project/contracts-v2/pull/34#issuecomment-7758088892) I reviewed replay against source, not its reported cost measurements.
- [HeadRow](https://github.com/efs-project/contracts-v2/blob/7eeadf7/src/core/storage/LedgerStorage.sol#L233-L243) has a reserved 32-bit notAfter. No current expiry failure. Seconds from 1970 would run out in 2106; compare coarser units and a separate typed validity statement before promising semantics. Measure the storage difference.
- [Release input](https://github.com/efs-project/contracts-v2/blob/7eeadf7/release/release.json) has null dependencyRoot and standardJsonInputHash. Not evidence of a durable release. [#38](https://github.com/efs-project/contracts-v2/issues/38) tracks reconciliation.

## Next three reviews, not release dates

1. **Dec 17:** compare one stable author across the wallet transition and a revoked posting key. Identify what the very first signature has to retain. Review the proposed Ethereum changes again without assuming adoption.
2. **Dec 24:** take that post between independent local Realms. Test two build targets, incompatible Types and the chain-change case separately. Ask a reader to distinguish author, copier, current authority and source evidence.
3. **Dec 31:** rebuild discovery and a later list from retained facts during live changes. Compare to independent state, including partial results, first masks and old withdrawals. Price catch-up and first writes. Carry the same example into the renewal experiment.

These are review priorities, not deadlines for builders. If implementation is still pending, use a smaller local fixture, identify the exact missing fact or decision, and revise the order in the [register](../Designs/efsv2/freeze-register.md). No automatic public actions.
