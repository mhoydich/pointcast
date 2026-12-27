"""raw.json -> find.js and find-more.js. python3 finder/build.py [outdir]"""
import json,sys,re; sys.path.insert(0,'/home/claude/work/learn')
D='/home/claude/work/finder/'; OUT=sys.argv[1] if len(sys.argv)>1 else D; r=json.load(open(D+'raw.json')); ids=json.load(open(D+'ids.json')); assert r['bits']==4 and len(ids)==len(r['b'])
t=open(D+'find.tpl.js',encoding='utf-8').read(); nw=len(re.findall(r'[^ |;]+',r['wa']))
f=lambda v:','.join(f'{x:g}'.replace('0.','.') if abs(x)<1 else f'{x:g}' for x in v)
s=t.replace('@IDS@',' '.join(ids)).replace('@B@',f(r['b'])).replace('@N@',f(r['N'])).replace('@ST@',f(r['ST'])).replace('@SCALE@',f([r['scale']])).replace('@MAT@',r['mat']).replace('@NW@',f'{nw:,}').replace('@NP@',f"{r['wa'].count('|')+1:,}").replace('@NK@',str(len(ids))).replace('@WORDS@',r['wa'])
assert "'" not in r['wa'] and "'" not in r['wb'] and '\\' not in r['wa']+r['wb']
open(OUT+'find.js','w',encoding='utf-8').write(s); open(OUT+'find-more.js','w',encoding='utf-8').write("/* More words for find.js: French, German, Italian, Portuguese, Dutch, Swedish and a few others. The same license, for the same reason. */\nFIND.learn('"+r['wb']+"');\n"); print('find.js',len(s.encode()),'find-more.js',len(r['wb'].encode()),nw,'words')
