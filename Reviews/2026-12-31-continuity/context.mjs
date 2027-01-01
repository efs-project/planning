// V2-E3 guide slice in its own synthetic Realm. A and its inventory have
// already passed content checks. Stipulate authenticated admission pins,
// authority verdicts, group acts and withdrawal coverage. No signature,
// finality, cross-Realm authority or production format is tested here.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

const key = x => createHash('sha256').update(JSON.stringify(x)).digest('hex')
const size = x => Buffer.byteLength(JSON.stringify(x))

export function checkContext(A, inventory) {
  for (const id of [A, inventory]) assert.match(id, /^[0-9a-f]{64}$/)
  assert.notEqual(A, inventory)
  const source = 'guide-context/realm-1/branch-A'
  const pins = new Map(), repeated = [], pointers = [], dictionary = {}
  for (const [first, principal, nonce] of [[1,'Alice',1],[3,'Alice',2],[5,'Bob',1]]) {
    const action = first === 1 ? 'PUBLISH' : 'REUSE'
    const leaves = [[action, inventory], [action, A]]
    const envelope = [source, first, principal, nonce, 'POST accepted', leaves]
    const ref = key(envelope)
    dictionary[ref] = envelope
    leaves.forEach(([,id], ordinal) => {
      const n = first + ordinal
      pins.set(n, ref) // independent trusted source, no separate byline here
      repeated.push([n, ordinal, id, envelope])
      pointers.push([n, ordinal, id, ref])
    })
  }

  // Extract a specific cited leaf. Even a genuine envelope for another
  // issuance of these bytes cannot replace the one admitted here.
  function open(n, id, [at, ordinal, record, value], dict) {
    const envelope = dict ? dict[value] : value
    const ref = pins.get(n)
    if (at !== n || record !== id || !Number.isInteger(ordinal) ||
        (dict && value !== ref)) return 'CONFLICT'
    if (!envelope) return 'UNKNOWN'
    const [origin, first, principal, , verdict, leaves] = envelope
    if (key(envelope) !== ref || origin !== source || verdict !== 'POST accepted' ||
        first + ordinal !== n || leaves[ordinal]?.[1] !== id) return 'CONFLICT'
    return principal
  }
  const replay = (rows, dict) => rows.map((row,i) =>
    open(i + 1, i % 2 ? A : inventory, row, dict))
  const credits = replay(repeated)
  assert.deepEqual(credits, ['Alice','Alice','Alice','Alice','Bob','Bob'])
  assert.deepEqual(replay(pointers, dictionary), credits)
  const ref = pointers[1][3]
  const missing = {...dictionary}
  delete missing[ref]
  assert.deepEqual(replay(pointers, missing), ['UNKNOWN','UNKNOWN',...credits.slice(2)])
  assert.equal(open(2,A,[2,1,A,null]), 'UNKNOWN')
  assert.equal(open(1,inventory,repeated[0]), 'Alice')
  assert.equal(open(2,A,[2,0,A,ref],dictionary), 'CONFLICT')
  for (const i of [3,5]) {
    assert.equal(open(2,A,[2,1,A,repeated[i][3]]), 'CONFLICT')
    assert.equal(open(2,A,[2,1,A,pointers[i][3]],dictionary), 'CONFLICT')
    assert.equal(open(2,A,pointers[i],dictionary), 'CONFLICT')
    assert.equal(open(2,A,pointers[1],{...dictionary,[ref]:repeated[i][3]}), 'CONFLICT')
  }

  // Independent historical endorsement at 7 and application at 8. Only the
  // latter requires Alice's issuance 2. Its eligibility must be rechecked
  // separately. Complete withdrawal history through 9 for this source.
  const endorsement = [7,'Reviewer','ENDORSE',A]
  const adoption = [8,'Club','APPLY',A,'Alice',2]
  const withdrawals = [[9,'Alice',2]]
  function support(issuer, n, cut, dict = dictionary, history = withdrawals) {
    const credit = open(n,A,pointers[n-1],dict)
    if (credit === 'UNKNOWN' || !history || cut > 9) return 'UNKNOWN'
    if (credit !== issuer || n > cut) return 'MISMATCH'
    return history.some(([at,p,i]) => at <= cut && p === issuer && i === n)
      ? 'WITHDRAWN' : 'ACTIVE'
  }
  function read(cut, dict, statement) {
    const [, , , edition, issuer, n] = adoption
    const [at, who, role, target] = statement ?? []
    const endorsed = at <= cut && role === 'ENDORSE' && target === edition
    return {edition, endorsement:endorsed ? who : 'UNKNOWN', support:support(issuer,n,cut,dict)}
  }
  const then = read(8,dictionary,endorsement), now = read(9,dictionary,endorsement)
  assert.deepEqual(then, {edition:A, endorsement:'Reviewer', support:'ACTIVE'})
  assert.deepEqual(now, {...then, support:'WITHDRAWN'})
  assert.deepEqual(read(9,missing,endorsement), {...now, support:'UNKNOWN'})
  assert.deepEqual(read(8,dictionary,null), {...then, endorsement:'UNKNOWN'})
  assert.deepEqual(read(8,dictionary,adoption), {...then, endorsement:'UNKNOWN'})
  assert.deepEqual(read(8,dictionary,[9,'Reviewer','ENDORSE',A]), {...then, endorsement:'UNKNOWN'})
  assert.equal(support('Alice',2,9,dictionary,null), 'UNKNOWN')
  assert.equal(support('Alice',4,9), 'ACTIVE')
  assert.equal(support('Bob',6,9), 'ACTIVE')
  assert.equal(support('Alice',6,9), 'MISMATCH')
  // UTF-8 JSON delivery sizes only. Common content and trust inputs excluded.
  return {repeatedBytes:size(repeated), sharedBytes:size([pointers,dictionary]),
    leafBytes:size([repeated[1]]), closedLeafBytes:size([[pointers[1]],{[ref]:dictionary[ref]}]),
    atAdoption:then.support, now:now.support}
}

if (import.meta.main) console.log(checkContext(
  '08d25b338ffcb8ccb84f469f408f4e188581c210593f14fbad629324f2dad0ba',
  '24e7c48944113b3b3c7ee9e7d1dbaa1f771f44cee05a53516bf545bb5c27aaf5'))
