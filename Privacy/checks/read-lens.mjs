// Run inside the extracted SDK package. Only recorded fixture data may answer a request.
import assert from 'node:assert/strict';
import {createEfs} from './dist/index.js';
import {openFile,openObject} from './dist/files/index.js';
import {replayFetch} from './dist/testing/index.js';
import t from './fixtures/rpc/open-inline.json' with {type:'json'};
import deployment from './fixtures/rpc/deployment.json' with {type:'json'};
import {decodeFunctionData} from "viem";
import {lensReaderAbi} from "./dist/generated/abis.js";

const endpoints = ['https://one.invalid', 'https://two.invalid'];
const three = ['11','22','33'].map(x => '0x' + '0'.repeat(24) + x.repeat(20));

async function read(principals, revision) {
  const replay = replayFetch(t);
  const requests = [];
  const efs = createEfs({
    rpcs: endpoints,
    deployment: principals ? {...deployment, defaultLensPrincipals: principals} : deployment,
    fetch: async (url, init) => {
      for (const request of [JSON.parse(init.body)].flat()) requests.push({url, ...request});
      return replay(url, init);
    },
  });
  const answer = revision
    ? await openFile(efs, {kind:'revision', recordId:revision, file:t.ids.file})
    : await openObject(efs, t.ids.file);
  const lenses = requests.filter(x => x.params?.[0]?.to === efs.deployment.readers.lens).map(x => {
    const {args} = decodeFunctionData({abi:lensReaderAbi, data:x.params[0].data});
    return {url:x.url, principals:args[0], subject:args[1].subject};
  });
  return {answer, requests, lenses};
}
const ordinary = await read();
assert.equal(ordinary.answer.open.status, 'PRESENT');
assert.equal(ordinary.lenses.length, 1);
assert.equal(ordinary.lenses[0].principals.length, 1);
assert.equal(ordinary.lenses[0].subject, t.ids.file);
const revision = ordinary.answer.open.file.revision;
assert.ok(revision);
for (const principals of [three, three.toReversed()]) {
  // The fixture has no recorded answer for the new lists. Observe requests only.
  const {answer, lenses} = await read(principals);
  assert.equal(answer.open.status, 'UNKNOWN');
  assert.equal(answer.open.reason.code, 'RPC_ERROR');
  assert.deepEqual(lenses, endpoints.map(url => ({url, principals, subject:t.ids.file})));
}
const exact = await read(three, revision);
assert.equal(exact.answer.status, 'PRESENT');
assert.equal(exact.lenses.length, 0);
assert.ok(exact.requests.length > 0);
const sent = JSON.stringify(exact.requests).toLowerCase();
for (const id of three) assert.ok(!sent.includes(id.slice(2)));
assert.ok(sent.includes(revision.slice(2)));
console.log('PASS · two ordered lists at both mock endpoints on retry, no Lens call for exact revision');
