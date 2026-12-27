"""open pages on the real site and see that each one starts: python3 house/live.py OUT.jpg name name ..."""
import sys,io; sys.path.insert(0,'/home/claude/work/house'); import os; os.environ['SITE']='https://pointcast.xyz'
from tools import *
out=sys.argv[1]; N=sys.argv[2:]
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1)
    for n in N:
        g=k.new(f'/{n}/',wait=1500); r=g.evaluate("async n=>{const a=[];for(const f of [n+'.js',n+'.css','card.jpg','you/'])a.push((await fetch('/'+n+'/'+f)).status);return a}",n.strip('/')); k.shot(g); bad=[x for x in r if x!=200]; print(n,'ok' if not bad else r,g.title()); g.close()
    print('errors',k.er); k.sheet(out,520,8)
