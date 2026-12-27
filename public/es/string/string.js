/* A loose end of red wool. Pull it, and the tangle by the chair comes undone a loop at a time and writes what somebody wrote, in their own hand, or draws what they drew. It catches once, and once there’s a paw on it. She’s asleep, she says. It’s all one piece of yarn, end to end, and at the end you can wind it back or send one of your own: pointcast.xyz/string/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict';
const G=GIFT,$=s=>document.querySelector(s),el=k=>document.createElement(k),
 C=$('#floor'),pad=$('#pad'),grip=$('#catch'),form=$('#maker'),F=$('#film'),A=$('#awake'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),lang=document.documentElement.lang,
 es=/^es\b/i.test(lang)||location.pathname.startsWith('/es/'),
 spain=/^es-ES/i.test(lang)||/^es-ES/i.test(navigator.language),
 {PI,sin,cos,abs,min,max,floor,round,hypot}=Math,cycle=2*PI,now=()=>performance.now()/1000,
 K=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,p)=>a+(b-a)*p,E=t=>K(t)**2*(3-2*K(t)),step=(a,b,x)=>E((x-a)/(b-a)),
 seed=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
const sheet=`pull this.|jala.
give it a pull.|tira.
pointcast|pointcast
make one|crear
sound off|sin sonido
sound on|con sonido
retry sound|reintentar
come over.|ven.
a loose end of red wool.|un cabo suelto de lana roja.
a cat asleep on a chair. a tangle of red wool on the boards.|una gata duerme en una silla. en el suelo, un enredo de lana roja.
the yarn is writing across the floor.|la lana va escribiendo en el suelo.
a loop draws tight.|se aprieta un nudo.
one eye opens. a paw holds the yarn.|se abre un ojo. una patita sujeta la lana.
the cat lets go.|la gata la suelta.
the cat sleeps with a loop around one ear.|la gata duerme con una vuelta de lana en la oreja.
the yarn lies across the floor.|la lana está tendida en el suelo.
pull the loose end.|jala la punta.
hold the end and pull.|tira de la punta.
a little more.|un poco más.
ease off, then pull again.|afloja y vuelve a jalar.
let go, then try again.|suelta y vuelve a tirar.
she’s got it.|la tiene ella.
there it goes.|ahí va.
pull for me|ver cómo sale
pause|pausa
keep pulling|seguir
read it plainly|leer en letra clara
somebody drew you something.|alguien te hizo un dibujo.
in large letters|en letra grande
close|salir
once more|otra vez
wind it back|enrollar
round and round.|dale vueltas.
wind for me|enrollar
send one back|responder
your end.|tu turno.
draw a line|dibujar
type instead|escribir
a space to write or draw.|un espacio para escribir o dibujar.
undo|deshacer
start over|borrar
for somebody who can’t see it, what does it say?|si alguien no lo ve, ¿qué dice?
what should it say? · up to 40 letters|¿qué va a decir? · hasta 40 letras
a hand for the words|una letra para la frase
Nico|Nico
Luz|Luz
Sol|Sol
lay it out already|dejar la lana tendida
it’ll be there to read, with the words underneath.|se verá desde el principio, con el texto debajo.
see it|ver
go back|volver
there’s help here.|aquí hay ayuda.
anyone with the link can read it.|quien tenga el enlace puede leerlo.
send it|enviar
as a video|en video
edit|editar
copy link|copiar
copy the link|copiar enlace
show the link|ver enlace
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
link copied |enlace copiado 
part of this link is missing. here's one anyway.|falta un pedacito del enlace. aquí va otro.
a line on the board, please.|traza una línea, por favor.
a few words, please.|unas palabras, por favor.
up to 40 letters, please.|hasta 40 letras, por favor.
up to 90 letters here, please.|aquí caben hasta 90 letras.
this needs a shorter line to fit in the link.|hace falta una línea más corta para el enlace.
try those words on the drawing pad.|prueba a escribirlo con el dedo.
send or save|compartir
tap to record|grabar
cancel · {n}%|parar · {n}%
this browser can send the link. for video, try another browser.|aquí se puede enviar el enlace. para el video, prueba en otro navegador.
the video couldn’t finish. the link works.|no se pudo terminar el video. el enlace funciona.
nothing saved? open the link in a browser.|¿no se guardó? abre el enlace en un navegador.
pull-this.mp4|jala.mp4
pull-this.webm|jala.webm`;
const lex=new Map(sheet.split('\n').map(s=>s.split('|'))),
 L=(k,v={})=>(es?lex.get(k)??k:k).replace(/\{(\w+)\}/g,(_,i)=>v[i]),
 title=es&&spain?'give it a pull.':'pull this.',normal=es&&spain?'hold the end and pull.':'pull the loose end.',
 broken="part of this link is missing. here's one anyway.",long='this needs a shorter line to fit in the link.',
 plain=x=>x.words||L('somebody drew you something.'),fail=k=>{throw Error(k);};
if(es)document.documentElement.lang='es';
function translate(root){
 if(!es)return;
 for(const e of [root,...root.querySelectorAll('*')]){
  for(const n of e.childNodes)if(n.nodeType===3&&lex.has(n.data)&&n.data!==L(n.data))n.data=L(n.data);
  const a=e.getAttribute('aria-label');if(lex.has(a)&&a!==L(a))e.setAttribute('aria-label',L(a));
 }
}
translate(document.body);
const label=(e,s)=>{if(e.textContent!==s)e.textContent=s;},show=(id,y)=>{$(id).hidden=!y;};
function clean(s){return s.normalize().replace(/\s+/gu,' ').trim();}
function valid(s){
 return !s||(/[^\p{Z}\p{M}\p{C}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\u202a-\u202e\u2066-\u206f\ud800-\udfff]/u.test(s));
}
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\p{M}\p{Cf}'’]/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function help(s){
 const a=fold(s).replace(/\b(?:me quiero morir|quiero morirme) de (?:la )?risa\b/g,'');
 return /\b(?:unsafe|not safe|(?:dont|doesnt|do not) feel safe|in danger|cant (?:keep myself safe|go on|go home)|scared to go home|(?:hurts?|hits?|threatens?|hurting|hitting|abusing|threatening) me|help me (?:now|please)|i need help now|suicid\w*|end my life|(?:harm|hurt|kill) myself|(?:wanna|want to|wish i could) (?:die|go where (?:she|he|they) (?:is|are))|dont want to (?:live|wake up|be here)|no (?:estoy|me siento|estamos) (?:a salvo|segur[ao]s?(?: aqui| en casa|$))|en peligro|tengo miedo|me (?:pega|hace dano|golpea|amenaza)|no quiero (?:vivir|despertar|seguir viviendo)|quiero (?:morir\w*|matarme|hacerme dano|irme con (?:el|ella))|me quiero morir|quitarme la vida|no puedo mas|socorro|ayudame por favor)\b/u.test(a)||/🆘|لست بأمان|في خطر|죽고 싶|살려줘/u.test(s);
}
function tender(s){
 const a=fold(s).replace(/\b(?:dying to|death by chocolate|de muerte|pan de muerto|died laughing|me muero de risa|sick of)\b/g,' ');
 return help(s)||/\b(?:hospital\w*|hospice|icu|er|ambulance|died|dying|death|dead|passed (?:on|away)|funeral\w*|burial|grie[fv]\w*|memorial|(?:the|a) wake|cemetery|loss|we lost|lost (?:my|a|our|your|the)|(?:she|he|they|hes|shes|mums|moms|dads) (?:is |are )?gone|condolences|im sorry|sorry (?:about|for|to hear)|no words|bad news|hard (?:day|week|time)|awful|terrible|sick|ill|illness\w*|accident\w*|hurt|diagnos\w*|biopsy|treatment|surgery|operation|cancer|chemo\w*|miscarri\w*|stillborn|divorce|laid off|evicted|heart attack|stroke|emergency|mourning|rehab\w*|murio|muert[ao]s?|muerte|fallec\w*|se (?:nos |me )?fue|perdi(?:mos|da)?|velorio|velatorio|duelo|luto|pesame|condolencias|tanatorio|entierro|urgencias|uci|ambulancia|infarto|derrame|quimio\w*|cirugia|operacion|operaron|tratamiento|enferm\w*|internad[ao]|aborto|malas? noticias?|semana (?:dura|dificil|terrible)|lo siento|sin palabras|me echaron|despidieron|divorcio|fuerza|que te mejores|descanse en paz)\b/u.test(a)||/🕯|🖤|⚰|💔|🪦|🏥|جنازة|مات|وفاة|مستشفى|병원|장례|亡く|医院|去世/u.test(s);
}
// Integer coordinates on a 360 by 220 sheet. Nearby samples take one byte.
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),lerp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
function simplify(P,err){
 if(P.length<3)return P.slice();
 const mark=new Uint8Array(P.length),q=[0,P.length-1];mark[0]=mark[P.length-1]=1;
 while(q.length){
  const j=q.pop(),i=q.pop(),[x,y]=P[i],u=P[j][0]-x,v=P[j][1]-y,d=u*u+v*v||1;
  let best=err*err,m=0;
  for(let k=i+1;k<j;k++){
   const a=P[k][0]-x,b=P[k][1]-y,t=K((a*u+b*v)/d),z=(a-u*t)**2+(b-v*t)**2;
   if(z>best){m=k;best=z;}
  }
  if(m){mark[m]=1;q.push(i,m,m,j);}
 }
 return P.filter((_,i)=>mark[i]);
}
function encode(P){
 const bytes=[];let x=-999,y=0;
 for(const [u,v] of P){
  const a=u-x,b=v-y;
  if(abs(a)<=7&&abs(b)<=7)bytes.push(15*(a+7)+b+7);
  else if(abs(a)<=63&&abs(b)<=63)bytes.push(225+(a+63>>4),(a+63&15)*16+(b+63>>3),b+63&7);
  else bytes.push(233+(u>>8),u&255,v);
  x=u;y=v;
 }
 return btoa(String.fromCharCode(...bytes)).replace(/=+$/,'');
}
function decode(s){
 if(!/^[\w+/]{1,1800}$/.test(s))fail(broken);
 const a=atob(s);if(btoa(a).replace(/=+$/,'')!==s)fail(broken);
 let i=0,x=-999,y=0,size=0;const P=[];
 const take=()=>{if(i>=a.length)fail(broken);return a.charCodeAt(i++);};
 while(i<a.length){
  let z=take();
  if(z<225){x+=floor(z/15)-7;y+=z%15-7;}
  else if(z<233){const b=take(),c=take();if(c>7)fail(broken);x+=(z-225)*16+(b>>4)-63;y+=(b&15)*8+c-63;}
  else if(z<=234){x=(z-233)*256+take();y=take();}
  else fail(broken);
  if(x<0||x>360||y<0||y>220)fail(broken);
  if(P.length)size+=dist(P[P.length-1],[x,y]);
  P.push([x,y]);
 }
 if(P.length<2||size<2||size>8500)fail(broken);
 return P;
}
const address=v=>location.origin+'/es/string/you/#'+G.write(v);
function check(v){
 if(!Array.isArray(v)||v.length!==7)fail(broken);
 const [ver,id,trip,style,words,ink,soft]=v;
 if(ver!==1||!Number.isInteger(id)||id<0||id>4294967295||!Number.isInteger(trip)||trip<0||trip>65535||
 ![-1,0,1,2].includes(style)||typeof words!=='string'||words.length>1300||words!==clean(words)||!valid(words)||
 G.letters(words).length>(style<0?90:40)||typeof ink!=='string'||(style<0?!ink:ink!==''||!words)||
 typeof soft!=='boolean'||address(v).length>2500)fail(broken);
 return {v,id,trip,style,words,ink:ink?decode(ink):null,quiet:soft||tender(words)};
}

// Pen routes, with the baseline at zero and ascenders above it.
const pen={
 a:'8 8 6 10 2 9 0 4 1 1 4 0 8 5 9 10 8 2 10 0 13 3',
 b:'0 0 4 8 6 17 4 19 1 15 0 4 2 0 6 1 9 6 8 10 5 9 5 5 9 3 12 4',
 c:'0 2 0 5 3 9 7 10 8 8 7 10 3 9 0 4 1 1 5 0 11 3',
 d:'8 8 6 10 2 9 0 4 1 0 5 1 9 8 12 19 10 17 8 3 10 0 13 3',
 e:'0 4 5 5 8 8 6 10 2 9 0 4 2 0 6 0 11 3',
 f:'0 3 6 11 9 18 7 20 4 17 4 -5 6 -9 9 -6 8 -2 4 3 12 5',
 g:'8 8 6 10 2 9 0 3 2 0 6 2 9 10 8 -5 4 -10 0 -10 -1 -7 5 -3 14 3',
 h:'0 1 6 13 6 19 3 18 1 12 0 0 3 6 7 10 9 8 9 2 11 0 14 3',
 i:'0 3 3 9 3 11 1 13 3 15 5 13 3 11 3 9 2 2 4 0 7 3',
 j:'0 3 5 9 5 11 3 13 5 15 7 13 5 11 5 9 4 -4 1 -10 -3 -9 -2 -6 10 3',
 k:'0 0 5 13 5 19 2 18 1 12 0 0 2 5 8 10 9 8 6 5 3 5 7 1 10 0 13 3',
 l:'0 2 6 13 6 18 4 19 1 15 0 5 2 0 5 0 9 3',
 m:'0 3 2 10 2 0 5 7 8 10 9 7 9 0 12 7 16 10 17 7 17 2 19 0 22 3',
 n:'0 3 2 10 2 0 6 8 9 10 11 8 11 2 13 0 16 3',
 o:'8 8 6 10 2 9 0 5 1 1 5 0 9 4 9 8 6 10 5 8 8 6 12 6',
 p:'0 3 3 10 1 -9 3 4 7 10 11 8 10 3 6 0 4 2 6 0 13 2',
 q:'8 9 4 10 1 7 0 2 3 0 7 3 9 10 9 -8 12 -6 9 -3 14 3',
 r:'0 2 4 8 4 11 2 10 4 8 9 8 8 2 10 0 13 3',
 s:'0 3 6 10 6 7 9 3 7 0 3 0 1 2 5 0 12 3',
 t:'0 2 5 16 4 10 0 10 10 11 4 10 3 2 5 0 8 1 11 4',
 u:'0 4 2 10 1 3 2 0 6 1 10 10 9 2 11 0 14 3',
 v:'0 5 2 10 4 1 6 0 10 6 10 10 8 8 11 6 14 6',
 w:'0 4 2 10 2 1 5 0 9 9 10 1 13 0 17 6 17 10 15 8 18 6 21 6',
 x:'0 8 2 10 10 0 6 5 0 0 11 10 6 5 10 0 14 3',
 y:'0 4 2 10 1 3 3 0 7 2 10 10 9 -4 5 -10 1 -10 0 -7 6 -3 15 3',
 z:'0 6 3 10 8 9 2 1 8 2 10 -3 6 -9 2 -10 1 -7 14 3',
 A:'0 0 9 18 13 0 12 7 5 6 16 7',B:'0 0 2 17 0 14 5 18 12 16 10 11 3 9 10 9 13 5 9 0 2 1 16 1',
 C:'0 3 0 7 5 16 12 18 14 14 12 18 5 16 0 7 2 1 8 0 16 4',D:'0 0 2 17 0 14 5 18 13 16 16 9 12 2 2 0 18 1',
 E:'0 2 0 4 4 9 2 12 3 16 10 18 13 15 10 18 3 16 2 12 4 9 9 10 4 9 0 4 3 0 10 0 15 3',F:'0 14 4 17 15 18 6 17 3 0 5 8 13 9',
 G:'0 3 0 6 2 14 9 18 14 15 9 18 2 14 0 5 3 0 10 1 13 8 7 7 14 8 12 -5 8 -8 6 -5 17 3',
 H:'0 1 4 18 2 8 14 9 16 18 13 2 15 0 18 3',I:'0 1 5 2 7 17 1 16 11 18 7 17 5 2 11 1',
 J:'0 15 14 18 10 17 7 1 4 -5 0 -4 1 0 14 3',K:'0 1 3 18 1 7 15 18 5 9 12 1 17 2',
 L:'0 3 6 12 6 18 3 17 3 5 0 0 6 1 12 0 16 3',M:'0 0 4 18 9 3 18 18 17 2 21 2',
 N:'0 1 3 18 14 0 16 18 19 15',O:'9 17 4 15 0 7 3 1 10 0 15 6 15 14 10 18 7 15 10 11 19 9',
 P:'0 1 3 17 1 14 6 18 14 16 13 10 6 7 4 9 16 6',Q:'9 17 4 15 0 7 3 1 10 0 15 6 15 14 10 18 4 13 1 5 4 1 9 4 17 -2',
 R:'0 1 3 17 1 14 6 18 14 16 12 10 5 8 14 0 18 2',S:'0 3 6 0 12 2 12 6 2 13 5 17 11 18 13 14 11 18 5 17 2 13 12 6 12 2 6 0 16 3',
 T:'0 15 4 17 17 18 9 17 6 1 9 0 14 3',U:'0 14 3 18 1 4 4 0 10 1 16 18 14 2 18 3',
 V:'0 15 3 18 6 0 16 18 17 14',W:'0 16 3 18 5 0 12 15 15 0 24 18 25 14',
 X:'0 17 13 0 7 8 0 0 15 18 8 9 13 0 18 2',Y:'0 14 2 18 2 8 7 6 13 17 10 0 6 -7 2 -6 2 -3 17 3',Z:'0 14 3 17 14 17 0 0 7 1 13 0 17 3',
 0:'3 0 0 5 2 12 6 14 10 10 9 3 5 0 13 1',1:'4 0 6 15 1 11 6 15 4 0 11 0',
 2:'0 0 7 5 10 10 8 14 3 14 0 10 3 14 8 14 10 10 7 5 0 0 13 1',3:'0 2 5 0 10 2 9 7 4 7 10 12 5 15 0 11 5 15 10 12 4 7 9 7 10 2 5 0 13 0',
 4:'7 0 8 15 0 5 11 5 7 5 7 0 14 0',5:'0 2 3 0 8 1 10 6 6 9 1 7 2 14 10 15 2 14 1 7 6 9 10 6 8 1 3 0 13 1',
 6:'0 2 0 5 4 13 10 15 4 13 0 5 2 0 8 1 10 6 7 8 1 6 2 2 6 0 13 2',7:'4 0 11 14 1 14 0 11 1 14 11 14 4 0 13 1',
 8:'4 0 0 3 6 7 10 11 7 15 2 13 3 9 10 4 8 0 4 0 13 1',9:'5 0 8 3 10 12 7 14 2 13 0 8 5 6 10 11 8 3 5 0 13 0',
 '.':'1 0 3 2 4 0 2 -1 1 0',',':'1 1 2 -1 0 -4 4 1',"'":'1 11 3 15 2 11 4 8',
 '!':'2 0 1 1 2 3 1 15 3 18 5 15 3 3 4 1 2 0 8 0','?':'4 0 2 1 4 3 5 7 10 10 9 15 3 16 0 12 3 16 9 15 10 10 5 7 4 3 6 1 4 0 11 0',
 '-':'0 5 8 5','&':'4 0 8 1 12 6 8 1 4 0 0 2 1 6 7 11 8 15 4 17 2 13 5 8 12 0 16 0','+':'5 1 5 6 5 12 5 6 0 6 10 6 5 6 5 1 11 1',':':'5 0 3 1 5 2 5 8 3 10 6 11 7 9 5 8 5 2 7 1 5 0 11 0',
 '♥':'8 0 0 10 2 15 6 15 9 11 14 16 18 12 17 8 8 0 20 2'
};
function smooth(P,t=.155){
 if(P.length<3)return P.slice();
 const out=[P[0]];
 for(let i=1;i<P.length;i++){
  const a=P[i-2]||P[0],b=P[i-1],c=P[i],d=P[i+1]||c;
  const n=K(Math.ceil(dist(b,c)/3),2,15);
  for(let j=1;j<=n;j++){
   const u=j/n,v=1-u;
   out.push([0,1].map(k=>mix(b[k],c[k],u*u*(3-2*u))+3*t*u*v*(v*(c[k]-a[k])-u*(d[k]-b[k]))));
  }
 }
 return out;
}
function extent(P){
 let l=Infinity,r=-Infinity,t=l,b=r;
 for(const [x,y] of P){l=min(l,x);r=max(r,x);t=min(t,y);b=max(b,y);}
 return [l,t,max(.1,r-l),max(.1,b-t)];
}
function fit(P,x,y,w,h){
 const [a,b,u,v]=extent(P),z=min(w/u,h/v);
 return P.map(([i,j])=>[x+(w-u*z)/2+(i-a)*z,y+(h-v*z)/2+(j-b)*z]);
}
function script(s,k,r){
 const P=[];let x=0;
 for(let ch of G.letters(s)){
  if(ch===' '){P.push([x+6,1.5],[x+11,1]);x+=14;continue;}
  const [c,accent]=Array.from(ch.normalize('NFD').replace(/[’‘]/g,"'").replace(/❤/g,'♥'));
  const base=c==='¿'?'?':c==='¡'?'!':c;
  if(!pen[base])return trace(s,k);
  const v=pen[base].split(' ').map(Number),w=v[v.length-2],a=[];
  for(let i=0;i<v.length;i+=2)a.push(c!==base?[w-v[i],10-v[i+1]]:[v[i],v[i+1]]);
  if(accent&&accent!=='\ufe0f'){
   const y=/[A-Z]/.test(c)?21:13,m=w*.39;
   const j=a.reduce((j,[u,v],i)=>v-abs(u-m)*.4>a[j][1]-abs(a[j][0]-m)*.4?i:j,0);
   a.splice(j+1,0,[m,y],...(accent==='\u0303'?[[m+2,y+2],[m+5,y],[m+7,y+2]]:accent==='\u0308'?[[m+1,y+1],[m+4,y],[m+5,y+1]]:[[m+4,y+4]]),[m,y],a[j]);
  }
  const lean=[.19,.038,.405][k]+(r()-.5)*.12,height=[1,.95,1.17][k]+(r()-.5)*.17;
  const bounce=(r()-.5)*[2.1,1,3][k]+sin(x*.076)*.9;
  for(const [u,v] of a){
   const y=v*height;
   P.push([x+u+y*lean+(r()-.5)*.55,-y+bounce+(r()-.5)*.55]);
  }
  x+=w+[.25,2.25,-.25][k];
 }
 return smooth(P,[.175,.235,.115][k]);
}

// Shape a whole run before tracing its center. In particular, never separate Arabic letters.
function trace(s,k){
 const tmp=el('canvas'),rtl=G.way(s)==='rtl',font='500 49px Jost,system-ui,sans-serif';
 let c=tmp.getContext('2d',{willReadFrequently:true});c.font=font;
 const w=tmp.width=min(1800,Math.ceil(c.measureText(s).width)+36),h=tmp.height=104;
 c.font=font;c.direction=rtl?'rtl':'ltr';c.textAlign='center';c.fillText(s,w/2,66,w-32);
 const d=c.getImageData(0,0,w,h).data,b=new Uint8Array(w*h);
 for(let i=w;i<w*(h-1);i++)if(i%w&&i%w!==w-1)b[i]=+(d[4*i+3]>88);
 tmp.width=1;
 const near=[-w,1-w,1,1+w,w,w-1,-1,-1-w];
 for(let pass=0;pass<30;pass++){
  let changed=0;
  for(let side=0;side<2;side++){
   const del=[];
   for(let i=w;i<b.length-w;i++)if(b[i]){
    let count=0,starts=0,prev=b[i-w-1];
    for(const a of near){const z=b[i+a];count+=z;if(z&&!prev)starts++;prev=z;}
    if(count<2||count>6||starts!==1)continue;
    const n=b[i-w],e=b[i+1],s=b[i+w],l=b[i-1];
    if(side?(n*l*(s+e)):(e*s*(n+l)))continue;
    del.push(i);
   }
   for(const i of del)b[i]=0;changed+=del.length;
  }
  if(!changed)break;
 }
 const dots=[],P=[],point=i=>[i%w,floor(i/w)];
 for(let i=0;i<b.length;i++)if(b[i])dots.push(i);
 let prev=[rtl?w:0,65];
 for(let n=0;n<200;n++){
  let root=-1,cost=Infinity;
  for(const i of dots)if(b[i]){
   const p=point(i),z=dist(p,prev)+(rtl?w-p[0]:p[0])*.3;
   if(z<cost){root=i;cost=z;}
  }
  if(root<0)break;
  const via=new Map([[root,0]]),q=[root];b[root]=0;let end=root;
  for(let a=0;a<q.length;a++){
   const i=q[a];if((rtl?-1:1)*(i%w-end%w)>0)end=i;
   for(const j of near)if(b[i+j]){b[i+j]=0;via.set(i+j,i);q.push(i+j);}
  }
  const path=new Set();
  for(let i=end;i;i=via.get(i))path.add(i);
  const walk=[root],run=[];
  while(walk.length){
   const i=walk.pop();run.push(point(abs(i)));
   if(i<0)continue;
   const children=near.map(a=>i+a).filter(j=>via.get(j)===i);
   for(const j of children)if(path.has(j))walk.push(j);
   for(const j of children)if(!path.has(j))walk.push(-i,j);
  }
  if(q.length<4){const [x,y]=point(root);run.push([x+2,y-1],[x+2,y+2],[x,y]);}
  P.push(...simplify(run,.95));prev=point(end);
 }
 if(P.length<2)fail('try those words on the drawing pad.');
 const stroke=smooth(P.map(([x,y])=>[x+(64-y)*[.04,0,.14][k],y+sin(x*.036+k)*[1.7,.5,2.8][k]]));
 return stroke;
}
function writing(x){
 if(x.ink)return fit(smooth(x.ink,.11),36,259,328,167);
 // a small picture typed among the words stays in the plain text underneath: a line of wool only gets as far as a heart
 const said=x.words.replace(/(?![❤♥])\p{Extended_Pictographic}(?:[\ufe0f\u200d\u{1f3fb}-\u{1f3ff}]|\p{Extended_Pictographic})*/gu,' ').replace(/\s+/g,' ').trim();
 if(!said)fail('try those words on the drawing pad.');
 const r=seed(x.id),lines=G.fold(said,12,3),P=[],height=168/lines.length;
 for(let i=0;i<lines.length;i++){
  const rtl=G.way(lines[i])==='rtl',line=script(lines[i],x.style,r);
  const row=fit(line,38,254+height*i,324,height*.83);
  if(i){
   const a=P[P.length-1],z=row[0],v=rtl?-1:1,y=251+height*i;
   P.push(...smooth([a,[200+176*v,a[1]],[200+162*v,y],[203,y+2],[200-160*v,y],[200-174*v,z[1]],z]).slice(1,-1));
  }
  P.push(...row);
 }
 return P;
}
function measure(P){
 let length=0;const d=[0];
 for(let i=1;i<P.length;i++){length+=dist(P[i-1],P[i]);d.push(length);}
 return {P,d,length};
}
function prefix(line,n){
 const {P,d}=line;let a=0,b=d.length-1;
 if(n>=line.length)return P.slice();
 while(a+1<b){const m=a+b>>1;if(d[m]<=n)a=m;else b=m;}
 return P.slice(0,b).concat([lerp(P[a],P[b],K((n-d[a])/(d[b]-d[a]||1)))]);
}
function skein(x){
 const P=writing(x),start=P[0],end=P[P.length-1],side=start[0]>200?1:-1,other=end[0]<200?-1:1;
 const lead=smooth([[202,441],[185,459],[135,467],[100,449],[124,432],[145,444],[109,467],[52,455],[25,411],[24,start[1]+20],start].map((p,i)=>i===10?p:side===1?[400-p[0],p[1]]:p));
 const way=other===1?[[379,end[1]-4],[372,239],[324,222],[314,195],[350,182],[376,201],[358,222],[308,215],[287,177],[307,135],[342,139],[335,169],[294,162],[264,123]]:[[22,end[1]-4],[29,243],[71,225],[76,193],[45,186],[25,203],[54,224],[102,214],[110,168],[77,152],[85,181],[122,164],[145,120]];
 // The last bight sits around the nearer ear. Its front passes over the fur.
 const loop=[[175,120],[164,143],[177,157],[194,156],[206,144],[188,127],[158,118],[139,148],[160,199],[94,228],[53,218],[42,195],[74,176],[114,207],[102,244],[45,239],[28,189],[88,145],[208,113],[258,91],[263,68],[248,66],[245,89],[280,100],[327,87],[344,67],[354,69]];
 const tail=smooth([end,...way,...loop]);
 const line=measure([...lead,...P.slice(1),...tail.slice(1)]);
 if(!Number.isFinite(line.length)||line.length>11000)fail(long);
 const r=seed(x.id),cloud=[[0,0]];
 let len=0,j=0;
 while(len<line.length+800){
  const angle=j*2.39+r()*.86,rx=45+77*r(),ry=21+r()*65,dir=j%3?-1:1;
  const ox=59*(r()-.5),oy=51*(r()-.5);
  for(let i=0;i<8;i++){
   const t=dir*(cycle*i/8)+.19*r(),a=rx*cos(t)*(1+.34*(r()-.5)),b=ry*sin(t)*(1+.42*(r()-.5));
   const p=[ox+a*cos(angle)-b*sin(angle),oy+.78*(a*sin(angle)+b*cos(angle))];
   len+=dist(p,cloud[cloud.length-1]);cloud.push(p);
  }
  j++;
 }
 const twist=measure(smooth(cloud,.265));
 const thick=x.ink?K(6.5-line.length/1350,2.3,5.4):K(6.1/(1+G.letters(x.words).length*.036),2.3,5);
 return {...x,line,twist,thick,ear:measure(tail.slice(max(0,tail.findIndex(([a,b])=>a===175&&b===120)))).length};
}
function strand(x,p,force=0,dx=0,dy=0,knot=0,paw=0){
 const L=x.line.length;
 if(p>=1)return {P:x.line.P,front:L,slack:0,hub:[207,204]};
 const n=L*p,loose=L-n,front=prefix(x.line,n),st=front[front.length-1],
 collapse=step(0,525,loose),slide=step(.06,.62,p),give=step(.16,1,force);
 const center=[mix(212,211,slide)+sin(p*21)*10+dx*give*.58,mix(253,205,slide)+cos(p*23)*6+dy*give*.58];
 const hub=lerp(st,center,collapse);
 const a=mix(62,11,knot)*collapse,v=step(.008,.14,p);
 let curve=smooth([st,lerp([156+dx*.5,424+dy*.4],lerp(st,hub,.28),v),lerp([159,389],[hub[0]-a,hub[1]+.91*a],v),
  [hub[0]+a*.85,hub[1]+a*1.12],[hub[0]+a*.82,hub[1]+a*.3],[hub[0]-.57*a,hub[1]+a*.62],[hub[0]-.36*a,hub[1]+1.39*a],hub],.22);
 if(p<.12){
  const w=1-step(0,.12,p);
  for(let i=0;i<curve.length;i++){
   const z=w*(1-i/(curve.length-1))**3;
   curve[i]=[curve[i][0]+dx*z,curve[i][1]+dy*z];
  }
  if(!n)front.length=1;front[front.length-1]=curve[0];
  if(n>0){
   const offset=[curve[0][0]-st[0],curve[0][1]-st[1]];
   for(let i=0;i<front.length-1;i++)front[i]=[front[i][0]+offset[0],front[i][1]+offset[1]];
  }
 }
 const length=measure(curve).length;
 if(length>loose*.72){
  const z=loose*.72/length;
  curve=curve.map(q=>lerp(curve[0],q,z));
 }
 const base=curve[curve.length-1],used=min(length,loose*.72),rest=loose-used;
 const angle=.38*sin(7*p)+p*.81+.24*force,scale=max(rest/x.twist.length,min(1,.71+rest/5500,rest/560));
 const u=scale*cos(angle),v1=scale*sin(angle);
 const nest=prefix(x.twist,rest/scale).map(([a,b])=>[base[0]+a*u-b*v1,base[1]+b*u+a*v1]);
 return {P:front.concat(curve.slice(1),nest.slice(1)),front:n+used,slack:rest,hub:base};
}

const art={};
function fetchArt(name){
 return new Promise(resolve=>{
  const a=new Image();let timer=setTimeout(()=>resolve(false),8000);
  a.onload=()=>{clearTimeout(timer);art[name]=a;resolve(true);refresh();};
  a.onerror=()=>{clearTimeout(timer);resolve(false);};a.src='/string/'+name+'.webp';
 });
}
function path(c,P){
 c.beginPath();c.moveTo(...P[0]);for(let j=1;j<P.length;j++)c.lineTo(...P[j]);
}
function ink(c,color,w){c.strokeStyle=color;c.lineWidth=w;c.stroke();}
function oval(c,f,x,y,w,h=w,a=0){
 c.beginPath();c.ellipse(x,y,w,h,a,0,cycle);c.fillStyle=f;c.fill();
}
function gradient(c,x,y,u,v,...stops){
 const g=c.createLinearGradient(x,y,u,v);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;
}
function stroke(c,P,w,id,detail=true){
 if(P.length<2)return;
 c.save();c.lineJoin=c.lineCap='round';
 c.save();c.translate(w*.45,w*.83);path(c,P);
 ink(c,'#4f130c24',w*1.7);ink(c,'#40120848',w*1.12);c.restore();
 path(c,P);ink(c,'#80161239',w*1.46);
 // Short lengths, from the far end to the free end, each finished before the next is laid over it. They meet square, on a straight bit, so no seam shows.
 const r=seed(id+903),n=P.length-1,bend=j=>{
  const [a,b,d]=[P[j+1],P[j],P[j-1]],t=Math.atan2(b[1]-a[1],b[0]-a[0])-Math.atan2(d[1]-b[1],d[0]-b[0]);
  return abs(Math.atan2(sin(t),cos(t)));
 };
 oval(c,'#a8161a',...P[n],w*.48);c.lineCap='butt';
 let i=n,left=0;
 while(i>0){
  const run=i<n?[lerp(P[i],P[i+1],min(1,1.5/(dist(P[i],P[i+1])||1)))]:[],far=i;run.push(P[i]);
  let len=0;
  while(i>0&&(len<max(11,w*3.4)||bend(i)>.3)){i--;len+=dist(P[i+1],P[i]);run.push(P[i]);}
  path(c,run);ink(c,'#460b125e',w*1.23);ink(c,'#7d0d15',w);
  c.save();c.translate(-w*.07,-w*.09);ink(c,'#bd1819',w*.8);
  c.translate(-w*.06,-w*.1);ink(c,'#e0301f',w*.46);c.restore();
  if(!detail)continue;
  // three strands twisted together: a dark groove slantwise across, and the light catching the strand beside it
  const groove=new Path2D(),shine=new Path2D(),fuzz=new Path2D();
  for(let j=far-1;j>=i;j--){
   const a=P[j+1],b=P[j],d=dist(a,b);if(!d)continue;
   const u=(b[0]-a[0])/d,v=(b[1]-a[1])/d;
   while(left<d){
    const h=w*.47,k=w*.5,x=a[0]+u*left,y=a[1]+v*left,X=x+u*w*.3,Y=y+v*w*.3;
    groove.moveTo(x-v*h-u*k,y+u*h-v*k);groove.bezierCurveTo(x-v*h*.5-u*k*.15,y+u*h*.5-v*k*.15,x+v*h*.5+u*k*.15,y-u*h*.5+v*k*.15,x+v*h+u*k,y-u*h+v*k);
    const g=.72;
    shine.moveTo(X-v*h*g-u*k*.62,Y+u*h*g-v*k*.62);shine.quadraticCurveTo(X,Y,X+v*h*g+u*k*.62,Y-u*h*g+v*k*.62);
    if(r()<.5){
     const f=(r()<.5?-1:1)*w,q=.45+r()*.55;
     fuzz.moveTo(x-v*f*.42,y+u*f*.42);fuzz.quadraticCurveTo(x-v*f*(.5+.4*q),y+u*f*(.5+.4*q),x-v*f*(.45+.35*q)+u*w*.8*q,y+u*f*(.45+.35*q)+v*w*.8*q);
    }
    left+=w*(.6+r()*.08);
   }
   left-=d;
  }
  c.lineWidth=w*.13;c.strokeStyle='#5a0812a6';c.stroke(groove);
  c.lineWidth=w*.15;c.strokeStyle='#ff7c5a8c';c.stroke(shine);
  c.lineWidth=.45;c.strokeStyle='#b0201ca8';c.stroke(fuzz);
 }
 c.lineCap='round';
 const [x,y]=P[0],next=P.find(b=>dist(P[0],b)>1)||P[1];
 c.translate(x,y);c.rotate(Math.atan2(y-next[1],x-next[0]));
 for(let i=0;i<12;i++){
  c.beginPath();c.moveTo(-1,(r()-.5)*w*.8);c.quadraticCurveTo(4,3*r()-1.5,w*(.3+r()),(r()-.5)*w*1.8);ink(c,i%2?'#9a1314':'#dc3722',.67);
 }
 c.restore();
}
function hitch(c,x,P){
 const a=x.trip;if(!a)return;
 const line=measure(P);
 for(let i=max(0,a-9);i<a;i++){
  const r=seed(x.id+i*103),n=line.length*(.036+.93*r());
  const j=line.d.findIndex(d=>d>=n),p=lerp(P[j-1],P[j],(n-line.d[j-1])/(line.d[j]-line.d[j-1]||1));
  c.save();c.translate(...p);c.rotate(r()*cycle);c.translate(1,2);
  if(i%3===1){
   oval(c,'#75632d',3,0,6,2.9);path(c,[[-3,0],[7,0]]);ink(c,'#d9b857',.8);
  }else if(i%3===2){
   for(let k=0;k<6;k++)oval(c,k%2?'#efb550':'#945213',r()*6,r()*4,1.25);
  }else for(let k=0;k<13;k++)oval(c,'#ffffe576',r()*6,r()*4,.7,2,r()*cycle);
  c.restore();
 }
}
function floorboards(c,img){
 if(img)c.drawImage(img,0,0,400,500);
 else{
  const r=seed(552);
  c.fillStyle=gradient(c,40,400,395,120,'#b77346','#ffdc8d','#ca8550','#8e4933');c.fillRect(0,0,400,500);
  for(let i=0;i<8;i++){
   c.fillStyle='#41171177';c.fillRect(0,72*i,400,1.5);
   for(let j=0;j<75;j++){
    const a=r()*400,b=r()*70+i*72;
    oval(c,'#81361c18',a,b,r()*144,.15+r()*.49,.008);
   }
  }
  for(const j of [21,135]){
   path(c,[[j,9],[j-14,171]]);ink(c,'#24494a',13);
  }
  oval(c,'#163b40',87,81,84,60);oval(c,'#275352',87,73,83,56);
 }
 const r=seed(358);
 for(let i=0;i<98;i++)oval(c,'#fff4c870',r()*400,r()*500,r()*.76);
}
function kitty(c,img,x,y,w,eye){
 c.save();c.translate(x,y);c.scale(w/1536,w/1536);
 oval(c,'#3210092b',800,633,780,479);oval(c,'#37130756',779,655,698,410);
 if(img)c.drawImage(img,0,0,1536,1024);
 else{
  oval(c,'#b35121',697,516,675,478);
  for(const i of [837,1331]){path(c,[[i-114,400],[i,97],[i+103,360]]);c.fillStyle='#d57232';c.fill();}
  oval(c,'#f19a46',1080,508,370,312);
  for(const i of [965,1255])oval(c,'#402019',i,491,65,9);
  oval(c,'#873e2c',1111,586,32,21);oval(c,'#fff1ce',887,861,157,95);
 }
 if(eye>0){
  c.translate(981,499);c.rotate(.14);c.scale(1,eye);
  oval(c,'#31180f',0,0,73,29);oval(c,'#a59c48',0,2,62,23);
  oval(c,'#26160e',10,2,31,25);oval(c,'#fffdde',-3,-12,10,6);
 }
 c.restore();
}
function reach(c,a,b,w){
 c.save();c.translate(...a);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
 const z=dist(a,b);
 c.scale(1,w);
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(z*.57,-11,z,-1);c.lineCap='round';
 ink(c,'#5e281a44',30);
 ink(c,gradient(c,0,-18,0,14,'#ed9331','#ffca81','#f2aa54','#a75524'),25);
 for(let i=0;i<3;i++){
  const x=z*(.25+.17*i);c.beginPath();c.moveTo(x,-16);c.quadraticCurveTo(x+5,-11,x+2,-3);ink(c,'#aa4523aa',4);
 }
 oval(c,gradient(c,z,-13,z,17,'#fffbee','#ffe2ba','#c78c52'),z-2,0,19,15);
 for(let i of [-1,1]){path(c,[[z+16,i*5],[z+10,i*4]]);ink(c,'#bd855e',1);}
 c.restore();
}
const catchAt=.245,catAt=.508;
function scene(c,x,p,state={},pics=art){
 const cozy=x.quiet,still=state.still||cozy;
 const paw=cozy?0:state.paw??step(.43,.497,p)*(1-step(.515,.555,p));
 const eye=cozy?0:step(.355,.413,p)*(1-step(.67,.81,p));
 const landing=cozy?0:.67*step(.384,.492,p)+.33*step(.64,.85,p);
 const jump=still?0:sin(PI*step(0,.67,landing));
 const w=mix(159,172,landing),left=mix(10,95,landing),top=mix(11,112,landing)-26*jump;
 const line=strand(x,p,state.force||0,state.dx||0,state.dy||0,state.knot??step(.18,.245,p)*(1-step(.245,.274,p)),paw);
 floorboards(c,pics.boards);
 const width=mix(max(8.1,x.thick),x.thick,step(0,.32,p));
 stroke(c,line.P,width,x.id,!state.fast);
 hitch(c,x,line.P);
 kitty(c,pics.cat,left,top,w,eye);
 if(paw>.005){
  const start=[left+w*.602,top+w*.57],end=lerp(start,[line.hub[0]+1,line.hub[1]+2],paw);
  reach(c,start,end,.75+.25*paw);
 }
 if(!cozy&&p>.85){
  c.save();c.beginPath();c.ellipse(187,147,19.3,16,.12,0,cycle);c.clip();
  const tail=prefix(x.line,x.line.length-x.ear+83);
  const off=prefix(x.line,x.line.length-x.ear).length-1;
  if(p* x.line.length>x.line.length-x.ear)stroke(c,prefix(measure(tail.slice(max(0,off-1))),min(83,x.ear-(1-p)*x.line.length)),width,x.id);
  c.restore();
 }
}
function stillPicture(c,x,pics,plain){
 c.save();c.scale(c.canvas.width/600,c.canvas.height/315);
 c.save();c.scale(1.5,1.5);floorboards(c,pics.boards);c.restore();
 kitty(c,pics.cat,7,12,240,plain?0:1);
 const rope=strand(x,0);
 c.save();c.translate(195,-108);c.scale(.94,.94);stroke(c,rope.P,9,x.id);c.restore();
 if(!plain){
 c.save();c.translate(27,275);c.rotate(-.065);c.font='italic bold 65px Georgia,serif';c.textAlign='left';c.direction='ltr';
 c.strokeStyle='#ffe3a9';c.lineWidth=4;c.strokeText(L(title),0,0,254);c.shadowColor='#ffdf9e';c.shadowBlur=9;c.fillStyle='#641b10';c.fillText(L(title),0,0,254);c.restore();}
 c.restore();
}
function timeline(t){
 const marks=[[0,0],[.78,0],[2.5,.226],[2.86,catchAt],[3.21,.236],[3.65,.332],[5.05,catAt],[5.87,.498],[6.11,.512],[6.38,.617],[8.9,1],[12,1]];
 let j=1;while(j<marks.length-1&&t>marks[j][0])j++;
 const [a,p]=marks[j-1],[b,q]=marks[j],z=K((t-a)/(b-a));
 return mix(p,q,.48*z+.52*E(z));
}
function render(c,x,t,pics=art){
 if(c.canvas.width>c.canvas.height)return stillPicture(c,x,pics);
 c.save();c.setTransform(c.canvas.width/400,0,0,c.canvas.height/500,0,0);
 const p=x.quiet?1:timeline(t);scene(c,x,p,{force:.56*step(2.37,2.86,t)*(1-step(2.86,3.26,t)),dx:6,dy:9},pics);
 if(x.quiet){
  const lines=G.fold(plain(x),27,4),z=min(21,90/lines.length);
  c.fillStyle='#fff5deed';c.fillRect(9,492-lines.length*z*1.13-10,382,lines.length*z*1.13+14);
  c.fillStyle='#471f15';c.textBaseline='middle';c.textAlign='center';c.font='500 '+z+'px Jost,system-ui,sans-serif';
  c.direction=G.way(plain(x));lines.forEach((s,i)=>c.fillText(s,200,487-(lines.length-i-.5)*z*1.13,365));
 }
 c.restore();
}

// All three voices are synthesized here, with a separate clock for the film.
function track(buffer,kind){
 const rate=buffer.sampleRate,a=buffer.getChannelData(0),r=seed(65718);
 let air=0,grain=0,phase=0;
 for(let i=0;i<a.length;i++){
  const t=i/rate,n=r()*2-1;
  air+=.17*(n-air);grain+=.035*(air-grain);
  const trill=1+.43*sin(cycle*t*.5),motor=cycle*23*t+.55*sin(cycle*t);
  // a purr is mostly little puffs of breath, twenty-odd a second; without them a phone's speaker plays nothing at all
  const purr=trill*(.033*sin(4*motor)+.014*sin(7*motor)+.09*grain+.62*(air-grain)*(.5+.5*cos(motor))**3)*(.67+.33*cos(motor));
  const rub=(air-grain)*(.15+.053*sin(132*t)+.075*sin(27*t));
  const u=kind==='creak'?t:t-4.07;
  phase+=cycle*(230+52*sin(8*u)+26*sin(44*u)+9*air)/rate;
  const creak=u>=0&&u<.59?.068*sin(PI*u/.59)**2*(sin(phase)+.3*sin(2*phase)+air)*(.65+.35*sin(165*u)):0;
  let v;
  if(kind==='movie'){
   const f=timeline(t),paw=step(.44,.50,f)*(1-step(.51,.56,f));
   v=Math.tanh(1.75*(creak+rub*min(1,abs(timeline(t+.01)-f)*650)+purr*(.53+1.42*paw)));
  }else v=kind==='rub'?rub:kind==='cat'?purr:creak;
  a[i]=v*min(1,t*32,(a.length-1-i)/rate*22);
 }
 return buffer;
}
let ac,on=false,sources=[],failed=false;
function soundLabel(){
 label($('#sound'),L(failed?'retry sound':on?'sound on':'sound off'));
 $('#sound').setAttribute('aria-pressed',String(on));
}
function hush(){
 const a=ac;ac=null;sources=[];G.close(a);G.loud(false);soundLabel();
}
function audioFail(a){if(a!==ac)return;on=false;failed=true;hush();}
function listen(){
 if(ac||!on||away||job||x.quiet||mode==='make')return;
 try{
  G.loud(true);
  const a=ac=new(window.AudioContext||window.webkitAudioContext)(),start=a.currentTime;
  a.onstatechange=()=>{if(['interrupted','closed'].includes(a.state)||a.state==='suspended'&&a.currentTime>start)audioFail(a);};
  a.resume().catch(()=>audioFail(a));
  for(const kind of ['cat','rub']){
   const src=a.createBufferSource(),v=a.createGain();src.loop=true;
   src.buffer=track(a.createBuffer(1,48000,24000),kind);src.connect(v);v.connect(a.destination);
   v.gain.value=kind==='cat'?.67:0;src.start();sources.push(v);
  }
  setTimeout(()=>{if(ac===a&&(a.state!=='running'||a.currentTime<=start))audioFail(a);},1500);
 }catch{audioFail(ac);}
}
function noise(motion,paw,creak=false){
 if(!ac||sources.length<2)return;
 try{
  const t=ac.currentTime;
  sources[0].gain.setTargetAtTime(.61+1.1*paw,t,.12);
  sources[1].gain.setTargetAtTime(K(motion),t,.044);
  if(creak){const src=ac.createBufferSource();src.buffer=track(ac.createBuffer(1,16800,24000),'creak');src.connect(ac.destination);src.start();}
 }catch{audioFail(ac);}
}
$('#sound').onclick=()=>{
 if(job||away)return;
 failed=false;on=!ac;
 if(on)listen();else hush();soundLabel();
};

const demo=skein(check([1,737,0,0,L('come over.'),'',false]));
let x=demo,mode='',preview=false,away=false,href='',job=null,file=null,prepared=null,
 p=0,target=0,drag=null,auto=false,hold=0,caught=false,slipped=false,met=false,
 force=0,dx=0,dy=0,raf=0,last=0,slow=false,stamp='',frame=-1;
const pages=[0,catchAt,catAt,.744,1];
function stop(){cancelAnimationFrame(raf);raf=last=0;}
function request(){if(!raf&&!away&&!job&&!G.reading()&&mode!=='make')raf=requestAnimationFrame(tick);}
function refresh(){if(!mode)return;frame=-1;request();}
function dispose(){
 const d=drag;drag=null;
 if(d)try{d.el.releasePointerCapture(d.id);}catch{}
}
function topOfPage(){
 $('h1').focus({preventScroll:true});window.scrollTo(0,0);
}
function cue(){
 if(x.quiet||mode==='end')return '';
 if(mode==='wind')return 'round and round.';
 if(caught)return es&&spain?'let go, then try again.':'ease off, then pull again.';
 if(hold>0)return 'she’s got it.';
 if(met&&p<.64)return 'there it goes.';
 return p>.015?'a little more.':normal;
}
function ui(){
 const end=mode==='end',wind=mode==='wind',text=plain(x),hint=cue();
 const key=[mode,hint,auto,preview].join('/');
 if(key===stamp)return;stamp=key;
 label($('h1'),x.quiet?'':L(wind?'round and round.':title));$('h1').hidden=x.quiet;
 label($('#cue'),L(hint));
 label($('#auto'),L(auto?'pause':wind?'wind for me':p>.015?'keep pulling':'pull for me'));
 label($('#wind'),L(x.quiet?'send one back':'wind it back'));
 show('#auto',!end);show('#plain',!end&&!wind);
 show('#words',end);show('#after',end);show('#wind',!preview);show('#again',!x.quiet);
 show('#tools',preview&&!wind);show('#sound',!x.quiet);show('#make',!preview);
 label($('#words'),end?text:'');
 $('#words').setAttribute('aria-label',end?text+' · '+L('in large letters'):'');
 A.hidden=!help(x.words);
 C.setAttribute('aria-label',L(x.quiet?'the yarn lies across the floor.':end?'the cat sleeps with a loop around one ear.':
  wind?'round and round.':caught?'a loop draws tight.':hold?'one eye opens. a paw holds the yarn.':met&&p<.64?'the cat lets go.':p>.015?'the yarn is writing across the floor.':'a cat asleep on a chair. a tangle of red wool on the boards.'));
 grip.hidden=x.quiet||end;
 grip.style.inset=wind?'17% 6% 6%':p>.015?'24% 7% 2%':'63% 18% 1%';
 if(end&&!x.quiet)label($('#cue'),text);
 if(end&&!x.quiet)$('#cue').className='sr';else $('#cue').className='';
}
function reset(){
 stop();dispose();stamp='';frame=-1;
 auto=caught=met=slipped=false;hold=force=dx=dy=0;
}
function openGift(data,mine=false){
 reset();x=data;preview=mine;mode=x.quiet?'end':'pull';p=target=x.quiet?1:0;
 if(x.quiet){on=failed=false;hush();}
 show('#maker',false);show('#player',true);document.body.classList.remove('writing');
 document.title=x.quiet?L('the yarn lies across the floor.'):L(title);
 clearShare();ui();refresh();
}
function finished(){
 dispose();auto=false;p=target=1;mode='end';hold=force=dx=dy=0;
 const focus=document.activeElement===$('#auto');
 ui();if(focus)$('#words').focus({preventScroll:true});
}
function tick(ms){
 raf=0;if(job||away||G.reading()||mode==='make')return;
 if(last&&ms-last<(slow?47:30)){request();return;}
 const dt=last?K((ms-last)/1000,0,.09):0;last=ms;
 const old=p,wind=mode==='wind';
 let creak=false;
 if(caught&&auto){
  hold-=dt;
  if(hold<=0){caught=false;hold=0;slipped=true;target+=.054;}
 }else if(!caught&&hold>0){
  hold=max(0,hold-dt);
  if(!hold){met=true;target=min(1,catAt+.103+force*.05);}
 }else if(auto&&!caught){
  target=K(target+(wind?-.245:.139*(1+.27*sin(p*56)))*dt);
 }
 if(!wind&&mode==='pull'){
  if(!slipped&&!caught&&target>=catchAt){caught=true;hold=.55;target=catchAt;}
  if(!met&&!caught&&!hold&&target>=catAt){target=catAt;hold=.92;creak=true;}
 }
 if(!drag){force*=Math.exp(-dt*7);dx*=Math.exp(-dt*10);dy*=Math.exp(-dt*10);}
 const diff=target-p;
 p=abs(diff)<.00075?target:K(p+diff*(1-Math.exp(-dt*(hold?21:13))));
 if(wind&&p===0){noise(0,0);maker(true);return;}
 if(!wind&&p===1&&mode==='pull')finished();
 const paw=hold&&!caught?1:0;
 const phase=calm.matches?pages[p>=1?4:p>=.69?3:p>=.49?2:p>=.19?1:0]:p;
 ui();
 const active=auto||(!caught&&hold>0)||target!==p||force>.004||abs(dx)+abs(dy)>.05;
 if(frame!==phase||!calm.matches){
  const t=now();
  const c=C.getContext('2d');c.setTransform(C.width/400,0,0,C.height/500,0,0);
  scene(c,x,phase,calm.matches?{still:true}:{force,dx,dy,fast:active&&slow});
  if(now()-t>.031)slow=true;frame=phase;
 }
 noise(active?abs(old-p)*6/max(dt,.008):0,paw,creak);
 if(active)request();else last=0;
}
function pause(){auto=false;noise(0,0);ui();request();}
$('#auto').onclick=()=>{
 if(away||job)return;
 listen();dispose();auto=!auto;last=0;ui();request();
};
function again(){reset();mode='pull';p=target=0;ui();refresh();topOfPage();}
$('#again').onclick=again;
$('#wind').onclick=()=>{
 if(x.quiet)return maker(true);
 reset();mode='wind';p=target=1;ui();refresh();topOfPage();
};
function read(){
 dispose();pause();stop();hush();const fresh=!$('#bigger');
 G.bigger(plain(x));const d=$('#bigger');if(fresh)G.fit(d);
 d.setAttribute('aria-label',L('in large letters'));label(d.querySelector('button'),L('close'));
 $('#giftWords').focus({preventScroll:true});d.onclose=()=>{label($('#giftWords'),'');refresh();};
}
$('#plain').onclick=$('#words').onclick=read;
function beginDrag(e,canvas){
 const r=canvas.getBoundingClientRect(),w=canvas===C?400:360,h=canvas===C?500:220;
 const d={id:e.pointerId,el:e.currentTarget,r,w,h};
 try{d.el.setPointerCapture(d.id);}catch{}
 drag=d;return d;
}
function coords(d,e){return [K((e.clientX-d.r.left)*d.w/d.r.width,0,d.w),K((e.clientY-d.r.top)*d.h/d.r.height,0,d.h)];}
grip.onpointerdown=e=>{
 if(drag||!e.isPrimary||e.button||away||job||G.reading())return;
 const d=beginDrag(e,C);d.pos=coords(d,e);d.start=d.pos;
 if(caught){caught=false;hold=0;slipped=true;target+=.042;}
 d.angle=Math.atan2(d.pos[1]-270,d.pos[0]-200);
 pause();
};
function tug(e){
 const d=drag;if(!d||e.pointerId!==d.id||d.el!==grip)return;
 const pt=coords(d,e),a=pt[0]-d.pos[0],b=pt[1]-d.pos[1],length=hypot(a,b);
 if(!length)return;
 const speed=length/max(9,e.timeStamp-(d.ms||e.timeStamp-24));d.ms=e.timeStamp;
 const dir=Math.atan2(pt[1]-270,pt[0]-200);
 const angle=Math.atan2(sin(dir-d.angle),cos(dir-d.angle));
 if(mode==='wind'){
  if(hypot(pt[0]-200,pt[1]-270)>29)target=max(0,target-min(abs(angle),length/36)/(2.15*cycle));
 }else{
  if(caught){
   d.bend=(d.bend||0)+angle;
   if(abs(d.bend)>.55||d.last&&a*d.last[0]+b*d.last[1]<-.48*length*dist([0,0],d.last)){
    caught=false;slipped=true;hold=0;target+=.036;
   }
  }
  if(!hold&&!caught)target=min(1,target+length/735*(.89+.26*sin(p*59)));
  dx=K(pt[0]-d.start[0],-72,72);dy=K(pt[1]-d.start[1],-62,54);
  force=max(force*.86,K(speed*.8));
 }
 d.last=[a,b];d.angle=dir;d.pos=pt;request();
}
grip.onpointermove=tug;
grip.onpointerup=e=>{if(e.pointerId===drag?.id){tug(e);dispose();listen();refresh();}};
function cancelGesture(){if(!drag)return;const writing=drag.el===pad;dispose();if(writing)paintPad();else refresh();}
function cancelEvent(e){if(e.pointerId===drag?.id)cancelGesture();}
grip.onpointercancel=grip.onlostpointercapture=cancelEvent;
addEventListener('pointerdown',e=>{if(drag&&drag.id!==e.pointerId)cancelGesture();},true);
addEventListener('resize',cancelGesture);
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||G.reading()||mode==='make'||job||away||e.target.matches('input,textarea,select'))return;
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)||mode==='end')return;
 e.preventDefault();pause();listen();
 if(mode==='wind')target=max(0,target-.125);
 else if(caught){slipped=true;caught=false;hold=0;target+=.065;}
 else if(!hold)target=min(1,target+.087);
 request();
});

let typed=false,hand=0,points=[],undo=[],backTo=null,id=0,trip=0,saved=['',''],over=false;
const msg=$('#message'),soft=$('#soft');
function paintPad(){
 const c=pad.getContext('2d');c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,360,220);
 if(points.length>1)stroke(c,smooth(simplify(points,.62),.11),3.3,id,!drag);
 else if(points.length)oval(c,'#ae2118',...points[0],2);
 $('#clear').disabled=$('#undo').disabled=!points.length;
}
function takePoint(e){
 if(drag?.el!==pad||e.pointerId!==drag.id)return;
 for(const a of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){
  const q=coords(drag,a).map(round);
  if(points.length&&dist(q,points[points.length-1])<1.3)continue;
  if(points.length>=4096){over=true;label($('#hint'),L(long));break;}
  points.push(q);
 }
}
for(const area of [pad,grip])area.addEventListener("touchstart",e=>{if(e.cancelable&&e.touches.length===1)e.preventDefault();},{passive:false});
pad.onpointerdown=e=>{
 if(!e.isPrimary||e.button||drag||job||away||mode!=='make')return;
 beginDrag(e,pad);undo.push(points.length);takePoint(e);paintPad();
};
let padFrame=0;
pad.onpointermove=e=>{
 takePoint(e);
 if(!padFrame)padFrame=requestAnimationFrame(()=>{padFrame=0;if(mode==='make')paintPad();});
};
pad.onpointerup=e=>{if(e.pointerId===drag?.id){takePoint(e);dispose();paintPad();hint();}};
pad.onlostpointercapture=pad.onpointercancel=cancelEvent;
$('#undo').onclick=()=>{points.length=undo.pop()||0;over=false;paintPad();hint();};
$('#clear').onclick=()=>{points=[];undo=[];over=false;paintPad();hint();};
function hint(){
 const text=clean(msg.value.slice(0,1400));
 A.hidden=!help(text);
 const q=soft.checked||tender(text),n=typed?40:90;
 label($('#hint'),L(!typed&&over?long:msg.value.length>1300||G.letters(text).length>n?(typed?'up to 40 letters, please.':'up to 90 letters here, please.'):q?'it’ll be there to read, with the words underneath.':''));
}
function choose(v){
 typed=v;form.classList.toggle('typed',typed);
 show('#sketch',!typed);show('#hands',typed);
 $('#draw').setAttribute('aria-pressed',String(!v));$('#type').setAttribute('aria-pressed',String(v));
 label($('#label'),L(v?'what should it say? · up to 40 letters':'for somebody who can’t see it, what does it say?'));
 msg.value=saved[+typed];hint();if(!typed)paintPad();
}
function pick(k){
 hand=k;[...$('#hands').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(k===i)));
}
$('#hands').setAttribute('role','group');$('#hands').setAttribute('aria-label',L('a hand for the words'));
['Nico','Luz','Sol'].forEach((name,i)=>{
 const b=el('button'),c=el('canvas');b.type='button';b.onclick=()=>pick(i);b.setAttribute('aria-label',L(name));
 c.width=200;c.height=80;c.setAttribute('aria-hidden','true');
 const line=fit(script(name,i,seed(97)),7,8,186,62);
 stroke(c.getContext('2d'),line,4,2);b.append(c);$('#hands').append(b);
});
function maker(reply=false,resume=false){
 if(job)return;
 if(!resume){
  backTo=x;points=[];undo=[];over=false;typed=false;soft.checked=false;hand=0;saved=['',''];
  trip=reply?min(65535,x.trip+1):0;
  id=reply?x.id:crypto.getRandomValues(new Uint32Array(1))[0];
 }
 reset();hush();mode='make';clearShare();label($('#notice'),'');
 document.body.classList.add('writing');
 for(const id of ['#player','#make','#tools','#sound'])show(id,false);
 show('#maker',true);show('h1',true);label($('h1'),L('your end.'));
 pick(hand);choose(typed);topOfPage();
}
$('#make').onclick=()=>maker();
$('#edit').onclick=()=>maker(false,true);
$('#back').onclick=()=>{openGift(backTo);topOfPage();};
$('#draw').onclick=()=>choose(false);
$('#type').onclick=()=>{choose(true);msg.focus();};
msg.oninput=e=>{saved[+typed]=msg.value;if(!e.isComposing)hint();};
msg.oncompositionend=()=>{saved[+typed]=msg.value;hint();};soft.onchange=hint;
function draft(){
 const s=clean(msg.value),n=typed?40:90;
 if(msg.value.length>1300||G.letters(s).length>n||!valid(s))fail(typed?'up to 40 letters, please.':'up to 90 letters here, please.');
 if(typed&&!s)fail('a few words, please.');
 const v=[1,id,trip,typed?hand:-1,s,'',soft.checked||tender(s)];
 if(!typed){
  if(points.length<2||measure(points).length<2)fail('a line on the board, please.');
  if(over||measure(points).length>8500)fail(long);
  for(let err of [.52,.72,.96,1.2,1.54,1.95,2.5,3.2]){
   const P=simplify(points,err);
   if(P.length>1500)continue;
   v[5]=encode(P);if(address(v).length<=2500)break;
  }
  if(!v[5])fail(long);
 }
 if(address(v).length>2500)fail(long);
 return skein(check(v));
}
form.onsubmit=e=>{
 e.preventDefault();if(job||drag)return;
 try{
  const data=draft();saved[+typed]=msg.value;document.activeElement?.blur();
  openGift(data,true);topOfPage();
 }catch(e){label($('#hint'),L(lex.has(e.message)?e.message:long));$('#hint').scrollIntoView({block:'nearest'});}
};
let info=$('#status'),box=$('#link'),watch;
function fresh(){
 watch?.disconnect();
 const a=info.cloneNode(false),b=box.cloneNode(false);
 info.replaceWith(a);box.replaceWith(b);info=a;box=b;
 box.hidden=true;box.value='';box.setAttribute('aria-label',L('copy link'));
 if(es){
  watch=new MutationObserver(()=>{translate(info);translate(box);});
  watch.observe(info,{childList:true,subtree:true});watch.observe(box,{attributes:true,attributeFilter:['aria-label']});
 }
}
function clearShare(){fresh();file=prepared=null;label(F,L('as a video'));}
$('#send').onclick=()=>{
 if(job||!preview||away)return;
 dispose();pause();fresh();G.send(address(x.v),{info,box});
};
const seconds=12,spec={width:864,height:1080,fps:30,bitrate:4200000};
const movie=(g,t,data)=>render(g,data,t,data.pics);
const plan=import('/weightless/movie.js').then(async m=>{
 const can=await m.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}});
 return can.ok?{encode:m.film,how:can.how}:null;
}).catch(()=>null);
const bounded=(p,ms)=>Promise.race([p,new Promise(resolve=>setTimeout(()=>resolve(null),ms))]);
async function fixedWebm(x,sound,signal,progress){
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>Math.floor(n/256**(w-i-1))%256)
 }
 function tag(n,...data){
  let b=new Blob(data.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(n),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=el('canvas'),frames=[],err,video,audio,head,first,count=0
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
  else count++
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
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=now()+6
   while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check();if(count!==seconds*30||first===undefined)throw 0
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
  for(let q of [audio,video])if(q&&q.state!=='closed')q.close()
  canvas.width=canvas.height=0
 }
}
function live(x,a,b,mime,signal,progress){
 return new Promise((resolve,reject)=>{
  let v=el('canvas');v.width=spec.width;v.height=spec.height
  let g=v.getContext('2d',{alpha:false}),bus=a.createMediaStreamDestination(),s=a.createBufferSource()
  s.buffer=b;s.connect(bus);movie(g,0,x)
  let stream=v.captureStream(30),r,done=false,full=false,id,chunks=[]
  let timer=setTimeout(cancel,(seconds+8)*1000)
  function cancel(){finish(false)}
  function finish(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(id);signal.removeEventListener('abort',cancel)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(q=>q.stop());v.width=v.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:(chunks[0].type||r.mimeType||mime).split(';')[0]}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   signal.addEventListener('abort',cancel,{once:true})
   if(signal.aborted)return cancel()
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:spec.bitrate})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onerror=cancel;r.onstop=()=>finish(full);r.start()
   let zero=a.currentTime+.08
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     movie(g,t,x);progress(t/seconds);id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}

async function save(f){
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}
 catch(e){if(e.name==='AbortError')return;}
 if(file!==f)return;
 const a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),60000);info.textContent=L('nothing saved? open the link in a browser.');
}
F.onclick=async()=>{
 if(job)return job.abort();
 if(!preview||away||mode==='make')return;
 if(file)return save(file);
 dispose();stop();hush();fresh();
 const token=job=new AbortController(),signal=token.signal,controls=Array.from(document.querySelectorAll('button:not(#film),input,textarea')).filter(e=>!e.disabled);
 controls.forEach(e=>e.disabled=true);
 let rec,timer,prior=-1;
 const error='the video couldn’t finish. the link works.';
 function done(){
  if(job!==token)return;clearTimeout(timer);G.close(rec);job=null;
  controls.forEach(e=>e.disabled=false);label(F,L(file?'send or save':prepared?'tap to record':'as a video'));refresh();
 }
 signal.addEventListener('abort',done,{once:true});
 function progress(n){
  if(job!==token||n===prior)return;
  prior=n;clearTimeout(timer);timer=setTimeout(()=>{if(job===token){token.abort();info.textContent=L(error);}},40000);
  label(F,L('cancel · {n}%',{n:round(K(n)*100)}));
 }
 progress(0);
 try{
  let prep=prepared;prepared=null;
  if(!prep){
   const [method]=await Promise.all([bounded(plan,5500),ready]);
   if(signal.aborted)return;
   const mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s));
   const codecs=!!(window.VideoEncoder&&window.AudioEncoder&&window.AudioData);
   if(!method&&!codecs&&!mime){label(info,L('this browser can send the link. for video, try another browser.'));return;}
   const sound=new AudioBuffer({sampleRate:48000,numberOfChannels:1,length:48000*seconds});
   if(!x.quiet)track(sound,'movie');
   prep={data:{...x,pics:{...art}},method,sound,mime,codecs};
   if(method?method.how!=='fast':!codecs&&mime){prepared=prep;return;}
  }
  const {data,method,sound,mime,codecs}=prep;let blob;
  if(!method&&mime)try{rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{});}catch{}
  if(method)try{
   blob=(await method.encode({...spec,seconds,sound,signal,onProgress:progress,draw:(c,t)=>movie(c,t,data)})).blob;
  }catch{if(signal.aborted)return;}
  if(!blob?.size&&codecs&&!signal.aborted)try{blob=await fixedWebm(data,sound,signal,progress);}catch{if(signal.aborted)return;}
  if(!blob?.size&&rec?.state==='running'&&mime&&!signal.aborted)blob=await live(data,rec,sound,mime,signal,progress);
  if(!blob?.size)throw Error();
  if(job===token)file=new File([blob],L(blob.type.startsWith('video/webm')?'pull-this.webm':'pull-this.mp4'),{type:blob.type});
 }catch{if(!signal.aborted)label(info,L(error));}
 finally{done();}
};
function load(){
 href=location.href;job?.abort();reset();on=failed=false;hush();$('#bigger[open]')?.close();
 label($('#notice'),'');points=[];saved=['',''];msg.value='';backTo=null;
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  try{openGift(skein(check(G.read())));return;}catch{label($('#notice'),L(broken));}
 }
 openGift(demo);
}
function navigate(){if(href!==location.href)load();}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate);
G.nap(()=>{away=true;cancelGesture();stop();hush();job?.abort();},()=>{away=false;navigate();refresh();});
function motion(){cancelGesture();last=0;refresh();}
if(calm.addEventListener)calm.addEventListener('change',motion);else calm.addListener?.(motion);
const fonts=Promise.all([400,500,600].map(w=>document.fonts?.load(w+' 20px Jost'))).then(refresh).catch(()=>{});
const ready=Promise.all([fetchArt('boards'),fetchArt('cat'),bounded(fonts,6500)]);
addEventListener('online',()=>{for(const k of ['boards','cat'])if(!art[k])fetchArt(k);});
load();
window.string={seconds:12,ready,draw:async(ctx,t=0)=>{await ready;if(t<0)stillPicture(ctx,demo,art,true);else render(ctx,demo,K(+t||0,0,12));}};
})();
