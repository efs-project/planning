// Offline, positional interpretation of the four supplied layouts only (Node 26).
// Report the declarations verbatim so a reader can check that interpretation.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

function check(ok, reason) { if (!ok) throw Error(reason) }
function raw(s) {
  check(typeof s === 'string' && /^(?:[0-9a-fA-F]{2})*$/.test(s), 'hex')
  return Buffer.from(s, 'hex')
}
const hex = b => b.toString('hex')
const hash = (name, b) => createHash(name).update(b).digest()
const K = b => hash('keccak-256', b)
const H = (label, ...args) => hex(K(Buffer.concat([K(Buffer.from(label)), ...args])))
const record = (t, b) => H('efs/record/1', raw(t), K(b))
const u = n => Buffer.from(n < 128 ? [n] : [128 + n % 128, ...u(Math.floor(n / 128))])
const utf8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true })

class Stream {
  pos = 0
  constructor(data) { this.data = data }
  take(n) {
    check(this.pos + n <= this.data.length, 'short')
    return this.data.subarray(this.pos, this.pos += n)
  }
  byte() { return this.take(1)[0] }
  want(n) { check(this.byte() === n, 'outside fixture layout') }
  count() {
    let n = 0
    for (let i = 0; i < 4; i++) {
      const b = this.byte()
      n += (b % 128) * 128 ** i
      if (b < 128) { check(i === 0 || b !== 0, 'overlong'); return n }
    }
    throw Error('reader limit')
  }
  key() { const b = this.take(32); check(b.some(Boolean), 'zero'); return hex(b) }
  text() { return utf8.decode(this.take(this.count())) }
  done() { check(this.pos === this.data.length, 'trailing bytes') }
}

// Pair each field with the small subset of the grammar this comparison needs.
function layout(s, kinds, labels) {
  s.want(32); s.want(kinds.length)
  const seen = new Set()
  return kinds.map((k, i) => {
    s.want(i + 1)
    const lineage = s.text(), meaning = s.text()
    check(lineage && meaning && !seen.has(lineage), 'field declaration')
    seen.add(lineage)
    labels.push([lineage, meaning])
    for (let j = 0; j < 3; j++) s.want(0)
    if (k === 'list') {
      s.want(35); s.want(1); s.want(0)
      return layout(s, ['text', 'ref'], labels)
    }
    const pattern = { ref: [9, 1, 1], parent: [34, 9, 1, 0], text: [5, 0, 0],
                      digest: [4, 32, 33], size: [2, 8] }
    for (const code of pattern[k]) s.want(code)
    return k === 'ref' ? s.key() : null
  })
}

export function inspect(bundle, citedId) {
  const declarations = []
  function definition(t, kinds) {
    const row = bundle.defs.find(r => r.type === t)
    check(row, 'missing definition ' + t)
    const d = raw(row.d)
    check(H('efs/type/2', d) === t, 'definition mismatch')
    const s = new Stream(d)
    s.want(2)
    const concept = s.text(), fields = []
    check(concept, 'missing concept')
    const targets = layout(s, kinds, fields)
    s.want(0); s.done()
    declarations.push({ type: t, concept, fields })
    return targets
  }
  function open(id, t) {
    const row = bundle.records.find(r => r.id === id)
    if (!row) return null
    const b = raw(row.body)
    check(row.type === t && record(t, b) === id, 'record mismatch ' + id)
    return new Stream(b)
  }
  const type = bundle.records.find(r => r.id === citedId)?.type
  check(type, 'missing cited record')
  const [wt, , , it] = definition(type, ['ref', 'parent', 'text', 'ref'])
  definition(wt, ['text'])
  const [[, gt]] = definition(it, ['list'])
  definition(gt, ['digest', 'size'])
  const e = open(citedId, type)
  const work = e.key()
  e.want(0) // absent parent in the supplied root
  const text = e.text(), inventory = e.key()
  e.done()
  const w = open(work, wt), document = w?.text() ?? null
  w?.done()
  const uses = [], inv = open(inventory, it)
  if (inv) {
    const n = inv.count()
    check(n > 0 && n <= 1024, 'empty list or reader limit')
    for (let i = 0; i < n; i++) {
      const role = inv.text(), graphic = inv.key()
      uses.push({ ordinal: i, path: hex(Buffer.from([3, 1, 1, 4, ...u(i), 1, 2])), role, graphic })
    }
    inv.done()
    check(new Set(uses.map(v => v.graphic)).size === 1, 'reader expects one distinct graphic')
  }
  const graphic = uses[0]?.graphic ?? null, g = graphic && open(graphic, gt)
  let sha256 = null, bytes = null, asset = 'UNKNOWN'
  if (g) {
    g.want(32)
    sha256 = hex(g.take(32)); bytes = g.take(8).readBigUInt64BE().toString()
    g.done()
    if (bundle.asset != null) {
      const b = raw(bundle.asset)
      asset = String(b.length) === bytes && hex(hash('sha256', b)) === sha256 ? 'MATCH' : 'MISMATCH'
    }
  }
  const next = Buffer.from(text + '\nRiver access.')
  const body = Buffer.concat([raw(work), Buffer.of(1), raw(citedId), u(next.length), next, raw(inventory)])
  return {
    edition: citedId, type, work, document, parent: null, text, inventory, uses: inv ? uses : null,
    graphic, sha256, bytes, asset, declarations,
    child: w && inv && g ? { id: record(type, body), body: hex(body) } : null,
    limits: 'Local structural reading only. Roles do not specify Markdown substitution. No admission, credit, authority or editing permission established.'
  }
}

if (import.meta.main) {
  const [file, id] = process.argv.slice(2)
  console.log(JSON.stringify(inspect(JSON.parse(readFileSync(file, 'utf8')), id), null, 2))
}
