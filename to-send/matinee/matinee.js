/* A matinee. A small cinema with one name on the ticket, for pointcast.xyz/matinee/ */
(()=>{
'use strict';
const G=GIFT,$=s=>document.querySelector(s),el=(k,c)=>{const e=document.createElement(k);if(c)e.className=c;return e;},
 v=$('video'),room=$('#room'),screen=$('#screen'),house=$('#house'),form=$('#maker'),who=$('#who'),line=$('#line'),from=$('#from'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/');
const sheet=`a matinee.|una matiné.
pointcast|pointcast
sound on|con sonido
sound off|sin sonido
leave quietly|salir sin hacer ruido
make one|crear una
admit one|entrada para uno
and whoever’s next to them|y para quien esté al lado
keep this half|guarda esta mitad
you|ti
you.|tú.
a little cinema with one name on the ticket. pick a program, and the films play in a row, with a bear, an owl and a rabbit in the seats.|un cine chiquito con un solo nombre en la entrada. elige un programa y los cortos pasan uno tras otro, con un oso, un búho y una coneja en las butacas.
{name}, there’s a seat for you.|{name}, hay una butaca para ti.
there’s a seat for you.|hay una butaca para ti.
tear the ticket|cortar la entrada
there’s sound.|tiene sonido.
the sound’s off.|está sin sonido.
this way.|por aquí.
next one|el que sigue
once more|otra vez
one for them|mandar una de vuelta
back to the program|volver al programa
send it|enviar
see it first|verla antes
who’s it for?|¿para quién es?
a name|un nombre
what’s showing?|¿qué pasan hoy?
the program|el programa
or pick your own, up to five|o elige tú, hasta cinco
something to say when the lights come up · if you like|algo que decir cuando se enciendan las luces · si quieres
from|de
anyone with the link can read it.|quien tenga el enlace puede leerlo.
or send just one of the films, as a video|o manda uno solo de los cortos, en video
there’s help here.|aquí hay ayuda.
a whole day|un día entero
it’s their birthday|es su cumpleaños
a day in bed|un día en cama
it’s been a long week|la semana fue larga
somebody far away|alguien que está lejos
it went well|salió bien
a big day tomorrow|mañana es el gran día
a new place|casa nueva
the first days of january|los primeros días de enero
just sitting together|solo estar juntos
take out: {name}|quitar: {name}
put in: {name}|poner: {name}
that’s five. take one out to put another in.|ya son cinco. quita uno para poner otro.
nothing’s showing yet. pick one film, at least.|todavía no hay función. elige al menos un corto.
up to {n} letters, please.|hasta {n} letras, por favor.
the rabbit’s ears are in the way. tap them.|las orejas de la coneja tapan todo. tócalas.
the film’s on its way.|ya viene el corto.
that one didn’t come. here’s the next.|ese no llegó. aquí va el siguiente.
none of them came. maybe the signal’s weak here.|no llegó ninguno. quizá aquí hay poca señal.
paused. tap to go on.|en pausa. toca para seguir.
tap the screen for the sound.|toca la pantalla para oírlo.
{who}, with love|con cariño, {who}
the lights are coming up.|se encienden las luces.
copy link|copiar
copy the link|copiar enlace
show the link|ver enlace
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
link copied |enlace copiado 
in large letters|en letra grande
close|cerrar
part of this link is missing. here’s a program anyway.|falta un pedacito del enlace. aquí va un programa.`;
const lex=new Map(sheet.split('\n').map(s=>s.split('|'))),L=(k,o={})=>(es?lex.get(k)??k:k).replace(/\{(\w+)\}/g,(_,i)=>o[i]);
if(es)document.documentElement.lang='es';
function translate(root){
 if(!es)return;
 for(const e of [root,...root.querySelectorAll('*')]){
  for(const n of e.childNodes)if(n.nodeType===3&&lex.has(n.data)&&n.data!==L(n.data))n.data=L(n.data);
  for(const k of ['aria-label','placeholder']){const a=e.getAttribute(k);if(lex.has(a)&&a!==L(a))e.setAttribute(k,L(a));}
 }
}
translate(document.body);
if(es)new MutationObserver(l=>{for(const m of l)for(const n of m.type==='childList'?m.addedNodes:[m.target])n.nodeType===1?translate(n):n.nodeType===3&&lex.has(n.data)&&n.data!==L(n.data)&&(n.data=L(n.data));}).observe($('#status'),{childList:true,subtree:true,characterData:true});
const put=(e,s)=>{if(e.textContent!==s)e.textContent=s;},show=(e,yes)=>{e.hidden=!yes;},cut=(s,n)=>G.letters(s.trim().replace(/\s+/g,' ')).slice(0,n).join('');

/* Ready-made programs. Everything in them is on the wall at /films/, and a film that's been taken down is left out. */
const jan=(d=>d.getMonth()===0&&d.getDate()<9||d.getMonth()===11&&d.getDate()>26)(new Date());
const programs=[...(jan?[['the first days of january',['happy-new-year','remember-this','tell-me-everything','coffee']]]:[]),
 ['a whole day',['good-morning','good-day','on-my-way','dinner','good-night']],
 ['it’s their birthday',['good-morning','birthday','you-pick','i-love-you']],
 ['a day in bed',['get-well','here','take-a-break','good-night']],
 ['it’s been a long week',['friday','take-a-break','walk','you-pick']],
 ['somebody far away',['miss-you','thinking-of-you','remember-this','are-you-up']],
 ['it went well',['congratulations','proud-of-you','tell-me-everything']],
 ['a big day tomorrow',['good-luck','got-this','good-night','how-was-it']],
 ['a new place',['safe-travels','new-home','dinner','welcome-home']],
 ['just sitting together',['here','thinking-of-you','no-need-to-answer']]];
const most=5,hush=new Set(['so-sorry','no-need-to-answer','here']); // for these nobody rustles, nobody claps, and nobody's ears are in the way

/* Somebody may write that they, or somebody else, isn't safe, or that somebody has died or is ill. The same ears as at /hug/. */
function warning(s){
 const t=s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'");
 const danger=/\b(?:suicid\w*|not safe|in immediate danger|being hurt|(?:can't|cannot) go on|afraid of (?:him|her|them)|going to end (?:it all|my life)|unsafe|in danger|(?:don't|do not) (?:feel safe|want to (?:live|be here|wake up|be alive))|(?:kill|hurt|harm) myself|(?:want|wish) to die|end my life|(?:hurting|hitting|threatening) me|(?:hits|hurts|threatens) me|scared to go home|being abused|overdos\w*|no estoy a salvo|no puedo mas|quiero desaparecer|se quiere matar|me esta maltratando|no me siento (?:a salvo|segur[oa])|en peligro|quiero morir\w*|me quiero morir|matarme|no quiero (?:vivir|seguir|estar aqui)|me (?:pega|golpea|amenaza|hace dano)|quitarme la vida)\b/u.test(t);
 const heavy=/\b(?:died|dying|death|bereave\w*|condolence\w*|(?:your|our|this|the) loss|after losing|buried|burial|memorial service|celebration of life|sorry (?:about|to hear about) (?:your|our) (?:dad|mom|mum|mother|father|sister|brother)|funeral|griev\w*|grief|mourning|passed (?:away|on)|lost (?:my|your|our) (?:mum|mom|dad|mother|father|sister|brother|baby|dog|cat|wife|husband|partner)|(?:just|recently) lost (?:him|her|them)|hospice|cancer|chemo\w*|diagnos\w*|stroke|heart attack|palliative|intensive care|terminally|leukemia|leukaemia|alzheimer\w*|dementia|miscarri\w*|fallec\w*|murio|murieron|morir|muerte|duelo|pesame|perdida|te acompano en el sentimiento|siento (?:mucho )?lo de tu|entierro|velorio|tanatorio|luto|ingresad[oa]|quimio\w*|infarto|se nos fue|perdimos a|perdi (?:a|al)|ya no esta con nosotros)\b/u.test(t);
 return {danger,quiet:danger||heavy};
}

/* What's on the wall: [id, the words, what happens, las palabras, qué pasa, whether it's a tall one], and all their pictures on one sheet, eight across */
let films=new Map();
const wall=fetch('/films/list.json').then(r=>r.ok?r.json():[]).catch(()=>[]).then(a=>{films=new Map(a.map((f,at)=>[f[0],{id:f[0],words:f[es?3:1],does:f[es?4:2],tall:f[5],at}]));return films;});
function thumb(id){
 const f=films.get(id),i=el('i','thumb'),rows=Math.ceil(films.size/8);if(!f)return i;
 i.style.cssText=`background-image:url(/films/sheet-${es?'es':'en'}.webp);background-size:800% ${rows*100}%;background-position:${f.at%8/7*100}% ${rows>1?Math.floor(f.at/8)/(rows-1)*100:0}%`;return i;
}

/* Each film comes whole, because an iPhone won't play one in pieces from its address; while one's playing the next is on its way. */
const reels=new Map();
function reel(id){
 if(!reels.has(id)){const p=fetch(`/films/${id}-${es?'es':'en'}.mp4`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>URL.createObjectURL(new Blob([b],{type:'video/mp4'})));p.catch(()=>reels.delete(id));reels.set(id,p);}
 return reels.get(id);
}

/* Four small sounds, and only after somebody has torn their ticket */
let loud=true,ac=null;const noise=new Map();
function wake(){
 if(!loud||ac)return;try{const a=ac=new(window.AudioContext||window.webkitAudioContext)();a.resume().catch(()=>{});
 for(const n of ['tear','curtain','clap','rustle'])fetch(`/matinee/${n}.m4a`).then(r=>r.arrayBuffer()).then(b=>new Promise((y,x)=>a.decodeAudioData(b,y,x))).then(b=>noise.set(n,b)).catch(()=>{});}catch{ac=null;}
}
function sound(n,g=.7){if(!loud||!ac||!noise.has(n)||ac.state==='closed')return;try{const s=ac.createBufferSource(),k=ac.createGain();s.buffer=noise.get(n);k.gain.value=g;s.connect(k).connect(ac.destination);s.start();}catch{/* it's a small sound */}}
function heard(){const b=$('#sound');b.setAttribute('aria-pressed',loud);put(b,L(loud?'sound on':'sound off'));put($('#heard'),L(loud?'there’s sound.':'the sound’s off.'));v.muted=!loud;}
$('#sound').onclick=()=>{loud=!loud;heard();if(loud&&mode==='show')wake();};

/* Who's in the seats: name, left, top, width, row; in the painting's own 1080 by 1920. The owl's other two faces are fetched before anybody needs them. */
const seated=[['hedgehog',150,1556,176,0],['cat',418,1512,176,0],['mouse',600,1506,176,0],['fox',812,1504,184,0],['bear',26,1640,372,1],['rabbit',310,1572,252,1],['owl',560,1616,246,1],['dog',780,1600,246,1]],crowd={};
for(const [n,x,y,w,r] of seated){const i=el('img');i.alt='';i.draggable=false;i.src=`/matinee/${n}.webp`;i.dataset.who=n;i.style.cssText=`left:calc(${x}*var(--u));top:calc(${y}*var(--u));width:calc(${w}*var(--u));z-index:${r}`;crowd[n]=i;$('#seats').append(i);}
for(const f of ['-half','-front']){const i=new Image();i.src=`/matinee/owl${f}.webp`;}
const act=(n,frames,o)=>calm.matches?null:crowd[n].animate(frames,{easing:'ease-in-out',...o}),up=(n,by,ms=420,times=1)=>act(n,[{transform:'none'},{transform:`translateY(${-by}%)`},{transform:'none'}],{duration:ms,iterations:times});
let owling=false,crunch=0,shh=0,quiet=false;
function owl(hold=1500){ // all the way round
 if(owling||quiet)return;owling=true;const o=crowd.owl,face=f=>{o.src=`/matinee/owl${f}.webp`;};
 face('-half');setTimeout(()=>face('-front'),170);setTimeout(()=>face('-half'),170+hold);setTimeout(()=>{face('');owling=false;},340+hold);
}
function popcorn(){
 if(calm.matches)return;const b=crowd.bear.getBoundingClientRect(),h=house.getBoundingClientRect();
 for(let i=0;i<5;i++){const p=el('b','corn'),x=(Math.random()-.35)*b.width*.9,y=b.height*(.5+Math.random()*.5);p.style.left=b.left-h.left+b.width*.62+'px';p.style.top=b.top-h.top+b.height*.42+'px';house.append(p);
  p.animate([{transform:'none',opacity:1},{transform:`translate(${x*.6}px,${-y}px) rotate(200deg)`,opacity:1,offset:.45},{transform:`translate(${x}px,${b.height*.5}px) rotate(420deg)`,opacity:0}],{duration:900+Math.random()*350,easing:'cubic-bezier(.3,.2,.6,1)'}).finished.finally(()=>p.remove());}
}
const usher=$('#usher');
function hushed(){ // the mouse with the flashlight has been very patient
 if(performance.now()-shh<9000)return;shh=performance.now();usher.querySelector('img').src='/matinee/usher-shh.webp';usher.className='aside';show(usher,true);setTimeout(()=>{if(usher.className==='aside')show(usher,false);},2300);
}
$('#seats').addEventListener('pointerdown',e=>{
 const n=e.target.dataset?.who;if(!n||quiet)return;
 if(n==='rabbit'){if(crowd.rabbit.classList.contains('tall'))ears(false);else up('rabbit',9);}
 else if(n==='bear'){sound('rustle',.55);up('bear',2,220,2);popcorn();if(mode==='show'&&++crunch%3===0)hushed();}
 else if(n==='owl')owl();else up(n,n==='mouse'?12:7,360,n==='dog'?2:1);
});
function ears(yes){crowd.rabbit.classList.toggle('tall',yes&&!calm.matches);if(!yes&&$('#now').dataset.ears){delete $('#now').dataset.ears;put($('#now'),'');}}

/* The light in the room comes off the film */
const dab=el('canvas'),dc=dab.getContext('2d',{willReadFrequently:true});dab.width=dab.height=6;let lamp=0;
function light(){
 if(!v.paused&&v.readyState>1)try{dc.drawImage(v,0,0,6,6);const p=dc.getImageData(0,0,6,6).data;let r=0,g=0,b=0;for(let i=0;i<p.length;i+=4){r+=p[i];g+=p[i+1];b+=p[i+2];}const n=p.length/4,k=(r+g+b)/3/n/255;house.style.setProperty('--glow',`rgb(${r/n|0} ${g/n|0} ${b/n|0})`);house.style.setProperty('--lit',(.62+.5*k).toFixed(2));}catch{/* it stays the color it was */}
}

/* The show. Anything that starts after somebody has left, or gone back to the beginning, belongs to an older turn and stops. */
let mode='front',data=null,turn=0,trying=false,over=null;
const nap=(ms,mine)=>new Promise((y,x)=>setTimeout(()=>mine===turn?y():x(gone),ms)),gone=Symbol('gone');
const say=(s,aloud)=>{$('#now').className=aloud?'said':'';put($('#now'),s);};
function clear(){
 turn++;over=null;v.pause();v.removeAttribute('src');v.load();clearInterval(lamp);screen.className='';room.className='';usher.className='';show(usher,false);ears(false);say('');put($('#card'),'');show($('#next'),false);show($('#after'),false);
 house.style.removeProperty('--glow');house.style.removeProperty('--lit');
}
function stage(m){mode=m;document.body.className=m+(quiet?' quiet':'');show($('#leave'),m==='show');show($('#make'),m==='ticket'||m==='end');show(form,m==='front');show($('#ticket'),m==='ticket');show($('#door'),m==='ticket');show($('h1'),m==='front'||m==='ticket');show($('#lead'),m==='front');scrollTo(0,0);}
function ticket(d,preview){ // the lights are on, the curtain's closed, and there's a ticket with their name
 clear();data=d;trying=preview;quiet=d[2].some(i=>hush.has(i))||warning(d[3]).quiet;stage('ticket');
 put($('#big strong'),d[1]||L('you.'));put($('h1'),d[1]?L('{name}, there’s a seat for you.',{name:d[1]}):L('there’s a seat for you.'));$('#ticket').className='';heard();
 show($('#awake'),warning(d[3]).danger);reel(d[2][0]).catch(()=>{});
}
async function begin(){
 if(mode!=='ticket')return;const mine=++turn;
 v.muted=!loud;v.load();wake(); // inside the tap, so the sound is allowed when the first film gets here
 try{
  $('#ticket').className='torn';setTimeout(()=>sound('tear',.8),60);await nap(calm.matches?350:950,mine);
  stage('show');say(L('this way.'),true);usher.querySelector('img').src='/matinee/usher.webp';usher.className='';show(usher,true);requestAnimationFrame(()=>usher.classList.add('in'));await nap(1500,mine);
  usher.classList.remove('in');room.classList.add('dark');await nap(700,mine);show(usher,false);say('');
  sound('curtain',.75);room.classList.add('open');await nap(calm.matches?300:1500,mine);show($('#next'),true);lamp=setInterval(light,140);
  let shown=0;const ids=data[2];
  for(let k=0;k<ids.length;k++){if(await play(ids[k],ids[k+1],k,mine))shown++;}
  clearInterval(lamp);show($('#next'),false);if(!shown)say(L('none of them came. maybe the signal’s weak here.'));
  await credits(mine);
 }catch(e){if(e!==gone)throw e;}
}
async function play(id,after,k,mine){
 const f=films.get(id);let url,slow=setTimeout(()=>{if(mine===turn)say(L('the film’s on its way.'));},1100);
 try{url=await reel(id);}catch{clearTimeout(slow);if(mine!==turn)throw gone;if(after)say(L('that one didn’t come. here’s the next.'));await nap(1300,mine);say('');return false;}
 clearTimeout(slow);if(mine!==turn)throw gone;say('');if(after)reel(after).catch(()=>{});
 screen.classList.toggle('short',Boolean(f&&!f.tall));put($('#card'),'');$('#card').setAttribute('aria-label',f?`${f.words} ${f.does}`:'');put($('#told'),f?`${f.words} ${f.does}`:'');
 v.src=url;v.currentTime=.05;
 const ended=new Promise(y=>{over=y;v.onended=()=>setTimeout(y,500);v.onerror=y;});
 try{await v.play();}catch(e){if(mine!==turn)throw gone;if(e.name==='NotAllowedError'){if(loud){loud=false;heard();say(L('tap the screen for the sound.'));}v.muted=true;await v.play().catch(()=>{});}}
 screen.classList.add('on');
 if(!quiet){
  if(k===0&&!calm.matches){setTimeout(()=>{if(mine!==turn)return;ears(true);$('#now').dataset.ears=1;say(L('the rabbit’s ears are in the way. tap them.'));},900);setTimeout(()=>{if(mine===turn)ears(false);},5200);}
  if(k===1)setTimeout(()=>{if(mine===turn)owl(1700);},3000);
  if(k===2)setTimeout(()=>{if(mine===turn){sound('rustle',.35);up('bear',2,220,2);}},1500);
  const friend={walk:['dog',1200,3],'tell-me-everything':['cat',700,1],'we-are-okay':['hedgehog',1500,1],'good-night':['mouse',5200,1]}[id];if(friend)setTimeout(()=>{if(mine===turn)up(friend[0],9,420,friend[2]);},friend[1]);
 }
 await ended;over=null;if(mine!==turn)throw gone;v.onended=v.onerror=null;ears(false);screen.classList.remove('on');await nap(520,mine);return true;
}
async function credits(mine){
 v.pause();v.removeAttribute('src');v.load();screen.className='card';house.style.removeProperty('--glow');house.style.setProperty('--lit',1);
 const c=$('#card'),[,,,text,by]=data;c.removeAttribute('aria-label');put($('#told'),'');
 if(text){const p=el('p');p.textContent=text;p.dir=G.way(text);const n=G.letters(text).length;p.style.setProperty('--n',n<26?1:n<60?.78:n<95?.64:.55);c.append(p);}
 if(by){const p=el('p','by');p.textContent=text?by:L('{who}, with love',{who:by});p.dir=G.way(by);c.append(p);}
 if(!quiet){sound('clap',.7);for(const [n] of seated)act(n,[{transform:'rotate(0)'},{transform:`rotate(${n.length%2?2.4:-2.4}deg) translateY(-1.6%)`},{transform:'rotate(0)'}],{duration:260+n.length*17,iterations:9});}
 if(text||by)await nap(quiet?2600:1900,mine);
 room.classList.remove('dark');stage('end');show($('#after'),true);put($('#back'),L(trying?'back to the program':'one for them'));show($('#back'),!quiet||trying);
}
$('#tear').onclick=begin;$('#ticket').onclick=begin;
$('#again').onclick=()=>{ticket(data,trying);$('#tear').focus({preventScroll:true});};
$('#next').onclick=()=>over?.();
$('#leave').onclick=()=>trying?front():ticket(data,false);
screen.onclick=()=>{
 if(mode==='end'&&data?.[3])return G.bigger([data[3],data[4]].filter(Boolean).join('\n'));
 if(mode!=='show'||!over)return;if(!loud){loud=true;heard();wake();say('');if(!v.paused)return;}
 if(v.paused){say('');v.play().catch(()=>{});}else{v.pause();say(L('paused. tap to go on.'));}
};
addEventListener('keydown',e=>{if(mode!=='show'||e.target.closest?.('button,a,input,textarea'))return;if(e.key===' '||e.key==='Enter'){e.preventDefault();screen.click();}if(e.key==='ArrowRight')over?.();if(e.key==='Escape')$('#leave').click();});
let rolling=false;G.nap(()=>{rolling=mode==='show'&&!v.paused;v.pause();},()=>{if(rolling&&over)v.play().catch(()=>{});});

/* Putting a program together */
let picks=[];
function front(first){ // the lobby
 clear();quiet=false;trying=false;stage('front');put($('h1'),L('a matinee.'));put($('#notice'),first||'');draw();
}
function draw(){
 $('#strip').replaceChildren(...picks.map(id=>{const b=el('button'),f=films.get(id);b.type='button';b.setAttribute('aria-label',L('take out: {name}',{name:f?.words||id}));b.append(thumb(id));b.onclick=()=>{picks=picks.filter(i=>i!==id);put($('#room5'),'');draw();};return b;}));
 for(const b of $('#programs').children)b.setAttribute('aria-pressed',b.dataset.ids===picks.join());
 for(const b of $('#wall').children){const k=picks.indexOf(b.dataset.id);b.setAttribute('aria-pressed',k>=0);b.dataset.n=k<0?'':k+1;b.setAttribute('aria-label',L(k<0?'put in: {name}':'take out: {name}',{name:films.get(b.dataset.id).words}));}
}
wall.then(()=>{
 $('#programs').replaceChildren(...programs.map(([name,ids])=>{ids=ids.filter(i=>films.has(i));const b=el('button');b.type='button';b.dataset.ids=ids.join();const s=el('span');s.textContent=L(name);const t=el('em');t.append(...ids.map(thumb));b.append(s,t);b.onclick=()=>{picks=[...ids];put($('#room5'),'');draw();};return b;}));
 $('#wall').replaceChildren(...[...films.values()].map(f=>{const b=el('button'),s=el('span');b.type='button';b.dataset.id=f.id;s.textContent=f.words;b.append(thumb(f.id),s);b.onclick=()=>{if(picks.includes(f.id))picks=picks.filter(i=>i!==f.id);else if(picks.length>=most)return put($('#room5'),L('that’s five. take one out to put another in.'));else picks.push(f.id);put($('#room5'),'');draw();};return b;}));
 if(!picks.length)picks=programs[0][1].filter(i=>films.has(i));else picks=picks.filter(i=>films.has(i));
 draw();
});
const ID=/^[a-z][a-z-]{1,30}$/;
function validate(a){
 if(!Array.isArray(a)||a[0]!==1||typeof a[1]!=='string'||!Array.isArray(a[2])||typeof a[3]!=='string'||typeof a[4]!=='string')throw 0;
 const ids=[...new Set(a[2].filter(i=>typeof i==='string'&&ID.test(i)))].slice(0,most);if(!ids.length)throw 0;
 return [1,cut(a[1],24),ids,cut(a[3],120),cut(a[4],24)];
}
function made(){
 for(const [e,n] of [[who,24],[line,120],[from,24]])if(G.letters(e.value.trim()).length>n){put($('#room5'),'');put($('#status'),L('up to {n} letters, please.',{n}));e.focus();return null;}
 if(!picks.length){put($('#room5'),L('nothing’s showing yet. pick one film, at least.'));$('#programs').scrollIntoView({block:'center'});return null;}
 return validate([1,who.value,picks,line.value,from.value]);
}
form.onsubmit=e=>{e.preventDefault();put($('#status'),'');const d=made();if(d)G.send(location.origin+'/matinee/you/#'+G.write(d),{info:$('#status'),box:$('#link')});};
$('#see').onclick=()=>{put($('#status'),'');const d=made();if(d){ticket(d,true);$('#tear').focus({preventScroll:true});}};
for(const e of [who,line,from])e.addEventListener('input',()=>{show($('#link'),false);put($('#status'),'');});
who.onkeydown=from.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur();}};
$('#make').onclick=()=>{who.value=from.value=line.value='';picks=[];history.replaceState(null,'',location.pathname.replace(/you\/$/,''));front();picks=programs[0][1].filter(i=>films.has(i));draw();};
$('#back').onclick=()=>{if(trying)return front();const [,n,,,f]=data;who.value=f;from.value=n;line.value='';history.replaceState(null,'',location.pathname.replace(/you\/$/,''));front();who.focus({preventScroll:true});};
function arrive(){
 if(location.hash.length<2)return front();
 let d;try{d=validate(G.read());}catch{return front(L('part of this link is missing. here’s a program anyway.'));}
 wall.then(()=>{if(films.size)d[2]=d[2].filter(i=>films.has(i));if(!d[2].length)return front(L('part of this link is missing. here’s a program anyway.'));ticket(d,false);});
}
addEventListener('hashchange',arrive);heard();arrive();
})();
