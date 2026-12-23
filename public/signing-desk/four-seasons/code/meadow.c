#include "core.h"
#include <sys/stat.h>
static long sz(const char*p){struct stat s;if(stat(p,&s)){fprintf(stderr,"no %s\n",p);exit(1);}return s.st_size/4;}
static f ridge(f x){return 1540+70*sinf(x/900.f+.6f)+34*sinf(x/370.f+2)-120*expf(-powf((x-3900)/900,2));}
static void petal(f x,f y,f a,f b,f an,Pg c0,Pg c1,uint32_t s,f base){liftE(x,y,a*1.02f,b*1.05f,an,.92f);dab(x,y,a,b,an,.28f,.06f,base,.62f,1.15f*Z+.22f,.36f,c0,c1,s,0);}
static void stem(f x,f y,f bx,f by,f bend,f w,Pg c,f lf){sbegin();f px=x,py=y;for(int i=1;i<=9;i++){f t=i/9.f,mx_=(x+bx)/2+bend,my=(y+by)/2;f qx=(1-t)*(1-t)*x+2*t*(1-t)*mx_+t*t*bx,qy=(1-t)*(1-t)*y+2*t*(1-t)*my+t*t*by;sadd(px,py,qx,qy,w*(.75f+.4f*(i-1)/9),w*(.75f+.4f*i/9));px=qx;py=qy;}send_(lf,.95f,c,mx(c,pg(40,78,52),.5f),46,17);}
static void flower(int k,f x,f y,f R,Pg c0,Pg c1,int white,f tl,f tw,uint32_t s,Pg gr){Pg yel=pg(242,184,44),dk=pg(52,34,44);Pg ce=white?yel:mx(yel,pg(196,110,30),.3f);
 #define PT(d,ph) f vx=cosf(ph)*(d),vy=sinf(ph)*(d)*tl;f an=atan2f(sinf(ph)*tl,cosf(ph));f sh=sqrtf(cosf(ph)*cosf(ph)+tl*tl*sinf(ph)*sinf(ph))
 if(k==0){int n=4+(hs(s,1,3)&1);for(int i=0;i<n;i++){PT(R*.46f,tw+i*6.2832f/n);petal(x+vx,y+vy,R*.58f*(.55f+.45f*sh),R*.50f,an+3.1416f,c0,c1,s+i,.74f);}blot(x,y,R*.17f,.1f,1.0f,.4f,1*Z+.2f,.3f,dk,dk,s+9,0);for(int i=0;i<9;i++){f p=i*.698f+tw;lift(x+cosf(p)*R*.27f,y+sinf(p)*R*.27f*tl,R*.045f+.2f,0,.7f,1,0);}}
 else if(k==1){int n=11+(hs(s,2,3)%6);for(int i=0;i<n;i++){PT(R*.60f,tw+i*6.2832f/n+.06f*gn(i*3.1f,2,s));petal(x+vx,y+vy,R*.42f*(.5f+.5f*sh),R*(1.55f/n+.02f),an+3.1416f,c0,c1,s+i,white?.62f:.80f);}lift(x,y,R*.27f,.05f,.95f,s,0);blot(x,y,R*.26f,.06f,.95f,.8f,1*Z+.2f,.5f,ce,pg(206,120,30),s+40,0);}
 else if(k==2){int n=8+(hs(s,3,3)%3);for(int i=0;i<n;i++){f p=tw+i*6.2832f/n;for(int j=-1;j<=1;j++){PT(R*.64f,p+j*.20f);petal(x+vx,y+vy,R*.34f*(.55f+.45f*sh),R*.105f,an+3.1416f+j*.25f,c0,c1,s+i*3+j,.86f);}}for(int i=0;i<11;i++){f p=i*2.4f,d=R*.075f*sqrtf(i+.5f);dab(x+cosf(p)*d,y+sinf(p)*d*tl,R*.11f,R*.045f,p,0,.1f,.95f,.3f,1*Z,.3f,mx(c0,dk,.45f),dk,s+60+i,0);}}
 else if(k==3){for(int i=0;i<5;i++){PT(R*.50f,tw+i*1.25664f);petal(x+vx,y+vy,R*.46f*(.6f+.4f*sh),R*.40f,an+3.1416f,c0,c1,s+i,white?.55f:.76f);}lift(x,y,R*.16f,.05f,.9f,s,0);blot(x,y,R*.16f,.1f,.95f,.6f,1*Z+.2f,.3f,ce,ce,s+20,0);}
 else if(k==4){int n=17+(hs(s,4,3)%7);for(int i=0;i<n;i++){f t=(i+.5f)/n,p=-3.1416f+3.1416f*t,d=R*(.55f+.55f*rnd(&s));f qx=x+cosf(p)*d*1.05f,qy=y+sinf(p)*d*.62f+R*.10f;line(x,y+R*.75f,qx,qy,.9f*Z+.1f,.5f*Z+.1f,.5f,gr);}for(int i=0;i<n*2;i++){f t=(i+.5f)/(n*2),p=-3.2f+3.26f*t,d=R*(.35f+.75f*rnd(&s));f qx=x+cosf(p)*d*1.08f,qy=y+sinf(p)*d*.62f+R*.08f,r=R*(.10f+.05f*rnd(&s));lift(qx,qy,r*1.05f+.2f,.08f,.93f,s+i,0);blot(qx,qy,r,.1f,white?.42f:.80f,.8f,1*Z+.15f,.3f,c0,c1,s+i,0);}}
 else if(k==5){int n=20+(hs(s,5,3)%9);f L=R*2.5f;for(int i=n-1;i>=0;i--){f t=(f)i/n,sd=(i&1)?1:-1;f wd=R*.40f*(1-.72f*t);f qx=x+sd*wd*(.45f+.4f*rnd(&s))+tw*.0f,qy=y+R*.9f-L*t+R*.05f*rnd(&s);petal(qx,qy,R*.24f*(1-.4f*t),R*.145f*(1-.35f*t),-1.2f*sd-1.5708f+3.1416f,c0,c1,s+i,.84f);}}
 else if(k==6){int n=4+(hs(s,6,3)%3);for(int i=0;i<n;i++){f t=(f)i/(n-1),sd=(i&1)?1:-1;f qx=x+sd*R*(.42f+.12f*t),qy=y-R*.95f+R*1.75f*t;line(x,qy-R*.32f,qx,qy-R*.25f,1.0f*Z+.1f,.8f*Z+.1f,.8f,gr);liftE(qx,qy,R*.38f,R*.27f,1.5708f,.93f);dab(qx,qy,R*.37f,R*.25f,1.5708f,.55f,.05f,.78f,.7f,1.1f*Z+.2f,.35f,c0,c1,s+i,0);for(int j=-1;j<=1;j++)petal(qx+j*R*.17f,qy+R*.33f,R*.11f,R*.075f,1.5708f+j*.5f,c0,c1,s+i*7+j,.8f);}}
 else if(k==7){lift(x,y,R*.70f,.05f,.75f,s,1);for(int ring=3;ring>=1;ring--){int n=6+ring*4;for(int i=0;i<n;i++){f p=tw+i*6.2832f/n+ring,d=R*.21f*ring;petal(x+cosf(p)*d,y+sinf(p)*d*.92f,R*.19f,R*.075f,p+3.1416f,c0,ring==1?mx(c1,c0,.3f):c1,s+ring*31+i,.80f);}}}
 else if(k==8){int n=34;for(int i=0;i<n;i++){f p=tw+i*6.2832f/n,d=R*(.72f+.26f*rnd(&s));f qx=x+cosf(p)*d,qy=y+sinf(p)*d;lline(x,y,qx,qy,.55f*Z+.12f,.45f*Z+.12f,.55f);lift(qx,qy,R*.075f+.25f,.1f,.85f,s+i,.4f*Z);blot(qx,qy,R*.06f+.2f,.1f,.40f,0,1,.2f,c0,c0,s+i,0);}lift(x,y,R*.86f,.04f,.30f,s,R*.12f);blot(x,y,R*.10f,.1f,.9f,.3f,1*Z,.3f,mx(gr,dk,.4f),dk,s,0);}
 else{int n=15;for(int i=0;i<n;i++){f t=(f)i/n,sd=(i&1)?1:-1;f qx=x+sd*R*(.16f+.40f*t),qy=y-R*1.0f+R*1.9f*t;line(x,qy-R*.22f,qx,qy-R*.08f,.6f*Z+.1f,.5f*Z+.1f,.6f,gr);petal(qx,qy,R*.17f,R*.095f,1.5708f+sd*.25f,c0,c1,s+i,.82f);}}}
int main(int c_,char**v){start(atoi(v[1]),atoi(v[2]),atof(v[3]));
 Pg sky=pg(128,184,224),peach=pg(252,214,180),hill=pg(132,164,190),wood=pg(92,132,116),wood2=pg(62,100,98),g0=pg(210,212,128),g1=pg(150,180,86),g2=pg(84,128,70),g3=pg(38,76,60),um=pg(164,120,84),um2=pg(110,78,60);
 #pragma omp parallel for schedule(dynamic,16)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){long i=(long)y*W+x;f X=x/Z,Y=y/Z,g=P[i];f r=ridge(X);f a[3]={0,0,0};f gr=1+.5f*(1-2*g);
  #define ADD(m,c) {f mm=(m);if(mm>0)for(int k=0;k<3;k++)a[k]+=mm*(c).a[k];}
  /* sky: wet paper, clouds left alone */
  if(Y<r+60){f cl_=fb(X/1700+1,Y/760,61,3)+.22f*fb(X/420,Y/260,63,4);f hi=ss(1500,0,Y);f s=ss(-.12f,.42f,cl_+.10f*hi);ADD((.16f+.50f*hi)*(.22f+.90f*s)*ss(r+40,r-500,Y)*gr,sky);f e=cl_+.02f;if(e>0)ADD(.07f*hi*expf(-e/.03f)*gr,sky);ADD(.26f*ss(500,1450,Y)*ss(r+30,r-90,Y)*(1+.5f*fb(X/600,Y/260,65,3))*gr,peach);}
  /* far hill, then the wood at the end of the field */
  f h1=r-150-90*fb(X/900+3,1.3f,67,3)-40;f d=Y-h1+5*fb(X/40,Y/40,68,3);if(d>-6&&Y<r+50)ADD(.34f*ss(-3,9,d)*ss(r+50,r-30,Y)*(1+.5f*fb(X/200,Y/120,69,3))*gr,hill);
  {f h2=r-44-80*ss(-.15f,.5f,fb(X/300,.7f,71,3));f lf=fb(X/52,Y/44,73,4),l2=fb(X/17,Y/15,74,3);d=Y-h2+46*lf+12*l2;if(d>-6&&Y<r+80){f m=ss(-3,8,d)*ss(r+80,r+4,Y);ADD(m*(.52f+.50f*ss(-.1f,.5f,lf)+.22f*l2)*gr,mx(wood,wood2,cl(.45f+1.1f*fb(X/150,Y/90,77,3),0,1)));ADD(m*.22f*ss(.0f,.4f,fb(X/110+5,Y/70,78,3))*gr,pg(190,170,90));}}
  /* the field */
  d=Y-r+8*fb(X/60,Y/60,79,3);if(d>-8){f t=cl((Y-r)/(5700-r),0,1);Pg c=t<.35f?mx(g0,g1,t/.35f):mx(g1,g2,(t-.35f)/.65f);f sc_=.30f+.7f*t;f U=(X-2400)/sc_,V=-900*logf(sc_);f n=fb(U/420+3,V/210,81,5),n2=fb(U/110,V/90,83,4);f rho=(.52f+.30f*t)*(1+.55f*n+.30f*n2);f q=powf((X-3390)/860,2)+powf((Y-5760)/330,2);q+=.30f*fb(X/190,Y/110,85,4);f ba=ss(1.10f,.86f,q);f m=ss(-4,8,d);
   ADD(m*(1-ba)*rho*gr,c);ADD(m*(1-ba)*(.18f+.62f*t)*ss(.02f,.55f,-n+.25f*n2)*gr,g3);
   if(ba>0){f e1=fb(X/150,Y/70,87,4),e2=fb(X/34,Y/22,89,3);ADD(m*ba*(.52f+.34f*e1+.20f*e2)*gr,um);ADD(m*ba*(.30f*ss(.1f,.5f,e1)+.35f*ss(.30f,.62f,e2))*gr,um2);ADD(m*.42f*expf(-powf((q-.98f)/.10f,2))*gr,g3);}}
  for(int k=0;k<3;k++)A[k][i]+=a[k]<0?0:a[k];}
 long n=sz("meadow.bin")/17;f*p=load("meadow.bin",n*17);Pg G[5]={pg(120,160,70),pg(92,140,72),pg(150,176,80),pg(66,116,78),pg(176,186,96)};
 int chair=0;
 for(long j=0;j<n;j++,p+=17){f x=p[0]*Z,y=p[1]*Z,s=p[2],R=p[3]*Z;int kind=(int)p[4];f h=p[15]*Z;uint32_t sd=(uint32_t)p[16];uint32_t q=sd*7+1;
  if(kind<0){Pg c=G[sd%5];f ln=p[14]*h*.45f;f w=(1.5f+2.6f*p[13])*s*Z+.12f;int lt=p[13]>.80f;f px=x,py=y+h;for(int i=1;i<=4;i++){f t=i/4.f;f qx=x+ln*t*t,qy=y+h*(1-t);f w0=w*(1-(t-.25f)*.85f),w1=w*(1-t*.85f);if(lt)lline(px,py,qx,qy,w0,w1,.42f);line(px,py,qx,qy,w0,w1,(lt?.30f:.52f)*(.45f+.55f*ss(.28f,.75f,s)),c);px=qx;py=qy;}continue;}
  f air=.50f+.50f*ss(.28f,.75f,s);int heads=(int)p[5],white=(int)p[12];f tl=p[13],ln=p[14];Pg c0=pg(p[6],p[7],p[8]),c1=pg(p[9],p[10],p[11]);Pg gr=sc(mx(G[sd%4],pg(150,176,130),1-air),air);if(white){c0=pg(226,228,240);c1=pg(206,208,230);}
  f bx=x+ln*h*.24f,by=y+h;f sw=(2.1f*s+.35f)*Z+.1f;stem(x,y,bx,by,-ln*h*.10f,sw,gr,.55f);
  int nl=2+(sd%3);for(int i=0;i<nl;i++){f t=.32f+.56f*(i+.3f)/nl;f sx=x+(bx-x)*t*t,sy=y+h*t;f dir=(i&1)?1:-1;f a=(kind==5||kind==9)?-1.5708f+dir*.42f:-1.5708f+dir*(.75f+.3f*rnd(&q));f la=h*(.105f+.05f*rnd(&q)),lb=la*(kind==9?.10f:.22f);f lx=sx+cosf(a)*la*.9f,ly=sy+sinf(a)*la*.9f;liftE(lx,ly,la,lb,a,.40f);dab(lx,ly,la,lb,a+3.1416f,.2f,.06f,.78f,.4f,1.2f*Z+.2f,.4f,gr,mx(gr,pg(40,84,62),.5f),sd+i,0);}
  for(int k=heads-1;k>=1;k--){f a=-1.5708f+((k&1)?1:-1)*(.75f+.42f*((k-1)/2)+.2f*rnd(&q)),d=R*(1.55f+.35f*rnd(&q));f hx=x+cosf(a)*d,hy=y+sinf(a)*d*.55f+R*(.75f+.3f*k*.5f);f r2=R*(.62f-.05f*k);f jy=y+h*(.30f+.06f*k);stem(hx,hy,x+(bx-x)*.1f,jy,(hx-x)*.45f,sw*.7f,gr,.5f);flower(kind,hx,hy,r2,c0,c1,white,tl,rnd(&q)*6.28f,sd+k*101,gr);}
  flower(kind,x,y,R,c0,c1,white,tl,rnd(&q)*6.28f,sd,gr);}
 /* what is coming up since the site closed */
 {long m=sz("shoots.bin")/2;f*q=load("shoots.bin",m*2);Pg fr=pg(150,196,62),fr2=pg(92,156,62),so=pg(88,62,50);for(long i=0;i<m;i++,q+=2){uint32_t s=4000+i*13;f k=.72f+.40f*(q[1]-5470)/510;f x=q[0]*Z,y=q[1]*Z,h=(21+11*rnd(&s))*k*Z,t=(rnd(&s)-.5f)*.6f;f tx=x+t*h*.5f,ty=y-h;dab(x+3*Z,y+1.5f*Z,12*k*Z,3.6f*k*Z,0,0,.1f,.50f,0,1,.4f,so,so,s,2.5f*Z);lline(x,y,tx,ty,1.9f*k*Z+.2f,1.5f*k*Z+.2f,.93f);line(x,y,tx,ty,1.8f*k*Z+.2f,1.4f*k*Z+.2f,.95f,fr2);
   for(int e=-1;e<=1;e+=2){f a=-1.5708f+t+e*(.92f+.28f*rnd(&s)),l=(9.5f+4*rnd(&s))*k*Z;petal(tx+cosf(a)*l*.9f,ty+sinf(a)*l*.9f,l,l*.47f,a+3.1416f,fr,fr2,s+e+2,.84f);}if(rnd(&s)<.35f)petal(tx+t*4*Z,ty-7*k*Z,6*k*Z,2.6f*k*Z,-1.5708f+t+3.1416f,fr,fr,s+7,.7f);}}
 /* an empty garden chair, for whoever comes next */
 {f X0=3560,Y0=5700;Pg pt=pg(74,122,108),pd=pg(38,72,70),sh=pg(70,60,70);
  #define CX_(u,v,w) ((X0+(u)*1.0f+(w)*.46f)*Z)
  #define CY_(u,v,w) ((Y0-(v)+(u)*.10f-(w)*.34f)*Z)
  #define BAR(u0,v0,w0,u1,v1,w1,wd) {sbegin();sadd(CX_(u0,v0,w0),CY_(u0,v0,w0),CX_(u1,v1,w1),CY_(u1,v1,w1),(wd)*Z+.2f,(wd)*Z+.2f);send_(.95f,.92f,pt,pd,55,(int)(u0*3+v0*7+w1));sbegin();sadd(CX_(u0,v0,w0)+(wd)*.4f*Z,CY_(u0,v0,w0)+(wd)*.35f*Z,CX_(u1,v1,w1)+(wd)*.4f*Z,CY_(u1,v1,w1)+(wd)*.35f*Z,(wd)*.45f*Z,(wd)*.45f*Z);send_(0,.55f,pd,pd,40,3);lline(CX_(u0,v0,w0)-(wd)*.45f*Z,CY_(u0,v0,w0)-(wd)*.4f*Z,CX_(u1,v1,w1)-(wd)*.45f*Z,CY_(u1,v1,w1)-(wd)*.4f*Z,(wd)*.16f*Z+.1f,(wd)*.16f*Z+.1f,.45f);}
  dab((X0+120)*Z,(Y0+26)*Z,330*Z,58*Z,.05f,0,.12f,.42f,0,1,.5f,sh,sh,5,26*Z);
  f w=165,dpt=250,sh_=330;
  BAR(-w,0,dpt,-w,sh_,dpt*.92f,9) BAR(w,0,dpt,w,sh_,dpt*.92f,9)
  for(int k=0;k<8;k++){f z=dpt*(.98f-k*.137f);BAR(-w-12,sh_+3,z,w+12,sh_+3,z,12.5f)}
  BAR(-w,sh_-14,0,-w,sh_-14,dpt,7) BAR(w,sh_-14,0,w,sh_-14,dpt,7)
  BAR(-w,0,-26,-w,sh_,0,10.5f) BAR(w,0,-26,w,sh_,0,10.5f) BAR(-w,sh_,0,-w-8,sh_+400,-78,10.5f) BAR(w,sh_,0,w+8,sh_+400,-78,10.5f)
  for(int k=0;k<4;k++){f t=.36f+k*.185f;BAR(-w-6,sh_+400*t,-78*t,w+6,sh_+400*t,-78*t,k==3?15:13)}
  BAR(-w,120,-16,w,120,-16,6)}
 finish("o.rgb");return 0;}
