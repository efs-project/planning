// Disposable policy model. Inputs are authenticated roles and exact fixture
// facts, never wire messages, signatures or a source of production authority.
import assert from 'node:assert/strict'
import { isDeepStrictEqual as same } from 'node:util'

const east = 'East/ledger1/key:A', west = 'West/ledger2/key:A'
const enrolled = { key: 'C', version: 'policy-1', targets: [east, west], cycle: 'first' }
const state = (target, policy = enrolled) => ({
  live:1, installed:1, available:true, target, policy, manager: 'A', pending: null, grants: ['phone', 'laptop'],
  clock: 0, epoch: 1, events: [], applied: [], spent: []
})
// Each position is one committed effect at this target only.
function commit(s, effect) {
  return s.events.push(effect)
}
function post(s, actor, epoch = s.epoch) {
  if (s.live !== s.installed || !s.available) return false
  if (!s.manager || epoch !== s.epoch ||
      !(actor === s.manager || s.grants.includes(actor))) return false
  return commit(s, ['post', actor, epoch])
}
function setRecovery(s, approver, next, confirmation) {
  if (s.live !== s.installed || !s.available) return false
  if (!s.manager || !next || next === s.manager || next === s.policy?.key ||
      approver !== (s.policy?.key ?? s.manager) || confirmation !== next) return false
  const at = commit(s, ['recovery', approver, next])
  s.pending = null
  s.policy = { key: next, version: 'policy-1', targets: [s.target], cycle: [s.target, at] }
  return at
}
function propose(s, manager, next) {
  if (s.live !== s.installed || !s.available) return false
  if (!manager || s.manager !== manager || !next || next === s.policy?.key) return false
  s.pending = {next, prior:s.events.length, offered:s.events.length+1, version:s.live}
  return commit(s, ['proposal', next])
}
function accept(s, next) {
  if (s.live !== s.installed || !s.available) return false
  if (!next || s.pending?.next !== next || s.pending.version !== s.live || next === s.policy?.key) return false
  s.manager = next
  s.pending = null
  s.epoch++ // This variant explicitly preserves both device grants on a move.
  return commit(s, ['move', next])
}
function suspend(s, reason) {
  s.manager = s.pending = null
  s.grants = []
  s.epoch++
  return commit(s, ['stop', reason])
}
function loss(s, authenticatedActor, irreversible = false) {
  if (!authenticatedActor || s.manager !== authenticatedActor) return 'local warning'
  if (!irreversible) return 'holder report only'
  assert.equal(s.policy, null) // counterfactual final self-stop, no backup
  return suspend(s, 'sole holder')
}
function stopAtSource(s, signer, deadline) {
  if (!Number.isSafeInteger(deadline) || s.clock >= deadline) return null
  if (!s.available || !s.manager || !s.policy || s.policy.key !== signer ||
      !s.policy.targets.includes(s.target)) return null
  const prior = structuredClone(s.policy)
  const position = suspend(s, 'recovery')
  s.spent.push(prior)
  return { action: 'stop', source: s.target, position, signer, prior, acceptedAt: s.clock, deadline }
}
// The pinned facts stand for independent validation of the exact stop,
// source authorization, order and finality. No remote reads in the model.
function deliver(s, packet, pinnedFacts, connected = true) {
  if (!connected || !s.available) return 'unknown'
  if (!pinnedFacts.some(fact => same(fact, packet))) return 'missing proof'
  const { action, source, position, signer, prior, acceptedAt, deadline } = packet
  // Historical approval is checked against source time, never the delivery clock.
  if (!(acceptedAt < deadline)) return 'expired at source'
  if (action !== 'stop' || !prior.targets.includes(source) ||
      !prior.targets.includes(s.target)) return 'out of scope'
  if (s.applied.some(p => same(p, packet))) return 'already applied'
  if (s.spent.some(p => same(p, prior))) return 'spent'
  if (!s.policy || !same(s.policy, prior) || signer !== s.policy.key) return 'conflict'
  // Check current local predecessor and consume it in the same transition.
  s.applied.push(structuredClone(packet))
  s.spent.push(structuredClone(prior))
  return suspend(s, [source, position])
}
function restore(s, signer, acceptingSuccessor) {
  if (s.live !== s.installed || !s.available) return false
  if (s.manager || !s.policy || signer !== s.policy.key || !acceptingSuccessor ||
      acceptingSuccessor === s.policy.key) return false
  s.manager = acceptingSuccessor
  s.epoch++
  const at = commit(s, ['fresh appointment', acceptingSuccessor])
  s.policy = { ...s.policy, cycle: [s.target, at] } // local only
  return at
}
const eq = assert.deepEqual
function unchanged(s, operation, expected) {
  const before = structuredClone(s)
  eq(operation(), expected)
  eq(s, before)
}

const later = state(east, null)
for (const position of [1, 2, 3]) eq(post(later, 'A'), position)
eq(later.policy, null)
eq(propose(later, 'A', 'C'), 4)
unchanged(later, () => setRecovery(later, 'A', 'A', 'A'), false)
unchanged(later, () => setRecovery(later, 'A', 'C', null), false)
eq(setRecovery(later, 'A', 'C', 'C'), 5)
unchanged(later, () => accept(later, 'C'), false)
unchanged(later, () => propose(later, 'A', 'C'), false)
unchanged(later, () => setRecovery(later, 'C', 'A', 'A'), false)
unchanged(later, () => setRecovery(later, 'A', 'D', 'D'), false)
unchanged(later, () => setRecovery(later, 'C', 'D', null), false)
eq(setRecovery(later, 'C', 'D', 'D'), 6)
eq(later.policy.cycle, [east, 6])
unchanged(later, () => stopAtSource(later, 'C', 100), null)
eq(stopAtSource(later, 'D', 100).position, 7)
console.log('A enrolled C after three posts. Only C with D could replace C.')

const alone = state(east, null)
alone.grants = []
unchanged(alone, () => loss(alone, null), 'local warning')
unchanged(alone, () => stopAtSource(alone, 'C', 100), null)
unchanged(alone, () => loss(alone, 'A'), 'holder report only')
eq(post(alone, 'A'), 1) // shared key still works for either holder
const owner = structuredClone(alone), thief = structuredClone(alone)
eq(loss(owner, 'A', true), 2)
eq(loss(thief, 'A', true), 2)
eq(owner, thief)
eq(post(owner, 'A'), false)
eq(restore(owner, 'C', 'B'), false)
eq(propose(alone, 'A', 'B'), 2)
eq(accept(alone, 'B'), 3)
unchanged(alone, () => loss(alone, 'A', true), 'local warning')
console.log('No backup: a report cannot stop writes. Either holder could cause final lockout.')

const src = state(east), dst = state(west)
eq(post(src, 'phone'), 1)
eq(propose(src, 'A', 'B'), 2)
eq(accept(src, 'B'), 3)
unchanged(src, () => stopAtSource(src, 'B', 100), null)
for (const clock of [100, 101]) {
  const expired = { ...structuredClone(src), clock }
  unchanged(expired, () => stopAtSource(expired, 'C', 100), null)
}
src.clock = 99
const notice = stopAtSource(src, 'C', 100)
eq(notice.position, 4)
eq(post(src, 'B'), false)
eq(post(src, 'phone'), false)
eq(src.events[0], ['post', 'phone', 1])
const facts = [structuredClone(notice)]
const send = s => deliver(s, notice, facts)
unchanged(dst, () => deliver(dst, notice, facts, false), 'unknown')
eq(post(dst, 'phone'), 1)
dst.clock = 10_000 // West resumes long after East's approval window.
unchanged(dst, () => deliver(dst, notice, []), 'missing proof')
unchanged(dst, () => deliver(dst, { ...notice, position: 1 }, facts), 'missing proof')
const invalidTime = { ...notice, acceptedAt: 100 }
unchanged(dst, () => deliver(dst, invalidTime, [invalidTime]), 'expired at source')
eq(post(dst, 'laptop'), 2)
eq(propose(dst, 'A', 'B'), 3)
eq(post(dst, 'A'), 4)
eq(send(dst), 5)
eq(dst.events.at(-1), ['stop', [east, 4]])
eq(dst.events[0], ['post', 'phone', 1])
eq([dst.manager, dst.pending, dst.grants], [null, null, []])
eq(accept(dst, 'B'), false)
for (const actor of ['A', 'B', 'C', 'phone', 'laptop']) eq(post(dst, actor), false)
unchanged(dst, () => send(dst), 'already applied')
console.log('East stopped at local effect 4. West kept its own posts before its stop at 5.')

const other = state('West/ledger2/key:B', null)
other.manager = 'B'
unchanged(other, () => send(other), 'out of scope')
eq(post(other, 'B'), 1)
const unrelated = state('West/ledger2/contract:A', null)
unchanged(unrelated, () => send(unrelated), 'out of scope')
for (const policy of [null, { ...enrolled, key: 'D' }, { ...enrolled, version: 'policy-2' }]) {
  const fork = state(west, policy)
  unchanged(fork, () => send(fork), 'conflict')
}
unchanged(dst, () => restore(dst, 'C', null), false)
unchanged(dst, () => restore(dst, 'A', 'B'), false)
unchanged(dst, () => restore(dst, 'C', 'C'), false)
eq(restore(dst, 'C', 'B'), 6)
eq([dst.manager, dst.policy.key, dst.grants], ['B', 'C', []])
unchanged(dst, () => send(dst), 'already applied')
// Alternate West history: West already stopped and restored independently.
// Even on *first* delivery, East's authenticated stop concerns a spent cycle.
const localFirst = state(west)
eq(stopAtSource(localFirst, 'C', 100).position, 1)
eq(restore(localFirst, 'C', 'B'), 2)
unchanged(localFirst, () => send(localFirst), 'spent')
eq(post(dst, 'B'), 7)
eq(post(dst, 'phone'), false)
eq(post(dst, 'laptop'), false)
eq(src.manager, null)
eq(restore(src, 'C', 'A'), 5)
eq(post(src, 'A', 1), false)
eq(post(src, 'A'), 6)
eq(dst.manager, 'B')
const nextStop = stopAtSource(src, 'C', 200)
unchanged(dst, () => deliver(dst, nextStop, [nextStop]), 'conflict')
eq(stopAtSource(dst, 'C', 10_001).position, 8)
eq(post(dst, 'B'), false)
console.log('No copied appointment or grants. Other byline unaffected. Replays had no effect.')

// Activation and rollback consume the latest durable control cut. This model
// has one serialized control log. Its event count represents its exact head.
function resume(s, version, reviewedCut) {
  if (!s.available || s.events.length !== reviewedCut) return false
  s.installed = s.live = version
  s.pending = null // re-review all pre-transition offers, including on rollback
  return true
}
for (const version of [1, 2]) {
  const staged = state(east)
  eq(propose(staged, 'A', 'B'), 1)
  eq(staged.pending, {next:'B',prior:0,offered:1,version:1})
  const reviewed = staged.events.length
  staged.installed = 2
  // The first review is refused. Ordinary operations stay paused at the old live version.
  unchanged(staged, () => resume(staged, 2, reviewed - 1), false)
  unchanged(staged, () => accept(staged, 'B'), false)
  unchanged(staged, () => setRecovery(staged, 'C','D','D'), false)
  unchanged(staged, () => post(staged,'phone'), false)
  staged.available = false
  unchanged(staged, () => stopAtSource(staged,'C',100), null)
  staged.available = true
  eq(stopAtSource(staged,'C',100).position,2)
  unchanged(staged, () => restore(staged, 'C','B'), false)
  unchanged(staged, () => resume(staged,version,reviewed), false)
  eq(resume(staged,version,staged.events.length),true)
  eq(staged.events.filter(([op])=>op==='post').length,0)
  eq(staged.manager,null)
  eq(staged.grants,[])
  unchanged(staged, () => accept(staged, 'B'),false)
  for (const actor of ['A','B','phone','laptop']) unchanged(staged, () => post(staged,actor),false)
  eq(restore(staged,'C','B'),3)
  eq(post(staged,'B'),4)
}
console.log('After a refused review, stop at nonce zero survived both compatible activation and rollback.')
