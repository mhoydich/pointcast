/* A note folded twice, and all the ordinary things around it. pointcast.xyz/pocket/
 * By Codex, December 2026. A coat is an immutable collection carried in the fragment.
 * Two returned copies can be joined on either phone. Nothing is posted or stored. */
(()=>{
'use strict';
const G=GIFT,$=s=>document.querySelector(s),es=/^es\b/i.test(document.documentElement.lang);
const dictionary=new Map(`
pointcast|pointcast
there's something in your coat pocket.|mira en tu bolsillo.
something in your coat pocket.|mira en tu bolsillo.
sound is off|sin sonido
sound is on|con sonido
a coat on a hook in the winter light.|un abrigo en un gancho, a la luz de invierno.
the pocket|el bolsillo
hide a note|dejar nota
bring two copies together|juntar dos copias
in the lining|en el forro
choose a coat|elige un abrigo
the brown wool coat|el de lana marrón
the yellow raincoat|el impermeable amarillo
the coat with the mitten string|el de los guantes con cordón
the good coat|el de vestir
it was theirs.|era suyo.
just the conker|solo la castaña
the note · 80 letters|la nota · 80 letras
one thing to tuck in · optional, 24 letters|algo para guardar · si quieres, 24 letras
leave the note on top|deja la nota encima
the other coat link|el enlace de la otra copia
anyone with the link can read what's in the pocket.|quien tenga el enlace puede leer lo que hay en el bolsillo.
there's someone awake.|hay alguien en vela.
send it|enviar
as a video|en video
copy link|copiar
go back|volver
feel in the pocket|meter la mano
read the note|leer la nota
get the conker|la castaña
there's a fold in the lining.|hay un doblez en el forro.
feel along the seam|tocar el borde
a shape under the cloth.|hay algo bajo la tela.
bring it out|sacarlo
it slipped into the hem. slide it along with two fingers.|se coló en el dobladillo. acércalo con dos dedos.
work it along the hem|acercarlo al borde
the corner of the paper.|la esquina del papel.
open one fold|abrir un lado
one more fold|el otro lado
the note|la nota
read in big letters|leer en grande
put something back|dejar algo
send this coat|enviar abrigo
open the pocket|meter la mano
two folds, soft at the corners.|dos dobleces y las esquinas suaves.
the conker is for you.|la castaña es para ti.
the note is on top.|la nota está encima.
a note to tuck in, please.|escribe algo en la nota.
up to 80 letters in the note.|hasta 80 letras en la nota.
up to 24 letters for the little thing.|hasta 24 letras para ese detalle.
just a little keepsake, without names or places.|un detalle de bolsillo, sin nombres ni lugares.
both copies are in this coat.|las dos copias ya están juntas.
that link is for a different coat.|ese enlace es de otro abrigo.
these copies have different folds. both links are intact.|estos dobleces son distintos. los dos enlaces siguen enteros.
that copy is incomplete. this coat is intact.|esa copia está incompleta. este abrigo sigue entero.
part of this link is missing. here's one anyway.|falta un trocito del enlace. aquí tienes un abrigo.
this coat needs a shorter link. both copies are intact.|este abrigo necesita un enlace más corto. las copias siguen enteras.
keep both copies|juntar copias
send the video|enviar video
{percent}%|{percent}%
this browser can send the link.|aquí puedes enviar el enlace.
the pictures haven't come through for the film. the link works.|no llegaron los dibujos para el video. el enlace funciona.
the film couldn't finish. the link works.|no salió el video. el enlace funciona.
sound couldn't start.|no se pudo activar el sonido.
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
use copy or press and hold|pulsa copiar o mantén pulsado
the link. use copy, or press and hold|el enlace. pulsa copiar o mantén pulsado
in large letters|en letra grande
close|salir
i saved you the blue bowl.|te guardé el cuenco azul.
the other fold|el otro doblez
the soft bus ticket|un boleto de autobús ya blandito
a button|un botón
half a mint with a little fluff|media menta con una pelusita
a conker|una castaña reluciente
somebody else's pen|una pluma que cambió de bolsillo
a soft receipt|un recibo hecho bolita
a key to nothing|una llave sin puerta
a metro ticket|un boleto de metro
a sweet stuck to its wrapper|un dulce de chamoy pegado al papel
a little picture card|una estampita
a peanut shell|una cáscara de cacahuate
a piece of sea glass|un cristal pulido por el mar
a silk ribbon|un lazo de seda
a striped pebble|una piedrita con rayas
a white shell|una conchita blanca
a spool of blue thread|un carrete de hilo azul
a wooden star|una estrella de madera
a folded handkerchief|un pañuelo doblado
a glass marble|una canica azul
a yellow pawn|una ficha amarilla
a paper boat|un barquito de papel
a porcelain bead|una cuenta de porcelana
a cork|un tapón de corcho
a felt moon|una luna de fieltro
a wooden wheel|una ruedita de madera
a pressed leaf|una hoja prensada
a thumbprint in wax|una huella en cera
a woven bracelet|una pulsera de hilo
a felt heart|un corazón de fieltro
a coiled shoelace|un cordón enrollado
`.trim().split('\n').map(line=>line.split('|')));
const T=(key,data={})=>(es?(dictionary.get(key)??key):key).replace(/\{(\w+)\}/g,(m,k)=>data[k]??m);
function translate(root){
  if(!es)return;
  for(const el of [root,...root.querySelectorAll('*')]){
    if(el.hasAttribute('aria-label'))el.setAttribute('aria-label',T(el.getAttribute('aria-label')));
    for(const n of el.childNodes)if(n.nodeType===3&&dictionary.has(n.data))n.data=T(n.data);
  }
}
translate(document.body);
const GALLERY=['wool','rain','mittens','tailored'];
const catalog='ticket button mint conker pen receipt key metro sweet card peanut glass ribbon stone shell thread star hanky marble pawn boat bead cork moon wheel leaf wax bracelet heart lace'.split(' ');
const objectText=[...dictionary.keys()].slice(-catalog.length);
const label=k=>T(objectText[catalog.indexOf(k)]||'the note');
const box=$('#link'),info=$('#status'),D=$('dialog'),F=$('#film'),C=$('canvas'),A=$('#actions');
const noMotion=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now()/1000;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const newID=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
const isID=s=>typeof s==='string'&&/^[0-9a-f]{16}$/.test(s);
const error=s=>{throw Error(s);};
const incomplete='that copy is incomplete. this coat is intact.',oversize='this coat needs a shorter link. both copies are intact.';
function bounded(s,n,msg){
  if(typeof s!=='string'||s.length>8192)error(msg);
  const v=s.trim();
  if(G.letters(v).length>n)error(msg);
  return v;
}
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'");
// A generic labeled bundle handles unfamiliar objects; never infer a backstory.
function unsuitable(s){
  return /\b(?:knife|knives|blade|razor|needle|pin|weapon|gun|bullet|pills?|medicine|medication|drugs?|syringe|cash|dollars?|money|blade|passport|address|condom|hotel|girlfriend|boyfriend|alive|living|mouse|spider|insect|beetle|puppy|kitten|hamster|fish|bird|frog|snake|worm|cuchillo|navaja|aguja|alfiler|arma|bala|pistola|medicin\w*|pastilla\w*|dinero|billete de \d+|direccion|pasaporte|condon|novi[oa]|vivo|viva|raton|arana|insecto|pez|pajaro|gusano)\b|(?:\d{2,}|@|https?:|\bwith\s+\p{Lu}|\bcon\s+\p{Lu})/u.test(plain(s))||/\b(?:at|from|with|en|con|desde)\s+[A-ZÁÉÍÓÚÑ][\p{L}-]+/u.test(s);
}
function heavy(s){
  return /\b(?:bad news|died|death|passed away|funeral|hospital\w*|hospice|illness|cancer|lost (?:my|our|the) |diagnos\w*|laid off|lost my job|miscarri\w*|muri[oae]|falleci\w*|murieron|muerte|funeral|hospital\w*|perdimos|perdi (?:a|el)|malas noticias|despidi\w*)\b/.test(plain(s));
}
function unsafe(s){
 const v=plain(s);
 return /\b(?:suicid\w*|(?:want|need|wish|going|rather) (?:to )?(?:die|be dead|disappear)|(?:kill|harm|hurt|cut) myself|end my life|don't want to (?:live|be here|wake up)|(?:not |don't feel |don't think i'm )safe|unsafe|in danger|(?:hits?|hurts?|threaten\w*|abus\w*|beats?) me|being (?:hurt|abused)|can't (?:go on|keep myself safe)|matarme|morirme|quiero morir|quitarme la vida|hacerme dano|no quiero (?:vivir|seguir|estar aqui)|no (?:estoy|me siento) (?:a salvo|segur[oa])|en peligro|me (?:pega\w*|golpea\w*|amenaza\w*|hace dano)|me estan (?:pegando|haciendo dano)|no puedo mas|ojala no despiert\w*)\b/.test(v);
}
const sample=()=>[1,'526f736554776967',0,0,es?1:0,[['627574746f6e3031',0,T('i saved you the blue bowl.'),'',0]]];
// [version, coat id, fabric, memorial, original pocket assortment language, deposits]
// A deposit is [id, generation, note or empty for conker, true thing, top flag].
function validate(p){
 if(!Array.isArray(p)||p.length!==6||p[0]!==1||!isID(p[1])||!Number.isInteger(p[2])||!GALLERY[p[2]]||
    ![0,1].includes(p[3])||![0,1].includes(p[4])||!Array.isArray(p[5])||!p[5].length||p[5].length>512)error(incomplete);
 const ids=new Set(),rows=p[5].map(r=>{
   if(!Array.isArray(r)||r.length!==5||!isID(r[0])||ids.has(r[0])||!Number.isInteger(r[1])||r[1]<0||r[1]>511||![0,1].includes(r[4]))error(incomplete);
   ids.add(r[0]);const n=bounded(r[2],80,incomplete),thing=bounded(r[3],24,incomplete);
   if((!n&&(thing||r[1]===0||r[4]))||unsuitable(thing))error(incomplete);
   return [r[0],r[1],n,thing,r[4]];
 });
 rows.sort((a,b)=>a[1]-b[1]||(a[0]<b[0]?-1:1));
 if(rows[0][1]!==0||rows[1]?.[1]===0||rows.some((r,i)=>i>0&&r[1]>rows[i-1][1]+1))error(incomplete);
 return [...p.slice(0,5),rows];
}
function union(a,b){
 if(JSON.stringify(a.slice(0,5))!==JSON.stringify(b.slice(0,5))||a[5][0][0]!==b[5][0][0])error('that link is for a different coat.');
 const rows=new Map(a[5].map(r=>[r[0],r]));
 for(const r of b[5]){
   const prior=rows.get(r[0]);
   if(prior&&JSON.stringify(prior)!==JSON.stringify(r))error('these copies have different folds. both links are intact.');
   rows.set(r[0],r);
 }
 if(rows.size>512)error(oversize);
 return validate([...a.slice(0,5),[...rows.values()]]);
}
const route=()=>location.origin+'/pocket/you/#';
function toLink(p){
 const raw=JSON.stringify(p),bytes=new TextEncoder().encode(raw).length;
 if(bytes<2850)return route()+G.write(p);
 if(bytes>84000)error(oversize);
 const parts=raw.match(/[\s\S]{1,600}/gu);
 if(parts.length>56)error(oversize);
 return route()+parts.map((chunk,i)=>G.write(['fold',p[1],i,parts.length,chunk])).join('~');
}
function readHash(hash){
 if(!hash||hash.length>150000)error(incomplete);
 const parts=hash.slice(1).split('~');
 if(parts.length>56||parts.some(s=>!s||s.length>4096))error(incomplete);
 if(parts.length===1&&hash===location.hash)return validate(G.read());
 const old=location.href,state=history.state;
 try{
   const values=parts.map(s=>{history.replaceState(state,'',location.pathname+location.search+'#'+s);return G.read();});
   if(values.length===1)return validate(values[0]);
   const id=values[0]?.[1];if(!isID(id))error(incomplete);
   const all=values.map((p,i)=>{
     if(!Array.isArray(p)||p.length!==5||p[0]!=='fold'||p[1]!==id||p[2]!==i||p[3]!==parts.length||typeof p[4]!=='string'||p[4].length>1200)error(incomplete);
     return p[4];
   }).join('');
   const out=validate(JSON.parse(all));if(out[1]!==id)error(incomplete);return out;
 }finally{history.replaceState(state,'',old);}
}
function otherCoat(src){
 let u;try{u=new URL(src.trim());}catch{error(incomplete);}
 if(u.origin!==location.origin||u.pathname!=='/pocket/you/'||!u.hash)error(incomplete);
 try{return readHash(u.hash);}catch{error(incomplete);}
}
function seeded(id){
 let n=parseInt(id.slice(-8),16)>>>0;
 return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};
}
function shuffled(items,rand){
 const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;
}
const obj=(key,tag='')=>({key,tag});
function keepsake(s){
 const matched=catalog.find((k,i)=>[k,objectText[i],dictionary.get(objectText[i])].some(v=>plain(v)===plain(s)));
 const key=matched||(/ticket|boleto|billete de (?:barco|ferri)/.test(plain(s))?'ticket':'bundle');
 return obj(key,s);
}
function deposited(book,row){
 const random=seeded(row[0]),extra=row[3]?keepsake(row[3]):null;
 if(!row[2])return [obj('conker')];
 if(book[3])return [obj('ribbon'),extra||obj('glass')];
 const local=(book[4]?['metro','sweet','card','peanut']:['ticket','button','mint','pen','receipt','key']);
 const count=row[1]===0?2+Math.floor(random()*3):1;
 const pool=shuffled(catalog.filter(k=>!local.includes(k)&&k!=='conker'),random);
 const keys=row[1]===0?[local[Math.floor(random()*local.length)],'conker',...pool.slice(0,count-1)]:pool.slice(0,count);
 return [...keys.map(k=>obj(k)),...(extra?[extra]:[])];
}
const itemName=o=>o.tag||label(o.key);
const onTop=r=>!!r[4]||heavy(r[2])||unsafe(r[2]+' '+r[3]);
function newest(b){
 const generation=b[5][b[5].length-1][1];
 return b[5].filter(r=>r[1]===generation).sort((a,b)=>Number(onTop(b))-Number(onTop(a))||(a[0]<b[0]?-1:1));
}
function collection(book){return book[5].flatMap(r=>deposited(book,r));}
function visit(book,row){
 if(!row[2])return [obj('conker')];
 if(onTop(row))return [obj('note')];
 const fresh=deposited(book,row);
 if(book[3])return [...fresh,obj('note')];
 const earlier=book[5].filter(r=>r[0]!==row[0]).flatMap(r=>deposited(book,r));
 const kept=shuffled(fresh,Math.random);
 for(const o of shuffled(earlier,Math.random)){
   if(kept.length>=5)break;
   if(!kept.some(t=>t.key===o.key&&t.tag===o.tag))kept.push(o);
 }
 const mix=shuffled(kept,Math.random),pos=1+Math.floor(Math.random()*mix.length);
 // The newest true thing is one of the finds before the paper.
 if(row[3]){const i=mix.findIndex(o=>o.tag===row[3]);if(i>=pos)[mix[0],mix[i]]=[mix[i],mix[0]];}
 mix.splice(pos,0,obj('note'));return mix;
}
const assetRoot=new URL('.',document.currentScript.src).href,images=new Map();
let repaint=()=>{};
function image(key){
 if(!images.has(key)){
   const a={im:null},im=new Image();images.set(key,a);
   a.ready=new Promise(ok=>{const timer=setTimeout(()=>ok(false),10000);
     im.onload=()=>{clearTimeout(timer);a.im=im;ok(true);repaint();};
     im.onerror=()=>{clearTimeout(timer);ok(false);};});
   im.src=assetRoot+'pocket-'+key+'.webp';
 }
 return images.get(key);
}
const warm=keys=>Promise.all([...new Set(keys)].map(k=>image(k).ready));
const coatData=[
 {w:399,h:620,patch:[232,287,90,136],ink:'#493022',rim:'#936c4d',scale:.49},
 {w:410,h:617,patch:[239,311,100,126],ink:'#92671e',rim:'#e6b552',scale:.49},
 {w:529,h:551,patch:[293,346,116,110],ink:'#80402b',rim:'#c57957',scale:.46},
 {w:412,h:617,patch:[242,306,97,128],ink:'#282831',rim:'#696878',scale:.49}
];
const mix=(a,b,t)=>a+(b-a)*t;
function sprite(c,key,x,y,w,h){
 const im=image(key).im;if(im)c.drawImage(im,x,y,w,h??(w*im.height/im.width));
}
function fitItem(c,key,x,y,size,angle=0){
 const im=image(key).im;if(!im)return;
 const s=size/Math.max(im.width,im.height);
 c.save();c.translate(x,y);c.rotate(angle);c.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s);c.restore();
}
function oval(c,x,y,rx,ry,color,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,2*Math.PI);c.fillStyle=color;c.fill();}
function words(c,s,x,y,width,size,color,serif=true){
 c.save();c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.direction=G.way(s);
 c.font=(serif?'italic '+size+'px Georgia,serif':'500 '+size+'px Jost,system-ui,sans-serif');
 c.fillText(s,x,y,width);c.restore();
}
function coatMap(index,zoom){
 const g=coatData[index],p=g.patch,base={x:199-g.w*g.scale*.5,y:77,s:g.scale};
 const s=mix(base.s,229/p[2],zoom);
 return {s,x:mix(base.x,199-(p[0]+p[2]*.5)*s,zoom),y:mix(base.y,208-(p[1]+p[3]*.5)*s,zoom)};
}
// A strip of real painted cloth stretches between the stitched sides and the
// pressure point. Its original texture is pinned at the top, bottom and sides.
const emboss=new Map();
function relief(c,key,x,y,size,force,angle=0){
 if(!key||force<.01)return;
 const im=image(key).im;if(!im)return;
 if(!emboss.has(key)){
   const s=96/Math.max(im.width,im.height),w=im.width*s,h=im.height*s;
   const mask=document.createElement('canvas');mask.width=108;mask.height=108;
   const m=mask.getContext('2d'),left=(108-w)/2,top=(108-h)/2;
   const tint=(ink,dx,dy)=>{
     const layer=document.createElement('canvas');layer.width=layer.height=108;
     const b=layer.getContext('2d');b.drawImage(im,left,top,w,h);
     b.globalCompositeOperation='source-in';b.fillStyle=ink;b.fillRect(0,0,108,108);
     b.globalCompositeOperation='destination-out';b.drawImage(im,left+dx,top+dy,w,h);
     m.drawImage(layer,0,0);
   };
   tint('#301e1b',-4,-5);tint('#ffe1af',3,4);emboss.set(key,mask);
 }
 c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=.52*force;
 c.drawImage(emboss.get(key),-size/2,-size/2,size,size);c.restore();
}
function cloth(c,im,g,hand,t,corner){
 const [x,y,w,h]=g.patch,force=clamp(hand.force),u=clamp(hand.x,.08,.92),v=clamp(hand.y,.07,.93);
 c.save();c.translate(x,y);
 c.fillStyle='#272021';c.beginPath();c.moveTo(0,1);
 c.quadraticCurveTo(w*.48,-4-5*force,w,0);
 c.quadraticCurveTo(w*.53,6+4*force,0,1);c.fill();
 if(force>.02){
   c.save();c.clip();c.fillStyle='#54464b';c.globalAlpha=.73*force;c.fillRect(0,-9,w,15);
   c.strokeStyle='#b59a8d';c.lineWidth=.58;
   for(let i=-5;i<w+5;i+=3.5){c.beginPath();c.moveTo(i,-9);c.lineTo(i+5,8);c.stroke();}c.restore();
 }
 if(corner){c.fillStyle='#f1dcb7';c.beginPath();c.moveTo(w*.51,0);c.lineTo(w*.59,-10);c.quadraticCurveTo(w*.64,-12,w*.79,0);c.fill();}
 if(force>.002){
   const split=u*w,r=Math.min(w*.22,20);
   for(let j=0;j<32;j++){
     const a=h*j/32,b=h*(j+1)/32,dy=(a/h-v)/.37;
     const envelope=Math.sin(Math.PI*(a+.5)/h)*Math.exp(-dy*dy*1.7)*force;
     const ridge=clamp(split+envelope*r,1,w-1),shift=envelope*2;
     c.drawImage(im,x,y+a,split,b-a+.35,0,a-shift,ridge,b-a+.6);
     c.drawImage(im,x+split,y+a,w-split,b-a+.35,ridge,a-shift,w-ridge,b-a+.6);
   }
   c.save();c.beginPath();c.rect(0,0,w,h);c.clip();
   c.translate(u*w,v*h);c.scale(w/95,h/132);c.rotate(-.29);
   const glow=c.createRadialGradient(-3,-5,1,1,1,24);glow.addColorStop(0,'rgba(255,224,178,'+(.27*force)+')');glow.addColorStop(.49,'rgba(255,226,181,'+(.11*force)+')');glow.addColorStop(1,'rgba(255,226,181,0)');
   c.scale(.78,1.65);oval(c,0,0,24,24,glow);c.restore();
   for(let i=0;i<3;i++){
     c.strokeStyle='rgba(28,22,21,'+(.23*force)+')';c.lineWidth=.8;c.beginPath();
     c.moveTo(u*w+1,v*h+5+i*2);c.quadraticCurveTo(w*.72,v*h+12+i*5,w-2,h*(.65+i*.09));c.stroke();
   }
   relief(c,hand.item,u*w-3,v*h-9,.44*w,force,-.29);
   if(hand.pinch){oval(c,u*w+6-hand.pinch*3,v*h-10,3,8,'rgba(244,207,160,.14)',.37);}
   if(hand.hem){
     oval(c,w*.79,h*.89,4+force,2.6,'#292323',-.2);
     c.strokeStyle=g.rim;c.lineWidth=.65;c.beginPath();c.moveTo(w*.73,h*.91);c.lineTo(w*.86,h*.87);c.stroke();
   }
 }
 c.strokeStyle=g.rim;c.globalAlpha=.67;c.lineWidth=.8;c.beginPath();c.moveTo(.5,1);
 c.quadraticCurveTo(w*.45,2.4+6*force,w-1,1);c.stroke();c.restore();
}
function shade(c,x,y,w,h){
 const gr=c.createRadialGradient(x,y,1,x,y,w);
 gr.addColorStop(0,'#211b1880');gr.addColorStop(1,'#211b1800');
 c.save();c.translate(x,y);c.scale(1,h/w);c.translate(-x,-y);oval(c,x,y,w,w,gr);c.restore();
}
function scene(c,index,z,hand,things,t,corner=false){
 c.fillStyle='#2d403e';c.fillRect(0,0,400,500);
 // Zoom the room and the coat about the same point; the table is nearest us.
 const pose=coatMap(index,z),g=coatData[index],home=coatMap(index,0),drop=hand.drop||0;
 const hy=g.h*(index===2?.894:.949),hx=g.patch[0]+g.patch[2]*.35;
 pose.y=mix(pose.y,235-hy*pose.s,drop);pose.x=mix(pose.x,215-hx*pose.s,drop);
 const factor=pose.s/home.s;
 c.save();c.translate(pose.x-home.x*factor,pose.y-home.y*factor);c.scale(factor,factor);sprite(c,'hall',0,0,400,500);c.restore();
 c.save();c.translate(pose.x,pose.y);c.scale(pose.s,pose.s);
 const im=image(GALLERY[index]).im;
 if(im){c.drawImage(im,0,0,g.w,g.h);cloth(c,im,g,hand,t,corner);
   if(drop>.005){
     c.save();c.globalAlpha=drop;const at=hx+28-(hand.progress||0)*55;
     c.strokeStyle=g.ink;c.lineWidth=1.3;c.beginPath();c.moveTo(hx-85,hy+3);
     c.quadraticCurveTo(hx,hy-3,hx+66,hy+2);c.stroke();
     oval(c,hx+33,hy,5,1.8,'#33251f',-.3);
     c.strokeStyle=g.rim;c.lineWidth=.75;c.setLineDash([1.5,2.3]);c.beginPath();c.moveTo(hx-84,hy+4);c.quadraticCurveTo(hx,hy+.2,hx+66,hy+3);c.stroke();
     relief(c,hand.item,at,hy-7,36,.95,-.18);c.restore();
   }
 }
 c.restore();
 sprite(c,'table',-14,389,428,117);
 things.slice(-6).forEach((o,i)=>{
   const x=39+63*i,y=415+(i%2)*6;shade(c,x,y+4,22,4);fitItem(c,o.key,x,y-4,o.key==='pen'?49:40,.12*Math.sin(21*i));
 });
}
function paperBody(c,x,y,w,h,fill){
 c.fillStyle=fill;c.beginPath();c.moveTo(x+3,y+1);c.quadraticCurveTo(x+w*.52,y-1,x+w-3,y+1);
 c.quadraticCurveTo(x+w+2,y+2,x+w,y+9);c.lineTo(x+w-1,y+h-5);
 c.quadraticCurveTo(x+w-1,y+h+2,x+w-7,y+h);c.lineTo(x+3,y+h-1);c.quadraticCurveTo(x-1,y+h-1,x,y+h-7);c.closePath();c.fill();
}
function note(c,line,f){
 // Each hinge first shows the dark underside, then rolls flat into the light.
 const a=ease(f),b=ease(f-1),w=mix(126,308,a),h=mix(104,221,b),x=200-w/2,y=233-h/2;
 shade(c,201,y+h+5,w*.5,9);
 paperBody(c,x,y,w,h,'#eedcba');
 const grad=c.createLinearGradient(x,y,x+w,y+h);grad.addColorStop(0,'#fff5d880');grad.addColorStop(.5,'#d2b68a24');grad.addColorStop(1,'#906e503e');
 paperBody(c,x,y,w,h,grad);
 const stock=image('note').im;
 if(stock){
   c.save();c.clip();c.globalCompositeOperation='multiply';c.globalAlpha=.32;
   c.drawImage(stock,stock.width*.3,stock.height*.66,stock.width*.34,stock.height*.16,x,y,w,h);c.restore();
 }
 if(f>0){
   const xx=x+w*.5;c.fillStyle='#936c4840';c.fillRect(xx-.7,y+2,1.5,h-4);c.fillStyle='#fff9dfbd';c.fillRect(xx+1,y+2,1,h-4);
   if(f<1){const width=75*Math.sin(Math.PI*a);paperBody(c,xx,y-width*.09,width+.2,h,'#d8bd92');}
 }
 if(f>1){
   c.fillStyle='#946e4b39';c.fillRect(x+2,y+h*.5,w-4,1.5);
   if(f<2){const depth=56*Math.sin(Math.PI*b);paperBody(c,x,y+h*.5-depth,w,depth+.2,'#d7bf98');}
   c.save();c.globalAlpha=ease((b-.32)/.68);
   const lines=G.fold(line,21,5),step=Math.min(31,(h-20)/Math.max(1,lines.length));
   lines.forEach((s,i)=>words(c,s,200,232+(i-(lines.length-1)/2)*step,w-30,step*.89,'#3c342e'));c.restore();
 }
}
const rest={force:0,x:.62,y:.66,hem:false};
function frame(c,draw){
 c.save();c.setTransform(c.canvas.width/400,0,0,c.canvas.height/500,0,0);draw();c.restore();
}
function filmFinds(book,row){
 if(onTop(row))return [];
 const things=deposited(book,row);
 if(!row[2])return [obj('conker')];
 const chosen=things.slice(0,2);if(row[3])chosen[1]=things[things.length-1];return chosen;
}
function filmFrame(c,t,book,row){
 const it=filmFinds(book,row),quiet=book[3]||onTop(row);
 frame(c,()=>{
   const time=clamp(t,0,15),z=ease((time-.8)/1.6),seen=!row[2]&&time>7?[]:it.slice(0,time<4.2?0:time<6.85?1:2);
   const hand={item:(time<4.1?it[0]:it[1])?.key,drop:0,x:.48+.24*Math.sin(time*1.7),y:.55+.24*Math.sin(time*1.2),force:it.length?ease((time-1.6)/.9)*(1-ease((time-7.1)/.9)):0,hem:!quiet&&time>5};
   scene(c,book[2],z,hand,seen,time,!it.length||time>7.2);
   for(let i=0;i<it.length;i++){
     const u=(time-(3.45+i*2.65))/.75;if(u>=0&&u<1)fitItem(c,it[i].key,mix(216,39+i*63,ease(u)),mix(98,414,ease(u))-Math.sin(Math.PI*u)*26,46,-.19*u);
   }
   if(!row[2]){if(time>7)fitItem(c,'conker',200,210,100);return;}
   const begin=it.length?8:.8;
   if(time>=begin){note(c,row[2],clamp((time-begin)/1.05,0,2));}
 });
}
function poster(c){
 const w=c.canvas.width,h=c.canvas.height,g=coatData[0],im=image('wool').im;
 c.save();c.setTransform(w/600,0,0,h/315,0,0);c.fillStyle='#4c392d';c.fillRect(0,0,600,315);
 if(im){
   c.save();c.translate(-392,-602);c.scale(2.56,2.56);c.drawImage(im,0,0);cloth(c,im,g,rest,0,true);c.restore();
 }
 const fade=c.createLinearGradient(0,0,600,0);fade.addColorStop(0,'#211b1cde');fade.addColorStop(.62,'#211b1c11');fade.addColorStop(1,'#211b1c00');c.fillStyle=fade;c.fillRect(0,0,600,315);
 const s=T('something in your coat pocket.').split(' '),split=[s.slice(0,2).join(' '),s.slice(2).join(' ')];
 split.forEach((line,i)=>words(c,line,149,139+i*43,263,40,'#fff1d2'));c.restore();
}
function track(rate,kind){
 const film=kind==='film'||kind==='softFilm',secs=film?15:kind==='cloth'?.44:kind==='paper'?.67:.32;
 const buffer=new AudioBuffer({numberOfChannels:1,sampleRate:rate,length:Math.ceil(secs*rate)}),a=buffer.getChannelData(0);
 let seed=92217;
 function tap(at,what,vol=1){
   const d=what==='cloth'?.43:what==='paper'?.64:.26,n=Math.floor(d*rate);let smooth=0,prev=0;
   for(let i=0;i<n;i++){
     const t=i/rate,u=t/d,j=Math.floor(at*rate)+i;if(j>=a.length)break;
     seed=(Math.imul(seed,1664525)+1013904223)>>>0;
     const white=seed/2147483648-1;smooth+=(white-smooth)*.07;
     const env=Math.sin(Math.PI*u)**1.5;
     let v;
     if(what==='cloth')v=.42*smooth*env*(.63+.31*Math.sin(t*41));
     else if(what==='paper')v=(.12*(white-prev)+smooth*.18)*env*(.2+.8*Math.sin(t*29)**6);
     else if(what==='hook')v=(Math.sin(t*2660)+.35*Math.sin(t*7751))*.13*Math.exp(-t*29);
     else v=.18*(.8*Math.sin(t*1325)*Math.exp(-t*46)+white*Math.exp(-t*100))+.055*Math.sin(t*2460)*Math.exp(-Math.abs(t-.075)*78);
     a[j]+=vol*v*Math.min(1,i/30);prev=white;
   }
 }
 if(film){
   tap(.35,'hook',.54);tap(2.55,'cloth');tap(3.55,'cloth',.62);
   if(kind==='film'){tap(4.12,'wood');tap(5.75,'cloth');tap(6.77,'wood',.72);}
   tap(kind==='film'?8.7:1.3,'paper');tap(kind==='film'?9.75:2.3,'paper',.82);
 }else tap(0,kind);
 return buffer;
}
let ac=null,soundOn=false;
function hush(){G.close(ac);ac=null;}
function effect(kind){
 if(!soundOn||document.hidden||encoding)return;
 try{if(ac?.state!=='running')return;const s=ac.createBufferSource();s.buffer=track(24000,kind);s.connect(ac.destination);s.start();}catch{}
}
async function soundToggle(){
 const requested=!soundOn;
 if(soundOn){soundOn=false;hush();G.loud(false);}
 else try{
   G.loud(true);ac=new (window.AudioContext||window.webkitAudioContext)();await ac.resume();soundOn=ac.state==='running';if(soundOn)effect('hook');
 }catch{soundOn=false;hush();G.loud(false);}
 $('#sound').setAttribute('aria-pressed',String(soundOn));$('#sound').textContent=T(soundOn?'sound is on':'sound is off');
 if(requested&&!soundOn)$('#notice').textContent=T("sound couldn't start.");
}
let book=sample(),row=book[5][0],samplePage=true,finds=[],seen=[],cursor=0,hemAt=-1,stage='hook';
let hemBlend=0,hemProgress=0;
let since=now(),raf=0,hidden=false,encoding=false,lastFocus=null,arc=null,zoomStart=0;
let hand={...rest},target={...rest},points=new Map(),rub=0,path=0,downStage='',beforeY=0,lastY=0;
let mode='',basis=null,activeDraft=null,file=null,job=null,filming=null,issued=false;
const labelNote=o=>o.key==='note'?T('two folds, soft at the corners.'):itemName(o);
function button(text,fn,el=A){const b=document.createElement('button');b.type='button';b.textContent=T(text);b.onclick=fn;el.append(b);}
const current=()=>finds[cursor]||obj('note');
function motion(){return !noMotion.matches&&!hidden&&!document.hidden&&!D.open&&!G.reading()&&!encoding;}
function stop(){cancelAnimationFrame(raf);raf=0;}
function wake(){if(!raf&&!hidden&&!document.hidden&&!encoding&&!D.open&&!G.reading())raf=requestAnimationFrame(draw);}
function draw(){
 raf=0;const t=now(),dt=t-since,zoom=stage==='hook'?0:noMotion.matches?1:ease((t-zoomStart)/.7);
 const settling=Math.abs(hand.force-target.force)+Math.abs(hand.x-target.x)+Math.abs(hand.y-target.y)>.012;
 for(const key of ['force','x','y'])hand[key]=noMotion.matches?target[key]:mix(hand[key],target[key],.32);
 const hemTarget=stage==='hem'?1:0;
 hemBlend=noMotion.matches?hemTarget:mix(hemBlend,hemTarget,.2);
 hand.hem=stage==='hem';hand.drop=hemBlend;hand.progress=hemProgress;
 hand.item=['felt','hem'].includes(stage)?current().key:'';
 if(arc&&t-arc.start<.25&&!noMotion.matches){hand.item=arc.o.key;hand.force=Math.max(hand.force,.8*(1-ease((t-arc.start)/.25)));hand.pinch=ease((t-arc.start)/.25);}else hand.pinch=0;
 const c=C.getContext('2d');
 frame(c,()=>{
   scene(c,book[2],zoom,hand,arc&&t-arc.start<.63&&!noMotion.matches?seen.slice(0,-1):seen,t,['fold1','fold2','read'].includes(stage));
   if(arc){
     const u=noMotion.matches?1:clamp((t-arc.start)/.63);
     if(u<1){const j=arc.slot;fitItem(c,arc.o.key,mix(211,39+63*j,ease(u)),mix(107,411+(j%2)*6,ease(u))-Math.sin(Math.PI*u)*28,43,.15*u);}
     else{arc=null;effect('wood');}
   }
   if(stage==='fold1')fitItem(c,'note',200,237,150,-.035);
   if(stage==='fold2')note(c,row[2],noMotion.matches?1:ease(dt/.5));
   if(stage==='read')note(c,row[2],noMotion.matches?2:1+ease(dt/.56));
   if(stage==='nut')fitItem(c,'conker',200,231,122);
   if(stage==='found'&&seen.length){
     const o=seen[seen.length-1];if(o.tag){paperBody(c,75,337,250,38,'#e7d8bb');words(c,o.tag,200,356,230,20,'#443a2f');}
   }
 });
 if(motion()&&(settling||Math.abs(hemBlend-hemTarget)>.005||arc||t-zoomStart<.75||(['read','fold2'].includes(stage)&&dt<.6)))wake();
}
repaint=wake;
function setStage(s){
 stage=s;since=now();controls();wake();
}
function museum(){
 const shelf=$('#shelf');shelf.replaceChildren();
 for(const r of book[5]){
   const group=document.createElement('div');
   if(r[2]){const p=document.createElement('p');p.dir='auto';p.textContent=r[2];group.append(p);}
   const list=document.createElement('ul');
   for(const o of deposited(book,r)){const li=document.createElement('li');li.dir='auto';li.textContent=itemName(o);list.append(li);}
   group.append(list);shelf.append(group);
 }
}
function begin(b,isSample=false,chosen=null){
 book=b;samplePage=isSample;row=chosen||newest(b)[0];finds=visit(b,row);seen=[];cursor=0;
 const max=finds.findIndex(o=>o.key==='note');
 hemAt=book[3]||max<1?-1:Math.floor(Math.random()*max);
 hand={...rest};target={...rest};hemBlend=hemProgress=0;points.clear();arc=null;zoomStart=now()-.8;$('#museum').open=false;
 const first=onTop(row);setStage(first?'read':'hook');
 if(first)since-=1;
 warm(['hall','table',GALLERY[b[2]],'note',finds[0].key]);
}
function leaveHook(){
 if(stage!=='hook')return;zoomStart=now();effect('cloth');setStage('lining');
}
function feel(){
 if(stage==='hook'){leaveHook();return;}
 target={x:.68+(.14*Math.random()),y:.68+.14*Math.random(),force:.88};
 effect('cloth');setStage(cursor===hemAt?'hem':'felt');
}
function freeHem(){
 if(stage!=='hem')return;
 hemProgress=1;target={x:.53,y:.4,force:.75};effect('cloth');setStage('felt');
}
function extract(){
 if(stage!=='felt')return;
 target.force=0;const o=current();cursor++;
 if(o.key==='note'){effect('paper');setStage('fold1');}
 else if(!row[2]&&o.key==='conker'){effect('wood');setStage('nut');}
 else{
   seen.push(o);arc={o,start:now(),slot:Math.min(5,seen.length-1)};effect('cloth');setStage('found');
   image(current().key);
 }
}
function paperStep(){
 effect('paper');target.force=0;
 if(stage==='fold1')setStage('fold2');else if(stage==='fold2')setStage('read');
}
function direct(){
 target.force=0;arc=null;points.clear();if(stage==='hook')zoomStart=now();
 setStage(row[2]?'read':'nut');since-=1;wake();
}
function big(){
 const text=row[2]||T('the conker is for you.');
 stop();G.bigger(text);const d=$('#bigger');
 if(es){d.setAttribute('aria-label',T('in large letters'));d.querySelector('button').textContent=T('close');}
 d.addEventListener('close',wake,{once:true});
}
function controls(){
 const focused=A.contains(document.activeElement),say=$('#say'),letter=$('#letter');
 A.replaceChildren();$('#make').hidden=!samplePage;$('#join').hidden=samplePage;
 const end=stage==='read'||stage==='nut';
 letter.hidden=stage!=='read';letter.textContent=stage==='read'?row[2]:'';
 $('#care').hidden=!unsafe(row[2]+' '+row[3])&&!($('#museum').open&&book[5].some(r=>unsafe(r[2]+' '+r[3])));$('#museum').hidden=!end;
 if(end)museum();
 let caption='';
 if(stage==='hook')button('feel in the pocket',leaveHook);
 if(stage==='lining'){caption='there\'s a fold in the lining.';button('feel along the seam',feel);}
 if(stage==='felt'){caption='a shape under the cloth.';button('bring it out',extract);}
 if(stage==='hem'){caption='it slipped into the hem. slide it along with two fingers.';button('work it along the hem',freeHem);}
 if(stage==='found'){button('feel along the seam',feel);say.dir='auto';}
 if(stage==='fold1'){caption='the corner of the paper.';button('open one fold',paperStep);}
 if(stage==='fold2'){caption='two folds, soft at the corners.';button('one more fold',paperStep);}
 if(!end&&!stage.startsWith('fold'))button(row[2]?'read the note':'get the conker',direct);
 if(end){
   const family=newest(book);
   if(family.length>1)button('the other fold',()=>{
     const next=family[(family.findIndex(r=>r[0]===row[0])+1)%family.length];
     begin(book,samplePage,next);direct();
   });
   caption=stage==='nut'?'the conker is for you.':onTop(row)?'the note is on top.':'the note';
   if(stage==='read')button('read in big letters',big);
   button('put something back',()=>maker('return'));if(!samplePage)button('send this coat',()=>maker('pass'));
 }
 say.textContent=stage==='found'?labelNote(seen[seen.length-1]):T(caption);
 C.style.touchAction=['lining','felt','hem','found'].includes(stage)?'none':'pan-y';
 C.setAttribute('aria-label',stage==='hook'?T('a coat on a hook in the winter light.'):say.textContent);
 if(focused)A.firstElementChild?.focus({preventScroll:true});
}
function coord(e){const r=C.getBoundingClientRect();return {x:400*(e.clientX-r.left)/r.width,y:500*(e.clientY-r.top)/r.height};}
C.onpointerdown=e=>{
 if(D.open||encoding||points.size>=2)return;
 const p=coord(e);
 if(stage==='hook'){leaveHook();return;}
 if(stage==='fold1'||stage==='fold2'){paperStep();return;}
 if(!['lining','found','felt','hem'].includes(stage))return;
 if(!points.size){downStage=stage;path=rub=0;beforeY=lastY=p.y;}
 points.set(e.pointerId,p);try{C.setPointerCapture(e.pointerId);}catch{}
 target={x:clamp((p.x-83)/230,.09,.92),y:clamp((p.y-52)/310,.08,.92),force:.94};
 if(stage==='lining'||stage==='found'){
   feel();target.x=clamp((p.x-83)/230,.07,.93);target.y=clamp((p.y-52)/310,.05,.94);
 }
 wake();
};
C.onpointermove=e=>{
 const prev=points.get(e.pointerId);if(!prev)return;
 const p=coord(e);points.set(e.pointerId,p);const dx=p.x-prev.x,dy=p.y-prev.y;
 path+=Math.hypot(dx,dy);lastY=p.y;
 target.x=clamp((p.x-83)/230,.07,.93);target.y=clamp((p.y-52)/310,.05,.94);
 if(stage==='hem'&&points.size===2){rub+=Math.abs(dx)+Math.abs(dy)*.35;hemProgress=clamp(rub/34);if(rub>34)freeHem();}
 wake();
};
function up(e,cancel){
 if(!points.delete(e.pointerId)||points.size)return;
 if(!cancel&&stage==='felt'&&(downStage==='felt'||beforeY-lastY>34||downStage==='hem'&&path>31))extract();
 else target.force=stage==='hem'||stage==='felt'?.55:0;
 wake();
}
C.onpointerup=e=>up(e,false);C.onpointercancel=C.onlostpointercapture=e=>up(e,true);
function displayFields(){
 const conker=mode==='return'&&$('#nut').checked;
 $('#newCoat').hidden=mode!=='new';$('#returnType').hidden=mode!=='return';
 $('#paperFields').hidden=!['new','return'].includes(mode)||conker;
 $('#otherLabel').hidden=mode!=='join';F.hidden=mode==='join';
 $('#send').textContent=T(mode==='join'?'keep both copies':'send it');
 $('#draftCare').hidden=$('#paperFields').hidden||!unsafe($('#note').value+' '+$('#thing').value);
}
function maker(type){
 if(encoding)return;mode=type;basis=book;
 if(type==='return'&&samplePage){basis=sample();basis[1]=newID();basis[5][0][0]=newID();}
 issued=false;activeDraft=null;file=null;
 $('#fabric').value=String(book[2]);$('#memory').checked=!!book[3];$('#nut').checked=false;
 $('#note').value='';$('#thing').value='';$('#topNote').checked=false;$('#other').value='';
 $('#heading').textContent=T(({new:'hide a note',return:'put something back',join:'bring two copies together',pass:'send this coat'})[type]);
 info.replaceChildren();box.hidden=true;box.value='';F.textContent=T('as a video');displayFields();stop();
 $('#privacyHere').append($('#privacy'));lastFocus=document.activeElement;D.showModal();
 (mode==='join'?$('#other'):mode==='pass'?$('#send'):$('#note')).focus();
}
function draft(){
 if(mode==='pass')return basis;if(activeDraft)return activeDraft;
 const conker=mode==='return'&&$('#nut').checked;
 const n=conker?'':bounded($('#note').value,80,'up to 80 letters in the note.');
 if(!n&&!conker)error('a note to tuck in, please.');
 const thing=conker?'':bounded($('#thing').value,24,'up to 24 letters for the little thing.');
 if(unsuitable(thing))error('just a little keepsake, without names or places.');
 const first=mode==='new',id=newID(),gen=first?0:basis[5][basis[5].length-1][1]+1;
 const r=[id,gen,n,thing,Number(!conker&&($('#topNote').checked||unsafe(n+' '+thing)||heavy(n)))];
 const start=first?[1,newID(),Number($('#fabric').value),Number($('#memory').checked),es?1:0,[]]:basis;
 if(start[5].length>=512)error(oversize);
 const out=validate([...start.slice(0,5),[...start[5],r]]);
 toLink(out);activeDraft=out;return out;
}
function remember(out){
 const url=toLink(out);history.replaceState(null,'',url);
 begin(out);issued=true;return url;
}
$('#send').onclick=()=>{
 try{
   if(mode==='join'){
     const out=union(basis,otherCoat($('#other').value));
     remember(out);D.close();$('#notice').textContent=T('both copies are in this coat.');return;
   }
   const p=draft(),url=remember(p);
   G.send(url,{info,box});
 }catch(err){info.textContent=T(err.message||incomplete);}
};
D.addEventListener('input',e=>{
 if(e.target===box)return;
 activeDraft=null;file=null;info.replaceChildren();box.hidden=true;box.value='';F.textContent=T('as a video');displayFields();
});
$('#museum').addEventListener('toggle',()=>{
 $('#care').hidden=!unsafe(row[2]+' '+row[3])&&!($('#museum').open&&book[5].some(r=>unsafe(r[2]+' '+r[3])));
});
$('#make').onclick=()=>maker('new');$('#join').onclick=()=>maker('join');
$('#sound').onclick=()=>soundToggle();
$('#back').onclick=()=>{job?.abort();D.close();};
D.addEventListener('cancel',()=>job?.abort());
D.addEventListener('close',()=>{
 $('#privacyHome').append($('#privacy'));
 if(issued){issued=false;direct();}
 if(lastFocus?.isConnected&&!lastFocus.closest('[hidden]'))lastFocus.focus({preventScroll:true});
 else A.firstElementChild?.focus({preventScroll:true});wake();
});
G.fit(D);
if(es)new MutationObserver(()=>{translate(info);translate(box);}).observe(info,{childList:true,subtree:true});
const options={width:864,height:1080,fps:30};
const movieReady=import('/weightless/movie.js').then(async m=>{
 if((await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}})).ok)filming=m.film;
}).catch(()=>{});
async function shareFile(f){
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}catch(e){if(e.name==='AbortError')return;}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download='pocket.mp4';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function filmKeys(b,r){return ['hall','table','note',GALLERY[b[2]],...filmFinds(b,r).map(o=>o.key)];}
F.onclick=async()=>{
 if(encoding)return;if(file)return shareFile(file);
 let b;try{b=draft();}catch(e){info.textContent=T(e.message);return;}
 const r=mode==='pass'?row:b[5][b[5].length-1];
 const task=job=new AbortController();encoding=true;stop();hush();info.replaceChildren();box.hidden=true;
 const inputs=[...D.querySelectorAll('input,textarea,select,#send,#film')];inputs.forEach(el=>el.disabled=true);
 F.textContent=T('{percent}%',{percent:0});
 try{
   await movieReady;if(!filming){info.textContent=T('this browser can send the link.');return;}
   for(const k of filmKeys(b,r))if(images.has(k)&&!images.get(k).im)images.delete(k);
   if(!(await warm(filmKeys(b,r))).every(Boolean))error("the pictures haven't come through for the film. the link works.");
   await document.fonts?.ready;if(task.signal.aborted)return;
   const result=await filming({...options,seconds:15,signal:task.signal,sound:track(48000,filmFinds(b,r).length?'film':'softFilm'),
     draw:(ctx,t)=>filmFrame(ctx,t,b,r),onProgress:p=>F.textContent=T('{percent}%',{percent:Math.round(p*100)})});
   if(!task.signal.aborted)file=new File([result.blob],'pocket.mp4',{type:'video/mp4'});
 }catch(e){if(!task.signal.aborted)info.textContent=T(e.message==="the pictures haven't come through for the film. the link works."?e.message:"the film couldn't finish. the link works.");}
 finally{inputs.forEach(el=>el.disabled=false);job=null;encoding=false;F.textContent=T(file?'send the video':'as a video');wake();}
};
function openLocation(){
 job?.abort();if(D.open)D.close();$('#notice').textContent='';
 if(location.hash||/\/you(?:\/|$)/.test(location.pathname)){
   try{begin(readHash(location.hash));return;}catch{$('#notice').textContent=T("part of this link is missing. here's one anyway.");}
 }
 begin(sample(),true);
}
addEventListener('hashchange',openLocation);
G.nap(()=>{hidden=true;points.clear();hush();stop();},gap=>{hidden=false;since+=gap;zoomStart+=gap;if(arc)arc.start+=gap;wake();});
document.addEventListener('click',()=>{if(soundOn&&!ac&&!encoding){try{ac=new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{});}catch{}}},{capture:true});
noMotion.addEventListener?.('change',wake);
document.fonts?.load('400 17px Jost').then(wake).catch(()=>{});
openLocation();
window.pocket={seconds:15,draw:async(ctx,t)=>{
 const b=sample(),r=b[5][0],wide=ctx.canvas.width>ctx.canvas.height;
 if(!(await warm(wide?['wool']:filmKeys(b,r))).every(Boolean))error("the pictures haven't come through for the film. the link works.");
 if(wide)poster(ctx);else filmFrame(ctx,Number(t)||0,b,r);
}};
})();