/* A game of tag for two people who live nowhere near each other. The address doesn’t say so, because the whole thing is that they don’t see it coming: “come here a second,” and then a finger on the glass, and a referee with a whistle and thirty years on the job. No scores, nobody in the middle, never more than one person, and “i’m on base” is always a real answer. The last eight turns travel in the link and nothing is kept anywhere else: pointcast.xyz/comehere/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 set=(s,v)=>$(s).textContent=v,show=(s,v=true)=>$(s).hidden=!v,
 C=$('#art'),R=$('#ref'),F=$('#film'),I=$('#status'),B=$('#link'),S=$('#sound'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),
 es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'),
 root=es?'/es':'',now=()=>performance.now()/1000,
 {PI,sin,cos,abs,exp,min,max,floor,ceil}=Math,tau=PI*2,
 K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),mix=(a,b,u)=>a+(b-a)*u,
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 nameKey=s=>{
  let t=s.normalize('NFKC').toLowerCase().replace(/[\p{Cf}\s\p{Default_Ignorable_Code_Point}]/gu,'')
  return t.replace(/\p{P}/gu,'')||t
 },
 same=(a,b)=>nameKey(a)===nameKey(b)
const copy=`
do you have the time?|¿tienes hora?
under the sheet|bajo la sábana
behind the paper|tras el diario
in the wheelbarrow|en la carretilla
a very convincing lamp|una lámpara. sin duda.
a very long run-up|desde muy lejos
send by post|por correo
the garden|jardín
the supermarket|supermercado
the library|biblioteca
the beach|playa
on the bus|en el bus
the moon|luna
on foot|a pie
on wheels|rodando
with a stick|con bastón
piggyback|a caballito
pointcast|pointcast
sound off|sin audio
sound on|sonido
retry sound|reintentar
i’m on base|¡base!
stop here|parar
i’m on base. stop here.|¡base! parar aquí.
a garden at the end of the afternoon.|un jardín al caer la tarde.
hold or activate to tag the referee|mantén pulsado o activa para tocar a la profe
tag. you’re it.|te toqué. te toca.
your name · 12 letters|tu nombre · 12 letras
who’s next · 12 letters|a quién · 12 letras
how?|¿cómo?
where?|¿dónde?
how you get away|cómo te escapas
practice the tap|ensayar
send it|enviar
as a video|en video
copy link|copiar
the link and video can show up to eight turns, names and all.|el enlace y el video pueden mostrar hasta ocho turnos, con nombres y todo.
sound in the video|sonido en el video
come here a second.|ven un segundo.
with sound|con sonido
without sound|sin sonido
the oldest game in the world. you can play it sitting down.|el juego más viejo del mundo. puedes jugar sin levantarte.
play jo’s tap|ver a jo
tag one person|toca a alguien
she teaches PE. fastest in the county. thirty years and nobody’s ever tagged her.|es la profe de educación física. nadie corre más. en treinta años, nadie la ha tocado.
hold a finger on the referee. you didn’t hear it from me.|deja el dedo sobre la profe. yo no te dije nada.
she’s written her own name down. twice.|anotó su propio nombre. dos veces.
just a second…|un segundo…
those shoes look familiar.|esos zapatos me suenan.
skip ahead|saltar
love, {name}.|con cariño, {name}.
for {name}|para {name}
one more look|otra vez
tag. {name}, you’re it.|¡te toqué, {name}! te toca.
i’m {name}|soy {name}
start a new game|otro juego
this link always opens this turn.|este enlace siempre abre este turno.
how it went|qué pasó
in large letters|en letra grande
close|listo
nothing to pass on if you don’t feel like it.|si quieres, el juego termina aquí.
the referee’s notes|apuntes de la árbitra
{who} · {how} · {where} · {way}|{who} · {how} · {where} · {way}
the referee is an ostrich in a red visor with a whistle and a clipboard.|la profe es un avestruz con visera roja, silbato y una tabla para anotar.
a row of little animals goes by, the last one with no name showing.|pasan en fila unos animalitos y el último va sin nombre.
two of them turn to look at each other. same name. same face.|dos se miran. mismo nombre. misma cara.
somebody tries very hard not to laugh and gets away.|alguien se aguanta la risa y se escapa.
the shoes whisper here.|aquí hasta los zapatos susurran.
the moon takes a little longer.|en la luna tarda un poquito más.
the sheet moved first. you saw the shoes.|primero se movió la sábana. viste los zapatos.
they saw you. the referee didn’t. it counts.|te vieron. la árbitra no. vale.
the referee saw absolutely nothing. she’s writing it down.|la árbitra no vio absolutamente nada. lo está anotando.
one hand on the tree.|una mano en el árbol.
you can stay here as long as you like. i’ll sit here with you.|quédate el tiempo que quieras. me siento aquí contigo.
a hand rests on the bark. a ladybug walks onto one finger.|una mano en el tronco. una mariquita se sube a un dedo.
go back|volver
you got her.|¡la tocaste!
she’s it. she’s never been it. she’s asked for a minute to decide what to do with her arms.|le toca. nunca le había tocado. pidió un minuto para ver qué hace con las alas.
the ostrich puts down her clipboard, opens both wings and hugs herself.|la profe deja la tabla, abre las alas y se abraza.
who’s it going to be?|¿a quién le toca?
a nickname for each of you will do.|con un apodo para cada quien basta.
a name, please. up to 12 letters.|escribe un nombre de hasta 12 letras.
no tagging {name} straight back, even under a sheet.|{name} te acaba de tocar. no se vale devolverle el toque, ni bajo la sábana.
no tag-backs. same name, different person?|no se vale devolver el toque. ¿es otra persona con el mismo nombre?
someone else with that name|otra persona con ese nombre
tag the referee|toca a la profe
a shorter nickname will fit the link.|un apodo más corto sí cabe en el enlace.
tap when you like.|toca cuando quieras.
give it a moment. or don’t.|espera un poquito. o no.
tap the shoulder|toca el hombro
there!|¡ahí!
try again|otra vez
edit my tag|cambiar
watch it first|ver antes
ready for {name}.|para {name}.
{who} taps {name} on the shoulder.|{who} le toca el hombro a {name}.
the link lets them play. the video is just to watch.|con el enlace se juega. el video es para ver.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
resume|seguir
paused here.|en pausa.
shh|shhh
come here|ven
a second.|un segundo.
one moment, then try again.|un momento y vuelve a intentar.
nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
cancel · {n}%|parar · {n}%
send or save|compartir
tap to record|grabar
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
tag.mp4|toque.mp4
tag.webm|toque.webm
jo|jo
sol|sol
luz|luz
pip|pip
 `.trim().split('\n').map(s=>s.split('|')),dict=new Map(copy),
 L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 list=(i,n)=>copy.slice(i,i+n).map(a=>a[+es]),
 how=list(0,7),where=list(7,6),way=list(13,4)
if(es){
 function translate(e){
  for(let t of e.childNodes)if(t.nodeType===3&&dict.has(t.data)&&t.data!==dict.get(t.data))t.data=L(t.data)
 }
 document.querySelectorAll('a,button,p,h1,legend,label').forEach(translate)
 for(let e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',L(e.getAttribute('aria-label')))
 new MutationObserver(()=>{
  translate(I);I.querySelectorAll('button').forEach(translate)
  if(!B.hidden)B.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(I,{childList:true,subtree:true})
}
// One turn is [name, disguise, place, tenths of a second, way of getting about].
const sample=[1,L('sol'),[[L('jo'),1,0,26,0]]],
 demo=[1,L('sol'),[[L('pip'),2,2,22,1],[L('luz'),4,3,21,2],...sample[2]]],
 url=x=>location.origin+'/es/comehere/you/#'+G.write(x),
 num=(x,n)=>Number.isInteger(x)&&x>=0&&x<n,
 good=s=>typeof s==='string'&&s.length<=240&&s===clean(s)&&G.letters(s).length<=12&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s),
 valid=x=>Array.isArray(x)&&x.length===3&&x[0]===1&&good(x[1])&&Array.isArray(x[2])&&
 x[2].length>=1&&x[2].length<=8&&x[2].every(r=>Array.isArray(r)&&r.length===5&&good(r[0])&&num(r[1],7)&&num(r[2],6)&&num(r[3],33)&&num(r[4],4))&&url(x).length<=4050,
 final=x=>x[2][x[2].length-1]
let c,noiseTile
const dark='#223042',navy='#123644',leaf='#146458',teal='#158779',mint='#77dbad',cream='#fff3ce',
 white='#fffbee',yellow='#ffd456',gold='#ed9535',red='#df3c2c',coral='#ff7250',wine='#882d36',
 tan='#995431',bark='#703831',blue='#3273b8',aqua='#88ccde',lilac='#8f89be',peach='#ffb277'
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function up(){c.restore()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r)return c.fillRect(x,y,w,h)
 c.beginPath()
 if(c.roundRect)c.roundRect(x,y,w,h,r)
 else{
  r=min(r,w/2,h/2);c.moveTo(x+r,y)
  for(let a of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...a,r)
 }
 c.fill()
}
function oval(f,x,y,w,h=w,r=0){
 c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,tau);c.fill()
}
function p(f,d,n=0){
 let a=new Path2D('M'+d)
 if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function rim(f,d,n=3){p(dark,d,n*2);p(f,d)}
function stroke(f,x,y,X,Y,n){p(f,x+' '+y+'L'+X+' '+Y,n)}
function round(f,x,y,w,h,r=8,n=3){box(dark,x-n,y-n,w+2*n,h+2*n,r+n);box(f,x,y,w,h,r)}
function clip(x,y,w,h){c.beginPath();c.rect(x,y,w,h);c.clip()}
function grad(y,Y,...a){let g=c.createLinearGradient(0,y,0,Y);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
function text(s,x,y,n,w,f=dark,serif=false){
 c.font=serif?'italic bold '+n+'px Georgia,serif':'700 '+n+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.textBaseline='middle';c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y,w)
}
function draw(g,w,h,fn){
 let old=c;c=g
 let W=g.canvas.width,H=g.canvas.height,z=min(W/w,H/h)
 at();c.setTransform(1,0,0,1,0,0);box(navy,0,0,W,H)
 c.lineCap=c.lineJoin='round'
 at((W-w*z)/2,(H-h*z)/2,z);clip(0,0,w,h)
 try{
  fn()
  if(!noiseTile){
   noiseTile=el('canvas');noiseTile.width=noiseTile.height=256
   let q=noiseTile.getContext('2d'),b=q.createImageData(256,256),s=456
   for(let i=0;i<b.data.length;i+=4){
    s=(Math.imul(s,1664525)+1013904223)>>>0
    b.data[i]=b.data[i+1]=b.data[i+2]=s&32768?253:11;b.data[i+3]=s>>>27
   }
   q.putImageData(b,0,0)
  }
  at(0,0,.55);box(c.createPattern(noiseTile,'repeat'),0,0,w/.55,h/.55);up()
 }finally{up();up();c=old}
}
function star(x,y,z=1,f=cream){at(x,y,z);p(f,'0 -11Q1 -1 9 0Q1 1 0 11Q-1 1 -9 0Q-1 -1 0 -11');up()}
function heart(x,y,z=1,f=red){at(x,y,z);p(f,'0 12C-29 -6 -8 -20 0 -7C8 -20 29 -6 0 12');up()}
function daisy(x,y,z,f=white){
 at(x,y,z);for(let j=0;j<7;j++){c.rotate(tau/7);oval(f,0,-7,3.1,6)}
 oval(gold,0,0,4);oval(yellow,-1,-1,2);up()
}
function bolt(x,y,z=1){
 at(x,y,z);p(yellow,'0 -13L-10 3H-1L-4 14L10 -4H3L9 -13Z');up()
}
// Late light. Only the still part of a place is kept between frames.
function sky(){
 box(grad(0,365,'#45a6ba','#a9dfcf','#ffdc89','#ffa569'),0,0,720,475)
 for(let [r,f] of [[112,'#ffda813a'],[83,'#fff4a555'],[66,'#fff1ad']])oval(f,532,123,r)
 for(let [x,y] of [[275,91],[598,185],[109,156],[681,50]]){
  oval('#fff3cbd9',x,y,91,7);oval('#fff4d1',x-20,y-6,30,10);oval('#fff4d1',x+10,y-11,23,14)
 }
 for(let i=0;i<3;i++){at(363+37*i,124-i%2*19,.8);p(leaf,'-14 -4Q-6 -5 0 2Q6 -6 14 -4',2.8);up()}
}
function town(){
 for(let j=0;j<9;j++){
  let x=91*j-18,y=255+28*sin(j*13.7)
  at(x,y)
  box([peach,'#ffe399','#d57550','#ffce83'][j%4],0,0,95,152)
  box(tan,14,-34,12,42);box(cream,12,-37,16,6)
  p(j%2?wine:'#ac5242','-7 4L46 -44L101 4Z');p('#f68a52','-7 4L46 -44L13 4Z')
  for(let i=0;i<3;i++){box(cream,9+28*i,18,18,31);box(blue,11+28*i,19,14,25);box(peach,11+28*i,29,14,2)}
  up()
 }
}
function hedge(y){
 box(leaf,0,y,720,240)
 for(let i=0;i<47;i++){
  let x=i*16,h=y-31*sin(i*5)
  oval(i%2?'#298164':'#37885c',x,h,42,48)
  oval('#76ac53',x,h-21,23,14,-.58)
  oval('#bbcc54',x+9,h-28,12,4,-.56)
  oval(leaf,x,h+32,32,37)
 }
}
function tree(x,y,z){
 at(x,y,z)
 p(bark,'-98 22Q-24 -86 -66 -405L-150 -525L-122 -549L-31 -437L8 -689L50 -629L24 -387Q92 -410 136 -530L160 -517Q121 -351 25 -325Q2 -108 69 12Z')
 p('#bc6434','-35 -418Q-16 -203 -30 -49L-7 -13Q3 -132 6 -288L21 -377Q92 -387 131 -497Q78 -401 6 -405L18 -570Z')
 for(let i=0;i<6;i++)p(i%2?'#582d30':'#e7974e',(-41+10*i)+' -356q14 92 0 166t5 101',3)
 oval(bark,-11,-221,15,28);oval(gold,-10,-224,8,16);oval(tan,-11,-221,5,11)
 for(let j=0;j<18;j++){
  let X=-170+(j%6)*65,Y=-512-floor(j/6)*72+33*sin(j*2.4)
  oval([leaf,'#388754','#629b43'][floor(j/6)],X,Y,77,70)
  for(let k=0;k<10;k++)oval(k%3?'#82b948':'#b6d452',X+k*11-64,Y-35+18*sin(k*9+j),12,5,-.68+k%3*.58)
  if(j%2){oval(red,X+12,Y+32,14,15);oval(peach,X+8,Y+26,5,3,-.65);stroke(bark,X+12,Y+20,X+16,Y+10,3)}
 }
 up()
}
function grass(y){
 box(grad(y,620,'#a5bc44','#f4d066','#92b849','#418154'),0,y,720,620-y)
 for(let j=0;j<150;j++){
  let x=(j*293)%731,v=y+((j*53)%(620-y))
  oval(j%3?'#fff8a981':'#17583e44',x,v,2+j%8,1.8,-.12)
 }
 for(let [x,v] of [[64,499],[612,455],[714,541],[43,607],[389,631],[540,626],[729,611]]){
  for(let j=0;j<13;j++){
   let X=x+j*9-55,Y=v-8-25*abs(sin(j*13))
   oval(j%2?leaf:'#60973a',X,v-9,7,28,sin(j*14)*.82)
   if(j%3===0)daisy(X,Y,.6+j%4*.16,j%2?cream:gold)
  }
 }
}
function garden(){
 sky();town();hedge(324)
 for(let i=0;i<19;i++){
  at(i*42-18,307+sin(i*2.2)*7,1,sin(i*2)*.035)
  box(tan,-1,3,42,136,6);box(i%2?'#da8040':'#e9964d',0,0,38,139,6)
  box('#ffc270',2,1,35,6,3);box('#a45035',11,16,2,64);oval(bark,21,38,3)
  up()
 }
 box('#af5235',0,403,720,21);box('#f5af57',0,403,720,4)
 grass(421);tree(36,485,.78)
 for(let [x,y,z] of [[135,464,.8],[687,422,1.2],[2,464,1.1]]){
  at(x,y,z);p(tan,'-22 -41H22L16 0H-16Z');box(coral,-26,-46,52,11,3)
  for(let j=-2;j<=2;j++){oval(leaf,j*10,-55,8,29,.33*j);daisy(14*j,-70+12*sin(j*2),.91,j%2?yellow:cream)}up()
 }
}
function shelves(library){
 box(grad(0,620,library?'#944433':mint,cream),0,0,720,620)
 for(let k=0;k<3;k++){
  let x=k*256-18
  box(library?'#472836':'#196b68',x,12,247,435)
  for(let j=0;j<4;j++){
   let y=122+100*j
   for(let i=0;i<(library?14:7);i++){
    let n=113*i+137*k+153*j,f=[red,'#ec8256',gold,'#50a790',blue,'#7a91aa',yellow][n%7]
    at(x+7+i*(library?16:33),y,1,library&&n%8===2?.09:0)
    if(library){
     let h=57+n%34
     box(f,0,-h,15,h,2);box('#fff6db55',1,-h,3,h);box(cream,2,-h+7,11,3)
     box(cream,3,-19,9,11);for(let l=0;l<n%5;l++)box(dark,3,-h+16+4*l,9,1.5)
    }else if(j===3){
     for(let l=0;l<3;l++){oval(n%2?coral:gold,13,-16-23*l,17);oval(leaf,20,-32-23*l,8,4,-.5)}
    }else{
     let h=j===1?57:72
     box(f,0,-h,31,h,4);box(cream,0,-h,31,5);box(cream,0,-5,31,4)
     oval(cream,15,-h/2,13,16);oval(red,15,-h/2+2,8);oval(leaf,18,-h/2-6,5,2,-.6)
     box('#fff8de45',4,-h,5,h)
    }
    up()
   }
   box(library?tan:cream,x,y,250,14);box(library?gold:coral,x,y,250,4)
   for(let i=0;i<4;i++)box(library?'#eabf78':yellow,x+12+60*i,y+4,27,8)
  }
 }
 box(grad(430,620,library?'#b57143':'#74c4b4',library?'#f3b66b':'#d3e9bc'),0,431,720,189)
 for(let i=-6;i<=6;i++)stroke('#26353941',360+i*72,431,360+i*146,623,2)
 for(let y of [466,519,598])stroke('#24243342',0,y,720,y,2)
 if(library){oval(wine,345,531,313,59);oval(gold,345,531,296,51);oval('#ae4937',345,531,288,47)}
 for(let x of [112,584]){
  stroke(dark,x,0,x,71,5);oval('#ffec926b',x,98,101,95);oval(cream,x,102,29)
  at(x,93);rim(library?leaf:red,'-62 5Q-34 -52 0 -47Q42 -44 62 5Z');box(yellow,-62,4,124,8);up()
 }
}
function beach(){
 sky()
 box(grad(273,455,blue,'#37b9b7',mint),0,273,720,191)
 for(let i=0;i<62;i++)oval(cream,i*77%750,278+i*19%164,i%14+3,1.8)
 at(129,277,.92);p(cream,'-28 1L-14 -156H14L28 1Z');p(red,'-22 -60L-19 -99H19L22 -60Z')
 box(navy,-23,-172,46,27);box(yellow,-17,-168,34,15);p(red,'-29 -172L0 -201L29 -172');up()
 oval(leaf,130,275,96,13)
 p(cream,'0 409Q112 381 276 418T720 399V620H0Z')
 p('#f2c57b','0 427Q112 396 276 435T720 413V620H0Z')
 for(let i=0;i<110;i++)oval(i%3?cream:tan,i*113%719,449+i*17%170,i%5+1,1.2)
 at(615,460,1,.19);stroke(tan,0,0,0,-244,9)
 for(let i=0;i<6;i++)p(i%2?cream:red,'0 -249Q'+(i*32-107)+' -234 '+(i*49-147)+' -142q25 29 50 0Z')
 up()
}
function bus(){
 sky();town()
 for(let x of [0,239,478,717]){box(navy,x-9,31,20,320);box('#68bcad',x-5,70,8,251)}
 box(teal,0,0,720,60);box(yellow,0,54,720,6);box(navy,0,308,720,242)
 box('#799c98',0,471,720,149)
 for(let i=0;i<17;i++)stroke('#15343855',0,480+i*9,720,480+i*9,2)
 for(let i=0;i<6;i++){
  let x=120*i
  round(wine,x+2,277,111,118,20);box(coral,x+6,281,103,89,17)
  for(let j=0;j<12;j++)oval(gold,x+18+25*(j%4),301+25*floor(j/4),4,7,.55)
  round(red,x-2,376,119,32,10);box(gold,x+21,420,77,8)
  at(x+48,0);stroke(bark,0,50,0,103,10);p(cream,'0 95L-21 134H21Z',9);up()
 }
 for(let x of [42,643]){box(gold,x,18,12,477);box(yellow,x+3,22,4,469)}
}
function moon(){
 box(grad(0,454,'#142347','#383e78','#a487ad'),0,0,720,489)
 for(let i=0;i<135;i++)star(i*177%719,i*71%391,.08+(i%7===0?.48:.1))
 at(512,129,1,.43);oval(aqua,0,0,76);oval(blue,0,0,70)
 p(mint,'-62 -26Q-26 -78 -4 -47L15 -17L-19 7L-47 0Z M-13 12L39 24L34 40L-11 65Z M20 -50L42 -43L65 -9L46 -3Z')
 p('#fff8','-63 -6Q-6 -25 58 -22M-46 42L18 35',6);up()
 p('#736990','0 420L121 276L213 358L327 245L490 387L645 271L720 340V550H0Z')
 oval('#c3bed9',343,629,701,267)
 for(let i=0;i<24;i++){
  let x=i*109%720,y=410+((i*73)%218),r=12+i%5*11
  oval(cream,x,y,r,r*.33);oval(lilac,x,y-4,r,r*.3);oval('#76699c',x-3,y-6,r*.83,r*.17)
 }
}
let scenery,locationId
function background(k){
 if(!scenery||locationId!==k){
  let old=c
  scenery??=el('canvas');scenery.width=1440;scenery.height=1240
  c=scenery.getContext('2d');c.scale(2,2);c.lineCap=c.lineJoin='round'
  ;[garden,()=>shelves(false),()=>shelves(true),beach,bus,moon][k]()
  c=old;locationId=k
 }
 c.drawImage(scenery,0,0,720,620)
}
// The referee occupies the last quarter of the stage. Her feet stay put.
function shoe(x,y,r,f=red,z=1,dir=1){
 at(x,y,z*dir,r,z)
 rim(f,'-20 -26H7Q10 -15 28 -13Q40 -10 39 0L-21 1Z')
 p(white,'14 -18Q39 -15 38 -3H16Z')
 round(cream,-23,-5,63,9,4,2)
 for(let i=0;i<3;i++)stroke(cream,2+i*6,-21+i*2,-4+i*6,-15+i*2,3)
 up()
}
function board(x,y,z,r){
 at(x,y,z,r)
 round(tan,-42,-54,84,108,8)
 box(cream,-35,-47,70,94,3)
 round(aqua,-18,-60,36,18,4,2)
 for(let i=0;i<4;i++){
  let v=-25+i*17
  box(i===3?coral:blue,-26,v,10,10)
  box('#698181',-10,v+4,33,2)
  if(i<3)p(leaf,'-28 '+v+'l7 7 11 -12',3)
 }
 up()
}
function referee(t,joy=0,blow=0,base=false){
 at(617,596,.98)
 let elated=E(joy/.7),hug=E((joy-2)/.8),bob=sin(t*3)*2-7*elated*abs(sin(joy*6))*(1-hug)
 oval('#162b3455',-5,0,82,12)
 for(let j of [-1,1]){
  let X=j*24
  stroke(dark,X,-29,X,-84,15);stroke(peach,X,-29,X,-84,10)
  round(cream,X-10,-44,20,27,4,2);box(red,X-9,-40,18,4)
  shoe(X,-6,.03,red,.88,j<0?-1:1)
 }
 at(0,bob)
 let neck='-7 -108C53 -119 17 -204 -6 -227'
 p(dark,neck,33);p(peach,neck,25);p('#ffe0a5','-9 -109C39 -125 17 -203 -11 -227',6)
 for(let i=0;i<3;i++){
  at(45,-86,1,-.39*i);oval(dark,25,-14,34,14,-.32);oval(cream,38,-18,14,9,-.3);up()
 }
 oval(dark,0,-93,62,52);oval('#35425a',2,-96,54,43)
 rim(teal,'-51 -121Q-24 -163 26 -139Q63 -121 54 -78Q4 -49 -55 -75Z')
 p(mint,'-43 -123Q-19 -146 16 -135L-7 -113Z')
 p(cream,'-49 -85Q-15 -65 49 -87',6);p(yellow,'-44 -78Q-9 -61 46 -81',3)
 stroke(dark,1,-131,-6,-74,3);heart(21,-110,.62,yellow)
 // The lanyard becomes quite taut on a foul.
 let whistle=E(blow)
 p(wine,'-27 -134L'+(-21-45*whistle)+' '+(-85-126*whistle)+'L21 -138',4)
 at(-19-49*whistle,-88-129*whistle,.86,-.4*whistle)
 round(yellow,-26,-5,30,10,2,2);oval(dark,3,0,12);oval(gold,3,0,9);oval(cream,1,-2,4);up()
 let down=E(joy/.62)
 at(-44-19*down,-88+65*down,.86,-.19+1.52*down)
 board(0,0,1,0);up()
 for(let j of [-1,1]){
  let wave=(1-hug)*elated,angle=wave*(1.52+.94*sin(joy*11+j)) + hug*2.34
  at(41*j,-115,j,0,1)
  at(0,0,1,(j<0?.22:-.43)-angle)
  if(hug) {up();at(0,0,1,mix(0,1.13,hug))}
  rim('#35425a','-13 0Q8 -21 25 11Q37 44 20 63L12 55L6 66L-5 52Q-19 21 -13 0Z')
  p(cream,'-9 37L1 47L9 38L18 47L26 35Q24 52 20 59L12 52L6 62Z')
  p('#77889a','1 4Q17 13 16 32',3);up();up()
 }
 at(-8,-230-9*elated,1,-.09+.042*sin(t*2)+.19*hug)
 for(let i=-1;i<=1;i++){at(5,-42,1,i*.57);oval(dark,0,-9,8,20);up()}
 oval(dark,0,0,52,48);oval(peach,0,-1,48,44);oval('#ffdfaf',-7,4,37,36)
 oval(coral,29,16,12,7)
 for(let i of [-1,1]){
  at(-13+21*i,-3)
  oval(dark,0,0,23,26);oval(white,0,0,19,22)
  if(elated>.49||t%5.4>5.22) p(dark,'-10 2Q0 -10 10 2',4)
  else{oval(dark,-6+3*sin(t),2,7,11);oval(white,-8+3*sin(t),-2,2.8)}
  p(dark,'-18 -8Q-16 -20 -6 -21',2)
  up()
 }
 p(dark,'30 -4L46 -10',5)
 rim(gold,'-54 23Q-19 11 5 26Q-9 58 -42 39Z')
 if(elated>.45)p(wine,'-45 25H0Q-22 53 -45 25Z')
 rim(yellow,'-66 23Q-46 6 -29 11Q-2 12 4 25Q-26 21 -66 23Z',2.6)
 oval(tan,-33,15,3,2)
 at(0,-34,1,.07)
 round(red,-43,-14,89,19,6);box(coral,-42,-13,83,6,3)
 rim(red,'35 1Q-58 17 -85 2Q-79 -12 -34 -8L35 -6Z')
 p(peach,'-72 -2Q-51 -9 -19 -5',3);star(20,-6,.78);up()
 if(whistle>.25)for(let i=-1;i<=1;i++)stroke(yellow,-87,20+i*12,-112,20+i*24,5)
 up()
 if(elated>.25)for(let j=0;j<4;j++){
  let u=(joy*.56+j*.25)%1
  at((j%2?-1:1)*(71+13*sin(u*6)),-139-144*u,sin(PI*u))
  heart(0,0,1.2,j%2?red:yellow);up()
 }
 up();up()
}
function paw(x,y,z=1,r=0){
 at(x,y,z,r)
 rim('#fba968','-290 -52L-133 -48Q-101 -64 -66 -53Q-33 -47 -39 -32L-12 -29C21 -29 25 -4 -5 2L-47 8Q-29 17 -45 28Q-34 39 -55 47Q-56 66 -95 57L-149 43H-290Z',4)
 p('#ffd39a','-123 -39Q-68 -65 -45 -37L-65 -31L-7 -23Q5 -22 6 -15H-75L-121 -6Z')
 p('#bc5835','-69 6L-46 8M-76 26L-47 28M-85 43L-58 47',3)
 round(red,-401,-62,255,115,17,4);box(coral,-398,-56,243,29,12)
 round(cream,-181,-63,48,119,9,4)
 for(let i=0;i<2;i++)box(teal,-170+i*15,-62,7,117)
 up()
}
function baseScene(t){
 garden()
 at(276,620,1.73);tree(0,0,1);up()
 at(242,220,1,-.17);heart(0,0,3.6,'#f2aa60');heart(0,0,2.9,bark);up()
 paw(252,342,1.25,.21)
 at(135+98*E(t/4),243+53*E(t/4)+2*sin(t*8),1,.34)
 oval(dark,0,0,15,12);oval(red,-3,-1,12,11);oval(dark,11,1,7)
 for(let i of [-1,1]){oval(dark,-5,i*5,2.7);stroke(dark,15,0,21,i*7,2)}
 up()
 referee(t)
}
function animal(s){
 let n=17
 for(let a of nameKey(s))n=(Math.imul(31,n)+a.codePointAt(0))>>>0
 return n
}
function face(n,t,look){
 let fur=[gold,'#b7aaae','#b65d40','#eee1ba'][n%4]
 at(0,0,look?-1:1,-.06,1)
 for(let j of [-1,1]){
  at(23*j,-28,1,j*.27)
  let h=n%4===3?34:16
  if(n%4===0){
   rim(fur,'-13 5Q-19 -8 -7 -24L16 3Z')
   p(coral,'-10 -3L-7 -16L6 -1Z')
  }else{oval(dark,0,0,17,h);oval(fur,0,0,14,h-3);oval(coral,0,0,8,h-9)}
  up()
 }
 oval(dark,0,0,45,40);oval(fur,0,-1,42,36)
 oval(cream,12,14,28,18);oval(coral,-19,12,9,5)
 for(let i of [-1,1]){
  let X=13+i*14
  if(t%3>2.83)p(dark,(X-6)+' -2q6 -5 12 0',3)
  else{oval(dark,X,-3,5,7);oval(white,X+1,-6,1.8)}
 }
 oval(dark,21,8,7,5)
 p(dark,'21 12Q21 24 8 17',2.6)
 for(let j of [-1,1])p(dark,(-8+j*29)+' 14l'+(j*15)+' -4',2)
 up()
}
function news(t,look){
 at(0,-114,1,.04*sin(t*6))
 rim('#fff1ca','-66 -62L-4 -55L66 -66V57L-1 66L-66 56Z')
 p('#d4d1b4','0 -53L64 -64V55L0 64Z')
 for(let j of [-1,1]){
  at(32*j,0,1,-j*.073)
  box(blue,-24,-51,49,10);box(tan,-24,-37,48,3)
  oval(dark,0,-13,18,17);oval(white,1,-13,12,11);oval(dark,look?-5:6,-12,6,8);oval(cream,look?-4:7,-16,2)
  for(let i=0;i<6;i++)box('#8b8263',-23,8+i*7,i%3?45:36,3)
  up()
 }
 up()
}
function shade(t){
 at(0,-140,1,-.06+.05*sin(8*t))
 stroke(dark,42,-3,42,63,3);oval(red,42,65,7)
 oval(dark,0,-37,10);oval(gold,0,-38,7)
 rim(yellow,'-42 -37H42L70 36Q0 46 -70 36Z')
 for(let i=-2;i<=2;i++)p(i%2?'#ffab30':'#ffdf75',(i*15-6)+' -34L'+(i*24-10)+' 33h17L'+(i*15+3)+' -34Z')
 box(red,-67,26,134,7,3)
 for(let i=-2;i<=2;i++)oval(coral,i*25,37,12,7)
 up()
}
function letter(){
 at(0,-93,1,-.1)
 round(cream,-67,-43,134,86,3)
 for(let i=0;i<9;i++)for(let j of [-1,1])box(i%2?blue:red,-64+i*14.6,j*37-3,10,6)
 p(gold,'-61 -33L0 8L61 -33M-61 32L-13 1M61 32L13 1',2)
 heart(0,7,1.14)
 box(blue,33,-30,23,27);star(44,-16,.86)
 up()
}
function cloth(t,look){
 at(0,-171,1,-.04)
 let dx=11*sin(8*t)
 rim(white,'-42 25Q-40 -16 -6 -16Q37 -16 47 20L55 122Q30 138 0 125Q-24 119 -48 132L'+(-68+dx)+' 125Z')
 p('#beddd5','-41 36Q-29 102 -15 122L-46 129L'+(-65+dx)+' 123Z')
 p(aqua,'-55 111Q-36 123 -14 114T52 115',4)
 for(let j of [-1,1])oval(dark,(look?-13:13)+15*j,36,6,9)
 up()
}
function barrow(t){
 rim(red,'-84 -98H86L60 -46H-55Z')
 p(coral,'-74 -92H79L74 -79H-66Z');round(gold,-85,-100,175,9,4)
 stroke(dark,-54,-46,-102,-115,8);stroke(dark,25,-46,60,-20,9)
 stroke(tan,-102,-115,-122,-115,12)
 wheel(60,-23,23,t)
}
function wheel(x,y,z,t){
 at(x,y,z/40,t*6)
 oval(dark,0,0,40);oval(cream,0,0,34);oval(blue,0,0,30)
 for(let i=0;i<9;i++){c.rotate(tau/9);box(aqua,-1,-30,2,29)}
 oval(gold,0,0,9);up()
}
function runner(r,x,y,z,t,stride=1,look=false,bib=true,skip=false,recognize=false){
 let [s,k,,,way]=r,n=animal(s),f=[red,teal,blue,'#a63d5e'][(n>>>3)%4],u=t*13
 let step=sin(u)*stride,bob=abs(step)*8
 at(x,y,z)
 if(k===3&&!skip&&way!==1){
  stroke(dark,-41,-66,-80,-18,12);wheel(-80,-19,17,t*stride)
 }else if(way!==1){
  for(let j of [-1,1]){
   let X=j*(13+step*25),Y=-6-max(0,j*cos(u))*stride*24
   p(dark,(j*16)+' -58Q'+(j*15+16)+' -32 '+X+' '+Y,18)
   stroke(cream,X,Y-19,X,Y-8,11)
   shoe(X,Y,.3*j*step,red,.72)
  }
 }else{
  round(blue,-47,-57,88,16,5);stroke(dark,-38,-49,-47,-102,10)
  stroke(dark,-24,-42,46,-28,16);shoe(58,-17,.18,red,.75)
  wheel(46,-11,12,t*stride)
 }
 at(0,-bob,1,.04*step)
 if(way===3){
  at(19,2,1.15);round(leaf,-32,-75,66,47,22)
  at(20,-92,.81);face(n+1,t,false);up();up()
 }
 if(way===2){
  at(51,-81,1,.25*step)
  p(dark,'-14 6Q-10 -13 2 -5L5 80',9);p(gold,'-14 6Q-10 -13 2 -5L5 80',4)
  box(dark,0,73,12,10,3);up()
 }
 if(way===3){
  stroke(dark,-16,-116,-37,-70,21);shoe(-40,-70,.13,red,.67)
  round(f,-45,-147,69,48,22)
 }else round(f,-36,-113,73,75,26)
 at(6,way===3?-166:-136,1,.1*step);face(n,t,look);up()
 p(yellow,'-27 -112Q-55 -125 -87 '+(-114+step*12)+'L-71 -99L-92 -94Q-47 -106 -27 -97Z')
 round(yellow,-36,-111,72,12,6,2)
 if(!skip){
  if(k===1)cloth(t,look)
  if(k===2)news(t,look)
  if(k===3)barrow(t*stride)
  if(k===4){
   shade(t)
   if(look||recognize)for(let i of [-1,1]){oval(white,-15+i*13,-138,10,12);oval(dark,(look?-20:-10)+i*13,-138,5,7)}
  }
  if(k===6)letter()
 }
 for(let j of [-1,1]){
  let X=j*(45-10*step),Y=-66+21*step*j
  if(way===2&&j===1){X=48;Y=-81}
  if(k===2){X=j*61;Y=-92}
  if(k===0&&stride<.1&&j===1){X=58;Y=-123}
  p(dark,(j*27)+' -94Q'+j*41+' -93 '+X+' '+Y,18)
  p(f,(j*27)+' -94Q'+j*41+' -93 '+X+' '+Y,12)
  oval(dark,X,Y,13);oval(peach,X,Y,10)
 }
 up()
 if(way===1)wheel(-19,-39,39,t*stride)
 if(bib){
  at(-6,way===1?-84:-72-bob,1,-.07)
  let letters=G.letters(s),w=min(158,max(82,18+letters.length*19))
  let rows=[s]
  c.font='700 27px Jost,system-ui,sans-serif'
  if(c.measureText(s).width>w-10){
   if(s.includes(' ')){
    let best=Infinity
    letters.forEach((v,i)=>{
     if(v!==' ')return
     let pair=[letters.slice(0,i).join(''),letters.slice(i+1).join('')]
     let widest=max(...pair.map(t=>c.measureText(t).width))
     if(widest<best){rows=pair;best=widest}
    })
   }else if(/^[\p{Script=Hangul}\p{Script=Han}\p{Extended_Pictographic}]/u.test(s)&&!/\p{Script=Arabic}/u.test(s)){
    let m=ceil(letters.length/2)
    rows=[letters.slice(0,m).join(''),letters.slice(m).join('')]
   }
  }
  let two=rows.length===2
  round(white,-w/2,two?-28:-19,w,two?56:38,5,2.7)
  rows.forEach((v,i)=>text(v,0,two?i*25-13:-1,two?23:27,w-10))
  up()
 }
 up()
}
function peg(x,y,r){
 at(x,y,1,r);round(gold,-5,-16,10,32,2,2);box(yellow,-4,-14,4,28)
 oval(dark,0,-1,4);oval(cream,0,-1,2);up()
}
function laundry(t,breeze=0,poster=false){
 p(bark,'-20 86Q350 247 752 70',5);p(cream,'-20 84Q350 245 752 68',1.8)
 for(let i of [-1,1]){
  at(117+i*27,130+i*6,.87,.1*sin(2*t)-.12)
  rim(i<0?coral:yellow,'-17 0H17V78Q49 90 35 111Q12 125 -14 108Z')
  for(let j=0;j<3;j++)box(cream,-17,9+j*17,34,7)
  peg(1,0,.09);up()
 }
 at(621,121,1,.08*sin(2*t))
 rim(teal,'-39 0H39L73 46L46 65L36 52V131H-42V58L-54 66L-77 42Z')
 for(let i=0;i<5;i++)box(mint,-39,17+i*23,73,8)
 heart(14,52,1.17,red);peg(-31,4,.13);peg(33,-9,.12);up()
 let w=poster?216:172,wind=10*sin(1.64*t)+48*breeze,h=(poster?214:278)+5*cos(t*1.3)-28*abs(breeze)
 at(353,161,1,-.015)
 let d=(-w)+' -14Q0 13 '+w+' -23L'+(w+wind)+' '+h+'q-57 23 -126 6Q-15 '+(h-16)+' '+(-w+wind)+' '+(h+8)+'Z'
 p('#79423544',d,7);p(grad(0,h,cream,white,'#fffeea','#e2eee1'),d)
 p('#b1d5cc66',(-w)+' -12q42 20 49 8L'+(-w+wind+72)+' '+(h-7)+'L'+(-w+wind)+' '+(h+6)+'Z')
 p('#b9d5d052',(w-7)+' -15L'+(w-27+wind)+' '+(h-12)+'L'+(w+wind-2)+' '+h+'Z')
 for(let j=0;j<2;j++){
  let s=h-j*9-10
  p('#58a5a3',(-w+wind+2)+' '+s+'q88 -19 185 -3T'+(w+wind-2)+' '+(s-5),3)
 }
 for(let j of [-1,1])peg(j*(w-12),j===1?-19:-9,j*.1)
 up()
}
function flutter(t,power){
 for(let i=0;i<7;i++){
  let a=t*1.25+.9*i
  oval(cream,90+i*88+16*sin(a)+power*15,277+122*sin(a*.8+i),2+i%2)
 }
}
function tapHand(dt){
 let a=E((dt+.92)/.92)-E((dt-.18)/.73)
 if(a<=0)return
 paw(-40+378*a,369-65*a+6*sin(PI*a),.94,-.075)
 let b=K(dt/.81)
 if(b>0&&b<1){
  at(351,293);c.globalAlpha*=.76*sin(PI*b)
  c.beginPath();c.arc(0,0,14+48*E(b),0,tau);c.strokeStyle=cream;c.lineWidth=4;c.stroke()
  up()
 }
}
function timing(x,film=false){
 let r=final(x),n=x[2].length,space=r[2]===5,lead=space?3.2:1.8
 let march=n===1?0:3.65+(n-1)*.89
 let ready=lead+march,hit=ready+1.32+r[3]/15+(space?1.45:0)
 return {ready,hit,end:hit+(space?5.9:4.4),lead,march}
}
function parade(x,t){
 let a=x[2]
 a.forEach((r,i)=>{
  let u=(t-i*.89)/(a.length===1?2.95:3.65)
  if(u<0||u>1)return
  let X=-102+924*u
  let seen=a.findIndex((v,j)=>j>i&&same(v[0],r[0]))
  let turn=seen>=0&&u>.46&&u<.87
  let again=a.slice(0,i).reverse().findIndex(v=>same(v[0],r[0]))
  if(again>=0&&u>.15&&u<.63){
   let v=E((u-.15)/.1)-E((u-.53)/.1)
   heart(X+43,325+5*sin(t*8),v,red)
   if(again>0&&u>.32){
    // The earlier self has to lean back into the picture to see this one.
    at(790-122*v*E((u-.32)/.09),207,.89);face(animal(r[0]),t,true);up()
   }
  }
  let Y=547+6*sin(9*u)
  oval('#18263b42',X,Y,67,9)
  runner(r,X,Y,.96,t+i,1,turn,i<a.length-1,false,again>=0&&u>.15&&u<.63)
 })
}
function scene(x,t,film=false,practice=false){
 let r=final(x),[,k,l,d]=r,{ready,hit,lead,march}=timing(x,film)
 let dt=t-hit,before=t-ready,early=d<13,slow=l===5?1.64:1
 let sheet=l===0||k===1,active=before>-.86&&dt<=.21,back=dt>.21
 let peek=E((before+.73)/1.08),breeze=active?sin(before*5)*(early?.86:.26)*peek:0
 background(l)
 let hiding=k===1||k===2||k===3||k===4||k===6
 if(film&&k===1&&!active&&t<lead){
  let peek=E((t-.10)/.38)-E((t-lead+1.29)/.38)
  runner(r,341,389+85*peek,.93,t,.24,false,false,true)
 }
 if(sheet&&(!active||k!==1))laundry(t,breeze)
 if(active){
  if(k===1){
   let Y=401+76*peek
   runner(r,341+22*sin(before*4),Y,.93,t,.48,false,false,true)
   laundry(t,breeze)
  }else{
   let u=E((before+.7)/max(1.4,hit-ready+.36))
   let X=k===5?mix(13,341,u):k===0?mix(776,350,u):mix(-104,334,peek)
   let z=k===5?.19+.94*u:.93
   let y=484+14*sin(PI*u)-(k===5?165*(1-u):0)
   if(k===6){
    at(X,y,1,(-.27+sin(5*t)*.06)*(1-u));letter();up()
    if(u>.54)runner(r,X,y,E((u-.54)/.3),t,.2,false,false)
   }else runner(r,X,y,z,t,k===5?1:hiding?.18:.43*(1-E((u-.64)/.28)),false,false)
  }
 }
 if(march&&t>=lead&&t<ready&&!practice)parade(x,t-lead)
 if(back&&dt<3.75*slow){
  let u=K((dt-.21)/(3.45*slow)),jump=sin(PI*K((u-.16)/.65))
  let X=309+540*u,Y=494-136*u-157*jump,z=1.06-.52*u
  oval('#112a3439',X,493-58*u,49*z,8)
  if(l===0&&u>.48){
   at();clip(0,0,720,311);runner(r,X,Y,z,t/slow,1,false);up()
  }else runner(r,X,Y,z,t/slow,1,u<.09,true)
 }
 if(l===0||l===3)flutter(t,breeze)
 at()
 if(!practice)c.globalAlpha*=E(dt/.85)
 referee(t,0,dt>2.68*slow&&dt<3.52*slow?sin(PI*(dt-2.68*slow)/(.84*slow)):0)
 up()
 if(l===2&&dt>.18&&dt<2.59){
  at(178,500,1,-.12);round(cream,-53,-27,106,54,24);text(L('shh'),0,-2,29,81,leaf,true);up()
 }
 if(!practice)tapHand(dt)
 if(early&&active&&before>-.26&&dt<-.15){
  let z=E((before+.26)/.18)*E((-dt-.15)/.17)
  for(let j of [-1,0,1])star(306+j*66,232+abs(j)*26,z*1.72,yellow)
 }
}
function poster(g){
 draw(g,800,420,()=>{
  at(0,-112,800/720);background(0);up()
  at(0,-125,1.05);laundry(1,0,true);up()
  at(372,148,1,-.022)
  text(L('come here'),0,-35,78,374,wine,true)
  text(L('a second.'),0,46,83,378,navy,true)
  up()
 })
}
function movie(g,t,x){
 if(g.canvas.width>g.canvas.height)return poster(g)
 let {hit}=timing(x,true),r=final(x)
 draw(g,720,900,()=>{
  at(0,110);clip(0,0,720,620);scene(x,t,true);up()
  box(yellow,0,103,720,7);box(yellow,0,730,720,7)
  text(L('para {name}',{name:iso(x[1])}),360,48,48,630,cream,true)
  if(t<hit)text(L('come here a second.'),360,815,58,650,cream,true)
  else{
   text(L('tag. you’re it.'),360,785,61,642,yellow,true)
   text(L('con cariño, {name}.',{name:iso(r[0])}),360,856,45,630,cream)
  }
 })
}

// A heel and a sole land a little apart. In the library, even the sole whispers.
function score(x,film=false,cue='',ctx=null){
 let rate=48000,{hit,lead,march,end}=timing(x,film),l=final(x)[2],soft=l===2?.31:1,slow=l===5?1.64:1
 let n=rate*(cue?1:ceil(end))
 let b=ctx?ctx.createBuffer(1,n,rate):new AudioBuffer({sampleRate:rate,length:n,numberOfChannels:1})
 let a=b.getChannelData(0),seed=719
 function sound(t,d,hz,bend,level,air=0,fall=0,waver=0,cut=.28){
  let ph=0,low=0,mid=0
  for(let i=0,j=Math.round(rate*t);i<d*rate&&j<a.length;i++,j++){
   let u=i/(rate*d)
   seed=(1664525*seed+1013904223)>>>0
   low+=cut*(seed/2147483648-1-low);mid+=.036*(low-mid)
   ph+=tau*(hz+bend*u+waver*sin(5*u))/rate
   let env=fall?min(1,i/170,(1-u)*12)*exp(-fall*u):sin(PI*u)**2
   a[j]+=level*env*((1-air)*sin(ph)+air*(low-mid))
  }
 }
 function step(t,v){
  sound(t,.137,137,-73,.155*v,.36,5)
  sound(t+.027,.11,475,-263,.18*v,.9,4,0,.76)
 }
 function whistle(t,v){
  for(let i of [0,.185]){
   sound(t+i,.19,790,-65,.032*v,.25,0,23)
   sound(t+i,.18,1185,-90,.009*v,.35,0,34)
  }
 }
 function touch(t){
  sound(t,.21,347,-72,.078*soft,.33)
  sound(t+.028,.23,493,-49,.041*soft,.39)
 }
 if(cue){touch(.02);return b}
 if(l===0||l===3){
  sound(.25,2.5,0,0,.072,1,0,0,.13)
  for(let t of [.55,.76])sound(t,.162,1212,685,.026,.1,0,112)
 }
 if(march)for(let i=0;i<(march-.3)/.225;i++)step(lead+.18+i*.225,.42*soft*(1+.24*sin(i*7)))
 sound(hit-1.39,.82,0,0,.16,1,0,0,.15)
 sound(hit-.94,.63,0,0,.065,1,0,0,.57)
 touch(hit)
 // A held-in laugh, then three breathy vowels.
 for(let [t,f,v] of [[-.71,348,.52],[.29,395,1],[.53,361,.9],[.78,332,.65],[1.05,285,.36]]){
  sound(hit+t-.047,.18,0,0,.1*v*soft,1)
  for(let i=1;i<=5;i++)sound(hit+t,.196,i*f,-76*i,.047*v*soft*[0,1,.69,.16,.23,.08][i],.11,0,31*i)
 }
 for(let i=0;i<12;i++)step(hit+(.21+i*.225)*slow,(.46-.031*i)*soft)
 whistle(hit+2.83*slow,soft)
 if(l===2)sound(hit+1.35,.88,0,0,.113,1,0,0,.9)
 for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*2.3)             // loud enough for a phone
 return b
}
let ac,muted=true
function hush(){G.close(ac);ac=null;G.loud(false)}
function mute(v,retry=false){
 muted=v;if(v)hush()
 S.setAttribute('aria-pressed',String(!v))
 S.textContent=L(retry?'retry sound':v?'sound off':'sound on')
}
function playSound(x,offset=0,cue=''){
 if(muted||away||job)return
 hush()
 try{
  G.loud(true)
  let a=ac=new(window.AudioContext||window.webkitAudioContext)(),s=a.createBufferSource()
  let fail=()=>{if(ac===a)mute(true,true)}
  let running=false
  a.onstatechange=()=>{
   if(a.state==='interrupted'||a.state==='closed'||running&&a.state==='suspended')fail()
  }
  let opening=a.resume()
  opening.catch(fail)
  s.buffer=score(x,false,cue,a);s.connect(a.destination)
  s.onended=()=>{if(ac===a)hush()}
  opening.then(()=>{
   if(ac!==a||away||overlay||job||muted)return
   if(a.state!=='running')return fail()
   let start=cue?0:max(offset,elapsed)
   if(start>=s.buffer.duration)return hush()
   running=true
   let at=a.currentTime
   s.start(at,start)
   setTimeout(()=>{if(a.currentTime<=at+.01)fail()},650)
  }).catch(fail)
  setTimeout(()=>{if(!running)fail()},1200)
 }catch{mute(true,true)}
}

// The link is the entire game. A rehearsal never changes the history we received.
let incoming,draft,playing,mode,here,away=false,job,file,prepared,raf,last,elapsed=0,
 overlay='',restTime=0,paused=false,hold,selection=[1,0,0],foul=0
const form=$('form'),from=$('#from'),to=$('#to'),main=$('section'),rest=$('#rest'),
 active=()=>mode==='play'||mode==='preview'||mode==='proof',
 press=(b,v)=>b.setAttribute('aria-pressed',String(v)),
 line=s=>set('#line',s),alt=s=>C.setAttribute('aria-label',s),
 focusTop=e=>{e.focus({preventScroll:true});window.scrollTo(0,0)}
const bar=$('header')
function measure(){document.documentElement.style.setProperty('--bar',Math.ceil(bar.getBoundingClientRect().height)+'px')}
if(window.ResizeObserver)new ResizeObserver(measure).observe(bar)
else addEventListener('resize',measure)
measure()
function button(label,go,hot=false,foot=false){
 let b=el('button');b.type='button';b.textContent=dict.has(label)?L(label):label
 b.className=hot?'hot':foot?'link':'';b.onclick=go
 $(foot?'#foot':'#buttons').append(b);return b
}
function small(s){let a=el('p');a.textContent=dict.has(s)?L(s):s;$('#foot').append(a)}
let tagged=false
function lore(){
 if(tagged){small('she’s written her own name down. twice.');return}
 small('she teaches PE. fastest in the county. thirty years and nobody’s ever tagged her.')
 small('hold a finger on the referee. you didn’t hear it from me.')
 for(let a of Array.from($('#foot').children).slice(-2))a.dataset.story=''
}
function header(){
 let secret=mode==='door'||mode==='play'&&!revealed
 let base=$('#base')
 base.hidden=overlay==='base'
 S.hidden=base.hidden||mode==='door'
 base.textContent=L(secret?'stop here':'i’m on base')
 base.setAttribute('aria-label',L(secret?'stop here':'i’m on base. stop here.'))
 R.hidden=!!overlay||secret||active()
}
let revealed=false
function screen(name,head,sub='',top=true){
 cancelAnimationFrame(raf);release();hush()
 elapsed=foul=0;paused=false;mode=name
 main.hidden=false;rest.hidden=true;overlay='';revealed=false;header()
 for(let s of ['#buttons','#foot','#status'])$(s).replaceChildren()
 B.value='';B.hidden=true;file=prepared=null;F.textContent=L('as a video')
 form.hidden=name!=='make';show('#out',name==='ready');show('#continue',false)
 C.className=name==='practice'?'practice':''
 set('h1',head);line(sub)
 if(top)focusTop($('h1'))
}
function desc(r){return L('{who} · {how} · {where} · {way}',{who:iso(r[0]),how:how[r[1]],where:where[r[2]],way:way[r[4]]})}
function description(x){
 let r=final(x),a=[L('the referee is an ostrich in a red visor with a whistle and a clipboard.')]
 if(x[2].length>1)a.push(L('a row of little animals goes by, the last one with no name showing.'))
 a.push(...x[2].map(desc))
 if(x[2].some((v,i)=>x[2].slice(0,i).some(w=>same(v[0],w[0]))))a.push(L('two of them turn to look at each other. same name. same face.'))
 if(r[2]===2)a.push(L('the shoes whisper here.'))
 if(r[2]===5)a.push(L('the moon takes a little longer.'))
 if(r[1]===1&&r[4]===0)a.push(L('the sheet moved first. you saw the shoes.'))
 a.push(L('{who} le toca el hombro a {name}.',{who:iso(r[0]),name:iso(x[1])}),L('somebody tries very hard not to laugh and gets away.'))
 return a.join('\n\n')
}
function notes(x){
 button('how it went',()=>{
  G.bigger(L('the referee’s notes')+'\n\n'+description(x))
  let d=$('#bigger')
  d.setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'))
  if(!d.querySelector('.tree')){
   let b=el('button');b.type='button';b.className='tree';b.textContent=L('i’m on base')
   b.setAttribute('aria-label',L('i’m on base. stop here.'))
   let row=el('div');row.className='row'
   b.onclick=()=>{d.close();restHere('base')}
   row.append(d.querySelector('button'),b);d.append(row)
  }
  let words=d.querySelector('p')
  words.scrollTop=0;words.focus({preventScroll:true})
 },false,true)
}
function paint(){
 if(away||job)return
 draw(C.getContext('2d'),720,620,()=>{
  if(overlay==='base')return baseScene(calm.matches?4:restTime)
  if(overlay==='joy'){
   let t=calm.matches?3.4:restTime
   background(0);laundry(t);referee(t,t);return
  }
  if(mode==='make'){
   let [k,l,w]=selection,s=from.value.length>512?'':clean(from.value)
   background(l)
   if(l===0||k===1)laundry(1)
   runner([good(s)?s:L('jo'),k,l,26,w],321,523,1.43,1,.58,false,good(s))
   referee(1,0,foul?sin(PI*foul):0);return
  }
  if(mode==='practice')return scene(draft,timing(draft).ready-.49+(calm.matches?1.5:elapsed)*.78,false,true)
  if(mode==='ready'||mode==='got'){
   let x=mode==='ready'?draft:playing
   return scene(x,timing(x).hit+1.03)
  }
  if(active())return scene(playing,elapsed)
  if(mode==='door')return scene(incoming,0)
  scene(sample,timing(sample).ready+.6,false,true)
 })
 if(!overlay&&mode==='make')$('#mini').getContext('2d').drawImage(C,0,0,576,496)
}
function tick(){
 if(away||job||paused&&!overlay)return
 let t=now(),dt=max(0,t-last);last=t
 if(overlay)restTime+=dt
 else if(active()){
  elapsed+=dt
  let {hit,end}=timing(playing)
  if(mode==='play'&&!revealed&&elapsed>=hit){
   revealed=true;header()
   line(incoming?L('¡te toqué, {name}! te toca.',{name:iso(playing[1])}):L('tag. you’re it.'))
  }
  if(calm.matches||elapsed>=(mode==='proof'?hit+1.45:end))return finish()
 }else if(mode==='practice')elapsed=min(3.2,elapsed+min(.13,dt))
 else if(foul)foul=max(0,foul-dt*1.5)
 paint()
 if(!calm.matches&&(overlay?restTime<4:active()||mode==='practice'&&elapsed<3.2||foul>0))raf=requestAnimationFrame(tick)
}
function wake(){
 cancelAnimationFrame(raf);last=now();paint()
 if(!away&&!job)raf=requestAnimationFrame(tick)
}
function home(){
 screen('home',L('tag. you’re it.'),L('the oldest game in the world. you can play it sitting down.'),false)
 alt(L('a garden at the end of the afternoon.')+' '+L('the referee is an ostrich in a red visor with a whistle and a clipboard.'))
 button('tag one person',()=>make(),true)
 button('play jo’s tap',()=>start(sample))
 lore();wake()
}
function door(){
 screen('door',L('come here a second.'),'',false)
 alt(where[final(incoming)[2]])
 button('with sound',()=>{mute(false);start(incoming)},true)
 button('without sound',()=>{mute(true);start(incoming)})
 wake()
}
function start(x,name='play'){
 playing=x
 screen(name,L(name==='proof'?'there!':'just a second…'))
 if(name==='proof')elapsed=timing(x).hit-1.13
 alt(where[final(x)[2]])
 button('skip ahead',finish)
 if(calm.matches){finish();if(!muted)playSound(x,0,'tap');return}
 playSound(x,elapsed);wake()
}
function finish(soft=false){
 let playback=mode==='play',x=playing
 if(!playback){
  ready();if(soft===true)playSound(x,0,'tap')
  return
 }
 screen('got',incoming?L('¡te toqué, {name}! te toca.',{name:iso(x[1])}):L('tag. you’re it.'),L('con cariño, {name}.',{name:iso(final(x)[0])}))
 if(x[2].slice(0,-1).some(v=>same(v[0],final(x)[0])))small('those shoes look familiar.')
 alt(L('{who} le toca el hombro a {name}.',{who:iso(final(x)[0]),name:iso(x[1])}))
 if(incoming){
  button(L('soy {name}',{name:iso(x[1])}),()=>make(),true)
  button('start a new game',()=>make(false,true)).id='fresh'
  small('this link always opens this turn.')
 }else button('tag one person',()=>make(),true)
 button('one more look',()=>start(x));notes(x)
 small('nothing to pass on if you don’t feel like it.');lore()
 if(soft===true)playSound(x,0,'tap')
 wake()
}
function resetError(){
 set('#rule','');show('#twins',false);$('#different').onclick=null;foul=0
 for(let b of [from,to]){b.removeAttribute('aria-invalid');b.removeAttribute('aria-describedby')}
}
let chain
function make(edit=false,fresh=false){
 if(!edit){
  chain=fresh?null:incoming
  selection=[1,0,0];from.value=chain?.[1]||'';from.readOnly=!!chain;to.value=''
 }
 screen('make',L('who’s it going to be?'),chain?
  L('{name} te acaba de tocar. no se vale devolverle el toque, ni bajo la sábana.',{name:iso(final(chain)[0])}):
  L('a nickname for each of you will do.'))
 resetError()
 for(let [j,s] of ['#how','#where','#way'].entries()){
  let d=$(s);d.replaceChildren()
  ;[how,where,way][j].forEach((word,i)=>{
   let b=el('button');b.type='button';b.textContent=word;press(b,i===selection[j])
   b.onclick=()=>{
    selection[j]=i;[...d.children].forEach((a,k)=>press(a,k===i));view()
   }
   d.append(b)
  })
 }

 view()
}
function view(){
 let [k,l,w]=selection
 alt([how[k],where[l],way[w]].join(' · '));wake()
}
form.oninput=e=>{resetError();if(!e.isComposing)view()}
form.oncompositionend=view
function error(e,s){
 e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby','rule')
 set('#rule',L(s));e.focus({preventScroll:true})
 requestAnimationFrame(()=>{if(document.activeElement===e)e.scrollIntoView({block:'center'})})
}
$('#instead').onclick=()=>restHere('joy')
form.onsubmit=e=>{e.preventDefault();pack()}
function pack(confirmed){
 resetError()
 let read=e=>e.value.length>512?'':clean(e.value)
 let a=chain?chain[1]:read(from),b=read(to),[k,l,w]=selection
 if(!good(a)||!good(b))return error(good(a)?to:from,'a name, please. up to 12 letters.')
 if(chain&&same(b,final(chain)[0])&&confirmed!==b){
  let q=$('#rule')
  q.tabIndex=-1;q.textContent=L('no tag-backs. same name, different person?')
  show('#twins');$('#different').onclick=()=>pack(b)
  q.focus({preventScroll:true});q.scrollIntoView({block:'center'})
  return
 }
 let x=[1,b,[...(chain?chain[2].slice(-7):[]),[a,k,l,26,w]]]
 while(x[2].length>1&&url(x).length>4050)x[2].shift()
 if(!valid(x))return error(to,'a shorter nickname will fit the link.')
 draft=x;practice()
}
function practice(){
 screen('practice',L('tap when you like.'),L('give it a moment. or don’t.'))
 alt(desc(final(draft)))
 button('tap the shoulder',tap,true)
 button('edit my tag',()=>make(true),false,true)
 wake()
}
function tap(){
 if(mode!=='practice'||overlay||away)return
 final(draft)[3]=calm.matches?23:min(32,Math.round(elapsed*10))
 start(draft,'proof')
}
C.onclick=tap
function ready(){
 let r=final(draft)
 screen('ready',L('para {name}.',{name:iso(draft[1])}),L(r[3]<13?'they saw you. the referee didn’t. it counts.':'the referee saw absolutely nothing. she’s writing it down.'))
 alt(L('{who} le toca el hombro a {name}.',{who:iso(r[0]),name:iso(draft[1])}))
 button('watch it first',()=>start(draft,'preview'))
 button('try again',practice)
 button('edit my tag',()=>make(true),false,true);notes(draft)
 small('the link lets them play. the video is just to watch.')
 wake()
}
$('#send').onclick=()=>{if(!job&&mode==='ready'&&valid(draft))G.send(url(draft),{info:I,box:B})}
S.onclick=()=>{
 mute(!muted)
 if(!muted&&!overlay&&!paused){
  if(active()&&!overlay&&!paused)playSound(playing,elapsed)
  else playSound(sample,0,'tap')
 }
}

function pause(){
 if(!active())return
 paused=true;show('#continue');line(L('paused here.'))
}
$('#continue').onclick=()=>{
 paused=false;show('#continue',false);line('');playSound(playing,elapsed);wake()
}
function restHere(kind){
 release();job?.abort();hush()
 if(!overlay){pause();rest.dataset.alt=C.getAttribute('aria-label')}
 overlay=kind;restTime=0;header()
 if(kind==='base'){I.replaceChildren();B.hidden=true;B.value=''}
 let tree=kind==='base'
 if(!tree&&!tagged){
  tagged=true
  if(mode==='home'||mode==='got'){
   for(let a of $('#foot').querySelectorAll('[data-story]'))a.remove()
   lore()
  }
 }
 main.hidden=true;rest.hidden=false
 set('#rest h2',L(tree?'one hand on the tree.':'you got her.'))
 set('#rest p',L(tree?'you can stay here as long as you like. i’ll sit here with you.':'she’s it. she’s never been it. she’s asked for a minute to decide what to do with her arms.'))
 alt(L(tree?'a hand rests on the bark. a ladybug walks onto one finger.':'the ostrich puts down her clipboard, opens both wings and hugs herself.'))
 focusTop($('#rest h2'));wake()
}
$('#base').onclick=()=>restHere('base')
$('#rest button').onclick=()=>{
 overlay='';main.hidden=false;rest.hidden=true;alt(rest.dataset.alt);header()
 focusTop($('h1'));wake()
}
function release(){
 if(!hold)return
 let h=hold;hold=null;clearTimeout(h.timer);h.target.classList.remove('holding')
 try{h.target.releasePointerCapture(h.id)}catch{}
}
for(let target of [R,$('#mini')]){
 target.oncontextmenu=e=>e.preventDefault()
 target.onpointerdown=e=>{
  if(job||away||hold||e.button||!e.isPrimary)return
  if(target!==R){
   let b=target.getBoundingClientRect()
   if(e.clientX<b.left+.74*b.width||e.clientY<b.top+.45*b.height)return
  }
  target.classList.add('holding')
  hold={target,id:e.pointerId,timer:setTimeout(()=>restHere('joy'),1080)}
  try{target.setPointerCapture(e.pointerId)}catch{release()}
 }
 target.onpointermove=e=>{
  if(hold?.id!==e.pointerId)return
  let b=target.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom||
     target!==R&&(e.clientX<b.left+.74*b.width||e.clientY<b.top+.45*b.height))release()
 }
 target.onlostpointercapture=target.onpointerup=target.onpointercancel=e=>{if(hold?.id===e.pointerId)release()}
}
R.onclick=e=>{if(e.detail===0&&!job)restHere('joy')}
addEventListener('blur',release)
addEventListener('resize',release)
addEventListener('scroll',release,{passive:true})

async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f)return
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name
 document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 I.textContent=L('nothing saved? open this page in your browser.')
}
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{}),
 spec={width:864,height:1080,fps:30,bitrate:4200000}
let plan
import('/weightless/movie.js').then(async lib=>{
 let result=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 plan=result.ok?{lib,how:result.how}:null
}).catch(()=>{plan=null})
// A recorder with its own audio clock for browsers without an AAC encoder.
function live(x,a,b,mime,signal,progress){
 return new Promise((resolve,reject)=>{
  const seconds=ceil(timing(x,true).end)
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
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:mime.split(';')[0]}));else reject()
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
    if(t>=seconds){
     movie(g,seconds,x);stream.getVideoTracks()[0].requestFrame?.();progress(1)
     full=true;id=requestAnimationFrame(()=>{if(!done)r.stop()});return
    }
     movie(g,t,x);progress(t/seconds);id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||overlay||mode!=='ready')return
 if(file)return share(file)
 let ready=prepared,x=draft;if(!valid(x))return
 const seconds=ceil(timing(x,true).end)
 if(plan===undefined){I.textContent=L('one moment, then try again.');return}
 let token=job=new AbortController(),signal=token.signal,rec,
  controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&b.id!=='base'&&!b.disabled)
 function done(){
  if(job!==token)return
  G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'send or save':prepared?'tap to record':'as a video');paint()
 }
 signal.addEventListener('abort',done,{once:true})
 let progress=p=>{if(!signal.aborted)F.textContent=L('parar · {n}%',{n:Math.round(K(p)*100)})}
 controls.forEach(b=>b.disabled=true);progress(0);release();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  let opening
  if(mime&&(!plan||plan.how==='fast'||ready))try{
   rec=new(window.AudioContext||window.webkitAudioContext)()
   opening=rec.resume().catch(()=>{})
  }catch{}
  let sound=ready?.sound,blob
  if(!sound){
   sound=score(x,true,'',rec)
   await fonts
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'){prepared={x,sound};return}
  }
  prepared=null
  if(signal.aborted)return
  if(plan)try{
   blob=(await plan.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&rec&&mime){
   if(rec.state!=='running')await Promise.race([opening,new Promise(r=>setTimeout(r,1200))])
   if(signal.aborted)return
   if(rec.state==='running')blob=await live(x,rec,sound,mime,signal,progress)
  }
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'tag.webm':'tag.mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('no video this time. try the link.'))}
 finally{done()}
}
function load(){
 here=location.href;job?.abort();release();hush()
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
 set('#bad','');incoming=draft=playing=null
 chain=null;form.reset();from.readOnly=false;resetError()
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  try{
   let x=G.read();if(!valid(x))throw 0
   incoming=x
  }catch{set('#bad',L("part of this link is missing. here's one anyway."))}
 }
 if(incoming)door();else home()
}
function navigate(){
 if(here!==location.href){load();focusTop($('h1'))}
}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true;release();cancelAnimationFrame(raf);hush();job?.abort();pause()
},()=>{away=false;navigate();wake()})
calm.onchange=()=>{release();wake()}
load();fonts.then(wake)
const seconds=ceil(timing(demo,true).end)
window.COMEHERE={seconds,draw:(ctx,t)=>movie(ctx,Number.isFinite(t)?min(seconds,max(0,t)):0,demo)}
})()
