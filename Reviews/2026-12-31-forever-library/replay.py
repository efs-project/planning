"""Synthetic controls only. Git and Kubo use temporary, isolated, offline stores."""
import argparse, hashlib, os, subprocess, tempfile
from pathlib import Path

def check(ok):
    if not ok:
        raise ValueError('unexpected result, verify tool and data versions')

def run(*cmd, data=b''):
    return subprocess.check_output(cmd, cwd=d, env=env, input=data, text=False).decode().strip()

parser = argparse.ArgumentParser()
parser.add_argument('python_old', help='absolute path to Python with Unicode before 16')
parser.add_argument('python_new', help='absolute path to Python with Unicode 16 or later')
args = parser.parse_args()
with tempfile.TemporaryDirectory() as d:
    env={'HOME':d, 'PATH':os.environ['PATH'], 'GIT_CONFIG_NOSYSTEM':'1', 'IPFS_PATH':str(Path(d)/'kubo')}
    data=b'Chicago\n'*65536
    print('File',len(data),'bytes, SHA-256',hashlib.sha256(data).hexdigest())
    print(run('git','version'))
    run('git','init','-q','--object-format=sha1','.')
    blob=run('git','hash-object','--no-filters','-w','--stdin',data=data)
    check(blob==hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest())
    print('SWHID v1 content formula and Git agree: swh:1:cnt:'+blob)
    trees=[]
    for name in ['index','renamed']:
        tree=run('git','mktree',data=f'100644 blob {blob}\t{name}\n'.encode())
        check(run('git','rev-parse',tree+':'+name)==blob)
        print(name,'tree',tree)
        trees.append(tree)
    check(trees[0]!=trees[1])
    print(run('ipfs','version'))
    run('ipfs','--offline','init','--empty-repo','--profile=test')
    roots=[]
    for size in [262144,1048576,262144]:
        root=run('ipfs','--offline','add','--only-hash','--pin=false','--cid-version=1',
                 '--raw-leaves=true','--hash=sha2-256','--chunker=size-'+str(size),'-Q',data=data)
        print('chunk',size,root)
        roots.append(root)
    check(roots[0]!=roots[1] and roots[0]==roots[2])
    results=[]
    code="""import unicodedata as u
s=chr(0x1C89)
print(u.unidata_version,u.category(s),s.encode().hex(),s.casefold().encode().hex())"""
    for py in (args.python_old,args.python_new):
        answer=run(py,'-I','-B','-c',code)
        print('UCD, category, input, casefold:',answer)
        results.append(answer.split()[-1])
    check(results==['e1b289','e1b28a'])
    # Avro's positive long uses zig-zag then unsigned base-128. Single example only.
    b=bytes.fromhex('d0 0f')
    x=(b[0]&127)+(b[1]<<7)
    value=(x>>1)^-(x&1)
    check(value==1000)
    print('Avro long d0 0f:',value,'as timestamp-millis',value/1000,'s, as timestamp-micros',value/1000000,'s')
