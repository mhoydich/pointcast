"""one small net for two jobs. words come in as places on the map, squeezed to d numbers; pieces of words come in as a second opinion"""
import sys,time,numpy as np,jax,jax.numpy as jnp,optax; from feats import grams,h32; from table import build,words
MAXW=48; MAXP=420; NP=1<<14
def pack(texts,ix,rng=None):
    W=np.zeros((len(texts),MAXW),np.int32); Q=np.zeros((len(texts),MAXP),np.int32)
    for i,t in enumerate(texts):
        w=words(t,ix)[:MAXW]; W[i,:len(w)]=np.array(w,np.int32)+1; p=list({h32(x)%NP for x in grams(t,(3,4,5),(1,2,3))})[:MAXP]; Q[i,:len(p)]=np.array(p,np.int32)+1
    return W,Q
def init(key,V,d=32,h=32,nout=100):
    k=jax.random.split(key,8); U,S,Vt=np.linalg.svd(np.asarray(V[:20000]-V[:20000].mean(0)),full_matrices=False)
    return dict(P=jnp.asarray(Vt[:d].T*1.5),D=jnp.zeros((len(V)+1,d)),G=jnp.zeros(len(V)+1),A=jax.random.normal(k[0],(3*d,h))*.1,a=jnp.zeros(h),w=jax.random.normal(k[1],(h,2))*.1,b=jnp.zeros(2),pc=jnp.zeros((NP+1,2)),A2=jax.random.normal(k[2],(3*d,h*2))*.1,a2=jnp.zeros(h*2),w2=jax.random.normal(k[3],(h*2,nout))*.05,B2=jax.random.normal(k[4],(d,nout))*.05,b2=jnp.zeros(nout))
def emb(p,V1,g1,W): return (V1[W]@p['P']+p['D'][W])*(g1[W]*jnp.exp(p['G'][W]))[...,None]
def pool(e,mask):
    n=mask.sum(1,keepdims=True); m=(e*mask[...,None]).sum(1)/jnp.sqrt(n+1); big=jnp.where(mask[...,None]>0,e,-9).max(1); lo=jnp.where(mask[...,None]>0,e,9).min(1); z=(n>0); return jnp.concatenate([m,jnp.where(z,big,0),jnp.where(z,lo,0)],-1),m
def care(p,V1,g1,W,Q,mask,pm=1.0):
    x,_=pool(emb(p,V1,g1,W),mask); hh=jnp.tanh(x@p['A']+p['a']); qm=(Q>0); pc=(p['pc'][Q]*qm[...,None]).sum(1)/jnp.sqrt(qm.sum(1,keepdims=True)+1); return hh@p['w']+p['b']+pc*pm
def find(p,V1,g1,W,mask):
    x,m=pool(emb(p,V1,g1,W),mask); return m@p['B2']+jnp.tanh(x@p['A2']+p['a2'])@p['w2']+p['b2']
def train(V,g,cd,fd=None,d=32,h=32,steps=2500,bs=128,seed=0,lr=3e-3,wdD=3e-3,wdpc=1e-3,drop=.15,verbose=False):
    V1=jnp.asarray(np.concatenate([np.zeros((1,300),np.float32),V])); g1=jnp.asarray(np.concatenate([[0],g]).astype(np.float32)); p=init(jax.random.PRNGKey(seed),V,d,h); sch=optax.cosine_decay_schedule(lr,steps); opt=optax.adam(sch); st=opt.init(p); W,Q,Y,wt=cd; rng=np.random.default_rng(seed); pr=wt/wt.sum()
    def loss(p,k,W,Q,Y,fW,fT,fw):
        k1,k2,k3,k4=jax.random.split(k,4); mask=(W>0)*(jax.random.uniform(k1,W.shape)>drop); o=care(p,V1,g1,W,Q*(jax.random.uniform(k2,Q.shape)>.2),mask,(jax.random.uniform(k3,(len(W),1))>.3)); need=Y>0; l=optax.sigmoid_binary_cross_entropy(o[:,0],need.astype(jnp.float32)).mean()+.6*(optax.sigmoid_binary_cross_entropy(o[:,1],(Y==1).astype(jnp.float32))*need).sum()/(need.sum()+1)
        reg=wdD*(p['D']**2).sum(-1)[W].sum(1).mean()+wdD*(p['G'][W]**2).sum(1).mean()+wdpc*(p['pc']**2).sum()+1e-4*((p['P']**2).sum()+(p['A']**2).sum()+(p['A2']**2).sum()+(p['w2']**2).sum()+(p['B2']**2).sum())
        if fd is not None:
            fm=(fW>0)*(jax.random.uniform(k4,fW.shape)>drop); lo=jax.nn.log_softmax(find(p,V1,g1,fW,fm)); l=l+(-(fT*lo).sum(-1)*fw).mean()+wdD*(p['D']**2).sum(-1)[fW].sum(1).mean()
        return l+reg
    @jax.jit
    def step(p,st,k,*a): v,gr=jax.value_and_grad(loss)(p,k,*a); u,st=opt.update(gr,st); return optax.apply_updates(p,u),st,v
    key=jax.random.PRNGKey(seed+7); t=time.time()
    for i in range(steps):
        j=rng.choice(len(W),bs,p=pr); key,k=jax.random.split(key); 
        if fd is not None: f=rng.choice(len(fd[0]),bs,p=fd[2]/fd[2].sum()); a=(fd[0][f],fd[1][f],np.ones(bs,np.float32))
        else: a=(W[:2],np.zeros((2,100),np.float32),np.zeros(2,np.float32))
        p,st,v=step(p,st,k,W[j],Q[j],Y[j],*a)
        if verbose and i%500==499: print(i+1,float(v),round(time.time()-t),flush=True)
    return p,V1,g1
def ask_care(p,V1,g1,W,Q): return np.asarray(care(p,V1,g1,jnp.asarray(W),jnp.asarray(Q),(jnp.asarray(W)>0).astype(jnp.float32)))
def ask_find(p,V1,g1,W): return np.asarray(find(p,V1,g1,jnp.asarray(W),(jnp.asarray(W)>0).astype(jnp.float32)))
