/* wc: a small watercolor engine. Pigment is kept as absorbance per channel, so overlapping washes glaze like the real thing.
   wc scene.txt bank.f32 bw bh W H scale ink.u8 seal.u8 out.rgb */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
typedef float f;
static int W,H;static f Z;static f*A[3],*P;
static inline uint32_t hs(int x,int y,uint32_t s){uint32_t h=s*374761393u+(uint32_t)x*668265263u+(uint32_t)y*2246822519u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static const f GX[8]={1,-1,0,0,.7071f,-.7071f,.7071f,-.7071f},GY[8]={0,0,1,-1,.7071f,.7071f,-.7071f,-.7071f};
static inline f gn(f x,f y,uint32_t s){int X=(int)floorf(x),Y=(int)floorf(y);f u=x-X,v=y-Y;f a=u*u*u*(u*(u*6-15)+10),b=v*v*v*(v*(v*6-15)+10);
 #define G(i,j) ({uint32_t q=hs(X+i,Y+j,s)&7;GX[q]*(u-i)+GY[q]*(v-j);})
 f p=G(0,0),q=G(1,0),r=G(0,1),t=G(1,1);p+=a*(q-p);r+=a*(t-r);return 1.55f*(p+b*(r-p));}
static inline f fb(f x,f y,uint32_t s,int o){f v=0,a=.55f;for(int i=0;i<o;i++){v+=a*gn(x,y,s+i*101);x=x*2.03f+17.3f;y=y*2.03f-9.1f;a*=.5f;}return v;}
static inline f cl(f x,f a,f b){return x<a?a:x>b?b:x;}
static inline f ss(f a,f b,f x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static f rnd(uint32_t*s){*s=*s*1664525u+1013904223u;return (*s>>8)/16777216.f;}
typedef struct{f a[3];}Pg; /* pigment */
static Pg pg(f r,f g,f b){Pg p;p.a[0]=-logf(cl(r,2,254)/255);p.a[1]=-logf(cl(g,2,254)/255);p.a[2]=-logf(cl(b,2,254)/255);return p;}
static Pg mx(Pg a,Pg b,f t){for(int i=0;i<3;i++)a.a[i]+=(b.a[i]-a.a[i])*t;return a;}
#define BOX(cx,cy,R) int x0=(int)cl(floorf((cx)-(R)),0,W),x1=(int)cl(ceilf((cx)+(R))+1,0,W),y0=(int)cl(floorf((cy)-(R)),0,H),y1=(int)cl(ceilf((cy)+(R))+1,0,H)
/* one brush-load, roughly round */
static void blot(f cx,f cy,f r,f wob,f base,f edge,f we,f gran,Pg c0,Pg c1,uint32_t s,f dry){BOX(cx,cy,r*1.35f+3);f k=1.55f/r,k2=.95f/r;
 for(int y=y0;y<y1;y++)for(int x=x0;x<x1;x++){f dx=x-cx,dy=y-cy,q=sqrtf(dx*dx+dy*dy);if(q>r*1.3f+3)continue;long i=(long)y*W+x;f h=P[i];
  f d=r*(1+wob*1.6f*fb(x*k,y*k,s,3))+(h-.5f)*2.2f*Z-q;if(d<-1)continue;f m=ss(-.8f,.9f,d);
  f v=.5f+.62f*fb(x*k2,y*k2,s+7,4);f rho=base*(.50f+.85f*v);rho+=base*edge*expf(-d*d/(2*we*we));rho+=base*.22f*expf(-d/(r*.20f));
  rho*=1+gran*(1-2*h);if(dry>0){f sp=ss(.70f,.86f,h+.16f*fb(x*k*2,y*k*2,s+31,2));m*=1-dry*sp;}
  f t=cl(.5f+.9f*fb(x*k2*1.3f+4,y*k2*1.3f,s+19,3),0,1);rho=rho<0?0:rho;for(int c=0;c<3;c++)A[c][i]+=m*rho*(c0.a[c]+(c1.a[c]-c0.a[c])*t);}}
static void dab(f cx,f cy,f a,f b,f an,f tap,f wob,f base,f edge,f we,f gran,Pg c0,Pg c1,uint32_t s,f soft){f R=(a>b?a:b);BOX(cx,cy,R*1.5f+4+soft);f ca=cosf(an),sa=sinf(an),rr=sqrtf(a*b),k=1.5f/rr,k2=.9f/rr;
 for(int y=y0;y<y1;y++)for(int x=x0;x<x1;x++){f dx=x-cx,dy=y-cy,u=(dx*ca+dy*sa)/a,w=(-dx*sa+dy*ca)/b;if(u<-1.6f||u>1.6f)continue;w/=1+tap*cl(u,-1.2f,1);f q=sqrtf(u*u+w*w);if(q>1.55f)continue;long i=(long)y*W+x;f h=P[i];
  f lr=q>1e-3f?q/sqrtf(u*u/(a*a)*1+w*w/(b*b)+1e-9f):b;f d=(1+wob*1.6f*fb(x*k,y*k,s,3)-q)*lr+(h-.5f)*2.2f*Z;f lo=-.8f-soft,hi=.9f+soft;if(d<lo)continue;f m=ss(lo,hi,d);
  f v=.5f+.62f*fb(x*k2,y*k2,s+7,4);f rho=base*(.50f+.85f*v)*(1+.30f*u);if(edge>0){rho+=base*edge*expf(-d*d/(2*we*we));rho+=base*.20f*expf(-cl(d,0,1e9f)/(rr*.22f));}
  rho*=1+gran*(1-2*h);f t=cl(.5f+.9f*fb(x*k2*1.3f+4,y*k2*1.3f,s+19,3),0,1);rho=rho<0?0:rho;for(int c=0;c<3;c++)A[c][i]+=m*rho*(c0.a[c]+(c1.a[c]-c0.a[c])*t);}}
static void lline(f ax,f ay,f bx,f by,f w,f str){f mx_=(ax+bx)/2,my=(ay+by)/2,L=hypotf(bx-ax,by-ay);BOX(mx_,my,L/2+w+2);for(int y=y0;y<y1;y++)for(int x=x0;x<x1;x++){f t=cl(((x-ax)*(bx-ax)+(y-ay)*(by-ay))/(L*L),0,1);f d=w*(1-.30f*t)-hypotf(x-ax-t*(bx-ax),y-ay-t*(by-ay));f m=str*ss(-.7f,.7f,d);if(m>0){long i=(long)y*W+x;for(int k=0;k<3;k++)A[k][i]*=1-m;}}}
static void liftE(f cx,f cy,f a,f b,f an,f str){f R=(a>b?a:b);BOX(cx,cy,R+3);f ca=cosf(an),sa=sinf(an);for(int y=y0;y<y1;y++)for(int x=x0;x<x1;x++){f dx=x-cx,dy=y-cy,u=(dx*ca+dy*sa)/a,w=(-dx*sa+dy*ca)/b,q=sqrtf(u*u+w*w);f d=(1-q)*(a<b?a:b);f m=str*ss(-.8f,.8f,d);if(m>0){long i=(long)y*W+x;for(int k=0;k<3;k++)A[k][i]*=1-m;}}}
/* lift the paint back to paper */
static void lift(f cx,f cy,f r,f wob,f str,uint32_t s,f soft){BOX(cx,cy,r*1.2f+3+soft);f k=1.55f/r;for(int y=y0;y<y1;y++)for(int x=x0;x<x1;x++){f dx=x-cx,dy=y-cy,q=sqrtf(dx*dx+dy*dy);long i=(long)y*W+x;f d=r*(1+wob*1.6f*fb(x*k,y*k,s,3))+(P[i]-.5f)*1.2f*Z-q;f m=str*ss(-.8f-soft,.9f,d);if(m>0)for(int c=0;c<3;c++)A[c][i]*=1-m;}}
static void line(f ax,f ay,f bx,f by,f w,f rho,Pg c){f mx_=(ax+bx)/2,my=(ay+by)/2,L=hypotf(bx-ax,by-ay);BOX(mx_,my,L/2+w+2);for(int y=y0;y<y1;y++)for(int x=x0;x<x1;x++){f t=cl(((x-ax)*(bx-ax)+(y-ay)*(by-ay))/(L*L),0,1);f d=w*(1-.35f*t)-hypotf(x-ax-t*(bx-ax),y-ay-t*(by-ay));f m=ss(-.7f,.7f,d);if(m>0){long i=(long)y*W+x;for(int k=0;k<3;k++)A[k][i]+=m*rho*(1.15f-.5f*P[i])*c.a[k];}}}
static f*load(const char*p,long n){f*d=malloc(n*sizeof(f));FILE*F=fopen(p,"rb");if(!F||fread(d,sizeof(f),n,F)!=(size_t)n){fprintf(stderr,"bad %s\n",p);exit(1);}fclose(F);return d;}
static unsigned char*lu(const char*p,long n){unsigned char*d=calloc(n,1);FILE*F=fopen(p,"rb");if(F){fread(d,1,n,F);fclose(F);}return d;}
int main(int ac,char**v){int bw=atoi(v[3]),bh=atoi(v[4]);W=atoi(v[5]);H=atoi(v[6]);Z=atof(v[7]);long N=(long)W*H;for(int c=0;c<3;c++)A[c]=calloc(N,sizeof(f));P=malloc(N*sizeof(f));f*B=load(v[2],(long)bw*bh),*FD=load("fade.f32",(long)bw*bh);
 /* cold-press paper */
 #pragma omp parallel for
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){f X=x/Z,Y=y/Z;f a=.5f+.40f*fb(X/9.5f,Y/9.5f,11,3)+.20f*gn(X/3.4f,Y/3.4f,23)+.16f*gn(X/34,Y/34,5);P[(long)y*W+x]=cl(a,0,1);}
 Pg cer=pg(104,184,222),cob=pg(74,130,206),teal=pg(92,182,186),ult=pg(66,86,176),deep=pg(34,74,118);
 /* the water, one wet wash */
 #pragma omp parallel for schedule(dynamic,16)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){f X=x/Z,Y=y/Z;f gx=X*bw/4800.f-.5f,gy=Y*bh/6000.f-.5f;int ix=(int)cl(floorf(gx),0,bw-2),iy=(int)cl(floorf(gy),0,bh-2);f u=cl(gx-ix,0,1),w=cl(gy-iy,0,1);f*q=B+(long)iy*bw+ix;f d=(q[0]*(1-u)+q[1]*u)*(1-w)+(q[bw]*(1-u)+q[bw+1]*u)*w;d*=10; /* px at full size */
  if(d<-90)continue;d+=34+20*fb(X/120,Y/120,71,4)+7*fb(X/24,Y/24,73,3);long i=(long)y*W+x;f h=P[i];d+=(h-.5f)*5;f*q2=FD+(long)iy*bw+ix;f fd=(q2[0]*(1-u)+q2[1]*u)*(1-w)+(q2[bw]*(1-u)+q2[bw+1]*u)*w;
  f soft=1.1f+46*ss(.10f,.42f,fb(X/520+3,Y/520,79,2));f m=ss(-soft*.6f,soft,d);if(m<=0)continue;
  f big=fb(X/640,Y/640,83,4),n1=fb(X/330,Y/330,89,3)+.34f*fb(X/62,Y/62,97,3);
  f rho=.20f*(1+.95f*big);if(rho<.05f)rho=.05f;
  f e=n1-.17f;rho*=e>0?1.10f:.84f;if(e>0)rho+=.105f*expf(-e/.028f);                       /* a back-run: the wet front stops and leaves its line */
  f e2=-.23f-n1;if(e2>0)rho+=.070f*expf(-e2/.020f);
  rho+=.17f*expf(-d*d/(2*3.2f*3.2f))*ss(9,1.5f,soft)+.05f*expf(-fabsf(d)/38);rho*=1+.62f*(1-2*h);if(rho<0)rho=0;
  f t=cl(.5f+1.0f*fb(X/450+9,Y/450,101,3),0,1),t2=cl(.15f+1.1f*fb(X/700,Y/700+5,103,3),0,.75f);Pg c=mx(mx(cer,cob,t),teal,t2);for(int k=0;k<3;k++)A[k][i]+=m*rho*c.a[k]*fd;}
 FILE*F=fopen(v[1],"r");char op[4];uint32_t S=9;
 while(fscanf(F,"%3s",op)==1){
  if(op[0]=='D'){f x,y,r,an;int hr,sp;fscanf(F,"%f %f %f %d %f %d",&x,&y,&r,&hr,&an,&sp);x*=Z;y*=Z;r*=Z;S+=77;uint32_t q=hs((int)(x*7),(int)(y*7),5);f a=rnd(&q),b=rnd(&q),cc=rnd(&q),e=rnd(&q),g=rnd(&q);
   Pg c0,c1;if(hr<6){c0=pg(52,66,146);c1=pg(66,92,176);}else if(hr<11){c0=pg(96,192,206);c1=pg(82,168,214);}else if(hr<16){c0=pg(78,160,220);c1=pg(94,180,212);}else if(hr<19){c0=pg(110,132,208);c1=pg(80,138,214);}else{c0=pg(56,94,184);c1=pg(70,118,206);}
   f base=.15f+.36f*a*a;an+=(g-.5f)*.55f;
   if(sp){dab(x,y,r*(1+.5f*cc),r,an+cc*3,.25f,.09f,.20f+.25f*a,1.3f,1.5f*Z+.25f,.5f,c0,c1,S,0);}
   else{f st=1.12f+.95f*cc*cc+.20f*b,q1=sqrtf(st);if(e<.34f)dab(x,y,r*q1*1.12f,r/q1*1.16f,an,.30f,.12f,base*1.05f,0,1,.60f,c0,c1,S,r*(.16f+.22f*b));else dab(x,y,r*q1*1.04f,r/q1*1.06f,an,.34f,.095f,base,.45f+1.05f*b*b,1.5f*Z+.25f,.55f,c0,c1,S,0);}}
  else if(op[0]=='T'){f x,y,R,rot;int ng,no;fscanf(F,"%d %f %f %f %f %d",&no,&x,&y,&R,&rot,&ng);x*=Z;y*=Z;R*=Z;S+=7919;uint32_t q=S*31+no;f col[10][3];int kd[10];for(int i=0;i<ng;i++)fscanf(F,"%f %f %f %d",&col[i][0],&col[i][1],&col[i][2],&kd[i]);f C=R*.885f;
   /* shadow in the water, and one ring going out from it */
   {f sx=x+8*Z,sy=y+12*Z;BOX(sx,sy,R*1.75f);for(int yy=y0;yy<y1;yy++)for(int xx=x0;xx<x1;xx++){f d=hypotf(xx-sx,yy-sy)-R*1.02f;long i=(long)yy*W+xx;f g=d<0?1:expf(-d*d/(2*17*17*Z*Z));f rp=expf(-powf((d-34*Z)/(3.4f*Z),2))*.30f*(1+.9f*fb(xx/(60*Z),yy/(60*Z),S,2));f rr=.30f*g+(rp>0?rp:0)*.30f;if(rr>.004f)for(int k=0;k<3;k++)A[k][i]+=rr*(1+.4f*(1-2*P[i]))*deep.a[k]*.62f;}}
   Pg st0=pg(240,128,96),st1=pg(228,92,92);f sa_[10],sd[10];
   for(int i=0;i<10;i++){sa_[i]=rot+i*.6283185f-1.5707963f+.10f*(rnd(&q)-.5f);sd[i]=1.095f+.05f*(rnd(&q)-.4f)+(i>=ng?.02f:0);f sx=x+cosf(sa_[i])*R*sd[i],sy=y+sinf(sa_[i])*R*sd[i],sr=R*(i<ng?.128f:.142f);lift(sx,sy,sr*1.05f,.05f,.95f,S+i,0);blot(sx,sy,sr,.05f,.62f,.75f,1.5f*Z+.2f,.45f,st0,st1,S+i*3,0);if(i>=ng)lift(sx-sr*.25f,sy-sr*.28f,sr*.24f,.1f,.6f,S+i*5,sr*.2f);}
   lift(x,y,C*1.022f,.012f,.965f,S+40,0);
   f hv=rnd(&q);Pg r0=pg(230,58,32),r1=pg(190,18,40);if(hv>.80f){r0=pg(236,74,96);r1=pg(206,34,74);}else if(hv<.22f){r0=pg(238,84,36);r1=pg(214,40,30);}
   blot(x,y,C,.013f,.80f+.18f*rnd(&q),.34f,2.7f*Z,.34f,r0,r1,S+41,.55f);
   {f a=rnd(&q)*6.283f,rr=C*(.25f+.5f*rnd(&q)),bx=x+cosf(a)*rr,by=y+sinf(a)*rr,br=C*(.22f+.28f*rnd(&q));BOX(bx,by,br*1.5f);for(int yy=y0;yy<y1;yy++)for(int xx=x0;xx<x1;xx++){if(hypotf(xx-x,yy-y)>C*.985f)continue;f d=br*(1+.42f*fb(xx*3.2f/br,yy*3.2f/br,S+43,4))-hypotf(xx-bx,yy-by);long i=(long)yy*W+xx;f m=1-.28f*ss(0,br*.55f,d)+.28f*expf(-d*d/(2*2.2f*2.2f*Z*Z));for(int k=0;k<3;k++)A[k][i]*=m;}}
   /* the turntable and the dish everybody shares */
   {BOX(x,y,R*.50f);f tr=R*.432f;for(int yy=y0;yy<y1;yy++)for(int xx=x0;xx<x1;xx++){f d=hypotf(xx-x,yy-y)-tr*(1+.012f*fb(xx/(40*Z),yy/(40*Z),S+44,2));long i=(long)yy*W+xx;f m=.60f*expf(-d*d/(2*powf(1.4f*Z+.15f,2)))+(d<0?.13f:0);for(int k=0;k<3;k++)A[k][i]*=1-m;}}
   Pg soup=pg(210,180,140);if(ng){for(int k=0;k<3;k++)soup.a[k]=0;for(int i=0;i<ng;i++){Pg c=pg(col[i][0],col[i][1],col[i][2]);for(int k=0;k<3;k++)soup.a[k]+=c.a[k]/ng;}}
   Pg line_=pg(96,104,128),bam=pg(236,204,142);f dy_=-R*.040f;
   lift(x,y+dy_,R*.232f,.012f,.985f,S+45,0);blot(x,y+dy_,R*.230f,.012f,.060f,3.0f,1.2f*Z+.2f,.2f,line_,line_,S+46,0);blot(x+R*.004f,y+dy_+R*.004f,R*.158f,.06f,.62f,.75f,1.7f*Z+.2f,.40f,soup,mx(soup,pg(226,190,120),.35f),S+47,0);lift(x-R*.06f,y+dy_-R*.065f,R*.028f,.10f,.72f,S+48,Z);
   for(int i=0;i<10;i++){f a=rot+i*.6283185f-1.5707963f,ca=cosf(a),sa=sinf(a),bx=x+ca*R*.660f,by=y+sa*R*.660f,rb=R*.152f;
    lift(bx,by,rb,.014f,.985f,S+60+i,0);blot(bx,by,rb*.985f,.014f,.055f,3.4f,1.1f*Z+.2f,.2f,line_,line_,S+70+i,0);
    if(i<ng){Pg c=pg(col[i][0],col[i][1],col[i][2]);Pg c2=mx(c,pg(cl(col[i][0]*1.12f+10,0,250),cl(col[i][1]*1.12f+10,0,250),cl(col[i][2]*1.12f+10,0,250)),.8f);blot(bx,by,rb*.66f,.06f,kd[i]?.95f:.80f,.60f,1.3f*Z+.2f,.38f,c,c2,S+80+i,0);lift(bx-rb*.24f,by-rb*.27f,rb*.115f,.12f,.80f,S+90+i,.6f*Z);}
    else blot(bx+rb*.10f,by+rb*.13f,rb*.60f,.03f,.055f,.8f,1.2f*Z+.2f,.2f,line_,line_,S+80+i,0);
    for(int k=0;k<2;k++){f g=a-.285f-k*.060f+(rnd(&q)-.5f)*.03f,in=R*.535f,ou=R*.795f,ax=x+cosf(g)*ou,ay=y+sinf(g)*ou,cx=x+cosf(g+.015f)*in,cy=y+sinf(g+.015f)*in;lline(ax,ay,cx,cy,1.75f*Z+.15f,.93f);line(ax,ay,cx,cy,1.6f*Z+.12f,.95f,bam);}}
   /* whoever came back sits down */
   for(int i=0;i<ng;i++){f a=sa_[i],ca=cosf(a),sa=sinf(a),tx=-sa,ty=ca,D=R*(sd[i]-.035f+.02f*(rnd(&q)-.5f)),px=x+ca*D,py=y+sa*D,lean=(rnd(&q)-.5f)*.30f;
    Pg c=pg(col[i][0],col[i][1],col[i][2]);Pg cl2=mx(c,pg(cl(col[i][0]*1.15f+14,0,252),cl(col[i][1]*1.15f+14,0,252),cl(col[i][2]*1.15f+14,0,252)),.8f);f sk=rnd(&q);Pg skin=sk<.6f?pg(236,190,150):sk<.85f?pg(218,164,120):pg(170,114,80);
    f sh=R*(.176f+.022f*rnd(&q)),dp=R*(.094f+.012f*rnd(&q));
    /* arms reach in to the bowl */
    f ba=rot+i*.6283185f-1.5707963f,hx=x+cosf(ba)*R*.835f,hy=y+sinf(ba)*R*.835f;for(int k=-1;k<=1;k+=2){f ax=px+tx*sh*.72f*k-ca*dp*.2f,ay=py+ty*sh*.72f*k-sa*dp*.2f,cx=hx+tx*R*.088f*k,cy=hy+ty*R*.088f*k;lline(ax,ay,cx,cy,3.3f*Z+.2f,.95f);line(ax,ay,cx,cy,3.0f*Z+.15f,.85f,skin);}
    liftE(px,py,sh*1.03f,dp*1.05f,a+1.5707963f+lean,.97f);dab(px,py,sh,dp,a+1.5707963f+lean,0,.045f,kd[i]?.90f:.78f,.62f,1.3f*Z+.2f,.40f,c,cl2,S+100+i,0);
    f hd=R*.044f,kx=px-ca*hd+tx*sinf(lean)*R*.05f,ky=py-sa*hd+ty*sinf(lean)*R*.05f,hr=R*(.079f+.008f*rnd(&q));f hh=rnd(&q);if(no==109)hh=i==0?.30f:i==1?.70f:.05f;
    if(hh>.95f&&no!=109){f br=R*.118f;Pg hat=rnd(&q)<.75f?pg(228,190,112):cl2;lift(kx,ky,br*1.04f,.02f,.97f,S+120+i,0);blot(kx,ky,br,.02f,.62f,.8f,1.2f*Z+.2f,.35f,hat,hat,S+130+i,0);blot(kx,ky,br*.55f,.03f,.25f,1.6f,1.1f*Z+.2f,.3f,hat,pg(170,120,70),S+140+i,0);}
    else{Pg hc=hh<.60f?pg(34,30,38):hh<.76f?pg(72,46,34):hh<.83f?pg(142,142,150):hh<.86f?pg(214,212,214):hh<.88f?pg(226,96,146):hh<.90f?pg(58,118,196):hh<.915f?pg(84,160,112):pg(212,152,72);lift(kx,ky,hr*1.05f,.03f,.95f,S+120+i,0);blot(kx,ky,hr,.045f,hh<.76f?1.05f:.85f,.35f,1.2f*Z+.2f,.30f,hc,hc,S+130+i,0);
     if(hh<.10f){f bx=kx+ca*hr*.95f,by=ky+sa*hr*.95f;blot(bx,by,hr*.46f,.03f,1.0f,.3f,1*Z+.2f,.3f,hc,hc,S+150+i,0);}   /* a bun */
     lift(kx-hr*.30f,ky-hr*.34f,hr*.22f,.12f,.42f,S+160+i,hr*.18f);}}
  }}
 fclose(F);
 /* ink inscription and the seal */
 unsigned char*I=lu(v[8],N),*E=lu(v[9],N),*G=lu("gou.u8",N);Pg ink=pg(38,36,44),sl=pg(206,34,26);
 #pragma omp parallel for
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){long i=(long)y*W+x;f X=x/Z,Y=y/Z;if(I[i]){f m=I[i]/255.f*(.80f+.38f*fb(X/46,Y/46,211,3))*(1+.30f*(1-2*P[i]));for(int k=0;k<3;k++)A[k][i]+=m*ink.a[k];}
  if(G[i]){f m=.94f*G[i]/255.f;for(int k=0;k<3;k++)A[k][i]*=1-m;}
  if(E[i]){f sp=ss(.74f,.90f,P[i]+.22f*fb(X/22,Y/22,223,3));f m=E[i]/255.f*(.98f+.22f*fb(X/60,Y/60,227,2))*(1-.85f*sp);for(int k=0;k<3;k++)A[k][i]+=m*sl.a[k];}}
 unsigned char*O=malloc(N*3);
 #pragma omp parallel for
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){long i=(long)y*W+x;f hx=P[(long)y*W+(x+1<W?x+1:x)]-P[(long)y*W+(x?x-1:0)],hy=P[(long)(y+1<H?y+1:y)*W+x]-P[(long)(y?y-1:0)*W+x];f sh=1-.075f*(hx+hy)*(Z<1?Z*1.3f:1);f tone=1+.010f*fb(x/(900*Z),y/(900*Z),307,3);f b[3]={253*tone,250*tone,241*tone};for(int k=0;k<3;k++){f c=b[k]*sh*expf(-A[k][i]);O[i*3+k]=(unsigned char)cl(c+.5f,0,255);}}
 F=fopen(v[10],"wb");fwrite(O,1,N*3,F);fclose(F);return 0;}
