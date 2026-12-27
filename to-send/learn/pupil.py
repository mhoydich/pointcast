"""the small one learns from the big one's marks"""
import pickle,sys,time; import teach; from teach import *
import __main__; __main__.Big=teach.Big
def pool(tr,neg,ordn,rng,k=(14,5,3)):
    out=[]
    for rows_,n in ((tr,k[0]),(neg,k[1]),(ordn,k[2])):
        base=[r[0] for r in rows_]; out+=base
        for j in range(n):
            v=[vary(t,rng,(.15,.3,.45)[j%3]) for t in base]; 
            if j%3==0: v=[r[0] for r in aug([[t,'x'] for t in v],rng,1)]
            out+=v
    return [t for t in out if t.strip()]
def pupil(B1,texts,marks,bits,alpha,cn=CN2,wn=WN2,w=None):
    loao.B=1<<bits; A=X(texts,cn,wn); y=np.clip(marks,-6,6); m=Ridge(alpha=alpha,solver='sparse_cg',tol=1e-3).fit(A,y,sample_weight=w); return m
if __name__=='__main__':
    B1=pickle.load(open('/tmp/big.pkl','rb')); G=['care2','care5','gen3','care260','gen4','gen4b','gen3b','gen4c','gen4d']; tr=rows(G); neg=plain('../plain700/edits.txt')+[[l.split('\t')[0],'none'] for f in ('find2','find2b') for l in open(f'../{f}/edits.txt',encoding='utf-8') if '\t' in l]; ex=rd('../exam600/edits.txt'); me=rd('mine.tsv'); Ye=np.array([r[1] for r in ex]); Ym=np.array([r[1] for r in me]); Re=np.array(rules([r[0] for r in ex])); te=[r[0] for r in ex]; tm=[r[0] for r in me]
    rng=np.random.default_rng(1); t0=time.time(); T=pool(tr,neg,O[:],rng); print(len(T),'variations',round(time.time()-t0),flush=True); loao.B=1<<16; M=np.concatenate([B1(T[i:i+20000]) for i in range(0,len(T),20000)]); print('marked',round(time.time()-t0),'over zero',(M>0).mean(),flush=True); pickle.dump((T,M),open('/tmp/pool.pkl','wb'))
    for bits,al in ((16,.3),(16,1),(16,3),(15,1),(17,1)):
        m=pupil(B1,T,M,bits,al); s=m.predict(X(te,CN2,WN2)); q=m.predict(X(tm,CN2,WN2)); print('buckets',1<<bits,'alpha',al,round(time.time()-t0)); report('  exam',s,Ye); report('  exam+rules',s,Ye,Re); report('  mine',q,Ym)
