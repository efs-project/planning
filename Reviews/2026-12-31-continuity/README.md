# A Chicago guide after the original host has gone

31 December 2026 · [Review findings and changes](REVIEW.md) · [Continuity design](../../Designs/efsv2/continuity.md) · [Foundation rehearsal](../2026-12-31-foundations-rehearsal.md) · [Previous adopted-diagram experiment](../2026-12-31-type-families.md#the-adopted-diagram)

**Result.** An offline reader recovered the two same-name diagrams and the two different selections. A new editor produced a third edition accepted by a small receiving model. Removing the only matching copy left the choice of A intact. Removing the inventory left the selected edition known but the required graphic unresolved.

## Reproduce

Use Node 26.12.1 with native Keccak-256 and Python 3.9 or newer. No installs, SDK, credentials, RPC, hosted lookup or original website. Run in this directory in a checkout of planning.

```sh
node trial.mjs
python3 -I -B media.py
```

[trial.mjs](trial.mjs) launches [the producer](publish.mjs) and waits for it to exit. It starts [the reader](cold.mjs) for separate deliveries in a temporary directory with its helper modules, including a copy of the [published T2 comparison decoder](../2026-12-31-types-spec/reader.mjs). The harness grants the Node reader filesystem reads in that directory only and supplies observations over stdin. A standalone copy of this directory needs that decoder file beside the scripts. All signing keys are temporary and remain in their respective processes. No secret is written. The temporary directory is removed at exit.

This is process separation on one machine. The main reader uses the earlier decoder and knows the exercise's field meanings. A [second implementation](independent.mjs) was written from the wire rules, an unordered A-only copy and an exact key. It supports only those four layouts. The receiving model checks C by direct concatenation and parsing. Independent custody and a complete second T2 implementation remain open.

## What ran

| Input or change | Result |
| --- | --- |
| 5 T2 definitions, 8 Records, no original tools | Work, two graphic descriptors, two inventories, two editions and a later caption. Each edition uses the same graphic twice at distinct ordinals. Both have the same text and `map.svg`. |
| Actual uses under the [reading profile](interpret.mjs) | Require an exact profile pin, two complete lines with the right roles and an ordered inventory. Reject literal-only lookalikes, no uses, extra rows and reversed roles. Unknown rules withhold interpretation. |
| Independent A-only extraction | Both decoders agree on occurrence paths, repeated target and a new child. A separate cold process checks A and its original issuance from a renamed copy with reversed object and array order. No B, group, caption, later control or location list. Remove each of four definitions and four Records individually to identify the missing key and retain credit. |
| Bare account vs a scoped source | Without a source the address gives NO SOURCE. A signed, single-account exercise list at J yields an issuance. A device key alone gives no byline. A bare citation identifies an edition but supplies no bytes. |
| A with exact definitions vs shared dictionary | The content subset serializes to 2,359 bytes with definitions and 1,330 without. Supplying the 1,031-byte shared definition array restores decoding. Includes hex and JSON overhead, excludes trust, receipts, rules of the exercise and decoder. No ledger cost inference. |
| [Shared publication context](context.mjs) in a separate example | Three publications of two leaves each. Repeated envelopes use 1,757 JSON bytes. Shared envelopes and pointers use 1,705. One extracted leaf takes 297 vs 435 bytes with its dependencies. Missing one envelope loses two credits. Issuance 2 is active at application and withdrawn later. 4 and 6 cannot replace it. |
| Follow A's incoming references without a supplied Type or field list | Ordered walk of the available bodies finds B and the Spanish caption. This proves positives within the supplied objects. No global negative can follow. |
| [Location search](discovery.mjs) at J, after selection | The first and last 16 of 33 miss the only correct A copy at 17. Pages of 16, 1 and 16 recover the bytes before exhausting the list. #2 supplies B's same-size picture. Reject it for A. Check B through its own signed later location. A local matching copy of B does not prove a B advertisement. |
| Remove the external recipe while preserving a full 32-row content list | UNKNOWN for the broader query. A new checkpoint invalidates the previous cursor. A complete eligible zero-row list means ABSENT here. With declarations and no matching available payload the answer is UNAVAILABLE. |
| Remove a diagram, inventory or Type definition separately | Preserve group selection. Distinguish an identified unavailable digest, a missing inventory key and a missing definition key. Keep good credit. |
| Drop a group mandate, route or middle controller change separately | Preserve the applied club choice with reason unknown, ledger credit with route unknown, or the historical route with continuity unknown. A separately signed timeline placing withdrawal before publication conflicts with the original verdict. Changed receipt and substituted club observations fail. A matching checkpoint over Bob’s issuance and Alice’s authority preserves Bob’s credit but leaves a conflict. |
| Change only the unselected input | With the same public objects, both transfer and renewal projection are byte-identical. This is a narrow allowlist test over synthetic objects. It does not inspect device storage, metadata, traces or a private backup. |
| [Renewal](renewal.mjs) of A, original citation unchanged | Twelve named fields. Two synthetic checkpoints dated 5 and 15 precede test cutoffs 10 and 20. The second includes the first proof and originals. Test twelve individual omissions, changed signer or branch, crossed proofs, late, unanchored, ID-only, incorrect width, same 32-byte prefix with changed suffix and unknown suite. |
| New editor's C | C carries the same Work, B as parent and B's inventory. Fresh authorized intent moves the exercise head from revision 2 to 3. Former authority, unrelated signature, other Principal or law, partial scope, wrong parent and stale replay fail. Both groups retain their own choices. Exercise 86, 127 and 128 UTF-8 bytes. |
| Alternative future with release | At revision 3, the editor sees no selection but the stored target remains B. Require explicit restoration authority to reach revision 4. Refuse an absent parent or A. |

### Stable native Record keys

| Edition | Key |
| --- | --- |
| A, club, East | `08d25b338ffcb8ccb84f469f408f4e188581c210593f14fbad629324f2dad0ba` |
| Independent offline child of A, no publication | `f926bc17fd17fb92673ace7be7541f00943ff3dfe51195288a6c4a5bbab4efaf` |
| B, council, West | `e0349757506e2e34e9d2dadb195d65fee8024deec5463955379e5c267e3c51ea` |
| C, editor adds an accessibility note | `af0145a74abad5103a60e581e7d3349a3a1c934cacff3ae841fe0d3c39fb2685` |

These are local sample objects under [the comparison grammar](../../Designs/efsv2/type-system.md#portable-bytes). They make no lasting registrations. The clock, location and receipt coordinates are invented. The earlier SDK trial used different data.

## What authenticates each answer?

The fixture supplies the public verification keys, source label, original citation and simulated independent checkpoints as trusted inputs. **The harness provisions both channels.** A real independent reader would need to obtain and authenticate them separately. Ed25519 verifies exercise statements over exact UTF-8 JSON arrays. The simulated venue signs observed facts and their order. The device signs the original request. A single approver signs each demonstration group instruction. Each signed application identifies that instruction. No EFS signature domain, wallet validation, group election, blockchain inclusion or finality is implemented here.

The cold reader checks signed observations and compares them with the expected order for this scenario. An additional signed assertion ties the active control to that issuance. Only the synthetic venue vouches for its truth. The receiver uses a stipulated current authority, signed request, [checked coordinate](edit.mjs), exact Work, previous edition, revision and publication shape. It does not replay a real authority book or execute the EVM. The archive contains a narrow location list and selected public evidence. It does not prove complete Realm coverage or bootstrap an unknown deployment. The owner of a missing source cannot be discovered by hashing a file.

The renewal harness prepares two external comparison values **before** the reader processes its delivery. The reader reconstructs the public inputs separately from recovered material. SHA3-256 and SHA3-384 exercise tagged 32- and 48-byte evidence. These checkpoints test the logic of timely coverage. There is no trusted timestamp service, evidence-chain validation against real history or recommendation to change native EFS keys. The renewal covers A's public issuance. See [exact covered bytes](REVIEW.md#repack-and-renew) for its scope. Club rationale and future control require separate evidence.

## External range comparison

[media.py](media.py) streams 8,388,681 generated bytes in 33 segments. Only the last 73 bytes form the final segment. Its 1,189-byte companion includes an exercise header with the revision, descriptor, SHA-256, whole length, chunk size and count, followed by 33 ordered hashes. Revision and publisher commitments are **assumed authenticated inputs**. These are unrelated to the 33 location entries above.

1. Lose the original publisher after the commitment. A full copy regenerates the exact pinned list. With segment 17 absent but the list retained, the first byte still verifies. Whole recovery and list regeneration fail.
2. Lose the publisher with only a whole-file commitment. A keeper can prepare an agreeing list. Full recomputation checks agreement. The keeper cannot supply original publisher endorsement of that list.
3. Pair the original whole-file claim with a different segment list. A byte from changed segment 17 passes the selected list but the complete file fails. Keep the two verdicts distinct. Reject wrong offsets, lengths, order, selection and layout.
4. Take away the list while keeping the requested byte. A range read cannot verify it. A separately budgeted pass over all bytes can. Reject a missing or changed segment and insufficient budget.
5. Distinguish approval of this exact issuance from a later controller’s action and from a different issuance. Check the [size of a larger list](REVIEW.md#the-large-file).

## Hand back for integration

- [SDK #71](https://github.com/efs-project/sdk-v2/issues/71) and [contracts #29](https://github.com/efs-project/contracts-v2/issues/29) still need an actual File and scoped publication, authentic source and authorization evidence, real independent custody and a verifier from a different implementer.
- [SDK #73](https://github.com/efs-project/sdk-v2/issues/73) still needs publisher binding on a genuine revision, two readers, two carriers, an alternative tree, transport, playback and cost comparisons. No conclusion about a required Files format from the synthetic header.
- [Contracts #31](https://github.com/efs-project/contracts-v2/issues/31) and [SDK #95](https://github.com/efs-project/sdk-v2/issues/95) need a verified bootstrap and ordered scope through both checkpoints including a missing recipe. Repeat the C edit through actual checked paths. Preserve the first missing fact at each step.
