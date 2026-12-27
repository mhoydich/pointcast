/* Pop this. A whole sheet of bubble wrap on a phone. Every bubble gives, goes, and stays flat with its own crease, a thumb does a row, two hands twist the lot, and the last one in the corner is always the hard one. If a friend has put a line under it, it comes through as the sheet goes flat. No numbers anywhere: it never counts, never times anybody and never says how many are left, and bad news never has to be popped: pointcast.xyz/pop/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#sheet'),S=$('#sound'),F=$('#film'),I=$('#status'),B=$('#link'),D=$('#maker'),N=$('#note'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=14,now=()=>performance.now()/1000,
 {min,max,cos,sin,exp,round,floor,ceil,abs,sqrt,PI,hypot}=Math,T=2*PI,
 K=x=>max(0,min(1,x)),mix=(a,b,t)=>a+(b-a)*t,step=(a,b,t)=>{let u=K((t-a)/(b-a));return u*u*(3-2*u)},
 random=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
const words=`
home pointcast|pointcast
title pop this.|reviéntalas.
plainTitle a note for you.|una nota para ti.
myTitle your note.|tu nota.
poster pop this.|reviéntalas.
on sound on|con sonido
off sound off|sin audio
retry retry sound|activar sonido
another fresh sheet|otra lámina
write wrap a note|escribir una nota
edit edit my note|editar mi nota
next pop next|otra más
read read the note|leer la nota
hint slide for a row. twist with both thumbs for the lot.|desliza el dedo. gira con los pulgares y saltan todas.
quiet i could do that again.|otra y ya.
keys bubble wrap. pop a bubble|plástico de burbujas. reventar una burbuja
popped pop.|¡pop!
sigh pffff.|fssss.
access press space or enter. read the note at any time.|pulsa la barra espaciadora o intro. puedes leer la nota cuando quieras.
all pop all|reventar todas
hard that corner needs another try.|esa esquina se resiste. vuelve a pulsar.
done the wrap is flat. {thing} {note}|ya no queda aire. {thing} {note}
look in large letters|letra grande
ask what’s in the mail?|¿qué va en el paquete?
label a short note|una nota breve
legend what shall we wrap?|¿qué envolvemos?
m0 a mug|taza
m1 pear|pera
m2 little bell|campanita
m3 boot|bota
m4 nothing at all|nada de nada
a0 underneath, a red mug with a daisy.|debajo, una taza roja con una margarita.
a1 underneath, a pear with one leaf.|debajo, una pera con una hoja.
a2 underneath, a little brass bell.|debajo, una campanita de latón.
a3 underneath, one yellow rain boot.|debajo, una bota amarilla de lluvia.
a4 just the note.|solo la nota.
s0 i saved you the good part.|te guardé lo mejor.
s1 a pear for you. the wrapping’s for your thumbs.|la pera es para ti. el envoltorio, para tus pulgares.
s2 for when you need a little quiet.|por si te hace falta un poco de silencio.
s3 i’ll send the other one separately.|la otra va en otro paquete.
s4 nothing. packed with care.|nada. envuelto con mucho cuidado.
plain show the note without popping|leer la nota sin reventar burbujas
auto the note will open right away.|la nota se verá al abrir el enlace.
privacy anyone with the link can read your note.|quien tenga el enlace puede leer tu nota.
wrap wrap it up|envolver la nota
close close|salir
invalid write a short note, please.|escribe una nota breve, por favor.
short a little shorter for the link, please.|acorta un poco la nota para que quepa en el enlace.
long a little shorter, please.|acorta un poco la nota, por favor.
ready prepare the note|preparar la nota
say help finding the words|ayuda para decirlo
unsafe if you’re not safe,|si corres peligro,
awake help is here|hay apoyo
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
send send it|enviar
film as a video|en video
save send or save|compartir
tap tap to record|grabar
cancelFilm cancel video|cancelar video
fail no video this time. try the link.|no salió el video. prueba con el enlace.
loading one moment. please try again.|un momento. vuelve a intentar.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
mp4 pop.mp4|burbujas.mp4
webm pop.webm|burbujas.webm
show show the link|ver enlace
copyIt copy the link|copiar enlace
instruction use copy or press and hold|toca copiar o mantén el dedo encima
copied link copied |enlace copiado 
copy copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
`
const dict=new Map(words.slice(1,-1).split('\n').map(s=>{let i=s.indexOf(' ');return [s.slice(0,i),s.slice(i+1).split('|')]})),
 tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,s)=>v[s]),L=(k,v)=>tr(lang,k,v),
 iso=s=>'\u2068'+s+'\u2069',set=(s,t)=>$(s).textContent=t,show=(s,v)=>$(s).hidden=!v,
 seed=()=>floor(Math.random()*2147483648),sample=(l,i=0,id=4291)=>[1,l,i,tr(l,'s'+i),id,0],
 clean=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim()
  .split(/[\n\r\u2028\u2029]+/u).map(t=>t.trim().replace(/\s+/gu,' ')).filter(Boolean).join('\n'),
 validText=s=>typeof s==='string'&&s.length<=2400&&s===clean(s)&&G.letters(s).length<=80&&
 /[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s.replace(/\n/g,'')),
 integer=(v,n)=>Number.isInteger(v)&&v>=0&&v<n,
 valid=x=>Array.isArray(x)&&x.length===6&&x[0]===1&&integer(x[1],2)&&integer(x[2],5)&&validText(x[3])&&integer(x[4],2147483648)&&integer(x[5],2)&&G.write(x).length<=4000
let lang=home
// These checks only choose how the paper opens. The words travel unchanged.
function news(s){
 let t=s.toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}’']/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
 t=t.replace(/\b(?:no (?:estoy|estamos) segur[oa]s? (?:de|si|que)|tengo miedo de que se acabe|(?:phone|battery|laptop|computer|car) (?:died|crashed)|we(?:ve)? lost (?:the (?:game|match|remote)|our keys)|lost my (?:keys|phone|mind|train of thought)|perdi (?:mis llaves|mi celular|el tren|el bus)|perdimos el partido|por accidente|by accident)\b/g,' ')
 t=t.replace(/\b(?:lost (?:my|our) (?:charger|wallet|glasses|earbuds|train|bus)|(?:se (?:me |nos )?murio|murio) (?:el |mi |la )?(?:movil|celular|telefono|bateria|portatil)|perdi (?:mi |el |la )?(?:cargador|movil|telefono|cartera)|(?:im |i am )?dying of (?:hunger|thirst|boredom)|me muero de (?:hambre|sed|ganas|risa))\b/g,' ')
 let danger=/\b(?:unsafe|not safe|isnt safe|dont feel safe|in danger|help me now|scared (?:of him|of her|to go home|at home)|afraid to go home|(?:hits?|beats?|attacked|choked|hurt(?:s|ing)?|hurting|threaten(?:s|ed)?|abusing|beating|hitting|kill(?:ing)?) (?:me|us|myself|you)|(?:end|take) my (?:own )?life|suicid\w*|overdos\w*|self harm|cant go on|not safe here|im being hurt|i feel threatened|afraid of (?:him|her|them)|wont let me leave|being followed|not going to make it|want to die|wanna die|not feeling safe|cant stay safe|dont want to be here any ?more|better off (?:dead|without me)|no reason to (?:live|go on)|hurting myself|cutting myself|(?:ya )?no quiero estar aqui|estarian mejor sin mi|no quiero existir|dont want to (?:live|wake up)|never wake up|domestic violence|being abused|im trapped|emergency|en peligro|no (?:me siento|estoy|estamos|es) (?:a salvo|segur[oa]s?)|me da miedo volver|tengo miedo|(?:me|nos|te) (?:pega(?:n|ron)?|pego|golpea[nr]?|golpeo|amenaz\w*|lastim\w*|maltrat\w*|hace[n]? dano|va[n]? a (?:matar|pegar|hacer dano))|me siento insegur[oa]|me quiero matar|quiero matarme|me voy a matar|me van a hacer dano|me han pegado|me ha pegado|no quiero seguir viviendo|no me dejan salir|quiero morir\w*|no quiero (?:vivir|despertar)|quitarme la vida|hacerme dano|sobredosis|no puedo mas|auxilio|emergencia)\b/u.test(t)
 let bad=/\b(?:bad news|terrible news|sad news|news isnt good|passed away|has passed on|is gone forever|(?:dad|mom|mum|grandma|grandpa) is gone|we broke up|we have to talk|died|dying|death|dead|killed|funeral|burial|in mourning|grief|condolences|sorry for your loss|we lost|weve lost|lost (?:my|our|the baby)|miscarri\w*|stillborn|cancer|tumou?r|diagnos\w*|diagnost\w*|heart attack|lost (?:a loved one|someone)|mom passed|dad passed|passed in (?:his|her|their) sleep|not good news|it is cancer|had a stroke|intensive care|icu|hospital\w*|ambulance|accident|crash(?:ed)?|seriously ill|very sick|hospice|surgery|laid off|got fired|fired me|evict\w*|divorc\w*|breaking up|break up|its over|leaving you|we need to talk|malas? noticias?|no son buenas noticias|esta en el hospital|ha fallecido|perdi a mi|tuvo un accidente|me quede sin trabajo|noticias? tristes?|fallec\w*|murio|murieron|muert[oa]s?|muerte|se nos fue|nos dejo|perdimos|perdi (?:a|mi|el)|duelo|pesame|luto|velorio|entierro|aborto|infarto|derrame|uci|accidente|choque|ambulancia|cirugia|operaron|esta grave|muy enfer\w*|me despidieron|sin trabajo|desahucio|terminamos|te dejo|se acabo lo nuestro|nos separamos|tenemos que hablar)\b/u.test(t.replace(/\b(?:dying (?:to|of laughter)|dead (?:battery|phone)|dead tired|dead of night|me muero de risa|te dejo (?:esto|una|un|aqui|esta|este|algo|las|los|la|el)|terminamos (?:la|el|de))\b/g,' '))
 if(danger||/\b(?:do not feel safe|cannot stay safe|not in a safe place|he wont let me go|(?:someone|he|she) is following me|(?:he|she) (?:hit|struck|raped|choked) me|afraid for my life|no (?:estoy|estamos) fuera de peligro|no (?:me|nos) siento segura en casa|(?:me|nos) (?:estan?|vienen?) (?:siguiendo|pegando|golpeando|amenazando)|(?:me|nos) siguen (?:a casa|por la calle)|no puedo salir de aqui|temo por mi vida|quiero hacerme dano)\b/u.test(t))return 2
 if(bad||/\b(?:(?:nana|gran|granny|grandad|granddad|grandma|grandpa|mum|mom|dad|papa|abuela|abuelo) (?:has |just )?passed(?: this (?:morning|evening|afternoon)| yesterday| last night| today|$)|(?:nana|gran|grandad|granny) is gone|se (?:ha )?muerto|se me fue (?:mi )?(?:abuela|abuelo|papa|mama)|perdimos a|no sobrevivio)\b/u.test(t))return 1
 return 0
}
const direct=x=>!!(x[5]||news(x[3]))
// Drawing units are a hundredth of the space between two bubbles.
let g
function use(c,fn){
 let old=g;g=c;g.save();g.lineCap=g.lineJoin='round'
 try{fn()}finally{g.restore();g=old}
}
function canvas(w,h,fn){
 let a=el('canvas');a.width=w;a.height=h
 if(fn)use(a.getContext('2d'),fn)
 return a
}
function at(x=0,y=0,z=1,a=0,h=z){g.save();g.translate(x,y);g.rotate(a);g.scale(z,h)}
function up(){g.restore()}
function paint(f,s,w=2,p){
 if(f){g.fillStyle=f;p?g.fill(p):g.fill()}
 if(s){g.lineWidth=w;g.strokeStyle=s;p?g.stroke(p):g.stroke()}
}
function R(f,x,y,w,h,r=0,s,n){
 g.beginPath()
 if(r&&g.roundRect)g.roundRect(x,y,w,h,r)
 else g.rect(x,y,w,h)
 paint(f,s,n)
}
function O(f,x,y,w,h=w,a=0,s,n){g.beginPath();g.ellipse(x,y,w,h,a,0,T);paint(f,s,n)}
function P(f,d,s,n){paint(f,s,n,new Path2D('M'+d))}
function line(c,d,n){P(null,d,c,n)}
function tint(q,a){a.forEach((v,i)=>Array.isArray(v)?q.addColorStop(...v):q.addColorStop(i/(a.length-1),v));return q}
function grad(x,y,a,b,...f){return tint(g.createLinearGradient(x,y,a,b),f)}
function rad(x,y,r,...f){return tint(g.createRadialGradient(x,y,0,x,y,r),f)}
const red='#bd351e',pine='#103e3d',milk='#fff9df',ink='#38211c'
// A maple board in raking light. Grain lines share the same growth rings.
let wood,grainPixels,grainRow=0
const grainRandom=random(902)
function grainRows(end){
 let d=grainPixels ||= new ImageData(550,630),r=grainRandom,y=grainRow
  for(;y<end;y+=2){
   let plank=floor((y+111)/288),bias=[5,-3,5,-8,0][plank],streak=0
   for(let x=0;x<1100;x+=2){
    let v=y+.013*x+3*sin(.005*x+.017*y)+1.5*sin(.012*x-.028*y)
    let grain=sin(v*.45+sin(v*.043)*5+2*sin(v*.13))+.47*sin(v*1.19)+.46*sin(v*.14)
    streak=.93*streak+2.2*(r()-.5)
    let h=(r()-.5)*13+grain*3.8+bias+streak-6*max(0,grain-1)
    let i=(y*550+x)*2
    d.data[i]=230+h*.67;d.data[i+1]=181+h;d.data[i+2]=122+h;d.data[i+3]=255
   }
  }
 grainRow=y
}
function table(){
 if(wood)return wood
 if(grainRow<1260)grainRows(1260)
 return wood=canvas(550,630,()=>{
  g.putImageData(grainPixels,0,0);grainPixels=null
  g.scale(2,2)
  // The original generator after its last grain sample.
  let r=random(2942578470)
  for(let y of [177,465,753,1041]){
   R('#6831074d',0,y-1,1100,2);R('#fffacf8f',0,y+1,1100,2)
  }
  R(grad(0,0,1040,1260,'#ffefbcbf','#fff5d979','#ffdb885e','#a344190f'),0,0,1100,1260)
  at(540,580,1,.57)
  for(let x of [-740,362])R(grad(x,0,x+318,0,'#48342000','#4f301732','#3f291400'),x,-1250,318,2500)
  for(let j=0;j<32;j++){
   at(j%2?610+r()*290:-510-r()*330,r()*1430-750,.5+r(),r()*3,1)
   g.scale(2.8,1);O(rad(0,0,120,'#3a311c42','#45381b27','#38230900'),0,0,120);up()
  }
  up()
 })
}
function desk(){
 let a=$('#table')
 if(!wood&&grainRow<1260){
  if(away||pointers.size||active.size||job)return setTimeout(()=>idle(desk),140)
  let until=now()+.003
  do{grainRows(min(1260,grainRow+8))}while(grainRow<1260&&now()<until)
  if(grainRow<1260)return idle(desk)
 }
 let board=table()
 a.width=board.width;a.height=board.height
 a.getContext('2d').drawImage(board,0,0)
}
function petal(x,y,z){
 at(x,y,z)
 for(let j=0;j<9;j++){O(milk,0,-43,12,31,-.08);g.rotate(T/9)}
 O('#ffbb22',0,0,23);O('#ffda66',-6,-6,9);up()
}
function gift(k){
 if(k===4)return
 at(1,6,1,-.1)
 at(24,126,1,.05,.25);O(rad(0,0,224,'#39180093','#57221152','#40160000'),0,0,224);up()
 if(k===0){
  line('#782210','101 -80C285 -124 218 87 114 78',49)
  line('#de4020','102 -85C276 -121 209 77 109 72',34)
  line('#ffae66','127 -93Q202 -115 205 -54',7)
  P(grad(-164,0,116,0,'#a62911','#f15223','#e9411e','#b12611','#781607'),'-168 -105L-147 82C-142 161 84 162 99 85L121 -105Z','#792611',4)
  O('#feefd2',-23,-104,145,47,0,'#8e2712',5)
  O(grad(-20,-144,-20,-65,'#693323','#c68e6e','#ffedcd'),-23,-102,132,36)
  line('#fffbe6','-159 -104C-145 -62 80 -54 109 -100',8)
  line('#ffcc918c','-142 -67L-127 67M-119 -60L-112 -7',9)
  line('#6924129c','-122 108Q-45 140 59 111',6)
  petal(-13,24,1.03)
 }else if(k===1){
  line('#603618','-12 -111Q-26 -175 11 -203',14)
  line('#ad7134','-14 -121Q-26 -182 10 -205',4)
  P(grad(-2,-160,138,-199,'#234124','#548538','#8da33d'),'0 -171Q44 -242 151 -191Q87 -125 0 -171Z','#394926',3)
  line('#c1ba59','-7 -168Q47 -190 119 -190',3)
  let d='-13 -143C-66 -150 -55 -79 -104 -30C-210 95 -91 173 -13 147C69 177 166 110 100 -14C43 -95 53 -149 -13 -143Z'
  P(rad(-69,0,225,'#fff58b','#e9cc30','#a1ad31','#745018'),d,'#97630f',3)
  at();g.clip(new Path2D('M'+d))
  O(rad(80,72,131,'#e66c16cc','#fe620000'),80,72,131)
  let r=random(132)
  for(let i=0;i<530;i++)O(i%5?'#6d3d154e':'#fef48b9d',r()*300-150,r()*320-160,.5+r()*1.6)
  line('#ffface99','-93 15Q-119 51 -106 75M-44 -82L-52 -54',14);up()
 }else if(k===2){
  let brass=grad(-142,0,155,0,'#6c3815','#be6a1c','#ffcc54','#fff5a3','#efad2e','#834118','#4e2c16','#eca036','#fee67a')
  O(null,0,-152,32,38,0,'#804010',23);O(null,-2,-155,32,38,0,'#f6c351',12)
  O('#733812',0,138,34,31);O('#efaa36',-11,130,14)
  P(brass,'-160 98C-75 26 -143 -107 0 -135C135 -104 72 22 160 98Z','#613b1a',4)
  line('#713814','-93 -61Q0 -82 95 -60M-116 51Q0 22 118 55',9)
  line('#ffe88d','-92 -55Q0 -73 94 -54M-114 58Q0 31 114 61',4)
  O(brass,0,98,169,44,0,'#5e3117',4);O('#713214',0,109,153,26)
  line('#ffe989','-144 118Q-9 164 146 117',5)
 }else{
  let d='-32 -160H122L103 119Q90 151 -176 126Q-212 41 -88 27Q-22 9 -32 -160Z'
  P(grad(-121,-11,131,14,'#dc6710','#ffb312','#ffdc3b','#ee9111','#af5011'),d,'#8b481f',5)
  R('#244d4a',-41,-172,173,41,10,ink,4);R('#539080',-36,-168,160,9,5)
  P('#183437','-186 101Q-16 118 112 93L116 138H19L13 126L-12 141H-178Z',ink,4)
  line('#ef552e','-182 107Q-6 124 111 100',9)
  for(let j=0;j<11;j++)R(ink,-175+27*j,136,17,11,3)
  line('#fff6a999','-6 -103L-14 -22M-68 51Q-119 53 -138 72',11)
  petal(40,-57,.55)
 }
 up()
}

// Each pressed membrane has its own radial seams. The same seams buckle into pleats.
function arc(x,y,r,a,b,c,w){
 g.beginPath();g.arc(x,y,r,a,b);paint(null,c,w)
}
function skin(j,flat){
 return canvas(264,264,()=>{
  g.translate(132,132);g.scale(2,2)
  let r=random(854+j*8137),p=new Path2D(),u=r()*6,v=r()*6
  for(let i=0;i<=100;i++){
   let a=T*i/100,d=45+.76*sin(a*3+u)+.58*sin(a*6+v)+.45*sin(a*11+v)+.43*r()
   p[i?'lineTo':'moveTo'](d*cos(a),d*sin(a))
  }
  p.closePath()
  if(!flat){
   O(rad(7,8,55,'#38180100','#4e36112e',[.78,'#45240879'],'#71401300'),7,8,55)
   paint(grad(-38,-48,33,42,'#895e3866','#fffbe3c4','#e6d9a02d','#fff8de94','#694e31b8'),'#65442655',4,p)
  }
  paint(null,'#fff8debd',1.55,p)
  at();g.clip(p)
  if(!flat){
   // Refraction of the table at the edge, internal reflection opposite the window.
   O(rad(-2,-3,49,'#fff5c911',[.52,'#ffe69c18'],[.74,'#c9994b20'],[.86,'#74512052'],[.92,'#3d392951'],'#ffffff24'),0,0,55)
   O(grad(-18,-43,23,40,'#f3faffb5','#d7e9e74a','#fff4cc03','#ffefa14b','#ffffea9b'),0,0,52)
   arc(-2,-3,40,.18,1.77,'#fffcc7a8',3.6)
   arc(-2,-3,41,.67,1.29,'#ffffeceb',2.1)
   arc(-1,0,42,3.42,4.99,'#68502d81',1.8)
   arc(-1,0,39,2.85,4.8,'#fffaff95',1)
   at(24,22,1,.82,.28)
   O(rad(0,0,19,'#fffde6d8','#fffcf100'),0,0,19);up()
  }else{
   O(rad(0,0,46,'#ffffff07','#ffede607','#6b49221c','#fff7dd39'),0,0,49)
   at(0,0,1,u)
   for(let i=0;i<7;i++){
    let y=-24+r()*48,x=9+r()*12,d=-18+36*r()
    let l='-44 '+y+'Q-8 '+d+' '+x+' '+(d+7)+'L45 '+(y+8)
    P(grad(0,d-7,3,d+8,'#60462400','#59381829','#fff4d700'),l)
    line('#471d0b38',l,1.5);g.translate(0,-1.5);line('#fffee4a3',l,.8+r());g.translate(0,1.5)
   }
   up()
  }
  up()
  for(let i=0;i<59;i++){
   let a=T*(i+r())/59,w=.3+r()*1.6,q=flat?r()**2*26:r()**4*9
   at(cos(a)*45,sin(a)*45,1,a)
   g.beginPath();g.moveTo(3,0);g.lineTo(-3-q,w*2);g.lineTo(-1,w);g.closePath();paint('#60391b41')
   g.beginPath();g.moveTo(2,0);g.lineTo(-2-q,w*2);paint(null,i%4?'#fffceca6':'#ffffffe6',.36+r())
   up()
  }
  for(let i=0;i<12;i++){
   let a=r()*T
   arc(0,0,45+r()*2,a,a+r()*.57,i%2?'#fffeecbe':'#5836194c',.44+r()*.8)
  }
 })
}
const full=[],creases=[]
function skinOf(j,flat){
 let a=flat?creases:full
 return a[j]||(a[j]=skin(j,flat))
}
const glint=canvas(208,208,()=>{
 g.translate(104,104);g.scale(2,2)
 O(rad(-15,-21,27,'#ffffffc7','#ffffff00'),-15,-21,28)
 P('#fffffff0','-35 -12Q-31 -26 -21 -30L-15 -21Q-25 -16 -26 -7Z')
 P('#fffef9f5','-18 -32Q-6 -38 5 -34L4 -26L-12 -22Z')
 P('#fffef8b9','-25 -4Q-22 -13 -14 -18L-9 -10Q-17 -5 -18 3Z')
 P('#ffffff98','-11 -19L4 -23L3 -15L-6 -12Z')
 arc(0,-1,38,3.38,4.93,'#ffffffde',1.68)
 arc(0,3,39,4.97,5.33,'#fffcf0c7',.85)
 O('#ffffffdb',-32,-3,2.3,3,.25);O('#fffdeed4',15,-29,2.1)
 O('#fffffbd5',29,21,1.8,4.1,.61);O('#fffef8b3',25,27,1.5)
})
const dent=canvas(152,152,()=>{
 g.translate(76,76);g.scale(2,2)
 O(rad(0,0,37,'#523214ab','#5538206a','#372f2138','#4c361000'),0,0,37)
 O(grad(0,-22,0,22,'#5f492e98','#f1d2a600','#fffdce84'),0,0,25,21,-.52)
 arc(0,0,25,.08,2.1,'#fffcdfbd',1.5)
})
const W=1050,H=1450,NX=10,NY=14,count=NX*NY,last=count-1
function cells(seed){
 let r=random(seed),all=[]
 for(let i=0;i<count;i++){
  let col=i%NX,row=floor(i/NX),a=i===last?1:r()
  all.push({i,col,row,x:75+col*100+r()*5-2.5,y:75+row*100+r()*5-2.5,
   size:.89+.135*a,air:.57+.43*(a*.6+r()*.4),squash:.97+r()*.06,
   rim:floor(r()*12),angle:r()*.39-.2,dud:i!==last&&i!==0&&r()<.046,salt:floor(r()*1e8)})
 }
 for(let q of all)if(q.dud&&(q.col&&all[q.i-1].dud||q.row&&all[q.i-NX].dud))q.dud=false
 return all
}
function sheetEdge(){
 let p=new Path2D(),r=random(24391)
 for(let [x,y,a,b] of [[12,12,W-12,12],[W-12,12,W-12,H-12],[W-12,H-12,12,H-12],[12,H-12,12,12]]){
  for(let j=0;j<111;j++)p.lineTo(mix(x,a,j/111)+r()*5,mix(y,b,j/111)+r()*5)
 }
 p.closePath();return p
}
const boundary=sheetEdge()
function paper(k){
 // The little note sits on a warm, milky backing sheet.
 paint(grad(57,111,1019,1325,'#fff6cf91','#ffedd871','#f7b5653b'),'#fffef0cd',5,boundary)
 g.clip(boundary)
 for(let i=0;i<2;i++)R(null,18+6*i,18+6*i,W-36-12*i,H-36-12*i,4,i?'#fbffef9d':'#69442880',1.7)
 at(525,k===4?725:498,1,-.039)
 let h=k===4?442:419
 g.shadowColor='#602d1259';g.shadowBlur=20;g.shadowOffsetY=9
 R(grad(-470,-h,432,h,'#fffbdf','#fff1c7','#f8db9b'),-460,-h,920,h*2,6)
 g.shadowColor='transparent'
 for(let i of [0,7])R(null,-432+i,-h+30+i,864-i*2,h*2-60-i*2,2,'#b8492b90',i?1.7:4)
 for(let j of [-1,1]){
  at(0,j*(h-65),.74)
  line('#c0643c','-127 0H-35M35 0H127',2.4)
  P(red,'0 15C-39 -6 -12 -27 0 -9C13 -27 36 -5 0 15')
  up()
 }
 up()
 if(k!==4){at(525,1157,1.34,.03);gift(k);up()}
 let r=random(263)
 for(let i=0;i<490;i++){
  let x=25+100*floor(r()*11),y=25+100*floor(r()*15)
  at(x,y,1,r()*T)
  P(i%3?'#fffffa68':'#a4734426','-6 0Q1 -1 6 '+(5+r()*23)+'L1 1L-18 -9Z')
  up()
 }
 R(grad(46,46,1040,1180,'#fcffff45','#fffaff10','#f4fdec22','#fffaff04'),0,0,W,H)
}
function font(n){return '600 '+n+'px Jost,system-ui,sans-serif'}
function fit(s,w,h){
 let paragraphs=s.split('\n').map(text=>({units:G.letters(text),dir:G.way(text)}))
 function layout(n){
  g.font=font(n)
  let rows=[],height=0
  for(let {units,dir} of paragraphs){
   g.direction=dir
   let i=0
   while(i<units.length){
    let j=i,gap=-1,line='',box
    for(;j<units.length;j++){
     if(units[j]===' ')gap=j
     let next=line+units[j],m=g.measureText(next)
     if(j>i&&m.width>w)break
     line=next;box=m
    }
    if(j<units.length&&gap>i){
     j=gap;line=units.slice(i,j).join('');box=g.measureText(line)
    }
    let ascent=box.actualBoundingBoxAscent??n,descent=box.actualBoundingBoxDescent??n*.3
    let pitch=max(n*1.28,ascent+descent+n*.12)
    rows.push({line,dir,y:height+(pitch+ascent-descent)/2})
    height+=pitch;i=j
    while(units[i]===' ')i++
   }
  }
  return {rows,height,n}
 }
 let lo=1,hi=151,best=layout(1)
 while(lo<=hi){
  let n=floor((lo+hi)/2),a=layout(n)
  if(a.height<=h){best=a;lo=n+1}else hi=n-1
 }
 return best
}
function writing(x){
 at(525,x[2]===4?725:498,1,-.039)
 g.textAlign='center';g.textBaseline='alphabetic'
 let w=766,h=x[2]===4?650:609,{n,rows,height}=fit(x[3],w,h)
 g.font=font(n);g.fillStyle=pine
 g.scale(1,min(1,h/max(1,height)))
 for(let {line,dir,y} of rows){g.direction=dir;g.fillText(line,0,y-height/2,w)}
 up()
}
function layer(scale,fn){
 return canvas(round(W*scale),round(H*scale),()=>{g.scale(scale,scale);fn()})
}
function build(x,scale=.8){
 return {x,scale,voices:[],bubbles:cells(x[4]),base:layer(scale,()=>paper(x[2])),letters:layer(scale,()=>writing(x))}
}
function release(q){if(q)for(let a of [q.base,q.letters,q.under])if(a)a.width=a.height=1}
function bubble(q,lx,ly,pressure=0,bulge=0,flat=false,tau=1){
 let {x,y,size,squash,angle,rim}=q
 if(flat){
  let z=size*(1+.05*tau)
  g.globalAlpha=.68-.23*tau
  at(x,y,z,q.salt%6283/1000)
  g.drawImage(skinOf(0,true),-66,-66,132,132)
  up()
  g.globalAlpha=1;return
 }
 let w=size*(1+.09*pressure+.09*bulge),h=size*squash*(1-.14*pressure+.042*bulge)
 g.drawImage(skinOf(rim,false),x-66*w,y-66*h,132*w,132*h)
 let u=x+lx*7+angle*24-pressure*4,v=y+ly*6+angle*9+pressure*4
 g.globalAlpha=.89-pressure*.51
 g.drawImage(glint,u-52*w,v-52*h,104*w,104*h);g.globalAlpha=1
 if(pressure){
  g.globalAlpha=pressure
  g.drawImage(dent,x-38*w+lx*6,y-38*h+ly*5,76*w,76*h);g.globalAlpha=1
 }
}
function beside(i,fn){
 if(i>=NX)fn(i-NX)
 if(i%NX)fn(i-1)
 if(i%NX<NX-1)fn(i+1)
 if(i+NX<count)fn(i+NX)
}
const ray=new Path2D('M0 -34v-12')
function flash(q,t){
 let u=K(t/.165)
 if(u>=1)return
 at(q.x,q.y,1+.41*u,q.angle*6)
 g.globalAlpha=(1-u)*.87
 arc(0,0,37,0,T,'#ffffeb',5*(1-u))
 g.lineWidth=3.5;g.strokeStyle='#fffce3'
 for(let i=0;i<7;i++){g.rotate(T/7);g.stroke(ray)}
 up()
}
// A tile of the ink comes into focus whenever its air cell goes slack.
function bottom(p,states,n){
 g.drawImage(p.base,0,0,W,H)
 let opacity=step(.29,.64,n/count)
 if(opacity<1&&n){
  let z=p.scale
  for(let i=0;i<count;i++)if(states[i].flat){
   let q=p.bubbles[i],x=q.col*100+25,y=q.row*100+25
   g.drawImage(p.letters,x*z,y*z,100*z,100*z,x,y,100,100)
  }
 }
 if(opacity){g.globalAlpha=opacity;g.drawImage(p.letters,0,0,W,H);g.globalAlpha=1}
}
function render(p,s,n,lx,ly,cache=false){
 if(cache){
  if(!p.under)p.under=layer(p.scale,()=>{})
  let shown=n>=count*.64?count:n
  if(p.shown!==shown){
   use(p.under.getContext('2d'),()=>{
    g.clearRect(0,0,p.under.width,p.under.height);g.scale(p.scale,p.scale)
    bottom(p,s,n)
   });p.shown=shown
  }
  g.drawImage(p.under,0,0,W,H)
 }else bottom(p,s,n)
 for(let i=0;i<count;i++){
  let a=s[i],q=p.bubbles[i]
  bubble(q,lx,ly,a.press,a.push,a.flat,step(0,.29,a.since))
 }
 for(let a of s)if(a.flat&&a.since<.17&&(!cache||!twisting||a.i%5===0||a.i===last))flash(p.bubbles[a.i],a.since)
 let ink=step(.42,.66,n/count)
 if(ink){g.globalAlpha=ink;g.drawImage(p.letters,0,0,W,H);g.globalAlpha=1}
}
// AIR. Two damped modes of the film and a pressure jet through a shrinking opening.
// A hard surface underneath, then two short paths back from the kitchen walls.
const rate=48000
function burst(q,speed,spent){
 let r=random(q.salt),soft=q.dud,stiff=q.i===last
 let air=q.air,load=.72+speed*.32+air*.11,diam=q.size*q.squash
 let pitch=(520+390*r())*sqrt(load)/(diam*diam)*(1-.038*spent)*(stiff?.8:1)
 let out=new Float32Array(round(rate*(soft?.246:.09)))
 let low=0,hiss=0,a=0,b=0,c=0,vol=soft?.25:.83,peak=stiff?1.23:.75+.25*air
 let decay=.006+.004*air+.0007*spent
 let rim=((q.col+q.row)%2?2.23:1.7)+r()*.27,rip=.0011+.0018*r()
 for(let i=0;i<out.length;i++){
  let t=i/rate,u=i/out.length,p=exp(-t/(soft?.083:decay)),jet=r()*2-1
  low+=(.067+.21*p)*(jet-low);hiss+=.58*(jet-hiss)
  let pressure=p*(1-.11*sin(170*t)),freq=pitch*(.87+.36*pressure)
  a+=T*freq/rate;b+=T*(freq*rim+170*jet)/rate;c+=T*(.49*freq+41)/rate
  let v=soft?(hiss-low)*p*min(1,t/.026)*(.65+.35*sin(100*t)+.2*sin(133*t)):
   min(i/10,1)*(.36*sin(a)*p+.27*sin(b)*p*p+.2*sin(c)*sqrt(p)+
    1.22*(hiss-low)*p+.48*(jet-hiss)*exp(-t/.003))+
    (t>rip? .38*jet*exp(-(t-rip)/.002):0)
  let dry=peak*vol*Math.tanh(v*1.26)
  if(i>=39)dry-=out[i-39]*.165
  if(i>=237)dry+=out[i-237]*.097
  if(i>=454)dry+=out[i-454]*.07
  if(i>=713)dry+=out[i-713]*.051
  if(i>=1015)dry+=out[i-1015]*.033
  out[i]=dry*min(1,(1-u)*16)
 }
 return out
}
let ac,muted=false,retry=false,pending=[],nodes=[],lastVibe=-1,session=0,away=false,job=null
function soundLabel(){
 set('#sound span',L(retry?'retry':muted?'off':'on'));S.setAttribute('aria-pressed',String(!muted&&!retry))
}
let bus,watchdog=0,scheduled=0,armed=false
const curve=Float32Array.from({length:4097},(_,i)=>.95*Math.tanh((i/2048-1)*10))
function outputBus(a){
 let input=a.createGain(),shape=a.createWaveShaper()
 input.gain.value=.1;shape.curve=curve
 input.connect(shape);shape.connect(a.destination)
 return input
}
function hush(){
 let old=ac;ac=bus=null;session++;pending=[];nodes=[];scheduled=0;armed=false
 clearTimeout(watchdog);G.close(old);G.loud(false)
}
function failed(){
 hush();retry=true;muted=true;soundLabel()
}
function play(samples,vol,ratio=1){
 let a=ac
 if(!a||a.state!=='running'||muted||away||job)return
 try{
  let s=a.createBufferSource(),gain=a.createGain(),t=a.currentTime
  let when=min(t+.018,max(t,scheduled))
  scheduled=when+.0016
  nodes=nodes.filter(end=>end>when)
  gain.gain.value=vol/sqrt(1+nodes.length*.36)
  nodes.push(when+.042)
  s.buffer=samples;s.playbackRate.value=ratio;s.connect(gain);gain.connect(bus);s.start(when)
 }catch{failed()}
}
function flush(){
 if(ac?.state!=='running')return
 let batch=pending;pending=[]
 for(let v of batch)if(now()-v.time<.1)play(v.sound,v.gain,v.ratio)
}
function wake(explicit=false){
 if(muted||away||job||finished||G.reading())return
 let token=session
 function fail(){if(token===session)failed()}
 try{
  if(explicit)G.loud(true)
  if(!ac){
   let Audio=window.AudioContext||window.webkitAudioContext
   try{ac=new Audio({latencyHint:'interactive'})}catch{ac=new Audio()}
   bus=outputBus(ac)
   ac.onstatechange=()=>{
    if(token!==session)return
    if(ac.state==='running')flush()
    else if(ac.state==='interrupted'||ac.state==='closed')fail()
   }
  }
  let a=ac
  if(armed&&a.state==='running'){flush();return}
  armed=true
  let ping=a.createBufferSource()
  ping.buffer=a.createBuffer(1,1,a.sampleRate);ping.connect(a.destination);ping.start()
  a.resume().then(()=>{if(token===session)flush()},fail)
  let clock=a.currentTime
  clearTimeout(watchdog)
  watchdog=setTimeout(()=>{
   if(token===session&&!pointers.size&&(a.state!=='running'||a.currentTime<=clock))fail()
  },1250)
 }catch{fail()}
}
// A twist can burst several dozen membranes between paints. Prepare those
// impulses in small idle slices. The neighbors still tune them at the break.
const idle=fn=>window.requestIdleCallback?requestIdleCallback(fn):setTimeout(fn,25)
function impulse(q){
 let samples=burst(q,.98,0),b
 try{b=new AudioBuffer({numberOfChannels:1,length:samples.length,sampleRate:rate})}
 catch{b=ac.createBuffer(1,samples.length,rate)}
 b.getChannelData(0).set(samples)
 return b
}
function voice(q){return q.i===last?3:q.dud?2:(q.col+q.row)%2}
function windUp(p){
 if(p.warming||finished||twisting)return
 p.warming=true
 let i=0
 idle(function prepare(deadline){
  p.warming=false
  if(pack!==p||away||job||finished||twisting||G.reading())return
  skinOf(0,true)
  if(muted)return
  let end=now()+.003
  do{
   let q=p.bubbles[i++]
   if(!s[q.i].flat&&!q.impulse){
    try{q.impulse=impulse(q)}catch{return}
    p.voices[voice(q)] ||= q
   }
  }while(i<count&&now()<end&&(!deadline||deadline.timeRemaining()>2))
  if(i<count){p.warming=true;idle(prepare)}
 })
}
function pitch(q,speed){
 return (520+390*random(q.salt)())*sqrt(.72+speed*.32+q.air*.11)/(q.size*q.squash)**2
}
function noise(q,speed,spent,gain=1){
 if(muted||away||job||!ac)return
 try{
  let ref=q.impulse?q:pack.voices[voice(q)]
  if(!ref){
   q.impulse=impulse(q);ref=pack.voices[voice(q)]=q
  }
  let ratio=pitch(q,speed)/pitch(ref,.98)*(1-.038*spent)
  if(ac.state==='running')play(ref.impulse,gain,ratio)
  else{
   pending.push({time:now(),sound:ref.impulse,gain,ratio})
   if(pending.length>4)pending.shift()
  }
 }catch{failed()}
}
function buzz(q){
 if(!calm.matches&&now()-lastVibe>.052){
  lastVibe=now()
  try{navigator.vibrate?.(q.dud?3:q.i===last?13:7)}catch{}
 }
}
// One score drives both the photographed action and its audio track.
function schedule(x){
 let r=random(x[4]+193),used=new Set(),events=[]
 function add(i,t,d,speed){
  let spent=0;beside(i,j=>{if(used.has(j))spent++})
  used.add(i);events.push({i,t,d,speed,spent})
 }
 add(34,1.12,.87,.12);add(35,2.58,.89,.19)
 for(let j=0;j<10;j++)add(50+j,3.34+j*.119+.018*sin(11*j),.12,.91)
 let bag=[]
 for(let i=0;i<last;i++)if(!used.has(i))bag.push(i)
 let n=bag.length,times=[0]
 for(let i=1;i<n;i++){
  let gap=(.3+1.65*r()**2)*(1.34-.58*i/n)
  times.push(times[i-1]+gap+([24,52,91,109].includes(i)?3.1:0))
 }
 for(let i=0;i<n;i++){
  let k=floor(r()*bag.length)
  add(bag.splice(k,1)[0],4.72+4.97*times[i]/times[n-1],.09+r()*.083,.6+.4*r())
 }
 add(last,11.45,1.05,.41)
 return events
}
function score(p){
 let a
 try{a=new AudioBuffer({length:seconds*rate,numberOfChannels:1,sampleRate:rate})}
 catch{a=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate).createBuffer(1,seconds*rate,rate)}
 let out=a.getChannelData(0)
 if(direct(p.x))return a
 let r=random(p.x[4]),f=0
 // The slight rasp of crumpled cellophane, or just paper for a flat delivery.
 for(let i=0;i<out.length;i++){
  let t=i/rate,y=r()*2-1;f+=.22*(y-f)
  let w=exp(-(((t-.42)*4)**2))+.62*exp(-(((t-12.25)*3)**2))
  out[i]=(y-f)*.022*w*(.62+.33*sin(102*t)+.14*sin(873*t))
 }
 if(!direct(p.x))for(let {i,t,speed,spent} of schedule(p.x)){
  let v=burst(p.bubbles[i],speed,spent),j=round(t*rate),gain=t>4.6&&t<10?.69:1
  for(let k=0;k<v.length;k++)out[j+k]+=v[k]*gain
 }
 for(let i=0;i<out.length;i++)out[i]=.72*Math.tanh(1.2*out[i])
 return a
}
function states(){
 return Array.from({length:count},(_,i)=>({i,flat:false,since:3,press:0,push:0}))
}
function pressure(s){
 for(let a of s)a.push=0
 for(let a of s)if(a.press>0||a.since<.21){
  let f=a.flat?.48*exp(-a.since*18)*cos(45*a.since):a.press*.9
  beside(a.i,j=>s[j].push=min(1,s[j].push+f))
 }
}
function view(ctx,w,h,fn){
 use(ctx,()=>{
  let a=ctx.canvas.width,b=ctx.canvas.height,z=min(a/w,b/h)
  g.setTransform(1,0,0,1,0,0)
  g.drawImage(table(),0,0,a,b)
  at((a-w*z)/2,(b-h*z)/2,z);R(null,0,0,w,h);g.clip();fn();up()
 })
}
function shadow(x,y,z,a,strength){
 at(x,y,z,a);g.globalAlpha=strength
 at(0,102,1,0,2.05)
 O(rad(0,0,112,'#5f3217a8','#6934157d','#5e351900'),0,0,112)
 up();up()
}
function movie(ctx,t,p){
 let plain=direct(p.x),s=states(),n=0,events=p.events||(p.events=schedule(p.x)),hit
 if(plain){n=count;for(let a of s)a.flat=true}
 else for(let e of events){
  let a=s[e.i]
  if(t>=e.t){a.flat=true;a.since=t-e.t;n++}
  else if(t>e.t-e.d){a.press=step(e.t-e.d,e.t,t)**.67;hit=e}
 }
 let still=plain||(p.calm??calm.matches)
 if(still){
  hit=null
  for(let a of s){a.press=0;a.since=3}
 }else pressure(s)
 view(ctx,864,1080,()=>{
  let slow=still?0:1-step(2.63,4.95,t),lastLook=still?0:step(9.51,10.47,t)-step(11.55,12.78,t)
  let z=.705+1.42*slow+1.44*lastLook
  let x=mix(525,452+109*step(1.14,1.72,t),slow)+lastLook*361
  let y=725-340*slow+570*lastLook
  if(still)t=0
  at(432,540,z,still?0:-.046+.031*step(5,11,t));g.translate(-x,-y)
  g.shadowColor='#48260f80';g.shadowBlur=22;g.shadowOffsetY=14
  paint('#f8d69f',null,1,boundary);g.shadowColor='transparent'
  render(p,s,n,.76*sin(1.6*t),.47*cos(.93*t))
  if(hit){
   let q=p.bubbles[hit.i]
   shadow(q.x+23,q.y+16,.82,-.51,s[hit.i].press*.51)
  }
  up()
 })
}
function poster(ctx,l){
 view(ctx,1200,630,()=>{
  at(718,310,1,-.107)
  R(grad(-730,-340,350,458,milk,'#fbdfaa','#f8be70'),-797,-462,1554,892)
  R(null,-733,-348,1420,745,6,'#ac50379d',5)
  g.font='italic bold 173px Georgia,serif';g.fillStyle=pine;g.textAlign='center';g.textBaseline='middle'
  g.fillText(tr(l,'poster'),-365,-69,606)
  line(red,'-595 24Q-405 48 -154 18',7)
  g.font=font(92);g.fillText(tr(l,'s0').slice(0,4),71,189,210)
  up()
  at(364,254,1.44,-.113)
  R('#fff7d023',-780,-540,1800,1200)
  let all=cells(129)
  for(let j=-3;j<=3;j++)for(let i=-4;i<8;i++){
   let q=all[(j+3)*12+i+4]
   q.x+=i*100-75-q.col*100;q.y+=j*100-75-q.row*100
   let flat=j>=-1&&j<=1&&i<=(j===1?1:2)||j===2&&i<=-2
   bubble(q,.42,-.31,i===3&&j===0?.54:0,0,flat,1)
  }
  shadow(319,13,1.07,-.57,.85)
  up()
 })
}

// One little spring for each contact. Once it breaks it has no way back.
let data,pack,s,free=0,authored=false,here,file,prepared,raf=0,finished=false,
 clock=0,stamp=0,lightX=0,lightY=0,goalX=0,goalY=0,twisting=false,twin,
 sticky=false,choice=0,lastTap=-1
const pointers=new Map(),active=new Map()
let remaining=count
function say(text){set('#live',text)}
function resolution(){
 let z=min(.8,max(.46,C.clientWidth*2/W)),w=round(W*z)
 if(C.width!==w){C.width=w;C.height=round(H*z)}
}
function draw(){
 if(away||job||!pack)return
 pressure(s)
 let c=C.getContext('2d')
 c.clearRect(0,0,C.width,C.height)
 use(c,()=>{
  g.scale(C.width/W,C.height/H)
  render(pack,s,count-remaining,lightX,lightY,true)
 })
}
function pop(a,speed,all){
 if(a.flat)return
 let spent=0;beside(a.i,j=>{if(s[j].flat)spent++})
 a.flat=true;a.press=0;a.since=calm.matches?2:0;remaining--
 let q=pack.bubbles[a.i]
 noise(q,speed,spent,all?.55:1)
 if(!all||a.i===last)buzz(q)
 if(a.key&&!all&&remaining){
  let live=$('#live')
  live.replaceChildren(document.createTextNode(L(q.dud?'sigh':'popped')))
 }
 if(a.i===last&&sticky) set('#hint',L('hint'))
 if(!remaining)complete()
}
function frame(){
 raf=0
 if(away||job||G.reading())return
 let time=now(),dt=min(.5,time-stamp);stamp=time;clock+=dt
 let moving=false
 for(let a of s)if(a.flat&&a.since<.32){a.since+=dt;moving=true}
 for(let [i,a] of active){
  let t=clock-a.start
  if(t<0)continue
  let u=K(t/a.duration),v=s[i]
  if(a.fail){
   v.press=.89*sin(PI*u)
   if(u===1){active.delete(i);v.press=0}
  }else if(u<1)v.press=calm.matches?0:.26+.36*step(0,.56,u)+.38*step(.72,1,u)
  else{active.delete(i);pop(v,a.speed,a.all)}
 }
 if(!calm.matches){
  lightX+=K(dt*14)*(goalX-lightX);lightY+=K(dt*14)*(goalY-lightY)
  if(abs(goalX-lightX)+abs(goalY-lightY)>.02)moving=true
 }
 if(!calm.matches||!twisting||finished)draw()
 if(moving||active.size)raf=requestAnimationFrame(frame)
}
function resume(){
 if(!raf&&!away&&!job&&!G.reading()){
  stamp=now();raf=requestAnimationFrame(frame)
 }
}
function press(i,speed,key=false,delay=0,all=false){
 if(i<0||s[i].flat||active.has(i))return
 let hard=i===last,q=pack.bubbles[i]
 let duration=hard&&!sticky?.46:mix(.123,.029,speed)*q.air+.012
 if(calm.matches)duration=.001
 let start=clock+(raf?min(.5,now()-stamp):0)+delay
 active.set(i,{start,duration,speed,all,key});s[i].key=key
 if(!all&&!calm.matches)s[i].press=.26
 resume()
}
function releaseTap(i,held){
 let a=active.get(i)
 if(!a||a.key||a.all||a.fail)return
 let elapsed=max(0,clock+(raf?min(.5,now()-stamp):0)-a.start)
 if(i===last&&!sticky&&!calm.matches&&held<.22){
  sticky=true;a.fail=true;a.start=clock;a.duration=.22
  set('#hint',L('hard'));say(L('hard'));return
 }
 if(elapsed<.12){a.duration=min(a.duration,elapsed+.022);a.speed=max(a.speed,.58)}
}
function twist(){
 if(twisting||finished||away||job||G.reading())return
 wake()
 twisting=true;sticky=true
 let r=random(data[4]+904)
 for(let i=0;i<count;i++){
  if(s[i].flat)continue
  active.delete(i)
  press(i,.98,false,i===last?.65:r()*.51,true)
 }
}
function next(){
 if(job||away||G.reading())return
 if(finished)return read()
 wake();let i=s.findIndex(a=>!a.flat&&!active.has(a.i))
 if(i<0)return
 press(i,.25,true)
}
function resetContacts(){
 for(let [id,p] of pointers){
  try{C.releasePointerCapture(id)}catch{}
  let a=active.get(p.i)
  if(a&&!a.key&&!a.all&&!a.fail){active.delete(p.i);s[p.i].press=0}
 }
 pointers.clear();twin=null
}
function stop(){
 cancelAnimationFrame(raf);raf=0;resetContacts()
}
function refresh(){
 if(away||job||!pack||G.reading())return
 resolution();draw()
 if(active.size||s.some(a=>a.since<.32))resume()
 windUp(pack)
}
function where(e){
 let r=C.getBoundingClientRect(),a=calm.matches?0:.025307,
  dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,
  scale=(cos(a)*W+sin(a)*H)/r.width
 return {x:W/2+(dx*cos(a)-dy*sin(a))*scale,y:H/2+(dx*sin(a)+dy*cos(a))*scale}
}
function hit(x,y){
 if(x<8||x>W-8||y<8||y>H-8)return -1
 return min(9,max(0,floor((x-25)/100)))+10*min(13,max(0,floor((y-25)/100)))
}
function shine(x,y){
 if(calm.matches||finished||job||away)return
 goalX=K(x/W)*2-1;goalY=K(y/H)*2-1;resume()
}
function start(e){
 if(job||away||finished||twisting||G.reading()||e.button||pointers.size>=2)return
 if(e.pointerType==='touch'&&(max(e.width,e.height)>63||e.width*e.height>1900))return
 let {x,y}=where(e),i=hit(x,y)
 if(i<0)return
 try{C.setPointerCapture(e.pointerId)}catch{}
 let p={x,y,i,down:e.timeStamp,t:e.timeStamp/1000,ox:x,oy:y,slid:false}
 pointers.set(e.pointerId,p);shine(x,y)
 if(pointers.size===2){
  let [a,b]=pointers.values()
  a.ox=a.x;a.oy=a.y
  if(hypot(b.x-a.x,b.y-a.y)>202)twin={angle:Math.atan2(b.y-a.y,b.x-a.x)}
 }
 if(active.get(i)?.fail)active.delete(i)
 press(i,e.pointerType==='pen'?K(e.pressure):.08)
 wake()
}
function move(e){
 let p=pointers.get(e.pointerId)
 if(!p){
  if(e.pointerType==='mouse'&&!e.buttons){let {x,y}=where(e);shine(x,y)}
  return
 }
 if(twisting)return
 if(e.pointerType==='touch'&&(max(e.width,e.height)>63||e.width*e.height>1900)){end(e,true);return}
 let {x,y}=where(e),i=hit(x,y),t=e.timeStamp/1000
 let d=hypot(x-p.x,y-p.y),gap=max(.001,t-p.t),speed=K(d/gap/2340)
 if(d>0&&i!==p.i){
  let steps=ceil(min(d,4000)/25)
  for(let j=1;j<=steps;j++){
   let f=j/steps,k=hit(mix(p.x,x,f),mix(p.y,y,f))
   if(k<0)break
   if(k===p.i)continue
   if(!p.slid){
    let a=active.get(p.i)
    if(a&&!a.fail&&p.i!==last){a.duration=min(a.duration,max(0,clock-a.start)+.021);a.speed=speed}
    p.slid=true
   }
   press(k,speed,false,-(1-f)*min(.036,gap))
  }
 }
 if(i<0){end(e,true);return}
 Object.assign(p,{x,y,t,i});shine(x,y)
 if(twin&&pointers.size===2){
  let [a,b]=pointers.values(),dx=b.x-a.x,dy=b.y-a.y
  if(hypot(dx,dy)<152){twin=null;return}
  let delta=Math.atan2(dy,dx)-twin.angle
  if(abs(dx*sin(twin.angle)-dy*cos(twin.angle))>85&&cos(delta)<.83&&
   hypot(a.x-a.ox,a.y-a.oy)>42&&hypot(b.x-b.ox,b.y-b.oy)>42&&
   (a.x-a.ox)*(b.x-b.ox)+(a.y-a.oy)*(b.y-b.oy)<0)twist()
 }
}
function end(e,cancel=false){
 let p=pointers.get(e.pointerId)
 if(!p)return
 pointers.delete(e.pointerId);twin=null
 if(!cancel){
  if(!finished)wake()
  lastTap=now()
  if(!p.slid&&!twisting&&![...pointers.values()].some(a=>a.i===p.i))releaseTap(p.i,(e.timeStamp-p.down)/1000)
 }else if(!p.slid&&!twisting&&![...pointers.values()].some(a=>a.i===p.i)){
  let a=active.get(p.i)
  if(a&&!a.key){active.delete(p.i);s[p.i].press=0;resume()}
 }
 try{C.releasePointerCapture(e.pointerId)}catch{}
}
C.onpointerdown=start
C.onpointermove=e=>{
 let events=e.getCoalescedEvents?.()
 if(events?.length)for(let q of events)move(q)
 else move(e)
}
C.onpointerleave=e=>{if(!C.hasPointerCapture?.(e.pointerId))end(e,true)}
C.onlostpointercapture=e=>end(e,true)
addEventListener('pointerup',e=>end(e))
addEventListener('pointercancel',e=>end(e,true))
C.addEventListener('touchend',()=>{
 if(!finished&&!muted&&!away&&!job&&!G.reading()){
  if(ac&&ac.currentTime===0)armed=false
  wake()
 }
},{passive:true})
C.oncontextmenu=e=>{if(!finished)e.preventDefault()}
C.onclick=e=>{
 if(job||away||G.reading())return
 if(finished){if(!e.detail||now()-lastTap>.38)read();return}
 if(e.detail===0)next()
 else wake()
}
addEventListener('keydown',e=>{
 if(e.target!==C||G.reading()||job||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return
 if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)next()}
})
let neutral
addEventListener('resize',()=>{neutral=null;resetContacts();if(!job&&!away){resolution();draw()}})
addEventListener('blur',()=>{resetContacts();draw()})
// Never invoke a permission prompt. A missing or null sensor leaves the thumb in charge.
if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission!=='function'){
 addEventListener('deviceorientation',e=>{
  if(away||job||calm.matches||finished||pointers.size||G.reading()||!Number.isFinite(e.gamma)||!Number.isFinite(e.beta))return
  if(!neutral){neutral=[e.gamma,e.beta];return}
  let angle=(screen.orientation?.angle||window.orientation||0)*PI/180,u=(e.gamma-neutral[0])/33,v=(e.beta-neutral[1])/33
  let a=K(.5+(cos(angle)*u+sin(angle)*v)/2),b=K(.5+(cos(angle)*v-sin(angle)*u)/2)
  if(abs(a*2-1-goalX)+abs(b*2-1-goalY)>.09)shine(W*a,H*b)
 },{passive:true})
}

function clearShare(){I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))}
function support(node,s,chosen,preview=false){
 let level=news(s),state=[level,!!chosen,lang].join('-')
 if(node.dataset.advice===state)return
 node.dataset.advice=state
 node.replaceChildren();node.hidden=preview?!level&&!chosen:level!==2
 if(node.hidden)return
 let add=(k,path)=>{
  let b=el('a');b.href=path;b.textContent=L(k);node.append(b)
 }
 if(preview)node.append(L('auto')+' ')
 if(level===2){node.append(L('unsafe')+' ');add('awake','/awake/')}
 else if(level===1)add('say','/say/')
}
function labels(){
 document.title=direct(data)?L(authored?'myTitle':'plainTitle'):L('title')
 document.body.classList.toggle('paper',direct(data))
 document.documentElement.lang=lang?'es':'en'
 set('h1',document.title);set('#home',L('home'));soundLabel()
 for(let k of ['next','all','read','access','hint','quiet','send','film','label','legend','ask','privacy','close','wrap'])
  set(k==='legend'?k:'#'+k,L(k))
 set('#another span',L('another'));set('#write span',L(authored?'edit':'write'));set('#plain span',L('plain'))
 set('#bad','');say('');clearShare()
}
function description(){
 return L('done',{thing:L('a'+data[2]),note:iso(data[3])})
}
function complete(){
 finished=true;lastTap=now()
 C.classList.add('done');C.setAttribute('aria-label',L('read'))
 C.removeAttribute('aria-describedby')
 let flat=direct(data)
 if(document.activeElement?.matches('#next,#all'))$('#read').focus({preventScroll:true})
 show('#hint',false);show('#next',false);show('#all',false);show('#quiet',!flat)
 if(!flat)say(description())
}
function enter(x,own=false){
 stop();hush();release(pack)
 authored=own;file=prepared=null;twisting=false;sticky=false
 data=x;lang=x[1];clock=0;remaining=count;finished=false;active.clear()
 s=states();lightX=lightY=goalX=goalY=0
 pack=build(x);labels()
 let flat=direct(x)
 show('#sound',!flat);show('#tools',own);show('#message',flat)
 show('#quiet',false);show('#hint',!flat);show('#next',!flat)
 set('#message',flat?x[3]:'')
 support($('#support'),x[3],flat)
 $('#spread').classList.toggle('flat',flat)
 show('#all',!flat)
 C.classList.remove('done');C.setAttribute('aria-label',L('keys'));C.setAttribute('aria-describedby','access')
 if(flat)$('#desk').after($('#parcel'))
 else $('#desk').before($('#parcel'))
 if(flat){
  remaining=0
  for(let a of s)a.flat=true
  complete()
 }
 if(!flat)windUp(pack)
 resolution();draw();scrollTo(0,0)
}
function read(){
 if(job||away||G.reading())return
 stop();hush()
 let first=!$('#bigger')
 G.bigger(data[3])
 let d=$('#bigger'),p=d.querySelector('p')
 if(first){
  G.fit(d)
  d.querySelector('button').onclick=()=>d.close()
 }
 d.setAttribute('aria-label',L('look'));set('#bigger button',L('close'))
 p.focus({preventScroll:true});p.scrollTop=d.scrollTop=0
 d.onclose=()=>{if(!d.open){p.textContent='';refresh()}}
}
function select(i){
 choice=i
 Array.from($('#things').children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
}
function maker(){
 if(job||away||G.reading())return
 stop();hush()
 N.value=authored?data[3]:''
 $('#flat').checked=authored&&!!pack.manualFlat
 $('#things').replaceChildren()
 for(let i=0;i<5;i++){
  let b=el('button');b.type='button'
  let a=canvas(164,139,()=>{
   at(82,71,.33)
   if(i===4){
    O(null,0,0,100,86,0,'#735f485e',4)
    for(let j=0;j<18;j++)arc(0,0,64,j*T/18,j*T/18+.15,'#79563a',6)
   }else gift(i)
   up()
  })
  a.setAttribute('aria-hidden','true')
  b.append(a,L('m'+i));b.onclick=()=>select(i)
  $('#things').append(b)
 }
 select(authored?data[2]:4);typing()
 D.showModal();D.scrollTop=0;N.focus()
}
function typing(){
 set('#error','');N.removeAttribute('aria-invalid')
 let line=clean(N.value.slice(0,2400)),plain=$('#flat'),required=!!news(line)
 plain.disabled=required
 $('#plain').hidden=required
 support($('#care'),line,plain.checked,true)
 set('#wrap',L(required||plain.checked?'ready':'wrap'))
}
function error(k){
 N.setAttribute('aria-invalid','true');set('#error',L(k));N.focus()
 $('#error').scrollIntoView({block:'nearest'})
}
N.oninput=e=>{if(!e.isComposing)typing()}
N.oncompositionend=typing;$('#flat').onchange=typing
G.fit(D)
D.onclose=()=>{if(D.open)return;N.value='';$('#things').replaceChildren();refresh()}
$('#close').onclick=()=>D.close()
$('form').onsubmit=e=>{
 e.preventDefault()
 if(away||job)return
 let t=N.value.length<=2400?clean(N.value):''
 if(N.value.length>2400||G.letters(t).length>80)return error('long')
 if(!validText(t))return error('invalid')
 let x=[1,lang,choice,t,seed(),+($('#flat').checked||!!news(t))]
 if(!valid(x))return error('short')
 let url=location.origin+'/es/pop/you/#'+G.write(x)
 try{
  history[authored?'replaceState':'pushState'](null,'',url)
  here=location.href
 }catch{}
 D.close();enter(x,true);pack.manualFlat=$('#flat').checked
 $('#send').focus({preventScroll:true})
}
$('#another').onclick=()=>{
 if(job||away)return
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  try{history.pushState(null,'',lang?'/es/pop/':'/pop/');here=location.href}catch{}
 }
 free=(free+1)%5;enter(sample(lang,free,seed()));C.focus({preventScroll:true})
}
$('#read').onclick=read;$('#next').onclick=next;$('#all').onclick=twist;$('#write').onclick=maker
S.onclick=()=>{
 if(away||job)return
 muted=!muted;retry=false;soundLabel()
 if(muted)hush();else{wake(true);windUp(pack)}
}
$('#send').onclick=()=>{
 if(away||job||!authored||!valid(data))return
 clearShare();G.send(location.origin+'/es/pop/you/#'+G.write(data),{info:I,box:B})
}
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})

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
 function closeCodecs(){
  for(let q of [audio,video])try{if(q&&q.state!=='closed')q.close()}catch{}
 }
 signal.addEventListener('abort',closeCodecs,{once:true})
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
  signal.removeEventListener('abort',closeCodecs);closeCodecs()
  canvas.width=canvas.height=0
 }
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f||away)return
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name
 document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 I.textContent=L('nothing')
}
const spec={width:864,height:1080,fps:30,bitrate:4200000}
let engine
setTimeout(()=>{if(engine===undefined)engine=null},5500)
import('/weightless/movie.js').then(async lib=>{
 let result=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 engine=result.ok?{lib,how:result.how}:null
}).catch(()=>{engine=null})
// A recorder with its own audio clock for browsers without an AAC encoder.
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
   let zero=a.currentTime+.08,lastFrame=-1
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     let index=floor(t*spec.fps)
    if(index!==lastFrame){lastFrame=index;movie(g,t,x);progress(t/seconds)}
    id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||!authored||!valid(data))return
 if(file)return share(file)
 let ready=prepared,x=pack,reduce=calm.matches
 if(engine===undefined){I.textContent=L('loading');return}
 clearShare()
 let token=job=new AbortController(),signal=token.signal,rec,timeout,
 controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  C.removeAttribute('aria-disabled')
  F.textContent=L(file?'save':prepared?'tap':'film');refresh()
 }
 signal.addEventListener('abort',done,{once:true})
 let previous=-1
 function progress(p){
  if(signal.aborted||p===previous)return
  previous=p
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(token===job){token.abort();I.textContent=L('fail')}},45000)
  if(F.textContent!==L('cancelFilm'))F.textContent=L('cancelFilm')
 }
 C.setAttribute('aria-disabled','true')
 controls.forEach(b=>b.disabled=true);progress(0);stop();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  let sound=ready?.sound,blob
  if(ready?.live){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await Promise.race([rec.resume(),new Promise((_,reject)=>setTimeout(reject,2200))])
   if(signal.aborted)return
  }
  if(!sound){
   await Promise.race([fonts,new Promise(resolve=>setTimeout(resolve,1800))])
   if(signal.aborted)return
   sound=score(x)
   if(signal.aborted)return
   if(pack!==x)return
   if(engine&&engine.how!=='fast'){prepared={sound};return}
  }

  prepared=null
  if(signal.aborted)return
  x={...x,calm:reduce,letters:layer(x.scale,()=>writing(x.x))}
  if(ready?.live)blob=await live(x,rec,sound,mime,signal,progress)
  else if(engine)try{
   blob=(await engine.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob?.size&&!ready?.live&&mime&&C.captureStream){prepared={sound,live:true};return}
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
function localize(info,field){
 new MutationObserver(()=>{
 if(!lang)return
 for(let e of [info,...info.querySelectorAll('button')])for(let node of e.childNodes)
  if(node.nodeType===3&&messages.has(node.data))node.data=messages.get(node.data)
 if(!field.hidden)field.setAttribute('aria-label',L('manual'))
 }).observe(info,{subtree:true,childList:true})
}
localize(I,B)
function load(){
 here=location.href;job?.abort()
 if(D.open)D.close()
 $('#bigger[open]')?.close()
 muted=retry=false;free=0
 if(!here.includes('#')&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return enter(sample(home,0,seed()))
 let x
 try{x=G.read();if(!valid(x))throw 0}
 catch{enter(sample(home));set('#bad',L('broken'));return}
 enter(x)
}
function navigate(){
 if(here===location.href)return
 load()
 let url=here
 setTimeout(()=>{
  if(here!==url||D.open)return
  N.value='';$('#flat').checked=false
  if(B.hidden)B.value=''
 },0)
}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 away=true;neutral=null;stop();hush();job?.abort()
},()=>{away=false;navigate();refresh()})
function preference(){
 goalX=goalY=lightX=lightY=0
 if(calm.matches){
  for(let a of active.values())if(!a.all){a.start=clock;a.duration=.001}
  for(let a of s)a.since=3
 }
 refresh()
}
if(calm.addEventListener)calm.addEventListener('change',preference)
else calm.addListener?.(preference)
let preview
load()
requestAnimationFrame(()=>idle(desk))
fonts.then(()=>{
 if(pack){
  pack.letters.width=1
  pack.letters=layer(pack.scale,()=>writing(pack.x));pack.shown=-1
 }
 release(preview);preview=null;refresh()
})
window.POP={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)return poster(ctx,home)
 if(!preview)preview=build(sample(home))
 movie(ctx,seconds*K((+t||0)/seconds),preview)
}}
})()
