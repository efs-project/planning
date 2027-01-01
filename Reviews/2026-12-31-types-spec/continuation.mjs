// Fixed-length T2 definitions and bodies, independently counted after decoding.
// Assume a checked transfer for the exact Work under two compatible rules.
// This measures logical space only. No execution, receipt or fee prediction.
import assert from 'node:assert/strict'
import {parseDefinition,inspectValue} from './reader.mjs'
import fixture from './vectors.json' with { type:'json' }

const raw = h => Buffer.from(h, 'hex')
const concat = (...parts) => Buffer.concat(parts)
function u(n) {
  const out = []
  do {
    out.push(n % 128 + (n >= 128 ? 128 : 0))
    n = Math.floor(n / 128)
  } while (n)
  return Buffer.from(out)
}
const s = x => concat(u(Buffer.byteLength(x)),Buffer.from(x))
const field = (id, name, node) => concat(u(id),s(name),s(name),Buffer.alloc(3),node)
const subject = fixture.records.find(r=>r.name==='Chess')
const game = parseDefinition(raw(fixture.types.find(t=>t.type===subject.type).d))
const initial = { types:new Map([[game.type,game]]), rules:new Set(), records:new Map() }
assert.equal(inspectValue(game,raw(subject.body),initial).record,subject.record)
initial.records.set(subject.record,subject.type)

function count(node, value, declaration) {
  switch (node.op) {
    case 0x20: {
      let n = 1
      for (const [id, f] of node.fields)
        n += Number(declaration) + count(f,value?.get(id),declaration)
      return n
    }
    case 0x22: return 1 + (declaration || value !== null ? count(node.item,value?.some,declaration) : 0)
    case 0x23: return 1 + (declaration ? count(node.item,undefined,true) :
      value.reduce((n,x)=>n+count(node.item,x,false),0))
    case 9: return 1 + (declaration ? node.types.size : 0)
    case 1: return 1
    default: throw Error('outside fixture grammar')
  }
}

function series(n, pair, childSize=n) {
  // Work, Optional(Ref SELF), preserved flag and a fixed-length editable List.
  const atom = pair ? concat(raw('2002'),field(1,'a',u(1)),field(2,'b',u(1))) : u(1)
  const d = concat(u(2),s('fixed checklist'),raw('2004'),
    field(1,'work',concat(raw('090101'),raw(game.type))),
    field(2,'parent',raw('22090100')),field(3,'category',u(1)),
    field(4,'items',concat(u(0x23),u(childSize),u(n+1),atom)),u(0))
  const t = parseDefinition(d)
  const prior = { ...initial, types:new Map(initial.types), records:new Map(initial.records) }
  prior.types.set(t.type,t)
  const items = Buffer.alloc(n*(pair?2:1))
  const encode = (parent,length=n) => concat(raw(subject.record),
    parent ? concat(u(1),raw(parent)) : u(0),u(1),u(length),items.subarray(0,length*(pair?2:1)))
  const make = parent => {
    const size = parent ? childSize : n
    const bytes = encode(parent,size)
    const read = inspectValue(t,bytes,prior)
    assert.equal(read.dependencies,'COMPLETE')
    assert.equal(read.value.get(1n),subject.record)
    assert.equal(read.value.get(2n)?.some ?? null,parent)
    assert.equal(read.value.get(3n),true)
    assert.equal(read.value.get(4n).length,size)
    prior.records.set(read.record,t.type)
    return {record:read.record,bytes:bytes.length,visits:count(t.root,undefined,true)+count(t.root,read.value,false)}
  }
  const root = make(null)
  items[0]=1
  const child = make(root.record)
  assert.throws(()=>inspectValue(t,encode(root.record,childSize-1),prior),/INVALID/)
  // At equal cardinality changing the Bool values cannot help.
  items.fill(1)
  const other = make(root.record)
  assert.notEqual(other.record,child.record)
  assert.equal(other.visits,child.visits)
  assert.equal(other.bytes,child.bytes)
  if (!pair && n === 4028 && n === childSize) {
    // Distinct successive BINDs with one preserved field. Each intermediate
    // record is the new value once and the previous value in the next check.
    let previous=child
    const walks=[]
    for(let i=0;i<16;i++) {
      items[0]^=1
      const next=make(previous.record)
      walks.push(previous,next)
      previous=next
    }
    assert.equal(walks.length,32)
    assert.equal(new Set(walks.map(x=>x.record)).size,17)
    assert(walks.every(x=>x.bytes===4096 && fits(x,profile)))
  }
  return {root,child}
}
const profile = {bytes:4096,visits:4096}
const fits = (w,p) => w.bytes<=p.bytes && w.visits<=p.visits
function assess({root,child},p) {
  const move = fits(root,p)
  const edit = [child,child,root].every(w=>fits(w,p))
  return {move,edit}
}
for (const [pair,n,dimension] of [[true,1358,'visits'],[false,4029,'bytes']]) {
  const last = series(n-1,pair), edge = series(n,pair)
  assert.deepEqual(assess(last,profile),{move:true,edit:true})
  assert.deepEqual(assess(edge,profile),{move:true,edit:false})
  assert.equal(edge.child[dimension],4097)
  assert.equal(edge.root[dimension],pair?4096:4065)
  assert.equal(last.child[dimension],pair?4094:4096)
  const larger = {...profile,[dimension]:4097}
  assert.deepEqual(assess(edge,larger),{move:true,edit:true})
  const smaller = {...profile,[dimension]:edge.root[dimension]-1}
  assert.equal(fits(edge.root,smaller),false) // cannot restore or compare retained value
  console.log(n,dimension,edge.root[dimension],'->',edge.child[dimension],'only the transfer fits at 4096')
}
// An old large value can block a continuing edit even when its proposed
// child has room. Simulate a shrinking List with a preserved flag.
const {root:old,child:shorter} = series(4014,false,100)
assert.equal(old.bytes,4050)
assert.equal(shorter.bytes,167) // count 100 takes one byte
assert([shorter,shorter,old].every(w=>fits(w,profile)))
const shrink = {bytes:4000,visits:4096}
assert(fits(shorter,shrink))
assert(![shorter,shorter,old].every(w=>fits(w,shrink)))
// Planner semantics only. Inputs stand for verified results on a state fork.
// A physical pass is never inferred from the shape checks above.
function offer(request, move, child, initial, after, current) {
  if (request==='commit both') return 'UNSUPPORTED'
  if (initial!==current) return 'REVIEW AGAIN'
  if (move!=='PASS') return 'KEEP SOURCE'
  if (request==='move only') return 'REVIEW MOVE'
  if (after!==initial+'/destination r1' || child!=='PASS') return 'KEEP SOURCE'
  return 'EXAMPLE FITS NOW'
}
const check=(request,move,child,after='A/destination r1',now='A') =>
  offer(request,move,child,'A',after,now)
for(const result of ['UNKNOWN','LIMIT','REFUSED']) {
  assert.equal(check('continue','PASS',result),'KEEP SOURCE')
  assert.equal(check('move only','PASS',result),'REVIEW MOVE')
  assert.equal(check('move only',result,'PASS'),'KEEP SOURCE')
}
assert.equal(check('continue','PASS','PASS','A/unused'),'KEEP SOURCE')
assert.equal(check('continue','PASS','PASS',undefined,'B'),'REVIEW AGAIN')
assert.equal(check('continue','PASS','PASS'),'EXAMPLE FITS NOW')
assert.equal(check('commit both','PASS','PASS'),'UNSUPPORTED')
console.log('Continuation boundaries and planner decisions checked. Physical simulation still required.')
