import sys,numpy as np; from loao import *; import itertools
def getsets():
    S={'tab':['care2'],'tab3':['care5','gen3'],'tab4':['care260','gen4']}; return {k:[r for n in v for r in rd(f'../{n}/edits.txt')] for k,v in S.items()}
def aug(rows,rng,n=1):
    """the way thumbs do it: a letter missing, two swapped, one twice, words run together"""
    out=[]
    for s,l in rows:
        for _ in range(n):
            t=list(s)
            for _ in range(max(1,len(t)//22)):
                i=int(rng.integers(0,max(1,len(t)-1))); k=rng.integers(0,4)
                if not t: break
                if k==0: t.pop(i)
                elif k==1 and i+1<len(t): t[i],t[i+1]=t[i+1],t[i]
                elif k==2: t.insert(i,t[i])
                elif ' ' in t: j=[q for q,c in enumerate(t) if c==' ']; t.pop(j[int(rng.integers(0,len(j)))])
            out.append((''.join(t),l))
    return out
def fit(tr,O1,cn,wn,C,pos=2.0,oweight=.5,augn=1,seed=0):
    rng=np.random.default_rng(seed); a=aug(tr,rng,augn) if augn else []
    rows=[*tr,*a,*O1]; y=np.array([r[1]!='none' for r in rows]); w=np.array([1.0]*len(tr)+[.5]*len(a)+[oweight]*len(O1))*np.where(y,pos,1)
    return LogisticRegression(C=C,max_iter=3000).fit(X([r[0] for r in rows],cn,wn),y,sample_weight=w)
if __name__=='__main__':
    S=getsets(); rng=np.random.default_rng(0); idx=rng.permutation(len(O)); O1=[O[i] for i in idx[:1300]]; O2=[O[i] for i in idx[1300:]]; RU={h:np.array(rules([r[0] for r in S[h]])) for h in S}
    for cn,wn,C,augn in [((3,4,5),(1,2,3),3,0),((3,4,5),(1,2,3),3,1),((2,3,4,5),(1,2,3),3,1),((3,4,5),(1,2),6,1),((3,4,5,6),(1,2,3),6,2),((2,3,4),(1,2,3),6,2),((3,4,5),(1,2,3),12,2)]:
        tot=[]; 
        for h in S:
            tr=[r for n in S if n!=h for r in S[n]]; m=fit(tr,O1,cn,wn,C,augn=augn); te=S[h]; s=m.decision_function(X([r[0] for r in te],cn,wn)); so=m.decision_function(X([r[0] for r in O2],cn,wn)); Y=np.array([r[1] for r in te]); tot.append((s,Y,RU[h],so))
        s=np.concatenate([t[0] for t in tot]);Y=np.concatenate([t[1] for t in tot]);R=np.concatenate([t[2] for t in tot]);so=np.concatenate([t[3] for t in tot]); P=Y!='none'
        line=[]
        for far in (.02,.05,.1):  # share of the near misses that may go off, by the model alone
            th=np.quantile(s[~P],1-far); f=s>th; g=f|(R>0); line.append(f"near misses {far:.0%}: now {(f&(Y=='now')).sum()/(Y=='now').sum():.1%} after {(f&(Y=='after')).sum()/(Y=='after').sum():.1%} | with rules {(g&(Y=='now')).sum()/(Y=='now').sum():.1%} {(g&(Y=='after')).sum()/(Y=='after').sum():.1%} false {(g&~P).sum()/(~P).sum():.1%} ordinary {(so>th).mean():.2%}")
        print(cn,wn,'C',C,'aug',augn,'rows',len(Y)); print('   '+'\n   '.join(line),flush=True)
