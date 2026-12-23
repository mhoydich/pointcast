#include "core.h"
#include <sys/stat.h>
static long sz(const char*p){struct stat s;if(stat(p,&s)){fprintf(stderr,"no %s\n",p);exit(1);}return s.st_size/4;}
static f*LT;static const f HX=2480,HY=2740;
static inline f rho_(f X,f Y){f dx=X-HX,dy=Y-HY,t=(atan2f(dy,dx)+3.14159265f)/6.2831853f*4096;int i=(int)cl(t,0,4095);f u=t-i;f L=LT[i]*(1-u)+LT[i+1]*u;return hypotf(dx,dy)/L;}
int main(int c_,char**v){start(atoi(v[1]),atoi(v[2]),atof(v[3]));LT=load("dew_L.bin",4097);
 /* dusk outside, night where the site went dark, and morning coming up in the middle */
 enum{K=9};f R[K]={0,.10,.21,.34,.47,.5663,.66,.84,1.02};Pg C[K];C[0]=sc(pg(255,226,150),.30f);C[1]=sc(pg(250,206,118),.62f);C[2]=sc(pg(176,186,116),.86f);C[3]=sc(pg(70,128,128),1.02f);C[4]=sc(pg(28,66,98),1.12f);C[5]=sc(pg(16,28,62),1.18f);C[6]=sc(pg(34,40,86),1.08f);C[7]=sc(pg(96,78,128),1.0f);C[8]=sc(pg(170,118,140),.94f);
 Pg moss=pg(38,64,60),rust=pg(170,84,58);
 #pragma omp parallel for schedule(dynamic,16)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){long i=(long)y*W+x;f X=x/Z,Y=y/Z,g=P[i];f big=fb(X/900,Y/900,21,4),mid=fb(X/300,Y/300,23,4);f q=rho_(X,Y);f qq=q+.050f*big+.020f*mid;f w=ss(.9f,1.5f,q);qq=qq>1.02f?1.02f:qq<0?0:qq;int k=0;while(k<K-2&&qq>R[k+1])k++;f u=ss(0,1,(qq-R[k])/(R[k+1]-R[k]));Pg c=mx(C[k],C[k+1],u);
  /* the edge of the wash, soft in places, hard in others */
  f reach=1.17f+.16f*fb(X/520+3,Y/520,29,4)+.03f*fb(X/70,Y/70,31,3);f e=(reach-q)*2200;/* px */ f soft=8+150*ss(-.05f,.4f,fb(X/700,Y/700+5,33,2));f m=ss(-soft*.5f,soft,e);if(m<=0)continue;f out=ss(1.0f,1.22f,q);
  f rho=(1-.50f*out)*(1+.42f*mid+.30f*big);rho+=.30f*expf(-e*e/(2*4.f*4.f))*ss(40,10,soft)*.8f;
  f n=mid-.13f;if(n>0)rho+=.16f*expf(-n/.03f);n=-.22f-mid;if(n>0)rho+=.10f*expf(-n/.03f);
  /* grass and trees, out of focus */
  f bl=ss(.02f,.34f,fb(X/150+1.5f*fb(X/600,Y/900,41,2),Y/1500,43,3));f bl2=ss(.05f,.45f,fb(X/420,Y/520,45,3));f mask=ss(.30f,.62f,q);
  rho*=1+.55f*(1-2*g);if(rho<0)rho=0;for(int j=0;j<3;j++)A[j][i]+=m*(rho*c.a[j]+mask*(.30f*bl*moss.a[j]+.20f*bl2*(q>.8f?rust.a[j]:moss.a[j]))*(1+.4f*(1-2*g)));}
 /* threads: white where it's dark, grey where they run out over bare paper */
 {long n=sz("dew_seg.bin")/6;f*s=load("dew_seg.bin",n*6);Pg gr=pg(120,122,134);for(long i=0;i<n;i++,s+=6){f mxv=(s[0]+s[2])/2,myv=(s[1]+s[3])/2;f q=rho_(mxv,myv);f wd=s[4]*Z+.18f;f str=s[4]>1.2f?.80f:s[4]>.7f?.62f:.46f;if(Z<.6f)str*=.8f;lline(s[0]*Z,s[1]*Z,s[2]*Z,s[3]*Z,wd,wd,str);if(q>1.06f)line(s[0]*Z,s[1]*Z,s[2]*Z,s[3]*Z,wd*.9f,wd*.9f,.55f*ss(1.06f,1.25f,q),gr);}}
 /* dew */
 {long n=sz("dew_drops.bin")/5;f*d=load("dew_drops.bin",n*5);Pg dark=pg(10,22,48),gd=pg(246,178,40),gd2=pg(214,118,20);Pg ti[5]={pg(196,204,250),pg(255,226,196),pg(206,240,246),pg(250,206,214),pg(214,222,250)};
  for(long i=0;i<n;i++,d+=5){f x=d[0]*Z,y=d[1]*Z,r=d[2]*Z;int hr=(int)d[3],au=d[4]>.5f;uint32_t s=(uint32_t)i*2654435761u+7;f a=rnd(&s),b=rnd(&s);Pg t=ti[hr<5?0:hr<10?1:hr<16?2:hr<20?3:4];if(au)r=r*1.12f+1.3f*Z;f q=rho_(d[0],d[1]);f lit=ss(.36f,.12f,q);
   int R0=(int)(r*1.7f+3);int x0=(int)cl(x-R0,0,W),x1=(int)cl(x+R0+1,0,W),y0=(int)cl(y-R0,0,H),y1=(int)cl(y+R0+1,0,H);
   EACH{f dx=x+0-(x),dy=0;dx=(f)x-d[0]*Z;dy=(f)y-d[1]*Z;f h=hypotf(dx,dy)/r;long j=(long)y*W+x;if(au){f gl=expf(-h*h/2.0f)*.30f;for(int k=0;k<3;k++)A[k][j]=A[k][j]*(1-gl)+gl*.30f*gd.a[k];}
    if(h>1.35f)continue;f m=ss(1.10f+.35f/r,.90f-.25f/r,h);if(m<=0)continue;f up=-dy/r;  /* a drop shows the sky upside down: dark on top, bright below */
    f low=ss(-.55f,.85f,-up);f br=(.58f+.40f*low)*(.86f+.2f*b);f rim=expf(-powf((h-.93f)/.16f,2))*(.55f+.45f*up);
    for(int k=0;k<3;k++){f v=A[k][j];f in=v*(1-br)+(au?(.62f+.35f*(1-low))*gd.a[k]+.18f*(1-low)*gd2.a[k]:(.40f+.5f*a)*t.a[k])+(rim>0?rim*(.34f+.55f*lit)*dark.a[k]:0)+lit*(1-low)*.16f*dark.a[k];A[k][j]=v*(1-m)+m*in;}}
   lift(x-r*.30f,y-r*.36f,r*.26f+.12f,.0f,.92f,1,.35f*Z);if(r>5*Z)lift(x+r*.26f,y+r*.44f,r*.15f,.0f,.55f,1,.4f*Z);}}
 /* the branch it hangs from */
 {Pg bk=pg(44,32,34),bk2=pg(120,84,66);long n=sz("dew_br.bin")/6;f*s=load("dew_br.bin",n*6);long i=0;while(i<n){long j=i;sbegin();do{f*q=s+j*6;sadd(q[0]*Z,q[1]*Z,q[2]*Z,q[3]*Z,q[4]*Z+.2f,q[5]*Z+.2f);j++;}while(j<n&&s[j*6]==s[(j-1)*6+2]&&s[j*6+1]==s[(j-1)*6+3]);send_(.92f,.95f,bk2,bk,60,83+i);
   sbegin();for(long k=i;k<j;k++){f*q=s+k*6;sadd(q[0]*Z,(q[1]+q[4]*.42f)*Z,q[2]*Z,(q[3]+q[5]*.42f)*Z,q[4]*.48f*Z,q[5]*.48f*Z);}send_(0,.55f,bk,bk,40,85+i);
   for(long k=i;k<j;k+=1){f*q=s+k*6;if(q[4]>9&&hs(k,3,9)%3==0)lline((q[0])*Z,(q[1]-q[4]*.55f)*Z,q[2]*Z,(q[3]-q[5]*.55f)*Z,q[4]*.10f*Z,q[4]*.06f*Z,.35f);}i=j;}}
 {long n=sz("dew_leaf.bin")/8;f*l=load("dew_leaf.bin",n*8);Pg LC[6]={pg(206,60,36),pg(226,118,34),pg(236,172,48),pg(168,46,44),pg(196,140,58),pg(150,92,52)};Pg vein=pg(110,48,34);
  for(long i=0;i<n;i++,l+=8){uint32_t s=900+i*37;f x=l[0]*Z,y=l[1]*Z,a=l[2]*Z,b=l[3]*Z,an=l[4];int k=(int)l[5];Pg c0=LC[k],c1=LC[(k+1)%6];if(l[6]>=0){lline(l[6]*Z,l[7]*Z,x+cosf(an)*a*.96f,y+sinf(an)*a*.96f,2.6f*Z+.2f,2.2f*Z+.2f,.8f);line(l[6]*Z,l[7]*Z,x+cosf(an)*a*.96f,y+sinf(an)*a*.96f,2.6f*Z+.2f,2.2f*Z+.2f,.9f,vein);}
   liftE(x,y,a*1.0f,b*1.02f,an,.93f);dab(x,y,a,b,an,.26f,.10f,.92f,.60f,2.2f*Z+.2f,.45f,c0,c1,s,0);dab(x-cosf(an)*a*.25f,y-sinf(an)*a*.25f,a*.46f,b*.55f,an+.2f,0,.2f,.34f,0,1,.5f,c1,vein,s+3,b*.45f);
   f ca=cosf(an),sa=sinf(an);line(x+ca*a*.95f,y+sa*a*.95f,x-ca*a*.86f,y-sa*a*.86f,1.8f*Z+.15f,.7f*Z+.1f,.72f,vein);for(int j=-3;j<=2;j++){f t=j*.24f;f bx=x+ca*a*t,by=y+sa*a*t;for(int e=-1;e<=1;e+=2)line(bx,by,bx-ca*b*.55f-sa*b*.62f*e,by-sa*b*.55f+ca*b*.62f*e,1.0f*Z+.1f,.4f*Z+.1f,.42f,vein);}}}
 finish("o.rgb");return 0;}
