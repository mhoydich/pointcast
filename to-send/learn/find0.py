"""the search box with the word map and no teaching at all: how close is what they typed to each present's own words?"""
import re,html,numpy as np,math; from emb import *
t=open('/tmp/door1.html',encoding='utf-8').read(); P=[]
SEE={l.split('|')[0].strip().replace('/','-'):l.split('|')[1].strip() for l in open('/home/claude/work/door2/see.txt',encoding='utf-8') if '|' in l}
for m in re.finditer(r'<li data-for="([^"]*)" data-es="([^"|]*)\|([^"]*)"[^>]*><a href="([^"]+)"><img[^>]*><b>([^<]+)</b><span>([^<]+)</span></a>',t):
    f,nes,les,href,n,l=[html.unescape(x) for x in m.groups()]; k=href.strip('/').replace('/','-'); P.append((k,f.split(';')[0].replace('+','_').replace('-',' '),SEE.get(k,''),n,l,nes,les))
print(len(P)); ids=[p[0] for p in P]
def vec(text,lg=None):
    ws=toks(text); L=lg or langs(ws); v=np.zeros(300,np.float32)
    for w in ws:
        i=look(w,L)
        if i is not None: v+=max(.03,(math.log1p(RANK[i])-3)/6)*VV[i]
    return v/(np.linalg.norm(v)+1e-9)
PV=np.stack([vec(p[1])*1.0+.8*vec(p[3],['en'])+.5*vec(p[4],['en'])+.4*vec(p[2]) for p in P]); PV/=np.linalg.norm(PV,axis=1,keepdims=True)
mu=PV.mean(0); 
Q=[l.rstrip('\n').split('\t') for l in open('../asked/edits.txt',encoding='utf-8') if '\t' in l]
def test(S,name):
    top=any3=any6=0
    for (q,w),s in zip(Q,S):
        o=[ids[i] for i in np.argsort(-s)]; W=w.split(','); top+=o[0] in W; any3+=any(x in W for x in o[:3]); any6+=any(x in W for x in o[:6])
    n=len(Q); print(f'{name}: first {top/n:.1%} in three {any3/n:.1%} in six {any6/n:.1%}')
QV=np.stack([vec(q) for q,_ in Q]); test(QV@PV.T,'map only'); C=PV-mu; C/=np.linalg.norm(C,axis=1,keepdims=True); test((QV-mu)@C.T,'map, centred')
import json; old=json.load(open('../asked/out.json')); top=sum(o[2][:1]!=[] and o[2][0] in o[1].split(',') for o in old); print('today: first',top/len(old),'in three',sum(any(x in o[1].split(',') for x in o[2][:3]) for o in old)/len(old),'in six',sum(any(x in o[1].split(',') for x in o[2][:6]) for o in old)/len(old))
