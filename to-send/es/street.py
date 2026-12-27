"""python3 es/street.py "slug=nombre" ...: the street's list in Spanish again, after ourstreet/make.py has changed the English one"""
import json,re,sys
js=open('/home/claude/pointcast/public/ourstreet/ourstreet.js',encoding='utf-8').read(); L=next(x for x in re.findall(r'`([^`]*)`',js) if 'candles a birthday cake|' in x)
p='/home/claude/work/es/fix.json'; f=json.load(open(p,encoding='utf-8')); d=f['ourstreet']; olds=[k for k in d if 'candles a birthday cake|' in k and '|' in k]; es=dict(a.split('=',1) for a in sys.argv[1:])
for k in olds:
    for a,b in zip(k.split('|'),d[k].split('|')):
        if a: es.setdefault(a.split(' ')[0],b.split(' ',1)[1] if ' ' in b else '')
out='|'.join('' if not a else a.split(' ')[0]+' '+es[a.split(' ')[0]] for a in L.split('|'))
for k in olds: del d[k]
d[L]=out; json.dump(f,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=1); print(len([a for a in L.split('|') if a]),'doors; old keys',len(olds)); print(out[-260:])
