/* What do you need? “Let me know if you need anything,” with buttons. Somebody stocks an old vending machine with six things they’d really do, and a coin. The packet gets stuck, the way they do, and a small gray paw comes up behind the glass. It never asks why, never says anybody looks tired, never counts what hasn’t been taken, and “nothing, thanks. but i saw it” is a real answer: pointcast.xyz/vending/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#machine'),W=$('#work'),A=$('#after'),S=$('#sound'),info=$('#status'),B=$('#link'),film=$('#film'),Q=$('#drawer'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 {sin,cos,PI,abs,floor,ceil,min,max,round,exp,pow,sqrt}=Math,tau=PI*2,seconds=14,
 K=t=>min(1,max(0,t)),E=t=>K(t)**2*(3-2*K(t)),mix=(a,b,t)=>a+(b-a)*t,
 now=()=>performance.now()/1000
const words=`
home pointcast|pointcast
title what do you need?|¿qué necesitas?
off sound off|sin audio
on sound on|sonido
retry retry sound|reintentar
opening six things you can do for someone. they choose.|seis cosas que puedes hacer por alguien. esa persona elige.
stock choose six things|elegir seis cosas
test try a warm coin|probar una moneda tibia
sample a machine from Jo. just to try.|una de Jo para probar.
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
maker what can you do?|¿qué puedes hacer?
pick tap a packet to change it. leave in only what you can do.|toca un paquete para cambiarlo. deja solo lo que puedas hacer.
name your name or nickname · 16 letters|tu nombre o apodo · 16 letras
card a line for the glass · optional · 80 letters|una nota en el cristal · opcional · 80 letras
wrap put them behind the glass|cerrar la máquina
back go back|volver
edit change something|hacer cambios
slot what goes in {code}?|¿qué va en {code}?
write your own words · 32 letters|a tu manera · 32 letras
put put it in|guardar
list or take one of these|o elige una de estas
filled {code} now holds {item}|en {code} pusiste {item}
badName a name or nickname, up to 16 letters.|un nombre o apodo de hasta 16 letras.
badItem an offer in 1 to 32 letters.|una propuesta de 1 a 32 letras.
badNote a line of up to 80 letters.|una línea de hasta 80 letras.
badTime a time or a plan, up to 80 letters.|una hora o un plan de hasta 80 letras.
long that won’t all fit in one link. a few fewer letters, please.|no cabe todo en el enlace. prueba con algo más corto.
ready the coin’s already warm.|la moneda ya está tibia.
how send the link so they can press the buttons. they can send their pick back in the same chat.|manda el enlace para que elija. puede responderte por el mismo chat.
preview see their side|ver cómo queda
filmPick the film opens one packet. pick which one.|en el video se abre un paquete. elige cuál.
filmNote the film has sound. the buttons work in the link.|el video lleva sonido. los botones funcionan en el enlace.
send send the link|mandar el enlace
film as a video|en video
stocked from {name}, for you.|de {name} para ti.
coin put the coin in|meter la moneda
gift pick one or two. nothing goes back yet.|elige una o dos cosas. aún no se envía nada.
offer you can add another before you send.|puedes elegir otro antes de enviar.
two just {code}, thanks.|solo {code}, gracias.
second one more, if you like|otra cosa, si quieres
instead change my pick|cambiar
no nothing, thanks. but i saw it.|nada, gracias. sí lo vi.
snag there it is. nearly.|ahí va. o casi.
push give it a nudge|un empujoncito
gesture slide a thumb across the glass or use the button.|desliza el dedo por el cristal o usa el botón.
roll it’s turning.|ya da vueltas.
coming oh. a little gray paw.|ah. una patita gris.
drop thunk.|pum.
open open the packet|abrir el paquete
untying just the knot now.|solo falta el nudo.
openNow open it now|abrir ya
from from {name}|de {name}
yours for you.|para ti.
tell send this link to {name} in the same chat. no need to explain.|mándale este enlace a {name} por el mismo chat. no hace falta explicar nada.
reply send the link back|responder con el enlace
plainSend you can leave it here. send it only if you like.|puedes dejarlo aquí. mándalo solo si quieres.
quiet they saw it.|ya lo vio.
chosen they pressed {code}.|eligió {code}.
both they pressed {first} and {last}.|eligió {first} y {last}.
turn you offered|lo que ofreciste
plan suggest a day and time · 80 letters|propón un día y una hora · 80 letras
answer send my reply|mandar mi respuesta
planFrom a line from {name}.|te escribe {name}.
samechat you can also just type it in the same chat.|también puedes escribirle en el mismo chat.
return back to my machine|a mi máquina
large in large letters|letra grande
close close|listo
privacy it’s all in the link. anyone with it can read it. this page keeps no copy.|todo va en el enlace. quien lo tenga puede leerlo. esta página no guarda copia.
help if you’re in danger, here are people you can call.|si estás en peligro, aquí hay gente a quien llamar.
glass six paper packets in a pool of light in an empty hallway. a coin waits by the slot.|seis paquetes de papel iluminados en un pasillo vacío. junto a la ranura hay una moneda.
inside six spirals behind glass. the coin’s in.|seis espirales tras el cristal. la moneda ya entró.
stuck {code} is hanging by one corner.|el paquete {code} cuelga de una esquina.
paw a gray paw in a knitted sleeve tips the packet into the flap.|una patita gris con manga de lana empuja el paquete hasta la compuerta.
tray a packet tied with string in the open flap.|un paquete atado con hilo en la compuerta abierta.
unwrap waxed paper opens on a little card.|se abre el papel encerado. hay una tarjeta.
keeper the empty slots glow. a raccoon in a cardigan looks straight at you from a tiny stool.|se iluminan los huecos. un mapache con suéter te mira desde un banquito.
settled the raccoon sits quietly on his little stool.|el mapache descansa en su banquito.
box copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
instruction use copy or press and hold|toca copiar o mantén el dedo encima
show show the link|ver enlace
copy copy the link|copiar enlace
copied link copied |enlace copiado 
stop cancel · {n}%|parar · {n}%
record tap to record|grabar
share send or save|compartir
download nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
fail no video this time. try the link.|no salió el video. prueba con el enlace.
movie warm-coin.mp4|moneda.mp4
webm warm-coin.webm|moneda.webm
jo Jo|Jo
note i’m two buttons away.|estoy a dos botones de ti.
p0 soup.|sopa.
p1 i’ll do the dishes.|yo lavo los platos.
p2 a walk round the block together.|damos la vuelta a la manzana.
p3 the silliest video i can find.|el video más tonto que tenga.
p4 i’ll make that call with you.|hacemos esa llamada tú y yo.
p5 i’ll come over. no talking.|voy. no hace falta hablar.
p6 i’ll give you a ride.|te llevo.
p7 a nap. i’ll hold the baby.|una siesta. yo cuido al bebé.
p8 i’ll bring breakfast.|te llevo el desayuno.
p9 i’ll pass on your exact words.|les digo justo lo que tú digas.
p10 the good hug.|ese abrazo.
p11 i’ll go in with you.|entro contigo.
p12 i’ll sit with you.|me siento contigo.
p13 i’ll walk the dog.|saco al perro.
p14 a load of laundry.|pongo la lavadora.
p15 i’ll fold that whole pile.|yo doblo toda esa ropa.
p16 i’ll water the plants.|riego las plantas.
p17 i’ll take the trash out.|saco la basura.
p18 company in the waiting room.|contigo en la sala de espera.
p19 i’ll read to you.|te leo algo.
p20 a voice note from my kitchen.|un audio desde mi cocina.
p21 i’ll bring my toolbox.|llevo herramientas.
p22 i’ll listen if you want to talk.|si quieres hablar, te escucho.
p23 i’ll change the sheets.|cambio las sábanas.
p24 i’ll wait in line.|hago la fila.
p25 we can sort the mail together.|reviso el correo contigo.
p26 a list. i’ll do the writing.|tú dictas. yo apunto.
p27 i’ll bring a book and stay.|llevo un libro y me quedo.
p28 a game of cards.|unas cartas.
p29 i’ll meet you at the stop.|te espero en la parada.
p30 tea in the biggest mug.|té en la taza gigante.
p31 i’ll peel the potatoes.|pelo las papas.
p32 i’ll take notes for you.|tomo apuntes por ti.
p33 i’ll send a picture of the sky.|te mando una foto del cielo.
p34 a bad song. i sing it worse.|una canción mala. yo canto peor.
p35 i’ll keep you company by phone.|te acompaño por teléfono.
demo see the reply|ver respuesta
demoTime see what arrives|ver qué llega
remove remove {code}|quitar {code}
wait the coin goes in.|entró la moneda.
choice choose a packet|elige uno
changed {code} selected for the film.|{code} en el video.
filmChosen the video opens only {code}, with sound.|en el video solo se abre {code}, con sonido.
sign here|aquí
gentle a little gray paw gave it the last nudge.|una patita gris le dio el último empujón.
secret one link sends both choices.|las dos van en el mismo enlace.
keeperOne one empty spiral, its little light on. a raccoon in a cardigan looks at you from a tiny stool.|una espiral vacía con la lucecita encendida. desde un banquito te mira un mapache con suéter.
`
const dict=new Map(words.slice(1,-1).split('\n').map(s=>{let i=s.indexOf(' ');return [s.slice(0,i),s.slice(i+1).split('|')]}))
let lang=home
const tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,s)=>v[s]),say=(k,v)=>tr(lang,k,v),
 iso=s=>'\u2068'+s+'\u2069',codes=['A1','A2','A3','B1','B2','B3'],
 sample=l=>[0,l,tr(l,'jo'),tr(l,'note'),Array.from({length:6},(_,i)=>tr(l,'p'+i)),[]],
 clean=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' '),
 word=(s,n)=>typeof s==='string'&&s.length<=2048&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s),
 fits=q=>G.write(q).length<=4020
// A machine, a selection (including none), or a plan. Replies leave the other offers behind.
function valid(q){
 if(!Array.isArray(q)||q.length!==6)return false
 let [kind,l,name,note,items,ids]=q
 if(![0,1,2].includes(kind)||![0,1].includes(l)||!word(name,16)||!Array.isArray(ids)||!Array.isArray(items))return false
 if(note!==''&&!word(note,80)||!kind&&(items.length!==6||ids.length))return false
 if(kind&&(items.length!==ids.length||ids.length>2||(kind===1?note!=='':!note||!ids.length)))return false
 return ids.every(i=>Number.isInteger(i)&&codes[i])&&new Set(ids).size===ids.length&&items.every(s=>word(s,32))&&fits(q)
}
function danger(s){
 let a=s.normalize('NFD').toLowerCase().replace(/\p{M}/gu,'').replace(/[’']/g,'').replace(/[^a-z]+/g,' ')
 return /\b(?:danger|dangerous|unsafe|not safe|help me(?! with\b)|in trouble|afraid|scared|threat\w*|violence|abuse\w*|attacked|hurting me|hit me|hits me|suicid\w*|self harm|overdos\w*|hurt myself|harm myself|kill\w* (?:me|myself)|end (?:it all|my life)|want to die|dont want to live|cant go on|cant breathe|emergency|peligro\w*|miedo|ayudame(?! con\b)|estoy en problemas|no estoy a salvo|no me siento segur[oa]|amenaz\w*|me (?:esta |estan )?(?:peg\w*|golpe\w*)(?! la gripe\b)|maltrat\w*|abuso\w*|violencia|matar\w*(?! el tiempo\b)|hacer\w* dano|quiero morir\w*|quitarme la vida|no quiero vivir|no puedo mas|sobredosis|socorro|emergencia|no puedo respirar)\b/.test(a)||/🆘|خطر|انتحار|ساعدني|살려|위험|죽고|자살/u.test(s)
}

// The cabinet and the hallway are printed once. Everything in front of the back wall moves independently.
let c
const ink='#151922',black='#09111b',ivory='#ffe7ba',cream='#fff4d6',honey='#ffbc52',copper='#d25332',red='#922e25',teal='#236568'
function use(g,fn){let old=c;c=g;c.save();c.lineJoin=c.lineCap='round';try{fn()}finally{c.restore();c=old}}
function tile(w,h,fn){
 let a=el('canvas');a.width=w;a.height=h;use(a.getContext('2d'),fn);return a
}
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function paint(f,s,n=2,path){
 if(f){c.fillStyle=f;path?c.fill(path):c.fill()}
 if(s){c.strokeStyle=s;c.lineWidth=n;path?c.stroke(path):c.stroke()}
}
function P(f,d,s,n){paint(f,s,n,new Path2D('M'+d))}
function line(s,d,n=2){P(null,d,s,n)}
function R(f,x,y,w,h,r=0,s,n){
 c.beginPath()
 if(!r)c.rect(x,y,w,h)
 else{
  r=min(r,w/2,h/2);c.moveTo(x+r,y)
  for(let v of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...v,r)
  c.closePath()
 }
 paint(f,s,n)
}
function O(f,x,y,w,h=w,a=0,s,n){c.beginPath();c.ellipse(x,y,w,h,a,0,tau);paint(f,s,n)}
function grad(x,y,u,v,...a){let g=c.createLinearGradient(x,y,u,v);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
const vert=(y,h,...a)=>grad(0,y,0,y+h,...a),across=(x,w,...a)=>grad(x,0,x+w,0,...a),
 brass=(y,h)=>vert(y,h,'#91533b','#fff0a7','#c98344','#80442d','#ffca72'),
 steel=(y,h)=>vert(y,h,'#39434c','#d0e6db','#6b8185','#28363b','#e3b678')
function halo(x,y,w,h,col){
 at(x,y,w,0,h);let g=c.createRadialGradient(0,0,0,0,0,1)
 g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');R(g,-1,-1,2,2);pop()
}
function star(x,y,w,f=cream,r=0){
 at(x,y,w,r);P(f,'0 -1Q.1 -.17 .76 0Q.1 .12 0 1Q-.1 .12 -.76 0Q-.1 -.14 0 -1');pop()
}
function rng(s){return ()=>{s=Math.imul(s,1664525)+1013904223>>>0;return s/4294967296}}
const grain=tile(200,200,()=>{
 let a=c.createImageData(200,200),r=rng(88)
 for(let i=0;i<a.data.length;i+=4){a.data.fill(r()>.46?255:0,i,i+3);a.data[i+3]=r()*26}
 c.putImageData(a,0,0)
})
function dust(w,h){at(0,0,.55);R(c.createPattern(grain,'repeat'),0,0,w/.55,h/.55);pop()}
function text(s,x,y,size,w,col=ink,style=0){
 c.font=style?'italic '+size+'px Georgia,serif':'700 '+size+'px Jost,system-ui,sans-serif'
 c.textBaseline='middle';c.textAlign='center';c.direction=G.way(s);c.fillStyle=col;c.fillText(s,x,y,w)
}
function lines(s,x,y,w,height,size,count,col=ink,style=0){
 let a=G.fold(s,max(3,floor(w/(size*.52))),count)
 size=min(size,height/(max(1,a.length)*1.2))
 a.forEach((v,i)=>text(v,x,y+(i-(a.length-1)/2)*size*1.2,size,w,col,style))
}
function hall(){
 let r=rng(101)
 R(vert(-50,820,'#081221','#214956','#182c37','#101721'),-200,-100,1000,960)
 halo(300,245,430,385,'#70b3aa77')
 for(let flip of [-1,1]){
  at(300,0,flip,0,1)
  P(across(110,280,'#0c2231','#2f565b','#0b2234'),'150 146L465 -85V725L150 486Z')
  P(across(135,275,'#0b1e2e','#163443','#091322'),'148 380L460 421V730L148 489Z')
  line('#497a78','145 373L428 407',6);line('#05171d','143 386L427 422',12)
  line('#658580','140 154L440 -65',5)
  for(let i of [0,1]){
   at(174+i*128,174-i*91,1+i*.26)
   P('#0b202c','0 0L77 -46V427L0 368Z','#385b63',5)
   P(across(3,75,'#28505b','#0f2b40'),'7 4L69 -32V412L7 364Z',black,4)
   P('#0b202b','22 41L57 27V155L22 159Z','#628681',3)
   P(vert(35,110,'#86cdc5','#345563'),'26 46L53 34V151L26 154Z')
   for(let j=0;j<8;j++)line('#13253299','24 '+(60+j*12)+'l31 -7',2)
   R(steel(205,42),46,201,13,41,2,black)
   R(brass(211,7),29,211,30,7,3,black)
   line('#75bbb3','8 360l59 44',3)
   pop()
  }
  line('#06111e','149 482L465 712',25);line('#608284','150 474L460 701',3)
  at(270,114);halo(0,4,94,178,'#ffcf7c4f')
  R(ink,-14,-23,28,91,5);R(vert(-22,82,'#c68855','#ffde96','#dbac64'),-11,-15,22,71,5)
  for(let j=0;j<5;j++)R('#3b3531',-13,-11+14*j,26,3)
  pop();pop()
 }
 for(let y of [4,83]){
  halo(300,y,280,95,'#71d1d344')
  R('#273847',167,y-7,266,19,6);R('#a6d2bf',172,y-3,256,9,4)
 }
 P(vert(505,265,'#31525a','#101d2b','#142534','#0e1621'),'-180 827L163 507H439L780 827Z')
 for(let j=-5;j<=5;j++)line('#08111cd6','300 356L'+(300+j*211)+' 791',2)
 for(let y of [568,613,683,783])line('#060e20','-100 '+y+'h800',2)
 halo(294,656,285,106,'#ffa24689')
 for(let j of [36,205,310,421,557]){
  let f=j===36||j===557?'#70bbc5':'#ee9747'
  halo(j,674,69,118,f+'4a')
  for(let i=0;i<135;i++){
   R(f+(r()>.86?'27':'10'),j+55*(r()-r())-9,604+r()*149,8+24*r(),.4+r()*2)
  }
 }
 R(across(0,600,'#0513236b','#09212a00','#0711238c'),-100,0,800,780)
 O('#070c16af',296,635,233,22)
 halo(300,259,320,332,'#ffbd6240')
}
function sign(l){
 at(300,107)
 R(ink,-181,-40,362,80,24,'#ffbd7f',3)
 R(vert(-35,70,'#813a24','#f4a451','#ffc763','#c46630'),-175,-34,350,68,20,black,3)
 R(vert(-30,60,'#ffce7c','#fff3bd','#ffc470'),-169,-29,338,58,17)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  for(let i=-1;i<=1;i++)R('#c45830',102,i*7,47-abs(i)*14,2.7,1)
  star(83,0,17,red);star(64,-14,5,copper);star(144,13,5,red);pop()
 }
 // A little bent tube of red glass. Both signs are drawn as one run of lettering.
 let d=l?'M-36 -6C-39 -19 -63 -4 -58 8C-54 18 -39 1 -36 -6L-39 5Q-42 21 -16 -6C-20 -18 -36 2 -28 10Q-20 16 -9 -8L-20 26Q-11 16 4 -10C-11 21 6 12 19 -10C7 18 22 9 36 -9C19 19 43 9 51 0M36 -18L45 -24':'M-65 10C-48 -6 -34 -30 -45 -26Q-54 -24 -61 13Q-33 -28 -42 5C-46 20 -22 5 -17 -5C-12 -19 -36 -5 -29 8Q-22 21 1 -8L-6 10C12 -27 5 4 24 -8C34 -21 32 0 17 1C14 16 32 13 52 -3M-41 22Q-10 14 42 18'
 let p=new Path2D(d);at(l?5:6,l?-2:1,1.04,-.045)
 paint(null,'#fffae1',10,p);paint(null,red,6.4,p);paint(null,'#e6562c',3,p);pop();pop()
}
function casing(l){
 for(let x of [119,449])R(black,x,605,35,36,5)
 R('#09111baf',94,51,425,576,39)
 R(across(90,420,'#54232a','#be412d','#eb7243','#ae3326','#4d2124'),90,44,420,580,38,black,6)
 R(vert(48,574,'#e97948','#a83528','#7b2522','#49202a'),98,51,403,568,32,'#f29858',2)
 line('#ffd590','104 144V86Q103 56 141 56H463',3)
 R(null,105,58,390,551,26,'#42191e',2)
 sign(l)
 R(brass(149,313),108,150,384,315,18,ink,5)
 R('#11212c',114,156,372,303,14,'#d9a460',2)
 R(vert(163,287,'#ffac46','#613a31','#19242b','#75432f','#231f2b'),121,163,358,289,11,black,4)
 for(let x of [132,468]){
  halo(x,310,48,190,'#ffba5566')
  R('#ffce77',x-3,175,6,262,3);R(cream,x-1,177,2,257)
 }
 for(let y of [165,303]){
  halo(300,y+20,200,103,'#ffbe4dc4')
  R(honey,141,y,318,10,4);R('#fffacc',147,y,306,5,2)
  for(let j of [0,1,2]){
   let x=181+119*j
   O('#0810169e',x,y+64,43,40);O(steel(y+42,35),x,y+64,20,20)
   O(black,x,y+64,15)
  }
 }
 R(across(115,370,'#51242a','#ac3e2e','#8c2d25','#531e25'),115,467,370,136,14,ink,3)
 R(steel(475,82),385,475,89,82,11,ink,4)
 R('#28333b',392,482,75,67,7,black)
 R(brass(491,27),400,491,59,27,9,ink,2);R(black,406,499,47,10,4)
 for(let j=0;j<9;j++)R('#060f19',390+9*j,568,4,24,2)
 for(let x of [108,492])for(let y of [106,473,568]){
  O('#562b27',x,y,5);O('#dc9d67',x,y,3);line('#562b27',x-2+' '+(y+2)+'l4 -4',1)
 }
}


// Six parcels, six silhouettes. The string, side folds and printed seals stay with them on the way down.
const colors=[
 ['#ac3626','#ff9370','#70242a'],['#217779','#7ed5be','#16434d'],['#e6a133','#ffd764','#974123'],
 ['#517194','#9ecdeb','#263451'],['#d25438','#ffac68','#8d2f2a'],['#53835c','#c1d07a','#214342']
]
function heart(x,y,z,f){
 at(x,y,z);P(f,'0 15C-32 -4 -8 -21 0 -7C8 -21 32 -4 0 15');pop()
}
function seal(i){
 let col=colors[i][0]
 O('#87452c80',1,2,22);O(cream,0,0,22,22,0,ivory,1)
 O(null,0,0,19,19,0,col,1)
 if(i===0){
  P(copper,'-14 0H14Q10 12 4 12H-5Q-11 10 -14 0')
  for(let k=-1;k<=1;k++)line(red,(k*6)+' -4q4 -4 0 -8',2)
 }else if(i===1){
  O(teal,0,1,13);O(cream,0,1,10);O(teal,0,1,8)
  star(6,-6,10,cream);star(-7,0,4,cream)
 }else if(i===2){
  O(copper,7,-6,6);P(teal,'-15 7L-5 -9L6 7Z');P('#508050','-4 9L6 -4L16 9Z')
  line('#b45e2c','-8 12H7',2)
 }else if(i===3){
  R('#244458',-14,-10,28,20,5);P(cream,'-4 -6L7 0L-4 6Z')
 }else if(i===4){
  at(0,0,.84,-.74)
  P(red,'-5 -16Q-19 0 -5 16H3V6L-3 5V-5L3 -6V-16Z')
  line(copper,'7 -5Q12 -1 7 4M11 -9Q19 -1 11 8',2);pop()
 }else heart(0,0,.87,red)
}
function packageArt(i,u=0,custom=false){
 let [f,b,d]=colors[i],w=[39,45,36,42,40,44][i],h=[43,34,45,37,42,36][i]
 O('#140f1e6b',1,h,w+4,5)
 if(i===2||i===5){
  at(0,-h,1,.06);P(b,'-6 2Q-29 -20 -3 -9L2 -3Q20 -22 18 -8L5 3Z',d,2);pop()
 }
 R(d,-w,-h+4,w*2,2*h,9,ink,3)
 R(grad(-w,-h,w,h,b,f,f,d),-w,-h,2*w,2*h,8,d,1.6)
 P('#fff4ba50',-w+3+' '+(-h+6)+'l10 8v'+(h*2-26)+'l-9 8Z')
 P('#4f17173d',w-3+' '+(-h+5)+'l-9 9v'+(h*2-27)+'l9 7Z')
 line('#ffdfa685',-w+5+' '+(-h+4)+'l'+(w*2-11)+' 0M'+(-w+4)+' '+(-h+8)+'l10 8H'+(w-12)+'l9 -8',1.8)
 for(let j=-2;j<=2;j++)for(let k of [-1,1]){
  let x=j*12,y=k*(h-9)
  if(i%3===0)O('#ffdc9b99',x,y,1.9)
  else if(i%3===1)line('#fff1b962',x+' '+(y-4)+'l-5 9',3)
  else star(x,y,4,ivory)
 }
 let t=E(u)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  let path='0 '+(5+t*h)+'Q'+w*.56+' '+(6-t*17)+' '+(w+2+12*t)+' '+(2+50*t)
  line('#6d3828',path,4);line(ivory,path,2.3)
  let a=(w*.52+22*t)
  line('#ffe7bb',a+' '+(-h-1+t*64)+'l-4 '+(2*h+2),2)
  pop()
 }
 at(0,-1+60*t,1,i%2?.08:-.12)
 if(custom){
  O(cream,0,0,22);O(null,0,0,19,19,0,f,1.1)
  if(i===0){for(let k=0;k<7;k++){at(0,0,1,k*tau/7);O(f,0,10,3.7,6);pop()}O(honey,0,0,5)}
  if(i===1){P(f,'6 -15C-18 -16 -21 11 -2 15Q9 17 14 8Q-6 13 6 -15');star(9,-5,6,honey)}
  if(i===2){for(let j=0;j<8;j++){at(0,0,1,j*tau/8);line(d,'0 11v4',2);pop()}O(f,0,0,8)}
  if(i===3){P(f,'-14 6Q-15 -2 -8 -2Q1 -21 9 -3Q18 -2 14 6Z');line(f,'-6 9l-2 3M1 9l-2 4M8 9l-2 3',2)}
  if(i===4){star(0,0,16,f);star(11,-8,5,honey);star(-11,8,5,f)}
  if(i===5){P(f,'-13 12Q-15 -10 14 -13Q14 13 -13 12');line(cream,'-10 10L9 -8',1.6)}
 }
 else seal(i)
 pop()
 line('#fff2c9a0',(-w+6)+' '+(7-h)+'h'+(w*.85),2)
}
// The back and front arcs of a helix go on opposite sides of the parcel.
function helix(back,angle,advance){
 let pts=[],last
 for(let k=0;k<=126;k++){
  let a=k*tau/42+angle,r=.59+k*.00325
  let x=cos(a)*50*r,y=sin(a)*25*r+6+k*.123+advance*4
  if(k&&((sin(a-PI/42)<0)===back)){
   if(!pts.length)pts.push(last)
   pts.push([x,y])
  }else stroke()
  last=[x,y]
 }
 stroke()
 function stroke(){
  if(pts.length>1){
   let d=pts.map(p=>p.join(' ')).join('L')
   line('#121a21',d,4.8)
   line(grad(-45,0,44,0,'#966343','#ffe192','#f5d791','#795345','#fff0b7'),d,2)
  }
  pts=[]
 }
}
function shelf(i,empty,spin,hit,custom){
 at(181+i%3*119,224+floor(i/3)*138)
 halo(0,1,68,74,empty?'#ffca664d':'#ffbe548c')
 helix(true,tau*spin,spin)
 if(!empty){
  at(0,-1+spin*4,.92+.12*spin,(i%2?-.07:.045)+spin*.1)
  packageArt(i,0,custom);pop()
 }
 helix(false,tau*spin,spin)
 P(steel(48,30),'-58 46H58L61 51V76H-61V51Z',ink,2)
 R(ink,-58,51,116,23,3)
 if(hit){R(black,-32,50,64,23,4);at(0,2)}
 R(empty?'#ffbd56':hit?'#f99d50':'#fbe4ad',-30,52,60,20,3)
 text(codes[i],0,63,18,49,ink)
 if(hit)pop()
 for(let j of [-1,1]){
  let x=j*44
  O('#502e26',x,62,6);O(empty||hit?'#fffad7':'#d55b30',x,62,4)
  if(empty||hit)halo(x,62,32,25,'#ffad31c9')
 }
 if(empty){halo(0,5,50,43,'#ffbd563d');star(0,-9,12,honey)}
 pop()
}
function glass(){
 at();R(null,120,162,360,291,10);c.clip()
 P('#fff4cf14','129 149H221L60 486H-40Z')
 P('#fffff516','235 159H248L106 460H87Z')
 P('#fffff311','360 150H534V234L406 497H279Z')
 P('#ffffff12','447 148H466L313 468H293Z')
 R(across(120,360,'#bbfff742','#a2ded800','#fddf9600','#f7dd8c23'),120,161,360,292)
 line('#fffadfb5','125 241V182Q125 166 143 166H238M475 308V432Q475 448 459 448H425',2.3)
 line('#fffada7a','129 190v57M136 187v27M468 350v75',1.3)
 let r=rng(61)
 for(let j=0;j<68;j++)O('#fffbd573',125+r()*350,166+r()*279,.25+r()*.7)
 pop()
}
function paper(w,h){
 R('#26131c80',-w/2+3,-h/2+5,w,h,3)
 R(grad(-w/2,0,w/2,h,'#fff1bd','#fff9db','#efc887'),-w/2,-h/2,w,h,2,'#d59d54',1)
 P('#d89b56',w/2-17+' '+h/2+'l17 -15v15Z')
}
function tape(x,y,r){
 at(x,y,1,r);P('#efd799cc','-24 -9H24L22 -4L25 0L23 4L24 10H-23L-21 5L-25 2L-22 -2Z')
 line('#fff0c098','-20 -6h40',1);pop()
}
function memo(q){
 at(247,502,1,-.05)
 paper(234,88);tape(-79,-43,-.19);tape(78,-44,.17)
 if(q[3])lines(q[3],0,-10,212,53,18,3,'#553523',1)
 else{line(copper,'-48 -10h28m40 0h28');heart(0,-10,1,copper)}
 text(q[2],0,26,18,185,red,1)
 pop()
}
function coin(x,y,z,a=0){
 at(x,y,z,a)
 halo(0,0,67,67,'#ffc54e80')
 O('#853f29',0,3,29,29,0,ink,1.8)
 for(let i=-11;i<=11;i++)line(honey,2.3*i+' '+(sqrt(29**2-(2.3*i)**2))+'v2',1)
 O(grad(-16,-27,13,26,'#fff7a7','#e99a32','#ffdb6b'),0,0,29,29,0,'#b6662d',1.8)
 O(null,0,0,24,24,0,'#a86127',1.8)
 for(let i=0;i<18;i++)O('#fff8b3',cos(i*tau/18)*26,sin(i*tau/18)*26,1)
 heart(0,0,1.1,'#a95927');heart(0,-2,1.05,'#ffe88d')
 star(-19,-20,10);pop()
}
function flap(open){
 R(steel(553,51),123,553,249,51,13,black,3)
 R(black,130,559,235,39,8)
 let h=33-27*open
 R(vert(559,h,'#314046','#1b222a','#40555a'),133,560,229,h,5,ink,2)
 R(brass(554+h,6),137,554+h,220,6,3)
}
function knit(x,y,w,h){
 R(across(x,w,'#25454b','#367567','#6b9c73','#205651'),x,y,w,h,12,ink,3)
 for(let j=7;j<w-4;j+=8)line('#193e4285',(x+j)+' '+(y+7)+'l-2 '+(h-14),1.6)
}
function paw(x,y,z,a,h=z){
 at(x,y,z,a,h)
 R('#647283',-18,-5,36,133,18,ink,3)
 knit(-25,26,50,118);knit(-29,19,58,30)
 for(let j=0;j<4;j++)line(ivory,(-21+11*j)+' 31l5 5 5 -5',2)
 P('#849198','-18 18Q-26 12 -25 -6C-23 -20 -17 -23 -12 -17C-9 -35 3 -35 6 -22C14 -30 23 -20 19 -7Q31 -10 24 4Q21 21 10 22L-13 21Z',ink,3)
 P('#b4beb7','-19 9Q-27 -9 -15 -15Q-18 4 2 12Z')
 line('#374454','-11 -16l-2 10M6 -21l-2 12M18 -7l-6 8',2.5)
 for(let j of [-11,3,16])O('#fff1c6',j,-(j===3?27:j<0?17:19),2,3)
 pop()
}
function raccoon(x,y,z,blink=false){
 at(x,y,z)
 O('#08132282',-9,2,122,21)
 // striped tail, stool, slippered feet
 let d='-38 -62Q-138 -79 -110 -21Q-98 0 -67 -7'
 line(ink,d,43);line('#929795',d,37)
 for(let [u,v,r] of [[-76,-62,0],[-104,-54,-.8],[-111,-24,.98],[-84,-7,.1]])O('#303039',u,v,9,19,r)
 for(let j of [-1,1])line(ink,j*26+' -46l'+j*13+' 46',12)
 for(let j of [-1,1])line('#b86932',j*26+' -46l'+j*13+' 46',7)
 R('#a04929',-55,-60,110,21,7,ink,4);R('#e09745',-56,-60,112,10,5)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  O('#505766',33,-56,24,19,-.22,ink,3)
  O('#292638',46,-40,15,23,-.14,ink,3)
  for(let i=-1;i<2;i++)O('#9e7672',47+i*6,-47,2.7,4)
  O('#9e7672',46,-34,8,6)
  pop()
 }
 R(across(-55,110,'#1e4247','#629367','#367566'),-56,-148,112,91,33,ink,4)
 P('#f8deb2','-29 -136H31L1 -95Z',ink,3)
 line('#1b4442','0 -94v33',6)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  line(ink,'1 -91L32 -130',12);line('#a4b574','1 -91L32 -130',7)
  at(44,-107,.55,.60);knit(-22,-35,52,79);knit(-27,16,62,25);O('#4d5663',2,51,23,19,0,ink,4);pop()
  pop()
 }
 for(let i of [-87,-71])O(honey,0,i,4,4,0,ink,1)
 at(0,-175,1,-.07)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  P('#a5aaa3','30 -33Q83 -90 59 -1Z',ink,4)
  P('#493a43','39 -28Q71 -65 54 -8Z');pop()
 }
 P(vert(-55,96,'#c6c4a9','#808b93','#65677a'),'-76 14L-63 -3L-69 -5Q-57 -51 -14 -51L-19 -58L6 -51L14 -57L17 -50Q51 -46 68 -6L63 -5L76 13L63 16Q43 46 0 46Q-47 46 -63 19Z',ink,3.5)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  P('#fff0ca','5 28C12 -18 37 -54 68 12Q41 54 5 28')
  P('#252734','4 14Q30 -43 61 9L49 8L56 16Q28 37 4 14')
  if(blink)line(ivory,'18 5q7 6 14 0',2)
  else{O(black,26,2,9,11,0,'#805441',2);O(cream,23,-2,3.2);O(ivory,30,4,1)}
  O('#f3b18b',46,17,6,3,.2)
  line('#efe8ce','44 23l32 -3M43 28l28 6',1.3)
  pop()
 }
 O('#fff4d9',0,24,23,18)
 O(ink,0,14,13,9);O('#a3a799',-3,11,4,2)
 line(ink,'0 20v6q5 6 11 1M0 26q-6 5 -11 1',2.2)
 pop();pop()
}

let cabinet,finishGlass
const shelves=new Map(),machines=new Map()
function cached(map,k,w,h,draw){
 if(!map.has(k))map.set(k,tile(w*2,h*2,()=>{c.scale(2,2);draw()}))
 c.drawImage(map.get(k),0,0,w,h)
}
function rowAt(i,empty,spin,hit,custom){
 if(spin>0||hit)return shelf(i,empty,spin,hit,custom)
 let x=181+i%3*119,y=224+floor(i/3)*138
 at(x-69,y-74)
 cached(shelves,i+'/'+(empty?2:custom?1:0),138,152,()=>{c.translate(69-x,74-y);shelf(i,empty,0,0,custom)})
 pop()
}
function done(q,i){return q[0]?q[5].includes(i):false}
function altered(q,i){
 let s=q[0]?q[4][q[5].indexOf(i)]:q[4][i]
 return s&&s!==tr(q[1],'p'+i)
}
function inside(q,o){
 let {i=4,spin=0,push=0,hand=0,tip=0,hit=0,coinAt=1,empty=[],fall=0,opened=0,pose=false}=o
 let a=181+i%3*119,b=224+floor(i/3)*138,custom=altered(q,i)
 let slip=E((spin-.69)/.31)
 let jolt=sin(push*PI*4)*sin(PI*push)
 if(!cabinet)cabinet=tile(1200,1500,()=>{c.scale(2,2);hall()})
 c.drawImage(cabinet,0,0,600,750)
 at(300,623,1,jolt*.021);c.translate(-300,-623)
 cached(machines,q[1],600,750,()=>casing(q[1]))
 for(let j=0;j<6;j++){
  let v=j===i
  rowAt(j,empty.includes(j)||done(q,j)||v&&slip>0,v&&slip===0?spin:0,v&&hit,altered(q,j))
 }
 let chute=E(spin*2)*(1-E((fall-.65)/.35))
 if(!q[0]){
  if(chute){
   at();c.globalAlpha=chute
   R(vert(443,106,'#462f28','#1b2029','#0d1321'),120,440,360,106,8,black,3)
   R(steel(537,10),123,537,354,10,4)
   halo(300,447,210,76,'#ffae4e50')
   pop()
  }
  if(chute<1){at(0,chute*43);c.globalAlpha=1-chute;memo(q);pop()}
 }
 else{
  for(let j=0;j<11;j++)R('#381f26',142+j*21,493,9,40,4,'#bf6144',1)
 }
 flap(o.flap||0)
 if(coinAt<1){
  let z=E(coinAt)
  at(430+57*(1-z),504+51*(1-z),1,-.12*sin(z*PI),1-.86*z)
  coin(0,0,1-.44*z,1.4*z);pop()
 }else{R('#ffce65',416,535,26,6,3);halo(430,539,44,33,'#ffaf4680')}
 if(hand>0){
  let j=i%3===2?-1:1
  at();R(null,121,163,358,374,11);c.clip()
  let x=a+j*(94-38*hand-18*tip)
  paw(x,b+195-111*hand-22*tip,j*1.09,-j*(.45+.15*tip),1.09)
  pop()
 }
 if(slip&&fall<1){
  let j=i%3===2?-1:1,drop=fall*fall
  let x=a+j*(-10*slip-6*push-18*tip)+drop*(300-a)*.32
  let y=b+slip*(51+10*push+7*tip)+drop*268+7*jolt
  let r=j*(slip*.48+.19*push+.14*sin(push*PI)+tip*.36+fall*1.45)
  at();R(null,117,160,366,384,12);c.clip()
  at(x,y,1.02+.13*slip,r)
  R('#171422a8',-37,-35,86,91,8);packageArt(i,0,custom);pop()
  pop()
 }
 if(!finishGlass)finishGlass=tile(1200,1500,()=>{c.scale(2,2);glass()})
 c.drawImage(finishGlass,0,0,600,750)
 if(pose)raccoon(308,685,.985,o.blink)
 if(o.tray>0&&!opened){
  let y=o.tray,z=E(min(1,y*1.5)),bounce=y<.6?0:abs(sin((y-.6)*5*PI))*(1-y)
  at();R(null,119,558,256,136,7);c.clip()
  at(248,544+58*z-bounce*25,.68+z*.47,.15*z-.33);packageArt(i,0,custom);pop();pop()
 }
 pop()
 if(opened>0)reveal(q,i,opened)
}
function reveal(q,i,u){
 let e=E(u/.4),f=E((u-.25)/.43),p=E((u-.54)/.31)
 R('rgba(6,14,24,'+.82*e+')',0,0,600,750)
 halo(300,398,335,322,'#ffc76958')
 at(mix(248,300,e),mix(602,375,e),mix(1.13,3.25,e),-.18+.13*e)
 if(f<1)packageArt(i,E(u/.44),altered(q,i))
 if(f>0){
  let w=41+f*40,h=39+f*16
  R(grad(-w,-h,w,h,'#a9764c','#ffe4a1','#c99367'),-w,-h,2*w,2*h,4,ink,1)
  for(let j of [-1,1]){
   at(0,0,j,0,1)
   P('#fff0ba9e',w+' '+(-h)+'L'+(w+10*f)+' -5L'+w+' '+h+'L10 3Z','#b47850',.6)
   line('#fff3cd',w+' '+(-h)+'L8 -6L'+w+' '+h,.5)
   line(cream,'51 13q42 9 24 35T47 66',1);pop()
  }
  at(0,0,.46+.54*p,.075)
  paper(138,94);star(-52,-31,4,copper);star(52,-31,4,copper)
  text(codes[i],0,-32,8,60,red)
  lines(q[4][i],0,-3,122,43,13.5,3,ink)
  text(tr(q[1],'from',{name:iso(q[2])}),0,31,9,114,red,1)
  pop()
  if(p<1)for(let j of [-1,1]){
   at(0,j*h,1,0,j)
   P(vert(-h,h,'#ffd58e','#ffedb7'),-w+' 0L0 '+mix(-h-6,18,p)+'L'+w+' 0Z','#b17950',.7);pop()
  }
 }
 pop()
}
// Absolute mechanical time makes a stopped machine, a sleeping tab and a filmed machine agree.
function mechanics(t,i){
 const beat=(a,d)=>E((t-a)/d)
 return {i,coinAt:K((t-.4)/1.16),hit:t>2.08&&t<2.62,spin:beat(2.36,1.92),
  push:K((t-5.15)/.85),hand:beat(6.26,1.04)-beat(7.63,.64),tip:beat(7.29,.35),
  fall:K((t-7.59)/.38),flap:beat(7.88,.3),tray:K((t-8.06)/.68),opened:K((t-9.51)/2.1)}
}
function zoom(o,t,film){
 let x=181+o.i%3*119,y=224+floor(o.i/3)*138
 const go=(a,d)=>E((t-a)/d)
 let wide=film?1.06:1,k=film?2.45:1.72
 let keys=[[0,300,375,wide],[.65,416,492,1.86],[1.55,416,492,1.86],[2.29,x,y+33,k],[3,x,y+33,k],
  [4.32,x,y+52,k],[6.35,x,y+52,k],[7.56,x,y+77,k*1.05],[8.2,249,570,1.71],[9.35,249,570,1.71],[10.22,300,375,1],[15,300,375,1]]
 if(!film&&t<2.3)return
 if(!film)keys.splice(0,5,[2.3,300,375,1],[3.2,x,y+38,k])
 let n=keys.findIndex(v=>v[0]>t);if(n<1)return
 let [a,b,d,z]=keys[n-1],[u,v,w,s]=keys[n],r=go(a,u-a)
 let scale=mix(z,s,r),cx=mix(b,v,r),cy=mix(d,w,r)
 c.translate(300,375);c.scale(scale,scale)
 c.translate(-max(300/scale,min(cx,600-300/scale)),-max(375/scale,min(cy,750-375/scale)))
}
function drawWorld(g,q,o,t=-1,moving=false){
 use(g,()=>{
  let w=g.canvas.width,h=g.canvas.height,z=min(w/600,h/750)
  R('#0d1621',0,0,w,h);at((w-z*600)/2,(h-z*750)/2,z)
  at()
  if(t>=0&&t<10.22)zoom(o,t,moving)
  inside(q,o);pop()
  R(vert(660,90,'#0d162100','#0d1621'),0,660,600,90)
  dust(600,750);pop()
 })
}
function movie(g,t,q){
 let data=q.data
 if(stage==='result'&&data===machine)data=[0,data[1],data[2],'',data[4],[]]
 drawWorld(g,data,mechanics(t,q.slot),t,true)
}
function poster(g,l){
 use(g,()=>{
  let w=g.canvas.width,h=g.canvas.height,z=max(w/1200,h/630)
  R(ink,0,0,w,h);at((w-1200*z)/2,(h-630*z)/2,z)
  at(831,225,2.54,-.09);c.translate(-300,-398);inside(sample(l),mechanics(7.21,4));pop()
  R(across(0,802,'#0c1e2c','#122737','#102332','#102332ed','#0d1d2a00'),0,0,804,630)
  at(307,315,1,-.05)
  for(let j of [-1,1]){
   at(0,0,1,0,j)
   line('#ef9f59','-210 193h166m88 0h166',3);star(0,193,26,honey)
   for(let k of [-1,1])star(k*30,193,7,ivory)
   pop()
  }
  let a=tr(l,'title').split(' ')
  text(a.slice(0,l?1:3).join(' '),0,-85,110,534,cream,1)
  text(a.slice(l?1:3).join(' '),0,50,l?127:163,548,honey,1)
  pop();dust(1200,630);pop()
 })
}

// The same motor and paper are mixed into the film, even on a quiet phone.
const rate=48000
function track(part='all',ctx){
 let sound=part!=='motor',motor=part!=='effects',n=rate*(sound?seconds:2)
 let b=ctx?ctx.createBuffer(1,n,rate):new AudioBuffer({numberOfChannels:1,length:n,sampleRate:rate}),a=b.getChannelData(0),r=rng(623)
 if(motor){
  for(let j=0;j<n;j++){
   let t=j/rate,k=t*tau*60,p=sin(t*PI),loose=max(0,sin(k+.2)-.76)
   let hum=.071*sin(k)+.025*sin(2*k+.3)+.016*sin(3*k)+.008*sin(4*k)
   a[j]=((.86+.12*p)*hum+.16*loose*(.5+.5*sin(3*PI*t))+.002*(r()-.5))*(sound?min(1,t*4,(seconds-t)*2):1)
  }
 }
 if(!sound)return b
 function voice(t,d,fn){
  let low=0
  for(let i=0,j=round(t*rate);i<d*rate&&i+j<n;i++){
   let v=i/rate,u=v/d,q=r()*2-1;low+=.16*(q-low)
   a[j+i]+=fn(v,u,q,low)*min(1,v*1800,(1-u)*40)
  }
 }
 const ping=(t,f,str,d)=>voice(t,d,(v,u)=>str*exp(-6*u)*(sin(tau*f*v)+.32*sin(tau*f*2.03*v)))
 const clack=(t,f,str,d=.15)=>voice(t,d,(v,u,q,l)=>str*exp(-8*u)*(.61*sin(tau*f*v)+.27*q+.62*l))
 const paper=(t,d,str)=>voice(t,d,(v,u,q,l)=>str*sin(PI*u)**2*(q*.27+l)*(.66+.34*sin(89*v)))
 for(let [t,f] of [[1.24,2028],[1.3,2810],[1.51,1546],[1.79,983]])ping(t,f,.13,.44)
 clack(1.54,350,.31);clack(1.86,207,.19);clack(2.11,486,.32);clack(2.22,305,.18)
 voice(2.35,1.92,(v,u,q,l)=>.093*sin(PI*u)**.5*(sin(960*v+sin(v*10)*3)+l*(1+sin(v*21))))
 for(let i=0;i<9;i++)clack(2.43+i*.19,390-i*14,.108,.08)
 paper(3.53,.59,.22);clack(4.12,232,.21);ping(4.19,708,.07,.65)
 for(let t of [5.31,5.61]){
  clack(t,86,.57,.28);clack(t+.081,307,.21);ping(t+.12,622,.04,.4)
 }
 paper(6.3,.84,.08);clack(7.39,463,.17,.09);paper(7.46,.36,.24)
 clack(7.95,129,.55,.26);clack(8.02,305,.36);clack(8.32,78,.64,.36);clack(8.52,356,.16);paper(8.31,.61,.19)
 for(let t of [9.6,9.96,10.25,10.46,10.78,11.07]){paper(t,.37,.14);paper(t+.045,.07,.24)}
 for(let [t,f] of [[10.8,392],[11.06,493.88],[11.4,587.33],[11.82,783.99]])ping(t,f,.062,1.87)
 return b
}
let ac=null,motor,fx,active,retry=false,watch
function label(){
 let live=ac?.state==='running'
 S.setAttribute('aria-pressed',String(live));S.textContent=say(retry?'retry':live?'on':'off')
}
function stopCue(){
 if(active)try{active.stop()}catch{}
 active=null
}
function hush(failed=false){
 clearTimeout(watch);stopCue();let old=ac;ac=null
 G.close(old);G.loud(false);retry=failed;label()
}
function cue(start,d){
 if(!ac||ac.state!=='running'||d<=0)return
 try{
  stopCue();fx||=track('effects',ac)
  let s=active=ac.createBufferSource();s.buffer=fx;s.connect(ac.destination)
  s.start(0,start,stage==='undo'?seconds-start:d)
 }catch{hush(true)}
}
S.onclick=()=>{
 if(job||asleep)return
 if(ac)return hush()
 let a,started=false
 function fail(){if(ac===a||!a&&!ac)hush(true)}
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  retry=false;label()
  let s=a.createBufferSource();motor||=track('motor',a);s.buffer=motor;s.loop=true;s.connect(a.destination);s.start()
  function check(){
   if(a!==ac)return
   if(a.state==='running'){
    label()
    if(!started&&run){let t=position();cue(t,run.to-t)}
    started=true
   }else if(started||a.state!=='suspended')fail()
  }
  a.onstatechange=check;a.resume().then(check,fail)
  watch=setTimeout(()=>{if(ac===a&&(a.state!=='running'||!a.currentTime))fail()},1100)
 }catch{fail()}
}

let machine=sample(home),draft,stage='',sim='',picked=[],current=4,frameTime=-1,
 run=null,raf=0,asleep=false,job=null,file,prepared,outgoing,slot=4,editing,drag,here,epoch=0,guard=0
const set=(s,t)=>$(s).textContent=t,show=(s,b)=>$(s).hidden=!b,
 add=(p,tag,s='',id='')=>{let e=el(tag);if(id)e.id=id;e.textContent=s;p.append(e);return e},
 row=p=>{let a=add(p,'div');a.className='row';return a},
 para=(p,s,style='')=>{let a=add(p,'p',s);a.className=style;return a},
 hint=(p,k,v)=>para(p,say(k,v),'hint')
function action(p,s,f,id='',style=''){
 let b=add(p,'button',s,id);b.type='button';b.className=style
 b.onclick=e=>{if(!asleep&&!job&&b.isConnected&&(!e.detail||now()>guard))f()}
 return b
}
function btn(p,k,f,id=k,style=''){return action(p,say(k),f,id,style)}
function mainBtn(k,f){return btn(row(W),k,f,k,'gold')}
function risk(p,text){
 if(!danger(text))return
 let a=add(p,'a',say('help'));a.className='help';a.href='/awake/'
}
function stockRisk(){
 let p=$('#slotsRisk')
 p.replaceChildren()
 let text=[...draft[4],$('#name')?.value.slice(0,2048)||'',$('#card')?.value.slice(0,2048)||''].find(danger)
 if(text)risk(p,text)
}
function field(form,k,n,value=''){
 let b=add(form,'label',say(k)),a=add(b,'input','',k)
 a.type='text';a.autocomplete='off';a.dir='auto';a.spellcheck=false
 a.value=value;let support=k==='plan'?add(form,'div'):null
 function check(){
  a.removeAttribute('aria-invalid');a.removeAttribute('aria-describedby')
  let e=form.querySelector('[role="alert"]')
  if(e?.dataset.for===k||!e?.dataset.for)if(e)e.textContent=''
  if(k==='plan'){clearShare();outgoing=null}
  if(!support)return stockRisk()
  support.replaceChildren()
  if(!W.querySelector('.help'))risk(support,a.value.slice(0,2048))
 }
 check();a.oninput=check
 return a
}
function warn(a,k,box=$('#error')){
 box.textContent=say(k);box.dataset.for=a.id
 a.setAttribute('aria-invalid','true');a.setAttribute('aria-describedby',box.id)
 if(a.closest('label'))a.closest('label').after(box)
 a.focus()
 requestAnimationFrame(()=>{
  if(document.activeElement!==a)return
  let v=window.visualViewport,h=v?.height||innerHeight
  let room=Q.contains(a)?min(h,Q.clientHeight):h
  let fits=box.getBoundingClientRect().bottom-a.getBoundingClientRect().top<=room-16
  ;(fits?box:a).scrollIntoView({block:'nearest'})
 })
}
function errorBox(p){add(p,'p','','error').setAttribute('role','alert')}
function big(s){
 G.bigger(s);$('#bigger').setAttribute('aria-label',say('large'));set('#bigger button',say('close'))
 let p=$('#giftWords');p.scrollTop=0;p.focus({preventScroll:true})
}
function clearShare(){
 info.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',say('box'))
}
function invalidate(){
 file=prepared=null;clearShare();film.textContent=say('film')
}
function reset(){
 cancelAnimationFrame(raf);run=null;drag=null;stopCue();frameTime=-1;epoch++
 $('#post').append(film)
 W.replaceChildren();A.replaceChildren();outgoing=null;show('#post',false)
 invalidate();set('#bad','');set('#privacy','')
}
function screen(k,title,style=k,privacy=true){
 reset();stage=k;$('main').className=style
 document.documentElement.lang=lang?'es':'en';document.title=say('title');label()
 set('h1',title);if(privacy)set('#privacy',say('privacy'))
 C.classList.toggle('handle',['coin','choose','stuck','tray','stock','home','ready','result'].includes(stage))
}
function top(focus=true){
 repaint();if(focus){$('h1').focus({preventScroll:true});scrollTo(0,0)}
}
function homePage(broken=false,focus=true){
 sim='';picked=[];draft=null;lang=home;machine=sample(lang);slot=4
 screen('home',say('title'),'home',false)
 if(broken)set('#bad',say('broken'))
 para(W,say('opening'))
 let r=row(W)
 btn(r,'stock',()=>maker(),'stock','gold')
 btn(r,'test',()=>receive(sample(lang),'test'))
 top(focus)
}
function maker(){
 sim='';picked=[]
 if(!draft)draft=[0,lang,'','',sample(lang)[4],[]]
 machine=draft
 screen('stock',say('maker'))
 hint(W,'pick')
 let form=add(W,'form'),group=add(form,'div','','stocking');group.className='slots'
 codes.forEach((code,i)=>slotButton(group,i,()=>drawer(i)))
 risk(add(form,'div','','slotsRisk'),draft[4].join(' '))
 let n=field(form,'name',16,draft[2]),a=field(form,'card',80,draft[3])
 n.autocapitalize='words'
 function update(){
  draft[2]=clean(n.value.slice(0,2048));draft[3]=clean(a.value.slice(0,2048))
  cancelAnimationFrame(raf);raf=requestAnimationFrame(repaint)
 }
 n.addEventListener('input',update);a.addEventListener('input',update)
 errorBox(form)
 let r=row(form),b=add(r,'button',say('wrap'),'wrap');b.type='submit';b.className='gold'
 btn(r,'back',()=>homePage(),'back','plain')
 form.onsubmit=e=>{
  e.preventDefault();if(job||asleep||Q.open)return
  let name=clean(n.value),note=clean(a.value)
  if(!word(name,16))return warn(n,'badName')
  if(note&&!word(note,80))return warn(a,'badNote')
  let q=[0,lang,name,note,draft[4].slice(),[]]
  if(!valid(q))return warn(a,'long')
  draft=q;slot=4;ready()
 }
 top()
}
function slotButton(p,i,fn){
 let b=action(p,'',fn,'slot'+i,'slot');b.style.setProperty('--bulb',colors[i][1])
 add(b,'b',codes[i]);add(b,'span',machine[4][i]).dir='auto'
 return b
}
G.fit(Q)
function drawer(i){
 if(Q.open||stage!=='stock')return
 editing=i
 let a=$('#own'),list=$('#list')
 set('#question',say('slot',{code:codes[i]}));set('#label',say('write'));set('#put',say('put'))
 set('#shut',say('back'));set('#listTitle',say('list'));set('#problem','')
 list.replaceChildren()
 let preset=false
 for(let j=0;j<36;j++){
  let s=say('p'+j),chosen=draft[4][i]===s
  let b=action(list,s,()=>put(s));b.setAttribute('aria-pressed',String(chosen))
  if(chosen)preset=true
 }
 a.value=preset?'':draft[4][i];a.oninput()
 Q.showModal();$('#question').focus({preventScroll:true});Q.scrollTop=0
}
$('#own').oninput=()=>{
 let a=$('#own');a.removeAttribute('aria-invalid');a.removeAttribute('aria-describedby')
 set('#problem','');$('#risk').replaceChildren();risk($('#risk'),a.value.slice(0,2048))
}
$('#fill').onsubmit=e=>{e.preventDefault();put(clean($('#own').value))}
$('#shut').onclick=()=>Q.close()
function put(s){
 if(stage!=='stock'||!Q.open)return
 let i=editing
 if(!word(s,32))return warn($('#own'),'badItem',$('#problem'))
 let items=draft[4].slice();items[i]=s
 if(!fits([0,lang,'x','',items,[]]))return warn($('#own'),'long',$('#problem'))
 draft[4]=items;set('#slot'+i+' span',s)
 Q.close();guard=now()+.26
 $('#slot'+i).focus({preventScroll:true})
 set('#status',say('filled',{code:codes[i],item:iso(s)}))
 stockRisk()
 repaint()
}
function ready(){
 machine=draft;picked=[];sim=''
 screen('ready',say('ready'));hint(W,'how')
 post(machine)
 let r=row(A);btn(r,'preview',()=>receive(machine,'preview'));btn(r,'edit',maker,'edit','plain')
 hint(A,'filmPick')
 let select=row(A);select.classList.add('selector')
 function selectOne(i){
  slot=i;invalidate();mark();repaint()
  set('#status',say('changed',{code:codes[i]}))
 }
 function mark(){
  Array.from(select.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===slot)))
  set('#feature',machine[4][slot])
 }
 codes.forEach((code,i)=>action(select,code,()=>selectOne(i),'show'+i))
 add(A,'p','','feature').dir='auto';mark();hint(A,'filmNote')
 row(A).append(film)
 risk(A,machine.slice(2,5).flat().join(' '));top()
}
function post(q,video=true){
 outgoing=q;set('#send',say(q[0]===1?'reply':q[0]===2?'answer':'send'))
 show('#post',true);film.hidden=!video
 $('#send').className=q[0]===1&&!q[5].length?'plain':'gold'
}
$('#send').onclick=()=>{
 if(job||asleep||!outgoing)return
 if(!valid(outgoing)){set('#status',say('long'));return}
 G.send(location.origin+'/es/vending/you/#'+G.write(outgoing),{info,box:B})
}
function receive(q,kind='',focus=true){
 machine=q;sim=kind;picked=[];current=4
 screen('coin',say('stocked',{name:iso(q[2])}))
 if(kind==='test')hint(W,'sample')
 if(q[3])para(W,q[3],'note').dir='auto'
 risk(W,q.slice(2,5).flat().join(' '))
 hint(W,'gift');options(true)
 btn(row(A),'coin',insert,'coin','plain')
 exitDemo();top(focus)
}
function exitDemo(){
 if(sim==='preview')btn(row(A),'return',ready,'return','plain')
 if(sim==='test')btn(row(A),'stock',maker,'stock','plain')
}
function options(before=false){
 let panel=add(W,'div');panel.className='slots'
 codes.forEach((code,i)=>{
  if(picked.includes(i))return
  slotButton(panel,i,()=>before?insert(i):select(i))
 })
 if(picked.length)action(row(W),say('two',{code:codes[picked[0]]}),()=>result(false),'seventh')
 else btn(row(W),'no',()=>result(true),'seventh')
}
function insert(auto){
 if(stage!=='coin')return
 current=auto??4
 animate('toss','wait',0,1.97,()=>{if(auto==null)choose();else select(auto,true)},auto!=null)
}
function choose(){
 screen('choose',say(picked.length?'second':'choice'))
 if(!picked.length)hint(W,'offer')
 else picked.forEach(i=>slip(W,i,machine[4][i]))
 risk(W,machine[4].join(' '))
 options()
 if(picked.length)btn(row(A),'instead',()=>{picked=[];choose()},'change','plain')
 exitDemo();top()
}
function select(i,auto=false){
 if((!auto&&stage!=='choose')||picked.includes(i)||picked.length>=2)return
 current=i
 animate('turn','roll',2.04,4.51,stuck)
}
function stuck(){
 screen('stuck',say('snag'),'action')
 frameTime=4.51
 mainBtn('push',shove)
 hint(W,'gesture');btn(row(W),'openNow',unwrapped,'skip','plain')
 top()
}
function shove(){
 if(stage!=='stuck')return
 animate('fall','coming',5.15,9.25,tray)
}
function tray(){
 screen('tray',say('drop'),'action');frameTime=9.25
 let b=mainBtn('open',undo),down
 // A quick tap after a horizontal flick can lose its compatibility click.
 // Give the native click first refusal. Never synthesize a press after a scroll.
 b.onpointerdown=e=>{if(e.isPrimary&&e.pointerType==='touch')down=[e.pointerId,e.clientX,e.clientY]}
 b.onpointercancel=()=>down=null
 b.onpointerup=e=>{
  let d=down;down=null
  if(!d||d[0]!==e.pointerId||Math.hypot(d[1]-e.clientX,d[2]-e.clientY)>10)return
  if(document.elementFromPoint(e.clientX,e.clientY)!==b)return
  setTimeout(()=>{if(b.isConnected&&stage==='tray'&&!asleep&&!G.reading())b.click()},130)
 }
 hint(W,'gentle')
 top()
}
function undo(){if(stage==='tray')animate('undo','untying',9.51,11.7,unwrapped)}
function unwrapped(){
 if(!picked.includes(current)&&picked.length<2)picked.push(current)
 slot=current;result(false)
}
function slip(p,i,s){
 let box=add(p,'div');box.className='slip'
 add(box,'b',codes[i]);add(box,'span',s).dir='auto'
}
function result(none){
 let beforeCoin=stage==='coin'
 let ids=none?[]:picked.slice(),q=[1,lang,machine[2],'',ids.map(i=>machine[4][i]),ids]
 screen(none?'none':'result',say(none?'no':'yours'),none?'pose':'result')
 if(none)hint(W,'plainSend')
 else{
  frameTime=12
  ids.forEach(i=>slip(W,i,machine[4][i]))
  para(W,say('from',{name:iso(q[2])}),'note')
  risk(W,[q[2],...q[4]].join(' '))
  if(!sim)hint(W,'tell',{name:iso(q[2])})
 }
 if(sim)mainBtn('demo',()=>reply(q))
 else post(q,!none)
 let r=row(A)
 if(!none&&ids.length===1)btn(r,'second',choose)
 if(!none&&ids.length===2)action(r,say('remove',{code:codes[ids[1]]}),()=>{picked.pop();current=slot=picked[0];result(false)},'remove')
 if(none&&picked.length)btn(r,'back',()=>result(false))
 else btn(r,none?'back':'instead',()=>{picked=[];if(beforeCoin)receive(machine,sim);else choose()},'change','plain')
 if(!none){
  btn(r,'large',()=>big(ids.map(i=>codes[i]+'\n'+machine[4][i]).join('\n\n')+'\n'+say('from',{name:iso(q[2])})),'large','plain')
  if(ids.length===2)hint(A,'secret')
  if(!sim){hint(A,'filmChosen',{code:codes[slot]});row(A).append(film)}
 }
 exitDemo();top()
}
function reply(q,focus=true){
 let [kind,l,name,note,items,ids]=q
 machine=q;picked=[]
 let title=!ids.length?say('quiet'):kind===2?say('planFrom',{name:iso(name)}):ids.length===1?say('chosen',{code:codes[ids[0]]}):say('both',{first:codes[ids[0]],last:codes[ids[1]]})
 screen('reply',title,'pose',!!ids.length)
 if(!ids.length){
  para(W,say('no'),'note');exitDemo();top(focus);return
 }
 if(kind===2)para(W,note,'note').dir='auto'
 else hint(W,'turn')
 ids.forEach((i,j)=>slip(W,i,items[j]))
 risk(W,[name,note,...items].join(' '))
 if(kind===1){
  let form=add(W,'form'),input=field(form,'plan',80)
  errorBox(form)
  let b=add(row(form),'button',say(sim?'demoTime':'answer'),'when');b.type='submit';b.className='gold'
  if(!sim)hint(W,'samechat')
  form.onsubmit=e=>{
   e.preventDefault();if(asleep||job)return
   let t=clean(input.value),plan=[2,l,name,t,items,ids]
   if(!word(t,80))return warn(input,'badTime')
   if(!valid(plan))return warn(input,'long')
   if(sim)return reply(plan)
   outgoing=plan;$('#send').click()
  }
 }
 if(kind===2)btn(row(A),'large',()=>big([title,note,...items.map((s,j)=>codes[ids[j]]+'\n'+s)].join('\n\n')),'large','plain')
 exitDemo();top(focus)
}


function position(){return run?min(run.to,run.from+now()-run.start):frameTime}
function repaint(){
 if(asleep||job)return
 let t=position(),i=stage==='ready'?slot:current
 let o=t>=0?mechanics(t,i):{i,coinAt:['choose','none','reply'].includes(stage)?1:0}
 o.pose=stage==='reply'||stage==='none'
 o.empty=stage==='none'?[]:picked.slice()
 if(stage==='ready')o.hit=true
 let q=stage==='stock'?[0,lang,G.letters(machine[2]).slice(0,16).join(''),G.letters(machine[3]).slice(0,80).join(''),machine[4],[]]:machine
 drawWorld(C.getContext('2d'),q,o,t)
 let k=stage==='stuck'?'stuck':stage==='fall'?'paw':stage==='tray'?'tray':stage==='result'||stage==='undo'?'unwrap':
  o.pose?(q[5].length===1?'keeperOne':q[5].length?'keeper':'settled'):o.coinAt===1?'inside':'glass'
 let label=say(k,{code:codes[i]})
 if(C.getAttribute('aria-label')!==label)C.setAttribute('aria-label',label)
}
function advance(){
 if(!run)return
 let f=run.next,tail=stage==='undo'&&!calm.matches?active:null
 if(tail)active=null
 run=null;cancelAnimationFrame(raf);stopCue();f()
 if(tail)active=tail
}
function tick(){
 if(!run||asleep)return
 if(calm.matches||position()>=run.to)return advance()
 repaint();raf=requestAnimationFrame(tick)
}
function animate(k,title,from,to,next,canOpen=k!=='toss'){
 screen(k,say(title),'action',false)
 run={from,to,next,start:now()};frameTime=from
 if(calm.matches){
  run=null;next()
  if(k!=='toss'||stage==='choose')cue(k==='toss'?1.24:k==='turn'?2.1:k==='fall'?8.3:10.48,.32)
  return
 }
 if(canOpen)btn(row(W),'openNow',unwrapped,'skip','plain')
 top();cue(from,to-from);run.start=now();tick()
}
function point(e){
 let r=C.getBoundingClientRect()
 return [(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*750/r.height]
}
C.onpointerdown=e=>{
 if(!e.isPrimary){drag=null;return}
 if(e.button||job||asleep||G.reading()||run||now()<guard)return
 let [x,y]=point(e)
 drag={id:e.pointerId,epoch,x,y,left:e.clientX,top:e.clientY}
 try{C.setPointerCapture(e.pointerId)}catch{}
}
function drop(e){
 if(!drag||e.pointerId!==drag.id)return
 let d=drag;drag=null
 if(e.type!=='pointerup'||job||asleep||d.epoch!==epoch||G.reading())return
 let [x,y]=point(e),dx=e.clientX-d.left,dy=e.clientY-d.top,tap=Math.hypot(dx,dy)<13
 if(stage==='stuck'&&(tap||abs(dx)>32&&abs(dx)>abs(dy)))return shove()
 if(stage==='coin'&&d.x>360&&d.y>435&&d.y<620&&(tap||dx< -20||dy< -20))return insert()
 if(!tap||x<0||x>600||y<0||y>750)return
 if(stage==='tray')return undo()
 if(stage==='result')return $('#large').click()
 if(stage==='home')return receive(sample(lang),'test')
 if(x>121&&x<479&&y>164&&y<441){
  let cell=(u,v)=>floor((u-121)/119.4)+3*+(v>302),i=cell(x,y)
  if(d.x<=121||d.x>=479||d.y<=164||d.y>=441||cell(d.x,d.y)!==i)return
  if(stage==='stock')drawer(i)
  else if(stage==='ready')$('#show'+i).click()
  else if(stage==='choose')select(i)
  else if(stage==='coin')insert(i)
 }else if(stage==='coin'&&machine[3]&&y>447&&x<367)big(machine[3])
}
C.onlostpointercapture=drop
addEventListener('pointerup',drop);addEventListener('pointercancel',drop)
addEventListener('resize',()=>{drag=null})
addEventListener('blur',()=>{drag=null})
calm.onchange=()=>{if(calm.matches&&run&&!asleep)advance()}
const shareWords=new Map(['instruction','copied','copy','show'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let n of [info,...info.querySelectorAll('button')])for(let t of n.childNodes)
  if(t.nodeType===3&&shareWords.has(t.data))t.data=shareWords.get(t.data)
 if(!B.hidden)B.setAttribute('aria-label',say('manual'))
}).observe(info,{childList:true,subtree:true})


const spec={width:864,height:1080,fps:30,bitrate:4100000}
let engine
const movieLib=import('/weightless/movie.js').then(async lib=>{
 let test=async sound=>{try{return (await lib.canFilm({...spec,sound})).ok}catch{return false}}
 let audio=await test({sampleRate:48000,numberOfChannels:1})
 return engine={audio,lib}
}).catch(()=>null)
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})
fonts.then(repaint)
async function give(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(file!==f||asleep)return
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000);info.textContent=say('download')
}
// A short, single-cluster WebM for browsers that offer Opus but cannot write AAC.
async function fixed(p,sound,signal,progress){
 const clock=()=>performance.now()/1000,bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256)
 }
 function tag(id,...args){
  let b=new Blob(args.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(id),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let sheet=el('canvas');sheet.width=v.width;sheet.height=v.height
 let g=sheet.getContext('2d',{alpha:false}),frames=[],err,video,audio,head,first,count=0
 function check(){if(err||signal.aborted)throw 0}
 function encoder(Type,config,i){
  let q=new Type({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   else count++
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 function close(){for(let q of [audio,video])if(q&&q.state!=='closed')q.close()}
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  signal.addEventListener('abort',close,{once:true})
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=clock()+6
   while(video.encodeQueueSize>5){check();if(clock()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%4===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,p)
   let frame=new VideoFrame(sheet,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
  if(count!==seconds*30||first===undefined)throw 0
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
 }finally{signal.removeEventListener('abort',close);close();sheet.width=sheet.height=1}
}
function record(a,q,signal,progress){
 return new Promise((resolve,reject)=>{
  let sheet=el('canvas');sheet.width=spec.width;sheet.height=spec.height
  let ctx=sheet.getContext('2d',{alpha:false}),chunks=[],rec,video,bus,finished=false,all=false,frame
  function abort(){finish(false)}
  function finish(ok){
   if(finished)return
   finished=true;cancelAnimationFrame(frame);signal.removeEventListener('abort',abort)
   try{if(rec&&rec.state!=='inactive')rec.stop()}catch{}
   for(let tr of [...(video?.getTracks()||[]),...(bus?.stream.getTracks()||[])])tr.stop()
   sheet.width=sheet.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:q.mime.split(';')[0]}));else reject()
  }
  try{
   if(signal.aborted)return abort()
   signal.addEventListener('abort',abort,{once:true})
   movie(ctx,0,q)
   bus=a.createMediaStreamDestination();video=sheet.captureStream(spec.fps)
   video.addTrack(bus.stream.getAudioTracks()[0])
   let src=a.createBufferSource();src.buffer=q.sound;src.connect(bus)
   rec=new MediaRecorder(video,{mimeType:q.mime,videoBitsPerSecond:spec.bitrate})
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   rec.onerror=abort;rec.onstop=()=>finish(all);rec.start()
   let zero=a.currentTime+.08
   src.start(zero)
   function tick(){
    if(finished)return
    try{
     if(a.state!=='running')return abort()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){all=true;rec.stop();return}
     movie(ctx,t,q);progress(t/seconds);frame=requestAnimationFrame(tick)
    }catch{abort()}
   }
   tick()
  }catch{abort()}
 })
}
film.onclick=async()=>{
 if(job)return job.abort()
 if(asleep||!['ready','result'].includes(stage)||film.hidden||!valid(machine))return
 if(file)return give(file)
 let q=prepared||{data:machine,slot},token=job=new AbortController(),{signal:stop}=token,rec,timeout
 let controls=Array.from(document.querySelectorAll('button')).filter(b=>!b.disabled&&b!==film)
 drag=null;cancelAnimationFrame(raf);let resumeSound=!!ac
 hush();clearShare();controls.forEach(b=>b.disabled=true)
 function finish(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;if(resumeSound){retry=true;label()}controls.forEach(b=>b.disabled=false)
  film.textContent=say(file?'share':prepared?'record':'film');repaint()
 }
 stop.addEventListener('abort',finish,{once:true})
 let lastProgress=-1
 function progress(x){
  if(stop.aborted||x<=lastProgress)return
  lastProgress=x
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(job===token){token.abort();info.textContent=say('fail')}},40000)
  film.textContent=say('stop',{n:round(100*K(x))})
 }
 progress(0)
 try{
  let blob
  if(prepared){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await rec.resume()
   if(stop.aborted)return
   blob=await record(rec,q,stop,progress)
  }else{
   await Promise.race([Promise.all([fonts,movieLib]),new Promise(r=>setTimeout(r,3500))])
   if(stop.aborted)return
   q.sound=track()
   if(engine?.audio)try{
    blob=(await engine.lib.film({...spec,seconds,signal:stop,sound:q.sound,onProgress:progress,draw:(ctx,t)=>movie(ctx,t,q)})).blob
   }catch{if(stop.aborted)return}
   if(stop.aborted)return
   if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder){
    try{blob=await fixed(q,q.sound,stop,progress)}catch{if(stop.aborted)return}
   }
   if(stop.aborted)return
   if(!blob?.size){
    q.mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
    if(!q.mime||!C.captureStream)throw Error()
    prepared=q;return
   }
  }
  if(stop.aborted)return
  if(!blob?.size)throw Error()
  file=new File([blob],say(blob.type.startsWith('video/webm')?'webm':'movie'),{type:blob.type})
  prepared=null
 }catch{if(!stop.aborted){prepared=null;info.textContent=say('fail')}}
 finally{finish()}
}

function load(focus=true){
 here=location.href;job?.abort();hush()
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
 if($('#giftWords'))set('#giftWords','')
 $('#own').value='';draft=null;sim='';picked=[];guard=0
 if(!location.hash&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return homePage(false,focus)
 let q
 try{q=G.read();if(!valid(q))throw 0}catch{return homePage(true,focus)}
 lang=q[1]
 if(q[0])reply(q,focus);else receive(q,'',focus)
}
function navigate(){if(location.href!==here)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 asleep=true;cancelAnimationFrame(raf);drag=null
 if(run)run.paused=position()
 if(ac)hush(true)
 job?.abort()
},()=>{
 asleep=false;navigate()
 if(run){if(run.paused!=null)run.start=now()-(run.paused-run.from);tick()}else repaint()
})
load(false)
window.VENDING={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx,home)
 else movie(ctx,Number.isFinite(t)?min(seconds,max(0,t)):0,{data:sample(home),slot:4})
}}
})()
