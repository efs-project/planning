// Offline producer for the lab grammar. No EVM, SDK, reader imports or deployed identifiers.
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
const B = (...values) => Buffer.concat(values.map(v=>typeof v==='number'?Buffer.of(v):Buffer.from(v)))
const K = (...values) => createHash('keccak-256').update(B(...values)).digest()
const hex = buf=>'0x'+buf.toString('hex')
const refs = new Map()
const zero = Buffer.alloc(32)
const field=(slot,meaning,...op)=>B(slot,Buffer.byteLength(meaning),meaning,...op)
const text=s=>B(Buffer.byteLength(s)>>8,Buffer.byteLength(s)&255,s)
function define(...fields){
  const law=B(0x4e,1,...fields)
  const type=K(K('lab/definition/v0'),K(law))
  refs.set(hex(type),hex(law))
  return {type,law}
}
const title=field(1,'note text',1), cls=field(2,'class label',2)
const tag=define(field(1,'tag name',1))
const v1=define(title), v2=define(title,cls)
const branch=define(title,field(2,'delay seconds',3,60))
const other=define(title,field(2,'delay minutes',3,60))
const tags=field(4,'ordered tags',5,1,tag.type)
const parent=(...types)=>field(3,'previous edition',4,types.length+1,...types.map(t=>t.type),zero)
const v3=define(title,cls,parent(v1,v2),tags)
const merge=define(title,cls,parent(v3,branch,v2),tags,field(5,'delay seconds',3,60))
const data={laws:[],types:[],bodies:[],ids:[]}
function write(def,...fields){
  const body=B(...fields)
  const id=K(K('efs/record/1'),def.type,K(body))
  for(const [k,v] of Object.entries({laws:def.law,types:def.type,bodies:body,ids:id})) data[k].push(hex(v))
  return id
}
const t=text('Chicago 🐈')
const one=write(v1,t)
const two=write(v2,t,0)
const sibling=write(branch,t,0)
write(other,t,0)
write(v2,t,1,text(''))
const child=write(v3,text('B'),0,1,one,0,0)
const lake=write(tag,text('lake'))
write(v3,text('C'),1,text('field'),1,two,0,9,...Array(9).fill(lake))
write(v3,text('D'),0,1,child,0,0)
write(merge,text('E'),0,1,child,0,1,lake,60)
write(merge,text('F'),0,1,sibling,0,1,lake,0)

const rows=[...Array.from(refs.values(),l=>'L '+l),
  ...data.bodies.map((b,i)=>['R',i+1,data.types[i],b].join(' '))].join('\n')+'\n'
if(process.argv[2]==='--rows') process.stdout.write(rows)
else if(process.argv[2]==='--check'){
  const got=spawnSync(process.execPath,[new URL('cold.mjs',import.meta.url).pathname],
      {input:rows,encoding:'utf8'})
  assert.equal(got.status,0,got.stderr)
  const decoded=got.stdout.trim().split('\n').map(r=>JSON.parse(r))
  assert.equal(refs.size,7)
  assert.deepEqual(decoded.map(r=>r.id),data.ids)
  assert.deepEqual(decoded.map(r=>r.type),data.types)
  assert.deepEqual(decoded[7].fields.at(-1)[2],Array(9).fill(hex(lake)))
  assert.equal(decoded[10].fields[2][2],hex(sibling))
  assert.equal(decoded[10].fields.at(-1)[2],0)
  console.log('7 Type keys, 11 Record keys, both merge predecessors and repeated tags recovered.')
} else process.stdout.write(JSON.stringify(data)+'\n')
