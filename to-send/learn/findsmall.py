"""for every common word in the eight-and-more languages: which few presents does it point to, and how strongly?"""
import os; FT=os.environ.get('FIND_TRAIN','find2 find2b find3').split()
import sys,time,numpy as np,pickle,math; from find1 import *; from emb import WT,VV,RANK,strip; from table import key,CJ,words,PRI
def vecs(rows): return np.stack([vec(q) for q,_ in rows])
idf=lambda i:max(.03,(math.log1p(RANK[i])-3)/6)
if __name__=='__main__':
    from findbig import kwrows
    tr=load(FT); test=load(['asked']); kw=kwrows(); t0=time.time(); F=vecs(tr); K=vecs(kw); E=vecs(test)
    for l2,kwt in ((.001,.15),(.003,.15),(.003,.4)):
        W,b,v=softmax_fit(np.concatenate([F,K]),np.concatenate([soft(0,tr),soft(0,kw)]),np.concatenate([np.ones(len(F)),np.full(len(K),kwt)]),l2,steps=900); score(E@W+b,test,f'one layer, language known, l2 {l2} kw {kwt}')
    # one list for all languages
    W,b,v=softmax_fit(np.concatenate([F,K]),np.concatenate([soft(0,tr),soft(0,kw)]),np.concatenate([np.ones(len(F)),np.full(len(K),.15)]),.002,steps=900)
    for cutname,cut in (('30k',{'en':8000,'es':6000,'fr':4000,'de':4000,'it':4000,'pt':4000,'nl':3000,'sv':3000,'*':0}),('all8',{'en':40000,'es':30000,'fr':25000,'de':25000,'it':25000,'pt':25000,'nl':20000,'sv':20000,'*':0})):
        G={}
        for i,(l,w,r) in enumerate(WT):
            if int(r)<cut.get(l,cut['*']): G.setdefault(key(w),[]).append(i)
        ks=[k for k in G if k]; ix={k:j for j,k in enumerate(ks)}; C=np.zeros((len(ks),100),np.float32); V=np.zeros((len(ks),300),np.float32)
        for j,k in enumerate(ks):
            ii=G[k]; p=np.array([PRI.get(WT[i][0],1)/(RANK[i]+30) for i in ii]); p/=p.sum(); V[j]=sum(a*idf(i)*VV[i] for a,i in zip(p,ii))
        C=V@W; C-=C.mean(1,keepdims=True)
        def run(C,nm):
            S=np.zeros((len(test),100),np.float32)
            for t,(q,_) in enumerate(test):
                w=words(q,ix); 
                if w: n=np.linalg.norm(V[w].sum(0))+1e-6; S[t]=C[w].sum(0)/n+b
                else: S[t]=b
            score(S,test,nm)
        run(C,f'{cutname} {len(ks)} words, whole')
        for k in (12,6,3):
            th=np.sort(np.abs(C),1)[:,-k][:,None]; run(np.where(np.abs(C)>=th,C,0),f'   {k} each'); th=np.sort(C,1)[:,-k][:,None]; run(np.where(C>=th,C,0),f'   the best {k} each')
    print(round(time.time()-t0))
