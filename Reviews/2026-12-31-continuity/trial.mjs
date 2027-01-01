// Three local roles on one machine. The original producer exits before the
// reader starts. Only public keys and synthetic public material cross over.
// Exercise signatures are ephemeral, no files contain signing keys.
import assert from 'node:assert/strict'
import {coordinate} from './edit.mjs'
import {checkContext} from './context.mjs'
import {digest,associate} from './interpret.mjs'
import {checkpoint,verify as verifyProof} from './renewal.mjs'
import {createHash, createPublicKey, generateKeyPairSync, sign,verify} from 'node:crypto'
import {realpathSync,copyFileSync,mkdtempSync,rmSync,existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'

const here=fileURLToPath(new URL('.',import.meta.url))
const json=x=>Buffer.from(JSON.stringify(x))
const lab=realpathSync(mkdtempSync(join(tmpdir(),'edition-')))
const fresh=generateKeyPairSync('ed25519')
const editor=fresh.publicKey.export({type:'spki',format:'der'}).toString('hex')
const {trust,archive,crossed,afterStop,witness,mismatch,release}=JSON.parse(execFileSync(process.execPath,['publish.mjs',editor],{cwd:here}))
// Trust feed is stipulated to have been acquired independently. Both channels
// come from a synthetic setup in this exercise. Never trust a keeper's key by default.
trust.anchors=checkpoint(witness)
archive.proofs=structuredClone(trust.anchors)
let result
try {
  for(const name of ['cold.mjs','discovery.mjs','renewal.mjs','independent.mjs','edit.mjs','interpret.mjs'])
    copyFileSync(join(here,name),join(lab,name))
  const reader=join(here,'../2026-12-31-types-spec/reader.mjs')
  copyFileSync(existsSync(reader)?reader:join(here,'reader.mjs'),join(lab,'reader.mjs'))
  const run=input=>JSON.parse(execFileSync(process.execPath,['--permission','--allow-fs-read='+lab,'cold.mjs'],{input,cwd:lab,env:{}}))
  // One A-only transfer. Change unsigned property order and container order.
  // Remove all later material and the old storage name, including location 17.
  const reverse=x=>Object.fromEntries(Object.entries(x).reverse())
  const facts=Object.fromEntries(['receipt','registrationA','asOf','start','route'].map(k=>[k,reverse(archive.facts[k])]))
  const solo={facts,asset:archive.files['location-17'],records:archive.records.slice(0,4).reverse().map(reverse),
    defs:archive.defs.slice(0,4).reverse().map(reverse),request:reverse(archive.request),proofs:archive.proofs,
    rule:archive.rule,interpretation:archive.interpretation}
  const {venue,device}=trust.pub
  const soloInput=json({trust:{...trust,pub:{venue,device}},archive:solo,isolated:true})
  assert(!soloInput.includes('location-17'))
  assert.deepEqual(run(soloInput),['Alice','RENEWED'])
  const {facts:otherFacts,request:otherRequest,evidence}=mismatch
  const proofs=checkpoint(evidence)
  assert.equal(verifyProof(evidence,proofs,proofs),'RENEWED') // bytes in isolation
  const badJoin={...solo,request:otherRequest,facts:otherFacts,proofs}
  assert.deepEqual(run(json({trust:{...trust,anchors:proofs},archive:badJoin,principalCheck:true})),['Bob','CONFLICT'])
  const input=json({trust,archive,crossed,afterStop,release})
  assert(!input.includes('unused sample') && !input.includes('fictional private draft'))
  result=run(input)
} finally {
  rmSync(lab,{recursive:true,force:true})
}
const {requests,A,B,work}=result, [request]=requests
// A tiny receiving model. Pinned observation values were authenticated in the
// cold process. Check C using independent byte concatenation, without the codec.
const row=archive.records.find(x=>x.id===B)
const W=archive.records.find(r=>r.id===work).type
const lane=coordinate(work,W,row.type)
const current=[work,B,2,3,'BOUND',editor,lane,12,B,digest(archive.interpretation)]
const released=[work,null,3,3,'RELEASED',editor,lane,13,B,digest(archive.interpretation)]
const context=checkContext(A,archive.records[2].id)
const K=x=>createHash('keccak-256').update(x).digest('hex')
const raw=x=>Buffer.from(x,'hex')
const record=(type,body)=>K(raw(K('efs/record/1')+type+K(raw(body))))
const apply=(head,plan,sig,actor,permitRestore=false)=>{
  const [origin,op,guard,issue,selection]=plan
  assert.equal(actor,head[5],'authority')
  const key=createPublicKey({key:raw(actor),type:'spki',format:'der'})
  assert(verify(null,json(plan),key,sig),'signed intent')
  assert.deepEqual(guard,head,'stale head')
  assert.equal(origin,trust.source)
  if(op==='restore') {
    assert(permitRestore,'restore grant')
    assert.deepEqual(head,released,'released head')
  } else {
    assert.equal(op,'propose')
    assert.deepEqual(head,current,'covered head')
  }
  const [action,type,body,id]=issue
  assert.deepEqual([action,type,id],['PUBLISH',row.type,record(type,body)])
  assert.equal(body.slice(0,64),head[0],'subject')
  assert.equal(body.slice(64,130),'01'+head[8],'parent')
  assert.equal(body.slice(-64),row.body.slice(-64),'inventory')
  const text=raw(body.slice(130,-64))
  // Independent 1-2 byte decoder for this bounded exercise.
  const len=text[0]<128?text[0]:(text[0]&127)+128*text[1]
  const width=len<128?1:2
  assert(len<=4096 && text.length===len+width && (width===1)===(text[0]<128),'length')
  const value=new TextDecoder('utf-8',{fatal:true}).decode(text.subarray(width))
  assert(value.endsWith('Clark.'))
  const graphic=archive.records[4].id
  assert.equal(associate(archive.interpretation,head[9],value,[['start',graphic],['turn',graphic]]).status,'MATCH')
  assert.deepEqual(selection,['BIND',id,head[2]])
  const next=structuredClone(head)
  next[1]=next[8]=id
  next[4]='BOUND'
  next[2]++
  next[7]+=2 // synthetic new issuance then selection
  return next
}
const signature=sign(null,json(request),fresh.privateKey)
assert.throws(()=>apply(current,request,signature,trust.pub.device),/authority/)
const unrelated=generateKeyPairSync('ed25519')
assert.throws(()=>apply(current,request,sign(null,json(request),unrelated.privateKey),editor),/signed intent/)
const wrong=structuredClone(request)
wrong[3][2]=work+'01'+A+request[3][2].slice(130)
wrong[3][3]=record(row.type,wrong[3][2])
wrong[4][1]=wrong[3][3]
assert.throws(()=>apply(current,wrong,sign(null,json(wrong),fresh.privateKey),editor),/parent/)
const changed=(i,v)=>current.with(i,v)
for(const alternative of [changed(6,coordinate(work,W,row.type,'25'.repeat(32))),
  changed(6,coordinate(work,W,row.type,undefined,'other edit')),changed(6,lane.with(5,'POST')),
  changed(7,13),changed(8,A),changed(3,4)]) {
  assert.throws(()=>apply(alternative,request,signature,editor),/stale head/)
  const revised=request.with(2,alternative)
  assert.throws(()=>apply(alternative,revised,sign(null,json(revised),fresh.privateKey),editor),/covered head/)
}
// Alternative history, not an inference from a null selection.
const restore=result.restore, rsig=sign(null,json(restore),fresh.privateKey)
assert.throws(()=>apply(released,request,signature,editor,true),/stale head/)
assert.throws(()=>apply(released,restore,rsig,editor),/restore grant/)
const resumed=apply(released,restore,rsig,editor,true)
assert.deepEqual([resumed[1],resumed[2],resumed[4],resumed[7],resumed[8]],
  [request[3][3],4,'BOUND',15,request[3][3]])
for(const parent of ['00','01'+A]) {
  const alt=structuredClone(restore)
  alt[3][2]=work+parent+alt[3][2].slice(130)
  alt[4][1]=alt[3][3]=record(row.type,alt[3][2])
  assert.throws(()=>apply(released,alt,sign(null,json(alt),fresh.privateKey),editor,true),/parent/)
}
const malformed=structuredClone(request)
const original=malformed[3][2]
malformed[3][2]=original.slice(0,130)+'d600'+original.slice(132)
malformed[4][1]=malformed[3][3]=record(row.type,malformed[3][2])
assert.throws(()=>apply(current,malformed,sign(null,json(malformed),fresh.privateKey),editor),/length/)
for(const [i,p] of requests.entries()) {
  assert(p[3][2].slice(130).startsWith(['56','7f','8001'][i]))
  assert.equal(apply(current,p,sign(null,json(p),fresh.privateKey),editor)[2],3)
}
const next=apply(current,request,signature,editor)
assert.throws(()=>apply(next,request,signature,editor),/stale head/)
assert.equal(next[2],3)
assert(archive.records.some(x=>x.id===A) && next[1]!==A && next[1]!==B)
console.log('Cold read:',result.types,'definitions,',result.records,'Records. Two uses, one image per edition.')
console.log('A',A,'club. B',B,'council. Caption',result.caption)
console.log('Sample incomplete. Correct bytes at 17 of',result.locations,'locations. Wrong same-name copy refused.')
console.log('Credit survived missing route. Missing control, mandate, definition and inventory distinguished.')
console.log('Synthetic renewal:',result.renewed,'with',result.omissions,'individual omission checks.')
console.log('Standalone / shared pointer / dictionary JSON bytes',...result.bundleSizes)
console.log('Shuffled A-only restore, no locations or B. Independent branch',result.blindChild)
console.log('Context control',JSON.stringify(context))
console.log('Text lengths 86, 127 and 128 pass. Other binding, rule and scope refused.')
console.log('Released r3 rejects stale plan. Explicit restore with retained parent B reaches r4.')
console.log('Bob receipt with Alice control retains Bob credit. Authority conflicts despite matching checkpoints.')
console.log('C',next[1],'advanced model head to r3. Former authority, wrong parent and stale revision refused.')
