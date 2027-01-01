"""Build test fixtures from a local Git object in a NEW directory. No fetch, wallet or external RPC."""
import json
import os
from pathlib import Path
import shutil
import signal
import subprocess
import sys

here = Path(__file__).resolve().parent
old = here.parent / '2026-12-31-note-evolution'
pin = '92adebedc2770de2a139729f6638e8613ffd3014'
repo, work = (Path(a).resolve() for a in sys.argv[1:])
work.mkdir(mode=0o700)
scratch = work / 'scratch'
scratch.mkdir()

def run(*cmd, env=None, log=None, limit=290):
    print(*cmd, flush=True)
    with (scratch / log if log else Path(os.devnull)).open('wb') as stream:
        process = subprocess.Popen(cmd, cwd=work, env=env, stdout=stream if log else None,
                                   stderr=subprocess.STDOUT if log else None, start_new_session=True)
        try:
            code = process.wait(timeout=limit)
        except BaseException:
            if process.poll() is None:
                os.killpg(process.pid, signal.SIGKILL)
                process.wait()
            raise
        if code:
            raise RuntimeError((cmd, code, log))

run('git','-C',str(repo),'archive','--format=tar','-o',str(scratch/'source.tar'),pin)
run('tar','-xf',str(scratch/'source.tar'))
for dep in ['forge-std-1.17.0','@openzeppelin-contracts-5.6.1','@openzeppelin-contracts-upgradeable-5.6.1']:
    shutil.copytree(repo/'dependencies'/dep, work/'dependencies'/dep)
tests = work / 'test/consumer'
for source in [old/'NoteTrial.t.sol',old/'NativeTrial.t.sol',*here.glob('*.sol')]:
    shutil.copyfile(source,tests/source.name)
def change(path,a,b):
    text=path.read_text()
    assert text.count(a)==1
    path.write_text(text.replace(a,b))

# Put setup and the dump in one call so the dump includes all earlier fixture state.
change(tests/'Reviews.t.sol','function setUp() public override','function setUp() public virtual override')
change(work/'foundry.toml','fs_permissions = [','fs_permissions = [\n    { access = "read-write", path = "./scratch" },')
run('node',str(old/'writer.mjs'),'--check')
run('node',str(old/'writer.mjs'),log='vector.json')
shutil.copyfile(scratch/'vector.json',work/'test/vectors/archive-note-lab.json')
run('node',str(here/'references.mjs'))
base = ['forge','test','--offline','--threads','2','--isolate','-vv']
export = ['--match-path','test/consumer/Costs.t.sol','--match-test','^test_cost_export']
for profile in ['default','shanghai']:
    env = dict(os.environ,FOUNDRY_PROFILE=profile)
    run(*base,'--match-path','test/consumer/*.t.sol','--match-test',
        '^test_(surrender|diff|discovery|occurrence)_',env=env,log=profile+'.log')
    log=(scratch/(profile+'.log')).read_text()
    assert log.count('[PASS] test_')==11 and '[FAIL' not in log
    run(*base,*export,env=env,log='export-'+profile+'.log')
    assert (scratch/('export-'+profile+'.log')).read_text().count('[PASS] test_cost_export(')==1
    (scratch/profile).mkdir()
    for f in ['state.json','cases.txt']:
        shutil.copyfile(scratch/f, scratch/profile/f)
    assert len(json.loads((scratch/profile/'state.json').read_text()))>40
    assert sum(x.startswith('TX ') for x in (scratch/profile/'cases.txt').read_text().splitlines())==31
    print(profile,'11 checks + export passed',flush=True)

# Use the Prague compiler target AND ordinary compiler settings. Select the alternate
# schedule and matching fixture floor configuration independently. Keep caches apart.
env=dict(os.environ,FOUNDRY_PROFILE='amsterdam',FOUNDRY_EXPERIMENTAL='false')
alt=base+['--out','out/regular','--cache-path','scratch/regular-cache','--evm-version','prague','--hardfork','amsterdam']
run(*alt,'--match-path','test/integration/FloorPrices.t.sol','--match-test',
    '^test_(measured_prices|harness_floor)',env=env,log='slot.log')
assert (scratch/'slot.log').read_text().count('[PASS] test_')==2
(scratch/'amsterdam').mkdir()
for i in range(1,6):
    run(*alt,*export,env=env,log=f'frame-{i}.log')
    assert (scratch/f'frame-{i}.log').read_text().count('[PASS] test_cost_export(')==1
    shutil.copyfile(scratch/'cases.txt',scratch/'amsterdam'/f'cases-{i}.txt')
run(sys.executable,'-I','-B',str(here/'frames.py'))
print('Local checks passed. The two Anvil comparisons are separate. See README.md.')
