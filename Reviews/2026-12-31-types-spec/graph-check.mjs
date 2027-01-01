// Node 26 with native keccak-256. Synthetic G1 comparison over trusted local
// decoded facts. The separate wire reader checks actual bodies. No RPC or SDK.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const hex = s => Buffer.from(s, 'hex')
const key = n => n.toString(16).padStart(64, '0')
const K = b => createHash('keccak-256').update(b).digest()
const H = (label, x) => K(Buffer.concat([K(Buffer.from(label, 'ascii')), hex(x)])).toString('hex')
function U(n) {
  let x = BigInt(n), out = ''
  assert(x >= 0n)
  do {
    const b = Number(x & 127n)
    x >>= 7n
    out += (b | (x ? 128 : 0)).toString(16).padStart(2, '0')
  } while (x)
  return out
}
const B = x => U(x.length / 2) + x
const T = key(1), N = key(2), A = key(3), R = key(4), S = key(5)
const fields = new Map([[T, [1, 2, 128]], [N, [1, 2, 128]]])
function profile(type, ids, mode = 1) {
  assert((!ids.length || fields.has(type)) && mode === 1)
  ids.forEach((id, i) => {
    assert(fields.get(type).includes(id) && id > (ids[i - 1] ?? 0))
  })
  const bytes = '01' + type + U(ids.length) + ids.map(id => U(id) + '01').join('')
  return { type, ids, bytes, id: H('efs.graph.profile.1', bytes) }
}
function genesis(proposals, budget = 3) {
  const table = {}
  for (const { type, ids } of proposals) {
    assert(ids.length)
    const ids2 = [...new Set([...(table[type]?.ids ?? []), ...ids])].sort((a, b) => a - b)
    assert(ids2.length <= budget)
    table[type] = profile(type, ids2)
  }
  const types = Object.keys(table).sort()
  const bytes = '01' + U(types.length) + types.map(t => B(table[t].bytes)).join('')
  return { table, bytes, id: H('efs.graph.map.1', bytes) }
}
const P = profile(T, [1, 128]), Q = profile(T, [2, 128])
assert.equal(P.bytes, '01' + T + '020101800101')
assert.equal(genesis([]).bytes, '0100')
const map = genesis([P, Q])
assert.deepEqual(genesis([Q, P, Q]), map)
assert.deepEqual(map.table[T].ids, [1, 2, 128])
assert.equal(map.id, 'e73173339d5b753021e6eb0d1dcd23f58d5c67351b35c3a74e1e4f897cb4da3a')
assert.throws(() => genesis([P, Q], 2))
assert.throws(() => profile(T, [128, 1]))
assert.throws(() => profile(T, [1, 1]))
assert.throws(() => profile(T, [1], 2))
assert.throws(() => profile(T, [3]))
const obligations = t => map.table[t] ?? profile(t, [])
const sponsored = {}
function sponsor(type, p) {
  assert(type === p.type && p.ids.length)
  if (obligations(type).id === p.id) return obligations(type)
  return sponsored[p.id] ??= p
}
const before = obligations(N)
assert.throws(() => sponsor(N, Q))
const late = sponsor(N, profile(N, Q.ids))
assert.equal(sponsor(N, late), late)
assert.deepEqual(obligations(N), before)

// Fixture facts use the canonical field bytes as hex. The extractor's path,
// ordinal and target are supplied so omission can be tested independently.
const incoming = '01/' + A, typeLink = '02/' + T
const edges = [
  { path: '02010303', target: incoming },
  ...Array.from({length: 9}, (_, i) => ({ path: '02010404' + U(i), target: incoming })),
  { path: '02010503', target: typeLink }
].map((e, ordinal) => ({...e, ordinal}))
const publish = (id, type, values, links) => ({op:'PUBLISH', id, type, values, links})
const log = [
  [publish(A, T, {1:'00', 128:'00'}, [])],
  [publish(R, N, {2:'00', 128:'01'}, edges), {op:'BIND'}],
  [{op:'REUSE', id:R}, {op:'UNBIND'}, {op:'RELEASE'}, {op:'WITHDRAW', issuance:2}]
]
const scope = { origin:'realm', branch:'left', registrations:2, recipe:'G1', map:map.id }
function start(generation, extra = null, basis = scope) {
  return { ...basis, generation, extra, pub:0, leaf:0, phase:'effect', i:0,
           through:0, done:0, seen:[], lists:{} }
}
const cursor = b => JSON.stringify([b.generation, b.extra?.id, b.pub, b.leaf, b.phase, b.i])
function coverage(b, expected, publications = log) {
  if (Object.entries(expected).some(([k, v]) => b[k] !== v)) return 'UNKNOWN'
  if (b.phase !== 'effect' || b.leaf || b.through !== b.done) return 'UNKNOWN'
  return b.pub === publications.length ? 'COMPLETE' : 'BEHIND'
}
const scalar = (p, f, v) => 'eq/' + p.id + '/' + f + '/' + K(hex(v)).toString('hex')
function append(b, list) {
  const a = b.lists[list] ??= []
  if (a.at(-1) !== b.done + 1) a.push(b.done + 1)
}
function step(b, publications) {
  const pub = publications[b.pub], e = pub[b.leaf]
  if (b.phase === 'effect' && e.op === 'PUBLISH' && !b.seen.includes(e.id)) {
    b.seen.push(e.id)
    if (!b.extra) append(b, 'exact/' + e.type)
    b.phase = 'edge'
    return
  }
  if (b.phase === 'edge') {
    if (b.i < e.links.length) {
      const occurrence = e.links[b.i++]
      if (!b.extra) append(b, occurrence.target)
      return
    }
    b.phase = 'scalar'
    b.i = 0
    return
  }
  if (b.phase === 'scalar') {
    const p = b.extra ?? obligations(e.type)
    if (e.type === p.type && b.i < p.ids.length) {
      const f = p.ids[b.i++], v = e.values[f]
      if (v !== undefined) append(b, scalar(p, f, v))
      return
    }
  }
  // Every effect advances the frontier. Only completed publications seal.
  b.phase = 'effect'
  b.i = 0
  b.done++
  if (++b.leaf === pub.length) {
    b.pub++
    b.leaf = 0
    b.through = b.done
  }
}
function advance(b, expected, budget, publications = log) {
  assert.equal(cursor(b), expected)
  assert(Number.isSafeInteger(budget) && budget > 0)
  while (b.pub < publications.length && budget--) step(b, publications)
}
function finish(b, budget, publications = log) {
  while (b.pub < publications.length) advance(b, cursor(b), budget, publications)
}
function interrupted(b) {
  while (!(b.pub === 1 && b.phase === 'edge' && b.i === 5)) advance(b, cursor(b), 1)
  assert.equal(coverage(b, scope), 'UNKNOWN')
  assert.equal(b.through, 1)
  const old = cursor(b)
  advance(b, old, 1)
  const copy = structuredClone(b)
  assert.throws(() => advance(b, old, 1))
  assert.deepEqual(b, copy)
  return JSON.parse(JSON.stringify(b)) // a different caller resumes
}
const live = start(1)
finish(live, 100)
const candidate = interrupted(start(2)), backfill = interrupted(start(3, late))
finish(candidate, 2)
assert.deepEqual(live.lists, candidate.lists)
assert.equal(coverage(candidate, {...scope, generation:1}), 'UNKNOWN')
assert.equal(coverage(candidate, {...scope, branch:'right'}), 'UNKNOWN')
assert.equal(coverage(candidate, {...scope, registrations:3}), 'UNKNOWN')
assert.equal(coverage(candidate, {...scope, recipe:'other'}), 'UNKNOWN')
log.push([publish(S, N, {2:'00'}, [edges[0]])])
finish(live, 100)
function switchable(a, b) {
  return a.generation !== b.generation && !a.extra && !b.extra &&
    [a, b].every(g => coverage(g, scope) === 'COMPLETE')
}
assert.equal(coverage(candidate, scope), 'BEHIND')
assert(!switchable(live, candidate))
finish(candidate, 3)
finish(backfill, 4)
assert(switchable(live, candidate))
assert.deepEqual(live.lists, candidate.lists)
assert.equal(coverage(backfill, scope), 'COMPLETE')
assert.equal(backfill.through, log.flat().length)
assert(!switchable(live, backfill))
assert.deepEqual(backfill.lists[scalar(late, 2, '00')], [2, 8])
assert.deepEqual(backfill.lists[scalar(late, 128, '01')], [2])
assert.equal(live.lists[scalar(late, 2, '00')], undefined)
assert.deepEqual(live.lists[scalar(map.table[T], 1, '00')], [1])
assert.deepEqual(live.lists[scalar(map.table[T], 128, '00')], [1])
assert.equal(live.lists[scalar(map.table[T], 2, '00')], undefined)
assert.deepEqual(live.lists['exact/' + N], [2, 8])
assert.deepEqual(live.lists[incoming], [2, 8])
assert.deepEqual(live.lists[typeLink], [2])

// Independent full scan versus expanding only candidate first admissions.
function occurrences(facts, postings, target) {
  return postings.flatMap(n => facts[n - 1].links.filter(e => e.target === target)
    .map(e => [n, e.ordinal, e.path]))
}
const facts = log.flat()
const all = facts.flatMap((e, i) => e.op === 'PUBLISH' ? [i + 1] : [])
const expected = occurrences(facts, all, incoming)
assert.equal(expected.length, 11)
assert.deepEqual(occurrences(facts, live.lists[incoming], incoming), expected)
assert.notDeepEqual(occurrences(facts, [8], incoming), expected)
console.log('G1 synthetic checks passed. 11 occurrences, 2 candidates, 8 admissions.')
console.log('P', P.id, 'Q', Q.id, 'union map', map.id, 'late profile', late.id)

// Compare every target in the published vectors with a brute-force scan.
// Inputs are the expected coordinates independently checked by reader.mjs.
// A row here exercises projection even if it needs additional program checks.
const v = JSON.parse(readFileSync(new URL('./vectors.json', import.meta.url), 'utf8'))
const rows = v.records.map(r => publish(r.record, r.type, {}, r.edges.map(e => ({
  ordinal:e.ordinal, path:e.path, target:U(e.kind) + '/' + e.target
}))))
const source = { ...scope, origin:'wire-fixture', registrations:v.types.length }
const stream = rows.map(row => [row])
const index = start(4, null, source)
finish(index, 1, stream)
assert.equal(coverage(index, source, stream), 'COMPLETE')
const unique = rows.flatMap((r, i) => rows.findIndex(t => t.id === r.id) === i ? [i + 1] : [])
const targets = new Set(rows.flatMap(r => r.links.map(e => e.target)))
assert(targets.size && unique.length)
let pairs = 0, hits = 0
for (const target of targets) {
  const candidates = index.lists[target]
  const scan = occurrences(rows, unique, target)
  assert.deepEqual(candidates, [...new Set(scan.map(([n]) => n))])
  assert.deepEqual(occurrences(rows, candidates, target), scan)
  pairs += candidates.length
  hits += scan.length
}
assert(hits > pairs)
assert.deepEqual(Object.keys(index.lists).filter(k => !k.startsWith('exact/')).sort(), [...targets].sort())
console.log('Wire projections:', unique.length, 'Records,', pairs, 'pairs,', hits, 'occurrences.')
