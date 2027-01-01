// Three local roles on one machine. The original producer exits before the
// reader starts. Only public keys and synthetic public material cross over.
// Exercise signatures are ephemeral, no files contain signing keys.
import assert from 'node:assert/strict'
import {checkpoint} from './renewal.mjs'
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
const {trust,archive,crossed,witness}=JSON.parse(execFileSync(process.execPath,['publish.mjs',editor],{cwd:here}))
// Trust feed is stipulated to have been acquired independently. Both channels
// come from a synthetic setup in this exercise. Never trust a keeper's key by default.
trust.anchors=checkpoint(witness)
archive.proofs=structuredClone(trust.anchors)
let result
try {
  for(const name of ['cold.mjs','discovery.mjs','renewal.mjs'])
    copyFileSync(join(here,name),join(lab,name))
  const reader=join(here,'../2026-12-31-types-spec/reader.mjs')
  copyFileSync(existsSync(reader)?reader:join(here,'reader.mjs'),join(lab,'reader.mjs'))
  const input=json({trust,archive,crossed})
  assert(!input.includes('unused sample') && !input.includes('fictional private draft'))
  result=JSON.parse(execFileSync(process.execPath,['--permission','--allow-fs-read='+lab,'cold.mjs'],{input,cwd:lab,env:{}}))
} finally {
  rmSync(lab,{recursive:true,force:true})
}
const {request,A,B,work}=result
// A tiny receiving model. Pinned observation values were authenticated in the
// cold process. Check C using independent byte concatenation, without the codec.
const row=archive.records.find(x=>x.id===B)
const current=[work,B,2,3,'main edit',editor]
const K=x=>createHash('keccak-256').update(x).digest('hex')
const raw=x=>Buffer.from(x,'hex')
const record=(type,body)=>K(raw(K('efs/record/1')+type+K(raw(body))))
const apply=(head,plan,sig,actor)=>{
  const [origin,op,guard,issue,selection]=plan
  assert.equal(actor,head[5],'authority')
  const key=createPublicKey({key:raw(actor),type:'spki',format:'der'})
  assert(verify(null,json(plan),key,sig),'signed intent')
  assert.deepEqual(guard,head,'stale head')
  assert.deepEqual([origin,op],[trust.source,'propose'])
  const [action,type,body,id]=issue
  assert.deepEqual([action,type,id],['PUBLISH',row.type,record(type,body)])
  assert.equal(body.slice(0,64),head[0],'subject')
  assert.equal(body.slice(64,130),'01'+head[1],'parent')
  assert.equal(body.slice(-64),row.body.slice(-64),'inventory')
  const text=raw(body.slice(130,-64))
  assert(text[0]<128 && text[0]===text.length-1)
  assert(new TextDecoder('utf-8',{fatal:true}).decode(text.subarray(1)).endsWith('Clark.'))
  assert.deepEqual(selection,['BIND',id,head[2]])
  return [head[0],id,head[2]+1,...head.slice(3)]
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
console.log('C',next[1],'advanced model head to r3. Former authority, wrong parent and stale revision refused.')
