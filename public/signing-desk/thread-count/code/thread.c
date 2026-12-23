/* Thread Count: the cloth, off the loom and on the wall. Everything but the weave itself is painted here. */
#include "core.h"
/* a strand: one continuous stroke through points, given as a line in strokes.txt */
typedef struct{int n;f x[64],y[64],w[64];}St;
static void strand(St*s,f lf,f rho,Pg a,Pg b,uint32_t seed){sbegin();for(int i=0;i+1<s->n;i++)sadd(s->x[i],s->y[i],s->x[i+1],s->y[i+1],s->w[i],s->w[i+1]);send_(lf,rho,a,b,60,seed);}
int main(int c_,char**v_){start(4800,6000,1.f);int cw=atoi(v_[1]),ch=atoi(v_[2]),X0=atoi(v_[3]),Y0=atoi(v_[4]);unsigned char*S=lu("sheet.rgb",(long)cw*ch*3);
 /* the shadow it throws on the wall, one pale wash */
 Pg sh=pg(150,160,186),sh2=pg(196,190,196);f L=X0+52,R=X0+cw+18,T=Y0+90,B=Y0+ch+150;
 #pragma omp parallel for
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){f d=fmaxf(fmaxf(L-x,x-R),fmaxf(T-y,y-B))+34*fb(x/420.f,y/420.f,71,3)+9*fb(x/60.f,y/60.f,72,2);f m=1-ss(-46,44,d);if(m<=0)continue;f e=.30f*expf(-(d-20)*(d-20)/260.f);long i=(long)y*W+x;f t=.5f+.7f*fb(x/700.f,y/700.f,73,3),r=(m*(.36f+.18f*fb(x/520.f,y/520.f,74,3))+e*.22f*m)*(1.12f-.24f*P[i]);for(int k=0;k<3;k++)A[k][i]+=r*(sh.a[k]+(sh2.a[k]-sh.a[k])*cl(t,0,1));}
 /* the cloth. Laid over the shadow, then given a second, wetter pass: pools, blooms and the lean of a thing that hangs */
 #pragma omp parallel for
 for(int y=0;y<ch;y++)for(int x=0;x<cw;x++){int px=x+X0,py=y+Y0;if(px<0||py<0||px>=W||py>=H)continue;unsigned char*s=S+((long)y*cw+x)*3;f a[3],q=0;for(int k=0;k<3;k++){a[k]=-logf(cl(s[k],3,255)/255.f);q+=a[k];}
  long i=(long)py*W+px;f in_=ss(.03f,.16f,q);f b=fb(px/310.f,py/310.f,81,4),pool=1+.34f*fb(px/640.f,py/640.f,82,3)+.10f*fb(px/230.f,py/2400.f,83,2)+.26f*(1-ss(0,.035f,fabsf(b-.10f)))*ss(-.1f,.3f,fb(px/900.f,py/900.f,84,2))-.16f*ss(.10f,.42f,b);
  for(int k=0;k<3;k++)A[k][i]=A[k][i]*(1-in_)+a[k]*cl(pool,.45f,1.7f);}
 /* the rest comes as a list of things to paint, in order */
 FILE*F=fopen("strokes.txt","r");char op[16];Pg c0=pg(0,0,0),c1=c0;
 while(fscanf(F,"%15s",op)==1){
  if(!strcmp(op,"ink")){f r,g,b,r2,g2,b2;if(fscanf(F,"%f%f%f%f%f%f",&r,&g,&b,&r2,&g2,&b2)!=6)break;c0=pg(r,g,b);c1=pg(r2,g2,b2);}
  else if(!strcmp(op,"strand")){St s;f lf,rho;int seed;if(fscanf(F,"%f%f%d%d",&lf,&rho,&seed,&s.n)!=4)break;for(int i=0;i<s.n;i++)if(fscanf(F,"%f%f%f",&s.x[i],&s.y[i],&s.w[i])!=3)break;strand(&s,lf,rho,c0,c1,seed);}
  else if(!strcmp(op,"halo")){f a[7];for(int i=0;i<7;i++)if(fscanf(F,"%f",a+i)!=1)break;lline(a[0],a[1],a[2],a[3],a[4],a[5],a[6]);}
  else if(!strcmp(op,"blot")){f a[8];int s;for(int i=0;i<8;i++)if(fscanf(F,"%f",a+i)!=1)break;if(fscanf(F,"%d",&s)!=1)break;blot(a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7],c0,c1,s,0);}
  else if(!strcmp(op,"dab")){f a[8];int s;for(int i=0;i<8;i++)if(fscanf(F,"%f",a+i)!=1)break;if(fscanf(F,"%d",&s)!=1)break;dab(a[0],a[1],a[2],a[3],a[4],a[5],.05f,a[6],.5f,3.f,.22f,c0,c1,s,a[7]);}
  else if(!strcmp(op,"rod")){ /* the dowel */ f xa,xb,yc,r;if(fscanf(F,"%f%f%f%f",&xa,&xb,&yc,&r)!=4)break;Pg w1=pg(214,166,104),w2=pg(150,92,48),w3=pg(96,58,40);
   for(int y=(int)(yc-r-20);y<yc+r+20;y++)for(int x=(int)xa-30;x<xb+30;x++){f yy=yc+5*fb(x/700.f,3,91,2),v=(y-yy)/r,u=fmaxf(xa+9*sinf(v*1.4f)-x,x-xb-10*cosf(v*1.5f)),e=fmaxf(fabsf(v)*r-r,u)+(P[(long)y*W+x]-.5f)*3+4*fb(x/90.f,y/90.f,92,2),m=1-ss(-1.2f,1.f,e);if(m<=0)continue;long i=(long)y*W+x;
    f g=.5f+.5f*fb(x/260.f,y/7.f+4*fb(x/420.f,y/60.f,94,2),93,3),k2=ss(.1f,1.f,v)*.85f+.28f*ss(.72f,1,fabsf(v)),hi=expf(-(v+.42f)*(v+.42f)/.05f),rho=(.52f+.42f*g+.55f*k2+.18f*fb(x/300.f,y/300.f,95,2)-.34f*hi)*(1.14f-.28f*P[i]);if(u>-13)rho+=.35f;f t=cl(.25f+.75f*g*k2+.35f*k2,0,1);
    for(int k=0;k<3;k++){f a=w1.a[k]+(w2.a[k]-w1.a[k])*t+(w3.a[k]-w2.a[k])*.35f*ss(.5f,1,v);A[k][i]=A[k][i]*(1-m)+m*rho*a;}}}
  else if(!strcmp(op,"tag")){ /* a buff card on a string */ f cx,cy,w,h,an;if(fscanf(F,"%f%f%f%f%f",&cx,&cy,&w,&h,&an)!=5)break;Pg k1=pg(244,226,186),k2=pg(226,196,140),sd=pg(120,126,160);f ca=cosf(an),sa=sinf(an),cut=w*.21f,hole=30,hy=-h/2+86;
   for(int pass=0;pass<2;pass++)for(int y=(int)(cy-h*.7f);y<cy+h*.7f;y++)for(int x=(int)(cx-w);x<cx+w&&x<W;x++){f dx=x-cx-(pass?0:20),dy=y-cy-(pass?0:26),u=dx*ca+dy*sa,v=-dx*sa+dy*ca;f d=fmaxf(fabsf(u)-w/2,fabsf(v)-h/2);d=fmaxf(d,(fabsf(u)-w/2+(-v)-h/2+cut)*.7071f);f hd=hypotf(u,v-hy)-hole;d=fmaxf(d,-hd);long i=(long)y*W+x;d+=(P[i]-.5f)*2.4f+3.4f*fb(x/110.f,y/110.f,96,2);
    if(!pass){f m=1-ss(-24,22,d);for(int k=0;k<3;k++)A[k][i]+=m*.34f*sd.a[k]*(1.1f-.2f*P[i]);continue;}
    f m=1-ss(-1.f,1.f,d);if(m<=0)continue;f n=.5f+.6f*fb(x/240.f,y/240.f,97,4),edge=.55f*expf(-d*d/26.f)+.16f*expf(d/46.f),rho=(.62f+.5f*n+edge)*(1.12f-.25f*P[i]);if(hd<20&&hd>0)rho+=.55f+.35f*expf(-(hd-20)*(hd-20)/14.f);f t=cl(n*.8f+edge*.6f,0,1);for(int k=0;k<3;k++)A[k][i]=A[k][i]*(1-m)+m*rho*(k1.a[k]+(k2.a[k]-k1.a[k])*t);}}
 }
 fclose(F);finish("out.rgb");return 0;}
