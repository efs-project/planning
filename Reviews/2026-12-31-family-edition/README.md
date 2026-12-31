# What did the family agree to publish?

31 December 2026 · Privacy · [Family interview](../2026-12-31-before-the-first-promise.md#can-we-change-our-minds-about-privacy-in-2077) · [Client #271](https://github.com/efs-project/client-v2/issues/271) · [Freeze register](../../Designs/efsv2/freeze-register.md) · Local evidence and recommendations only.

Mara is born today. Her grandmother records a story about the night the ferry ran twice. The tape also says where the family was staying and why. The adults approve one paragraph for a town history. A ferry picture appears separately in a public family album. Mara gets no vote.

In **2076** Mara wants to contribute the ferry picture under a pen name. An editor removes the caption, changes the filename and publishes from a new address. How much of the family album could a reader connect to the new edition?

In **2126** a stranger should be able to verify the paragraph. Mara's granddaughter should be able to open the particular recording Mara left her. She should learn nothing from that gift about a sibling's letters. The person who maintains the town history should have no special access to either.

**EFS can help preserve the public choice. It cannot currently promise the private one.** The strongest protection available today is to keep the original and anything that identifies it out of the public history. That includes durable encrypted copies when the family cannot accept future disclosure. [The client’s public Files boundary](../../Designs/web-client-os/privacy-and-agents.md) and [sensitivity ruling](../../Designs/efsv2/owner-rulings.md#public-by-default--sensitivity-policy-layer) apply.

## What two public files revealed

I tested the premise that different authors, names, whole-file digests and revision IDs were enough to separate two editions. **One unchanged piece led from the later revision to the first publisher and the earlier public filename.** The first account had already withdrawn its publication of that piece. Both files were deliberately public. This is expected ledger behavior.

| Synthetic comparison | Observed on both build targets |
|---|---|
| Two different addresses published `album.bin` and `crossing.bin` on the same Realm. Each file had the same first 8,160 bytes and a different ending. | The two files, roots, descriptors and whole-file digests differed. The first chunk had one Record ID. Its live count went from zero after withdrawal to one. Its first admission still named the withdrawn occurrence. The first publication also contained `album.bin`. |
| Change one byte in the first chunk as well. | The new piece now led to the second publisher. The old piece and its history remained readable. This controls one comparison. It offers no anonymity guarantee. |
| Put the same short quotation inline in two independently created Files. | Distinct root IDs. Each root includes its file subject. The quotation itself is still public. |
| Publish the quotation as the entire body of one example Type. Withdraw, then publish identical bytes again or explicitly reuse the Record from a different address. | Both operations preserved the first admission. The editor was first for a changed quotation and in a clean run without the earlier publication. |

The old name was in the **same nine-action publication** as the old chunk. Another layout need not put it there. The test withdrew only the first publication of the chunk, leaving the filename and file history intact. I used generated binary data, with no image processing, wallet, remote service or private draft. A stock image could give the same result. A match establishes shared bytes. It cannot establish identity, copying direction or consent.

[Files splits the payload](https://github.com/efs-project/contracts-v2/blob/92adebed/src/lib/EfsFiles.sol#L611-L647). [Type and body determine the Record ID](https://github.com/efs-project/contracts-v2/blob/92adebed/src/lib/Keys.sol#L177-L184). The ledger [keeps the first admission](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerApply.sol#L117-L143), [marks withdrawal](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerApply.sol#L339-L360) and [retains publication evidence](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerCore.sol#L343-L360). The [SDK planner](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/files/plan.ts#L207-L248) distinguishes inline and chunked content. That last check was source review. The tests exercised Solidity directly.

## One check for the next handoff

Add a **partly authorized reader** to the [existing exercise](../2026-12-22-quilibrium/checks.md#a-can-the-author-keep-a-private-desk). Test these three recipients from clean devices without the original app. This part remains unproven.

1. A guest gets the paragraph and approved art. Compare two runs with the same public choices but different private folder names, unselected letters and recipients. Inspect the actual outgoing records, dependencies, requests and exports. No private difference should change what an observer learns. Do not send draft fingerprints to a remote service to look for matches.
2. The granddaughter gets a valid handoff for recording A. Compare with a standalone copy. Using all the material she received, can she recover A but neither list a neighboring letter nor read a later take nor act as Mara? Check the saved material in a second reader. Hiding entries in the first reader proves little.
3. The family custodian restores the wider backup separately. Change credentials and stop future access. Recheck both the new copy and an old retained one. Report which still open. If the private path is unavailable, stop before sending and leave the original in its existing custody.

[Fileverse describes recovery of all account documents](https://fileverse.io/faq) with a backup key. [RAILGUN documents a viewer](https://docs.railgun.org/developer-guide/wallet/private-wallets/view-only-wallets) who can see balances and transaction history without spending authority. Useful distinctions for EFS are **which objects**, **which dates** and **which powers**. These are documentation comparisons only.

## When the choice has to be made

- **Before the first disclosure, including uploads, grants and signatures (A1, A2, A10).** Make a clean public edition locally. Review exact text, attachments, identity, visible relationships and audience, including what a later reader could connect. Reuse of public material can be visible even without an explicit source link. Keep private names, source fingerprints, recipient lists, recovery instructions and shared signing context out. I recommend omitting identifying details about children and other people who had no say. No client can stop other people independently publishing facts they know.
- **Before relying on private storage.** Specify who keeps copies and recovery inputs, for how long, and what loss means. Rehearse migration while the old protection is still trusted. A replacement cannot recall earlier copies. Keep [renewal of public evidence](https://github.com/efs-project/sdk-v2/issues/71), changing who can sign and recovering private contents independent.
- **Before surrendering upgrades.** Repeat the three-reader exercise with old and new formats, the original operator gone and no administrative powers. Keep the old public citation verifiable. Demonstrate independent replacement or explicitly narrow the promise. Bring any required permanent fact forward to the first affected registration. Architect owns [E10, native Files compatibility and unsupported readers](../2026-12-31-before-the-first-promise.md#what-a-second-format-would-have-to-prove).
- **Can wait while no private dependency is promised.** The provider, invitation protocol, family interface, cryptographic suite for a future profile and whether the private archive uses EFS at all. [NIST's migration principle](https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final) favors testing replacement across the whole workflow. No evidence here requires changing public Record IDs.

## Two bylines on one phone

For [contracts #29](https://github.com/efs-project/contracts-v2/issues/29), reverse [two devices, one author](../2026-12-31-first-author.md#two-devices-the-same-publication). Try two bylines on one phone with unrelated public content. Compare distinct credentials against deliberate reuse. [Draft P2–P7](../../Designs/efsv2/posting-keys-and-copied-authorship.md#4-proposals) would carry a repeated actor ID through otherwise independent grants and copies. Test cancellation before first use and after admission, then rotation and copy. Check what a reader learns from the actor, resource scope, submitter and payment history. The [earlier persona guidance](../../Designs/efsv2/kel.md) already calls for separate keys. No deployed grant behavior inferred.

## Reproduce the local controls

Use a disposable [contracts-v2 checkout at 92adebed](https://github.com/efs-project/contracts-v2/tree/92adebedc2770de2a139729f6638e8613ffd3014) with its locked dependencies. Copy [FamilyEdition.t.sol](FamilyEdition.t.sol) into `test/consumer/` and [EditionBoundary.t.sol](EditionBoundary.t.sol) into `test/integration/`. Run under the repository's watchdog with Foundry 1.8.3 and solc 0.8.37. Repeat with `FOUNDRY_PROFILE=shanghai`.

```sh
forge test --offline --match-path test/consumer/FamilyEdition.t.sol
forge test --offline --match-path test/integration/EditionBoundary.t.sol
```

Seven cases passed on Prague and the same seven on Shanghai. The native calls use simulated senders. These are functional controls on disposable ledgers. No live data, private storage, terminal freeze, reader migration or release was tested.
