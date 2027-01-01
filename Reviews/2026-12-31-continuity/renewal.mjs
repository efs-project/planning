// SDK #71 control only. Input has already been verified at tick 0. External
// checkpoints and their times are simulated here, never learned from a copy.
// This tests retention, not a signature, timestamp service or finality proof.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'

const fields = ['source', 'issuance', 'signer', 'definition', 'rule', 'body',
  'dependency', 'asset', 'route', 'receipt', 'reading', 'asOf']
const widths = new Map([['sha3-256', 32], ['sha3-384', 48]])

// Fixed-order JSON arrays, UTF-8, exact strings including any hex prefixes.
// Each checkpoint covers the originals and the entire earlier proof tuple.
function stamp(e, suite, tick, prior = null, keys = fields) {
  const input = ['guide-lab/renewal/2', suite, tick, keys.map(k => [k, e[k]]), prior]
  return [suite, tick, createHash(suite).update(JSON.stringify(input)).digest('hex')]
}

export function verify(e, proofs, trusted) {
  for (const k of fields) {
    if (typeof e[k] !== 'string' || !e[k]) return 'MISSING_' + k.toUpperCase()
  }
  // At tick 25, the original and first proof have passed their respective
  // trust cutoffs. Each renewal must precede the cutoff it bridges.
  let prior = null
  for (const i of [0, 1]) {
    if (!proofs[i]) return 'MISSING_PROOF'
    const [suite, tick, digest] = proofs[i]
    if (!widths.has(suite)) return 'UNSUPPORTED'
    if (!/^[0-9a-f]+$/.test(digest) || digest.length !== 2 * widths.get(suite)) return 'WIDTH'
    if (suite !== ['sha3-256', 'sha3-384'][i]) return 'WRONG_SUITE'
    if (!trusted[i]) return 'UNANCHORED'
    if (JSON.stringify(proofs[i]) !== JSON.stringify(trusted[i])) return 'MISMATCH'
    if (tick <= (prior?.[1] ?? 0) || tick >= [10, 20][i]) return 'OUTSIDE_WINDOW'
    if (stamp(e, suite, tick, prior)[2] !== digest) return 'MISMATCH'
    prior = proofs[i]
  }
  return 'RENEWED'
}

// Called by the fixture custodian BEFORE presenting a copy to the reader.
export function checkpoint(e) {
  const first=stamp(e,'sha3-256',5)
  return [first,stamp(e,'sha3-384',15,first)]
}
export function checkRenewal(evidence, proofs, trusted) {
  const { source, issuance } = evidence
  const make = (time, keys) => {
    const first = stamp(evidence, 'sha3-256', time, null, keys)
    return [first, stamp(evidence, 'sha3-384', 15, first, keys)]
  }
  const copy = structuredClone(proofs)
  assert.equal(verify(evidence,copy,trusted),'RENEWED')
  const [first, [suite, time, digest]] = copy
  const late = make(10)
  const ids = make(5, ['source', 'issuance'])
  const narrow = [first, stamp(evidence, 'sha3-256', time, first)]
  const changed = digest.slice(0, -1) + (digest.endsWith('0') ? '1' : '0')
  // Both first checkpoints are valid separately. Only one belongs to proof 2.
  const crossed = [make(6)[0], copy[1]]
  const test = (e = evidence, p = copy, t = trusted) => verify(e, p, t)
  const result = {
    timely: test(),
    late: test(evidence, late, late),
    unanchored: test(evidence, copy, [null, trusted[1]]),
    idOnly: test(evidence, ids, ids),
    crossed: test(evidence, crossed, crossed),
    missingPrior: test(evidence, [null, copy[1]]),
    wrongSigner: test({ ...evidence, signer: evidence.signer + '00' }),
    changedSource: test({ ...evidence, source: source + '00' }),
    unknownSuite: test(evidence, [first, ['unknown', time, digest]]),
    wrongSuite: test(evidence, narrow, narrow),
    truncated: test(evidence, [first, [suite, time, digest.slice(0, 64)]]),
    suffix: test(evidence, [first, [suite, time, digest + '00']]),
    changedSuffix: test(evidence, [first, [suite, time, changed]])
  }
  assert.deepEqual(result, {
    timely: 'RENEWED', late: 'OUTSIDE_WINDOW', unanchored: 'UNANCHORED',
    idOnly: 'MISMATCH', crossed: 'MISMATCH', missingPrior: 'MISSING_PROOF',
    wrongSigner: 'MISMATCH', changedSource: 'MISMATCH', unknownSuite: 'UNSUPPORTED',
    wrongSuite: 'WRONG_SUITE', truncated: 'WIDTH', suffix: 'WIDTH', changedSuffix: 'MISMATCH'
  })
  for (const k of fields) {
    const missing = test({ ...evidence, [k]: undefined })
    assert.equal(missing, 'MISSING_' + k.toUpperCase())
  }
  return { citation: { source, issuance }, ...result, omissions: fields.length }
}
