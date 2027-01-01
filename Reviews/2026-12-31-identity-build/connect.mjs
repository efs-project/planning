// Offline design examples. All identifiers, evidence and approval results are synthetic.
import assert from 'node:assert/strict'
import test from 'node:test'

const source = 'example/branch1/realm1'
const A = '0x1111222233334444555566667777888899990000'
const B = '0x9999888877776666555544443333222211110000'
const author = address => ({ source, principal: '0x' + '00'.repeat(12) + address.slice(2) }) // ordinary keys only
const connect = account => ({ account, chain: 'example', selected: null })
const choose = (session, home) => ({ ...session, selected: author(home) })
const policy = { ...author(A), manager: A, postKeys: [], version: 1 }
const moved = { ...policy, manager: B, version: 2 } // supplied after a verified handoff

function check(session, state, effect) {
  const { account, selected } = session
  if (!selected) return 'CHOOSE'
  if (!state || selected.source !== state.source || selected.principal !== state.principal) return 'UNKNOWN'
  if (effect !== 'POST') return 'OUT_OF_SCOPE'
  return state.manager === account || state.postKeys.includes(account) ? 'ALLOW' : 'DENY'
}

test('Connect leaves the byline open. A link selects a home. A separate grant enables posting.', () => {
  const session = connect('phone')
  assert.equal(check(session, policy, 'POST'), 'CHOOSE')
  const phone = choose(session, A)
  assert.equal(check(phone, null, 'POST'), 'UNKNOWN')
  assert.equal(check(phone, policy, 'POST'), 'DENY')
  const grant = { ...policy, postKeys: ['phone', 'laptop'] }
  assert.equal(check(phone, grant, 'POST'), 'ALLOW')
  assert.equal(check(phone, grant, 'VOTE'), 'OUT_OF_SCOPE')
  const revoked = { ...grant, postKeys: ['laptop'] }
  assert.equal(check(phone, revoked, 'POST'), 'DENY')
  assert.equal(check(choose(connect('laptop'), A), revoked, 'POST'), 'ALLOW')
})

// Everything before consent stays local. The sink stands for the first observable request.
function review(pair, consent, disclose) {
  if (consent) disclose(pair)
}

test('Cancel before discovery, validation or publication can reveal a pair', () => {
  const requests = []
  const observe = request => requests.push(request)
  const pairs = [
    { source, home: A, key: 'phone', scope: 'POST', expires: 50 },
    { source, home: A, successor: B, keep: [], recovery: 'none' },
    { source, home: A, otherHome: B, publicLink: true }
  ]
  for (const pair of pairs) review(pair, false, observe)
  assert.deepEqual(requests, [])
  review(pairs[0], true, observe)
  assert.deepEqual(requests, [pairs[0]])
})

function display(home, { reverse, forward, labels, list }) {
  const name = reverse[home]
  if (name && forward[name] === home) return ['ENS', name]
  const own = labels.find(row => row.subject === home && row.by === author(home).principal)
  if (own) return ['EFS', own.text]
  return list[home] ? ['LIST', list[home]] : ['ADDRESS', home]
}

test('A Lens label can come from somebody else. A moved ENS name cannot redirect a saved Lens.', () => {
  const bob = { subject: A, by: author(B).principal, text: 'alice.eth' }
  const records = { reverse: { [A]: 'alice.eth' }, forward: { 'alice.eth': A }, labels: [bob], list: {} }
  assert.deepEqual(display(A, records), ['ENS', 'alice.eth'])
  const lens = [{ ...author(records.forward['alice.eth']), rank: 1, purpose: 'files', masks: true }]
  const saved = structuredClone(lens)
  records.forward['alice.eth'] = B
  records.reverse[B] = 'alice.eth'
  assert.deepEqual(display(B, records), ['ENS', 'alice.eth'])
  assert.deepEqual(display(A, records), ['ADDRESS', A])
  records.list[A] = 'Local'
  assert.deepEqual(display(A, records), ['LIST', 'Local'])
  records.labels.push({ subject: A, by: author(A).principal, text: 'alice.eth' })
  assert.deepEqual(display(A, records), ['EFS', 'alice.eth'])
  assert.equal(check(choose(connect(B), A), moved, 'POST'), 'ALLOW')
  assert.equal(check(choose(connect(A), A), moved, 'POST'), 'DENY')
  const posts = [{ ...policy, id: 1 }, { ...author(B), id: 2 }, { ...moved, id: 3 }]
  const visible = posts.filter(p => lens.some(l => l.source === p.source && l.principal === p.principal))
  assert.deepEqual(visible.map(p => p.id), [1, 3])
  assert.deepEqual(lens, saved)
})

test('Prefer A locally. A jointly approved public link changes neither authority nor draft credit.', () => {
  const drafts = [choose(connect(A), A), choose(connect(B), B)]
  const combined = { preferred: A, drafts, links: [] }
  const link = approvals => {
    if ([A, B].every(home => approvals.includes(home))) combined.links.push([A, B])
  }
  link([A])
  assert.deepEqual(combined.links, [])
  link([A, B])
  assert.deepEqual(combined.links, [[A, B]])
  assert.deepEqual(combined.drafts.map(d => d.selected), [author(A), author(B)])
  assert.equal(check(choose(connect(B), A), policy, 'POST'), 'DENY')
  assert.equal(check(drafts[1], moved, 'POST'), 'UNKNOWN')
  assert.equal(check(drafts[1], { ...policy, ...author(B), manager: B }, 'POST'), 'ALLOW')
})

test('Recovery stays optional. The example reminder is local and dismissible.', () => {
  const local = { edits: 0, later: false }
  const nudge = recovery => recovery === 'none' && local.edits >= 3 && !local.later
  assert.equal(nudge('none'), false)
  local.edits = 3
  assert.equal(nudge('none'), true)
  assert.equal(nudge('unknown'), false)
  assert.equal(nudge('configured'), false)
  local.later = true
  assert.equal(nudge('none'), false)
  assert.equal(check(choose(connect(A), A), policy, 'POST'), 'ALLOW')
})

const sameSlot = (a, b) => ['source', 'ledger', 'principal', 'nonce'].every(k => a[k] === b[k])

// One deployment, no deadline. "proved" stands for a successful version-specific decode.
const slot = { ...author(A), ledger: 'ledger1', nonce: 7 }
const direct = { ...slot, account: A, lane: 'native', digest: 'intentA', proved: true }
const managed = { ...slot, account: B, lane: 'named/1', digest: 'intentBA', proved: true }
const admitted = { ...slot, digest: direct.digest, text: 'Hello', verified: true, final: true, exactEvidence: true }
const journalOf = row => new Map([[row.digest, row]])
const pending = (journal, account) => [...journal.values()].filter(row => row.account === account)

function lookup(row) {
  if (!row?.proved) return
  if (row.lane === 'native' && row.principal === author(row.account).principal) return row
  if (row.lane === 'named/1') return row // proposed verified named request, independent of submission account
}

// Each call supplies a fresh observation. No wallet parameter and no send path.
function reconcile(journal, planId, seen) {
  if (!journal.has(planId)) return 'UNKNOWN / NOT_IN_JOURNAL'
  const plan = lookup(journal.get(planId))
  if (!plan || plan.digest !== planId || !seen?.verified || !sameSlot(plan, seen) || !seen.digest) return 'UNKNOWN'
  if (plan.digest !== seen.digest) return seen.final ? 'NOT_COMMITTED_PROVEN' : 'UNKNOWN'
  return seen.final ? 'COMMITTED_FINAL' : 'COMMITTED_PROVISIONAL'
}

const held = verdict => !['COMMITTED_FINAL', 'NOT_COMMITTED_PROVEN'].includes(verdict)
const guestCredit = seen => seen?.verified && seen.exactEvidence ? seen.principal : undefined

test('Same journal: B pending is empty, yet a known native A attempt can be reopened without A', () => {
  const journal = journalOf(direct)
  assert.deepEqual(pending(journal, B), [])
  assert.equal(check(choose(connect(B), A), null, 'POST'), 'UNKNOWN')
  assert.equal(reconcile(journal, direct.digest, admitted), 'COMMITTED_FINAL')
})

test('Direct A and B for A share a publication hold in either order. B for B is independent.', () => {
  const wallet = choose(connect(B), A)
  assert.equal(check(wallet, moved, 'POST'), 'ALLOW')
  for (const row of [direct, managed]) {
    const journal = journalOf(row)
    const blocked = session => sameSlot(lookup(row), { ...session.selected, ledger: 'ledger1', nonce: 7 })
      && held(reconcile(journal, row.digest, null))
    assert.equal(blocked(choose(connect(A), A)), true)
    assert.equal(blocked(wallet), true)
    assert.equal(blocked(choose(connect(B), B)), false)
    assert.equal(reconcile(journal, row.digest, { ...admitted, digest: row.digest }), 'COMMITTED_FINAL')
  }
  for (const lane of ['native', 'named/unknown']) {
    const journal = journalOf({ ...managed, lane })
    assert.equal(reconcile(journal, managed.digest, { ...admitted, digest: managed.digest }), 'UNKNOWN')
  }
})

test('A competing digest at latest can disappear. Both the conflict and the empty replacement keep A held.', () => {
  const journal = journalOf(direct)
  const read = seen => reconcile(journal, direct.digest, seen)
  for (const unrelated of [{ ...admitted, ...author(B), digest: 'intentB' },
    { ...admitted, source: 'fork' }, { ...admitted, ledger: 'ledger2' }, { ...admitted, nonce: 8 },
    { ...admitted, verified: false }]) assert.equal(read(unrelated), 'UNKNOWN')
  const rival = { ...admitted, digest: 'other', final: false }
  const empty = { ...slot, verified: true, digest: null }
  const sequence = [rival, empty, { ...admitted, final: false }, admitted].map(read)
  assert.deepEqual(sequence, ['UNKNOWN', 'UNKNOWN', 'COMMITTED_PROVISIONAL', 'COMMITTED_FINAL'])
  assert.deepEqual(sequence.map(held), [true, true, true, false])
  assert.equal(read({ ...rival, final: true }), 'NOT_COMMITTED_PROVEN') // alternate finalized branch
})

test('Cold device: exact public credit survives. A paired home and plan ID cannot recover a local attempt.', () => {
  const paired = choose(connect(B), A)
  assert.equal(guestCredit(admitted), paired.selected.principal)
  assert.equal(guestCredit({ ...admitted, exactEvidence: false }), undefined)
  assert.equal(reconcile(new Map(), direct.digest, admitted), 'UNKNOWN / NOT_IN_JOURNAL')
  const untrusted = journalOf({ ...direct, proved: false })
  assert.equal(reconcile(untrusted, direct.digest, admitted), 'UNKNOWN')
})
