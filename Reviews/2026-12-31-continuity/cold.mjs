// Run via trial.mjs. An isolated reader sees only public evidence, a separate
// trust input and the selected reader modules. No writer, SDK, registry service or host.
import {readFileSync} from 'node:fs'
import {verify, createPublicKey, createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {parseDefinition, inspectValue} from './reader.mjs'
import {checkDiscovery} from './discovery.mjs'
import {checkRenewal, verify as verifyRenewal} from './renewal.mjs'
import {associate,exercise,interpretation} from './interpret.mjs'
import {inspect} from './independent.mjs'
import {coordinate} from './edit.mjs'

const {trust,archive,crossed:withdrawFirst,afterStop,isolated,release,principalCheck}=JSON.parse(readFileSync(0))
const {source,citation,pub}=trust
const bytes=h=>Buffer.from(h,'hex')
const json=x=>Buffer.from(JSON.stringify(x))
const hash=b=>createHash('sha256').update(b).digest('hex')
const hex=x=>x.toString('hex')
const eq=(a,b)=>assert.deepEqual(a,b)
const tuple=x=>[x.bytes,x.signature]
const stamp=x=>hash(json(tuple(x)))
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
      eq(stamp(a.request),requestID)
      eq(open(a.request,'request','device'),[principal,1,actions])
      eq(route,[n,requestID,hash(Buffer.from(a.rule)),'device','POST','accepted'])
      result.route='POST'
    }
  }
  // Keep signed assertions independent of a gap in their ordered history.
  const order=open(f.timeline,'order') ?? []
  for(const [slot,hashAtSource] of order)
    if(f[slot]) eq(stamp(f[slot]),hashAtSource)
  const slots=order.map(([name])=>name)
  const sequence=['registry','registrationA','start','receipt','route','club','middle',
    'admissionB','council','end','caption','head','locations','locationsB']
  const ordered=JSON.stringify(slots)===JSON.stringify(sequence)
  result.order=ordered ? 'EXPECTED' : slots.length ? 'CONFLICT' : 'UNKNOWN'
  const start=open(f.start,'control/1'), mid=open(f.middle,'control/2'), end=open(f.end,'control/3')
  result.atIssue='UNKNOWN'
  const asOf=open(f.asOf,'as of issuance')
  if(start && receipt && asOf && result.route==='POST') {
    eq(start,[1,'Alice','initial','device'])
    // The request already matched the receipt. The active control,
    // as-of assertion and receipt must also agree on the Principal.
    const wanted=[receipt[0],receipt[1],start[0],stamp(f.start),stamp(f.receipt),stamp(f.route)]
    result.atIssue=result.order==='CONFLICT'||start[1]!==receipt[1]||JSON.stringify(asOf)!==JSON.stringify(wanted)
      ? 'CONFLICT' : 'VENUE_ATTESTED'
  }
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
    const [at,who,work,edition,round,before,action,profile,after,approval]=decision
    eq([who,round,before,action,after],[group,1,0,'choose',1])
    assert(at>0)
    result[group]={work,edition,profile}
    const mandate=f[group+'Mandate']
    if(mandate) {
      eq(stamp(mandate),approval)
      eq(open(mandate,'approve',group),[who,work,edition,round,before,action,profile])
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

// Recover a single cited occurrence from a local copy alone. Reconstruct the
// witness by authenticated roles, with no reliance on JSON object property order.
function rebuild(a,asset) {
  const f=a.facts, verdict=read(a)
  const partial=(status)=>({status,credit:verdict.credit})
  if(verdict.atIssue!=='VENUE_ATTESTED') return partial(verdict.atIssue)
  const types=open(f.registrationA,'registered before A')
  if(!types || !a.interpretation) return partial('UNKNOWN')
  const missingType=types.find(t=>!a.defs.some(row=>row.type===t))
  if(missingType) return {...partial('INCOMPLETE'),missingType}
  if(!a.records.some(row=>row.id===citation.record)) return {...partial('INCOMPLETE'),missingRecord:citation.record}
  const chosen=inspect({...a,asset},citation.record)
  if(!chosen.child) return {...partial('INCOMPLETE'),missingRecord:
    [chosen.work,chosen.inventory,chosen.graphic].find(id=>id&&!a.records.some(row=>row.id===id))}
  if(chosen.asset!=='MATCH') return partial(chosen.asset==='UNKNOWN'?'UNAVAILABLE':'MISMATCH')
  const find=k=>a.records.find(x=>x.id===k)
  const row=k=>[find(k).type,k,find(k).body]
  const deps=[chosen.work,chosen.graphic,chosen.inventory]
  eq(types,[...deps,chosen.edition].map(k=>find(k).type))
  const profile=open(f.receipt,'receipt')[2]
  eq(profile,['PUBLISH',chosen.edition,chosen.inventory,hash(Buffer.from(a.interpretation))])
  const uses=associate(a.interpretation,profile[3],chosen.text,chosen.uses.map(u=>[u.role,u.graphic]))
  eq(uses.status,'MATCH')
  const evidence={
    source,issuance:hex(json([source,chosen.edition,citation.issuance])),
    signer:hex(json([pub.device,pub.venue])),
    definition:hex(json([types.map(t=>[t,a.defs.find(d=>d.type===t).d]),tuple(f.registrationA)])),
    reading:hex(Buffer.from(a.interpretation)),asOf:hex(json(tuple(f.asOf))),
    rule:hex(Buffer.from(a.rule)),body:hex(json(row(chosen.edition))),
    dependency:hex(json(deps.map(row))),asset,
    route:hex(json([f.start,a.request,f.route].map(tuple))),receipt:hex(json(tuple(f.receipt)))
  }
  return {...partial(verifyRenewal(evidence,a.proofs,trust.anchors)),evidence}
}
if(principalCheck) {
  const verdict=read(archive)
  eq([verdict.credit,verdict.route,verdict.atIssue],['Bob','POST','CONFLICT'])
  eq(rebuild(archive,archive.asset),{status:'CONFLICT',credit:'Bob'})
  process.stdout.write(JSON.stringify([verdict.credit,verdict.atIssue]))
  process.exit(0)
}
if(isolated) {
  const result=rebuild(archive,archive.asset)
  eq(result.status,'RENEWED')
  eq(read(archive).continuity,'UNKNOWN')
  for(const {type} of archive.defs) {
    const fewer={...archive,defs:archive.defs.filter(row=>row.type!==type)}
    eq(rebuild(fewer,archive.asset),{credit:'Alice',status:'INCOMPLETE',missingType:type})
  }
  for(const {id} of archive.records) {
    const fewer={...archive,records:archive.records.filter(row=>row.id!==id)}
    eq(rebuild(fewer,archive.asset),{credit:'Alice',status:'INCOMPLETE',missingRecord:id})
  }
  eq(rebuild(archive,null),{credit:'Alice',status:'UNAVAILABLE'})
  eq(rebuild({...archive,interpretation:null},archive.asset),{credit:'Alice',status:'UNKNOWN'})
  eq(rebuild({...archive,facts:{...archive.facts,asOf:null}},archive.asset),{credit:'Alice',status:'UNKNOWN'})
  process.stdout.write(JSON.stringify([result.credit,result.status]))
  process.exit(0)
}

const r=read(archive), facts=archive.facts
eq([r.credit,r.route,r.reason,r.continuity,r.order],['Alice','POST','APPROVED','OBSERVED','EXPECTED'])
const inverted=read({...archive,facts:{...facts,timeline:withdrawFirst}})
eq(r.atIssue,'VENUE_ATTESTED')
eq(inverted,{...r,order:'CONFLICT',atIssue:'CONFLICT',continuity:'UNKNOWN'})
eq(read({...archive,facts:{...facts,asOf:afterStop}}).atIssue,'CONFLICT')
eq(read({...archive,facts:{...facts,asOf:null}}).atIssue,'UNKNOWN')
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
  return {uses:uses.map(u=>[u.get(1n),u.get(2n)]),inventory,graphic,digest:hex(descriptor.get(1n)),length:Number(descriptor.get(2n))}
}
const first=detail(A), second=detail(B)
const reading=hash(Buffer.from(archive.interpretation))
eq(open(facts.receipt,'receipt')[2],['PUBLISH',A,first.inventory,reading])
eq([r.club.profile,r.council.profile],[reading,reading])
for(const [id,info] of [[A,first],[B,second]]) {
  const matched=associate(archive.interpretation,reading,get(id).get(3n),info.uses)
  eq(matched.status,'MATCH')
  eq(matched.uses.map(m=>m.target),[info.graphic,info.graphic])
}
exercise(get(A).get(3n),first.uses,second.graphic)
eq(open(facts.admissionB,'correction'),[7,'Editor',B,A,second.inventory,reading])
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
  eq(read(broken),{...r,[field]:'UNKNOWN',atIssue:key==='route'?'UNKNOWN':r.atIssue})
}
eq(read({...archive,rule:null}),{...r,route:'UNKNOWN',atIssue:'UNKNOWN'})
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

// Cross-check a reader developed from the wire rules and a shuffled A-only
// package, including an independently produced child with no claim to edit.
const shuffled={...saved,records:saved.records.toReversed(),defs:saved.defs.toReversed()}
const blind=inspect(shuffled,A)
eq(inspect(saved,A),blind)
eq([blind.edition,blind.work,blind.text,blind.inventory,blind.graphic,blind.asset],
   [A,r.club.work,get(A).get(3n),first.inventory,first.graphic,'MATCH'])
eq(blind.uses.map(x=>[x.ordinal,x.path,x.graphic]),incoming.get(first.graphic).map(x=>[x.ordinal,x.path,x.target]))
eq(inspect({...saved,asset:files[rows[1].locator]},A).asset,'MISMATCH')
for(const k of scope.slice(0,3)) {
  const partial=inspect({...saved,records:saved.records.filter(x=>x.id!==k)},A)
  eq(partial.asset,k===blind.work?'MATCH':'UNKNOWN')
  eq(partial.child,null)
}
const t=prior.types.get(editionType)
const branch=inspectValue(t,bytes(blind.child.body),prior,blind.child.id)
eq(branch.dependencies,'COMPLETE')
eq([branch.value.get(1n),branch.value.get(2n).some,branch.value.get(3n),branch.value.get(4n)],
   [blind.work,A,blind.text+'\nRiver access.',blind.inventory])
const restored=rebuild(archive,saved.asset)
eq(restored.status,'RENEWED')
const renewal=checkRenewal(restored.evidence,archive.proofs,trust.anchors)
eq(JSON.parse(bytes(renewal.citation.issuance)),[source,A,4])
eq(rebuild({...archive,facts:{...facts,timeline:withdrawFirst}},saved.asset).status,'CONFLICT')
eq(rebuild({...archive,facts:{...facts,asOf:afterStop}},saved.asset).status,'CONFLICT')

// A separate editor builds a guarded text correction against B. The demo
// requires the authority to cover this exact position and both intended effects.
const head=open(facts.head,'current')
const control=open(facts.end,'control/3'), editor=control[3]
const lane=coordinate(blind.work,prior.records.get(blind.work),editionType)
eq(control,[3,'Alice','editor',editor,lane])
eq(head,[r.club.work,B,2,3,'BOUND',editor,lane,12,B,reading])
function encodeU(n) {
  const out=[]
  do {out.push((n%128)+(n>=128?128:0));n=Math.floor(n/128)} while(n)
  return Buffer.from(out)
}
const requests=[0,41,42].map(padding=>{
  // Pad the new line after LF so the original two map lines stay exact.
  const text=Buffer.from(get(B).get(3n)+'\n'+' '.repeat(padding)+'Accessible entrance on Clark.')
  eq(associate(archive.interpretation,reading,text.toString(),second.uses).status,'MATCH')
  const body=Buffer.concat([bytes(head[0]),Buffer.of(1),bytes(B),encodeU(text.length),text,bytes(second.inventory)])
  const child=inspectValue(t,body,prior)
  eq(child.dependencies,'COMPLETE')
  eq(child.value.get(1n),head[0])
  eq(child.value.get(2n).some,B)
  assert(!values.has(child.record))
  return [source,'propose',head,['PUBLISH',editionType,hex(body),child.record],['BIND',child.record,2]]
})
const released=open(release.head,'current')
eq(released,[r.club.work,null,3,3,'RELEASED',editor,lane,13,B,reading])
eq(open(release.grant,'permit restore'),[13,3,'Alice',r.club.work,B,lane,editor])
const issue=requests[0][3]
const restore=[source,'restore',released,issue,['BIND',issue[3],released[2]]]
process.stdout.write(JSON.stringify({requests,restore,A,B,work:head[0],caption,bundleSizes,renewed:renewal.timely,
  blindChild:branch.record,omissions:renewal.omissions,locations:rows.length,records:values.size,types:prior.types.size}))
