// Offline fixture for the three pinned guides in guide-recovery.md. Node 18+.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';
import { posix } from 'node:path';

const repo = process.argv[2];
if (!repo) throw new Error('Usage: node check-guide.mjs PATH_TO_SDK_V2');
const pinned = '34dbaaa529d158fd38f8fe8340228375638b1723';
const earlier = '9a44046fe04f5876543c0ce84a43256657204333';
const guides = ['README.md', 'packages/sdk/README.md', 'examples/getting-started/README.md'];
const read = (name, rev = pinned) => execFileSync('git', ['-C', repo, 'show', rev + ':' + name],
  { env: { ...process.env, GIT_NO_LAZY_FETCH: '1' } });
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

// This fixture has only simple inline, relative links. Count occurrences, not just files.
const links = guides.flatMap(from => {
  const matches = read(from).toString('utf8').matchAll(/\]\(([^)]+)\)/g);
  return Array.from(matches, ([, href]) => {
    const name = posix.join(posix.dirname(from), href);
    assert(!posix.isAbsolute(href) && !name.startsWith('../') && !/[:#?]/.test(href));
    return { from, name };
  });
});
const targets = [...new Set(links.map(link => link.name))];
assert.deepEqual([links.length, targets.length], [16, 13]);
const reference = new Map(targets.map(name => [name, digest(read(name))]));
const packet = new Map(guides.map(name => [name, read(name)]));
const warnings = 'LIMITATIONS.md';

function inspect(label, counts) {
  const present = links.filter(({ name }) => packet.has(name));
  const stale = present.filter(({ name }) => digest(packet.get(name)) !== reference.get(name));
  const matching = present.length - stale.length;
  assert.deepEqual([present.length, matching], counts);
  console.log(label + ': ' + present.length + '/16 present; ' + matching + '/16 match');
  for (const { from, name } of stale) console.log('  mismatch: ' + from + ' -> ' + name);
}

inspect('Three guides', [3, 3]);
for (const name of targets) packet.set(name, read(name));
assert.equal(packet.size, 14);
inspect('Add eleven direct dependencies', [16, 16]);
const old = read(warnings, earlier);
assert(old.toString().includes('only the planning-time base check guards them'));
assert(packet.get(warnings).toString().includes('guarded, the chain checks the base'));
console.log('Expected ' + warnings + ': ' + reference.get(warnings));
console.log('Earlier  ' + warnings + ': ' + digest(old));
packet.set(warnings, old);
inspect('Substitute earlier guidance', [16, 14]);
packet.set(warnings, read(warnings));
inspect('Restore pinned guidance', [16, 16]);
