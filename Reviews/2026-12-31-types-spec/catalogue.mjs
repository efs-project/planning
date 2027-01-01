// One library Record at a time. Assume previously verified definitions, bodies,
// citations and source cuts. A missing suffix models eviction after verification.
// Small U values only. No generic codec, live SDK, UI, ledger or persistence test.
import assert from 'node:assert/strict'

function utf8(value) {
  assert(value.isWellFormed(), 'malformed text')
  return Buffer.from(value)
}
function titleSize(value) {
  const bytes = utf8(value).length
  return { field: 'title', bytes, min: 0, end: 6, valid: bytes < 6 }
}
const literal = 'Café', decomposed = 'Cafe\u0301'
assert.deepEqual(titleSize(literal), { field: 'title', bytes: 5, min: 0, end: 6, valid: true })
for (const title of [decomposed, '東京'])
  assert.deepEqual(titleSize(title), { field: 'title', bytes: 6, min: 0, end: 6, valid: false })
assert.throws(() => titleSize('\ud800'), /malformed/)

// Field 1 is a collection of Struct { 1 language Text, 2 title Text }.
// Its Text nodes have no upper bound. The six-byte limit above is a separate case.
function framed(value) {
  const bytes = utf8(value)
  assert(bytes.length < 128)
  return Buffer.concat([Buffer.of(bytes.length), bytes])
}
const encoded = row => Buffer.concat(row.map(framed))
const list = {
  cut: 'library/H', type: 'translations/list', record: 'book/A',
  rows: [['es', 'Otro'], ['en', literal], ['es', literal], ['es', literal]]
}
const spanish = { each: 'EACH_LIST', field: 2, guard: { field: 1, equals: 'es' } }
const query = { mode: 'exact text', literal, selectors: [spanish] }

// Inner predicate walk only. The outer inventory entry has already been charged.
// Byte and element budgets are per call. Cursors are local to this trusted reader.
function scan(book, view, { prior, budget = 20, bytes = 1000, available = book.rows.length } = {}) {
  assert(view.mode === 'exact text' && view.literal && view.selectors.length, 'unsupported query')
  const basis = JSON.stringify([book.cut, book.type, book.record, view])
  if (prior) assert.equal(prior.basis, basis, 'changed query')
  const step = book.type === 'translations/list' ? 4 : book.type === 'translations/set' ? 5 : null
  for (const { each, field, guard } of view.selectors) {
    assert(step && each === (step === 4 ? 'EACH_LIST' : 'EACH_SET') && field === 2, 'bad selector')
    if (guard) {
      assert(guard.field === 1 && typeof guard.equals === 'string', 'bad sibling')
      utf8(guard.equals)
    }
  }
  const needle = utf8(view.literal), capacity = bytes
  let index = prior?.index ?? 0
  const paths = [...(prior?.paths ?? [])]
  function answer(progress, minimumBytes) {
    const finished = progress === 'EXHAUSTED'
    return {
      status: paths.length ? 'FOUND' : finished ? 'EMPTY' : 'UNKNOWN',
      progress, finished, minimumBytes,
      next: finished ? undefined : { basis, index, paths },
      rows: finished && paths.length ? [{ record: book.record, matchPaths: paths }] : []
    }
  }
  for (; index < book.rows.length; index++) {
    if (!budget) return answer('MORE')
    if (index >= available) return answer('RETRY')
    const row = book.rows[index]
    const size = encoded(row).length
    if (size > capacity) return answer('LIMIT', size)
    if (size > bytes) return answer('MORE')
    budget--
    bytes -= size
    if (view.selectors.some(({ guard }) => !guard || row[0] === guard.equals) &&
        utf8(row[1]).includes(needle)) {
      assert(index < 128)
      paths.push(Buffer.of(3, 1, 1, step, index, 1, 2).toString('hex'))
    }
  }
  return answer('EXHAUSTED')
}

assert.throws(() => scan(list, { ...query,
  selectors: [{ ...spanish, guard: { field: 1, equals: '\ud800' } }] }), /malformed/)
const one = scan(list, query, { bytes: 9 })
const two = scan(list, query, { bytes: 9, prior: one.next })
assert.deepEqual([one.progress,one.next.index,two.progress,two.next.index], ['MORE',1,'MORE',2])
const start = scan(list, query, { budget: 2 })
assert.deepEqual([start.status, start.progress, start.next.index], ['UNKNOWN', 'MORE', 2])
const gap = scan(list, query, { prior: start.next, available: 2 })
assert.deepEqual([gap.status, gap.progress, gap.next], ['UNKNOWN', 'RETRY', start.next])
const short = scan(list, query, { prior: gap.next, bytes: 8 })
assert.deepEqual([short.progress, short.minimumBytes, short.next], ['LIMIT', 9, gap.next])
const hit = scan(list, query, { prior: short.next, budget: 1, bytes: 9 })
const evicted = scan(list, query, { prior: hit.next, available: 3 })
assert.deepEqual([evicted.status, evicted.finished, evicted.progress, evicted.rows],
  ['FOUND', false, 'RETRY', []])
const complete = scan(list, query, { prior: evicted.next, budget: 4 })
assert.deepEqual(complete, scan(list, query))
assert.deepEqual(complete.rows, [{ record: 'book/A', matchPaths: ['03010104020102', '03010104030102'] }])
assert.deepEqual(scan(list, { ...query, selectors: [spanish, spanish] }), complete)
const anyTitle = { each: 'EACH_LIST', field: 2 }
assert.deepEqual(scan(list, { ...query, selectors: [spanish, anyTitle] }).rows,
  [{ record: 'book/A', matchPaths: ['03010104010102', '03010104020102', '03010104030102'] }])
for (const selectors of [[{ ...spanish, each: 'EACH_SET' }], [{ ...spanish, guard: { field: 2, equals: 'es' } }]])
  assert.throws(() => scan(list, { ...query, selectors }), /bad selector|bad sibling/)
for (const change of [{ literal: 'Caf' }, { selectors: [{ ...spanish, guard: { field: 1, equals: 'en' } }] },
  { selectors: [spanish, spanish] }, { mode: 'normalized' }])
  assert.throws(() => scan(list, { ...query, ...change }, { prior: start.next }), /changed query|unsupported query/)

// Pairing the Spanish language on row 0 with the English title on row 1 would be a false hit.
const miss = { ...list, record: 'book/B', rows: [...list.rows.slice(0, 2), ['es', decomposed], ['es', 'café']] }
assert.equal(scan(miss, query).status, 'EMPTY')
assert.equal(scan(miss, { ...query, literal: decomposed }).status, 'FOUND')
const titles = [['es', 'Café A'], ['es', literal], ['en', literal]]
const set = { ...list, type: 'translations/set', record: 'book/C',
  rows: titles.sort((a, b) => Buffer.compare(encoded(a), encoded(b))) }
const setView = { ...query, selectors: [{ ...spanish, each: 'EACH_SET' }] }
const partialSet = scan(set, setView, { budget: 1 })
assert.deepEqual(scan(set, setView, { prior: partialSet.next, budget: 2 }).rows,
  [{ record: 'book/C', matchPaths: ['03010105010102', '03010105020102'] }])
assert.throws(() => scan(set, setView, { prior: start.next }), /changed query/)

// Separate Note draft. The display copies are identical. A checked revision's
// required Work Ref makes the full body different. Keys below are fixture labels.
const hex = value => framed(value).toString('hex')
const workType = '11'.repeat(32), workA = 'aa'.repeat(32), workB = 'bb'.repeat(32)
const definition = '02' + hex('note') + '200201' + hex('work') + hex('work') + '000000090101' +
  workType + '02' + hex('title') + hex('title') + '00000005000000'
const head = { source: 'library/main', subject: workA, principal: 'Pat', law: 'L',
  position: 'A/L', revision: 2, base: 'A2', body: workA + hex(literal) }
const saved = { cut: 'H', head, definition, dependencies: [workType, workA], draft: workA + hex('Café Azul') }
const snapshot = JSON.stringify(saved)
function reopen(current) {
  const copy = JSON.parse(snapshot)
  const status = !current ? 'UNKNOWN' :
    Object.keys(copy.head).every(key => current[key] === copy.head[key]) ? 'REVIEW' : 'CONFLICT'
  return { status, export: copy, current }
}
const twin = { ...head, subject: workB, position: 'B/L', base: 'B2', body: workB + hex(literal) }
assert.equal(twin.body.slice(64), head.body.slice(64))
assert.equal(reopen(head).status, 'REVIEW')
for (const current of [twin, { ...head, revision: 4 }, { ...head, law: 'L2', position: 'A/L2' },
  { ...head, source: 'library/fork' }, { ...head, principal: 'Sam' }, undefined]) {
  const restart = reopen(current)
  assert.equal(restart.status, current ? 'CONFLICT' : 'UNKNOWN')
  assert.deepEqual(restart.export, saved)
}
console.log('Catalogue checks passed. Two List paths, two Set paths, exact UTF-8, interrupted search and draft recovery.')
