// Offline 4e02 trial. Only the alternatives form a set.
import { createHash } from 'node:crypto'

const keys = process.argv.slice(2)
if (keys.length !== 3 || new Set(keys).size !== 3 ||
    keys.some(key => !/^0x[0-9a-f]{64}$/.test(key) || key === '0x' + '0'.repeat(64))) {
  console.error('Expected three distinct nonzero Type IDs, each 0x plus 64 lowercase hex digits.')
  process.exit(1)
}

const self = Buffer.alloc(32)
const allowed = keys.map(key => Buffer.from(key.slice(2), 'hex')).sort(Buffer.compare)
const meaning = Buffer.from('previous edition', 'ascii')
const law = Buffer.concat([
  Buffer.from([0x4e, 0x02, 3, meaning.length]), meaning,
  Buffer.from([4, 4]), self, ...allowed
])
const K = bytes => createHash('keccak-256').update(bytes).digest()
const type = K(Buffer.concat([K('lab/definition/v0'), K(law)]))
const hex = bytes => '0x' + bytes.toString('hex')
console.log(JSON.stringify({ law: hex(law), type: hex(type) }))
