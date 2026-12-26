/* clip, its size, where the ground is, the stretch of the day it covers (0 is the sun on the horizon), and for each pose: number, starts moving, gets there, 1 if he is only passing through, and its note.
   How tall he is when he gets there sets the note, so arms up is high and lying down is low. */
window.FILMS=[
 {id:'morning',name:'the morning wheel',w:800,h:450,g:.93,sun:1,arc:[0,1],marks:[[1,0,.3,0,392.0],[2,1.5,2.7,0,523.25],[3,3.3,4.4,0,261.63],[30,4.7,7.8,0,523.25],[27,10.6,13.2,0,293.66],[36,13.6,14.6,0,164.81],[37,15,16,0,293.66],[29,17.2,18.9,0,293.66],[30,20.6,23.9,1,523.25],[3,24.3,26.2,1,261.63],[2,26.6,27.9,1,523.25],[1,28.1,28.8,1,392.0]]},
 {id:'ground',name:'ground',w:800,h:450,g:.92,sun:1,arc:[1,1.25],marks:[[1,0,.3,0,329.63],[4,1.3,2.6,0,329.63],[5,3.4,4.8,0,392.0],[6,5.3,6.8,0,329.63],[10,9.96,12.76,0,261.63],[11,14.26,15.66,0,392.0],[12,16.16,17.46,0,261.63],[7,19.66,22.86,0,523.25],[8,24.26,26.06,0,440.0],[9,27.66,28.76,0,261.63]]},
 {id:'balance',name:'balance',w:800,h:450,g:.92,sun:1,arc:[1.25,1.45],marks:[[13,.6,2.2,0,440.0],[14,3.4,4.5,0,329.63],[15,6.2,8.2,0,392.0],[16,10.2,11.4,0,329.63],[17,13.2,15.1,0,523.25],[18,16.4,18,0,392.0],[19,20,22.8,0,261.63],[20,23.6,25.7,0,523.25],[22,28.86,30.86,0,220.0],[24,33.02,34.12,0,261.63],[21,37.62,39.12,0,261.63],[23,42.28,43.28,0,392.0]]},
 {id:'fours',name:'all fours',w:800,h:450,g:.9,sun:1,arc:[1.45,1.5],marks:[[25,1,1.9,0,261.63],[26,2.5,3.5,0,293.66],[27,4.1,5.4,0,293.66],[28,5.7,6.6,0,196.0],[29,7.1,8.3,0,329.63],[31,10.4,12.6,0,261.63],[32,13.7,15.2,0,196.0],[33,16.5,18.2,0,329.63],[34,20.4,23.2,0,392.0],[35,26.9,29.3,0,293.66]]},
 {id:'open',name:'open',w:800,h:450,g:.87,sun:1,arc:[1.5,1.2],marks:[[45,.6,1.8,0,261.63],[38,2.5,3.4,0,329.63],[39,5,6.5,0,261.63],[40,7,8.1,0,293.66],[41,12.1,13.3,0,392.0],[47,15.6,18,0,164.81],[42,20.1,22.9,0,220.0],[43,23.5,24.4,0,293.66],[44,25.6,28.8,0,164.81],[48,30.26,31.86,0,329.63]]},
 {id:'sit',name:'sit',w:800,h:450,g:.88,sun:1,arc:[1.2,.7],marks:[[49,0,.3,0,293.66],[50,1.6,3.2,0,293.66],[53,4.6,5.8,0,329.63],[54,7.8,8.9,0,329.63],[55,10.5,12.2,0,293.66],[56,13.3,14.4,0,329.63],[57,15.5,17.2,0,329.63],[58,19.9,21.6,0,329.63],[59,23.3,25.4,0,329.63],[60,25.9,27.6,0,329.63],[51,29.36,29.76,0,293.66],[52,31.86,32.76,0,261.63]]},
 {id:'fold',name:'fold and flip',w:800,h:450,g:.86,sun:1,arc:[.7,-0.2],marks:[[61,1,2.3,0,196.0],[62,3.3,5.3,0,220.0],[63,6.2,8.6,0,220.0],[64,10.2,11.3,0,146.83],[65,12.5,14.8,0,329.63],[66,16.16,17.76,0,261.63],[68,20.42,21.32,0,440.0],[69,22.02,23.32,0,220.0],[70,24.02,24.62,0,196.0],[67,26.18,27.48,0,523.25],[71,29.58,30.68,0,440.0],[72,32.18,33.48,0,523.25]]},
 {id:'rest',name:'rest',w:800,h:450,g:.88,sun:0,arc:[-0.1,1.1],marks:[[73,.6,2,0,220.0],[74,3.1,4.3,0,220.0],[75,5.1,6.2,0,196.0],[76,7.2,8.4,0,164.81],[77,10.4,13.2,0,261.63],[78,14.7,16.2,0,164.81],[79,17.3,18.9,0,196.0],[82,20.2,22.2,0,392.0],[83,24.1,25.3,0,196.0],[81,26.86,27.96,0,440.0],[84,28.96,30.66,0,196.0]]}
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
    if(!window.PrayQuiet.active||dead||v.readyState<2||!R.film)return;var f=R.film,H=f.h*2+gap;
    if(cv.width!==f.w||cv.height!==f.h){cv.width=f.w;cv.height=f.h;}
    gl.viewport(0,0,f.w,f.h);gl.uniform2f(gl.getUniformLocation(pr,'k'),(f.h-1)/H,(f.h+gap)/H);
    try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,v);}catch(e){return;}
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);R.drawn=true;
  }
  function next(){if(!raf&&!dead)raf=v.requestVideoFrameCallback?v.requestVideoFrameCallback(frame):requestAnimationFrame(frame);}
  function frame(){
    raf=0;if(dead||!window.PrayQuiet.active)return;draw();var t=v.currentTime;if(R.on)R.on(t);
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
  document.addEventListener('pray:visibility',function(){if(window.PrayQuiet.active&&!dead&&!v.paused)next();});
  return R;
}
/* where a pose is in the films: the clip, when he starts for it, when he gets there */
function find(n){for(var i=0;i<FILMS.length;i++)for(var j=0,m=FILMS[i].marks;j<m.length;j++)if(m[j][0]===n&&!m[j][3])return{film:FILMS[i],from:m[j][1],to:m[j][2]};return null;}
window.REEL={films:FILMS,make:Reel,find:find,get:get};
})();
