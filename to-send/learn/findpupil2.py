"""the small one for the page: a hundred thousand words share three thousand places, each place points at a few presents. learns from the big ones' marks"""
import sys,time,pickle,unicodedata,json,numpy as np,jax,jax.numpy as jnp,optax
exec(open('findpq.py').read().split("run(np.arange(len(ks)),C,'all")[0])
PL=int(sys.argv[1]) if len(sys.argv)>1 else 3000; KEEP=int(sys.argv[2]) if len(sys.argv)>2 else 16; t0=time.time()
# what an emoji is called is a good guess at what it means
em={}
for a,b_ in ((0x1F300,0x1FAFF),(0x2600,0x27BF),(0x2B00,0x2BFF)):
    for c in range(a,b_+1):
        try: n=unicodedata.name(chr(c)).lower()
        except ValueError: continue
        n=' '.join(w for w in re.findall('[a-z]+',n) if w not in ('face','with','sign','symbol','black','white','heavy','emoji','modifier','and','of','smiling'))
        if n: em[chr(c)]=n
ek=list(em); EV=np.stack([vec(em[k],['en']) for k in ek])*1.6; ks=ks+ek; V=np.concatenate([V,EV]); C=V@W; C-=C.mean(1,keepdims=True); N=np.linalg.norm(V,axis=1); EM=re.compile('['+re.escape(''.join(ek))+']')
ix={k:j for j,k in enumerate(ks)}
def toks2(q): return (words(q,ix)+[ix[c] for c in EM.findall(q)])[:40]
from sklearn.cluster import MiniBatchKMeans
g=np.linalg.norm(C,axis=1); Y=C/(g[:,None]+1e-6); km=MiniBatchKMeans(PL,random_state=0,n_init=1,batch_size=8192,max_iter=80).fit(Y,sample_weight=np.sqrt(g)); L=km.labels_; M=np.zeros((PL,len(P)),np.float32); np.add.at(M,L,C); M/=np.bincount(L,minlength=PL)[:,None]+1e-6; s=np.clip((C*M[L]).sum(1)/((M[L]**2).sum(1)+1e-9),.2,2.5); ST=np.array([.4,.8,1.2,1.8]); sq=np.abs(s[:,None]-ST).argmin(1); print('places',PL,round(time.time()-t0),flush=True)
def pk(rows):
    A=np.zeros((len(rows),40),np.int32); B=np.zeros((len(rows),40),np.float32); D=np.zeros(len(rows),np.float32)
    for i,q in enumerate(rows): w=toks2(q); A[i,:len(w)]=L[w]; B[i,:len(w)]=ST[sq[w]]; D[i]=np.sqrt((N[w]**2).sum())+.35 if w else 1
    return A,B,D
T,MK=pickle.load(open('/tmp/fpool.pkl','rb')); PA=pk(T); TE=pk([q for q,_ in test]); TR=pk([q for q,_ in tr]); TT=soft(0,tr); print(len(T),'variations ready',round(time.time()-t0),flush=True)
def fitM(M,b,steps,lr,mask=None,tau=1.0):
    p={'M':jnp.asarray(M),'b':jnp.asarray(b)}; opt=optax.adam(optax.cosine_decay_schedule(lr,steps)); st=opt.init(p); mk=1. if mask is None else jnp.asarray(mask); P0=[jnp.asarray(x) for x in PA]; Q0=jnp.asarray(np.exp(MK)); P1=[jnp.asarray(x) for x in TR]; Q1=jnp.asarray(TT); M0=jnp.asarray(M)
    out=lambda p,A,B,D:((p['M']*mk)[A]*B[...,None]).sum(1)/D[:,None]+p['b']
    def loss(p,i,j): return -(Q0[i]*jax.nn.log_softmax(out(p,*[x[i] for x in P0]))).sum(1).mean()-.5*(Q1[j]*jax.nn.log_softmax(out(p,*[x[j] for x in P1]))).sum(1).mean()+3e-5*((p['M']-M0)**2).sum()
    @jax.jit
    def step(p,st,i,j): v,gr=jax.value_and_grad(loss)(p,i,j); u,st=opt.update(gr,st); return optax.apply_updates(p,u),st,v
    rng=np.random.default_rng(0)
    for n in range(steps): p,st,v=step(p,st,jnp.asarray(rng.integers(0,len(T),256)),jnp.asarray(rng.integers(0,len(tr),128)))
    return np.asarray(p['M']*mk),np.asarray(p['b']),float(v)
def ev(M,b,nm): A,B,D=TE; S=(M[A]*B[...,None]).sum(1)/D[:,None]+b; score(S,test,nm); return S
ev(M,b,'before learning'); M1,b1,v=fitM(M,b,2500,.01); ev(M1,b1,f'after learning ({v:.2f}, {time.time()-t0:.0f}s)'); pickle.dump(dict(M1=M1,b1=b1,L=L,sq=sq,N=N,ks=ks,ek=ek,g=g,R=np.concatenate([R,np.full(len(ek),50.)])),open('/tmp/find-dense.pkl','wb'))
def steps(M,b,bits,rounds=1500,lr=.004):
    # learn again while already standing on the steps it will have to stand on
    p={'M':jnp.asarray(M),'b':jnp.asarray(b)}; opt=optax.adam(optax.cosine_decay_schedule(lr,rounds)); st=opt.init(p); k=(1<<(bits-1))-1; sc=float(np.quantile(np.abs(M),.999))/k; P0=[jnp.asarray(x) for x in PA]; Q0=jnp.asarray(np.exp(MK)); P1=[jnp.asarray(x) for x in TR]; Q1=jnp.asarray(TT)
    q=lambda m:m+jax.lax.stop_gradient(jnp.clip(jnp.round(m/sc),-k,k)*sc-m); out=lambda p,A,B,D:(q(p['M'])[A]*B[...,None]).sum(1)/D[:,None]+p['b']
    def loss(p,i,j): return -(Q0[i]*jax.nn.log_softmax(out(p,*[x[i] for x in P0]))).sum(1).mean()-.5*(Q1[j]*jax.nn.log_softmax(out(p,*[x[j] for x in P1]))).sum(1).mean()
    @jax.jit
    def step(p,st,i,j): v,gr=jax.value_and_grad(loss)(p,i,j); u,st=opt.update(gr,st); return optax.apply_updates(p,u),st,v
    rng=np.random.default_rng(1)
    for n in range(rounds): p,st,v=step(p,st,jnp.asarray(rng.integers(0,len(T),256)),jnp.asarray(rng.integers(0,len(tr),128)))
    m=np.clip(np.round(np.asarray(p['M'])/sc),-k,k); return m.astype(np.int8),sc,np.asarray(p['b'])
for bits in (3,4,5):
    m,sc,bb=steps(M1,b1,bits); ev(m*sc,bb,f'{bits} bits each, {PL*len(P)*bits//8//1024} KB ({time.time()-t0:.0f}s)'); print('   zeros',(m==0).mean().round(2),flush=True); pickle.dump((m,sc,bb),open(f'/tmp/find-m{bits}.pkl','wb'))
