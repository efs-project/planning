// Compare the blind reader with both sets of EVM answers, then remove or alter evidence.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
const folder=process.argv[2]==='shanghai'?'shanghai/':''
const file = name => readFileSync(new URL(folder+name, import.meta.url),'utf8').trim().split('\n')
let refused = 0
function parse(lines, failure) {
  const p = spawnSync(process.execPath,[new URL('cold.mjs',import.meta.url).pathname],
    {input:lines.join('\n')+'\n',encoding:'utf8'})
  if (failure) {
    assert.equal(p.status,1)
    assert.match(p.stderr, failure)
    assert.equal(p.stdout,'')
    ++refused
    return
  }
  assert.equal(p.status,0,p.stderr)
  return p.stdout.trim().split('\n').map(r => JSON.parse(r))
}
const lines=file('run.rows'), native=file('native.rows')
const keys=file('run.keys')
export const types=Object.fromEntries(keys.filter(s=>s.startsWith('T ')).map(s=>s.split(' ').slice(1)))
export const rows=parse(lines)
const small=parse(native)
for (const [name,result,count] of [['run',rows,10],['native',small,3]]) {
  assert.equal(result.length,count)
  assert.deepEqual(result.map(r=>r.id),file(name+'.keys').filter(s=>s.startsWith('I ')).map(s=>s.slice(2)))
}
assert.deepEqual(new Set(rows.map(r=>r.type)),new Set(Object.values(types)))
const [one,two,branch,other,empty,child,tag,many,self,merge]=rows
const value=(row,slot)=>row.fields.find(f=>f[0]===slot)?.[2]
assert.equal(value(one,1),'Chicago 🐈')
assert.equal(value(one,2),undefined)
assert.equal(value(two,2),null)
assert.equal(value(empty,2),'')
assert.deepEqual(branch.fields[1],[2,'delay seconds',0])
assert.deepEqual(other.fields[1],[2,'delay minutes',0])
assert.deepEqual(merge.fields.at(-1),[5,'delay seconds',60])
assert.equal(new Set([two.id,branch.id,other.id]).size,3)
assert.equal(value(child,3),one.id)
assert.deepEqual(value(child,4),[])
assert.equal(value(self,3),child.id)
assert.equal(value(many,3),two.id)
assert.deepEqual(value(many,4),Array(9).fill(tag.id))
assert.deepEqual(small[2].fields,[[1,'note text','B'],[2,'class label','X'],
  [3,'previous edition',small[0].id],[4,'ordered tags',[small[1].id]]])
const records=lines.filter(l=>l.startsWith('R '))
assert.equal(new Set(records.slice(1,4).map(r=>r.split(' ')[3])).size,1)
const remove=line=>lines.filter(l=>l!==line)
const swap=(line,body)=>lines.map(l=>l===line?body:l)
parse(remove(records[6]),/prior target/)
parse(remove(lines[1]),/undeclared Type/)
parse(swap(records[7],records[7].replaceAll(tag.id.slice(2),one.id.slice(2))),/wrong target/)
parse(swap(records[5],records[5].replace(one.id.slice(2),branch.id.slice(2))),/wrong target/)
parse(swap(records[1],records[1].slice(0,-2)+'02'),/presence/)
parse(swap(records[2],records[2].slice(0,-2)+'3d'),/bound/)
parse(swap(records[0],records[0]+'00'),/trailing/)
parse(swap(records[7],records[7].slice(0,-2)),/truncated/)
parse(swap(records[0],records[0].split(' 0x').slice(0,2).join(' 0x')+' 0x0002c080'),/encoded data|encoding/)
parse([...lines,records[0].replace(/^R \d+ /,'R 999 ')],/duplicate Record/)
parse([...lines,native[0]],/mix/)
parse(native.filter((_,i)=>i!==1),/prior target/)
console.log('Matched 10 descriptor and 3 law-only Records. Field, unit, parent and order checks passed.')
console.log(refused,'bad or insufficient samples refused without returning a prefix.')
