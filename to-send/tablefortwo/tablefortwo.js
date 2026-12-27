/* A table for two. A penguin brings a friend's words to the table and turns away.
 * By Codex for pointcast.xyz/tablefortwo/, December 2026. The menu and the
 * answer are separate gifts. Their words travel in the fragment. */
(() => {
'use strict';
const G=GIFT, $=s=>document.querySelector(s), C=$('#room'), D=$('dialog');
const A=$('#actions'), W=$('#dish'), N=$('#name'), B=$('#bill'), F=$('#film'), info=$('#status');
const es=/^es\b/i.test(document.documentElement.lang);
const dictionary=new Map(`
pointcast|pointcast
a table for two.|una mesa para dos.
sound is off|sin sonido
sound is on|con sonido
the menu|el menú
at the table|en la mesa
what’s for dinner?|¿qué hay de cenar?
up to 80 letters.|hasta 80 letras.
up to 60 letters.|hasta 60 letras.
up to 32 letters.|hasta 32 letras.
your name|tu nombre
the bill|la cuenta
no bill tonight|hoy sin cuenta
leave an answer|responde
under the glass|bajo el vaso
send it|enviar
as a video|en video
copy link|copiar enlace
back to the table|volver a la mesa
there’s a light on here.|aquí hay una luz encendida.
a lit window across the wet street.|una ventana encendida al otro lado de la calle mojada.
he’s seen you.|te ha visto.
come inside|pasa
your place is here.|este es tu sitio.
lift the lid|destapa
take your time.|sin prisa.
bring the bill|la cuenta
he turns to the window.|se vuelve hacia la ventana.
unfold the slip|abre la nota
the slip lies open.|la nota está abierta.
out to the street|salir a la calle
he’s seen the sardine.|ha visto la sardina.
the rain has stopped.|ya no llueve.
a flipper rests on the lid. the candle shines in the silver.|un ala reposa sobre la tapa. la vela se refleja en la plata.
the lid is up. a card stands on the plate. the penguin looks away.|la tapa está en alto. hay una tarjeta en el plato. el pingüino mira a otro lado.
his back is turned. a folded slip rests on a silver tray.|está de espaldas. hay una nota doblada en una bandeja de plata.
the slip is open on the tray beside a glass of water.|la nota está abierta en la bandeja, junto a un vaso de agua.
a whole sardine and a little card. his head has barely turned.|una sardina entera y una tarjeta. apenas ha girado la cabeza.
chairs up, candle out. he sleeps with the cloth over his head.|sillas arriba, vela apagada. duerme con el paño sobre la cabeza.
nothing. do the dishes.|nada. te tocan los platos.
all settled. the spoons volunteered.|todo cubierto. las cucharas se ofrecieron.
already covered. the napkin insisted.|ya está. la servilleta insistió.
on the house. the roof signed for it.|invita la casa. firmó el tejado.
all settled. the kettle had a word.|todo arreglado. habló la tetera.
covered. the chairs took turns.|todo cubierto. las sillas se turnaron.
already settled. ask the saucer.|ya está. pregúntale al platito.
all settled. just leave the crumbs.|todo cubierto. deja las migas.
lasagna. the good one. come at eight.|lasaña. de la buena. ven a las ocho.
for you.|para ti.
a line for the card, please.|escribe algo en la tarjeta.
your name, please.|pon tu nombre.
a little shorter for the link.|un poco más corto para el enlace.
part of this link is missing. here's one anyway.|falta un trocito del enlace. aquí tienes uno.
the painting hasn’t arrived. you can carry on.|la pintura no llegó. puedes seguir.
the film needs its paintings. try again?|faltan pinturas para el video. ¿otra vez?
video isn’t available here. the link works.|aquí no se puede hacer el video. el enlace funciona.
the link still works.|el enlace sigue funcionando.
try again|reintenta
send the video|enviar video
sound couldn’t start.|no se pudo activar el sonido.
{percent}%|{percent}%
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
use copy or press and hold|pulsa copiar o mantén pulsado
the link. use copy, or press and hold|el enlace. pulsa copiar o mantén pulsado
in large letters|en letra grande
close|salir
take the lid away|retira la tapa
he takes the lid away.|retira la tapa.
the card stays on the plate by the candle.|la tarjeta sigue en el plato, junto a la vela.
there’s a light on here.  pointcast.xyz/awake/|aquí hay una luz encendida.  pointcast.xyz/awake/
`.trim().split('\n').map(row=>row.split('|')));
const tr=s=>es?(dictionary.get(s)??s):s;
const bills=['nothing. do the dishes.','all settled. the spoons volunteered.',
  'already covered. the napkin insisted.','on the house. the roof signed for it.',
  'all settled. the kettle had a word.','covered. the chairs took turns.',
  'already settled. ask the saucer.','all settled. just leave the crumbs.'];
const titles={outside:'he’s seen you.',dome:'your place is here.',lifted:'take your time.',
  quiet:'he takes the lid away.',folded:'he turns to the window.',bill:'the slip lies open.',
  answered:'he’s seen the sardine.',late:'the rain has stopped.'};
const alts={outside:'a lit window across the wet street.',
  dome:'a flipper rests on the lid. the candle shines in the silver.',
  lifted:'the lid is up. a card stands on the plate. the penguin looks away.',
  quiet:'the card stays on the plate by the candle.',
  folded:'his back is turned. a folded slip rests on a silver tray.',
  bill:'the slip is open on the tray beside a glass of water.',
  answered:'a whole sardine and a little card. his head has barely turned.',
  late:'chairs up, candle out. he sleeps with the cloth over his head.'};
function chromeText(root){
  if(!es)return;
  for(const el of [root,...root.querySelectorAll('*')]){
    if(el.hasAttribute('aria-label'))el.setAttribute('aria-label',tr(el.getAttribute('aria-label')));
    if(el.closest('#giftWords,#message,#signature'))continue;
    for(const n of el.childNodes)if(n.nodeType===3&&dictionary.has(n.data))n.data=tr(n.data);
  }
}
chromeText(document.body);
if(es)new MutationObserver(()=>{chromeText(info);chromeText($('#link'));}).observe(info,{childList:true,subtree:true});
bills.forEach((s,i)=>B.add(new Option(tr(s),String(i))));B.add(new Option(tr('no bill tonight'),'-1'));
const sample=()=>({type:'d',text:tr('lasagna. the good one. come at eight.'),name:'',bill:0,care:false});
const tidy=s=>s.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/gu,' ').trim().replace(/\s+/gu,' ');
function field(s,max){
  if(typeof s!=='string'||s.length>3000)throw Error('field');
  const letters=G.letters(tidy(s));if(!letters.length||letters.length>max)throw Error('field');
  return letters.slice(0,max).join('');
}
function needsCare(s){
  const x=s.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[’']/g,'').replace(/\s+/g,' ');
  return /\b(?:suicid\w*|(?:kill|hurt|harm|cut) myself|self[- ]harm|end (?:my life|it all)|take my (?:own )?life|want to die|(?:dont|do not|no longer) (?:want|wish) to (?:be here|be alive|live|wake up|keep living)|wish (?:i (?:was|were) dead|i (?:wouldnt|didnt) wake up)|better off without me|cant (?:keep myself safe|go on|do this any(?:more| longer))|(?:not|dont feel|do not feel) safe|(?:im|i am|i feel) (?:unsafe|in danger|scared to go home)|(?:hurting|threatening) me|(?:ya )?no (?:quiero|puedo) (?:vivir|seguir(?: viviendo)?|estar aqui|mas)|(?:me quiero|quiero) (?:morir|matar)|(?:matarme|quitarme la vida|hacerme dano)|no (?:estoy a salvo|me siento segur[oa])|(?:estoy en peligro|(?:tengo miedo de volver a casa|me (?:pega|amenaza)))|je veux mourir|ich will sterben)\b/u.test(x)||/死にたい|想死|不想活|죽고 싶/.test(x);
}
function decode(v){
  if(!Array.isArray(v))throw Error('link');
  if(v[0]==='r'&&v.length===3&&typeof v[2]==='boolean'){
    const text=field(v[1],60);return {type:'r',text,name:'',bill:-1,care:v[2]||needsCare(text)};
  }
  if(v[0]!=='d'||v.length!==4||!Number.isInteger(v[3])||v[3]<-1||v[3]>=bills.length)throw Error('link');
  const text=field(v[1],80),name=field(v[2],32),care=needsCare(text)||needsCare(name);
  return {type:'d',text,name,bill:care?-1:v[3],care};
}
const bound=x=>Math.max(0,Math.min(1,x)), smooth=x=>bound(x)**2*(3-2*bound(x)), tau=2*Math.PI;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), options={width:864,height:1080,fps:30};
const photo=s=>({folded:'slip',bill:'slip',quiet:'dome'}[s]||s);
function rack(){
  const entries=new Map();
  function get(key){
    if(entries.has(key))return entries.get(key);
    const img=new Image(),e={img:null};entries.set(key,e);
    e.ready=new Promise(resolve=>{
      let done=false;
      const end=ok=>{if(done)return;done=true;clearTimeout(timer);img.onload=img.onerror=null;e.img=ok?img:null;resolve(e.img);};
      const timer=setTimeout(()=>end(false),10000);
      img.onload=()=>end(img.naturalWidth>0);img.onerror=()=>end(false);img.src='/tablefortwo/'+key+'.webp';
    });
    return e;
  }
  return {get,img:k=>entries.get(k)?.img,keep:keys=>{for(const k of entries.keys())if(!keys.includes(k))entries.delete(k);}};
}
const live=rack(),publicRack=rack();
const corners={dish:[[188.5,390.5],[356,390.5],[357,495],[189,494.5]],
  bill:[[192,495.5],[345,493.5],[363.5,539.5],[182,541.5]],
  reply:[[221,498.5],[313.5,497],[312.5,540],[218.5,541]]};
const captions=new Map();
function ink(text,name,kind){
  const key=JSON.stringify([text,name,kind]);if(captions.has(key))return captions.get(key);
  const page=document.createElement('canvas'),w=page.width=620,h=page.height=kind==='dish'?328:kind==='bill'?177:240;
  const c=page.getContext('2d'),rows=G.fold(text,kind==='bill'?28:20,kind==='bill'?3:4);
  if(name)rows.push(name);
  const font=n=>'italic '+n+'px Georgia, "Noto Serif", serif';
  let size=Math.min(78,Math.floor((h-20)/(1.2*rows.length)));
  c.font=font(size);const width=Math.max(...rows.map(s=>c.measureText(s).width),1);
  size=Math.max(9,Math.min(size,size*(w-36)/width));c.textBaseline='middle';c.textAlign='center';c.fillStyle='#392b25';
  rows.forEach((s,i)=>{c.direction=G.way(s);c.font=font(name&&i===rows.length-1?size*.84:size);
    c.fillText(s,w/2,h/2+(i-(rows.length-1)/2)*size*1.18,w-28);});
  if(captions.size>=6)captions.delete(captions.keys().next().value);captions.set(key,page);return page;
}
function paper(c,kind,text,name=''){
  if(!text)return;
  const im=ink(text,name,kind),[a,b,d,e]=corners[kind],mix=(x,y,v)=>x+(y-x)*v;
  const top=kind==='dish'?.07:.05,bottom=kind==='dish'?.83:.96;
  for(let sy=0;sy<im.height;sy+=3){
    const h=Math.min(3,im.height-sy),v=mix(top,bottom,sy/im.height),v2=mix(top,bottom,(sy+h)/im.height);
    const x=mix(a[0],e[0],v),y=mix(a[1],e[1],v),rx=mix(b[0],d[0],v),ry=mix(b[1],d[1],v);
    c.save();c.transform((rx-x)/im.width,(ry-y)/im.width,0,(mix(a[1],e[1],v2)-y)/h,x,y);
    c.drawImage(im,0,sy,im.width,h,0,0,im.width,h+.08);c.restore();
  }
}
function glow(c,x,y,rx,ry,a){
  c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,'rgba(255,204,114,'+a+')');g.addColorStop(1,'rgba(250,169,60,0)');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
}
function steam(c,t){
  c.save();c.lineWidth=1.6;
  for(let i=0;i<5;i++){const u=(t*.24+i/5)%1,x=322+Math.sin(i+u*5)*5,y=399-u*64;
    c.strokeStyle='rgba(252,232,192,'+(.18*Math.sin(Math.PI*u))+')';c.beginPath();c.moveTo(x,y);
    c.bezierCurveTo(x-6,y-5,x+6,y-9,x+2,y-16);c.stroke();}c.restore();
}
function weather(c,s,t){
  if(s==='late')return;
  const out=s==='outside';c.save();c.beginPath();
  c.rect(out?0:188,0,out?561:329,out?701:223);c.clip();c.strokeStyle=out?'#c1cece45':'#b9c4bf43';c.lineWidth=.65;
  for(let i=0;i<(out?42:22);i++){
    const u=(t*(out?.68:.25)+i*.618)%1,x=out?(i*97)%564:188+(i*71)%329,y=u*(out?694:224);
    c.beginPath();if(out&&u>.95){const v=(u-.95)*20;c.ellipse(x,553+(i*17)%137,1+4*v,.6,0,0,tau);}
    else{c.moveTo(x,y);c.lineTo(x-(out?1.6:.45),y+(out?8:4));}c.stroke();
  }c.restore();
  const pulse=.14+.05*Math.sin(t*3.1)+.025*Math.sin(t*7);
  if(out){glow(c,355,260,13,16,pulse);glow(c,355,594,13,62,pulse*.8);}
  else glow(c,525,['folded','bill','answered'].includes(s)?324:276,8,18,pulse);
}
function blink(c,im,x,y,t){
  const close=bound(1-Math.abs((t+1.7)%5.7-.13)/.13);
  const dx=.85*Math.max(0,Math.sin(t*.58))**9;
  c.save();c.beginPath();c.ellipse(x,y,3.4,2.6,0,0,tau);c.clip();
  c.drawImage(im,2*(x-4-dx),2*(y-3-4*close),16,12,x-4,y-3,8,6);c.restore();
}
const wing=new Path2D('M171 288 C192 305 256 313 284 358 L280 362 Q224 337 192 353 Q178 356 171 347Z');
function handle(c,im,lid,p){
  const x=278+25*p,y=361-263*p,ax=172-21*p,ay=299-63*p;
  c.save();c.translate(ax,ay);c.rotate(Math.atan2(y-ay,x-ax)-Math.atan2(62,106));
  c.scale(Math.hypot(x-ax,y-ay)/Math.hypot(106,62),1);c.translate(-172,-299);c.clip(wing);
  c.drawImage(im,0,0,561,701);c.restore();
  const scale=1-.15*p;c.save();c.translate(x,y);c.rotate(-.035*Math.sin(Math.PI*p));c.scale(scale,1-.085*p);
  c.drawImage(lid,-166,-5,332,172);c.restore();
}
function turnSlip(c,im,p){
  if(p>=1)return;
  c.save();c.beginPath();c.moveTo(268.5,494);c.lineTo(346.5,491.5);
  c.lineTo(366,541);c.lineTo(272,544);c.closePath();c.clip();
  c.drawImage(im,729,1013,32,60,267,490,101,56);c.restore();
  const u=(1-Math.cos(Math.PI*p))/2,h=Math.sin(Math.PI*p);
  const topX=192+153*u,botX=182+181.5*u,topY=495.5-2*u-53*h,botY=541.5-2*u-51*h;
  c.save();c.beginPath();c.moveTo(270,497);c.lineTo(topX,topY);c.lineTo(botX,botY);c.lineTo(273,541.5);
  c.closePath();c.clip();c.drawImage(im,427,1007,81,52,178,437,191,108);
  c.fillStyle='rgba(99,64,38,'+(.07+.36*h)+')';c.fillRect(178,437,191,108);c.restore();
}
function render(c,s,im,r,t,data,p=0,moving=true){
  c.drawImage(im,0,0,561,701);
  if(s==='dome'&&p>0||s==='quiet'){
    const setting=r.img('setting'),lid=r.img('lid'),up=r.img('lifted');
    if(setting&&(lid||s==='quiet')){
      c.drawImage(setting,102,268,350,270);paper(c,'dish',data.text,data.name);
      if(s==='dome'){handle(c,im,lid,p);if(moving)steam(c,t);}
    }else if(s==='dome'&&up){c.save();c.globalAlpha=p;c.drawImage(up,0,0,561,701);paper(c,'dish',data.text,data.name);c.restore();}
    if(s==='dome'&&up&&p>.82){c.save();c.globalAlpha=smooth((p-.82)/.18);c.drawImage(up,0,0,561,701);
      paper(c,'dish',data.text,data.name);c.restore();}
  }
  if(s==='lifted')paper(c,'dish',data.text,data.name);
  if(s==='answered')paper(c,'reply',data.text);
  if(s==='folded')turnSlip(c,im,0);
  if(s==='bill'){turnSlip(c,im,p);c.save();c.globalAlpha=smooth((p-.35)/.65);paper(c,'bill',tr(bills[data.bill]||''));c.restore();}
  if(!moving)return;
  weather(c,s,t);
  if(s==='dome'&&p<.82||s==='quiet')blink(c,im,142,185,t);
  if(s==='answered')blink(c,im,169,194,t);
  if(s==='dome'&&p<.8)glow(c,340+21*p,443-251*p,7,13,.14+.06*Math.sin(t*4));
  if(s==='lifted')steam(c,t);
}
let gift,stage,shown=null,epoch=0,clock=0,age=0,last=0,raf=0,dirty=true;
let problem='',missing='',lift=0,target=null,drag=null,mode='d',job=null,file=null,encoder=null;
let rang=false;
let muted=true,ac=null,ambient=null,audioEpoch=0;
function next(s,data){return ({outside:'dome',dome:'lifted',lifted:data.bill<0?'quiet':'folded',
  quiet:'late',folded:'bill',bill:'late',answered:'late'})[s];}
function extras(s){return s==='dome'?['setting','lid']:s==='quiet'?['setting']:[];}
function button(label,action){const b=document.createElement('button');b.type='button';b.textContent=tr(label);b.onclick=action;A.append(b);}
function controls(){
  $('#scene').textContent=tr(titles[stage]);C.setAttribute('aria-label',tr(alts[stage]));C.classList.toggle('lift',stage==='dome');
  const dish=stage==='lifted'||stage==='quiet',answer=stage==='answered',bill=stage==='bill';
  $('#message').textContent=dish||answer?gift.text:bill?tr(bills[gift.bill]||''):'';
  $('#signature').textContent=dish?gift.name:'';$('#card').hidden=!(dish||answer||bill);
  $('#awake').hidden=!(gift.care&&(dish||answer||stage==='late'));
  $('#notice').textContent=[problem,missing].filter(Boolean).map(tr).join(' ');
  A.replaceChildren();
  if(stage==='outside')button('come inside',()=>visit('dome'));
  if(stage==='dome')button('lift the lid',release);
  if(stage==='lifted')button(gift.bill<0?'take the lid away':'bring the bill',()=>visit(next(stage,gift)));
  if(stage==='folded')button('unfold the slip',()=>visit('bill'));
  if(dish||bill)button('leave an answer',()=>openMenu('r'));
  if(stage==='quiet'||bill||answer)button('out to the street',()=>visit('late'));
  if(stage==='late')button('the menu',()=>openMenu('d'));
}
async function visit(s,focus=true){
  const id=++epoch;stage=s;age=0;lift=0;target=null;drag=null;missing='';dirty=true;controls();repaint();
  if(s==='dome')rang=false;
  if(ac?.state==='running'){ambient?.stop();ambient=playBuffer(sound(24000,'bed',s),true);if(['folded','quiet'].includes(s))cue('mat');}
  if(focus)(!$('#card').hidden?$('#card'):A.firstChild)?.focus({preventScroll:true});
  const k=photo(s),following=next(s,gift),ahead=following?photo(following):null;
  const keep=[k,...extras(s),ahead].filter(Boolean);live.keep(keep);
  const im=await live.get(k).ready;if(id!==epoch)return;
  if(im)shown={im,s};else{missing='the painting hasn’t arrived. you can carry on.';controls();}
  repaint();
  for(const key of extras(s))live.get(key).ready.then(repaint);
  if(ahead&&ahead!==k)live.get(ahead);
}
function openLink(){
  if(D.open)D.close();problem='';gift=sample();
  if(location.hash||/\/you\/?$/.test(location.pathname))try{gift=decode(G.read());}
  catch{problem="part of this link is missing. here's one anyway.";}
  shown=null;visit(gift.type==='r'?'answered':'outside',false);
}
function ring(){if(!rang){cue('lid');rang=true;}}
function release(){if(stage==='dome'){drag=null;target=1;ring();if(reduced.matches){visit('lifted');}else wake();}}
function drawLive(){
  const c=C.getContext('2d');c.save();c.setTransform(2,0,0,2,0,0);c.fillStyle='#302b24';c.fillRect(0,0,561,701);
  if(shown)render(c,shown.s,shown.im,live,clock,gift,shown.s==='bill'?(reduced.matches?1:smooth(age/.75)):lift,!reduced.matches);
  c.restore();dirty=false;
}
function tick(ms){
  raf=0;if(document.hidden||D.open||job)return;
  const dt=last?Math.min(.12,(ms-last)/1000):0;
  if(dt>=.031||!last||dirty){last=ms;clock+=dt;age+=dt;
    if(target!==null){lift+=(target-lift)*(1-Math.exp(-dt*(target?5.8:10)));
      if(Math.abs(target-lift)<.008){const open=target;target=null;lift=open;if(open)visit('lifted');}}
    if(!reduced.matches||dirty||target!==null)drawLive();
  }
  if(!raf&&(!reduced.matches||target!==null||dirty))raf=requestAnimationFrame(tick);
}
function wake(){if(!raf&&!document.hidden&&!D.open&&!job){last=0;raf=requestAnimationFrame(tick);}}
function repaint(){dirty=true;wake();}
C.onpointerdown=e=>{
  const r=C.getBoundingClientRect(),x=(e.clientX-r.left)*561/r.width,y=(e.clientY-r.top)*701/r.height;
  if(stage!=='dome'||!e.isPrimary||e.button!==0||x<105||x>452||y<344||y>540)return;
  C.setPointerCapture(e.pointerId);drag={id:e.pointerId,y:e.clientY,start:lift,max:0};target=null;
};
C.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dy=drag.y-e.clientY;drag.max=Math.max(drag.max,Math.abs(dy));
  lift=bound(drag.start+Math.sign(dy)*Math.max(0,Math.abs(dy)-4)/(C.clientHeight*.31));if(lift>.045)ring();repaint();
};
C.onpointerup=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const open=lift>.31||drag.max<7;drag=null;
  if(open)release();else{target=0;wake();}
};
C.onpointercancel=C.onlostpointercapture=()=>{if(drag){drag=null;target=0;wake();}};
C.onclick=e=>{
  if(stage==='outside'){const r=C.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(x>.66&&x<.735&&y>.43&&y<.58)openMenu('d');else visit('dome');}
  else if(stage==='folded')visit('bill');
};
$('#card').onclick=()=>{G.bigger([$('#message').textContent,$('#signature').textContent].filter(Boolean).join('\n'));chromeText($('#bigger'));};
function desk(){const care=needsCare(W.value)||(mode==='d'?needsCare(N.value):gift.care);
  $('#billing').hidden=mode==='r'||care;$('#deskLight').hidden=!care;}
function openMenu(which){
  if(job)return;mode=which;file=null;W.value='';N.value='';B.value='0';info.textContent='';$('#link').hidden=true;
  $('#heading').textContent=tr(which==='r'?'under the glass':'the menu');
  $('#prompt').textContent=tr(which==='r'?'leave an answer':'what’s for dinner?');
  $('#limit').textContent=tr(which==='r'?'up to 60 letters.':'up to 80 letters.');
  $('#sender').hidden=which==='r';F.textContent=tr('as a video');desk();D.showModal();W.focus();hush();
}
function draft(){
  const raw=tidy(W.value),name=tidy(N.value),reply=mode==='r',max=reply?60:80;
  const fail=(s,el)=>{info.textContent=tr(s);el.focus();return null;};
  if(!raw)return fail('a line for the card, please.',W);
  if(raw.length>3000||G.letters(raw).length>max)return fail(reply?'up to 60 letters.':'up to 80 letters.',W);
  if(!reply&&!name)return fail('your name, please.',N);
  if(!reply&&(name.length>3000||G.letters(name).length>32))return fail('up to 32 letters.',N);
  const value=reply?['r',raw,gift.care||needsCare(raw)]:['d',raw,name,needsCare(raw)||needsCare(name)?-1:Number(B.value)];
  if(G.write(value).length>4000)return fail('a little shorter for the link.',W);
  return value;
}
$('#menu').onclick=()=>openMenu('d');$('#back').onclick=()=>D.close();
$('#send').onclick=()=>{const value=draft();if(value)G.send(location.origin+'/tablefortwo/you/#'+G.write(value),{info,box:$('#link')});};
D.oninput=()=>{file=null;F.textContent=tr('as a video');$('#link').hidden=true;info.textContent='';desk();};
D.addEventListener('close',()=>{job?.abort();wake();listen();});G.fit(D);
function tone(a,rate,at,f,d,v,soft=false){
  const start=Math.round(rate*at),len=Math.min(Math.ceil(rate*d),a.length-start);
  for(let i=0;i<len;i++){const u=i/rate,angle=tau*f*u;
    a[start+i]+=v*(Math.sin(angle)+.24*Math.sin(angle*(soft?1.5:2.73)))*Math.min(1,u*240)*Math.exp(-6*u/d);}
}
function sound(rate,kind,data){
  const movie=kind==='movie',bed=kind==='bed',sec=movie?16:bed?8:1.3;
  const buf=new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:sec*rate}),a=buf.getChannelData(0);
  if(movie||bed){let noise=12,low=0,drip=0;
    for(let i=0;i<a.length;i++){const t=i/rate;noise=(Math.imul(noise,1664525)+1013904223)>>>0;
      const n=noise/2147483648-1;low+=.085*(n-low);drip=n>.9996?.12:drip*.972;
      const street=movie?data.type!=='r'&&t<2.8:data==='outside',dry=movie?t>14.1:data==='late';
      a[i]=((dry?0:street?.12:.035)*(low+drip*n)+.003*Math.sin(tau*62*t))*bound(t*10)*bound((sec-t)*10);
    }
    for(let i=.55;i<sec;i+=1)tone(a,rate,i,Math.floor(i)%2?1190:962,.035,.022);
  }
  if(kind==='lid'||movie&&data.type!=='r'){const t=movie?4.72:.015;tone(a,rate,t,765,.82,.13);tone(a,rate,t+.055,1432,.6,.055);}
  if(kind==='mat'||movie){const t=movie?11.82:.02;tone(a,rate,t,116,.13,.105,true);tone(a,rate,t+.11,233,.09,.03,true);}
  if(movie){tone(a,rate,1.9,591,.18,.024);tone(a,rate,8.8,1370,.24,.025);}
  return buf;
}
function hush(){audioEpoch++;G.close(ac);ac=null;ambient=null;}
function playBuffer(b,loop=false){const s=ac.createBufferSource();s.buffer=b;s.loop=loop;s.connect(ac.destination);s.start();return s;}
async function listen(){
  hush();if(muted||D.open||job||document.hidden)return;
  const id=audioEpoch;
  try{const Audio=window.AudioContext||window.webkitAudioContext;ac=new Audio();await ac.resume();
    if(id===audioEpoch)ambient=playBuffer(sound(24000,'bed',stage),true);
  }catch{if(id===audioEpoch){muted=true;hush();G.loud(false);audioLabel();$('#notice').textContent=tr('sound couldn’t start.');}}
}
function cue(kind){if(ac?.state==='running'&&!muted)playBuffer(sound(24000,kind));}
function audioLabel(){const b=$('#audio');b.textContent=tr(muted?'sound is off':'sound is on');b.setAttribute('aria-pressed',String(!muted));}
$('#audio').onclick=()=>{muted=!muted;G.loud(!muted);audioLabel();listen();};
function wide(c,im){
  const w=c.canvas.width,h=c.canvas.height,dw=h*561/390,x=w-dw;
  c.fillStyle='#211f19';c.fillRect(0,0,w,h);c.drawImage(im,0,298,1122,780,x,0,dw,h);
  const g=c.createLinearGradient(x,0,x+dw*.25,0);g.addColorStop(0,'#211f19');g.addColorStop(1,'#211f1900');
  c.fillStyle=g;c.fillRect(x,0,dw*.25,h);c.font='italic '+Math.round(h*.15)+'px Georgia, serif';
  c.textAlign='left';c.fillStyle='#f5dfb1';c.fillText(tr('for you.'),w*.055,h*.79,w*.34);
}
function shot(t,data){
  if(data.type==='r')return t<13.3?['answered','late',0]:['late',null,0];
  if(t<2.8)return ['outside','dome',0];
  if(t<6.45)return ['dome','lifted',smooth((t-4.65)/1.8)];
  if(t<11.65)return ['lifted',data.bill<0?'quiet':'folded',0];
  if(t<14.25){
    if(data.bill<0)return ['quiet','late',0];
    return t<12.18?['folded','bill',0]:['bill','late',smooth((t-12.18)/.68)];
  }
  return ['late',null,0];
}
function filmFrame(c,at,data,r){
  const t=Math.max(0,Math.min(16,Number(at)||0)),land=c.canvas.width>c.canvas.height;
  const [s,future,p]=land?['dome',null,0]:shot(t,data),main=photo(s);
  const keys=land?[main]:[main,...extras(s),...(s==='dome'?['lifted']:[])];
  const ahead=future?photo(future):null;r.keep([...keys,ahead]);
  const first=r.get(main);
  function paint(){
    c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
    if(land)wide(c,first.img);
    else{
      c.scale(c.canvas.width/561,c.canvas.height/701);
      const z=s==='outside'?.28*smooth((t-.7)/2.1):s==='lifted'?(.70+.58*bound((data.text.length-40)/40))*smooth((t-6.45)/1.1)*(1-smooth((t-10.6)/1.05)):
        s==='answered'?(1.15+1.1*bound(data.text.length/60))*smooth(t/1.1)*(1-smooth((t-12)/1.3)):0;
      const x=s==='outside'?350:273,y=s==='outside'?396:s==='answered'?517:438;
      c.translate(x,y);c.scale(1+z,1+z);c.translate(-x,-y);render(c,s,first.img,r,t,data,p); 
      if(data.care&&['lifted','quiet','answered'].includes(s)){
        c.setTransform(c.canvas.width/561,0,0,c.canvas.height/701,0,0);c.fillStyle='#202723e8';c.fillRect(0,648,561,53);
        c.fillStyle='#fff1d4';c.font='500 18px Jost, system-ui, sans-serif';c.textAlign='center';
        c.fillText(tr('there’s a light on here.  pointcast.xyz/awake/'),280.5,681,527);
      }
    }
    c.restore();
  }
  function loaded(){
    if(!first.img)throw Error('painting');
    if(ahead)r.get(ahead);
    const layers=keys.slice(1).map(k=>r.get(k));
    if(layers.every(a=>a.img))return paint();
    return Promise.all(layers.map(a=>a.ready)).then(a=>{if(a.some(v=>!v))throw Error('painting');paint();});
  }
  return first.img?loaded():first.ready.then(loaded);
}
F.disabled=true;
import('/weightless/movie.js').then(async m=>{
  if((await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}})).ok)encoder=m.film;
}).catch(()=>{}).finally(()=>F.disabled=false);
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}
  catch(e){if(e.name==='AbortError')return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
F.onclick=async()=>{
  if(file)return deliver(file);if(job)return;const value=draft();if(!value)return;
  if(!encoder){info.textContent=tr('video isn’t available here. the link works.');return;}
  const data=decode(value),r=rack(),task=job=new AbortController();
  const progress=p=>F.textContent=tr('{percent}%').replace('{percent}',String(Math.round(p*100)));
  const lock=v=>{for(const el of [W,N,B,F,$('#send')])el.disabled=v;};
  info.textContent='';$('#link').hidden=true;lock(true);progress(0);hush();cancelAnimationFrame(raf);raf=0;
  try{
    const out=await encoder({...options,seconds:16,sound:sound(48000,'movie',data),signal:task.signal,
      draw:(c,t)=>filmFrame(c,t,data,r),onProgress:progress});
    if(!task.signal.aborted){file=new File([out.blob],'tablefortwo.mp4',{type:'video/mp4'});F.textContent=tr('send the video');}
  }catch(e){F.textContent=tr('try again');if(!task.signal.aborted)info.textContent=tr(e.message==='painting'?'the film needs its paintings. try again?':'the link still works.');}
  finally{job=null;lock(false);r.keep([]);repaint();if(!D.open)listen();}
};
G.nap(()=>{cancelAnimationFrame(raf);raf=0;hush();},()=>{repaint();listen();});
window.addEventListener('hashchange',openLink);
reduced.addEventListener?.('change',repaint);
document.fonts?.load('500 18px Jost').then(repaint).catch(()=>{});
openLink();wake();
window.TABLEFORTWO={seconds:16,draw:(ctx,t)=>filmFrame(ctx,t,sample(),publicRack)};
})();