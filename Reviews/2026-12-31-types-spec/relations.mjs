// C1/C2 conformance model. Run reader.mjs first. TRUST the preverified vector
// bytes, local prior admissions, registry inputs, authority and expected
// execution. Both input lanes are simulated after authorization. The relayed
// counter models atomicity only. No signing, EVM, activation or gas evidence.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const vectors = JSON.parse(readFileSync(new URL('./vectors.json', import.meta.url), 'utf8'))
const { coordinates: c } = vectors
const type = name => vectors.types.find(t => t.name === name).type
const record = name => vectors.records.find(r => r.name === name).record
const types = new Set(vectors.types.map(t => t.type))
const records = new Map(vectors.records.map(r => [r.record, r]))
const K = hex => createHash('keccak-256').update(Buffer.from(hex, 'hex')).digest('hex')
const hex = b => Buffer.from(b).toString('hex')
const H = (domain, data = '') => K(K(hex(domain)) + data)
const key = n => n.toString(16).padStart(64, '0')
function S(ascii) {
  assert(Buffer.byteLength(ascii) < 128)
  return hex([Buffer.byteLength(ascii)]) + hex(ascii)
}
const alice = c.principal, bob = key(43)
const chess = c.subject, a = record('Chess A'), b = record('Chess B'), go = record('Go A')
const laws = new Map()
const checked = law => ({ purpose: c.purpose, subject: chess, role: law })
const family = { purpose: c.familyPurpose, subject: type('Note/1'), role: type('Note/4 merge') }
const binding = (who, { purpose, subject, role }) =>
  H('efs/binding/1', who + H('efs/position/1', purpose + subject + role))

// Each fixture C1 has exactly one target row with direct subject Ref field 1.
function install(meaning, credit = 0, target = type('Review'), continuity = false, sources = []) {
  const bytes = '01' + S(meaning) + type('Game') + '01' + target + '01' +
    (continuity ? '01' : '00') + hex([credit]) + (continuity ? '020103' : '')
  const predecessors = sources.map(x=>x.role).sort()
  assert.equal(predecessors.length, new Set(predecessors).size)
  for(const prev of predecessors) {
    // Single-row examples all have the same Work, subject field and parent path.
    assert(continuity && laws.get(prev)?.continuity && laws.get(prev).target === target)
  }
  assert(predecessors.length < 128)
  const id = predecessors.length
    ? H('efs/statement/2', '02' + bytes.slice(2) + hex([predecessors.length]) + predecessors.join(''))
    : H('efs/statement/1', bytes)
  laws.set(id, { target, continuity, credit, predecessors })
  return checked(id)
}
const local = 1n << 255n
const bind = (at, expected, target, selector = key(0)) => ({ op: 'BIND', at, expected, target, selector })
const mask = (at, expected) => ({ op: 'UNBIND', at, expected })
const release = (at, expected) => ({ op: 'RELEASE', at, expected })
const reuse = target => ({ op: 'REUSE', target })
const withdraw = issuance => ({ op: 'WITHDRAW', absolute: BigInt(issuance) })
const unset = { state: 'UNSET', rev: 0, admission: 0, stored: null, selected: null }
function start() {
  return { high: records.size, heads: new Map(), history: [], issues: new Map(), nonce: new Map() }
}
const head = (s, at, who = alice) => s.heads.get(binding(who, at)) ?? unset
const active = (s, n, who, target) => {
  const issue = s.issues.get(n)
  return issue?.who === who && issue.target === target && !issue.withdrawn
}
let accepted = 0, refused = 0
function publish(state, effects, { who = alice, lane = 'direct' } = {}) {
  const s = structuredClone(state), finals = []
  // The checked prefix advances. The absolute credit selector ceiling stays fixed.
  const startHigh = BigInt(state.high)
  const publication = {first:state.high+1, last:state.high+effects.length}
  assert(startHigh + BigInt(effects.length) <= BigInt(Number.MAX_SAFE_INTEGER))
  if (lane === 'relayed') s.nonce.set(who, (s.nonce.get(who) ?? 0) + 1)
  for (const [i, action] of effects.entries()) {
    const require = (ok, why) => { if (!ok) throw Error(i + '/' + why) }
    const { op, at, target } = action
    let issuance = 0
    if (op === 'BIND') {
      require(typeof action.selector === 'string' && /^[0-9a-f]{64}$/.test(action.selector), 'selector word')
      const word = BigInt('0x' + action.selector)
      if (word >= local) {
        const leaf = word - local
        require(leaf < BigInt(i), 'local selector')
        issuance = Number(startHigh + 1n + leaf)
      } else if (word !== 0n) {
        require(word <= startHigh, 'absolute selector')
        issuance = Number(word)
      }
    } else if (op === 'WITHDRAW') {
      require(action.absolute > 0n && action.absolute <= BigInt(s.high), 'withdrawal bound')
      issuance = Number(action.absolute)
    }
    const admission = ++s.high
    if (op === 'REUSE') {
      require(records.has(target), 'record')
      s.issues.set(admission, { who, target, withdrawn: 0 })
    } else if (op === 'WITHDRAW') {
      const issued = s.issues.get(issuance)
      require(issued?.who === who && !issued.withdrawn, 'issuance')
      issued.withdrawn = admission
    } else {
      const previous = head(s, at, who), law = laws.get(at.role)
      const isFamily = at.purpose === c.familyPurpose
      require(action.expected === previous.rev, 'revision')
      require(!action.strength, 'strength')
      if (isFamily) require(types.has(at.subject) && types.has(at.role), 'catalogue')
      else {
        require(at.purpose === c.purpose && law, 'installation')
        require(records.get(at.subject)?.type === type('Game'), 'subject type')
      }
      const successor = !isFamily && law.predecessors.length > 0
      if (successor && previous.state === 'UNSET') {
        require(op === 'BIND' && effects.length === 2 && i === 1, 'carry pair')
        const source = effects[0]
        require(source.op === 'RELEASE' && source.at.purpose === c.purpose &&
          source.at.subject === at.subject && law.predecessors.includes(source.at.role), 'carry source')
        const oldHead = head(state, source.at, who)
        require(oldHead.state === 'BOUND' && oldHead.selected === target, 'carry target')
      }
      if (op === 'BIND') {
        const row = records.get(target)
        require(row, 'record')
        if (isFamily) {
          require(row.type === type('Family') && !issuance, 'detail type')
          const [anchor, member, ...parents] = row.edges.map(e => e.target)
          require(anchor === at.subject && member === at.role, 'detail')
          require(!parents.includes(member), 'predecessor')
        } else {
          require(row.type === law.target, 'target type')
          require(row.body.slice(0, 64) === at.subject, 'subject')
          const seed = successor && previous.state === 'UNSET'
          const restore = successor && ['MASKED','RELEASED'].includes(previous.state)
            && target === previous.stored
          if (law.continuity && !seed && !restore) {
            require(row.parent === previous.stored, 'parent')
            if (previous.stored)
              require(row.preserved === records.get(previous.stored).preserved, 'preserved')
          }
          if (law.credit) {
            require(issuance !== 0, 'zero selector')
            require(active(s, issuance, who, target), 'credit')
            if (law.credit === 2) finals.push({ i, issuance, target })
          } else require(!issuance, 'unexpected credit')
        }
      } else {
        require((op === 'UNBIND' || op === 'RELEASE') && !target && !issuance, 'shape')
        if (op === 'RELEASE') require(['BOUND', 'MASKED'].includes(previous.state), 'release')
      }
      const next = {
        state: { BIND: 'BOUND', UNBIND: 'MASKED', RELEASE: 'RELEASED' }[op],
        rev: previous.rev + 1, admission, prevAdmission: previous.admission,
        stored: target ?? previous.stored, selected: target ?? null
      }
      s.heads.set(binding(who, at), next)
      s.history.push({ who, admission, action, before:previous, next, publication, resolvedIssuance: issuance })
      continue
    }
    s.history.push({ who, admission, action })
  }
  for (const { i, issuance, target } of finals)
    if (!active(s, issuance, who, target)) throw Error(i + '/terminal credit')
  Object.assign(state, s)
  accepted++
}
function reject(state, effects, reason, opts) {
  const before = structuredClone(state)
  assert.throws(() => publish(state, effects, opts), { message: reason })
  assert.deepEqual(state, before)
  refused++
}

const old = checked(c.statement)
assert.equal(binding(alice, old), c.binding)
reject(start(), [mask(old, 0)], '0/installation')
assert.deepEqual(install('current review'), old)
for (const lane of ['direct', 'relayed']) {
  const s = start(), opts = { lane }
  reject(s, [release(old, 0)], '0/release', opts)
  publish(s, [mask(old, 0)], opts)
  assert.equal(head(s, old).stored, null)
  publish(s, [bind(old, 1, a), mask(old, 2)], opts)
  assert.equal(head(s, old).stored, a)
  assert.equal(head(s, old).selected, null)
  publish(s, [release(old, 3)], opts)
  reject(s, [release(old, 4)], '0/release', opts)
  assert.equal(head(s, old).state, 'RELEASED')
  assert.equal(head(s, old).stored, a)

  const t = start()
  publish(t, [bind(old, 0, a), release(old, 1)], opts)
  assert.equal(head(t, old).state, 'RELEASED')
  assert.equal(head(t, old).rev, 2)
  reject(t, [bind(old, 2, go), bind(old, 3, b)], '0/subject', opts)
  reject(t, [bind(old, 2, a), bind(old, 3, go)], '1/subject', opts)
  reject(t, [bind(old, 2, a), bind(old, 2, b)], '1/revision', opts)
  reject(t, [bind(old, 2, chess)], '0/target type', opts)
  reject(t, [{ ...mask(old, 2), strength: 1 }], '0/strength', opts)
  publish(t, [bind(old, 2, a), bind(old, 3, b)], opts)
  assert.equal(head(t, old).selected, b)
  assert.equal(head(t, old).rev, 4)
  assert.equal(head(t, old).prevAdmission, t.history.at(-2).admission)
  assert.equal(t.nonce.get(alice) ?? 0, lane === 'relayed' ? 2 : 0)
}

// Family detail must agree with both coordinates. A second principal remains independent.
{
  const s = start(), detail = record('family claim')
  reject(s, [mask({ ...family, role: key(400) }, 0)], '0/catalogue')
  reject(s, [bind({ ...family, subject: type('Note/2') }, 0, detail)], '0/detail')
  reject(s, [bind({ ...family, role: type('Note/3') }, 0, detail)], '0/detail')
  reject(s, [bind(family, 0, a)], '0/detail type')
  publish(s, [bind(family, 0, detail)])
  publish(s, [bind(family, 0, detail)], { who: bob })
  publish(s, [mask(family, 1), release(family, 2)])
  assert.equal(head(s, family).selected, null)
  assert.equal(head(s, family, bob).selected, detail)
}

// A and B issue identical bytes separately. Check the named admission at
// the prefix, at publication end when requested, and independently at use.
for (const credit of [1, 2]) {
  const at = install('credited review', credit), s = start()
  publish(s, [reuse(a)], { who: bob })
  const theirs = s.high
  publish(s, [reuse(a), reuse(b)])
  const mine = s.history.at(-2).admission, second = s.history.at(-1).admission
  reject(s, [bind(at, 0, a, key(theirs))], '0/credit')
  reject(s, [bind(at, 0, a, key(second))], '0/credit')
  reject(s, [withdraw(mine), bind(at, 0, a, key(mine))], '1/credit')
  const choose = bind(at, 0, a, key(mine)), replace = bind(at, 1, b, key(second))
  if (credit === 1) publish(s, [choose, withdraw(mine)])
  else {
    reject(s, [choose, withdraw(mine)], '0/terminal credit')
    reject(s, [choose, replace, withdraw(mine)], '0/terminal credit')
    publish(s, [choose])
    publish(s, [withdraw(mine)])
  }
  assert.equal(head(s, at).selected, a)
  const selected = s.history.find(r => r.admission === head(s, at).admission)
  assert.equal(selected.action.selector, key(mine))
  assert.equal(selected.resolvedIssuance, mine)
  assert(!active(s, mine, alice, a) && active(s, theirs, bob, a))

  for (const lane of ['direct', 'relayed']) {
    const t = start(), opts = { lane }
    publish(t, [reuse(a)], opts)
    const H = BigInt(t.high)
    const select = word => bind(at, 0, a, key(word))
    reject(t, [select(0n)], '0/zero selector', opts)
    reject(t, [select(1n << 256n)], '0/selector word', opts)
    reject(t, [reuse(a), select(H + 1n)], '1/absolute selector', opts)
    reject(t, [select((1n << 128n) + H)], '0/absolute selector', opts)
    reject(t, [reuse(a), select(local | 1n)], '1/local selector', opts)
    reject(t, [select(local | 1n), reuse(a)], '0/local selector', opts)
    reject(t, [reuse(a), select(local | (1n << 128n))], '1/local selector', opts)
    reject(t, [reuse(a), withdraw(H + 2n)], '1/withdrawal bound', opts)
    const raw = structuredClone(t)
    const sequence = [reuse(a), select(local), withdraw(H + 1n)]
    if (credit === 1) {
      publish(raw, sequence, opts)
      assert.equal(head(raw, at).selected, a)
      assert(!active(raw, Number(H + 1n), alice, a))
    } else reject(raw, sequence, '1/terminal credit', opts)
    reject(t, [withdraw(local)], '0/withdrawal bound', opts)
    reject(t, [bind(old, 0, a, key(H))], '0/unexpected credit', opts)
    // H resolves to the last committed issuance. H+1 cannot be predicted.
    publish(t, [select(H)], opts)
    assert.equal(t.history.at(-1).resolvedIssuance, Number(H))
    publish(t, [reuse(a), bind(at, 1, a, key(local | 0n))], opts)
    assert.equal(t.history.at(-1).action.selector, '8' + '0'.repeat(63))
    assert.equal(t.history.at(-1).resolvedIssuance, t.history.at(-2).admission)
    assert.equal(head(t, at).selected, a)
    publish(t, [bind(at, 2, a, key(H))], opts)
    assert.equal(t.history.at(-1).resolvedIssuance, Number(H))
    publish(t, [reuse(b), reuse(a), bind(at, 3, a, key(local | 1n))], opts)
    assert.equal(t.history.at(-1).resolvedIssuance, t.history.at(-2).admission)
    assert.equal(t.nonce.get(alice) ?? 0, lane === 'relayed' ? 5 : 0)
  }
}

// A handoff is a checked convention for the application. The two positions
// stay independent even after a later authorized write to the old position.
{
  const next = install('revised review policy'), s = start()
  publish(s, [bind(old, 0, a)])
  const before = head(s, old)
  reject(s, [release(old, 1), bind(next, 0, go)], '1/subject')
  assert.equal(head(s, old).selected, a)
  assert.equal(head(s, next).state, 'UNSET')
  publish(s, [release(old, 1), bind(next, 0, a)])
  const [from, to] = s.history.slice(-2)
  assert.equal(from.admission + 1, to.admission)
  assert.equal(from.next.prevAdmission, before.admission)
  assert.equal(from.next.state, 'RELEASED')
  assert.equal(to.next.rev, 1)
  assert.equal(to.next.selected, before.selected)
  const adopted = binding(alice, next)
  assert.notEqual(adopted, c.binding)
  publish(s, [bind(old, 2, b)])
  assert.equal(s.heads.get(adopted).selected, a)
  publish(s, [release(next, 1)])
  assert.equal(head(s, old).selected, b)
  assert.equal(s.heads.get(adopted).selected, null)
}

// Additional preverified facts for transition 01, built from known T2 fields.
// 1 = game Ref, 2 = Optional(Ref SELF), 3 = Optional(Text), 4 = editable Text.
// The projections below are fixture inputs, not a second general decoder.
{
  const field = (i, name, shape) => hex([i]) + S(name) + S(name) + '000000' + shape
  const d = '02' + S('edition') + '2004' + field(1, 'game', '090101' + type('Game')) +
    field(2, 'parent', '22090100') + field(3, 'category', '22050000') + field(4, 'text', '050000') + '00'
  const edition = H('efs/type/2', d)
  types.add(edition)
  function value(parent, preserved, text) {
    const body = chess + (parent ? '01' + parent : '00') + preserved + S(text)
    const id = H('efs/record/1', edition + K(body))
    records.set(id, { type: edition, body, parent, preserved })
    return id
  }
  const first = value(null, '00', 'first')
  const wrongPresence = value(first, '0100', 'empty differs from absent')
  const second = value(first, '00', 'second')
  const third = value(second, '00', 'third')
  const at = install('continue with category', 0, edition, true), s = start()
  reject(s, [bind(at, 0, second)], '0/parent')
  publish(s, [bind(at, 0, first), mask(at, 1)])
  reject(s, [bind(at, 2, wrongPresence)], '0/preserved')
  reject(s, [bind(at, 2, first)], '0/parent')
  publish(s, [bind(at, 2, second), release(at, 3)])
  reject(s, [bind(at, 4, first)], '0/parent')
  reject(s, [bind(at, 4, second)], '0/parent')
  publish(s, [bind(at, 4, third)])
  assert.equal(head(s, at).selected, third)

  const fourth = value(third, '00', 'fourth')
  const changed = value(third, '0100', 'lossy')
  // Divergent editors can separately approve the same proposal. A single
  // immediate-parent check cannot extend two different selected parents.
  {
    const club = start(), theirs = value(first, '00', 'another branch')
    publish(club,[bind(at,0,first),bind(at,1,second)])
    publish(club,[bind(at,0,first),bind(at,1,theirs)],{who:bob})
    publish(club,[bind(at,2,third)])
    reject(club,[bind(at,2,third)],'0/parent',{who:bob})
    const agree = install('endorse exact edition',0,edition)
    const allAgree = () => [alice,bob].every(who=>head(club,agree,who).selected===third)
    publish(club,[bind(agree,0,third)])
    assert(!allAgree())
    publish(club,[bind(agree,0,third)],{who:bob})
    assert(allAgree())
    assert.equal(head(club,at,bob).selected,theirs)
    publish(club,[release(agree,1)],{who:bob})
    assert(!allAgree())
    assert.equal(head(club,at).selected,third)
  }
  const oldStrict = install('strict destination', 0, edition, true)
  const sameLawShape = install('unlisted source', 0, edition, true)
  const next = install('museum continuity', 0, edition, true, [at])
  const joint = install('museum continuity', 0, edition, true, [sameLawShape,at])
  assert.notEqual(joint.role,next.role)
  assert.equal(install('museum continuity',0,edition,true,[at,sameLawShape]).role,joint.role)
  assert.throws(() => install('duplicate',0,edition,true,[at,at]),assert.AssertionError)
  const loose = install('any edition',0,edition)
  assert.throws(() => install('wrong transition',0,edition,true,[loose]),assert.AssertionError)
  const other = install('library continuity', 0, edition, true, [at])
  const withCredit = install('museum credit', 2, edition, true, [at])
  const move = (from,rev,to,id,selector) => [release(from,rev),bind(to,0,id,selector)]
  assert.notEqual(next.role,oldStrict.role)
  const onward = install('second transfer',0,edition,true,[next])
  const secondCredit = install('separate credit',2,edition,true,[withCredit])
  for (const lane of ['direct','relayed']) {
    const t = structuredClone(s), opts = { lane }
    // Old rules still refuse non-root initialization, even in a pair.
    reject(t, move(at,5,oldStrict,third), '1/parent', opts)
    reject(t, [bind(next,0,first)], '0/carry pair', opts)
    reject(t, [mask(next,0)], '0/carry pair', opts)
    reject(t, move(at,5,next,first), '1/carry target', opts)
    reject(t, move(at,4,next,third), '0/revision', opts)
    reject(t, move(at,5,next,third), '0/revision', { lane,who:bob })
    reject(t, [...move(at,5,next,third),release(next,1)], '1/carry pair', opts)
    reject(t, move(at,5,withCredit,third), '1/zero selector', opts)
    const copy = structuredClone(t)
    publish(copy,[bind(sameLawShape,0,first),bind(sameLawShape,1,second),bind(sameLawShape,2,third)],opts)
    reject(copy,move(sameLawShape,3,next,third),'1/carry source',opts)
    assert.equal(head(copy,sameLawShape).selected,third)
    const twoSources = structuredClone(copy)
    publish(twoSources,move(sameLawShape,3,joint,third),opts)
    assert.equal(head(twoSources,joint).selected,third)
    reject(twoSources,move(at,5,joint,third),'1/revision',opts)
    assert.equal(head(twoSources,at).selected,third)
    publish(copy,[mask(at,5)],opts)
    reject(copy,move(at,6,next,third),'1/carry target',opts)
    const credited = structuredClone(t)
    publish(credited,[reuse(third)],opts)
    const i = credited.high
    reject(credited,move(at,5,withCredit,first,key(i)),'1/carry target',opts)
    assert(active(credited,i,alice,third)) // separately committed REUSE survives
    publish(credited,move(at,5,withCredit,third,key(i)),opts)
    publish(credited,[withdraw(i),reuse(third)],opts)
    const j = credited.high
    assert(!active(credited,i,alice,third))
    reject(credited,move(withCredit,1,secondCredit,third,key(i)),'1/credit',opts)
    assert.equal(head(credited,withCredit).selected,third)
    publish(credited,move(withCredit,1,secondCredit,third,key(j)),opts)
    publish(credited,[withdraw(j)],opts)
    assert.equal(head(credited,secondCredit).selected,third)
    assert(!active(credited,j,alice,third))
    publish(credited,[release(secondCredit,1)],opts)
    reject(credited,[bind(secondCredit,2,third,key(j))],'0/credit',opts)
    publish(credited,[reuse(third)],opts)
    const k = credited.high
    reject(credited,[bind(secondCredit,2,third,key(k)),mask(secondCredit,3),withdraw(k)],
      '0/terminal credit',opts)
    assert.equal(head(credited,secondCredit).state,'RELEASED')
    assert.equal(head(credited,secondCredit).rev,2)
    assert(active(credited,k,alice,third))
    publish(credited,[bind(secondCredit,2,third,key(k))],opts)
    assert.equal(head(credited,secondCredit).selected,third)

    publish(t,move(at,5,next,third),opts)
    const pair = t.history.slice(-2)
    assert.equal(head(t,at).state,'RELEASED')
    assert.equal(head(t,next).selected,third)
    reject(t,[bind(next,1,second)],'0/parent',opts)
    reject(t,[bind(next,1,changed)],'0/preserved',opts)
    const edit = structuredClone(t)
    publish(edit,[bind(next,1,fourth)],opts)
    assert.equal(head(edit,next).selected,fourth)
    publish(edit,[mask(next,2),bind(next,3,fourth)],opts)
    assert.equal(head(edit,next).selected,fourth)

    // Two valid branches. A choice of branch is a separate, trusted input.
    publish(t,[bind(at,6,fourth)],opts)
    publish(t,move(at,7,other,fourth),opts)
    const fork = t.history.slice(-2)
    publish(t,[release(next,1)],opts)
    // Reusing an already initialized destination cannot be a new seed.
    const used = structuredClone(t)
    publish(used,[bind(at,8,value(fourth,'00','fifth'))],opts)
    reject(used,move(at,9,next,head(used,at).selected),'1/revision',opts)
    assert.equal(head(used,at).state,'BOUND')

    // Stipulate trusted branch, collection decision and authority. Require every
    // seed in order. Another ordinary BIND never proves a transfer.
    const pin = ([x,y]) => ({release:x.admission,seed:y.admission,source:x.action.at.role,
      oldRev:x.before.rev,oldAdmission:x.before.admission,law:y.action.at.role,target:y.action.target})
    const read = (s, path) => {
      let expected=at.role, last=0
      if (!path?.length) return 'UNKNOWN'
      for (const p of path) {
        const x = s.history.find(e=>e.admission===p.release)
        const y = s.history.find(e=>e.admission===p.seed)
        if (!x || !y || x.action.op!=='RELEASE' || y.action.op!=='BIND' ||
            x.who!==alice || y.who!==alice || x.action.at.purpose!==c.purpose ||
            y.action.at.purpose!==c.purpose || x.action.at.subject!==chess ||
            y.action.at.subject!==chess || x.admission<=last || x.admission+1!==y.admission ||
            x.publication.first!==x.admission || x.publication.last!==y.admission ||
            y.publication.first!==x.admission || y.publication.last!==y.admission ||
            x.before.state!=='BOUND' || x.next.state!=='RELEASED' ||
            y.before.state!=='UNSET' || y.next.rev!==1 || y.next.state!=='BOUND' ||
            x.before.selected!==y.next.selected || p.source!==expected ||
            !laws.get(p.law)?.predecessors.includes(expected) ||
            Object.keys(pin([x,y])).some(k=>p[k]!==pin([x,y])[k])) return 'UNKNOWN'
        expected=p.law
        last=p.seed
      }
      const h=head(s,checked(expected))
      return h.state==='BOUND' ? h.selected : h.state
    }
    const chosen = pin(pair), alternate = pin(fork)
    assert.equal(read(t,[chosen]),'RELEASED')
    assert.equal(read(t,[alternate]),fourth)
    assert.equal(read(t,[{...chosen,target:fourth}]),'UNKNOWN')
    assert.equal(read(t,null),'UNKNOWN')
    assert.equal(read(edit,[{...chosen,seed:edit.high,target:fourth}]),'UNKNOWN')
    const chain = structuredClone(edit)
    publish(chain,move(next,4,onward,fourth),opts)
    const step2 = pin(chain.history.slice(-2))
    assert.equal(read(chain,[chosen,step2]),fourth)
    assert.equal(read(chain,[step2]),'UNKNOWN')
    assert.equal(read(chain,[chosen]),'RELEASED')
  }

  console.log('Carry vector', {source:at.role, successor:next.role, edition, third})
}

console.log('C1/C2 model passed', accepted, 'accepted publications and', refused, 'atomic refusals.')
