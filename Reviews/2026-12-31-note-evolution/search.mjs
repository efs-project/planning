// Query model. Uses real decoded Type and Record keys and simulated, pre-verified
// catalogue pages. No live API, completeness proof or text search service.
import assert from 'node:assert/strict'
import { types as t, rows } from './check.mjs'
const H='venue / branch / H'
const selected=['A','B']
const names=[['Notes','Field',t.One,'A'],['Notes','Lab',t.One,'B'],['Notes','Fake',t.Other,'Z'],['Journal','Log',t.One,'B']]
const labels=(word,sources)=>names.filter(([name,,,who])=>name===word && sources.includes(who))
assert.deepEqual(labels('Notes',selected).map(x=>x[1]),['Field','Lab'])
// Closed input, one latest observation per (source, anchor, exact member).
// A separate active claim is needed even for a newly named parent.
function claim(by,type,label,parents=[],family='Field'){
  return {by,type,family,label,parents,head:'BOUND',version:1,
    at:H,detail:{type,family},admission:by+'/'+family+'/'+label+'/1'}
}
const claims=[
  claim('A',t.Two,'2',[t.One]),claim('A',t.Three,'3',[t.Two]),
  claim('B',t.Branch,'2',[t.One]),claim('B',t.Three,'third',[t.Two]),
  claim('B',t.Merge,'merge',[t.Three,t.Branch]),
  claim('B',t.Branch,'2',[t.One],'Lab'),claim('B',t.Branch,'2',[t.One],'Log'),claim('Z',t.Other,'999',[t.One]),
  {...claim('A',t.Other,'fake'),detail:{family:'Lab',type:t.Two}}
]
function roster({sources=selected,heads=claims,family='Field',dropped=[],exact}={}){
  if(exact) return {members:new Map([[exact,[]]]),invalid:[],gaps:[],evidence:[]}
  const root=names.find(x=>x[1]===family&&sources.includes(x[3]))?.[2]
  assert(root,'anchor unknown')
  const members=new Map([[root,[]]]), invalid=[], gaps=[...dropped], evidence=[]
  for(const x of heads) {
    if(!sources.includes(x.by)||family!==x.family||dropped.includes(x.by))continue
    assert.equal(x.at,H)
    evidence.push(x)
    if(x.head==='RELEASED'||x.head==='MASKED')continue
    if(x.head!=='BOUND'||!x.detail){gaps.push(x.by+'/'+x.type);continue}
    if(x.type!==x.detail.type||family!==x.detail.family){invalid.push(x);continue}
    if(!members.has(x.type))members.set(x.type,[])
    members.get(x.type).push(x)
  }
  return {members,invalid,gaps,evidence}
}
function reverse(type,sources,entries=labels('Notes',sources)){
  return entries.map(x=>x[1]).filter(family=>
    roster({sources,family}).members.has(type))
}
assert.deepEqual(reverse(t.Branch,selected),['Field','Lab'])
assert.deepEqual(reverse(t.One,selected),['Field','Lab'])
assert.deepEqual(reverse(t.Branch,selected,names.filter(x=>selected.includes(x[3]))),['Field','Lab','Log'])
const base=roster()
assert.equal(base.members.size,5)
assert.equal(base.members.get(t.Three).length,2)
assert.equal(base.invalid.length,1)
assert(!base.members.has(t.Other))
assert(roster({sources:[...selected,'Z']}).members.has(t.Other))
assert(!roster({sources:['B'],family:'Lab'}).members.has(t.Two))
const byType=key=>rows.filter(r=>r.type===key).sort((a,b)=>b.first-a.first)
const streams=members=>[...members.keys()].map(byType)
const inventory=members=>streams(members).flat().sort((a,b)=>b.first-a.first)
const all=inventory(base.members)
assert.equal(all.length,8)
assert.equal(inventory(roster({exact:t.Two}).members).length,2)
assert.equal(inventory(roster({sources:['A']}).members).length,6)
assert.equal(inventory(roster({sources:[...selected,'Z']}).members).length,9)
assert.equal(inventory(roster({family:'Lab'}).members).length,2)
// One merge cursor per walk. Only consumed offsets advance. Refetch unused
// lookahead at the exact same pinned snapshot on resume. Trusted local cursors.
const question={at:H,sources:selected,family:'Field',members:[...base.members.keys()],
  claims:base.evidence,recipe:'unique-by-type/first-desc',generation:1,filter:null,map:null}
function page(query,lists,take,cursor) {
  const basis=JSON.stringify(query)
  if(cursor)assert.equal(cursor.basis,basis,'restart')
  if(lists.some(list=>list===null))return {status:'GAP',retry:cursor}
  const used=cursor?[...cursor.used]:lists.map(()=>0)
  const out=[]
  while(out.length<take){
    const candidates=lists.map((list,i)=>({i,x:list[used[i]]})).filter(r=>r.x!==undefined)
    if(!candidates.length)break
    const {i,x}=candidates.sort((a,b)=>b.x-a.x)[0]
    out.push(x)
    ++used[i]
  }
  return {out,cursor:lists.every((l,i)=>l.length===used[i])?null:{basis,used}}
}
function walk(streams,n){
  let cursor
  const pages=[]
  do {
    const reply=page(question,streams,n,cursor)
    pages.push(reply.out)
    cursor=reply.cursor
  }while(cursor)
  return pages
}
const lists=streams(base.members).map(s=>s.map(r=>r.first))
for (let size=1;size<=all.length+1;size++)
  assert.deepEqual(walk(lists,size).flat(),all.map(r=>r.first))
assert.deepEqual(walk([[12,9],[11,6],[10,8]],2),[[12,11],[10,9],[8,6]])
const {cursor}=page(question,lists,2)
const partial=page(question,[null,...lists.slice(1)],2,cursor)
assert.equal(partial.status,'GAP')
assert.deepEqual(page(question,lists,2,partial.retry).out,walk(lists,2)[1])
const revised=claims.map((x,i)=>i===0?{...x,version:4,admission:'restored'}:x)
assert.deepEqual([...roster({heads:revised}).members.keys()],[...base.members.keys()])
for(const change of [{at:'other'},{generation:2},{sources:['A']},{filter:'Cat'},
    {map:'unsupported'},{claims:roster({heads:revised}).evidence}])
  assert.throws(()=>page({...question,...change},lists,2,cursor),/restart/)
for(const head of ['MASKED','RELEASED']){
  const r=roster({heads:[{...claims[0],head},...claims.slice(1)]})
  assert.equal(r.evidence[0].head,head)
  assert(!r.members.has(t.Two)) // a later edition naming this parent does not reinstate it
}
assert.equal(roster({dropped:['B']}).gaps.length,1)
assert.equal(roster({heads:[{...claims[0],detail:null},...claims.slice(1)]}).gaps.length,1)
assert.throws(()=>roster({heads:[{...claims[0],at:'other'}]}))
// The consumer accepts text extraction only from these exact definitions.
// Unsupported rows remain browsable. They can never support an exhaustive negative.
function search(items,needle,allowed){
  const hits=[],gaps=[]
  for(const r of items){
    if(!allowed.has(r.type)){gaps.push(r.id);continue}
    const [slot,meaning,value]=r.fields[0]
    assert.equal(slot,1)
    assert.equal(meaning,'note text')
    if(value.includes(needle))hits.push(r.id)
  }
  return [hits.length,gaps.length]
}
const old=new Set([t.One,t.Two]), modern=new Set([t.One,t.Two,t.Three,t.Branch,t.Merge])
assert.deepEqual(search(all,'Chicago',old),[3,5])
assert.deepEqual(search(all,'Chicago',modern),[4,0])
assert.deepEqual(search(all,'Boston',old),[0,5])
assert.deepEqual(search(all,'Boston',modern),[0,0])
console.log('Two Notes anchors share a root. Field 5 Types / 8 Records. Exact Two 2. Lab 2.')
console.log('Chicago text search: 3 matches + 5 unresolved, or 4 + 0 with all five mappings.')
console.log('9 page sizes, 6 invalidated continuations, missing streams and membership checks passed.')

// Always propagate membership, inventory and examination gaps to the user.
function answer(scope,unavailable,allowed,needle) {
  const streamsMissing = [...scope.members.keys()].filter(t=>unavailable.includes(t))
  const items=inventory(scope.members).filter(r=>!unavailable.includes(r.type))
  const [hits,unexamined]=search(items,needle,allowed)
  const complete=!scope.gaps.length && !streamsMissing.length && !unexamined
  return {hits,missingSources:scope.gaps,streamsMissing,unexamined,complete}
}
const wider=roster({sources:[...selected,'Z']})
assert.deepEqual(search(inventory(wider.members),'Chicago',modern),[4,1])
assert.deepEqual(search(inventory(wider.members),'Boston',modern),[0,1])
assert.deepEqual(answer(roster({dropped:['B']}),[],modern,'Boston'),
  {hits:0,missingSources:['B'],streamsMissing:[],unexamined:0,complete:false})
assert.deepEqual(answer(base,[t.Two],modern,'Boston'),
  {hits:0,missingSources:[],streamsMissing:[t.Two],unexamined:0,complete:false})
assert.equal(answer(base,[],old,'Boston').complete,false)
assert.equal(answer(base,[],modern,'Boston').complete,true)
assert.equal(answer(wider,[],modern,'Boston').complete,false)
console.log('Zero results with missing members, inventory or field support stay incomplete.')

// Two product controls. These examples deliberately use independent, synthetic
// app data, approvals and field meanings. A hit must reopen the cited edition.
const archive=[
  {id:'r1',type:'base',text:'Replace the wheel'},
  {id:'r2',type:'repair',text:'Bleed line',correction:'Check valve 17'},
  {id:'r3',type:'repair',text:'Bleed line'},
  {id:'r4',type:'accounting',text:'Invoice',correction:'valve 17'}
]
const chosen='r3'
function repairSearch(included){
  const fields=new Map([['base',['text']],['accounting',['text']]])
  if(included)fields.set('repair',['text','correction'])
  const hits=[],unknown=[]
  for(const r of archive) {
    if(!fields.has(r.type)){unknown.push(r.id);continue}
    for(const field of fields.get(r.type)){
      if(r[field]?.includes('valve 17'))hits.push({id:r.id,field,selected:r.id===chosen})
    }
  }
  return {hits,unknown}
}
assert.deepEqual(repairSearch(false),{hits:[],unknown:['r2','r3']})
const hit=repairSearch(true)
assert.deepEqual(hit,{hits:[{id:'r2',field:'correction',selected:false}],unknown:[]})
assert.equal(archive.find(r=>r.id===hit.hits[0].id).correction,'Check valve 17')

// An editor may regain a fresh revision without gaining the ability to replace it.
function reconnect(draft,head,writeTypes){
  if(draft.base!==head.id || draft.revision!==head.revision)return {draft,action:'review-change'}
  if(!writeTypes.has(head.type))return {draft,action:'copy-or-export'}
  return {draft,action:'request-validation'}
}
const offline={base:'old',revision:1,body:'local changes'}
const licensed={type:'credited',id:'signed-edition',revision:2,body:'original'}
const oldWriter=new Set(['plain'])
assert.deepEqual(reconnect(offline,licensed,oldWriter),{draft:offline,action:'review-change'})
const refreshed={...offline,base:licensed.id,revision:2}
assert.deepEqual(reconnect(refreshed,licensed,oldWriter),{draft:refreshed,action:'copy-or-export'})
const approved=new Set([licensed.id])
assert(!approved.has('new-edition'))
console.log('Older correction cited exactly. Stale and unaware editors both retained their drafts.')
