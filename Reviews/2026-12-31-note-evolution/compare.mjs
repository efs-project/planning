// Compare two cold builds by position in the same test. Run search.mjs first
// on each bundle to compare every Record with its own ledger's answers.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const rows = name=>readFileSync(new URL(name,import.meta.url),'utf8').trim().split('\n')
const peer = name=>rows('shanghai/'+name)
for(const f of ['native.keys','native.rows']) assert.deepEqual(rows(f),peer(f))
const keys=rows('run.keys'), other=peer('run.keys')
assert.equal(keys.length,17)
assert.equal(keys.length,other.length)
for(const [i,row] of keys.entries()){
  assert.equal(row.split(' ').slice(0,-1).join(' '),other[i].split(' ').slice(0,-1).join(' '))
  assert.notEqual(row.split(' ').at(-1),other[i].split(' ').at(-1))
}
const a=rows('run.rows'), b=peer('run.rows')
let identicalBodies=0,identicalLaws=0
for(const [i,row] of a.entries()){
  if(row.startsWith('R ')){
    if(row.split(' ').at(-1)===b[i].split(' ').at(-1))++identicalBodies
    continue
  }
  const [x,y]=[row,b[i]].map(r=>Buffer.from(r.slice(4),'hex'))
  assert.deepEqual(x.subarray(0,66),y.subarray(0,66))
  assert.notDeepEqual(x.subarray(66,98),y.subarray(66,98))
  assert.notDeepEqual(x.subarray(98,130),y.subarray(98,130))
  if(x.subarray(130).equals(y.subarray(130)))++identicalLaws
}
assert.equal(identicalBodies,6)
assert.equal(identicalLaws,5)
console.log('Recompiled descriptor: 0/7 Type and 0/10 Record keys equal. 5 unchanged laws and 6 unchanged bodies.')
console.log('Separate law-only trial: 3/3 Type keys and 3/3 Record keys equal.')
// Diagnostic substitution only. Never an identity or translation rule.
// Test whether any changes outside the execution hashes remain unexplained.
function compareEmbedded(left,right,kind){
  let replaced=left
  let n=0
  for(const [i,row] of keys.entries()){
    if(!row.startsWith(kind+' '))continue
    const original=row.split(' ').at(-1).slice(2)
    const mapped=other[i].split(' ').at(-1).slice(2)
    n+=replaced.split(original).length-1
    replaced=replaced.replaceAll(original,mapped)
  }
  assert.equal(replaced,right)
  return n
}
const lawCounts=[], bodyCounts=[]
for(const [i,row] of a.entries()){
  const bytes=row.split(' ').at(-1).slice(2)
  const peerBytes=b[i].split(' ').at(-1).slice(2)
  if(row.startsWith('D ')) lawCounts.push(compareEmbedded(bytes.slice(260),peerBytes.slice(260),'T'))
  else bodyCounts.push(compareEmbedded(bytes,peerBytes,'I'))
}
assert.deepEqual(lawCounts,[0,0,0,0,0,3,4])
assert.deepEqual(bodyCounts,[0,0,0,0,0,1,0,10,1,2])
console.log('Changed Type and Record references account for every remaining payload difference.')
