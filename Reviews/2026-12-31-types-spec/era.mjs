// Synthetic control history and static policy. Symbolic identities stand for
// independently authenticated rows, cuts and receipts on one branch. No VM,
// signature, proof verification, gas measurement or network access.
import assert from 'node:assert/strict'

function realm() {
  const enrolled = { id: Symbol('enroll'), previous: null, n: 1, state: 'MANAGED' }
  return { execution: 'A', nonce: 0, book: [enrolled], staged: null }
}
function stage(s) {
  s.staged = { from: s.execution, to: 'B', book: s.book, start: s.book.at(-1) }
}
function stop(s) {
  const old = s.book.at(-1)
  s.book.push({ id: Symbol('stop'), previous: old.id, n: old.n + 1, state: 'STOPPED' })
}
function continuity(start, rows, end) {
  let last = start
  for (const row of rows) {
    if (row.previous !== last.id || row.n !== last.n + 1) return 'UNKNOWN'
    last = row
  }
  return last.id === end?.id ? 'CONTINUOUS' : 'UNKNOWN'
}

// The component review stays fixed. The separate comparison must still
// match the live book at the atomic exit, even for a rollback.
function compare(s, route) {
  return { route, stage: s.staged, head: s.book.at(-1), rows: s.book.slice(s.staged.start.n) }
}
function exit(s, review) {
  const pending = s.staged
  if (!pending || pending !== review.stage || pending.from !== s.execution ||
      pending.book !== s.book || review.head.id !== s.book.at(-1).id) return 'STALE'
  if (continuity(pending.start, review.rows, review.head) !== 'CONTINUOUS') return 'GAP'
  if (review.route === 'activate') s.execution = pending.to
  else assert.equal(review.route, 'rollback')
  s.staged = null
  return 'OK'
}
for (const route of ['activate', 'rollback']) {
  const s = realm()
  stage(s)
  const stale = compare(s, route)
  stop(s) // Independent recovery remains available while ordinary writes pause.
  const fresh = compare(s, route)
  const twin = realm()
  stop(twin)
  assert.equal(twin.book.at(-1).n, fresh.head.n)
  assert.equal(exit(s, stale), 'STALE')
  assert.equal(exit(s, { ...fresh, head: twin.book.at(-1) }), 'STALE')
  assert.equal(exit(s, { ...fresh, rows: [] }), 'GAP')
  assert.equal(exit(s, { ...fresh, rows: twin.book.slice(1) }), 'GAP')
  assert.equal(exit({ ...s, book: [...s.book] }, fresh), 'STALE')
  assert.equal(s.execution, 'A')
  assert.equal(exit(s, fresh), 'OK')
  assert.equal(s.execution, route === 'activate' ? 'B' : 'A')
  assert.equal(s.book, fresh.stage.book)
  assert.equal(s.book.at(-1).state, 'STOPPED')
  assert.equal(s.nonce, 0)
}

// A different timeline. A fixed read-only policy checks an external flag
// and needs one operation within a fixed allowance. Costs are invented.
const early = { name: 'early', first: 1, end: 10, cost: 1 }
const late = { name: 'late', first: 10, end: 20, cost: 2 }
const deployment = { execution: 'A', policy: 'check flag', allowance: 1 }
const input = { deployment, record: 'R', flag: 'listed' }
const before = { block: 7, era: early, witness: { block: 7, listed: true } }
const changed = { block: 8, era: early, witness: { block: 8, listed: false } }
const restored = { block: 9, era: early, witness: { block: 9, listed: true } }
const after = { block: 10, era: late, witness: { block: 10, listed: true } }
function policy(call, { block, era, witness }) {
  if (![early, late].includes(era) || !(era.first <= block && block < era.end) ||
      witness?.block !== block || typeof witness[call.flag] !== 'boolean') return 'UNKNOWN'
  if (era.cost > call.deployment.allowance) return 'EXHAUSTED'
  return witness[call.flag] ? 'ACCEPT' : 'REJECT'
}
function apply(s, env, requiredEra, guardSupported) {
  if (s.staged || s.book.at(-1).state !== 'MANAGED') return 'BLOCKED'
  if (s.execution !== deployment.execution) return 'DRIFT'
  if (requiredEra && !guardSupported) return 'UNSUPPORTED'
  if (requiredEra && env.era !== requiredEra) return 'ERA_CHANGED'
  const result = policy(input, env)
  if (result !== 'ACCEPT') return result
  return { input, result, block: env.block, control: s.book.at(-1), nonce: s.nonce++ }
}
const s = realm()
const receipt = apply(s, before, early, true)
assert.equal(receipt.result, 'ACCEPT')
// Two possible continuations of the same accepted publication.
const stoppedBranch = { ...s, book: [...s.book] }
assert.equal(apply(s, changed, early, true), 'REJECT')
assert.equal(apply(s, restored, early, false), 'UNSUPPORTED')
assert.equal(apply(s, after, early, true), 'ERA_CHANGED')
assert.equal(apply(s, after), 'EXHAUSTED')
assert.equal(s.execution, receipt.input.deployment.execution)
assert.equal(s.nonce, 1)

// Eligibility here answers only the static check at the specified cut.
// The recorded verdict survives independently. Reproduction needs both
// the effective schedule and the external value at the original call.
function read(old, retained, now, head, rows) {
  const result = policy(old.input, { ...retained, block: old.block })
  return {
    recorded: old.result,
    reproduction: result === 'UNKNOWN' ? 'UNKNOWN' : result === old.result ? 'MATCH' : 'MISMATCH',
    eligibility: policy(old.input, now),
    control: head?.state ?? 'UNKNOWN',
    continuity: continuity(old.control, rows, head)
  }
}
const live = read(receipt, before, after, s.book.at(-1), [])
assert.deepEqual(live, { recorded: 'ACCEPT', reproduction: 'MATCH', eligibility: 'EXHAUSTED',
  control: 'MANAGED', continuity: 'CONTINUOUS' })
assert.equal(read(receipt, before, changed, s.book.at(-1), []).eligibility, 'REJECT')
stop(stoppedBranch)
const head = stoppedBranch.book.at(-1), changes = stoppedBranch.book.slice(1)
const stopped = read(receipt, before, restored, head, changes)
assert.deepEqual(stopped, { ...live, eligibility: 'ACCEPT', control: 'STOPPED' })
assert.equal(apply(stoppedBranch, restored, early, true), 'BLOCKED')
assert.equal(stoppedBranch.nonce, 1)
for (const gap of [{ era: early }, { witness: before.witness }, restored,
  { ...before, era: late }, { ...before, witness: changed.witness }]) {
  assert.deepEqual(read(receipt, gap, restored, head, changes),
    { ...stopped, reproduction: 'UNKNOWN' })
}
assert.deepEqual(read(receipt, before, restored, head, []),
  { ...stopped, continuity: 'UNKNOWN' })
assert.deepEqual(read(receipt, before, restored, undefined, []),
  { ...stopped, control: 'UNKNOWN', continuity: 'UNKNOWN' })
console.log('Activation and rollback kept the zero-nonce stop. Stale or incomplete comparisons refused.')
console.log('Old receipt retained. VM era, external state, reproduction and control checked separately.')
