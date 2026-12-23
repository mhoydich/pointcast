/* clip, its size, where the ground is, the stretch of the day it covers (0 is the sun on the horizon), and for each pose: number, starts moving, gets there, 1 if he is only passing through, and its note.
   How tall he is when he gets there sets the note, so arms up is high and lying down is low. */
window.FILMS=[
 {id:'morning',name:'the morning wheel',w:800,h:450,g:.945,sun:1,arc:[0,1],marks:[[1,0,0.4,0,392.0],[2,1.7,2.9,0,523.25],[3,3.5,5,0,261.63],[30,5.2,8.2,0,523.25],[27,11,14.4,0,261.63],[36,14.8,15.8,0,164.81],[37,16,17.2,0,293.66],[29,17.6,19.4,0,293.66],[30,20.6,23.9,1,440.0],[3,24.4,26.3,1,261.63],[2,26.6,28,1,523.25],[1,28.1,29.4,1,392.0]]}
];
/* The frog, moving. Each clip is two pictures stacked: his colours on top, his outline as a black and white matte underneath.
   A small shader puts the two back together, so he can stand on the blue, the gold or the mint. Nothing loads until somebody asks for it. */
(function(){
'use strict';
var FILMS=window.FILMS||[],box={},gap=8;
function get(f){
  if(!box[f.id])box[f.id]=fetch('./media/film/'+f.id+'.mp4').then(function(r){if(!r.ok)throw new Error('no film');return r.blob();}).then(function(b){return URL.createObjectURL(b);}).catch(function(e){delete box[f.id];throw e;});
  return box[f.id];
}
function Reel(cv){
  var gl=null,v=document.createElement('video'),R={el:cv,video:v,film:null},job=null,raf=0,want=-1,dead=false;
  try{gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false});}catch(e){}
  if(!gl)return null;
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;}
  var pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 k;void main(){vec3 c=texture2D(t,vec2(v.x,v.y*k.x)).rgb;float a=texture2D(t,vec2(v.x,k.y+v.y*k.x)).r;a=clamp((a-.07)/.86,0.,1.);gl_FragColor=vec4(c*a,a);}'));
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var at=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q[0],q[1]);});
  v.muted=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.playsInline=true;v.preload='auto';
  function draw(){
    if(dead||v.readyState<2||!R.film)return;var f=R.film,H=f.h*2+gap;
    if(cv.width!==f.w||cv.height!==f.h){cv.width=f.w;cv.height=f.h;}
    gl.viewport(0,0,f.w,f.h);gl.uniform2f(gl.getUniformLocation(pr,'k'),(f.h-1)/H,(f.h+gap)/H);
    try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,v);}catch(e){return;}
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);R.drawn=true;
  }
  function next(){if(!raf&&!dead)raf=v.requestVideoFrameCallback?v.requestVideoFrameCallback(frame):requestAnimationFrame(frame);}
  function frame(){
    raf=0;if(dead)return;draw();var t=v.currentTime;if(R.on)R.on(t);
    if(job&&t>=job.to-.035){var d=job.done;job=null;v.pause();if(d)d();}
    if(!v.paused)next();
  }
  v.addEventListener('seeked',function(){draw();if(R.on)R.on(v.currentTime);});
  v.addEventListener('ended',function(){var d=job&&job.done;job=null;if(d)d();else if(R.end)R.end();});
  R.load=function(f){
    if(R.film===f)return R.ready;
    R.film=f;R.drawn=false;job=null;v.pause();
    R.ready=get(f).then(function(u){return new Promise(function(ok,no){if(R.film!==f){no(new Error('changed'));return;}v.onloadeddata=function(){v.onloadeddata=null;draw();ok(R);};v.onerror=function(){no(new Error('no film'));};v.src=u;v.load();});});
    return R.ready;
  };
  /* go from one moment to another, then stand still */
  R.go=function(a,b,rate,done){job={to:Math.min(b,(v.duration||b)-.02),done:done};if(a!=null&&Math.abs(v.currentTime-a)>.09)v.currentTime=a;v.playbackRate=rate||1;var p=v.play();if(p&&p.catch)p.catch(function(){});next();};
  R.play=function(rate){job=null;v.playbackRate=rate||1;var p=v.play();if(p&&p.catch)p.catch(function(){});next();};
  R.pause=function(){job=null;v.pause();};
  R.hold=function(){v.pause();};
  R.resume=function(){if(job||R.on){var p=v.play();if(p&&p.catch)p.catch(function(){});next();}};
  R.seek=function(t){job=null;v.pause();v.currentTime=t;};
  R.close=function(){dead=true;job=null;v.pause();v.removeAttribute('src');v.load();var x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext();};
  return R;
}
/* where a pose is in the films: the clip, when he starts for it, when he gets there */
function find(n){for(var i=0;i<FILMS.length;i++)for(var j=0,m=FILMS[i].marks;j<m.length;j++)if(m[j][0]===n&&!m[j][3])return{film:FILMS[i],from:m[j][1],to:m[j][2]};return null;}
window.REEL={films:FILMS,make:Reel,find:find,get:get};
})();
