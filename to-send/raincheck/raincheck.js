/* A rain check. A heron tears one ticket for two people. Both links carry the
 * same paper edge. The mirror lives on this device. By Codex, December 2026,
 * for pointcast.xyz/raincheck/. */
(()=>{
'use strict';
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),nav=$('nav'),status=$('#status');
const spanish=/^es\b/i.test(document.documentElement.lang),words=new Map(`
pointcast|pointcast
a rain check.|mejor otro día.
sound is off|sin sonido
sound is on|con sonido
make a ticket|haz un boleto
a heron under a striped awning in the rain.|una garza bajo un toldo de rayas en la lluvia.
a note|nota
the ticket|el boleto
there’s a light on here.|aquí hay una luz encendida.
in the mirror|en el espejo
from|de
for|para
good for|vale por
up to 40 letters|hasta 40 letras
a note, if you like|una nota, si quieres
cap off, please.|sin gorra, por favor.
tear it by hand|rasga el papel
in your own words|con tus palabras
send it|enviar
as a video|en video
copy link|copiar enlace
just the link and the half on this device.|solo el enlace y la mitad que guardas aquí.
go back|volver
good for: {plan}|vale por: {plan}
doesn't run out.|sin caducidad.
another time. whenever.|otro día. sin prisa.
dinner.|una cena.
from {from} to {to}|de {from} para {to}
tear the ticket|rasga el papel
pull the two ends apart.|tira de los dos extremos.
half a ticket through the door.|medio boleto bajo la puerta.
a ticket lifted from the mirror.|una mitad levantada del espejo.
a torn ticket in the frame of a mirror.|medio boleto en el marco de un espejo.
two halves with one small round clip mark.|dos mitades con la misma marca de la pinza.
a heron holds his cap against his chest.|una garza sostiene la gorra contra el pecho.
i sent it|lo mandé
it’s for me|es para mí
i’m {name}|soy {name}
just looking|solo miro
keep this half|guárdala
a word back|responder
of course. go to bed.|claro. a descansar.
good, i'm already in my pajamas.|qué bien. ya me puse el pijama.
keep your half. i'm keeping mine.|guarda tu mitad. yo, la mía.
i'm a bit sad about it, and that's fine.|sí me da un poco de pena. no pasa nada.
your half is in the mirror.|tu mitad está en el espejo.
tonight?|¿hoy?
yes, tonight.|sí, hoy.
back in the mirror|al espejo
put it in the mirror.|al espejo.
send their half|manda su mitad
send this note|manda la nota
send the clip|manda el sí
the two halves fit.|las mitades encajan.
open my half|ver mi mitad
this device can’t keep the half. keep the link.|este dispositivo no guarda la mitad. conserva el enlace.
both names and the plan, please.|pon los dos nombres y el plan.
up to 32 letters per name.|hasta 32 letras por nombre.
up to 100 letters for the note.|hasta 100 letras para la nota.
up to 80 letters for the answer.|hasta 80 letras para responder.
choose a line or write your own.|elige una frase o escribe la tuya.
a little shorter for the link.|un poco más corto para el enlace.
part of this link is missing. here's one anyway.|falta un trocito del enlace. aquí tienes uno.
sound couldn’t start.|no se pudo activar el sonido.
the link works here. video needs another browser.|el enlace funciona aquí. el video necesita otro navegador.
the film couldn’t finish. the link works.|el video no salió. el enlace funciona.
the film needs its paintings.|faltan las pinturas para el video.
send the video|enviar video
{percent}%|{percent}%
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
use copy or press and hold|pulsa copiar o mantén pulsado
the link. use copy, or press and hold|el enlace. pulsa copiar o mantén pulsado
in large letters|en letra grande
close|salir
Jo|Jo
Sam|Sam
`.trim().split('\n').map(row=>row.split('|')));
const T=(s,vars={})=>(spanish?(words.get(s)??s):s).replace(/\{(\w+)\}/g,(all,k)=>vars[k]??all);
function localize(root){
  if(!spanish)return;
  for(const e of [root,...root.querySelectorAll('*')]){
    if(e.hasAttribute('aria-label'))e.setAttribute('aria-label',T(e.getAttribute('aria-label')));
    if(e.closest('#giftWords'))continue;
    for(const n of e.childNodes)if(n.nodeType===3&&words.has(n.data))n.data=T(n.data);
  }
}
localize(document.body);
if(spanish)new MutationObserver(()=>{localize(status);localize($('#link'));}).observe(status,{childList:true,subtree:true});
const presets=["of course. go to bed.","good, i'm already in my pajamas.","keep your half. i'm keeping mine.","i'm a bit sad about it, and that's fine."];
const gentle='another time. whenever.',forever="doesn't run out.",prefix='raincheck:1:';
const clean=s=>s.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/gu,' ').trim().replace(/\s+/gu,' ');
function field(s,n,optional=false){
  if(typeof s!=='string'||s.length>3072)throw Error('field');
  const a=G.letters(clean(s));if(a.length>n||(!optional&&!a.length))throw Error('field');
  return a.slice(0,n).join('');
}
const token=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),n=>n.toString(16).padStart(8,'0')).join('');
const isID=s=>typeof s==='string'&&/^[0-9a-f]{24}$/.test(s);
const message=(b,type,side,q='',answer='')=>[...b,type,side,q,answer];
function parse(v){
  if(!Array.isArray(v)||v.length!==11)throw Error('shape');
  let [version,id,from,to,plan,note,soft,type,side,q,answer]=v;
  if(version!==1||!isID(id)||![0,1].includes(soft)||![0,1].includes(side))throw Error('ticket');
  const base=[1,id,field(from,32),field(to,32),field(plan,40),field(note,100,true),soft];
  if(!['gift','reply','ask','yes','later','keep'].includes(type))throw Error('kind');
  if(type==='gift'&&side!==0||type==='reply'&&side!==1)throw Error('side');
  if(['ask','yes','later'].includes(type)?!isID(q):q!=='')throw Error('offer');
  if(type==='reply'){if(!Number.isInteger(answer)||answer<1||answer>5)answer=field(answer,80);}
  else if(answer!=='')throw Error('answer');
  return message(base,type,side,q,answer);
}
const decodeAnswer=a=>typeof a==='number'?T(a===5?gentle:presets[a-1]):a;
function care(...lines){
  const s=lines.join(' ').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/\bi[’']ll\b/g,'i will').replace(/[’']/g,'');
  if(/\b(suicid\w*|kill myself|hurt myself|end my life|end it all|cant go on|cant keep (?:myself )?safe|in danger|end everything|not going to be here anymore|not safe|unsafe|dont feel safe|dont want to wake up|cancel all my plans|dont want to go on|dont (?:want|wanna) (?:to )?(?:live|be here)|cancel(?:ing|ling)? everything|me quiero morir|quiero morir|quitarme la vida|hacerme dano|no quiero (?:vivir|seguir|estar aqui)|no (?:me siento|estoy) a salvo|no puedo mas|ya no quiero estar|estoy en peligro|cancel(?:o|ar|ando) todo)\b/.test(s))return 2;
  return /\b(ill|sick\w*|unwell|flu|chemo|in (?:the )?er|a&e|migraine|covid|hospital(?:s|es|ized|ised|ization|izados?|izadas?|izacion)?|hospice|emergency|cancer|surgery|accident\w*|death|died|dying|bereav\w*|funeral|grie[ fv]\w*|passed away|lost (?:my|our) (?:mum|mom|dad|mother|father|wife|husband|child|baby|sister|brother|friend|dog|cat|grand\w+|partner)|depress\w*|panic|illness|miscarriage|fever|chemotherapy|enferm\w*|urgencias|fallec\w*|murio|muerte|muerto|muerta|duelo|fiebre|gripe|migrana|depres\w*|cirugia|quimio\w*|aborto|perdi a|se nos fue|estoy mal)\b/.test(s)?1:0;
}
const soft=b=>Boolean(b[6]||care(b[4],b[5])),line=b=>soft(b)?T(gentle):T('good for: {plan}',{plan:b[4]});
const sample=()=>[1,'73656174736f66747261696e','Jo','Sam',T('dinner.'),'',0];
const url=p=>location.origin+'/raincheck/you/#'+G.write(p);
const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>clamp(n)**2*(3-2*clamp(n));
function prng(n){return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296;};}
function seed(id){let n=7;for(const ch of id)n=Math.imul(n,31)+ch.charCodeAt(0)|0;return n;}
const cache=new Map();
function picture(name){
  if(!cache.has(name)){
    const im=new Image(),entry={image:null};cache.set(name,entry);
    entry.ready=new Promise(resolve=>{
      const finish=ok=>{clearTimeout(timer);im.onload=im.onerror=null;if(ok)entry.image=im;resolve(entry.image);};
      const timer=setTimeout(()=>finish(false),8000);
      im.onload=()=>finish(true);im.onerror=()=>finish(false);im.src='/raincheck/'+name+'.webp';
    });
  }return cache.get(name);
}
const image=k=>cache.get(k)?.image;
const bird=b=>soft(b)?'capoff':'usher';
function layers(scene,b){
  if(['street','tear','torn','join','clip'].includes(scene))return ['theater',bird(b)];
  if(scene==='door')return ['hall','theater',bird(b)];
  return ['hall'];
}
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
const ticketStock=new Map();
function stock(b){
  const key=JSON.stringify(b);if(ticketStock.has(key))return ticketStock.get(key);
  const rand=prng(seed(b[1])),bits=Array.from(b[1],d=>parseInt(d,16).toString(2).padStart(4,'0')).join('');
  let drift=0;const edge=Array.from(bits,(bit,i)=>{
    drift=.86*drift+3*(rand()-.5);
    return [Math.round(2*drift)+(bit==='1'?.65:-.65),-55+110*i/95];
  });
  const sheet=canvas(804,330),k=sheet.getContext('2d');k.scale(3,3);k.translate(134,55);
  k.fillStyle='#f2dba7';k.fillRect(-134,-55,268,110);
  for(let i=0;i<2000;i++){k.fillStyle=i%3?'#72472b18':'#fff5ce80';k.fillRect(rand()*268-134,rand()*110-55,.25+rand()*.65,.45);}
  k.strokeStyle='#814b3a';k.lineWidth=.65;k.strokeRect(-124,-46,248,92);k.strokeRect(-122,-44,244,88);
  const rows=G.fold(soft(b)?T(gentle):b[4],12,3);
  for(const side of [0,1]){
    const x=side?65:-65;k.textAlign='center';k.fillStyle='#754036';k.font='600 7.5px Jost, system-ui, sans-serif';
    k.direction='ltr';k.fillText(soft(b)?'✦':T('good for'),x,-29);
    k.font='italic '+(rows.length>2?13:16)+'px Georgia, serif';
    for(let i=0;i<rows.length;i++){k.direction=G.way(rows[i]);k.fillText(rows[i],x,-3+14*(i-(rows.length-1)/2),105);}
    k.direction='ltr';k.font='500 6.7px Jost, system-ui, sans-serif';if(!soft(b))k.fillText(T(forever),x,21,103);
    k.font='italic 9px Georgia, serif';k.direction=G.way(b[2+side]);k.fillText(b[2+side],x,36,97);
  }
  k.globalCompositeOperation='destination-out';
  for(let x=-132;x<135;x+=9)for(const y of [-55,55]){k.beginPath();k.arc(x,y,2.1,0,7);k.fill();}
  for(let y=-53;y<55;y+=9)for(const x of [-134,134]){k.beginPath();k.arc(x,y,2.1,0,7);k.fill();}
  const halves=[0,1].map(side=>{
    const half=canvas(804,330),h=half.getContext('2d');h.scale(3,3);h.translate(134,55);
    h.beginPath();h.moveTo(side?135:-135,-55);for(const [x,y] of edge)h.lineTo(x,y);
    h.lineTo(side?135:-135,55);h.closePath();h.clip();h.drawImage(sheet,-134,-55,268,110);
    h.strokeStyle=side?'#fff0ce':'#a87e57';h.lineWidth=.8;
    h.beginPath();edge.forEach(([x,y],i)=>i?h.lineTo(x,y):h.moveTo(x,y));h.stroke();
    return half;
  });
  const result={sheet,halves};if(ticketStock.size>=5)ticketStock.delete(ticketStock.keys().next().value);
  ticketStock.set(key,result);return result;
}
function ticket(c,b,x,y,z,angle,p,side=-1,clipped=false){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(z,z);const a=stock(b);
  if(side>=0){c.translate(side?-65:65,0);c.drawImage(a.halves[side],-134,-55,268,110);}
  else if(p<=0){
    c.save();
    if(clipped){c.beginPath();c.rect(-135,-56,270,112);c.moveTo(-2.5,-30);c.arc(-7,-30,4.5,0,Math.PI*2);c.clip('evenodd');}
    c.drawImage(a.sheet,-134,-55,268,110);c.restore();
  }
  else for(let j=0;j<2;j++){
    const sign=j?1:-1,im=a.halves[j];
    // Below the rip, both pieces are still one sheet. Above it they peel apart.
    for(let row=0;row<330;row+=3){
      const u=clamp((p-row/330)*1.65),dx=sign*(14*u+8*p**6);
      c.drawImage(im,0,row,804,3,-134+dx,-55+row/3+sign*u*2,268,1.04);
    }
  }
  if(clipped){c.beginPath();c.arc(-7,-30,4.7,.25,2.8);c.strokeStyle='#fff0cb';c.lineWidth=.8;c.stroke();}
  c.restore();
}
function makeRain(n){
  const random=prng(n),drops=[],trails=[],strokes=[];let tick=0,carry=0;
  function spawn(any){drops.push({x:random()*384,y:any?random()*512:-3,r:1.1+random()**2*3.2,v:0});}
  for(let i=0;i<96;i++)spawn(true);
  function advance(){
    const dt=1/24;tick++;carry+=dt*23;
    while(carry>=1){if(drops.length<155)spawn(random()<.87);carry--;}
    for(let i=drops.length-1;i>=0;i--){
      const a=drops[i];if(a.r>3.28)a.v=Math.min(182,a.v+(a.r-2.4)*dt*61);
      if(a.v>0){const y=a.y;a.y+=a.v*dt;a.x+=Math.sin(a.y*.075+i)*dt*3;
        if(a.v>18&&tick%2===0)trails.push({x:a.x,y,end:a.y,r:a.r*.40,life:1});}
      if(a.y>520){drops.splice(i,1);continue;}
      if(tick%3)continue;
      for(let j=0;j<i;j++){
        const b=drops[j];if(Math.abs(a.y-b.y)>a.r+b.r||Math.hypot(a.x-b.x,a.y-b.y)>a.r+b.r)continue;
        b.x=(a.x*a.r+b.x*b.r)/(a.r+b.r);b.r=Math.min(6.8,Math.hypot(a.r,b.r));b.v=Math.max(a.v,b.v);
        drops.splice(i,1);break;
      }
    }
    for(let i=trails.length-1;i>=0;i--)if((trails[i].life-=dt*.9)<=0)trails.splice(i,1);
    for(let i=strokes.length-1;i>=0;i--)if((strokes[i].life-=dt*.14)<=0)strokes.splice(i,1);
  }
  function wipe(x,y,px=x,py=y){
    strokes.push({x,y,px,py,life:1});if(strokes.length>240)strokes.shift();
    const dx=x-px,dy=y-py,d=dx*dx+dy*dy;
    for(let i=drops.length-1;i>=0;i--){const a=drops[i],u=d?clamp(((a.x-px)*dx+(a.y-py)*dy)/d):0;
      if(Math.hypot(a.x-px-u*dx,a.y-py-u*dy)<13) drops.splice(i,1);}
  }
  return {advance,wipe,drops,trails,strokes,get tick(){return tick;}};
}
const pane=canvas(384,512),sharp=canvas(768,1024);
function glass(c,r){
  const g=pane.getContext('2d');g.clearRect(0,0,384,512);
  if('filter' in g)g.filter='blur(2.1px)';
  g.globalAlpha=.68;g.drawImage(sharp,-2,-2,388,516);g.globalAlpha=1;if('filter' in g)g.filter='none';
  g.fillStyle='#b8cece10';g.fillRect(0,0,384,512);
  g.lineCap='round';g.globalCompositeOperation='destination-out';g.lineWidth=23;
  for(const s of r.strokes){g.strokeStyle='rgba(0,0,0,'+clamp(s.life*2)+')';g.beginPath();g.moveTo(s.px,s.py);g.lineTo(s.x+.01,s.y);g.stroke();}
  g.globalCompositeOperation='source-over';
  for(const a of r.trails){g.strokeStyle='rgba(210,226,224,'+(.16*a.life)+')';g.lineWidth=a.r;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x,a.end);g.stroke();}
  for(const a of r.drops){const h=a.r*(1+Math.min(.5,a.v/210));g.fillStyle='#302d353d';
    g.beginPath();g.ellipse(a.x,a.y,a.r*.8,h,0,0,7);g.fill();
    g.strokeStyle='#fff4cec9';g.lineWidth=.65;g.beginPath();g.ellipse(a.x-.15,a.y+.20,a.r*.69,h*.74,0,.35,1.95);g.stroke();
    g.fillStyle='#e4eced96';g.fillRect(a.x-a.r*.37,a.y-h*.51,.85,1);}
  c.drawImage(pane,0,0,384,512);
}
function background(c,name){
  const im=image(name);if(im)c.drawImage(im,0,0,384,512);
  else{c.fillStyle=name==='hall'?'#5f4c40':'#444c52';c.fillRect(0,0,384,512);}
}
function scene(ctx,b,s,t,p,side,r,wet){
  const c=sharp.getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,384,512);
  const street=['street','tear','torn','join','clip'].includes(s)||s==='door'&&t<.75;
  background(c,street?'theater':'hall');
  if(street){
    const im=image(bird(b));if(im)c.drawImage(im,134,208,131,175);
    if(s==='door'){ticket(c,b,173,333,.28,-.06,0,side);}
    else if(s==='street'||s==='tear'||s==='torn') {
      const zoom=ease(t/.85);ticket(c,b,188,291+116*zoom,.32+.88*zoom,-.025,p);
    }else{
      const u=s==='clip'?1:ease(t/1.25);ticket(c,b,192,379,1.18,-.018,1-u,-1,u===1&&t>1.48);
      if(s==='join'&&t>1.18&&t<1.9){const press=Math.sin(Math.PI*clamp((t-1.18)/.72));c.save();c.translate(185,298+44*press);c.rotate(.07);
        c.fillStyle='#5e655f';c.fillRect(-4,-32,8,35);c.fillStyle='#a8a28b';c.fillRect(-7,-3,14,5);c.restore();}
    }
  }else if(s==='door'){
    const u=ease((t-.75)/1.4);c.save();c.beginPath();c.rect(0,303-220*u,384,210+220*u);c.clip();
    ticket(c,b,36+157*u,308+47*u,.32+1.20*u,-.16+.13*u,0,side);c.restore();
  }else{
    const u=s==='held'?ease(t/.72):0;
    ticket(c,b,171+25*u,266+54*u,.57+1.08*u,-.12+.105*u,0,side);
  }
  const scale=Math.max(ctx.canvas.width/384,ctx.canvas.height/512);
  ctx.save();ctx.setTransform(scale,0,0,scale,(ctx.canvas.width-384*scale)/2,(ctx.canvas.height-512*scale)/2);ctx.drawImage(sharp,0,0,384,512);
  if(wet)glass(ctx,r);ctx.restore();
}
const mem=new Map(),unsaved=new Set();let storageOK=true;
function read(key){
  if(unsaved.has(key))return mem.get(key);
  try{const s=localStorage.getItem(prefix+key);if(s!==null)return JSON.parse(s);}catch{}
  return mem.get(key)??null;
}
function write(key,val){
  mem.set(key,val);try{localStorage.setItem(prefix+key,JSON.stringify(val));unsaved.delete(key);}catch{unsaved.add(key);storageOK=false;}
}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
let b=sample(),packet,my=null,mode='sample',stage='street',age=2,tear=0,run=0,drag=null,reply='',warning='';
let drawing=makeRain(Math.random()*2**32),remain=0,raf=0,last=0,asleep=false,job=null,file=null,filmFn=null;
let form='',out=null,selection=null,draftID='',draftText='',muted=true,ac=null,ambient=null;
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),get=k=>read(b[1]+'/'+k),put=(k,v)=>write(b[1]+'/'+k,v);
function owner(){
  const stored=get('base');if(!same(stored,b))return null;
  const s=get('side');return s===0||s===1?s:null;
}
function remember(side){
  const held=owner();if(held!==null&&held!==side)return false;
  if(get('base')&&!same(get('base'),b)){warning="part of this link is missing. here's one anyway.";return false;}
  put('base',b);put('side',side);my=side;return true;
}
function books(){
  const keys=new Set(mem.keys());
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k?.startsWith(prefix))keys.add(k.slice(prefix.length));}}catch{}
  const div=$('#collection div');div.replaceChildren();
  for(const key of keys){if(!/^[0-9a-f]{24}\/base$/.test(key))continue;
    try{const held=read(key.replace(/base$/,'side')),p=parse(message(read(key),'keep',held));
      button(div,T('from {from} to {to}',{from:p[2],to:p[3]})+' · '+p[4],()=>location.assign(url(p)),true);
    }catch{}
  }
  $('#collection').hidden=!div.childElementCount;
}
function button(parent,s,fn,literal=false){
  const el=document.createElement('button');el.type='button';el.textContent=literal?s:T(s);el.onclick=fn;parent.append(el);return el;
}
function showStage(s,start=0){
  stage=s;age=start;drag=null;run=0;
  const need=layers(s,b);Promise.all(need.map(k=>picture(k).ready)).then(()=>{if(stage===s){if(s==='street'||s==='tear')picture('hall');if(!D.open&&!job&&!asleep)paint();}});
  ambientForScene();ui();wake();
}
function mirror(){
  mode='mirror';showStage(get('clip')?'clip':'mirror',2);
}
function receive(){
  my=owner();reply=get('reply')||'';const [,id,from,to,plan,note,mild,type,side,q,a]=packet;
  if(my===null){mode='visitor';showStage(type==='yes'?'clip':type==='gift'?'door':type==='ask'?'held':'mirror',type==='gift'||type==='ask'?0:2);return;}
  if(get('clip')){mirror();return;}
  if(type==='yes'&&(side===my||get('offer')===q||get('offer')===null)){
    put('proof',packet);put('clip',true);mode='mirror';showStage('join');return;
  }
  if(side===my){mirror();return;}
  if(type==='gift'&&!reply&&!get('filed')){mode='received';showStage('door');return;}
  if(type==='reply'){if(!reply){put('reply',a);reply=a;}mirror();return;}
  if(type==='ask'&&get('closed')!==q){mode='invite';showStage('held');return;}
  if(type==='later'&&get('offer')===q){put('offer','');put('filed',true);}
  mirror();
}
function claim(side){
  if(remember(side))receive();else start();
}
function ui(){
  const held=nav.contains(document.activeElement);nav.replaceChildren();
  const action=(s,fn)=>button(nav,s,fn);
  $('#kept').hidden=my===null;
  $('#names').textContent=T('from {from} to {to}',{from:b[2],to:b[3]});
  $('#print').textContent=line(b);$('#note').hidden=!b[5];$('#note p').textContent=b[5];
  $('#awake').hidden=care(b[4],b[5],typeof reply==='string'?reply:'',typeof packet?.[10]==='string'?packet[10]:'')!==2;
  $('#notice').textContent=warning?T(warning):storageOK?'':T('this device can’t keep the half. keep the link.');
  let caption='';
  if(mode==='sample'||mode==='draft'){
    if(stage==='torn'){action(mode==='sample'?'make a ticket':'send their half',()=>maker(mode==='draft'));}
    else{caption='pull the two ends apart.';action('tear the ticket',finishTear);}
  }else if(mode==='visitor'){
    caption=packet[7]==='ask'?'tonight?':packet[7]==='gift'?'half a ticket through the door.':packet[7]==='yes'?'the two halves fit.':'';
    for(const side of [1-packet[8],packet[8]]){
      const who=b[2]===b[3]?T(side?'it’s for me':'i sent it'):T('i’m {name}',{name:b[2+side]});
      button(nav,who,()=>claim(side),true);
    }
    action('just looking',()=>{mode='look';ui();});
  }else if(mode==='look')action('open my half',receive);
  else if(mode==='received'){
    caption='half a ticket through the door.';action('a word back',respond);
    action('keep this half',()=>{put('filed',true);mirror();});
  }else if(mode==='holding'){
    caption='tonight?';action('send it',()=>{share(message(b,'ask',my,get('offer')||token()));$('#send').click();});
    action('back in the mirror',mirror);
  }else if(mode==='invite'){
    caption='tonight?';action('yes, tonight.',()=>decide('yes'));action('back in the mirror',()=>decide('later'));
  }else{
    caption=stage==='join'||stage==='clip'?'the two halves fit.':'your half is in the mirror.';
    if(get('clip'))action('send the clip',()=>share(get('proof')||packet));
    else{
      action('tonight?',()=>{mode='holding';showStage('held');});
      const receipt=get('receipt');
      if(receipt)action('send this note',()=>share(receipt));
      else if(my===0)action('send their half',()=>share(message(b,'gift',0)));
      else if(!reply)action('a word back',respond);
    }
  }
  $('#say').textContent=mode==='mirror'&&reply&&!get('clip')?decodeAnswer(reply):T(caption);
  if((mode==='visitor'||mode==='look')&&packet[7]==='reply')$('#say').textContent=decodeAnswer(packet[10]);
  const alt=stage==='door'?'half a ticket through the door.':stage==='mirror'?'a torn ticket in the frame of a mirror.':stage==='held'?'a ticket lifted from the mirror.':
    stage==='clip'||stage==='join'?'two halves with one small round clip mark.':soft(b)?'a heron holds his cap against his chest.':'a heron under a striped awning in the rain.';
  C.setAttribute('aria-label',T(alt));books();
  if(held)nav.firstChild?.focus({preventScroll:true});
}
function decide(kind){
  const q=packet[9];const msg=message(b,kind,my,q);put('receipt',msg);put('closed',q);put('offer','');
  if(kind==='yes'){put('proof',msg);put('clip',true);mode='mirror';showStage('join');}
  else{put('filed',true);mirror();}
  history.replaceState(null,'',url(msg));packet=msg;
}
function start(){
  if(D.open)D.close();b=sample();packet=null;my=null;reply='';warning='';tear=0;
  drawing=makeRain(Math.random()*2**32);$('#note').open=false;
  if(location.hash||/\/you\/?$/.test(location.pathname)){
    try{packet=parse(G.read());b=packet.slice(0,7);if(get('base')&&!same(b,get('base')))throw Error('ticket');receive();return;}
    catch{b=sample();packet=null;warning="part of this link is missing. here's one anyway.";}
  }
  mode='sample';showStage('street',2);
}
$('#print').onclick=()=>{G.bigger([line(b),soft(b)?'':T(forever),b[5],$('#names').textContent].filter(Boolean).join('\n'));localize($('#bigger'));};
function finishTear(){if(run||stage==='torn')return;stage='tear';drag=null;run=.001;effect('tear');wake();}
function point(e){const r=C.getBoundingClientRect();return {x:(e.clientX-r.left)*384/r.width,y:(e.clientY-r.top)*512/r.height};}
C.onpointerdown=e=>{
  if(e.button||drag)return;const p=point(e),pull=['street','tear'].includes(stage)&&p.y>335&&!run;
  drag={id:e.pointerId,p,last:p,pull};C.setPointerCapture(e.pointerId);
  if(!pull)drawing.wipe(p.x,p.y);wake();
};
C.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;const p=point(e);
  if(drag.pull){
    const d=Math.abs(p.x-drag.p.x)+.38*Math.abs(p.y-drag.p.y);
    tear=.13*clamp(d/45)**2;if(d>46)finishTear();
  }else drawing.wipe(p.x,p.y,drag.last.x,drag.last.y);
  if(drag)drag.last=p;wake();
};
function release(e){if(drag?.id===e.pointerId){if(drag.pull&&!run)tear=0;drag=null;wake();}}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=release;
const wet=()=>!['join','clip'].includes(stage);
function paint(){
  const side=stage==='held'&&mode!=='holding'&&packet?.[7]==='ask'?packet[8]:my??(packet?.[7]==='keep'?packet[8]:1);
  scene(C.getContext('2d'),b,stage,reduce.matches&&['door','held'].includes(stage)?3:age,tear,side,drawing,wet());
}
function tick(ms){
  raf=0;if(D.open||asleep||job||document.hidden)return;
  const dt=last?Math.min(.12,(ms-last)/1000):0;
  if(dt<1/30&&last){raf=requestAnimationFrame(tick);return;}last=ms;age+=dt;
  if(!reduce.matches&&wet()){remain+=dt;while(remain>=1/24){drawing.advance();remain-=1/24;}}
  if(run){run+=dt;tear=.13+.87*ease(run/(reduce.matches?.07:.36));if(tear>=1){showStage('torn',2);return;}}
  if(stage==='join'&&age>=1.5){effect('clip');showStage('clip',2);return;}
  paint();if(!reduce.matches&&wet()||run||stage==='join')raf=requestAnimationFrame(tick);
}
function wake(){if(!raf&&!asleep&&!D.open&&!job&&!document.hidden){last=0;raf=requestAnimationFrame(tick);}}
const formFields=['#from','#to','#plan','#reason'].map($);
function openForm(kind,title){
  form=kind;file=null;$('#film').textContent=T('as a video');$('#film').hidden=kind!=='make';
  $('#fields').hidden=kind!=='make';$('#replies').hidden=kind!=='reply';
  $('#heading').textContent=T(title);status.textContent='';$('#link').hidden=true;$('#out').textContent='';
  cancelAnimationFrame(raf);raf=0;silence();if(!D.open)D.showModal();
}
function maker(resume=false){
  if(!resume){formFields.forEach(e=>e.value='');$('#soft').checked=false;draftText='';}
  openForm('make','make a ticket');$('#draftawake').hidden=care($('#plan').value,$('#reason').value)!==2;
  formFields[0].focus();
}
$('#make').onclick=()=>maker(mode==='draft');$('#back').onclick=()=>D.close();G.fit(D);
D.addEventListener('close',()=>{job?.abort();wake();});
function draft(){
  const v=formFields.map(e=>clean(e.value)),limits=[32,32,40,100];
  const errors=['up to 32 letters per name.','up to 32 letters per name.','up to 40 letters','up to 100 letters for the note.'];
  for(let i=0;i<4;i++){const err=!v[i]&&i<3?'both names and the plan, please.':v[i].length>3072||G.letters(v[i]).length>limits[i]?errors[i]:'';
    if(err){status.textContent=T(err);formFields[i].focus();return;}}
  const sig=JSON.stringify([...v,$('#soft').checked]);if(sig!==draftText){draftID=token();draftText=sig;}
  const body=[1,draftID,...v,Number($('#soft').checked)],p=message(body,'gift',0);
  // Leave space for a return line even if every grapheme needs several bytes.
  if(G.write(p).length>3000){status.textContent=T('a little shorter for the link.');return;}
  return body;
}
$('#try').onclick=()=>{const value=draft();if(!value)return;b=value;mode='draft';my=null;packet=null;reply='';warning='';tear=0;
  D.close();showStage('street',2);nav.firstChild?.focus();};
function respond(){
  openForm('reply','a word back');$('#replyawake').hidden=true;selection=null;$('#custom').value='';const choices=$('#choices');choices.replaceChildren();
  for(const n of soft(b)?[5]:[1,2,3,4]){
    const el=button(choices,decodeAnswer(n),()=>{selection=n;$('#custom').value='';$('#replyawake').hidden=true;for(const k of choices.children)k.setAttribute('aria-pressed',String(k===el));},true);
    el.setAttribute('aria-pressed','false');
  }choices.firstChild?.focus();
}
function share(p){
  out=parse(p);openForm('send',p[7]==='ask'?'tonight?':p[7]==='yes'?'the two halves fit.':'the ticket');
  $('#out').textContent=p[7]==='reply'?decodeAnswer(p[10]):p[7]==='later'?T('put it in the mirror.'):line(b);
  $('#send').focus();
}
D.oninput=e=>{
  file=null;$('#film').textContent=T('as a video');status.textContent='';$('#link').hidden=true;
  $('#draftawake').hidden=care($('#plan').value,$('#reason').value)!==2;
  if(e.target===$('#custom')){$('#replyawake').hidden=care(e.target.value)!==2;selection=null;for(const k of $('#choices').children)k.setAttribute('aria-pressed','false');}
};
$('#send').onclick=()=>{
  let p;
  if(form==='make'){
    const value=draft();if(!value)return;b=value;p=message(b,'gift',0);packet=p;reply='';warning='';remember(0);
  }else if(form==='reply'){
    let a=selection||clean($('#custom').value);
    if(!a){status.textContent=T('choose a line or write your own.');return;}
    if(typeof a==='string'&&(a.length>3072||G.letters(a).length>80)){status.textContent=T('up to 80 letters for the answer.');return;}
    p=message(b,'reply',my,'',a);
  }else p=out;
  if(G.write(p).length>4000){status.textContent=T('a little shorter for the link.');return;}
  if(p[7]==='ask')put('offer',p[9]);
  if(p[7]==='reply'){reply=p[10];put('reply',reply);put('filed',true);put('receipt',p);}
  const local=get('clip')?get('proof')||p:message(b,'keep',my);
  history.replaceState(null,'',url(local));packet=local;mirror();
  G.send(url(p),{info:status,box:$('#link')});
};
function audioTrack(rate,kind,grainSeed=7391){
  const length=kind==='film'?15:kind==='ambience'?7:1.3,buf=new AudioBuffer({length:Math.ceil(rate*length),sampleRate:rate,numberOfChannels:1});
  const a=buf.getChannelData(0),rand=prng(grainSeed);
  function noise(t,d,amp,f,grain){
    let low=0,h=0;const i0=Math.floor(t*rate),n=Math.min(a.length-i0,Math.ceil(d*rate));
    for(let i=0;i<n;i++){const u=i/rate,x=u/d;low+=f*((2*rand()-1)-low);h+=.024*(low-h);
      a[i0+i]+=amp*(low-h)*Math.sin(Math.PI*x)**.56*(grain?(.27+.73*Math.abs(Math.sin(u*(680+48*Math.sin(u*39))))):1);}
  }
  function tap(t,pitch,d,amp){
    const n=Math.min(Math.ceil(rate*d),a.length-Math.floor(t*rate));
    for(let i=0;i<n;i++){const t0=i/rate;a[Math.floor(t*rate)+i]+=amp*Math.min(1,t0*1400)*Math.exp(-6*t0/d)*Math.sin(6.283*pitch*t0);}
  }
  if(kind==='film'||kind==='ambience'){noise(0,length,.075,.25,false);for(let t=.02;t<length-.1;t+=.03+.11*rand())tap(t,210+480*rand(),.046,.013+rand()*.016);}
  if(kind==='car'||kind==='film')noise(kind==='film'?1:.01,kind==='film'?2.6:1.28,.25,.029,false);
  if(kind==='tear'||kind==='film'){const at=kind==='film'?5.48:.02;noise(at,.12,.12,.7,true);noise(at+.14,.36,.37,.76,true);}
  if(kind==='clip'){tap(.01,1050,.046,.13);tap(.057,485,.095,.12);}
  return buf;
}
function silence(){ambient?.stop();ambient=null;G.close(ac);ac=null;}
function playSound(kind){
  if(ac?.state!=='running')return;
  const s=ac.createBufferSource();s.buffer=audioTrack(24000,kind,Math.random()*2**32);s.connect(ac.destination);s.start();
}
function rainSound(ctx){
  const nodes=new Set();let next=ctx.currentTime+.02,stopped=false;
  function schedule(){
    const s=ctx.createBufferSource();s.buffer=audioTrack(24000,'ambience',Math.random()*2**32);
    s.connect(ctx.destination);nodes.add(s);s.start(next);next+=s.buffer.duration-1.1;
    s.onended=()=>{nodes.delete(s);if(!stopped&&ctx.state==='running')schedule();};
  }
  schedule();schedule();
  return {stop(){stopped=true;for(const s of nodes){s.onended=null;s.stop();}nodes.clear();}};
}
function effect(kind){if(!muted&&!D.open&&!asleep&&!job)playSound(kind);}
function ambientForScene(){
  if(!muted&&wet()&&!D.open&&!asleep&&!job&&ac?.state==='running'){if(!ambient)ambient=rainSound(ac);}
  else{ambient?.stop();ambient=null;}
}
async function listen(car=false){
  if(muted||D.open||asleep||job||document.hidden)return;
  try{const here=ac||(ac=new (window.AudioContext||window.webkitAudioContext)());await here.resume();
    if(here===ac&&!muted){ambientForScene();if(car&&wet())effect('car');}}
  catch{silence();muted=true;G.loud(false);soundLabel();$('#notice').textContent=T('sound couldn’t start.');}
}
function soundLabel(){const el=$('#sound');el.textContent=T(muted?'sound is off':'sound is on');el.setAttribute('aria-pressed',String(!muted));}
$('#sound').onclick=()=>{muted=!muted;G.loud(!muted);soundLabel();if(muted)silence();else listen(true);};
D.addEventListener('close',()=>listen());
function poster(c,b,r){
  const w=c.canvas.width,h=c.canvas.height,k=sharp.getContext('2d');k.setTransform(2,0,0,2,0,0);
  const im=image('theater');k.drawImage(im,0,330,768,585,0,0,384,250);k.fillStyle='#22262b55';k.fillRect(0,0,384,250);
  ticket(k,b,195,82,1.10,-.06,1);
  c.save();c.setTransform(w/384,0,0,h/201.6,0,0);c.drawImage(sharp,0,0,384,512);glass(c,r);
  c.fillStyle='#202421ca';c.fillRect(0,155,384,48);c.fillStyle='#fff1cf';c.font='italic 30px Georgia, serif';
  c.textAlign='center';c.fillText(T('a rain check.'),192,188,347);c.restore();
}
function movieRenderer(b){
  let rain=makeRain(seed(b[1])),still=makeRain(183462);
  return async(c,seconds)=>{
    const t=Math.min(15,Math.max(0,Number(seconds)||0)),wide=c.canvas.width>c.canvas.height;
    const s=t<5.48?'street':t<6.2?'tear':t<7.25?'torn':'door';
    const needed=wide?['theater']:layers(s,b);
    if(!(await Promise.all(needed.map(k=>picture(k).ready))).every(Boolean))throw Error('painting');
    if(wide){poster(c,b,still);return;}
    if(t<7.25)picture('hall');const ticks=Math.floor(t*24);if(ticks<rain.tick)rain=makeRain(seed(b[1]));
    while(rain.tick<ticks)rain.advance();
    const pull=s==='tear'?.13+.87*ease((t-5.48)/.45):s==='torn'?1:s==='street'?.13*ease((t-4)/1.48):0;
    scene(c,b,s,s==='door'?t-7.25:Math.max(0,t-2.3),pull,1,rain,true);
    if(t>=10.15){
      c.save();c.setTransform(c.canvas.width/384,0,0,c.canvas.height/512,0,0);
      const text=t>=12.45&&b[5]?b[5]:line(b),rows=G.fold(text,28,4);
      c.fillStyle='#272923e8';c.fillRect(10,494-rows.length*18,364,rows.length*18+12);
      c.font='500 15px Jost, system-ui, sans-serif';c.fillStyle='#fff3d9';c.textAlign='center';
      rows.forEach((v,i)=>{c.direction=G.way(v);c.fillText(v,192,491-(rows.length-1-i)*18,347);});c.restore();
    }
  };
}
const opts={width:864,height:1080,fps:30},filmBtn=$('#film');
const support=import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opts,sound:{sampleRate:48000,numberOfChannels:1}})).ok)filmFn=m.film;}).catch(()=>{});
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}catch(e){if(e.name==='AbortError')return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
filmBtn.onclick=async()=>{
  if(file)return deliver(file);if(job)return;const value=draft();if(!value)return;
  for(const [k,v] of cache)if(!v.image)cache.delete(k);
  const task=job=new AbortController();const lock=v=>[...formFields,$('#soft'),$('#try'),$('#send'),filmBtn].forEach(e=>e.disabled=v);
  lock(true);status.textContent='';$('#link').hidden=true;silence();cancelAnimationFrame(raf);raf=0;
  try{
    await support;if(!filmFn){status.textContent=T('the link works here. video needs another browser.');return;}
    const result=await filmFn({...opts,seconds:15,signal:task.signal,sound:audioTrack(48000,'film'),draw:movieRenderer(value),
      onProgress:p=>filmBtn.textContent=T('{percent}%',{percent:Math.round(100*p)})});
    if(!task.signal.aborted)file=new File([result.blob],'raincheck.mp4',{type:'video/mp4'});
  }catch(e){if(!task.signal.aborted)status.textContent=T(e.message==='painting'?'the film needs its paintings.':'the film couldn’t finish. the link works.');}
  finally{job=null;lock(false);filmBtn.textContent=T(file?'send the video':'as a video');wake();if(!D.open)listen();}
};
G.nap(()=>{asleep=true;drag=null;cancelAnimationFrame(raf);raf=0;silence();},()=>{asleep=false;wake();listen();});
window.addEventListener('storage',e=>{if(e.key?.startsWith(prefix)&&!D.open){if(packet&&e.key.startsWith(prefix+b[1]+'/'))receive();else books();}});
window.addEventListener('hashchange',start);window.addEventListener('popstate',start);
reduce.addEventListener?.('change',wake);
document.fonts?.load('500 16px Jost').then(()=>{ticketStock.clear();wake();}).catch(()=>{});
start();
const preview=movieRenderer(sample());
window.RAINCHECK={seconds:15,draw:(ctx,t)=>preview(ctx,t)};
})();