import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {strictEqual} from 'node:assert'
import {examples} from './examples.mjs'
const json=JSON.stringify(examples(x=>createHash('keccak-256').update(x).digest()),null,2)+'\n'
if (process.argv.includes('--check')) {
  strictEqual(readFileSync(new URL('vectors.json', import.meta.url),'utf8'),json)
  console.log('writer matches vectors.json byte for byte')
} else process.stdout.write(json)
