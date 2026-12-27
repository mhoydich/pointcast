"""words that mean the same thing in any language share a place: a few thousand places instead of a hundred thousand words"""
import sys; exec(open('findpq.py').read().split("run(np.arange(len(ks)),C,'all")[0]); import time
def cl(Y,k,seed=0): km=MiniBatchKMeans(k,random_state=seed,n_init=1,batch_size=8192,max_iter=60).fit(Y); return km.labels_,km.cluster_centers_
full=np.arange(len(ks)); run(full,C,'whole')
Yc=C/(np.linalg.norm(C,axis=1,keepdims=True)+1e-6); Yv=V/(np.linalg.norm(V,axis=1,keepdims=True)+1e-6); g=np.linalg.norm(C,axis=1)
for nm,Y in (('by what they point to',Yc),('by meaning',Yv),('by both',np.concatenate([Yc*1.0,Yv*.7],1))):
    for k in (1024,3000):
        t=time.time(); L,_=cl(Y,k); M=np.zeros((k,100),np.float32); np.add.at(M,L,C); w=np.bincount(L,minlength=k)[:,None]+1e-6; M/=w
        # each word keeps its own strength, in four steps
        s=np.clip((C*M[L]).sum(1)/((M[L]**2).sum(1)+1e-9),.2,2.5); q=np.array([.4,.8,1.2,1.8])[np.abs(s[:,None]-np.array([.4,.8,1.2,1.8])).argmin(1)]
        run(full,M[L]*q[:,None],f'{k} places, {nm} ({time.time()-t:.0f}s)')
