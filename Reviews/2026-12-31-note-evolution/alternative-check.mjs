// Two comparisons. The existing ordered wire grammar is intentionally unchanged.
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import assert from 'node:assert/strict'

function run(name,args=[],input=''){
  const r=spawnSync(process.execPath,[new URL(name,import.meta.url).pathname,...args],
    {input,encoding:'utf8'})
  assert.equal(r.status,0,r.stderr)
  return r.stdout.trim()
}
const sample=JSON.parse(run('writer.mjs'))
const T=sample.types
const choices=[T[7],T[2],T[1]]
const canonical=run('option-set.mjs',choices)
if(process.argv[2]==='--fixture'){
  console.log(canonical)
  process.exit()
}
for(const i of [0,1,2]){
  const rotated=choices.slice(i).concat(choices.slice(0,i))
  assert.equal(run('option-set.mjs',rotated),canonical)
  assert.equal(run('option-set.mjs',rotated.reverse()),canonical)
}
const decode=rows=>run('cold.mjs',[],rows).split('\n').map(r=>JSON.parse(r))
const original=run('writer.mjs',['--rows'])
const key=x=>x.slice(2)
const old=sample.laws[9]
const [v3,fork]=choices.map(key)
const swapped=old.replace(v3+fork,fork+v3)
assert.notEqual(old,swapped)
const K=(...values)=>createHash('keccak-256').update(Buffer.concat(values)).digest()
const next='0x'+K(K(Buffer.from('lab/definition/v0')),K(Buffer.from(key(swapped),'hex'))).toString('hex')
const changed=original.replace(old,swapped).replaceAll(T[9],next)
const a=decode(original), b=decode(changed)
assert.equal(a.length,11)
assert.deepEqual(a.map(x=>x.fields),b.map(x=>x.fields))
assert.deepEqual(a.flatMap((x,i)=>x.id===b[i].id?[]:[i+1]),[10,11])
console.log('4e01 changed only merge Records 10 and 11. All decoded fields equal.')
console.log('4e02 single-field sample agrees across all six producer input orders.',JSON.parse(canonical).type)
