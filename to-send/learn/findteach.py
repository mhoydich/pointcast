"""1. several big ones learn the search. 2. they mark fifty thousand variations of what people typed. saved for the small one"""
import os; FT=os.environ.get('FIND_TRAIN','find2 find2b find3').split()
import sys,time,pickle; from findbig import *; from teach import vary
tr=load(FT); test=load(['asked']); kw=kwrows(); t0=time.time()
f=Finder(tr,kw,seeds=4,h=192,steps=2000); S=f([q for q,_ in test]); score(S,test,f'ASKED, the four big ones together ({time.time()-t0:.0f}s)')
rng=np.random.default_rng(5); T=[q for q,_ in tr]; T+= [vary(q,rng,p) for p in (.15,.3,.3,.45,.45,.45)*4 for q,_ in tr]; K=[q for q,_ in kw]; T+=K+[vary(q,rng,.6) for q in K]
# two searches run together, and pieces of one: people don't always finish
for q,_ in tr: w=q.split(); a=int(rng.integers(0,max(1,len(w)-1))); T.append(' '.join(w[a:a+int(rng.integers(1,6))]))
T=[t for t in T if t.strip()]; M=np.concatenate([f(T[i:i+4000]) for i in range(0,len(T),4000)]).astype(np.float32); pickle.dump((T,M),open('/tmp/fpool.pkl','wb')); pickle.dump(S,open('/tmp/fasked.pkl','wb')); print(len(T),'marked',round(time.time()-t0),flush=True)
