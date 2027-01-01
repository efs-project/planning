// T2 logical work model over known fixture shapes. No EVM or gas measurements.
import assert from 'node:assert/strict'
const ref={tag:'ref'}, bool={tag:'bool'}
const struct=(...fields)=>({tag:'struct',fields})
const list=item=>({tag:'list',item})
const optional=item=>({tag:'optional',item})
function declaration(n) {
  if(n.fields) return 1+n.fields.length+n.fields.reduce((a,f)=>a+declaration(f),0)
  if(n.item) return 1+declaration(n.item)
  return n.tag==='ref'?2:1 // one Alt per fixture Ref
}
function walk(n,v) {
  let bytes=0, visits=declaration(n), links=0
  function step(t,x) {
    visits++
    switch(t.tag){
      case 'struct': return t.fields.forEach((f,i)=>step(f,x[i]))
      case 'list':
        assert(x.length < 16384)
        bytes+=x.length<128?1:2
        return x.forEach(e=>step(t.item,e))
      case 'optional': bytes++; if(x!==null)step(t.item,x); return
      case 'ref': bytes+=32; links++; return
      case 'bool': bytes++; return
      default: throw Error('fixture shape')
    }
  }
  step(n,v)
  return {visits,links,bytes}
}
const fits=(w,limit=4096)=>w.bytes<=limit && w.visits<=4096 && w.links<=256
const checks=(walks,mode)=> {
  const headroom=mode==='perWalk'?walks.every(w=>fits(w)):
    walks.every(w=>w.bytes<=4096) && walks.reduce((s,w)=>s+w.visits,0)<=4096 &&
    walks.reduce((s,w)=>s+w.links,0)<=256
  return headroom?'FITS_LOGICAL':'LIMIT'
}
// The third field is a preserved flag. The fourth is the editable checklist.
const work=struct(ref,optional(ref),bool,list(bool))
const example=(count,root)=>walk(work,['work',root?null:'parent',true,Array(count).fill(root)])
for (const n of [1400,2050]) {
  const prior=example(n,true), next=example(n,false)
  assert.equal(prior.bytes,36+n)
  assert.equal(next.bytes,68+n)
  assert(fits(prior)&&fits(next))
  const operations=[next,next,prior] // publish, bind, compare retained fields
  assert.equal(checks(operations,'old'),'LIMIT')
  assert.equal(checks(operations,'perWalk'),'FITS_LOGICAL')
  assert.equal(checks(operations.slice(1),'old'),n===1400?'FITS_LOGICAL':'LIMIT')
  console.log('Bools',n,'walk visits',operations.map(x=>x.visits))
}
const pairs=struct(ref,list(struct(bool,bool)))
for (const n of [1359,1360,1361]) {
  const result=walk(pairs,['game',Array(n).fill([true,false])])
  assert.deepEqual(result,{visits:14+3*n,links:1,bytes:34+2*n})
  assert.equal(fits(result),n<=1360) // subject header never adds a walk
}
// Vary a tail of inner structs and a scalar List independently around the limit.
const boundary=struct(ref,list(struct(bool,bool)),list(bool))
for(let extra=0;extra<3;extra++) {
  const r=walk(boundary,['game',Array(1359).fill([true,false]),Array(extra).fill(true)])
  assert.equal(r.visits,4095+extra)
  assert.equal(fits(r),extra!==2)
}
const refs=struct(ref,optional(ref),list(ref))
for (const repeated of [true,false]) {
  const value=Array.from({length:96},(_,i)=>repeated?1:i+1)
  const r=walk(refs,['work','parent',value])
  assert.equal(r.links,98)
  assert.equal(r.bytes,3138)
  assert.equal(checks([r,r,r],'old'),'LIMIT')
  assert.equal(checks([r,r,r],'perWalk'),'FITS_LOGICAL')
  assert.equal(new Set(value).size,repeated?1:96)
}
for(const n of [127,128,255,256,257]){
  const r=walk(struct(list(ref)),Array.of(Array(n).fill(1)))
  assert.equal(fits(r),n===127)
  assert.equal(fits(r,16384),n<=256)
}
console.log('Visit, body, occurrence and atomic edit controls passed. Physical capacity untested.')
