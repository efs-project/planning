"""Summarize five isolated, deterministic Forge replays. No network or Anvil."""
from pathlib import Path
import csv
import json

s = Path('scratch')
src = [s/'amsterdam'/f'cases-{n}.txt' for n in range(1,6)]
assert all(f.read_bytes()==src[0].read_bytes() for f in src)
def read(path,tag):
    return {parts[1]:parts[2:] for line in path.read_text().splitlines()
            if (parts:=line.split()) and parts[0]==tag}
p = s/'default'/'cases.txt'
a = src[0]
assert read(p,'META') == read(a,'META')   # same rule instances
frames = read(a,'FRAME')
budgets = read(a,'BUD')
transactions = read(a,'TX')
assert len(frames)==31 and frames.keys()==transactions.keys()==read(p,'TX').keys()
assert int(frames['law64'][1])==17*97920
assert int(frames['badLast'][1])==0
assert budgets['eight'][2:] == ['28','6']
assert budgets['parent9'][2:] == ['4','6']
# In fresh replay.py builds require byte equality even for each compiled implementation.
for part in ('LedgerCore.sol/LedgerCore','LedgerIngress.sol/LedgerIngress',
             'RealmIndex.sol/RealmIndex','IndexReplayDecoder.sol/IndexReplayDecoder',
             'TypeRegistry.sol/TypeRegistry','NoteTrial.t.sol/MiniLaw',
             'Costs.t.sol/EightWords','Costs.t.sol/PlainText','Choice.sol/Choice'):
    def artifact(prefix):
        data=json.loads((Path(prefix)/(part+'.json')).read_text())
        assert data['metadata']['settings']['evmVersion']=='prague'
        return data['bytecode']['object'],data['deployedBytecode']['object']
    assert artifact('out')==artifact('out/regular'),part
with (s/'amsterdam.csv').open('w',newline='') as output:
    rows=csv.writer(output,lineterminator='\n')
    rows.writerow(['name','status','n','regular','state','sum','indexFloor','reserve','fresh','rewrites'])
    for name,(regular,state) in frames.items():
        rows.writerow([name,transactions[name][-1],5,regular,state,int(regular)+int(state)]
                      +budgets.get(name,['']*4))
print('Prague artifacts matched. Five identical alternate schedule frame samples.')
