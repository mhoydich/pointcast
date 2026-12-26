/* the tune-up: seven flowers, seven notes, each one slightly out until you turn it.
   Every note is two voices. The gap between them in hertz is the angle between the two flowers, so what you see and what you hear is one number. */
(function(){'use strict';
var $=function(s){return document.querySelector(s);},stage=$('#stage'),cv=$('#c'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var FL=[
 {id:'root',en:'root',de:'मूलाधार',sa:'muladhara',hum:'lam',say:'four petals,\nthe red of a lotus.\nthe square is earth.',hue:[1,.16,.14],lamp:1,tint:.66,day:14},
 {id:'sacral',en:'sacral',de:'स्वाधिष्ठान',sa:'svadhisthana',hum:'vam',say:'six petals, vermilion.\nthe moon in the middle\nis water.',hue:[1,.40,.12],lamp:.93,tint:.66,day:44},
 {id:'navel',en:'navel',de:'मणिपूर',sa:'manipura',hum:'ram',say:'ten petals the color\nof a rain cloud,\nwith a fire inside.',hue:[.34,.58,1],lamp:.60,tint:.95,day:76},
 {id:'heart',en:'heart',de:'अनाहत',sa:'anahata',hum:'yam',say:'twelve petals.\ntwo triangles, and the\nair between them.',hue:[1,.22,.36],lamp:1,tint:.66,day:106},
 {id:'throat',en:'throat',de:'विशुद्ध',sa:'vishuddha',hum:'ham',say:'sixteen petals,\none for every vowel.\nthe circle is open sky.',hue:[.66,.36,.95],lamp:.80,tint:.72,day:136},
 {id:'brow',en:'brow',de:'आज्ञा',sa:'ajna',hum:'om',say:'two petals,\nwhite as the moon.',hue:[.86,.92,1],lamp:.88,tint:.50,day:168},
 {id:'crown',en:'crown',de:'सहस्रार',sa:'sahasrara',hum:'',say:'a thousand petals.\nevery one is there.\nyou can count.',hue:[1,.90,.66],lamp:1,tint:.30,day:208}];
var OFF=[4.4,-3.6,5,-4.2,3.5,-4.8,4.1],YES=['there. that’s one note.','yes.','hear that?','there it goes.','that’s it.','nearly home.','all seven.'];
var K=.036,D0=1.9,LOCK=20;                                                     // radians of flower for each hertz; the pace when you just sit
function ss(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);}
function mix(a,b,t){return a+(b-a)*t;}
function keys(t,ks){for(var i=0;i<ks.length-1;i++)if(t<=ks[i+1][0]){var q=ss(ks[i][0],ks[i+1][0],t);return ks[i][1].map(function(v,j){return mix(v,ks[i+1][1][j],q);});}return ks[ks.length-1][1];}
var TOP=[[0,[.007,.013,.031]],[110,[.013,.024,.055]],[200,[.030,.044,.092]],[240,[.070,.105,.200]],[274,[.24,.34,.48]]],
    LOW=[[0,[.021,.037,.066]],[110,[.044,.062,.105]],[200,[.125,.118,.170]],[240,[.50,.27,.23]],[274,[1.25,.66,.34]]],
    AMB=[[0,[.42,.40,.48]],[110,[.46,.44,.53]],[200,[.58,.54,.60]],[240,[.82,.70,.64]],[274,[1.12,.98,.86]]],
    MIST=[[0,[.86]],[110,[.84]],[200,[.88]],[240,[.80]],[274,[.62]]];

/* ---------- sound ---------- */
var A=null;
function audio(){
  if(A){if(A.c.state!=='running')A.c.resume();return A;}
  var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;var c=new C(),o={c:c,on:true};
  o.out=c.createGain();o.out.gain.value=0;var lim=c.createDynamicsCompressor();lim.threshold.value=-9;lim.ratio.value=6;lim.attack.value=.01;lim.release.value=.3;var hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=82;
  o.out.connect(hp);hp.connect(lim);lim.connect(c.destination);o.out.gain.setTargetAtTime(.9,c.currentTime,.4);
  o.dry=c.createGain();o.dry.gain.value=.8;o.dry.connect(o.out);o.send=c.createGain();o.send.gain.value=.5;
  var n=Math.floor(c.sampleRate*4.2),ir=c.createBuffer(2,n,c.sampleRate);for(var k=0;k<2;k++){var d=ir.getChannelData(k),lp=0;for(var i=0;i<n;i++){var e=Math.exp(-i/n*5.4)*Math.min(1,i/1300);lp+=((Math.random()*2-1)-lp)*mix(.42,.12,i/n);d[i]=lp*e;}}
  var rv=c.createConvolver();rv.buffer=ir;var rl=c.createBiquadFilter();rl.type='highpass';rl.frequency.value=170;o.send.connect(rv);rv.connect(rl);rl.connect(o.out);
  var OT=[0,1,.44,.24,.135,.075,.045];o.wave=c.createPeriodicWave(new Float32Array(OT),new Float32Array(7),{disableNormalization:true});
  var wh=c.createBuffer(1,c.sampleRate*3,c.sampleRate),w=wh.getChannelData(0);for(i=0;i<w.length;i++)w[i]=Math.random()*2-1;
  o.br=c.createBufferSource();o.br.buffer=wh;o.br.loop=true;o.bf=c.createBiquadFilter();o.bf.type='bandpass';o.bf.frequency.value=600;o.bf.Q.value=.8;o.bg=c.createGain();o.bg.gain.value=0;o.br.connect(o.bf);o.bf.connect(o.bg);o.bg.connect(o.dry);o.br.start();
  A=o;return o;}
function pan(c,x){if(c.createStereoPanner){var p=c.createStereoPanner();p.pan.value=x;return p;}return c.createGain();}
function voice(i){                                                              // two voices, started together, so their phase is just the sum of the gap
  var c=A.c,f=(i+2)*55,g=c.createGain(),t=c.currentTime+.06,v={i:i,f:f,g:g,q:t,ph:0,log:[[t,0]]};g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.11,t+3);
  v.a=c.createOscillator();v.b=c.createOscillator();[v.a,v.b].forEach(function(o,k){o.setPeriodicWave(A.wave);o.frequency.setValueAtTime(f,t);var y=c.createGain(),p=pan(c,k?.22:-.22);y.gain.value=k?.86:1;o.connect(y);y.connect(p);p.connect(g);o.start(t);});
  g.connect(A.dry);g.connect(A.send);return v;}
function feed(v,gap){                                                            // the gap, laid down a fiftieth of a second at a time, a little ahead
  var c=A.c,end=c.currentTime+.14;if(v.q<c.currentTime)v.q=c.currentTime+.02;
  while(v.q<end){v.b.frequency.setValueAtTime(v.f+gap(),v.q);v.last=gap();v.ph+=2*Math.PI*v.last*.02;v.q+=.02;v.log.push([v.q,v.ph]);if(v.log.length>40)v.log.shift();}}
function heard(v){var t=A.c.currentTime-(A.c.outputLatency||A.c.baseLatency||0),L=v.log,i=L.length-1;while(i>0&&L[i][0]>t)i--;var a=L[i],b=L[Math.min(L.length-1,i+1)];return b[0]>a[0]?mix(a[1],b[1],Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])))):a[1];}
function level(v,x,s){v.g.gain.cancelScheduledValues(A.c.currentTime);v.g.gain.setTargetAtTime(x,A.c.currentTime,s);}
function strike(f,parts,g,at){var c=A.c,t=c.currentTime+(at||0),b=c.createGain();b.gain.value=g;b.connect(A.dry);b.connect(A.send);parts.forEach(function(p){var o=c.createOscillator(),e=c.createGain();o.frequency.value=f*p[0];e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(p[1],t+.006);e.gain.setTargetAtTime(0,t+.006,p[2]);o.connect(e);e.connect(b);o.start(t);o.stop(t+p[2]*7);});}
var BELL=[[1,1,5.2],[2,.42,3.6],[2.76,.26,2],[4.07,.13,1.2],[5.4,.07,.7]],BOWL=[[1,.9,4.6],[2.71,.2,2.2],[5.15,.07,1.1]];

/* ---------- picture ---------- */
var gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'}),W=0,H=0,hz=0,kf=1,tall=false,G={};
var VS='attribute vec2 p;uniform vec4 q;varying vec2 v;void main(){v=p;gl_Position=vec4(q.xy+p*q.zw,0.,1.);}';
var LIB='precision highp float;varying vec2 v;uniform sampler2D N;uniform float t;'+
 'float n(vec2 c){return texture2D(N,c/1024.).r;}float ha(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}'+
 'vec3 tone(vec3 z){z*=1.55;z=z*(1.+z*.028)/(1.+z*.62);return pow(clamp(z,0.,1.),vec3(1./2.2));}vec3 lin(vec3 c){return pow(c,vec3(2.2));}'+
 'float fogs(vec2 X,float T){float w=n(vec2(X.x*.21+T*2.2+700.,X.y*.60+T*.6));return .62*n(vec2(X.x*.33+T*7.+60.*w,X.y*1.05+40.*w))+.38*n(vec2(X.x*.80-T*4.+300.,X.y*2.3+T*1.7+50.*w));}';
var SCENE=LIB+'uniform sampler2D HL,GL,TX;uniform vec2 S;uniform float hq,k,mist,wp,ip,op,light,gold,sun;uniform vec3 top,low,tint,cg,cf;uniform vec4 L;uniform vec4 R;uniform vec3 sn;'+
 'vec4 fl(vec2 d,float a,float s,inout vec3 C){float c=cos(a),i=sin(a);vec2 p=vec2(c*d.x+i*d.y,-i*d.x+c*d.y)/(L.z*s)+.5;if(p.x<=.006||p.y<=.006||p.x>=.994||p.y>=.994)return vec4(0.);'+
 'vec4 w=texture2D(TX,vec2(p.x*.5,p.y));vec3 ik=lin(texture2D(TX,vec2(.5+p.x*.5,p.y)).rgb);vec2 e=p-.5;float r=length(e)/.46;float n1=n(p*1024.*vec2(.9)+vec2(11.,300.)),n2=n(p*2600.+77.);'+
 'float ra=clamp(r*.86+.30*(n1-.5)+.12*(n2-.5),0.,1.14),an=fract((atan(e.y,e.x)+1.5707963)/6.2831853),rb=clamp(mix(an*.74+r*.24,r*.98,sn.x),0.,1.06);rb=mix(rb,abs(e.x)*1.8,sn.y);'+
 'float g=wp*1.34-ra,f=smoothstep(0.,.20,g),h=smoothstep(0.,.05,ip*1.08-rb);float rim=1.-.42*exp(-pow((g-.10)/.07,2.))*step(wp,.995);C+=.5*(lin(w.rgb)*w.a*f*rim*light+ik*h*gold*(.35+.65*f));return vec4(.5*w.a*f);}'+
 'void main(){vec2 X=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y),F=X/k;float y=X.y,g=pow(clamp(y/S.y,0.,1.),1.7);vec3 c=mix(top,low,g);'+
 'float a=n(vec2(F.x*.31+t*3.1,F.y*.75+t*.35)),b=n(vec2(F.x*.675-t*5.3+400.,F.y*1.55+90.)),d=n(vec2(F.x*.155+t*1.4+900.,F.y*.4-t*.5+300.)),m=.52*a+.22*b+.38*d;'+
 'float lo=exp(-pow((S.y-y)/(S.y*.30),2.)),fg=mist*smoothstep(.38,.98,m)*(.20+.80*lo);vec4 hl=texture2D(HL,vec2(X.x/S.x,.5));'+
 'for(int q=0;q<2;q++){float hy=S.y*(1.-(q==0?hl.r:hl.a)*hq);float e=smoothstep(-4.,6.,(y-hy)/k*1.);float up=clamp((y-hy)/(S.y*.17),0.,1.);c*=1.-e*(1.-.88*up)*(q==0?.28:.50);}'+
 'c=mix(c,low*1.16+.010,clamp(fg,0.,.92));vec2 dl=X-L.xy;vec2 gu=dl/(L.z*2.04)+.5;vec3 gw=vec3(0.);if(gu.x>0.&&gu.y>0.&&gu.x<1.&&gu.y<1.)gw=lin(texture2D(GL,gu).rgb)*2.4;c+=gw*tint*(.20+1.25*m*m+1.1*fg);'+
 'vec2 u=(X-vec2(S.x*.5,S.y));float sg=.62*exp(-pow(u.x/(S.x*.34),2.)-pow(u.y/(S.y*.42),2.))+.25*exp(-pow(u.x/(S.x*.72),2.)-pow(u.y/(S.y*.70),2.));c+=sg*sun*vec3(1.5,.62,.20);'+
 'if(op>0.&&dot(dl,dl)<L.z*L.z*.30){vec3 C=vec3(0.);float A=fl(dl-vec2(R.w,0.),R.x,1.+R.z,C).a+fl(dl+vec2(R.w,0.),R.y,1.-R.z,C).a;c=c*(1.-.93*A*op)+C*op;}'+
 'float z=S.y-y,fv=(1.-smoothstep(40.*k,330.*k,z))*smoothstep(-4.*k,30.*k,z);float fm=fogs(F,t);float ff=clamp(.86*fv*smoothstep(.40,.92,fm),0.,.94);c=mix(c,cf*(.82+.36*fm),ff);'+
 'gl_FragColor=vec4(tone(c)+(ha(gl_FragCoord.xy+t)-.5)/255.,1.);}';
var POND=LIB+'uniform sampler2D SC;uniform vec2 S;uniform float hz,k,rip,ph1,ph2,ring,ringa,vig,fade;uniform vec2 C;uniform vec3 wt;'+
 'void main(){vec2 X=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y);vec3 o;if(X.y<hz){o=texture2D(SC,vec2(X.x/S.x,1.-X.y/hz)).rgb;}else{float d=(X.y-hz)/(S.y-hz),pz=.16+d,u=(X.x-S.x*.5)/pz/k;'+
 'float n1=n(vec2(u*.30+t*.47,143./pz+t*1.1)),n2=n(vec2(u*.62-t*.68+500.,279./pz-t*.9+100.)),sl=(n1-.5)+(n2-.5)*.7;vec2 r=vec2(X.x-C.x,(X.y-C.y)*3.4)/k;float l=length(r)+.001,fa=exp(-l/520.)*smoothstep(60.,150.,l);'+
 'float wv=(sin(l*.115-ph1)+sin(l*.121-ph2))*.5*fa;wv+=ringa*exp(-pow((l-ring)/26.,2.))*1.6*sin((l-ring)*.16);float am=(3.+24.*d)*k;vec2 p=vec2(X.x+am*(sl*.55+rip*wv*r.x/l*1.2),hz-(X.y-hz)*1.18-1.-am*(sl*.9+rip*wv));p=clamp(p,vec2(0.),vec2(S.x,hz-1.));'+
 'vec3 q=lin(texture2D(SC,vec2(p.x/S.x,1.-p.y/hz)).rgb);float sp=clamp(wv*rip+sl*.35,-1.,1.);q=q*(.46+.34*(1.-d))*(1.+.35*sp)+wt*(.55+.5*d)*(1.+.5*sp);vec3 ed=lin(texture2D(SC,vec2(X.x/S.x,1.-(hz-9.*k)/hz)).rgb);q=mix(q,ed*1.06,.5*exp(-pow((X.y-hz-1.)/(2.4*k),2.)));o=pow(q,vec3(1./2.2));}'+
 'vec2 e=X/S*2.-1.;float vq=dot(e*e,vec2(.55,.45));o*=1.-vig*vq*vq*.55;gl_FragColor=vec4(o*fade+(ha(gl_FragCoord.xy-t)-.5)/255.,1.);}';
var SPR=LIB+'uniform sampler2D TX;uniform vec4 uv;uniform vec2 px;uniform vec3 am,rm;uniform float eye,fade;uniform vec2 eo;'+
 'void main(){vec2 p=uv.xy+vec2(v.x,1.-v.y)*uv.zw;vec4 c=texture2D(TX,p);if(eye>0.){vec4 o=texture2D(TX,p+eo);float yy=(1.-v.y);float cut=.04+.21*(1.-eye);c=mix(c,o,step(cut,yy)*step(yy,.30));}'+
 'float b=0.;for(int i=0;i<4;i++){float f=float(i);b+=texture2D(TX,p+vec2((f-1.5)*px.x*4.,-px.y*(5.+f*3.))).a;}b*=.25;float r=c.a*pow(clamp(1.05-b*1.25,0.,1.),1.3);vec3 l=lin(c.rgb)*am+rm*r;gl_FragColor=vec4(tone(l)*c.a,c.a)*vec4(vec3(fade),1.);}';
var MISTF=LIB+'uniform vec2 S;uniform float k,y0,yc,y1,amt,fade;uniform vec3 cf;void main(){vec2 X=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y);float q=X.y<yc?smoothstep(y0,yc,X.y):1.-smoothstep(yc,y1,X.y);float m=fogs(X/(k*1.2),t*1.25+90.);float f=clamp(amt*q*smoothstep(.40,.92,m),0.,.94);gl_FragColor=vec4(tone(cf*(.82+.36*m))*f*fade,f);}';
var REED=LIB+'uniform sampler2D TX;uniform vec3 am;uniform float lean,k,fade;void main(){float u=v.y;float s=lean*u*u*(sin(t*.55+v.x*7.)+.4*sin(t*1.13+v.x*21.));float a=texture2D(TX,vec2(v.x+s,1.-v.y)).a;gl_FragColor=vec4(tone(am)*a*fade,a);}';
var SHADE=LIB+'uniform float a;void main(){vec2 e=v*2.-1.;float x=exp(-pow(e.x*1.5,4.)-pow(e.y*2.1,2.))*a;gl_FragColor=vec4(0.,0.,0.,x);}';
var DVS='attribute vec3 d;attribute vec3 e;uniform vec2 S;varying vec3 c;void main(){c=e;gl_Position=vec4(d.x/S.x*2.-1.,1.-d.y/S.y*2.,0.,1.);gl_PointSize=d.z*6.4;}',DFS='precision mediump float;varying vec3 c;void main(){vec2 p=(gl_PointCoord-.5)*6.4;float q=dot(p,p);gl_FragColor=vec4(c*(exp(-q*1.1)+.14*exp(-q*.40)),0.);}';
function prog(vs,fs){function sh(ty,s){var x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x;}
  var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var a=gl.getActiveUniform(p,i);u[a.name]=[gl.getUniformLocation(p,a.name),a.type];}return{p:p,u:u};}
function set(P,o){gl.useProgram(P.p);var un=0;for(var k in P.u){var u=P.u[k],x=o[k];if(u[1]===gl.SAMPLER_2D){gl.activeTexture(gl.TEXTURE0+un);gl.bindTexture(gl.TEXTURE_2D,x||G.blank);gl.uniform1i(u[0],un++);}else if(x===undefined)continue;else if(u[1]===gl.FLOAT)gl.uniform1f(u[0],x);else if(u[1]===gl.FLOAT_VEC2)gl.uniform2fv(u[0],x);else if(u[1]===gl.FLOAT_VEC3)gl.uniform3fv(u[0],x);else gl.uniform4fv(u[0],x);}}
function tex(src,o){o=o||{};var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);var f=o.f||gl.RGBA;if(o.w)gl.texImage2D(gl.TEXTURE_2D,0,f,o.w,o.h,0,f,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,f,f,gl.UNSIGNED_BYTE,src);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,o.r?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,o.r?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);if(o.m){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);return t;}
function rnd(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function noise(n){var o=new Float32Array(n*n),r=rnd(7),amp=1;for(var c=2;c<=n/3;c*=2){var g=[],i,j;for(i=0;i<c*c;i++)g.push(r()*2-1);for(j=0;j<n;j++){var y=j/n*c,y0=Math.floor(y),fy=y-y0;fy=fy*fy*fy*(fy*(fy*6-15)+10);for(i=0;i<n;i++){var x=i/n*c,x0=Math.floor(x),fx=x-x0;fx=fx*fx*fx*(fx*(fx*6-15)+10);var a=g[(y0%c)*c+x0%c],b=g[(y0%c)*c+(x0+1)%c],d=g[((y0+1)%c)*c+x0%c],e=g[((y0+1)%c)*c+(x0+1)%c];o[j*n+i]+=amp*(a+(b-a)*fx+(d-a)*fy+(a-b-d+e)*fx*fy);}}amp*=.43;}
  var s=Array.prototype.slice.call(o).sort(function(p,q){return p-q;}),lo=s[Math.floor(s.length*.01)],hi=s[Math.floor(s.length*.99)],u=new Uint8Array(n*n);for(i=0;i<u.length;i++)u[i]=Math.max(0,Math.min(255,(o[i]-lo)/(hi-lo)*255));return u;}
function soft(im){                                                               // what the flower does to the air round it
  var s=96,q=45,c=document.createElement('canvas');c.width=c.height=s;var x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,s,s);x.drawImage(im,0,0,1024,1024,(s-q)/2,(s-q)/2,q,q);var d=x.getImageData(0,0,s,s).data,F=[new Float32Array(s*s),new Float32Array(s*s),new Float32Array(s*s)],i,k,j;for(i=0;i<s*s;i++)for(k=0;k<3;k++)F[k][i]=Math.pow(d[i*4+k]/255,2.2);
  function blur(a,sg){var r=Math.ceil(sg*2.6),w=[],z=0;for(var i=-r;i<=r;i++){w.push(Math.exp(-i*i/(2*sg*sg)));z+=w[i+r];}[0,1].forEach(function(ax){var b=new Float32Array(s*s);for(var y=0;y<s;y++)for(var x=0;x<s;x++){var v=0;for(var m=-r;m<=r;m++){var X=ax?x:x+m,Y=ax?y+m:y;if(X>=0&&Y>=0&&X<s&&Y<s)v+=a[Y*s+X]*w[m+r];}b[y*s+x]=v/z;}a=b;});return a;}
  var u=new Uint8Array(s*s*4);for(k=0;k<3;k++){var a=blur(F[k],4.9),b=blur(F[k],11.2);for(j=0;j<s;j++)for(i=0;i<s;i++){var e=Math.pow(Math.max(0,1-Math.hypot(i-47.5,j-47.5)/47),.6);u[(j*s+i)*4+k]=255*Math.pow(Math.min(1,(a[j*s+i]+1.3*b[j*s+i])*e/2.4),1/2.2);}}for(i=0;i<s*s;i++)u[i*4+3]=255;return tex(u,{w:s,h:s});}
function reeds(){var c=document.createElement('canvas'),w=c.width=Math.min(1400,W),h=c.height=Math.round(w*H/W),x=c.getContext('2d'),r=rnd(5),k=(tall?1.25*w/1080:h/1080),reach=tall?.30:.17,hi=tall?.36:.60;x.fillStyle=x.strokeStyle='#000';
  for(var s=0;s<2;s++)for(var i=0;i<(tall?13:17);i++){var u=Math.pow(r(),1.7),X=(u*reach-.012)*w;if(s)X=w-X;var ht=h*(hi*(1-u*.75)*mix(.55,1,r())+.07),b=(s?-1:1)*mix(-.1,.34,r())*ht*.55,wd=k*mix(5,12,r());x.beginPath();
    if(i%4===1){var A_=X+b*.35,B=h-ht*1.04;x.moveTo(X,h+5);x.bezierCurveTo(X,h-ht*.5,A_,B+ht*.3,A_,B);x.lineWidth=3.4*k;x.stroke();x.beginPath();x.ellipse(A_,B-22*k,7.5*k,34*k,b*.0006,0,7);x.fill();x.beginPath();x.moveTo(A_,B-54*k);x.lineTo(A_,B-84*k);x.lineWidth=2*k;x.stroke();}
    else{x.moveTo(X-wd,h+5);x.bezierCurveTo(X-wd*.8,h-ht*.45,X+b*.25-wd*.3,h-ht*.8,X+b,h-ht);x.bezierCurveTo(X+b*.25+wd*.5,h-ht*.78,X+wd,h-ht*.42,X+wd,h+5);x.fill();}}
  if(G.reed)gl.deleteTexture(G.reed);G.reed=tex(c);}
function hillTex(){var r=rnd(23),n=512,u=new Uint8Array(n*2),q,i,j;[[.20,.13,5],[.10,.05,9]].forEach(function(h,q){var P=[],a=[],m=1e9,M=-1e9;for(j=0;j<7;j++)P.push([r(),mix(.4,1,r())/Math.pow(j+1,1.25)]);for(i=0;i<n;i++){var y=0;for(j=0;j<7;j++)y+=Math.sin(2*Math.PI*(i/n*(j+.6)*h[2]/5+P[j][0]))*P[j][1];a.push(y);m=Math.min(m,y);M=Math.max(M,y);}for(i=0;i<n;i++)u[i*2+q]=255*(h[1]+h[0]*(a[i]-m)/(M-m))/.40;});return tex(u,{w:n,h:1,f:gl.LUMINANCE_ALPHA});}
var quad,dots,MO=[];
function setup(){
  gl.disable(gl.DEPTH_TEST);G.scene=prog(VS,SCENE);G.pond=prog(VS,POND);G.spr=prog(VS,SPR);G.mist=prog(VS,MISTF);G.rd=prog(VS,REED);G.sh=prog(VS,SHADE);G.dot=prog(DVS,DFS);
  quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);dots=gl.createBuffer();
  G.blank=tex(new Uint8Array([0,0,0,0]),{w:1,h:1});G.noise=tex(noise(512),{w:512,h:512,f:gl.LUMINANCE,r:1});G.hills=hillTex();var r=rnd(4);for(var i=0;i<46;i++)MO.push([r(),r(),r(),r(),r(),r()]);}
function size(){
  var b=stage.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2),cap=1500000,a=b.width*b.height*d*d;if(a>cap)d*=Math.sqrt(cap/a);var w=Math.round(b.width*d),h=Math.round(b.height*d);if(w===W&&h===H)return;
  cv.width=W=w;cv.height=H=h;tall=W<H;hz=Math.round(H*(tall?.745:.746));kf=tall?W/1080*1:H/1080;
  G.L=tall?{s:Math.min(W*.955,H*.50),y:H*.358}:{s:Math.min(H*.663,W*.42),y:H*.341};G.fw=tall?Math.min(W*.60,H*.30):Math.min(H*.374,W*.26);G.by=H*(tall?.795:.802);G.pw=G.fw*1.56;
  if(gl){if(G.fb){gl.deleteFramebuffer(G.fb);gl.deleteTexture(G.ft);}G.ft=tex(null,{w:W,h:hz});G.fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,G.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,G.ft,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);reeds();}}
function draw(P,o,x,y,w,h){set(P,o);gl.bindBuffer(gl.ARRAY_BUFFER,quad);var a=gl.getAttribLocation(P.p,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);if(x===undefined)gl.uniform4f(P.u.q[0],-1,-1,2,2);else gl.uniform4f(P.u.q[0],x/W*2-1,1-(y+h)/H*2,w/W*2,h/H*2);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
function points(list){if(!list.length)return;var P=G.dot;gl.useProgram(P.p);gl.uniform2f(P.u.S[0],W,H);gl.bindBuffer(gl.ARRAY_BUFFER,dots);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(list),gl.DYNAMIC_DRAW);var a=gl.getAttribLocation(P.p,'d'),b=gl.getAttribLocation(P.p,'e');gl.enableVertexAttribArray(a);gl.enableVertexAttribArray(b);gl.vertexAttribPointer(a,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(b,3,gl.FLOAT,false,24,12);gl.blendFunc(gl.ONE,gl.ONE);gl.drawArrays(gl.POINTS,0,list.length/6);gl.disableVertexAttribArray(b);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);}
function disp(x){x*=1.55;return Math.pow(Math.min(1,Math.max(0,x/(1+x*.62))),1/2.2);}
var YS=[.885,.80,.655,.505,.385,.175,.045];
function paint(t,z){                                                             // z: everything about this moment
  var top=keys(z.day,TOP),low=keys(z.day,LOW),amb=keys(z.day,AMB),f=z.i>=0?FL[z.i]:null,li=f?z.light*f.lamp:0,ti=f?li*z.wp*(1-z.end)*f.tint:0,hue=f?f.hue.map(function(h){return h*ti;}):[.2,.25,.4],T=still?40:t,
  fc=low.map(function(l,j){return l*1.30+top[j]*.20+.012;}),fg=fc.map(function(c,j){return c+(f?f.hue[j]*ti*.20:0);}),cy=G.L.y-(still?0:5*kf*Math.sin(t*.21))-26*kf*z.end,sc=G.L.s*(tall&&z.i===6?.90:1)*(1+.026*z.br)*(1-.10*z.end)*(.965+.035*z.wp);
  gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,G.fb);gl.viewport(0,0,W,hz);
  draw(G.scene,{hq:tall?.26:.40,N:G.noise,HL:G.hills,GL:f&&f.gt,TX:f&&f.tx,t:T,S:[W,hz],k:kf*(tall?1.25:1),mist:keys(z.day,MIST)[0],top:top,low:low,tint:[ti,ti,ti],cf:fg,cg:hue,sun:ss(236,268,z.day),op:f&&f.tx?1-z.end*z.end:0,wp:z.wp*Math.pow(1-z.end,.6),ip:Math.max(0,z.end<.62?z.ip*(1-z.end*1.6):0),light:li,gold:z.gold,L:[W/2,cy,sc,0],R:[z.r0,z.r1,z.ds,z.sx*G.L.s],sn:[z.i===6?1:0,z.i===5?1:0,0]});
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);
  draw(G.pond,{N:G.noise,SC:G.ft,t:T,S:[W,H],hz:hz,k:kf*(tall?1.25:1),rip:still?.1:z.rip,ph1:T*2.1,ph2:T*2.1+z.ph,ring:z.ring,ringa:z.ringa,C:[W/2,G.by-8*kf],vig:.34,fade:z.fade,wt:top.map(function(c,j){return c*.55+low[j]*.10;})});
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  var bob=still?0:1.6*kf*Math.sin(t*.6),rim=hue.map(function(h,j){return h*(1.25+1.6*z.flare)+low[j]*.55;}),ph=G.pw*188/900;
  draw(G.spr,{N:G.noise,TX:G.pad,t:T,uv:[0,0,1,1],px:[1/900,1/188*.5],am:amb.map(function(a){return a*.72;}),rm:rim.map(function(a){return a*.40;}),eye:0,eo:[0,0],fade:z.fade},W/2-G.pw/2,G.by-ph*.5+bob,G.pw,ph);
  var fw=G.fw*(1+.006*z.br),fh=G.fw*417/560*(1+.014*z.br),lift=z.lift*G.fw/404,sw=G.fw*1.12;draw(G.sh,{N:G.noise,t:0,a:.60-.28*Math.min(1,z.lift/20)},W/2-sw/2,G.by-26*G.fw/404+bob,sw,44*G.fw/404);
  draw(G.spr,{N:G.noise,TX:G.frog,t:T,uv:[.0005,0,.499,1],px:[1/1120,1/417],am:amb.map(function(a,j){return a+hue[j]*.16;}),rm:rim.map(function(a){return a*1.3;}),eye:z.eye,eo:[.5,0],fade:z.fade},W/2-fw/2,G.by+bob-lift-fh,fw,fh);
  var P=[],q=G.fw/404,base=G.by+bob-lift;for(var j=0;j<7;j++){var v=z.lit[j];if(v<=.01)continue;var y=base-(1-YS[j])*fh,h=FL[j].hue,on=j===z.i?z.flare:0,r=q*(4.6+3.2*on),m=v*(1+.8*on)*z.fade;P.push(W/2+G.fw*.003,y,r*1.5,h[0]*.62*m,h[1]*.62*m,h[2]*.62*m,W/2+G.fw*.003,y,r*.55,.9*m,.86*m,.76*m);}
  if(!still){var dk=1-ss(228,262,z.day);MO.forEach(function(q){var x=(q[0]*1.1-.05+.012*Math.sin(t*.13+q[3]*9)+t*.0011*(q[4]-.5)+9)%1.1-.05,y=((q[1]-t*.0036*(.4+q[4]))%1+1)%1,tw=Math.pow(Math.max(0,Math.sin(t*(.5+q[2]*.7)+q[3]*40)),3)*(.45+.55*z.won*q[5])*dk*z.fade;if(y*hz<hz-14&&tw>.02)P.push(x*W,y*hz,(1.6+1.9*q[5])*Math.max(1,kf*1.2),.95*tw,.82*tw,.52*tw);});}
  points(P);
  draw(G.mist,{N:G.noise,t:T,S:[W,H],k:kf*(tall?1.25:1),y0:hz-60*kf,yc:G.by+34*kf,y1:G.by+190*kf,amt:.60,cf:fg.map(function(a){return a*.95;}),fade:z.fade},0,hz-62*kf,W,H-hz+62*kf);
  draw(G.rd,{N:G.noise,TX:G.reed,t:T,lean:still?0:26/1920,k:kf,am:top.map(function(a,j){return a*.34+low[j]*.075;}),fade:z.fade});}

/* ---------- what happens ---------- */
var M={mode:'',i:-1,u:0,gap:0,steer:0,locked:0,near:0,idle:0,sign:0,day:6,lit:[0,0,0,0,0,0,0],done:0,t:0,eye:1,end:0,vs:[],hold:false,say:'',sayT:0,flare:0,ring:0,moved:false};
function words(i){var f=FL[i],n=$('#name');n.classList.add('gone');$('#say').classList.add('gone');setTimeout(function(){n.hidden=$('#say').hidden=false;$('#en').textContent=f.en;$('#de').textContent=f.de;$('#sa').textContent=f.sa;$('#hum').textContent=f.hum?'hum: '+f.hum:'';$('#say').textContent=f.say;requestAnimationFrame(function(){n.classList.remove('gone');$('#say').classList.remove('gone');});},M.i>0?700:60);}
function cue(s){var c=$('#cue');if(M.say===s)return;M.say=s;M.sayT=M.t;if(!s){c.classList.add('gone');return;}c.hidden=false;c.textContent=s;c.classList.remove('gone');}
function load(i){var f=FL[i];if(!f||f.p)return f&&f.p;f.p=new Promise(function(ok){var im=new Image();im.decoding='async';im.onload=function(){try{if(gl){f.tx=tex(im,{m:1});f.gt=soft(im);}}catch(e){}ok();};im.onerror=function(){ok();};im.src='./media/'+f.id+'.webp';});return f.p;}
function open(i){
  M.i=i;M.u=0;M.locked=0;M.steer=0;M.near=0;M.idle=0;M.end=0;M.moved=false;M.gap=M.mode!=='sit'?OFF[i]:D0;M.sign=M.gap>0?1:-1;load(i);load(i+1);words(i);$('#peg').value=M.gap;$('#peg').disabled=M.mode!=='hand';stage.classList.toggle('tuning',M.mode==='hand');$('#skip').hidden=M.mode==='sit';
  if(A){M.vs.forEach(function(v){level(v,.052/(1+.10*i),2.4);});var v=voice(i);M.vs.push(v);M.v=v;strike((i+2)*55,BOWL,.09,.4);}
  if(M.mode==='hum'){V.round=0;call();}
  else if(M.mode==='hand')cue(i===0?(matchMedia('(pointer:coarse)').matches?'turn the loose flower with your finger':'drag the loose flower round, or use the arrow keys'):'');else cue('');}
function lock(){
  M.locked=M.t;M.lit[M.i]=1;stage.classList.remove('tuning','held');M.hold=false;$('#peg').disabled=true;if(M.v){var v=M.v;v.shut=1;}
  if(M.mode==='hum'){V.phase='';out(1,.12);M.vs.forEach(function(v,j){level(v,v===M.v?.12:.055/(1+.10*j),.5);});if(M.i===6)deaf();}
  if(A)strike((M.i+2)*55*(M.i<2?4:2),BELL,.10,0);if(M.mode!=='sit')cue(YES[M.i]);if(navigator.vibrate&&M.mode!=='sit')try{navigator.vibrate(18);}catch(e){}}
function begin(mode){
  M.mode=mode;audio();if(A&&A.c.state!=='running')A.c.resume();$('#intro').hidden=$('#small').hidden=true;$('#end').hidden=true;$('#tools').hidden=false;M.vs.forEach(function(v){quiet(v,.4);});M.vs=[];if(M.last){try{M.last.g.gain.setTargetAtTime(0,A.c.currentTime,.5);M.last.o.stop(A.c.currentTime+3);}catch(e){}M.last=null;}
  if(mode!=='hum')deaf();out(1,.2);M.lit=[0,0,0,0,0,0,0];M.done=0;M.finale=0;open(0);}
function quiet(v,s){try{level(v,0,s);v.a.stop(A.c.currentTime+s*7);v.b.stop(A.c.currentTime+s*7);}catch(e){}}
function finale(){                                                               // harmonics two to eight of one string, and no string
  M.finale=M.t;cue('now listen low. there’s an eighth note under these seven.');$('#name').classList.add('gone');$('#say').classList.add('gone');$('#skip').hidden=true;
  if(!A)return;var c=A.c,r=new Float32Array(9);for(var i=2;i<9;i++)r[i]=1;var o=c.createOscillator(),g=c.createGain();o.setPeriodicWave(c.createPeriodicWave(r,new Float32Array(9),{disableNormalization:true}));o.frequency.value=55;g.gain.setValueAtTime(0,c.currentTime);g.gain.linearRampToValueAtTime(.085,c.currentTime+5);o.connect(g);g.connect(A.dry);g.connect(A.send);o.start();M.last={o:o,g:g};M.vs.forEach(function(v){quiet(v,2.2);});M.vs=[];M.v=null;}
function step(dt){
  M.t+=dt;var hand=M.mode==='hand',own=M.mode!=='sit',t=M.t;M.eye+=((M.mode&&!M.wake?0:1)-M.eye)*Math.min(1,dt*3.2);
  if(M.i<0){M.day+=(6-M.day)*Math.min(1,dt);return;}
  var f=FL[M.i];M.u+=dt;var goal=M.finale?(t-M.finale>14?274:236):f.day+Math.min(1,M.u/30)*24;M.day+=(goal-M.day)*Math.min(1,dt*(M.finale?.16:.28));
  if(!M.locked){
    if(M.mode==='hum')listen(dt);
    else if(hand){var g=Math.abs(M.gap);M.idle=M.hold?0:M.idle+dt;
      if(M.moved&&g<(M.near?1.:.85)&&(!M.hold||g<.2)){M.near+=dt;if(M.near>.35){M.gap*=Math.exp(-dt/1.15);if(Math.abs(M.gap)<.07&&M.near>1.1)M.gap=0;}}else M.near=0;
      if(M.moved&&M.gap===0){aim();lock();}
      else if(M.moved&&g<1.5&&g>=.85&&M.i<3)cue('slower. you’re close.');else if(M.moved&&M.near>.35&&M.i<3)cue('let it settle');
      else if(M.moved&&M.gap*M.sign<-.5&&M.i<3){cue('a bit too far. come back.');}
      if(M.i>0&&!M.moved&&M.idle>7)cue('turn the loose one');if(M.i===0&&M.moved&&M.say.indexOf('flower')>0&&g>1.3)cue('listen to the wobble');
      if(document.activeElement!==$('#peg'))$('#peg').value=M.gap;}
    else{M.gap=M.u<7?D0:M.u<LOCK?D0*Math.pow((LOCK-M.u)/13,1.6):0;if(M.i===0){var b=(M.u%10);cue(b<3.9?'in':b>4.1&&b<9.6?'out':'');}if(M.u>=LOCK-.02){aim();lock();}}}
  else{var w=t-M.locked;if(M.steer&&w>M.steerT){M.steer=0;}
    if(!own&&M.i===0){b=(M.u%10);cue(b<3.9?'in':b>4.1&&b<9.6?'out':'');}
    var keep=own?6.2:7.2;if(M.i<6){M.end=ss(keep,keep+2.6,w);if(w>keep-1&&own)cue('');if(w>keep+2.7)open(M.i+1);}
    else{if(!M.finale&&w>(own?6:8))finale();if(M.finale){var q=t-M.finale;if(q>9&&q<18)cue('nobody is playing it. your ear adds it.');else if(q>=18)cue('');M.end=ss(19,29,q);if(q>24&&!M.wake)M.wake=1;if(q>25&&$('#end').hidden){$('#end').hidden=false;$('#end').classList.add('gone');requestAnimationFrame(function(){$('#end').classList.remove('gone');});}if(M.last&&q>70&&!M.last.off){M.last.off=1;M.last.g.gain.setTargetAtTime(0,A.c.currentTime,6);}}}}
  if(A){var br=breath(t),s=A.c.currentTime;A.bf.frequency.setTargetAtTime(mix(420,980,br),s,.3);A.bg.gain.setTargetAtTime((rising(t)?.020:.012)*(M.finale&&t-M.finale>30?.4:1),s,.5);if(M.v)feed(M.v,function(){return M.locked?(M.steer||0):M.mode==='hum'?0:M.gap;});}}
function aim(){                                                                  // land the wobble on a full swell, not a hollow
  if(!M.v){M.steer=0;return;}var p=M.v.ph%(2*Math.PI);if(p>Math.PI)p-=2*Math.PI;if(p<-Math.PI)p+=2*Math.PI;M.steerT=.9;M.steer=-p/(2*Math.PI*.9);}
function breath(t){var u=t%10;return u<4?.5-.5*Math.cos(Math.PI*u/4):.5+.5*Math.cos(Math.PI*(u-4)/6);}
function rising(t){return t%10<4;}
function look(){
  var t=M.t,on=M.i>=0,u=M.u,g=on?(M.locked?0:M.gap):0,w=M.locked?t-M.locked:-1,ph=on&&M.v?heard(M.v):g*2*Math.PI*t,b=Math.cos(ph)*Math.min(1,Math.abs(g)*1.6+(M.steer?.4:0)),
  fl=w>=0?Math.exp(-w/2.4):0,won=on?(M.locked?ss(0,1.2,w):0):0,wp=on&&FL[M.i].tx?Math.pow(ss(0,M.mode!=='sit'?5.5:8.6,u),.85):0,ip=on?Math.min(1,Math.max(0,(u-1.6)/(M.mode!=='sit'?6:9.5))):0,br=breath(t),z={i:M.i,wp:wp,ip:ip,end:M.end,br:br,ph:ph,day:M.day,flare:fl,won:won,eye:M.eye<.02?0:M.eye,fade:ss(0,1.6,t),lit:M.lit.slice()};
  if(M.mode!=='sit'){z.r0=0;z.r1=-g*K;z.ds=-.004*Math.min(2,Math.abs(g));z.sx=.003*Math.min(1.5,g)*(g>0?1:1);}else{var a=Math.pow(Math.min(1,Math.abs(g)/D0),.7)*(.70+.30*Math.cos(ph)),s=still?0:.016*Math.sin(t*.17);z.r0=s+.058*a;z.r1=s-.058*a;z.ds=.016*a;z.sx=.0098*a;}
  z.light=1.16+.17*br+.17*b*wp+(M.i<5?.75:.42)*fl;z.gold=.46+.10*b+.45*won+1.7*fl;z.rip=.16+Math.min(1.15,Math.abs(g)*.45)*(.72+.28*Math.cos(ph));z.ring=w>=0?60+215*Math.pow(w,.82):0;z.ringa=w>=0?1.5*Math.exp(-w/3.2):0;
  if(on&&!M.locked)z.lit[M.i]=ss(.5,4,u)*(.42+.30*b);if(V.phase==='hear'){var l=Math.min(1,V.show*16);z.rip=.12+1.1*l;z.light+=.20*l;z.lit[M.i]=.30+.75*l;}if(M.finale){z.lit=z.lit.map(function(v){return v*(1-ss(24,32,t-M.finale));});}
  z.lift=M.i===6&&M.locked?ss(1,14,w)*(17+5*Math.sin(t*.8))*(M.finale?1-ss(24,29,t-M.finale):1):0;return z;}

/* ---------- your voice ----------
   It sings its note, then goes quiet and listens. Whatever you hum is measured here, in the page, and forgotten. */
var V={phase:'',t:0,round:0,ok:0,off:0,idle:0,show:0,hist:[],st:null};
function out(x,s){if(A)A.out.gain.setTargetAtTime(A.on||!x?x*.9:0,A.c.currentTime,s);}
function ears(){
  var m=navigator.mediaDevices;if(!A||!m||!m.getUserMedia)return Promise.reject();if(V.st)return Promise.resolve();
  try{if(navigator.audioSession){V.was=navigator.audioSession.type;navigator.audioSession.type='play-and-record';}}catch(e){}
  return m.getUserMedia({audio:{echoCancellation:true,noiseSuppression:false,autoGainControl:false}}).then(function(s){V.st=s;V.src=A.c.createMediaStreamSource(s);V.an=A.c.createAnalyser();V.an.fftSize=4096;V.src.connect(V.an);V.b=new Float32Array(4096);});}
function deaf(){if(V.st)V.st.getTracks().forEach(function(k){k.stop();});if(V.src)V.src.disconnect();V.st=V.an=V.src=null;V.phase='';try{if(V.was)navigator.audioSession.type=V.was;}catch(e){}V.was='';}
function pitch(){                                                                // how far a sound has to slide along itself before it matches again
  var q=Math.max(1,Math.round(A.c.sampleRate/16000)),n=Math.floor(4096/q),x=V.x||(V.x=new Float32Array(n)),r=A.c.sampleRate/q,lo=Math.floor(r/640),hi=Math.ceil(r/68),D=V.d||(V.d=new Float32Array(hi+2)),top=0,m=0,e=0,i,j,t;
  V.an.getFloatTimeDomainData(V.b);for(i=0;i<n;i++){for(t=0,j=0;j<q;j++)t+=V.b[i*q+j];x[i]=t/q;m+=x[i];}m/=n;for(i=0;i<n;i++){x[i]-=m;e+=x[i]*x[i];}
  V.loud=Math.sqrt(e/n);if(V.loud<.004)return 0;
  for(t=lo;t<=hi;t++){var a=0,z=0;for(i=0;i<n-t;i++){a+=x[i]*x[i+t];z+=x[i]*x[i]+x[i+t]*x[i+t];}D[t]=z?2*a/z:0;if(D[t]>top)top=D[t];}
  if(top<.84)return 0;for(t=lo+1;t<hi;t++)if(D[t]>top*.92&&D[t]>=D[t-1]&&D[t]>=D[t+1]){a=D[t-1]-2*D[t]+D[t+1];return r/(t+(a?(D[t-1]-D[t+1])/(2*a):0));}return 0;}
function call(){V.phase='call';V.t=M.t;V.ok=V.off=V.idle=V.show=0;V.hist=[];out(1,.15);M.vs.forEach(function(v){level(v,v===M.v?.15:0,.25);});cue(V.round?'once more. listen.':M.i?'listen':'listen. this is its note.');}
function listen(dt){
  var w=M.t-V.t;
  if(V.phase==='call'){M.gap+=(OFF[M.i]-M.gap)*Math.min(1,dt*1.5);if(w>(M.i||V.round?3.4:4.6)){V.phase='hear';V.t=M.t;out(0,.09);cue(M.i?'now you':'now hum it. any octave is fine.');}return;}
  if(!V.an||w<.55)return;
  var p=pitch(),wide=48+22*Math.min(3,V.round);V.show+=(((p?V.loud:0))-V.show)*Math.min(1,dt*9);
  if(p){var e=1200*Math.log(p/((M.i+2)*55))/Math.LN2;e=((e+600)%1200+1200)%1200-600;V.hist.push(e);if(V.hist.length>7)V.hist.shift();var c=V.hist.slice().sort(function(a,b){return a-b;})[V.hist.length>>1],near=Math.abs(c)<wide&&V.hist.length>3;
    V.idle=0;M.gap+=(Math.max(-6,Math.min(6,c/60))-M.gap)*Math.min(1,dt*(near?5:8));V.ok=near?V.ok+dt:Math.max(0,V.ok-dt*2.5);V.off=near?0:V.off+dt;
    if(near&&V.ok>.25)cue('there. hold it.');else if(V.off>1.1)cue(Math.abs(c)>330?'slide around until it feels like home':c>0?'a little lower':'a little higher');
    if(V.ok>1.15){M.gap=0;aim();lock();}}
  else{V.hist=[];V.idle+=dt;V.ok=Math.max(0,V.ok-dt);M.gap+=(OFF[M.i]-M.gap)*Math.min(1,dt*.8);}
  if(V.phase==='hear'&&(V.idle>6||w>15&&V.ok<.2)){V.round++;call();}}

/* ---------- hands ---------- */
function ang(e){var b=cv.getBoundingClientRect(),k=b.width/W;return Math.atan2(e.clientY-b.top-G.L.y*k,e.clientX-b.left-W/2*k);}
var last=0;
cv.addEventListener('pointerdown',function(e){if(M.mode!=='hand'||M.locked||M.i<0)return;M.hold=true;last=ang(e);stage.classList.add('held');try{cv.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();});
cv.addEventListener('pointermove',function(e){if(!M.hold||M.locked)return;var a=ang(e),d=a-last;last=a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;turn(-d/K);});
['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){M.hold=false;stage.classList.remove('held');});});
function turn(d){M.moved=true;M.near=0;M.gap=Math.max(-7,Math.min(7,M.gap+d*(Math.abs(M.gap)<.9?.55:1)));}
$('#peg').addEventListener('input',function(){if(M.mode==='hand'&&!M.locked){M.moved=true;M.near=0;M.gap=+this.value;}});
document.addEventListener('keydown',function(e){if(M.mode!=='hand'||M.locked||M.i<0||e.target===$('#peg')||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowLeft'?.16:-.16);}});
$('#hand').addEventListener('click',function(){begin('hand');});$('#sit').addEventListener('click',function(){begin('sit');});
function hum(){audio();ears().then(function(){begin('hum');}).catch(function(){deaf();if(M.i>=0&&M.mode==='hum'&&!M.wake&&$('#end').hidden)return;var n=$('#small');$('#intro').hidden=n.hidden=false;$('#end').hidden=true;n.textContent='No microphone, so it can’t hear you. Try it by hand.';});}
$('#voice').addEventListener('click',hum);
$('#again').addEventListener('click',function(){M.wake=0;M.day=6;if(M.mode==='hum')hum();else begin(M.mode||'hand');});
$('#skip').addEventListener('click',function(){if(M.i>=0&&!M.locked){M.gap=0;aim();lock();}});
$('#mute').addEventListener('click',function(){if(!A)return;A.on=!A.on;A.out.gain.setTargetAtTime(A.on&&V.phase!=='hear'?.9:0,A.c.currentTime,.15);this.setAttribute('aria-pressed',String(!A.on));this.textContent=A.on?'sound off':'sound on';});
document.addEventListener('pray:visibility',function(){if(!A)return;if(V.st)V.st.getTracks().forEach(function(k){k.enabled=window.PrayQuiet.active;});if(!window.PrayQuiet.active)A.c.suspend();else if(M.mode)A.c.resume();prev=0;});

/* ---------- go ---------- */
var prev=0,vis=true;
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;}).observe(stage);
function pic(u,k){return new Promise(function(ok){var i=new Image();i.onload=function(){if(gl)G[k]=tex(i);ok();};i.onerror=ok;i.src=u;});}
function tick(n){requestAnimationFrame(tick);if(!window.PrayQuiet.active)return;if(!prev){prev=n;return;}var dt=(n-prev)/1000;if(dt<.030)return;prev=n;dt=Math.min(.12,dt);step(dt);if(gl&&vis&&G.frog){size();paint(M.t,look());}}
window.__tune={M:M,V:V,FL:FL,step:step,paint:function(t){size();paint(t,look());},begin:begin,audio:function(){return A;}};
if(gl){try{setup();size();Promise.all([pic('./media/frog.webp','frog'),pic('./media/pad.webp','pad'),load(0)]).then(function(){requestAnimationFrame(tick);});}catch(e){gl=null;console.error(e);requestAnimationFrame(tick);}}else requestAnimationFrame(tick);
})();
