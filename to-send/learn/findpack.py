"""the search box's small model, written down for the page. python3 findpack.py [bits] [n english+spanish] [n others] -> find.js and find-more.js"""
import sys,pickle,re,json,numpy as np,brotli,gzip,base64,os
from emb import WT,RANK
from table import key
bits=int(sys.argv[1]) if len(sys.argv)>1 else 4; NA=int(sys.argv[2]) if len(sys.argv)>2 else 26000; NB_=int(sys.argv[3]) if len(sys.argv)>3 else 45000
OUT=os.environ.get('FIND_OUT','/home/claude/work/finder/'); os.makedirs(OUT,exist_ok=True)
d=pickle.load(open('/tmp/find-dense.pkl','rb')); m,sc,b=pickle.load(open(f'/tmp/find-m{bits}.pkl','rb')); L,sq,N,ks,ek,g,R=[d[k] for k in ('L','sq','N','ks','ek','g','R')]
lang={}
for l,w,r in WT:
    k=key(w)
    if k: lang.setdefault(k,{}); lang[k][l]=min(int(r),lang[k].get(l,10**9))
emoji=set(ek); ok=re.compile(r"^[^\W\d_]+$")
def fr(j):
    x=lang.get(ks[j],{}); return x
imp=g*(1/np.log(R+30))
A=[j for j,k in enumerate(ks) if k in emoji or (ok.match(k) and ({'en','es'}&set(fr(j))))]; Bs=[j for j,k in enumerate(ks) if k not in emoji and ok.match(k) and not ({'en','es'}&set(fr(j)))]
low=lambda j,ls:min([r for l,r in fr(j).items() if l in ls] or [0 if ks[j] in emoji else 10**9])
A=sorted(A,key=lambda j:low(j,('en','es')))[:NA]; Bs=sorted(Bs,key=lambda j:min(fr(j).values()))[:NB_]
# what a word weighs goes with how strongly it points
NQ=np.array([N[(sq==s)].mean() if (sq==s).any() else 1 for s in range(4)]).round(2)
def lay(J):
    P=[[[] for _ in range(4)] for _ in range(m.shape[0])]
    for j in J: P[L[j]][sq[j]].append(ks[j])
    return '|'.join(';'.join(' '.join(sorted(x)) for x in p).rstrip(';') for p in P)
wa,wb=lay(A),lay(Bs)
if bits==4: q=(m+8).astype(np.uint8).ravel(); raw=((q[0::2]<<4)|q[1::2]).astype(np.uint8).tobytes()
elif bits==3: q=(m+4).astype(np.uint8).ravel(); bb=np.unpackbits(q[:,None],axis=1)[:,5:].ravel(); raw=np.packbits(bb).tobytes()
else: raw=(m+16).astype(np.uint8).tobytes()
mat=base64.b64encode(raw).decode(); br=lambda s:len(brotli.compress(s.encode() if isinstance(s,str) else s,quality=5))
print('entries',len(A),len(Bs),'| words',len(wa),br(wa),len(wb),br(wb),'| matrix',len(mat),br(mat),'| weights',NQ.tolist())
json.dump(dict(bits=bits,scale=round(float(sc),5),b=[round(float(x),3) for x in b],N=NQ.tolist(),ST=[.4,.8,1.2,1.8],mat=mat,wa=wa,wb=wb),open(OUT+'raw.json','w'),ensure_ascii=False)
