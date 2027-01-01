#!/usr/bin/env node
// Node 26, no packages. Run scan.mjs [--member 0x…] [--json] [--prior path/to/2026-12-31-note-evolution].
// Disposable test of incoming Record references in the 4e01 lab language ONLY.
// The fixture maker stipulates a complete, closed, one-source first-admission history.
// In real use the reader must obtain the scope and its commitment independently.
// No authentication, chain, issuer, head, semantic equivalence or live index is proved.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const { values } = parseArgs({ options: {
  prior: { type: 'string', default: fileURLToPath(new URL('../2026-12-31-note-evolution/', import.meta.url)) },
  member: { type: 'string' }, ledger: { type: 'string' }, json: { type: 'boolean' }
} })
const run = (file, args, input) =>
  execFileSync(process.execPath, [join(values.prior, file), ...args], { input, encoding: 'utf8' })
function K(...parts) {
  const h = createHash('keccak-256')
  for (const p of parts) h.update(p)
  return h.digest()
}
function must(ok, reason) { if (!ok) throw new Error(reason) }
const hex = b => '0x' + b.toString('hex')
const bytes = s => {
  must(/^0x(?:[0-9a-f]{2})+$/.test(s), 'bad-hex')
  return Buffer.from(s.slice(2), 'hex')
}
const isKey = s => /^0x[0-9a-f]{64}$/.test(s)
const kind = d => hex(K(K('lab/definition/v0'), K(d)))
const record = (type, body) => hex(K(K('efs/record/1'), bytes(type), K(body)))
const self = hex(Buffer.alloc(32))
const grammar = '4e01/law-only/incoming-record-references/first-slot-ordinal/v0'
const utf8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true })

// A whole-list commitment over this toy's ASCII tuples and safe integers. Page boundaries
// carry no meaning. Real first-admission ordinals can have gaps and exceed safe integers.
function commitment(source, H, headers) {
  const rows = headers.map(({ first, type, id }) => [first, type, id])
  return hex(K(JSON.stringify([grammar, source, H, rows.length, rows])))
}
function verifyPages(basis, pages) {
  const rows = pages.flat()
  must(rows.length === basis.count, 'count')
  let last = 0
  const seen = new Set()
  for (const { first, type, id } of rows) {
    must(Number.isSafeInteger(first) && first > last, 'order')
    must(isKey(type) && isKey(id) && !seen.has(id), 'identity')
    seen.add(id)
    last = first
  }
  must(commitment(basis.source, basis.H, rows) === basis.root, 'commitment')
  return rows
}

// No schema names, address roster, or known Type list. Select edges by operation,
// never by the spelling of a field, an apparent ID in text or a 32-byte substring.
function readRow({ first, type, id }, archive, earlier) {
  const law = archive.laws.get(type)
  must(law, 'law-missing')
  const d = archive.descriptors?.get(type)
  if (d) must(d.subarray(134 + d[13]).equals(law), 'wrong-descriptor-law')
  else must(kind(law) === type, 'wrong-law')
  const body = archive.bodies.get(id)
  must(body, 'body-missing')
  must(record(type, body) === id, 'wrong-body')
  let p = 0, q = 0, previous = 0
  function take(buffer, offset, n) {
    must(offset + n <= buffer.length, 'truncated')
    return buffer.subarray(offset, offset + n)
  }
  function rule(n) { const b = take(law, p, n); p += n; return b }
  function value(n) { const b = take(body, q, n); q += n; return b }
  const count = () => value(2).readUInt16BE()
  must(rule(2).toString('hex') === '4e01', 'unsupported-language')
  const out = []
  do {
    const slot = rule(1)[0]
    must(slot > previous, 'slot')
    previous = slot
    const literal = rule(rule(1)[0])
    must(literal.length && literal.every(x => x >= 32 && x <= 126), 'meaning')
    const role = literal.toString('ascii')
    const op = rule(1)[0]
    must(op >= 1 && op <= 5, 'unsupported-operation')
    const bound = op === 3 ? rule(1)[0] : undefined
    const alternatives = []
    if (op >= 4) {
      const n = rule(1)[0]
      for (let i = 0; i < n; ++i) alternatives.push(hex(rule(32)))
      must(n && new Set(alternatives).size === n, 'alternatives')
    }
    if (op === 2 || op === 4) {
      const flag = value(1)[0]
      must(flag <= 1, 'presence')
      if (!flag) continue
    }
    if (op <= 2) {
      const raw = value(count())
      must(op !== 1 || raw.length, 'empty-text')
      utf8.decode(raw)
    } else if (op === 3) {
      must(value(1)[0] <= bound, 'bound')
    } else {
      const n = op === 4 ? 1 : count()
      for (let ordinal = 0; ordinal < n; ++ordinal) {
        const target = hex(value(32))
        const prior = earlier.get(target)
        must(prior && prior.first < first, 'prior-target-unavailable')
        const variant = alternatives.findIndex(x => (x === self ? type : x) === prior.type)
        must(variant >= 0, 'wrong-target-type')
        out.push({ first, source: id, type, slot, role, op, ordinal, variant,
          target, targetType: prior.type, targetFirst: prior.first })
      }
    }
  } while (p < law.length)
  must(q === body.length, 'trailing')
  return out
}

// A broken header sequence invalidates the basis. An unreadable row in a verified
// sequence leaves a gap. Its dependants cannot be promoted to checked sources.
// Keep positive witnesses from independent, fully checked rows as partial evidence.
function scan(basis, archive) {
  const accepted = new Map(), edges = [], gaps = []
  let rows
  try { rows = verifyPages(basis, archive.pages) }
  catch (err) { gaps.push({ reason: err.message }) }
  for (const row of rows ?? []) {
    try {
      const items = readRow(row, archive, accepted)
      accepted.set(row.id, row)
      edges.push(...items)
    } catch (err) { gaps.push({ first: row.first, reason: err.message }) }
  }
  return { basis, archive, accepted, edges, gaps }
}
const group = edges => [...new Set(edges.map(e => e.source))]
function answer(view, target) {
  must(isKey(target), 'member-key')
  const edges = view.edges.filter(e => e.target === target)
  const gaps = view.gaps.slice()
  if (!view.accepted.has(target)) gaps.push({ reason: 'member-unverified' })
  return { coverage: gaps.length ? 'UNKNOWN' : 'COMPLETE', gaps,
    result: edges.length ? 'FOUND' : gaps.length ? 'UNKNOWN' : 'EMPTY',
    sources: group(edges), occurrences: edges }
}

// One candidate per (target, source Record) in first-admission order. Recheck
// each surviving source and expand ALL its matching fields, including repeats.
// A positive posting is testable. Its completeness requires an independent basis.
function expand(view, target, candidates, coveredScan) {
  const hits = []
  let last = 0
  for (const source of candidates) {
    const row = view.accepted.get(source)
    must(row && row.first > last, 'candidate-order-or-identity')
    last = row.first
    const edges = readRow(row, view.archive, view.accepted).filter(e => e.target === target)
    must(edges.length, 'spurious-posting')
    hits.push(...edges)
  }
  const same = coveredScan?.basis.root === view.basis.root
    && answer(coveredScan, target).coverage === 'COMPLETE'
    && JSON.stringify(group(hits)) === JSON.stringify(answer(coveredScan, target).sources)
  return { coverage: same ? 'COMPLETE' : 'UNKNOWN', occurrences: hits }
}

// Trusted *local* cursor, not a portable authorization. Re-read the covered scan
// on resume and identify the next occurrence. No cursor is issued across gaps.
// Page length is a work preference, not a property of the law or the checkpoint.
const point = e => [e.first, e.slot, e.ordinal]
function page(view, target, limit, cursor) {
  const a = answer(view, target)
  must(a.coverage === 'COMPLETE' && Number.isSafeInteger(limit) && limit > 0, 'cannot-page')
  let offset = 0
  if (cursor) {
    must(cursor.root === view.basis.root && cursor.target === target, 'cursor-basis')
    offset = a.occurrences.findIndex(e => point(e).every((x, i) => x === cursor.next[i]))
    must(offset >= 0, 'cursor-position')
  }
  const rows = a.occurrences.slice(offset, offset + limit)
  const after = a.occurrences[offset + rows.length]
  return { rows, cursor: after ? { root: view.basis.root, target, next: point(after) } : null }
}

// Fixture preparation only. These commitments are stipulated trust inputs made
// BEFORE the loss tests. An archive cannot attest to its own completeness.
const sample = run('writer.mjs', ['--rows'])
const headers = [], laws = new Map(), bodies = new Map()
for (const line of sample.trimEnd().split('\n')) {
  const [mode, a, b, c] = line.split(' ')
  if (mode === 'L') {
    const d = bytes(a)
    laws.set(kind(d), d)
  } else {
    assert.equal(mode, 'R')
    const body = bytes(c), id = record(b, body)
    headers.push({ first: Number(a), type: b, id })
    bodies.set(id, body)
  }
}
const source = 'synthetic:first-admissions'
const pin = (H, list) => ({ source, H, count: list.length, root: commitment(source, H, list) })
const split = (list, width) => Array.from({ length: Math.ceil(list.length / width) },
  (_, i) => list.slice(i * width, (i + 1) * width))
const archive = { pages: split(headers, 4), laws, bodies }
// This expected digest is a fixture pin supplied to the reader separately from
// the pages. Its provenance is stipulated here. H2 and H3 below are synthetic.
const H1 = { source, H: 'H1', count: 11,
  root: '0x5da9e3c9d9622ac4e9a194b31ebd99df512a4e30d21e9586963a3d933e384897' }
const base = scan(H1, archive)
assert.deepEqual(base.gaps, [])
assert.equal(base.accepted.size, 11)
const old = run('cold.mjs', [], sample).trimEnd().split('\n').map(x => JSON.parse(x))
assert.deepEqual(old.map(({ first, type, id }) => ({ first, type, id })), headers)
assert.equal(base.edges.length, 16)
const keyAt = i => headers[i - 1].id
const member = keyAt(7) // test supplies only this key to the generic reverse query
const selected = answer(base, member)
assert.deepEqual(selected.occurrences.map(e => [e.first, e.ordinal]),
  [...Array.from({ length: 9 }, (_, i) => [8, i]), [10, 0], [11, 0]])
assert.equal(selected.sources.length, 3)
assert.deepEqual(base.edges.filter(e => e.first === 9).map(e => [e.variant, e.targetFirst]), [[2, 6]])
assert.equal(answer(base, keyAt(5)).result, 'EMPTY')
assert.equal(answer(base, hex(Buffer.alloc(32, 1))).result, 'UNKNOWN')
assert.deepEqual(scan(H1, { ...archive, pages: split(headers, 3) }).edges, base.edges)
let pairs = 0
for (const key of base.accepted.keys()) {
  const a = answer(base, key)
  const proposed = expand(base, key, a.sources)
  assert.equal(proposed.coverage, 'UNKNOWN') // even if every supplied candidate verifies
  const checked = expand(base, key, a.sources, base)
  assert.equal(checked.coverage, 'COMPLETE')
  assert.deepEqual(checked.occurrences, a.occurrences)
  pairs += a.sources.length
}
assert.equal(pairs, 8)
const pruned = selected.sources.slice(1)
const surviving = expand(base, member, pruned, base)
assert.equal(surviving.coverage, 'UNKNOWN')
assert.deepEqual(surviving.occurrences.map(e => e.first), [10, 11])
assert.throws(() => expand(base, member, [keyAt(6)]), /spurious/)
assert.throws(() => expand(base, member, selected.sources.toReversed()), /candidate-order/)
assert.deepEqual(group(selected.occurrences.slice(1)), selected.sources) // a lost repeat is invisible here

const firstPage = page(base, member, 4)
assert.deepEqual(firstPage.cursor.next, [8, 4, 4])
const resumed = page(scan(H1, archive), member, 2, firstPage.cursor)
// Resuming discards the decoded cache. The exact source must be reopened under
// the original basis. A temporary missing body preserves already delivered hits
// and the retry point, while preventing a complete resumed page.
const unavailableOnResume = scan(H1, {
  ...archive, bodies: new Map([...archive.bodies].filter(([id]) => id !== keyAt(8)))
})
const pending = { delivered: firstPage.rows.slice(), retry: firstPage.cursor }
assert.equal(answer(unavailableOnResume, member).coverage, 'UNKNOWN')
assert.throws(() => page(unavailableOnResume, member, 2, pending.retry), /cannot-page/)
assert.equal(pending.delivered.length, 4)
assert.deepEqual(pending.retry.next, [8, 4, 4])
const recovered = page(scan(H1, archive), member, 2, pending.retry)
assert.deepEqual(recovered, resumed)
const end = page(base, member, 100, resumed.cursor)
assert.equal(end.cursor, null)
assert.deepEqual([...firstPage.rows, ...resumed.rows, ...end.rows], selected.occurrences)
assert.throws(() => page(base, keyAt(2), 2, firstPage.cursor), /cursor-basis/)
const later = scan(pin('same-rows-new-H', headers), archive)
assert.throws(() => page(later, member, 1, firstPage.cursor), /cursor-basis/)
const [a, b, c] = archive.pages
for (const [pages, reason] of [[[a, c], 'count'], [[b, a, c], 'order'], [[a, a, c], 'order']]) {
  const bad = answer(scan(H1, { ...archive, pages }), member)
  assert.equal(bad.result, 'UNKNOWN')
  assert.equal(bad.gaps[0].reason, reason)
}

// A valid substitute for #8 with an empty vector. Spend those 288 bytes on a
// longer optional text. Count, ordinal, Type, parent and body length all agree.
// The changed Record ID is the only difference in the committed header list.
const replacement = { first: 8, type: headers[7].type }
const substituted = Buffer.concat([Buffer.from('000143010125', 'hex'), Buffer.from('field'),
  Buffer.alloc(288, 0x78), Buffer.of(1), bytes(keyAt(2)), Buffer.alloc(2)])
assert.equal(substituted.length, bodies.get(keyAt(8)).length)
replacement.id = record(replacement.type, substituted)
const fakeRows = headers.with(7, replacement)
const fake = { ...archive, pages: split(fakeRows, 4),
  bodies: without(bodies, keyAt(8)).set(replacement.id, substituted) }
const fooled = answer(scan(pin('H1', fakeRows), fake), member)
assert.equal(fooled.coverage, 'COMPLETE')
assert.equal(fooled.occurrences.length, 2)
assert.equal(answer(scan(H1, fake), member).gaps[0].reason, 'commitment')
function without(map, key) { const m = new Map(map); m.delete(key); return m }
function loss(changes, reason, count) {
  const result = answer(scan(H1, { ...archive, ...changes }), member)
  assert.equal(result.coverage, 'UNKNOWN')
  assert.equal(result.gaps[0].reason, reason)
  assert.equal(result.occurrences.length, count)
}
loss({ bodies: without(bodies, member) }, 'body-missing', 0)
loss({ bodies: without(bodies, keyAt(8)) }, 'body-missing', 2)
loss({ laws: without(laws, headers[7].type) }, 'law-missing', 1)
loss({ bodies: new Map(bodies).set(keyAt(8), substituted) }, 'wrong-body', 2)
loss({ laws: new Map(laws).set(headers[7].type, laws.get(headers[0].type)) }, 'wrong-law', 1)

// A new, unfamiliar law uses the same target across two slots. Its first
// field spells that exact ID in text. Only the typed references qualify.
function extend(list, data, H, law, body) {
  const type = kind(law), id = record(type, body)
  const next = [...list, { first: list.at(-1).first + 1, type, id }]
  const inputs = { pages: split(next, 3), laws: new Map(data.laws).set(type, law),
    bodies: new Map(data.bodies).set(id, body) }
  return { list: next, inputs, result: scan(pin(H, next), inputs) }
}
const secondLaw = Buffer.concat([Buffer.from('4e01030161010a01620401', 'hex'),
  bytes(headers[6].type), Buffer.from('f001630501', 'hex'), bytes(headers[6].type)])
const secondBody = Buffer.concat([Buffer.from([0, 66]), Buffer.from(member),
  Buffer.of(1), bytes(member), Buffer.of(0, 2), bytes(member), bytes(member)])
const H2 = extend(headers, archive, 'H2', secondLaw, secondBody)
const next = answer(H2.result, member)
assert.equal(next.coverage, 'COMPLETE')
assert.deepEqual(next.occurrences.slice(11).map(point), [[12, 10, 0], [12, 240, 0], [12, 240, 1]])
assert.equal(next.sources.length, 4)
assert.deepEqual(expand(H2.result, member, next.sources, H2.result).occurrences, next.occurrences)
assert.throws(() => page(H2.result, member, 1, firstPage.cursor), /cursor-basis/)
const H3 = extend(H2.list, H2.inputs, 'H3', Buffer.from('4e0101017806', 'hex'), bytes(member))
const incomplete = answer(H3.result, member)
assert.deepEqual(incomplete.gaps, [{ first: 13, reason: 'unsupported-operation' }])
assert.equal(incomplete.coverage, 'UNKNOWN')
assert.equal(incomplete.result, 'FOUND')
assert.deepEqual(incomplete.occurrences, next.occurrences)
assert.equal(answer(H3.result, keyAt(5)).result, 'UNKNOWN')
assert.throws(() => page(H3.result, member, 2), /cannot-page/)

const target = values.member?.toLowerCase() ?? member
const result = answer(base, target)
// Compare a real supplied-set inventory emitted by Discovery.t.sol. The source
// ledger and closed snapshot are trusted here. Each exact key is rederived.
// Only the occurrence structure is comparable to the law-only sample since the
// current descriptor carrier changes both Type and Record identities.
function ledgerInventory(file) {
  const lines = readFileSync(file, 'utf8').trimEnd().split('\n')
  const archive = { laws: new Map(), bodies: new Map(), pages: [], descriptors: new Map() }
  const ordinals = [], recorded = [], rows = []
  const word = value => Buffer.from(value.toString(16).padStart(64, '0'), 'hex')
  for (const line of lines) {
    const [mode, a, b, c] = line.split(' ')
    if (mode === 'I') {
      recorded.push(a)
      continue
    }
    if (mode === 'D') {
      const d = bytes(a)
      const padded = Buffer.alloc((32 - d.length % 32) % 32)
      const shape = K(K('efs/described-shape/1'), word(64), word(d.length), d, padded)
      const type = hex(K(K('efs/type/1'), shape, K(word(32), word(0)), d.subarray(66, 98)))
      const law = d.subarray(134 + d[13])
      assert.equal(law.length, d.readUInt16BE(130))
      assert(!archive.descriptors.has(type))
      archive.descriptors.set(type, d)
      archive.laws.set(type, law)
      continue
    }
    assert.equal(mode, 'R')
    const body = bytes(c), id = record(b, body)
    rows.push({ first: Number(a), type: b, id })
    ordinals.push(Number(a))
    archive.bodies.set(id, body)
  }
  // The second reader sees no expected Record ID columns.
  const feed = lines.filter(line => !line.startsWith('I ')).join('\n') + '\n'
  const cold = run('cold.mjs', [], feed).trimEnd().split('\n').map(line => JSON.parse(line))
  assert.deepEqual(cold.map(({ first, type, id }) => ({ first, type, id })), rows)
  assert.deepEqual(rows.map(row => row.id), recorded)
  assert.equal(archive.laws.size, 7)
  assert.equal(rows.length, 11)
  archive.pages = split(rows, 2)
  const local = scan(pin('trusted-stopped-fixture', rows), archive)
  assert.deepEqual(local.gaps, [])
  const geometry = (edges, firsts) => edges.map(e => [firsts.indexOf(e.first), e.slot,
    e.role, e.op, e.ordinal, e.variant, firsts.indexOf(e.targetFirst)])
  assert.deepEqual(geometry(local.edges, ordinals), geometry(base.edges, headers.map(r => r.first)))
  for (const e of local.edges) {
    const [, role, value] = cold[ordinals.indexOf(e.first)].fields.find(([slot]) => slot === e.slot)
    assert.equal(role, e.role)
    assert.equal(Array.isArray(value) ? value[e.ordinal] : value, e.target)
  }
  const lake = rows[6].id
  const hits = answer(local, lake)
  assert.equal(hits.coverage, 'COMPLETE')
  assert.equal(hits.occurrences.length, 11)
  assert.equal(hits.sources.length, 3)
  const start = page(local, lake, 4)
  const finish = page(scan(local.basis, archive), lake, 9, start.cursor)
  assert.deepEqual([...start.rows, ...finish.rows], hits.occurrences)
  assert.equal(finish.cursor, null)
  assert.equal(ordinals[7], ordinals[6] + 1)
  if (values.json) console.log(JSON.stringify({ rows, edges: local.edges }, null, 2))
  else console.log('Ledger export passed. 7 descriptor Types, 11 exact Records, 16 ordered occurrences, 11 hits in 3 sources.')
}

if (values.ledger) {
  ledgerInventory(values.ledger)
  process.exitCode = 0
} else if (values.json) {
  console.log(JSON.stringify({ basis: H1, target, ...result, all: base.edges }, null, 2))
} else {
  console.log('H1: 11 first admissions, 16 typed occurrences, 8 target/source pairs. All expansions agree.')
  console.log(target, result.coverage, result.result, result.sources.length, 'sources,',
    result.occurrences.length, 'occurrences')
  console.log('H1 faults: 2 surviving postings hide 9 occurrences. A legal substitution keeps count, order, Type and length.')
  console.log('H2: one unfamiliar source adds 3 hits across 2 slots. H3: 14 verified hits, coverage UNKNOWN.')
  console.log('Missing evidence, reordered pages and stale cursors refused. Use --json for ordered evidence.')
  console.log('Mid-vector cache eviction: 4 delivered hits retained, same-basis retry resumes at occurrence 4.')
}
