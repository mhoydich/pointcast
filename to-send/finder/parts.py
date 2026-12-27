"""what the door's own words say and what the taught one says, for every search: two tables to weigh against each other. python3 finder/parts.py asked/edits.txt out.npz"""
import sys,json,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *; import numpy as np
F,OUT=sys.argv[1:3]; Q=[l.rstrip('\n').split('\t')[:2] for l in open(F,encoding='utf-8') if '\t' in l]; js=open('/tmp/wr/site/public/hi2/hi.js',encoding='utf-8').read()
a=js.index('let terms=v.split'); b=js.index("}).filter(x=>x[1])",a); body=js[a:b]+'})'
fn="window.KW=text=>{let r=null,key='',v=clean(text),s=' '+v+' ',has=x=>s.includes(pad(x));"+body.replace('let hit=','let out=')+";return Object.fromEntries(out.map(([a,k])=>[id(a),k]))}\n"
i=js.index('let cards=new WeakMap'); js=js[:i]+fn+js[i:]
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1); g=k.c.new_page(); g.route('**/hi2/hi.js',lambda r:r.fulfill(body=js,content_type='text/javascript; charset=utf-8')); g.goto(B+'/hi2/'); g.wait_for_timeout(1500); R=g.evaluate("Q=>Q.map(([s])=>KW(s))",Q); k.b.close()
ids=list(R[0]); json.dump([[q,w,r] for (q,w),r in zip(Q,R)],open(OUT,'w'),ensure_ascii=False); print(len(R),len(ids))
