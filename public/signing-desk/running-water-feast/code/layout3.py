import json,heapq,numpy as np,cv2
from scipy.spatial import cKDTree
W,H=4800,6000;R=104.;k=.1;w,h=int(W*k),int(H*k);rng=np.random.default_rng(20210712)
P=[p for p in json.load(open('people.json')) if p['t']<'2026-11'];col={p['a']:p for p in json.load(open('bowls.json'))}
back=[p for p in P if p['days']>1];seat={p['a']:i for i,p in enumerate(back)}
ent=[]
for p in P:
    if p['a'] in seat:
        i=seat[p['a']]
        if i%10==min(4,len(back)-1-(i//10)*10): ent.append(('T',i//10,p['t']))
    else: ent.append(('D',p['a'],p['t']))
kind=np.array([e[0]=='T' for e in ent]);flood=np.array([e[2][:7] in('2023-08','2023-09') for e in ent]);n=len(ent)
# ---- the banks
def cr(P,m=40):
    P=np.array(P,float);P=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(P)-2):
        t=np.linspace(0,1,m,endpoint=False)[:,None];a,b,c,d=P[i-1:i+3];o.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t**2+(-a+3*b-3*c+d)*t**3))
    return np.vstack(o+[P[-2:-1]])
up=cr([(.875,.100,.062),(.68,.097,.067),(.42,.103,.069),(.215,.135,.070),(.145,.212,.064),(.31,.278,.070),(.56,.278,.071),(.79,.308,.072),(.85,.395,.066),(.75,.48,.085)])
lo=cr([(.20,.64,.070),(.205,.715,.062),(.35,.765,.055),(.59,.772,.052),(.815,.800,.051),(.845,.872,.049),(.69,.922,.046),(.545,.925,.043)])
m=np.zeros((h,w),np.float32)
for L in(up,lo):
    for x,y,r in L: cv2.circle(m,(int(x*w),int(y*h)),int(r*h),1,-1)
cv2.ellipse(m,(int(.475*w),int(.575*h)),(int(.375*w),int(.120*h)),-7,0,360,1,-1);cv2.ellipse(m,(int(.62*w),int(.548*h)),(int(.27*w),int(.098*h)),8,0,360,1,-1);cv2.ellipse(m,(int(.28*w),int(.62*h)),(int(.19*w),int(.085*h)),-20,0,360,1,-1)
def noise(sc,seed):
    r=np.random.default_rng(seed);z=cv2.resize(r.random((int(h/sc)+4,int(w/sc)+4),np.float32),(w,h),interpolation=cv2.INTER_CUBIC);return (z-z.mean())/z.std()
m=cv2.GaussianBlur(m,(0,0),7)+.045*noise(26,1)+.03*noise(11,2);m=(cv2.GaussianBlur(m,(0,0),2.5)>.5).astype(np.uint8)
nl,lab,st,_=cv2.connectedComponentsWithStats(m);m=(lab==1+np.argmax(st[1:,4])).astype(np.uint8);print('water share of paper',round(m.mean(),3))
# ---- how far downstream every spot is
src=(int(.955*w),int(.072*h));D=np.full((h,w),np.inf);sy,sx=np.nonzero(m);j=np.argmin((sx-src[0])**2+(sy-src[1])**2);q=[(0.,sy[j],sx[j])];D[sy[j],sx[j]]=0
wall=cv2.distanceTransform(m,cv2.DIST_L2,5);nb=[(a,b,(a*a+b*b)**.5) for a in(-1,0,1) for b in(-1,0,1) if a or b]
while q:
    d,y,x=heapq.heappop(q)
    if d>D[y,x]: continue
    for a,b,c in nb:
        Y,X=y+a,x+b
        if 0<=Y<h and 0<=X<w and m[Y,X]:
            e=d+c*(1+.55*np.exp(-wall[Y,X]/9.))
            if e<D[Y,X]: D[Y,X]=e;heapq.heappush(q,(e,Y,X))
cells=np.argwhere(np.isfinite(D));dv=D[np.isfinite(D)];o=np.argsort(dv);cells,dv=cells[o],dv[o];N=len(cells)
aT=(2*R*1.235)**2*.90;ad=np.where(flood,1.,2.3);tot=N/k/k;unit=(tot*.985-kind.sum()*aT)/ad[~kind].sum();area=np.where(kind,aT,ad*unit);print('px per flood drop',round(unit))
cum=(np.cumsum(area)-area/2)/area.sum();ix=np.clip((cum*N).astype(int),0,N-1);lev=dv[ix]
T=np.nonzero(kind)[0];X=np.zeros((n,2));band=[]
for i in range(n):
    s=max(12,int(.0012*N)) if not kind[i] else max(60,int(.006*N));a=max(0,ix[i]-s);b=min(N,ix[i]+s);c=cells[a:b]
    if kind[i]:
        no=ent[i][1];y0,x0=c.mean(0);u=np.linalg.svd(c-c.mean(0),full_matrices=False)[2][0];pr=(c-c.mean(0))@u;qv=[.14,.52,.88,.33,.70][no%5] if lev[i] else .5;c=c[np.argsort(pr)];p_=c[int(qv*(len(c)-1))]
    else: p_=c[rng.integers(len(c))]
    X[i]=(p_[1]+rng.random())/k,(p_[0]+rng.random())/k
r=np.sqrt(area/np.pi)*np.clip(rng.lognormal(.13,.24,n),.66,2.0);r[kind]=R
g=cv2.resize(cv2.distanceTransform(m,cv2.DIST_L2,5)-cv2.distanceTransform(1-m,cv2.DIST_L2,5),(w,h));gy,gx=np.gradient(cv2.GaussianBlur(g,(0,0),1.5))
DD=np.where(np.isfinite(D),D,0).astype(np.float32);ms=cv2.GaussianBlur(m.astype(np.float32),(0,0),3);DD=cv2.GaussianBlur(DD*m,(0,0),3)/np.maximum(ms,1e-3);dy,dx=np.gradient(DD)
def samp(F,X): return F[np.clip((X[:,1]*k).astype(int),0,h-1),np.clip((X[:,0]*k).astype(int),0,w-1)]
Dr=np.nonzero(~kind)[0]
for it in range(520):
    s=samp(g,X)/k;need=np.where(kind,R*1.02,r*.35);over=np.clip(need-s,0,60);X[:,0]+=samp(gx,X)*over*.35;X[:,1]+=samp(gy,X)*over*.35
    e=np.clip(lev-samp(DD,X),-14,14)/k*np.where(kind,.030,.016);X[:,0]+=samp(dx,X)*e;X[:,1]+=samp(dy,X)*e
    XT=X[T];d=XT[:,None]-XT[None];q=np.hypot(d[...,0],d[...,1])+np.eye(len(T))*1e9;mm=np.clip(2*R*1.225-q,0,None);X[T]=XT+(d/q[...,None]*mm[...,None]*.5).sum(1)*.8
    kt=cKDTree(X[T]);q,i=kt.query(X[Dr]);v=X[Dr]-X[T][i];mm=np.clip(R*1.09+r[Dr]*.55-q,0,None);X[Dr]+=v/np.maximum(q,1)[:,None]*(mm*.6)[:,None]
    kd=cKDTree(X[Dr]);pr=kd.query_pairs(74,output_type='ndarray');a,b=pr[:,0],pr[:,1];v=X[Dr][a]-X[Dr][b];q=np.hypot(v[:,0],v[:,1])+1e-6;mm=np.clip((r[Dr][a]+r[Dr][b])*.80-q,0,None)*.20;u=v/q[:,None]*mm[:,None];dp=np.zeros((len(Dr),2));np.add.at(dp,a,u);np.add.at(dp,b,-u);nn=np.linalg.norm(dp,axis=1,keepdims=True);X[Dr]+=dp*np.minimum(1,12/np.maximum(nn,1e-6))
XT=X[T];q=np.hypot(*(XT[:,None]-XT[None]).transpose(2,0,1))+np.eye(len(T))*1e9;print('closest tables',round(q.min()),'of',2*R,'| near edge',int(((XT[:,0]<R*1.3)|(XT[:,0]>W-R*1.3)|(XT[:,1]<R*1.25)|(XT[:,1]>H-R*1.25)).sum()),'| drops outside banks',int((samp(g,X[Dr])<-1).sum()))

yr=np.array([e[2][:7] for e in ent]);wl=samp(g,X)/k;near=[i for i in Dr if wl[i]<62];rng.shuffle(near);splash=near[:92]
for i in splash:
    vx,vy=-samp(gx,X[i:i+1])[0],-samp(gy,X[i:i+1])[0];q=np.hypot(vx,vy)+1e-6;far=60+wl[i]+abs(rng.normal(0,95));Y=X[i]+np.array([vx,vy])/q*far+rng.normal(0,26,2)
    if 90<Y[0]<W-90 and 90<Y[1]<H-90 and not(380<Y[0]<1060 and 4760<Y[1]<5840) and samp(g,Y[None])[0]<-3.5: X[i]=Y;r[i]=min(r[i],20)*rng.uniform(.28,.85)
XT=X[T]
for _ in range(60):
    d=X[Dr][:,None]-XT[None];q=np.hypot(d[...,0],d[...,1]);j=q.argmin(1);qq=q[np.arange(len(Dr)),j];bad=qq<R*1.30
    if not bad.any(): break
    v=d[np.arange(len(Dr)),j]/np.maximum(qq,1)[:,None];X[Dr[bad]]+=v[bad]*(R*1.31-qq[bad])[:,None]*.7

for i in Dr[bad]:      # squeezed between two tables: walk to the nearest open water
    for rad in range(10,900,10):
        th=rng.uniform(0,6.283)+np.arange(24)*6.283/24;Y=X[i]+rad*np.stack([np.cos(th),np.sin(th)],-1);good=(np.hypot(Y[:,None,0]-XT[None,:,0],Y[:,None,1]-XT[None,:,1]).min(1)>=R*1.31)&(samp(g,Y)>3)
        if good.any(): X[i]=Y[np.argmax(good)];break
d=X[Dr][:,None]-XT[None];print('nearest stroke to a table centre:',round(np.hypot(d[...,0],d[...,1]).min(),1),'px')
ang=np.arctan2(samp(dy,X),samp(dx,X))
isp=np.zeros(n,int);isp[[i for i in splash if samp(g,X[i:i+1])[0]<-3]]=1;print('splashes',isp.sum())
# paper the river runs on from and off to: clear water, nobody in it
import itertools
def tongue(L):
    z=np.zeros((h,w),np.uint8)
    for x,y,rr in cr(L,60): cv2.circle(z,(int(x*w),int(y*h)),max(1,int(rr*h)),1,-1)
    return z
a=tongue([(.875,.100,.060),(.925,.072,.050),(.965,.040,.040),(1.01,.004,.034),(1.05,-.03,.03)]);b=tongue([(.545,.925,.041),(.47,.935,.036),(.405,.955,.031),(.365,.985,.028),(.35,1.03,.027)])
m2=((cv2.GaussianBlur(np.maximum(m,np.maximum(a,b)).astype(np.float32),(0,0),6)+.03*noise(20,5)+.02*noise(9,6))>.5).astype(np.uint8);m2=np.maximum(m2,m)
yy,xx=np.mgrid[0:h,0:w];ds=np.hypot(xx-.875*w,yy-.100*h);de=np.hypot(xx-.545*w,yy-.925*h);only=(cv2.GaussianBlur(m.astype(np.float32),(0,0),14))
fade=np.ones((h,w),np.float32);fa=np.clip(1-(ds-60)/210,.30,1);fb_=np.clip(1-(de-60)/200,.30,1);fade=np.where((yy<.12*h)&(xx>.86*w),np.minimum(1,np.maximum(fa,only)),fade);fade=np.where((yy>.88*h)&(xx<.56*w),np.minimum(1,np.maximum(fb_,only)),fade);fade=cv2.GaussianBlur(fade.astype(np.float32),(0,0),6)
np.save('bank2.npy',m2);fade.astype(np.float32).tofile('fade.f32')
rot=rng.uniform(-.31,.31,len(T));out=dict(W=W,H=H,R=R,tables=[],drops=[])
for q,i in enumerate(T):
    no=ent[i][1];G=[dict(a=p['a'],rgb=col[p['a']]['rgb'],kind=col[p['a']]['kind']) for p in back[no*10:no*10+10]];out['tables'].append(dict(no=no+1,x=float(X[i,0]),y=float(X[i,1]),rot=float(rot[q]),guests=G))
for i in Dr: out['drops'].append([float(X[i,0]),float(X[i,1]),float(r[i]),int(ent[i][2][11:13]),ent[i][1],ent[i][2],float(ang[i]),int(isp[i])])
json.dump(out,open('layout.json','w'));np.save('bank.npy',m);np.save('down.npy',DD.astype(np.float32))
z=.2;im=np.full((int(H*z),int(W*z),3),250,np.uint8)
for d in out['drops']: cv2.circle(im,(int(d[0]*z),int(d[1]*z)),max(2,int(d[2]*z)),(214,160,90) if d[5][:7] not in('2023-08','2023-09') else (225,190,130),-1,cv2.LINE_AA);cv2.circle(im,(int(d[0]*z),int(d[1]*z)),max(2,int(d[2]*z)),(190,130,70),1,cv2.LINE_AA)
for t in out['tables']:
    c=(int(t['x']*z),int(t['y']*z));cv2.circle(im,c,int(R*z),(40,40,210),-1,cv2.LINE_AA);cv2.putText(im,str(t['no']),(c[0]-9,c[1]+4),0,.36,(255,255,255),1,cv2.LINE_AA)
cv2.imwrite('layout.png',im)
