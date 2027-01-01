"""Replay a synthetic offline fixture only. Run inside a disposable contracts checkout."""
import csv
import json
import os
import signal
import socket
import statistics
import subprocess
import sys
import tempfile
import time
from collections import defaultdict
from pathlib import Path

fork = sys.argv[1]
assert fork in ('prague', 'shanghai')
profile = 'shanghai' if fork == 'shanghai' else 'default'
root = Path('scratch') / profile
alloc = json.loads((root / 'state.json').read_text())
tx = {}
probes = defaultdict(list)
budget = {}
errors = {}
for line in (root / 'cases.txt').read_text().splitlines():
    tag, name, *args = line.split()
    if tag == 'META':
        assert name == '31337'
        sender, law, fixed, eight = [x.lower() for x in args]
    elif tag == 'FRAME':
        continue
    elif tag == 'TX':
        tx[name] = args
    elif tag == 'BUD':
        budget[name] = args
    elif tag == 'ERR':
        errors[name] = args[0]
    else:
        assert tag in ('OBS', 'CODE')
        probes[name].append((tag, *args))

def rpc(method, *args):
    call = dict(jsonrpc='2.0', id=1, method=method, params=list(args))
    with socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as client:
        client.settimeout(6)
        client.connect(str(ipc))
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

def trace(txid):
    top = rpc('debug_traceTransaction', txid, {'tracer':'callTracer'})
    frames = []
    def walk(call):
        if call.get('to','').lower() in (law,fixed,eight):
            frames.append(int(call['gasUsed'],16))
        for inner in call.get('calls', []):
            walk(inner)
    walk(top)
    if txid:
        assert all(x>0 for x in frames)
    return frames

def send(name, diagnostic=False):
    to, data, expected = tx[name]
    wanted = int(expected)
    msg = {'from':sender, 'to':to, 'data':data, 'value':'0x0'}
    try:
        estimate = int(rpc('eth_estimateGas', msg, 'latest'),16)
    except ValueError as e:
        if wanted or 'revert' not in str(e).lower():
            raise
        estimate = 0
    assert bool(estimate) == bool(wanted)
    gas = estimate or 12000000
    assert gas <= 16777216
    txid = rpc('eth_sendTransaction', dict(msg,gas=hex(gas)))
    for attempt in range(100):
        receipt = rpc('eth_getTransactionReceipt', txid)
        if receipt:
            break
        time.sleep(0.005)
    assert receipt and int(receipt['status'],16)==wanted,(name,receipt and receipt['status'])
    assert receipt['from'].lower()==sender and receipt['to'].lower()==to.lower()
    used = int(receipt['gasUsed'],16)
    if not wanted:
        assert not receipt['logs'] and used < gas
        top = rpc('debug_traceTransaction',txid, {'tracer':'callTracer'})
        assert top.get('output')==errors[name],(name,top.get('output'),errors[name])
    assert probes[name]
    for tag,address,*p in probes[name]:
        if tag == 'CODE':
            val = rpc('eth_getCode', address, 'latest')
        else:
            val = rpc('eth_call', {'to':address,'data':p[0]}, 'latest')
        assert val==p[-1],(name,tag,p[0][:10],val[:120],p[-1][:120])
    frames = trace(txid) if diagnostic else []
    return (used,estimate,frames,len(probes[name]))

def bench():
    assert int(rpc('eth_chainId'),16)==31337 and sender==rpc('eth_accounts')[0].lower()
    assert int(rpc('eth_blockNumber'),16)==0
    batches = []
    for n in tx:
        if n in ('retain','register') or n.startswith(('replay-', 'serial')):
            continue
        follow = 'replay-' + n
        batches.append([n,follow] if follow in tx else [n])
    batches.extend([['serial'+str(i) for i in range(4)], ['retain','register']])
    assert sorted(n for batch in batches for n in batch)==sorted(tx)
    samples = defaultdict(list)
    detail = {}
    for step in range(6):
        for batch in (batches if step%2==0 else batches[::-1]):
            assert int(rpc('eth_blockNumber'),16)==0
            snap = rpc('evm_snapshot')
            for name in batch:
                print('profile',name,flush=True) if step==0 else None
                result = send(name, step==0)
                if step==0:
                    detail[name]=result
                else:
                    samples[name].append(result[:2])
            assert rpc('evm_revert',snap)
    with (root / (fork+'.csv')).open('w',newline='') as f:
        rows=csv.writer(f,lineterminator='\n')
        rows.writerow(['fork','name','status','bytes','zeros','n','min','median','max','estimate','ruleFrames','ruleGas','probes','indexFloor','reserve','fresh','rewrites'])
        for name,(to,data,status) in tx.items():
            gas,estimates=zip(*samples[name])
            used,est,frames,count=detail[name]
            assert len(gas)==5 and set(gas)=={used} and set(estimates)=={est}
            row=[fork,name,status,(len(data)-2)//2,bytes.fromhex(data[2:]).count(0),len(gas),min(gas),statistics.median(gas),max(gas),est or '',len(frames),sum(frames),count]
            print(*row[:4],used,est,sum(frames))
            rows.writerow(row+budget.get(name,['']*4))

def venue():
    # Two runs start from empty, unrelated local histories. Neither imports the other's state.
    assert int(rpc('eth_chainId'),16)==chain and int(rpc('eth_blockNumber'),16)==0
    account=rpc('eth_accounts')[0 if fork=='prague' else 1]
    def commit(message, expected=1):
        ident=rpc('eth_sendTransaction',dict(message,gas=hex(5000000)))
        for _ in range(100):
            rec=rpc('eth_getTransactionReceipt',ident)
            if rec:
                assert int(rec['status'],16)==expected and int(rec['gasUsed'],16)<5000000
                return rec
            time.sleep(.005)
        raise TimeoutError()
    path='out/NativeTrial.t.sol/Book.json' if fork=='prague' else 'out/shanghai/Independent.sol/Independent.json'
    source=json.loads(Path(path).read_text())
    addr=commit({'from':account,'data':source['bytecode']['object']})['contractAddress']
    assert rpc('eth_getCode',addr,'latest')==source['deployedBytecode']['object']
    cases=json.loads(Path('test/vectors/archive-note-lab.json').read_text())
    def word(i):
        return i.to_bytes(32,'big')
    def blob(x):
        return word(len(x))+x+bytes((-len(x))%32)
    def sendrow(i, ok=True):
        l=blob(bytes.fromhex(cases['laws'][i][2:]))
        b=blob(bytes.fromhex(cases['bodies'][i][2:]))
        data='0x38636e9a'+(word(64)+word(64+len(l))+l+b).hex()
        msg={'from':account,'to':addr,'data':data}
        key=cases['ids'][i]
        if ok:
            assert rpc('eth_call',msg,'latest')==key
        commit(msg, int(ok))
        lookup=('0x61da1439' if fork=='prague' else '0x5a946192')+key[2:]
        row=rpc('eth_call',{'to':addr,'data':lookup},'latest')
        assert row[:66]==(cases['types'][i] if ok else '0x'+'00'*32)
        if ok and fork=='prague':
            assert row[66:]==(word(64)+b).hex()
    if fork=='prague':
        order=list(range(11))
    else:
        sendrow(7,False)
        order=[1,6,7,0,2,3,4,5,8,9,10]
    assert sorted(order)==list(range(11)) and len(set(cases['types']))==7
    for i in order:
        sendrow(i)
        if i==1 and fork=='shanghai':
            sendrow(7,False)
    print(fork,chain,'7 Types, 11 direct Record lookups, input order',order,'missing closure refusals',0 if fork=='prague' else 2)

assert len(sys.argv)==2 or sys.argv[2:]==['venue']
portable=len(sys.argv)==3
chain=(710001 if fork=='prague' else 710002) if portable else 31337

def timeout(*_):
    raise TimeoutError()
signal.signal(signal.SIGALRM, timeout)
with tempfile.TemporaryDirectory(dir='/tmp') as where:
    folder = Path(where)
    ipc = folder/'a.ipc'
    genesis = folder/'genesis.json'
    genesis.write_text(json.dumps(dict(config={'chainId':chain},gasLimit=hex(30000000),alloc={} if portable else alloc)))
    args=['anvil','--silent','--host','127.0.0.1','--port','0','--ipc',str(ipc),
          '--accounts','2' if portable else '1','--chain-id',str(chain),'--gas-limit','30000000',
          '--init',str(genesis),'--hardfork',fork]
    process=subprocess.Popen(args,start_new_session=True,stdout=subprocess.DEVNULL)
    try:
        signal.alarm(90)
        for tick in range(100):
            if process.poll() is not None:
                raise RuntimeError('anvil exited')
            if ipc.exists():
                break
            time.sleep(0.05)
        venue() if portable else bench()
    finally:
        signal.alarm(0)
        if process.poll() is None:
            os.killpg(process.pid,signal.SIGTERM)
            try:
                process.wait(timeout=3)
            except subprocess.TimeoutExpired:
                os.killpg(process.pid,signal.SIGKILL)
                process.wait()
