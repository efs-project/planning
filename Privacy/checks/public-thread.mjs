// Run from the vault with Node 24 and the pinned SDK pull request in the sibling clone.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { stripTypeScriptTypes } from 'node:module';

const revision = 'd0cbe37b8b11abae9a3aba7873c7d9884693d5f2';
function source(file) {
  const path = revision + ':packages/sdk/src/' + file;
  return stripTypeScriptTypes(execFileSync('git', ['-C', '../sdk-v2', 'show', path], {encoding: 'utf8'}));
}
const asModule = code => 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
const code = source('tags/thread.ts').replace('../core/errors.js', asModule(source('core/errors.ts')));
const { fileThread, fileOfThread } = await import(asModule(code));
const photo = '0x' + 'a1'.repeat(32);
const other = '0x' + 'a2'.repeat(32);
// Two entry points to a single subject. Only the subject crosses the helper boundary.
const menus = [{ via: 'Family', file: photo }, { via: 'Club', file: photo.toUpperCase() }];
const [one, two] = menus.map(({file}) => fileThread(file));
assert.deepEqual(one, ['talk', photo]);
assert.deepEqual(two, one);
assert.equal(fileOfThread(two), photo);
assert.notDeepEqual(fileThread(other), one);
assert.equal(fileOfThread(['elsewhere', photo]), undefined);
console.log('PASS · one public topic per subject in these examples, independent of the entry point');
