// The single checked lane supported in the exercise, using the T2 draft.
// The 32-byte demo principal is Alice's stipulated key, separate from an editor.
import {createHash} from 'node:crypto'
const K=b=>createHash('keccak-256').update(b).digest()
const H=(label,raw='')=>K(Buffer.concat([K(Buffer.from(label)),Buffer.from(raw,'hex')])).toString('hex')
export function coordinate(work,W,E,principal='24'.repeat(32),name='guide edit') {
  const meaning=Buffer.from(name)
  if(!meaning.length||meaning.length>=128) throw Error('unsupported demo label')
  // One target, Work field 1, continuity 01, credit 00, parent 2, no preserved fields.
  const c='01'+Buffer.of(meaning.length).toString('hex')+meaning.toString('hex')+W+'01'+E+'0101000200'
  const law=H('efs/statement/1',c)
  const position=H('efs/position/1',H('efs/checked/1')+work+law)
  return [principal,c,law,position,H('efs/binding/1',principal+position),'PUBLISH+BIND']
}
