// An explicitly chosen reading convention for this exercise. It defines a
// small text format, not Markdown, a network resolver or an SVG renderer.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

export const interpretation=[
  'Chicago guide exercise, reading profile 1. T2 root edition fields in order:',
  'Work, optional parent, UTF-8 text, inventory. Split text only at LF.',
  'A unit is a complete line consisting of Start or Turn, one ASCII space',
  'and exactly ![map](map.svg). Every other line is inert text.',
  'Use inventory field 1 in order, once per unit, including repeats.',
  'The pair is lowercase ASCII role then graphic Ref. Match the role.',
  'Graphic fields are raw SHA-256 and byte length of the original SVG.',
  'Use verified bytes only. No normalization, live path lookup or execution.'
].join('\n')
export const digest=b=>createHash('sha256').update(b).digest('hex')
export function associate(profile,pin,article,rows) {
  if(profile==null || !pin) return {status:'UNKNOWN'}
  if(digest(profile)!==pin) return {status:'CONFLICT'}
  if(profile!==interpretation) return {status:'UNSUPPORTED'}
  const uses=[]
  let offset=0
  for(const line of article.split('\n')) {
    const role=line==='Start ![map](map.svg)'?'start':line==='Turn ![map](map.svg)'?'turn':null
    if(role) {
      const i=uses.length
      if(rows[i]?.[0]!==role) return {status:'CONFLICT'}
      uses.push({i,offset,role,target:rows[i][1]})
    }
    offset+=Buffer.byteLength(line)+1
  }
  return uses.length===rows.length?{status:'MATCH',uses}:{status:'CONFLICT'}
}
export function exercise(article,rows,other) {
  const pin=digest(interpretation)
  const check=(text,r=rows,p=interpretation,k=pin)=>associate(p,k,text,r)
  const literal=article.replaceAll('![map](map.svg)','`![map](map.svg)`')
  assert.equal(check(literal).status,'CONFLICT')
  assert.equal(check('no illustration').status,'CONFLICT')
  assert.equal(check(article,rows,null).status,'UNKNOWN')
  assert.equal(check(article,rows,interpretation+' ').status,'CONFLICT')
  assert.equal(check(article,rows,'other',digest('other')).status,'UNSUPPORTED')
  const one=article.replace('![map](map.svg)','`![map](map.svg)`')
  assert.equal(check(one).status,'CONFLICT')
  assert.deepEqual(check(one,[rows[1]]).uses.map(x=>x.role),['turn'])
  const split=[rows[0],['turn',other]]
  assert.deepEqual(check(article,split).uses.map(x=>x.target),[rows[0][1],other])
  assert.equal(check(article,split.slice().reverse()).status,'CONFLICT')
  // Swapping only destinations while keeping roles is a different valid
  // inventory. The edition's exact inventory key must settle that choice.
  const swapped=[['start',other],rows[1]]
  assert.notDeepEqual(check(article,swapped).uses,check(article,split).uses)
}
