# Spring. One plant per artist. The first to arrive are nearest you. Everything about a plant's shape comes from its address.
import json,numpy as np,hashlib,cv2
from scipy.spatial import cKDTree
P=json.load(open('fx.json'));N=len(P);COL=json.load(open('fx_colors.json'));rng=np.random.default_rng(20211103)
Y0,Y1=1560.,5740.;XL,XR=60.,4740.
def sc(y): return .285+.715*np.clip((y-Y0)/(Y1-Y0),0,1.08)
# clear ground: the bare earth at the front, and a path in to it
CLR=np.array([3390.,5760.]);CA,CB=860.,330.
def bare(X,k=1.): return ((X[:,0]-CLR[0])/(CA*k))**2+((X[:,1]-CLR[1])/(CB*k))**2<1
yy=np.linspace(Y0,Y1,4000);w=1/sc(yy)**2;cdf=np.cumsum(w);cdf/=cdf[-1]
X=np.stack([rng.uniform(XL,XR,N*2),np.interp(rng.random(N*2),cdf,yy)],-1);X=X[~bare(X,1.05)][:N];assert len(X)==N
def ridge(x): return 1540+70*np.sin(x/900.+.6)+34*np.sin(x/370.+2)-120*np.exp(-((x-3900)/900)**2)
for it in range(260):
    s=sc(X[:,1]);U=np.stack([X[:,0],X[:,1]],-1);t=cKDTree(U);pr=t.query_pairs(150,output_type='ndarray');a,b=pr[:,0],pr[:,1];v=U[a]-U[b];q=np.hypot(v[:,0],v[:,1])+1e-6;need=112*(s[a]+s[b])/2;m=np.clip(need-q,0,None)*.22;u=v/q[:,None]*m[:,None];D=np.zeros_like(X);np.add.at(D,a,u);np.add.at(D,b,-u);n=np.linalg.norm(D,axis=1,keepdims=True);X+=D*np.minimum(1,14/np.maximum(n,1e-6))
    X[:,0]=np.clip(X[:,0],XL+rng.uniform(0,20,N),XR-rng.uniform(0,20,N));top=ridge(X[:,0])+18;X[:,1]=np.where(X[:,1]<top,X[:,1]+(top-X[:,1])*.5,X[:,1]);X[:,1]=np.minimum(X[:,1],Y1+90)
    e=bare(X,1.02);d=(X[e]-CLR)/[CA,CB];r=np.linalg.norm(d,axis=1,keepdims=True)+1e-6;X[e]=X[e]+(CLR+d/r*np.array([CA,CB])*1.03-X[e])*.4
key=X[:,1]+rng.normal(0,70,N)*sc(X[:,1]);o=np.argsort(-key);X=X[o]     # first come, front row
WILD=[(224,74,60),(238,150,48),(242,204,70),(206,92,150),(150,104,196),(92,120,210),(236,130,150),(120,160,220)]
# drifts: people who arrived around the same time settle near colours like their own
def hue(p):
    c=COL.get(p['a'])
    if c is None: r=np.random.default_rng(int(hashlib.sha256(p['a'].encode()).hexdigest()[:14],16));r.choice(10,p=[.15,.16,.12,.15,.09,.10,.07,.07,.05,.04]);c=[WILD[r.integers(len(WILD))]]
    if c[0] is None: return -1.+rng.random()*.5
    r,g,b=[v/255 for v in c[0]];mx,mn=max(r,g,b),min(r,g,b);d=mx-mn+1e-9;h=((g-b)/d%6 if mx==r else (b-r)/d+2 if mx==g else (r-g)/d+4)/6;return (h+.12)%1
def field(X):
    r=np.random.default_rng(77);v=np.zeros(len(X))
    for k in range(26): f=r.uniform(.6,3.4);t=r.uniform(0,2*np.pi);S=sc(X[:,1]);u=(X[:,0]-2400)/(900*S);w=-2.6*np.log(S);v+=np.cos(f*(np.cos(t)*u+np.sin(t)*w)*2.1+r.uniform(0,6.283))/f**.35
    return v
Fv=field(X)+rng.normal(0,.85,N);HU=np.array([hue(p) for p in P]);new=X.copy();BND=330
for a in range(0,N,BND):
    ix=np.arange(a,min(N,a+BND));pos=ix[np.argsort(Fv[ix])];per=ix[np.argsort(HU[ix])];new[per]=X[pos]
X=new
rows=[]
for i,p in enumerate(P):
    h=np.random.default_rng(int(hashlib.sha256(p['a'].encode()).hexdigest()[:14],16));c=COL.get(p['a']);kind=int(h.choice(10,p=[.15,.16,.12,.15,.09,.10,.07,.07,.05,.04]));white=0
    if c is None: a=np.array(WILD[h.integers(len(WILD))]);b=a
    elif c[0] is None: white=1;a=np.array([240,238,232]);b=np.array([206,206,222]);kind=int(h.choice([1,3,4,7,0,8],p=[.42,.20,.14,.08,.08,.08]))
    else: a,b=np.array(c[0]),np.array(c[1])
    s=float(sc(X[i,1]));n=p['n'];heads=1 if n<2 else 2 if n<4 else 3 if n<9 else 4 if n<22 else 5 if n<60 else 6;R=s*min(31+4.6*np.log2(1+p['days']),54)
    rows.append([X[i,0],X[i,1],s,R,kind,heads,*a,*b,white,h.uniform(.55,1),h.uniform(-1,1),h.uniform(200,430)*s,h.integers(1,1<<23)])
A=np.array(rows,np.float32)
import fxcolor as fc
def soften(c,white):   # petals, not pixels: lighter, a little less loud
    L=fc.ok(np.asarray(c,float));ch=np.hypot(L[:,1],L[:,2]);t=np.minimum(1,.172/np.maximum(ch,1e-6))*.96;L[:,0]=np.clip(L[:,0]*.62+.315,.60,.88);L[:,1]*=t;L[:,2]*=t
    v=((L@fc.I2.T)**3)@fc.I1.T;v=np.clip(v,0,1);v=255*np.where(v<=.0031308,12.92*v,1.055*v**(1/2.4)-.055);return np.where(white[:,None]>0,c,v)
A[:,6:9]=soften(A[:,6:9],A[:,12]);A[:,9:12]=soften(A[:,9:12],A[:,12])
B=[];M=30000;by=np.interp(rng.random(M*2),cdf,yy)+rng.uniform(0,260,M*2);bx=rng.uniform(-20,4820,M*2);bl=np.stack([bx,by],-1);keepb=(~bare(bl,1.0))&(by>ridge(bx)+10)&(by<6080);bl=bl[keepb][:M]
for x,y in bl: q=float(sc(y));B.append([x,y,q,0,-1,0,*([0]*7),rng.random(),rng.uniform(-1,1),rng.uniform(90,310)*q,rng.integers(1,1<<23)])
A=np.concatenate([A,np.array(B,np.float32)]);A[:,1]=np.maximum(A[:,1],0);dr=np.argsort(A[:,1]+np.where(A[:,4]<0,A[:,15]*.55,0),kind='stable');A[dr].tofile('meadow.bin')
# one shoot for every wallet that has sent or received an fxhash print since the site closed (788, counted Dec 23)
NS=788;SH=[]
for tries in range(400000):
    if len(SH)==NS: break
    p=np.array([rng.uniform(CLR[0]-CA,CLR[0]+CA),rng.uniform(CLR[1]-CB*.86,5984)])
    if not bare(p[None],.955)[0] or p[0]>4770: continue
    k=1-.42*tries/400000;L=np.array(SH[-NS:]).reshape(-1,2)
    if len(L) and (np.hypot(L[:,0]-p[0],(L[:,1]-p[1])*1.75)<37*k).any(): continue
    SH.append(p)
assert len(SH)==NS,len(SH)
SH=np.array(sorted(SH,key=lambda p:p[1]),np.float32);SH.tofile('shoots.bin')
np.save('meadow_xy.npy',X);s=sc(X[:,1]);t=cKDTree(X);q,_=t.query(X,k=2);print(N,'plants; nearest neighbour / head size, 1st pct',np.percentile(q[:,1]/A[:N,3],[1,10,50]).round(2),'| heads outside sheet',int(((X<0)|(X>[4800,6000])).any(1).sum()),'| white',int(A[:N,12].sum()))
z=.2;im=np.full((1200,960,3),240,np.uint8)
for r in A[dr][A[dr][:,4]>=0]: cv2.circle(im,(int(r[0]*z),int(r[1]*z)),max(2,int(r[3]*z)),(int(r[8]),int(r[7]),int(r[6])),-1,cv2.LINE_AA)
cv2.ellipse(im,(int(CLR[0]*z),int(CLR[1]*z)),(int(CA*z),int(CB*z)),0,0,360,(60,90,130),2);cv2.imwrite('mlay.png',im)
