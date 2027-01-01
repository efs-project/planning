// Node 26. Synthetic admitted facts, complete G1 snapshots and authenticated
// ancestry are inputs. This checks sponsored scalar coverage only. No RPC,
// execution, metering, proof verification or claim of historical delivery.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'

// Installed after genesis. Field 1 = Optional Text, 2 = Optional UInt(1).
// The fixture uses only short ASCII. Values are canonical present bytes in
// hex, including the Text length, excluding the Optional tag. Keys stand in
// for exact IDs. A separate field outside the profile distinguishes editions.
const T = 'Note', profile = 'Note/1=,2='
const pub = (id, text, number, type = T) => ({ op: 'PUBLISH', type, id, text, number })
const hash = hex => createHash('keccak-256').update(Buffer.from(hex, 'hex')).digest('hex')
const postingsKey = (field, bytes) => `${profile}/${field}/${hash(bytes)}`

// Independent control over raw publications at H. Derive first admission
// without any G1 pointers, cursors, encoded values or posting keys.
const history = []
function replay(H) {
  const first = new Set(), hits = []
  let admission = 0
  for (const publication of history.slice(0, H.publications)) {
    for (const effect of publication) {
      admission++
      if (effect.op !== 'PUBLISH' || effect.type !== T || first.has(effect.id)) continue
      first.add(effect.id)
      if (effect.text !== undefined) hits.push([admission, 1, effect.text])
      if (effect.number !== undefined) hits.push([admission, 2, effect.number])
    }
  }
  return { hits, count: first.size }
}

// Fixture source. Each block ends at idle. Prefix tokens are symbolic
// authenticated identities shared across verified generation replacements.
// They model the proof premise, not a proposed G1 storage format.
const chain = [], exact = [], seen = new Set(), prefixes = [Symbol('empty')]
let high = 0
function block(effects = [], generation = chain.at(-1)?.generation ?? 1) {
  if (effects.length) history.push(effects)
  for (const e of effects) {
    high++
    if (e.op !== 'PUBLISH' || e.type !== T || seen.has(e.id)) continue
    seen.add(e.id)
    const fields = {}
    if (e.text !== undefined) {
      const utf8 = Buffer.from(e.text)
      assert(utf8.length < 128)
      fields[1] = Buffer.concat([Buffer.of(utf8.length), utf8]).toString('hex')
    }
    if (e.number !== undefined) fields[2] = Buffer.of(e.number).toString('hex')
    exact.push({ firstAdmission: high, fields })
    prefixes.push(Symbol(e.id))
  }
  const cut = {
    origin: 'Realm', branch: 'A', block: chain.length, hash: 'A/' + chain.length,
    generation, recipe: 'G1/exact/Note', complete: true, parity: true,
    publications: history.length, high, count: exact.length,
    prefix: i => i <= cut.count ? prefixes[i] : undefined,
    row: i => i < cut.count ? exact[i] : undefined
  }
  chain.push(cut)
  return cut
}

// No global log scan in the sponsored path. Require an authenticated source
// snapshot and append-only prefix continuity even at equal counts.
function extendsCut(old, next) {
  return old.complete && next.complete && old.origin === next.origin &&
    old.branch === next.branch && old.recipe === next.recipe &&
    old.block <= next.block && chain[old.block]?.hash === old.hash &&
    chain[next.block]?.hash === next.hash &&
    (old.generation === next.generation || next.parity) &&
    old.count <= next.count && old.prefix(old.count) === next.prefix(old.count)
}

// A fresh build pins a complete H. One model step consumes one exact row.
// Staged postings are private to the build until the entire cut seals at J.
// A private set stands for the verified builder's immutable seal table.
const seals = new WeakSet()
let builds = 0
function start(H, previous) {
  if (previous) {
    assert(seals.has(previous), 'unsealed prefix')
    assert(extendsCut(previous.H, H))
  }
  assert(H.complete)
  return { id: ++builds, previous, H, next: previous?.H.count ?? 0, rows: previous?.rows.slice() ?? [], payers: [] }
}
const cursor = b => [b.id, profile, b.H.origin, b.H.hash, b.H.generation, b.next].join('|')
function advance(b, expected, budget, payer, J) {
  if (expected !== cursor(b) || b.seal) return 'STALE'
  if (!extendsCut(b.H, J) || (b.previous && !extendsCut(b.previous.J, J))) return 'UNKNOWN'
  if (budget <= 0) return 'UNFUNDED'
  const end = Math.min(b.H.count, b.next + budget)
  while (b.next < end) {
    const r = b.H.row(b.next)
    if (!r) return 'UNKNOWN'
    for (const field of [1, 2]) {
      const bytes = r.fields[field]
      if (bytes !== undefined) b.rows.push({
        key: postingsKey(field, bytes), field, ordinal: b.next, first: r.firstAdmission
      })
    }
    b.next++ // also for a Record with all sponsored fields absent
    b.payers.push(payer)
  }
  if (b.next < b.H.count) return 'MORE'
  b.seal = Object.freeze({ H: b.H, J, rows: Object.freeze(b.rows.map(r => Object.freeze({...r}))) })
  seals.add(b.seal)
  return 'SEALED'
}

// A view built at J can answer an earlier H as retrospective evidence.
// A later source cut with the same verified exact prefix needs no new scan.
// Never use this answer for live support, authorship or head state.
function read(seal, H, observed) {
  if (!seals.has(seal) || !extendsCut(seal.J, observed) ||
      !extendsCut(H, observed)) return 'UNKNOWN'
  const prefix = H.block < seal.H.block ? extendsCut(H, seal.H) : extendsCut(seal.H, H)
  if (!prefix) return 'UNKNOWN'
  if (H.count > seal.H.count) return 'BEHIND'
  const hits = []
  for (const { key, field, ordinal, first } of seal.rows) {
    if (ordinal >= H.count) continue
    const row = H.row(ordinal)
    const bytes = row?.fields[field]
    if (bytes === undefined || row.firstAdmission !== first ||
        postingsKey(field, bytes) !== key) return 'UNKNOWN'
    const raw = Buffer.from(bytes, 'hex')
    hits.push([first, field, field === 1 ? raw.subarray(1).toString('utf8') : raw[0]])
  }
  return { hits, count: H.count }
}
function compare(seal, H, observed) {
  assert.deepEqual(read(seal, H, observed), replay(H))
}

const early = block([pub('a', 'a', 0), pub('a', 'a', 0)])
const sponsored = block() // directory added after initial admissions
const initial = start(early)
assert.equal(advance(initial, cursor(initial), 1, 'Alice', sponsored), 'SEALED')
compare(initial.seal, early, sponsored)
assert.equal(read(initial.seal, early, early), 'UNKNOWN') // no backdated availability

const H = block([pub('b'), pub('c', ''), pub('d', undefined, 0), { op: 'BIND', id: 'd' }])
const build = start(H, initial.seal)
const stale = cursor(build)
assert.equal(advance(build, stale, 2, 'Alice', H), 'MORE')
assert.equal(read(build.seal, H, H), 'UNKNOWN')
compare(initial.seal, early, H)
assert.equal(read(initial.seal, H, H), 'BEHIND')
assert.equal(advance(build, stale, 1, 'Bob', H), 'STALE')
const paused = cursor(build)
assert.equal(advance(build, paused, 0, 'Bob', H), 'UNFUNDED')
assert.equal(cursor(build), paused)

// The ledger keeps moving. Same-Type reissue and loss of support change
// no inventory. A switch to a verified replacement preserves the prefix.
block([{ op: 'REUSE', id: 'a' }, { op: 'WITHDRAW', issuance: 1 },
       { op: 'UNBIND' }, { op: 'RELEASE' }])
const traffic = i => block([pub('other-' + i, 'a', 0, 'Other')])
for (let i = 0; i < 100; i++) traffic(i)
const J = block([], 2)
assert.throws(() => start(J, build), /unsealed prefix/)
const fake = {H, J, rows:build.rows}
assert.throws(() => start(J, fake), /unsealed prefix/)
assert.equal(read(fake, H, J), 'UNKNOWN')
const separate = start(H, initial.seal)
assert.equal(advance(separate, stale, 2, 'Bob', J), 'STALE')
assert.equal(advance(build, paused, 1, 'Bob', { ...J, parity: false }), 'UNKNOWN')
assert.equal(advance(build, paused, 1, 'Bob', J), 'SEALED')
assert.deepEqual(build.payers, ['Alice', 'Alice', 'Bob'])
compare(build.seal, H, J)
compare(build.seal, J, J)
assert.deepEqual(replay(J).hits, [[1, 1, 'a'], [1, 2, 0], [4, 1, ''], [5, 2, 0]])
for (const fault of [{ branch: 'B' }, { hash: 'fork' }, { complete: false },
                     { prefix: () => Symbol('different') }, { recipe: 'wrong' },
                     { row: () => undefined }, { parity: false }]) {
  assert.equal(read(build.seal, { ...J, ...fault }, J), 'UNKNOWN')
}

// No posting changed, yet the unexamined first admission blocks COMPLETE.
const absent = block([pub('e')])
assert.deepEqual(replay(absent).hits, replay(J).hits)
assert.equal(read(build.seal, absent, absent), 'BEHIND')
const historical = start(H, build.seal)
assert.equal(advance(historical, cursor(historical), 1, 'Bob', H), 'UNKNOWN')
const tail = start(absent, build.seal)
assert.equal(advance(tail, cursor(tail), 0, 'Bob', absent), 'UNFUNDED')
const later = block([pub('f', 'a'), pub('g', '', 0)])
assert.equal(advance(tail, cursor(tail), 1, 'Carol', later), 'SEALED')
compare(tail.seal, absent, later)
assert.equal(read(tail.seal, later, later), 'BEHIND')
const last = start(later, tail.seal)
for (let i = 100; i < 102; i++) {
  const now = traffic(i)
  assert.equal(advance(last, cursor(last), 1, 'Carol', now), i === 100 ? 'MORE' : 'SEALED')
}
const end = chain.at(-1)
compare(last.seal, later, end)
compare(last.seal, end, end)
compare(last.seal, early, end)
compare(last.seal, H, end)
compare(last.seal, absent, end)
assert.equal(read(last.seal, { ...H, hash:'other' }, end), 'UNKNOWN')
const scanned = [initial, build, tail, last].reduce((n, b) => n + b.payers.length, 0)
assert.equal(scanned, replay(end).count)
console.log(`Sponsor OK. ${scanned} exact rows, ${last.seal.rows.length} postings, ${high} admissions. ` +
  'Interruption, takeover, generation, branch, funding and historical cuts checked.')
