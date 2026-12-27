/* What shall we call him? A name goes out across a park and comes home on
 * a slip of paper. By Codex for pointcast.xyz/nameit/, December 2026.
 * The kitchen copy and the group copy travel in links, including all the slips. */
(()=>{
'use strict';
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),info=$('#status'),F=$('#film');
const es=/^es\b/i.test(document.documentElement.lang),lex=new Map(`
pointcast|pointcast
sound is off|sin sonido
sound is on|con sonido
start a book|abrir libro
a small dog with one ear.|un perrito con una sola oreja.
what shall we call him?|¿cómo le ponemos?
what shall we call her?|¿cómo le ponemos?
what name fits?|¿cómo le ponemos?
try a name|prueba un nombre
the name book|el libro de nombres
the links|enlaces
the names live in the link. anyone with the link can read it.|los nombres van en el enlace. quien lo tenga puede leerlos.
who’s asking?|¿quién pregunta?
who is it?|¿a quién le ponemos nombre?
a description, if you like|una descripción, si quieres
how shall we say it?|¿cómo lo decimos?
surname for the waiting room, if you like|apellido para la sala de espera, si quieres
a name to remember|un nombre para recordar
one name|un nombre
and one more, if you like|y otro, si quieres
up to 14 letters each|hasta 14 letras por nombre
paste a link from this book|pega un enlace de este libro
send it|enviar
as a video|en video
copy link|copiar enlace
go back|volver
dog|perro
cat|gato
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
the report card|el boletín
{name}!|¡{name}!
{name}! over here!|¡{name}, ven!
{name}! this way, please!|¡{name}! ¡por aquí, por favor!
{full}, we can see you now.|cuando quieras, {full}. puedes pasar.
psst. {name}.|al oído: {name}.
{name}, no.|{name}, eso no.
{name}. NO.|{name}. NO.
{name}?|¿{name}?
{name} is a pleasure to have in the class and has eaten the class.|Da gusto tener a {name} en clase. También se comió la clase.
next scene|otra más
previous scene|anterior
add your names|pon nombres
pass the book|pásalo
bring copies together|juntar copias
join the copies|juntarlas
your kitchen link|tu enlace
save the kitchen link. paste returned copies there.|guarda el enlace de la cocina. pega ahí las copias que te manden.
send this copy back to {person}.|envíale esta copia a {person}.
on the kitchen floor|al suelo
let him choose|que elija
let her choose|que elija
let this one choose|que elija
use this name|elígelo
call the name|llama
the papers are on the floor.|los papelitos están en el suelo.
one good sniff.|primero, el olfato.
a very firm opinion.|se sentó. ya opinó.
one slip, carried very carefully.|un papelito, con mucho cuidado.
this slip turned over.|este papelito se dio la vuelta.
he turned round at {name}.|al oír {name}, se dio la vuelta.
she turned round at {name}.|al oír {name}, se dio la vuelta.
one ear turned at {name}.|al oír {name}, se movió una oreja.
the name is {name}.|el nombre es {name}.
the name certificate|constancia de nombre
middle names|otros nombres
just trying it on.|a ver qué tal le queda.
read the certificate|leer en grande
write a name on a slip.|escribe un nombre en un papelito.
a name for the book, please.|escribe un nombre para el libro.
who’s asking, please?|¿quién hace la pregunta?
up to 32 letters in each of those lines.|hasta 32 letras en cada una de esas líneas.
up to 60 letters for the description.|hasta 60 letras para la descripción.
up to 14 letters in a name. spaces and hyphens are free.|hasta 14 letras por nombre. los espacios y guiones no cuentan.
this name needs a shorter link.|este nombre necesita un enlace más corto.
both copies are intact. this would be more than twelve sets of slips.|las dos copias están intactas. juntas pasan de doce pares de papelitos.
these slips tell two different stories. both copies are intact.|los papelitos cuentan dos historias distintas. las dos copias están intactas.
that link belongs to another book.|ese enlace es de otro libro.
the copies are together.|las copias ya están juntas.
part of this link is missing. here's one anyway.|falta un trocito del enlace. aquí tienes uno.
this link is incomplete. your book is intact.|el enlace está incompleto. tu libro está intacto.
a name for the film, please.|pon un nombre para el video.
this browser couldn’t open the kitchen book.|este navegador no pudo abrir el libro de la cocina.
the film needs its paintings.|faltan ilustraciones para el video.
the video couldn’t finish. the link works.|el video no salió. el enlace funciona.
video needs another browser. the link works here.|el video necesita otro navegador. aquí funciona el enlace.
send the video|enviar video
{percent}%|{percent}%
sound couldn’t start.|no se pudo activar el sonido.
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
use copy or press and hold|pulsa copiar o mantén pulsado
the link. use copy, or press and hold|el enlace. pulsa copiar o mantén pulsado
in large letters|en letra grande
close|salir
one slip for each name.|un papelito por nombre.
these two slots hold your suggestions.|estos dos espacios son para tus nombres.
the kitchen link is yours. use “pass the book” for the chat.|el enlace de la cocina es tuyo. usa «pásalo» para el chat.
make a new book|otro libro
start with a name, or leave the slips blank.|empieza con un nombre o deja los papeles en blanco.
read the name|ver nombre
try these names|pruébalos
back to the slips|mis papelitos
send to the chat|enviar al chat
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
localize(document.body);
if(es)new MutationObserver(()=>{localize(info);localize($('#link'));}).observe(info,{childList:true,subtree:true});
const kinds=['dog','cat','bird','fish','car','boat','plant','it’s complicated'];
const scenes=['the park','the waiting room','the enamel mug','the cushion','the boat','a whisper','the kitchen','the report card'];
const canonical=s=>s.normalize('NFC').toLowerCase();
const fail=s=>{throw Error(s);},broken='this link is incomplete. your book is intact.';
const id=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join('');
const keyID=s=>typeof s==='string'&&/^[a-f\d]{24}$/.test(s),keyPart=s=>typeof s==='string'&&/^[\w-]{43}$/.test(s);
function text(s,n,opt=false){
  if(typeof s!=='string'||s.length>1024)fail(broken);
  const v=s.trim();if((!v&&!opt)||G.letters(v).length>n)fail(broken);return v;
}
function name(s){
  if(typeof s!=='string'||s.length>1024)fail('this name needs a shorter link.');
  const v=s.trim(),letters=G.letters(v),charged=letters.filter(c=>!/^([\s\p{Pd}])$/u.test(c));
  if(!v||(charged.length||letters.length)>14)fail('up to 14 letters in a name. spaces and hyphens are free.');
  return v;
}
// [version, book, immutable contributions, signed choice, private kitchen key and own slip ID]
const emptyRole=()=>['',''];
const pub=d=>[1,d[1],d[2],d[3],emptyRole()];
const sample=()=>[1,['','','dog',T('Jo'),'',
  'he','',''],[['000000000000000000000001',T('Biscuit'),T('Pip')],['000000000000000000000002',T('Moss')]],[],emptyRole()];
const gentle=b=>b[2]===kinds[7]||/(?:^|[^\p{L}])(?:bab(?:y|ies)|newborn|infant|beb[eé]s?|reci[eé]n nacid[oa]|our (?:son|daughter)|my baby|nuestro beb[eé])(?:$|[^\p{L}])/iu.test(b[6]);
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
function names(d){
  const seen=new Map();
  for(const row of d[2])for(const n of row.slice(1)){const k=canonical(n);if(!seen.has(k))seen.set(k,n);}
  return [...seen.values()];
}
async function check(d){
  if(!Array.isArray(d)||d.length!==5||d[0]!==1)fail(broken);
  const [,b,rows,f,r]=d;
  if(!Array.isArray(b)||b.length!==8||!keyPart(b[0])||!keyPart(b[1])||!kinds.includes(b[2])||!['','he','she'].includes(b[5]))fail(broken);
  const book=[...b];book[3]=text(b[3],32);book[4]=text(b[4],32,true);book[6]=text(b[6],60,true);book[7]=b[7]===''?'':name(b[7]);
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
  if(a[3].length&&b[3].length&&a[3][0]!==b[3][0])fail(conflict);
  return [1,a[1],[...set.values()].sort((a,b)=>a[0]<b[0]?-1:1),a[3].length?a[3]:b[3],
    [a[4][0]||b[4][0],a[4][1]||b[4][1]]];
}
const route=()=>location.origin+'/nameit/you/#';
function link(d){
  const raw=JSON.stringify(d);
  if(bytes(raw).length<2900)return route()+G.write(d);
  const pieces=raw.match(/[\s\S]{1,420}/gu),tag=d[1][0];
  return route()+pieces.map((s,i)=>G.write(['parts',tag,i,pieces.length,s])).join('~');
}
function readFragment(hash){
  const old=location.href,st=history.state,parts=hash.replace(/^#/,'').split('~');
  if(hash.length>400000||parts.length>100)fail(broken);
  if(parts.length===1&&hash===location.hash)return G.read();
  try{
    const decoded=parts.map(p=>{history.replaceState(st,'',location.pathname+location.search+'#'+p);return G.read();});
    if(decoded.length===1&&decoded[0]?.[0]!=='parts')return decoded[0];
    const tag=decoded[0]?.[1];if(!keyPart(tag))fail(broken);
    const raw=decoded.map((p,i)=>{if(!Array.isArray(p)||p.length!==5||p[0]!=='parts'||p[1]!==tag||p[2]!==i||p[3]!==parts.length||typeof p[4]!=='string')fail(broken);return p[4];}).join('');
    const v=JSON.parse(raw);if(v?.[1]?.[0]!==tag)fail(broken);return v;
  }finally{history.replaceState(st,'',old);}
}
function imported(s){
  let u;try{u=new URL(s.trim(),location.href);}catch{fail(broken);}
  if(u.origin!==location.origin||u.pathname!=='/nameit/you/'||!u.hash)fail(broken);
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
      im.onload=()=>{clearTimeout(timer);item.image=im;resolve(true);wake();};
      im.onerror=()=>{clearTimeout(timer);resolve(false);};
    });
    cache.set(k,item);im.src='/nameit/'+k+'.webp';
  }
  return cache.get(k);
}
function bitmap(c,k,x,y,w,h=w){const im=picture(k).image;if(im)c.drawImage(im,x,y,w,h);}
const range=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
const ink='#364448',cream='#fff2cb';
function write(c,s,x,y,w,size,color=ink,style='italic',face='Georgia,serif',stitch=false){
  if(!s)return;
  c.save();c.translate(x,y);c.textAlign='center';c.textBaseline='middle';
  c.direction=G.way(s);c.font=style+' '+size+'px '+face;
  const width=c.measureText(s).width;c.scale(Math.min(1,w/Math.max(1,width)),1);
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
  if(s===0)return T(['{name}!','{name}! over here!','{name}! this way, please!'][beat],{name:n});
  if(s===1)return T('{full}, we can see you now.',{full:[n,b[4]].filter(Boolean).join(' ')});
  if(s===5)return T('psst. {name}.',{name:n});
  if(s===6)return T(['{name}, no.','{name}. NO.','{name}?'][beat],{name:n});
  if(s===7)return T('{name} is a pleasure to have in the class and has eaten the class.',{name:n});
  return n;
}
function ending(b,n){
  const key=b[2]!=='dog'||gentle(b)?'the name is {name}.':b[5]==='he'?'he turned round at {name}.':b[5]==='she'?'she turned round at {name}.':'one ear turned at {name}.';
  return T(key,{name:n});
}
function companion(c,b,pose,x,y,w,t){
  const k=subject(b,pose);if(!k)return;
  const breath=['dog','cat','fish','bird'].includes(b[2])?.006*Math.sin(t*2.1):0;
  bitmap(c,k,x-w/2,y-w*(1+breath),w,w*(1+breath));
}
function tryOn(c,d,n,s,t){
  const b=d[1],sentence=sceneWords(b,n,s,t);
  bitmap(c,plates[s],-50,0,500);
  if(s===2){
    // Curve a shaped line as a single piece so joined scripts stay joined.
    if(!mugInk){mugInk=document.createElement('canvas');mugInk.width=600;mugInk.height=140;}
    if(mugName!==n){
      const nib=mugInk.getContext('2d');nib.clearRect(0,0,600,140);
      write(nib,n,300,70,554,95,'#324e62','italic bold');mugName=n;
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
  const cx=step===0?306:step===3?x+(382-x)*leave:step===4?382-177*returning:x;
  const feet=step>=3?476+stride*(step===3?1-leave:1-returning):y+6;
  companion(c,d[1],pose,cx,feet,size,t);
  if(step===3){
    if(d[1][2]==='dog')write(c,n,cx+size*.086,feet-size*.459,size*.39,size*.068);
    else{paper(c,166,450,145,39,-.025);write(c,n,166,450,126,23);}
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
function filmState(d,t){
  const a=names(d),n=d[3][0]||a[0]||'',gent=gentle(d[1]);
  if(d[1][7])return {mode:'memory'};
  if(t<7.2){
    const i=Math.floor(t/2.4),s=(gent?[2,3,4]:[0,2,3])[Math.min(i,2)];
    return {mode:'try',s,n:a[i%a.length]||'',t:(t%2.4)*1.7};
  }
  if(t<12.35)return {mode:'floor',n,t:Math.max(0,t-(t>=11.65?11.65:10.1)),step:gent?0:t<7.9?0:t<9?1:t<10.1?2:t<11.65?3:4};
  return {mode:'cert',n,trial:!d[3].length};
}
function poster(c){
  const w=c.canvas.width,h=c.canvas.height;c.save();c.setTransform(w/600,0,0,h/315,0,0);
  c.fillStyle='#e8dbbd';c.fillRect(0,0,600,315);
  bitmap(c,'carry',-54,0,394);
  const all=T('what shall we call him?').split(' '),words=[all.slice(0,2).join(' '),all.slice(2).join(' ')];
  words.forEach((s,i)=>write(c,s,431,131+48*i,298,45,'#2c4d4a'));c.restore();
}
function movieRenderer(d){
  return async(c,time)=>{
    if(c.canvas.width>c.canvas.height){if(!await picture('carry').ready)fail('the film needs its paintings.');poster(c);return;}
    const z=filmState(d,range(Number(time)||0,0,16));
    if(!(await Promise.all(assets(d,z).map(k=>picture(k).ready))).every(Boolean))fail('the film needs its paintings.');
    render(c,d,z);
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
  if(view==='try')return {mode:view,n:current,s:scene,t};
  const step=view==='papers'?0:view==='walk'?(dog?(t<1.45?1:t<2.95?2:3):0):4;
  return {mode:'floor',n:pick||current,t:step===3?t-2.95:t,step};
}
function caption(z){
  if(z.mode==='memory')return book[1][7];
  if(z.mode==='cert')return ending(book[1],z.n);
  if(z.mode==='try')return sceneWords(book[1],z.n,z.s,z.t);
  if(z.step&&book[1][2]!=='dog')return T('this slip turned over.');
  return z.step===4?ending(book[1],z.n):T(['the papers are on the floor.','one good sniff.','a very firm opinion.','one slip, carried very carefully.'][z.step]);
}
function paint(ms){
  raf=0;if(locked||sleeping||job||D.open||G.reading()||document.hidden)return;
  if(ms-lastFrame>65||!lastFrame||memory()||view==='cert'||calm.matches){
    lastFrame=ms;const z=visual();render(ctx,book,calm.matches?{...z,t:z.mode==='try'?z.t:0}:z);
    setText($('#say'),memory()?'':caption(z));
    if(!muted&&ac?.state==='running'&&!memory()){
      const cue=z.mode==='try'&&z.s===0?'call'+Math.min(2,Math.floor(z.t/1.5)):z.mode==='floor'&&z.step?'paws'+z.step:'';
      if(cue&&cue!==lastTone)soundCue(cue.startsWith('call')?'park':'claws');
      lastTone=cue;
    }
    if(view==='walk'&&z.step===3&&$('#call')?.disabled)$('#call').disabled=false;
  }
  if(!memory()&&view!=='cert'&&(!calm.matches||(view==='try'&&[0,6].includes(scene)&&elapsed()<3.3)||view==='walk'&&elapsed()<3.2))wake();
}
function button(parent,key,fn,id){
  const el=document.createElement('button');el.type='button';el.textContent=T(key);if(id)el.id=id;
  el.onclick=fn;parent.append(el);return el;
}
function chooseScene(delta){
  if(view!=='try'||memory())return;
  const list=quietScenes(book[1]);scene=list[(list.indexOf(scene)+delta+list.length)%list.length];
  resetTime();ui();
}
function jump(next){
  if(locked)return;view=next;resetTime();ui();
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
  }catch{$('#notice').textContent=T('this browser couldn’t open the kitchen book.');}
  finally{locked=false;resetTime();ui();}
}
function large(s){
  halt();G.bigger(s);const dlg=$('#bigger');
  if(es){dlg.setAttribute('aria-label',T('in large letters'));dlg.querySelector('button').textContent=T('close');}
  dlg.addEventListener('close',()=>{wake();listen();},{once:true});
}
function ui(){
  const nav=$('nav'),links=$('#links'),a=names(book),b=book[1];
  const m=memory(),hasFinal=book[3].length>0;
  $('#make').hidden=Boolean(scratch);$('#tools').hidden=Boolean(scratch);
  nav.replaceChildren();links.replaceChildren();
  const title=m?'a name to remember':gentle(b)||!b[5]?'what name fits?':b[5]==='he'?'what shall we call him?':'what shall we call her?';
  setText($('#title'),T(title));setText($('#by'),[b[6],T('asked by {person}',{person:'⁨'+b[3]+'⁩'})].filter(Boolean).join(' · '));
  $('#sound').hidden=m;$('#picker').hidden=m||view!=='try'&&view!=='papers'||!a.length;
  select($('#names'),a);if(!a.includes(current))current=a[0]||'';$('#names').value=current;
  $('#names').onchange=()=>{current=$('#names').value;pick=current;resetTime();ui();};
  if(m){
    C.setAttribute('aria-label',b[7]);button(nav,'read the name',()=>large(b[7]));
  }else if(view==='try'){
    C.setAttribute('aria-label',T(scenes[scene]));
    if(a.length){
      button(nav,'next scene',()=>chooseScene(1));button(nav,'previous scene',()=>chooseScene(-1));
      if(!scratch&&own())button(nav,'on the kitchen floor',placeSlips);
    }
    if(!scratch&&!demo&&!hasFinal&&(book[4][1]||book[2].length<12))button(nav,'add your names',()=>dialog('add'));

  }else if(view==='papers'){
    C.setAttribute('aria-label',T('one slip for each name.'));
    if(!gentle(b))button(nav,b[5]==='she'?'let her choose':b[5]==='he'?'let him choose':'let this one choose',lottery);
    button(nav,'use this name',()=>takeSlip(current));button(nav,'go back',()=>jump('try'));
  }else if(view==='walk'){
    C.setAttribute('aria-label',T('the kitchen'));
    button(nav,b[2]==='dog'?'call the name':'use this name',finish,'call').disabled=visual().step<3;
  }else if(view==='return'){
    C.setAttribute('aria-label',ending(b,pick));button(nav,'read the certificate',()=>jump('cert'));
  }else{
    C.setAttribute('aria-label',T('the name certificate'));
    button(nav,'read the certificate',()=>large([book[3][0],...a.filter(n=>canonical(n)!==canonical(book[3][0]))].join('\n')));
  }
  if(!demo&&!scratch&&view==='cert')button(nav,'send to the chat',()=>dialog('pass'));
  if(scratch)button(nav,'back to the slips',resumeDraft);
  if(!demo){
    button(links,'pass the book',()=>dialog('pass'));
    if(!m)button(links,'bring copies together',()=>dialog('merge'));
    if(book[4][0]&&!m)button(links,'your kitchen link',()=>dialog('keeper'));
  }else button(links,'make a new book',()=>dialog('make'));
  if(!m)setText($('#say'),caption(visual()));else $('#say').textContent='';
  if(view==='try'&&!m){
    const list=quietScenes(b),next=list[(list.indexOf(scene)+1)%list.length],token=epoch;
    Promise.all(assets(book,visual()).map(k=>picture(k).ready)).then(()=>{
      if(token===epoch&&view==='try'&&scene!==next)assets(book,{mode:'try',s:next}).forEach(picture);
    });
  }
  wake();
}
function keep(next){
  if(!demo)history.replaceState(null,'',link(next));
  book=next;
}
function startView(){
  scene=quietScenes(book[1])[0];view=book[3].length?'cert':'try';current=names(book)[0]||'';pick=book[3][0]||'';
  resetTime();ui();
}
async function start(){
  const token=++epoch;scratch=null;halt();if(D.open)D.close();locked=true;
  let data,notice='';if(location.hash||location.pathname.includes('/you'))try{data=await check(readFragment(location.hash));}
  catch{notice="part of this link is missing. here's one anyway.";}
  if(token!==epoch)return;demo=!data;book=data||sample();locked=false;
  $('#notice').textContent=T(notice);startView();
}
let down=null;
C.onpointerdown=e=>{if(e.isPrimary)down=[e.clientX,e.clientY];};
C.onpointercancel=()=>{down=null;};
C.onpointerup=e=>{
  if(!e.isPrimary||!down)return;const dx=e.clientX-down[0],dy=e.clientY-down[1];down=null;
  if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy))chooseScene(dx<0?1:-1);
};
const box=$('#link'),ask=$('#ask'),first=$('#first'),second=$('#second');
function clearStatus(){info.replaceChildren();box.hidden=true;box.value='';file=null;F.textContent=T('as a video');}
function dialog(which){
  if(locked||job)return;
  mode=which;halt();clearStatus();const ver=++formVersion,make=which==='make',add=which==='add';
  $('#try').hidden=!make&&!add;$('#try').disabled=false;$('#about').hidden=!make;$('#slips').hidden=!make&&!add;$('#paste').hidden=which!=='merge';
  $('#send').hidden=which==='keeper';F.hidden=!['make','add','pass'].includes(which);$('#send').disabled=false;
  let title={make:'start a book',add:'add your names',merge:'bring copies together',pass:'pass the book',keeper:'your kitchen link'}[which];
  $('#heading').textContent=T(title);$('#send').textContent=T(which==='merge'?'join the copies':'send it');
  $('#help').textContent=T(make?'start with a name, or leave the slips blank.':add?'these two slots hold your suggestions.':which==='keeper'?'the kitchen link is yours. use “pass the book” for the chat.':'');
  $('#incoming').value='';$('#secondlabel').hidden=false;first.readOnly=second.readOnly=false;
  if(make){
    ask.value=$('#desc').value=$('#family').value=first.value=second.value='';$('#kind').value='dog';$('#pron').value='';$('#memory').checked=false;
    seedBook=null;seedError=false;$('#try').disabled=$('#send').disabled=true;
    newBook([]).then(d=>{if(ver===formVersion){seedBook=d;$('#try').disabled=$('#send').disabled=false;}}).catch(()=>{if(ver===formVersion){seedError=true;info.textContent=T('this browser couldn’t open the kitchen book.');}});
  }
  if(add){
    const row=book[2].find(r=>r[0]===book[4][1])||[];
    first.value=row[1]||'';second.value=row[2]||'';first.readOnly=Boolean(row[1]);second.readOnly=Boolean(row[2]);
  }
  D.showModal();
  if(which==='keeper'){box.hidden=false;box.value=link(book);box.focus();box.select();}
  else if(make)ask.focus();else if(add)first.focus();else if(which==='merge')$('#incoming').focus();
}
function draft(){
  if(mode==='pass')return book;
  if(mode==='add'&&(book[3].length||memory()))fail(broken);
  const making=mode==='make',mem=making&&$('#memory').checked;
  const a=first.value.trim()?name(first.value):'',b=!mem&&second.value.trim()?name(second.value):'';
  let base=book;
  if(making){
    if(!seedBook||seedError)fail('this browser couldn’t open the kitchen book.');
    if(!ask.value.trim())fail('who’s asking, please?');
    if(G.letters(ask.value.trim()).length>32||G.letters($('#family').value.trim()).length>32)fail('up to 32 letters in each of those lines.');
    if(G.letters($('#desc').value.trim()).length>60)fail('up to 60 letters for the description.');
    if(mem&&!a)fail('a name for the book, please.');
    base=[1,[...seedBook[1].slice(0,2),$('#kind').value,text(ask.value,32),text($('#family').value,32,true),$('#pron').value,text($('#desc').value,60,true),mem?a:''],[],[],[...seedBook[4]]];
  }else if(!a&&!b)fail('a name for the book, please.');
  if(mem||!a&&!b)return base;
  const row=[base[4][1]||pendingID,...[a,b].filter(Boolean)];
  const packet=[1,base[1],[row],[],[base[4][0],row[0]]];
  return merge(base,packet);
}
let pendingID=id();
function getDraft(){try{return draft();}catch(e){info.textContent=T(e.message);return null;}}
$('#try').onclick=()=>{
  const next=getDraft();if(!next)return;
  if(!next[1][7]&&!names(next).length){info.textContent=T('a name for the book, please.');return;}
  scratch={book,demo,view,scene,current,pick,pendingID};book=next;demo=false;
  D.close();startView();
  const proposed=first.value.trim()||second.value.trim();
  if(proposed){current=names(next).find(s=>canonical(s)===canonical(proposed))||current;ui();}
};
function resumeDraft(){
  if(!scratch)return;
  ({book,demo,view,scene,current,pick,pendingID}=scratch);scratch=null;ui();halt();clearStatus();
  D.showModal();first.focus();
}
function remember(d){
  const wasDemo=demo;demo=false;try{keep(d);}catch(e){demo=wasDemo;throw e;}
  startView();
}
$('#make').onclick=()=>dialog('make');
D.addEventListener('input',()=>{if(job)return;clearStatus();if(mode==='make')$('#secondlabel').hidden=$('#memory').checked;});
$('#back').onclick=()=>{if(job){job.abort();}D.close();};
D.addEventListener('cancel',()=>job?.abort());
D.addEventListener('close',()=>{formVersion++;pendingID=id();wake();if(!muted)listen();});
G.fit(D);
$('#send').onclick=async()=>{
  if(job||locked)return;
  if(mode==='merge'){
    const snapshot=book,version=formVersion;locked=true;
    try{const other=await imported($('#incoming').value);
      if(snapshot!==book||version!==formVersion||!D.open)return;
      keep(merge(book,pub(other)));D.close();startView();$('#notice').textContent=T('the copies are together.');
    }catch(e){info.textContent=T(lex.has(e.message)?e.message:broken);}
    finally{locked=false;wake();}return;
  }
  const next=getDraft();if(!next)return;
  if(mode!=='pass'){
    remember(next);mode='pass';$('#try').hidden=true;$('#about').hidden=$('#slips').hidden=true;
    $('#heading').textContent=T('pass the book');$('#help').textContent=T(next[4][0]?'save the kitchen link. paste returned copies there.':'send this copy back to {person}.',{person:next[1][3]});
  }
  G.send(link(pub(next)),{info,box});
};
// A little air through leaves, a breath-shaped whistle, and nails on boards.
// No recordings. The export uses its own clock and its own sound buffer.
function track(rate,kind,d){
  const movie=kind==='film',duration=movie?16:kind==='park'?1.35:.72;
  const buffer=new AudioBuffer({sampleRate:rate,length:Math.ceil(duration*rate),numberOfChannels:1});
  if(d[1][7])return buffer;
  const out=buffer.getChannelData(0),soft=gentle(d[1]),dog=d[1][2]==='dog'&&!soft;
  let seed=7919,air=0,angle=0;
  const calls=soft?[]:movie?[.16,.95,1.68,...(dog?[11.65]:[])]:kind==='park'?[.08]:[];
  const steps=dog?(movie?[7.8,7.91,8.3,8.46,9.5,10.15,10.27,10.68,11.82,11.97]:kind==='claws'?[.03,.13,.39,.50]:[]):[];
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
    out[i]=v*range(t*40)*range((duration-t)*20);
  }return buffer;
}
function silence(){G.close(ac);ac=null;}
function soundCue(k){
  if(ac?.state!=='running'||memory()||D.open)return;
  const src=ac.createBufferSource();src.buffer=track(24000,k,book);src.connect(ac.destination);src.start();
}
async function listen(){
  if(muted||sleeping||D.open||memory()||document.hidden)return;
  try{const here=ac||(ac=new (window.AudioContext||window.webkitAudioContext)());await here.resume();wake();}
  catch{muted=true;silence();G.loud(false);soundLabel();$('#notice').textContent=T('sound couldn’t start.');}
}
function soundLabel(){const e=$('#sound');e.textContent=T(muted?'sound is off':'sound is on');e.setAttribute('aria-pressed',String(!muted));}
$('#sound').onclick=()=>{muted=!muted;G.loud(!muted);soundLabel();if(muted)silence();else{lastTone='';listen();}};
const support=import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}})).ok)filmFn=m.film;}).catch(()=>{});
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}
  catch(e){if(e.name==='AbortError')return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
F.onclick=async()=>{
  if(file)return deliver(file);if(job)return;
  const d=getDraft();if(!d)return;
  if(!d[1][7]&&!names(d).length){info.textContent=T('a name for the film, please.');return;}
  const task=job=new AbortController();halt();
  for(const [key,v] of cache)if(!v.image)cache.delete(key);
  const fields=[...D.querySelectorAll('input,select,textarea,#try,#send,#film')];
  const before=fields.map(e=>e.disabled);fields.forEach(e=>e.disabled=true);box.hidden=true;info.textContent='';
  try{
    await support;if(!filmFn){info.textContent=T('video needs another browser. the link works here.');return;}
    await document.fonts?.ready;
    const out=await filmFn({...options,seconds:16,signal:task.signal,draw:movieRenderer(d),sound:track(48000,'film',d),
      onProgress:p=>F.textContent=T('{percent}%',{percent:Math.round(p*100)})});
    if(!task.signal.aborted)file=new File([out.blob],'nameit.mp4',{type:'video/mp4'});
  }catch(e){if(!task.signal.aborted)info.textContent=T(e.message==='the film needs its paintings.'?e.message:'the video couldn’t finish. the link works.');}
  finally{job=null;fields.forEach((e,i)=>e.disabled=before[i]);F.textContent=T(file?'send the video':'as a video');wake();}
};
G.nap(()=>{sleeping=true;halt();},()=>{sleeping=false;wake();listen();});
window.addEventListener('hashchange',start);
document.fonts?.load('500 16px Jost').then(()=>{mugName=null;lastFrame=0;wake();}).catch(()=>{});
start();
const preview=movieRenderer(sample());
window.NAMEIT={seconds:16,draw:(ctx,t)=>preview(ctx,t)};
})();