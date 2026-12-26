/* The pond moves a little. The painting stays the painting: water ripples, mist drifts, light catches.
   Small WebGL sketch over the still picture. Stops when you scroll past, and never starts if you ask for less motion. */
(function(){
'use strict';
var root=document.documentElement,part=root.getAttribute('data-hour'),now=document.getElementById('now'),img=now&&now.querySelector('img.sky');
if(!img||matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData))return;
/* where the water starts, how much mist, how much glint, and what must hold still (x, y, width, height) */
var S={dawn:[.44,.55,.26,0,0,0,0],day:[.735,.75,.35,.43,.6,.36,.17],dusk:[.665,.25,.9,0,0,0,0],night:[.5,1,.8,0,0,0,0]}[part]||[.5,.5,.5,0,0,0,0];
var cv=document.createElement('canvas'),gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
var V='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
var F='precision highp float;varying vec2 v;uniform sampler2D s;uniform vec4 b;uniform float t,h,m,g,r;uniform vec4 k;uniform float a;'+
'float n2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n2(i),n2(i+vec2(1.,0.)),f.x),mix(n2(i+vec2(0.,1.)),n2(i+vec2(1.,1.)),f.x),f.y);}'+
'void main(){vec2 u=b.xy+v*b.zw;float d=clamp((u.y-h)/(1.-h),0.,1.),w=smoothstep(0.,.05,d);vec2 q=(u-k.xy)/max(k.zw,vec2(.0001));float hold=k.z>0.?smoothstep(1.,1.5,length(q)):1.;'+
'float y=u.y*(60.-34.*d);float wave=sin(y*2.1+t*1.05+n(vec2(u.x*5.,t*.25))*4.)*.6+sin(y*3.7-t*.8+u.x*9.)*.4;'+
'vec2 o=vec2(wave*(.0012+.0042*d),wave*.0011*d)*w;'+
'vec2 c=vec2(u.x*3.2*a,u.y*3.2);float e=t*.055;vec2 fl=vec2(n(c+vec2(e,-e*.6)+n(c*1.7-e))-.5,n(c+vec2(7.3-e*.7,2.1+e)+n(c*1.6+e))-.5);'+
'o+=fl*.018*m*(1.-w)*smoothstep(0.,.12,u.y);o*=hold;if(r>0.){vec2 f=u-vec2(.405,.555);o-=f*.034*(.5+.5*sin(t*1.15))*smoothstep(1.,.15,length(f/vec2(.125,.085)));}vec3 col=texture2D(s,clamp(u+o,.001,.999)).rgb;'+
'float L=dot(col,vec3(.3,.59,.11));float tw=n(vec2(u.x*46.*a,u.y*120.)+vec2(0.,t*.9))*n(vec2(u.x*21.*a-t*.5,u.y*70.));col+=col*smoothstep(.38,.75,tw)*smoothstep(.22,.7,L)*g*w;'+
'if(r>0.){vec2 z=vec2(v.x*90.*a+v.y*3.,v.y*2.2-t*1.7);float id=floor(z.x);float f=fract(z.y+n2(vec2(id,3.))*7.);float on=step(.86,n2(vec2(id,floor(z.y+n2(vec2(id,3.))*7.))));float line=smoothstep(.17,.05,abs(fract(z.x)-.5))*smoothstep(0.,.08,f)*smoothstep(.2,.12,f);col+=on*line*.17*r;}'+
'gl_FragColor=vec4(col,1.);}';
function sh(t,x){var o=gl.createShader(t);gl.shaderSource(o,x);gl.compileShader(o);return gl.getShaderParameter(o,gl.COMPILE_STATUS)?o:null;}
var vs=sh(gl.VERTEX_SHADER,V),fs=sh(gl.FRAGMENT_SHADER,F);if(!vs||!fs)return;
var P=gl.createProgram();gl.attachShader(P,vs);gl.attachShader(P,fs);gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var lp=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
function U(n){return gl.getUniformLocation(P,n);}
var ub=U('b'),ut=U('t'),raf=0,seen=true,last=0,clock=0,shown=false;
function size(){
  var W=img.clientWidth,H=img.clientHeight,D=Math.min(1.5,window.devicePixelRatio||1);if(!W||!H)return;
  cv.width=Math.round(W*D);cv.height=Math.round(H*D);gl.viewport(0,0,cv.width,cv.height);
  /* the same crop the picture gets from object-fit: cover */
  var A=img.naturalWidth/img.naturalHeight,B=W/H,w=1,h=1,pos=getComputedStyle(img).objectPosition.split(' '),px=parseFloat(pos[0])/100,py=parseFloat(pos[1])/100;
  if(B<A)w=B/A;else h=A/B;gl.uniform4f(ub,(1-w)*px,(1-h)*py,w,h);gl.uniform1f(U('a'),A);
}
function draw(ms){
  raf=0;if(!seen||!window.PrayQuiet.active)return;raf=requestAnimationFrame(draw);if(ms-last<32)return;clock+=Math.min(.1,(ms-last)/1000);last=ms;
  gl.uniform1f(ut,clock);gl.drawArrays(gl.TRIANGLES,0,3);if(!shown){shown=true;cv.style.opacity='1';}
}
function wake(){if(!raf){last=performance.now();raf=requestAnimationFrame(draw);}}
function start(){
  var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);}catch(e){return;}
  gl.uniform1f(U('h'),S[0]);gl.uniform1f(U('m'),S[1]);gl.uniform1f(U('g'),S[2]);gl.uniform4f(U('k'),S[3],S[4],S[5]/1.5,S[6]/1.5);gl.uniform1f(U('r'),part==='day'?1:0);
  cv.className='sky moving';cv.setAttribute('aria-hidden','true');cv.style.opacity='0';img.after(cv);size();window.addEventListener('resize',size);
  if('IntersectionObserver' in window)new IntersectionObserver(function(x){seen=x[0].isIntersecting;if(seen)wake();}).observe(now);
  document.addEventListener('pray:visibility',function(){if(window.PrayQuiet.active)wake();});cv.addEventListener('webglcontextlost',function(){cv.remove();seen=false;});wake();
}
if(img.complete&&img.naturalWidth)start();else img.addEventListener('load',start);
})();
