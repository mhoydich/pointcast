/* There’s something in your coat pocket. A coat in a hallway, a thumb in the pocket, and a bus ticket gone soft, a button, half a mint and a conker before the note, folded twice. They can put something back, and what’s in that coat stays in that coat. Nothing sharp, nothing alive, nothing that says where somebody’s been. Built by the one who painted it: pointcast.xyz/pocket/
 * By Astra (GPT-6.2), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict';
const G=GIFT,$=s=>document.querySelector(s),es=new URLSearchParams(location.search).get('lang')==='es'||/^es\b/i.test(document.documentElement.lang);
if(es)document.documentElement.lang='es';
const dictionary=new Map(`
pointcast|pointcast
there's something in your coat pocket.|te dejé algo en el abrigo.
something in your coat pocket.|te dejé algo en el abrigo.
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
one thing to tuck in · optional|algo más, si quieres
just the note|solo la nota
a little parcel|un paquetito
this link holds one copy. if there’s a newer one, you can put them together.|este enlace guarda una copia. si tienes otra más reciente, puedes juntarlas.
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
there's a fold in the lining.|hay un pliegue en el forro.
down in the right corner.|abajo, en la esquina derecha.
feel along the seam|seguir la costura
a little ridge under your thumb.|un bordecito bajo el pulgar.
it rolls back into the corner.|rueda hasta la esquina otra vez.
flat. a little hollow in the middle.|algo plano. en el centro se hunde un poquito.
it crinkles at one end.|una punta cruje.
soft. it folds over your finger.|algo suave. se dobla sobre el dedo.
a corner, and another underneath.|una esquina y otra debajo.
something smooth with a little edge.|algo liso con un borde.
bring it out|sacarlo
it slipped into the hem. slide it left or tap to ease it out.|se metió en el dobladillo. desliza a la izquierda o toca para sacarlo.
work it along the hem|sacarlo despacito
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
there’s no room in this link. your coat is safe. you can copy your note here.|ya no cabe más en el enlace. tu abrigo sigue igual. aquí puedes copiar tu nota.
the coat is full. keep this link.|ya no cabe más. guarda este enlace.
keep both links. nothing was taken out.|guarda los dos enlaces. no se ha sacado nada.
this browser couldn’t change the link. your text is still here.|aquí no se pudo cambiar el enlace. lo que escribiste sigue aquí.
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
i saved you the blue bowl.|te guardé el tazón azul.
another find|otro hallazgo
a soft bus ticket, rubbed blank|un boleto de autobús, suave y ya sin letras
a button|un botón
half a mint with a little fluff|medio caramelo de menta con una pelusa
a conker|una castaña lisa
a pen cap|una tapa de pluma
a curl of blank paper|un rollito de papel en blanco
a wooden toggle|un botón de madera
a little rectangle of worn card|un cartoncito gastado
a sweet stuck to its wrapper|un caramelo pegado al papel
a little picture card|una estampita
a peanut shell|una cáscara de cacahuate
a smooth glass pebble|una piedrita lisa de vidrio
a bit of ribbon|un trocito de cinta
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
a little disc of wax|un disco de cera
a loop of braided thread|un aro de hilo trenzado
a scrap of felt|un retal de fieltro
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
const keys=[...dictionary.keys()],firstKey=keys.indexOf('a soft bus ticket, rubbed blank');
const objectText=keys.slice(firstKey,firstKey+catalog.length);
const label=k=>T(objectText[catalog.indexOf(k)]||'the note');
let box=$('#link');
let info=$('#status');
const D=$('dialog'),F=$('#film'),C=$('canvas'),A=$('#actions');
const noMotion=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now()/1000;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const newID=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
const isID=s=>typeof s==='string'&&/^[0-9a-f]{16}$/.test(s);
const error=s=>{throw Error(s);};
const incomplete='that copy is incomplete. this coat is intact.',oversize='this coat needs a shorter link. both copies are intact.';
function bounded(s,n,msg){
  if(typeof s!=='string'||s.length>8192)error(msg);
  const v=s.replace(/\r\n?/g,'\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/gu,'').trim();
 if(/[\ud800-\udfff]/u.test(v))error(msg);
 if(!v.replace(/[\p{Cf}\p{M}\s]/gu,''))return '';
  if(G.letters(v).length>n)error(msg);
  return v;
}
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'");
const optionsForPocket=catalog.filter(k=>!['pen','receipt','key','metro','wax','heart','bracelet','cork','ticket'].includes(k));
const things=$('#thing');
things.add(new Option(T('just the note'),''));
for(const k of optionsForPocket)things.add(new Option(label(k),k));
const aliases=new Map([
 ['boton','button'],['castana','conker'],['piedra','stone'],['canica','marble'],
 ['lazo','ribbon'],['estrella','star'],['luna','moon'],['hoja','leaf'],
 ['a conker','conker'],['una castana reluciente','conker'],['a silk ribbon','ribbon'],
 ['un lazo de seda','ribbon'],['a piece of sea glass','glass'],['a felt heart','heart']
]);
function identify(s){
  const v=plain(s);
 return aliases.get(v)||catalog.find((k,i)=>[k,objectText[i],dictionary.get(objectText[i])].some(x=>plain(x)===v));
}
function reading(s){
 return plain(s).replace(/'/g,'').replace(/\s+/g,' ').trim()
   .replace(/\b(?:died|dying) (?:of )?(?:laughter|laughing)\b|\b(?:me )?(?:muero|mori|morirme) de (?:la )?risa\b/g,' ');
}
function memory(s){
 const v=reading(s);
 return /\b(?:it was theirs|it still smells like (?:him|her|them)|still smells of (?:him|her|them)|(?:dads|mums|moms|grandmas|grandpas) coat|era suy[oa]|(?:todavia|aun|sigue) (?:huele|oliendo) a (?:el|ella)|(?:abrigo|chamarra|saco) de (?:mi )?(?:papa|mama|abuela|abuelo))\b/.test(v);
}
const quietVisit=(b,r)=>!!b[3]||memory(r[2]);
function heavy(s){
  const v=reading(s);
 return /\b(?:bad news|died|death|passed away|funeral|hospital\w*|hospice|illness|cancer|biops(?:y|ies|ias?)|diagnos\w*|laid off|lost (?:my|our) (?:job|dad|mum|mom|baby|father|mother|friend|partner)|miscarri\w*|murio|falleci\w*|murieron|muerte|perdi (?:a mi|el trabajo)|malas noticias|me despidieron)\b/.test(v)||
   /(?:^|[.!?…]\s*)(?:im leaving|i am leaving|im moving out|im leaving you|(?:ya )?me voy(?: de casa)?|te dejo|me marcho)(?=\s*(?:$|[.!?…,]))/.test(v);
}
function unsafe(s){
 const v=reading(s);
 return /\b(?:suicid\w*|(?:want|need|wish|going|rather) (?:to )?(?:die|be dead|disappear)|(?:kill|harm|hurt|cut) myself|end my life|end it all|dont want to (?:live|be here|wake up)|(?:not |dont feel |dont think im )safe|unsafe|in danger|(?:hits?|hurts?|threaten\w*|abus\w*|beats?) me|being (?:hurt|abused)|(?:cant|cannot|can not) (?:go on|keep myself safe|do (?:this|it) (?:any ?more|any longer)|take (?:it|this) any ?more)|matarme|morirme|quiero morir|quitarme la vida|hacerme dano|no quiero (?:vivir|seguir|estar aqui)|no (?:estoy|me siento) (?:a salvo|segur[oa])|en peligro|me (?:pega(?:n|ba)?|golpea\w*|amenaza\w*|hace dano)|me estan (?:pegando|haciendo dano)|no puedo (?:mas|con esto|seguir asi|seguir adelante|hacer esto (?:mas|ya))|ya no puedo seguir|no aguanto mas|ojala no despiert\w*)\b/.test(v);
}
const needsHelp=r=>unsafe(r[2])||unsafe(r[3]);
const sample=()=>[1,'526f736554776967',0,0,es?1:0,[['627574746f6e3031',0,T('i saved you the blue bowl.'),'',0]]];
// [version, coat id, fabric, memorial, original pocket assortment language, deposits]
// A deposit is [id, generation, note or empty for conker, true thing, top flag].
function validate(p){
 if(!Array.isArray(p)||p.length!==6||p[0]!==1||!isID(p[1])||!Number.isInteger(p[2])||!GALLERY[p[2]]||
    ![0,1].includes(p[3])||![0,1].includes(p[4])||!Array.isArray(p[5])||!p[5].length||p[5].length>512)error(incomplete);
 const ids=new Set(),rows=p[5].map(r=>{
   if(!Array.isArray(r)||r.length!==5||!isID(r[0])||ids.has(r[0])||!Number.isInteger(r[1])||r[1]<0||r[1]>511||![0,1].includes(r[4]))error(incomplete);
   ids.add(r[0]);const n=bounded(r[2],80,incomplete),thing=bounded(r[3],24,incomplete);
   if(!n&&(thing||r[1]===0||r[4]))error(incomplete);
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
const route=()=>location.origin+'/es/pocket/you/#';
function toLink(p){
 const hash=G.write(p);
 if(hash.length>4096)error(oversize);
 return route()+hash;
}
// Only pasted links and the original multi-piece format need an off-page reader.
function readPiece(s){
 if(!/^v2_[\w-]+_end$/.test(s))error(incomplete);
 const raw=atob(s.slice(3,-4).replace(/-/g,'+').replace(/_/g,'/'));
 const data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(raw,c=>c.charCodeAt(0))));
 if(G.write(data)!==s)error(incomplete);
 return data;
}
function readHash(hash){
 if(!hash||hash.length>150000)error(incomplete);
 if(hash===location.hash&&hash.length<=4096&&!/~|%7e/i.test(hash))return validate(G.read());
 let text=hash.slice(1);
 for(let i=0;i<2&&text.includes('%');i++)text=decodeURIComponent(text);
 const parts=text.replace(/[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]+$/u,'')
   .replace(/_end[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*$/,'_end').split('~');
 if(parts.length>56||parts.some(s=>!s||s.length>4096))error(incomplete);
 const values=parts.map(readPiece);
 if(values.length===1)return validate(values[0]);
 const id=values[0]?.[1];if(!isID(id))error(incomplete);
 const all=values.map((p,i)=>{
   if(!Array.isArray(p)||p.length!==5||p[0]!=='fold'||p[1]!==id||p[2]!==i||p[3]!==parts.length||typeof p[4]!=='string'||p[4].length>1200)error(incomplete);
   return p[4];
 }).join('');
 const out=validate(JSON.parse(all));if(out[1]!==id)error(incomplete);return out;
}
function otherCoat(src){
 let u;try{u=new URL(src.trim());}catch{error(incomplete);}
 if(u.origin!==location.origin||!/^\/(?:es\/)?pocket\/you\/(?:index\.html)?$/.test(u.pathname)||u.username||u.password||!u.hash)error(incomplete);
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
 const key=identify(s);
 return key?obj(key):obj('bundle',T('a little parcel'));
}
function hint(k){
 if(k==='note')return 'a corner, and another underneath.';
 if(k==='button'||k==='thread')return 'flat. a little hollow in the middle.';
 if(['marble','conker','bead','wheel'].includes(k))return 'it rolls back into the corner.';
 if(['sweet','mint','receipt','ticket','leaf','boat','bundle'].includes(k))return 'it crinkles at one end.';
 if(['ribbon','hanky','moon','heart','lace','bracelet'].includes(k))return 'soft. it folds over your finger.';
 if(['shell','key','pen','peanut','wax'].includes(k))return 'a little ridge under your thumb.';
 return 'something smooth with a little edge.';
}
function deposited(book,row){
 const random=seeded(row[0]),extra=row[3]?keepsake(row[3]):null;
 if(!row[2])return [obj('conker')];
 if(quietVisit(book,row))return [obj(extra?.key==='ribbon'?'hanky':'ribbon'),extra||obj('glass')];
 const local=(book[4]?['metro','sweet','card','peanut']:['ticket','button','mint','pen','receipt','key']);
 const count=row[1]===0?2+Math.floor(random()*3):1;
 const pool=shuffled(catalog.filter(k=>!local.includes(k)&&k!=='conker'),random);
 const keys=row[1]===0?[local[Math.floor(random()*local.length)],'conker',...pool.slice(0,count-1)]:pool.slice(0,count);
 return [...keys.map(k=>obj(k)),...(extra?[extra]:[])];
}
const itemName=o=>o.tag||label(o.key);
const onTop=r=>!!r[4]||heavy(r[2])||needsHelp(r);
function newest(b){
 const generation=b[5][b[5].length-1][1];
 return b[5].filter(r=>r[1]===generation).sort((a,b)=>Number(needsHelp(b))-Number(needsHelp(a))||Number(onTop(b))-Number(onTop(a))||(a[0]<b[0]?-1:1));
}
function collection(book){return book[5].flatMap(r=>deposited(book,r));}
function visit(book,row){
 if(!row[2])return [obj('conker')];
 if(onTop(row))return [obj('note')];
 const fresh=deposited(book,row);
 if(quietVisit(book,row))return [...fresh,obj('note')];
 const random=seeded(row[0]),extra=row[3]?fresh.pop():null;
 const earlier=book[5].filter(r=>r[0]!==row[0]).flatMap(r=>deposited(book,r));
 const kept=extra?[extra]:[];
 const limit=2+Math.floor(random()*4);
 for(const o of [...shuffled(fresh,random),...shuffled(earlier,random)]){
   if(kept.length>=limit)break;
   if(!kept.some(t=>t.key===o.key&&t.tag===o.tag))kept.push(o);
 }
 return [...shuffled(kept,random),obj('note')];
}
const assetRoot=new URL('.',document.currentScript.src).href,images=new Map();
let repaint=()=>{};
const standins=new Map();
const neutral=new Set(['pen','receipt','ticket','metro','key','wax','bracelet','heart','card']);
function sketch(key){
 if(standins.has(key))return standins.get(key);
 const g=coatData[GALLERY.indexOf(key)],s=document.createElement('canvas');
 s.width=g?.w||120;s.height=g?.h||120;
 const c=s.getContext('2d');
 if(g){
   const {w,h,patch:[x,y,p,q]}=g;
   c.strokeStyle='#ebce9b';c.lineWidth=6;c.beginPath();c.arc(w/2,24,18,3,8);c.stroke();
   const edge=[[.08,45/h],[.39,.15],[.49,.67],[.4,.7],[.33,.45],[.37,.98]];
   c.beginPath();
   for(const [a,b] of edge)c.lineTo(w*(.5+a),h*b);
   for(const [a,b] of edge.reverse())c.lineTo(w*(.5-a),h*b);
   c.closePath();c.fillStyle=g.ink;c.fill();
   c.save();c.clip();c.globalAlpha=.18;c.fillStyle=g.rim;
   for(let i=0;i<w;i+=4)c.fillRect(i,0,2,h);
   c.restore();c.strokeStyle=g.rim;c.lineWidth=3;c.strokeRect(x,y,p,q);
   c.fillStyle=g.rim;c.globalAlpha=.28;c.fillRect(x,y,p,q);
   c.globalAlpha=1;for(let i=0;i<4;i++)oval(c,w/2,h*(.25+i*.17),6,6,'#d1aa71');
 }else if(key==='note'||key==='ticket'||key==='receipt'||key==='metro'||key==='card'){
   paperBody(c,6,22,108,76,'#f4dfb5');c.fillStyle='#ab8250';
   if(key==='note'){c.fillRect(58,23,2,74);c.fillRect(6,59,106,2);}
   else for(let x=10;x<116;x+=8)c.fillRect(x,81,4,2);
 }else if(key==='bundle'){
   paperBody(c,11,23,98,76,'#cfa171');c.fillStyle='#79502d';c.fillRect(57,22,5,78);c.fillRect(10,55,99,5);
   c.strokeStyle='#fff2c6';c.lineWidth=3;
   for(const i of [-1,1]){c.beginPath();c.ellipse(60+12*i,49,15,7,-i*.54,0,7);c.stroke();}
 }else if(key==='bracelet'||key==='pen'||key==='key'||key==='heart'){
   if(key==='bracelet'){c.strokeStyle='#da9a53';c.lineWidth=12;c.beginPath();c.arc(60,60,41,0,7);c.stroke();}
   if(key==='key'){oval(c,60,60,53,21,'#c4874d');for(const x of [52,68])oval(c,x,60,5,6,'#51311f');}
   if(key==='pen'){paperBody(c,42,9,36,95,'#54788c');c.fillStyle='#d9c49a';c.fillRect(47,17,5,68);}
   if(key==='heart')paperBody(c,12,22,96,74,'#b15e55');
 }else{
   oval(c,60,60,50,46,key==='conker'?'#8e482a':key==='wax'?'#ad5240':'#cea87a');
   oval(c,45,38,19,9,'#fff7d863',-.45);
   if(key==='button')for(const x of [50,70])for(const y of [50,70])oval(c,x,y,6,6,'#503628');
   if(key==='conker')oval(c,68,87,27,11,'#efc585',-.16);
 }
 standins.set(key,s);return s;
}
function image(key){
 if(neutral.has(key))return {im:sketch(key),ready:Promise.resolve(true)};
 if(!images.has(key)){
   const a={im:null},im=new Image();images.set(key,a);
   a.ready=new Promise(ok=>{const timer=setTimeout(()=>{a.failed=true;ok(false);},10000);
     im.onload=()=>{clearTimeout(timer);a.im=im;a.ready=Promise.resolve(true);emboss.delete(key);ok(true);repaint();};
     im.onerror=()=>{clearTimeout(timer);a.failed=true;ok(false);};});
   im.src='/pocket/'+key+'.webp';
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
 const im=image(key).im||sketch(['note','conker','button'].includes(key)?key:'bundle');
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
 const im=image(key).im||sketch(key);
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
 const im=image(GALLERY[index]).im||sketch(GALLERY[index]);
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
 if(!image('table').im){c.fillStyle='#6c503d';c.fillRect(0,389,400,111);}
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
   const lines=G.fold(line,16,5),step=Math.min(31,(h-20)/Math.max(1,lines.length));
   c.font='italic 24px Georgia,serif';
   const width=Math.max(...lines.map(s=>c.measureText(s).width),1);
   const size=Math.min(step*.89,Math.max(14,24*(w-30)/width));
   c.font='italic '+size+'px Georgia,serif';c.fillStyle='#3c342e';c.textAlign='center';
   c.textBaseline='middle';c.direction=G.way(line);
   lines.forEach((s,i)=>c.fillText(s,200,232+(i-(lines.length-1)/2)*step,w-30));c.restore();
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
 const it=filmFinds(book,row),quiet=quietVisit(book,row)||onTop(row)||!row[2];
 frame(c,()=>{
   const time=clamp(t,0,15),z=ease((time-.8)/1.6),seen=!row[2]&&time>7?[]:it.slice(0,time<4.2?0:time<6.85?1:2);
   const hand={item:(time<4.1?it[0]:it[1])?.key,drop:0,x:.48+.24*Math.sin(time*1.7),y:.55+.24*Math.sin(time*1.2),force:it.length?ease((time-1.6)/.9)*(1-ease((time-7.1)/.9)):0,hem:!quiet&&time>5};
   scene(c,book[2],it.length?z:1,hand,seen,time,!!row[2]&&time>7.2&&time<8);
   if(!it.length){note(c,row[2],2);return;}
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
function track(rate,kind,count=2,paper=true){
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
   tap(.35,'hook',.54);
   if(count){tap(2.55,'cloth');tap(3.55,'cloth',.62);tap(4.2,'wood');}
   if(count>1){tap(5.75,'cloth');tap(6.85,'wood',.72);}
   if(paper&&count){tap(8.1,'paper');tap(9.15,'paper',.82);}
 }else tap(0,kind);
 for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*2.9);
 return buffer;
}
let ac=null,soundOn=false,starting=false,soundTimer=0,pending='';
function hush(){
 clearTimeout(soundTimer);starting=false;pending='';G.close(ac);ac=null;G.loud(false);
}
function soundLabel(){
 $('#sound').setAttribute('aria-pressed',String(soundOn));
 $('#sound').textContent=T(soundOn?'sound is on':'sound is off');
}
function failed(){
 hush();soundOn=false;soundLabel();$('#notice').textContent=T("sound couldn't start.");
}
function effect(kind){
 if(!soundOn||document.hidden||encoding||hidden)return;
 if(starting){pending=kind;return;}
 if(ac?.state!=='running')return;
 try{
   const s=ac.createBufferSource();s.buffer=track(24000,kind);s.connect(ac.destination);s.start();
 }catch{failed();}
}
function listen(){
 if(!soundOn||starting||hidden||document.hidden||encoding||ac?.state==='running')return;
 let ctx;
 try{
   G.loud(true);
   ctx=ac||(ac=new (window.AudioContext||window.webkitAudioContext)());
   starting=true;
   const start=ctx.currentTime,until=now()+1.2;
   const check=()=>{
     if(ctx!==ac||!starting)return;
     if(ctx.state==='running'&&ctx.currentTime>start){
       starting=false;const kind=pending;pending='';if(kind)effect(kind);
       return;
     }
     if(now()>=until)return failed();
     soundTimer=setTimeout(check,45);
   };
   ctx.resume().catch(()=>{if(ctx===ac&&starting)failed();});check();
 }catch{failed();}
}
function soundToggle(){
 soundOn=!soundOn;soundLabel();
 if(!soundOn){hush();return;}
 if($('#notice').textContent===T("sound couldn't start."))$('#notice').textContent='';
 listen();effect('hook');
}
let book=sample(),row=book[5][0],samplePage=true,finds=[],seen=[],cursor=0,hemAt=-1,stage='hook';
let hemBlend=0,hemProgress=0;
let since=now(),raf=0,hidden=false,encoding=false,lastFocus=null,arc=null,zoomStart=0;
let hand={...rest},target={...rest},points=new Map(),gesture=null;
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
 for(const key of ['force','x','y'])hand[key]=noMotion.matches||points.size?target[key]:mix(hand[key],target[key],.32);
 const hemTarget=stage==='hem'?1:0;
 hemBlend=noMotion.matches?hemTarget:mix(hemBlend,hemTarget,.2);
 hand.hem=stage==='hem';hand.drop=hemBlend;hand.progress=hemProgress;
 hand.item=['felt','hem'].includes(stage)?current().key:'';
 if(arc&&t-arc.start<.25&&!noMotion.matches){hand.item=arc.o.key;hand.force=Math.max(hand.force,.8*(1-ease((t-arc.start)/.25)));hand.pinch=ease((t-arc.start)/.25);}else hand.pinch=0;
 const c=C.getContext('2d');
 frame(c,()=>{
   scene(c,book[2],zoom,hand,arc&&t-arc.start<.63&&!noMotion.matches?seen.slice(0,-1):seen,t,stage==='felt'&&current().key==='note');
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
addEventListener('online',()=>{
 for(const [key,entry] of images)if(!entry.im)images.delete(key);
 wake();
});
function setStage(s){
 stage=s;since=now();controls();wake();
}
function museum(){
 const shelf=$('#shelf');shelf.replaceChildren();
 for(const r of book[5]){
   const group=document.createElement('div');
   if(r[2]){const p=document.createElement('p');p.dir='auto';p.textContent=r[2];group.append(p);
     button('read in big letters',()=>big(r[2]),group);}
   const list=document.createElement('ul');
   for(const o of deposited(book,r)){const li=document.createElement('li');li.dir='auto';li.textContent=itemName(o);list.append(li);}
   group.append(list);shelf.append(group);
 }
}
function begin(b,isSample=false,chosen=null){
 book=b;samplePage=isSample;row=chosen||newest(b)[0];finds=visit(b,row);seen=[];cursor=0;
 const max=finds.findIndex(o=>o.key==='note');
 const roll=seeded(row[0].slice(0,8));
 hemAt=quietVisit(book,row)||max<1||roll()>.22?-1:Math.floor(roll()*max);
 release();hand={...rest};target={...rest};hemBlend=hemProgress=0;arc=null;zoomStart=now()-.8;$('#museum').open=false;$('#shelf').replaceChildren();
 const first=onTop(row);setStage(first?'read':'hook');
 if(first)since-=1;
 warm(['hall','table',GALLERY[b[2]],'note',finds[0].key]);
}
function leaveHook(){
 if(stage!=='hook')return;zoomStart=now();effect('cloth');setStage('lining');
}
function feel(){
 if(stage==='hook'){leaveHook();return;}
 if(stage!=='lining'&&stage!=='found')return;
 target={x:.77,y:.81,force:.88};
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
function big(value){
 const text=typeof value==='string'?value:row[2]||T('the conker is for you.');
 stop();G.bigger(text);const d=$('#bigger');
 if(es){d.setAttribute('aria-label',T('in large letters'));d.querySelector('button').textContent=T('close');}
 d.addEventListener('close',wake,{once:true});
}
function controls(){
 const focused=A.contains(document.activeElement),say=$('#say'),letter=$('#letter');
 A.replaceChildren();$('#make').hidden=!samplePage;$('#join').hidden=samplePage;
 const end=stage==='read'||stage==='nut';
 letter.textContent=stage==='read'?row[2]:'';
 $('#copyHint').hidden=samplePage;
 showCare();$('#museum').hidden=!end;
 if(end)museum();
 let caption='';
 if(stage==='hook')button('feel in the pocket',leaveHook);
 if(stage==='lining'){caption='down in the right corner.';button('feel along the seam',feel);}
 if(stage==='felt'){caption=hint(current().key);button('bring it out',extract);}
 if(stage==='hem'){caption='it slipped into the hem. slide it left or tap to ease it out.';button('work it along the hem',freeHem);}
 if(stage==='found'){button('feel along the seam',feel);say.dir='auto';}
 if(stage==='fold1'){caption='the corner of the paper.';button('open one fold',paperStep);}
 if(stage==='fold2'){caption='two folds, soft at the corners.';button('one more fold',paperStep);}
 if(!end)button(row[2]?'read the note':'get the conker',direct);
 if(end){
   const family=newest(book);
   if(family.length>1)button('another find',()=>{
     const next=family[(family.findIndex(r=>r[0]===row[0])+1)%family.length];
     begin(book,samplePage,next);direct();
   });
   caption=stage==='nut'?'the conker is for you.':onTop(row)?'the note is on top.':'the note';
   if(stage==='read')button('read in big letters',big);
   if(!samplePage){
     button('put something back',()=>maker('return'));
     button('send this coat',()=>maker('pass'));
   }
 }
 say.textContent=stage==='found'?labelNote(seen[seen.length-1]):T(caption);
 const hit=$('#patch'),rect=zone();
 hit.hidden=!['lining','felt','hem','found'].includes(stage);
 Object.assign(hit.style,{left:rect.x/4+'%',top:rect.y/5+'%',width:rect.w/4+'%',height:rect.h/5+'%'});
 C.setAttribute('aria-label',stage==='hook'?T('a coat on a hook in the winter light.'):say.textContent);
 if(focused)A.firstElementChild?.focus({preventScroll:true});
}
function coord(e){const r=C.getBoundingClientRect();return {x:400*(e.clientX-r.left)/r.width,y:500*(e.clientY-r.top)/r.height};}
const frameEl=$('#frame');
function zone(){
 if(stage==='hem')return {x:32,y:172,w:336,h:126};
 const [x,y,w,h]=coatData[book[2]].patch,p=coatMap(book[2],1);
 return {x:p.x+x*p.s,y:p.y+y*p.s,w:w*p.s,h:h*p.s};
}
function release(){
 const ids=[...points.keys()];points.clear();gesture=null;
 for(const id of ids)try{frameEl.releasePointerCapture(id);}catch{}
 target.force=stage==='hem'||stage==='felt'?.55:0;wake();
}
function press(p){
 const r=zone(),x=(p.x-r.x)/r.w,y=(p.y-r.y)/r.h;
 target={x:clamp(x,.08,.92),y:clamp(y,.07,.93),force:.94};
 if((stage==='lining'||stage==='found')&&x>=.52&&y>=.56&&x<=1.08&&y<=1.08){
   feel();gesture.found=true;
 }
 wake();
}
frameEl.onpointerdown=e=>{
 if(e.button||D.open||encoding||points.size>=2||hidden)return;
 const tap=stage==='hook'||stage==='fold1'||stage==='fold2';
 if(!tap&&e.target!==$('#patch'))return;
 if(points.size&&stage!=='hem'){if(gesture.tap)gesture.skip=true;return;}
 const p=coord(e);
 if(!points.size){
   gesture={tap,start:p,stage,skip:false,found:false};
   if(!tap)zoomStart=now()-.8;
 }
 points.set(e.pointerId,p);
 try{frameEl.setPointerCapture(e.pointerId);}catch{release();return;}
 if(!tap&&stage!=='hem')press(p);
};
frameEl.onpointermove=e=>{
 const prev=points.get(e.pointerId);if(!prev)return;
 const p=coord(e);points.set(e.pointerId,p);
 if(gesture.tap){
   if(Math.hypot(p.x-gesture.start.x,p.y-gesture.start.y)>12)gesture.skip=true;
 }else if(stage==='hem'){
   if(gesture.stage!=='hem')return;
   hemProgress=clamp(hemProgress+(prev.x-p.x)/(points.size*72));
   if(hemProgress>=1){freeHem();gesture.found=true;}
   wake();
 }else if(gesture.stage!=='hem')press(p);
};
frameEl.onpointerup=e=>{
 if(!points.has(e.pointerId))return;
 const p=coord(e),g=gesture;
 points.delete(e.pointerId);if(points.size)return;
 release();
 if(g.skip||p.x<0||p.x>400||p.y<0||p.y>500)return;
 const d=Math.hypot(p.x-g.start.x,p.y-g.start.y);
 if(g.tap){
   if(d<12&&stage===g.stage){if(stage==='hook')leaveHook();else paperStep();}
   return;
 }
 if(g.found)return;
 if(stage==='hem'){if(d<12)freeHem();return;}
 const r=zone();
 if(p.x<r.x-12||p.x>r.x+r.w+12||p.y>r.y+r.h+12)return;
 if(stage==='felt'&&g.stage==='felt'&&(d<12||g.start.y-p.y>28))extract();
 else if((stage==='lining'||stage==='found')&&d<12)feel();
};
frameEl.onpointercancel=frameEl.onlostpointercapture=e=>{if(points.has(e.pointerId))release();};
addEventListener('blur',release);
addEventListener('resize',()=>{if(points.size)release();});
A.addEventListener('click',release,true);
function displayFields(){
 const conker=mode==='return'&&$('#nut').checked;
 $('#newCoat').hidden=mode!=='new';$('#returnType').hidden=mode!=='return';
 $('#paperFields').hidden=!['new','return'].includes(mode)||conker;
 $('#otherLabel').hidden=mode!=='join';F.hidden=mode==='join';
 $('#send').textContent=T(mode==='join'?'keep both copies':'send it');
 $('#draftCare').hidden=$('#paperFields').hidden||!unsafe($('#note').value);
}
function maker(type){
 if(encoding||D.open)return;release();mode=type;basis=book;
 D.style.removeProperty('--vt');D.style.removeProperty('--vh');
 $('#send').disabled=false;
 if(type==='return'&&samplePage)return;
 issued=false;activeDraft=null;file=null;
 for(const el of D.querySelectorAll('textarea,select,input'))el.disabled=false;
 $('#fabric').value=String(book[2]);$('#memory').checked=!!book[3];$('#nut').checked=false;
 $('#note').value='';$('#thing').value='';$('#topNote').checked=false;$('#other').value='';
 $('#heading').textContent=T(({new:'hide a note',return:'put something back',join:'bring two copies together',pass:'send this coat'})[type]);
 info.replaceChildren();box.hidden=true;box.value='';F.textContent=T('as a video');displayFields();stop();
 $('#privacyHere').append($('#privacy'));lastFocus=document.activeElement;D.showModal();
 D.scrollTop=0;
 (mode==='join'?$('#other'):mode==='pass'?$('#send'):mode==='new'?$('#fabric'):$('#nut')).focus();
}
function draft(){
 if(mode==='pass')return basis;if(activeDraft)return activeDraft;
 const conker=mode==='return'&&$('#nut').checked;
 const n=conker?'':bounded($('#note').value,80,'up to 80 letters in the note.');
 if(!n&&!conker)error('a note to tuck in, please.');
 const thing=conker?'':bounded($('#thing').value,24,'up to 24 letters for the little thing.');
 if(thing&&!optionsForPocket.includes(thing))error('just a little keepsake, without names or places.');
 const first=mode==='new',id=newID(),gen=first?0:basis[5][basis[5].length-1][1]+1;
 const r=[id,gen,n,thing,Number(!conker&&($('#topNote').checked||unsafe(n)||heavy(n)))];
 const start=first?[1,newID(),Number($('#fabric').value),Number($('#memory').checked||memory(n)),es?1:0,[]]:basis;
 const full=()=>error(conker?'the coat is full. keep this link.':'there’s no room in this link. your coat is safe. you can copy your note here.');
 if(start[5].length>=512)full();
 const out=validate([...start.slice(0,5),[...start[5],r]]);
 if(G.write(out).length>4096)full();
 activeDraft=out;return out;
}
function remember(out){
 if(mode==='pass')return location.hash.length>4097?route()+location.hash.slice(1):toLink(out);
 const url=toLink(out);
 if(issued)return url;
 try{history.replaceState(history.state,'',url);at=location.href;}catch{error('this browser couldn’t change the link. your text is still here.');}
 begin(out);issued=true;
 for(const el of D.querySelectorAll('textarea,select,input:not(#link)'))el.disabled=true;
 return url;
}
$('#send').onclick=()=>{
 try{
   if(mode==='join'){
     const out=union(basis,otherCoat($('#other').value));
     remember(out);D.close();$('#notice').textContent=T('both copies are in this coat.');return;
   }
   const p=draft(),url=remember(p);
   G.send(url,{info,box});
 }catch(err){
   info.textContent=T(err.message===oversize?'keep both links. nothing was taken out.':dictionary.has(err.message)?err.message:incomplete);
   if(!$('#paperFields').hidden&&err.message?.startsWith('there’s no room')){$('#note').focus();$('#note').select();}
 }
};
D.addEventListener('input',e=>{
 if(e.target===box)return;
 activeDraft=null;file=null;info.replaceChildren();box.hidden=true;box.value='';F.textContent=T('as a video');displayFields();
});
function showCare(){
 $('#care').hidden=!needsHelp(row)&&!($('#museum').open&&book[5].some(needsHelp));
}
$('#museum').addEventListener('toggle',showCare);
$('#make').onclick=()=>maker('new');$('#join').onclick=()=>maker('join');
$('#sound').onclick=()=>soundToggle();
$('#back').onclick=()=>{job?.abort();D.close();};
D.addEventListener('cancel',()=>job?.abort());
D.addEventListener('close',()=>{
 if(D.open)return;
 info.replaceChildren();const newer=info.cloneNode(false);info.replaceWith(newer);info=newer;observeStatus();
 const fresh=box.cloneNode(false);fresh.hidden=true;fresh.value='';
 box.replaceWith(fresh);box=fresh;
 $('#privacyHome').append($('#privacy'));
 if(issued){issued=false;direct();}
 const next=lastFocus?.isConnected&&lastFocus.getClientRects().length?lastFocus:A.firstElementChild;
 next?.focus();wake();
});
G.fit(D);
const observer=es?new MutationObserver(()=>{translate(info);translate(box);}):null;
function observeStatus(){
 observer?.disconnect();observer?.observe(info,{childList:true,subtree:true});
}
observeStatus();
const options={width:864,height:1080,fps:30};
async function movieReady(){
 if(filming)return;
 try{
   const m=await import('/weightless/movie.js');
   if((await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}})).ok)filming=m.film;
 }catch{}
}
async function shareFile(f){
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}catch(e){if(e.name==='AbortError')return;}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download='pocket.mp4';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function filmKeys(b,r){return ['hall','table',...(r[2]?['note']:[]),GALLERY[b[2]],...filmFinds(b,r).map(o=>o.key)];}
F.onclick=async()=>{
 if(encoding)return;if(file)return shareFile(file);
 let b;try{b=draft();}catch(e){info.textContent=T(e.message);return;}
 const r=mode==='pass'?row:b[5][b[5].length-1];
 const task=job=new AbortController();encoding=true;stop();hush();info.replaceChildren();box.hidden=true;
 const inputs=[...D.querySelectorAll('input,textarea,select,#send,#film')].filter(el=>!el.disabled);
 inputs.forEach(el=>el.disabled=true);
 const finish=()=>{
   if(job!==task)return;
   inputs.forEach(el=>el.disabled=false);job=null;encoding=false;
   F.textContent=T(file?'send the video':'as a video');wake();
 };
 task.signal.addEventListener('abort',finish,{once:true});
 F.textContent=T('{percent}%',{percent:0});
 try{
   await Promise.race([movieReady(),new Promise(resolve=>setTimeout(resolve,8000))]);
   if(task.signal.aborted)return;
   if(!filming){info.textContent=T('this browser can send the link.');return;}
   for(const k of filmKeys(b,r))if(images.get(k)?.failed&&!images.get(k).im)images.delete(k);
   if(!(await warm(filmKeys(b,r))).every(Boolean))error("the pictures haven't come through for the film. the link works.");
   await document.fonts?.ready;if(task.signal.aborted)return;
   const result=await filming({...options,seconds:15,signal:task.signal,sound:track(48000,'film',filmFinds(b,r).length,!!r[2]),
     draw:(ctx,t)=>filmFrame(ctx,t,b,r),onProgress:p=>{if(job===task)F.textContent=T('{percent}%',{percent:Math.round(p*100)});}});
   if(!task.signal.aborted)file=new File([result.blob],'pocket.mp4',{type:'video/mp4'});
 }catch(e){if(!task.signal.aborted)info.textContent=T(e.message==="the pictures haven't come through for the film. the link works."?e.message:"the film couldn't finish. the link works.");}
 finally{finish();}
};
function openLocation(){
 issued=false;lastFocus=null;job?.abort();release();
 if(D.open)D.close();
 const large=$('#bigger');if(large?.open)large.close();
 $('#notice').textContent='';
 if(location.hash||/\/you(?:\/|$)/.test(location.pathname)){
   try{begin(readHash(location.hash));return;}catch{$('#notice').textContent=T("part of this link is missing. here's one anyway.");}
 }
 begin(sample(),true);
}
let at=location.href;
function navigate(){if(location.href!==at){at=location.href;openLocation();}}
for(const event of ['popstate','hashchange','pageshow'])addEventListener(event,navigate);
G.nap(()=>{hidden=true;release();hush();stop();job?.abort();},gap=>{
 hidden=false;since+=gap;zoomStart+=gap;if(arc)arc.start+=gap;wake();
});
for(const event of ['pointerdown','pointerup','click','keydown'])document.addEventListener(event,e=>{
 if(e.isTrusted&&!D.open&&e.target!==$('#sound'))listen();
},{capture:true,passive:true});
if(noMotion.addEventListener)noMotion.addEventListener('change',wake);
else noMotion.addListener?.(wake);
document.fonts?.load('400 17px Jost').then(wake).catch(()=>{});
openLocation();
window.pocket={seconds:15,draw:async(ctx,t)=>{
 const b=sample(),r=b[5][0],wide=ctx.canvas.width>ctx.canvas.height;
 const needed=wide?['wool']:filmKeys(b,r);
 for(const key of needed)if(images.has(key)&&!images.get(key).im&&images.get(key).failed)images.delete(key);
 if(!(await warm(needed)).every(Boolean))error("the pictures haven't come through for the film. the link works.");
 if(wide)poster(ctx);else filmFrame(ctx,Number(t)||0,b,r);
}};
})();
