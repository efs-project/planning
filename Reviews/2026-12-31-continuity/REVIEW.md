# What survived the Continuity review

31 December 2026 · [Design](../../Designs/efsv2/continuity.md) · [Run both comparisons](README.md#reproduce) · [Starting point at 92bd7e6](https://github.com/efs-project/planning/tree/92bd7e69a6649cb62a1b455c2f565a46f847b75a/Reviews/2026-12-31-continuity)

**Keep the existing edition keys. Strengthen the evidence attached to each claim.** A reader could independently verify the East picture and compute another edition, yet still have no reason to connect the picture to the first line of the guide. An unchanged receipt could outlive two contradictory accounts of who could act. Both gaps matter before the first lasting approval.

Six AI review perspectives covered archival custody, historical authority, editor succession, independent decoding, shared publication evidence and large files. Two further AI reviewers checked the revised authority and restoration examples. These are engineering comparisons with invented public data on one machine. No human audit, independent custody or production enforcement is claimed.

## The blind read

A separate reader received the [portable byte rules](../../Designs/efsv2/type-system.md#portable-bytes), A’s key, four shuffled definitions, four shuffled Records and one image. It had no producer, venue, SDK, expected results or reading profile. Its [implementation](independent.mjs) recovered `public guide 012` and both `start` and `turn` references to the same 76-byte East SVG. It derived a child by appending a line reading “River access.” The earlier T2 decoder independently checked that child, parent, inventory, field paths and occurrence order. The [keys](README.md#stable-native-record-keys) distinguish this offline branch from the authorized model edit of B.

Removing the Work left the picture verifiable but prevented a complete child in this reader. Removing the inventory or descriptor left the picture unresolved. Substituting the same-length West image failed. The reader could not infer what a filename meant in the text or whether anyone had permission to publish.

In the starting example, changing the article to use no maps or putting both references inside literal code still produced the report of two uses. That reader counted inventory entries. **Require a retained interpretation when claiming actual use.** The [revised exercise](interpret.mjs) treats only two exact line forms as active. It matches each occurrence to an ordered role and records the UTF-8 offset. The publisher and each group bind the profile digest. A real text profile must settle escapes, relative paths, repeated uses and unsupported syntax. Structured inline references can express that association directly. This small convention has no general Markdown semantics.

The test reissues the example statements under this convention. Nobody can append a profile to an old package and thereby establish the original author’s interpretation. If the same Record can receive several interpretations, cite the specific one endorsed for that use.

## Repack and renew

The starting reader needed the later caption definition and original location path to finish its combined run. Reordering the unsigned properties of a Record changed the renewal result. A reordered transport should preserve a claim about the content. An exact claim about the container would require its own proof.

The [scoped reader](cold.mjs) now reopens a copy of A alone. No later location list, website, B, group history or old path is needed. It uses only the cited source, device and venue keys, public issuance material and separately supplied test anchors. Reversing unsigned containers preserves the result. Missing definitions, Records, image, authority or reading rule leave separate gaps.

The [v2 renewal comparison](renewal.mjs) uses UTF-8 JSON arrays with no spacing and lowercase hex. Each checkpoint covers the version, suite, tick, ordered name/value pairs and prior proof or null. The twelve values below define the exercise. Strings other than the source are hex of the indicated bytes. Retain signed bytes verbatim. Represent signed evidence by `[messageHex,signatureHex]` and references to it by SHA-256 of that tuple.

| Ordered fields | Exact material |
| --- | --- |
| source, issuance, signer | Source string, `[source,edition,admission]`, `[deviceKey,venueKey]` |
| definition, rule, body | `[definitions,registration]` with `[Type,D]` pairs in registered order, original rule bytes, `[Type,Record,body]` |
| dependency, asset | Three Record tuples in Work, graphic, inventory order, then the original diagram bytes |
| route, receipt | `[initialControl,request,routeVerdict]` and the admitted receipt |
| reading, asOf | Exact reading profile bytes and signed control-at-issuance statement |

Recheck the original claim before renewing. Two prepared checkpoints simulate timely coverage of this one issuance. They cannot demonstrate that a real custodian acquired evidence in time, or that a second keeper can renew it after losing the first. A later conflict must remain visible beside preserved evidence.

## Who could act then?

The earlier witness remained identical when a signed timeline moved the device withdrawal before issuance. Preserve the venue’s report, the authority applicable at issuance and full control continuity as separate answers. The [new example](publish.mjs) scopes the venue’s additional assertion to the occurrence, active control, receipt and route. Removing the middle transition withholds continuity. Removing the narrow assertion withholds the stronger issue-time claim in this reader. A contradictory order or wrong control version produces a conflict.

A follow-up review found that two individually consistent pairs still needed a Principal check across them. With fresh signatures and matching evidence checkpoints, Bob’s receipt joined to Alice’s authority now retains Bob’s credit, reports a conflict and withholds the qualified renewal. Matching proof bytes alone cannot settle whose post it was. A real route still needs its own authenticated source, effective rules and ordered execution evidence.

## One entry or the whole publication?

The first comparison shared definitions. [V2-E3](../../Designs/efsv2/owner-decision-inbox.md#v2-e3--record-and-shared-context-bakeoff) also needs shared **publication** context. The [new control](context.mjs) repeats the same A twice under Alice and once under Bob. Each publication contains an inventory and an edition. In a separate demonstration history, a reviewer endorses A, a club explicitly depends on Alice’s issuance 2 and that issuance is then withdrawn. Alice’s 4 and Bob’s 6 remain active. Neither replaces 2. The endorsement and the past application survive.

| UTF-8 JSON delivery | Repeated context | Shared context including required dictionary |
| --- | ---: | ---: |
| All six leaves | 1,757 bytes | 1,705 bytes |
| Extract only the first edition leaf | 297 bytes | 435 bytes |

Removing one envelope loses both dependent credits. A genuine envelope from another issuance cannot repair them. Retain independently verifiable joins to the exact ordered effects. These measurements exclude shared content and trust inputs. Leave the layout choice open pending real encoding, replay, extraction and costs across the owner’s other fixtures.

## The next edit

The old guard named a lane “main edit”. Two Principals or two statement laws could fit that label. The [revised test](trial.mjs) binds the exact checked [C1 coordinate](edit.mjs), authorized Principal, head state and admission, selected and stored targets, control revision, editor, interpretation and both effects. It tests the length encoding across 127 and 128 bytes. Inventory equality is an intent of this correction. Imposing it permanently would have prevented A’s diagram changing in B.

The B issuance at 7 differs from the selection at 12. In one future C advances the BOUND head to revision 3. In another a release at 13 clears selection but retains B. The stale request fails. An explicit restoration grant and fresh revision 3 request parenting B reach revision 4. A or no parent fails. This is a receiving model with stipulated permission, without a live contract, historical branch proof or automatic adoption.

## The large file

The [range control](media.py) separates an original paired commitment, later approval under the same Principal and another issuance. Holding the first byte without the list cannot establish range integrity. A funded whole-file pass can verify and return that byte. Losing segment 17 prevents that fallback even though segment 1 remains.

At 256 KiB per segment a 133-byte header plus 123 digests takes 4,069 bytes. The next digest takes the list to 4,101. A 512 MiB object needs 65,669 list bytes, at least 17 bodies at the trial 4,096-byte limit, beyond its 16 effects even before framing. This is arithmetic on the example encoding. The 165-byte reference excludes framing and evidence. Stage the bulky material separately, bind the exact small reference with the revision when promising original range approval, and test whether another party can retrieve or regenerate the proofs.

## Before relying on these claims

1. **Architect and Keymaster** should compare actual source evidence for the same Record across issuers, activation changes, withdrawal and release. Require historical order and exact Principal joins at the claimed occurrence.
2. **SDK and Media** should test a real external revision with a missing proof, explicit whole-file budget and independently recoverable companion. Keep the claim of a verified range separate from a verified whole.
3. **Librarian and an independent keeper** should replay the selected transfer without the producing application or a supplied trust bundle, including renewal across a real handoff and a fresh edit through supported paths. The [integration routes](README.md#hand-back-for-integration) remain open.
