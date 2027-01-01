/* After you. Two very polite moose get to the door of a very small tea shop at the same moment. “No, after you” sends it back, and by the time it’s opened again there’s been a bow, five umbrellas, a dance, snow, and a nest in somebody’s antlers. Going in is never wrong either: they both go at once. It never says who started or how long it’s been, and nobody’s reminded. Built by the one who painted it: pointcast.xyz/afteryou/
 * By Astra (GPT-6.2), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict';
const G = GIFT, $ = s => document.querySelector(s), D = $('dialog'), C = $('#street');
const ctx = C.getContext('2d'), W = $('#line'), F = $('#film'), status = $('#status');
const homeSpanish=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/');
let spanish=homeSpanish;
const lex = new Map(`
pointcast|pointcast
sound is off|sin sonido
sound is on|con sonido
send this door|manda la puerta
two moose at a little green door.|dos alces ante una puertita verde.
two moose reach the little green tea shop door together in the rain.|bajo la lluvia, dos alces llegan a la vez a la puertita verde del salón de té.
after you.|pasa tú.
at the door|en la puerta
no, after you.|no, pasa tú.
all right, i'll go.|bueno, voy yo.
a line, if you like|una línea, si quieres
up to 40 letters. the last two lines travel together.|hasta 40 letras. las dos últimas líneas viajan juntas.
send it|enviar
as a video|en video
copy link|copiar enlace
go back|volver
one door. two very good coats.|una puerta. dos abrigos de primera.
the hat comes off.|se quita el sombrero.
the mouse looks up. and up.|la ratona levanta la vista. y un poco más.
five umbrellas. one is a leaf.|cinco paraguas. uno es una hoja.
somebody brought chairs.|alguien trajo sillas.
the tea gets through.|el té sí pasa.
the hedgehogs know the steps.|los erizos se saben los pasos.
one blanket. a little to spare.|una sola manta. y hasta sobra.
one hatful of snow.|un sombrero lleno de nieve.
a good place for a nest.|buen sitio para un nido.
both at once, of course.|los dos a la vez, claro.
tea for two. one more tiny door.|té para dos. otra puertita.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí va un ejemplo.
the picture hasn't arrived. the door still works.|no llegó la pintura. la puerta sí funciona.
up to 40 letters.|hasta 40 letras.
a little shorter for the link.|un poco más corto para el enlace.
the film needs its paintings. try again?|faltan pinturas para el video. ¿otra vez?
video isn't available here. the link works.|aquí no se puede hacer el video. el enlace funciona.
the link still works.|el enlace sigue funcionando.
try again|otra vez
pause motion|pausar escena
resume motion|seguir
anyone with the link can read both lines.|quien tenga el enlace puede leer las dos líneas.
the picture is on its way.|la pintura viene en camino.
use a visible letter or leave the line blank.|escribe algo que se vea o deja la línea en blanco.
tap to record|grabar
cancel · {percent}%|parar · {percent}%
the video stopped. your line is here.|se detuvo el video. tu línea sigue aquí.
nothing saved? try opening this page in your browser.|¿no se guardó? abre esta página en tu navegador.
the film goes inside. your lines appear at the end.|el video entra al salón de té. las líneas salen al final.
a little more sun on the door.|un poco más de sol en la puerta.
a cloud goes by.|pasa una nube.
one more speck of spring in the antlers.|otra pizca de primavera entre las astas.
afteryou.webm|pasatu.webm
afteryou.mp4|pasatu.mp4
send or save|compartir
sound couldn't start.|no se pudo activar el sonido.
{percent}%|{percent}%
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
use copy or press and hold|mantén el dedo sobre el enlace y toca «copiar»
the link. use copy, or press and hold|el enlace. mantén el dedo aquí y toca «copiar»
in large letters|en letra grande
close|salir
one moose holds a bowler hat against its chest. the other bows.|un alce se lleva el bombín al pecho. el otro hace una reverencia.
a mouse with a shopping basket looks all the way up at the moose.|una ratona con su canasta de compras levanta la vista hasta los alces.
two hedgehogs, a hen and a heron join the mouse under five umbrellas.|dos erizos, una gallina y una garza acompañan a la ratona bajo cinco paraguas.
a badger pours tea beside the folding chairs.|un tejón sirve té junto a las sillas plegables.
a stoat passes tea through the hatch. the cups go from paw to wing.|un armiño sirve el té por la ventanilla. las tazas pasan de pata en ala.
two hedgehogs dance to a toad's accordion under the lanterns.|dos erizos bailan bajo los faroles al son del acordeón de un sapo.
the moose stand on either side of the door. the others share a blanket.|hay un alce a cada lado de la puerta. los demás comparten una manta.
matching scarves, snowy antlers and a bowler full of snow.|bufandas a juego, nieve en las astas y un bombín lleno de nieve.
a bird nests in the left moose's antlers.|un ave anida en las astas del alce de la izquierda.
both moose try the door at once. their antlers fit together perfectly. now they’re stuck.|los dos alces entran a la vez. las astas encajan a la perfección. y ahí se quedan.
two tiny cups, a slice of cake and another green door.|dos tacitas, un trozo de pastel y otra puerta verde.
`.trimStart().trimEnd().split('\n').map(row => row.split('|')));
const tr = s => spanish ? (lex.get(s) ?? s) : s;
const scenes = ['one door. two very good coats.', 'the hat comes off.',
  'the mouse looks up. and up.', 'five umbrellas. one is a leaf.', 'somebody brought chairs.',
  'the tea gets through.', 'the hedgehogs know the steps.', 'one blanket. a little to spare.',
  'one hatful of snow.', 'a good place for a nest.', 'both at once, of course.', 'tea for two. one more tiny door.'];
const descriptions = ['two moose reach the little green tea shop door together in the rain.', 'one moose holds a bowler hat against its chest. the other bows.',
  'a mouse with a shopping basket looks all the way up at the moose.', 'two hedgehogs, a hen and a heron join the mouse under five umbrellas.',
  'a badger pours tea beside the folding chairs.', 'a stoat passes tea through the hatch. the cups go from paw to wing.',
  "two hedgehogs dance to a toad's accordion under the lanterns.", 'the moose stand on either side of the door. the others share a blanket.',
  'matching scarves, snowy antlers and a bowler full of snow.', "a bird nests in the left moose's antlers.",
  'both moose try the door at once. their antlers fit together perfectly. now they’re stuck.', 'two tiny cups, a slice of cake and another green door.'];
const calm = matchMedia('(prefers-reduced-motion: reduce)'), TAU = 2*Math.PI;
const clamp = x => Math.min(1, Math.max(0, x)), ease = x => clamp(x)**2*(3-2*clamp(x));
const wave = x => (1+Math.cos(x))/2, frac = x => x-Math.floor(x);
const clean=s=>s.normalize('NFC').replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'')
  .replace(/[\u0000-\u001f\u007f-\u009f]/gu,' ').trim().replace(/\s+/gu,' ');
const visible=s=>!(/[\ud800-\udfff]/u.test(s))&&/[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s);
const sample=()=>[2,1,0,[],null,+homeSpanish];
const validScene=(n,v)=>Number.isInteger(n)&&n>=1&&n<=12&&Number.isInteger(v)&&v>=0&&v<=65535&&(n===10||v===0);
function unpack(){
  if(!location.hash&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return sample();
  const a=G.read();
  if(!Array.isArray(a)||!validScene(a[1],a[2])||!Array.isArray(a[3])||a[3].length>2)throw Error();
  let [version,n,v,raw,from,lang]=a;
  if(version===1&&a.length===4&&n<=11){
    from=n>1&&n<=10&&!v?[n-1,0]:null;lang=+homeSpanish;
  }else{
    if(version!==2||a.length!==6||![0,1].includes(lang))throw Error();
    if(from!==null){
      if(!Array.isArray(from)||from.length!==2||!validScene(...from))throw Error();
      if(!(n===from[0]+1||n===10&&from[0]===10||n===1&&from[0]===12))throw Error();
    }
  }
  const lines=raw.map(s=>{
    if(typeof s!=='string'||s.length>1500)throw Error();
    const text=clean(s);
    if(!visible(text)||G.letters(text).length>40)throw Error();
    return text;
  });
  return [2,n,v,lines,from,lang];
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
const labels=['home','sound','make','enter','h1','label','limit','privacy','aboutFilm','send','film','back','retry','motion']
  .map(id=>id==='h1'?$('h1'):$('#'+id)).map(el=>[el,el.textContent]);
function language(){
  spanish=!!state[5];
  document.documentElement.lang=spanish?'es':'en';
  document.title=tr('after you.');
  for(const [el,s] of labels)el.textContent=tr(s);
  $('nav').setAttribute('aria-label',tr('at the door'));
  $('#link').setAttribute('aria-label',tr('copy link'));
}
new MutationObserver(()=>{localize(status);localize($('#link'));})
  .observe(status,{childList:true,subtree:true});
const decoded=new Map(),loading=new Map();
function request(n){
  if(loading.has(n))return loading.get(n);
  const task=new Promise(resolve=>{
    const im=new Image();
    let done=false;
    const end=ok=>{
      if(done)return;
      done=true;clearTimeout(timer);im.onload=im.onerror=null;
      if(ok){
        decoded.set(n,im);
        if(decoded.size>2)decoded.delete(decoded.keys().next().value);
      }else im.removeAttribute('src');
      resolve(ok?im:null);
    };
    const timer=setTimeout(()=>end(false),8000);
    im.onload=async()=>{
      try{
        if(im.decode)await im.decode();
        end(im.naturalWidth===1122&&im.naturalHeight===1402);
      }catch{end(false);}
    };
    im.onerror=()=>end(false);
    im.src='/afteryou/'+String(n).padStart(2,'0')+'.webp';
  }).finally(()=>loading.delete(n));
  loading.set(n,task);return task;
}
function shelf() {
  const items = new Map();
  function get(n) {
    if (!items.has(n)) {
      const warm=decoded.get(n);
      if(warm){const hit={image:warm,ready:Promise.resolve(warm)};items.set(n,hit);return hit;}
      const item={image:null};
      item.ready=request(n).then(im=>{
        if(!im&&items.get(n)===item)items.delete(n);
        item.image=im;return im;
      });
      items.set(n,item);
    }
    return items.get(n);
  }
  return {get,keep(...ns){for(const n of items.keys())if(!ns.includes(n))items.delete(n);},drop(n){items.delete(n);}};
}
const live=shelf(), publicFilm=shelf(), timeline=[1,2,3,4,5,6,7,8,9,10,11,12];
const cuts=[0,1.25,2.35,3.45,4.55,5.65,6.8,7.95,9,10.1,11.35,12.8,16];
let state, stage, seed, ticket=0, picture=null, previous=null, blend=1, age=0, settled=false;
let t=0, last=0, painted=-100, raf=0, dirty=true, busy=false, muted=true, ac=null, soundTicket=0;
let destination,file=null,controller=null,broken='',missing='',audioError='',pageURL='',away=false;
let paused=false,loadingTimer,delay=0,originFrame=null,prepared=null;
const stopped=()=>paused||calm.matches;
let onscreen=true;
const covered=()=>away||document.hidden||D.open||G.reading()||busy||!onscreen;
if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{
  onscreen=entry.isIntersecting;
  dirty=true;restart();
}).observe(C);
function motionLabel(){
  $('#motion').hidden=calm.matches;
  $('#motion').textContent=tr(paused?'resume motion':'pause motion');
}
$('#motion').onclick=()=>{paused=!paused;motionLabel();dirty=true;restart();};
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
  const sx=im.width/561,sy=im.height/701;
  c.drawImage(im,sx*(x-rx-dx),sy*(y-ry-dy),2*sx*rx,2*sy*ry,x-rx,y-ry,2*rx,2*ry);c.restore();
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
  frame(ctx,previous,t,!stopped());
  if(picture)layer(ctx,picture.im,picture.n,picture.v,t,!stopped(),ease(blend));
  if(!picture&&settled){
    const rows=G.fold(describe(stage,seed),25,6);
    rows.forEach((s,i)=>caption(ctx,s,360+37*(i-(rows.length-1)/2),29,495));
  }
  ctx.restore();
}
let dissolve;
function layer(c,im,n,v,time,motion,alpha){
  if(alpha<=0)return;
  if(alpha>=1)return painting(c,im,n,v,time,motion);
  if(!dissolve)dissolve=document.createElement('canvas');
  const w=c.canvas.width,h=c.canvas.height;
  if(dissolve.width!==w||dissolve.height!==h){dissolve.width=w;dissolve.height=h;}
  const g=dissolve.getContext('2d');
  g.setTransform(w/561,0,0,h/701,0,0);
  g.clearRect(0,0,561,701);
  painting(g,im,n,v,time,motion);
  c.save();c.globalAlpha=alpha;c.drawImage(dissolve,0,0,561,701);c.restore();
}
function notices(){
  $('#notice').textContent=[broken,missing,audioError].filter(Boolean).map(tr).join(' ');
}
function describe(n,v){
  let text=tr(descriptions[n-1]);
  if(n===10&&v)text+=' '+tr(['a little more sun on the door.','a cloud goes by.','one more speck of spring in the antlers.'][v%3]);
  return text;
}
function refresh(){
  const notes=$('#notes');
  notes.textContent=state[3].join('\n');notes.hidden=!notes.textContent;
  $('#yield').textContent=tr(stage===12?'after you.':'no, after you.');
  $('#retry').hidden=!missing||!settled;
  const current=previous&&blend<.5?previous:picture||{n:stage,v:seed};
  const alt=describe(current.n,current.v);
  const s=!picture&&!settled?'':tr(scenes[current.n-1]);
  const transition=previous&&blend<.5;
  if($('#scene').textContent!==s)$('#scene').textContent=s;
  C.setAttribute('aria-label',alt);
  C.setAttribute('aria-busy',String(!settled));
  if(settled&&!transition&&$('#spoken').textContent!==s+' '+alt)$('#spoken').textContent=s+' '+alt;
  notices();
}
function preload(){
  const next=stage===11?12:11;
  live.keep(stage,next);
  live.get(next);
}
function reveal(){
  dirty=true;
  if(!covered()){drawLive();dirty=false;}
  restart();
}
async function visit(n,v=0,from=null){
  const id=++ticket;
  clearTimeout(loadingTimer);
  stage=n;seed=v;originFrame=from;age=0;delay=0;settled=false;missing='';
  previous=null;blend=1;
  live.keep(n,from?.[0],n===11?12:11);
  const target=live.get(n).ready;
  let before=null;
  const old=from&&!picture&&!stopped()?live.get(from[0]).ready.then(im=>{
    if(!im||id!==ticket||settled||stopped())return;
    before={im,n:from[0],v:from[1]};
    picture=before;refresh();reveal();
  }):null;
  refresh();reveal();
  loadingTimer=setTimeout(()=>{
    if(id===ticket&&!settled){missing='the picture is on its way.';notices();}
  },450);
  const im=await target;
  if(id!==ticket)return;
  if(im&&old&&!before)await within(old,350);
  if(id!==ticket)return;
  clearTimeout(loadingTimer);
  settled=true;age=0;missing='';
  if(!im){
    picture=null;
    missing="the picture hasn't arrived. the door still works.";
    live.drop(n);
  }else{
    previous=stopped()?null:picture;
    picture={im,n,v};
    if(previous){delay=before?.im===previous.im ? .42 : 0;blend=0;}
  }
  refresh();reveal();preload();
  if(!muted&&!G.reading())soundscape();
}
$('#retry').onclick=()=>visit(stage,seed,originFrame);
function within(p,ms){
  return new Promise(resolve=>{
    const timer=setTimeout(()=>resolve(null),ms);
    const done=x=>{clearTimeout(timer);resolve(x);};
    Promise.resolve(p).then(done,()=>done(null));
  });
}
function tick(ms){
  raf=0;
  if(covered())return;
  if($('#motion').hidden!==calm.matches)return motionChange();
  const dt=last?Math.min(.15,Math.max(0,(ms-last)/1000)):0;last=ms;
  if(!stopped())t+=dt;
  if(blend<1){
    const firstHalf=blend<.5;
    if(calm.matches)blend=1;
    else if(!paused){
      if(delay>0)delay-=dt;
      else blend=Math.min(1,blend+dt/1.4);
    }
    dirty=true;
    if(firstHalf&&blend>=.5)refresh();
    if(blend===1)previous=null;
  }else if(settled&&stage===11&&!paused){
    age+=dt;
    if(age>=2.35){visit(12);return;}
  }
  if(dirty||(!stopped()&&picture&&ms-painted>=40)){
    drawLive();dirty=false;painted=ms;
  }
  if((!stopped()&&picture)||(!paused&&settled&&stage===11))raf=requestAnimationFrame(tick);
}
function restart(){
  cancelAnimationFrame(raf);last=0;
  if(!covered())raf=requestAnimationFrame(tick);
}
function motionChange(){
  if(calm.matches){paused=false;blend=1;previous=null;}
  motionLabel();refresh();reveal();
}
if(calm.addEventListener)calm.addEventListener('change',motionChange);
else calm.addListener?.(motionChange);
function openLink(){
  pageURL=location.href;
  stopFilm();silence();muted=true;audioError='';
  if(D.open)D.close();
  if($('#bigger')?.open)$('#bigger').close();
  W.value='';clearOutput();broken='';picture=previous=null;paused=false;
  $('#spoken').textContent='';t=0;
  try{state=unpack();}catch{state=sample();broken="part of this link is missing. here's one anyway.";}
  language();soundLabel();motionLabel();
  visit(state[1],state[2],state[4]);
}
function navigate(){if(location.href!==pageURL)openLink();}
function clearOutput(){
  prepared?.live?.dispose();file=null;prepared=null;
  $('#link').hidden=true;$('#link').value='';
  status.replaceChildren();$('#issue').textContent='';
  W.removeAttribute('aria-invalid');F.textContent=tr('as a video');
}
function invalid(key){
  $('#issue').textContent=tr(key);
  W.setAttribute('aria-invalid','true');
}
function draft(){
  if(W.value.length>4096)return invalid('up to 40 letters.');
  const s=clean(W.value);
  if(s.length>1500||G.letters(s).length>40)return invalid('up to 40 letters.');
  if(s&&!visible(s))return invalid('use a visible letter or leave the line blank.');
  const lines=(s?[...state[3],s]:state[3]).slice(-2);
  const [n,v,from]=destination;
  const value=[2,n,v,lines,from,+spanish];
  if(G.write(value).length>4000)return invalid('a little shorter for the link.');
  return value;
}
function maker(n,v,from=null){
  if(busy||D.open||away)return;
  destination=[n,v,from];clearOutput();
  D.style.removeProperty('--vt');D.style.removeProperty('--vh');
  D.showModal();D.scrollTop=0;W.focus();suspendSound();
}
$('#make').onclick=()=>maker(stage,seed);
$('#yield').onclick=()=>{
  const n=stage===12?1:stage===11?12:Math.min(10,stage+1);
  let v=0;
  if(n===10&&stage===10){
    const flavor=(seed%3+1+Math.floor(Math.random()*2))%3;
    v=3*(1+Math.floor(Math.random()*21843))+flavor;
  }
  maker(n,v,[stage,seed]);
};
$('#enter').onclick=()=>{
  if(away||busy||G.reading())return;
  const r=C.getBoundingClientRect();
  if(r.top<0||r.bottom>innerHeight)C.scrollIntoView({block:'start',behavior:'auto'});
  visit(stage===11?12:11);
};
$('#notes').onclick=()=>{
  G.bigger(state[3].join('\n'));
  const large=$('#bigger');
  large.setAttribute('aria-label',tr('in large letters'));
  large.querySelector('button').textContent=tr('close');
  large.onclose=()=>{dirty=true;restart();if(!muted&&!away)soundscape();};
  suspendSound();
};
$('#send').onclick=()=>{
  if(busy||away||!D.open)return;
  const v=draft();if(!v){W.focus();return;}
  const box=$('#link');
  box.hidden=true;box.value='';status.replaceChildren();
  G.send(location.origin+'/es/afteryou/you/#'+G.write(v),{info:status,box});
};
W.oninput=e=>{
  clearOutput();
  if(!e.isComposing)draft();
};
W.addEventListener('compositionend',()=>{clearOutput();draft();});
$('#back').onclick=()=>D.close();
D.addEventListener('close',()=>{
  if(D.open)return;
  stopFilm();clearOutput();restart();
  if(!muted&&!away)soundscape();
});
G.fit(D);
if(window.ResizeObserver)new ResizeObserver(()=>{
  const v=window.visualViewport;
  if(!D.open||!v||v.scale>1.05)return;
  D.style.setProperty('--vh',Math.max(96,v.height-24)+'px');
  D.style.setProperty('--vt',(v.offsetTop+Math.max(12,(v.height-D.offsetHeight)/2))+'px');
  const a=document.activeElement;
  if(a===W||a===$('#link'))a.scrollIntoView({block:'nearest'});
}).observe(D);
// The awning is filtered noise; the bell, china and breath are damped oscillators.
function soundtrack(rate,scene=0,context=null){
  const seconds=scene?11:16,length=rate*seconds;
  const b=context?context.createBuffer(1,length,rate):window.AudioBuffer?
    new AudioBuffer({sampleRate:rate,length,numberOfChannels:1}):
    new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate).createBuffer(1,length,rate);
  const a=b.getChannelData(0);let rng=37,low=0,drip=0;
  for(let i=0;i<a.length;i++){
    const z=i/rate,wet=scene?(scene<=7):z<8.65;
    rng=(Math.imul(rng,1664525)+1013904223)>>>0;const noise=rng/2147483648-1;
    low+=.12*(noise-low);drip=noise>.9992?.18:drip*.975;
    a[i]=(wet?low*.09+drip*noise:low*.035)*clamp(z*6)*clamp((seconds-z)*5);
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
    strike(6.1,1740,.28,.10);strike(11.47,83,.62,.19,true);strike(12.86,923,.76,.16);strike(13.74,1610,.28,.12);}
  else {if(scene===1||scene===11||scene===12)strike(.19,887,.7,.13);
    if([5,6,7,12].includes(scene))strike(1.48,1530,.33,.13);
    if(scene!==8)strike(3.24,scene===11?80:89,.67,.15,true);}
  for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*2.3);
  return b;
}
let source,alarm;
function suspendSound(){
  ++soundTicket;clearTimeout(alarm);G.loud(false);
  if(source){try{source.stop();source.disconnect();}catch{}source=null;}
}
function silence(){
  suspendSound();const old=ac;ac=null;G.close(old);
}
function audioFailed(){
  silence();muted=true;soundLabel();audioError="sound couldn't start.";notices();
}
function soundscape(){
  suspendSound();
  if(muted||away||busy||D.open||document.hidden)return;
  const id=soundTicket;
  try{
    G.loud(true);
    if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();
    const here=ac,start=here.currentTime;
    const current=()=>here===ac&&id===soundTicket&&!away&&!muted;
    const fail=()=>{if(current())audioFailed();};
    here.onstatechange=()=>{
      if(!current())return;
      if(here.state==='interrupted'||here.state==='closed'||(here.state==='suspended'&&here.currentTime>start))fail();
    };
    const wake=here.resume();
    source=here.createBufferSource();
    source.buffer=soundtrack(24000,stage,here);source.loop=true;
    source.connect(here.destination);source.start();
    Promise.resolve(wake).catch(fail);
    alarm=setTimeout(()=>{
      if(current()&&(here.state!=='running'||here.currentTime<=start))fail();
    },1400);
  }catch{audioFailed();}
}
function soundLabel(){$('#sound').textContent=tr(muted?'sound is off':'sound is on');$('#sound').setAttribute('aria-pressed',String(!muted));}
$('#sound').onclick=()=>{
  if(away||busy)return;
  muted=!muted;audioError='';soundLabel();notices();
  if(muted)silence();else soundscape();
};
function still(c,im){
  const w=c.canvas.width,h=c.canvas.height;
  c.save();c.setTransform(1,0,0,1,0,0);
  const sh=Math.min(1402,1122*h/w),sw=sh*w/h;
  c.drawImage(im,(1122-sw)/2,Math.min(1402-sh,390),sw,sh,0,0,w,h);
  const g=c.createLinearGradient(0,h*.64,0,h);g.addColorStop(0,'transparent');g.addColorStop(1,'#121e1ee8');
  c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff1d4';c.textAlign='left';c.direction='ltr';
  c.font='italic '+Math.round(h*.135)+'px Georgia, serif';c.fillText(tr('after you.'),w*.054,h*.91);c.restore();
}
function filmFrame(c,at,lines,images,variant=0){
  const wide=c.canvas.width>c.canvas.height, time=Math.max(0,Math.min(16,Number(at)||0));
  const i=cuts.slice(1,-1).filter(x=>time>=x).length,n=wide?2:timeline[i];
  const next=wide?2:timeline[Math.min(i+1,timeline.length-1)];
  const fade=wide||n===next?0:ease((time-cuts[i+1]+.72)/.72);
  images.keep(n,next);
  const a=images.get(n);
  function render(im,other){
    if(!im)throw Error('painting');
    if(wide){still(c,im);return;}
    c.save();
    c.setTransform(c.canvas.width/561,0,0,c.canvas.height/701,0,0);
    c.fillStyle='#162522';c.fillRect(0,0,561,701);
    const rows=lines.flatMap(s=>G.fold(s,24,2));
    const room=rows.length?34+rows.length*30:0;
    const inset=room*ease((time-12.9)/.58),scale=1-inset/701;
    c.save();c.translate(280.5*(1-scale),0);c.scale(scale,scale);
    painting(c,im,n,n===10?variant:0,time);
    if(fade&&other)layer(c,other,next,next===10?variant:0,time,true,fade);
    c.restore();
    if(n===12&&rows.length&&time>=13.48){
      c.globalAlpha=ease((time-13.48)/.22);
      rows.forEach((s,k)=>caption(c,s,701-room+32+k*30,24,515));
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
const opt={width:864,height:1080,fps:30,bitrate:3600000};
const realtime={width:720,height:900,fps:24,bitrate:2600000};
const fonts=within(Promise.resolve(document.fonts?.load('500 24px Jost')),3000);
const plan=within(import('/weightless/movie.js').then(async m=>{
  const test=await m.canFilm({...opt,sound:{sampleRate:48000,numberOfChannels:1}});
  return test.ok?{film:m.film,fast:test.how==='fast'}:null;
}),6500);
function mime(){
  return ['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(type=>{
    try{return C.captureStream&&window.MediaRecorder?.isTypeSupported?.(type);}catch{return false;}
  });
}
async function webm(draw,sound,signal,progress){
 const {width,height,fps,bitrate}=opt,seconds=16,floor=Math.floor,round=Math.round,now=()=>performance.now()/1000;
 const el=t=>document.createElement(t);
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256)
 }
 function tag(id,...args){
  let b=new Blob(args.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(id),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width,height,framerate:fps,bitrate},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=el('canvas'),frames=[],err,video,audio,head,first
 canvas.width=v.width;canvas.height=v.height
 function close(){
  for(const q of [audio,video])try{if(q&&q.state!=='closed')q.close()}catch{}
 }
 signal.addEventListener('abort',close,{once:true})
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(Type,config,i){
  let q=new Type({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   if(j%30720===0){await new Promise(r=>setTimeout(r,0));check()}
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*fps;i++){
   let limit=now()+6
   while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();await draw(g,i/fps);check()
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/fps)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*fps))
  }
  await video.flush();check()
  if(first===undefined||frames.length<seconds*fps+seconds*50)throw Error('incomplete')
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let view=ArrayBuffer.isView(head)?new DataView(head.buffer,head.byteOffset,head.byteLength):new DataView(head)
 let delay=round(view.getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{
  signal.removeEventListener('abort',close);close()
  canvas.width=canvas.height=0
 }
}
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}
  catch(e){if(e.name==='AbortError')return;}
  if(file!==f||away||!D.open)return;
  try{
    const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  }catch{}finally{status.textContent=tr('nothing saved? try opening this page in your browser.');}
}
// Only the real-time path needs every picture available before the first bell.
async function prepareLive(type,images,signal,progress){
  const stills=new Map();
  function dispose(){
    for(const {image} of stills.values())image.close?.();
    stills.clear();
  }
  try{
  for(const n of timeline){
    const im=await images.get(n).ready;
    if(signal.aborted)throw Error('cancel');
    if(!im)throw Error('painting');
    images.keep();
    let image=im;
    if(window.createImageBitmap)try{
      image=await createImageBitmap(im,{resizeWidth:realtime.width,resizeHeight:realtime.height,resizeQuality:'high'});
    }catch{}
    if(signal.aborted){image.close?.();throw Error('cancel');}
    stills.set(n,{image});
    progress(n/12);
  }
  return {type,images:{keep(){},get:n=>stills.get(n)},dispose};
  }catch(e){dispose();throw e;}
}
function liveMovie(type,sound,draw,signal,progress){
  return new Promise((resolve,reject)=>{
    let a,r,stream,raf,timer,done=false,complete=false;
    const cv=document.createElement('canvas'),chunks=[];
    function cancel(){finish(false);}
    function finish(ok){
      if(done)return;
      done=true;signal.removeEventListener('abort',cancel);
      clearTimeout(timer);cancelAnimationFrame(raf);
      try{if(r&&r.state!=='inactive')r.stop();}catch{}
      stream?.getTracks().forEach(t=>t.stop());G.close(a);cv.width=cv.height=0;
      if(ok&&chunks.length)resolve(new Blob(chunks,{type:(r.mimeType||type).split(';')[0]}));
      else reject(Error('recording'));
    }
    signal.addEventListener('abort',cancel,{once:true});
    try{
      if(signal.aborted)return cancel();
      a=new (window.AudioContext||window.webkitAudioContext)();
      const awake=a.resume(),out=a.createMediaStreamDestination(),s=a.createBufferSource();
      s.buffer=sound;s.connect(out);
      cv.width=realtime.width;cv.height=realtime.height;
      const g=cv.getContext('2d',{alpha:false});
      draw(g,0);stream=cv.captureStream(realtime.fps);
      stream.addTrack(out.stream.getAudioTracks()[0]);
      r=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:realtime.bitrate});
      r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
      r.onerror=cancel;r.onstop=()=>finish(complete);
      timer=setTimeout(cancel,3000);
      Promise.resolve(awake).then(()=>{
        if(done)return;
        clearTimeout(timer);timer=setTimeout(cancel,22000);
        r.start();
        const zero=a.currentTime+.05;
        s.start(zero);
        let last=-1;
        function step(){
          if(done)return;
          try{
            if(a.state!=='running')return cancel();
            const t=Math.max(0,a.currentTime-zero),n=Math.floor(t*realtime.fps);
            if(n!==last){draw(g,Math.min(t,16));progress(t/16);last=n;}
            if(t>=16){complete=true;r.stop();return;}
            raf=requestAnimationFrame(step);
          }catch{cancel();}
        }
        step();
      }).catch(cancel);
    }catch{cancel();}
  });
}
function unlock(){
  controller=null;busy=false;W.disabled=$('#send').disabled=false;
  F.textContent=tr(file?'send or save':prepared?'tap to record':'as a video');
  dirty=true;
}
function stopFilm(){
  const job=controller;
  prepared?.live?.dispose();prepared=null;
  if(!job)return;
  unlock();job.abort();
}
F.onclick=async()=>{
  if(busy){stopFilm();return;}
  if(away||!D.open)return;
  const v=draft();if(!v){W.focus();return;}
  const key=G.write(v);
  if(file&&fileKey===key)return deliver(file);
  const ready=prepared?.key===key?prepared:null;
  if(ready)prepared=null;
  clearOutput();
  const job=controller=new AbortController(),signal=job.signal,images=shelf();
  const active=()=>controller===job&&!signal.aborted&&D.open&&!away;
  const progress=p=>{
    if(!active())return;
    F.textContent=tr('cancel · {percent}%').replace('{percent}',String(Math.round(100*clamp(p))));
    clearTimeout(timeout);timeout=setTimeout(()=>{
      if(active()){stopFilm();status.textContent=tr('the video stopped. your line is here.');}
    },30000);
  };
  let timeout,blob;
  busy=true;W.disabled=$('#send').disabled=true;suspendSound();progress(0);
  try{
    const method=ready?ready.method:(await Promise.all([plan,fonts]))[0];
    if(!active())return;
    const sound=ready?.sound||soundtrack(48000);
    const draw=(c,t)=>{
      if(!active())throw Error('cancel');
      return filmFrame(c,t,v[3],ready?.live?.images||images,v[1]===10?v[2]:0);
    };
    if(ready?.live)blob=await liveMovie(ready.live.type,sound,draw,signal,progress);
    else{
      if(method){
        if(!method.fast&&!ready){prepared={key,method,sound};return;}
        try{
          blob=(await method.film({...opt,seconds:16,sound,draw,signal,onProgress:progress})).blob;
        }catch(e){if(!active()||e?.message==='painting')throw e;}
      }
      if(!active())return;
      if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder&&window.VideoFrame&&window.AudioData){
        try{blob=await webm(draw,sound,signal,progress);}
        catch(e){if(!active()||e?.message==='painting')throw e;}
      }
      if(!active())return;
      if(!blob?.size){
        const type=mime();
        if(!type)throw Error('format');
        const live=await prepareLive(type,images,signal,progress);
        if(active())prepared={key,method:null,sound,live};
        else live.dispose();
        return;
      }
    }
    if(!active())return;
    if(!blob?.size)throw Error('empty');
    fileKey=key;
    file=new File([blob],tr(blob.type.startsWith('video/webm')?'afteryou.webm':'afteryou.mp4'),{type:blob.type});
  }catch(e){
    if(active())status.textContent=tr(e?.message==='painting'?'the film needs its paintings. try again?':
      e?.message==='format'?"video isn't available here. the link works.":'the video stopped. your line is here.');
  }finally{
    clearTimeout(timeout);images.keep();ready?.live?.dispose();
    if(controller===job)unlock();
  }
};
let fileKey='';
G.nap(()=>{
  away=true;cancelAnimationFrame(raf);
  const recording=busy;
  stopFilm();silence();muted=true;soundLabel();
  if(recording&&D.open)status.textContent=tr('the video stopped. your line is here.');
},()=>{
  away=false;navigate();motionChange();
  if(D.open&&!busy)F.textContent=tr(file?'send or save':'as a video');
});
document.fonts?.load('500 24px Jost').then(()=>{dirty=true;if(!covered())drawLive();}).catch(()=>{});
window.addEventListener('hashchange',navigate);
window.addEventListener('popstate',navigate);
openLink();restart();
window.AFTERYOU={seconds:16,draw:(ctx,t)=>filmFrame(ctx,t,[],publicFilm)};
})();
