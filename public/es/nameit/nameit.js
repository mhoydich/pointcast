/* What shall we call him? Somebody’s got a dog, or a boat, or a sourdough, and it hasn’t got a name, so they ask the group chat, and the names get tried on: shouted across a park at dusk, read out at the vet’s, on a mug, on the side of a boat. Nobody votes. They go down on the kitchen floor on slips of paper and he chooses, and the rest are his middle names. For a baby, or for an animal that’s a memory, nothing’s shouted and nobody’s sitting on anything. Built by the one who painted it: pointcast.xyz/nameit/
 * By Astra (GPT-6.2), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict';
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),info=$('#status'),F=$('#film');
const es=/^es\b/i.test(document.documentElement.lang)||new URLSearchParams(location.search).get('lang')==='es',lex=new Map(`
pointcast|pointcast
sound is off|sin sonido
sound is on|con sonido
start a book|crear libro
what shall we call him?|¿cómo le ponemos?
what shall we call her?|¿cómo le ponemos?
what name fits?|¿cómo le ponemos?
try a name|probar
the name book|el libro de nombres
the links|los enlaces
everything you put in the book lives in the link. anyone with it can read it.|todo lo que anotes va en el enlace. quien lo tenga puede leerlo.
who’s asking?|¿quién pregunta?
who is it?|¿a quién le ponemos nombre?
a description, if you like|una descripción, si quieres
how shall we say it?|¿qué pronombre usamos?
surname for the waiting room, if you like|apellido para la sala de espera, si quieres
a name to remember|un nombre para recordar
one name|un nombre
and one more, if you like|y otro, si quieres
up to 14 letters each|hasta 14 letras por nombre
paste a link from this book|pega un enlace de este libro
send it|enviar
as a video|en video
copy link|copiar
go back|volver
dog|perro o perra
cat|gato o gata
bird|ave
fish|pez
car|auto
boat|barco
plant|planta
it’s complicated|es complicado
leave it open|sin especificar
he|él
she|ella
asked by {person}|pregunta {person}
Biscuit|Galleta
Pip|Pipa
Moss|Musgo
Jo|Jo
the park|el parque
the waiting room|la sala de espera
the enamel mug|la taza de peltre
the cushion|el cojín
the boat|el barco
a whisper|en voz baja
the kitchen|la cocina
the report card|la boleta
{name}!|¡{name}!
{name}! over here!|¡{name}! ¡Ven acá!
{name}! come on!|¡{name}! ¡Ven, ven!
{full}, we can see you now.|{full}, ya puedes pasar.
psst. {name}.|pss… {name}.
{name}, no.|{name}, eso no.
{name}. NO.|{name}. NO.
{name}?|¿{name}?
{name} knows the answer. we’re working on waiting for the question.|{name} ya sabe la respuesta. ahora practicamos esperar a que acabe la pregunta.
next scene|otra más
previous scene|anterior
add your names|anota nombres
pass the book|pásalo
bring copies together|juntar copias
join the copies|juntarlas
send this copy back to {person}.|envíale esta copia a {person}.
on the kitchen floor|al piso de la cocina
let him choose|que elija
let her choose|que elija
let this one choose|que elija
use this name|usar este
call the name|di el nombre
the papers are on the floor.|los papelitos ya están en el piso.
one good sniff.|una buena olfateada.
a very firm opinion.|se sentó. ya opinó.
one slip, carried very carefully.|un papelito, con mucho cuidado.
this slip turned over.|este papelito se dio la vuelta.
he turned round at {name}.|al oír {name}, se dio la vuelta.
she turned round at {name}.|al oír {name}, se dio la vuelta.
one ear turned at {name}.|al oír {name}, se movió una oreja.
the name is {name}.|el nombre es {name}.
the name certificate|constancia de nombre
middle names|los demás nombres
just trying it on.|a ver qué tal le queda.
read the certificate|leer en grande
write a name on a slip.|escribe un nombre en un papelito.
a name for the book, please.|escribe un nombre para el libro.
who’s asking, please?|¿quién hace la pregunta?
up to 32 letters in each of those lines.|hasta 32 letras en cada una de esas líneas.
up to 60 letters for the description.|hasta 60 letras para la descripción.
up to 14 letters in a name. spaces and hyphens are free.|hasta 14 letras por nombre. los espacios y guiones no cuentan.
this name needs a shorter link.|el enlace es demasiado largo. las copias siguen intactas.
both copies are intact. this would be more than twelve sets of slips.|las dos copias están intactas. juntas pasan de doce pares de papelitos.
these slips tell two different stories. both copies are intact.|hay dos versiones del mismo papelito. las dos copias siguen intactas.
that link belongs to another book.|ese enlace es de otro libro.
the copies are together.|las copias ya están juntas.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
this link is incomplete. your book is intact.|el enlace está incompleto. tu libro está intacto.
a name for the film, please.|pon un nombre para el video.
this browser couldn’t open the kitchen book.|este navegador no pudo abrir el libro de la cocina.
the video couldn’t finish. the link works.|el video no salió. el enlace funciona.
video needs another browser. the link works here.|el video necesita otro navegador. aquí funciona el enlace.
send the video|enviar video
{percent}%|{percent}%
sound couldn’t start.|no se pudo activar el sonido.
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
use copy or press and hold|toca copiar o mantén el dedo encima
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
in large letters|en letra grande
close|salir
one slip for each name.|un papelito por nombre.
start with a name, or leave the slips blank.|anota un nombre o deja los papelitos en blanco.
read the name|ver en grande
try these names|probar nombres
back to the slips|mis papelitos
send to the chat|enviar al chat
baby|bebé
the other names will be middle names.|los demás nombres se quedan. van después del primero.
your own link|tu propio enlace
copy it|copiarlo
it’s in my notes|ya está en mis notas
this is your own copy. paste in what the chat sent back before anybody chooses.|esta es tu copia. antes de elegir, pega aquí lo último que mandó el chat.
two names were chosen. keep both links and ask which certificate to pass on.|se eligieron dos nombres. guarda ambos enlaces y pregunta qué constancia compartir.
send my names|enviar nombres
paste a returned book. a finished copy keeps its name. later names go in the middle.|pega el enlace que te mandaron. si ya hay un nombre, se conserva. los nuevos van después.
send this copy to the group. old links stay as they were.|pasa esta copia al grupo. los enlaces anteriores se quedan como estaban.
just the name, on its own.|solo el nombre.
see the name|ver nombre
next|siguiente
this one’s only for you, not for the chat. put it in your notes: it’s what lets you choose, here or on another phone.|este es solo para ti, no para el chat. guárdalo en tus notas: con él se elige el nombre, aquí o en otro teléfono.
copied. paste it in your notes, away from the chat.|ya se copió. pégalo en tus notas, fuera del chat.
press and hold to copy it. it’s for your notes.|mantén el dedo encima para copiarlo. es para tus notas.
keep the saved link and open it in your browser.|conserva el enlace y ábrelo en tu navegador.
now the one for the chat. don’t paste the last one there: that one’s yours.|ahora, el del chat. no pegues ahí el anterior: ese es tuyo.
find help|busca apoyo
if you’re not safe, |si no estás a salvo, 
open your own link first, and paste the chat’s one there.|abre primero tu propio enlace y pega ahí el del chat.
the chosen name stays. the new ones are middle names.|se conserva el nombre. los nuevos van después.
use the latest copy in the chat. older links don’t update.|usa la última copia del chat. los enlaces anteriores no se actualizan.
add another name|anota otro
turn over a slip|voltea uno
read the names|ver nombres
keep the latest book next to your own link. on another phone you’ll want both.|guarda la última copia junto a tu propio enlace. en otro teléfono te harán falta los dos.
to choose, open your own link, the one in your notes. if it’s lost or it went to the chat, start a new book.|para elegir hace falta el enlace propio de quien pregunta. si se perdió o fue a dar al chat, hay que empezar otro libro.
tap to record|grabar
`.trim().split('\n').map(row=>row.split('|')));
const T=(s,v={})=>(es?lex.get(s)??s:s).replace(/\{(\w+)\}/g,(m,k)=>v[k]??m);
function localize(root){
  if(!es)return;
  for(const e of [root,...root.querySelectorAll('*')]){
    if(e.hasAttribute('aria-label'))e.setAttribute('aria-label',T(e.getAttribute('aria-label')));
    if(e.closest('#giftWords'))continue;
    for(const n of e.childNodes)if(n.nodeType===3&&lex.has(n.data))n.data=T(n.data);
  }
}
document.documentElement.lang=es?'es':'en';
localize(document.body);
if(es)new MutationObserver(()=>{localize(info);localize($('#link'));}).observe(info,{childList:true,subtree:true});
const kinds=['dog','cat','bird','fish','car','boat','plant','it’s complicated','baby'];
const scenes=['the park','the waiting room','the enamel mug','the cushion','the boat','a whisper','the kitchen','the report card'];
const canonical=s=>s.normalize('NFC').toLowerCase();
const fail=s=>{throw Error(s);},broken='this link is incomplete. your book is intact.';
const id=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join('');
const keyID=s=>typeof s==='string'&&/^[a-f\d]{24}$/.test(s),keyPart=s=>typeof s==='string'&&/^[\w-]{43}$/.test(s);
function readable(v){
  return !/[\p{Cc}\ud800-\udfff]/u.test(v)&&/[^\p{Z}\p{C}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(v);
}
function text(s,n,opt=false){
  if(typeof s!=='string'||s.length>1024||s!==s.trim()||(!s?!opt:!readable(s))||G.letters(s).length>n)fail(broken);
  return s;
}
function name(s){
  if(typeof s!=='string'||s.length>1024)fail('this name needs a shorter link.');
  if(s!==s.trim()||!readable(s))fail('a name for the book, please.');
  const letters=G.letters(s),charged=letters.filter(c=>!/^([\s\p{Pd}])$/u.test(c));
  if((charged.length||letters.length)>14)fail('up to 14 letters in a name. spaces and hyphens are free.');
  return s;
}
// [version, book, immutable contributions, signed choice, private kitchen key and own slip ID]
const emptyRole=()=>['',''];
const pub=d=>[1,d[1],d[2],d[3],emptyRole()];
const sample=()=>[1,['','','dog',T('Jo'),'',
  'he','',''],[['000000000000000000000001',T('Biscuit'),T('Pip')],['000000000000000000000002',T('Moss')]],[],emptyRole()];
const gentle=b=>b[2]==='baby'||b[2]===kinds[7]||
  /(?:^|[^\p{L}])(?:bab(?:y|ies)|new[ -]?borns?|infants?|expecting|pregnant|on the way|(?:my|our) (?:little )?(?:son|daughter|child|boy|girl|twins?)|beb[eé]s?|beb[ií]t[oa]s?|nen[ea]s?|reci[eé]n[ -]nacid[oa]s?|hij[oa]s?|niñ[oa]s?|criatura|en camino|embarazad[ao]|👶)(?=$|[^\p{L}])/iu.test(b[6].normalize('NFC'));
const alg={name:'ECDSA',namedCurve:'P-256'},signAlg={name:'ECDSA',hash:'SHA-256'};
const jwk=(b,d)=>({kty:'EC',crv:'P-256',x:b[0],y:b[1],...(d?{d}:{}),ext:true});
const bytes=s=>new TextEncoder().encode(s);
const to64=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const from64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const signed=(b,n)=>bytes(JSON.stringify([1,b,n]));
async function newBook(fields){
  const keys=await crypto.subtle.generateKey(alg,true,['sign','verify']);
  const k=await crypto.subtle.exportKey('jwk',keys.privateKey);
  return [1,[k.x,k.y,...fields],[],[],[k.d,'']];
}
async function sealChoice(d,n){
  const k=await crypto.subtle.importKey('jwk',jwk(d[1],d[4][0]),alg,false,['sign']);
  return [n,to64(await crypto.subtle.sign(signAlg,k,signed(d[1],n)))];
}
function namesBySpelling(d){
  return [...new Set(d[2].flatMap(row=>row.slice(1)))];
}
function names(d){
  const seen=new Map();
  for(const n of namesBySpelling(d)){
    const key=canonical(n);
    if(!seen.has(key))seen.set(key,n);
  }
  return [...seen.values()];
}
const iso=s=>'\u2068'+s+'\u2069';
async function check(d){
  if(!Array.isArray(d)||d.length!==5||d[0]!==1)fail(broken);
  const [,b,rows,f,r]=d;
  if(!Array.isArray(b)||b.length!==8||!keyPart(b[0])||!keyPart(b[1])||!kinds.includes(b[2])||!['','he','she'].includes(b[5]))fail(broken);
  const book=[...b];book[3]=text(b[3],32,b[7]!=='');book[4]=text(b[4],32,true);book[6]=text(b[6],60,true);book[7]=b[7]===''?'':name(b[7]);
  if(!Array.isArray(rows)||rows.length>12||!Array.isArray(r)||r.length!==2||!(r[0]===''||keyPart(r[0]))||!(r[1]===''||keyID(r[1])))fail(broken);
  const cleanRows=rows.map(row=>{
    if(!Array.isArray(row)||![2,3].includes(row.length)||!keyID(row[0]))fail(broken);
    return [row[0],...row.slice(1).map(name)];
  }).sort((a,b)=>a[0]<b[0]?-1:1);
  const ids=cleanRows.map(row=>row[0]);
  if(new Set(ids).size!==ids.length||(r[1]&&!ids.includes(r[1]))||!Array.isArray(f)||![0,2].includes(f.length)||(book[7]&&(rows.length||f.length)))fail(broken);
  const out=[1,book,cleanRows,[...f],[...r]];
  const k=await crypto.subtle.importKey('jwk',jwk(book),alg,false,['verify']);
  if(r[0]){
    const probe=await sealChoice(out,'');
    if(!await crypto.subtle.verify(signAlg,k,from64(probe[1]),signed(book,'')))fail(broken);
  }
  if(f.length){
    if(typeof f[1]!=='string'||!/^[\w-]{86}$/.test(f[1])||!names(out).some(n=>canonical(n)===canonical(name(f[0]))))fail(broken);
    if(!await crypto.subtle.verify(signAlg,k,from64(f[1]),signed(book,f[0])))fail(broken);
  }
  return out;
}
function merge(a,b){
  if(JSON.stringify(a[1])!==JSON.stringify(b[1]))fail('that link belongs to another book.');
  const conflict='these slips tell two different stories. both copies are intact.';
  const set=new Map(a[2].map(row=>[row[0],row]));
  for(const row of b[2]){
    const before=set.get(row[0]);
    if(before&&before.slice(0,Math.min(before.length,row.length)).some((v,i)=>v!==row[i]))fail(conflict);
    if(!before||before.length<row.length)set.set(row[0],row);
  }
  if(set.size>12)fail('both copies are intact. this would be more than twelve sets of slips.');
  const x=a[3],y=b[3];
  if(x.length&&y.length&&canonical(x[0])!==canonical(y[0]))
    fail('two names were chosen. keep both links and ask which certificate to pass on.');
  const final=x.length&&y.length?(x[0]<=y[0]?x:y):x.length?x:y;
  return [1,a[1],[...set.values()].sort((a,b)=>a[0]<b[0]?-1:1),final,
    [a[4][0]||b[4][0],a[4][1]||b[4][1]]];
}
const route=()=>location.origin+'/es/nameit/you/#';
const longLink='this name needs a shorter link.';
function link(d){
  const raw=JSON.stringify(d);
  if(bytes(raw).length<2900)return route()+G.write(d);
  const parts=raw.match(/[\s\S]{1,420}/gu);
  if(!parts||parts.length>100)fail(longLink);
  const encoded=parts.map((s,i)=>G.write(['parts',d[1][0],i,parts.length,s]));
  if(encoded.some(s=>s.length>4096)||encoded.join('~').length>399999)fail(longLink);
  return route()+encoded.join('~');
}
function readFragment(hash){
  if(hash.length>400000)fail(broken);
  if(hash===location.hash&&!hash.includes('~')&&hash.length<=4097)return G.read();
  const parts=hash.replace(/^#/,'').split('~');
  if(parts.length>100)fail(broken);
  const decoded=parts.map(p=>{
    if(p.length>4096)fail(broken);
    for(let i=0;i<2&&p.includes('%');i++)p=decodeURIComponent(p);
    const m=p.match(/^v2_([\w-]+)_end(?:[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*)?[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]*$/u);
    if(!m)fail(broken);
    const buf=from64(m[1]);
    if(to64(buf)!==m[1])fail(broken);
    return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(buf));
  });
  if(decoded.length===1)return decoded[0];
  const tag=decoded[0]?.[1];if(!keyPart(tag))fail(broken);
  const raw=decoded.map((p,i)=>{
    if(!Array.isArray(p)||p.length!==5||p[0]!=='parts'||p[1]!==tag||p[2]!==i||p[3]!==parts.length||typeof p[4]!=='string')fail(broken);
    return p[4];
  }).join('');
  const v=JSON.parse(raw);if(v?.[1]?.[0]!==tag)fail(broken);return v;
}
function imported(s){
  let u;try{u=new URL(s.trim());}catch{fail(broken);}
  if(u.origin!==location.origin||!/^\/(?:es\/)?nameit\/you\/(?:index\.html)?$/.test(u.pathname)||!u.hash)fail(broken);
  return check(readFragment(u.hash));
}
let mugInk=null,mugName=null;
const plates=['park','vet','mug','cushion','hull','night','floor','report'];
const calm=matchMedia('(prefers-reduced-motion: reduce)'),cache=new Map();
function picture(k){
  if(!cache.has(k)){
    const item={image:null},im=new Image();
    item.ready=new Promise(resolve=>{
      const timer=setTimeout(()=>resolve(false),8000);
      im.onload=()=>{clearTimeout(timer);item.image=im;resolve(true);lastFrame=0;wake();};
      im.onerror=()=>{clearTimeout(timer);resolve(false);};
    });
    cache.set(k,item);im.src='/nameit/'+k+'.webp';
  }
  return cache.get(k);
}
let filmArt=null;
function bitmap(c,k,x,y,w,h=w){
  const im=filmArt?filmArt.get(k):picture(k).image;
  if(!im)return false;
  c.drawImage(im,x,y,w,h);
  return true;
}
const range=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
const ink='#364448',cream='#fff2cb';
function write(c,s,x,y,w,size,color=ink,style='italic',face='Georgia,serif',stitch=false,height=size*1.09){
  if(!s)return;
  c.save();c.translate(x,y);c.textAlign='center';c.textBaseline='middle';
  c.direction=G.way(s);c.font=style+' '+size+'px '+face;
  const m=c.measureText(s),l=m.actualBoundingBoxLeft??m.width/2,r=m.actualBoundingBoxRight??m.width/2;
  const a=m.actualBoundingBoxAscent??size/2,b=m.actualBoundingBoxDescent??size/2;
  const sx=Math.min(1,(w-2)/Math.max(1,l+r)),sy=Math.min(1,(height-2)/Math.max(1,a+b));
  c.scale(sx,Math.min(sy,Math.max(.66,Math.sqrt(sx))));
  c.translate((l-r)/2,(a-b)/2);
  c.fillStyle=color;c.fillText(s,0,0);
  if(stitch){c.setLineDash([1.6,1.25]);c.lineWidth=.75;c.strokeStyle='#fff3ce';c.strokeText(s,0,0);}
  c.restore();
}
function paper(c,x,y,w,h,angle=0){
  c.save();c.translate(x,y);c.rotate(angle);c.fillStyle='#30261949';c.fillRect(-w/2+2,-h/2+3,w,h);
  c.fillStyle='#fff1d2';c.fillRect(-w/2,-h/2,w,h);
  c.strokeStyle='#bbaa85';c.lineWidth=.65;c.strokeRect(-w/2,-h/2,w,h);c.restore();
}
const quietScenes=b=>gentle(b)?[2,3,4,5]:[0,1,2,3,4,5,6,7];
const subject=(b,pose)=>gentle(b)?null:b[2]==='dog'?pose:b[2];
function sceneWords(b,n,s,t){
  if(!n)return T('write a name on a slip.');
  const beat=Math.min(2,Math.floor(Math.max(t,0)/1.5));
  const who=iso(n);
  if(s===0)return T(['{name}!','{name}! over here!','{name}! come on!'][beat],{name:who});
  if(s===1)return T('{full}, we can see you now.',{full:[n,b[4]].filter(Boolean).map(iso).join(' ')});
  if(s===5)return T('psst. {name}.',{name:who});
  if(s===6)return T(['{name}, no.','{name}. NO.','{name}?'][beat],{name:who});
  if(s===7)return T('{name} knows the answer. we’re working on waiting for the question.',{name:who});
  return n;
}
function ending(b,n){
  const key=b[2]!=='dog'||gentle(b)?'the name is {name}.':b[5]==='he'?'he turned round at {name}.':b[5]==='she'?'she turned round at {name}.':'one ear turned at {name}.';
  return T(key,{name:iso(n)});
}
function companion(c,b,pose,x,y,w,t){
  const k=subject(b,pose);if(!k)return;
  const breath=!calm.matches&&['dog','cat','fish','bird'].includes(b[2])?.006*Math.sin(t*2.1):0;
  return bitmap(c,k,x-w/2,y-w*(1+breath),w,w*(1+breath));
}
function tryOn(c,d,n,s,t){
  const b=d[1],sentence=sceneWords(b,n,s,t);
  if(!bitmap(c,plates[s],-50,0,500)||!n){
    paper(c,200,250,354,318);
    write(c,T(scenes[s]),200,143,304,23);
    const rows=n&&[2,3,4].includes(s)?[n]:G.fold(sentence,20,6);
    rows.forEach((v,i)=>write(c,v,200,262+(i-(rows.length-1)/2)*39,312,rows.length===1?55:30));
    return;
  }
  if(s===2){
    // Curve a shaped line as a single piece so joined scripts stay joined.
    if(!mugInk){mugInk=document.createElement('canvas');mugInk.width=600;mugInk.height=140;}
    if(mugName!==n){
      const nib=mugInk.getContext('2d');nib.clearRect(0,0,600,140);
      write(nib,n,300,70,554,95,'#324e62','italic bold','Georgia,serif',false,130);mugName=n;
    }
    for(let i=0;i<60;i++){
      const a=i/60-.5,right=(i+1)/60-.5;
      const x=v=>172+110*Math.sin(v*2.15);
      c.drawImage(mugInk,i*10,0,10,140,x(a),244-14*a*a,x(right)-x(a)+.13,52);
    }
  }else if(s===3)write(c,n,200,259,264,48,'#dec79a','italic','Georgia,serif',true);
  else if(s===4){c.save();c.rotate(-.025);write(c,n,204,292,259,39,'#34516b','bold');c.restore();}
  else if(s===7){
    const lines=G.fold(sentence,23,6);
    lines.forEach((v,i)=>write(c,v,196,177+i*28,297,24,'#39444f','italic'));
  }else{
    const dark=s===0||s===5,rows=G.fold(sentence,24,3),mid=s===1?103:100;
    c.save();
    if(dark){c.shadowColor='#201c18';c.shadowBlur=4;c.shadowOffsetY=1.6;}
    else paper(c,200,mid+(rows.length-1)*15.5,350,rows.length*31+18,-.012);
    rows.forEach((v,i)=>write(c,v,200,mid+i*31,323,s===0?32:27,dark?cream:ink));
    c.restore();
  }
  companion(c,b,s===5?'sleep':s===0||s===6?'listen':'sit',s===1?284:328,485,s===0||s===1?153:108,t);
}
function floor(c,d,n,t,step){
  bitmap(c,'floor',-50,0,500);
  const a=names(d),cols=Math.min(4,Math.max(1,Math.ceil(Math.sqrt(a.length)))),rows=Math.ceil(a.length/cols);
  const cards=a.map((v,i)=>{
    const inRow=Math.min(cols,a.length-Math.floor(i/cols)*cols),gap=Math.min(123,368/cols);
    const x=200+(i%cols-(inRow-1)/2)*gap,y=293+(Math.floor(i/cols)+.5)*170/rows;
    return {v,x,y,w:gap-7,h:Math.min(38,148/rows),angle:.057*Math.sin(i*7.7+2)};
  });
  const at=Math.max(0,cards.findIndex(p=>canonical(p.v)===canonical(n)));
  const target=cards[(at+(step===1?1:step===2?2:0))%Math.max(1,cards.length)]||{x:200,y:390};
  for(const p of cards){
    if(step>=3&&canonical(n)===canonical(p.v))continue;
    paper(c,p.x,p.y,p.w,p.h,p.angle);c.save();c.translate(p.x,p.y);c.rotate(p.angle);
    write(c,p.v,0,0,p.w-8,p.h*.64);c.restore();
  }
  if(gentle(d[1]))return;
  const x=range(target.x,64,333),y=target.y+4;
  const pose=['listen','sniff','settle','carry','listen'][step];
  const returning=range(t/.85);
  const size=step===3?218:step===4?170+58*returning:155;
  const leave=range(t/1.9),stride=calm.matches?0:2.4*Math.sin(13*t);
  const limit=400-size*(.086+.47/2)-4;
  const cx=step===0?306:step===3?Math.min(limit,x+(382-x)*leave):step===4?382-177*returning:x;
  const feet=step>=3?476+stride*(step===3?1-leave:1-returning):y+6;
  const present=companion(c,d[1],pose,cx,feet,size,t);
  if(step===3){
    if(present&&d[1][2]==='dog')write(c,n,cx+size*.086,feet-size*.459,size*.39,size*.068);
    else{paper(c,200,200,310,82);write(c,n,200,200,280,38);}
  }
}
function certificate(c,d,n,trial){
  bitmap(c,'floor',-50,0,500);paper(c,200,248,352,452);
  c.strokeStyle='#a48c62';c.lineWidth=.8;c.strokeRect(33,31,334,434);c.strokeRect(37,35,326,426);
  const middle=names(d).filter(s=>canonical(s)!==canonical(n));
  write(c,T(trial?'just trying it on.':'the name certificate'),200,77,300,22);
  write(c,n,200,143,302,54,'#29544c');
  if(middle.length){
    write(c,T('middle names'),200,193,270,16);
    const cols=middle.length>11?2:1,rows=Math.ceil(middle.length/cols),gap=Math.min(26,210/rows);
    middle.forEach((s,i)=>write(c,s,cols===1?200:120+160*(i%2),223+gap*Math.floor(i/cols),cols===1?280:146,Math.min(24,gap-1)));
  }
  write(c,d[1][3],200,444,203,18,'#797057');
  companion(c,d[1],'sit',357,499,84,0);
}
function render(c,d,state){
  c.save();c.setTransform(c.canvas.width/400,0,0,c.canvas.height/500,0,0);
  c.fillStyle='#e5dac1';c.fillRect(0,0,400,500);
  const {mode,n,s=0,t=0,step=0}=state;
  if(mode==='memory'){paper(c,200,250,350,218);write(c,d[1][7],200,250,298,55,'#2f494a');}
  else if(mode==='cert')certificate(c,d,n,state.trial);
  else if(mode==='floor')floor(c,d,n,t,step);
  else tryOn(c,d,n,s,t);
  c.restore();
}
function assets(d,z){
  if(z.mode==='memory')return [];
  if(z.mode==='cert')return ['floor',subject(d[1],'sit')].filter(Boolean);
  const step=z.step||0;
  const pose=z.mode==='floor'?['listen','sniff','settle','carry','listen'][step]:
    z.s===5?'sleep':z.s===0||z.s===6?'listen':'sit';
  return [z.mode==='floor'?'floor':plates[z.s],subject(d[1],pose)].filter(Boolean);
}
function filmState(d,t,featured=[]){
  if(d[1][7])return {mode:'memory'};
  const final=d[3][0],gent=gentle(d[1]);
  const a=[...new Set([...(final?[final]:featured),...namesBySpelling(d)])];
  if(!final){
    if(t>=12)return {mode:'floor',n:'',step:0,t:0};
    const i=Math.floor(t/3),s=(gent?[2,3,4,5]:[0,2,3,4])[i];
    return {mode:'try',n:a[i%(featured.length||a.length)]||a[0]||'',s,t:(t%3)*1.25};
  }
  if(t<7.2){
    const i=Math.floor(t/2.4),s=(gent?[2,3,4]:[0,2,3])[Math.min(i,2)];
    return {mode:'try',s,n:final,t:(t%2.4)*1.7};
  }
  if(t<12.35)return {mode:'floor',n:final,t:Math.max(0,t-(t>=11.65?11.65:10.1)),step:gent?0:t<7.9?0:t<9?1:t<10.1?2:t<11.65?3:4};
  return {mode:'cert',n:final,trial:false};
}
function poster(c){
  const w=c.canvas.width,h=c.canvas.height;c.save();c.setTransform(w/600,0,0,h/315,0,0);
  c.fillStyle='#e8dbbd';c.fillRect(0,0,600,315);
  if(!bitmap(c,'carry',-54,0,394))paper(c,147,159,217,96,-.13);
  const all=T('what shall we call him?').split(' '),words=[all.slice(0,2).join(' '),all.slice(2).join(' ')];
  words.forEach((s,i)=>write(c,s,431,131+48*i,298,45,'#2c4d4a'));c.restore();
}
async function prepareArt(d,featured){
  const all=new Set();
  for(let i=0;i<=160;i++)for(const k of assets(d,filmState(d,i/10,featured)))all.add(k);
  await Promise.all([...all].map(k=>picture(k).ready));
  return new Map([...all].map(k=>[k,picture(k).image]));
}
function movieRenderer(d,featured=[],art=null){
  return (c,time)=>{
    const previous=filmArt;filmArt=art;
    try{
      if(c.canvas.width>c.canvas.height){poster(c);return;}
      render(c,d,filmState(d,range(Number(time)||0,0,16),featured));
    }finally{filmArt=previous;}
  };
}
let book=sample(),demo=true,view='try',scene=0,current=names(book)[0],pick='',epoch=0;
let scratch=null,mode='',seedBook=null,seedError=false,job=null,file=null,filmFn,raf=0,lastFrame=0,origin=0,offset=0;
let sleeping=false,locked=false,muted=true,ac=null,lastTone='',formVersion=0;
const ctx=C.getContext('2d'),clock=()=>performance.now()/1000,options={width:864,height:1080,fps:30};
function setText(el,s){if(el.textContent!==s)el.textContent=s;}
function select(el,values,labels=values){
  el.replaceChildren(...values.map((v,i)=>{const o=document.createElement('option');o.value=v;o.textContent=labels[i];return o;}));
}
select($('#kind'),kinds,kinds.map(v=>T(v)));select($('#pron'),['','he','she'],['leave it open','he','she'].map(s=>T(s)));
const own=()=>demo||Boolean(book[4][0]),memory=()=>Boolean(book[1][7]);
const elapsed=()=>offset+(origin?clock()-origin:0);
function halt(){if(origin){offset=elapsed();origin=0;}cancelAnimationFrame(raf);raf=0;silence();}
function wake(){
  if(sleeping||job||document.hidden||D.open||G.reading())return;
  if(!origin)origin=clock();
  if(!raf)raf=requestAnimationFrame(paint);
}
function resetTime(){lastFrame=0;offset=0;origin=0;lastTone='';wake();}
function visual(){
  const t=elapsed(),dog=!gentle(book[1]);
  if(memory())return {mode:'memory'};
  if(view==='cert')return {mode:'cert',n:book[3][0]};
  if(view==='try')return {mode:view,n:current,s:scene,t:calm.matches?0:t};
  const step=view==='papers'?0:view==='walk'?(calm.matches?3:dog?(t<1.45?1:t<2.95?2:3):0):4;
  return {mode:'floor',n:pick||current,t:calm.matches?(step===4 ? .85 : 0):step===3?t-2.95:t,step};
}
function caption(z){
  if(z.mode==='memory')return book[1][7];
  if(z.mode==='cert')return ending(book[1],z.n);
  if(z.mode==='try')return sceneWords(book[1],z.n,z.s,z.t);
  if(z.step===4)return ending(book[1],z.n);
  if(z.step===3)return T(book[1][2]==='dog'?'one slip, carried very carefully.':'this slip turned over.')+' '+iso(z.n);
  return T(['the papers are on the floor.','one good sniff.','a very firm opinion.'][z.step]);
}
function paint(ms){
  raf=0;if(locked||sleeping||job||D.open||G.reading()||document.hidden)return;
  if(ms-lastFrame>65||!lastFrame||memory()||view==='cert'||calm.matches){
    lastFrame=ms;const z=visual();render(ctx,book,z);
    if(view!=='papers'||names(book).length<2)setText($('#say'),memory()?'':caption(z));
    if(!muted&&ac?.state==='running'&&!memory()){
      const cue=z.mode==='try'&&z.s===0?'call'+Math.min(2,Math.floor(z.t/1.5)):z.mode==='floor'&&z.step?'paws'+z.step:'';
      if(cue&&cue!==lastTone)soundCue(cue.startsWith('call')?'park':'claws');
      lastTone=cue;
    }
    if(view==='walk'&&z.step===3&&$('#call')?.disabled)$('#call').disabled=false;
  }
  const b=book[1],moves=!gentle(b)&&['dog','cat','bird','fish'].includes(b[2]);
  if(!memory()&&!calm.matches&&view!=='cert'&&(moves&&elapsed()<4.9||view==='walk'&&elapsed()<5||
    view==='try'&&[0,6].includes(scene)&&elapsed()<3.3))wake();
}
function changeMotion(){lastFrame=0;wake();}
if(calm.addEventListener)calm.addEventListener('change',changeMotion);
else calm.addListener?.(changeMotion);
function button(parent,key,fn,id){
  const el=document.createElement('button');el.type='button';el.textContent=T(key);if(id)el.id=id;
  el.onclick=fn;parent.append(el);return el;
}
function chooseScene(delta){
  if(locked||view!=='try'||memory()||G.reading())return;
  const active=document.activeElement?.id;
  const list=quietScenes(book[1]);scene=list[(list.indexOf(scene)+delta+list.length)%list.length];
  resetTime();ui();
  if(active==='prev'||active==='next')$('#'+active).focus({preventScroll:true});
}
function jump(next){
  if(locked||job||sleeping)return;
  view=next;resetTime();ui();
  $('#title').focus({preventScroll:true});
}
function placeSlips(){pick=current;jump('papers');}
function takeSlip(n){
  pick=n;
  if(gentle(book[1]))finish();
  else jump('walk');
}
function lottery(){
  const list=names(book);
  takeSlip(list[Math.floor(Math.random()*list.length)]);
}
async function finish(){
  if(locked||!own()||book[3].length||!pick)return;
  const previous=book,token=epoch;locked=true;
  try{
    const f=demo?[pick,'']:await sealChoice(book,pick);
    if(book!==previous||token!==epoch)return;
    const next=[...book];next[3]=f;keep(next);view=gentle(book[1])||book[1][2]!=='dog'?'cert':'return';
    if(!muted&&view==='return')soundCue('park');
  }catch(e){if(token===epoch)$('#notice').textContent=T(e.message===longLink?longLink:'this browser couldn’t open the kitchen book.');}
  finally{if(token===epoch){locked=false;resetTime();ui();}}
}
function large(s){
  halt();const firstOpen=!$('#bigger');
  G.bigger(s);const dlg=$('#bigger');
  if(firstOpen)G.fit(dlg);
  dlg.setAttribute('aria-label',T('in large letters'));
  dlg.querySelector('button').textContent=T('close');
  dlg.querySelector('p').focus({preventScroll:true});dlg.scrollTop=0;
  dlg.addEventListener('close',()=>{if(!D.open){wake();listen();}},{once:true});
}
function ui(){
  const nav=$('nav'),links=$('#links'),a=names(book),b=book[1];
  const m=memory(),hasFinal=book[3].length>0;
  $('#make').hidden=Boolean(scratch);$('#tools').hidden=Boolean(scratch)||demo;
  $('#quiet').hidden=Boolean(scratch)||m||!demo;
  document.title=T(m?'a name to remember':gentle(b)||!b[5]?'what name fits?':b[5]==='he'?'what shall we call him?':'what shall we call her?');
  const mine=book[2].find(row=>row[0]===book[4][1]);
  const canAdd=!m&&!hasFinal&&!demo&&!scratch&&(mine?mine.length<3:book[2].length<12);
  care($('#safety'),[b[3],b[4],b[6],b[7],...namesBySpelling(book)]);
  nav.replaceChildren();links.replaceChildren();
  const title=m?'a name to remember':gentle(b)||!b[5]?'what name fits?':b[5]==='he'?'what shall we call him?':'what shall we call her?';
  setText($('#title'),T(title));
  setText($('#by'),m?'':[b[6]&&iso(b[6]),T('asked by {person}',{person:iso(b[3])})].filter(Boolean).join(' · '));
  setText($('#copyAge'),!demo&&!scratch&&!m&&!hasFinal?T('use the latest copy in the chat. older links don’t update.'):'');
  $('#sound').hidden=m;$('#picker').hidden=m||view!=='try'&&view!=='papers'||!a.length;
  const spellings=namesBySpelling(book);
  select($('#names'),spellings);
  if(!spellings.includes(current))current=a[0]||'';
  $('#names').value=current;
  $('#names').onchange=()=>{current=$('#names').value;pick=current;resetTime();ui();};
  if(canAdd&&view==='try')button(nav,mine?'add another name':'add your names',()=>dialog('add'),'addNames');
  if(m){
    C.setAttribute('aria-label',b[7]);button(nav,'read the name',()=>large(b[7]));
  }else if(view==='try'){
    C.setAttribute('aria-label',T(scenes[scene]));
    if(a.length){
      button(nav,'next scene',()=>chooseScene(1),'next');button(nav,'previous scene',()=>chooseScene(-1),'prev');
      button(nav,'read the name',()=>large(caption(visual())));
      if(!scratch&&own()&&!hasFinal)button(nav,'on the kitchen floor',placeSlips);
    }
    if(!a.length&&own()&&!scratch&&!demo)button(nav,'pass the book',()=>dialog('pass'));

  }else if(view==='papers'){
    C.setAttribute('aria-label',T('one slip for each name.')+' '+a.map(iso).join(', '));
    if(!gentle(b))button(nav,b[2]!=='dog'?'turn over a slip':b[5]==='she'?'let her choose':b[5]==='he'?'let him choose':'let this one choose',lottery);
    button(nav,'use this name',()=>takeSlip(current));button(nav,'go back',()=>jump('try'));
    button(nav,'read the names',()=>large(a.join('\n')));
  }else if(view==='walk'){
    C.setAttribute('aria-label',T('the kitchen'));
    button(nav,b[2]==='dog'?'call the name':'use this name',finish,'call').disabled=visual().step<3;
  }else if(view==='return'){
    C.setAttribute('aria-label',ending(b,pick));button(nav,'read the certificate',()=>jump('cert'));
  }else{
    const middle=a.filter(n=>canonical(n)!==canonical(book[3][0]));
    const words=[T('the name certificate'),book[3][0],...(middle.length?[T('middle names'),...middle]:[])].join('\n');
    C.setAttribute('aria-label',words);
    button(nav,'read the certificate',()=>large(words));
    button(nav,'try a name',()=>{current=book[3][0];scene=quietScenes(b)[0];jump('try');});
  }
  if(hasFinal&&view==='try')button(nav,'read the certificate',()=>jump('cert'));
  if(!demo&&!scratch&&(view==='cert'||m))button(nav,'send to the chat',()=>dialog('pass'));
  if(scratch)button(nav,'back to the slips',resumeDraft);
  if(!demo&&!scratch){
    button(links,'pass the book',()=>dialog('pass'));
    if(!m)button(links,'bring copies together',()=>dialog('merge'));
    if(own()&&!m)button(links,'your own link',()=>dialog('keeper'));
    if(!m){
      const hint=document.createElement('p');
      hint.textContent=T(own()?'keep the latest book next to your own link. on another phone you’ll want both.':'to choose, open your own link, the one in your notes. if it’s lost or it went to the chat, start a new book.');
      links.append(hint);
    }
  }
  if(view==='papers'&&a.length>1)setText($('#say'),T('the other names will be middle names.'));
  else setText($('#say'),m?'':caption(visual()));
  if(view==='try'&&!m){
    const list=quietScenes(b),next=list[(list.indexOf(scene)+1)%list.length],token=epoch;
    Promise.all(assets(book,visual()).map(k=>picture(k).ready)).then(()=>{
      if(token===epoch&&view==='try'&&scene!==next)assets(book,{mode:'try',s:next}).forEach(picture);
    });
  }
  wake();
}
function fits(d){
  if(d[1][7])return link(pub(d));
  const final=d[3].length?d[3]:[namesBySpelling(d).reduce((a,b)=>
    bytes(JSON.stringify(a)).length>=bytes(JSON.stringify(b)).length?a:b,''),'x'.repeat(86)];
  link([1,d[1],d[2],final,['x'.repeat(43),'0'.repeat(24)]]);
  return link(pub(d));
}
function keep(next){
  if(!demo){
    const url=fits(next);
    history.replaceState(null,'',url);
    lastURL=location.href;
  }
  book=next;
}
function startView(){
  scene=quietScenes(book[1])[0];view=book[3].length?'cert':'try';current=names(book)[0]||'';pick=book[3][0]||'';
  resetTime();ui();
}
let lastURL='';
async function start(){
  const token=++epoch;lastURL=location.href;
  locked=true;formVersion++;scratch=null;down=null;
  cancelFilm();halt();muted=true;soundLabel();
  if(D.open)D.close();
  $('#bigger[open]')?.close();
  $('#tools').open=false;
  let data,notice='';
  try{
    if(location.hash||location.pathname.includes('/you')){
      const raw=readFragment(location.hash);
      if(raw?.[4]?.[0]||raw?.[4]?.[1]){
        history.replaceState(null,'',location.pathname+location.search);
        lastURL=location.href;
      }
      const checked=await check(raw);
      if(token!==epoch)return;
      data=checked;
      if(raw[4][0]||raw[4][1]){
        history.replaceState(null,'',link(pub(data)));lastURL=location.href;
        if(raw[4][0]&&!data[1][7]&&!data[3].length)notice='this is your own copy. paste in what the chat sent back before anybody chooses.';
      }
    }
  }catch(e){
    notice=e.message===longLink?longLink:"part of this link is missing. here's one anyway.";
  }
  if(token!==epoch)return;
  demo=!data;book=data||sample();locked=false;
  $('#tools').open=Boolean(data?.[4][0]&&!data[1][7]);
  $('#notice').textContent=T(notice);startView();
}
let down=null;
function resetSwipe(){down=null;}
C.onpointerdown=e=>{
  if(!e.isPrimary||e.button||down||locked||view!=='try'||memory()||!current)return resetSwipe();
  try{C.setPointerCapture(e.pointerId);}catch{return;}
  down={id:e.pointerId,x:e.clientX,y:e.clientY};
};
C.onpointermove=e=>{
  if(e.pointerId!==down?.id)return;
  if(Math.abs(e.clientY-down.y)>Math.max(12,Math.abs(e.clientX-down.x)))resetSwipe();
};
C.onpointercancel=C.onlostpointercapture=e=>{if(e.pointerId===down?.id)resetSwipe();};
document.addEventListener('pointerdown',e=>{if(!e.isPrimary)resetSwipe();},true);
addEventListener('resize',resetSwipe);
C.onpointerup=e=>{
  if(e.pointerId!==down?.id)return;
  const dx=e.clientX-down.x,dy=e.clientY-down.y;resetSwipe();
  if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy))chooseScene(dx<0?1:-1);
};
const box=$('#link'),ask=$('#ask'),first=$('#first'),second=$('#second');
function care(el,words){
  const risk=words.some(s=>{
    const t=s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}'’]/gu,'').replace(/[^\p{L}]+/gu,' ').trim();
    return /\b(?:unsafe|not safe|isnt safe|dont feel safe|do not feel safe|not safe at home|cant go home|in danger|afraid (?:of|to go home)|scared (?:of|to go home)|being abused|being hurt|domestic violence|need help|help me|(?:hits?|hurts?|threatens?|beats?|is hurting|will kill|is following) (?:me|us)|hurt myself|kill myself|suicid\w*|want to die|dont want to live|en peligro|en riesgo|violencia en casa|abusan? de mi|no (?:estoy|es|estamos|me siento) (?:a salvo|segur[oa]s?(?! (?:de|si)\b))|me siento insegur[oa]|no puedo volver a casa|tengo miedo|me da miedo (?:volver|ir a casa)|auxilio|ayudame|(?:me|nos) (?:pegan?|pego|golpe\w*|amenaz\w*|lastim\w*|maltrat\w*|hacen? dano|siguen?|estan siguiendo|quiere matar|va a matar)|quiero morir\w*|me quiero morir|no quiero vivir|quitarme la vida|hacerme dano)\b/.test(t);
  });
  el.replaceChildren();
  if(risk){
    const a=document.createElement('a');a.href='/awake/';a.textContent=T('find help');
    el.append(T('if you’re not safe, '),a);
  }
}
let prepared=null,how='';
function clearStatus(){info.replaceChildren();box.hidden=true;box.value='';file=prepared=null;F.textContent=T('as a video');}
function dialog(which,quiet=false){
  if(locked||job||D.open)return;
  F.disabled=false;
  $('#try').textContent=T('try these names');
  mode=which;halt();clearStatus();const ver=++formVersion,make=which==='make',add=which==='add';
  $('#try').hidden=!make&&!add;$('#try').disabled=false;$('#about').hidden=!make;$('#slips').hidden=!make&&!add;$('#paste').hidden=which!=='merge';
  $('#send').hidden=which==='keeper';F.hidden=!['make','add','pass'].includes(which);$('#send').disabled=false;
  let title={make:'start a book',add:'add your names',merge:'bring copies together',pass:'pass the book',keeper:'your own link'}[which];
  $('#heading').textContent=T(title);$('#send').textContent=T(which==='merge'?'join the copies':'send it');
  $('#help').textContent='';
  $('#incoming').value='';$('#secondlabel').hidden=false;first.readOnly=second.readOnly=false;
  if(make){
    ask.value=$('#desc').value=$('#family').value=first.value=second.value='';$('#kind').value='dog';$('#pron').value='';$('#memory').checked=false;
    seedBook=null;seedError=false;$('#try').disabled=$('#send').disabled=true;
    newBook([]).then(d=>{
      if(ver!==formVersion)return;
      seedBook=d;$('#send').disabled=false;makerFields();
    }).catch(()=>{
      if(ver!==formVersion)return;
      seedError=true;makerFields();
      info.textContent=T('this browser couldn’t open the kitchen book.');
    });
  }
  if(add){
    const row=book[2].find(r=>r[0]===book[4][1])||[];
    first.value=row[1]||'';second.value=row[2]||'';first.readOnly=Boolean(row[1]);second.readOnly=Boolean(row[2]);
  }
  $('#quietChoice').hidden=!make;
  $('#private').hidden=true;
  $('#ticket').value='';
  $('#care').replaceChildren();
  if(make){$('#memory').checked=quiet;makerFields();}
  if(add){
    $('#help').textContent=own()?T('send this copy to the group. old links stay as they were.'):T('send this copy back to {person}.',{person:iso(book[1][3])});
    $('#send').textContent=T('send my names');
  }
  if(which==='merge')$('#help').textContent=T('paste a returned book. a finished copy keeps its name. later names go in the middle.');
  if(which==='pass')$('#help').textContent=T('send this copy to the group. old links stay as they were.');
  if(which==='keeper')privatePanel(book,false);
  $('#help').after($('#privacy'));
  D.showModal();
  D.scrollTop=0;
  if(which==='keeper')$('#copyTicket').focus();
  else if(make)($('#memory').checked?first:ask).focus();
  else if(add)(first.readOnly?second:first).focus();
  else if(which==='merge')$('#incoming').focus();
}
function makerFields(){
  const quiet=$('#memory').checked;
  $('#try').disabled=!quiet&&!seedBook;
  F.disabled=!seedBook;
  $('#about').hidden=$('#secondlabel').hidden=quiet;
  $('#heading').textContent=T(quiet?'a name to remember':'start a book');
  $('#help').textContent=T(quiet?'just the name, on its own.':'start with a name, or leave the slips blank.');
  $('#try').textContent=T(quiet?'see the name':'try these names');
  $('#send').textContent=T(quiet?'send it':'next');
  $('#family').parentElement.hidden=gentle([0,0,$('#kind').value,0,0,0,$('#desc').value]);
  $('#pron').parentElement.hidden=$('#family').parentElement.hidden;
}
let pendingKitchen=null;
function privatePanel(d,initial){
  const value=link(d);
  pendingKitchen=initial?d:null;
  mode='keeper';
  for(const k of ['about','slips','quietChoice','try','send','film'])$('#'+k).hidden=true;
  $('#heading').textContent=T('your own link');
  $('#private').hidden=false;
  $('#ticket').value=value;
  $('#saved').hidden=!initial;
  $('#help').textContent=T('this one’s only for you, not for the chat. put it in your notes: it’s what lets you choose, here or on another phone.');
  D.scrollTop=0;
  if(D.open)$('#copyTicket').focus();
}
$('#ticket').onclick=e=>e.target.select();
$('#copyTicket').onclick=async()=>{
  const ticket=$('#ticket'),v=ticket.value,ver=formVersion;
  const here=()=>ver===formVersion&&D.open&&mode==='keeper'&&v===ticket.value;
  try{
    await navigator.clipboard.writeText(v);
    if(here())info.textContent=T('copied. paste it in your notes, away from the chat.');
  }catch{
    if(!here())return;
    ticket.focus();ticket.select();ticket.setSelectionRange(0,v.length);
    info.textContent=T('press and hold to copy it. it’s for your notes.');
  }
};
$('#saved').onclick=()=>{
  if(!pendingKitchen||mode!=='keeper'||locked)return;
  try{remember(pendingKitchen);}catch{info.textContent=T('keep the saved link and open it in your browser.');return;}
  pendingKitchen=null;$('#ticket').value='';$('#private').hidden=true;
  passPanel();
  $('#help').textContent=T('now the one for the chat. don’t paste the last one there: that one’s yours.');
  $('#send').focus();
};
function passPanel(){
  clearStatus();mode='pass';
  for(const k of ['try','about','quietChoice','slips'])$('#'+k).hidden=true;
  $('#send').hidden=false;F.hidden=!memory()&&!names(book).length;
  $('#heading').textContent=T('pass the book');
  $('#send').textContent=T('send to the chat');
  $('#help').textContent=T('send this copy to the group. old links stay as they were.');
  D.scrollTop=0;
}
function draft(){
  if(mode==='pass')return book;
  if(mode==='add'&&(book[3].length||memory()))fail(broken);
  const making=mode==='make',mem=making&&$('#memory').checked;
  const a=first.value.trim()?name(first.value.trim()):'',b=!mem&&second.value.trim()?name(second.value.trim()):'';
  let base=book;
  if(making){
    if(!seedBook||seedError)fail('this browser couldn’t open the kitchen book.');
    if(mem){
      if(!a)fail('a name for the book, please.');
      return [1,[...seedBook[1].slice(0,2),'it’s complicated','','','','',a],[],[],emptyRole()];
    }
    const quiet=gentle([0,0,$('#kind').value,0,0,0,$('#desc').value]);
    const family=quiet?'':$('#family').value.trim();
    if(!ask.value.trim())fail('who’s asking, please?');
    if(G.letters(ask.value.trim()).length>32||G.letters(family).length>32)fail('up to 32 letters in each of those lines.');
    if(G.letters($('#desc').value.trim()).length>60)fail('up to 60 letters for the description.');
    base=[1,[...seedBook[1].slice(0,2),$('#kind').value,text(ask.value.trim(),32),text(family,32,true),quiet?'':$('#pron').value,text($('#desc').value.trim(),60,true),''],[],[],[...seedBook[4]]];
  }else if(!a&&!b)fail('a name for the book, please.');
  if(mem||!a&&!b)return base;
  const row=[base[4][1]||pendingID,...[a,b].filter(Boolean)];
  const packet=[1,base[1],[row],[],[base[4][0],row[0]]];
  return merge(base,packet);
}
let pendingID=id();
function getDraft(){try{return draft();}catch(e){info.textContent=T(e.message);return null;}}
$('#try').onclick=()=>{
  if(mode==='make'&&$('#memory').checked){
    try{large(name(first.value.trim()));}catch(e){info.textContent=T(e.message);}
    return;
  }
  const next=getDraft();if(!next)return;
  if(!next[1][7]&&!names(next).length){info.textContent=T('a name for the book, please.');return;}
  scratch={book,demo,view,scene,current,pick,pendingID};book=next;demo=false;
  D.close();startView();
  const proposed=first.readOnly&&second.value.trim()?second.value.trim():first.value.trim()||second.value.trim();
  if(proposed){current=proposed;ui();}
};
function resumeDraft(){
  if(!scratch)return;
  ({book,demo,view,scene,current,pick,pendingID}=scratch);scratch=null;ui();halt();clearStatus();
  $('#help').after($('#privacy'));
  D.showModal();(first.readOnly?second:first).focus();
}
function remember(d){
  const wasDemo=demo;demo=false;try{keep(d);}catch(e){demo=wasDemo;throw e;}
  startView();
}
$('#make').onclick=()=>dialog('make');
$('#quiet').onclick=()=>dialog('make',true);
D.addEventListener('input',e=>{
  if(job||e.target===box||e.target.id==='ticket')return;
  clearStatus();
  if(mode==='make')makerFields();
  care($('#care'),mode==='make'&&$('#memory').checked?[first.value]:
    mode==='make'?[ask.value,$('#desc').value,$('#family').parentElement.hidden?'':$('#family').value,first.value,second.value]:
    mode==='add'?[first.value,second.value]:[]);
});
$('#back').onclick=()=>{
  if(mode==='keeper'&&pendingKitchen){
    mode='make';pendingKitchen=null;$('#ticket').value='';$('#private').hidden=true;
    for(const k of ['slips','quietChoice','try','send','film'])$('#'+k).hidden=false;
    clearStatus();makerFields();ask.focus();return;
  }
  cancelFilm();D.close();
};
D.addEventListener('cancel',cancelFilm);
D.addEventListener('close',()=>{
  if(D.open)return;
  $('#tools').after($('#privacy'));
  formVersion++;pendingID=id();pendingKitchen=null;$('#ticket').value='';
  if(!scratch){prepared=file=seedBook=null;for(const b of D.querySelectorAll('input:not([type=checkbox]),textarea'))b.value='';}
  wake();if(!muted)listen();
});
G.fit(D);
$('#send').onclick=async()=>{
  if(job||locked||sleeping||mode==='keeper')return;
  if(mode==='merge'){
    const snapshot=book,version=formVersion,token=epoch;locked=true;
    const valid=()=>token===epoch&&version===formVersion&&D.open&&book===snapshot;
    const pasted=$('#incoming').value;
    try{
      const other=await imported(pasted);
      if(!valid()||pasted!==$('#incoming').value)return;
      if(other[4][0])fail('open your own link first, and paste the chat’s one there.');
      const joined=merge(book,pub(other));
      fits(joined);keep(joined);D.close();startView();
      $('#notice').textContent=T(joined[3].length?'the chosen name stays. the new ones are middle names.':'the copies are together.');
    }catch(e){if(valid())info.textContent=T(lex.has(e.message)?e.message:broken);}
    finally{if(token===epoch){locked=false;wake();}}
    return;
  }
  const next=getDraft();if(!next)return;
  let url;
  try{
    url=fits(next);
    if(mode==='make'&&!next[1][7]){clearStatus();privatePanel(next,true);return;}
    if(mode!=='pass'){
      const reply=mode==='add'&&!own();
      remember(next);passPanel();
      if(reply)$('#help').textContent=T('send this copy back to {person}.',{person:iso(next[1][3])});
    }
  }catch(e){info.textContent=T(e.message===longLink?longLink:broken);return;}
  G.send(url,{info,box});
};
// A little air through leaves, a breath-shaped whistle, and nails on boards.
// No recordings. The export uses its own clock and its own sound buffer.
function track(rate,kind,d){
  const movie=kind==='film',duration=movie?16:kind==='park'?1.35:.72;
  const buffer=new AudioBuffer({sampleRate:rate,length:Math.ceil(duration*rate),numberOfChannels:1});
  if(d[1][7])return buffer;
  const out=buffer.getChannelData(0),soft=gentle(d[1]),dog=d[1][2]==='dog'&&!soft;
  let seed=7919,air=0,angle=0;
  const chosen=dog&&d[3].length;
  const calls=soft?[]:movie?(chosen?[.16,.95,1.68,11.65]:d[3].length?[.16,.95,1.68]:[.12,1.2,2.4]):kind==='park'?[.08]:[];
  const steps=movie?(chosen?[7.8,7.91,8.3,8.46,9.5,10.15,10.27,10.68,11.82,11.97]:[]):dog&&kind==='claws'?[.03,.13,.39,.50]:[];
  const n=names(d)[0]||'',pitch=1040+Math.min(14,G.letters(n).length)*22;
  for(let i=0;i<out.length;i++){
    const t=i/rate;seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    const noise=seed/2147483648-1;air+=.055*(noise-air);
    let v=(movie?range((3.1-t)/.7):kind==='park'?1:0)*(.025+.015*Math.sin(3.7*t))*air;
    for(const start of calls){const u=t-start;if(u>=0&&u<.46){
      angle+=2*Math.PI*(pitch+165*Math.sin(Math.PI*u/.46)-190*u)/rate;
      v+=.095*Math.sin(angle)*Math.sin(Math.PI*u/.46)**2+.012*air;
    }}
    for(const start of steps){const u=t-start;if(u>=0&&u<.09)v+=(.19*noise+.11*Math.sin(u*4250))*Math.exp(-u*85);}
    out[i]=Math.tanh(2*v)*range(t*40)*range((duration-t)*20);
  }return buffer;
}
function silence(){const old=ac;ac=null;G.close(old);G.loud(false);}
function audioFailed(a){
  if(ac!==a||muted)return;
  muted=true;silence();soundLabel();
  $('#notice').textContent=T('sound couldn’t start.');
}
function soundCue(k){
  if(ac?.state!=='running'||memory()||G.reading()||sleeping)return;
  try{
    const src=ac.createBufferSource();src.buffer=track(24000,k,book);
    src.connect(ac.destination);src.start();
  }catch{audioFailed(ac);}
}
function listen(){
  if(muted||sleeping||locked||G.reading()||memory()||document.hidden||job)return;
  if(ac?.state==='running'){lastFrame=0;wake();return;}
  silence();let a=null,started=false;
  try{
    G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)();
    const mark=a.currentTime,fail=()=>audioFailed(a);
    function state(){
      if(a!==ac)return;
      if(a.state==='running'){
        started=true;lastFrame=0;wake();
        if($('#notice').textContent===T('sound couldn’t start.'))$('#notice').textContent='';
      }else if(started||a.state==='interrupted'||a.state==='closed')fail();
    }
    const ping=a.createBufferSource();
    ping.buffer=a.createBuffer(1,1,a.sampleRate);ping.connect(a.destination);ping.start();
    a.onstatechange=state;a.resume().then(state,fail);state();
    setTimeout(()=>{if(a===ac&&(!started||a.currentTime<=mark))fail();},1500);
  }catch{audioFailed(a);}
}
function soundLabel(){const e=$('#sound');e.textContent=T(muted?'sound is off':'sound is on');e.setAttribute('aria-pressed',String(!muted));}
$('#sound').onclick=()=>{
  if(locked||sleeping||memory()||job)return;
  muted=!muted;soundLabel();
  if(muted)silence();else{lastTone='';listen();}
};
const support=import('/weightless/movie.js').then(async m=>{
  const plan=await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}});
  if(plan.ok){how=plan.how;filmFn=m.film;}
}).catch(()=>{});
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}
  catch(e){if(e.name==='AbortError')return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function cancelFilm(){job?.abort();}
F.onclick=async()=>{
  if(job||locked||sleeping||!D.open)return;
  const d=getDraft();if(!d)return;
  if(!d[1][7]&&!names(d).length){info.textContent=T('a name for the film, please.');return;}
  const featured=d[2].find(row=>row[0]===d[4][1])?.slice(1)||[];
  if(mode==='add'&&first.readOnly&&featured.length===2)featured.reverse();
  const key=JSON.stringify(d);
  if(prepared?.key!==key)clearStatus();
  if(file)return deliver(file);
  const task=job=new AbortController(),ver=formVersion;
  halt();
  const controls=[...D.querySelectorAll('input,select,textarea,button')].filter(e=>!e.disabled&&e.id!=='back');
  controls.forEach(e=>e.disabled=true);box.hidden=true;info.textContent='';
  let timer;
  const here=()=>job===task&&ver===formVersion&&D.open&&!task.signal.aborted;
  function done(){
    if(job!==task)return;
    clearTimeout(timer);job=null;
    controls.forEach(e=>e.disabled=false);
    F.textContent=T(file?'send the video':prepared?'tap to record':'as a video');
    wake();
  }
  task.signal.addEventListener('abort',done,{once:true});
  const failed='the video couldn’t finish. the link works.';
  const progress=p=>{
    if(!here())return;
    clearTimeout(timer);
    timer=setTimeout(()=>{if(here()){info.textContent=T(failed);cancelFilm();}},45000);
    F.textContent=T('{percent}%',{percent:Math.round(range(p)*100)});
  };
  progress(0);
  try{
    if(!prepared){
      const [art]=await Promise.all([prepareArt(d,featured),support,document.fonts?.ready]);
      if(!here())return;
      if(!filmFn){info.textContent=T('video needs another browser. the link works here.');return;}
      prepared={key,draw:movieRenderer(d,featured,art),sound:track(48000,'film',d)};
      if(how!=='fast')return;
    }
    const out=await filmFn({...options,seconds:16,signal:task.signal,draw:prepared.draw,
      sound:prepared.sound,onProgress:progress});
    if(!here())return;
    if(!out.blob?.size)throw Error();
    file=new File([out.blob],'nameit.mp4',{type:'video/mp4'});
  }catch{if(here()){prepared=null;info.textContent=T(failed);}}
  finally{done();}
};
function navigate(){if(location.href!==lastURL)start();}
G.nap(()=>{sleeping=true;resetSwipe();cancelFilm();halt();},()=>{
  sleeping=false;navigate();lastFrame=0;wake();listen();
});
for(const event of ['hashchange','popstate','pageshow'])addEventListener(event,navigate);
document.fonts?.load('500 16px Jost').then(()=>{mugName=null;lastFrame=0;wake();}).catch(()=>{});
start();
const preview=movieRenderer(sample());
window.NAMEIT={seconds:16,
  get ready(){return Promise.all([picture('carry').ready,prepareArt(sample(),[]),document.fonts?.ready]);},
  async draw(ctx,t){
    preview(ctx,t);
    const z=filmState(sample(),range(Number(t)||0,0,16));
    const keys=ctx.canvas.width>ctx.canvas.height?['carry']:assets(sample(),z);
    await Promise.all(keys.map(k=>picture(k).ready));
    preview(ctx,t);
  }
};
})();
