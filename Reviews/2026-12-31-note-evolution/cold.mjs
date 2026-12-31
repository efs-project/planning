// Disposable reader for wire.md. The input supplies the admission order.
// No claims about the source, completeness or enforcement follow from success.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

function requireThat(ok, reason) {
  if (!ok) throw new Error(reason)
}
const hex = bytes => '0x' + bytes.toString('hex')
function bytes(cell) {
  requireThat(/^0x(?:[0-9a-fA-F]{2})+$/.test(cell), 'bad hex cell')
  return Buffer.from(cell.slice(2), 'hex')
}
function K(...parts) {
  const hash = createHash('keccak-256')
  for (const part of parts) hash.update(part)
  return hash.digest()
}
const W = n => Buffer.from(n.toString(16).padStart(64, '0'), 'hex')
function typeKey(d) {
  const padding = Buffer.alloc((32 - d.length % 32) % 32)
  const shape = K(K('efs/described-shape/1'), W(64), W(d.length), d, padding)
  return K(K('efs/type/1'), shape, K(W(32), W(0)), d.subarray(66, 98))
}

class Cursor {
  constructor(data) { this.data = data }
  take(n) {
    requireThat(n <= this.data.length, 'truncated bytes')
    const out = this.data.subarray(0, n)
    this.data = this.data.subarray(n)
    return out
  }
  byte() { return this.take(1)[0] }
  count() { return this.take(2).readUInt16BE() }
  expect(prefix) { requireThat(this.take(prefix.length / 2).toString('hex') === prefix, 'bad tag') }
  end() { requireThat(!this.data.length, 'trailing bytes') }
}

function unpackDescriptor(d) {
  const carrier = new Cursor(d)
  carrier.expect('01000300010201010000000000')
  const labelSize = carrier.byte()
  requireThat(labelSize > 0, 'empty label')
  for (const size of [20, 32, 32, 32]) {
    requireThat(carrier.take(size).some(b => b !== 0), 'zero declaration component')
  }
  const size = carrier.count()
  carrier.expect('0100')
  carrier.take(labelSize)
  const raw = carrier.take(size)
  carrier.end()
  return raw
}

function definition(raw) {
  const law = new Cursor(raw)
  law.expect('4e01')
  const fields = []
  let last = 0
  do {
    const slot = law.byte()
    requireThat(slot > last, 'bad slot order')
    last = slot
    const meaning = law.take(law.byte()).toString('latin1')
    requireThat(/^[ -~]+$/.test(meaning), 'bad meaning')
    const op = law.byte()
    requireThat(op >= 1 && op <= 5, 'unknown operation')
    const field = { slot, meaning, op }
    if (op === 3) field.max = law.byte()
    if (op === 4 || op === 5) {
      const n = law.byte()
      field.types = new Set(Array.from({ length: n }, () => hex(law.take(32))))
      requireThat(n > 0 && field.types.size === n, 'bad alternatives')
    }
    fields.push(field)
  } while (law.data.length)
  return fields
}

// ignoreBOM=true keeps U+FEFF in the decoded value.
const utf8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true })
function values(fields, body, type, earlier) {
  const c = new Cursor(body)
  const result = fields.map(({ slot, meaning, op, max, types }) => {
    function reference() {
      const key = hex(c.take(32))
      const target = earlier.get(key)
      requireThat(target !== undefined, 'prior target unavailable in sample')
      requireThat(types.has(target) || (target === type && types.has(hex(W(0)))), 'wrong target Type')
      return key
    }
    if (op === 2 || op === 4) {
      const flag = c.byte()
      if (flag === 0) return [slot, meaning, null]
      requireThat(flag === 1, 'bad presence flag')
    }
    let value
    if (op <= 2) {
      const raw = c.take(c.count())
      requireThat(op === 2 || raw.length, 'empty required text')
      value = utf8.decode(raw)
    } else if (op === 3) {
      value = c.byte()
      requireThat(value <= max, 'value exceeds bound')
    } else if (op === 4) value = reference()
    else value = Array.from({ length: c.count() }, reference)
    return [slot, meaning, value]
  })
  c.end()
  return result
}

function read(input) {
  // Latin-1 leaves non-ASCII bytes visible to the strict row grammar.
  const rows = input.toString('latin1').split(/\r?\n/)
  if (rows.at(-1) === '') rows.pop()
  const types = new Map(), earlier = new Map(), output = []
  let mode
  let last = 0n
  for (const row of rows) {
    const cells = row.split(' ')
    if ((cells[0] === 'D' || cells[0] === 'L') && cells.length === 2) {
      mode ??= cells[0]
      requireThat(mode === cells[0], 'mixed definition modes')
      const raw = bytes(cells[1])
      const type = hex(mode === 'D' ? typeKey(raw) : K(K('lab/definition/v0'), K(raw)))
      requireThat(!types.has(type), 'duplicate Type')
      types.set(type, definition(mode === 'D' ? unpackDescriptor(raw) : raw))
      continue
    }
    requireThat(cells[0] === 'R' && cells.length === 4 && /^[0-9]+$/.test(cells[1]), 'bad row')
    const ordinal = BigInt(cells[1])
    requireThat(ordinal > last, 'bad admission order')
    last = ordinal
    const key = bytes(cells[2]), type = hex(key), body = bytes(cells[3])
    requireThat(types.has(type), 'undeclared Type')
    const id = hex(K(K('efs/record/1'), key, K(body)))
    requireThat(!earlier.has(id), 'duplicate Record')
    const fields = values(types.get(type), body, type, earlier)
    earlier.set(id, type)
    // Emit the full decimal number even beyond Number.MAX_SAFE_INTEGER.
    const first = JSON.rawJSON(ordinal.toString())
    output.push(JSON.stringify({ first, type, id, fields }) + '\n')
  }
  return output.join('')
}

try {
  // Withhold even valid prefixes if a later admission fails.
  process.stdout.write(read(readFileSync(0)))
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
