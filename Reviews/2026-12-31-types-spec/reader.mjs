// Independent T2 fixture reader. Design recorded before opening producer outputs.
// One forward cursor over raw bytes. Parse D into a tree, then walk that tree
// against the body. Derive paths during traversal. Qualify dependencies only
// after consuming the whole object. Retain verified keys in arrival order.
// Recovery can read a citation against a partial prefix. Only strict reads
// contribute to the prefix. COMPLETE concerns supplied dependencies alone.
// No SDK, network, schema names, assumed dictionary or program execution.
// These limits are specific to the small published examples.
import { strict as assert } from 'node:assert'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const budget = { bytes: 1024 * 1024, groups: 128, depth: 96, count: 65536 }
const limits = 'LIMIT', malformed = 'MALFORMED', unknown = 'UNKNOWN', invalid = 'INVALID'
const complete = 'COMPLETE'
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
        const node = op === 7 ? null : child()
        if (op === 0x20 && declarations.get(id).q[0]) {
          // Quantity applies to each present integer, never across a Struct or Choice.
          let scalar = node
          while ([0x22, 0x23, 0x24].includes(scalar.op)) scalar = scalar.item
          check(scalar.op === 2 || scalar.op === 3)
        }
        fields.set(id, node)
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
function parseDefinition(bytes) {
  const c = new Cursor(bytes), deps = new Set(), type = H('efs/type/2', bytes)
  check(c.byte() === 2, 'UNSUPPORTED')
  c.text()
  const root = readNode(c, type, deps)
  check(root.op === 0x20)
  const rule = c.flag() ? c.key() : null
  c.end()
  return { type, root, rule, deps: [...deps].sort() }
}
// Present entries stand for an already verified prefix, including prior closure.
// This list names immediate gaps in key order, without guessing descendants.
function definitionEvidence({ rule, deps }, prior) {
  const missingRule = rule && !prior.rules.has(rule) ? rule : null
  const missingTypes = [...deps].filter(key => !prior.types.has(key))
  return { status: missingRule || missingTypes.length ? unknown : complete, missingTypes, missingRule }
}
function readDefinition(bytes, prior) {
  const law = parseDefinition(bytes)
  check(definitionEvidence(law, prior).status === complete, unknown)
  return law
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
function edgeStatus({ edge, allowed }, prior) {
  if (edge.kind === 2) return prior.types.has(edge.target) ? complete : unknown
  const type = prior.records.get(edge.target)
  if (!type) return unknown
  if (!allowed.has(type)) return invalid
  return prior.types.has(type) ? complete : unknown
}
function inspectValue(law, bytes, prior, expected) {
  const { type, root } = law
  const record = H('efs/record/1', raw(type), K(bytes))
  if (expected !== undefined) check(record === expected, invalid)
  const c = new Cursor(bytes), found = []
  const value = walk(c, root, [], found)
  c.end()
  const definition = definitionEvidence(law, prior)
  // All occurrence fields are primitives. Capture them now, before exposing
  // mutable values, evidence maps, or a suspended iterator to the caller.
  const rows = found.map(f => Object.freeze({
    sourceType: type, sourceRecord: record, ...f.edge, status: edgeStatus(f, prior)
  }))
  const selected = rows.some(o => o.status === invalid) ? invalid
    : rows.some(o => o.status === unknown) ? unknown : complete
  const dependencies = selected === complete ? definition.status : selected
  return { record, value, edges: found.map(f => f.edge), occurrences: () => rows.values(),
    definition, selected, dependencies }
}
function recover({ type, definition, body, record }, prior) {
  check(definition.length <= budget.bytes && body.length <= budget.bytes, limits)
  const law = parseDefinition(Buffer.from(definition))
  check(law.type === type && record !== undefined, invalid)
  return inspectValue(law, Buffer.from(body), prior, record)
}
function readRecord(type, bytes, prior) {
  const law = prior.types.get(type)
  check(law, unknown)
  const result = inspectValue(law, bytes, prior)
  check(result.dependencies === complete, result.dependencies)
  return result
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
    const ref = prior.types.get(targetType)?.root.fields.get(field)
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
function quantityChecks() {
  // Hand-encoded fields: the same reading in two Choice arms with local units.
  const field = '0101780178' // ID 1, lineage x, meaning x
  const unit = u => '0474696d65' + u + '086475726174696f6e' // time, unit, duration
  const ms = unit('026d73'), s = unit('0173')
  const struct = (q, node) => '2001' + field + q + node
  const definition = (q, node) => raw('020178' + struct(q, node) + '00')
  const wrapped = '222300002400000301' // Optional(List(Set(Int(1))))
  const arms = '2102010161' + struct(ms, wrapped) + '020162' + struct(s, '0201')
  const law = parseDefinition(definition('000000', arms))
  const branch = law.root.fields.get(1n)
  assert.deepEqual(law.root.declarations.get(1n).q, ['', '', ''])
  assert.deepEqual(branch.fields.get(1n).declarations.get(1n).q, ['time','ms','duration'])
  assert.deepEqual(branch.fields.get(2n).declarations.get(1n).q, ['time','s','duration'])
  const sample = body => {
    const c = new Cursor(raw(body)), selected = walk(c, law.root, [], []).get(1n)
    c.end()
    return selected.value.get(1n)
  }
  assert.deepEqual(sample('0101010201ff'), { some: [[1n, -1n]] })
  assert.equal(sample('0100'), null)
  assert.equal(sample('0201'), 1n)
  for (const node of [arms, '22' + struct('000000','0201'), '230000050000', '01']) {
    assert.throws(() => parseDefinition(definition(ms, node)),
      e => e instanceof ParseError && e.message === malformed)
  }
}
function recoveryChecks(vectors, prior) {
  const get = name => vectors.records.find(row => row.name === name)
  const packet = row => ({
    type: row.type, definition: raw(vectors.types.find(t => t.type === row.type).d),
    record: row.record, body: raw(row.body)
  })
  // Supply only the Records preceding the earliest example in each control.
  function before(row) {
    const records = new Map()
    for (const [id, type] of prior.records) {
      if (id === row.record) return { ...prior, records }
      records.set(id, type)
    }
    assert.fail('missing citation')
  }
  const tag = get('tag-A').type, choice = get('choice'), row = get('a b')
  const partial = { ...before(choice), types: new Map(prior.types) }
  partial.types.delete(tag)
  // Withhold the Tag definition only. Both tag Record keys remain identifiable.
  const title = recover(packet(get('bom')), partial)
  assert.equal(title.value.get(128n).value, '\ufeff🪶')
  assert.deepEqual(title.definition, { status: unknown, missingTypes: [tag], missingRule: null })
  assert.equal(title.selected, complete)
  assert.equal(title.dependencies, unknown)
  assert.deepEqual([...title.occurrences()], [])
  const linked = recover(packet(choice), partial)
  assert.deepEqual(linked.definition, title.definition)
  assert.equal(linked.selected, unknown)
  assert.equal(linked.dependencies, unknown)
  assert.deepEqual([...linked.occurrences()].map(o => o.status), [unknown, unknown])
  assert.deepEqual(linked.edges, choice.edges)
  const program = get('program body')
  const noRule = recover(packet(program), { ...before(program), rules: new Set() })
  assert.equal(noRule.definition.missingRule, vectors.rules[0].key)
  assert.equal(noRule.value.get(1n), 'Chicago')
  assert.equal(noRule.selected, complete)
  assert.equal(noRule.dependencies, unknown)
  const missing = before(row)
  missing.records.delete(choice.edges[0].target)
  const oneGap = recover(packet(choice), missing)
  assert.equal(oneGap.definition.status, complete)
  assert.equal(oneGap.selected, unknown)
  assert.deepEqual([...oneGap.occurrences()].map(o => o.status), [unknown, complete])
  // One absent target and one known value of the wrong Type, in both orders.
  const wrong = get('one').record, absent = choice.edges[0].target
  for (const [a, b, statuses] of [[absent, wrong, [unknown, invalid]], [wrong, absent, [invalid, unknown]]]) {
    const input = packet(row)
    input.body = raw(row.body.slice(0, -128) + a + b)
    input.record = H('efs/record/1', raw(row.type), K(input.body))
    const r = recover(input, missing)
    assert.deepEqual([...r.occurrences()].map(o => o.status), [complete, ...statuses])
    assert.equal(r.selected, invalid)
    assert.equal(r.dependencies, invalid)
    assert.throws(() => readRecord(row.type, input.body, missing),
      e => e instanceof ParseError && e.message === invalid)
  }
  // Neither the caller's bytes nor a mutable decoded object backs the iterator.
  const input = packet(row), snapshot = recover(input, before(row))
  const it = snapshot.occurrences(), first = it.next().value
  input.body.fill(0)
  input.definition.fill(0)
  snapshot.value.get(4n).reverse()
  snapshot.value.get(4n).push(wrong)
  assert.deepEqual([first, ...it], row.edges.map(edge => ({
    sourceType: row.type, sourceRecord: row.record, ...edge, status: complete
  })))
  const bytes = packet(choice), decoded = recover(bytes, before(choice))
  bytes.body.fill(0)
  assert.equal(hex(decoded.value.get(3n)), 'aa')
  decoded.value.get(3n).fill(0)
  assert.deepEqual([...decoded.occurrences()].map(o => o.target), choice.edges.map(o => o.target))
  for (const patch of [{record: wrong}, {type: tag}]) {
    assert.throws(() => recover({ ...packet(row), ...patch }, before(row)),
      e => e instanceof ParseError && e.message === invalid)
  }
  console.log('Verified partial recovery, mixed evidence in both orders, occurrence snapshots and quantity scope.')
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
    const law = read(prior), { type, deps, rule } = law
    if (rule) without('rules', rule, read)
    for (const dep of deps) without('types', dep, read)
    assert.equal(type, row.type, row.name)
    prior.types.set(type, law)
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
    const branch = prior.types.get(views).root.fields.get(1n)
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
  quantityChecks()
  recoveryChecks(vectors, prior)
  console.log('Verified', vectors.rules.length, 'Rules,', vectors.types.length, 'Types,',
    vectors.records.length, 'Records,', occurrences, 'occurrences and', vectors.bad.length, 'negative cases.')
}
export { parseDefinition, inspectValue }
if (import.meta.main) compare(JSON.parse(readFileSync(new URL('./vectors.json', import.meta.url), 'utf8')))
