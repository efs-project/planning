# A Chicago guide after the original host has gone

31 December 2026 · [Continuity design](../../Designs/efsv2/continuity.md) · [Foundation rehearsal](../2026-12-31-foundations-rehearsal.md) · [Previous adopted-diagram experiment](../2026-12-31-type-families.md#the-adopted-diagram)

**Result.** An offline reader recovered the two same-name diagrams and the two different selections. A new editor produced a third edition accepted by a small receiving model. Removing the only matching copy left the choice of A intact. Removing the inventory left the selected edition known but the required graphic unresolved.

## Reproduce

Use Node 26.12.1 with native Keccak-256 and Python 3.9 or newer. No installs, SDK, credentials, RPC, hosted lookup or original website. Run in this directory in a checkout of planning.

```sh
node trial.mjs
python3 -I -B media.py
```

[trial.mjs](trial.mjs) launches [the producer](publish.mjs) and waits for it to exit. It starts [the reader](cold.mjs) in a temporary directory with only its three helper modules, including a copy of the [published T2 comparison decoder](../2026-12-31-types-spec/reader.mjs). The harness grants the Node reader filesystem reads in that directory only and supplies observations over stdin. A standalone copy of this directory needs that decoder file beside the scripts. All signing keys are temporary and remain in their respective processes. No secret is written. The temporary directory is removed at exit.

This is process separation on one machine. The reader uses the earlier decoder and knows the exercise's field meanings. It is neither an independent implementation of T2 nor a separate custodian. The editor encodes the child directly. The receiving model checks the expected bytes and parent separately.

## What ran

| Input or change | Result |
| --- | --- |
| 5 T2 definitions, 8 Records, no original tools | Work, two graphic descriptors, two inventories, two editions and a later caption. Each edition uses the same graphic twice at distinct ordinals. Both have the same Markdown and `map.svg`. |
| Bare account vs a scoped source | Without a source the address gives NO SOURCE. A signed, single-account exercise list at J yields an issuance. A device key alone gives no byline. A bare citation identifies an edition but supplies no bytes. |
| A with exact definitions vs shared dictionary | The content subset serializes to 2,359 bytes with definitions and 1,330 without. Supplying the 1,031-byte shared definition array restores decoding. Includes hex and JSON overhead, excludes trust, receipts, rules of the exercise and decoder. No ledger cost inference. |
| Follow A's incoming references without a supplied Type or field list | Ordered walk of the available bodies finds B and the Spanish caption. This proves positives within the supplied objects. No global negative can follow. |
| [Location search](discovery.mjs) at J, after selection | The first and last 16 of 33 miss the only correct A copy at 17. Pages of 16, 1 and 16 recover the bytes before exhausting the list. #2 supplies B's same-size picture. Reject it for A. Check B through its own signed later location. A local matching copy of B does not prove a B advertisement. |
| Remove the external recipe while preserving a full 32-row content list | UNKNOWN for the broader query. A new checkpoint invalidates the previous cursor. A complete eligible zero-row list means ABSENT here. With declarations and no matching available payload the answer is UNAVAILABLE. |
| Remove a diagram, inventory or Type definition separately | Preserve group selection. Distinguish an identified unavailable digest, a missing inventory key and a missing definition key. Keep good credit. |
| Drop a group mandate, route or middle controller change separately | Preserve the applied club choice with reason unknown, ledger credit with route unknown, or the historical route with continuity unknown. A separately signed timeline placing withdrawal before publication conflicts with the original verdict. Changed receipt and substituted club observations fail. |
| Change only the unselected input | With the same public objects, both transfer and renewal projection are byte-identical. This is a narrow allowlist test over synthetic objects. It does not inspect device storage, metadata, traces or a private backup. |
| [Renewal](renewal.mjs) of A, original citation unchanged | Ten named fields. Two synthetic checkpoints dated 5 and 15 precede test cutoffs 10 and 20. The second includes the first proof and originals. Test ten individual omissions, changed signer or branch, crossed proofs, late, unanchored, ID-only, incorrect width, same 32-byte prefix with changed suffix and unknown suite. |
| New editor's C | C carries the same Work, B as parent and B's inventory. Fresh authorized intent moves the exercise head from revision 2 to 3. Former authority, unrelated signature, validly signed wrong parent and stale replay fail. Both groups retain their own choices. |

### Stable native Record keys

| Edition | Key |
| --- | --- |
| A, club, East | `08d25b338ffcb8ccb84f469f408f4e188581c210593f14fbad629324f2dad0ba` |
| B, council, West | `e0349757506e2e34e9d2dadb195d65fee8024deec5463955379e5c267e3c51ea` |
| C, editor adds an accessibility note | `af0145a74abad5103a60e581e7d3349a3a1c934cacff3ae841fe0d3c39fb2685` |

These are local sample objects under [the comparison grammar](../../Designs/efsv2/type-system.md#portable-bytes). They make no lasting registrations. The clock, location and receipt coordinates are invented. The earlier SDK trial used different data.

## What authenticates each answer?

The fixture supplies the public verification keys, source label, original citation and simulated independent checkpoints as trusted inputs. **The harness provisions both channels.** A real independent reader would need to obtain and authenticate them separately. Ed25519 verifies exercise statements over exact UTF-8 JSON arrays. The simulated venue signs observed facts and their order. The device signs the original request. A single approver signs each demonstration group instruction. Each signed application identifies that instruction. No EFS signature domain, wallet validation, group election, blockchain inclusion or finality is implemented here.

The cold reader checks signed observations and compares them with the expected order for this scenario. The receiver uses the stipulated current authority, signed request, exact Work, previous edition, revision and publication shape. It does not replay a real authority book or execute the EVM. The archive contains a narrow location list and selected public evidence. It does not prove complete Realm coverage or bootstrap an unknown deployment. The owner of a missing source cannot be discovered by hashing a file.

The renewal harness prepares two external comparison values **before** the reader processes its delivery. The reader reconstructs the public inputs separately from recovered material. SHA3-256 and SHA3-384 exercise tagged 32- and 48-byte evidence. These checkpoints test the logic of timely coverage. There is no trusted timestamp service, evidence-chain validation against real history or recommendation to change native EFS keys. The renewal concerns A's public issuance, not an entire collection, club rationale or future control.

## External range comparison

[media.py](media.py) streams 8,388,681 generated bytes in 33 segments. Only the last 73 bytes form the final segment. Its 1,189-byte companion includes an exercise header with the revision, descriptor, SHA-256, whole length, chunk size and count, followed by 33 ordered hashes. Revision and publisher commitments are **assumed authenticated inputs**. These are unrelated to the 33 location entries above.

1. Lose the original publisher after the commitment. A full copy regenerates the exact pinned list. With segment 17 absent but the list retained, the first byte still verifies. Whole recovery and list regeneration fail.
2. Lose the publisher with only a whole-file commitment. A keeper can prepare an agreeing list. Full recomputation checks agreement. The keeper cannot supply original publisher endorsement of that list.
3. Pair the original whole-file claim with a different segment list. A byte from changed segment 17 passes the selected list but the complete file fails. Keep the two verdicts distinct. Reject wrong offsets, lengths, order, selection and layout.

## Hand back for integration

- [SDK #71](https://github.com/efs-project/sdk-v2/issues/71) and [contracts #29](https://github.com/efs-project/contracts-v2/issues/29) still need an actual File and scoped publication, authentic source and authorization evidence, real independent custody and a verifier from a different implementer.
- [SDK #73](https://github.com/efs-project/sdk-v2/issues/73) still needs publisher binding on a genuine revision, two readers, two carriers, an alternative tree, transport, playback and cost comparisons. No conclusion about a required Files format from the synthetic header.
- [Contracts #31](https://github.com/efs-project/contracts-v2/issues/31) and [SDK #95](https://github.com/efs-project/sdk-v2/issues/95) need a verified bootstrap and ordered scope through both checkpoints including a missing recipe. Repeat the C edit through actual checked paths. Preserve the first missing fact at each step.
