#include "core.h"
static f BW,BH,CX=2480,CY=2700,RO=-.045f;
/* blanket space -> sheet, with the soft drift of cloth lying on snow */
static void put(f u,f v,f*X,f*Y){f a=u-BW/2,b=v-BH/2;a+=30*fb(u/1100,v/1100,401,2)+5*gn(u/170,v/170,405);b+=30*fb(u/1100+7,v/1100,403,2)+5*gn(u/170,v/170,407);f c=cosf(RO),s=sinf(RO);*X=(CX+a*c-b*s)*Z;*Y=(CY+a*s+b*c)*Z;}
/* sheet -> blanket space, by walking back */
static void get(f X,f Y,f*u,f*v){f x=X/Z-CX,y=Y/Z-CY,c=cosf(RO),s=sinf(RO);f U=x*c+y*s+BW/2,V=-x*s+y*c+BH/2;for(int k=0;k<3;k++){f a,b;put(U,V,&a,&b);f ex=(X-a)/Z,ey=(Y-b)/Z;U+=ex*c+ey*s;V+=-ex*s+ey*c;}*u=U;*v=V;}
static f edge(f u,f v,f x0,f y0,f x1,f y1,f r){f dx=fabsf(u-(x0+x1)/2)-(x1-x0)/2+r,dy=fabsf(v-(y0+y1)/2)-(y1-y0)/2+r;return r-(hypotf(dx>0?dx:0,dy>0?dy:0)+(dx>dy?(dx<0?dx:0):(dy<0?dy:0)));}
int main(int c_,char**v_){start(atoi(v_[1]),atoi(v_[2]),atof(v_[3]));FILE*F=fopen("boro.txt","r");int n;fscanf(F,"%f %f %d",&BW,&BH,&n);long NN=(long)W*H;f*MU=malloc(NN*sizeof(f)),*MV=malloc(NN*sizeof(f));
 #pragma omp parallel for schedule(dynamic,16)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++)get(x,y,&MU[(long)y*W+x],&MV[(long)y*W+x]);
 Pg cold=pg(158,184,216),lilac=pg(188,186,220),shade=pg(96,124,176);
 /* snow, and the shadow the blanket throws on it */
 #pragma omp parallel for schedule(dynamic,16)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){long i=(long)y*W+x;f X=x/Z,Y=y/Z,h=P[i];f big=fb(X/1500+2,Y/620,501,4),n=fb(X/520,Y/260,503,4);f rho=.16f*ss(-.05f,.55f,big)+.10f*ss(.0f,.5f,n);f e=n-.08f;if(e>0)rho+=.05f*expf(-e/.03f);rho*=1+.7f*(1-2*h);Pg c=mx(cold,lilac,cl(.5f+fb(X/900,Y/900,507,2),0,1));
  f d=edge(MU[i]-46,MV[i]-66,0,0,BW,BH,60);f s=ss(-44,34,d);rho=rho<0?0:rho;for(int k=0;k<3;k++)A[k][i]+=rho*c.a[k]+s*.62f*(1+.35f*(1-2*h))*shade.a[k]*(1+.3f*fb(X/200,Y/200,509,3));}
 /* backing cloth under everything */
 Pg back=pg(40,56,98);
 #pragma omp parallel for schedule(dynamic,16)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){long i=(long)y*W+x;f d=edge(MU[i],MV[i],-9,-9,BW+9,BH+9,10)+5*fb(x/Z/30,y/Z/30,511,3);f m=ss(-1.2f,1.2f,d*Z);if(m>0)for(int k=0;k<3;k++)A[k][i]=A[k][i]*(1-m)+m*.85f*(1+.5f*(1-2*P[i]))*back.a[k];}
 typedef struct{f x0,y0,x1,y1,ro;int kind;f c[9];int sd,st;}Pa;Pa*q=malloc(n*sizeof(Pa));for(int i=0;i<n;i++){Pa*p=q+i;fscanf(F,"%f %f %f %f %f %d",&p->x0,&p->y0,&p->x1,&p->y1,&p->ro,&p->kind);for(int k=0;k<9;k++)fscanf(F,"%f",&p->c[k]);fscanf(F,"%d %d",&p->sd,&p->st);}fclose(F);
 int*ID=malloc(NN*sizeof(int));for(long i=0;i<NN;i++)ID[i]=-1;
 for(int j=0;j<n;j++){Pa*p=q+j;uint32_t s=p->sd;f mu=(p->x0+p->x1)/2,mv=(p->y0+p->y1)/2,w=p->x1-p->x0,h=p->y1-p->y0;f gw=w/2+2+6*rnd(&s),gh=h/2+2+6*rnd(&s);mu+=(rnd(&s)-.5f)*5;mv+=(rnd(&s)-.5f)*5;f X,Y;put(mu,mv,&X,&Y);Pg b=pg(p->c[0],p->c[1],p->c[2]),a1=pg(p->c[3],p->c[4],p->c[5]),a2=pg(p->c[6],p->c[7],p->c[8]);f lum=.3f*p->c[0]+.59f*p->c[1]+.11f*p->c[2];
  f ca=cosf(p->ro),sa=sinf(p->ro);f base=.86f+.24f*rnd(&s);f nx=floorf(cl(w/13,3,14)),ny=floorf(cl(h/13,3,14));f ph=rnd(&s);int cr=rnd(&s)<.5f;f wear=rnd(&s);Pg white=pg(236,232,220);BOX(X,Y,hypotf(gw,gh)*Z+8);
  EACH{long i=(long)y*W+x;f u=MU[i]-mu,v=MV[i]-mv,a=u*ca+v*sa,e=-u*sa+v*ca;f g=P[i];f d=edge(a,e,-gw,-gh,gw,gh,5)+3.4f*fb(MU[i]/22,MV[i]/22,p->sd,3)+(g-.5f)*2.0f;f m=ss(-.9f,.9f,d*Z);if(m<=0)continue;if(m>.6f)ID[i]=j;
   f tu=(a+gw)/(2*gw),tv=(e+gh)/(2*gh);Pg c=b;f fi=0,f2=0; /* the weave */
   if(p->kind==1){f t=tu*nx+ph;t-=floorf(t);fi=ss(.30f,.36f,t)*(1-ss(.62f,.68f,t));f2=ss(.80f,.84f,t)*(1-ss(.90f,.94f,t));}
   else if(p->kind==2){f t=tu*nx*.6f+ph,r=tv*ny*.6f+ph;t-=floorf(t);r-=floorf(r);fi=.55f*(ss(.2f,.26f,t)*(1-ss(.52f,.58f,t))+ss(.2f,.26f,r)*(1-ss(.52f,.58f,r)));f2=.8f*fmaxf(ss(.76f,.8f,t)*(1-ss(.84f,.88f,t)),ss(.76f,.8f,r)*(1-ss(.84f,.88f,r)));}
   else if(p->kind==3){f t=tu*floorf(nx*.55f+1),r=tv*floorf(ny*.55f+1);int ro=(int)r&1;t+=ro*.5f;t-=floorf(t)+.5f;r-=floorf(r)+.5f;t+=.05f*gn(a/9,e/9,p->sd);r+=.05f*gn(a/9,e/9,p->sd+1);f x_=cr?fminf(fmaxf(fabsf(t)-.26f,fabsf(r)-.08f),fmaxf(fabsf(r)-.26f,fabsf(t)-.08f)):fabsf(t)+fabsf(r)-.24f;fi=1-ss(-.05f,.06f,x_);}
   else if(p->kind==4){f t=tv*ny+ph;t-=floorf(t);fi=ss(.28f,.34f,t)*(1-ss(.60f,.66f,t));}
   else if(p->kind==5){int t=((int)(tu*8)+(int)(tv*8))&1;f z1=tu*8-floorf(tu*8),z2=tv*8-floorf(tv*8);fi=t*ss(0,.10f,z1)*ss(0,.10f,1-z1)*ss(0,.10f,z2)*ss(0,.10f,1-z2);}
   else if(p->kind==6){fi=ss(-.03f,.03f,cr?tu-.5f-.1f*ph:tv-.5f-.1f*ph);}
   else if(p->kind==7){f t=(tu*w+tv*h)/19+ph;t-=floorf(t);fi=ss(.34f,.42f,t)*(1-ss(.58f,.66f,t));}
   Pg fg=p->kind==3&&lum<120&&cr?mx(a1,white,.55f):a1;c=mx(c,fg,fi);c=mx(c,a2,f2);
   f vv=.5f+.62f*fb(MU[i]/70,MV[i]/70,p->sd+7,4);f rho=base*(.62f+.70f*vv);rho+=.34f*expf(-d*d/(2*2.4f*2.4f));rho+=.12f*expf(-d/14);f th=.10f*sinf(a*2.1f)*sinf(e*2.1f)*(Z>.6f);rho*=1+.42f*(1-2*g)+th;
   f fade=ss(.62f,.95f,.5f+.7f*fb(MU[i]/95+3,MV[i]/95,p->sd+17,3)+.25f*(wear-.5f));rho*=1-.42f*fade;rho=rho<0?0:rho;for(int k=0;k<3;k++)A[k][i]=A[k][i]*(1-m*.985f)+m*rho*c.a[k];}
  /* sashiko */
  f sp=15.5f,dl=8.2f,gp=6.0f;if(j==n-1)continue;int vert=p->st==1,cross=p->st==2,none=p->st==3;f tw=(1.45f+.25f*rnd(&s))*Z+.22f;f str=.90f;
  #define ST(u0,v0,u1,v1) {f ax,ay,bx,by;f o1=1.5f*gn((u0)/60,(v0)/60,601),o2=1.5f*gn((u1)/60,(v1)/60,601);put(u0+o1,v0+o1,&ax,&ay);put(u1+o2,v1+o2,&bx,&by);lline(ax,ay,bx,by,tw,tw*.9f,str);}
  if(!none&&!cross){f lo=vert?p->x0:p->y0,hi=vert?p->x1:p->y1,s0=vert?p->y0:p->x0,s1=vert?p->y1:p->x1;for(f k=ceilf((lo+5)/sp)*sp;k<hi-4;k+=sp){int row=(int)(k/sp);f of=(row&1)*(dl+gp)/2;for(f t=ceilf((s0+4-of)/(dl+gp))*(dl+gp)+of;t<s1-dl*.6f;t+=dl+gp){if(rnd(&s)<.035f)continue;f t1=fminf(t+dl*(.86f+.28f*rnd(&s)),s1-3);if(vert)ST(k,t,k,t1)else ST(t,k,t1,k)}}}
  else if(cross){f g2=21;for(f k=ceilf((p->y0+9)/g2)*g2;k<p->y1-7;k+=g2)for(f t=ceilf((p->x0+9)/g2)*g2;t<p->x1-7;t+=g2){ST(t-4.6f,k,t+4.6f,k)ST(t,k-4.6f,t,k+4.6f)}}
  else{f in=6;for(f t=p->x0+in;t<p->x1-in-dl;t+=dl+gp){ST(t,p->y0+in,t+dl,p->y0+in)ST(t,p->y1-in,t+dl,p->y1-in)}for(f t=p->y0+in+4;t<p->y1-in-dl;t+=dl+gp){ST(p->x0+in,t,p->x0+in,t+dl)ST(p->x1-in,t,p->x1-in,t+dl)}}}
 /* where it was folded */
 #pragma omp parallel for schedule(dynamic,16)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){long i=(long)y*W+x;f u=MU[i],v=MV[i];if(u<-6||v<-6||u>BW+6||v>BH+6)continue;f m=0;f cu[1]={BW*.5f},cv_[2]={BH*.335f,BH*.668f};for(int k=0;k<1;k++){f d=u-cu[k]-10*gn(v/300,1,701);m+=.16f*expf(-d*d/(2*26*26))*(d>0?1:-.8f);}for(int k=0;k<2;k++){f d=v-cv_[k]-10*gn(u/300,2+k,703);m+=.16f*expf(-d*d/(2*26*26))*(d>0?1:-.8f);}m+=.12f*fb(u/620,v/620,705,3);Pg gl=pg(70,98,150);for(int k=0;k<3;k++)A[k][i]=A[k][i]*(1+m)+.10f*gl.a[k]*(1+.5f*fb(u/260,v/260,707,3));}
 /* the last patch isn't sewn yet: a needle, and red thread running off over the snow */
 {Pa*p=q+n-1;f u=(p->x0+p->x1)/2,v=(p->y0+p->y1)/2;Pg red=pg(206,34,26),steel=pg(92,98,112);f X,Y;f tw=2.2f*Z+.2f;
  for(int k=0;k<5;k++){f a,b,c,d;put(p->x1-10-k*17,p->y0+11,&a,&b);put(p->x1-20-k*17,p->y0+11,&c,&d);if(p->x1-20-k*17<p->x0+30)break;lline(a,b,c,d,tw*1.2f,tw*1.2f,.9f);line(a,b,c,d,tw,tw,1.5f,red);}
  put(u-6,v+10,&X,&Y);f nx=-.80f,ny=.60f,Ln=250*Z;f ex=X+nx*Ln,ey=Y+ny*Ln;line(X+10*Z,Y+14*Z,ex+10*Z,ey+14*Z,6*Z,7*Z,.30f,shade);lline(X-nx*46*Z,Y-ny*46*Z,ex,ey,3.6f*Z+.3f,6.2f*Z+.3f,.97f);line(X-nx*46*Z,Y-ny*46*Z,ex,ey,2.4f*Z+.2f,5.2f*Z+.2f,.85f,steel);lline(X+nx*20*Z,Y+ny*20*Z-1.6f*Z,ex-nx*40*Z,ey-ny*40*Z-1.6f*Z,.9f*Z+.1f,1.5f*Z+.1f,.8f);lline(ex-nx*34*Z,ey-ny*34*Z,ex-nx*10*Z,ey-ny*10*Z,1.9f*Z+.2f,1.9f*Z+.2f,.95f);
  f px=ex-nx*22*Z,py=ey-ny*22*Z,an=2.5f,cu=0;uint32_t s=77;for(int k=0;k<330;k++){cu+=(rnd(&s)-.5f)*.010f;cu*=.985f;f t=k/330.f;f bend=.052f*sinf(t*9.5f+.4f)+.018f*sinf(t*23);an+=bend*.62f+cu;f qx=px+cosf(an)*6.2f*Z,qy=py+sinf(an)*6.2f*Z;line(px+5*Z,py+8*Z,qx+5*Z,qy+8*Z,tw*1.3f,tw*1.3f,.16f,shade);lline(px,py,qx,qy,tw,tw,.93f);line(px,py,qx,qy,tw,tw,1.10f,red);px=qx;py=qy;}}
 /* somebody is on the way over: geta tracks, two and two */
 {Pg pr=pg(112,140,192);f x=2560,y=6070,an=-2.40f;uint32_t s=5;for(int k=0;k<12;k++){f sd=(k&1)?1:-1;f cx=x-sinf(an)*50*sd,cy=y+cosf(an)*50*sd;f ta=an+sd*.09f+(rnd(&s)-.5f)*.07f;for(int t=0;t<2;t++){f o=t?36:-36;f px=(cx+cosf(ta)*o)*Z,py=(cy+sinf(ta)*o)*Z,hx=-sinf(ta)*40*Z,hy=cosf(ta)*40*Z,ux=cosf(ta)*Z,uy=sinf(ta)*Z;if(py>H+40*Z)continue;
   line(px-hx-ux*3,py-hy-uy*3,px+hx-ux*3,py+hy-uy*3,15*Z,15*Z,.30f,pr);line(px-hx,py-hy,px+hx,py+hy,11*Z,11*Z,.62f,pr);line(px-hx*.96f+ux*7,py-hy*.96f+uy*7,px+hx*.96f+ux*7,py+hy*.96f+uy*7,4.5f*Z,4.5f*Z,.55f,shade);lline(px-hx-ux*16,py-hy-uy*16,px+hx-ux*16,py+hy-uy*16,3.5f*Z,3.5f*Z,.8f);}
   x+=cosf(an)*138;y+=sinf(an)*138;an-=.030f;}}
 /* snow still coming down */
 {uint32_t s=2022;for(int k=0;k<620;k++){f x=rnd(&s)*W,y=rnd(&s)*H,q=rnd(&s),r=(3.0f+11.5f*q*q*q)*Z;f in=.62f+.34f*rnd(&s);if(q>.72f)lift(x,y,r*1.25f,.12f,in,s+k,r*.55f);else lift(x,y,r,.10f,in,s+k,.5f*Z);}}
 {FILE*G=fopen("ids.bin","wb");fwrite(ID,4,NN,G);fclose(G);}
 finish("o.rgb");return 0;}
