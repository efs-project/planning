# The empty page between people 64 and 65

31 December 2026 · [One identity and many Lenses](README.md) · [Five offline tests](Boundary.t.sol) · [SDK directories #95](https://github.com/efs-project/sdk-v2/issues/95) · [Topics #94](https://github.com/efs-project/sdk-v2/issues/94) · [Lens reads #72](https://github.com/efs-project/contracts-v2/issues/72)

**Two groups can each return a complete listing and still leave the combined answer unknown.** When an earlier choice can hide a later one, keep the actual decision or check it when a later candidate appears. This concerns 100 independent participants in a Lens. [100 credentials publishing through one account](experiments.md) took one slot.

## The missing fact

The unchanged [Lens reader](https://github.com/efs-project/contracts-v2/blob/92adebed/src/readers/LensReader.sol#L312-L336) limits each call to 64 principals. We tried combining two groups. Read them in priority order, with earlier hides respected. Person 1 includes Z. Person 65 includes X. Change only what person 64 hides.

| Returned by the listing calls | Person 64 hides X | Person 64 hides Y |
|---|---|---|
| People 1–64, first page | Z | Z |
| People 1–64, next page | Scanned 1, returned nothing | Scanned 1, returned nothing |
| People 65–100, entire group | X | X |
| Correct combined result | Z | Z, X |

This happened with both folder entries and tags. We restored a disposable fixture to the same starting state between histories. A running digest over the three complete encoded list replies and their group indicators matched across each pair, including the cursor, totals and observed basis. The two source histories differ. We compared reader replies, without claiming equal block commitments or equal underlying ledger data.

Collecting *all* visible rows would still miss **which item the earlier group hid**. A bit for “has choices” correctly says yes in both cases. A bit for “has visible rows on this page” correctly says no in both cases. Neither resolves X.

## The smallest working check

For this one disputed item and the policy honoring hides, call [resolve](https://github.com/efs-project/contracts-v2/blob/92adebed/src/readers/LensReader.sol#L685-L700) over the earlier group at the same verified source state. A mask for X settles it. Proven absence **in the earlier group** lets the later choice through. A positive earlier choice outranks the later one. An unreadable result cannot justify falling through. With more groups this would require checking all relevant earlier groups in order, or retaining equivalent exact evidence.

**Policy matters.** A separate two-person TAG control gave no row with hides respected and one row with hides ignored. The point reader still said MASKED. Do not apply that shortcut to an ignore-hides Lens. It needs evidence of the first actual inclusion under that policy. Never reuse resolved results across different policies.

**Coverage matters independently.** We dropped the request for the second page, kept the later X as a candidate and checked the earlier decision. The point check recovered the hide. The overall walk still reported UNKNOWN during the gap. Retrying from the last checked cursor with a budget of three instead of one scanned the missing entry and returned zero rows. Only then was the covered sequence complete. No single continued page claimed complete coverage from the origin.

A fresh walk with no saved decisions recovered the same hide and later selection. Swapping the two people let X through. Releasing the hide invalidated the earlier cursor, and a fresh walk returned X from person 65. The other group's unchanged X still came back with PRESENT when we supplied the older expected basis, **at a newer height**. A reader needing the original snapshot must compare what came back and pin the correct source and branch. An expected admission height can be a lower bound.

## What the reader retained and requested

For X the diagnostic retains the later selection and the earlier point answer, including rank within its group, principal, revision and admission when selected. It tracks coverage separately. No imported decision set. The walk has two fixed groups, a single tail candidate and one trusted local ledger. It does not implement a general SDK cursor or authenticate an RPC.

| Path for either purpose | Requests attempted | Encoded input bytes | Returned bytes |
|---|---:|---:|---:|
| Three list pages plus earlier point check | 4 | 9,968 | 4,192 |
| Gap, including the dropped request and point check | 4 | 9,968 | 3,168 |
| Same walk through successful retry, cumulative | 5 | 12,788 | 4,192 |
| Cold start with larger budget, two list calls and one point check | 3 | 7,148 | 3,168 |

Counts cover top-level reader ABI calls only. A dropped request is modeled by counting its encoded input and delivering no answer. The retry added 2,820 bytes of input and 1,024 bytes of output. No HTTP framing, network timing, reader-internal calls or setup writes are counted.

**Next client comparison.** Preserve the saved Lens separately from a disposable walk. Bind the walk to source, branch, verified state, index generation, ordered principals, purpose, place, filters and policy. Rebuild from a known start after losing that state. Compare targeted lookups against gathering non-visible decisions while scanning. Test what a provider learns from each request. [The SDK's Everyone cursor](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/files/cursor-seal.ts#L1-L9) is a useful precedent for local continuity. [Ordinary resumed listings](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/files/folders.ts#L1674-L1684) retain a partial status. Neither reference establishes a public 100-person path.

## Reproduction

Use the [same pinned export and toolchain](experiments.md#reproduce-in-a-disposable-directory). Copy just [Boundary.t.sol](Boundary.t.sol) to `test/consumer/`. The generated readers are unnecessary. In the first setup the folder hide preceded registration of its name. [Files validation](https://github.com/efs-project/contracts-v2/blob/92adebed/src/profiles/FilesFinalValidator.sol#L111-L114) refused it. Both names are now registered in both histories before the hide. Y is filed by someone outside the Lens. The earlier position in the Lens wins even though it was written later. All five tests passed on each target.

```sh
timeout 15 forge fmt --check test/consumer/Boundary.t.sol
timeout 300 env FOUNDRY_PROFILE=default forge test --offline -j 2 --match-path test/consumer/Boundary.t.sol -vv
timeout 300 env FOUNDRY_PROFILE=shanghai forge test --offline -j 2 --match-path test/consumer/Boundary.t.sol -vv
```
