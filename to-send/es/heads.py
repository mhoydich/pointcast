"""python3 es/heads.py NAME...: the small print's titles, descriptions and picture words go into the page's Spanish and you-es.json, and the page's name into the test list"""
import sys,json,re
W='/home/claude/work/'
tp='/home/claude/pointcast/tests/sending.test.mjs'; t=open(tp,encoding='utf-8').read(); m=re.search(r"const GIFTS = \[(.*?)\]",t,re.S); g=m.group(1)
yp=W+'es/you-es.json'; y=json.load(open(yp,encoding='utf-8'))
for n in sys.argv[1:]:
    s=[l.split('|') for l in open(W+n+'/small.txt',encoding='utf-8').read().split('\n') if '|' in l]
    e=open(W+n+'/es.txt',encoding='utf-8').read().rstrip('\n'); have={l.split('|')[0] for l in e.split('\n')}
    for a,b in s[:5]:
        if a not in have: e+='\n'+a+'|'+b; have.add(a)
    open(W+n+'/es.txt','w',encoding='utf-8').write(e+'\n'); y[n]=[s[2][1],s[3][1]]
    if f"'{n}'" not in g: g+=f", '{n}'"
    print(n,y[n])
open(tp,'w',encoding='utf-8').write(t[:m.start(1)]+g+t[m.end(1):]); json.dump(y,open(yp,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
