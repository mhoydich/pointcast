"""a big model that knows the word map marks a hundred thousand variations, and the small one learns from its marks"""
import sys,time,numpy as np,pickle,os; from curve import *; import loao; loao.B=1<<16; from emb import *; from sklearn.neural_network import MLPClassifier; from sklearn.preprocessing import StandardScaler; from sklearn.linear_model import Ridge
CN2,WN2=(3,4,5),(1,2,3); lg=lambda p:np.log(p/(1-p))
class Big:
    def __init__(s,tr,neg,ordn,seeds=5,h=64,alpha=3):
        al=tr+neg+ordn; y=np.array([r[1]!='none' for r in al]).astype(int); F=E([r[0] for r in al]); s.ss=StandardScaler().fit(F); Z=s.ss.transform(F); s.m=[MLPClassifier((h,),alpha=alpha,early_stopping=True,random_state=i,max_iter=200,validation_fraction=.12).fit(Z,y) for i in range(seeds)]; s.p=fit(tr+neg,ordn,CN2,WN2,20,augn=2)
    def map(s,t): Z=s.ss.transform(E(t)); return np.mean([lg(np.clip(m.predict_proba(Z)[:,1],1e-4,1-1e-4)) for m in s.m],0)
    def pieces(s,t): return s.p.decision_function(X(t,CN2,WN2))
    def __call__(s,t): return .55*s.map(t)+.75*s.pieces(t)
# neighbours in the same language
NB={}
def near(i):
    if i not in NB:
        l=WT[i][0]; s=VV[LI[l]]@VV[i]; o=np.argsort(-s)[1:9]; NB[i]=[LI[l][j] for j in o if s[j]>.5]
    return NB[i]
LI={}
for i,(l,w,r) in enumerate(WT): LI.setdefault(l,[]).append(i)
LI={l:np.array(v) for l,v in LI.items()}
def vary(t,rng,p=.3):
    ws=re.findall(r"[^\W\d_]+(?:'[^\W\d_]+)*|\W+",t); L=langs([w.lower() for w in ws if w.strip()]); out=[]
    for w in ws:
        if w.strip() and rng.random()<p:
            i=look(w.lower(),L[:1]); 
            if i is not None and RANK[i]>40:
                n=near(i)
                if n: out.append(WT[n[int(rng.integers(0,len(n)))]][1].replace('_',' ')); continue
        if w.strip() and rng.random()<.06: continue
        out.append(w)
    return ''.join(out)
if __name__=='__main__':
    G=['care2','care5','gen3','care260','gen4','gen4b','gen3b','gen4c','gen4d']; tr=rows(G); neg=plain('../plain700/edits.txt')+[[l.split('\t')[0],'none'] for f in ('find2','find2b') for l in open(f'../{f}/edits.txt',encoding='utf-8') if '\t' in l]; ex=rd('../exam600/edits.txt'); me=rd('mine.tsv'); Ye=np.array([r[1] for r in ex]); Ym=np.array([r[1] for r in me]); Re=np.array(rules([r[0] for r in ex])); te=[r[0] for r in ex]; tm=[r[0] for r in me]
    t0=time.time(); B1=Big(tr,neg,O[:]); print('big one ready',round(time.time()-t0),flush=True)
    for nm,f in (('map',B1.map),('pieces',B1.pieces),('both',B1)): report('big exam '+nm,f(te),Ye); report('big mine '+nm,f(tm),Ym)
    report('big exam both+rules',B1(te),Ye,Re); pickle.dump(B1,open('/tmp/big.pkl','wb'))
