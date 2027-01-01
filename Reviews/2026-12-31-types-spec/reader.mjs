// Independent T2 fixture reader. Design recorded before opening producer outputs.
// One forward cursor over raw bytes. Parse D into a tree, then walk that tree
// against the body. Derive paths during traversal. Qualify dependencies only
// after consuming the whole object. Retain verified keys in arrival order.
// No SDK, network, schema names, assumed dictionary or program execution.
// These limits are specific to the small published examples.
import { strict as assert } from 'node:assert'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const budget = { bytes: 1024 * 1024, groups: 128, depth: 96, count: 65536 }
const limits = 'LIMIT', malformed = 'MALFORMED', unknown = 'UNKNOWN', invalid = 'INVALID'
class ParseError extends Error {}
function check(condition, code = malformed) {
  if (!condition) throw new ParseError(code)
}
const hex = b => b.toString('hex')
function raw(s) {
  check(typeof s === 'string' && s.length % 2 === 0 && /^[0-9a-f]*$/.test(s))
  check(s.length <= 2 * budget.bytes, limits)
  return Buffer.from(s, 'hex')
}
const K = b => createHash('keccak-256').update(b).digest()
function H(label, ...parts) {
  const key = K(Buffer.concat([K(Buffer.from(label, 'ascii')), ...parts]))
  check(key.some(Boolean))
  return hex(key)
}
const utf8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true })
function decode(bytes) {
  let s
  try { s = utf8.decode(bytes) } catch { throw new ParseError(malformed) }
  check(Buffer.from(s).equals(bytes))
  return s
}
class Cursor {
  constructor(bytes) { this.src = bytes; this.i = 0 }
  take(n) {
    check(n <= this.src.length - this.i)
    const start = this.i
    this.i += Number(n)
    return this.src.subarray(start, this.i)
  }
  end() { check(this.i === this.src.length) }
  byte() { return this.take(1)[0] }
  flag() { const x = this.byte(); check(x < 2); return x }
  u() {
    let value = 0n
    for (let group = 0; group < budget.groups; group++) {
      const octet = this.byte()
      value |= BigInt(octet & 127) << BigInt(group * 7)
      if (octet < 128) {
        check(group === 0 || octet !== 0)
        return value
      }
    }
    throw new ParseError(limits)
  }
  positive() { const x = this.u(); check(x > 0n); return x }
  bytes() { return this.take(this.u()) }
  text() { return decode(this.take(this.positive())) }
  key() { const b = this.take(32); check(b.some(Boolean)); return hex(b) }
  count(n = this.positive()) {
    // Every element in these productions consumes at least one byte.
    check(n <= this.src.length - this.i)
    check(n <= budget.count, limits)
    return Number(n)
  }
}
function readRule(bytes) {
  const c = new Cursor(bytes)
  check(c.byte() === 1, 'UNSUPPORTED')
  check([1, 2].includes(c.byte()))
  c.text()
  c.bytes()
  c.text()
  check(c.bytes().length)
  c.end()
  return H('efs/admit/1', bytes)
}
function readNode(c, self, deps, depth = 0) {
  check(depth < budget.depth, limits)
  const op = c.byte()
  const child = () => readNode(c, self, deps, depth + 1)
  switch (op) {
    case 1: case 8: case 10: return { op }
    case 2: case 3: case 6: return { op, width: c.positive() }
    case 4: case 5: case 0x23: case 0x24: {
      const min = c.u(), end = c.u()
      check(end === 0n || min < end)
      return { op, min, end, item: op < 6 ? null : child() }
    }
    case 7: case 0x20: case 0x21: {
      const n = c.count(), fields = new Map(), lineages = new Set(), declarations = new Map()
      let last = 0n
      for (let i = 0; i < n; i++) {
        const id = c.positive()
        check(id > last)
        last = id
        if (op === 0x20) {
          const lineage = c.text()
          check(!lineages.has(lineage))
          lineages.add(lineage)
          const meaning = c.text()
          const q = [decode(c.bytes()), decode(c.bytes()), decode(c.bytes())]
          check(q.every(s => (s === '') === (q[0] === '')))
          declarations.set(id, {lineage, meaning, q})
        } else declarations.set(id, {meaning:c.text()})
        fields.set(id, op === 7 ? null : child())
      }
      return { op, fields, declarations }
    }
    case 9: {
      const n = c.count(), types = new Set()
      let previous
      for (let i = 0; i < n; i++) {
        const start = c.i
        if (c.flag() === 0) types.add(self)
        else {
          const key = c.key()
          check(key !== self)
          deps.add(key)
          types.add(key)
        }
        const alt = c.src.subarray(start, c.i)
        check(!previous || previous.compare(alt) < 0)
        previous = alt
      }
      return { op, types }
    }
    case 0x22: return { op, item: child() }
    default: throw new ParseError(malformed)
  }
}
function readDefinition(bytes, prior) {
  const c = new Cursor(bytes), deps = new Set(), type = H('efs/type/2', bytes)
  check(c.byte() === 2, 'UNSUPPORTED')
  c.text()
  const root = readNode(c, type, deps)
  check(root.op === 0x20)
  const rule = c.flag() ? c.key() : null
  c.end()
  if (rule) check(prior.rules.has(rule), unknown)
  for (const dep of deps) check(prior.types.has(dep), unknown)
  return { type, root, rule, deps }
}
function pathBytes(path) {
  const out = []
  function put(n) {
    do {
      out.push(Number(n & 127n) + (n >= 128n ? 128 : 0))
      n >>= 7n
    } while (n)
  }
  put(BigInt(path.length))
  for (const [tag, id] of path) {
    out.push(tag)
    if (tag !== 3) put(BigInt(id))
  }
  return hex(Buffer.from(out))
}
function walk(c, law, path, found) {
  const next = (node, step, id) => walk(c, node, [...path, [step, id]], found)
  const within = n => check(n >= law.min && (!law.end || n < law.end), invalid)
  switch (law.op) {
    case 1: return Boolean(c.flag())
    case 2: case 3: {
      const b = c.take(law.width)
      check(law.width <= 1024n, limits)
      let n = law.op === 3 && b[0] >= 128 ? -1n : 0n
      for (const byte of b) n = (n << 8n) | BigInt(byte)
      return n
    }
    case 4: case 5: {
      const b = c.bytes()
      within(BigInt(b.length))
      return law.op === 4 ? b : decode(b)
    }
    case 6: return c.take(law.width)
    case 7: case 0x21: {
      const tag = c.u()
      check(law.fields.has(tag), invalid)
      return law.op === 7 ? tag : { tag, value: next(law.fields.get(tag), 2, tag) }
    }
    case 8: return c.key()
    case 9: case 10: {
      const target = c.key()
      const edge = { ordinal: found.length, path: pathBytes(path), kind: law.op === 9 ? 1 : 2, target }
      found.push({ edge, allowed: law.types })
      return target
    }
    case 0x20: {
      const result = new Map()
      for (const [id, field] of law.fields) result.set(id, next(field, 1, id))
      return result
    }
    case 0x22: return c.flag() ? { some: next(law.item, 3) } : null
    case 0x23: case 0x24: {
      const size = c.u()
      within(size)
      const count = c.count(size), list = []
      let previous
      for (let i = 0; i < count; i++) {
        const start = c.i
        list.push(next(law.item, law.op === 0x23 ? 4 : 5, i))
        if (law.op === 0x24) {
          const element = c.src.subarray(start, c.i)
          check(!previous || previous.compare(element) < 0)
          previous = element
        }
      }
      return list
    }
    default: throw new ParseError(malformed)
  }
}
function readRecord(type, bytes, prior) {
  const c = new Cursor(bytes), found = []
  check(prior.types.has(type), unknown)
  const value = walk(c, prior.types.get(type), [], found)
  c.end()
  for (const { edge, allowed } of found) {
    if (edge.kind === 2) check(prior.types.has(edge.target), unknown)
    else {
      check(prior.records.has(edge.target), unknown)
      check(allowed.has(prior.records.get(edge.target)), invalid)
    }
  }
  const record = H('efs/record/1', raw(type), K(bytes))
  return { record, value, edges: found.map(f => f.edge) }
}
// Check the published coordinate example only. The two flags here are zero.
// This checks the subject predicate over known values, without claiming admission.
function coordinates(row, prior, values, expected) {
  const bytes = raw(row.c), c = new Cursor(bytes)
  check(c.byte() === 1, 'UNSUPPORTED')
  c.text()
  const subjectType = c.key(), selectors = new Map(), n = c.count()
  assert.equal(prior.records.get(row.subject), subjectType)
  let last = ''
  for (let i = 0; i < n; i++) {
    const targetType = c.key(), field = c.positive()
    check(targetType > last)
    last = targetType
    const ref = prior.types.get(targetType)?.fields.get(field)
    check(ref?.op === 9 && ref.types.has(subjectType))
    selectors.set(targetType, field)
  }
  check(c.flag() === 0 && c.flag() === 0)
  c.end()
  const statement = H('efs/statement/1', bytes), purpose = H('efs/checked/1')
  const position = H('efs/position/1', raw(purpose), raw(row.subject), raw(statement))
  assert.equal(statement, row.statement)
  assert.equal(purpose, row.purpose)
  assert.equal(H('efs/family/1'), row.familyPurpose)
  assert.equal(position, row.position)
  const principal = new Cursor(raw(row.principal))
  assert.equal(H('efs/binding/1', raw(principal.key()), raw(position)), row.binding)
  principal.end()
  let same = 0, different = 0
  for (const [record, type] of prior.records) {
    if (!selectors.has(type)) continue
    const subject = values.get(record).get(selectors.get(type))
    if (subject === row.subject) same++
    else different++
  }
  assert.deepEqual([same,different],expected)
  console.log('Verified checked coordinates and subject test:', same, 'matching,', different, 'other.')
}
function compare(vectors) {
  const prior = { rules: new Set(), types: new Map(), records: new Map() }
  const values = new Map()
  let occurrences = 0, omissions = 0
  function without(collection, key, read) {
    const copy = collection === 'rules' ? new Set(prior.rules) : new Map(prior[collection])
    assert.ok(copy.delete(key))
    assert.throws(() => read({ ...prior, [collection]: copy }),
      e => e instanceof ParseError && e.message === unknown)
    omissions++
  }
  for (const row of vectors.rules) {
    const key = readRule(raw(row.bytes))
    assert.equal(key, row.key)
    prior.rules.add(key)
  }
  for (const row of vectors.types) {
    const read = p => readDefinition(raw(row.d), p)
    const { type, root, deps, rule } = read(prior)
    if (rule) without('rules', rule, read)
    for (const dep of deps) without('types', dep, read)
    assert.equal(type, row.type, row.name)
    prior.types.set(type, root)
  }
  for (const row of vectors.records) {
    const read = p => readRecord(row.type, raw(row.body), p)
    const { record, edges, value } = read(prior)
    // Repeat with each distinct target absent from the retained prefix.
    const missing = new Set()
    for (const { kind, target } of edges) {
      if (!missing.has(String(kind) + target)) without(kind === 1 ? 'records' : 'types', target, read)
      missing.add(String(kind) + target)
    }
    assert.equal(record, row.record, row.name)
    assert.deepEqual(edges, row.edges, row.name)
    prior.records.set(record, row.type)
    values.set(record, value)
    occurrences += edges.length
  }
  coordinates(vectors.coordinates, prior, values, [2,1])
  coordinates(vectors.union, prior, values, [1,2])
  // Deliberately selected View. Only one exact path is understood.
  const { views, machine, payment } = vectors.projection
  const project = id => {
    if (prior.records.get(id) !== views) return 'UNMAPPED'
    const selected = values.get(id).get(1n)
    const branch = prior.types.get(views).fields.get(1n)
    const field = branch.fields.get(selected.tag)
    const d = field.declarations.get(1n)
    if (selected.tag !== 1n || branch.declarations.get(selected.tag).meaning !== 'machine'
        || d.lineage !== 'repair' || d.meaning !== 'work performed'
        || d.q.some(Boolean) || field.fields.get(1n).op !== 5) return 'UNMAPPED'
    return selected.value.get(1n)
  }
  assert.equal(project(machine),'Valve 17')
  assert.equal(project(payment),'UNMAPPED')
  assert.equal(values.get(payment).get(1n).value.get(1n),'Valve 17')
  for (const [i, row] of vectors.bad.entries()) {
    const read = () => 'd' in row ? readDefinition(raw(row.d), prior)
      : 'bytes' in row ? readRule(raw(row.bytes))
      : readRecord(row.type, raw(row.body), prior)
    assert.throws(read, e => e instanceof ParseError && e.message === row.error, row.name ?? String(i))
  }
  console.log('Withheld dependencies one at a time:', omissions, 'UNKNOWN results.')
  console.log('Verified', vectors.rules.length, 'Rules,', vectors.types.length, 'Types,',
    vectors.records.length, 'Records,', occurrences, 'occurrences and', vectors.bad.length, 'negative cases.')
}
compare(JSON.parse(readFileSync(new URL('./vectors.json', import.meta.url), 'utf8')))
