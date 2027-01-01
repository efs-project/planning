// Node 26. Fabricated units, addresses, checkpoints, approval and execution
// observations. Trusted input membership stands in for authentication. This
// models decisions over the specified hashes, with no EVM, signatures or RPC.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'

const K = b => createHash('keccak-256').update(b).digest('hex')
const utf = s => K(Buffer.from(s, 'utf8'))
const H = (s, words) => K(Buffer.from(utf(s) + words, 'hex'))
const word = n => BigInt(n).toString(16).padStart(64, '0')
const address = i => word(i).slice(24)
const addr = a => a.padStart(64, '0')
const unit = (i, config = 'fixed') => ({ at:address(i), code:'mock code ' + i, config })
const encode = u => addr(u.at) + utf(u.code) + utf(u.config)
const array = entries => word(entries.length) + entries.join('')
const origin = utf('mock origin'), ledger = address(100)
const limits = [4096,4096,4096,4096,16,4096,256,16,8,64,4096,150000,300000,4096]

function hashes(m) {
  // Five static unit tuples followed by two dynamic arrays. Offsets measure
  // bytes from the start of the argument list, before the length words.
  const units = [m.interpreter, m.registry, m.factory, m.dispatcher, m.finalChecker].map(encode).join('')
  const bindings = array(m.bindings.map(({rule, executor, init}, i) => {
    assert(!i || rule > m.bindings[i-1].rule)
    return rule + encode(executor) + init
  }))
  const offset = 17 * 32
  const acceptance = H('efs/t2/accept', units + word(offset) + word(offset + bindings.length/2)
    + bindings + array(m.limits.map(word)))
  const index = H('efs/t2/index', m.map + utf('G1') + word(m.generation) + encode(m.store))
  const execution = H('efs/t2/exec', origin + addr(ledger) + word(m.revision)
    + encode(m.kernel) + encode(m.ingress) + encode(m.authority) + acceptance + index
    + encode(m.folder) + m.obligations)
  return { index, acceptance, execution, required:H('efs/t2/required', index + m.obligations) }
}
const change = (from, to) => H('efs/t2/change', origin + word(from.revision)
  + hashes(from).execution + word(to.revision) + hashes(to).execution)
const A = {
  revision:1, generation:1, kernel:unit(1, 'upgrades enabled'), ingress:unit(2),
  authority:unit(3), interpreter:unit(4), registry:unit(5), factory:unit(6),
  dispatcher:unit(7), finalChecker:unit(8), folder:unit(9), store:unit(10),
  map:H('efs.graph.map.1','0100'), obligations:utf('T2/walk/2\0all mock obligations'),
  bindings:[{rule:utf('rule'), executor:unit(11), init:utf('initial state')}], limits
}
const next = (m, delta) => ({ ...m, revision:m.revision+1, ...delta })
const sealed = m => m.kernel.config === 'upgrades disabled'
const history = [], approvals = new Set(), calls = []
const approve = (a,b) => approvals.add(change(a,b))
let active = A, registrations = 1
const frontier = () => ({ branch:'mock fork', origin, registrations, admissions:calls.length })
function record(m) {
  history.push({ m:structuredClone(m), at:frontier(), execution:hashes(m).execution })
}
record(A)
// These reports stand for authenticated observations at the actual idle cut.
function parity(m) {
  return { at:frontier(), complete:true, coversInstalled:true, index:hashes(m).index }
}
function activate(m, report = parity(m)) {
  assert(!sealed(active), 'surrendered')
  assert.equal(m.revision, active.revision+1)
  assert(approvals.has(change(active,m)), 'approval')
  assert(active.limits.slice(0,7).every((v,i)=>m.limits[i]>=v), 'retained input capacity')
  assert.equal(m.map, A.map)
  assert.equal(m.obligations, A.obligations)
  for (const k of ['registry','factory','bindings']) assert.deepEqual(m[k], A[k])
  assert(m.dispatcher.code && report.coversInstalled, 'required support')
  assert(report.complete && report.index === hashes(m).index, 'coverage')
  assert.deepEqual(report.at, frontier(), 'frontier')
  if (m.generation === active.generation) assert.deepEqual(m.store, active.store)
  else assert(m.generation > active.generation && m.store.at !== active.store.at)
  record(m)
  active = m
}
const value = utf('same Record at every effect')
function publish() {
  calls.push({ execution:hashes(active).execution, record:value, dispatcher:encode(active.dispatcher),
    admission:calls.length+1, checked:true, terminal:true })
}
publish()
const B = next(A, {dispatcher:unit(12)})
const earlierSchedule = { ...A, obligations:utf('all mock obligations') }
assert.notEqual(hashes(A).required,hashes(earlierSchedule).required)
assert.notEqual(hashes(A).execution,hashes(earlierSchedule).execution)
assert.equal(hashes(A).index,hashes(earlierSchedule).index)
assert.equal(encode(A.interpreter), encode(B.interpreter))
assert.equal(hashes(A).index, hashes(B).index)
assert.notEqual(hashes(A).acceptance, hashes(B).acceptance)
for (let i=0;i<7;i++) {
  const shrink = {...B, limits:B.limits.map((v,k)=>k===i?v-1:v)}
  approve(A,shrink)
  assert.throws(()=>activate(shrink), /retained input capacity/)
  assert.equal(active,A)
}
approve(A,B)
assert.throws(() => activate({...B, dispatcher:unit(12,'changed config')}), /approval/)
assert.throws(() => activate(B,{...parity(B), coversInstalled:false}), /required support/)
activate(B)
publish()
const back = next(B, {dispatcher:A.dispatcher})
approve(B,back)
activate(back)
publish()
assert.equal(hashes(A).acceptance, hashes(back).acceptance)
assert.notEqual(hashes(A).execution, hashes(back).execution)

// Last selection is an independent trusted observation. Check each activation
// even if two consecutive revisions start at the same admission boundary.
function recover(rows, effects) {
  const outcome = continuity => ({ value, continuity })
  let n = 0
  for (const [i,row] of rows.entries()) {
    if (!row?.m?.dispatcher?.code || row.m.revision !== i+1 ||
        row.at?.origin !== origin || row.at.branch !== frontier().branch ||
        hashes(row.m).execution !== row.execution ||
        (i && !approvals.has(change(rows[i-1].m, row.m)))) return outcome('UNKNOWN')
    if (row.at.admissions !== n) return outcome('UNKNOWN')
    const end = i+1 === rows.length ? calls.length : rows[i+1]?.at?.admissions
    if (end === undefined || end < n) return outcome('UNKNOWN')
    while (n < end) {
      const e = effects[n++]
      if (!e || e.admission !== n || e.execution !== row.execution ||
          e.dispatcher !== encode(row.m.dispatcher) || e.checked == null ||
          e.terminal == null) return outcome('UNKNOWN')
      if (!e.checked || !e.terminal) return outcome('FAILED')
    }
  }
  return outcome(n === calls.length && rows.at(-1)?.execution === hashes(active).execution
    ? 'CONTINUOUS' : 'UNKNOWN')
}
assert.equal(recover(history,calls).continuity, 'CONTINUOUS')
const gap = structuredClone(history)
delete gap[1].m.dispatcher.code
assert.deepEqual(recover(gap,calls), { value, continuity:'UNKNOWN' })
assert.equal(recover([history[0],history[2]],calls).continuity, 'UNKNOWN')
const wrongBranch = structuredClone(history)
wrongBranch[1].at.branch = 'another fork'
assert.equal(recover(wrongBranch,calls).continuity, 'UNKNOWN')
const missed = structuredClone(calls)
missed[1].checked = false
assert.equal(recover(history,missed).continuity, 'FAILED')

const generation2 = next(back, {generation:2, store:unit(13)})
// A competing predecessor at the same revision can approve the identical
// proposed execution. Actual predecessor approval remains mandatory.
const other = {...back, dispatcher:B.dispatcher}
approve(other,generation2)
assert.throws(() => activate(generation2), /approval/)
const prepared = parity(generation2)
approve(back,generation2)
publish()
assert.throws(() => activate(generation2,prepared), /frontier/)
assert.throws(() => activate(generation2,{...parity(generation2), complete:false}), /coverage/)
activate(generation2)
const final = next(generation2, {kernel:{...unit(14,'upgrades disabled'), code:A.kernel.code}})
approve(generation2,final)
assert.throws(() => activate({...final,kernel:A.kernel}), /approval/)
activate(final)
const again = next(final, {kernel:A.kernel})
approve(final,again)
assert.throws(() => activate(again), /surrendered/)
assert.equal(recover(history,calls).continuity, 'CONTINUOUS')
assert.equal(recover(history.filter((_,i) => i !== 3),calls).continuity, 'UNKNOWN')

const instances = new Map()
function install(mode, rule, runtime) {
  assert.equal(mode, 1, 'new rules require static mode')
  assert.equal(encode(active.factory), encode(A.factory))
  if (!instances.has(rule)) {
    instances.set(rule, runtime)
    registrations++
  }
  assert.equal(instances.get(rule), runtime)
}
const before = hashes(active), runtime = 'mock new static code', rule = utf('new rule')
install(1,rule,runtime)
install(1,rule,runtime)
assert.equal(registrations, 2)
assert.throws(() => install(2,utf('unprovisioned'),'other'), /static mode/)
assert.deepEqual(hashes(active),before)
console.log('Mock activation checks passed. 5 revisions, 4 observations, retained and rebuilt G1.')
console.log('Complete evidence CONTINUOUS. Missing middle UNKNOWN. Observed missed check FAILED.')
