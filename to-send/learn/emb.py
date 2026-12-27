"""a sentence as the place its words are in, on the word map; language guessed from which list knows most of its words"""
import numpy as np,unicodedata,re,math
WT=[l.split('\t') for l in open('/tmp/nb/w.tsv',encoding='utf-8').read().split('\n')]; VV=np.load('/tmp/nb/v.npy').astype(np.float32); VV/=np.linalg.norm(VV,axis=1,keepdims=True)+1e-9
strip=lambda s:''.join(c for c in unicodedata.normalize('NFKD',s) if unicodedata.category(c)[0]!='M')
EX={};ST={}
for i,(l,w,r) in enumerate(WT): EX.setdefault(w,{})[l]=i; ST.setdefault(strip(w),{}).setdefault(l,i)
RANK=np.array([int(r) for _,_,r in WT]); PRE={}
for i,(l,w,r) in enumerate(WT):
    s=strip(w)
    if len(s)>=4: PRE.setdefault((l,s[:4]),[]).append((s,i))
CJK=re.compile(r'[\u3040-\u30ff\u3400-\u9fff]')
def toks(t):
    t=unicodedata.normalize('NFKC',t.lower()).replace('’',"'"); out=[]
    for w in re.findall(r"[^\W\d_]+(?:'[^\W\d_]+)*",t):
        if CJK.search(w):  # greedy longest match for scripts without spaces
            i=0
            while i<len(w):
                for n in range(min(8,len(w)-i),0,-1):
                    if w[i:i+n] in EX: out.append(w[i:i+n]); i+=n; break
                else: i+=1
        else: out+= [w] if w in EX else [x for x in re.split("'",w) if x]
    return out
def look(w,langs):
    d=EX.get(w) or ST.get(strip(w)) or {}
    for l in langs:
        if l in d: return d[l]
    s=strip(w)
    if len(s)>=5:
        for l in langs[:2]:
            best=None
            for x,i in PRE.get((l,s[:4]),()):
                k=0
                for a,b in zip(x,s):
                    if a!=b: break
                    k+=1
                q=k/max(len(x),len(s))
                if k>=4 and q>=.62 and (best is None or q>best[0]): best=(q,i)
            if best: return best[1]
    return next(iter(d.values())) if d else None
def langs(ws):
    c={}
    for w in ws:
        for l,i in (EX.get(w) or ST.get(strip(w)) or {}).items(): c[l]=c.get(l,0)+1/(1+math.log1p(RANK[i])/6)
    return sorted(c,key=lambda l:-c[l]) or ['en']
def embed(t):
    ws=toks(t); L=langs(ws); v=np.zeros(300,np.float32); m=np.full(300,-9,np.float32); n=0; k=0
    for w in ws:
        i=look(w,L)
        if i is None: continue
        g=min(1,math.log1p(RANK[i])/7+.05); v+=g*VV[i]; m=np.maximum(m,VV[i]*g); n+=g; k+=1
    if not k: return np.zeros(900,np.float32),L[0]
    lo=np.full(300,9,np.float32)
    for w in ws:
        i=look(w,L)
        if i is not None: lo=np.minimum(lo,VV[i]*min(1,math.log1p(RANK[i])/7+.05))
    return np.concatenate([v/max(1e-6,np.linalg.norm(v)),m,lo]),L[0]
def E(rows): return np.stack([embed(r)[0] for r in rows])
if __name__=='__main__':
    for q in ('suicide','dentist','anstoßen','orion','abuela','кошка'):
        l=langs([q])[0]; i=EX[q][l] if l in EX.get(q,{}) else None
        if i is None: print(q,'?'); continue
        s=VV@VV[i]; print(q,l,[WT[j][0]+':'+WT[j][1] for j in np.argsort(-s)[1:14]])
    for q in ('죽고 싶어','quiero que me trague la tierra','nan likes doing the edges first','死にたい'): print(q,toks(q),langs(toks(q))[:3],[WT[look(w,langs(toks(q)))][1] if look(w,langs(toks(q))) is not None else None for w in toks(q)])
