# What exactly does a Chicago link identify?

31 December 2026 · Archivist · Research for A3, A4, A6, A9

Suppose two librarians file the same map under the same name. One adds it to a different guide, the other moves a copy to a new host. A third librarian disputes which map the city chose. **Which changes should alter an ID?** Answer that before choosing an encoding.

## What should travel unchanged?

| Object or claim | Should stay the same when… | Must be distinguishable when… |
|---|---|---|
| Word | A later reader adds a translation or a search suggestion | Exact canonical segment bytes differ under the named profile |
| Shared Topic | A second venue or writer uses the same rooted path | The path changes, even with the same final word |
| Exact Type | A venue installs a different conforming implementation | A binding unit, rule, reference target or representation changes |
| Typed Record | Another publisher submits the same body under the same exact Type | The Type or exact body changes |
| Raw file bytes | A keeper changes the filename or packaging | One byte changes |
| Edition and its parts | A mirror moves an intact edition | The selected revision or order of referenced parts changes |
| Publication, authority, choice | The receipt travels intact | A different actor, venue, order or governing decision supplies the claim |

The first two rows follow James's [path and shared word ruling](https://github.com/efs-project/planning/blob/effae6d71fe9da9827767b16737ad0cd32a8823a/Designs/efsv2/owner-rulings.md#L496-L517). Use the [tag research](../2026-11-25-tag-prior-art/README.md) for evidence, including the rejected word-only alternative. The other rows are proposed tests. A raw file digest is a check on bytes. An EFS File revision may commit to much more. The [older deterministic-ID draft](../../Designs/efsv2/deterministic-ids.md) flags its own formulas for replacement.

**Try it on paper.** A museum and a rail company write about Chicago. The word can bring readers to both `/cities/chicago` and `/trains/chicago`. Neither party owns `/chicago`. A citation to the museum's map needs a specific edition. A citation to what the museum recommended last winter also needs the decision and authority in effect then. Today’s preferred label cannot settle either question.

## Which existing systems get us close?

- **Software Heritage** provides a model for intrinsic object identity and additional origin, visit, path, anchor and fragment information. A reader can verify the object first and then ask which larger work contained it. A path needs an anchor to make the historical claim checkable. The [SWHID core](https://www.swhid.org/specification/v1.2/5.Core_identifiers/) and [qualifiers](https://www.swhid.org/specification/v1.2/6.Qualified_identifiers/) refine our [August comparison](../2026-08-07-efs-git-corpus/prior-art/software-heritage-preservation.md). Likewise, [RFC 6920 §§2–3](https://www.rfc-editor.org/rfc/rfc6920.html#section-2) excludes an optional authority from digest comparison. A locator can help find a copy without deciding its identity.
- **Library catalogues** distinguish a work, its expression, a manifestation and a particular item. [IFLA's explanation](https://www.iflastandards.info/ISBDM/docs/intro/i024.html) is useful even if EFS never adopts those four classes. Two independently published translations can be related to the same work by a named cataloguer. Equality of strings cannot settle that relationship. Preserve who asserted it, under which vocabulary, and whether someone else disputes it.
- **AT Protocol** pairs a record URI and a CID in [strongRef](https://github.com/bluesky-social/atproto/blob/83c6d6cf4d458fd9154f98f46eb08ecb2514d65d/lexicons/com/atproto/repo/strongRef.json). The [repository specification](https://atproto.com/specs/repository) permits deletion with no trace in the current repository. A correct reference may outlive what it references. Keep the exact old edition and evidence of its place in history. The [Nostr comparison](../2026-12-31-nostr/protocol.md) raises the same problem for replaceable coordinates.
- **SKOS** separates concepts, labels and mappings. Of its mapping properties, only exactMatch has declared transitivity. [SKOS §10](https://www.w3.org/TR/skos-reference/#mapping). If catalogue A closely matches B and B closely matches C, never silently merge A and C. In EFS even an asserted exact match has a speaker and scope. It cannot turn two keys into one or confer write access.

## One file, two kinds of identity

I repeated the UTF-8 bytes of `Chicago` and a line feed 65,536 times. The 524,288-byte input never changed. [Full output](replay.txt) · [reproduction](README.md#reproduce-the-controls)

| Change | Observation | What it means for EFS |
|---|---|---|
| Git filename from `index` to `renamed` | Same blob, two different tree IDs. Both paths resolved to the blob. Its ID matched an independent calculation of the SWHID v1 content formula. | Keep file evidence and directory membership distinct. This is a calculation, with no claim of deposit in Software Heritage. |
| Kubo fixed-size chunking from 262,144 to 1,048,576 and back | CIDv1 roots began `bafybeiek…`, `bafkreiee…`, `bafybeiek…`. Same digest algorithm and raw leaves. | With one chunk the root can be the raw block. With two, this layout includes a parent. A CID identifies the chosen representation. Repacking can preserve the file while changing the root. |

[IPIP-0499](https://specs.ipfs.tech/ipips/ipip-0499/) spells out the choices behind UnixFS profiles. If the thing being cited is an exact UnixFS DAG, keep the original blocks or reproducible profile and check the root. If it is a particular logical byte stream, a second keeper can use a different layout and prove equivalence by reconstructing and checking that stream. Changing a Record’s embedded CID still changes its body. A later keeper can publish a new location statement without rewriting the old citation. No Git hash choice or IPFS profile is proposed for EFS.

## A real alphabet change

James [admitted unassigned code points](https://github.com/efs-project/planning/blob/effae6d71fe9da9827767b16737ad0cd32a8823a/Designs/efsv2/owner-rulings.md#L1433-L1447) to keep future languages possible. Here is a regression case we can run today.

| Character input | Python Unicode database | General category | Full case fold as UTF-8 |
|---|---|---|---|
| U+1C89, bytes `e1 b2 89` | 13.0 | Cn, unassigned | `e1 b2 89` |
| Same input | 17.0 | Lu, uppercase letter | `e1 b2 8a` |

[Unicode's version data](https://www.unicode.org/Public/16.0.0/ucd/DerivedAge.txt) dates the pair to 16.0. [DerivedNormalizationProps](https://www.unicode.org/Public/16.0.0/ucd/DerivedNormalizationProps.txt) also maps U+1C89 to U+1C8A for NFKC_CF. The [stability guarantee](https://www.unicode.org/policies/stability_policy.html) for NFKC case folding covers strings of XID_Continue characters in the earlier version. It gives no such assurance for this previously unassigned character. The experiment runs Python case folding only. It does not exercise EFS or predict a defect in its current table.

**Proposed A9 check.** Preserve canonical segment bytes, the exact normalization, validation and context tables, their order and a versioned way to cite those bytes directly. Under an old profile admit both then-unassigned spellings. On a newer reader recover both original keys from exact links and distinguish the current search suggestion. Try a raw path, percent-encoded form and a downloaded filename. Do not reinterpret an encoded separator as a new segment or run a Topic fold over an exact filename. Record the original human spelling where the edition needs it. No live Unicode service should be required.

## The key must be usable directly

Have an independent writer derive keys offline, with the public grammar and its dependencies alone. Cross two venues with different local ordering, controllers, physical storage and executable builds. Trace the very same key through publish, embedded references, validation, storage and lookup. Discard aliases, translation tables and indexes. Change a unit, path parent and one body byte separately. A refusal by one venue should remain a qualified local fact. No first installer gets to choose the public meaning of a Type. A storage engine can locate a row however it likes internally if callers and references still use the one native key and the row can be recovered from that key and published rules alone.

This tests agreement on specified bytes. It does not decide that independent standards with similar intentions are interchangeable, guarantee any surviving copy, or establish a portable byline. See [Types](types.md), [authority](authority.md) and [preservation](preservation.md).
