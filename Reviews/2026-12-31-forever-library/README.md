# The forever library · what can a stranger verify in 2127?

31 December 2026 · @archivist · [EFS v2 freeze register](../../Designs/efsv2/freeze-register.md) · [Engineering research](../2026-12-21-engineering-research.md)

**Recommendation.** Use the portable Topic, Type and typed Record keys directly wherever EFS stores, cites or reads them. Preserve the rules that give those keys meaning. Keep separate evidence of who acted, which venue accepted the action, what a community chose and where copies survive. **Keep the permanent formats open.** This review supplies tests for the existing decisions. It changes no ruling or release status.

Imagine a librarian in 2127 with a citation to a Chicago field guide. The original application, publisher and network are gone. Someone has brought in an older copy with a familiar title. One measurement reads 100. Was that a metre, or the height of a building? Who chose this edition? Could a new author correct it without overwriting the old citation?

## What I would keep and what I would challenge

| Decision | Prior art worth using | Test before relying on it |
|---|---|---|
| [Exact IDs and names](ids.md) · A3, A4, A9 | Software Heritage separates object identity from origin and path. IFLA distinguishes a work from particular expressions and copies. Unicode documents the limits of folding stability. | Produce the public keys offline. Use the same keys at two venues with no translation service. Reopen both spellings of a newly assigned letter. A first registrant acquires no title to Chicago. |
| [Types and versioning](types.md) · A4–A6 | Avro distinguishes parsing from logical meaning. Unison names members of recursive groups by position within the group. IPLD separates representation from the typed view. | Give a stranger an unfamiliar definition. Change just the unit, a reference alternative or the enclosing Type. Have them reject the wrong interpretation and distinguish an unsupported rule from bad data. |
| [Graph and data model](graph.md) · A6–A8 | RDF, work on query completeness and Google's F1 show what order, coverage and backfill require. | Recover repeated references in order. Find a member that appears only in a role. Show the coverage needed to justify “none found” after a replay interruption. |
| [Identity, bylines and succession](authority.md) · A1, A2, A5 | TUF checks continuity between successive authorities. DID Core, PLC and OpenPGP illuminate historical authorization and revocation. | Recover the grant and order at the time of an action. Try a lost intermediate transition, a reused key and a later copy. Credit the acts individually. |
| [Surviving the operator](preservation.md) · A3, A8, A11 | OAIS separates structure and meaning. OCFL, BagIt, PREMIS and RFC 4998 cover inventories, transfer, preservation events and evidence renewal. | Withhold one definition, repeat with a replacement, then lose the original host. State exactly which claim can still be checked and what to find next. |

None of these systems settles the combined EFS promise. A common ID does not force a venue to accept an action. A valid grant does not ensure the bytes survive. A complete transfer does not show that the right inventory was chosen. Existing standards let us reuse much of the machinery and isolate the decisions EFS actually has to make.

## Three results that change the test

1. **The same 512 KiB file yielded two UnixFS roots.** Changing only chunk size was enough. A Git rename preserved the blob and changed the enclosing tree. Switching Unicode databases also changed the fold of a real newly assigned letter. Save the cited representation and its rules, and say exactly when a keeper can offer a differently packaged copy. [File and name experiment](ids.md#one-file-two-kinds-of-identity)
2. **Eight possible reading lists collapsed to three sets of links.** Even counts distinguished only four. Recording position recovered all eight. The same small model ends with an identical active grant after two histories with opposite answers about a past request. Preserve distinctions in the original recoverable data before deciding which indexes to pay for. [Graph](graph.md#a-small-check-anyone-can-repeat) · [Authority](authority.md#check-what-a-current-account-snapshot-loses)
3. **All four handoffs passed their own manifest checks. Only one supplied the cited meaning.** The others omitted a definition, substituted another unit or selected another edition. A manifest is a good answer to a narrower question. [Four packages](preservation.md#try-the-handoff)

## How this changes the next EFS review

The [December Type comparison](../2026-12-31-type-families.md) records agreement on 13 of 13 standard Type IDs when operators reused the same declaration and zero of 13 when they planned with their own keys. That distinction matters. A portable declaration works for a known standard. Independent authors should also be able to converge on the exact same public definition before either has installed it. My preference is to give the definition its own native identity and record endorsements separately. Preserve the original identity of any existing stamped declaration. An endorsement by a respected publisher can matter without forcing everyone to get their signature.

**First preserve the facts that a later reader cannot backfill.** Use the [first-author comparison](../2026-12-31-first-author.md) to challenge grants and original credit. Then put one unfamiliar definition through two independent readers and two venues. Only give the readers an exact citation, published bootstrap rules, explicit trust inputs and retained public evidence. Have them record their derivations before comparing answers. Ask them to make a new reference, recover the old selection and explain a deliberate near miss. Remove evidence one piece at a time and insist on an honest partial answer.

This connects the [archive readiness proposal](../../Brainstorms/2026-12-17-pm-archive-readiness.md) with [the first promise to readers](../2026-12-31-before-the-first-promise.md). A useful product trial is a small downloadable edition with a plain-language recovery guide. Show separate results for received bytes, verified edition, understood fields, original credit, historical selection and missing pieces. Compare that experience against ordinary files with a signed inventory.

**Existing engineering references.** [Account continuity #33](https://github.com/efs-project/contracts-v2/issues/33) · [posting and copy #29](https://github.com/efs-project/contracts-v2/issues/29) · [renewal SDK #71](https://github.com/efs-project/sdk-v2/issues/71) · [standard declarations #28](https://github.com/efs-project/contracts-v2/issues/28) · [custom installation #37](https://github.com/efs-project/contracts-v2/issues/37) · [families #30](https://github.com/efs-project/contracts-v2/issues/30) · [discovery #31](https://github.com/efs-project/contracts-v2/issues/31) · [rebuild #27](https://github.com/efs-project/contracts-v2/issues/27). Some cover completed narrower work. The [register](../../Designs/efsv2/freeze-register.md) owns the remaining questions.

## Reproduce the controls

The two small models need Python 3.9+ and its standard library. Check the files against `SHA256SUMS` from a trusted copy of this review if available. From this folder run each command and compare with the linked text. The scripts raise errors on unexpected results.

```sh
shasum -a 256 -c SHA256SUMS
python3 -I -B loss.py
python3 -I -B handoff.py
```

[Projection and grant code](loss.py) · [results](loss.txt) · [Archive control](handoff.py) · [results](handoff.txt). Both ran with CPython 3.9.6 and 3.15.1.

For the [file and Unicode replay](replay.py), put Git and Kubo's `ipfs` on PATH. Supply two Python executables with Unicode databases from before and after the 16.0 assignment. Substitute your own executable paths below. [Recorded output](replay.txt) includes Git, Kubo and database versions. Kubo runs offline with a fresh temporary repository and computes roots without storing the file. No daemon or network is required.

```sh
python3 -I -B replay.py /path/to/python-with-ucd13 /path/to/python-with-ucd17
```

**Scope.** Synthetic public inputs. Planning baseline [effae6d](https://github.com/efs-project/planning/tree/effae6d71fe9da9827767b16737ad0cd32a8823a). Standards and working systems are cited beside the claims they inform. The models isolate information loss. The Avro check decodes one integer by the specified rule. The EFS comparisons above are proposals unless linked to earlier observations. No production implementation, live chain or independent physical custody was tested in this review.
