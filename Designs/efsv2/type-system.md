# EFS Types for independent applications

**Status:** review
**Target repos:** planning, contracts, sdk
**Depends on:** [[shared-type-guarantees]], [[type-versions-and-families]], [[programmable-type-acceptance]], [[freeze-register]]
**Supersedes:** —
**Reviewers:** Architect and SDK PM reviewed [the first comparison](../../Reviews/2026-12-31-types-spec/README.md#changes-after-the-builder-read). Integration review remains open.
**Last touched:** 2026-12-31 — @librarian

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #topic/efsv2 #topic/types

## Problem

A developer wants to add a category to Notes. A second wants to find every edition in collections they trust. A third wants EFS itself to reject a review of Go filed as the current review of Chess, even if the writer never used an SDK. A future reader must be able to recover what the contract promised and exactly where it applied. These are four different questions. Giving the answer to one of them the power to decide the others would let a catalogue change an application's acceptance rules.

## Proposal

**Build a shared interpreter for immutable Types, with separate checked choices and searchable catalogues.** Keep native Record IDs, principal-specific positions, ordered publications and atomic failure. Replace the Type preimage, fixed reference prefix and dependence on application wrappers for relationship correctness. The following is the implementation contract for a fresh comparison Realm. It resolves earlier alternatives for this build only. Owner rulings and the [freeze register](freeze-register.md) continue to govern adoption. There is no migration requirement or permission to reset anything.

| Start here | Decision for this build |
| --- | --- |
| [Portable bytes](#portable-bytes) | T2 binds exact content law, field semantics and required program. A new optional field creates another Type. |
| [Admission and protected relationships](#admission-and-protected-relationships) | One enforcing kernel. Checked statement version 1 (C1) governs each choice from its first possible effect. A catalogue is a separate, checked statement. |
| [Graph and indexes](#graph-and-indexes) | G1 automatically indexes every admitted item. Store one reverse candidate per source Record and target, expand all ordered occurrences. |
| [SDK and developer workflows](#sdk-and-developer-workflows) | Search selected families, edit exact laws, retain evidence for failures and incomplete pages. |
| [Engineering handoff](#implementation-notes) | Ordered work, acceptance conditions and costs. Start with the [runnable packet](../../Reviews/2026-12-31-types-spec/README.md). |

**Worked example.** Publish Note/1 with text. Define Note/2 with the same text field and optional category. Publish an explicit membership claim for each including the anchor. Two independent forks can both call themselves Note/2. A later edition can accept exact predecessors from both, preserving the two claims. An editor that supports just the category edition can find the others, display verified text from an agreed projection, and decline editing them. No update, approval or popularity follows automatically. For collaborative editing give a Work its own subject, make every revision cite it, and select it under an exact C1 law. A valid Record about another Work cannot replace that choice.

**Reading rule.** The byte grammar and algorithms here govern the comparison. Vectors and checks are conformance examples. A disagreement blocks the affected implementation until corrected. The [prior studies](shared-type-guarantees.md#prior-art-and-limits) explain the choices. Earlier prototype encodings, ceilings, cost measurements and exposed SDK names describe their own fixtures only.

### Portable bytes

This is the complete **T2** language for the first build. Implement this section without an RPC endpoint. The names in the examples are local handles. Content means bytes under an exact law. The same spelling in a catalogue conveys no rights or validation guarantee.

#### Framing and native keys

- Hex literals below are bytes. `||` concatenates. `K` is Ethereum Keccak-256. `H(label,x) = K(K(ASCII(label)) || x)`. No NUL, length, padding or ABI offsets implied. `empty` has zero bytes. `Key` is 32 raw bytes, nonzero for references, derived IDs, purpose, subject and both reserved roles. An open role may be zero, as in a Files HEAD. Reject zero derived IDs at use. Compare keys unsigned lexicographically.
- `U` encodes a nonnegative integer in little-endian groups of seven bits, high bit set on all but the final byte, shortest form only. Zero is `00`, 128 is `8001`. `B(x) = U(byteLength(x)) || x`. `S` is B of nonempty, strictly valid UTF-8 scalar text. No normalization, BOM stripping, locale comparison, surrogate repair, case conversion or terminator. Reject overlong sequences, surrogates, truncation and values above U+10FFFF. These rules also apply to Text values, which may allow empty. Re-encoding recovered bytes must round trip exactly.
- `Type = H("efs/type/2", D)`. `Record = H("efs/record/1", Type || K(body))`. Keep the existing Record formula. The entire new Type preimage replaces the old shape and rule tuple. A binding to a machine, registry address, creator, alias, list plan, gas cap or compiler belongs outside this derivation. Install, publish, reference, bind, store and query by these native keys directly. A venue-local ordinal is only an accelerator. A citation carries kind, key and format, with optional separately scoped source evidence.
- Parse exactly one object and exhaust input. Unknown first byte of D or Rule yields UNSUPPORTED, retain original bytes. In a known grammar, reserved opcodes, wrong lengths, invalid flags, nonminimal integers, duplicate or misordered entries and trailing bytes are MALFORMED. Zero reference keys, malformed UTF-8, unknown Program selectors or modes and misordered sets are MALFORMED. Structurally valid values outside declared constraints and unknown Enum or Choice tags are INVALID. A verified target of the wrong Type is INVALID. Missing evidence remains UNKNOWN. An unresolved dependency is UNKNOWN offline. Insufficient local capacity is LIMIT, never proof of bad data. Stop before allocating, narrowing, multiplying or iterating beyond a checked budget. No semantic count or path width inherited from a machine word.

#### Definition D

```text
D       = 02 S(concept) Struct Program
Program = 00 | 01 Key(rule)
Rule    = 01 mode S(obligation) B(fixedParameters) S(dependencies) B(artifact)
mode    = 01 | 02
rule    = H("efs/admit/1", Rule)
Struct  = 20 U(n) Field{n}
Field   = U(id) S(lineage) S(meaning) B(quantityKind) B(unit) B(origin) Node
Range   = U(min) U(end)
Arm     = U(tag) S(meaning)
Alt     = 00 | 01 Key(exactType)
```

Brace counts mean exactly that many unframed entries. Concept, lineage, meaning and arm meaning are invariant declarations. Keep UI strings separate. Quantity metadata uses the same UTF-8 rule. All three are empty together or all nonempty. Use an explicit origin such as `duration` or `unix`. Scales, dimensions and epochs must be explicit in measured field declarations. A change in any byte produces another exact law. Machine enforcement covers the declared representation and predicates. It cannot infer a true unit from a number or check whether prose is honest. Use exact semantic agreement for automatic projections.

Structs contain at least one field. IDs and arm tags are positive, strictly increasing numerically in their own container. Lineages are distinct within a Struct by exact bytes. The stable cross-edition match is a declared mapping of scopes and lineage with identical meaning, quantity metadata and compatible representation proven for that operation. An integer ID is local. Never infer this mapping from the number. Require `end=0` or `min < end` in Range. A value fits iff `min ≤ size` and (`end=0` or `size < end`). Use a finite tree. Only a reference may express recursion.

| Node in D | Body in field order and rules |
| --- | --- |
| `01` Bool | `00` false or `01` true |
| `02 U(w)` UInt, `03 U(w)` Int | Exactly w bytes big-endian unsigned or signed two’s complement. w positive, in bytes. No implied range narrowing. |
| `04 Range` Bytes, `05 Range` Text | B of bytes or strict UTF-8. Range counts bytes. |
| `06 U(w)` Fixed | Exactly w bytes, w positive. |
| `07 U(n) Arm{n}` Enum | U of one declared tag, n positive. |
| `08` ID32 | One nonzero Key, opaque. No dereference, search edge or implied authority. |
| `09 U(n) Alt{n}` Ref | One Record Key. Nonempty allowed Type set, raw Alt bytes strictly increasing, `00` means SELF resolved to this definition's Type, `01` names an exact Type. Reject explicit containing Type. No wildcard, implicit family or resolution priority. |
| `0a` TypeRef | One installed Type Key. No constraint on which installed Type. |
| `20 …` Struct | Concatenate all fields recursively, no count or IDs in the value. |
| `21 U(n) (Arm Node){n}` Choice | U of a declared tag and exactly that arm's value. n positive. |
| `22 Node` Optional | `00` absent or `01` followed by the value. No default or elision. |
| `23 Range Node` List | U(count) and count elements in supplied order, including duplicates. |
| `24 Range Node` Set | Same framing, strictly increasing by complete encoded element bytes, shorter first if prefix. Reject duplicates. |

No implicit fields or implicit references inside bytes. Extra predicates, such as equality of the Work referenced by a parent and by its child, require a declared admission program. Omission changes the law. No promises about opaque application payloads. Large exact values may be representable elsewhere even when one Realm refuses them. For an operation requiring multiple parents use an explicit list or set and enforce its intended minimum. Adding alternative parent Types alone still describes one parent.

#### Dependencies and occurrences

Resolve every exact Alt at installation, including inactive arms, from previously installed definitions. SELF needs no lookup then. Check each actual Ref against a prior accepted Record and its exact Type, and each TypeRef against an installed definition, at the effect that uses it. Earlier accepted leaves of this publication qualify, later ones never do. Withdrawing an issuance leaves the exact value dependency intact. No forward references or mutually recursive installations. Independently verify hashes and the prior dependency closure for a full offline validity claim. A body-only walk can extract coordinates before qualification. Preserve that distinction.

Traverse the selected value depth first in wire order. On every Ref and TypeRef emit `(sourceType, sourceRecord, ordinal, path, kind, target)`. Ordinal starts at zero per Record and counts **all** occurrences. Kind `01` means Record and `02` Type in this namespace. `path = U(stepCount) || steps` from the root. Steps are `01 U(fieldID)`, `02 U(choiceTag)`, `03` for present Optional, `04 U(listIndex)`, `05 U(setIndex)`. Indices start at zero. An absent value and an unselected arm emit nothing. Path plus ordinal distinguishes repeated targets. Derive role from the ordered field lineages along the path, variant from its Choice tags. Reuse has the same value coordinates and a distinct source admission for occurrence history. The same ordered stream governs validation, exact expansion, index checks, replay and SDK output. Emit no entry for an Alt in D itself. Definition dependencies are discoverable separately.

The first program profile uses a nonempty exact EVM runtime as the law's intrinsic artifact. Its code is deliberately part of that application's acceptance rule. It is distinct from the Realm's interpreter implementation, deployment, configuration and execution evidence. `01` requests static inspection, `02` transactional effects. Both require the contract protocol below. A different compiled artifact here intentionally changes rule and Type. Prefer `00` for portable data needing only the built-ins. A future portable program language needs its own version and vectors. A structural offline result never asserts execution of a program.

### Admission and protected relationships

#### Installation and readable storage

Use a fresh Realm profile. The implementation baseline is [Keys](https://github.com/efs-project/contracts-v2/blob/92adebed/src/lib/Keys.sol), [Actions](https://github.com/efs-project/contracts-v2/blob/92adebed/src/interfaces/Actions.sol), [ILedger](https://github.com/efs-project/contracts-v2/blob/92adebed/src/interfaces/ILedger.sol) and [ordered LedgerApply](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerApply.sol). Reuse Principal derivation, authority, action kinds, native and signed envelopes, binding numbers, nonces, prior-head guards, admission order, publication and withdrawal semantics except for the explicit deltas here. No reinterpretation of an earlier Realm or signature. Use a distinct origin, execution profile and immutable T2 admission domain. The old descriptor, leading-reference and role-only routes cannot write T2 state.

Offer these permissionless registry transactions at idle boundaries outside ACTION. All key arguments and results are bytes32. `execution` is the caller's exact nonzero current execution expectation. Each transaction returns the recomputed key and its registration ordinal. A missing dependency or unsupported version refuses the transaction with no allocation.

| Entry point | Required work |
| --- | --- |
| `registerRule(bytes rule, bytes32 execution)` | Verify Rule, recompute key, check mode support and establish the binding below. |
| `registerType(bytes d, bytes32 expectedProfile, bytes32 execution)` | Verify D, dependency closure by prior installed keys, program and available interpreter, G1 profile and parser and replay feasibility. Store the exact combined profile. |
| `registerStatement(bytes c, bytes32 execution)` | Verify C1 below including all path, Type and projection constraints. No installer supplied code. |

Recompute and compare full preimages. A byte-identical repeat with valid expectations returns the original row, charges no new registration writes and grants no rights. A conflicting preimage under an occupied key refuses. Content authority never follows installation. Anyone can install a new combination of supported primitives and dependencies after surrender. Unsupported operations require a different interpreter and may require a different Realm.

Keep append-only, paged, byte-exact stores. `lookup(kind,key)` returns presence, byte length, registration or first admission, dependencies pointer, applicable profile and execution receipt pointer. `read(kind,key,offset,limit)` returns the bounded byte slice, total and next offset. Kinds here are typed tables Rule, Type, Statement, Record, Profile, activation and receipt. Read Record Type with the body. Preserve history pages and previous links even for retired implementations. A foreign keeper can supply identical bytes matched by the citation. It cannot supply evidence of original enforcement by the fact of possession.

#### Two reserved purposes from genesis

Keep the existing position and principal split.

```text
checked  = H("efs/checked/1", empty)
family   = H("efs/family/1", empty)
position = H("efs/position/1", purpose || subject || role)
binding  = H("efs/binding/1", principal || position)
scope    = H("efs/vk/binding-scope/1", principal || purpose || subject)
C1       = 01 S(meaning) Key(subjectType) U(n) (Key(targetType) U(subjectField)){n}
           transition credit
law      = H("efs/statement/1", C1)
```

Resolve the purpose inside the mandatory kernel from actual coordinates, before any first allocation. Unknown checked laws refuse even UNBIND. No endpoint accepts a precomputed position alone. Open positions retain their original behavior at other purposes, including zero roles and the legacy role expectation check on open BIND. Forbid legacy expectation entries at either reserved purpose from genesis. Exclude those lookups from both dispatch and pricing for all reserved effects. Exercise first masks at each reserved purpose with role zero and require refusal, alongside a valid open HEAD at role zero. Enforce typed targets and coordinates independently of the emitting app. In this build reserved positions require zero strength. Apply principal authorization and exact expected revision on every transition, including intermediate ones.

**Checked.** Subject is an earlier Record of subjectType. Role is law. Require n positive and distinct target Types sorted by raw key. Every numbered subjectField must be a required direct root Ref whose allowed set includes subjectType. At every BIND require an earlier Record of a listed exact Type whose indicated value equals the coordinate subject. Require its accepted occurrence and dependency evidence in this Realm. No family substitution. Multiple roles with identical shapes need different meanings in C1.

- Transition `00` permits replacing a matching choice with any matching choice. `01` is a continuity check. Append to C1, **after credit and only for 01**, one `U(parentField)` per target row in the same order, then `U(k) U(preservedField){k}` with strictly increasing positive IDs. Parent is a distinct required root field of shape Optional(Ref). Preserve only other root fields, comparing their complete Field definition bytes and encoded values including presence. Require identical preserved definitions throughout the table, no paths with SELF in preserved fields, and subject, parent and preserved paths pairwise distinct per row. At first BIND with no retained target require absent parent. Otherwise require present parent equal to the retained last target, of a Type accepted by that parent Ref. Compare every preserved value to that last target. This includes replacement from MASKED or RELEASED. New arms, extra fields, optionality changes and conversions gain no editing rights from membership. Use a separately cited law and explicit handoff for other moves.
- Credit `00` requires only selection. `01` requires an identified earlier, still active local issuance of that target by this Principal immediately before the BIND. `02` adds a terminal check that this same issuance remains active at publication end, even if a later leaf replaced the head. For 01 and 02 use BIND's `bodyHashOrRecordId` as a 32-byte big-endian issuance selector. High bit clear means a nonzero absolute admission strictly before this publication. High bit set means the low 255 bits name an earlier zero-based leaf of this publication. Check bounds before narrowing. For a publication starting at firstAdmission, absolute selectors satisfy `1 ≤ index < firstAdmission`. Local indices satisfy `0 ≤ index < currentLeaf` and resolve to `firstAdmission + index` with checked arithmetic. Resolve and retain both selector and actual admission. Never predict absolute numbers for provisional effects. Update the lane shape check and effect transport together. This is the sole BIND shape exception. It enters the existing ordered action commitment and retained effect. For every other BIND that word stays zero. A subsequent publication may withdraw that issuance. Check current support at use. There is no automatic subscription, attribution or ongoing veto.
- All other mode or credit bytes are invalid. The minimal example uses both `00`. A person can select someone else's review under that law. Claiming authorship requires separate evidence.

**Family.** Subject is the installed anchor Type and role the installed member Type. Both must exist even at first mask. BIND targets an earlier Record of the exact `Family` definition in [vectors.json](../../Reviews/2026-12-31-types-spec/vectors.json). Its D is normative. Concept `efs.family.1`, root fields 1 anchor TypeRef, 2 member TypeRef, 3 predecessors Set of zero or more TypeRefs, 4 retired Bool. Lineage and meaning equal the printed field name, empty quantities, Program 00. Check both coordinate equalities. Reject member in its own predecessor set. Predecessors describe the claimant's account of derivation. No requirement of global agreement, acyclicity across claimants or automatic inclusion. Retired marks an included historical edition. Mask or release ends only that principal's active claim. A BIND by another principal requires a separate binding. A catalogue adding a lookalike can enlarge search under its own claims. It cannot grant operation compatibility.

| Effect | Allowed prior state | Result after all checks |
| --- | --- | --- |
| BIND with target | any | BOUND, store and select the new Record, including same-target rebind only where the transition permits it. A continuity rebind normally cannot parent itself |
| UNBIND without target | any | MASKED, retain last stored word and kind or zero on first mask, select nothing |
| RELEASE without target | BOUND or MASKED | RELEASED, retain last stored word and kind, select nothing |

Every admitted effect in this table increments the binding revision exactly once from initial zero. Link the preceding admission. Check expected revision against the provisional prefix. Revision zero is allowed only for UNSET. Guard hashes use the actual stored word, even when selection is null. A refusal rolls back to the starting state of **this** transaction.

**Switching laws.** Keep document identity in a dedicated subject Record with a distinct document ID, even for two copies starting with identical text. In one guarded publication by the principal RELEASE the old bound position, then BIND the same exact starting target under a new law at an unused position for the same subject. Both must allow the move, including new-law initialization. Require those two statement effects alone, adjacent and in that order for this handoff convention. The adopting application explicitly pins the publication, old binding and revision, new law and position, principal, subject and both resulting admissions. Check both preconditions, the same target, execution evidence and terminal heads there. Follow only the adopted position thereafter, including when it is released. An old writer can still use the old law, with no effect on the new choice. If the old value cannot initialize the new law, expose a separate conversion and adoption. There is no global redirect or silent transfer of approval.

#### Kernel sequence and execution evidence

Use one internal admission sequence. Pass actual authenticated actions and their full effects to the checks. The only specialization allowed here is skipping the checked-position interpreter when **no actual effect** uses either reserved purpose. An index filter, guessed action mask or inspection of final heads cannot justify skipping a check.

1. **Preflight.** Require idle and perform the historical retry check below before fresh validation. Validate lane, authority, witnesses, guard, action shapes, deadline, nonce, Realm and nonzero execution and acceptance expectations. Use the existing action and ReadSet encodings, with the C1 credit exception above. Include one guard of the initial head per touched protected binding in the position-major ReadSet for the acting principal, including the empty snapshot for first use. Additional read guards may coexist. Guard the actual retained word. Enforce the signed index obligation and read set fields against the active profile. The native execution commitment includes the mandatory index obligations. Reject unbound legacy input, including raw calls with zero expectations. Require atomic capacity. Precharge or conservatively bound all state, work and return paths. Plan over the staged prefix for dependencies. Never apply a local cap by shortening the data.
2. **Walk every leaf in order.** Resolve PUBLISH by exact Type and body hash, even for an existing value. REUSE names that Record in `bodyHashOrRecordId` with empty input body, loads the exact existing body, requires matching Action Type and executes the same checks anew. Run T2 validation, all target checks and the applicable program before admitting the leaf. Append a separate issuance even for identical bytes. WITHDRAW names an earlier active issuance of this Principal by admission in `target`. Keep its baseline absolute encoding and require `0 < target < currentAdmission`. This permits a raw withdrawal of a successfully resolved earlier leaf in the same publication. Planners refuse to predict a future absolute issuance number. Exercise REUSE → BIND with local leaf zero → WITHDRAW of that issuance. Mode 01 keeps the choice. Mode 02 reverts the whole publication. It changes support once, with no deletion or selection rewrite. CREATE retains the baseline subject semantics. For every binding effect resolve the coordinate from actual words, run C1 or family rules where required, then apply. Record the ordered effect with the actual old and new state. Only already checked leaves enter the provisional prefix. A later failure reverts it.
3. **Finish.** Check every pending terminal credit and all configured application finals against the entire ordered vector and terminal staged state. In particular a file may have two roots in one publication and a content Record may serve two subjects. Determine the terminal HEAD from the binding effects for that exact subject. Do not guess from the first or last root. Fold G1 exactly once. Seal receipts, ordinals, indexes, publication and nonce in one reverting unit. Reject all reentry into mutation or activation while in flight. Ordinary external reads must refuse a mixed snapshot.
4. **All lanes.** Test native, signed and contract-originated paths with applicable authority, positive controls and raw calldata. Any supported forwarding layer must converge here. Leave import, staging, bridges, bulk loaders and alternative stores unable to create accepted rows until they obey the same requirements. A destination accepting an imported value runs its own checks. Copying a historical receipt cannot confer local admission. Replay rebuilds derived state only, with no new authority effects, issuance, program calls or payments.
5. **Failure.** Expose `TypeFailure(uint8 code,uint256 leaf,bytes32 object,bytes path,uint256 offset)`. Codes 1 malformed, 2 invalid, 3 unsupported, 4 missing, 5 limit, 6 expectation conflict, 7 rule rejection, 8 execution failure, 9 terminal obligation. Use zero-based effect and byte offsets, uint256 max for inapplicable, zero word for unknown object, empty bytes for no available path. Reserve diagnostic work or omit path on capacity failure. Keep existing authority and ledger shape errors. A failed transaction with no diagnostic does not establish rule rejection.

#### Developer code

Start with two execution modes. Use a canonical, authority-free runtime factory for static rules. Its only constructor operation returns the exact artifact as runtime, with zero value and empty initial storage. Bind the single instance per Rule in the immutable registry, compare returned bytes and current code hash on every use. Ignore external deployments. No caller chooses binding or initialization values. Stateful rules require a precommitted genesis binding for that exact Rule with initialized instance, effective dependency configuration and authenticated initialization evidence. Bind the instance to this ledger and coordinator. It must restrict its state transitions to the authenticated coordinator. Refuse an unprovisioned stateful Rule. A new static rule remains installable after surrender. This first build intentionally limits permissionless extension to new shapes, C1 checks and static validation. It cannot authorize arbitrary new external effects after surrender.

Use zero-value STATICCALL for mode 01 and ordinary zero-value CALL for mode 02 exactly once per PUBLISH or REUSE after structural validation and before applying that leaf. No delegate access to ledger storage. No program on ordinary reads. The static profile is read-only, **not** a purity certificate. External state, caller, block and even gas can matter. The dependencies string is a declaration only. Require the binding to record a local-environment dependency for all EVM code. Never infer cross-chain behavior, complete read sets or code equivalence from it. For applications requiring known fixed dependencies, the acceptance policy must additionally pin and verify those bindings or decline that stronger claim.

Use the following Solidity ABI in the comparison. Encode the selector for `accept(bytes)` and a single bytes argument containing `abi.encode` of the listed **separate** values in order, with no surrounding struct. The raw constant-true fixture ignores calldata.

```text
bytes32 origin, bytes32 execution, bytes32 principal, address submitter,
uint256 publication, uint256 admission, uint256 leaf, uint8 actionKind,
bytes32 typeId, bytes32 recordId, bytes body, bytes32 ruleId, bytes parameters,
bytes32 plan, bytes32 priorEffects, address ledger
```

Origin is realmOrigin. Submitter is the actual lane caller. Principal and proof of control come from the kernel. Keep relayer identity separate from principal identity. Plan is K of `abi.encode(actions)` including body commitments. Start priorEffects at H("efs/t2/prefix",empty). Extend on each accepted provisional leaf with `K(abi.encode(previous, admission, action, record, position, previousHead, resultingHead))` using uint256 admission, baseline Action tuple and bytes32 for the other values. Record is the issued, reused, withdrawn or BIND target Record as applicable, zero for non-Record effects. Position and baseline head snapshot hashes use zero outside binding effects. This digest identifies order, it cannot replace retaining and checking the actual vector.

Expose `priorRecord(bytes32 id) returns (bytes32 typeId, bytes memory body)` to the active executor for verified earlier accepted dependencies including the provisional prefix. Missing or out-of-budget access reverts. Provision bounded execution using the activation's fixed stipend by mode, the ledger's independent reserve for later effects, G1, terminal checks and failure, and sufficient outer gas to forward the whole stipend. Copy at most one result word. Only success with exactly 32 bytes encoding uint256 one accepts. Exact zero rejects. All other outputs, missing code, revert and exhaustion fail execution. Keep no arbitrary returned payload. A Rule intended to consume a right must do so in the transactional call and roll back with subsequent failure. Reuse checks it again. No native payment or cancel callback. Test the stateful path with a one-use counter, a subsequent rejected leaf and an independent retry.

#### Activations, surrender and cold reconstruction

Make the following local profile explicit so two implementations can plan the same call. All scalar hashes here are bytes32. Use `H(label,abi.encode(...))` over the ordered values below. Use uint256 for revisions and budgets. Full raw manifests, activation rows and their preimages must remain addressable. Fixed entries are in the printed order. Collections are sorted by unsigned key, rejecting repeats. No JSON serialization enters a commitment.

```text
unit       = (address instance, bytes32 runtimeHash, bytes32 configHash)
configHash = K(exact retained configuration bytes)
limits     = uint256[] in the order below
bindings   = (bytes32 rule, unit executor, bytes32 initialStateHash)[]    // genesis mode 02
index      = H("efs/t2/index", abi.encode(MapID, K(ASCII("G1")), generation, store))
acceptance = H("efs/t2/accept", abi.encode(interpreter, registry, factory, dispatcher,
             finalChecker, bindings, limits))
execution  = H("efs/t2/exec", abi.encode(origin, ledger, revision, kernel, ingress,
             authority, acceptance, index, folder, obligations))
review     = H("efs/t2/change", abi.encode(origin, oldRevision, oldExecution,
             proposedRevision, proposedExecution))
```

Here generation is uint256, ledger is address, MapID and obligations are bytes32. Named components are unit tuples, including store and folder (the G1 writer). A combined component can repeat a unit. Obligations is K of the complete retained Realm index and application obligations manifest including the prior lane's mandatory obligations. Signed indexObligations in this profile is `H("efs/t2/required",abi.encode(index,obligations))`. The configuration bytes of each component include its complete dispatch and code dependencies, exact setup and implementation pointers as applicable. Require exact, inspectable, immutable binding preimages and an allowlisted review for the complete proposed set. Reject unverifiable or mutable indirection for core components. Application state changes are separate from implementation changes. Static instances are append-only registration facts under the pinned factory. Their creation cannot change a preexisting Type or require reapproving unrelated plans. Require the actual binding at execution. Retain the registration frontier and exact bindings used by each publication.

| Limits in order | Local comparison profile, each value per transaction unless stated |
| --- | --- |
| Definition bytes, Rule bytes, statement bytes, body bytes per value | 4096, 4096, 4096, 4096 |
| Node depth including root, total decoded node visits, total occurrences, effects | 16, 4096, 256, 16 |
| Mandatory extra fields per Type, read slice entries, byte slice per call | 8, 64, 4096 |
| Static stipend, transactional stipend, maximum replay parser steps per advance | 150000, 300000, 4096 |

These are builder test inputs. They do not promise every combination fits a block or a fee quote. Charge one logical walk of D per installation and per PUBLISH or REUSE, visiting every Node and each Field, Arm and Alt exactly once. Charge one value walk per PUBLISH or REUSE over the selected nodes, including every element. Count each emitted occurrence once per such leaf, duplicates included. Charge one D and value walk per distinct inspected Record within each statement effect, including any old target that must be compared. Count their emitted occurrences on the same basis. Count a statement table row, parent path or preservation ID once per declaration check. Root depth starts at one. A List of 2050 Bool is not charged twice because a particular implementation rereads it. Separately quote and meter all actual repeated work for gas and storage. Use the lower of these budgets and the active chain, authority, storage and kernel reserve limits, all pinned in configuration. Retain checked 256-bit local counters or refuse on overflow. Use raw U bytes for semantic IDs. Bound each parser step, including an individual U scan, scalar read, path operation or hash, by the operand limits. Larger installations use a different execution profile. No eight-reference assumption in parsing, quoting, storage, path cursors, fold or rebuild.

**Change control.** At genesis seal immutable purpose reservations, G1 map, rule factory contract and controller policy. Require a fresh approval under the existing Realm authority of exactly review, revision increasing by one. Check the installed predecessor against it at execution, including retained-index changes, same-code relocations and surrender. Reject a missing mandatory dispatcher, changed reserved grammar, unreviewed configuration or removed support for installed laws. Use exact retained opaque byte strings for configuration, genesis initialization state and the obligations manifest. Hash those exact bytes once with K. No local reconstruction from unordered maps. In this comparison reserve the entire kernel config for the exact ASCII string `upgrades enabled` or `upgrades disabled`. Pin remaining kernel setup, accepted chain, layout and capabilities in the retained obligations manifest. Seal the library of recognized configuration preimages and require the actual components to match. Pin each program binding at its exact registration ordinal. Require controller verification of the new set against the approved manifest and the old obligations, immutable registry continuity and G1 parity at the actual frontier. Retention requires the same generation and exact store with complete coverage. Rebuilding requires a new generation and separate store caught up to the very same cut. Require previous and proposed obligation preimages in both cases. Immutable language tables and all installed law rows survive across compatible revisions. Qualify a new interpreter by reviewed conformance to those exact tables. There is no automatic proof that an arbitrary new implementation computes the same function. Activate atomically at idle. A stale approval fails even when a prepared build can be reused under new review. Record surrender as its own final approved revision with upgrades permanently disabled in controller state and kernel configuration. Registration and separately sponsored work continue.

**What must survive.** Retain the authenticated origin and branch, baseline checkpoint and finality basis, ordered registration and activation history with exact revision, approvals, execution set and effective boundary (including multiple changes between admissions), all unit code, configuration and dependency evidence, resource and environment basis, and complete ordered publication evidence. Preserve authenticated actors, guards, law and body bytes, targets and positions, old and new heads, authority and issuance links, call inputs and exact outcomes, terminal result, and index and coverage frontiers. Persist canonical facts or reconstructible pointers in state. Retain external state witnesses and block, transaction and execution inputs separately for independent program replay. A program receipt under trusted enforcement is weaker than independent reproduction. An RPC alone supplies neither long-term availability nor finality.

Replay from origin at idle boundaries with the original active set, accounting for activation changes even between two identical calls. For pure bytes reproduce the native IDs and ordered graph. For each historical protection claim verify rule availability before that effect, dispatch and execution in that era and the whole required suffix for terminal promises. For continuous protection require a gapless interval from reservation through the requested cut. Remove the middle dispatcher evidence from A → B → A with the same validator and last value. Keep the value and observed selection. Withhold continuous protection. Restore evidence of a missed required check and report a failed guarantee, even if the terminal head happens to be correct. Withhold execution claims on missing context. A later copy or matching result cannot repair the original proof.

#### What both lanes commit to

Replace [the old per-action acceptance fold](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerIngress.sol#L340-L368) for T2. Keep its work quote function with T2 metering. `acceptance` above commits to a deployment. `profile` below commits to this ordered plan on that deployment. `expectedProfile` at Type registration is the G1 ProfileID only.

```text
required = H("efs/t2/required", abi.encode(index, obligations))
term     = K(abi.encode(profileID, ruleID, executor, stipend, policyRow,
                         policy, roleRow, expectedType, statement))
profile  = H("efs/t2/plan", abi.encode(execution, acceptance, required, plan, terms))
```

All hashes, Type and law IDs are bytes32. `executor` and `policy` are unit tuples. `stipend`, `policyRow` and `roleRow` are uint256. `plan = K(abi.encode(actions))`. `terms` is bytes32[] containing exactly one term per action in order with duplicates. Every unassigned field is zero, including each component of an absent unit.

- PUBLISH and REUSE set the installed G1 ProfileID and any Rule key, verified executor and mode stipend. Include any applicable additional application policy row and unit. C1 statement effects, including mask and release, set statement to the law key. Family statement effects set it to the Family Type key. For open BIND include the current role expectation row and Type, if present. Other actions still have a term.
- In the comparison application policy and open role tables are pinned by the registry configuration. An optional application policy is an additional static check after the Type program with the same context and static stipend. For Program 00 supply a zero rule word and empty parameters to this check. It cannot replace or weaken it. Require its full unit, row and configuration at the cut. Unsupported bindings refuse. Any table change requires reviewed activation. Also recompute the terms during admission and compare to the reviewed values. A changed row invalidates a plan even if execution accidentally stayed equal. No sponsor, fee estimate, registration counter or unrelated dictionary growth enters the terms.
- Expose `acceptanceProfileOf(address ledger, Action[] actions)` returning profile and `indexObligationsOf(address ledger)` returning required at that state. Expose a companion quote view `quoteTyped(address ledger,bytes32 principal,Action[] actions,bytes[] bodies,bytes guard)` returning execution, acceptance, required, plan, terms, profile and the separate metering tuple `(uint256 prefixFloor,uint256 finalReserve,uint256 freshSlots,uint256 rewrites)`. These are work estimates. Recompute actual checks with authenticated inputs and preserve applied terms in the receipt. No stateful effects in the quote.
- Require `Native.expectedExecutionSet = Intent.executionSet = execution` and `Native.expectedAcceptanceProfile = Intent.acceptanceProfile = profile` on their respective lanes. Require `Intent.indexObligations = required` and `Intent.readSetHash = K(guard)`. Preserve the [baseline native and signed retry digest definitions](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerIngress.sol#L862-L919) over these exact fields. Use the Realm's configured domain separator for signature verification, retaining it and the envelope. The [lane vectors](../../Reviews/2026-12-31-types-spec/lanes.json) exercise the ABI with a synthetic domain and empty witness. They are unexecutable examples for comparing bytes.
- Preserve [retry order](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerCore.sol#L216-L241). Inside the idle lock, compare the historical principal, nonce and retry digest **before** applying any new time, execution, profile, witness or target tests. An occupied nonce with identical digest returns the AlreadyAdmitted diagnostic and original publication. A different digest or incorrect next nonce refuses. Only a fresh attempt proceeds to preflight. No replayed effects.

### Graph and indexes

**G1 is the mandatory contract recipe.** Begin with one key and a chosen Realm. The caller needs no app, Type, principal roster or edge catalogue to find direct associations. A query over selected catalogues, an interpretation of those associations and a claim about authority are separate operations. All postings and their metadata are public.

This implements the [July and August indexing requirements and December 13 discovery ruling](owner-rulings.md). The following allocation of *additional* equality lists is the engineering proposal for pending D-D. It preserves the mandatory floor. The Type layer does not remove application obligations such as file lookup by content digest or exact Topic listings across all principals.

#### Creator declarations and fees

01 denotes a single hex byte. Type and profile keys are 32 bytes.

```text
ScalarProfile = 01 || TypeID || U(count) || (U(fieldID) || 01) * count
ProfileID     = H("efs.graph.profile.1", ScalarProfile)
GenesisMap    = 01 || U(count) || B(ScalarProfile) * count
MapID         = H("efs.graph.map.1", GenesisMap)
```

For example, equality on fields 1 and 128 gives `01 || TypeID || 02 01 01 80 01 01`. Reverse field order and nonminimal U are invalid. The empty map is `01 00`.

Require exact consumption, positive field IDs strictly increasing numerically, mode 01 (equality) and one occurrence of each Type in the map, strictly increasing by unsigned raw Type key. A zero-field profile is the implicit baseline for each Type and forbidden as an explicit map entry. Each declared field must be directly in the root Struct, of type Bool, UInt, Int, Bytes, Fixed, Text, Enum or ID32, optionally wrapped once in Optional. Compare its exact canonical present value bytes without any outer presence tag. Include intrinsic lengths. Absence emits nothing. Present empty and present zero have postings. Reject containers, references, unknown fields and modes. No language normalization, inferred conversions, ranges or compound indexes. Those require another recipe.

Before genesis, combine every accepted creator proposal per Type by set union of (fieldID, mode). Collapse exact duplicates. Reject the combination on a conflict, unsupported operation or excess work. Sort and encode one combined profile per Type. Retain original proposals and the decision separately for attribution. Stage exact D and dependency bytes for validation before sealing the map. Staging has no registration or admission effect. Installation follows genesis. At genesis retain the map preimage and populate an immutable Type lookup. Check every entry against its exact retained declaration and the Realm's registration and write bounds before sealing the map. The creator can supply a profile with the law and cite both IDs. The Realm selects a mandatory profile **only** by this map. Installation reads that entry or derives baseline, records its ID and exposes its preimage. The required expectedProfile must match. No installer chooses for anyone else. Reinstallation, activation and surrender cannot change that choice. A signature binds the index obligations including the map and recipe. The installer pays for registration, the transaction payer for the complete required fold. A writer cannot skip it.

**Tradeoff for a new Type after genesis.** Creators can declare and fund supported extra equality lists, including after surrender. They cannot compel future writers to pay for them on this Realm. A creator requiring synchronous extra fields from first use needs a Realm that precommitted that profile. This deliberately narrows [X3](type-versions-and-families.md#7-lists-chosen-by-a-types-creator). Anyone can cite a profile. Credit for proposing it needs separately authenticated publication evidence.

`sponsor(ScalarProfile)` checks installation, identical syntax and field rules and local support, retains bytes under ProfileID and appends once to the Type's profile directory. Reject zero fields and conflicting preimages. Return the existing entry on an exact repeat including the mandatory profile. On Type installation append directory entry zero for its mandatory profile, including a zero-field baseline. Installation repeats append nothing. Keep the profile directory on its own authenticated global sequence with per-Type counts and retained rows. Additional sponsors advance neither the Rule, Type and Statement registration frontier nor writer terms. Track progress under the immutable sponsored recipe independently of the live generation. A new Type registered without a new admission still advances the registry frontier and adds its directory entry. Only the fixed G1 builder advances a sponsored list. Anyone pays per advance. There is no hook, traversal of sponsored profiles or surcharge in ordinary publication. Sponsorship grants no write privilege, admission dependency or promise of freshness.

#### On-chain representation and updates

Keep directly addressable dictionaries of registrations, values, principals, binding ordinals, heads, ordered publications and admissions. New Rule, Type and Statement registrations append to a paged registration log even without a publication. Preserve their exact preimages, registration order and effective boundaries relative to admissions. A registration is never a value issuance. Append the registration ordinal once per distinct named dependency to definitionBacklinks(kind, key). Index Type references from D and C1, resolving SELF to the containing Type, and Rule references from Program. Expand from the law to recover field and alternative positions. Store profile registrations separately in their directory.

Each generation keeps separate append-only arrays by the following names and arguments (Solidity nested mappings to count and zero-based entry slots). Use raw canonical U bytes to key field IDs. Check all arithmetic. Admission and dictionary ordinals are local to the Realm. Entries are pointers into retained facts. The contract must provide bounded reads of those facts, including law and body byte ranges. No reliance on emitted logs or a third-party index.

| When | Array keys | Value appended |
|---|---|---|
| Every admitted effect | principal | admission |
| PUBLISH, including existing values, and REUSE | issuance by principal, by Type, by Record | issuance admission in each |
| First admission of a Record | exact(Type) | first admission |
| Same, for every distinct target | incoming(kind, key) | first admission |
| Same, each present mandatory equality field | scalar(ProfileID, fieldID, K(valueBytes)) | first admission |
| First statement per binding, including a first mask | position, subject word, role word, scope(principal, purpose, subject), place(purpose, subject) | immutable binding ordinal in each |
| Every statement effect, including mask and release | history(binding) | admission |
| Every BIND, including unchanged target | selected(kind, key) | admission |

Keep namespaces separate. Incoming uses 01 Record and 02 Type. Selected uses ledger target kinds 01 Record, 02 Subject and 03 Address (the baseline padded address). ID32 alone emits no occurrence. Use the exact coordinate, including law identity wherever required. Scope and place deliberately aggregate laws. Never prune an ordinal or skip an open role word of zero. The first-statement arrays include every purpose, so the place for a Topic exposes everyone's exact tags without ancestor or authority inference. A target in several fields of the same Record adds one incoming candidate for that kind and key. On each emitted occurrence compare that list's last admission with this first admission. Append only if different. Ordered processing makes this constant work per occurrence with no per-Record scratch set. Check **every** occurrence even if the append is suppressed. Reopen the actual field on scalar matches.

Maintain active counts on issuance lists. Save the exact issuance-to-withdrawal link and decrement each corresponding count once on a successful withdrawal. Reissuing uses a fresh admission. For statement arrays of bindings maintain BOUND counts by the difference of the old and new BOUND indicators. For selected lists remove the previous BOUND contribution and add the new one, including same-target net zero. A live count here measures raw state. It cannot answer whether a selection passes a policy or retains active credit. Immutable inventories and incoming candidates survive withdrawals and changes of selection.

Fold effects in admission order in the same transaction as acceptance. Earlier leaves are visible to later checks under the execution rules. Expose complete external reads only at idle publication boundaries. A gap, missing mandatory recipe, work overflow, unavailable dependency or failed final check reverts the publication and all derived writes together. Do not fall back to the common prefix of a law.

#### Read contract

Expose `head(list)` returning count, last pointer if present, live count where defined and coverage. `slice(list, offset, limit, direction)` returns pointers at traversal ranks `[offset, min(count,offset+limit))`, the next rank, head and coverage. Require a positive supported limit, checked arithmetic and offset at most count. Rank zero is the earliest append, or the latest under explicit reverse traversal. Recompute each posting's key and verify order and membership against resolved facts. A list count counts pointers, never expanded occurrences. All filters charge work on examined entries even when the result page is empty.

For a bare key walk these streams in order, preserving row class and source. For internal replay and audit use ascending append order. Public lists and graphPage default to newest first within each stream, ordering current statements by their latest admission. Reverse the candidate sequence for that presentation, never the occurrence order within a Record. Raw scope walks for coverage retain ascending binding ordinals.

1. Resolve the key in this order. For a Rule emit registration and definition backlinks. For a Type emit registration, profile directory, exact inventory and definition backlinks. For a Profile emit its declaration. For a statement law emit its registration. For a Record emit its header, outgoing occurrences in wire order and issuances. Resolve a ledger Subject even without bindings from its CREATE admission. Recompute `H("efs/subject/1", principal || salt)` from the retained principal and exact nonzero 32-byte salt. Require a matching subject cell. For a position emit bindings. For a principal emit effects. Use append order within each class for the replay control and newest first for public lists.
2. Walk incoming lists in target-kind code order, then first admission, then original occurrence order. Reopen the exact source Type and full verified body. Emit each matching occurrence with its path, variant, role and ordinal under the wire extractor. Filter by source Type or path **after** extraction. Preserve nine identical targets as nine occurrences. Bytes that merely resemble a key contribute none.
3. Expand subject and role lists through binding history. Merge with selected lists for every supported target kind. For historical mentions use admission order, one row per admission with the union of matching locations. A mask or release can match by coordinate alone. For current mentions use only the latest effect per binding, joined to the head, then match the coordinate and any BOUND target. Preserve MASKED and RELEASED evidence distinctly. A selected-only query requires BOUND. For a kind-specific query keep typed target matches of that kind and label equal coordinate words as raw unless the law establishes their meaning.

A simple bounded implementation of step 3 walks subject histories first, role histories excluding equal subjects second, then matching selections excluding either coordinate match. Sort the resulting rows by admission for a materialized result. For streaming admission order use an ordered merge of the individual histories and selected lists, retaining a frontier per input. Do not certify the first row until every possible earlier input has been covered. A reader can also scan admissions in sequence for a bounded-memory ordered control.

Verify the ordinal's principal and coordinate, recompute position and binding, and join to that principal's exact head. From complete history require revision equal to history count, admission equal to last, previous admission equal to predecessor where present, and state and target exactly as folded. A missing head row is unresolved. An identical target at an earlier revision fails. Keep raw evidence when interpretation fails. A complete raw graph covers direct declared occurrences and the specified coordinates. It confers no transitive membership, endorsement, visibility ranking or protection history.

#### Coverage and replay

Bind coverage to origin, branch and block hash H, ledger, generation, execution set, G1, MapID, exact list recipe and arguments, registration frontier, first and last fully processed admission and publication, phase and any gap. Compare frontiers to the **ledger** at H. Return COMPLETE for a supported list with a contiguous fold from origin through H at an idle boundary, including the empty genesis case. Return BEHIND for a known shorter prefix, UNSUPPORTED for a known unavailable recipe and UNKNOWN on gaps, partial effects or uncertain evidence. A complete family frontier alone cannot establish coverage of a particular field. Distinguish installed-empty from NO_INSTALL. Only an authoritative append-only registry miss at H with install-before-write guaranteed from genesis, or equivalent verified replay, proves zero exact local inventory for a never-installed Type.

An exhaustive answer further requires every requested source, all contiguous slices through the fixed counts, all necessary expansions and requested qualification evidence. A missing candidate can hide every occurrence in a Record. Rereading survivors cannot establish completeness. Accept a covered index under an explicit authenticated state and implementation trust basis or independently replay from verified origin evidence. A provider returning consistent counts alone supplies no authentication. Preserve positive evidence and report unresolved work separately. Never infer absence from incomplete coverage.

For expansion expose a bounded decoder over retained ledger bytes with the same inner state as the builder below. The caller must retain its own continuation or reproduce it from verified inputs. A supplied offset or decoder state cannot establish progress. Restart with the identical source, recipe and checkpoint when continuation evidence is lost.

For both replacement and sponsored builds, expose permissionless `advance(build, expectedCursor, budget)` over the canonical ledger. Accept no caller-provided effects or progress. A stale cursor or insufficient budget for the next step changes nothing. A cursor incorporates its build, generation and sealed frontier. Process all registrations and effects in original order, using retained laws and original activation data. Reconstruct prior state from the prefix. Never apply today's rules to historical inputs. Check continuity, publication boundaries, references and pointer consistency. Record the first unresolved item on a gap. A sponsored build walks **every** effect including reuse, withdrawal, masks and releases. It appends equality entries only on first admissions of its Type. Its equality lists describe immutable inventory. Join issuance or head state independently at H or replay through the same boundary.

Persist the next registration/publication, admission and fold phase. Split first-Record work into issuance, inventory, occurrence walk, then scalar fields. Within the walk persist declaration and body offsets, decoder stack with selected alternatives and remaining element counts, path, next occurrence ordinal and pending posting step. Commit a posting and its cursor movement atomically. Do the same for each dictionary or counter mutation. No repeated issuance append after resuming the ninth element. Use metered parser steps even for vectors that emit zero references. A step must fit the declared replay quantum, including stack access and one scalar hash. Bound indivisible operands at local admission or refuse unsupported work. Require the same feasibility for any sponsored build. Never expose partial publication mutations as complete. Suspend only affected reads on the partial build during unfinished publication work. Continue serving live G1 and unrelated sponsored lists. Advance the sealed frontier only after its final effect and publication checks.

New publications continue on the complete live generation. Builders chase the moving frontier at their own cost. To replace it, replay into isolated stores, retain the same registry and mandatory obligations and require the accepted G1 implementation. Only the pinned fold may mutate postings or advance coverage. At activation compare both sealed frontiers to the current ledger in one idle transaction, require gapless coverage of every required recipe, and switch atomically. If a concurrent write intervened, catch up and retry. Keep the old serving path until success. A failed build cannot strand current writes. Sponsored builds remain separately addressable across the switch. A contract reading such a build at the current state must require COMPLETE there or decline the result.

#### Meter and prove the design

Quote separately for registration, publication and each build call. Count bytes read and hashed, parser steps and maximum stack depth, dependency checks and occurrences including duplicates, distinct candidate appends, scalar probes and hits, first statements, transitions, posting probes, appends, counter updates and cursor stores. Split fresh storage from rewrites and execution from state cost. Include admission, publication and activation overhead in full-path estimates. Simulate state changes in effect order or reserve conservative maxima. Reject missing costs or excess work before committing.

Require these comparisons against an independent origin fold.

- Admit creator proposals P and Q in both orders, with one overlapping field. Obtain one mandatory union and one posting per present field. Reject an unsupported union. After surrender install an unrelated Type, reject Q under the other Type, sponsor an equivalent declaration keyed to the new Type, stop mid-list, resume from another payer during new writes and verify catch-up without changed publication obligations.
- Pause inside nine equal references, change budgets and resume. Drop an entire candidate, substitute a genuine stale head after restore, swap two principals' ordinals, remove a source and withhold a registration page. Detect each discrepancy. Compare the [discovery controls](../../Reviews/2026-12-31-type-discovery-and-relationships/ledger.md) by occurrence, historical mention, raw state and qualified result.
- Compare every list, count and resolved row before replacement. Race activation with one more admission, refuse takeover, catch up and retry. Repeat across an activation change and return. Loss of middle enforcement evidence must withhold continuity even when the final graph is unchanged.

### SDK and developer workflows

**A developer can search every Note edition they trust and still accept only Note/2 for a write.** Ship three public entry points. Extend `@efs/sdk/records` for pinned ledger evidence. Add `@efs/sdk/types` for offline codecs, checked projections, catalogue queries and typed planning. Keep submission and recovery in `@efs/sdk/actions`. Consumers must build from the packed package in Node and a browser without internal imports, a signer for reads or an EFS-operated directory.

#### Author once, use independently

Offer optional generation of TypeScript and Solidity from the same verified canonical definition and its exact dependencies. Ship those bytes, keys, wire version, examples with expected outcomes, generated source and compiler version together. Emit a typed input, decoder, encoder, ordered occurrence iterator and exact key constants. Solidity consumers use small internal libraries over the versioned ledger Views interfaces. Provide a bounded header probe for unknown Types and an exact decoder for supported ones. Contracts depending on a selection must verify the full coordinate, head and qualifying target at use.

```ts
// Generated Note/2 example. The property names are local aliases.
import { Note2 } from "./generated/notes.js"
const draft = Note2.encode({ text: "Chicago", category: { present: false } })
if (draft.ok) {
  const { typeId, body, id } = draft.value
  const check = Note2.decode({ typeId, body, id })
}
```

Use [the typed input and planner examples](../../Reviews/2026-12-31-types-spec/author.ts) as the public shape for T2 declarations and reserved-purpose edits. The generic input is a Map from field IDs to values. Interpret strings and discriminants under the selected node, validate the kind and width of every key before use, and sort unordered declaration alternatives while rejecting duplicates. Require exact supplied order for List. A generated alias must produce the identical body.

In `@efs/sdk/types`, `compileType(declaration)` and `loadType(canonicalBytes)` return `Result<Codec>`. The former resolves exact keys and canonicalizes declarations. The latter verifies the bytes as given. Every generated codec exposes `typeId`, `definition`, `encode(input)`, `decode(record)` and `occurrences(decoded)`. The generic path uses positive bigint field IDs. Both paths use bigint for integers and numeric discriminants, boolean for flags, strings for strict UTF-8, copied Uint8Arrays for bytes, branded hex for keys, ordered arrays for List, canonically ordered distinct arrays for Set, tagged Choice and explicit Optional presence. Refuse unknown or missing properties, malformed strings, range errors and implicit defaults. Recompute both keys on decode. Pure structural success leaves dependency admission unchecked. Extract every occurrence in wire order even when targets repeat.

`Result<T>` is `{ok:true,value:T}` or `{ok:false,code,path,offset?,reason}`. Use T2 MALFORMED, INVALID, UNSUPPORTED, UNKNOWN and LIMIT. Identify wrong key, missing dependency, body or definition in the reason. Include exact input bytes by value or retrievable citation on reads. Unknown data stays inspectable and exportable. Reject editing until the consumer understands every obligation.

**Field continuity is explicit.** Preserve a field’s scoped lineage. Never recycle retired lineages. Integer IDs are local to a Struct. Compare lineage, meaning, quantity kind, unit, origin, representation, cardinality and presence at the full mapped paths in each source. On colliding local IDs assign a fresh number in the merge and retain both lineage mappings. Scope mappings through Choice arms. Test the same field number and text under different arms and lineages. An unmapped invoice line cannot satisfy a repair query. Show the author changes to mandatory fields, alternatives, defaults, reference requirements and permitted operations. An optional addition still changes the Type and the Record even when body bytes agree.

A read View is a detached, pinned mapping. Version one takes a finite table of exact source Type, field path, expected definition at that path and operation. For text search allow direct text extraction or an explicit declaration that this concept is absent. Verify the path and exact meaning and unit literals against each source. Require a separate checked mapping per branch. No conversion, transitive mapping, executable catalogue code or inferred write permission. Match a nonempty literal by contiguous UTF-8 bytes, case and normalization sensitive. Record the matching path and original citation. Distinguish undeclared, omitted, present empty, inactive choice and unmapped. The first four can give a known nonmatch. An absent mapping or unreadable value leaves a predicate gap. A View for search grants no authority to render active content, update or approve.

#### Read a named state

At [59327827](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/index.ts) the [lists](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/lists.ts#L306-L318) and [body reader](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/read.ts#L209) pin separately. Implement [#95](https://github.com/efs-project/sdk-v2/issues/95) sessions first, then [#94](https://github.com/efs-project/sdk-v2/issues/94) list overloads and the exact body read. Compose [#69](https://github.com/efs-project/sdk-v2/issues/69) for named issuance and withdrawal evidence. The following is the target public contract.

```ts
import { openReadSession, recordsOfType, readEvidence } from "@efs/sdk/records"

const opened = await openReadSession(efs, { blockHash })
if (opened.status === "OPEN") {
  const s = opened.session
  const page = await recordsOfType(s, Note2.typeId, { order: "newest", limit: 1 })
  const facts = page.status === "PRESENT" && page.rows.length > 0
    ? await readEvidence(s, { records: [{ id: page.rows[0]!.record }] })
    : undefined
  const b = s.basis
  const c = await s.header(b.blockNumber, { blockHash: b.blockHash })
  // Require c.ok && c.value?.matches === true even for ABSENT_PROVEN.
  // For a row require READ and a matching PRESENT record too.
}
```

Allow `"finalized"` at open, then pin the resulting hash. For every requested source preserve chain and branch, Realm origin, ledger, deployment, block number/hash H, execution set, admission high-water, index generation, recipe, endpoint evidence and trust/finality assumption. Check deployment and basis on every join. On failover require the same state. Check each competing profile on its own recipe and backfill frontier. Never repin to latest, even to resume. Close-check each participating session after its last read for each page, including empty answers. A missing or conflicting close invalidates that source's contribution until reverified. Record it as unresolved. A provider check alone cannot authenticate history.

Stage page results and offsets until the last close check. Revoke pending claims and all results depending on a failed source, including hits on other sources. If A is the sole membership witness and fails close, a verified Record on B can survive as raw evidence. It cannot support FOUND for that family. An independently verified claim on C can requalify it. Roll back affected offsets to the last committed prefix and retry under the pinned hashes. Invalidate earlier conclusions if later evidence contradicts their source.

Dispatch by verified format before decoding. The [legacy registry path](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/registry.ts#L167-L170) computes a different key. For T2, `readEvidence` must return copied D, Type, full body, Record, format and dependency status. Verify D → Type, body plus Type → Record, then extract under D. A legacy leading-reference array, even empty, cannot describe T2 coverage.

Add `recordsReferencing(s,{type,slot,target},opts)` only for its legacy slot recipe. Return UNKNOWN with reason UNSUPPORTED_PROFILE for that recipe on T2. Use incoming candidates plus verified T2 path filtering there. Preserve list statuses PRESENT, ABSENT_PROVEN and UNKNOWN. Require full exact body and definition verification for nested extraction. A prefix or an unchanged count cannot certify completeness. Check inventory first admissions against exact headers and PUBLISH rows, strict order, slice lengths, origin count and frontier. Separate installed-empty, proven never installed, unsupported, behind and unreadable. Use NO_INSTALL for zero local inventory only with an authenticated registry miss and immutable install-before-write from origin.

Expose `graphPage(s,{key,kind?,mode},{cursor,limit,budget,signal})` over G1 for a bare key. Use mode `history` or `current` for statements. Default to newest first in each public stream. For creation-only ledger Subjects include CREATE evidence even when no binding was ever made. Omit kind to examine every supported namespace. Return tagged definition, value, occurrence, issuance and statement evidence in G1 order with independent list frontiers, ranges, gaps and next cursor. Use the role stream to find candidate families for a member and qualify each exact claim. A missing reverse route leaves other families unresolved.

Add `scopePage(s,{principal,purpose,subject},{cursor,limit,signal})` returning basis, recipe, coverage, expected count, consumed range, unresolved offsets, rows and continuation. The Lens winners in `@efs/sdk/tags` via `positionsAt` cannot enumerate claims. Page scope entries from offset zero without skips, requiring strictly increasing binding ordinals. Join the ordinal dictionary and exact heads in bounded batches. Recompute position and binding including the applicable law, compare principal, purpose, subject, role, ordinal and key, verify state, revision, admission, previous admission, target kind and BOUND target. All other states select nothing. Return both stored and selected target. A mask or release can retain a nonzero stored word needed for the [guard hash](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/actions/guard.ts#L2-L7). Decline guarded planning without it. Preserve original open target kinds separately from value edges. An enumerated ordinal cannot be UNSET. Verify head freshness against the independent origin fold or the complete binding history's count, last admission, predecessor and resulting state. A stale revision pointing at identical bytes fails. Require an idle, contiguous origin-through-H recipe for index completeness. Preserve good heads if detail reads fail. Isolate failed batch items without changing H.

#### Discover a family and page the answer

```ts
type Source = {
  key: string
  requested: { chain: bigint, branch: string, origin: Hex, ledger: Hex, blockHash: Hex }
  opened: ReadSessionOpened
}
type Scope = { source: string, principal: PrincipalId }
type Editions =
  | { kind: "exact", type: TypeId }
  | { kind: "family", anchor: TypeId, claims: readonly Scope[] }
type Query = {
  sources: readonly Source[]
  inventory: readonly string[]
  editions: Editions
  where?: { kind: "contains", view: TextView, literal: string }
        | { kind: "references", target: RecordId | TypeId, targetKind: "record" | "type" }
}
type Coverage = "complete" | "partial" | "unknown" | "unrequested"
type Hit = {
  source: string, type: TypeId, record: RecordId, firstAdmission: bigint
  reasons: readonly Claim[], matchPaths: readonly FieldPath[]
  occurrences: readonly {ordinal:bigint, path:FieldPath, kind:1|2, target:Hex}[]
}
type SearchPage = {
  status: "FOUND" | "EMPTY" | "UNKNOWN"
  rows: readonly Hit[], provisional: readonly Hit[], claims: readonly Claim[]
  coverage: Record<"membership" | "inventory" | "predicate" | "selection" | "issuance", Coverage>
  bases: readonly SourceEvidence[], gaps: readonly Gap[]
  finished: boolean, next?: SearchCursor
  progress: "MORE" | "RETRY" | "LIMIT" | "EXHAUSTED"
}
declare function searchRecords(query: Query, opts: {
  limit: number, budget: number, cursor?: SearchCursor
}): Promise<SearchPage>
```

`searchRecords` lives in `@efs/sdk/types`. A source key is a query-local alias tied to one requested deployment and checkpoint. Preserve failed opens in the roster. Restart when resolving an unpinned source for the first time. Require distinct named sources and a nonempty ordered inventory list. Reject duplicate scopes, unknown aliases, empty family rosters, malformed keys, invalid cursors or bounds outside positive safe integers as MISUSE before sending requests. `limit` bounds output rows. `budget` limits work per call by charging one unit per examined scope entry, inventory entry and occurrence, including nonmatches. Apply additional transport and decoding bounds. Pause before excess work, recording the next step. A page may contain zero rows and still continue.

1. **Choose.** Resolve “Notes” in a user-selected directory or local manifest to candidate anchors and named claimants. Show source, language and exact Type. Use exact label matching first. Missing directories limit name discovery. An exact Type bypasses this step and all claims. A direct Record citation opens the named Record independently of catalogue changes.
2. **Enumerate.** For each claimant at its source walk the fixed family purpose and anchor Type scope, including every law and state. Check the exact membership law, member role and typed detail, including equality to both coordinates. Keep each claim's source, principal, coordinates, raw head, detail citation and qualification. Distinguish a proven mismatch from missing evidence. Include the union of qualifying current BOUND members, even retired editions. The first Type needs its own explicit claim. A mask or release removes only that claimant's contribution. No implicit ancestors, descendants or newest version. An optional historical search must instead walk every claim through H and report its effective range.
3. **Join.** Apply the resulting finite set to every explicitly requested inventory source. Read one stream per distinct Type there. Keep all inclusion reasons. Browse distinct Records keyed by source and Record ID. A second issuance changes support without adding a row. Equal text, shared labels or a matching key in a different Realm never collapse rows. Preserve verified opaque rows in browse. For reverse predicates expand candidate Records under the exact extractor or scan each complete inventory. Return one hit per Record with every matching path in occurrence order. The occurrence iterator may page inside one Record. Never present a partial path list as complete.
4. **Merge.** In inventory source order, take the largest next first admission across that source's eligible streams. Admissions are unique within the source. There is no cross-chain clock. Buffer every unread row or resume from consumed offsets. Streams [12,9], [11,6], [10,8] must yield [12,11], [10,9], [8,6]. If an unseen row could outrank the next one, stop the stable prefix. Keep independently verified witnesses separately as provisional. Retry the gap before promoting them.
5. **Continue.** Bind an opaque local cursor to the ordered query, exact source checkpoints, generations, recipes, laws, mappings, membership evidence and merge state. Keep phase, per-stream positions, lookahead, open Record, field path, variant, next occurrence ordinal and matches accumulated so far. Reopen evicted bodies by exact key and verify again. Missing inputs preserve delivered hits and retry point. Page size and budget can change. A refreshed H or mapping starts a new walk. Rebuild untrusted continuation state from origin.
6. **Report.** Give per-source, scope and Type ranges, unresolved input, reason and retry point alongside aggregate coverage. FOUND means at least one verified witness so far, including a provisional one. EMPTY requires exhaustion with every requested dimension complete. Otherwise return UNKNOWN without a witness. `finished` requires full exhaustion and no relevant gaps. Show “three matches, five unsearchable Records” when appropriate. A known member inventory alone cannot establish all versions.

Return MORE with a progress cursor, RETRY at the affected cut for transient evidence gaps, or LIMIT with unchanged item position and minimum additional capacity for an indivisible result. If the complete matches for a single Record exceed the response bound, require a higher bound or direct the caller to the occurrence iterator. Never truncate the hit. Return EXHAUSTED without a cursor when no work remains at this cut, including an unsupported mapping with partial coverage and `finished=false`. A changed mapping requires a new query. Test matches at global reference ordinals 1 and 3 with nonmatches in between and a changed page size.

#### Selection and support

Expose `readHeads(s,[{principal,position}])` and qualify targets separately. Keep UNSET, MASKED, RELEASED, BOUND and failed reads distinct. FIRST skips UNSET and RELEASED, stops at MASKED and selects BOUND before qualification. A mismatch stops without fallback. A missing earlier answer blocks the decision. ANY allows another independent qualifying witness with partial coverage. Return policy, ordered principals, evidence per row, decisive or blocking principal and YES, NO or UNKNOWN separately from coverage. Distinguish a failed qualification from no assertion.

Expose `readBindingEffect(s,{admission})` returning the actual BIND, UNBIND or RELEASE action, old and new head snapshots, principal and binding, publication, first admission, leaf, raw selector, resolved issuance where present, and terminal result with evidence status. Require PRESENT and verify against ordered effects. Resolve local selectors by the earlier-leaf rule. If the same principal issues the same Record twice and selects the first, withdrawal of that first issuance leaves the selection intact and its named support inactive. A missing selector or terminal result withholds the corresponding claim. For credit 02 verify the terminal obligation even for a subsequently replaced head.

For evidence of issuance by the same principal use `readEvidence(s,{records:[{id,admission,withdrawal}]})` with the named PUBLISH or REUSE and an optional withdrawal hint. Verify record, principal, publication, action order and acceptance evidence required by the question. Keep headAdmission and issuanceAdmission separate. Prefer the verified G1 withdrawal pointer. For sources without it use `findWithdrawal(s,admission,{hint,from,limit})` for the exact withdrawing action. Resume with returned `next` in the same session. A known withdrawn bit can settle current inactivity while withdrawal time remains UNKNOWN. Never substitute another issuance or infer authorship from first admission.

#### Edit, deliver and verify

Expose `planTypedPublication(s,writer,{effects})` beside the generated writers. Keep `planPublishRecords` as [PUBLISH](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/records/publish.ts#L184-L186). The new planner accepts one ordered atomic publication of explicit PUBLISH with full encoded Record, REUSE by key, WITHDRAW by issuance admission, BIND, UNBIND (mask) or RELEASE. Require destination law, coordinate, exact head precondition and expected revision on protected edits. Use the local leaf selector for credit from this publication. Never guess a future admission. Revision zero means proven UNSET only. Never use a wildcard expectation. Show destination version, source citation, diff, explicit defaults, lost information and predecessor. Refuse silent downgrades, stale revisions and automatic rebasing. Preserve offline drafts on conflict. Conversion makes a separate candidate requiring explicit adoption. Approval stays with the exact approved Record.

Return PLANNED with review, journal advisory and one action plan, REFUSED with effect ordinal, path and decoded refusal, TOO_LARGE with local budget or UNKNOWN with evidence gap. Check destination registration, activation, dependencies including earlier effects, transition requirements and exact call simulation. Use `planRegistration(s,writer,definition)` as a separate typed route outside ACTION. Reject a mismatch of writer and source deployment or branch. Thread the session into planning, compare fresh state to its reviewed inputs, and refuse changes in guards, commitments, authority, nonce or dependent effects. Do not let a latest-only planner silently replace the basis. Reconcile a registration against its distinct destination, transaction and ordinal before retry, independently of ledger publication nonces. Compare the immutable synchronous obligations for this Realm and Type to genesis policy. Replan with fresh review on execution or guard drift. Independently funded derived indexes leave writer costs and expectations unchanged. Report estimate basis, sender, calldata, fee assumptions, model coverage and spend bound. Reject a missing required quote. A failed optional estimate leaves that cost unknown. Never date a later estimate with the planning basis. Never split an atomic edit.

Preserve `createWriter`, `planPublication` and `reconcileAttempt` with the journal. Submit only after review and reconcile ambiguous submissions by plan ID before retry. Never automatically replan or resend. Verify receipt status, canonical inclusion, ordered effects, principal, actual cost and execution basis. Reopen exact bytes and resulting head at the receipt block. If later effects intervened, reconstruct state immediately after the publication and report the later head separately. Report finality, current eligibility and index visibility independently. Another Realm requires its own registration check, plan, receipts and replay even for identical keys.

## Open questions

Use the explicit build choices above for the comparison. Three later decisions stay with their existing owners.

- **D-D and permanent identity.** [Owner rulings](owner-rulings.md) keep automatic indexing and developer validation mandatory. G1 separates profiles from Type identity and fixes one synchronous union before use. Compare it against [X1–X8](type-versions-and-families.md#7-lists-chosen-by-a-types-creator) before adoption. A later profile can backfill without increasing the mandatory work of an existing writer.
- **Deployment economics and limits.** Use the specified comparison budgets. Choose production limits, supported networks and storage layout only from full-path measurements. Public graph coverage cannot be cut to meet a price.
- **Promotion.** Architect owns native-key integration, execution continuity and freeze review. SDK PM owns public API intake and verification. Preserve [identity](byline-and-controller.md), finality, availability and [permanent-data gates](freeze-gates.md). No approval of a deployment, wallet, migration or reserved byte string is implied.

## Pre-promotion checklist

- [ ] All `## Open questions` resolved or explicitly deferred (cite where)
- [ ] `**Target repos:**` confirmed (no surprise repos at implementation time)
- [ ] `**Depends on:**` chain — all dependencies `accepted` or `landed`
- [ ] No `<!-- AGENT-Q: -->` comments left in the design body
- [x] [First review](../../Reviews/2026-12-31-types-spec/README.md#changes-after-the-builder-read) with Architect and SDK PM

## Implementation notes

Implement behind the new execution profile. Use [contracts 92adebed](https://github.com/efs-project/contracts-v2/tree/92adebedc2770de2a139729f6638e8613ffd3014) and [SDK 59327827](https://github.com/efs-project/sdk-v2/tree/59327827ee87ad5988325b47e70116d113fa2c1c) as the comparison controls. Make fixture results and public import tests part of the owning repositories. The following increments describe implementation work. Only the linked packet and earlier controls exist here.

| Order and coordination | Deliverable | Done when |
| --- | --- | --- |
| 1A · Contracts [#30](https://github.com/efs-project/contracts-v2/issues/30), SDK codecs | Replace the descriptor-dependent key and prefix interpreter. Implement T2, bounded decoding, direct keys, views of exact bytes and ordered occurrence extraction in Solidity and TypeScript independently. | Every byte, refusal, key and path in the packet agrees. Also pass a previously unseen law from a web author, an inactive branch, a 128+ field ID, same-body different-unit case, a ninth reference and two independently built targets. No translation table. |
| 1B · SDK [#95](https://github.com/efs-project/sdk-v2/issues/95) then [#94](https://github.com/efs-project/sdk-v2/issues/94) in parallel | One session, exact Type inventory and body read through public imports. First use the stopped legacy source as the control. Require a separate T2 pass after 1A using versioned evidence decoding. | Scan one supplied Type and compare every occurrence with an independent ordered replay. Change page size, remove a source and advance H with a withdrawal but no new Record. No stale completion. |
| 2 · Contracts [#30](https://github.com/efs-project/contracts-v2/issues/30), [#36](https://github.com/efs-project/contracts-v2/issues/36) | Registration, G1 baseline, ordered checking, static and transactional code, reserved family and C1 purposes and terminal checks in every enabled lane. Change ingress, shape, effect retention and pricing together. | At RELEASED r2 try a wrong-subject then a right-subject BIND in one publication. Refuse at the first leaf, preserve release, revision, admission, indexes and nonce. Two correct replacements reach r4. Cover first mask before installation, prior same-publication target, future target, failed last dependency, repeated REUSE, credit timing, old-law writes after handoff and stateful rollback. |
| 3 · Contracts [#31](https://github.com/efs-project/contracts-v2/issues/31), [#27](https://github.com/efs-project/contracts-v2/issues/27) | Finish every G1 list, raw history and bounded rebuild, sponsor takeover and activation checks. | Compare validation, live expansion and cold replay through H by ordered coordinates. Vary unrelated Types and Records separately. Race rebuild with admission. Test P and Q in both orders, changed dispatcher with fixed validator, stale approval, retained store and relocation. Install a previously unseen law after surrender. |
| 4 · SDK [#94](https://github.com/efs-project/sdk-v2/issues/94), [#69](https://github.com/efs-project/sdk-v2/issues/69) | Public scopes and heads, family and graph walks, evidence joins, typed planners and journal recovery. Route the new codecs, registration and publication work separately with SDK PM. Existing read issues alone do not cover them. | Two apps discover both Note/2 forks, merge and historical hits. One keeps a Note/2-only editor unchanged. A mismatched detail, stale head, missing claimant, evicted inner cursor or failed target read cannot produce a false negative. Simulate, refuse a stale edit, preserve the draft and reconcile an ambiguous send. |
| 5 · Joint, including [authority](https://github.com/efs-project/contracts-v2/issues/29) and [renewal](https://github.com/efs-project/sdk-v2/issues/71) | Two fresh venues with different activation and index histories, one original gone. Retain and replay the complete packet. | Exact bytes and native IDs agree across both. Local support, Principals, issuance, paid costs and trust bases can differ. A second source can preserve matching bytes without restoring missing historical enforcement. No signer, builder cache or service required to decode. |

### Cost expectations

Use [earlier transaction measurements](../../Reviews/2026-12-31-type-integration/costs.md) and the [checked relationship receipts](../../Reviews/2026-12-31-type-discovery-and-relationships/ledger.md) as comparison points. Each cited number is median transaction gas used over five reset samples on a local target. Those experiments used earlier grammars and indexes. **No gas number here prices a complete T2 plus G1 write.**

| Earlier operation | Prague | Shanghai |
| --- | ---: | ---: |
| Retain definition then register, two receipts summed | 349,127 | 349,102 |
| Fresh 64 ASCII bytes under shared interpreter | 639,421 | 649,495 |
| Replace one choice, generic → checked | 476,588 → 517,146 | 485,456 → 526,014 |
| Additional cost on unrelated write under that shared check | 12,174 | 12,174 |

First engineering targets are to beat the earlier unrelated dispatch overhead and explain any increase above 40,558 for the covered replacement at matched baseline. Never trade away enforcement for a target. G1 costs one incoming append per **distinct** source and typed target, one validation visit per occurrence, plus automatic inventory, issuance and scalar postings. Compare nine equal targets with nine distinct targets. A one-time registration costs its own transaction. Recurring estimates should show registration divided by expected uses separately from actual payment due. Sponsored advances are paid independently. Ordinary publications must never traverse all Types, catalogues or sponsors.

Report compiler and EVM versions, execution and state schedules, byte sizes, active budgets, sender and calldata, pre-state, actual statuses, post-state and work counters. Measure matched fresh, existing and REUSE cases, cold and warm targets, one, two and four choices, a failed last leaf, scalar fields, build, takeover and activation. Use repeated receipts with reset snapshots and published ranges, separate execution, state and kernel reserve, and compare estimates at the same basis with actual gas. Price in currency only with an explicit fee assumption. Stop integration on a missing cost term, under-reservation, divergent index, skipped check or transaction that cannot fit the target envelope. A test-suite gas total cannot settle those questions.
