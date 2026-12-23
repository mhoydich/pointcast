# Autumn. A web, one drop of dew per person, laid from the outside in, the way an orb weaver lays its spiral.
import json,numpy as np
OUR={'tz1UWibBbQXvuSkThsLUGAaL4R5j7X3PSCKj','tz1ZAf6Jth6P5QpvKLaj8cEstPrcrb8hLeeQ'}
P=[p for p in json.load(open('hen.json')) if p['a'] not in OUR];N=len(P);rng=np.random.default_rng(20211111)
HX,HY=2480.,2740.
A=np.array([(-250,-2440),(1230,-2150),(2050,-1010),(2160,480),(1660,1900),(380,2560),(-1030,2360),(-1960,1260),(-2170,-240),(-1600,-1700)],float)
th=np.arctan2(A[:,1],A[:,0]);o=np.argsort(th);A=A[o];th=th[o]
def Lf(t):   # how far the frame is in direction t
    t=(np.asarray(t)+np.pi)%(2*np.pi)-np.pi;k=np.searchsorted(th,t)%len(th);p,q=A[k-1],A[k];d=np.stack([np.cos(t),np.sin(t)],-1);e=q-p;den=d[...,0]*(-e[...,1])+d[...,1]*e[...,0]
    r=(p[...,0]*(-e[...,1])+p[...,1]*e[...,0])/den;m=np.linalg.norm((d*r[...,None])-p,axis=-1)/np.linalg.norm(e,axis=-1);return r*(1-.050*4*m*(1-m))
NR=54;ra=np.linspace(-np.pi,np.pi,NR,endpoint=False)+rng.uniform(-.32,.32,NR)*2*np.pi/NR;ra.sort();rl=Lf(ra);u=np.stack([np.cos(ra),np.sin(ra)],-1)
r=3.3+.95*np.log2([p['days'] for p in P]);r=np.minimum(r,11.2)*rng.uniform(.93,1.07,N)
lo_,hi_=.075,.978;SUB=5
def spiral(T):
    n=int(T*NR)+1;k=np.arange(n);rho=hi_-(hi_-lo_)*k/n;d=(hi_-lo_)/T;rho=rho+rng.normal(0,.055*d,n)
    K=k%NR;Q=u[K]*(rho*rl[K])[:,None];a,b=Q[:-1],Q[1:];t=np.linspace(0,1,SUB,endpoint=False)[None,:,None];c=np.linalg.norm(b-a,axis=1)[:,None];flat=np.abs(b-a)[:,0:1]/np.maximum(c,1);S=a[:,None]+(b-a)[:,None]*t;S[...,1]+=(.075*c*flat)*(4*t[...,0]*(1-t[...,0]));return S.reshape(-1,2)
def length(T): 
    global rng;s=rng;rng=np.random.default_rng(5);S=spiral(T);rng=s;return np.hypot(*np.diff(S,axis=0).T).sum(),S
need=lambda g:(2*r+g).sum()
T=88.
for _ in range(30):
    l,S=length(T);mean=rl.mean();dT=(hi_-lo_)*mean/T;g=(l-(2*r).sum())/N
    if abs(g-3.1)<.02: break
    T*=((2*r).sum()+3.1*N)/l
print('turns',round(T,1),'turn spacing',round(dT,1),'px, gap between drops',round(g,2),'thread',round(l/1000),'k px')
s=np.r_[0,np.cumsum(np.hypot(*np.diff(S,axis=0).T))];w=2*r+g;c=np.cumsum(w)-w/2;c*=s[-1]/w.sum();X=np.stack([np.interp(c,s,S[:,0]),np.interp(c,s,S[:,1])],-1);X[:,1]+=r*.30;X+=rng.normal(0,.5,X.shape);X+=[HX,HY]
gold=np.array([p['t'][:10]=='2021-11-12' for p in P]);hr=np.array([int(p['t'][11:13]) for p in P]);gi=np.nonzero(gold)[0];q=X[gi]-[HX,HY];rg=np.linalg.norm(q,axis=1)/Lf(np.arctan2(q[:,1],q[:,0]));print('gold',gold.sum(),'at',rg.mean().round(4),'of the way out; spread',(X[gi].max(0)-X[gi].min(0)).round())
np.column_stack([X,r,hr,gold]).astype(np.float32).tofile('dew_drops.bin');tt=np.linspace(-np.pi,np.pi,4097);Lf(tt).astype(np.float32).tofile('dew_L.bin')
seg=[]
Sg=S+[HX,HY];seg+= [[*Sg[i],*Sg[i+1],.62,.62] for i in range(len(Sg)-1)]
for k in range(NR):   # radials, a little slack
    e=u[k]*rl[k]*1.0;pts=[np.array([HX,HY])+e*t+np.array([-u[k][1],u[k][0]])*10*np.sin(np.pi*t)*rng.uniform(-1,1)+np.array([0,14*np.sin(np.pi*t)*abs(u[k][0])]) for t in np.linspace(.018,1,26)];seg+=[[*pts[i],*pts[i+1],.95,.95] for i in range(25)]
F=np.linspace(-np.pi,np.pi,900);FP=np.stack([np.cos(F),np.sin(F)],-1)*Lf(F)[:,None]+[HX,HY];seg+=[[*FP[i],*FP[i+1],1.5,1.5] for i in range(899)]
for t in range(5):    # the untidy knot at the hub
    f=.018+.0105*t;a=np.linspace(0,2*np.pi,NR//2+1)+t*.3;pp=np.stack([np.cos(a)*2260*f*(1+.10*np.sin(3*a+t)),np.sin(a)*2350*f*(1+.10*np.cos(2*a+t))],-1)+[HX,HY];seg+=[[*pp[i],*pp[i+1],.8,.8] for i in range(len(pp)-1)]
hold={0:None};ends=[]
def tie(i,tx,ty): p=A[i]+[HX,HY];ends.append((p,np.array([tx,ty],float)))
br=[];leaf=[]
def branch(pts,w0,w1,n=60):
    pts=np.array(pts,float);t=np.linspace(0,len(pts)-1,n);from scipy.interpolate import CubicSpline as CS;B=CS(np.arange(len(pts)),pts)(t);B+=np.cumsum(rng.normal(0,1.5,B.shape),0)*.8;ww=np.linspace(w0,w1,n)*(1+.10*np.sin(np.arange(n)*.9));br.extend([[*B[i],*B[i+1],ww[i],ww[i+1]] for i in range(n-1)]);return B
B1=branch([(-80,640),(420,470),(980,360),(1620,190),(2330,150),(3050,250),(3620,190),(4150,300)],30,5,90);B2=branch([(4880,470),(4730,1180),(4722,1880),(4672,2620),(4726,3380),(4660,4180),(4700,4860)],24,4,90)
tw=[branch([B1[24],B1[24]+[110,-120],B1[24]+[190,-290]],10,3,14),branch([B1[44],B1[44]+[170,-60],B1[44]+[330,-150]],9,3,14),branch([B1[60],B1[60]+[150,110],B1[60]+[330,150]],8,2.5,14),branch([B1[12],B1[12]+[-30,170],B1[12]+[40,330]],10,3,14),branch([B2[30],B2[30]+[-60,120],B2[30]+[-40,270]],7,2.5,12),branch([B2[70],B2[70]+[-90,110],B2[70]+[-150,250]],7,2.5,12)]
def leaves(B,idx,ln,sp=1.):
    for i in idx:
        p=B[min(i,len(B)-1)];a=np.pi/2+rng.uniform(-.75,.75);l=rng.uniform(*ln);leaf.append([p[0]+np.cos(a)*l*.62,p[1]+np.sin(a)*l*.62,l*.52,l*rng.uniform(.19,.27),a+np.pi,rng.integers(0,6),p[0],p[1]])
leaves(B1,[5,9,15,20,28,33,37,41,48,52,57,63,68,72,77,82,86,89],(150,250));leaves(B2,[8,14,22,27,38,47,55,63,75,84,89],(120,190))
for t in tw: leaves(t,[len(t)//2,len(t)-1],(120,210))
for x,y,a in((3960,5560,.5),(3240,5790,2.5),(4500,5330,1.2),(1850,5720,-.3)): leaf.append([x,y,88,40,a,rng.integers(0,6),-1,-1])
keep=[]
for l in leaf:   # nobody's drop gets covered
    d=np.array([l[0]-HX,l[1]-HY]);tip=np.array([l[0]+np.cos(l[4]+np.pi)*l[2]-HX,l[1]+np.sin(l[4]+np.pi)*l[2]-HY]);ok_=all(np.hypot(*v)>Lf(np.arctan2(v[1],v[0]))*1.012+l[3]*.4 for v in(d,tip))
    if ok_: keep.append(l)
leaf=keep
near=lambda B,p:B[np.argmin(np.hypot(*(B-p).T))]
for i in range(len(A)):
    p=A[i]+[HX,HY]
    q=near(B1,p) if p[1]<1300 and p[0]<4000 else near(B2,p) if p[0]>4100 else p+A[i]/np.linalg.norm(A[i])*rng.uniform(620,900)
    m=(p+q)/2+[0,np.hypot(*(q-p))*.02];seg+=[[*p,*m,1.5,1.5],[*m,*q,1.5,1.3]]
np.array(seg,np.float32).tofile('dew_seg.bin');np.array(br,np.float32).tofile('dew_br.bin');np.array(leaf,np.float32).tofile('dew_leaf.bin')
json.dump(dict(x=X[:,0].round(1).tolist(),y=X[:,1].round(1).tolist()),open('dew_xy.json','w'));print(N,'drops',len(seg),'threads',len(leaf),'leaves; off sheet',int(((X<0)|(X>[4800,6000])).any(1).sum()))
