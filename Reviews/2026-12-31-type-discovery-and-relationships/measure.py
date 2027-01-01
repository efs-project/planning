"""Price matched fresh local Anvil transactions from replay.py. No external RPC."""
from collections import defaultdict
from contextlib import contextmanager
import csv
import json
import os
from pathlib import Path
import signal
import socket
import statistics
import subprocess
import sys
import tempfile
import time

fork = sys.argv[1]
assert fork in ('prague', 'shanghai') and __debug__
root = Path('scratch')


class Fixture:
    def __init__(self, mode):
        self.mode = mode
        self.folder = root / f'{fork}-{mode}'
        self.cases = {}
        self.probes = defaultdict(list)
        for line in (self.folder / 'cases.txt').read_text().splitlines():
            tag, label, *args = line.split()
            if tag == 'META':
                assert label == '31337'
                self.writer, self.hook, *_ = [address.lower() for address in args]
            elif tag == 'TX':
                to, data, status = args
                assert status == '1' and label not in self.cases
                self.cases[label] = dict(to=to, data=data, value='0x0', **{'from': self.writer})
            else:
                assert tag == 'OBS'
                self.probes[label].append(args)
        assert set(self.cases) == {'replace', 'twice', 'four', 'unrelated'}

    def rpc(self, method, *params):
        call = dict(jsonrpc='2.0', id=1, method=method, params=params)
        with socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as client:
            client.settimeout(6)
            client.connect(str(self.ipc))
            client.sendall(json.dumps(call).encode() + b'\n')
            data = b''
            while len(data) < 4000000:
                part = client.recv(65536)
                if not part:
                    break
                data += part
                try:
                    result = json.loads(data)
                except json.JSONDecodeError:
                    continue
                if 'error' in result:
                    raise ValueError(method, str(result['error'])[:300])
                return result['result']
            raise RuntimeError('truncated reply')

    @contextmanager
    def local(self):
        with tempfile.TemporaryDirectory(dir='/tmp') as tmp:
            self.ipc = Path(tmp) / 'local.ipc'
            genesis = Path(tmp) / 'genesis.json'
            alloc = json.loads((self.folder / 'state.json').read_text())
            genesis.write_text(json.dumps(dict(config={'chainId': 31337},
                                               gasLimit=hex(30000000), alloc=alloc)))
            args = ['anvil', '--silent', '--host', '127.0.0.1', '--port', '0',
                    '--ipc', str(self.ipc), '--accounts', '1', '--chain-id', '31337',
                    '--gas-limit', '30000000', '--init', str(genesis), '--hardfork', fork]
            node = subprocess.Popen(args, start_new_session=True, stdout=subprocess.DEVNULL)
            try:
                for _ in range(100):
                    if node.poll() is not None:
                        raise RuntimeError('Anvil exited')
                    if self.ipc.exists():
                        break
                    time.sleep(0.05)
                assert self.writer == self.rpc('eth_accounts')[0].lower()
                assert int(self.rpc('eth_chainId'), 16) == 31337
                yield self
            finally:
                if node.poll() is None:
                    os.killpg(node.pid, signal.SIGTERM)
                    try:
                        node.wait(timeout=3)
                    except subprocess.TimeoutExpired:
                        os.killpg(node.pid, signal.SIGKILL)
                        node.wait()

    def trace_hook(self, txid):
        calls = [self.rpc('debug_traceTransaction', txid, {'tracer': 'callTracer'})]
        gas = []
        while calls:
            call = calls.pop()
            if call.get('to', '').lower() == self.hook:
                assert 'error' not in call
                gas.append(int(call['gasUsed'], 16))
            calls.extend(call.get('calls', []))
        assert len(gas) == int(self.mode == 'on') and all(value > 0 for value in gas)
        return sum(gas)

    def sample(self, label, diagnose):
        assert int(self.rpc('eth_blockNumber'), 16) == 0
        snap = self.rpc('evm_snapshot')
        msg = self.cases[label]
        estimate = int(self.rpc('eth_estimateGas', msg, 'latest'), 16)
        assert 0 < estimate <= 16777216
        txid = self.rpc('eth_sendTransaction', dict(msg, gas=hex(estimate)))
        for _ in range(100):
            rec = self.rpc('eth_getTransactionReceipt', txid)
            if rec:
                break
            time.sleep(0.005)
        assert rec and int(rec['status'], 16) == 1
        assert rec['from'].lower() == self.writer and rec['to'].lower() == msg['to'].lower()
        assert self.rpc('eth_getTransactionByHash', txid)['input'] == msg['data']
        assert len(self.probes[label]) >= 5
        for to, data, expected in self.probes[label]:
            actual = self.rpc('eth_call', {'to': to, 'data': data}, 'latest')
            assert actual == expected, (self.mode, label, data[:10])
        hook = self.trace_hook(txid) if diagnose else None
        assert self.rpc('evm_revert', snap)
        return int(rec['gasUsed'], 16), estimate, hook


def compare(off, on):
    assert off.cases == on.cases
    names = list(off.cases)
    samples = defaultdict(list)
    traces = {}
    for step in range(6):
        for name in (names if step % 2 == 0 else names[::-1]):
            for fx in ([off, on] if step % 2 == 0 else [on, off]):
                used, estimate, hook = fx.sample(name, step == 0)
                key = (name, fx.mode)
                if step == 0:
                    traces[key] = hook
                else:
                    samples[key].append((used, estimate))
    with (root / f'{fork}.csv').open('w', newline='') as stream:
        rows = csv.writer(stream, lineterminator='\n')
        rows.writerow(['fork', 'case', 'relation', 'status', 'bytes', 'n', 'min', 'median',
                       'max', 'estimate', 'diagnosticHookGas', 'postChecks'])
        for name in names:
            for fx in [off, on]:
                key = (name, fx.mode)
                gas, estimates = zip(*samples[key])
                assert len(gas) == 5 and len(set(estimates)) == 1
                row = [fork, name, fx.mode, 1, (len(fx.cases[name]['data'])-2)//2, len(gas),
                       min(gas), statistics.median(gas), max(gas), estimates[0], traces[key],
                       len(fx.probes[name])]
                print(*row, flush=True)
                rows.writerow(row)


def timeout(*_):
    raise TimeoutError()


signal.signal(signal.SIGALRM, timeout)
signal.alarm(90)
with Fixture('off').local() as off, Fixture('on').local() as on:
    compare(off, on)
signal.alarm(0)
