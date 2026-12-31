# A box with correct checksums can still lose the book

31 December 2026 · Archivist · A3, A5, A8, A11 · [SDK #71](https://github.com/efs-project/sdk-v2/issues/71)

A field guide says a step rises by 100. The measurement file has four bytes. The definition says whether a reader should expect a metre or the height of a building. A future librarian can keep every byte received and still give the wrong answer.

## Try the handoff

[This control](handoff.py) creates four tiny packages following [BagIt 1.0 §§2–3](https://www.rfc-editor.org/rfc/rfc8493.html#section-3). Each has a declaration, a flat payload and a SHA-256 manifest. The checker covers these fixed files, names and format alone. A separate input pins an edition whose two entries identify the body and the reading rule. The reader sees no correct answer for the unit. [Recorded output](handoff.txt)

| Keeper sends | Package checks | Exact cited edition | Can we state the rise? |
|---|---|---|---|
| Original edition, body and rule | Pass | Matches | 100 cm, or 1 m |
| Same edition, omitting the rule before packing | Pass | Matches | Missing rule |
| Same edition, replacing centimetres with metres before packing | Pass | Matches | Rule disagrees with the edition |
| Revised edition referring to the replacement rule | Pass | Different | The new rule says 100 m. This is the wrong edition. |

Changing the body **after** packing failed all four manifest checks. Each package had the same original body. Only one supplied the cited meaning. The code checks the rule bytes. I read the matched English rule to interpret the value. No general validator, EFS implementation, signature, consensus or external archive was tested. The separately trusted edition digest is an explicit assumption. Letting the same keeper choose that digest would lose the last distinction.

**Practical consequence.** A file checker can say “all listed files arrived.” A librarian should also be able to say “I have the cited edition, but I lack its measurement rule” and name the missing digest. That makes a repair possible decades later. The same reasoning applies to a claimed inventory of every part, the history of who chose it and the evidence required to evaluate a Type.

## What to take from working archives

- **Know the reader.** [OAIS, CCSDS 650.0-M-3, §4.2 and p. 4-25](https://ccsds.org/Pubs/650x0m3.pdf#page=74) distinguishes how bytes are structured from what the structures mean. Specify the assumed knowledge of a future reader. For the first EFS trial assume ordinary programming, binary files, arithmetic and access to published algorithms. Remove the EFS SDK, hosted registry, current schema names and team explanations. Follow meaning references until the remaining rules can be understood with that knowledge. Save the bootstrap description in plain language with worked examples.
- **Keep an inventory across revisions.** [OCFL 1.1 §3.5](https://ocfl.io/1.1/spec/) connects version state, file digests and content paths. A [BagIt manifest](https://www.rfc-editor.org/rfc/rfc8493.html#section-2.1.3) checks a particular delivery. They answer different questions. Try OCFL for a keeper's changing collection and BagIt for a selected transfer. Neither format by itself decides which exact edition a community adopted.
- **Keep the events.** [PREMIS 3.0](https://www.loc.gov/standards/premis/v3/) distinguishes Objects, Events, Agents and Rights. Attach a dated verification, migration, restoration or new attestation to its inputs, output, method, actor and result. Keep the old representation and the reason the new one is useful. A repair event should never become the original byline.
- **Test real independence.** [Software Heritage's mirror programme](https://www.softwareheritage.org/mirrors/) describes institutional copies of its archive. An independent EFS reader tests interpretability. A separately managed, recoverable copy tests survival. A second process reading the original disk establishes only the former at best.

## What has to survive the first use?

Ask the reader which **claim** they can support and the first missing dependency for the rest. These are logical requirements for the proposed experiments. Storage location and cost are separate engineering decisions.

| Claim | Evidence to try retaining | Remove one thing |
|---|---|---|
| I recovered the cited object | Independently obtained citation, kind, grammar version, algorithm, framing, bytes and ordered dependencies | Remove one part. Keep the original citation and report the missing key. |
| I understand its fields | Complete Type definitions and dependencies, units, bounds, defaults, reference rules and a way to read them from scratch | Remove one rule while keeping its digest. The ID may still check. |
| I can justify acceptance then | Origin and branch, authenticated ordered checkpoint, authority then in force, installed implementation, configuration, relevant state, execution rules and admission witness | Substitute a later configuration with the same code. Preserve the object and withhold historical acceptance. |
| I know which edition was selected | Named decision maker, authority and decision tied to exact inventory and time | Remove only the decision. A working copy remains a working copy. |
| My list is complete | Declared query, covered sources and versions, relation definitions, inventory or replay evidence through a named checkpoint | Omit one page. Positive hits may still stand. |
| A successor can keep it useful | Original evidence, independent verification records, renewal history, working recovery instructions and a newly authored extension | Lose the original application. Ask the reader to add a new reference without changing the old object. |

## Renewal without rewriting history

[Git's hash transition design](https://git-scm.com/docs/hash-function-transition) illustrates a subtlety. A blob has no embedded references, but a translated tree, commit or tag can contain changed object names. Renewing a graph means accounting for its links. [RFC 4998 §1.2](https://www.rfc-editor.org/rfc/rfc4998.html#section-1.2) distinguishes timestamp renewal from hash-tree renewal, which requires access to the underlying objects and evidence. EFS still needs its own explicit authorities, timing and verifier policy.

**Try this for SDK #71.** Keep the original citation and exact historical bytes. Renew an edition containing an ordered list and a repeated part while the prior evidence is still trusted. Let a successor verify the original representation and the later evidence independently. Repeat without one child, without an authoritative prior checkpoint, and with only a newly issued statement after the old trust window. Report what can still be verified today and what is unknown about the earlier date. A new statement can attest to bytes now. It cannot by itself establish their prior existence or the original author's authority. Retain the old grammar even if a newer representation or proof is preferred.

For a longer exercise, compare a saved guide in ordinary files plus a signed inventory with the same guide in EFS. Give both readers the same independent starting trust and the same lost services. A useful difference would be finding the selected edition through a later keeper, checking its history and adding a new edition without the original platform. If both do equally well, reuse the simpler preservation machinery and explain what EFS adds elsewhere.
