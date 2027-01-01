// Summarize successful ScopeTest runs from verbose Forge text output.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const [prague, shanghai] = process.argv.slice(2);
const cases = ['01_01_64', '08_01_64', '64_01_01', '64_01_64', '64_08_64',
  '64_64_64', '64_64_64_63Released', '64_64_64_shared', '64_64_32_second', '64_64_32_sharedSecond',
  '64_64_32_fourSecond', '64_64_32_fiveSecond'];
console.log('evm,case,reader,n,min,median,max');
for (const [target,file] of [['prague',prague],['shanghai',shanghai]]) {
  const log = readFileSync(file, 'utf8').replace(/\u001b\[[0-9;]*m/g,'');
  assert.match(log,/27 passed; 0 failed; 0 skipped/);
  const tests = log.split('[PASS] test_').slice(1);
  assert.equal(tests.length,27);
  for(const name of cases) {
    const result = tests.filter(t=>t.startsWith('Marks_'+name+'()'));
    assert.equal(result.length,1,name);
    const pairs = [...result[0].matchAll(/^\s*(original|trial|position|walk|exact|memo): (\d+)\s*$/gm)];
    assert.equal(pairs.length,72);
    assert.equal(pairs.map(x => x[1][0]).join(''),['otpwem','tpwemo','pwemot','wemotp','emotpw','motpwe',
      'omewpt','tomewp','ptomew','wptome','ewptom','mewpto'].join(''));
    for (const reader of ['original','trial','position','walk','exact','memo']) {
      const gas = pairs.filter(x=>x[1]===reader).map(x=>Number(x[2])).sort((a,b)=>a-b);
      assert.equal(gas.length,12);
      assert(gas[0]>0);
      console.log([target,name,reader,12,gas[0],(gas[5]+gas[6])/2,gas[11]].join(','));
    }
  }
}
