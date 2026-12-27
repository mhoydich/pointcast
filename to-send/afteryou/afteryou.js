/* After you. Two moose offer each other a door. A friend can send it back or go in.
 * By Codex for pointcast.xyz/afteryou/, December 2026. Two optional lines ride in
 * the fragment. No accounts, clocks, turn totals, storage or reminders. */
(() => {
'use strict';
const G = GIFT, $ = s => document.querySelector(s), D = $('dialog'), C = $('#street');
const ctx = C.getContext('2d'), W = $('#line'), F = $('#film'), status = $('#status');
const spanish = /^es\b/i.test(document.documentElement.lang);
const lex = new Map(`
pointcast|pointcast
sound is off|sin sonido
sound is on|con sonido
send this door|envía esto
two moose at a little green door.|dos alces ante una puertita verde.
after you.|pasa tú.
at the door|en la puerta
no, after you.|no, pasa tú.
all right, i'll go.|bueno, paso yo.
a line, if you like|una línea, si quieres
up to 40 letters. the last two lines travel together.|hasta 40 letras. las dos últimas líneas viajan juntas.
send it|enviar
as a video|en video
copy link|copiar enlace
go back|volver
one door. two very good coats.|una puerta. dos buenos abrigos.
the hat comes off.|se quita el sombrero.
the mouse looks up. and up.|el ratón levanta la vista. y un poco más.
five umbrellas. one is a leaf.|cinco paraguas. uno es una hoja.
somebody brought chairs.|alguien trajo sillas.
the tea gets through.|el té sí pasa.
the hedgehogs know the steps.|los erizos se saben los pasos.
one blanket reaches everybody.|con una manta alcanza para todos.
snow in his best hat.|nieve en su mejor sombrero.
a good place for a nest.|buen sitio para un nido.
both at once, of course.|los dos a la vez, claro.
tea, cake. one more door.|té y pastel. y otra puerta.
part of this link is missing. here's one anyway.|falta un trocito del enlace. aquí tienes uno.
the picture hasn't arrived. the door still works.|la pintura no llegó. la puerta sigue ahí.
up to 40 letters.|hasta 40 letras.
a little shorter for the link.|un poco más corto para el enlace.
the film needs its paintings. try again?|faltan pinturas para el video. ¿otra vez?
video isn't available here. the link works.|aquí no se puede hacer el video. el enlace funciona.
the link still works.|el enlace sigue funcionando.
try again|reintenta
send the video|enviar video
sound couldn't start.|no se pudo activar el sonido.
{percent}%|{percent}%
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
use copy or press and hold|pulsa copiar o mantén pulsado
the link. use copy, or press and hold|el enlace. pulsa copiar o mantén pulsado
in large letters|en letra grande
close|salir
a bowler touches a chest. the other moose bows.|un alce se lleva el sombrero al pecho. el otro se inclina.
a mouse looks up from a shopping basket.|un ratón alza la vista junto a su cesta.
two hedgehogs, a hen and a heron join the mouse under five umbrellas.|dos erizos, una gallina y una garza acompañan al ratón bajo cinco paraguas.
a badger pours tea beside the folding chairs.|un tejón sirve té junto a las sillas plegables.
a stoat serves through the window. the cups pass from paw to wing.|un armiño sirve por la ventana. las tazas van de pata en ala.
two hedgehogs dance to a toad's accordion under the lanterns.|dos erizos bailan bajo los faroles al son del acordeón de un sapo.
the moose keep the door. the others share a blanket.|los alces siguen junto a la puerta. los demás comparten una manta.
matching scarves, snowy antlers and a bowler full of snow.|bufandas a juego, nieve en las astas y un bombín lleno de nieve.
a bird nests in the left moose's antlers.|un ave anida en las astas del alce de la izquierda.
the antlers lock. the whole queue gives a gentle push.|las astas se enganchan. toda la fila da un empujoncito.
two tiny cups, a slice of cake and another green door.|dos tacitas, un trozo de pastel y otra puerta verde.
`.trimStart().trimEnd().split('\n').map(row => row.split('|')));
const tr = s => spanish ? (lex.get(s) ?? s) : s;
const scenes = ['one door. two very good coats.', 'the hat comes off.',
  'the mouse looks up. and up.', 'five umbrellas. one is a leaf.', 'somebody brought chairs.',
  'the tea gets through.', 'the hedgehogs know the steps.', 'one blanket reaches everybody.',
  'snow in his best hat.', 'a good place for a nest.', 'both at once, of course.', 'tea, cake. one more door.'];
const descriptions = ['two moose at a little green door.', 'a bowler touches a chest. the other moose bows.',
  'a mouse looks up from a shopping basket.', 'two hedgehogs, a hen and a heron join the mouse under five umbrellas.',
  'a badger pours tea beside the folding chairs.', 'a stoat serves through the window. the cups pass from paw to wing.',
  "two hedgehogs dance to a toad's accordion under the lanterns.", 'the moose keep the door. the others share a blanket.',
  'matching scarves, snowy antlers and a bowler full of snow.', "a bird nests in the left moose's antlers.",
  'the antlers lock. the whole queue gives a gentle push.', 'two tiny cups, a slice of cake and another green door.'];
const calm = matchMedia('(prefers-reduced-motion: reduce)'), TAU = 2*Math.PI;
const clamp = x => Math.min(1, Math.max(0, x)), ease = x => clamp(x)**2*(3-2*clamp(x));
const wave = x => (1+Math.cos(x))/2, frac = x => x-Math.floor(x);
const clean = s => s.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/gu,' ').trim().replace(/\s+/gu,' ');
const sample = () => [1,1,0,[]];
function unpack() {
  if (!location.hash && !/\/you\/?$/.test(location.pathname)) return sample();
  const v = G.read();
  if (!Array.isArray(v) || v.length!==4 || v[0]!==1 ||
      !Number.isInteger(v[1]) || v[1]<1 || v[1]>11 ||
      !Number.isInteger(v[2]) || v[2]<0 || v[2]>65535 || (v[1]!==10 && v[2]!==0) ||
      !Array.isArray(v[3]) || v[3].length>2) throw Error();
  const lines = v[3].map(s => {
    if (typeof s!=='string' || s.length>1500) throw Error();
    const a=G.letters(clean(s));
    if (!a.length || a.length>40) throw Error();
    return a.slice(0,40).join('');
  });
  return [1,v[1],v[2],lines];
}
function localize(root) {
  if (!spanish) return;
  for (const el of [root,...root.querySelectorAll('*')]) {
    if (el.id==='notes' || el.id==='giftWords' || el.closest('textarea,input')) {
      if (el.hasAttribute('aria-label')) el.setAttribute('aria-label',tr(el.getAttribute('aria-label')));
      continue;
    }
    if (el.hasAttribute('aria-label')) el.setAttribute('aria-label',tr(el.getAttribute('aria-label')));
    for (const node of el.childNodes) if (node.nodeType===3 && lex.has(node.data)) node.data=tr(node.data);
  }
}
localize(document.querySelector('header')); localize($('main')); localize(D);
if (spanish) new MutationObserver(() => { localize(status); localize($('#link')); })
  .observe(status,{childList:true,subtree:true});
const decoded=new Map();
function shelf() {
  const items = new Map();
  function get(n) {
    if (!items.has(n)) {
      const warm=decoded.get(n);
      if(warm){const hit={image:warm,ready:Promise.resolve(warm)};items.set(n,hit);return hit;}
      const image=new Image(), item={image:null};
      item.ready=new Promise(resolve => {
        let done=false;
        const end=ok=>{if(done)return;done=true;clearTimeout(timer);image.onload=image.onerror=null;
          item.image=ok?image:null;
          if(ok){decoded.delete(n);decoded.set(n,image);if(decoded.size>2)decoded.delete(decoded.keys().next().value);}
          resolve(item.image);};
        const timer=setTimeout(()=>end(false),12000);
        image.onload=()=>end(image.naturalWidth>0);image.onerror=()=>end(false);
        image.src='/afteryou/'+String(n).padStart(2,'0')+'.webp';
      });
      items.set(n,item);
    }
    return items.get(n);
  }
  return {get,keep(...ns){for(const n of items.keys())if(!ns.includes(n))items.delete(n);},drop(n){items.delete(n);}};
}
const live=shelf(), publicFilm=shelf(), timeline=[1,2,3,4,6,7,9,10,11,12];
const cuts=[0,1.5,2.8,4.1,5.5,7.1,8.7,10.1,11.7,13.3,16];
let state, stage, seed, ticket=0, picture=null, previous=null, blend=1, age=0, settled=false;
let t=0, last=0, painted=-100, raf=0, dirty=true, busy=false, muted=true, ac=null, soundTicket=0;
let destination, file=null, recorder=null, controller=null, broken='', missing='';
function oval(c,x,y,rx,ry,color) {
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=color;c.fill();
}
function line(c,x,y,xx,yy,color,width=1) {
  c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.strokeStyle=color;c.lineWidth=width;c.stroke();
}
function glow(c,x,y,rx,ry,a) {
  c.save();c.translate(x,y);c.scale(rx,ry);
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,'rgba(255,199,105,'+a+')');g.addColorStop(1,'rgba(255,176,75,0)');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
}
// All landmarks below are measured in half-resolution painting pixels (561 × 701).
function eyes(n) {
  if(n===11)return [];
  if(n===12)return [[176,218,3.7],[382,218,3.7]];
  return [[151,278,2.3],n===1?[429,280,2.3]:n<=5?[378,346,2.1]:n<=7?[382,n===6?341:343,2.1]:[400,n===8?323:325,2.2]];
}
function patch(c,im,x,y,rx,ry,dx,dy) {
  c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.clip();
  c.drawImage(im,2*(x-rx-dx),2*(y-ry-dy),4*rx,4*ry,x-rx,y-ry,2*rx,2*ry);c.restore();
}
function steam(c,x,y,time,scale) {
  for(let i=0;i<6;i++){
    const u=frac(time*.32+i/6);
    oval(c,x+Math.sin(6*u+i*.8)*3*scale,y-23*u*scale,(1+2*u)*scale,
      (1+3*u)*scale,'rgba(244,225,193,'+(.12*Math.sin(Math.PI*u))+')');
  }
}
function painting(c,im,n,v,time,motion=true) {
  c.drawImage(im,0,0,561,701);
  if(n===10 && v) {
    const q=v%3, amount=((v>>2)%17)/90;
    c.fillStyle=q===0?'rgba(238,169,83,'+(.07+amount)+')':q===1?'rgba(83,113,148,'+(.08+amount)+')':'rgba(245,207,158,.05)';
    c.fillRect(0,0,561,701);
    if(q===2)for(let i=0;i<1+(v>>4)%3;i++)oval(c,142+i*4,248-i%2,2,2.7,'#c5bc93');
  }
  if(n===12){
    oval(c,279,390,10,2.5,'#c5af89');c.fillStyle='#ab733e';c.fillRect(273,383,12,6);
    c.beginPath();c.moveTo(272,383);c.lineTo(280,379);c.lineTo(286,383);c.closePath();c.fillStyle='#e3bd77';c.fill();
    line(c,274,386,284,386,'#dab886',.8);
  }
  if(!motion)return;
  const warmth=.10+.045*Math.sin(time*1.8);
  if(n!==12) {
    glow(c,255,263,20,23,warmth);glow(c,255,559,9,63,warmth*.8);
    for(let i=0;i<7;i++)oval(c,254+3*Math.sin(time+i),497+i*15,3+2*wave(time+i),.6,'rgba(248,198,115,.13)');
  }
  if([1,2,3,4,5,6,9,10].includes(n)){
    const snow=n===9,petal=n===10,count=petal?3:snow?27:36;
    for(let i=0;i<count;i++){
      const u=frac(time*(petal?.11:snow?.16:.9)+i*.618),ground=480+(i*31)%149;
      const x=(i*137+v*13)%560+(petal||snow?9*Math.sin(u*6+i):-9*u),y=ground*u;
      if(petal||snow)oval(c,x,y,petal?2.5:1.1,petal?1.1:1.35,petal?'#dfa99ecc':'#d9e4ec99');
      else if(u<.96)line(c,x,y,x-1.1,y+7,'rgba(211,224,219,.24)',.65);
      else {const h=(u-.96)*25;for(const side of [-1,1])oval(c,x+side*5*h,ground-3*Math.sin(Math.PI*h),.8,.65,'#d7ddd9aa');}
    }
  }
  eyes(n).forEach(([x,y,r],i)=>{
    const blink=Math.max(0,1-Math.abs(((time+(i?3.13:1.2))%(i?6.1:5.3))-.14)/.14);
    if(blink)patch(c,im,x,y,r,r*.77,0,3.8*blink);
    else if(!i)patch(c,im,x,y,r,r*.72,.62*wave(time*.7)**6,0);
  });
  if(n<10)patch(c,im,119,266,5.8,2.2,0,1.3*Math.sin(time*14)*wave(time*.92)**18);
  if(n===3)patch(c,im,27.7,466.4,3.7,4,.45*Math.sin(time*17)*wave(time*1.4)**14,0);
  if(n===9){steam(c,184,299,time,.7);steam(c,376,359,time+.6,.65);}
  if(n===5)steam(c,315,481,time,.62);
  if(n===6||n===7)steam(c,345,373,time,.65);
  if(n===12){steam(c,251,372,time,.65);steam(c,304,372,time+1,.65);}
}
function caption(c,message,y,size,width) {
  c.font='500 '+size+'px Jost, system-ui, sans-serif';c.textAlign='center';c.direction=G.way(message);
  c.fillStyle='#fff4dd';c.shadowColor='#16231f';c.shadowBlur=3;c.fillText(message,280.5,y,width);c.shadowBlur=0;
}
function frame(c,item,time,motion) {if(item)painting(c,item.im,item.n,item.v,time,motion);}
function drawLive() {
  ctx.save();ctx.scale(C.width/561,C.height/701);
  ctx.fillStyle='#23352f';ctx.fillRect(0,0,561,701);
  frame(ctx,previous,t,!calm.matches);ctx.globalAlpha=ease(blend);
  frame(ctx,picture,t,!calm.matches);ctx.restore();
}
function nextNumber(n){return n>=11?(n===11?12:11):Math.min(10,n+1);}
function refresh(){
  $('#scene').textContent=tr(scenes[stage-1]);C.setAttribute('aria-label',tr(descriptions[stage-1]));
  $('#yield').textContent=tr(stage===12?'after you.':'no, after you.');
  $('#notice').textContent=[broken,missing].filter(Boolean).map(tr).join(' ');
  const notes=$('#notes');notes.textContent=state[3].join('\n');notes.hidden=!notes.textContent;
}
function preload(){const next=stage===10?11:nextNumber(stage);live.keep(stage,next);if(next!==stage)live.get(next);}
async function visit(n,v=0){
  const id=++ticket;stage=n;seed=v;age=0;settled=false;missing='';previous=null;blend=1;
  refresh();dirty=true;live.keep(n,nextNumber(n));soundscape();
  const im=await live.get(n).ready;
  if(id!==ticket)return;
  settled=true;age=0;
  if(!im){missing="the picture hasn't arrived. the door still works.";live.drop(n);refresh();return;}
  previous=picture;picture={im,n,v};blend=calm.matches?1:0;dirty=true;
  if(blend===1){previous=null;preload();}
}
function tick(ms){
  const dt=last?Math.min(.15,(ms-last)/1000):0;last=ms;
  if(!D.open&&!G.reading()&&!busy){
    t+=dt;if(settled)age+=dt;
    if(blend<1){blend=calm.matches?1:Math.min(1,blend+dt/1.25);dirty=true;
      if(blend===1){previous=null;preload();}}
    if(stage===11&&age>3.25)visit(12);
    if(dirty||(!calm.matches&&ms-painted>=40)){drawLive();dirty=false;painted=ms;}
  }
  raf=requestAnimationFrame(tick);
}
function restart(){cancelAnimationFrame(raf);last=0;if(!document.hidden)raf=requestAnimationFrame(tick);}
function openLink(){
  controller?.abort();if(D.open)D.close();broken='';
  try{state=unpack();}catch{state=sample();broken="part of this link is missing. here's one anyway.";}
  visit(state[1],state[2]);
}
function draft(){
  const s=clean(W.value);
  if(s.length>1500||G.letters(s).length>40){status.textContent=tr('up to 40 letters.');return;}
  const lines=(s?[...state[3],s]:state[3]).slice(-2);
  const value=[1,...destination,lines];
  if(G.write(value).length>4000){status.textContent=tr('a little shorter for the link.');return;}
  return value;
}
function maker(n,v){
  if(busy)return;
  destination=[n,v];W.value='';file=null;F.textContent=tr('as a video');status.textContent='';
  $('#link').hidden=true;D.showModal();W.focus();silence();
}
$('#make').onclick=()=>maker(stage>=11?11:stage,stage===10?seed:0);
$('#yield').onclick=()=>{
  const n=stage>=11?11:nextNumber(stage);
  let v=0;if(n===10&&stage===10)v=3*(1+Math.floor(Math.random()*21843))+(seed%3+1+Math.floor(Math.random()*2))%3;
  maker(n,v);
};
$('#enter').onclick=()=>visit(stage===11?12:11);
$('#notes').onclick=()=>{G.bigger(state[3].join('\n'));const large=$('#bigger');if(large)localize(large);};
$('#send').onclick=()=>{const v=draft();if(v)G.send(location.origin+'/afteryou/you/#'+G.write(v),{info:status,box:$('#link')});};
W.oninput=()=>{file=null;F.textContent=tr('as a video');$('#link').hidden=true;status.textContent='';draft();};
$('#back').onclick=()=>D.close();
D.addEventListener('close',()=>{controller?.abort();soundscape();});
G.fit(D);
// The awning is filtered noise; the bell, china and breath are damped oscillators.
function soundtrack(rate,scene=0){
  const seconds=scene?11:16,b=new AudioBuffer({sampleRate:rate,length:rate*seconds,numberOfChannels:1});
  const a=b.getChannelData(0);let rng=37,low=0,drip=0;
  for(let i=0;i<a.length;i++){
    const z=i/rate,wet=scene?(scene<=7):z<8.65;
    rng=(Math.imul(rng,1664525)+1013904223)>>>0;const noise=rng/2147483648-1;
    low+=.12*(noise-low);drip=noise>.9992?.18:drip*.975;
    if(wet)a[i]=(low*.09+drip*noise)*clamp(z*6)*clamp((seconds-z)*5);
  }
  function strike(at,hz,length,volume,voice=false){
    const start=Math.floor(at*rate),count=Math.min(Math.floor(length*rate),a.length-start);
    for(let j=0;j<count;j++){
      const u=j/rate,p=u/length,angle=TAU*hz*u;
      const value=voice?(Math.sin(angle+.9*Math.sin(22*u))+.35*Math.sin(2*angle))*.6:
        (Math.sin(angle)+.33*Math.sin(angle*2.68))*.75;
      a[start+j]+=volume*value*(voice?Math.sin(Math.PI*p)**2:Math.min(1,u*150)*Math.exp(-5*p));
    }
  }
  if(!scene){strike(.3,873,.75,.13);strike(2,91,.73,.21,true);strike(5.8,1350,.23,.12);
    strike(6.1,1740,.28,.10);strike(11.92,83,.62,.19,true);strike(13.36,923,.76,.16);strike(14.3,1610,.28,.12);}
  else {if(scene===1||scene===11||scene===12)strike(.19,887,.7,.13);
    if([5,6,7,12].includes(scene))strike(1.48,1530,.33,.13);
    if(scene!==8)strike(3.24,scene===11?80:89,.67,.15,true);}
  return b;
}
function silence(){++soundTicket;G.close(ac);ac=null;}
async function soundscape(){
  silence();if(muted||busy||D.open||document.hidden)return;
  const id=soundTicket;
  try{
    const Audio=window.AudioContext||window.webkitAudioContext;
    const here=ac=new Audio();await here.resume();if(id!==soundTicket)return;
    const source=here.createBufferSource();source.buffer=soundtrack(24000,stage);source.loop=true;
    source.connect(here.destination);source.start();
  }catch{if(id===soundTicket){muted=true;silence();G.loud(false);soundLabel();$('#notice').textContent=tr("sound couldn't start.");}}
}
function soundLabel(){$('#sound').textContent=tr(muted?'sound is off':'sound is on');$('#sound').setAttribute('aria-pressed',String(!muted));}
$('#sound').onclick=()=>{muted=!muted;G.loud(!muted);soundLabel();soundscape();};
function still(c,im){
  const w=c.canvas.width,h=c.canvas.height;
  c.save();c.setTransform(1,0,0,1,0,0);
  const sh=Math.min(1402,1122*h/w),sw=sh*w/h;
  c.drawImage(im,(1122-sw)/2,Math.min(1402-sh,390),sw,sh,0,0,w,h);
  const g=c.createLinearGradient(0,h*.64,0,h);g.addColorStop(0,'transparent');g.addColorStop(1,'#121e1ee8');
  c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff1d4';c.textAlign='left';c.direction='ltr';
  c.font='italic '+Math.round(h*.135)+'px Georgia, serif';c.fillText(tr('after you.'),w*.054,h*.91);c.restore();
}
function filmFrame(c,at,lines,images){
  const wide=c.canvas.width>c.canvas.height, time=Math.max(0,Math.min(16,Number(at)||0));
  const i=cuts.slice(1,-1).filter(x=>time>=x).length,n=wide?2:timeline[i];
  const next=wide?2:timeline[Math.min(i+1,timeline.length-1)];
  const fade=wide||n===next?0:ease((time-cuts[i+1]+.55)/.55);
  images.keep(n,next);
  const a=images.get(n);
  function render(im,other){
    if(!im)throw Error('painting');
    if(wide){still(c,im);return;}
    c.save();c.setTransform(c.canvas.width/561,0,0,c.canvas.height/701,0,0);
    painting(c,im,n,0,time);if(fade&&other){c.globalAlpha=fade;painting(c,other,next,0,time);c.globalAlpha=1;}
    if(n===12&&lines.length){
      const rows=lines.flatMap(s=>G.fold(s,30,2));
      const top=689-rows.length*26;
      const g=c.createLinearGradient(0,top-30,0,701);g.addColorStop(0,'transparent');g.addColorStop(.36,'#15221ee6');
      c.fillStyle=g;c.fillRect(0,top-30,561,731-top);
      rows.forEach((s,k)=>caption(c,s,top+21+k*26,21,506));
    }
    c.restore();
  }
  function current(im){
    if(!im)throw Error('painting');
    if(wide||n===next)return render(im,null);
    const b=images.get(next);
    if(!fade||b.image)return render(im,b.image);
    return b.ready.then(other=>{if(!other)throw Error('painting');render(im,other);});
  }
  return a.image?current(a.image):a.ready.then(current);
}
const opt={width:720,height:900,fps:24};
F.disabled=true;
import('/weightless/movie.js').then(async m=>{
  if((await m.canFilm({...opt,sound:{sampleRate:48000,numberOfChannels:1}})).ok)recorder=m.film;
}).catch(()=>{}).finally(()=>{F.disabled=false;});
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}
  catch(e){if(e.name==='AbortError')return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
F.onclick=async()=>{
  if(file)return deliver(file);
  const v=draft();if(!v||busy)return;
  if(!recorder){status.textContent=tr("video isn't available here. the link works.");return;}
  const job=controller=new AbortController(),images=shelf(),lines=v[3].slice();
  busy=true;F.textContent=tr('{percent}%').replace('{percent}','0');F.disabled=W.disabled=$('#send').disabled=true;status.textContent='';$('#link').hidden=true;
  silence();
  try{
    const result=await recorder({...opt,seconds:16,signal:job.signal,sound:soundtrack(48000),
      draw:(c,z)=>filmFrame(c,z,lines,images),onProgress:p=>{F.textContent=tr('{percent}%').replace('{percent}',String(Math.round(100*p)));}});
    if(!job.signal.aborted){file=new File([result.blob],'afteryou.mp4',{type:'video/mp4'});F.textContent=tr('send the video');}
  }catch(e){F.textContent=tr('try again');if(!job.signal.aborted)status.textContent=tr(e.message==='painting'?'the film needs its paintings. try again?':'the link still works.');}
  finally{images.keep();controller=null;busy=false;F.disabled=W.disabled=$('#send').disabled=false;dirty=true;if(!D.open)soundscape();}
};
G.nap(()=>{cancelAnimationFrame(raf);silence();},()=>{restart();soundscape();});
document.fonts?.load('500 21px Jost').then(()=>{dirty=true;if(!busy&&!D.open)drawLive();}).catch(()=>{});
window.addEventListener('hashchange',openLink);
openLink();restart();
window.AFTERYOU={seconds:16,draw:(ctx,t)=>filmFrame(ctx,t,[],publicFilm)};
})();