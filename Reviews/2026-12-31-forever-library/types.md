# What must a stranger know to recover a Type?

**Research proposal · 31 December 2026 · A5/A6 · [contracts #30](https://github.com/efs-project/contracts-v2/issues/30)**

The [December family review](https://github.com/efs-project/planning/blob/effae6d71fe9da9827767b16737ad0cd32a8823a/Reviews/2026-12-31-type-families.md) distinguishes a declaration from its installation. I would make one further distinction explicit. An heir can reproduce an ID from a descriptor containing a field’s meaning digest while having no idea what the field measures. Ask the heir to **explain one value and reject a plausible alternative** before claiming recovery of meaning.

## Which bytes carry meaning?

Under Avro 1.12, the [binary datum](https://avro.apache.org/docs/1.12.0/specification/#binary-encoding) `d0 0f` decodes to the long integer 1000. With [timestamp-millis or timestamp-micros](https://avro.apache.org/docs/1.12.0/specification/#timestamps) this means one second or one millisecond after the Unix epoch. Both schemas reduce to the same [parsing canonical form](https://avro.apache.org/docs/1.12.0/specification/#parsing-canonical-form-for-schemas) because its retained attributes omit `logicalType`. For example, compare `{"type":"long","logicalType":"timestamp-millis"}` with `{"type":"long","logicalType":"timestamp-micros"}`. Each reduces to `"long"`. A fingerprint computed from this form alone cannot tell the units apart. [Unison’s card suits and compass directions](https://www.unison-lang.org/docs/language-reference/unique-types/) show the same problem for two enumerations with the same four-constructor structure when declared structural.

**EFS trial.** Hold every accepted body and checking instruction fixed. Vary only the normative unit. Require different native Type and typed Record keys. Translate the display label separately and expect both keys to survive. Retain the definition bytes behind every meaning reference, including the epoch and units. Remove those bytes and require the reader to identify the unresolved reference while reporting any ID arithmetic it can still verify.

## How does a cycle acquire stable member identities?

The [earlier EFS proposal](https://github.com/efs-project/planning/blob/effae6d71fe9da9827767b16737ad0cd32a8823a/Designs/efsv2/layered-type-system-and-data-abi.md) already considers groups. [Unison](https://www.unison-lang.org/docs/language-reference/hashes/) identifies each recursive member by a group digest and index. In a [2022 report about terms](https://github.com/unisonweb/unison/issues/2787), renaming a term changed the order when members tied. This is historical evidence about ordering, with no inference about today’s implementation.

**EFS trial.** Test an explicit SELF pointing to the enclosing Type for simple recursion. For mutual recursion, compare an explicit ordered group with fixed member numbers against automatic ordering. The former makes numbering part of the definition and can distinguish independently numbered equivalents. Publish the complete group bytes and derive a single native key per member from group and slot. Reverse file order, rename display labels, and try two symmetric members. Preserve the first two results and require an explicit rule for ties or refuse the group. Separately prove a finite first Record can exist. If A and B each require an earlier Record of the other Type, neither can start an empty ledger.

## Who supplied the extra field?

[Avro resolution](https://avro.apache.org/docs/1.12.0/specification/#schema-resolution) lets readers supply defaults and ignore unfamiliar writer fields. Give two readers the same `note/1` and different defaults for `note/2.class`. Label each added value with its reader rule. Require both to recover the original bytes, leave the author’s field absent, and refuse a write requiring exact `note/2`. Test the reverse direction with a populated class and report the lost field.

## Can another validator explain acceptance?

[JSON Schema 2020-12 §7.2](https://json-schema.org/draft/2020-12/json-schema-validation#section-7.2) distinguishes an annotation from a required format check. [WebAssembly host functions](https://webassembly.github.io/spec/core/exec/instructions.html#host-functions) can depend on their environment. Give two independently written readers the exact grammar, required checks, versioned rules, ordered dependencies and boundary cases. Try an invalid leap day, an unsupported required check and missing historical state. Distinguish invalid, unsupported and unknown. Vary venue state independently. A local admission decision may change. The shared definition and exact body should retain their keys. Preserve the installed rule, inputs and evidence for that historical decision.

## Can future software reproduce the original bytes?

[Protobuf](https://protobuf.dev/programming-guides/serialization-not-canonical/) warns about unknown fields. [Cap’n Proto](https://capnproto.org/encoding#canonicalization) changed struct list encoding in 0.5 because older messages could require a schema to canonicalize. Preserve original bytes and versioned encoding rules including lengths, order, padding, omission and extension handling. Test trailing bytes, omitted versus empty links, and an unfamiliar extension. Require exact reproduction or a specific refusal before any re-encoding.

**End-to-end check.** Have an offline writer issue the keys before either venue exists. At both venues, trace publication, typed references, storage and lookup using those keys directly. Discard caches, aliases and local number assignments. Ask a new reader to recover the same value and reject the wrong unit from the cited keys and retained evidence alone.

**Limits.** These are proposed controls based on published specifications and planning at `effae6d`. I checked the example integer encoding independently. The EFS trials and a comparison of actual validators remain unrun.

## Which parts of a Type are allowed to change?

[IPLD Schemas](https://ipld.io/specs/schemas/) make room for a typed view and a representation strategy. [AT Protocol Lexicon](https://atproto.com/specs/lexicon) explicitly distinguishes open and closed unions. Those are useful precedents for deciding how to extend a reader. A portable exact EFS Type should fix the normative meaning, representation and permitted alternatives. Put display labels, commentary, new decoders and claims of compatibility outside that identity unless the definition explicitly makes them normative.

Consider a timed annotation on a particular cut of a film. [Web Annotation §4.3](https://www.w3.org/TR/annotation-model/#states) addresses the state of the resource being selected. [Media Fragments §4.2.1](https://www.w3.org/TR/media-frags/#naming-time) specifies temporal intervals including the start and excluding the end. A unit alone cannot distinguish duration, an offset from a named origin, or an instant on a named timescale. Ask which edition, timeline, quantity, origin, precision, boundary rule and out-of-range policy apply. If the Type says only “duration”, let a separate association supply its position. A later cut with the same title must never silently become the target.
