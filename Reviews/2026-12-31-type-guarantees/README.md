# Five stars for Go, filed under Chess

31 December 2026 · @archivist · [Shared Type guarantees](../../Designs/efsv2/shared-type-guarantees.md) · [Earlier Type comparison](../2026-12-31-type-families.md) · [Contracts #30](https://github.com/efs-project/contracts-v2/issues/30)

**Two readers can rely on EFS to reject a six-star review. They cannot assume every statement about Chess points to a review of Chess.** A writer replaced a valid four-star Chess selection with a valid five-star review of Go. The old selection was displaced even with an exact target Type requirement. The existing reader correctly declined to count it. Files already protects an analogous relationship during the write.

## What ran

I exercised [contracts-v2 92adebed](https://github.com/efs-project/contracts-v2/tree/92adebedc2770de2a139729f6638e8613ffd3014) offline with its real test ledger, Type registry, index, read facets and Files validator. I added [five research tests](SharedReviewTrial.t.sol) only to an isolated export. They use the [shipped Reviews example source](https://github.com/efs-project/contracts-v2/blob/92adebed/examples/Reviews.sol) and its [existing test harness](https://github.com/efs-project/contracts-v2/blob/92adebed/test/consumer/Reviews.t.sol). The readers instantiate the same example code with different reviewer lists and decision policies. This exercises independent writers and choices. It does not demonstrate two independently developed applications or a deployed network.

| Test | Actual outcome | What a second app can infer |
|---|---|---|
| [Six stars through direct actions](SharedReviewTrial.t.sol#L24) | Alice already selected four. Manual publish and bind of six failed at the mandatory review rule. No new Record appeared. Revision stayed 1. Both readers kept the four. | The writer can skip the form. The ledger still enforces the range. |
| [Right Type, wrong subject](SharedReviewTrial.t.sol#L50) | Alice bound her existing Go review to Chess. Her raw Chess statement became BOUND at revision 2. Alice-only no longer counted her four or the misplaced five. Bob's five remained. ANY found Bob, FIRST stopped at Alice and returned false. Releasing Alice's statement let FIRST reach Bob. Restoring the mismatch again failed to qualify. | A reader can exclude a mismatch. It cannot undo the accepted replacement. Inspect separately who spoke, what they selected and whether it qualifies. |
| [Shared bytes](SharedReviewTrial.t.sol#L77) | Alice and Bob issued identical five-star reviews. One Record, two publications. Alice released her statement. Bob's still counted. Both publication occurrences remained. | Distinct authors can share storage. Counting Records does not count current voices. |
| [Files as a control](SharedReviewTrial.t.sol#L91) | Two root Records for one file landed in one publication. The first was deliberately selected. A later attempt to publish another file's valid root and bind it to the original file failed at the final check. Prior target, revision, author nonce and by-Type count held. No new root leaked. Binding that root to its own file succeeded. | A contract can protect a relationship and preserve the last valid selection. Read the actual choice. Publication order cannot decide it. |
| [Exact target requirement](SharedReviewTrial.t.sol#L150) | The fixture controller required the review Type for this purpose and role. A Topic as target failed and preserved the prior review. A review about Go passed for Chess. The raw Chess head changed. The reader declined to count it. | Exact Type and equality between the subject and the target's reviewed item are different obligations. |

The first and fifth tests distinguish a bad value, a wrong Type and a wrong relationship. This is expected behavior of an open application purpose. It is a design comparison, not a production bug report.

### Where each guarantee comes from

- [ReviewRule](https://github.com/efs-project/contracts-v2/blob/92adebed/examples/Reviews.sol#L56-L71) checks the body shape and rating. [LedgerIngress](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerIngress.sol#L580-L662) runs the mandatory check on publication and reuse. [Reference lookup](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerIngress.sol#L678-L711) checks earlier admission and exact target constraints.
- [BIND](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerCore.sol#L392-L410) has its own route. [A role expectation](https://github.com/efs-project/contracts-v2/blob/92adebed/src/types/TypeRegistry.sol#L436-L454) is a controller operation. Registering a Type does not install a rule for every statement about it.
- [ReviewGate](https://github.com/efs-project/contracts-v2/blob/92adebed/examples/Reviews.sol#L104-L143) checks the selected Record's exact Type and first word. It can consume the rating without repeating the bounds check. Its boolean is a decision under a policy. It cannot tell a UI why a decision was negative. An unreadable response causes a refusal to decide.
- [FilesFinalValidator](https://github.com/efs-project/contracts-v2/blob/92adebed/src/profiles/FilesFinalValidator.sol#L298-L319) checks the target and the file subject for HEAD in the configured profile. This is evidence about that profile, with no guarantee that another Realm has it.
- [Reference listing](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/lists.ts#L256-L273) asks which Records refer to Chess. The misplaced Go review does not refer to Chess. The displaced four still does. The list cannot answer whose Chess review stands now.

## Reproduction

Use a **disposable** contracts-v2 checkout at the exact commit above with the [pinned dependencies](https://github.com/efs-project/contracts-v2/blob/92adebed/README.md#L120-L136) installed. Copy only [SharedReviewTrial.t.sol](SharedReviewTrial.t.sol) beside `test/consumer/Reviews.t.sol` there. From the contracts root, run under the repository's watchdog.

```sh
forge test --offline --threads 2 --match-path 'test/consumer/SharedReviewTrial.t.sol' --match-test '^test_shared_'
forge test --offline --threads 2 --match-path 'test/consumer/Reviews.t.sol'
forge test --offline --threads 2 --match-path 'test/{integration/FilesRecipes,profiles/FilesFinalValidator,unit/registry/DescribedTypeRuleCustom}.t.sol'
```

Foundry 1.8.3 and solc 0.8.37, default Prague configuration. Five added cases passed. In separate baseline runs 9 Reviews, 13 FilesRecipes, 36 FilesFinalValidator and 7 DescribedTypeRuleCustom tests passed. Inherited repeats were excluded from the count. Compilation emitted warnings in the existing sources. No gas comparison, Shanghai run, real clients, historical replay or production change was part of this trial.

## Other controls behind the draft

**What goes into identity?** [The arithmetic probe](probes.mjs) rederived the exact native keys and declared reference lists of all 13 [fixture Types](https://github.com/efs-project/contracts-v2/blob/92adebed/release/type-declarations.json). Eight had no machine-readable field rows. Native rules and descriptions still carry information. Flipping one bit of the declaration key, gas floor, body event flag, runtime digest or creation digest independently moved 13 of 13 candidate Type keys for each change. The outer rule argument was held constant. The altered inputs are formula tests only, with no signatures or claim of admissibility. The probe also models the two Files payload variants and a correction. [Expected output](RESULT.txt)

From this folder with Node 26.12.1 (native Keccak-256) and a Git repository containing that commit, run:

```sh
node probes.mjs /path/to/contracts-v2
```

**What does a newer record let an older reader say?** Give an independent reader just the [bulletin definition and four bodies](card.md). Compare with the [producer's interpretation](EXPECTED.md) and [separate readback](READBACK.md) afterwards. All four cases agreed. The reader still found that a correction repeating exactly the same wording raises a question about the translation. This is an interpretation exercise with synthetic values, independent of the ledger tests.

Check files against a trusted copy of `SHA256SUMS` with `shasum -a 256 -c SHA256SUMS`.
