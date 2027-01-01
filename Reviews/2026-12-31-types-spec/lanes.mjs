// Synthetic ABI interoperability. No key, signature, account connection or network.
// Reproduce in an isolated package with viem 2.58.4.
import { keccak256 as K, stringToHex, concatHex, toHex, encodeAbiParameters,
  parseAbiParameters, encodeFunctionData, parseAbi } from 'viem'
import { readFileSync } from 'node:fs'
import { strictEqual } from 'node:assert'
const v=JSON.parse(readFileSync(new URL('./vectors.json',import.meta.url),'utf8'))
const raw=x=>'0x'+x, text=s=>K(stringToHex(s)), H=(l,...xs)=>K(concatHex([text(l),...xs]))
const word=n=>toHex(n,{size:32}), addr=n=>toHex(n,{size:20})
const zero=word(0), empty='0x'
const abi=(s,...xs)=>encodeAbiParameters(parseAbiParameters(s),xs)
const tuple='(address,bytes32,bytes32)', none=[addr(0),zero,zero]
const action='(uint8,bytes32,bytes32,bytes32,bytes32,bytes32,bytes32,uint64,bytes32)'
const native='(uint64,uint64,bytes32,bytes32)'
const intent='(bytes32,bytes32,bytes32,bytes32,address,uint64,uint64,bytes32,bytes32,bytes32,uint16,bytes32,uint64)'
const ledger=parseAbi([
  'function execute('+action+'[],bytes[],'+native+',bytes)',
  'function executeSigned('+intent+','+action+'[],bytes[],bytes,bytes)'
])
const execution=raw('b80ec2f4a6436554b5a8e2a3659894f28635fd237f587beef88f8bdbf5ec68ad')
const acceptance=raw('1efec1f5998517730c786ce4ed7aded495022c57610ec62ed1513812548882e8')
const required=raw('48d474a1c9dc2e118870aa50b6d77cedc40a9f24b42c93bf6a8cfb6826f59aef')
const realmId=text('test realm'), origin=text('mock origin'), domain=text('test domain')
const principal=word(42), author=addr(42)
const row=v.records.find(r=>r.name==='Chess A')
const c=raw(v.coordinates.c.slice(0,-2)+'01'), statement=H('efs/statement/1',c)
const purpose=raw(v.coordinates.purpose), subject=raw(v.coordinates.subject)
const position=H('efs/position/1',purpose,subject,statement)
const snapshot=K(abi('uint8,uint64,uint64,bytes32',0,0n,0n,zero))
const guard=abi('(bytes32[],bytes32[],bytes32[])',[[principal],[position],[snapshot]])
const readSetHash=K(guard), selector=word(1n<<255n)
const actions=[
  [2,raw(row.type),raw(row.record),zero,zero,zero,zero,0n,zero],
  [3,zero,selector,purpose,subject,statement,raw(row.record),0n,zero]]
const plan=K(abi(action+'[]',actions)), bodies=[empty,empty]
const profileID=H('efs.graph.profile.1','0x01',raw(row.type),'0x00')
const term=(p,s)=>K(abi('bytes32,bytes32,'+tuple+',uint256,uint256,'+tuple+',uint256,bytes32,bytes32',
  p,zero,none,0n,0n,none,0n,zero,s))
const terms=[term(profileID,zero),term(zero,statement)]
const profile=H('efs/t2/plan',abi('bytes32,bytes32,bytes32,bytes32,bytes32[]',
  execution,acceptance,required,plan,terms))
const ctx=[0n,1000n,execution,profile]
const it=[realmId,origin,execution,principal,author,0n,1000n,profile,required,readSetHash,1,zero,0n]
const nativeRetry=H('efs/native-intent/1',abi('bytes32,bytes32,'+native+',bytes32,bytes32',
  realmId,principal,ctx,readSetHash,plan))
const label='Intent(bytes32 realmId,bytes32 realmOrigin,bytes32 executionSet,bytes32 principalId,address author,uint64 nonce,uint64 deadline,bytes32 acceptanceProfile,bytes32 indexObligations,bytes32 readSetHash,uint16 verifierProfile,bytes32 authorityId,uint64 authEpoch)'
const hashIntent=K(abi('bytes32,'+intent,text(label),it))
const signedRetry=H('efs/signed-intent/1',hashIntent,plan)
const typed=text('IntentWithActions(Intent intent,bytes32 actionsHash)'+label)
const signingDigest=K(concatHex(['0x1901',domain,K(concatHex([typed,hashIntent,plan]))]))
const nativeBytes=encodeFunctionData({abi:ledger,functionName:'execute',args:[actions,bodies,ctx,guard]})
const signedBytes=encodeFunctionData({abi:ledger,functionName:'executeSigned',args:[it,actions,bodies,guard,empty]})
const result={realmId,origin,domain,execution,acceptance,required,c,statement,position,selector,
  profileID,terms,plan,profile,readSetHash,nativeRetry,signedRetry,signingDigest,
  nativeHash:K(nativeBytes),signedHash:K(signedBytes),nativeBytes,signedBytes}
const json=JSON.stringify(result,null,2)+'\n'
if(process.argv.includes('--check')){
  strictEqual(json,readFileSync(new URL('./lanes.json',import.meta.url),'utf8'))
  console.log('Synthetic lane preimages and calldata match')
} else process.stdout.write(json)
