// Read the sibling T2 vectors. A separation test for builders, not a Type or signature implementation.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { keccak256 as K, stringToHex, concatHex, toHex, encodeAbiParameters, parseAbiParameters } from 'viem'
const vector = name => JSON.parse(readFileSync(new URL('../2026-12-31-types-spec/'+name+'.json',import.meta.url)))
const lanes=vector('lanes')
const note='0x'+vector('vectors').types.find(t=>t.name==='Note/1').type
const hash=(label,...parts)=>K(concatHex([K(stringToHex(label)),...parts]))
const encode=(types,...values)=>encodeAbiParameters(parseAbiParameters(types),values)
function profile({execution,acceptance,required,plan,terms}){
  return hash('efs/t2/plan', encode('bytes32,bytes32,bytes32,bytes32,bytes32[]',execution,acceptance,required,plan,terms))
}
assert.equal(profile(lanes),lanes.profile)
const zero=toHex(0,{size:32}), none=[toHex(0,{size:20}),zero,zero]
const term=(id,row=0n)=>K(encode(
  'bytes32,bytes32,(address,bytes32,bytes32),uint256,uint256,(address,bytes32,bytes32),uint256,bytes32,bytes32',
  id,zero,none,0n,row,none,0n,zero,zero))
assert.equal(term(lanes.profileID),lanes.terms[0])
const profileID=hash('efs.graph.profile.1','0x01',note,'0x00')
const {execution,acceptance,required}=lanes
const approved={execution,acceptance,required,type:note,term:term(profileID)}
function quote(body,law=approved){
  const action=[1,law.type,K(body),zero,zero,zero,zero,0n,zero]
  const plan=K(encode('(uint8,bytes32,bytes32,bytes32,bytes32,bytes32,bytes32,uint64,bytes32)[]',[action]))
  return {...law,profile:profile({...law,plan,terms:[law.term]})}
}
// "actual" stands for authenticated recomputation by the kernel, never caller input.
const permits=(actual,reviewed)=> Object.keys(approved).every(k=>actual[k]===approved[k]) &&
    actual.profile===reviewed.profile
const chicago='0x074368696361676f', sunday='0x0653756e646179'
const a=quote(chicago), b=quote(sunday)
assert.notEqual(a.profile,b.profile)
assert(permits(a,a)&&permits(b,b)&&!permits(b,a))
for(const changed of [{term:term(profileID,1n)},{execution:zero},{required:zero},{acceptance:zero}]){
  const different=quote(chicago,{...approved,...changed})
  assert.notEqual(a.profile,different.profile)
  assert(!permits(different,different))
}
console.log('Verified T2 fold. One grant, two distinct plans. A changed rule or deployment requires review.')
