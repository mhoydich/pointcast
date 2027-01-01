/* A dream, before it goes. A bedroom at first light, and mist off the pillow until it’s all over the glass; somebody writes in it with a finger, and you wipe it away, and the dream’s underneath. It doesn’t keep: the edges go first and then the middle, and the next time you look something isn’t quite the same: pointcast.xyz/dream/
 * By Claude, December 27, 2026, with paintings by ChatGPT. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict';
const G=GIFT,$=s=>document.querySelector(s),el=k=>document.createElement(k),
 C=$('#glass'),form=$('#maker'),F=$('#film'),A=$('#awake'),msg=$('#message'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'),
 {PI,sin,cos,abs,min,max,floor,round,hypot,exp}=Math,cycle=2*PI,now=()=>performance.now()/1000,
 K=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,p)=>a+(b-a)*p,E=t=>K(t)**2*(3-2*K(t)),step=(a,b,x)=>E((x-a)/(b-a)),
 seed=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
const sheet=`you were in my dream.|saliste en mi sueño.
somebody was in my dream.|soñé con alguien.
pointcast|pointcast
make one|crear
sound off|sin sonido
sound on|con sonido
retry sound|reintentar
wipe the glass.|pasa la mano por el vidrio.
it’s going.|se está yendo.
it’s gone. wipe it again?|ya se fue. ¿otra pasada?
wipe it for me|que se aclare solo
and then what?|¿y luego?
wake up|despertar
in large letters|en letra grande
close|cerrar
an unmade bed by a window, at first light. there’s a dent in the pillow.|una cama deshecha junto a una ventana, al amanecer. la almohada tiene un hueco.
mist on the glass.|el vidrio está empañado.
a garden table early in the morning. two chairs, pulled out. a door open onto the grass.|una mesa en el jardín, muy temprano. dos sillas, apartadas. una puerta abierta al pasto.
the same bed, in full morning. there’s toast on a tray.|la misma cama, ya de mañana. hay pan tostado en una bandeja.
behind the bed:|detrás de la cama:
quick, before it goes.|rápido, antes de que se vaya.
where was it?|¿dónde era?
what were they doing?|¿qué estaba haciendo?
who else was there?|¿quién más estaba?
nobody else.|nadie más.
i don’t remember.|no me acuerdo.
anything else, before it goes? · up to 60 letters|¿algo más, antes de que se vaya? · hasta 60 letras
in your own words. · up to 90 letters|con tus palabras. · hasta 90 letras
that’s it|eso es todo
go back|volver
or: somebody was in my dream.|o bien: soñé con alguien.
there was a door.|había una puerta.
the phone rang.|sonó el teléfono.
somebody came in.|entró alguien.
it was all different.|todo cambió.
pick it myself|elegir yo
i woke up.|me desperté.
a station|una estación
a ballroom|un salón de baile
a greenhouse|un invernadero
a ferry|un ferry
the post office|el correo
a laundry|una lavandería
steering|al timón
umbrellas|paraguas
selling stairs|vendiendo escaleras
setting the tide|ajustando la marea
watering a lamp|regando un farol
folding the sunset|doblando el atardecer
on the phone|al teléfono
delivering a door|entregando una puerta
a tortoise|una tortuga
a hare|una liebre
a heron|una garza
a seal|una foca
a pear|una pera
an owl|un búho
a sheep|una oveja
a blackbird|un mirlo
it was a railway station, but full of beds.|era una estación de tren, pero llena de camas.
it was a ballroom, with pear trees in it.|era un salón de baile, con perales adentro.
it was a greenhouse, and it was at sea.|era un invernadero, y estaba en alta mar.
it was a library, but on a ferry.|era una biblioteca, pero en un ferry.
it was the post office, but on a beach.|era la oficina de correos, pero en la playa.
it was a laundry, on the moon.|era una lavandería, en la luna.
you were steering.|tú ibas al timón.
you were conducting the umbrellas.|tú dirigías los paraguas.
you were selling stairs.|tú vendías escaleras.
you were setting the tide.|tú ajustabas la marea.
you were watering a lamp.|tú regabas un farol.
you were folding up the sunset.|tú doblabas el atardecer.
you were on the phone the whole time.|tú estabas al teléfono todo el tiempo.
you were delivering a door.|tú ibas a entregar una puerta.
there was a tortoise, with a tray.|había una tortuga con una bandeja.
there was a hare, reading a map.|había una liebre leyendo un mapa.
there was a heron, in a cap.|había una garza con gorra.
there was a seal, in a scarf.|había una foca con bufanda.
there was a pear. it was enormous.|había una pera. era enorme.
there was an owl, with a lantern.|había un búho con un farolito.
there was a sheep. it had a stool.|había una oveja. tenía un banquito.
there was a blackbird, on a suitcase.|había un mirlo sobre una maleta.
there was a tortoise. it had brought tea.|había una tortuga. traía el té.
there was a hare, with a paper boat.|había una liebre con un barco de papel.
there was a heron, with a suitcase.|había una garza con una maleta.
there was a seal, pouring itself a scarf.|había una foca sirviéndose una bufanda.
there was a pear. it had a key.|había una pera. tenía una llave.
there was an owl. it had the moon in a lantern.|había un búho. llevaba la luna en un farolito.
there was a sheep, standing on a stool.|había una oveja subida en un banquito.
there was a blackbird. the suitcase was open.|había un mirlo. la maleta estaba abierta.
and then|y luego
and then i woke up. there was toast.|y luego me desperté. había pan tostado.
the pictures before this one|los cuadros de antes
a quieter picture, for that.|para eso, un cuadro más tranquilo.
use the one i made|usar el que hice
you were very calm about it.|tú, de lo más tranquilo del mundo.
there’s help here.|aquí hay ayuda.
anyone with the link can read it.|quien tenga el enlace puede leerlo.
send it|enviar
as a video|en video
change it|cambiarlo
copy link|copiar
copy the link|copiar enlace
show the link|ver enlace
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
link copied |enlace copiado 
part of this link is missing. here's one anyway.|falta un pedacito del enlace. aquí va otro.
a few words, please.|unas palabras, por favor.
up to 60 letters, please.|hasta 60 letras, por favor.
up to 90 letters, please.|hasta 90 letras, por favor.
send or save|compartir
tap to record|grabar
cancel · {n}%|parar · {n}%
this browser can send the link. for video, try another browser.|aquí se puede enviar el enlace. para el video, prueba en otro navegador.
the video couldn’t finish. the link works.|no se pudo terminar el video. el enlace funciona.
nothing saved? open the link in a browser.|¿no se guardó? abre el enlace en un navegador.
in-my-dream.mp4|en-mi-sueno.mp4
in-my-dream.webm|en-mi-sueno.webm`;
const lex=new Map(sheet.split('\n').map(s=>s.split('|'))),
 L=(k,v={})=>(es?lex.get(k)??k:k).replace(/\{(\w+)\}/g,(_,i)=>v[i]),broken="part of this link is missing. here's one anyway.",fail=k=>{throw Error(k);};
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
 return /\b(?:unsafe|not safe|(?:dont|doesnt|do not) feel safe|in danger|cant (?:keep myself safe|go on|go home)|scared to go home|(?:hurts?|hits?|threatens?|hurting|hitting|abusing|threatening) me|help me (?:now|please)|i need help now|suicid\w*|end my life|(?:harm|hurt|kill) myself|(?:wanna|want to|wish i could) (?:die|go where (?:she|he|they) (?:is|are))|dont want to (?:live|wake up|be here)|(?:wasnt|not|isnt) (?:a|just a) dream|it really happened|no (?:estoy|me siento|estamos) (?:a salvo|segur[ao]s?(?: aqui| en casa|$))|en peligro|tengo miedo|me (?:pega|hace dano|golpea|amenaza)|no quiero (?:vivir|despertar|seguir viviendo)|quiero (?:morir\w*|matarme|hacerme dano|irme con (?:el|ella))|me quiero morir|quitarme la vida|no puedo mas|socorro|ayudame por favor|no (?:fue|era) un sueno|paso de verdad)\b/u.test(a)||/🆘|لست بأمان|في خطر|죽고 싶|살려줘/u.test(s);
}
function tender(s){
 const a=fold(s).replace(/\b(?:dying to|death by chocolate|de muerte|pan de muerto|died laughing|dead tired|me muero de risa|sick of)\b/g,' ');
 return help(s)||/\b(?:hospital\w*|hospice|icu|ambulance|died|dying|death|dead|passed (?:on|away)|funeral\w*|burial|grie[fv]\w*|memorial|cemetery|we lost|(?:she|he|they|hes|shes|mums|moms|dads) (?:is |are )?gone|condolences|im sorry|sorry (?:about|for|to hear)|bad news|hard (?:day|week|time)|terrible|accident\w*|diagnos\w*|biopsy|surgery|cancer|chemo\w*|miscarri\w*|stillborn|divorce|laid off|evicted|heart attack|stroke|mourning|rehab\w*|(?:i )?miss (?:her|him|them)|(?:alive|well) again|murio|muert[ao]s?|muerte|fallec\w*|se nos fue|perdi(?:mos|da)?|velorio|velatorio|duelo|luto|pesame|condolencias|tanatorio|entierro|urgencias|uci|ambulancia|infarto|quimio\w*|cirugia|operaron|internad[ao]|aborto|malas? noticias?|semana (?:dura|dificil|terrible)|lo siento|despidieron|divorcio|(?:la|lo|los|las|le) extrano|(?:la|lo|los|las) echo de menos|(?:estaba|seguia) viv[ao]|descanse en paz)\b/u.test(a)||/🕯|🖤|⚰|💔|🪦|🏥|جنازة|مات|وفاة|مستشفى|병원|장례|亡く|医院|去世/u.test(s);
}

// Six places, eight things to be doing, eight who else was there. The floor in each is about the same height, and the light's from the left.
const W=['station','ballroom','greenhouse','ferry','beach','laundry'],
 D=['wheel','umbrellas','stairs','clock','lamp','fold','phone','trolley'],
 V=['tortoise','rabbit','heron','seal','pear','owl','sheep','blackbird'],
 where=['a station','a ballroom','a greenhouse','a ferry','the post office','a laundry'],
 what=['steering','umbrellas','selling stairs','setting the tide','watering a lamp','folding the sunset','on the phone','delivering a door'],
 who=['a tortoise','a hare','a heron','a seal','a pear','an owl','a sheep','a blackbird'],
 itWas=['it was a railway station, but full of beds.','it was a ballroom, with pear trees in it.','it was a greenhouse, and it was at sea.','it was a library, but on a ferry.','it was the post office, but on a beach.','it was a laundry, on the moon.'],
 youWere=['you were steering.','you were conducting the umbrellas.','you were selling stairs.','you were setting the tide.','you were watering a lamp.','you were folding up the sunset.','you were on the phone the whole time.','you were delivering a door.'],
 thereWas=[['there was a tortoise, with a tray.','there was a hare, reading a map.','there was a heron, in a cap.','there was a seal, in a scarf.','there was a pear. it was enormous.','there was an owl, with a lantern.','there was a sheep. it had a stool.','there was a blackbird, on a suitcase.'],
 ['there was a tortoise. it had brought tea.','there was a hare, with a paper boat.','there was a heron, with a suitcase.','there was a seal, pouring itself a scarf.','there was a pear. it had a key.','there was an owl. it had the moon in a lantern.','there was a sheep, standing on a stool.','there was a blackbird. the suitcase was open.']];
// [air over everybody, how much, the light, the shadow, how much floor gives back, rocking, where the floor starts]
const place=[
 [[92,82,96],.11,[255,222,168],[38,26,44],.12,0,172],
 [[112,84,44],.1,[255,226,150],[46,28,12],.2,0,222],
 [[150,102,58],.09,[255,216,150],[64,34,16],.11,.0085,268],
 [[84,94,104],.12,[255,218,162],[24,28,36],.06,.0062,292],
 [[150,122,92],.09,[255,224,176],[70,48,36],0,0,268],
 [[70,88,104],.14,[255,226,178],[16,26,40],.2,0,232]];
// the friend: how tall the person is in the picture, and where the group's middle falls
const you=[[345,486,479,.5],[475,501,352,.5],[543,487,478,.5],[487,480,488,.5],[337,429,420,.5],[424,430,422,.5],[338,444,435,.5],[390,433,430,.5]];
// everybody else, twice: [width, height] each time, which side, how tall
const them=[[410,419,411,419,419,0,158],[335,446,302,445,446,0,178],[361,445,359,445,445,1,196],[514,421,513,422,422,1,128],[309,389,309,389,389,1,186],[394,469,393,469,469,1,170],[541,405,341,439,439,0,132],[413,384,351,423,423,1,122]],grown=[1,1,1,1,1,1,1.39,1.2];

const art={},loading={};
function fetchArt(name){
 return loading[name]??=new Promise(ok=>{
  const a=new Image(),timer=setTimeout(()=>ok(false),14000);
  a.onload=()=>{clearTimeout(timer);art[name]=a;ok(true);refresh();};
  a.onerror=()=>{clearTimeout(timer);delete loading[name];ok(false);};a.src='/dream/'+name+'.webp';
 });
}
const sheetOf=(w,h)=>{const c=el('canvas');c.width=round(w);c.height=round(h);return c;};
const rgb=(a,k)=>`rgba(${a[0]},${a[1]},${a[2]},${k})`;

// Somebody painted under one light, standing in another: the air of the room goes over them, and the window's on their left
function dress(img,sx,sy,sw,sh,w,h,p){
 const c=sheetOf(w,h),g=c.getContext('2d'),[air,k,light]=place[p];
 g.imageSmoothingQuality='high';g.drawImage(img,sx,sy,sw,sh,0,0,c.width,c.height);
 g.globalCompositeOperation='source-atop';
 g.fillStyle=rgb(air,k);g.fillRect(0,0,c.width,c.height);
 let q=g.createLinearGradient(0,0,c.width,c.height*.35);q.addColorStop(0,rgb(light,.2));q.addColorStop(.42,rgb(light,0));q.addColorStop(.62,rgb(place[p][3],0));q.addColorStop(1,rgb(place[p][3],.3));g.fillStyle=q;g.fillRect(0,0,c.width,c.height);
 q=g.createLinearGradient(0,c.height*.72,0,c.height);q.addColorStop(0,rgb(place[p][3],0));q.addColorStop(1,rgb(place[p][3],.27));g.fillStyle=q;g.fillRect(0,0,c.width,c.height);
 const s=sheetOf(max(8,w/9),max(8,h/9)),z=s.getContext('2d');z.drawImage(c,0,0,s.width,s.height);z.globalCompositeOperation='source-in';z.fillStyle=rgb(place[p][3],1);z.fillRect(0,0,s.width,s.height);
 // under each boot, leg and wheel, wherever it stops, a little darkness of its own
 const u=sheetOf(s.width+8,max(6,s.height*.3)),v=u.getContext('2d'),dots=z.getImageData(0,0,s.width,s.height).data,from=floor(s.height*.86);
 v.fillStyle=rgb(place[p][3],1);
 for(let i=0;i<s.width;i++){let j=s.height-1;while(j>=from&&dots[(j*s.width+i)*4+3]<120)j--;if(j<from)continue;for(const [a,b,k] of [[2.6,1.5,.13],[1.3,.8,.3]]){v.globalAlpha=k;v.beginPath();v.ellipse(i+4.5+a*.3,j-from+1.6,a,b,0,0,cycle);v.fill();}}
 return {c,s,u,from:from/s.height};
}
const kept=new Map();
function cast(x,pics,px){
 // who stands where, for one picture and one telling of it
 const key=[x.p,x.d,x.w,x.s,px,!!pics[D[x.d]],!!pics[V[x.w]]].join();
 if(kept.has(key))return kept.get(key);
 const out=[],v=them[x.w],side=v?v[5]:x.d%2,far=v&&pics[V[x.w]];
 if(far){
  const s=x.s,w0=v[s*2],h0=v[s*2+1],k=v[6]/v[1]*(s?grown[x.w]:1)*.95,w=w0*k,h=h0*k,mid=side?400-min(84,w*.5+6):max(74,w*.5-2);
  out.push({...dress(far,s?v[0]+6:0,v[4]-h0,w0,h0,w*px,h*px,x.p),x:mid-w/2,y:396-h,w,h,f:396,n:1});
 }
 const y=you[x.d],img=pics[D[x.d]];
 if(img){
  const k=204/y[2],w=y[0]*k,h=y[1]*k,mid=!v?200:side?min(158,w*.5+8):max(242,392-w*.5);
  out.push({...dress(img,0,0,y[0],y[1],w*px,h*px,x.p),x:mid-w/2,y:431-h,w,h,f:431,n:0});
 }
 if(kept.size>5)kept.delete(kept.keys().next().value);
 kept.set(key,out);return out;
}
function floorOf(c,o,p,lift=0){
 // a shadow that leans away from the window, a darker one right under them, and whatever the floor gives back
 const [,,,,shine]=place[p],k=1-lift*.035;
 c.save();c.translate(o.x,o.f-2);c.transform(1,0,-.62,-.2,0,0);c.globalAlpha=.3*k;c.drawImage(o.s,-4,-o.h,o.w+8,o.h);c.restore();
 {const z=o.w/o.s.width;c.save();c.globalAlpha=.8*k;c.drawImage(o.u,o.x-4*z,o.f-o.h*(1-o.from)-z*.4,o.u.width*z,o.u.height*z);c.restore();}
 if(shine){
  const h=o.h*.42;
  o.r??=(()=>{const r=sheetOf(o.c.width/2,o.c.height*.42/2),g=r.getContext('2d');g.translate(0,r.height);g.scale(1,-1);g.drawImage(o.c,0,o.c.height*.58,o.c.width,o.c.height*.42,0,0,r.width,r.height);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';const q=g.createLinearGradient(0,0,0,r.height);q.addColorStop(0,'#000');q.addColorStop(.9,'#0000');g.fillStyle=q;g.fillRect(0,0,r.width,r.height);return r;})();
  c.save();c.globalAlpha=shine*1.5;c.drawImage(o.r,o.x,o.f-4+lift*.6,o.w,h);c.restore();
 }
}
const motes=(()=>{const r=seed(414);return Array.from({length:17},()=>[r(),r(),r(),r()]);})();
function scene(c,x,t,pics=art,px=2){
 const p=x.p,img=pics[W[p]],[air,,light,dark,,rock]=place[p],still=calm.matches&&!x.film;
 if(still)t=1.4;
 c.save();
 if(rock){c.translate(200,300);c.rotate(rock*sin(t*.62));c.scale(1.035,1.035);c.translate(-200,-300+1.7*sin(t*.41));}
 else{c.translate(200,300);c.scale(1.012+.006*sin(t*.23),1.012+.006*sin(t*.23));c.translate(-200,-300);}
 if(img)c.drawImage(img,0,0,400,500);else{c.fillStyle=rgb(air,1);c.fillRect(-20,-20,440,540);}
 for(const o of cast(x,pics,px)){
  const lift=p===5?2.6+2.4*sin(t*.8+o.n*2):0,breath=1+.0032*sin(t*1.5+o.n*1.9);
  floorOf(c,o,p,lift);
  const h=o.h*breath;c.drawImage(o.c,o.x,o.f-h-lift,o.w,h);
 }
 if(p===1)for(let i=0;i<4;i++){
  // a pear leaf comes down now and then
  const q=(t*.07+i*.27+.12)%1,a=q*9+i,X=60+i*83+26*sin(a*.9),Y=120+q*300;if(q>.94)continue;
  c.save();c.translate(X,Y);c.rotate(a);c.scale(1,.35+.6*abs(sin(a*1.3)));c.globalAlpha=min(1,q*9,(.94-q)*14);c.fillStyle=i%2?'#77803a':'#a39143';c.beginPath();c.moveTo(-5,0);c.quadraticCurveTo(0,-4.4,6,0);c.quadraticCurveTo(0,3.7,-5,0);c.fill();c.strokeStyle='#4b522566';c.lineWidth=.5;c.beginPath();c.moveTo(-5,0);c.lineTo(5,0);c.stroke();c.restore();
 }
 if(p===0||p===1||p===5)for(const [a,b,k,r] of motes){
  c.globalAlpha=(.1+.26*k)*(.5+.5*sin(t*(.5+k)+a*9));c.fillStyle=rgb(light,1);c.beginPath();c.arc((a*300+t*(2+3*k)+8*sin(t*.4+b*9))%340,90+((b*260-t*(1.4+r*2))%260+260)%260,.5+.9*r,0,cycle);c.fill();
 }
 c.restore();
 // the light in the room lies over everybody in it
 const q=c.createLinearGradient(0,40,330,420),z=.13+.035*sin(t*.37);q.addColorStop(0,rgb(light,z));q.addColorStop(.6,rgb(light,0));c.fillStyle=q;c.fillRect(0,0,400,500);
 const e=c.createRadialGradient(200,240,180,200,250,350);e.addColorStop(0,rgb(dark,0));e.addColorStop(1,rgb(dark,.3));c.fillStyle=e;c.fillRect(0,0,400,500);
}
function room(c,name,pics=art){
 const i=pics[name],h=name==='garden'?307:500;if(i)c.drawImage(i,0,0,400,h);else{c.fillStyle=name==='garden'?'#a3aa8b':'#6e7a78';c.fillRect(0,0,400,h);}
}
// the garden's wider than it's tall, because of the two chairs
function size(quiet){const h=quiet?614:1000;if(C.height!==h)C.height=h;}
// whoever was in it stands behind the bed, as though nothing had happened
function morning(c,x,t,pics=art,px=2){
 room(c,'morning',pics);
 const w=x.w>7?x.id%8:x.w,img=pics[V[w]];if(!img)return;
 const v=them[w],k=[.42,.4,.44,.4,.36,.36,.36,.44][w],W0=v[0]*k,H0=v[1]*k,X=[258,262,268,250,268,262,232,262][w],top=[58,30,14,82,48,26,72,66][w];
 const o=kept.get('m'+w+px)||dress(img,0,v[4]-v[1],v[0],v[1],W0*px,H0*px,3);kept.set('m'+w+px,o);
 c.save();c.beginPath();
 // over the rail, and between the bars under it
 c.moveTo(196,0);c.lineTo(400,0);c.lineTo(400,187);c.lineTo(196,188.5);c.closePath();
 for(const [a,b,f] of [[215,259,222],[268,311,225],[320,360,226],[370,400,231]]){c.moveTo(a,201);c.lineTo(b,200);c.lineTo(b,f);c.lineTo(a,f);c.closePath();}
 c.clip();
 c.globalAlpha=.34;c.drawImage(o.s,X+15,top+8,W0,H0);c.globalAlpha=1;c.drawImage(o.c,X,top+.8*sin(t*1.3),W0,H0);
 c.restore();
}

// The mist. It's a pane four hundred by five hundred, and M is how much of it is still there.
const MW=240,MH=300,soft=(()=>{
 const c=sheetOf(96,96),g=c.getContext('2d'),q=g.createRadialGradient(48,48,0,48,48,48);q.addColorStop(0,'#ffff');q.addColorStop(.42,'#ffffffb8');q.addColorStop(.75,'#ffffff38');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(0,0,96,96);return c;
})(),thumb=(()=>{
 const c=sheetOf(96,96),g=c.getContext('2d'),q=g.createRadialGradient(48,48,0,48,48,48);q.addColorStop(0,'#000');q.addColorStop(.66,'#000');q.addColorStop(.86,'#0008');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,96,96);return c;
})(),veil=(()=>{
 // breath on glass: thicker at the bottom, never even, and made of very small drops
 const c=sheetOf(400,500),g=c.getContext('2d'),r=seed(907);
 let q=g.createLinearGradient(0,0,0,500);q.addColorStop(0,'rgba(219,224,229,.7)');q.addColorStop(.55,'rgba(216,221,227,.77)');q.addColorStop(1,'rgba(206,213,221,.84)');g.fillStyle=q;g.fillRect(0,0,400,500);
 for(let i=0;i<46;i++){g.globalAlpha=.05+.07*r();const s=90+190*r();if(r()<.36)g.globalCompositeOperation='destination-out';g.drawImage(soft,r()*460-30-s/2,r()*560-30-s/2,s,s);g.globalCompositeOperation='source-over';}
 for(let i=0;i<2600;i++){const y=500*r()**.8,s=.35+.8*r()*r();g.globalAlpha=.1+.24*r();g.fillStyle=r()<.36?'#5d6d79':'#fff';g.fillRect(400*r(),y,s,s*1.15);}
 return c;
})();
function pane(){
 const M=sheetOf(MW,MH),m=M.getContext('2d'),I=sheetOf(MW,MH),ink=I.getContext('2d'),fogged=sheetOf(400,500),f=fogged.getContext('2d'),less=[[200,250],[100,125],[50,62],[25,31]].map(q=>sheetOf(...q).getContext('2d')),back=[sheetOf(50,62).getContext('2d'),sheetOf(120,150).getContext('2d')],grid=new Uint8Array(320);
 for(const g of [m,ink]){g.setTransform(MW/400,0,0,MH/500,0,0);g.lineCap=g.lineJoin='round';}
 ink.strokeStyle='#142630';
 const drips=[];let wiped=0;
 const count=()=>{let n=0;for(const g of grid)n+=g;wiped=n/320;};
 const P={
  grid,drips,get wiped(){return wiped;},
  fill(a=1){m.globalCompositeOperation='source-over';m.clearRect(0,0,400,500);ink.clearRect(0,0,400,500);if(a){m.fillStyle=`rgba(255,255,255,${a})`;m.fillRect(0,0,400,500);}grid.fill(a>.5?0:1);drips.length=0;count();},
  rise(u){
   // off the pillow, like steam off a cup, and up, until it's everywhere
   m.globalCompositeOperation='source-over';m.clearRect(0,0,400,500);const r=seed(611);
   for(let i=0;i<44;i++){
    const a=i/44*.66,q=K((u-a)/.34),X=(i*7%11)/10*400+r()*50-25,Y=(1-(i*5%13)/12)*500+r()*50-25,s=mix(24,215,E(q))*(.8+.4*r());if(!q)continue;
    const e=E(q),bx=196+40*(r()-.5),by=300+16*r(),up=sin(e*PI)*70;m.globalAlpha=min(1,q*2.6)*.62;m.drawImage(soft,mix(bx,X,e)-s/2,mix(by,Y,e)-up-s/2,s,s);
   }
   m.globalAlpha=1;const z=step(.74,1,u);if(z){m.fillStyle=`rgba(255,255,255,${z})`;m.fillRect(0,0,400,500);}
   grid.fill(0);count();
  },
  creep(u){
   // the edges go first, and then the middle
   m.globalCompositeOperation='source-over';m.clearRect(0,0,400,500);
   const R=mix(372,-120,u),r=seed(83),q=m.createRadialGradient(200,238,max(0,R),200,238,max(.1,R+150));q.addColorStop(0,`rgba(255,255,255,${K(-R/110)})`);q.addColorStop(.5,'#ffffff8c');q.addColorStop(1,'#fff');m.fillStyle=q;m.fillRect(0,0,400,500);
   for(let i=0;i<26;i++){const a=i/26*cycle+r()*.2,d=max(0,R+30+66*r()),s=90+90*r();m.globalAlpha=.4*K(u*3);m.drawImage(soft,200+cos(a)*d*.86-s/2,238+sin(a)*d*1.04-s/2,s,s);}
   m.globalAlpha=1;
   for(let j=0;j<20;j++)for(let i=0;i<16;i++)grid[j*16+i]=hypot((i+.5)*25-200,(j+.5)*25-238)<R+60?1:0;count();
  },
  lift(k){for(const g of [m,ink]){g.globalCompositeOperation='destination-out';g.globalAlpha=1;g.fillStyle=`rgba(0,0,0,${k})`;g.fillRect(0,0,400,500);}},
  wipe(a,b,c,d,r=40,mark=true){
   m.globalCompositeOperation=ink.globalCompositeOperation='destination-out';m.globalAlpha=1;
   const n=max(1,Math.ceil(hypot(c-a,d-b)/9));for(let i=0;i<=n;i++){const X=mix(a,c,i/n),Y=mix(b,d,i/n);m.drawImage(thumb,X-r,Y-r*1.08,r*2,r*2.16);ink.drawImage(thumb,X-r,Y-r*1.08,r*2,r*2.16);if(mark)for(let j=max(0,floor((Y-r)/25));j<=min(19,floor((Y+r)/25));j++)for(let k=max(0,floor((X-r)/25));k<=min(15,floor((X+r)/25));k++)if(hypot((k+.5)*25-X,(j+.5)*25-Y)<r*.86)grid[j*16+k]=1;}
   if(mark)count();
  },
  write(lines,k){
   // somebody's finger, one letter after another
   m.globalCompositeOperation='destination-out';ink.globalCompositeOperation='source-over';ink.lineWidth=8.6;let left=k*lines.size;
   for(const s of lines){if(left<=0)break;const way=new Path2D();let d=left;way.moveTo(s[0][0],s[0][1]);if(s.length===1)way.lineTo(s[0][0]+.1,s[0][1]);for(let i=1;i<s.length&&d>0;i++){const [x,y]=s[i],[u,v]=s[i-1],z=hypot(x-u,y-v),q=min(1,d/(z||1));way.lineTo(mix(u,x,q),mix(v,y,q));d-=z;}for(const [w,a] of [[10,.36],[7,1]]){m.globalAlpha=a;m.lineWidth=w;m.stroke(way);}ink.stroke(way);left-=s.len+5;}
   m.globalAlpha=1;
  },
  drip(x,y,t,far,n){drips.push({x,y,t,far,n});if(drips.length>14)drips.shift();},
  run(t){
   m.globalCompositeOperation='destination-out';m.globalAlpha=1;m.strokeStyle='#000';
   for(const d of drips){
    const q=K((t-d.t)/(d.far/26));if(!q)continue;const w=6*cycle,e=q-sin(w*q/2)/(w/2)*.86,y=d.y+d.far*e;d.at=y;d.q=q;
    m.lineWidth=2.1;m.beginPath();m.moveTo(d.x,d.y);for(let v=d.y;v<y;v+=9)m.lineTo(d.x+1.1*sin(v*.09+d.n),v);m.lineTo(d.x+1.1*sin(y*.09+d.n),y);m.stroke();
   }
  },
  // the mist takes a little color from whatever's behind it
  haze(src){
   // out of focus, by halves: some phones make squares of it in one go
   less.forEach((g,i)=>{const q=i?less[i-1].canvas:src;g.globalCompositeOperation='copy';g.imageSmoothingQuality='high';g.drawImage(q,0,0,g.canvas.width,g.canvas.height);});
   back.forEach((g,i)=>{const q=i?back[0].canvas:less[3].canvas,w=g.canvas.width,h=g.canvas.height,z=i?2.6:1.1;g.globalCompositeOperation='source-over';g.imageSmoothingQuality='high';[[0,0],[-z,-z],[z,-z],[-z,z],[z,z],[0,z*1.4],[0,-z*1.4],[z*1.4,0],[-z*1.4,0]].forEach(([a,b],k)=>{g.globalAlpha=1/(k+1);g.drawImage(q,a-z,b-z,w+2*z,h+2*z);});});
  },
  over(c,seen=1){
   c.save();c.globalAlpha=.46*seen;c.imageSmoothingQuality='high';c.drawImage(I,0,0,400,500);c.restore();
   f.globalCompositeOperation='copy';f.imageSmoothingQuality='high';f.drawImage(back[1].canvas,0,0,400,500);f.globalCompositeOperation='source-over';f.drawImage(veil,0,0);
   f.globalCompositeOperation='destination-in';f.drawImage(M,0,0,400,500);f.globalCompositeOperation='source-over';
   c.save();c.globalAlpha=seen;c.imageSmoothingQuality='high';c.drawImage(fogged,0,0,400,500);
   for(const d of drips)if(d.q>0&&d.q<1){const X=d.x+1.1*sin(d.at*.09+d.n),q=c.createRadialGradient(X-.7,d.at-1,.1,X,d.at,3);q.addColorStop(0,'#fffffff2');q.addColorStop(.36,'#dbe3e888');q.addColorStop(1,'#33414c80');c.fillStyle=q;c.beginPath();c.ellipse(X,d.at,2.1,2.9,0,0,cycle);c.fill();}
   c.restore();
  }
 };
 return P;
}

// Letters the way a finger makes them on a bathroom mirror. Baseline at nought, small letters ten high.
const pen={
 a:'8 8 5 10 1 8 0 4 2 0 5 0 8 4 8.6 10 8 4 9 0 11 1',b:'0 19 0 1/0 6 3 10 7 9 8.6 5 6.5 .5 3 0 0 2',d:'8 8 5 10 1 8 0 4 2 0 5 0 8 4 9 19 8 4 9 0 11 1',e:'1 5 5 5.8 8 7.4 6 10 3 9.6 0 5 1.6 1 5 0 9 2.4',
 g:'8 8 5 10 1 8 0 4.4 2 1 5 1 8 4 8.6 10 8 0 6 -6 2 -6.4 0 -4',h:'0 19 .4 0/.2 5 3 9 6 10 8 8 8 4 8.2 0 10 .4',i:'1 10 1 3 2 0 4 1/1.2 15',í:'1 10 1 3 2 0 4 1/1 14 4.6 18.6',l:'1 19 .6 6 1.2 1 3 0 5 1.4',
 m:'0 10 .4 0/.2 6 3 10 6 9 6.6 5 6.6 0/6.6 6 9.6 10 12.6 9 13 5 13.2 1 15 .4',n:'0 10 .4 0/.2 6 3 10 7 9 7.6 5 7.6 1 9.6 .4',ñ:'0 10 .4 0/.2 6 3 10 7 9 7.6 5 7.6 1 9.6 .4/0 14.6 2.4 16.6 5 14.8 8 16.8',
 o:'5 10 1.6 9 0 5 2 .5 5 0 8.4 2 9 6 7 9.4 4 10',r:'0 10 .4 0/.2 5 2.6 9 6.4 10',s:'7 8.8 4 10 1 8.4 2 6 6 4.4 7 2 4 0 0 1.4',t:'3 17 3 4 4.4 .6 7.4 .8/0 11 7 11.6',u:'0 10 0 4 2 0 5 .4 8 5 8.4 10 8 3 9 0 11 1',
 w:'0 10 3 0 6.6 8 10 0 13.4 10',y:'0 10 1 5 4 3 8 5.4 9 10 7.6 1 4 -5 0 -5.6','.':'1 .5','…':'1 .5/6 .5/11 .5'
};
const written=new Map();
function script(text){
 if(written.has(text))return written.get(text);
 const rows=text.split('/').map(row=>{let x=0;const S=[];for(const ch of row){if(ch===' '){x+=8;continue;}let w=0;for(const s of pen[ch].split('/')){const n=s.split(' ').map(Number),P=[];for(let i=0;i<n.length;i+=2){P.push([x+n[i],n[i+1]]);w=max(w,n[i]);}S.push(P);}x+=w+3.3;}return {S,w:x-3.3};});
 const k=min(2.75,322/max(...rows.map(r=>r.w))),out=[];let size=0;const r=seed(text.length*7+3);
 rows.forEach((row,j)=>{
  const x0=200-row.w*k/2+(j%2?5:-4),y0=(rows.length>1?206:236)+j*31*k;
  for(const P of row.S){
   const Q=[];if(P.length===1)Q.push(P[0]);
   for(let i=0;i<P.length-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)];for(let q=0;q<5;q++){const u=q/5;Q.push([0,1].map(z=>.5*(2*b[z]+(c[z]-a[z])*u+(2*a[z]-5*b[z]+4*c[z]-d[z])*u*u+(3*b[z]-a[z]-3*c[z]+d[z])*u**3)));}}
   if(P.length>1)Q.push(P[P.length-1]);
   const tilt=(r()-.5)*.9,s=Q.map(([x,y])=>[x0+x*k+y*k*.09,y0-y*k+tilt+(x*k)*-.012]);
   s.len=0;for(let i=1;i<s.length;i++)s.len+=hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);out.push(s);size+=s.len+5;
  }
 });
 out.size=size;out.k=k;written.set(text,out);return out;
}
const title=x=>x.end?(es?'buenos/días.':'good/morning.'):x.at?(es?'y luego…':'and then…'):es?'saliste en/mi sueño.':'you were/in my dream.';
// a few of the letters run
const running=lines=>[lines[3],lines[floor(lines.length*.55)],lines[lines.length-3]].filter(Boolean).map((s,i)=>{const p=s.reduce((a,b)=>b[1]>a[1]?b:a);return [p[0],p[1]+2,[92,58,120][i],i];});

// How somebody would tell it
const state=(x,turn)=>{const s=turn%2,[p,d,w]=x.pics[x.at];return {p,d,w:w>7&&s?x.id%8:w,s:w>7?0:s};};
function tell(x,i,turn=0){
 if(x.quiet)return '';
 if(i>=x.pics.length)return L('and then i woke up. there was toast.');
 const [p,d,w]=x.pics[i],b=x.pics[i-1],v=state({...x,at:i},turn),out=[];
 if(!b||b[0]!==p)out.push(L(itWas[p]));if(!b||b[1]!==d)out.push(L(youWere[d]));if(v.w<8&&(!b||b[2]!==w))out.push(L(thereWas[v.s][v.w]));
 if(!out.length)out.push(L(youWere[d]));
 return (b?L('and then')+' ':'')+out.join(' ');
}
// only our own letters lean
const upright=s=>/\p{L}/u.test(s)&&!/\p{Script=Latin}/u.test(s);
const line=(x,i)=>x.quiet?x.words:i>=x.pics.length?x.words:x.pics[i][3];
function names(x){
 if(x.quiet)return ['dawn','garden'];
 const [p,d,w]=x.pics[min(x.at,x.pics.length-1)],v=w>7?x.id%8:w;return x.end&&x.at>=x.pics.length?['dawn','morning',V[v]]:['dawn',W[p],D[d],V[v]];
}

const address=v=>location.origin+'/es/dream/you/#'+G.write(v);
function check(v){
 if(!Array.isArray(v)||v.length!==6)fail(broken);
 const [ver,id,quiet,pics,end,words]=v,say=(s,n)=>typeof s==='string'&&s.length<=n*20&&s===clean(s)&&valid(s)&&G.letters(s).length<=n,int=(n,m)=>Number.isInteger(n)&&n>=0&&n<=m;
 if(ver!==1||!int(id,4294967295)||!int(quiet,1)||!int(end,1)||!Array.isArray(pics)||pics.length>6||!say(words,quiet?90:60))fail(broken);
 if(quiet?pics.length||end||!words:!pics.length||(!end&&words)||!pics.every(q=>Array.isArray(q)&&q.length===4&&int(q[0],5)&&int(q[1],7)&&int(q[2],8)&&say(q[3],60)))fail(broken);
 return {v,id,quiet:!!quiet,pics,end:!!end,words,at:quiet?0:pics.length-1+end};
}

// Sound, made here: somebody asleep, a clock in another room, and whatever the place would sound like if it were real
function voice(kind,rate,seconds,p=2){
 const n=round(rate*seconds),a=new Float32Array(n),r=seed(4100+p*7+kind.length*31);let lo=0,mid=0,hi=0,ph=0,e=0;
 const lp=f=>1-exp(-cycle*f/rate),A1=lp(260),A2=lp(1100),A3=lp(3400);
 for(let i=0;i<n;i++){
  const t=i/rate,w=r()*2-1;lo+=A1*(w-lo);mid+=A2*(w-mid);hi+=A3*(w-hi);let v=0;
  if(kind==='room'){
   const b=t%4,inn=b<1.5?sin(PI*b/1.5)**2:0,out=b>1.8&&b<3.8?sin(PI*(b-1.8)/2)**1.6:0,s=t%1,k=floor(t)%2;
   v=(hi-mid)*(.2*inn)+(mid-lo)*(.32*out)+(s<.05?exp(-s*150)*(.11*sin(cycle*(k?1240:1530)*s)+.16*(hi-mid)):0);
  }else if(kind==='place'){
   const a1=.5+.5*sin(cycle*t/8-1),a2=.5+.5*sin(cycle*t/8*3+2);
   if(p===2||p===3||p===4)v=(mid-lo)*(.16+.5*a1*a1)+(hi-mid)*(.05+.3*a1**4)*(p===4?1.35:.8)+lo*(.22+.3*a2)+(p===3?.05*sin(cycle*48*t)+.026*sin(cycle*96*t+sin(cycle*t/2)):0);
   if(p===2||p===3){const s=t-(p===2?3.2:5.1);if(s>0&&s<.7){ph+=cycle*(170+38*sin(9*s))/rate;v+=.05*sin(PI*s/.7)**2*(sin(ph)+.4*sin(2*ph)+.3*sin(3*ph))*(.6+.4*sin(150*s));}}
   if(p===0){v=lo*.5+(mid-lo)*.09*(1+a2);const s=t-2.2;if(s>0&&s<4)v+=.034*exp(-s*1.5)*(sin(cycle*587*s)+.6*sin(cycle*880*s)+.25*sin(cycle*1761*s));}
   if(p===1){e+=lp(3)*((r()<.0004?1:0)*900-e);v=(hi-mid)*(.07+.34*a2**3+.3*a1**6)+lo*.2;}
   if(p===5){const s=t%(8/7),k=s/(8/7);v=.045*sin(cycle*50*t)+.03*sin(cycle*100*t)+(mid-lo)*(.12+.42*sin(PI*k)**3)+(s<.2?exp(-s*30)*.2*sin(cycle*68*s):0);}
  }else{
   // a thumb on wet glass
   ph+=cycle*(880+230*sin(cycle*t*2.5)+120*sin(cycle*t*6.5+1)+500*lo)/rate;v=(.042*sin(ph)+.018*sin(2*ph))*(.45+.55*sin(cycle*t*31+3*sin(cycle*t*4)))**2+(hi-mid)*.12;
  }
  a[i]=v;
 }
 return a;
}
let ac,on=false,sources=null,failed=false;
function soundLabel(){label($('#sound'),L(failed?'retry sound':on?'sound on':'sound off'));$('#sound').setAttribute('aria-pressed',String(on));}
function hush(){const a=ac;ac=null;sources=null;G.close(a);G.loud(false);soundLabel();}
function audioFail(a){if(a!==ac)return;on=false;failed=true;hush();}
function listen(){
 if(ac||!on||away||job||x.quiet||mode==='make')return;
 try{
  G.loud(true);
  const a=ac=new(window.AudioContext||window.webkitAudioContext)(),start=a.currentTime;
  a.onstatechange=()=>{if(['interrupted','closed'].includes(a.state)||a.state==='suspended'&&a.currentTime>start)audioFail(a);};
  a.resume().catch(()=>audioFail(a));sources={};
  for(const kind of ['room','place','thumb']){
   const src=a.createBufferSource(),v=a.createGain(),n=kind==='thumb'?2:8,b=a.createBuffer(1,24000*n,24000);b.copyToChannel(voice(kind,24000,n,spec().p),0);
   src.buffer=b;src.loop=true;src.connect(v);v.connect(a.destination);v.gain.value=0;src.start();sources[kind]=v;
  }
  balance();
  setTimeout(()=>{if(ac===a&&(a.state!=='running'||a.currentTime<=start))audioFail(a);},1500);
 }catch{audioFail(ac);}
}
function balance(rub=0){
 if(!ac||!sources)return;
 try{const t=ac.currentTime,clear=phase==='clear'?1:phase==='going'?1-K(clock/3):phase==='mist'?glass.wiped*.7:0,up=x.end&&x.at>=x.pics.length;
  sources.room.gain.setTargetAtTime(up&&clear?.1:mix(1.5,.5,clear),t,.4);sources.place.gain.setTargetAtTime(up?0:mix(.09,.85,clear),t,.35);sources.thumb.gain.setTargetAtTime(K(rub)*.9,t,rub?.03:.09);}catch{audioFail(ac);}
}
$('#sound').onclick=()=>{if(job||away)return;failed=false;on=!ac;if(on)listen();else hush();soundLabel();};

// ------------------------------------------------------------------ what's on the page
const demo=check([1,2718,0,[[2,0,2,L('you were very calm about it.')]],0,'']),glass=pane(),HOLD=11;
let x=demo,mode='',preview=false,away=false,href='',job=null,file=null,prepared=null,
 phase='sleep',clock=0,turn=0,told=0,life=0,seenOnce=false,drag=null,idle=0,auto=null,raf=0,last=0,slow=false,pace=0,wet=true,stamp='';
const spec=()=>x.quiet?{p:1}:x.at>=x.pics.length?{p:1}:state(x,turn);
const up=()=>x.end&&x.at>=x.pics.length;
function stop(){cancelAnimationFrame(raf);raf=last=0;}
function request(){if(!raf&&!away&&!job&&!G.reading())raf=requestAnimationFrame(tick);}
function refresh(){wet=true;if(mode)request();}
function go(p){if(p==='clear')told=turn;phase=p;clock=0;idle=0;wet=true;ui();balance();request();}
function topOfPage(){$('h1').focus({preventScroll:true});window.scrollTo(0,0);}
function ui(){
 if(mode==='make')return;
 const seen=seenOnce||x.quiet,fogged=phase==='mist'||phase==='write'||phase==='sleep',saying=seen?tell(x,x.at,told):'',said=seen?line(x,x.at):'',morningNow=up()&&phase==='clear',
 hint=x.quiet||up()?'':phase==='going'?'it’s going.':phase==='clear'?'':turn&&fogged?'it’s gone. wipe it again?':'wipe the glass.',key=[phase,turn,seen,preview,x.at,saying].join('/');
 if(key===stamp)return;stamp=key;
 const head=L(x.quiet?'somebody was in my dream.':up()?'good morning.':'you were in my dream.');label($('h1'),up()&&!seen?'':head);document.title=head;
 label($('#cue'),L(hint));
 label($('#telling'),saying);show('#telling',saying);label($('#words'),said);show('#words',said);$('#words').classList.toggle('other',upright(said));if(said)$('#words').setAttribute('aria-label',said+' · '+L('in large letters'));
 show('#wipe',!x.quiet&&!up());$('#wipe').classList.toggle('gone',!fogged||!!auto);$('#wipe').disabled=!fogged||!!auto;
 show('#after',seen&&!preview&&!x.quiet&&!x.end);show('#next',x.pics.length<6);
 show('#tools',preview);show('#sound',!x.quiet);show('#make',!preview);
 A.hidden=!(x.quiet?help(x.words):seen&&(x.pics.some(q=>help(q[3]))||help(x.words)));
 const v=x.at>0?x.pics[min(x.at,x.pics.length)-1][2]:8;
 C.setAttribute('aria-label',x.quiet?L('a garden table early in the morning. two chairs, pulled out. a door open onto the grass.'):morningNow?L('the same bed, in full morning. there’s toast on a tray.')+' '+L('behind the bed:')+' '+L(who[v>7?x.id%8:v])+'.':phase==='sleep'?L('an unmade bed by a window, at first light. there’s a dent in the pillow.'):fogged?L('mist on the glass.'):saying);
 C.style.touchAction=fogged||phase==='going'?'none':'';C.style.cursor=fogged?'grab':'';
 document.querySelectorAll('#before button').forEach((b,i)=>b.setAttribute('aria-current',String(i===x.at)));
}
function strip(){
 const b=$('#before'),n=x.quiet?0:x.pics.length+(x.end?1:0);b.textContent='';b.hidden=n<2;if(n<2)return;b.setAttribute('aria-label',L('the pictures before this one'));
 fetchArt('picks').then(()=>{if(b.childElementCount)return;for(let i=0;i<n;i++){
  const k=el('button'),c=sheetOf(96,120),g=c.getContext('2d');k.type='button';k.setAttribute('aria-label',(i+1)+'. '+tell(x,i));k.setAttribute('aria-current',String(i===x.at));mini(g,i<x.pics.length?x.pics[i]:null);c.setAttribute('aria-hidden','true');
  k.onclick=()=>{if(job||away)return;x={...x,at:i};turn=told=0;seenOnce=true;document.body.classList.toggle('woke',up());glass.fill(0);names(x).forEach(fetchArt);if(ac){hush();on=true;}go('clear');listen();};k.append(c);b.append(k);
 }});
}
function mini(g,q){
 const s=art.picks;if(!s)return;const at=(i,X,Y,w,h=w)=>g.drawImage(s,i%6*200,floor(i/6)*200,200,200,X,Y,w,h);
 if(!q){g.drawImage(s,4*200+20,3*200,160,200,0,0,96,120);return;}
 g.drawImage(s,q[0]*200+20,0,160,200,0,0,96,120);const side=q[2]<8?them[q[2]][5]:1;if(q[2]<8)at(14+q[2],side?48:2,50,46);at(6+q[1],side?0:36,44,60);
}
function openGift(data,mine=false){
 stop();dispose();x={...data};preview=mine;mode='gift';turn=told=0;life=0;heldKey='';dreamt=1.4;seenOnce=false;auto=null;stamp='';
 if(x.quiet){on=failed=false;hush();}else if(ac){hush();on=true;}
 show('#maker',false);show('#player',true);document.body.classList.remove('making');document.body.classList.toggle('quiet',x.quiet);document.body.classList.toggle('woke',up());
 names(x).forEach(fetchArt);clearShare();strip();
 if(x.quiet){glass.fill(0);go('quiet');}
 else if(calm.matches){glass.fill(1);glass.write(script(title(x)),1);go('mist');if(up()){glass.fill(0);seenOnce=true;go('clear');}}
 else{glass.fill(0);go('sleep');}
 listen();
}
function rested(){return names(x).every(n=>art[n]);}
// Behind the mist nothing moves, so it's painted once and kept: only a clear pane is worth a whole room thirty times a second.
const held=sheetOf(800,1000);let heldKey='',dreamt=1.4;
function draw(){
 size(x.quiet);const c=C.getContext('2d');c.setTransform(2,0,0,2,0,0);
 if(x.quiet)return room(c,'garden');
 const early=phase==='sleep'&&clock<2.5,paint=g=>{if(early)room(g,'dawn');else if(up())morning(g,{w:x.pics[x.pics.length-1][2],id:x.id},dreamt);else scene(g,state(x,turn),dreamt);};
 if(phase==='clear'&&clock>=1.4)return paint(c);
 const key=[early,x.id,x.at,turn,names(x).map(n=>+!!art[n]).join(''),phase==='going'].join();
 if(key!==heldKey){const g=held.getContext('2d');g.setTransform(2,0,0,2,0,0);paint(g);glass.haze(held);heldKey=key;}
 c.drawImage(held,0,0,400,500);glass.over(c);
}
function tick(ms){
 raf=0;if(job||away||G.reading()||mode!=='gift')return;
 if(last&&ms-last<(slow?60:30)){request();return;}
 const dt=last?K((ms-last)/1000,0,.1):0;last=ms;clock+=dt;life+=dt;if(phase==='clear'&&clock>1.4)dreamt+=dt;const was=phase,lines=script(title(x));
 let busy=false;
 if(phase==='sleep'){busy=true;const u=(clock-.5)/2.7;glass.rise(K(u));if(u>=1&&(rested()||clock>9)){glass.fill(1);go('write');}}
 else if(phase==='write'){
  busy=true;glass.write(lines,K(clock/1.9));
  if(clock>1.9){for(const [X,Y,f,n] of running(lines))glass.drip(X,Y,life+n*.5,f,n);go('mist');if(up())auto={t:-1.1};}
 }else if(phase==='mist'){
  idle+=dt;if(auto){
   auto.t+=dt/1.9;const Z=[[52,96],[352,74],[40,196],[362,182],[44,300],[358,290],[52,400],[352,398],[70,476],[340,470]],q=K(auto.t)*(Z.length-1),i=min(Z.length-2,floor(q)),X=mix(Z[i][0],Z[i+1][0],q-i),Y=mix(Z[i][1],Z[i+1][1],q-i);
   if(auto.t>0){if(auto.x!=null)glass.wipe(auto.x,auto.y,X,Y,50);auto.x=X;auto.y=Y;balance(.8);}busy=true;if(auto.t>=1)auto=null;
  }
  glass.run(life);if(glass.drips.some(d=>!(d.q>=1)))busy=true;
  const w=glass.wiped;if(w>.02&&!drag)busy=true;
  if(!auto&&(w>.56||w>.3&&idle>1.1&&!drag||w>.05&&idle>3.4&&!drag)){seenOnce=true;go('clear');}
 }else if(phase==='clear'){
  if(clock<1.4){glass.lift(1-exp(-dt*4.2));glass.run(life);busy=true;}
  if(!calm.matches){busy=true;if(!up()&&clock>HOLD&&!drag&&!preview||!up()&&preview&&clock>HOLD+4)go('going');}
 }else if(phase==='going'){busy=true;glass.creep(K(clock/4.6));if(clock>4.6){turn++;glass.fill(1);go('mist');}}
 if(busy||wet||was!==phase){const a=now();draw();pace=mix(pace,now()-a,.15);slow=pace>.028;wet=false;}
 if(!auto&&!drag)balance();
 if(busy)request();else last=0;
}
function point(e){const r=C.getBoundingClientRect();return [K((e.clientX-r.left)*400/r.width,0,400),K((e.clientY-r.top)*500/r.height,0,500)];}
function dispose(){const d=drag;drag=null;if(d)try{C.releasePointerCapture(d.id);}catch{}}
C.onpointerdown=e=>{
 if(job||away||drag||!e.isPrimary||e.button||mode!=='gift'||!['write','mist','going'].includes(phase)||up())return;
 listen();const [X,Y]=point(e);auto=null;
 if(phase==='write'){glass.write(script(title(x)),1);go('mist');}else if(phase==='going')go('mist');
 drag={id:e.pointerId,x:X,y:Y,far:0};try{C.setPointerCapture(e.pointerId);}catch{}
 glass.wipe(X,Y,X,Y,30);idle=0;refresh();if(e.pointerType==='mouse')e.preventDefault();
};
C.onpointermove=e=>{
 if(e.pointerId!==drag?.id||phase!=='mist')return;
 for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const [X,Y]=point(q),d=hypot(X-drag.x,Y-drag.y);if(d<1.5)continue;glass.wipe(drag.x,drag.y,X,Y,37);drag.far+=d;balance(K(d/16));drag.x=X;drag.y=Y;}
 idle=0;refresh();
};
C.onpointerup=C.onpointercancel=e=>{
 if(e.pointerId!==drag?.id)return;const d=drag;dispose();balance();idle=0;
 if(d.far>30&&phase==='mist'){glass.drip(d.x-9,min(470,d.y+31),life+.2,70,1);glass.drip(d.x+14,min(470,d.y+28),life+.7,46,4);}
 refresh();
};
C.addEventListener('touchstart',e=>{if(e.cancelable&&e.touches.length===1&&['write','mist','going'].includes(phase)&&!up())e.preventDefault();},{passive:false});
$('#wipe').onclick=()=>{
 if(job||away)return;listen();
 if(phase==='sleep'||phase==='write'){glass.fill(1);glass.write(script(title(x)),1);go('mist');}
 if(phase!=='mist')return;
 if(calm.matches){glass.fill(0);seenOnce=true;go('clear');clock=2;draw();}else{auto={t:0};stamp='';ui();request();}
 if(document.activeElement===$('#wipe'))$('#telling').focus({preventScroll:true});
};
$('#words').onclick=()=>{
 stop();const all=x.quiet?x.words:[tell(x,x.at,told),line(x,x.at)].filter(Boolean).join('\n\n');G.bigger(all);translate($('#bigger'));if(es)$('#bigger').lang='es';$('#bigger').onclose=()=>refresh();
};
$('#next').onclick=()=>maker('then');
$('#wake').onclick=()=>maker('woke');

// ------------------------------------------------------------------ making one, quickly, because it's going
let backTo=null,made=null,at='',path=[],quietly=false,forced=false;
const any=(n,not=-1)=>{let i;do i=floor(Math.random()*n);while(i===not);return i;};
function maker(how='new',keep=false){
 if(job)return;backTo=x;if(!keep){
  if(how==='new')made={id:crypto.getRandomValues(new Uint32Array(1))[0],pics:[],now:[-1,-1,-1,''],end:0,words:''};
  else{const b=x.pics.slice(0,6);made={id:x.id,pics:b,now:[...b[b.length-1].slice(0,3),''],end:how==='woke'?1:0,words:''};}
  quietly=forced=false;msg.value='';
 }
 stop();dispose();hush();mode='make';clearShare();label($('#notice'),'');document.body.classList.add('making');document.body.classList.remove('quiet','woke');
 for(const id of ['#player','#make','#sound','#before'])show(id,false);show('#maker',true);label($('h1'),L('quick, before it goes.'));A.hidden=true;path=[];
 fetchArt('picks').then(()=>document.body.classList.add('picks'));fetchArt('dawn');
 ask(keep?'say':how==='new'?'where':how==='woke'?'say':'then');topOfPage();
}
function ask(s,back=false){
 if(!back&&at&&!$('#maker').hidden&&path[path.length-1]!==at&&path.length)path.push(at);if(!path.length)path.push(s);at=s;
 const box=$('#picks');box.textContent='';box.className=s;
 const say=s==='say',set={where:[W,where,0,'where was it?'],what:[D,what,6,'what were they doing?'],who:[V,who,14,'who else was there?']}[s];
 label($('#ask'),say?'':L(set?set[3]:'and then what?'));show('#ask',!say);show('#say',say);show('#forget',!!set);show('#nobody',s==='who');show('#somebody',s==='where'&&!made.pics.length);label($('#hint'),'');
 if(set)set[1].forEach((name,i)=>{const b=el('button'),k=el('i'),t=el('span'),n=set[2]+i;b.type='button';k.style.backgroundPosition=`${n%6*20}% ${floor(n/6)*100/3}%`;t.textContent=L(name);b.append(k,t);b.onclick=()=>choose(i);box.append(b);});
 if(s==='then')for(const [name,f] of [['there was a door.',()=>made.now[0]=fresh(0,6)],['the phone rang.',()=>made.now[1]=made.now[1]===6?fresh(1,8):6],['somebody came in.',()=>made.now[2]=fresh(2,8)],['it was all different.',()=>made.now=[fresh(0,6),fresh(1,8),fresh(2,8),'']],['pick it myself',null]]){const b=el('button');b.type='button';b.textContent=L(name);if(!f)b.className='plain';b.onclick=()=>{if(f){f();ask('say');}else ask('where');};box.append(b);}
 if(say){label($('#label'),L(quietly?'in your own words. · up to 90 letters':'anything else, before it goes? · up to 60 letters'));label($('#that'),L('that’s it'));}
 label($('h1'),L(quietly?'somebody was in my dream.':'quick, before it goes.'));sketch();
 if(say&&!matchMedia('(any-pointer:coarse)').matches)msg.focus({preventScroll:true});else $(say?'h1':'#ask').focus({preventScroll:true});window.scrollTo(0,0);
}
function fresh(k,n){const used=made.pics.map(q=>q[k]);let i=any(n,made.now[k]);for(let j=0;j<9&&used.includes(i);j++)i=any(n,made.now[k]);return i;}
function choose(i){const k={where:0,what:1,who:2}[at];made.now[k]=i;ask({where:'what',what:'who',who:'say'}[at]);}
$('#forget').onclick=()=>choose(any({where:6,what:8,who:8}[at]));
$('#nobody').onclick=()=>choose(8);
$('#somebody').onclick=()=>{quietly=true;ask('say');};
$('#back').onclick=()=>{
 if(quietly&&at==='say'&&path.length<3){quietly=false;path=[];return ask('where');}
 const order={say:made.pics.length&&!path.includes('where')?(made.end?'':'then'):'who',who:'what',what:'where',where:made.pics.length?'then':'',then:''}[at];
 if(!order){openGift(backTo);return topOfPage();}
 if(order==='then'){made.now=[...made.pics[made.pics.length-1].slice(0,3),''];path=[];}ask(order,true);
};
let sketching=0;
function sketch(){
 // it forms as they go, through whatever mist is left
 const c=C.getContext('2d'),[p,d,w]=made.now,id=++sketching;C.style.touchAction='';C.setAttribute('aria-label',L('mist on the glass.'));
 const paint=()=>{if(id!==sketching||mode!=='make')return;size(quietly);c.setTransform(2,0,0,2,0,0);
  if(quietly)room(c,'garden');else if(made.end)morning(c,{w:made.now[2],id:made.id},0);else if(p<0)room(c,'dawn');else scene(c,{p,d:max(0,d),w:w<0?8:w,s:0},1.4,d<0?{...art,[D[0]]:null}:art);
  const u=quietly||made.end||w>=0&&d>=0&&p>=0?.2:p<0?.62:d<0?.44:.32;if(!quietly){glass.creep(u);glass.haze(C);glass.over(c);}};
 paint();const need=quietly?['garden']:made.end?['morning',V[made.now[2]>7?made.id%8:made.now[2]]]:[p<0?'dawn':W[p],d<0?0:D[d],w<0||w>7?0:V[w]].filter(Boolean);need.forEach(n=>fetchArt(n).then(paint));
}
msg.oninput=()=>{if(!msg.value||G.letters(clean(msg.value)).length<=(quietly?90:60))label($('#hint'),'');A.hidden=!help(clean(msg.value));};
form.onsubmit=e=>{
 e.preventDefault();if(job||at!=='say')return;
 try{
  const s=clean(msg.value),n=quietly?90:60;if(msg.value.length>n*20||G.letters(s).length>n||!valid(s))fail(quietly?'up to 90 letters, please.':'up to 60 letters, please.');
  if(quietly&&!s)fail('a few words, please.');
  const now4=[...made.now.slice(0,3),s].map((q,i)=>i<3&&q<0?any(i?8:6):q);made.now=now4;
  const v=quietly?[1,made.id,1,[],0,s]:made.end?[1,made.id,0,made.pics,1,s]:[1,made.id,0,[...made.pics,now4],0,''],soft=!quietly&&!made.end&&!made.pics.length&&!forced&&tender(s);
  document.activeElement?.blur();openGift(check(soft?[1,made.id,1,[],0,s]:v),true);
  if(soft){const b=el('button');b.type='button';b.textContent=L('use the one i made');b.onclick=()=>{forced=true;label($('#notice'),'');openGift(check(v),true);};label($('#notice'),L('a quieter picture, for that.')+' ');$('#notice').append(b);}
  topOfPage();
 }catch(e){if(!lex.has(e.message))throw e;label($('#hint'),L(e.message));$('#hint').scrollIntoView({block:'nearest'});}
};
$('#make').onclick=()=>maker();
$('#edit').onclick=()=>{if(made)maker('new',true);else maker();};

// ------------------------------------------------------------------ sending it, or taking it as a video
let info=$('#status'),box=$('#link'),watch;
function freshShare(){
 watch?.disconnect();const a=info.cloneNode(false),b=box.cloneNode(false);info.replaceWith(a);box.replaceWith(b);info=a;box=b;box.hidden=true;box.value='';box.setAttribute('aria-label',L('copy link'));
 if(es){watch=new MutationObserver(()=>{translate(info);translate(box);});watch.observe(info,{childList:true,subtree:true});watch.observe(box,{attributes:true,attributeFilter:['aria-label']});}
}
function clearShare(){freshShare();file=prepared=null;label(F,L('as a video'));}
$('#send').onclick=()=>{if(job||!preview||away)return;freshShare();G.send(address(x.v),{info,box});};
const shape={width:864,height:1080,fps:30,bitrate:4600000},lengthOf=x=>x.quiet?8:x.end&&x.at>=x.pics.length?11:14;
const strokes=[[4.4,5.05,34,214,372,196],[5.2,5.85,366,300,40,322],[5.95,6.55,30,120,372,104],[6.6,7.15,360,408,50,416]];
let reel=null;
function caption(c,x,a){
 const told=tell(x,x.at),said=line(x,x.at);if(!a||(!told&&!said))return;
 const fitted=(s,z,w,most)=>{const l=G.fold(s,w,most);return [l,min(z,z*w/max(...l.map(q=>G.letters(q).length)))];};
 const [t,tz]=told?fitted(told,16.6,43,3):[[],0],[q,qz]=said?fitted('“'+said+'”',18,38,3):[[],0],h=t.length*tz*1.24+q.length*qz*1.24+(t.length&&q.length?5:0);
 c.save();c.globalAlpha=a;const g=c.createLinearGradient(0,488-h-46,0,500);g.addColorStop(0,'#10141a00');g.addColorStop(.42,'#10141a9e');g.addColorStop(1,'#10141ad0');c.fillStyle=g;c.fillRect(0,488-h-46,400,h+60);
 c.fillStyle='#fdf6e6';c.textAlign='center';c.textBaseline='middle';c.shadowColor='#0008';c.shadowBlur=6;let y=489-h;
 for(const [l,z,f] of [[t,tz,'400 {}px Jost,system-ui,sans-serif'],[q,qz,upright(said)?'400 {}px Jost,system-ui,sans-serif':'italic 400 {}px Georgia,serif']]){c.font=f.replace('{}',z);c.direction=G.way(l.join(' '));for(const s of l){c.fillText(s,200,y+z*.62,380);y+=z*1.24;}if(l===t&&q.length)y+=5;}
 c.restore();
}
function render(c,x,t,pics=art){
 c.save();c.setTransform(c.canvas.width/400,0,0,c.canvas.height/500,0,0);const px=c.canvas.width/400;
 if(x.quiet){
  c.fillStyle='#26302b';c.fillRect(0,0,400,500);c.save();c.translate(0,34);room(c,'garden',pics);c.restore();
  const l=G.fold(x.words,26,4),z=min(25,366/max(...l.map(q=>G.letters(q).length))*1.95,118/l.length/1.24);c.fillStyle='#f6eedd';c.textAlign='center';c.textBaseline='middle';c.font=upright(x.words)?`400 ${z}px Jost,system-ui,sans-serif`:`italic 400 ${z}px Georgia,serif`;c.direction=G.way(x.words);
  l.forEach((s,i)=>c.fillText(s,200,420+(i-(l.length-1)/2)*z*1.26,376));c.restore();return;
 }
 const woke=x.end&&x.at>=x.pics.length,P=reel??=pane(),lines=script(title(x)),v={...state(x,0),film:1};
 if(t<2.4)room(c,'dawn',pics);else if(woke)morning(c,{w:x.pics[x.pics.length-1][2],id:x.id},t,pics,px);else scene(c,v,t,pics,px);
 const gone=woke?99:12;
 if(t<2.4)P.rise(K((t-.15)/2.2));
 else if(t<gone){
  P.fill(1);P.write(lines,K((t-2.4)/1.65));for(const [X,Y,f,n] of running(lines))P.drip(X,Y,4.1+n*.45,f,n);P.run(t);
  if(woke){const u=step(4.9,6.7,t);if(u)P.lift(u);}
  else{for(const [a,b,X,Y,U,Q] of strokes){const q=K((t-a)/(b-a));if(q)for(let i=0;i<8;i++){const s=i/8*q,e=min(q,(i+1)/8*q);P.wipe(mix(X,U,E(s)),mix(Y,Q,s)+9*sin(s*5),mix(X,U,E(e)),mix(Y,Q,e)+9*sin(e*5),52,false);}}const u=step(6.9,7.7,t);if(u)P.lift(u);}
 }else P.creep(K((t-gone)/1.75));
 if(t<7.7||t>gone){P.haze(c.canvas);P.over(c);}
 caption(c,x,woke?step(6.3,7.1,t):step(7.2,7.9,t)*(1-step(12.2,13,t)));
 c.restore();
}
function track(buffer,x){
 const rate=buffer.sampleRate,a=buffer.getChannelData(0),n=a.length,woke=x.end&&x.at>=x.pics.length,p=x.quiet?0:state(x,0).p??0,A=voice('room',rate,8),B=voice('place',rate,8,p),T=voice('thumb',rate,2);
 for(let i=0;i<n;i++){
  const t=i/rate,j=i%A.length,clear=woke?step(5.2,6.7,t):step(4.6,7.4,t)*(1-step(12,13.4,t));let rub=0;
  if(!woke)for(const [s,e] of strokes)rub=max(rub,step(s,s+.08,t)*(1-step(e-.1,e+.03,t)));
  const w=t>2.4&&t<4.05?.3*abs(sin(t*9)):0;
  a[i]=Math.tanh(1.35*(A[j]*mix(1.9,woke?.8:.6,clear)+B[j]*(woke?.12*clear:mix(.1,1.15,clear))+T[i%T.length]*max(rub,w)*.9))*min(1,t*3,(n/rate-t)*1.6);
 }
 return buffer;
}
let filming=art;
const movie=(g,t,data)=>render(g,data,t,filming);
const plan=import('/weightless/movie.js').then(async m=>{const can=await m.canFilm({...shape,sound:{sampleRate:48000,numberOfChannels:1}});return can.ok?{encode:m.film,how:can.how}:null;}).catch(()=>null);
const bounded=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
async function fixedWebm(x,sound,seconds,signal,progress){
 const bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s);
 function uint(n,w=1){while(n>=256**w)w++;return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256);}
 function tag(n,...data){const b=new Blob(data.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q));return new Blob([uint(n),uint(b.size+0x10000000,4),b]);}
 function real(n){const v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer;}
 const v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4600000},a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000};
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0;
 const canvas=sheetOf(864,1080),g=canvas.getContext('2d',{alpha:false}),frames=[];let err,video,audio,head,first,count=0;
 const check=()=>{if(err||signal.aborted)throw 0;};
 function encoder(C,config,i){
  const q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description;}else count++;
   const t=round((chunk.timestamp-(i===2?first:0))/1000);if(t>=seconds*1000)return;
   const data=new Uint8Array(chunk.byteLength);chunk.copyTo(data);frames.push([t,i,chunk.type==='key',data]);
  }});q.configure(config);return q;
 }
 try{
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1);const pcm=sound.getChannelData(0);
  for(let j=0;j<pcm.length;j+=960){const q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)});try{audio.encode(q);}finally{q.close();}}
  await audio.flush();check();
  for(let i=0;i<seconds*30;i++){
   const limit=now()+6;while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8));}
   if(i%5===0)await new Promise(r=>setTimeout(r,0));check();movie(g,i/30,x);
   const frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30),duration:round(1e6/30)});try{video.encode(frame,{keyFrame:i%60===0});}finally{frame.close();}progress(i/(seconds*30));
  }
  await video.flush();check();if(count!==seconds*30||first===undefined)throw 0;
  const ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2)),info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast')),
  picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,864),tag(0xba,1080)));
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0);const view=ArrayBuffer.isView(head)?new DataView(head.buffer,head.byteOffset,head.byteLength):new DataView(head),delay=round(view.getUint16(10,true)*1e9/48000),
  track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)));
  // pieces of five seconds, so no moment is further than a small number can say from the start of its own
  const parts=[];for(const f of frames.sort((p,q)=>p[0]-q[0]||q[1]-p[1])){const b=floor(f[0]/5000);(parts[b]??=[]).push(tag(0xa3,bytes(128+f[1],(f[0]-b*5000)>>8,(f[0]-b*5000)&255,f[2]?128:0),f[3]));}
  progress(1);return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),...parts.map((q,i)=>tag(0x1f43b675,tag(0xe7,i*5000),...q)))],{type:'video/webm'});
 }finally{for(const q of [audio,video])if(q&&q.state!=='closed')q.close();canvas.width=canvas.height=0;}
}
function live(x,a,b,seconds,mime,signal,progress){
 return new Promise((resolve,reject)=>{
  const v=sheetOf(shape.width,shape.height),g=v.getContext('2d',{alpha:false}),bus=a.createMediaStreamDestination(),s=a.createBufferSource();s.buffer=b;s.connect(bus);movie(g,0,x);
  const stream=v.captureStream(30),chunks=[];let r,done=false,full=false,id;const timer=setTimeout(()=>finish(false),(seconds+8)*1000),cancel=()=>finish(false);
  function finish(ok){if(done)return;done=true;clearTimeout(timer);cancelAnimationFrame(id);signal.removeEventListener('abort',cancel);try{if(r&&r.state!=='inactive')r.stop();}catch{}stream.getTracks().forEach(q=>q.stop());v.width=v.height=1;if(ok&&chunks.length)resolve(new Blob(chunks,{type:(chunks[0].type||r.mimeType||mime).split(';')[0]}));else reject();}
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0]);signal.addEventListener('abort',cancel,{once:true});if(signal.aborted)return cancel();
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:shape.bitrate});r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};r.onerror=cancel;r.onstop=()=>finish(full);r.start();const zero=a.currentTime+.08;s.start(zero);
   (function frame(){if(done)return;try{if(a.state!=='running')return cancel();const t=max(0,a.currentTime-zero);if(t>=seconds){full=true;r.stop();return;}movie(g,t,x);progress(t/seconds);id=requestAnimationFrame(frame);}catch{cancel();}})();
  }catch{cancel();}
 });
}
async function save(f){
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}catch(e){if(e.name==='AbortError')return;}
 if(file!==f)return;const a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);info.textContent=L('nothing saved? open the link in a browser.');
}
F.onclick=async()=>{
 if(job)return job.abort();if(!preview||away||mode!=='gift')return;if(file)return save(file);
 dispose();stop();hush();freshShare();
 const token=job=new AbortController(),signal=token.signal,controls=Array.from(document.querySelectorAll('button:not(#film),input,textarea')).filter(e=>!e.disabled),seconds=lengthOf(x),error='the video couldn’t finish. the link works.';
 controls.forEach(e=>e.disabled=true);let rec,timer,prior=-1;
 function done(){if(job!==token)return;clearTimeout(timer);G.close(rec);job=null;reel=null;controls.forEach(e=>e.disabled=false);label(F,L(file?'send or save':prepared?'tap to record':'as a video'));stamp='';ui();refresh();}
 signal.addEventListener('abort',done,{once:true});
 function progress(n){if(job!==token||n===prior)return;prior=n;clearTimeout(timer);timer=setTimeout(()=>{if(job===token){token.abort();info.textContent=L(error);}},40000);label(F,L('cancel · {n}%',{n:round(K(n)*100)}));}
 progress(0);
 try{
  let prep=prepared;prepared=null;
  if(!prep){
   const [method]=await Promise.all([bounded(plan,5500),fonts,...names(x).map(fetchArt)]);if(signal.aborted)return;
   const mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s)),codecs=!!(window.VideoEncoder&&window.AudioEncoder&&window.AudioData);
   if(!method&&!codecs&&!mime){label(info,L('this browser can send the link. for video, try another browser.'));return;}
   const sound=new AudioBuffer({sampleRate:48000,numberOfChannels:1,length:48000*seconds});if(!x.quiet)track(sound,x);
   prep={data:{...x},pics:{...art},method,sound,mime,codecs};if(method?method.how!=='fast':!codecs&&mime){prepared=prep;return;}
  }
  const {data,method,sound,mime,codecs,pics}=prep;filming=pics;let blob;reel=null;
  if(!method&&mime)try{rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{});}catch{}
  if(method)try{blob=(await method.encode({...shape,seconds,sound,signal,onProgress:progress,draw:(c,t)=>movie(c,t,data)})).blob;}catch{if(signal.aborted)return;}
  if(!blob?.size&&codecs&&!signal.aborted)try{blob=await fixedWebm(data,sound,seconds,signal,progress);}catch{if(signal.aborted)return;}
  if(!blob?.size&&rec?.state==='running'&&mime&&!signal.aborted)blob=await live(data,rec,sound,seconds,mime,signal,progress);
  if(!blob?.size)throw Error();
  if(job===token)file=new File([blob],L(blob.type.startsWith('video/webm')?'in-my-dream.webm':'in-my-dream.mp4'),{type:blob.type});
 }catch{if(!signal.aborted)label(info,L(error));}
 finally{done();}
};
function load(){
 href=location.href;job?.abort();on=failed=false;hush();$('#bigger[open]')?.close();label($('#notice'),'');msg.value='';backTo=made=null;
 if(location.hash==='#somebody'){openGift(demo);maker();quietly=true;ask('say');return;}
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){try{openGift(check(G.read()));return;}catch{label($('#notice'),L(broken));}}
 openGift(demo);
}
function navigate(){if(href!==location.href)load();}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate);
G.nap(()=>{away=true;dispose();stop();hush();job?.abort();},()=>{away=false;navigate();refresh();});
const fonts=bounded(Promise.all([400,500,600].map(w=>document.fonts?.load(w+' 20px Jost'))).catch(()=>{}),6000);
addEventListener('online',()=>names(x).forEach(fetchArt));
load();
window.dream={seconds:14,ready:Promise.all([fonts,...names(demo).map(fetchArt)]),draw:async(c,t=0)=>{await window.dream.ready;render(c,demo,t);},scene,morning,render,check,pane,script,running,art,fetchArt,room,dress,floorOf,veil,you,them};
})();
