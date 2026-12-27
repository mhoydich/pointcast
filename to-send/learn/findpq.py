import os; FT=os.environ.get('FIND_TRAIN','find2 find2b find3').split()
import sys,time,numpy as np,pickle,math; from findsmall import *; from findbig import kwrows; from sklearn.cluster import MiniBatchKMeans
tr=load(FT); test=load(['asked']); kw=kwrows(); F=vecs(tr); K=vecs(kw)
W,b,v=softmax_fit(np.concatenate([F,K]),np.concatenate([soft(0,tr),soft(0,kw)]),np.concatenate([np.ones(len(F)),np.full(len(K),.15)]),.002,steps=900)
cut={'en':40000,'es':30000,'fr':25000,'de':25000,'it':25000,'pt':25000,'nl':20000,'sv':20000,'*':0}; G={}
for i,(l,w,r) in enumerate(WT):
    if int(r)<cut.get(l,0): G.setdefault(key(w),[]).append(i)
ks=[k for k in G if k]; C=np.zeros((len(ks),len(P)),np.float32); N=np.zeros(len(ks),np.float32); R=np.zeros(len(ks)); V=np.zeros((len(ks),300),np.float32)
for j,k in enumerate(ks):
    ii=G[k]; p=np.array([PRI.get(WT[i][0],1)/(RANK[i]+30) for i in ii]); p/=p.sum(); V[j]=sum(a*idf(i)*VV[i] for a,i in zip(p,ii)); R[j]=min(RANK[i]/(3 if WT[i][0]=='en' else 2 if WT[i][0]=='es' else 1) for i in ii)
C=V@W; C-=C.mean(1,keepdims=True); N=np.linalg.norm(V,axis=1)
taught={w for q,_ in tr for w in [key(x) for x in toks(q)]}
def run(sel,C,nm,useN=True):
    ix={ks[j]:n for n,j in enumerate(sel)}; S=np.zeros((len(test),len(P)),np.float32); Nn=N[sel]
    for t,(q,_) in enumerate(test):
        w=words(q,ix)
        S[t]=(C[w].sum(0)/(np.sqrt((Nn[w]**2).sum())+.35) if w else 0)+b
    score(S,test,nm)
run(np.arange(len(ks)),C,'all, simpler length')
imp=np.linalg.norm(C,axis=1)*(1/np.log(R+30)**1.0); imp2=np.array([10 if k in taught else 0 for k in ks])
for n in (20000,30000,40000,60000): run(s:=np.argsort(-(imp+imp2))[:n],C[s],f'{n} words that say something')
s=np.argsort(-(imp+imp2))[:36000]; U,Sg,Vt=np.linalg.svd(C[s],full_matrices=False)
for r in (16,24,32): Z=U[:,:r]*Sg[:r]; run(s,Z@Vt[:r],f'36000 words, {r} numbers each')
for r,m,cen in ((24,4,256),(24,6,256),(32,8,256),(24,8,16),(32,8,64)):
    Z=U[:,:r]*Sg[:r]; Q=np.zeros_like(Z); w=r//m
    # spread the strength evenly over the parts before cutting them up
    rng=np.random.default_rng(0); O_,_=np.linalg.qr(rng.standard_normal((r,r))); Y=Z@O_
    for a in range(m): km=MiniBatchKMeans(cen,random_state=0,n_init=2,batch_size=4096).fit(Y[:,a*w:(a+1)*w]); Q[:,a*w:(a+1)*w]=km.cluster_centers_[km.labels_]
    run(s,Q@O_.T@Vt[:r],f'36000 words, {r} numbers in {m} codes of {cen}: {36000*m*np.log2(cen)/8/1024:.0f} KB')
