#!/usr/bin/env node
// Mock archive data only. All history and policy trust inputs below are stipulated.
// SHA-256 keys are toy content keys, unrelated to an EFS wire format or chain proof.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'

const copy = value => structuredClone(value)
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const encode = value => JSON.stringify(value)
const policyKey = declaration => digest(encode(declaration))

const law = 'mock/exact-review-subject/1'
const valueBytes = 'A note retained for the next reader.'
const valueKey = digest(valueBytes)
const policyA = { law, interpreter: 'mock-reader-a/1' }
const policyB = { law, interpreter: 'mock-reader-b/1' }
const differentB = { law: 'mock/other-statement/1', interpreter: 'mock-reader-b/1' }
const A = policyKey(policyA)
const B = policyKey(policyB)
const other = policyKey(differentB)

// A future reader explicitly accepts these exact declarations as implementing
// the requested law. The model does not derive behavioral equivalence of code.
const acceptedPolicies = new Set([A, B])

function checkpoint(source, blockHash, height, middle = B) {
  return {
    source, blockHash, height,
    // The trusted checkpoint provides the complete ordered activation history.
    // Distinct activation IDs preserve A -> B -> A even when a policy returns.
    eras: [
      { activation: 0, policy: A },
      { activation: 4, policy: middle },
      { activation: 8, policy: A }
    ],
    finalAdmission: { ordinal: 9, activation: 8, valueKey }
  }
}

const checkpoints = [checkpoint('venue-one', 'mock-one-block-10', 10),
  checkpoint('venue-two', 'mock-two-block-27', 27)]

function archive() {
  return {
    values: new Map([[valueKey, valueBytes]]),
    declarations: new Map([[A, policyA], [B, policyB], [other, differentB]])
  }
}

function retainedValue(citedKey, saved) {
  const bytes = saved?.values.get(citedKey)
  if (bytes === undefined) return { result: 'UNKNOWN' }
  if (digest(bytes) !== citedKey) return { result: 'MISMATCH' }
  return { result: 'FOUND', key: citedKey, bytes }
}

function supportedPolicy(pin, saved, requestedLaw) {
  const declaration = saved?.declarations.get(pin)
  if (declaration === undefined) return { result: 'UNKNOWN', policy: pin }
  if (policyKey(declaration) !== pin) return { result: 'MISMATCH', policy: pin }
  if (declaration.law !== requestedLaw) return { result: 'DIFFERENT', policy: pin }
  return { result: acceptedPolicies.has(pin) ? 'SUPPORTED' : 'UNKNOWN', policy: pin }
}

function individualAdmission(basis, saved, requestedLaw) {
  const admission = basis.finalAdmission
  const era = basis.eras.findLast(item => item.activation <= admission.ordinal)
  assert(era && era.activation === admission.activation && admission.ordinal <= basis.height)
  return {
    ...supportedPolicy(era.policy, saved, requestedLaw),
    source: basis.source,
    blockHash: basis.blockHash,
    admission: admission.ordinal,
    activation: era.activation,
    valueKey: admission.valueKey
  }
}

function continuity(basis, saved, requestedLaw) {
  assert(basis.eras.length && basis.eras[0].activation === 0)
  for (let i = 1; i < basis.eras.length; i++) {
    assert(basis.eras[i - 1].activation < basis.eras[i].activation)
  }
  assert(basis.eras.at(-1).activation <= basis.height)
  const eras = basis.eras.map(era => ({
    activation: era.activation,
    ...supportedPolicy(era.policy, saved, requestedLaw)
  }))
  const result = eras.some(era => era.result === 'DIFFERENT')
    ? 'DIFFERENT' : eras.every(era => era.result === 'SUPPORTED') ? 'SUPPORTED' : 'UNKNOWN'
  return { result, source: basis.source, blockHash: basis.blockHash, eras }
}

function readSources(bases, archives, requestedLaw) {
  const rows = bases.map(basis => {
    const saved = archives.get(basis.source)
    return {
      source: basis.source,
      value: retainedValue(basis.finalAdmission.valueKey, saved),
      admission: individualAdmission(basis, saved, requestedLaw),
      continuity: continuity(basis, saved, requestedLaw)
    }
  })
  const coverage = rows.every(row => row.value.result === 'FOUND'
    && ['SUPPORTED', 'DIFFERENT'].includes(row.admission.result)
    && row.continuity.eras.every(era => ['SUPPORTED', 'DIFFERENT'].includes(era.result)))
    ? 'COMPLETE' : 'UNKNOWN'
  return { rows, coverage }
}

const retained = new Map(checkpoints.map(basis => [basis.source, archive()]))
const complete = readSources(checkpoints, retained, law)
assert.equal(complete.coverage, 'COMPLETE')
assert(complete.rows.every(row => row.value.result === 'FOUND'
  && row.admission.result === 'SUPPORTED' && row.continuity.result === 'SUPPORTED'))
assert.equal(complete.rows[0].value.key, complete.rows[1].value.key)
assert.notEqual(complete.rows[0].admission.blockHash, complete.rows[1].admission.blockHash)
assert.deepEqual(complete.rows[0].continuity.eras.map(era => era.policy), [A, B, A])

// Remove the middle declaration while retaining all activation pins and the
// final admission. Exact bytes and the final era remain independently usable.
const missingMiddle = copy(retained)
missingMiddle.get('venue-one').declarations.delete(B)
const partial = readSources(checkpoints, missingMiddle, law)
assert.deepEqual(partial.rows[0].value, complete.rows[0].value)
assert.deepEqual(partial.rows[0].admission, complete.rows[0].admission)
assert.equal(partial.rows[0].continuity.result, 'UNKNOWN')
assert.equal(partial.rows[0].continuity.eras[1].activation, 4)
assert.equal(partial.rows[0].continuity.eras[1].policy, B)
assert.equal(partial.rows[1].continuity.result, 'SUPPORTED')
assert.equal(partial.coverage, 'UNKNOWN')

const differentHistory = copy(checkpoints)
differentHistory[0] = checkpoint('venue-one', 'mock-one-other-block-10', 10, other)
const different = readSources(differentHistory, retained, law)
assert.equal(different.rows[0].value.result, 'FOUND')
assert.equal(different.rows[0].admission.result, 'SUPPORTED')
assert.equal(different.rows[0].continuity.result, 'DIFFERENT')
assert.equal(different.coverage, 'COMPLETE')

// A mistaken copy cannot establish a different policy for the cited activation.
const mismatched = copy(retained)
mismatched.get('venue-one').declarations.set(B, differentB)
const incorrectCopy = readSources(checkpoints, mismatched, law)
assert.equal(incorrectCopy.rows[0].continuity.eras[1].result, 'MISMATCH')
assert.equal(incorrectCopy.rows[0].continuity.result, 'UNKNOWN')
assert.equal(incorrectCopy.coverage, 'UNKNOWN')

const oneSourceLost = new Map([['venue-one', archive()]])
const sourceGap = readSources(checkpoints, oneSourceLost, law)
assert.deepEqual(sourceGap.rows[0], complete.rows[0])
assert.equal(sourceGap.rows[1].value.result, 'UNKNOWN')
assert.equal(sourceGap.rows[1].admission.result, 'UNKNOWN')
assert.equal(sourceGap.rows[1].continuity.result, 'UNKNOWN')
assert.equal(sourceGap.coverage, 'UNKNOWN')

console.log('Retention passed: two venues share exact value bytes and retain distinct checkpoints.')
console.log('A -> B -> A passed for supported B. Missing B leaves value and final admission available, continuity UNKNOWN.')
console.log('A different B gives a complete DIFFERENT answer. Losing one source preserves the other and leaves coverage UNKNOWN.')
console.log('Trust inputs are the cited value key, complete source checkpoints, exact policy declarations and accepted policy set.')
