"""the big one for the search box: word map, pieces, a little net, several of them. learns from what people typed and from the words the door already knows"""
import os; FT=os.environ.get('FIND_TRAIN','find2 find2b find3').split()
import sys,time,numpy as np,jax,jax.numpy as jnp,optax,pickle; from find1 import *; from feats import grams,h32; from emb import embed
NB=1<<15; MP=300
def raw(q): 
    return np.concatenate([vec(q),embed(q)[0]]).astype(np.float32)
def pcs(rows): 
    Q=np.zeros((len(rows),MP),np.int32)
    for i,t in enumerate(rows): p=list({h32(x)%NB for x in grams(t,(3,4,5),(1,2))})[:MP]; Q[i,:len(p)]=np.array(p,np.int32)+1
    return Q
def kwrows():
    kw=[]
    for i,(id_,f,see,n,l,nes,les) in enumerate(P):
        for x in f.split(' '): kw.append((x.replace('_',' '),[i]))
        for x in see.split(' '): kw.append((x,[i]))
        kw+= [(n,[i]),(l,[i]),(nes,[i]),(les,[i]),(n+' '+l,[i])]*2
    return [k for k in kw if k[0].strip()]
def netfit(F,Q,T,w,h=128,steps=1500,bs=192,lr=2e-3,drop=.35,wd=2e-4,wp=2e-3,seed=0):
    k=jax.random.split(jax.random.PRNGKey(seed),4); D=F.shape[1]; p=dict(A=jax.random.normal(k[0],(D,h))/np.sqrt(D),a=jnp.zeros(h),B=jax.random.normal(k[1],(h,len(P)))*.03,b=jnp.zeros(len(P)),L=jnp.zeros((D,len(P))),pc=jnp.zeros((NB+1,len(P))))
    F=jnp.asarray(F);Q=jnp.asarray(Q);T=jnp.asarray(T); opt=optax.adam(optax.cosine_decay_schedule(lr,steps)); st=opt.init(p); rng=np.random.default_rng(seed); pr=w/w.sum()
    def out(p,F,Q,k=None):
        if k is not None: k1,k2,k3=jax.random.split(k,3); F=F*(jax.random.uniform(k1,F.shape)>drop)/(1-drop); Q=Q*(jax.random.uniform(k2,Q.shape)>.3)
        z=jnp.tanh(F@p['A']+p['a']); 
        if k is not None: z=z*(jax.random.uniform(k3,z.shape)>drop)/(1-drop)
        m=(Q>0); return z@p['B']+F@p['L']+p['b']+(p['pc'][Q]*m[...,None]).sum(1)/jnp.sqrt(m.sum(1,keepdims=True)+1)
    def loss(p,F,Q,T,k): return -(T*jax.nn.log_softmax(out(p,F,Q,k))).sum(1).mean()+wd*((p['A']**2).sum()+(p['B']**2).sum())+wd*3*(p['L']**2).sum()+wp*(p['pc'][Q]**2).sum(-1).sum(-1).mean()
    @jax.jit
    def step(p,st,j,k): v,g=jax.value_and_grad(loss)(p,F[j],Q[j],T[j],k); u,st=opt.update(g,st); return optax.apply_updates(p,u),st,v
    key=jax.random.PRNGKey(seed+99)
    for i in range(steps): key,kk=jax.random.split(key); p,st,v=step(p,st,jnp.asarray(rng.choice(len(w),bs,p=pr)),kk)
    f=jax.jit(lambda F,Q:out(p,F,Q)); return lambda F_,Q_: np.concatenate([np.asarray(f(jnp.asarray(F_[i:i+512]),jnp.asarray(Q_[i:i+512]))) for i in range(0,len(F_),512)]),float(v)
class Finder:
    def __init__(s,tr,kw,seeds=3,kwt=.12,**o):
        al=tr+kw; F=np.stack([raw(q) for q,_ in al]); s.mu=F.mean(0); s.sd=F.std(0)+1e-3; Q=pcs([q for q,_ in al]); T=soft(0,al); w=np.concatenate([np.ones(len(tr)),np.full(len(kw),kwt)]); s.f=[netfit((F-s.mu)/s.sd,Q,T,w,seed=i,**o)[0] for i in range(seeds)]
    def __call__(s,texts): F=(np.stack([raw(q) for q in texts])-s.mu)/s.sd; Q=pcs(texts); return np.mean([np.asarray(jax.nn.log_softmax(f(F,Q))) for f in s.f],0)
if __name__=='__main__':
    tr=load(FT); test=load(['asked']); kw=kwrows(); print(len(tr),len(kw)); rng=np.random.default_rng(0); idx=rng.permutation(len(tr)); va=[tr[i] for i in idx[:300]]; tt=[tr[i] for i in idx[300:]]
    for o in (dict(),dict(drop=.5),dict(h=256,steps=2500),dict(kwt=.3),dict(wp=5e-4)):
        t=time.time(); f=Finder(tt,kw,seeds=1,**o); score(f([q for q,_ in va]),va,f'{o} held back ({time.time()-t:.0f}s)')
    f=Finder(tr,kw,seeds=4); S=f([q for q,_ in test]); score(S,test,'ASKED, four together'); Z=np.stack([vec(q) for q,_ in test])@PV.T; score(S+2*Z,test,'ASKED, plus map')
