"""Recalculate the comparisons in costs.md using only the retained tables."""
import csv
from pathlib import Path

here = Path(__file__).resolve().parent

def data(name):
    with (here/(name+'.csv')).open() as source:
        rows = list(csv.DictReader(source))
    result = {r['name']:r for r in rows}
    assert len(result)==len(rows)==31
    assert {r['name'] for r in rows if r['status']=='0'}=={'badLast','badText','wrongGuard'}
    assert all(r['n']=='5' for r in rows)
    return result

def report(fork):
    rows = data(fork)
    for r in rows.values():
        assert r['fork']==fork and r['min']==r['median']==r['max']
        assert int(r['probes'])>0
        if r['status']=='1':
            assert int(r['median'])<=int(r['estimate'])
        else:
            assert not r['estimate']

    def used(name):
        return int(rows[name]['median'])

    def normalized(name):
        r=rows[name]
        return used(name)-16*int(r['bytes'])+12*int(r['zeros'])

    print(fork)
    for n in ['64','512']:
        base, law = 'fixed'+n, 'law'+n
        assert normalized(law)-normalized(base)==int(rows[law]['ruleGas'])-int(rows[base]['ruleGas'])
        print('Interpreter increase',n,used(law)-used(base),f"{100*(used(law)/used(base)-1):.2f}%")
    assert normalized('distinct')-normalized('eight')==42000
    assert normalized('parent9diff')-normalized('parent9')==32000
    assert used('typeSubject')-used('typeOnly')==3879
    assert used('wrongLoose')==used('typeOnly')
    assert used('serial0')==used('law64')
    assert used('replay-distinct')==used('replay-eight')
    serial=sum(used('serial'+str(i)) for i in range(4))
    print('Total serial, batch, saving',serial,used('batch4'),f"{100*(1-used('batch4')/serial):.2f}%")
    print('Declared 8 minus 0, write and catch-up',used('eight')-used('opaque'),
          used('replay-eight')-used('replay-opaque'))
    print('Retain and register',used('retain')+used('register'))
    return rows.keys()

p=report('prague')
s=report('shanghai')
a=data('amsterdam')
assert p==s==a.keys()
for row in a.values():
    assert int(row['regular'])+int(row['state'])==int(row['sum'])
assert int(a['law64']['state'])==int(a['fixed64']['state'])==17*97920
assert int(a['typeSubject']['sum'])-int(a['typeOnly']['sum'])==3879
print('Alternate frame arithmetic and slot counts checked.')
