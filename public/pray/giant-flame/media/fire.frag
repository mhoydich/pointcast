#version 300 es
precision highp float;
uniform vec2 size;
uniform float time, angle, lift;
uniform sampler2D grain;
out vec4 color;
uniform highp sampler3D volume;
float noise3(vec3 p){return texture(volume,p/64.).r;}
float flow(vec3 p){
 return noise3(p)*.57+noise3(p*2.09)*.27+noise3(p*4.25)*.16;
}
void main(){
 vec2 uv=gl_FragCoord.xy/size;
 float aspect=size.x/size.y;
 float s=min(1.,aspect*2.15);
 vec2 q=(uv-vec2(.5,.174))*vec2(aspect,1.)/s;
 float t=time*.77;
 mat2 spin=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
 float y=q.y;
 vec3 col=vec3(.016,.008,.014);
 float halo=exp(-4.6*length(q*vec2(1.35,.75)-vec2(0.,.115)));
 col+=vec3(.34,.055,.014)*halo;
 float base=exp(-9.*abs(y)-4.*abs(q.x));
 col+=vec3(.36,.057,.005)*base;
 if(y>-.061&&y<.82&&abs(q.x)<.43){
  float h=max(y,0.)/(.73+.08*lift);
  float sum=0.,edge=0.;
  float jitter=texture(grain,gl_FragCoord.xy/256.).r;
  for(int i=0;i<36;i++){
   float z=(float(i)+jitter)*.0175-.315;
   vec2 xz=spin*vec2(q.x,z);
   vec3 p=vec3(xz.x,y,xz.y);
   vec3 v=p*vec3(5.,3.5,5.)-vec3(0.,t*1.86,0.);
   vec2 turbulence=vec2(flow(v),flow(v.zxy+13.))-.5;
   xz+=turbulence*(.19+.31*h)+vec2(.034*sin(y*13.-t*3.),.026*cos(y*17.-t*3.2))*h;
   float r=length(xz);
   float width=.171*(1.-h)+.015;
   float tongue=flow(p*vec3(12.,6.,12.)-vec3(0.,t*3.82,0.)+vec3(turbulence.x,.0,turbulence.y)*2.);
   float d=width-r+(tongue-.56)*.265;
   float burn=smoothstep(-.02,.036,d)*(1.-smoothstep(.65,1.06,h))*smoothstep(-.06,.025,y);
   float wall=exp(-abs(d-.014)*73.);
   sum+=burn*(.15+wall*.87)*(.17+.83*smoothstep(.005,.16,h+r*.44));
   edge+=wall*burn;
  }
  float heat=sum*.51*(1.-smoothstep(.209,.30,abs(q.x)));
  col+=vec3(1.6,.47,.084)*vec3(pow(heat,.75),pow(heat,1.44),pow(heat,2.6));
  col+=vec3(.06,.096,.28)*edge*exp(-abs(y-.005)*50.);
 }
 if(y<.055){
  float a=q.x,b=y*4.25;
  float r=length(vec2(a,b));
  float coals=flow(vec3(a*28.,b*23.,2.));
  float cinder=smoothstep(.36,.81,coals)*(.77+.23*sin(t*4.+a*38.+b*47.));
  float lit=exp(-r*8.);
  vec3 coal=vec3(.11,.026,.01)*lit+vec3(3.,.59,.045)*cinder*lit;
  col+=coal*(1.-smoothstep(-.012,.04,y));
  float radius=.228;
  float lip=-.048*sqrt(max(0.,1.-pow(min(1.,abs(a)/radius),2.)));
  float f=y-lip;
  float bowl=pow(abs(a)/radius,2.)+pow(max(0.,-y)*8.6,2.);
  if(f<0.&&bowl<1.05){
   float rim=exp(f*290.);
   float metal=.25+.75*pow(.5+.5*cos(a*71.),5.);
   col=vec3(.017,.009,.015)+vec3(1.,.29,.036)*(rim*(.68+metal)+(.13+.17*metal)*exp(f*37.)+.19*pow(bowl*.95,12.));
  }
 }
 col=1.-exp(-col);
 col+=.015*(texture(grain,gl_FragCoord.xy/256.).r-.5);
 color=vec4(col,1.);
}
