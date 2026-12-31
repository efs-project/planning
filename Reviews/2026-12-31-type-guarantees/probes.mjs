// Independent information tests. Node 26.12.1, git, public declarations only.
// No production ABI proposal, EVM execution, SDK, build system, signatures or live operations.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';


const src='92adebedc2770de2a139729f6638e8613ffd3014';
const dir=process.argv[2];
if(!dir) throw new Error('Pass the path to a contracts-v2 Git repository as the first argument.');
const {types}=JSON.parse(execFileSync('git',['-C',dir,'show',src+':release/type-declarations.json']));
const K=(...parts)=>createHash('keccak-256').update(Buffer.concat(parts)).digest();
const tag=s=>K(Buffer.from(s,'ascii'));
const hex=s=>Buffer.from(s.slice(2),'hex');
const word=n=>Buffer.from(BigInt(n).toString(16).padStart(64,'0'),'hex');
const zeros=n=>Buffer.alloc((32-n%32)%32);
const record=(id,body)=>K(tag('efs/record/1'),id,K(body));
function derive(d,outer=d.subarray(66,98)){
  const p=134+d[13]+d.readUInt16BE(130);
  const refs=[];
  assert.equal(d.length,p+164*d[3]);
  for(let i=0;i<d[3];i++){
    const row=d.subarray(p+164*i,p+164*(i+1));
    if(row[64]!==1)break;
    refs.push(row.subarray(132));
  }
  const shape=K(tag('efs/described-shape/1'),word(64),word(d.length),d,zeros(d.length));
  const refHash=K(word(32),word(refs.length),...refs);
  return {id:K(tag('efs/type/1'),shape,refHash,outer),refs,shape};
}
const ids=new Map();
for(const t of types){
  const d=hex(t.descriptor);
  const {id,refs}=derive(d);
  assert.deepEqual(refs,t.refTypes.map(hex));
  assert.deepEqual(id,hex(t.typeId));
  ids.set(t.type,id);
}
const native=types.filter(x=>hex(x.descriptor)[2]===3);
console.log('Recomputed IDs and projected refs:',ids.size,'native:',native.length);
console.log('No field rows:',native.filter(x=>hex(x.descriptor)[3]===0).length);
const changes=[
  ['declarationKey',14],['validationGas',10],['emitsBody',133],['ruleCodehash',66],['ruleInitcodeHash',98]
];
for(const [label,byte] of changes){
  let changed=0;
  for(const t of native){
    const d=hex(t.descriptor);
    const original=derive(d);
    d[byte]^=1;
    const x=derive(d,hex(t.ruleCodehash)); // deliberately freeze the outer rule argument
    assert.deepEqual(x.refs,original.refs);
    assert.notDeepEqual(x.shape,original.shape);
    if(!x.id.equals(original.id))changed++;
  }
  assert.equal(changed,native.length);
  console.log(label,'changed keys with original outer rule:',changed+'/'+native.length);
}
// Bodies model the cited files-child/1 rule at lines 52-76, given synthetic evidence.
// Model only the fields needed by this probe. No claim about actual admission.
const child=types.find(t=>t.type==='files-child/1');
const {refs}=derive(hex(child.descriptor));
assert.deepEqual(refs,[word(0)]);
const file=word(101), parent=record(ids.get('files-root/1'),Buffer.concat([file,word(0),Buffer.from('earlier')]));
const tail=tag('placeholder for a previously admitted content descriptor');
const make=(form,f=file)=>Buffer.concat([parent,f,word(form),tail]);
function readLinks(b,parentFile,kind){
  if(!b.subarray(32,64).equals(parentFile))return 'wrong file';
  const prefix=['parent'];
  if(b.subarray(64,96).equals(word(0)))return prefix;
  if(!b.subarray(64,96).equals(word(1))||b.length!==128)return 'malformed';
  if(kind===undefined)return 'insufficient evidence';
  if(!['files-content/1','files-external/1'].includes(kind))return 'wrong target type';
  return [...prefix,'content'];
}
const inline=make(0), linked=make(1);
assert.deepEqual(inline.subarray(96),linked.subarray(96));
assert.deepEqual(inline.subarray(0,refs.length*32),linked.subarray(0,refs.length*32));
assert.notDeepEqual(record(ids.get(child.type),inline),record(ids.get(child.type),linked));
const a=readLinks(inline,file,'files-content/1'), b=readLinks(linked,file,'files-content/1');
assert.deepEqual(a,['parent']); assert.deepEqual(b,['parent','content']);
assert.equal(readLinks(linked,file,'text/1'),'wrong target type');
assert.equal(readLinks(linked,file,undefined),'insufficient evidence');
assert.equal(readLinks(make(1,word(103)),file,'files-content/1'),'wrong file');
console.log('Same last 32 bytes, one-byte discriminant change. Prefix refs:',refs.length,'each. Meaningful dependencies:',a.join(','),'vs',b.join(','));
console.log('Wrong file, wrong target Type and missing evidence distinguished.');

// Example using the current printable text and optional-field body conventions only.
// No official Notice types. The meaning of the extra field is specified by the experiment.
function text(s){
  assert.match(s,/^[ -~]+$/);
  const data=Buffer.from(s,'ascii'),size=Buffer.alloc(2);
  size.writeUInt16BE(data.length); return Buffer.concat([size,data]);
}
function notice(s,extra){
  return Buffer.concat([text(s),extra===undefined?Buffer.from([0]):Buffer.concat([Buffer.from([1]),text(extra)])]);
}
function decode(bytes){
  let pos=0;
  const take=()=>{
    const n=bytes.readUInt16BE(pos);pos+=2;
    assert.ok(n>0&&pos+n<=bytes.length);
    const value=bytes.subarray(pos,pos+n).toString('latin1');
    assert.match(value,/^[ -~]+$/);pos+=n;return value;
  };
  const original=take(), present=bytes[pos++];
  assert.ok([0,1].includes(present));
  const extra=present?take():undefined;
  assert.equal(pos,bytes.length);return {original,extra};
}
const plain=decode(notice('Bridge open')), corrected=decode(notice('Bridge open','Bridge closed'));
const headline=entry=>entry.extra??entry.original;
assert.equal(plain.original,corrected.original);
assert.notEqual(headline(plain),headline(corrected));
console.log('Text-only display:',plain.original,'/',corrected.original);
console.log('With the correction rule:',headline(plain),'/',headline(corrected));
const translation=decode(notice('Bridge open','Pont ouvert'));
const edited=decode(notice('Bridge closed',translation.extra));
assert.equal(edited.extra,translation.extra);
assert.notEqual(edited.original,translation.original);
console.log('Blindly preserving an unknown translation after edit:',edited.original,'/',edited.extra);
