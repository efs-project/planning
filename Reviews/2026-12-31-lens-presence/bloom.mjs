// Synthetic, single snapshot, one ledger, one purpose (TAG), one position per topic.
// Local acceleration only. All nonzero statements, including masks and releases,
// go into "ever". A Bloom result is never an instruction to display a row.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const tags = 4096;
const lens = Array.from({ length: 64 }, (_, i) => i);
const bit = i => 1n << BigInt(i);
const scope = t => 'fixture:tag:' + t;
const hashes = Array.from({ length: tags }, (_, t) => {
  const buf = createHash('sha256').update(scope(t)).digest();
  return [0, 4, 8, 12].map(offset => buf.readUInt32LE(offset));
});
const SHOW = 1, MASK = 2, RELEASE = 3, UNKNOWN = 4;

// One bit per author in the exact map. One Bloom filter per author.
function fixture(perTopic, size) {
  const truth = Array.from({ length: tags }, () => new Uint8Array(lens.length));
  const exact = new BigUint64Array(tags);
  const filters = lens.map(() => new Uint8Array(size / 8));
  const insert = (person, t, value) => {
    truth[t][person] = value;
    exact[t] |= bit(person);
    for (const h of hashes[t]) {
      const pos = h % size;
      filters[person][pos >>> 3] |= 1 << (pos & 7);
    }
  };
  for (let t = 0; t < tags; ++t) {
    for (let j = 0; j < perTopic; ++j) {
      // A full cycle of distinct authors per topic. Equal totals per author.
      const person = (t * 17 + j * 13) % 64;
      insert(person, t, [SHOW, MASK, RELEASE][(t + j) % 3]);
    }
  }
  function possible(person, t) {
    return hashes[t].every(h => {
      const pos = h % size;
      return filters[person][pos >>> 3] & (1 << (pos & 7));
    });
  }
  return {truth, exact, filters, possible};
}

function resolve(row, order, include) {
  for (const i of order) {
    if (!include(i)) continue;
    if (row[i] === UNKNOWN) return 'unresolved';
    if (row[i] === SHOW || row[i] === MASK) return row[i] + '/' + i;
  }
  return 'absent';
}

function check(perTopic, size) {
  const {truth, exact, filters, possible} = fixture(perTopic, size);
  let statements = 0, extra = 0;
  for (let t = 0; t < tags; ++t) {
    const row = truth[t];
    const hit = i => possible(i, t);
    const present = i => Boolean(exact[t] & bit(i));
    for (const i of lens) {
      assert.equal(present(i), row[i] !== 0);
      if (present(i)) {
        ++statements;
        assert(hit(i));
      } else if (hit(i)) ++extra;
    }
    for (const order of [lens, [...lens].reverse()]) {
      const baseline = resolve(row, order, () => true);
      assert.equal(resolve(row, order, present), baseline);
      assert.equal(resolve(row, order, hit), baseline);
    }
  }
  assert.equal(statements, tags * perTopic);
  return {perTopic, statements, exactBytes:exact.byteLength,
    bloomBytes:filters.length * filters[0].byteLength, extraPossiblePairs:extra};
}

for (const perTopic of [1,8,32]) {
  for (const bits of [512,4096]) console.log(JSON.stringify(check(perTopic, bits)));
}

// A correct negative is conditional on verified complete construction for this
// exact question. "verified" here is a test input. A sender cannot assert it.
const current = [MASK, SHOW];
const earlier = [0, SHOW];
const lens2 = [0, 1];
const full = () => true;
const omitFirst = i => i === 1;
function guarded(row, snapshotMatches, verified, candidate) {
  return resolve(row,lens2, snapshotMatches && verified ? candidate : full);
}
assert.equal(resolve(earlier,lens2,omitFirst),'1/1');
assert.equal(resolve(current,lens2,omitFirst),'1/1'); // incorrect after the mask
assert.equal(guarded(current,false,true,omitFirst),'2/0');
assert.equal(guarded(current,true,false,omitFirst),'2/0');
assert.equal(guarded([UNKNOWN,SHOW],true,false,omitFirst),'unresolved');
assert.equal(guarded([RELEASE,SHOW],true,true,full),'1/1');
console.log('PASS: stale summary, same-label incomplete summary, missing source, release');

// Saved groups of eight within this particular dictionary. Compute all 32,768
// Lens/topic decisions against full reads, including exact hides and releases.
for (const perTopic of [1,8,32]) {
  const {truth, exact} = fixture(perTopic, 512);
  let skipped = 0, checked = 0;
  for (let start = 0; start < 64; start += 8) {
    const group = lens.slice(start,start + 8);
    const members = group.reduce((a,i) => a | bit(i), 0n);
    for (let t = 0; t < tags; ++t) {
      const overlap = exact[t] & members;
      const actual = resolve(truth[t],group,full);
      const reduced = overlap === 0n ? 'absent'
        : resolve(truth[t],group,i => Boolean(overlap & bit(i)));
      assert.equal(reduced,actual);
      ++checked;
      if (overlap === 0n) {
        assert(group.every(i => truth[t][i] === 0));
        ++skipped;
      }
    }
  }
  assert.equal(checked,32768);
  console.log(JSON.stringify({perTopic,checked,skipped}));
}
