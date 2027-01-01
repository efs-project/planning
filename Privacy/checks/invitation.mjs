// Design control only. All inputs are synthetic and trusted. No protocol or wallet.
import assert from 'node:assert/strict'
import test from 'node:test'
import { isDeepStrictEqual } from 'node:util'

const old = {
  source: 'family', author: 'grandma', controller: 1, member: 'sue',
  device: 'phone', membership: 1, offer: 'first', edition: 'A'
}
const again = { ...old, offer: 'second', edition: 'C' }
const books = { A: 'Original recording', B: 'Private letter', C: 'Approved reading' }
const selection = { A: books.A, C: books.C }
const read = bytes => JSON.parse(bytes.toString('utf8'))

// A text string stands in for the exact edition. Keep each delivery independently readable.
function copy(catalog, id) {
  assert.ok(Object.hasOwn(catalog, id))
  return Buffer.from(JSON.stringify({ [id]: catalog[id] }))
}

// One currently authorized offer for one copy. Assume fresh state, a trusted
// acceptance and atomic consumption. No inference from the sender's name or wallet.
function release(state, accepted, catalog, sink, matches = isDeepStrictEqual) {
  if (!state) return 'UNKNOWN'
  if (!state.active) return 'CLOSED'
  if (!matches(state.active, accepted)) return 'STALE'
  sink.push(copy(catalog, accepted.edition))
  state.active = null
  return 'SENT'
}

test('cancel and invite the same person again, holding both addresses fixed', () => {
  // Deliver the old acceptance first or last, including replay after a restart.
  for (const queue of [[old, again], [again, old], [old, old, again, again]]) {
    const sent = []
    const now = structuredClone({ active: again })
    for (const event of queue) release(now, event, books, sent)
    assert.deepEqual(sent.map(read), [{ C: books.C }])
    assert.deepEqual(sent, [copy(selection, 'C')])
  }
})

test('a past acceptance survives as evidence but cannot replace fresh authority', () => {
  const earlier = structuredClone(old)
  const saved = []
  release({ active: old }, old, books, saved)
  const out = []
  for (const change of [
    { controller: 2 }, { membership: 2 }, { device: 'replacement' },
    { source: 'club' }, { offer: 'second' }, { edition: 'C' },
    { author: 'other' }, { member: 'cousin' }
  ]) {
    assert.equal(release({ active: { ...old, ...change } }, earlier, books, out), 'STALE')
  }
  assert.equal(release(null, earlier, books, out), 'UNKNOWN')
  assert.equal(release({ active: null }, earlier, books, out), 'CLOSED')
  assert.deepEqual(out, [])
  assert.deepEqual(saved.map(read), [{ A: books.A }])
})

test('the same final screen can follow two different deliveries', () => {
  const early = [copy(books, 'A')] // already released to the device before cancellation
  const delayed = []
  for (const device of [early, delayed]) {
    release({ active: null }, old, books, device)
    release({ active: again }, again, books, device)
    assert.deepEqual(read(device.at(-1)), { C: books.C })
  }
  assert.deepEqual(early.map(read), [{ A: books.A }, { C: books.C }])
  assert.deepEqual(delayed.map(read), [{ C: books.C }])
})

test('listing withheld items changes a one-item delivery even with no letter text', () => {
  const without = copy(selection, 'C')
  const withLetter = copy(books, 'C')
  assert.deepEqual(withLetter, without)
  const diagnostic = catalog => ({
    item: read(copy(catalog, 'C')),
    withheld: Object.keys(catalog).filter(id => id !== 'C')
  })
  assert.deepEqual(diagnostic(books).item, diagnostic(selection).item)
  assert.deepEqual(diagnostic(books).withheld, ['A', 'B'])
  assert.deepEqual(diagnostic(selection).withheld, ['A'])
  assert.equal(JSON.stringify(diagnostic(books)).includes(books.B), false)
  assert.notDeepEqual(copy(books, 'A'), withLetter)
})

test('a replacement phone may receive a saved copy without a new release', () => {
  const archive = [copy(books, 'A')]
  const replacement = archive.map(bytes => Buffer.from(bytes))
  const cousin = []
  const next = { ...again, device: 'replacement', membership: 2 }
  release({ active: next }, old, books, replacement)
  release({ active: next }, next, books, replacement)
  const join = { ...next, member: 'cousin', device: 'tablet', offer: 'third' }
  release({ active: join }, join, books, cousin)
  assert.deepEqual(replacement.map(read), [{ A: books.A }, { C: books.C }])
  assert.deepEqual(cousin.map(read), [{ C: books.C }])
  assert.deepEqual(archive.map(read), [{ A: books.A }])
})

test('matching by pair alone delivers a cancelled edition after re-invitation', () => {
  const out = []
  release({ active: again }, old, books, out,
    (a, b) => a.author === b.author && a.member === b.member)
  assert.deepEqual(out.map(read), [{ A: books.A }])
})
