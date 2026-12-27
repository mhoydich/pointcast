"""the search box, taught: the word map, plus the list of words the door already knows, plus what people typed"""
import sys,numpy as np,re,html,math; from find0 import P,ids,vec,PV,Q,toks,langs,look,VV,RANK,embed
from sklearn.linear_model import LogisticRegression; from sklearn.preprocessing import StandardScaler
IX={x:i for i,x in enumerate(ids)}; IX['clips/for']=IX.get('clips-for')
def load(fs): 
    out=[]
    for f in fs:
        for l in open(f'../{f}/edits.txt',encoding='utf-8'):
            if '\t' in l: q,w=l.rstrip('\n').split('\t')[:2]; W=[IX[x] for x in w.replace(' ','').split(',') if x in IX]; out+= [(q,W)] if W else []
    return out
def fx(q):
    v=vec(q); e=embed(q)[0]; return np.concatenate([v,e[:300]*.5])
def soft(n,rows): 
    T=np.zeros((len(rows),len(P)),np.float32)
    for i,(q,W) in enumerate(rows):
        for r,j in enumerate(W): T[i,j]+=(1,.55,.35)[min(r,2)]
    return T/T.sum(1,keepdims=True)
def score(S,test,name):
    a=b=c=0
    for s,(q,W) in zip(S,test): o=list(np.argsort(-s)); a+=o[0] in W; b+=any(x in W for x in o[:3]); c+=any(x in W for x in o[:6])
    n=len(test); print(f'{name}: first {a/n:.1%} in three {b/n:.1%} in six {c/n:.1%}',flush=True)
def softmax_fit(F,T,w,l2=2e-2,steps=600,lr=.05):
    import jax,jax.numpy as jnp,optax
    F=jnp.asarray(F);T=jnp.asarray(T);w=jnp.asarray(w); p={'W':jnp.zeros((F.shape[1],len(P))),'b':jnp.zeros(len(P))}; o=optax.adam(lr); st=o.init(p)
    L=lambda p:-( (T*jax.nn.log_softmax(F@p['W']+p['b'])).sum(1)*w).sum()/w.sum()+l2*(p['W']**2).sum()/100
    @jax.jit
    def step(p,st): v,g=jax.value_and_grad(L)(p); u,st=o.update(g,st); return optax.apply_updates(p,u),st,v
    for i in range(steps): p,st,v=step(p,st)
    return np.asarray(p['W']),np.asarray(p['b']),float(v)
if __name__=='__main__':
    test=load(['asked']); tr=load(sys.argv[1:] or ['find2']); print(len(tr),'taught',len(test),'asked')
    # what the door already knows, as if somebody had typed it
    kw=[]
    for i,(id_,f,see,n,l,nes,les) in enumerate(P):
        for x in f.split(' '): kw.append((x.replace('_',' '),[i]))
        for x in see.split(' '): kw.append((x,[i]))
        kw+= [(n,[i]),(l,[i]),(nes,[i]),(les,[i]),(n+' '+l,[i])]
    F=np.stack([fx(q) for q,_ in tr]); K=np.stack([fx(q) for q,_ in kw]); E=np.stack([fx(q) for q,_ in test]); Z=E[:,:300]@PV.T; score(Z,test,'map, not taught')
    for l2 in (.003,.01,.03,.1):
        W,b,v=softmax_fit(np.concatenate([F,K]),np.concatenate([soft(0,tr),soft(0,kw)]),np.concatenate([np.ones(len(F)),np.full(len(K),.25)]),l2); S=E@W+b; score(S,test,f'taught l2 {l2} (loss {v:.2f})'); score(S+4*Z,test,'   plus map')
