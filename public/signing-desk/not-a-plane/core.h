/* a small watercolor engine, shared by the four seasons. Pigment is absorbance per channel, so washes glaze. */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
typedef float f;
static int W,H;static f Z;static f*A[3],*P;static f PB[3]={253,250,241};
static inline uint32_t hs(int x,int y,uint32_t s){uint32_t h=s*374761393u+(uint32_t)x*668265263u+(uint32_t)y*2246822519u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static const f GX[8]={1,-1,0,0,.7071f,-.7071f,.7071f,-.7071f},GY[8]={0,0,1,-1,.7071f,.7071f,-.7071f,-.7071f};
static inline f gn(f x,f y,uint32_t s){int X=(int)floorf(x),Y=(int)floorf(y);f u=x-X,v=y-Y;f a=u*u*u*(u*(u*6-15)+10),b=v*v*v*(v*(v*6-15)+10);
 #define G(i,j) ({uint32_t q=hs(X+i,Y+j,s)&7;GX[q]*(u-i)+GY[q]*(v-j);})
 f p=G(0,0),q=G(1,0),r=G(0,1),t=G(1,1);p+=a*(q-p);r+=a*(t-r);return 1.55f*(p+b*(r-p));}
static inline f fb(f x,f y,uint32_t s,int o){f v=0,a=.55f;for(int i=0;i<o;i++){v+=a*gn(x,y,s+i*101);x=x*2.03f+17.3f;y=y*2.03f-9.1f;a*=.5f;}return v;}
static inline f cl(f x,f a,f b){return x<a?a:x>b?b:x;}
static inline f ss(f a,f b,f x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static inline f rnd(uint32_t*s){*s=*s*1664525u+1013904223u;return (*s>>8)/16777216.f;}
typedef struct{f a[3];}Pg;
static Pg pg(f r,f g,f b){Pg p;p.a[0]=-logf(cl(r,2,254)/255);p.a[1]=-logf(cl(g,2,254)/255);p.a[2]=-logf(cl(b,2,254)/255);return p;}
static Pg mx(Pg a,Pg b,f t){for(int i=0;i<3;i++)a.a[i]+=(b.a[i]-a.a[i])*t;return a;}
static Pg sc(Pg a,f t){for(int i=0;i<3;i++)a.a[i]*=t;return a;}
#define BOX(cx,cy,R) int x0=(int)cl(floorf((cx)-(R)),0,W),x1=(int)cl(ceilf((cx)+(R))+1,0,W),y0=(int)cl(floorf((cy)-(R)),0,H),y1=(int)cl(ceilf((cy)+(R))+1,0,H)
#define EACH for(int y=y0;y<y1;y++)for(int x=x0;x<x1;x++)
static void blot(f cx,f cy,f r,f wob,f base,f edge,f we,f gran,Pg c0,Pg c1,uint32_t s,f dry){f sm=cl((r-1.6f)/6.f,0,1);edge*=sm;f in_=.22f*sm;BOX(cx,cy,r*1.35f+3);f k=1.55f/r,k2=.95f/r;
 EACH{f dx=x-cx,dy=y-cy,q=sqrtf(dx*dx+dy*dy);if(q>r*1.3f+3)continue;long i=(long)y*W+x;f h=P[i];f d=r*(1+wob*1.6f*fb(x*k,y*k,s,3))+(h-.5f)*2.2f*Z-q;if(d<-1)continue;f m=ss(-.8f,.9f,d);
  f v=.5f+.62f*fb(x*k2,y*k2,s+7,4);f rho=base*(.50f+.85f*v);rho+=base*edge*expf(-d*d/(2*we*we));rho+=base*in_*expf(-cl(d,0,1e9f)/(r*.20f));rho*=1+gran*(1-2*h);if(dry>0)m*=1-dry*ss(.70f,.86f,h+.16f*fb(x*k*2,y*k*2,s+31,2));
  f t=cl(.5f+.9f*fb(x*k2*1.3f+4,y*k2*1.3f,s+19,3),0,1);rho=rho<0?0:rho;for(int c=0;c<3;c++)A[c][i]+=m*rho*(c0.a[c]+(c1.a[c]-c0.a[c])*t);}}
/* a loaded round brush: pointed where it lands, full where it lifts */
static void dab(f cx,f cy,f a,f b,f an,f tap,f wob,f base,f edge,f we,f gran,Pg c0,Pg c1,uint32_t s,f soft){f sm=cl(((a<b?a:b)-1.2f)/5.f,0,1);edge*=sm;f R=(a>b?a:b);BOX(cx,cy,R*1.5f+4+soft);f ca=cosf(an),sa=sinf(an),rr=sqrtf(a*b),k=1.5f/rr,k2=.9f/rr;
 EACH{f dx=x-cx,dy=y-cy,u=(dx*ca+dy*sa)/a,w=(-dx*sa+dy*ca)/b;if(u<-1.6f||u>1.6f)continue;w/=1+tap*cl(u,-1.2f,1);f q=sqrtf(u*u+w*w);if(q>1.55f)continue;long i=(long)y*W+x;f h=P[i];
  f lr=q>1e-3f?q/sqrtf(u*u/(a*a)+w*w/(b*b)+1e-9f):b;f d=(1+wob*1.6f*fb(x*k,y*k,s,3)-q)*lr+(h-.5f)*2.2f*Z;f lo=-.8f-soft,hi=.9f+soft;if(d<lo)continue;f m=ss(lo,hi,d);
  f v=.5f+.62f*fb(x*k2,y*k2,s+7,4);f rho=base*(.50f+.85f*v)*(1+.30f*u);if(edge>0){rho+=base*edge*expf(-d*d/(2*we*we));rho+=base*.20f*sm*expf(-cl(d,0,1e9f)/(rr*.22f));}
  rho*=1+gran*(1-2*h);f t=cl(.5f+.9f*fb(x*k2*1.3f+4,y*k2*1.3f,s+19,3),0,1);rho=rho<0?0:rho;for(int c=0;c<3;c++)A[c][i]+=m*rho*(c0.a[c]+(c1.a[c]-c0.a[c])*t);}}
static void lift(f cx,f cy,f r,f wob,f str,uint32_t s,f soft){BOX(cx,cy,r*1.2f+3+soft);f k=1.55f/r;EACH{f dx=x-cx,dy=y-cy,q=sqrtf(dx*dx+dy*dy);long i=(long)y*W+x;f d=r*(1+wob*1.6f*fb(x*k,y*k,s,3))+(P[i]-.5f)*1.2f*Z-q;f m=str*ss(-.8f-soft,.9f,d);if(m>0)for(int c=0;c<3;c++)A[c][i]*=1-m;}}
static void liftE(f cx,f cy,f a,f b,f an,f str){f R=(a>b?a:b);BOX(cx,cy,R+3);f ca=cosf(an),sa=sinf(an);EACH{f dx=x-cx,dy=y-cy,u=(dx*ca+dy*sa)/a,w=(-dx*sa+dy*ca)/b,q=sqrtf(u*u+w*w);f d=(1-q)*(a<b?a:b);f m=str*ss(-.8f,.8f,d);if(m>0){long i=(long)y*W+x;for(int k=0;k<3;k++)A[k][i]*=1-m;}}}
#define SEG f mx_=(ax+bx)/2,my=(ay+by)/2,L=hypotf(bx-ax,by-ay)+1e-6f;BOX(mx_,my,L/2+w+2)
static void line(f ax,f ay,f bx,f by,f w,f w2,f rho,Pg c){SEG;EACH{f t=cl(((x-ax)*(bx-ax)+(y-ay)*(by-ay))/(L*L),0,1);f d=w+(w2-w)*t-hypotf(x-ax-t*(bx-ax),y-ay-t*(by-ay));f m=ss(-.7f,.7f,d);if(m>0){long i=(long)y*W+x;for(int k=0;k<3;k++)A[k][i]+=m*rho*(1.15f-.5f*P[i])*c.a[k];}}}
static void lline(f ax,f ay,f bx,f by,f w,f w2,f str){SEG;EACH{f t=cl(((x-ax)*(bx-ax)+(y-ay)*(by-ay))/(L*L),0,1);f d=w+(w2-w)*t-hypotf(x-ax-t*(bx-ax),y-ay-t*(by-ay));f m=str*ss(-.7f,.7f,d);if(m>0){long i=(long)y*W+x;for(int k=0;k<3;k++)A[k][i]*=1-m;}}}
/* one continuous stroke: every segment goes into a mask first, so joints don't show */
static f*SM;static int sx0,sy0,sx1,sy1;
static void sbegin(void){if(!SM)SM=calloc((long)W*H,sizeof(f));sx0=W;sy0=H;sx1=sy1=0;}
static void sadd(f ax,f ay,f bx,f by,f w,f w2){SEG;if(x0>=x1||y0>=y1)return;if(x0<sx0)sx0=x0;if(y0<sy0)sy0=y0;if(x1>sx1)sx1=x1;if(y1>sy1)sy1=y1;EACH{f t=cl(((x-ax)*(bx-ax)+(y-ay)*(by-ay))/(L*L),0,1);f d=w+(w2-w)*t-hypotf(x-ax-t*(bx-ax),y-ay-t*(by-ay))+(P[(long)y*W+x]-.5f)*.9f*Z;f m=ss(-.7f,.7f,d);long i=(long)y*W+x;if(m>SM[i])SM[i]=m;}}
static void send_(f lf,f rho,Pg c0,Pg c1,f sc_,uint32_t s){for(int y=sy0;y<sy1;y++)for(int x=sx0;x<sx1;x++){long i=(long)y*W+x;f m=SM[i];if(m<=0)continue;SM[i]=0;f t=cl(.5f+1.1f*fb(x/(sc_*Z),y/(sc_*Z),s,4),0,1);f r=rho*(.72f+.6f*t)*(1.2f-.5f*P[i]);for(int k=0;k<3;k++)A[k][i]=A[k][i]*(1-m*lf)+m*r*(c0.a[k]+(c1.a[k]-c0.a[k])*t);}}
static f*load(const char*p,long n){f*d=malloc(n*sizeof(f));FILE*F=fopen(p,"rb");if(!F||fread(d,sizeof(f),n,F)!=(size_t)n){fprintf(stderr,"bad %s\n",p);exit(1);}fclose(F);return d;}
static unsigned char*lu(const char*p,long n){unsigned char*d=calloc(n,1);FILE*F=fopen(p,"rb");if(F){if(fread(d,1,n,F)){}fclose(F);}return d;}
static void start(int w,int h,f z){W=w;H=h;Z=z;long N=(long)W*H;for(int c=0;c<3;c++)A[c]=calloc(N,sizeof(f));P=malloc(N*sizeof(f));
 #pragma omp parallel for
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){f X=(.829f*x-.559f*y)/Z,Y=(.559f*x+.829f*y)/Z,X2=(.35f*x+.937f*y)/Z,Y2=(-.937f*x+.35f*y)/Z;f a=.5f+.26f*fb(X/9.5f,Y/9.5f,11,3)+.24f*fb(X2/8.3f,Y2/8.3f,13,2)+.20f*gn(X/3.4f,Y/3.4f,23)+.16f*gn(X2/34,Y2/34,5);P[(long)y*W+x]=cl(a,0,1);}}
/* ink lettering, white gouache, red seal, then the light on the paper */
static void finish(const char*out){long N=(long)W*H;unsigned char*I=lu("ink.u8",N),*E=lu("seal.u8",N),*Gw=lu("gou.u8",N);Pg ink=pg(38,36,44),sl=pg(206,34,26);
 #pragma omp parallel for
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){long i=(long)y*W+x;f X=x/Z,Y=y/Z;if(I[i]){f m=I[i]/255.f*(.80f+.38f*fb(X/46,Y/46,211,3))*(1+.30f*(1-2*P[i]));for(int k=0;k<3;k++)A[k][i]+=m*ink.a[k];}
  if(Gw[i]){f m=.94f*Gw[i]/255.f;for(int k=0;k<3;k++)A[k][i]*=1-m;}
  if(E[i]){f sp=ss(.74f,.90f,P[i]+.22f*fb(X/22,Y/22,223,3));f m=E[i]/255.f*(.98f+.22f*fb(X/60,Y/60,227,2))*(1-.85f*sp);for(int k=0;k<3;k++)A[k][i]+=m*sl.a[k];}}
 unsigned char*O=malloc(N*3);
 #pragma omp parallel for
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){long i=(long)y*W+x;f hx=P[(long)y*W+(x+1<W?x+1:x)]-P[(long)y*W+(x?x-1:0)],hy=P[(long)(y+1<H?y+1:y)*W+x]-P[(long)(y?y-1:0)*W+x];f sh=1-.075f*(hx+hy)*(Z<1?Z*1.3f:1);f tone=1+.010f*fb(x/(900*Z),y/(900*Z),307,3);for(int k=0;k<3;k++)O[i*3+k]=(unsigned char)cl(PB[k]*tone*sh*expf(-A[k][i])+.5f,0,255);}
 FILE*F=fopen(out,"wb");fwrite(O,1,N*3,F);fclose(F);}
