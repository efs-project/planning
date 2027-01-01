// Offline comparison. The observer's separate digest is the test trust root.
// No RPC, SDK, account service, private key or governance decision.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
const local=createRequire(resolve(process.env.MODULE_ROOT||'.','package.json'));
const {keccak256:K, toHex, concatHex, parseAbi, decodeFunctionData,
  encodeAbiParameters,parseAbiParameters, recoverAddress}=local('viem');
const hash=x=>createHash('sha256').update(x).digest('hex');
const read=p=>readFileSync(p,'utf8');
const [mode,file,pack]=process.argv.slice(2);
if(mode==='collect'){
  const log=read(file);
  assert.match(log,/14 passed; 0 failed; 0 skipped/);
  const data={};
  let n=0;
  for(const [_,name,hex] of log.matchAll(/^\s*KM(\w+): (0x[0-9a-fA-F]+)\s*$/gm)){
    const id=name==='step'?'step'+(++n):name;
    assert(!data[id]); data[id]=hex.toLowerCase();
  }
  assert.equal(n,5);
  for(const k of ['source','first','target','copy','stamp','call']) assert(data[k],k);
  data.rule=read('test/consumer/LabBook.sol');
  data.instrument=read('move.mjs');
  const facts=Object.fromEntries(['source','first','target','copy','rule','instrument'].map(k=>[k,hash(data[k])]));
  const manifest=JSON.stringify(facts);
  writeFileSync(pack,JSON.stringify({manifest,data}),{flag:'wx'});
  console.log(hash(manifest));
  process.exit(0);
}
assert.equal(mode,'open','collect RUN.log PACKAGE.json | open PACKAGE.json TRUSTED_DIGEST');
const {manifest,data}=JSON.parse(read(file));
assert.equal(hash(manifest),pack,'wrong independently held observation digest');
const trust=JSON.parse(manifest);
const word=n=>toHex(BigInt(n),{size:32});
const label=s=>K(toHex(s));
const join=(...xs)=>K(concatHex(xs));
function words(s,n){
  assert.equal(s.length,2+64*n);
  return s.slice(2).match(/.{64}/g).map(w=>'0x'+w);
}
const intentType='Intent(bytes32 realmId,bytes32 realmOrigin,bytes32 executionSet,bytes32 principalId,address author,uint64 nonce,uint64 deadline,bytes32 acceptanceProfile,bytes32 indexObligations,bytes32 readSetHash,uint16 verifierProfile,bytes32 authorityId,uint64 authEpoch)';
const actionType='(uint8,bytes32,bytes32,bytes32,bytes32,bytes32,bytes32,uint64,bytes32)[]';
const abi=parseAbi(['function executeSigned((bytes32,bytes32,bytes32,bytes32,address,uint64,uint64,bytes32,bytes32,bytes32,uint16,bytes32,uint64),'+actionType+',bytes[],bytes,bytes)']);
function occurrence(raw,copy=false,first=false){
  const all=words(raw,27+1+12+(copy?2:0)+(first?0:1));
  const start=copy?2:0;
  const e=all.slice(start,start+27),pub=all[start+27],leaf=all.slice(start+28,start+40);
  assert.equal(e[6],word(1));assert.equal(leaf[0],word(1));
  assert.equal(leaf[1],word(0));assert.equal(leaf[2],pub);
  assert.equal(e[26],join(label('efs/publication/1'),e[0],e[13]));
  return {e,pub,record:leaf[10],ledger:all[0],origin:all[1]};
}
async function open(d) {
  const trusted=k=>d[k]&&hash(d[k])===trust[k];
  const status={credit:false,second:false,signature:false,scope:false,continuity:false,copy:false};
  if(!trusted('source')||!trusted('target'))return status;
  const src=words(d.source,13);
  const {e,pub,record}=occurrence(d.target);
  assert.equal(e[12],src[3]);assert.equal(e[0],e[1]);
  assert.equal(e[8],word(2));assert.equal(e[3],word(251));
  assert.equal(e[5],word(65002));
  status.credit=true;
  if(trusted('first')){
    const prior=occurrence(d.first,false,true);
    assert.equal(prior.record,record);assert.equal(prior.e[0],e[0]);
    assert.equal(prior.e[8],word(1));assert.notEqual(prior.e[26],e[26]);
    assert(BigInt(prior.e[7])<BigInt(e[7])&&BigInt(prior.pub)<BigInt(pub));
    status.second=true;
  }
  if(trusted('copy')){
    const dst=occurrence(d.copy,true);
    assert.notEqual(dst.ledger,src[0]);assert.notEqual(dst.origin,src[2]);
    assert.notEqual(dst.e[0],e[0]);assert.equal(dst.record,record);
    assert.equal(dst.e[3],word(1));
    status.copy=true; // same Record in a distinct publication, no causal proof
  }
  let signer;
  if(d.call){
    const {args:[i,actions,bodies,guard,sig]}=decodeFunctionData({abi,data:d.call});
    assert.equal(guard,'0x');assert.equal(actions.length,1);assert.equal(bodies.length,1);
    assert.equal(actions[0][0],1);assert.equal(actions[0][1],src[8]);
    assert.equal(actions[0][2],K(bodies[0]));
    assert.equal(join(label('efs/record/1'),src[8],K(bodies[0])),record);
    const ah=K(encodeAbiParameters(parseAbiParameters(actionType),[actions]));
    assert.equal(ah,e[14]);
    const [realm,origin,execution,pid,author,nonce,deadline,profile,obligations,guardHash,v,permit,epoch]=i;
    assert.deepEqual([realm,origin,execution,pid,word(author),word(nonce),word(deadline),profile,obligations,guardHash,word(v),permit],
      [src[1],src[2],src[3],e[0],e[1],e[8],e[9],e[15],e[16],K(guard),e[5],e[18]]);
    const ih=join(label(intentType),...i.map(word));
    assert.equal(join(label('efs/signed-intent/1'),ih,ah),e[13]);
    const signed=join('0x1901',src[4],join(label('IntentWithActions(Intent intent,bytes32 actionsHash)'+intentType),ih,ah));
    signer=word(await recoverAddress({hash:signed,signature:sig}));
    assert.notEqual(signer,e[2]);
    // The signature proves the key. The stamp below ties it to a checked grant.
    if(d.stamp && K(d.stamp)===e[19]){
      const s=words(d.stamp,13);
      assert.equal(s[6],word(epoch));assert.equal(s[4],signer);
      status.signature=true;
    }
  }
  if(!trusted('rule')||!trusted('instrument')||!d.stamp||K(d.stamp)!==e[19])return status;
  const s=words(d.stamp,13);
  assert.deepEqual(s.slice(0,4),[src[0],e[0],e[13],e[14]]);
  assert.equal(s[5],e[8]);assert.equal(s[12],word(1));
  assert.equal(s[11],e[18]);assert.equal(s[11],join(src[0],e[0],s[4],s[6],s[7],word(1),s[8],src[8]));
  status.scope=true; // reliance on the captured enforcer's decision for this single effect
  if(![1,2,3,4,5].every(i=>d['step'+i]))return status;
  const steps=[1,2,3,4,5].map(i=>words(d['step'+i],9));
  assert.equal(src[9],word(5));
  const codes=[1,2,4,5,3];
  for(let k=0;k<5;k++){
    const [n,op,actor,other,epoch,reset,generation,detail,prev]=steps[k];
    assert.equal(n,word(k+1));assert.equal(op,word(codes[k]));
    assert.equal(prev,k?K(d['step'+k]):word(0));
    assert.equal(epoch,word(k<3?1:2));assert.equal(reset,word(1));
    assert.equal(actor,k<3?e[0]:steps[2][3]);assert.equal(generation,word([0,1,0,0,2][k]));
  }
  assert.equal(K(d.step5),src[10]);
  assert.equal(s[9],word(2));assert.equal(K(d.step2),s[10]);
  assert.deepEqual(s.slice(6,9),[word(1),word(1),word(1)]);
  const backup=steps[0][3],next=steps[2][3];
  assert.equal(steps[0][7],join(src[0],src[2],e[0],src[8],word(0),word(0)));
  for(const i of [1,4]) {
    assert.equal(steps[i][3],s[4]);assert.equal(steps[i][7],src[8]);
  }
  // In this fixture proposal expiry and the signed deadline were set together.
  assert.equal(steps[2][7],join(word(1),e[9]));
  assert.equal(steps[3][3],e[0]);
  assert.equal(steps[3][7],join(src[12],src[0],src[3],e[0],e[0],backup,word(0),K(d.step3),
    word(1),word(1),next,word(1),e[9]));
  status.continuity=true;
  return status;
}
const full=await open(data);
assert.deepEqual(full,{credit:true,second:true,signature:true,scope:true,continuity:true,copy:true});
console.log('all',full);
for (const [remove,missing] of Object.entries({
    first:['second'],step3:['continuity'],stamp:['signature','scope','continuity'],
    rule:['scope','continuity'],instrument:['scope','continuity'],
    copy:['copy'],call:['signature'],target:Object.keys(full),source:Object.keys(full)})){
  const subset={...data};delete subset[remove];
  const actual=await open(subset);
  assert.deepEqual(Object.keys(actual).filter(k=>!actual[k]),missing);
  console.log('missing',remove,'withhold',missing.join(','));
}
const wrong=await open({...data,stamp:data.stamp.slice(0,-1)+'0'});
assert(wrong.credit&&!wrong.signature&&!wrong.scope&&!wrong.continuity);
assert(!(await open({...data,target:data.first})).credit);
console.log('PASS wrong stamp, prior issuance substituted');
