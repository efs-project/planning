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
assert __debug__, 'run with assertions enabled'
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

run('git', '-C', str(repo), 'archive', '--format=tar', '-o', str(scratch/'source.tar'), pin)
run('tar', '-xf', str(scratch/'source.tar'))
for dep in ['forge-std-1.17.0','@openzeppelin-contracts-5.6.1','@openzeppelin-contracts-upgradeable-5.6.1']:
    shutil.copytree(repo/'dependencies'/dep, work/'dependencies'/dep)
tests = work / 'test/consumer'
for source in [old/'NoteTrial.t.sol', here.parent/'2026-12-31-type-integration/DiscoveryTrial.t.sol',
               here/'Discovery.t.sol', here/'Graph.t.sol', here/'Bill.t.sol', here/'Relation.sol']:
    shutil.copyfile(source,tests/source.name)
def change(path,a,b):
    text=path.read_text()
    assert text.count(a)==1
    path.write_text(text.replace(a,b))

# Put setup and the dump in one call so the dump includes all earlier fixture state.
change(tests/'Reviews.t.sol','function setUp() public override','function setUp() public virtual override')
change(work/'foundry.toml','fs_permissions = [','fs_permissions = [\n    { access = "read-write", path = "./scratch" },')
# All probes run offline on snapshots within the disposable workspace.
base = ['forge', 'test', '--offline', '--threads', '2', '--isolate', '-vv',
        '--match-path', 'test/consumer/*.t.sol', '--match-test', '^test_(family|graph|bill)_']
for fork, profile in [('prague', 'default'), ('shanghai', 'shanghai')]:
    for mode in ['on', 'off']:
        env = dict(os.environ, FOUNDRY_PROFILE=profile,
                   EFS_QUOTE_RELATION='true' if mode == 'on' else 'false')
        name = f'{fork}-{mode}'
        command = base if mode == 'on' else [*base[:-1], '^test_bill_']
        run(*command, env=env, log=name+'.log')
        output = (scratch / (name+'.log')).read_text()
        assert output.count('[PASS] test_bill_export(') == 1
        if mode == 'on':
            assert output.count('[PASS] test_family_') == 5
            assert output.count('[PASS] test_graph_') == 2
        dest = scratch/name
        dest.mkdir()
        if mode == 'on':
            shutil.copyfile(scratch/'inventory.txt', dest/'inventory.txt')
            run('node', str(here/'scan.mjs'), '--ledger', str(dest/'inventory.txt'))
        for file in ['state.json', 'cases.txt']:
            shutil.copyfile(scratch/file, dest/file)
        assert len(json.loads((dest/'state.json').read_text())) > 40
        assert sum(line.startswith('TX ') for line in (dest/'cases.txt').read_text().splitlines()) == 4
        print(name, 'passed', flush=True)
