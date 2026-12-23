# Winter. One patch per person, sewn on in the order they arrived: down the right-hand strip first, the way Japanese reads.
import json,numpy as np,colorsys,hashlib,sys,subprocess,cv2
P=json.load(open('bidou.json'));R={r[0]:r for r in json.load(open('bidou_rgb.json'))};N=len(P)
def lin(c): c=c/255.;return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
M1=np.array([[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]]);M2=np.array([[.2104542553,.7936177850,-.0040720468],[1.9779984951,-2.4285922050,.4505937099],[.0259040371,.7827717662,-.8086757660]]);I1=np.linalg.inv(M1);I2=np.linalg.inv(M2)
ok=lambda c:np.cbrt(lin(np.asarray(c,float))@M1.T)@M2.T
def rgb(l):
    c=((l@I2.T)**3)@I1.T;c=np.clip(c,0,1);return 255*np.where(c<=.0031308,12.92*c,1.055*c**(1/2.4)-.055)
def palette(hx):
    px=np.array([int(hx[i:i+2],16) for i in range(0,384,2)]).reshape(-1,3);u,n=np.unique(px,axis=0,return_counts=True);L=ok(u);o=np.argsort(-n);out=[]
    for i in o:
        for q in out:
            if np.linalg.norm((L[i]-q[0])*[1,2,2])<.10: q[1]+=n[i];break
        else: out.append([L[i],n[i]])
    out.sort(key=lambda q:-q[1]*(1+6*np.hypot(q[0][1],q[0][2])));r=[]
    for l,_ in out[:4]:   # what cloth can hold: not neon, not pure black
        c=np.hypot(l[1],l[2]);hq=np.degrees(np.arctan2(l[2],l[1]))%360;t=min(.86,(.080 if 150<hq<222 else .100 if 118<hq<=150 else .122)/max(c,1e-6));r.append([int(round(v)) for v in rgb(np.array([np.clip(l[0],.25,.90),l[1]*t,l[2]*t]))])
    while len(r)<3: r.append(r[-1])
    return r[:4]
w=np.array([1+.62*min(np.log2(p['days']),4.2) for p in P]+[2.2]);cum=np.r_[0,np.cumsum(w)];rng=np.random.default_rng(220220)
BW,BH=3900.,4640.;cells=[None]*(N+1)
def cut(a,b,x0,y0,x1,y1):
    if b-a==1: cells[a]=(x0,y0,x1,y1);return
    ww,hh=x1-x0,y1-y0;t=cum[b]-cum[a];tgt=cum[a]+t*(.5+rng.uniform(-.17,.17) if b-a>3 else .5);m=int(np.clip(np.searchsorted(cum,tgt),a+1,b-1));fr=(cum[m]-cum[a])/t
    vert=ww>hh*rng.uniform(.82,1.28)
    if vert: c=x1-ww*fr;cut(a,m,c,y0,x1,y1);cut(m,b,x0,y0,c,y1)   # earlier people to the right
    else: c=y0+hh*fr;cut(a,m,x0,y0,x1,c);cut(m,b,x0,c,x1,y1)
K=5;b=[0]+[int(np.searchsorted(cum,cum[-1]*k/K)) for k in range(1,K)]+[N+1];x=BW
for k in range(K):
    ww=BW*(cum[b[k+1]]-cum[b[k]])/cum[-1];cut(b[k],b[k+1],x-ww,0,x,BH);x-=ww
dye=[(24,32,62),(34,50,96),(46,70,126),(70,98,152),(104,134,180),(150,176,200),(58,54,62),(108,88,74),(206,200,184)];pr=np.array([.13,.21,.21,.15,.09,.06,.06,.05,.04])
out=[]
for i in range(N+1):
    x0,y0,x1,y1=cells[i];h=np.random.default_rng(int(hashlib.sha256((P[i]['a'] if i<N else 'next').encode()).hexdigest()[:12],16));C=palette(R[P[i]['id']][2]) if i<N else [[228,224,210]]*3
    base=dye[h.choice(9,p=pr)];kind=int(h.choice(8,p=[.15,.18,.17,.16,.09,.10,.08,.07]));own=h.random()<.36
    if i==N: kind,own,base=0,False,(230,227,214)
    b0=(np.array(C[0])*.74+np.array(dye[2])*.26) if own else np.array(base)
    out.append([x0,y0,x1,y1,h.uniform(-.022,.022),kind,*b0,*C[0 if not own else 1],*C[1 if not own else 2],int(h.integers(1,1<<30)),int(h.choice(4,p=[.62,.16,.12,.10]))])
json.dump(dict(BW=BW,BH=BH,cells=[list(c) for c in cells]),open('boro_cells.json','w'))
with open('boro.txt','w') as f:
    f.write(f'{BW} {BH} {N+1}\n')
    for r in out: f.write(' '.join(f'{v:.3f}' if isinstance(v,float) else str(int(v)) for v in map(lambda v:float(v) if isinstance(v,(float,np.floating)) else int(v),r))+'\n')
s=np.array([(c[2]-c[0],c[3]-c[1]) for c in cells]);print(N,'patches; smallest side',round(s.min(),1),'median',np.median(s).round(1),'largest',s.max().round(1),'aspect max',round((s.max(1)/s.min(1)).max(),2))
