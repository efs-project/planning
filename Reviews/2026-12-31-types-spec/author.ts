// Implementation target for the authoring surface. This is a declaration and
// usage check only. No SDK dependency, client, transport, signature or send.
export type Hex = `0x${string}`
type Key<K extends string> = Hex & { readonly keyKind: K }
type TypeId = Key<'type'>
type RecordId = Key<'record'>
type RuleId = Key<'rule'>
type Field = {
  id: bigint, lineage: string, meaning: string, node: Node,
  quantity?: { kind: string, unit: string, origin: string }
}
type Arm = { tag: bigint, meaning: string }
type Range = { min: bigint, end: bigint }
type Struct = { kind: 'Struct', fields: readonly Field[] }
type Node =
  | { kind: 'Bool' | 'ID32' | 'TypeRef' }
  | { kind: 'Int' | 'UInt' | 'Fixed', width: bigint }
  | ({ kind: 'Bytes' | 'Text' } & Range)
  | { kind: 'Enum', arms: readonly Arm[] }
  | { kind: 'Ref', allowed: readonly ('SELF' | TypeId)[] }
  | Struct
  | { kind: 'Choice', arms: readonly (Arm & { node: Node })[] }
  | { kind: 'Optional', item: Node }
  | ({ kind: 'List' | 'Set', item: Node } & Range)
export type Declaration = { concept: string, root: Struct, program: RuleId | null }
export type Value = bigint | boolean | string | Uint8Array | ReadonlyMap<bigint,Value>
  | { tag: bigint, value: Value } | { present: false } | { present: true, value: Value }
  | readonly Value[]
type Result<T> = { ok: true, value: T } | {
  ok: false, code: 'MALFORMED' | 'INVALID' | 'UNSUPPORTED' | 'UNKNOWN' | 'LIMIT',
  path: Uint8Array, offset?: bigint, reason: string
}
type Encoded = { typeId: TypeId, body: Uint8Array, id: RecordId }
type Occurrence = { sourceType: TypeId, sourceRecord: RecordId, path: Uint8Array, ordinal: bigint }
  & ({ kind: 1, target: RecordId } | { kind: 2, target: TypeId })
export interface Codec<Input = ReadonlyMap<bigint,Value>> {
  readonly typeId: TypeId
  readonly definition: Uint8Array
  encode(value: Input): Result<Encoded>
  decode(record: Encoded): Result<Input>
  // Take an owned byte snapshot before returning. Check its IDs and full shape first.
  occurrences(record: Encoded): Result<Iterable<Occurrence>>
  dependencies(): { types: readonly TypeId[], rule: RuleId | null }
}
export interface Authoring {
  compileType(declaration: Declaration): Result<Codec>
  loadType(definition: Uint8Array): Result<Codec>
}
const text = { kind:'Text', min:0n, end:0n } as const
export const note2: Declaration = {
  concept:'note', program:null,
  root:{ kind:'Struct', fields:[
    { id:1n, lineage:'text', meaning:'literal text', node:text },
    { id:2n, lineage:'category', meaning:'category', node:{ kind:'Optional', item:text } }
  ] }
}
export function draft(api: Authoring): Result<Encoded> {
  const codec = api.compileType(note2)
  if (!codec.ok) return codec
  const input = new Map<bigint,Value>([[1n,'Chicago'],[2n,{present:false}]])
  return codec.value.encode(input) // vectors.json → omitted
}
type Head = { purpose: Hex, subject: Hex, role: Hex, position: Key<'position'>,
  expectedRevision: bigint, initialSnapshot: Hex }
type Credit = { from:'committed', admission:bigint } | { from:'local', leaf:bigint }
export type Effect =
  | { kind:'PUBLISH', record: Encoded }
  | { kind:'REUSE', typeId: TypeId, id: RecordId }
  | { kind:'WITHDRAW', admission: bigint }
  | { kind:'BIND', head: Head, target: RecordId, credit?: Credit }
  | { kind:'UNBIND' | 'RELEASE', head: Head }
// Reserved-purpose authoring example. Inputs are verified at the planning cut.
// REUSE is explicit. The reviewed BIND is for a law with credit mode 01 or 02.
export function choose(record: Encoded, head: Head): readonly Effect[] {
  return [
    { kind:'REUSE', typeId:record.typeId, id:record.id },
    { kind:'BIND', head, target:record.id, credit:{from:'local',leaf:0n} }
  ]
}

// Candidate effects only. Both heads and the destination law must be checked
// at the same session, reviewed together and checked again on execution.
type Bound = Head & { state:'BOUND', selected:RecordId }
type Unused = Head & { state:'UNSET', expectedRevision:0n }
type CarryCredit = { mode:0 } | { mode:1|2, admission:bigint }
export function transfer(old:Bound, fresh:Unused, credit:CarryCredit): readonly [Effect,Effect] {
  const selection = {kind:'BIND', head:fresh, target:old.selected} as const
  return [
    { kind:'RELEASE', head:old },
    credit.mode===0 ? selection :
      { ...selection, credit:{from:'committed',admission:credit.admission} }
  ]
}
