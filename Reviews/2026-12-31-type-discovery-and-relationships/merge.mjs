#!/usr/bin/env node
// A finite, one-checkpoint data-structure model. Inputs stipulate the inventories.
// Cursors are trusted local state. This model supplies no chain authentication.
import assert from 'node:assert/strict'

const COMPLETE = 'COMPLETE'
const UNKNOWN = 'UNKNOWN'
const copy = value => structuredClone(value)
const identity = row => JSON.stringify([row.source, row.id])

function compare(a, b) {
  // Toy ASCII source order, then newest first within each source. Admission
  // ordinals do not establish a single chronology across different chains.
  if (a.source !== b.source) return a.source < b.source ? -1 : 1
  if (a.first !== b.first) return b.first - a.first
  return a.id === b.id ? 0 : a.id < b.id ? -1 : 1
}

function basisOf(scope, streams) {
  return JSON.stringify({
    sources: scope.sources,
    memberPin: scope.memberPin,
    membershipComplete: scope.membershipComplete,
    order: 'source/first-admission-desc/id',
    streams: streams.map(({ key, source, type, claims }) => ({ key, source, type, claims }))
  })
}

function mergePage(scope, streams, limit, cursor, fetchSize = 2) {
  assert(Number.isSafeInteger(limit) && limit > 0)
  assert(Number.isSafeInteger(fetchSize) && fetchSize > 0)
  const basis = basisOf(scope, streams)
  if (cursor) assert.equal(cursor.basis, basis, 'cursor basis changed')
  const states = cursor ? copy(cursor.states) : streams.map(({ key }) => ({
    key, next: 0, buffer: [], done: false
  }))
  assert.equal(states.length, streams.length)

  function fill(i) {
    const state = states[i]
    const stream = streams[i]
    assert.equal(state.key, stream.key)
    if (state.buffer.length || state.done) return true
    if (stream.available === false) return false
    const page = stream.rows.slice(state.next, state.next + fetchSize)
    state.buffer.push(...copy(page))
    state.next += page.length
    state.done = state.next === stream.rows.length
    return true
  }

  const rows = []
  let gap = false
  while (rows.length < limit) {
    // Every stream must expose a next row or prove exhaustion before choosing
    // the next global row. An unreadable stream could outrank every known row.
    const readable = states.map((_, i) => fill(i))
    if (readable.some(value => !value)) { gap = true; break }
    const heads = states.flatMap((state, i) => state.buffer.length
      ? [{ i, row: state.buffer[0] }] : [])
    if (!heads.length) break
    heads.sort((a, b) => compare(a.row, b.row))
    const selected = heads[0].row
    const selectedKey = identity(selected)
    const claims = new Set()
    for (const { i, row } of heads) {
      if (identity(row) !== selectedKey) continue
      assert.equal(row.first, selected.first, 'one Record has conflicting first admissions')
      assert.equal(row.type, selected.type, 'one Record has conflicting exact Types')
      for (const claim of streams[i].claims) claims.add(claim)
      states[i].buffer.shift()
    }
    rows.push({ ...selected, claims: [...claims].sort() })
  }

  const exhausted = states.every(state => state.done && !state.buffer.length)
  // This fixture expects at least one inventoried member per requested source.
  // A production query can also carry an independently verified empty scope.
  const covered = scope.sources.every(s => streams.some(item => item.source === s.source))
  const membershipCoverage = scope.membershipComplete && covered ? COMPLETE : UNKNOWN
  const queryCoverage = gap || membershipCoverage === UNKNOWN ? UNKNOWN
    : exhausted ? COMPLETE : 'PARTIAL'
  return {
    rows,
    membershipCoverage,
    queryCoverage,
    pageComplete: !gap && membershipCoverage === COMPLETE
      && (rows.length === limit || exhausted),
    rowsProvisional: membershipCoverage !== COMPLETE,
    exhausted,
    cursor: exhausted ? null : { basis, states }
  }
}

const scope = {
  sources: [{ source: 'A', H: 'block-A-1' }],
  memberPin: 'family-members-1',
  membershipComplete: true
}
const row = (first, type, source = 'A', id = `record-${first}`) => ({ first, type, source, id })
const stream = (key, type, ordinals, claims = [`claim-${key}`]) => ({
  key, source: 'A', type, claims,
  rows: ordinals.map(first => row(first, type))
})
const streams = [stream('one', 'Note/1', [12, 9]),
  stream('two', 'Note/2', [11, 6]), stream('three', 'Note/3', [10, 8])]
const ordinals = page => page.rows.map(item => item.first)

const first = mergePage(scope, streams, 2)
assert.deepEqual(ordinals(first), [12, 11])
assert.equal(first.queryCoverage, 'PARTIAL')
assert(first.pageComplete)
assert(first.cursor.states.every(state => state.next === 2 && state.done))
assert.equal(first.cursor.states.reduce((n, state) => n + state.buffer.length, 0), 4)
const second = mergePage(scope, streams, 2, first.cursor)
const third = mergePage(scope, streams, 2, second.cursor)
assert.deepEqual([ordinals(first), ordinals(second), ordinals(third)],
  [[12, 11], [10, 9], [8, 6]])
assert.equal(third.cursor, null)
assert.equal(third.queryCoverage, COMPLETE)
assert(third.exhausted)

const changedSize = mergePage(scope, streams, 3, first.cursor, 1)
assert.deepEqual(ordinals(changedSize), [10, 9, 8])
assert.deepEqual(ordinals(mergePage(scope, streams, 1, changedSize.cursor)), [6])

const unavailable = streams.map((value, i) => i === 1 ? { ...value, available: false } : value)
const stopped = mergePage(scope, unavailable, 2)
assert.deepEqual(stopped.rows, [])
assert.equal(stopped.queryCoverage, UNKNOWN)
assert.equal(stopped.pageComplete, false)
assert.equal(stopped.exhausted, false)
assert.deepEqual(ordinals(mergePage(scope, streams, 2, stopped.cursor)), [12, 11])

const incomplete = mergePage({ ...scope, membershipComplete: false }, streams, 20)
assert.deepEqual(ordinals(incomplete), [12, 11, 10, 9, 8, 6])
assert(incomplete.exhausted)
assert.equal(incomplete.pageComplete, false)
assert.equal(incomplete.rowsProvisional, true)
assert.equal(incomplete.membershipCoverage, UNKNOWN)
assert.equal(incomplete.queryCoverage, UNKNOWN)

const repeatedClaims = [stream('catalogue-a', 'Note/1', [12], ['alice-membership']),
  stream('catalogue-b', 'Note/1', [12], ['bob-membership'])]
const unique = mergePage(scope, repeatedClaims, 10)
assert.equal(unique.rows.length, 1)
assert.deepEqual(unique.rows[0].claims, ['alice-membership', 'bob-membership'])

const twoSources = { ...scope, sources: [...scope.sources, { source: 'B', H: 'block-B-9' }] }
const copied = copy(repeatedClaims.slice(0, 1))
copied.push({ key: 'copy', source: 'B', type: 'Note/1', claims: ['b-membership'],
  rows: [row(12, 'Note/1', 'B', 'record-12')] })
const distinct = mergePage(twoSources, copied, 10)
assert.equal(distinct.rows.length, 2)
assert.deepEqual(distinct.rows.map(item => item.source), ['A', 'B'])

const sourceMissing = mergePage(twoSources, copied.slice(0, 1), 10)
assert.equal(sourceMissing.rows.length, 1)
assert.equal(sourceMissing.queryCoverage, UNKNOWN)
assert.equal(sourceMissing.rowsProvisional, true)
assert.equal(sourceMissing.pageComplete, false)

for (const changed of [
  { ...scope, sources: [{ source: 'B', H: 'block-A-1' }] },
  { ...scope, sources: [{ source: 'A', H: 'block-A-2' }] },
  { ...scope, memberPin: 'family-members-2' }
]) assert.throws(() => mergePage(changed, streams, 2, first.cursor), /cursor basis changed/)

console.log('Merge passed: [12,11] [10,9] [8,6], four buffered rows retained after page one.')
console.log('Changed page size, retry, incomplete membership, provenance and source-qualified deduplication passed.')
console.log('Changed source, checkpoint or member pin invalidates continuation. Missing rank leaves coverage UNKNOWN.')
