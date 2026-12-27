import sys,time,numpy as np; from curve import *; from table import build,words; from sklearn.neural_network import MLPClassifier; from sklearn.preprocessing import StandardScaler
def feats(texts,ix,Z,g,lang=False):
    d=Z.shape[1]; F=np.zeros((len(texts),3*d+1),np.float32)
    for i,t in enumerate(texts):
        w=words(t,ix)
        if not w: continue
        e=Z[w]*g[w][:,None]; m=e.sum(0); F[i,:d]=m/(np.linalg.norm(m)+1e-6); F[i,d:2*d]=e.max(0); F[i,2*d:3*d]=e.min(0); F[i,3*d]=min(1,len(w)/12)
    return F
def pca(V,g,k,d):
    # directions that matter to common words count more
    w=g/g.sum(); mu=(V*w[:,None]).sum(0); A=(V-mu)*np.sqrt(w)[:,None]; U,S,Vt=np.linalg.svd(A.T@A); return (V-mu)@U[:,:d]
def quant(Z,bits):
    s=np.quantile(np.abs(Z),.995,axis=0); k=(1<<(bits-1))-1; return np.clip(np.round(Z/s*k),-k,k)/k*s
def nets(F,y,Fs,seeds=3,h=48,alpha=3):
    ss=StandardScaler().fit(F); out=[0]*len(Fs)
    for sd in range(seeds):
        m=MLPClassifier((h,),alpha=alpha,early_stopping=True,random_state=sd,max_iter=200,validation_fraction=.12).fit(ss.transform(F),y)
        for j,Z in enumerate(Fs): a=np.clip(m.predict_proba(ss.transform(Z))[:,1],1e-4,1-1e-4); out[j]=out[j]+np.log(a/(1-a))/seeds
    return out
if __name__=='__main__':
    G=['care2','care5','gen3','care260','gen4','gen4b','gen3b','gen4c']; tr=rows(G); neg=plain('../plain700/edits.txt'); rng=np.random.default_rng(0); ordn=[O[i] for i in rng.permutation(len(O))[:1300]]; al=tr+neg+ordn; y=np.array([r[1]!='none' for r in al]).astype(int); ex=rd('../exam600/edits.txt'); me=rd('mine.tsv'); Ye=np.array([r[1] for r in ex]); Ym=np.array([r[1] for r in me]); ng=fit(tr+neg,ordn,CN,WN,6,augn=1); ge=ng.decision_function(X([r[0] for r in ex],CN,WN)); gm=ng.decision_function(X([r[0] for r in me],CN,WN))
    for nm,cut in (('small',{'en':6000,'es':5000,'*':2500}),('all',{'*':10**9})):
        K,V,g=build(cut); ix={k:i for i,k in enumerate(K)}
        for d,b in ((300,0),(64,0),(32,0),(32,4),(24,4),(16,4)) if nm=='small' else ((300,0),(48,0)):
            Z=V if d==300 else pca(V,g,K,d); Z=quant(Z,b) if b else Z; T=[feats([r[0] for r in q],ix,Z,g) for q in (al,ex,me)]; e,q=nets(T[0],y,T[1:]); print(nm,len(K),'d',d,'bits',b or 'all'); report('  exam map',e,Ye); report('  exam map+pieces',e+ge,Ye); report('  mine map+pieces',q+gm,Ym)
