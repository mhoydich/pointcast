"""the three doorstep paintings, and the pot and the key cut out so they can move"""
import cv2,numpy as np,os
D='/tmp/claude-tool-results/56de35d4-3a95-5003-bab5-fbde623cbe3e/mcp-remote-devices-blob-'; J='/home/claude/work/january/'; O='/home/claude/pointcast/public/thekey/'
P=[('step1','1798352632478-m50lqn-34a0bccc','1798352632479-tmaapq-b451c6ab'),('step2','1798352632479-zu0cql-3df5ba0e','1798352632479-rjh8ce-51e79585'),('step3','1798352634462-b902zm-fae47860','1798352634463-6rx8mz-6994c82e')]
im={}
for n,a,b in P:
    if os.path.exists(D+a+'.jpg'): cv2.imwrite(J+n+'.png',np.concatenate([cv2.imread(D+a+'.jpg'),cv2.imread(D+b+'.jpg')]))
    im[n]=cv2.imread(J+n+'.png'); cv2.imwrite(O+n+'.jpg',im[n],[1,83,cv2.IMWRITE_JPEG_PROGRESSIVE,1,cv2.IMWRITE_JPEG_OPTIMIZE,1]); print(n,im[n].shape,os.path.getsize(O+n+'.jpg'))
a,b,c=(im[k].astype(np.int16) for k in ('step1','step2','step3'))
d12=np.abs(a-b).max(2); print('same outside the pots:',float(np.percentile(d12[:600],99)),float(np.percentile(d12[1060:],99)),float(np.percentile(d12[600:1060,460:],99)))
d13=np.abs(a-c).max(2); print('wall and step, open:',[float(np.median(x)) for x in (d13[:600,:340],d13[1100:,:],d13[640:1000,1070:])])
# the pot: where one differs from two on the right of it, and where two differs from one on the left
def soft(m,k=5): m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((k,k),np.uint8)); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)); return m
dx=113
A=np.zeros((1402,1122),np.uint8); A[(d12>20)]=255
R=A.copy(); R[:,:262]=0; L=np.zeros_like(A); L[:,dx:]=A[:,:-dx]; L[:,262:]=0; L[:,:140]=0     # pot two, moved back to where pot one is
m=np.maximum(R,L); m[:628]=0; m[1016:]=0; m[:,430:]=0; m=soft(m)
one=im['step1']; hv=cv2.cvtColor(one,cv2.COLOR_BGR2HSV); lab=cv2.cvtColor(one,cv2.COLOR_BGR2LAB).astype(np.int16)
gc=np.full(m.shape,cv2.GC_BGD,np.uint8); near=cv2.dilate(m,np.ones((9,9),np.uint8)); gc[near>0]=cv2.GC_PR_FGD
wall=(lab[...,2]<132)&(lab[...,0]>78); gc[(near>0)&wall]=cv2.GC_BGD                       # the wall's gray and a bit purple. nothing on the plant is
clay=(lab[...,1]>142)&(lab[...,2]>146); leaf=(lab[...,0]<74)&(lab[...,2]>129); cream=(lab[...,0]>120)&(lab[...,2]>137)
gc[(near>0)&(clay|leaf|cream)&~wall]=cv2.GC_PR_FGD
body=np.zeros_like(m); cv2.fillPoly(body,[np.array([[191,838],[375,838],[371,866],[343,1004],[330,1010],[238,1009],[224,1002],[198,868]])],255); gc[body>0]=cv2.GC_FGD
gc[1000:,:220]=cv2.GC_BGD; gc[960:,348:]=cv2.GC_BGD; gc[:, :140]=cv2.GC_BGD
for box in ((880,1016,143,212),):                                                        # beside the pot, by the foot of the wall
    y,Y,x,X=box; q=gc[y:Y,x:X]; q[body[y:Y,x:X]==0]=cv2.GC_BGD
A1=np.zeros((1,65)); B1=np.zeros((1,65)); cv2.grabCut(one,gc,None,A1,B1,6,cv2.GC_INIT_WITH_MASK)
m=np.where((gc==1)|(gc==3),255,0).astype(np.uint8); n,lb,st,_=cv2.connectedComponentsWithStats(m)
m=np.where(np.isin(lb,[i for i in range(1,n) if st[i,4]>90]),255,0).astype(np.uint8); m=np.maximum(m,body)
m=cv2.GaussianBlur(m,(0,0),.9)
x0,y0,x1,y1=136,626,430,1020; s=np.dstack([im['step1'][y0:y1,x0:x1],m[y0:y1,x0:x1]]); cv2.imwrite(O+'pot.webp',s,[cv2.IMWRITE_WEBP_QUALITY,86]); cv2.imwrite('/tmp/pot.png',s); print('pot',s.shape,os.path.getsize(O+'pot.webp'))
# the key and its ribbon
r=im['step2'][975:1050,215:392]; z=5; K=np.zeros((75*z,177*z),np.uint8)
cv2.ellipse(K,(313,140),(84,72),0,0,360,255,-1); cv2.ellipse(K,(311,137),(55,42),0,0,360,0,-1)
F=lambda p,v=255:cv2.fillPoly(K,[np.array(p)],v)
F([[388,118],[405,112],[430,118],[785,134],[787,160],[770,166],[650,160],[430,150],[405,152],[388,150]]); F([[655,158],[782,162],[780,216],[735,216],[724,206],[722,184],[702,184],[699,214],[660,214]])
F([[194,116],[240,110],[276,128],[262,142],[205,140]]); F([[196,136],[150,168],[68,284],[108,290],[176,222],[212,146]]); F([[206,142],[172,232],[170,290],[186,306],[206,290],[230,298],[226,240],[238,150]])
q=cv2.GaussianBlur(cv2.resize(K,(177,75),interpolation=cv2.INTER_AREA),(0,0),.5); s=np.dstack([r,q]); cv2.imwrite(O+'brass.webp',s,[cv2.IMWRITE_WEBP_QUALITY,92]); print('key',s.shape,os.path.getsize(O+'brass.webp'))
cv2.imwrite('/tmp/keymask.png',cv2.resize((r*(q[...,None]/255.)+np.array([60,160,60])*(1-q[...,None]/255.)).astype(np.uint8),None,fx=5,fy=5,interpolation=cv2.INTER_CUBIC))
big=cv2.dilate((q>30).astype(np.uint8)*255,np.ones((9,9),np.uint8)); big=np.maximum(big,np.roll(big,5,0)); keep=(big==0).astype(np.float32)[...,None]; sg=13
low=cv2.GaussianBlur(r*keep,(0,0),sg)/np.maximum(cv2.GaussianBlur(keep,(0,0),sg)[...,None] if cv2.GaussianBlur(keep,(0,0),sg).ndim==2 else cv2.GaussianBlur(keep,(0,0),sg),1e-3)
g=im['step3'][975:1050,215:392].astype(np.float32); g=(g-cv2.GaussianBlur(g,(0,0),6))*.72+low; f=cv2.GaussianBlur(big,(0,0),2.2)[...,None]/255.; e=np.clip(r*(1-f)+g*f,0,255).astype(np.uint8)
cv2.imwrite(O+'ring.jpg',e,[1,90]); print('ring',e.shape,os.path.getsize(O+'ring.jpg')); cv2.imwrite('/tmp/ring.png',cv2.resize(e,None,fx=5,fy=5,interpolation=cv2.INTER_CUBIC))
back=np.full((394,294,3),(60,160,60),np.uint8); al=cv2.imread('/tmp/pot.png',-1); f=al[...,3:]/255.; cv2.imwrite('/tmp/potcheck.png',cv2.resize((al[...,:3]*f+back*(1-f)).astype(np.uint8),None,fx=2,fy=2))

# the wall and the step with no pot on them at all, for the moment it's in the air
two=im['step2'].copy(); two[620:1022,:140]=one[620:1022,:140]
M2=np.float32([[1,0,-113],[0,1,0]]); pm=cv2.warpAffine(m,M2,(1122,1402)); d=(np.abs(im['step1'].astype(np.int16)-im['step2'].astype(np.int16)).max(2)>14).astype(np.uint8)*255
hole=np.zeros_like(m); hole[624:1020,132:308]=np.maximum(pm,d)[624:1020,132:308]; hole[624:1000,132:148]=255; hole=cv2.dilate(hole,np.ones((9,9),np.uint8)); hole[:, :128]=0; hole[:,310:]=0; hole[972:,214:]=0; hole[1019:]=0
y0b,y1b,x0b,x1b=600,1040,0,340; z=two[y0b:y1b,x0b:x1b]; h2=hole[y0b:y1b,x0b:x1b]
low=cv2.inpaint(cv2.GaussianBlur(z,(0,0),1.2),h2,9,cv2.INPAINT_TELEA).astype(np.float32); low=cv2.GaussianBlur(low,(0,0),5)
tex=one[160:600,0:340].astype(np.float32); tex-=cv2.GaussianBlur(tex,(0,0),6)
f=cv2.GaussianBlur(h2,(0,0),2)[...,None]/255.; e=np.clip(z*(1-f)+(low+tex*.8)*f,0,255).astype(np.uint8); cv2.imwrite(O+'bare.jpg',e,[1,84]); print('bare',e.shape,os.path.getsize(O+'bare.jpg')); cv2.imwrite('/tmp/bare.png',cv2.resize(e,None,fx=2,fy=2))
