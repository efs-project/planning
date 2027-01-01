// Run via trial.mjs. An isolated reader sees only public evidence, a separate
// trust input and four reader files. No writer, SDK, registry service or host.
import {readFileSync} from 'node:fs'
import {verify, createPublicKey, createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {parseDefinition, inspectValue} from './reader.mjs'
import {checkDiscovery} from './discovery.mjs'
import {checkRenewal} from './renewal.mjs'

const {trust,archive,crossed:withdrawFirst}=JSON.parse(readFileSync(0))
const {source,citation,pub}=trust
const bytes=h=>Buffer.from(h,'hex')
const json=x=>Buffer.from(JSON.stringify(x))
const hash=b=>createHash('sha256').update(b).digest('hex')
const hex=x=>x.toString('hex')
const eq=(a,b)=>assert.deepEqual(a,b)
function open(row,kind,key='venue') {
  if(!row) return null
  const k=createPublicKey({key:bytes(pub[key]),type:'spki',format:'der'})
  const message=bytes(row.bytes)
  assert(verify(null,message,k,bytes(row.signature)),'signature')
  const [basis,role,value]=JSON.parse(message)
  eq([basis,role],[source,kind])
  return value
}
function read(a) {
  const f=a.facts
  const result={credit:'UNKNOWN',route:'UNKNOWN',continuity:'UNKNOWN',reason:'UNKNOWN'}
  const receipt=open(f.receipt,'receipt')
  if(receipt) {
    const [n,principal,actions,requestID]=receipt
    eq([source,n,actions[0],actions[1]],[citation.source,citation.issuance,'PUBLISH',citation.record])
    result.credit=principal
    const route=open(f.route,'route')
    if(route && a.request && a.rule) {
      eq(hash(json(a.request)),requestID)
      eq(open(a.request,'request','device'),[principal,1,actions])
      eq(route,[n,requestID,hash(Buffer.from(a.rule)),'device','POST','accepted'])
      result.route='POST'
    }
  }
  // Keep signed assertions independent of a gap in their ordered history.
  const order=open(f.timeline,'order') ?? []
  for(const [slot,hashAtSource] of order)
    if(f[slot]) eq(hash(json(f[slot])),hashAtSource)
  const slots=order.map(([name])=>name)
  const sequence=['registry','registrationA','start','receipt','route','club','middle',
    'admissionB','council','end','caption','head','locations','locationsB']
  const ordered=JSON.stringify(slots)===JSON.stringify(sequence)
  result.order=ordered ? 'EXPECTED' : slots.length ? 'CONFLICT' : 'UNKNOWN'
  const start=open(f.start,'control/1'), mid=open(f.middle,'control/2'), end=open(f.end,'control/3')
  if(ordered && start && mid && end) {
    eq(start,[1,'Alice','initial','device'])
    eq(mid,[2,'Alice','withdraw device','interim'])
    eq(end.slice(0,3),[3,'Alice','editor'])
    result.continuity='OBSERVED'
  }
  // Demonstration policy = one separately pinned approval for this group.
  for(const group of ['club','council']) {
    const decision=open(f[group],'applied')
    if(!decision) continue
    const [at,who,work,edition,round,before,action,after,approval]=decision
    eq([who,round,before,action,after],[group,1,0,'choose',1])
    assert(at>0)
    result[group]={work,edition}
    const mandate=f[group+'Mandate']
    if(mandate) {
      eq(hash(json(mandate)),approval)
      eq(open(mandate,'approve',group),[who,work,edition,round,before,action])
      if(group==='club') result.reason='APPROVED'
    }
  }
  return result
}

function recover(a) {
  const ordered=open(a.facts.registry,'registry')
  const prior={types:new Map(),records:new Map(),rules:new Set()}
  const values=new Map(), incoming=new Map()
  for(const type of ordered) {
    const d=a.defs.find(row=>row.type===type)
    if(!d) return {missingDefinition:type}
    const law=parseDefinition(bytes(d.d))
    eq(law.type,type)
    assert(!law.rule && law.deps.every(t=>prior.types.has(t)))
    prior.types.set(type,law)
  }
  for(const {id,type,body} of a.records) {
    const law=prior.types.get(type)
    assert(law)
    const row=inspectValue(law,bytes(body),prior,id)
    const gap=[...row.occurrences()].find(r=>r.status!=='COMPLETE')
    if(gap) return {missingTarget:gap.target}
    eq(row.dependencies,'COMPLETE')
    values.set(id,row.value)
    for(const edge of row.occurrences()) {
      if(!incoming.has(edge.target)) incoming.set(edge.target,[])
      incoming.get(edge.target).push(edge)
    }
    prior.records.set(id,type)
  }
  return {prior,values,incoming}
}

const r=read(archive), facts=archive.facts
eq([r.credit,r.route,r.reason,r.continuity,r.order],['Alice','POST','APPROVED','OBSERVED','EXPECTED'])
const inverted=read({...archive,facts:{...facts,timeline:withdrawFirst}})
eq(inverted,{...r,order:'CONFLICT',continuity:'UNKNOWN'})
const noOrder=read({...archive,facts:{...facts,timeline:null}})
eq(noOrder,{...r,order:'UNKNOWN',continuity:'UNKNOWN'})
const A=citation.record, B=r.council.edition
eq(r.club.edition,A)
assert.notEqual(A,B)
const {prior,values,incoming}=recover(archive)
const get=id=>values.get(id)
const detail=id=>{
  const edition=get(id), inventory=edition.get(4n), uses=get(inventory).get(1n)
  const graphic=uses[0].get(2n), descriptor=get(graphic)
  eq(uses.map(u=>[u.get(1n),u.get(2n)]),[['start',graphic],['turn',graphic]])
  eq(incoming.get(graphic).map(e=>e.ordinal),[0,1])
  eq(edition.get(1n),r.club.work)
  return {inventory,graphic,digest:hex(descriptor.get(1n)),length:Number(descriptor.get(2n))}
}
const first=detail(A), second=detail(B)
eq(open(facts.receipt,'receipt')[2][2],first.inventory)
eq(open(facts.admissionB,'correction'),[7,'Editor',B,A,second.inventory])
eq(r.council.work,r.club.work)
eq(get(B).get(2n).some,A)
eq(get(B).get(3n),get(A).get(3n))
assert.notEqual(first.digest,second.digest)
eq(first.length,second.length)
const mentions=incoming.get(A)
eq(mentions.length,2)
const caption=mentions.find(x=>x.sourceRecord!==B).sourceRecord
eq(open(facts.caption,'later'),[11,caption])
eq(get(caption).get(2n),'es')

// Authenticate the later response list separately. A handle has no authority.
const {rows,files}=archive
eq(open(facts.locations,'locations'),['J',first.digest,rows.length,hash(json(rows)),['content','external']])
const recovered=checkDiscovery({...first,rows,files})
function locateB(receipt,cache) {
  const row=open(receipt,'other locations')
  if(!row) return 'UNKNOWN'
  const [cut,entry]=row
  eq([cut,entry.digest,entry.length],['J',second.digest,second.length])
  const copy=cache[entry.locator]
  return copy && bytes(copy).length===entry.length && hash(bytes(copy))===entry.digest
    ? 'VERIFIED' : 'UNAVAILABLE'
}
eq(locateB(facts.locationsB,files),'VERIFIED')
const residual={...files}
delete residual[open(facts.locationsB,'other locations')[1].locator]
eq(locateB(facts.locationsB,residual),'UNAVAILABLE')
eq(locateB(null,residual),'UNKNOWN')
assert(Object.values(residual).some(h=>hash(bytes(h))===second.digest))
const withoutImage=structuredClone(archive)
withoutImage.files=Object.fromEntries(Object.entries(files).filter(([,v])=>hash(bytes(v))!==first.digest))
eq(read(withoutImage),r)
assert.throws(()=>checkDiscovery({...first,rows,files:withoutImage.files}),/missing verified/)
const withoutInventory=structuredClone(archive)
withoutInventory.records=archive.records.filter(x=>x.id!==first.inventory)
eq(recover(withoutInventory),{missingTarget:first.inventory})
eq(read(withoutInventory),r)
const editionType=prior.records.get(A)
eq(recover({...archive,defs:archive.defs.filter(x=>x.type!==editionType)}),{missingDefinition:editionType})
for(const [key,field] of [['middle','continuity'],['route','route'],['clubMandate','reason']]) {
  const broken=structuredClone(archive)
  delete broken.facts[key]
  eq(read(broken),{...r,[field]:'UNKNOWN'})
}
eq(read({...archive,rule:null}),{...r,route:'UNKNOWN'})
const crossed=structuredClone(archive)
crossed.facts.club=facts.council
assert.throws(()=>read(crossed))
const changed=structuredClone(archive)
changed.facts.receipt.bytes+='20'
assert.throws(()=>read(changed),/signature/)

// Three starting points. No backend is contacted. The stipulated venue
// supplies one authenticated scoped author list, never a global directory.
const address='0x'+'24'.repeat(20)
function byAddress(who,sourceList) {
  if(!sourceList) return 'NO SOURCE'
  const [cut,account,principal,count,rows]=open(sourceList,'author list')
  if(cut!=='J' || account!==who || rows.length!==count) return 'UNKNOWN'
  return rows.map(([issuance,record])=>({source,issuance,record,principal}))
}
eq(byAddress(address,null),'NO SOURCE')
eq(byAddress(address,facts.authored),[{source,issuance:4,record:A,principal:'Alice'}])
eq(byAddress(pub.device,facts.authored),'UNKNOWN')
const exact=(key,data)=>data?.records.find(x=>x.id===key) ?? 'NO SOURCE'
eq(exact(A,null),'NO SOURCE')
eq(exact(A,archive).id,A)
assert(!Object.hasOwn(citation,'locator'))
// Bundle A alone, then move its exact definitions into a shared dictionary.
// The same Type keys must resolve. Losing both dictionaries leaves the record
// body and its citation intact, without evidence of interpretation.
const scope=[r.club.work,first.graphic,first.inventory,A]
const saved={
  defs:archive.defs.filter(d=>scope.some(p=>prior.records.get(p)===d.type)),
  records:archive.records.filter(row=>scope.includes(row.id)),
  asset:hex(recovered)
}
function decode(bundle,shared=[]) {
  const v={types:new Map(),records:new Map(),rules:new Set()}
  for(const t of new Set(bundle.records.map(x=>x.type))) {
    const item=[...bundle.defs,...shared].find(x=>x.type===t)
    if(!item) return {missing:t}
    const law=parseDefinition(bytes(item.d))
    eq(law.type,t)
    assert(!law.rule && law.deps.every(key=>v.types.has(key)))
    v.types.set(t,law)
  }
  for(const row of bundle.records) {
    const checked=inspectValue(v.types.get(row.type),bytes(row.body),v,row.id)
    eq(checked.dependencies,'COMPLETE')
    v.records.set(row.id,row.type)
  }
  return v.records.has(A) ? 'DECODED' : 'MISSING'
}
const thin={...saved,defs:[]}
eq(decode(saved),'DECODED')
eq(decode(thin,saved.defs),'DECODED')
eq(decode(thin),{missing:saved.defs[0].type})
eq(decode(thin,saved.defs.slice(0,-1)),{missing:editionType})
eq(hash(bytes(saved.asset)),first.digest)
const bundleSizes=[json(saved).length,json(thin).length,json(saved.defs).length]

// Renew this public occurrence only. The B choice and private catalogues
// are not prerequisites. The simulated witness is external to this copy.
const parts=scope
const relevant=archive.defs.filter(d=>parts.some(p=>prior.records.get(p)===d.type))
eq(open(facts.registrationA,'registered before A'),relevant.map(d=>d.type))
const renewal=checkRenewal({
  source,issuance:hex(json(citation)),signer:hex(json([pub.device,pub.venue])),
  definition:hex(json([relevant,facts.registrationA])),
  rule:hex(Buffer.from(archive.rule)),body:hex(json(archive.records.find(x=>x.id===A))),
  dependency:hex(json(archive.records.filter(x=>parts.slice(0,3).includes(x.id)))),
  asset:hex(recovered),route:hex(json([facts.start,archive.request,facts.route])),
  receipt:hex(json(facts.receipt))
},archive.proofs,trust.anchors)
eq(JSON.parse(bytes(renewal.citation.issuance)),citation)

// A new author writes canonical C directly from B. This is a known edition
// profile. The alias, signer and group choices do not enter its body.
const head=open(facts.head,'current')
const editor=open(facts.end,'control/3')[3]
eq(head,[r.club.work,B,2,3,'main edit',editor])
const text=Buffer.from(get(B).get(3n)+'\nAccessible entrance on Clark.')
assert(text.length<128)
const body=Buffer.concat([bytes(head[0]),Buffer.of(1),bytes(B),Buffer.of(text.length),text,bytes(second.inventory)])
const t=prior.types.get(editionType)
const child=inspectValue(t,body,prior)
eq(child.dependencies,'COMPLETE')
eq(child.value.get(1n),head[0])
eq(child.value.get(2n).some,B)
assert(!values.has(child.record))
const request=[source,'propose',head,['PUBLISH',editionType,hex(body),child.record],['BIND',child.record,2]]
process.stdout.write(JSON.stringify({request,A,B,work:head[0],caption,bundleSizes,renewed:renewal.timely,
  omissions:renewal.omissions,locations:rows.length,records:values.size,types:prior.types.size}))
