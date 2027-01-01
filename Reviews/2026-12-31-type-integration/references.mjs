// Node 26. Model only. One stipulated, ordered sample of DISTINCT first admissions.
// No claim about ledger coverage, current selections, permissions, gas or adoption.
// Optional argument is the directory containing cold.mjs and native.rows.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const prior = process.argv[2] ?? fileURLToPath(new URL('../2026-12-31-note-evolution/', import.meta.url))
const seed = readFileSync(join(prior, 'native.rows'), 'utf8').trimEnd()
function read(input) {
  const output = execFileSync(process.execPath, [join(prior, 'cold.mjs')], { input, encoding: 'utf8' })
  return output.trimEnd().split('\n').map(line => {
    const row = JSON.parse(line)
    assert(Number.isSafeInteger(row.first)) // small fixture ordinals
    return row
  })
}
const hex = bytes => '0x' + bytes.toString('hex')
const raw = key => Buffer.from(key.slice(2), 'hex')
const K = (...parts) => parts.reduce((h, p) => h.update(p), createHash('keccak-256')).digest()
const typeOf = law => hex(K(K('lab/definition/v0'), K(law)))
const laws = seed.split('\n').filter(line => line.startsWith('L ')).map(line => raw(line.slice(2)))
const [old, tag, note] = read(seed)
assert.equal(note.first, 3)
const tagB = hex(K(K('efs/record/1'), raw(tag.type), K(Buffer.from('000162', 'hex'))))

// Only rows 1..3 were retained. Construct extra valid input in memory under wire.md.
// #4 repeats one Tag nine times. #6 interleaves targets and selects Self as parent.
// #7 uses the same Tag in two fields and also spells its ID as ordinary text.
const field = Buffer.concat([Buffer.from([5,8]), Buffer.from('excluded'), Buffer.from([5,1]), raw(tag.type)])
const extended = Buffer.concat([laws.find(d => typeOf(d) === note.type), field])
const vector = keys => Buffer.concat([Buffer.from([0, keys.length]), ...keys.map(raw)])
const sample = [seed,
  'R 4 ' + note.type + ' ' + hex(Buffer.concat([Buffer.from('0001430001','hex'),raw(old.id),vector(Array(9).fill(tag.id))])),
  'R 5 ' + tag.type + ' 0x000162',
  'R 6 ' + note.type + ' ' + hex(Buffer.concat([Buffer.from('0001440001','hex'),raw(note.id),vector([tag.id,tagB,tag.id])])),
  'L ' + hex(extended),
  'R 7 ' + typeOf(extended) + ' ' + hex(Buffer.concat([Buffer.from([0,66]),Buffer.from(tag.id),Buffer.alloc(2),
    vector([tag.id]),vector([tag.id,tag.id])]))
].join('\n') + '\n'
const rows = read(sample)
assert.deepEqual(rows.slice(0,3),[old,tag,note])
assert.equal(rows[4].id,tagB)

// Dictionary assumption: all exact law bytes and target headers are readable in this sample.
// cold.mjs has validated every law and body. Recover the operation from the law because
// decoded text can also look exactly like a Record key. Slots belong to a single exact Type.
function fields(d) {
  const refs = new Map()
  let i = 2
  while (i < d.length) {
    const slot = d[i++]
    const size = d[i++]
    const role = d.toString('ascii',i,i+size)
    i += size
    const op = d[i++]
    if (op === 3) ++i
    if (op === 4 || op === 5) {
      const types = []
      for (let n = d[i++]; n > 0; --n) {
        const key = d.subarray(i,i+32)
        types.push(key.equals(Buffer.alloc(32)) ? typeOf(d) : hex(key))
        i += 32
      }
      refs.set(slot,{role,op,types})
    }
  }
  assert.equal(i,d.length)
  return refs
}
const dictionary = new Map([...laws, extended].map(d => [typeOf(d), fields(d)]))
const records = new Map(rows.map(x => [x.id,x]))
function extract(row) {
  const schema = dictionary.get(row.type)
  assert(schema,'missing exact law')
  return row.fields.flatMap(([slot,role,value]) => {
    const spec = schema.get(slot)
    if (!spec || value === null) return []
    assert.equal(role,spec.role)
    return (spec.op === 4 ? [value] : value).map((target,ordinal) => {
      const other = records.get(target)
      assert(other && other.first < row.first,'missing earlier target')
      const variant = spec.types.indexOf(other.type)
      assert(variant >= 0)
      return {first:row.first,type:row.type,source:row.id,slot,role,op:spec.op,variant,ordinal,kind:'Record',target}
    })
  })
}

// Each bucket (exact Type, local reference field, target Record) has at most one
// posting per distinct source Record. One fixed source/checkpoint is implicit.
// Never treat a number from another source or a slot from another Type as the same bucket.
const posting = ({type,slot,target,source}) => [type,slot,target,source]
const compact = edges => [...new Map(edges.map(e => [JSON.stringify(posting(e)), posting(e)])).values()]
const order = (a,b) => a.first-b.first || a.slot-b.slot || a.ordinal-b.ordinal
// Independent cold pass stands in for retrieving the exact retained Records by key.
// A real reader also needs a covered admission order, pinned law, body and headers.
const retained = new Map(read(sample).map(r => [r.id,r]))
function expand(postings, store = retained) {
  return postings.flatMap(([type,slot,target,id]) => {
    const source = store.get(id)
    assert(source && source.type === type && source.id === id,'missing or wrong source')
    const hits = extract(source).filter(e => e.slot === slot && e.target === target)
    assert(hits.length,'posting does not match source')
    return hits
  }).sort(order)
}
const full = rows.flatMap(extract)
const index = compact(full)
assert.equal(full.filter(e => e.first <= 3).length,2)
assert.deepEqual(expand(index),full)
assert.deepEqual([full.length,index.length],[19,9])
function lookup(type,slot,target) {
  const sourceField = dictionary.get(type)?.get(slot)
  assert(sourceField,'unsupported source field')
  assert(sourceField.types.includes(records.get(target)?.type),'unsupported target')
  return index.filter(([t,s,k]) => t === type && s === slot && k === target)
}
const exact = full.filter(e => e.type === note.type && e.slot === 4 && e.target === tag.id)
const selected = lookup(note.type,4,tag.id)
assert.throws(() => lookup(note.type,1,tag.id),/unsupported source/)
assert.throws(() => lookup(note.type,3,tag.id),/unsupported target/)
assert.deepEqual(lookup(typeOf(extended),5,tagB),[])
assert.deepEqual(expand(selected),exact)
assert.deepEqual(exact.map(e => [e.first,e.ordinal]),[[3,0],
  ...Array.from({length:9},(_,i) => [4,i]),[6,0],[6,2]])
assert.deepEqual(full.filter(e => e.first === 7).map(e => e.slot),[4,5,5])
assert.deepEqual(full.filter(e => e.slot === 3).map(e => e.variant),[0,0,1])
assert.throws(() => expand([[note.type,3,tag.id,note.id]]),/does not match/)
assert.throws(() => expand(selected,new Map()),/missing or wrong source/)

// Losing the last repeated occurrence is invisible at posting granularity.
// Re-reading its source repairs the answer, but does not prove each occurrence was checked.
const short = exact.slice(0,-1)
assert.notDeepEqual(short,exact)
assert.deepEqual(compact(short),selected)
assert.deepEqual(expand(compact(short)),exact)

// Remove #4 from this bucket. All surviving postings verify and nine positions vanish.
// Only an independent covered source scan (here stipulated), or a trusted complete
// index recipe and gap-free enumeration at this checkpoint, licenses a complete answer.
const incomplete = selected.filter(p => p[3] !== rows[3].id)
const partial = expand(incomplete)
assert.deepEqual(compact(partial),incomplete)
assert.equal(exact.length-partial.length,9)
assert.notDeepEqual(incomplete,compact(exact))
console.log('The 3 retained Records contain 2 references. Adding synthetic rows gives 7 Records, 19 occurrences and 9 candidate postings.')
console.log('Three candidates recover 12 positions for one Tag, including a dropped final repeat. With one source missing, 2 candidates verify and 9 positions disappear.')
