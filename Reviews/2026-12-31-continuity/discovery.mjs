// Local control. The caller supplies a trusted list at J and an independently
// verified inventory entry. A row names a descriptor, not a person or a copy.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

export function checkDiscovery({ digest, length, rows, files }) {
  const required = ['content', 'external'];
  const J = { cut: 'J', recipes: required, count: 33 };
  assert.equal(rows.length, J.count);
  assert.match(digest, /^[0-9a-f]{64}$/);
  assert.ok(Number.isSafeInteger(length) && length > 0);

  // Model raw ranks before ranking, deduplication or retrieval policy.
  function inspect(head, seen, copies = files) {
    const ranks = new Set();
    const wrong = [];
    let hit, bytes;
    for (const { ordinal, kind, locator, digest: d, length: n } of seen) {
      assert.ok(Number.isInteger(ordinal) && ordinal >= 1 && ordinal <= head.count);
      assert.ok(!ranks.has(ordinal) && head.recipes.includes(kind));
      ranks.add(ordinal);
      assert.equal(d, digest);
      if (n !== length || !Object.hasOwn(copies, locator)) continue;
      const hex = copies[locator];
      const body = Buffer.from(hex, 'hex');
      if (body.length !== length || body.toString('hex') !== hex.toLowerCase() ||
          createHash('sha256').update(body).digest('hex') !== digest) {
        wrong.push(ordinal);
        continue;
      }
      hit ??= ordinal;
      bytes ??= body;
    }
    const complete = ranks.size === head.count && required.every(k => head.recipes.includes(k));
    const status = hit ? 'VERIFIED' : !complete ? 'UNKNOWN' : head.count ? 'UNAVAILABLE' : 'ABSENT';
    return { complete, status, hit, bytes, wrong };
  }

  // An in-memory continuation over this one fixed source, list and digest.
  // Preserve the actual prefix. A count alone cannot authorize a resume.
  function page(head, limit, prior = { cut: head.cut, seen: [] }) {
    assert.equal(prior.cut, head.cut, 'changed cut');
    const offset = prior.seen.length;
    const chunk = rows.slice(offset, offset + limit);
    chunk.forEach((row, i) => assert.equal(row.ordinal, offset + i + 1));
    const seen = prior.seen.concat(chunk);
    return { cut: head.cut, seen, ...inspect(head, seen) };
  }

  const ends = inspect(J, rows.slice(0, 16).concat(rows.slice(-16)));
  assert.equal(ends.status, 'UNKNOWN');
  assert.deepEqual(ends.wrong, [2]);
  assert.equal(inspect({ ...J, count: 0 }, []).status, 'ABSENT');
  assert.equal(inspect(J, rows, {}).status, 'UNAVAILABLE');

  // A fully scanned smaller list under the same algorithm can omit a Type.
  const narrow = rows.filter(r => r.kind === 'content')
    .map((r, i) => ({ ...r, ordinal: i + 1 }));
  assert.equal(narrow.length, 32);
  assert.equal(inspect({ ...J, recipes: ['content'], count: 32 }, narrow).status, 'UNKNOWN');

  const prefix = page(J, 16);
  assert.equal(prefix.status, 'UNKNOWN');
  const J2 = { ...J, cut: 'J2' }; // unchanged list, different checkpoint
  assert.throws(() => page(J2, 1, prefix), /changed cut/);
  assert.equal(page(J2, J2.count).complete, true);
  const found = page(J, 1, prefix);
  assert.equal(found.hit, 17, 'missing verified descriptor 17');
  assert.equal(found.complete, false);
  const all = page(J, 16, found);
  assert.ok(all.complete && all.status === 'VERIFIED');
  assert.deepEqual(all.bytes, found.bytes);
  return all.bytes;
}
