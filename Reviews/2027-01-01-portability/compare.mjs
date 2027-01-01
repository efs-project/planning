// Offline comparison only. Prior ledger effects, credentials and the list of
// chosen sources are explicit trust inputs. No wallets or execution engine.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {parseDefinition,inspectValue} from '../2026-12-31-types-spec/reader.mjs'
const {types,records,keys:k,subject}=JSON.parse(readFileSync(new URL('./vectors.json',import.meta.url)))
const eq=assert.deepEqual
const raw=h=>Buffer.from(h,'hex')
const K=b=>createHash('keccak-256').update(b).digest()
const H=(domain,...bytes)=>K(Buffer.concat([K(Buffer.from(domain)),...bytes])).toString('hex')
const word=n=>raw(BigInt(n).toString(16).padStart(64,'0'))
const file=(p,s)=>H('efs/subject/1',raw(p),raw(s))
const principal=word(42).toString('hex'),salt=word(7).toString('hex')
const contract=origin=>H('efs/principal/1',word(2),word(origin),word(42))
eq(file(principal,salt),subject)
eq(new Set([subject,file(contract(1),salt),file(contract(2),salt)]).size,3)
const laws=new Map(),ids={}
for(const {d,id,concept} of types){
  const l=parseDefinition(raw(d))
  eq(l.type,id)
  assert(!l.rule && l.deps.every(t=>laws.has(t)))
  laws.set(id,l)
  ids[concept]=id
}
const packet=new Map(records.map(r=>[r.id,r]))
const prior=()=>({types:laws,rules:new Set(),records:new Map()})
function read(p,r){
  const result=inspectValue(laws.get(r.type),raw(r.body),p,r.id)
  assert.equal(result.dependencies,'COMPLETE','missing dependency')
  return {id:r.id,type:r.type,body:r.body,fields:result.value,edges:result.edges}
}
const all=prior(),values=new Map()
for(const r of records){
  const v=read(all,r)
  values.set(r.id,v)
  all.records.set(r.id,r.type)
}
const revision=t=>[ids['file-edition'],ids['declared-edition'],ids['file-edition-2'],ids['collection-snapshot']].includes(t)
const object=v=>v.fields.get(1n),parent=v=>v.fields.get(2n)?.some??null
assert.notEqual(k.X,k.W)
eq(values.get(k.I).fields.get(3n),[k.A,k.B,k.A])
eq(values.get(k.J).fields.get(3n),[k.A,k.A,k.B])
assert.notEqual(k.I,k.J)
eq(values.get(k.I).edges.filter(e=>e.target===k.A).map(x=>x.ordinal),[1,3])
const badBody=k.Y+packet.get(k.N).body.slice(64)
const badID=H('efs/record/1',raw(ids['file-edition']),K(raw(badBody)))
packet.set(badID,{id:badID,type:ids['file-edition'],body:badBody})
// Structural SELF matches. Equality of owning object is an extra condition.
eq(parent(read(all,packet.get(badID))),k.B)
assert.throws(()=>read(prior(),packet.get(k.B)))
const decl=values.get(k.Z).fields
eq(file(decl.get(1n),decl.get(2n)),subject)
assert.notEqual(k.Z,subject)

// A publication stages every leaf in order. The caller supplies an already
// authenticated local actor. Strict start is a proposal, not an existing C1.
const empty=profile=>({profile,events:[],known:new Map(),created:new Map(),declared:new Map(),
  records:new Map(),issues:new Map(),heads:new Map(),stopped:new Set(),receipts:new Map()})
const slot=(who,x,rule)=>JSON.stringify([who,x,rule])
const pub=id=>({op:'publish',id})
const reuse=id=>({op:'reuse',id})
const create={op:'create',salt}
const withdraw=n=>({op:'withdraw',n})
const choose=(x,id,rev=0,rule='pick',credit=0)=>({op:'bind',x,id,rev,rule,credit})
const start=b=>'start02@'+b
const named=(s,n,who,id)=>{const p=s.issues.get(n);return p?.who===who&&p.id===id&&!p.end}
function apply(s,who,actions,request){
  const intent=JSON.stringify([who,actions])
  if(request&&s.receipts.has(request)){
    eq(s.receipts.get(request),intent)
    return 'HISTORICAL'
  }
  assert(!s.stopped.has(who),'stopped')
  const st=structuredClone(s),pending=[]
  for(const a of actions){
    const n=st.events.length+1
    if(a.op==='publish'||a.op==='reuse'){
      if(a.op==='reuse')assert(st.records.has(a.id),'unknown reuse')
      const p=prior()
      for(const [id,r] of st.records)p.records.set(id,r.type)
      const v=read(p,packet.get(a.id))
      if(revision(v.type)){
        if(v.type===ids['declared-edition'])assert(st.known.has(object(v)),'unrecognized subject')
        if(parent(v))assert(object(st.records.get(parent(v)))===object(v),'parent belongs elsewhere')
      }
      if(v.type===ids.declaration&&st.profile==='declaration'){
        const x=file(v.fields.get(1n),v.fields.get(2n))
        if(!st.known.has(x))st.known.set(x,n)
        if(!st.declared.has(x))st.declared.set(x,n)
      }
      st.records.set(a.id,v)
      st.issues.set(n,{who,id:a.id,end:0})
    }else if(a.op==='create'){
      const x=file(who,a.salt)
      assert(!st.created.has(x),'already created')
      st.created.set(x,n)
      if(!st.known.has(x))st.known.set(x,n)
    }else if(a.op==='withdraw'){
      const p=st.issues.get(a.n)
      assert(p&&p.who===who&&!p.end,'wrong issuance')
      p.end=n
    }else{
      const key=slot(who,a.x,a.rule),old=st.heads.get(key)
      assert((old?.rev??0)===a.rev,'stale')
      if(a.op==='bind'){
        const v=st.records.get(a.id)
        assert(v&&revision(v.type)&&object(v)===a.x,'wrong subject')
        if(a.rule!=='pick'){
          assert(v.type===ids['file-edition'],'typed only')
          if(a.rule!=='01')assert(a.credit>0,'named issuance required')
          if(old)assert(parent(v)===old.id,'wrong parent')
          else if(a.rule==='01')assert(!parent(v),'root required')
          else assert(a.rule===start(a.id),'wrong anchor')
        }
        if(a.credit){
          assert(named(st,a.credit,who,a.id),'credit at bind')
          pending.push(a)
        }
        st.heads.set(key,{rev:a.rev+1,id:a.id,state:'BOUND',credit:a.credit,n})
      }else{
        assert(['mask','release'].includes(a.op)&&old,'no previous choice')
        st.heads.set(key,{...old,rev:a.rev+1,state:a.op==='mask'?'MASKED':'RELEASED',n})
      }
    }
    st.events.push({who,first:s.events.length+1,...a})
  }
  for(const a of pending)assert(named(st,a.credit,who,a.id),'credit at end')
  if(request)st.receipts.set(request,intent)
  Object.assign(s,st)
  return 'APPLIED'
}
let refusals=0
function refuses(s,who,actions,why){
  const before=structuredClone(s)
  assert.throws(()=>apply(s,who,actions),why)
  eq(s,before)
  refusals++
}
const north=word(9).toString('hex'),south=word(10).toString('hex'),stranger=word(11).toString('hex')
const local=empty('legacy')
apply(local,stranger,[pub(k.Z)])
refuses(local,north,[pub(k.AZ)],/unrecognized/)
apply(local,north,[create])
assert(!local.known.has(subject))
local.profile='declaration'
assert(!local.known.has(subject)) // indexing already known bytes changes no state
refuses(local,north,[pub(k.AZ),reuse(k.Z)],/unrecognized/)
apply(local,north,[reuse(k.Z),pub(k.AZ),pub(k.BZ)])
eq([local.known.get(subject),local.declared.get(subject),local.created.get(subject)],[3,3,undefined])
const fresh=empty('declaration')
apply(fresh,stranger,[pub(k.Z)])
apply(fresh,stranger,[withdraw(1)])
refuses(fresh,north,[pub(k.AZ),pub(k.BZ),choose(subject,k.NZ)],/wrong subject/)
apply(fresh,north,[pub(k.AZ),pub(k.BZ),pub(k.NZ),choose(subject,k.NZ)])
apply(fresh,south,[pub(k.SZ),choose(subject,k.SZ)])
const oldHeads=structuredClone(fresh.heads)
const retired=structuredClone(fresh)
retired.stopped.add(principal)
refuses(retired,principal,[create],/stopped/)
apply(fresh,principal,[create],'return')
eq([fresh.known.get(subject),fresh.declared.get(subject),fresh.created.get(subject)],[1,1,9])
eq(fresh.heads,oldHeads)
refuses(fresh,principal,[create],/already created/)
fresh.stopped.add(principal)
eq(apply(fresh,principal,[create],'return'),'HISTORICAL')
refuses(fresh,principal,[create],/stopped/)
const first=empty('declaration')
apply(first,principal,[create])
apply(first,stranger,[pub(k.Z)])
eq([first.known.get(subject),first.declared.get(subject),first.created.get(subject)],[1,2,1])

// A local stop is a separate input. A different Principal using the same
// salt has its own CREATE, even if also the source's new controller.
const successor=word(43).toString('hex')
apply(retired,successor,[create])
assert(!retired.created.has(subject))
eq(retired.heads,oldHeads)

// Exact T2 object and parent. Model just the credit-02 variant of strict start.
// Credit numbers below denote resolved earlier issuances, never wire selectors.
const a=empty('typed'), b=empty('typed')
apply(a,north,[k.X,k.A,k.B].map(pub))
apply(b,south,[k.X,k.A,k.B].map(pub))
const law=start(k.B), h=slot(north,k.X,law)
refuses(a,north,[choose(k.X,k.B,0,'01')],/root required/)
const bySteps=structuredClone(a)
apply(bySteps,north,[choose(k.X,k.A,0,'01'),choose(k.X,k.B,1,'01')])
eq(bySteps.events.slice(-2).map(e=>e.id),[k.A,k.B])
eq(bySteps.heads.get(slot(north,k.X,'01')).rev,2)
refuses(a,north,[{op:'mask',rule:law,x:k.X,rev:0}],/no previous/)
refuses(a,north,[choose(k.X,k.A,0,law,2)],/wrong anchor/)
refuses(a,north,[pub(k.Y),pub(badID)],/parent belongs/)
refuses(a,north,[choose(k.X,k.B,0,law,3),withdraw(3)],/at end/)
refuses(a,north,[withdraw(3),choose(k.X,k.B,0,law,3)],/at bind/)
refuses(a,south,[choose(k.X,k.B,0,law,3)],/at bind/)
apply(a,north,[choose(k.X,k.B,0,law,3)])
apply(a,north,[pub(k.N)])
apply(a,north,[choose(k.X,k.N,1,law,5)])
const nCut=structuredClone(a)
apply(a,north,[reuse(k.N),withdraw(5)])
assert(named(nCut,5,north,k.N)&&!named(a,5,north,k.N)&&named(a,7,north,k.N))
eq(a.heads.get(h),nCut.heads.get(h))
refuses(a,north,[pub(k.S),choose(k.X,k.S,2,law,3)],/wrong parent/)
refuses(a,north,[pub(k.N2),choose(k.X,k.N2,1,law,3)],/stale/)
apply(b,south,[pub(k.S),choose(k.X,k.S)])
apply(a,stranger,[pub(k.R),pub(k.Q),pub(k.Y),pub(k.F),pub(k.link)])
apply(a,north,[pub(k.W),pub(k.gN),pub(k.gF)])
apply(b,south,[pub(k.W),pub(k.gS)])
// A curator can name a second Work without changing the cited edition.
apply(b,south,[pub(k.Y),pub(k.F),pub(k.W2),pub(k.gF2)])
apply(b,south,[pub(k.N),pub(k.N2),pub(k.V)])
eq(parent(b.records.get(k.V)),k.N2)
assert(![ids['file-edition']].includes(b.records.get(k.V).type))
assert.throws(()=>read(prior(),packet.get(k.V)))

// A release is the exact pair at an independently named publication.
// Another issuer or a later publication can add observations, never alter it.
const c=empty('typed'),artist=word(27).toString('hex')
apply(c,stranger,[k.X,k.A,k.B,k.N,k.S,k.Y,k.F,k.Y2,k.W2].map(pub))
apply(c,artist,[pub(k.M),pub(k.C)])
apply(c,artist,[pub(k.gM)])
apply(c,stranger,[reuse(k.M),pub(k.Calt)])
apply(c,north,[pub(k.G)])
apply(c,south,[pub(k.T)])
function release(s,at,author,expected){
  const [first,second,next]=s.events.slice(at-1,at+2)
  if(!first||!second||first.first!==at||second.first!==at||next?.first===at||
     first.who!==author||second.who!==author||first.id!==expected||
     first.op!=='publish'||second.op!=='publish')return null
  const v=inventory([['press',s]]).at[0][1].get(second.id)
  if(!v)return {status:'UNRESOLVED',output:first.id,manifest:second.id}
  if(v.type!==ids['remix-credits']||object(v)!==expected)return null
  return v.fields.get(2n)
}
eq(release(c,10,artist,k.M),[k.N,k.S])
eq(release(c,13,artist,k.M),null)
eq(release(c,13,stranger,k.M),null)
const twin=structuredClone(c)
apply(twin,stranger,[pub(k.M),pub(k.Calt)])
eq(release(twin,17,stranger,k.M),[k.N])
eq(release(twin,10,artist,k.M),[k.N,k.S])
eq(release(twin,17,artist,k.M),null)

// Exhaustive small-fixture scan. A source entry stands for one explicitly
// trusted closed branch/cut. A null entry represents a missing or failed cut.
// Semantic expansion must never use a hidden graph of all fixture records.
const lawV1=ids['file-edition'],lawV2=ids['file-edition-2']
function inventory(sources){
  const gaps=[],at=[]
  for(const [label,s] of sources){
    if(!s){gaps.push(label);continue}
    const p=prior(),rows=new Map()
    for(const leaf of s.events){
      if(!['publish','reuse'].includes(leaf.op)||rows.has(leaf.id))continue
      const r=s.records.get(leaf.id)
      if(!r||r.id!==leaf.id||!laws.has(r.type)||!/^(?:[0-9a-f]{2})+$/.test(r.body)||
          H('efs/record/1',raw(r.type),K(raw(r.body)))!==leaf.id){
        gaps.push(label+'/'+leaf.id)
        continue
      }
      const l=laws.get(r.type)
      if(inspectValue(l,raw(r.body),p,r.id).dependencies!=='COMPLETE'){
        gaps.push(label+'/'+leaf.id)
        continue
      }
      const v=read(p,r)
      if(revision(v.type)&&parent(v))eq(object(rows.get(parent(v))),object(v))
      rows.set(v.id,v)
      p.records.set(v.id,v.type)
    }
    at.push([label,rows])
  }
  return {at,gaps}
}
function walk(sources,base,supported=[lawV1,lawV2]){
  const queue=[base],seen=new Set(),rows=[]
  const {at,gaps}=inventory(sources)
  while(queue.length){
    const target=queue.shift()
    if(seen.has(target))continue
    seen.add(target)
    for(const [label,records] of at){
      for(const v of records.values()){
        if(!v.edges.some(e=>e.target===target))continue
        if([lawV1,lawV2].includes(v.type)&&!supported.includes(v.type)){
          gaps.push(label+'/'+v.type)
          continue
        }
        if(!supported.includes(v.type)||parent(v)!==target)continue
        const p=records.get(target)
        assert(p&&object(p)===object(v))
        rows.push([label,v.id])
        queue.push(v.id)
      }
    }
  }
  seen.delete(base)
  return {keys:seen,rows,gaps,scope:gaps.length?'PARTIAL':'COMPLETE'}
}
// Independently supplied immutable history need not be selected or supported.
const archive=empty('typed')
apply(archive,stranger,[k.X,k.A,k.B].map(pub))
apply(archive,stranger,[1,2,3].map(withdraw))
assert([...archive.issues.values()].every(i=>i.end))
eq([archive.created.size,archive.heads.size],[0,0])
eq(walk([['archive',archive]],k.A).keys,new Set([k.B]))
apply(archive,north,[pub(k.N)])
apply(archive,south,[pub(k.S)])
eq(walk([['archive',archive]],k.B).keys,new Set([k.N,k.S]))
eq(archive.heads.size,0)

const cuts=[['north',a],['south',b],['press',c]]
const both=walk(cuts,k.B),off=walk([['north',a],['south',null]],k.B)
eq(both.keys,new Set([k.N,k.S,k.N2,k.V]))
eq(both.rows.filter(([,id])=>id===k.N).length,3)
eq(off.keys,new Set([k.N]))
eq([both.scope,off.scope],['COMPLETE','PARTIAL'])
const old=walk(cuts,k.B,[lawV1])
assert(!old.keys.has(k.V)&&old.scope==='PARTIAL')
const dropped=structuredClone(b)
dropped.records.delete(k.V)
const withoutBody=walk([['north',a],['south',dropped],['press',c]],k.B)
eq(withoutBody.keys,new Set([k.N,k.S,k.N2]))
eq(withoutBody.scope,'PARTIAL')
dropped.records.delete(k.N)
eq(walk([['south',dropped]],k.B).keys,new Set([k.S]))
eq(walk([['south',dropped]],k.B).scope,'PARTIAL')
// Each label identifies exactly one named branch and cut in this test.
function lens(sources,label,position){
  const matches=sources.filter(([key])=>key===label)
  if(matches.length!==1||!matches[0][1])return ['UNKNOWN',null]
  const v=matches[0][1].heads.get(position)
  return [v?.state??'UNSET',v?.state==='BOUND'?v.id:null]
}
const southPick=slot(south,k.X,'pick'),originalPick=slot(principal,k.X,'pick')
eq(lens(cuts,'north',h),['BOUND',k.N])
eq(lens(cuts,'south',southPick),['BOUND',k.S])
eq(lens(cuts,'south',h),['UNSET',null])
eq(lens(cuts,'source',originalPick),['UNKNOWN',null])
const origin=empty('typed')
apply(origin,principal,[pub(k.X),pub(k.A),pub(k.B),choose(k.X,k.B)])
const withSource=[...cuts,['source',origin]]
eq(lens(withSource,'source',originalPick),['BOUND',k.B])
eq(walk(withSource,k.B),both)
eq(lens(withSource,'north',h),['BOUND',k.N])
eq(lens(withSource,'south',southPick),['BOUND',k.S])
const other=structuredClone(b)
apply(other,principal,[choose(k.X,k.S)])
const choices=[...withSource,['elsewhere',other]]
for(const order of [choices,choices.toReversed()]){
  eq(lens(order,'source',originalPick),['BOUND',k.B])
  eq(lens(order,'elsewhere',originalPick),['BOUND',k.S])
}
for(const op of ['mask','release']){
  const stopped=structuredClone(origin)
  apply(stopped,principal,[{op,x:k.X,rule:'pick',rev:1}])
  eq(stopped.heads.get(originalPick).id,k.B)
  eq(lens([['later',stopped]],'later',originalPick),[op==='mask'?'MASKED':'RELEASED',null])
}

// The relation value is a node, the occurrence of a claim is separate.
// All receipts here are trusted synthetic observations, no finality proof.
function related(s,id,t){
  const {at,gaps}=inventory([['cut',s]])
  assert(!gaps.length,'incomplete relation inventory')
  return Array.from(at[0][1].values()).filter(v=>v.type===t&&v.edges.some(e=>e.target===id)).map(v=>v.id)
}
for(const endpoint of [k.N,k.S,k.M]){
  const candidates=related(c,endpoint,ids['remix-credits'])
  assert(candidates.includes(k.C))
  const cited=release(c,10,artist,k.M)
  assert([k.M,...cited].includes(endpoint))
}
eq(related(c,k.M,ids['remix-credits']),[k.C,k.Calt])
eq(related(c,k.F,ids.influence),[k.G])
eq(related(c,k.M,ids.influence),[k.G])
eq(related(c,k.G,ids.disagreement),[k.T])
eq(related(twin,k.N,ids['remix-credits']),[k.C,k.Calt])
eq(related(twin,k.S,ids['remix-credits']),[k.C])
const withdrawn=structuredClone(c)
apply(withdrawn,artist,[withdraw(11)])
eq(release(withdrawn,10,artist,k.M),[k.N,k.S])
assert(!named(withdrawn,11,artist,k.C))
assert(named(withdrawn,10,artist,k.M))
const cache=structuredClone(c)
cache.records.get(k.C).fields=cache.records.get(k.Calt).fields
eq(release(cache,10,artist,k.M),[k.N,k.S]) // recompute from bytes
cache.records.set(k.C,{...cache.records.get(k.Calt),id:k.C})
const unresolved={status:'UNRESOLVED',output:k.M,manifest:k.C}
eq(release(cache,10,artist,k.M),unresolved)
assert.throws(()=>related(cache,k.S,ids['remix-credits']),/incomplete/)
cache.records.delete(k.C)
eq(release(cache,10,artist,k.M),unresolved)
const replica=structuredClone(c)
apply(replica,stranger,[pub(k.M),pub(k.C)])
apply(replica,artist,[withdraw(11)])
eq(release(replica,10,artist,k.M),[k.N,k.S])
eq(release(replica,17,stranger,k.M),[k.N,k.S])
assert(!named(replica,11,artist,k.C)&&named(replica,18,stranger,k.C))
const claimants=s=>[...s.issues.values()].filter(p=>[k.G,k.T].includes(p.id)).map(p=>[p.who,p.end])
eq(claimants(c),[[north,0],[south,0]])
const later=structuredClone(c)
apply(later,north,[withdraw(15)])
eq(claimants(later),[[north,17],[south,0]])
eq(related(later,k.G,ids.disagreement),[k.T])
const echoed=structuredClone(c)
apply(echoed,stranger,[pub(k.G)])
apply(echoed,north,[withdraw(15)])
eq(claimants(echoed),[[north,18],[south,0],[stranger,0]])
eq(related(echoed,k.G,ids.disagreement),[k.T])
eq(release(later,10,artist,k.M),[k.N,k.S])
eq(related(a,k.F,ids.catalogue),[k.gF])
eq(related(b,k.F,ids.catalogue),[k.gF2])
eq(related(a,k.B,ids['derived-file']),[k.link])
eq(related(a,k.F,ids['derived-file']),[k.link])
eq(parent(c.records.get(k.M)),null)
assert(!both.keys.has(k.M))
assert(!both.keys.has(k.F))
// A move between exact snapshots has two possible entry correspondences.
const items=id=>values.get(id).fields.get(3n)
for(const permutation of [[0,2,1],[2,0,1]])eq(permutation.map(i=>items(k.I)[i]),items(k.J))
eq(values.get(k.J).edges.filter(e=>e.target===k.A).map(e=>e.ordinal),[2,3])
const bodyLength=(n,child)=>32+1+(child?32:0)+1+32*n // counts below 128 only
eq([125,126].map(n=>[bodyLength(n,false),bodyLength(n,true)]),[[4034,4066],[4066,4098]])
const literal=raw(packet.get(k.Name).body).subarray(1)
eq(literal.toString(),'Guide.md')
assert(!K(literal).equals(K(raw(packet.get(k.Name).body))))
console.log(types.length+' definitions, '+records.length+' records, '+refusals+' unchanged-state refusals')
console.log('B descendants:',both.keys.size,'distinct,',both.rows.length,'source rows,',both.scope)
console.log('North only, missing South:',off.keys.size,'distinct,',off.scope)
console.log('Remix: 2 artist credits, 1 disputed influence, no revision parent')
console.log('Collection: 2 possible reorder histories for identical snapshots')
