/* Not a Plane: a page from the plane spotter's log. Imperial Hill, El Segundo, December 23, 2026, at 4:58. */
#include "core.h"
#define YH 2900.f
#define X0 280.f
#define X1 4520.f
#define Y0 280.f
#define Y1 4180.f
#define MX 2900.f
#define MY 1694.f
#define MR 440.f
static f at(f*a,f X){int i=(int)cl(X,0,4798);return a[i]+(a[i+1]-a[i])*(X-i);}
/* the seas on the moon: latitude, east longitude, radius in degrees, stretch, weight. Orthographic, then turned the way she's turned as she rises here */
static const f SEA[][5]={{33,-16,19,1,1},{28,17,11.5f,1,.95f},{8.5f,31,14,1,1},{17,59,8.5f,1,1},{-7,51,11,1,.9f},{-15,35,6,1,.8f},{13,4,4.5f,1,.6f},{-20,-16,11.5f,1,.85f},{-24,-39,7,1,.95f},{-10,-23,7,1,.8f},{7,-31,9,1,.6f},{20,-52,15,1,.95f},{4,-50,14,1,.9f},{40,-56,11,1,.75f},{-6,-46,9,1,.75f},{57,-26,5,1,.30f},{58,-8,5,1,.32f},{57,10,5,1,.30f},{53,27,5,1,.26f},{17,28,9,1,.8f},{25,-34,11,1,.8f},{12,-44,12,1,.8f},{1,2,4,1,.4f},{-1,40,7,1,.8f},{45,-32,6,1,.6f}};
static f seas(f x,f y,f wob){f r2=x*x+y*y;if(r2>=1)return 0;f z=sqrtf(1-r2),o=1;for(unsigned i=0;i<sizeof(SEA)/sizeof(SEA[0]);i++){f la=SEA[i][0]*.0174533f,lo=SEA[i][1]*.0174533f;f a=acosf(cl(x*cosf(la)*sinf(lo)+y*sinf(la)+z*cosf(la)*cosf(lo),-1,1))*57.29578f;o*=1-SEA[i][4]*ss(1.34f,.62f,a/SEA[i][2]+wob);}return 1-o;}
static void spill(const char*p,f lf,f rho,Pg c0,Pg c1,uint32_t s,f fadeT,f fadeB){unsigned char*M=lu(p,(long)W*H);
 #pragma omp parallel for
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){long i=(long)y*W+x;if(!M[i])continue;f X=x/Z,Y=y/Z,m=M[i]/255.f,t=cl(.5f+1.0f*fb(X/150,Y/90,s,4),0,1);f r=rho*(.72f+.6f*t)*(1.22f-.5f*P[i]);if(fadeB>fadeT)r*=1-.55f*ss(fadeT,fadeB,Y);for(int k=0;k<3;k++)A[k][i]=A[k][i]*(1-m*lf)+m*r*(c0.a[k]+(c1.a[k]-c0.a[k])*t);}free(M);}
int main(int c_,char**v){start(atoi(v[1]),atoi(v[2]),atof(v[3]));f*R=load("ridge.f32",4800),*N=load("near.f32",4800),*HL=load("hill.f32",4800);
 Pg blue=pg(96,140,204),lav=pg(170,160,212),rose=pg(242,158,168),peach=pg(250,206,164),shade=pg(120,140,184),far=pg(104,108,164),glow=pg(244,148,126),slate=pg(78,92,140),haze=pg(176,152,188),field=pg(90,104,112),field2=pg(104,122,92),tar=pg(206,184,196),gold=pg(168,144,82),green=pg(92,116,74),deep=pg(48,58,70);
 #pragma omp parallel for schedule(dynamic,16)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){long i=(long)y*W+x;f X=x/Z,Y=y/Z,g=P[i];f d=fminf(fminf(X-X0,X1-X),fminf(Y-Y0,Y1-Y))+5*fb(X/80,Y/80,41,3)+2.2f*gn(X/15,Y/15,42)+(g-.5f)*3;f tail=ss(.30f,.55f,fb(X/240,Y/36,43,3))*ss(26,0,d);if(d<-3)continue;f bm=ss(-1.6f,2.4f,d)*(1-.8f*tail),pool=1+.42f*expf(-(d-8)*(d-8)/46)+.10f*expf(-d/60);
  f a[3]={0,0,0},gr=1+.42f*(1-2*g);
  #define ADD(m,c) {f mm=(m);if(mm>0)for(int k=0;k<3;k++)a[k]+=mm*(c).a[k];}
  #define COV(m) {f mm=(m);for(int k=0;k<3;k++)a[k]*=1-mm;}
  f al=(YH-Y)/300,ry=YH-at(R,X)*300+2.2f*fb(X/26,3,51,2),ny=YH-at(N,X)*300+5*fb(X/40,4,52,3),hy=at(HL,X)+7*fb(X/34,5,53,3);
  f md=MR-hypotf(X-MX,Y-MY)+3.2f*fb(X/170,Y/170,54,2)+(g-.5f)*2.2f,on=ss(-1.4f,1.4f,md);
  /* sky: the earth's own shadow low down, the pink belt over it, blue on top. Wet paper, one pass */
  {f q=al+.46f*fb(X/1150,Y/470,61,4)+.15f*fb(X/300,Y/170,62,3),tx=(1+.22f*fb(X/640,Y/300,63,4))*gr;f b=fb(X/900,Y/520,64,2);tx*=1+.10f*expf(-powf((b-.16f)/.05f,2))*ss(4.4f,6.6f,al)-.16f*ss(.16f,.46f,b)*ss(3.6f,6.2f,al);
   ADD(.50f*ss(2.45f,1.0f,q)*tx,shade);ADD(.62f*ss(1.0f,2.5f,q)*ss(5.9f,3.4f,q)*tx,rose);ADD(.44f*ss(3.2f,5.2f,q)*ss(8.2f,6.0f,q)*tx,lav);ADD(.78f*ss(4.7f,8.6f,q)*tx,blue);ADD(.22f*ss(.9f,.0f,q)*tx,rose);
   f ha=expf(-cl(-md,0,1e9f)/330);COV(.50f*ha*ha);ADD(.17f*ha*(1+.5f*fb(X/200,Y/200,65,3))*gr,peach);if(md<0)ADD(.10f*expf(-md*md/90)*gr,lav);}
  /* the moon is mostly the paper */
  if(on>0){COV(on);f u=(X-MX)/MR,w=-(Y-MY)/MR,th=54.3f*.0174533f,xm=u*cosf(th)+w*sinf(th),ym=-u*sinf(th)+w*cosf(th);f nz=fb(X/62,Y/62,66,4),s=seas(xm+.05f*fb(X/120,Y/120,166,3),ym+.05f*fb(X/120,Y/120,167,3),.42f*nz),s2=seas(xm+.02f,ym-.015f,.6f*fb(X/24,Y/24,67,3));
   f lim=sqrtf(cl(1-u*u-w*w,0,1)),mo=.5f+.6f*fb(X/150,Y/150,68,4);Pg cream=pg(252,226,168),sea=pg(158,150,186),sea2=pg(202,160,140);
   ADD(on*(.20f+.16f*mo+.20f*(1-lim)+.12f*ss(.1f,-1,w))*gr,cream);ADD(on*(.40f*s+.20f*s2*s)*(.72f+.5f*mo)*gr,mx(sea,sea2,cl(.30f+.9f*fb(X/210,Y/210,69,3)-.25f*w,0,1)));ADD(on*.20f*expf(-md*md/60)*gr,sea2);
   /* Tycho and its rays, Copernicus, Kepler: left lighter */
   f tx_=xm+.139f,ty=ym+.682f,td=hypotf(tx_,ty),an=atan2f(ty,tx_),ray=ss(.35f,.75f,.5f+.6f*gn(an*3.4f+9,2,70))*expf(-td/.42f);f br=.55f*ray+.8f*expf(-td*td/.0016f)+.55f*expf(-(powf(xm+.337f,2)+powf(ym-.168f,2))/.0022f)+.4f*expf(-(powf(xm+.61f,2)+powf(ym-.141f,2))/.001f)+.4f*expf(-(powf(xm+.668f,2)+powf(ym-.40f,2))/.0008f);COV(on*cl(.62f*br,0,.8f));}
  /* the San Gabriels, with the last of the sun on the high part */
  if(Y>ry-4&&Y<YH+80){f dd=Y-ry,m=ss(-1.5f,1.6f,dd+(g-.5f)*2);f sp=fb((X+.85f*dd)/92,dd/230+X/1100,71,4),s2=fb((X-.65f*dd)/52,dd/170+X/700,72,3),hz=ss(YH+60,YH-300,Y);f top=ss(1.18f,1.72f,al)*ss(-.30f,.22f,sp+.10f);
   COV(m*.45f);ADD(m*(.20f+.62f*hz)*(.66f+.55f*ss(-.12f,.46f,sp)+.24f*s2)*(1-.55f*top)*gr,mx(far,slate,.30f*ss(0,.5f,sp)));ADD(m*.60f*top*(.8f+.5f*s2)*gr,glow);ADD(m*.34f*expf(-dd*dd/30)*gr,far);}
  if(Y>ny-4&&Y<YH+80){f dd=Y-ny,m=ss(-1.5f,1.8f,dd);f sp=fb((X+.7f*dd)/70,dd/110,73,4);COV(m*.30f);ADD(m*(.30f+.46f*ss(YH+40,YH-170,Y))*(.75f+.7f*sp)*gr,slate);ADD(m*.30f*ss(YH-60,YH+40,Y)*gr,haze);}
  /* the airfield */
  if(Y>YH-6){f m=ss(YH-6,YH+10,Y),t=cl((Y-YH)/(hy-YH+1),0,1),k=(Y-YH)/(5864-X);COV(m*.72f);f n=fb((X-5864)/(260*(.25f+t)),Y/(60*(.3f+t)),75,4);Pg c=mx(mx(haze,field,ss(0,.35f,t)),field2,.65f*ss(.25f,.7f,t)*ss(-.2f,.3f,n));f run=fmaxf(ss(.0212f,.0222f,k)*ss(.0328f,.0318f,k),ss(.0512f,.0526f,k)*ss(.0698f,.0684f,k)),taxi=ss(.0900f,.0912f,k)*ss(.1080f,.1068f,k);f road=ss(.1165f,.1175f,k)*ss(.1355f,.1345f,k);run=fmaxf(fmaxf(run,.62f*taxi),.45f*road);
   ADD(m*(.34f+.56f*t)*(1+.42f*n)*(1-.80f*run)*gr,c);ADD(m*run*(.22f+.16f*t)*(1+.4f*n)*gr,tar);ADD(m*.24f*ss(.18f,0,t)*gr,haze);}
  /* the hill we're standing on */
  if(Y>hy-8){f dd=Y-hy,m=ss(-3,4,dd+5*gn(X/9,Y/16,76));f n=fb(X/230,Y/120,77,4),n2=fb(X/30,Y/46,78,3);COV(m*.92f);ADD(m*(.62f+.30f*n+.26f*n2)*gr,mx(gold,green,cl(.45f+1.3f*n+.0009f*dd,0,1)));ADD(m*ss(20,460,dd)*(.34f+.3f*n)*gr,deep);}
  for(int k=0;k<3;k++)A[k][i]+=(a[k]<0?0:a[k])*bm*pool;}
 /* the town */
 {FILE*F=fopen("blocks.f32","rb");f b[4];uint32_t s=5;while(fread(b,4,4,F)==4){f x=b[0]*Z,yb=b[1]*Z,w=b[2]*Z,h=b[3]*Z;int tall=b[3]>80;for(int y=(int)(yb-h);y<yb;y++)for(int xx=(int)(x-w/2);xx<x+w/2;xx++){if(xx<0||xx>=W||y<0)continue;long i=(long)y*W+xx;f fd=tall?ss(yb-10*Z,yb-h*.75f,y):.8f;f r=(tall?.34f:.24f)*(.35f+.65f*fd)*(.8f+.6f*fb(xx/(40*Z),y/(30*Z),s,2))*(1.2f-.5f*P[i]);for(int k=0;k<3;k++)A[k][i]+=r*slate.a[k];}s+=3;}fclose(F);}
 spill("plane.u8",.97f,.05f,pg(200,196,214),pg(222,206,214),81,0,0);spill("planeshade.u8",0,.42f,pg(132,136,176),pg(96,102,148),82,0,0);
 /* grass along the top of the hill, and down it */
 {uint32_t s=991;for(int n=0;n<5200;n++){f X=X0+24+rnd(&s)*(X1-X0-48),q=rnd(&s),Y=at(HL,X)+(n<1500?rnd(&s)*26:q*q*(Y1-at(HL,X)-20));f k=.55f+.75f*cl((Y-3500)/680,0,1),h=(26+44*rnd(&s))*k,ln=(rnd(&s)-.38f)*.9f*h;if(Y>Y1-14)continue;f px=X,py=Y;Pg c=rnd(&s)<.5f?mx(gold,green,rnd(&s)):mx(green,deep,rnd(&s)*.7f);int lt=rnd(&s)<.22f;for(int j=1;j<=3;j++){f t=j/3.f,qx=X+ln*t*t,qy=Y-h*t;f w0=(1.9f*(1-(t-.33f)*.85f))*k*Z+.12f,w1=(1.9f*(1-t*.85f))*k*Z+.12f;if(lt)lline(px*Z,py*Z,qx*Z,qy*Z,w0,w1,.45f);line(px*Z,py*Z,qx*Z,qy*Z,w0,w1,lt?.35f:.62f,c);px=qx;py=qy;}}}
 spill("palms.u8",.55f,1.05f,pg(58,74,72),pg(40,44,62),83,0,0);
 /* lights: lift the paint, drop in the colour */
 {FILE*F=fopen("lights.f32","rb");f l[4];Pg C[5]={pg(255,226,150),pg(70,112,226),pg(255,214,140),pg(240,120,90),pg(86,206,150)};uint32_t s=77;while(fread(l,4,4,F)==4){f x=l[0]*Z,y=l[1]*Z,r=l[2]*Z;int c=(int)l[3];s+=7;if(l[2]>4){lift(x,y,r*1.6f,0,.42f,s,r*2.2f);dab(x,y,r*.9f,r*.9f,0,0,0,.17f,0,1,.1f,C[c],C[c],s,r*2.6f);}lift(x,y,r*1.08f+.25f,.04f,.97f,s,0);blot(x,y,r*.92f+.2f,.05f,c==1?.80f:c==4?.7f:.34f,.3f,1,.1f,C[c],C[c],s,0);}fclose(F);}
 {f x=(3450-222)*Z,y=2622*Z;lift(x,y,14*Z,0,.40f,3,120*Z);lift(x,y,14*Z,0,.55f,3,52*Z);dab(x,y,12*Z,12*Z,0,0,0,.20f,0,1,.1f,pg(255,220,130),pg(255,220,130),4,96*Z);lift(x,y,17*Z,.03f,.98f,5,3*Z);lline(x-120*Z,y+6*Z,x+90*Z,y-4*Z,2.2f*Z,1.2f*Z,.6f);lline(x,y-74*Z,x,y+74*Z,1.6f*Z,1.2f*Z,.5f);}
 /* the spotter, on dry paper, square by square */
 {unsigned char ix[1024];FILE*F=fopen("noun.u8","rb");if(fread(ix,1,1024,F)!=1024)return 1;fclose(F);f col[48];F=fopen("cols.f32","rb");int nc=(int)fread(col,4,48,F)/3;fclose(F);f S=48,NX=372,NY=Y1-32*S;Pg C[17];f Q[17];int wh[17];for(int n=0;n<nc;n++){f r=col[n*3],g=col[n*3+1],b=col[n*3+2],l=.3f*r+.55f*g+.15f*b;wh[n+1]=l>250;f k=.16f;C[n+1]=l<10?pg(34,36,52):pg(r+(l-r)*k,g+(l-g)*k,b+(l-b)*k);Q[n+1]=l<10?1.0f:.98f;}
  #define IX(i,j) ((i)<0||(j)<0||(i)>31||(j)>31?((j)>31&&(i)>=0&&(i)<32?ix[31*32+(i)]:0):ix[(j)*32+(i)])
  #pragma omp parallel for
  for(int y=(int)((NY-20)*Z);y<(int)((Y1+4)*Z);y++)for(int x=(int)((NX-20)*Z);x<(int)((NX+32*S+20)*Z);x++){long i=(long)y*W+x;f X=x/Z,Y=y/Z;f xx=X+2.6f*fb(X/90,Y/90,91,2)+1.0f*gn(X/17,Y/17,92)-NX,yy=Y+2.6f*fb(X/90,Y/90,93,2)+1.0f*gn(X/17,Y/17,94)-NY;int I=(int)floorf(xx/S),J=(int)floorf(yy/S);f u=xx-I*S,w=yy-J*S;int me=IX(I,J);
   f d=1e9f,o=1e9f;for(int b=-1;b<=1;b++)for(int a=-1;a<=1;a++){if(!a&&!b)continue;int t=IX(I+a,J+b);f dx=a<0?u:a>0?S-u:0,dy=b<0?w:b>0?S-w:0,q=hypotf(dx,dy);if(t!=me&&q<d)d=q;if((t!=0)!=(me!=0)&&q<o)o=q;}
   f clear=me?1:ss(2.6f,.6f,o);if(clear>0)for(int k=0;k<3;k++)A[k][i]*=1-clear;if(!me)continue;f en=ss(Y1+3,Y1-1,Y+2*fb(X/80,3,95,2));
   f m=ss(-.2f,1.7f,(o<d+.01f?o+1.2f:d)+(P[i]-.5f)*1.6f)*en,n=.5f+.62f*fb(X/190,Y/150,96+me,4),bl=fb(X/120,Y/120,97+me,3),e=expf(-(d-4)*(d-4)/22.f);f rho=wh[me]?.10f+.10f*ss(.2f,.9f,n)+.10f*e:Q[me]*(.58f+.52f*n+.34f*e-.16f*ss(.18f,.4f,bl));rho*=1+.34f*(1-2*P[i]);Pg c=wh[me]?pg(150,164,206):C[me];if(!wh[me])rho*=1+.12f*ss(NX+20*S,NX,X);for(int k=0;k<3;k++)A[k][i]+=m*rho*c.a[k];
   f gd=fminf(fminf(u,S-u),fminf(w,S-w));A[0][i]+=.10f*en*ss(1.1f,.2f,gd)*(.4f+.9f*P[i]);A[1][i]+=.10f*en*ss(1.1f,.2f,gd)*(.4f+.9f*P[i]);A[2][i]+=.09f*en*ss(1.1f,.2f,gd)*(.4f+.9f*P[i]);}}
 /* pencil rules under the writing, a red margin, and a few drops off the brush */
 {FILE*F=fopen("rows.f32","rb");f r;Pg pc=pg(120,124,136),red=pg(214,110,104);while(fread(&r,4,1,F)==1){sbegin();for(int k=0;k<42;k++){f a=290+k*100.2f,b=a+100.2f;sadd(a*Z,(r+34+3*gn(a/300,r,6))*Z,b*Z,(r+34+3*gn(b/300,r,6))*Z,1.5f*Z+.1f,1.5f*Z+.1f);}send_(0,.30f,pc,pc,30,9);}fclose(F);sbegin();sadd(640*Z,4540*Z,646*Z,5520*Z,1.8f*Z+.1f,1.8f*Z+.1f);send_(0,.55f,red,red,40,11);
  uint32_t s=4242;f dr[][3]={{4360,5640,15},{4405,5600,6},{4316,5690,5},{180,1250,9},{205,1290,4},{4640,2100,7}};Pg c[2]={blue,rose};for(int k=0;k<6;k++)blot(dr[k][0]*Z,dr[k][1]*Z,dr[k][2]*Z,.12f,.42f,.9f,2.2f*Z+.2f,.3f,c[k&1],c[k&1],s+k,0);}
 finish("o.rgb");return 0;}
