import os; FT=os.environ.get('FIND_TRAIN','find2 find2b find3').split()
import sys,pickle,numpy as np,re,time; from collections import Counter
exec(open('findpupil.py').read().split("s=np.clip((C*M[L])")[0].replace("km=MiniBatchKMeans","km=None #")) if False else None
from find1 import *; from table import key,CJ; import unicodedata; from emb import strip
d=pickle.load(open('/tmp/find-dense.pkl','rb')); ks,L,sq,N,g,R,ek=d['ks'],d['L'],d['sq'],d['N'],d['g'],d['R'],set(d['ek']); m,sc,bb=pickle.load(open('/tmp/find-m3.pkl','rb')); ST=np.array([.4,.8,1.2,1.8]); test=load(['asked']); tr=load(FT); EM=re.compile('['+re.escape(''.join(ek))+']')
taught=Counter(key(x) for q,_ in tr for x in toks(q)); imp=g/np.log(R+30)+np.array([5 if taught.get(k) else 0 for k in ks]); order=np.argsort(-imp); idx={k:i for i,k in enumerate(ks)}
def look1(part,have):
    if part in have: return have[part]
    for n in (8,7,6,5,4):
        if len(part)>n and part[:n]+'*' in have: return have[part[:n]+'*']
    return None
def toksp(q,have):
    t=strip(q.lower()).replace('’',"'"); out=[]
    for w in re.findall(r"[^\W\d_]+(?:'[^\W\d_]+)*",t):
        k=w.replace("'",'')
        if k in have: out.append(have[k]); continue
        for part in (w.split("'") if "'" in w else [k]):
            part=re.sub(r'(.)\1{2,}',r'\1',part); r=look1(part,have)
            if r is not None: out.append(r)
    return out+[have[c] for c in EM.findall(q) if c in have]
def ev(have,nm):
    S=np.zeros((len(test),len(P)),np.float32)
    for i,(q,_) in enumerate(test):
        w=toksp(q,have)[:40]; S[i]=(((m[[p for p,_,_ in w]]*sc)*np.array([ST[s] for _,s,_ in w])[:,None]).sum(0)/(np.sqrt(sum(n*n for _,_,n in w))+.35) if w else 0)+bb
    score(S,test,nm)
full={k:(L[i],sq[i],N[i]) for k,i in idx.items()}; ev(full,f'all {len(full)}')
def stems(n0):
    """words that begin alike and point the same way become one entry with a star"""
    pre={}
    for i in order[:n0]:
        k=ks[i]
        if k in ek or len(k)<5: continue
        for n in (4,5,6,7,8):
            if len(k)>n: pre.setdefault(k[:n],[]).append(i)
    return pre
for n0 in (30000,50000,104000):
    pre=stems(n0); have={}
    # shortest beginnings first; a star is worth it if most of the words that begin so point to one place
    star={}
    for p in sorted(pre,key=len):
        ii=pre[p]; c=Counter(L[i] for i in ii); pl,k=c.most_common(1)[0]
        if len(ii)>=2 and k/len(ii)>=.5:
            up=next((star[p[:n]] for n in range(len(p)-1,3,-1) if p[:n] in star),None)
            if up is None or up[0]!=pl: j=[i for i in ii if L[i]==pl]; star[p]=(pl,int(np.median(sq[j])),float(np.mean(N[j])))
    have={p+'*':v for p,v in star.items()}; skip=0
    for i in order[:n0]:
        k=ks[i]; r=look1(k,{a:b for a,b in ()}) if False else None
        for n in (8,7,6,5,4):
            if len(k)>n and k[:n] in star: r=star[k[:n]]; break
        if r is not None and r[0]==L[i]: skip+=1; continue
        have[k]=(L[i],sq[i],N[i])
    ev(have,f'{n0} commonest that matter: {len(star)} stars + {len(have)-len(star)} words = {len(have)} ({skip} left out)')
