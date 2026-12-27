/* Knock knock. Somebody opens the link and they’re standing in their own front hall at night, and there’s a shape in the glass. They say who’s there, the letter flap answers, and when the door opens it’s really there on the step in the snow, completely serious: a lettuce in a scarf, a cow who won’t wait, a goldfish in a tank, a mouse with her hat in her hands who hasn’t got a joke. Whoever’s let in stays, and by the end there’s a kettle on. The Spanish side has its own jokes and opens with la vieja Inés, who’s come about a ribbon. The paintings are by ChatGPT’s picture engine from descriptions by Claude. The joke, the names and who’s already in the hall travel in the link and nowhere else: pointcast.xyz/knockknock/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
// Registration in hall pixels. Slot coordinates are feet, followed by height.
// Each visitor row is [file stem, visible height, feet x, feet y, scale in the hall].
// Keep this order. The three numbers after the last visitor encode Inés’s ribbons.
const P={
 root:'/knockknock/',shut:'shut.jpg',open:'open.jpg',paws:'dog-paws.jpg',under:'dog-under.jpg',empty:'dog-empty.jpg',lean:'v/dog.webp',bed:[868,985,254,290],folder:'v/',ext:'.webp',
 w:1122,h:1402,square:384,door:[358,215,406,866],glass:[402,259,318,432],
 clear:[362,229,389,830],leaf:[180,337,1222],edge:1027,mat:[425,950,265,52],
 rug:[350,1090,765],table:[822,795,284,350],keys:[770,810],hooks:[230,330],
 flap:[475,742,175,36],step:[558,985,302],snail:[561,985,108],
 basket:[875,1070,247,195],ear:[934,1150,1],dog:[925,1050,1],
 shadow:[557,542,490,34],lamp:[950,622,280],porch:[677,408,215],
 ribbon:[205,226,1],cow:[567,1290,864],stand:[72,1000,115,213],
 places:[[409,1336,252],[720,1329,244],[279,1191,200],[830,1185,173],
 [121,1200,176],[382,1059,160],[754,1052,162],[957,1036,158],
 [148,1384,225],[968,1383,234],[550,1156,199],[562,1381,191]],
 caption:[561,54,991],shout:[561,183,847,264],kettle:[875,751,.69],poster:[561,528,1122],plate:[561,676,724,142],
 visitors:[
 ['lettuce',270,192,352,.84],['cow',316,192,352,1.2],['owl',279,178,352,.98],['orange',230,191,352,.7],
 ['banana',292,190,352,.92],['canoe',317,176,352,.9],['alpaca',310,191,352,1.12],['toucan',290,191,352,.9],
 ['tank',286,190,352,.84],['ghost',215,191,352,.8],['pencil',280,191,352,.84],['turnip',287,191,352,.84],
 ['ines',292,191,352,.96],['goat',315,191,352,1.08],['doughnut',241,192,352,.72],['hen',295,191,352,.86],
 ['snail',244,191,352,.51],['leaf',257,191,352,.7],['bee',205,191,352,.62],['shoe',258,191,352,.72],
 ['mittens',262,192,352,.72],['butter',263,191,352,.72],['radio',309,191,352,.84],['mouse',245,192,352,.72]
 ]
}
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#hall'),W=$('#actions'),T=$('#text'),X=$('#extra'),I=$('#status'),B=$('#link'),S=$('#sound'),F=$('#film'),
 {sin,cos,PI,exp,min,max,round,abs}=Math,K=t=>min(1,max(0,t)),E=t=>K(t)**2*(3-2*K(t)),
 now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion: reduce)'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 seconds=15,words=`
title knock knock.|toc, toc.
home pointcast|pointcast
english English|English
spanish español|español
off sound off|sin audio
on sound on|sonido
retry retry sound|reintentar
who who’s there?|¿quién es?
later not now|ahora no
wait of course. the hall goes quiet.|claro. todo queda en silencio.
resume pick up here|seguir
back knock back|responder
pick send a knock|toca tú
mouse i miss you|te extraño
edit write your own|inventa uno
choose who’s knocking?|¿quién toca?
return send this link back to whoever knocked. it carries the visitors and this new knock. the earlier words stay behind.|devuélvele el enlace a quien tocó. viajan las visitas y lo que acabas de escribir. los mensajes anteriores se quedan aquí.
name your name · 12 letters|tu nombre · 12 letras
custom your visitor|tu visita
clue who’s there? · 22 letters|¿quién es? · 22 letras
line last line · 90 letters|remate · 90 letras
question {word} who?|¿dijiste «{word}»?
badname a name up to 12 letters, please.|escribe un nombre de hasta 12 letras.
badword one line, up to {n} letters.|una línea de hasta {n} letras.
privacy anyone with the link can read this. leave private details out.|quien tenga el enlace puede leerlo. evita los datos privados.
kind we can leave the joke here.|podemos dejar el chiste aquí.
say find the words|buscar las palabras
or or|o
awake have some company|tener compañía
preview see it|verlo
again play again|repetir
change change it|cambiar
cancel go back|volver
send send it|enviar
film as a video|en video
tap tap to record|grabar
save send or save|compartir
stop cancel · {n}%|parar · {n}%
fail no video this time. try the link.|no salió el video. prueba el enlace.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
loading one moment, then try again.|un momento. vuelve a intentar.
mp4 knock-knock.mp4|toc-toc.mp4
webm knock-knock.webm|toc-toc.webm
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
box copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
instruction use copy or press and hold|toca copiar o mantén el dedo encima
show show the link|ver el enlace
copyIt copy the link|copiar enlace
copied link copied |enlace copiado 
story in words|en texto
dark a warm lamp, coats and a rug. the little dog sleeps in a basket. a soft shape behind the ribbed glass.|una lámpara encendida, abrigos y una alfombra. el perrito duerme en su canasta. se distingue una silueta tras el vidrio estriado.
rest the glass is clear. the little dog is asleep.|ya no se ve nada tras el vidrio. el perrito duerme.
knocks two soft knocks. the door moves a little. the dog lifts one ear.|dos golpecitos. la puerta se mueve un poco. el perro levanta una oreja.
flap the letter flap lifts.|se levanta la tapita del buzón.
fog the glass is fogging up. the dog sighs.|se empaña el vidrio. el perro suspira.
enough the dog has gone back to sleep.|el perro se volvió a dormir.
step the door opens onto snow. on the step, {guest}.|se abre la puerta. nieva. en la entrada, {guest}.
empty snow on the step. nobody there.|nieve en la entrada. no hay nadie.
down look down…|mira abajo…
cow the cow gets there first.|la vaca se adelanta.
enter in comes {guest}.|pasa {guest}.
inside in the hall now|ya en la entrada
here already here|en casa
end twelve. someone puts the kettle on.|ya somos doce. alguien pone agua para el té.
tea twelve visitors on the rug. steam curls from the kettle.|doce visitas en la alfombra. sale vapor de la tetera.
new another door|otra puerta
short too much for one link. try a shorter line.|no cabe en el enlace. prueba con menos palabras.
color what color?|¿de qué color?
red red|rojo
blue blue|azul
gold gold|oro
ribbon a {color} ribbon|un listón de color {color}
ines just right for my shawl.|justo el que le faltaba a mi chal.
shawl a little room for my shawl, please.|un rinconcito para mi chal, por favor.
duo the owl offers the alpaca a suitcase. the alpaca says yes.|el búho le ofrece su maleta a la alpaca. la alpaca dice que sí.
cool the butter asks for a cool spot. the lettuce offers the other end of its scarf.|la mantequilla pide un lugar fresco. la lechuga le ofrece el lado frío de la bufanda.
boat the canoe is taking the goldfish for a sail. tank and all.|la canoa lleva al pez de paseo. con todo y pecera.
cows both cows are waiting for the other to finish.|cada vaca espera a que termine la otra.
game the toucan and the ghost are playing hide-and-seek. the sheet is still there.|el tucán y el fantasmita juegan a las escondidas. la sábana sigue ahí.
pair the mittens have taken the wooden shoe for a walk.|las manoplas sacaron a pasear al zapato de madera.
slow the tortoise went ahead to hold the door for the snail.|Inés se adelantó para sostenerle la puerta al caracol.
n0 a lettuce in a scarf|una lechuga con bufanda
a0 lettuce.|la lechuga.
q0 lettuce who?|¿qué falta?
b0 lettuce in, it’s freezing out here.|un abrigo. traigo cien hojas y ni una es de lana.
c0 the lettuce is hanging up its scarf, one end at a time.|la lechuga le dejó la bufanda al perchero. le quedaba muy bien.
n1 an interrupting cow|la vaca que interrumpe
a1 interrupting cow.|la vaca que interrumpe.
q1 interrupting cow wh…|¿a quién interru…
b1 MOO!|¡MUUU!
c1 the cow has waited her turn to say good evening.|la vaca pide la palabra. esta vez sí espera.
n2 an owl with a suitcase|un búho con maleta
a2 owls say.|el búho de la una.
q2 owls say who?|¿de la tarde?
b2 yes, they do.|de la mañana. por la tarde soy el de la siesta.
c2 the owl packed a night-light. it’s for the suitcase.|el búho trajo una lamparita para la maleta. le da miedo la oscuridad.
n3 an orange|una naranja
a3 orange.|media naranja.
q3 orange who?|¿y la otra?
b3 orange you going to ask how i got here? i rolled.|vino conmigo. si nos dejas pasar, entramos de una pieza.
c3 the orange has a little patch of sunshine saved for the rug.|la naranja guardó un rayito de sol para la alfombra.
n4 a banana|un plátano
routine the banana that repeats itself|el plátano que se repite
a4 banana.|un plátano.
q4 banana who?|¿uno nada más?
b4 orange you glad i didn’t say banana?|se quedó contando los plátanos. le salen tres y solo hay uno.
c4 the banana hangs up its coat. the coat is also yellow.|el plátano cuelga su abrigo. también es amarillo.
saveSeat the orange is keeping a place for the banana.|la naranja le guarda un lugar al plátano.
n5 a canoe|una canoa
a5 canoe.|la canoa.
q5 canoe who?|¿de remos?
b5 canoe tell me where you keep the lake?|sí. venía remando y acabé patinando.
c5 the canoe has found the umbrella stand. the umbrellas are aboard.|la canoa ya recogió a todos los paraguas. van río abajo.
n6 an alpaca with too many bags|una alpaca con mil maletas
a6 alpaca.|la alpaca.
q6 alpaca who?|¿qué traes?
b6 alpaca little lighter next time.|lo indispensable. las maletas vienen llenas de otras maletas.
c6 the smallest suitcase is for the luggage tags.|la alpaca pregunta dónde dejar las maletas. la más chica trajo equipaje.
n7 a toucan with a board game|un tucán con un juego de mesa
a7 toucan.|el tucán del juego de mesa.
q7 toucan who?|¿qué juego?
b7 toucan play this game. i brought the board.|a ver quién pone la mesa. te toca.
c7 the toucan is explaining the rules to the dog. again.|el tucán ya repartió las fichas. al perro le tocó la casita.
n8 a goldfish in a tank|un pez en su pecera
a8 the plumber.|un pez.
q8 the plumber who?|¿qué traes?
b8 i fixed your leak. i saved you every drop.|la gotera de tu cocina. ¿me la puedo quedar?
c8 the goldfish has brought its own window.|el pez pregunta si puede estacionar la pecera.
n9 a very small ghost|un fantasmita
a9 boo.|bu.
q9 boo who?|¿bu?
b9 oh, come here. we don’t have to talk. i can just sit with you.|bu… buenas noches. ¿te hago compañía?
c9 the little ghost has made room beside it.|el fantasmita te hizo un lugar a su lado.
n10 a broken pencil|un lápiz en dos pedazos
a10 a broken pencil.|medio lápiz.
q10 a broken pencil who?|¿nada más medio?
b10 never mind. it’s pointless.|el otro medio viene detrás. no quisimos dejar el cuento a medias.
c10 the two halves are writing to each other.|las dos mitades se escriben cartas.
n11 a turnip|un nabo
a11 turnip.|el nabo. vengo a quedarme.
q11 turnip who?|¿a vivir?
b11 turnip the heat a little. i’m still in the frozen vegetables.|a echar raíces. con una maceta me conformo.
c11 the turnip is trying out a flowerpot for size.|el nabo se está probando una maceta.
n12 an old tortoise in a shawl|la vieja Inés con su chal
a12 may.|la vieja Inés.
q12 may who?|¿qué quería?
b12 may i come in? it was may when i set out.|un listón.
c12 the tortoise has saved you the warm half of her shawl.|Inés te guarda un lugar bajo el chal.
n13 a goat|una cabra
a13 your paper.|la cabra que da la hora.
q13 your paper who?|¿la hora?
b13 your paper’s here. shall i read you the parts i ate?|la una y media. la otra media me la comí en el camino.
c13 the goat is reading the label on the rug. so far, just reading.|la cabra lee la etiqueta del tapete. por ahora, solo la lee.
n14 a doughnut with a secret|una dona con un secreto
a14 doughnut.|la dona.
q14 doughnut who?|¿qué traes?
b14 doughnut tell a soul. there’s another one in the bag.|un secreto. no te puedo decir que hay otra dona en la bolsa.
c14 the doughnut has told the umbrella stand. it won’t say a word.|la dona se lo contó al perchero. es de toda confianza.
n15 a hen with an egg|una gallina con un huevo
a15 the chicken.|la gallina. ya sé quién llegó primero.
q15 the chicken who?|¿el huevo?
b15 could you put it in writing that i got here before the egg?|yo. el huevo dio el segundo toc.
c15 the egg would like a cup of its own.|el huevo pregunta si hay una silla que no ruede.
n16 a snail|un caracol
a16 snail.|el caracol.
q16 snail who?|¿dónde?
b16 down here. i knocked on thursday.|aquí abajo. toqué el jueves. apenas voy llegando al viernes.
c16 the snail has started across the rug. pencil us in for sunday.|el caracol ya empezó a cruzar la alfombra. nos vemos el domingo.
n17 a leaf|una hoja
a17 leaf.|una hoja.
q17 leaf who?|¿en blanco?
b17 leaf the door open. the tree’s still taking off its coat.|en rojo. al árbol se le acabó la tinta verde.
c17 the leaf has chosen a coat pocket for the winter.|la hoja escogió un bolsillo para pasar el invierno.
n18 a bee|una abeja
a18 bee.|la abeja.
q18 bee who?|¿sola?
b18 bee honest. are the flowers on that rug real?|sí. el zumbido viene conmigo, pero no ocupa silla.
c18 the bee has counted the flowers on the rug twice.|la abeja ya contó dos veces las flores de la alfombra.
n19 a wooden shoe|un zapato de madera
a19 wooden shoe.|un zapato de madera.
q19 wooden shoe who?|¿y tu pareja?
b19 wooden shoe like to go for a walk? i know a lovely forest.|se quedó tocando en la puerta de al lado. vamos paso a paso.
c19 the wooden shoe has introduced itself to both boots.|el zapato de madera ya conoce a las dos botas.
n20 a pair of mittens|un par de manoplas
a20 a pair of mittens.|las manoplas.
q20 a pair of mittens who?|¿quién tocó?
b20 i did the first knock. she did the second.|yo di el primer toc. mi compañera dio el otro.
c20 the mittens have found a pocket for two.|las manoplas encontraron un bolsillo para dos.
n21 butter under an umbrella|mantequilla bajo un paraguas
a21 butter.|la mantequilla.
q21 butter who?|¿con qué?
b21 butter let me stand somewhere cool. i’m on a roll here.|con paraguas. por si llueven tostadas.
c21 the butter would like to be somewhere cooler.|la mantequilla pregunta por un lugar más fresco.
n22 an old radio|un radio antiguo
a22 tune.|el radio.
q22 tune who?|¿quién toca?
b22 tune in tomorrow for the answer.|ahora, yo. después de la pausa, la orquesta.
c22 the radio is taking requests. the rug would like a waltz.|el radio acepta peticiones. la alfombra pide un vals.
n23 a mouse holding her hat|una ratoncita con el sombrero en las manos
a23 {name}.|{name}.
q23 {name} who?|¿{name}?
b23 {name} who misses you.|{name}, que te extraña.
c23 the little dog comes over and leans against her.|el perrito se acerca y se recarga en ella.
`
const dict=new Map(words.trim().split('\n').map(row=>{
 let j=row.indexOf(' ');return [row.slice(0,j),row.slice(j+1).split('|')]
})),tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,s)=>v[s]),
 L=(k,v)=>tr(lang,k,v),iso=s=>'\u2068'+s+'\u2069',id=n=>n>=24?12:n,
 clean=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' '),
 word=(s,n)=>typeof s==='string'&&s.length<=700&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s),
 int=(n,m)=>Number.isInteger(n)&&n>=0&&n<m,
 sample=l=>[1,l,[],l?12:0],demo=sample(home),
 native=x=>x.length===4,ines=x=>native(x)&&x[1]===1&&x[3]===12,
 banana=x=>native(x)&&x[3]===4,cow=x=>native(x)&&x[3]===1,
 slow=x=>native(x)&&x[3]===16,mouse=x=>x[3]===23,
 guest=x=>banana(x)?3:x[3],color=j=>['red','blue','gold'][j],
 who=(l,n)=>tr(l,'n'+id(n))+(n>=24?' · '+tr(l,'ribbon',{color:tr(l,color(n-24))}):'')
function valid(x){
 if(!Array.isArray(x)||x[0]!==1||!int(x[1],2)||!Array.isArray(x[2])||x[2].length>=12||
    !x[2].every(n=>int(n,27))||!int(x[3],24))return false
 if(mouse(x))return x.length===5&&word(x[4],12)
 return native(x)||x.length===6&&word(x[4],22)&&word(x[5],90)&&G.write(x).length<=4096
}
function concerned(s){
 let a=s.normalize('NFD').replace(/[\p{M}\p{Cf}'’]/gu,'').toLowerCase().replace(/[^\p{L}]+/gu,' ').trim()
 return /(?:^| )(?:help me|please help|i need help|im hurt|im sad|i am sad|im not fine|i feel alone|i feel lost|im alone|i miss my mom|i miss my dad|i am hurt|i feel unsafe|i (?:want to|wanna) die|i (?:cant go on|cant cope|cant breathe|dont want to live)|(?:i am|im|i feel) (?:in danger|not safe|not ok|not okay|scared|afraid|being hurt|being abused|unsafe|suicidal|in trouble)|kill myself|hurt myself|end my life|suicide|my .+ died|no estoy (?:bien|a salvo)|no puedo mas|ayudame|auxilio|tengo miedo|necesito ayuda|estoy (?:en peligro|en riesgo|muy mal|triste)|me (?:pegan|hacen dano|lastiman|quiero morir)|no quiero vivir|quiero (?:matarme|morirme|morir)|suicidio|se murio|murio mi|me siento muy mal|estoy mal|me siento mal)(?: |$)/u.test(a)
}
function lines(x,round=0){
 let [,l,,j]=x,opt={name:mouse(x)?iso(x[4]):''}
 if(x.length===6)return [x[4],tr(l,'question',{word:iso(x[4])}),x[5]]
 let k=banana(x)&&round===3?3:j
 return [tr(l,'a'+k,opt),tr(l,'q'+k,opt),tr(l,'b'+j,opt)]
}
function chat(x,all){
 let m=all.map(id),j=m[m.length-1]
 if(j===23)return tr(x[1],'c23')
 for(let [a,b,k] of [[1,1,'cows'],[6,2,'duo'],[21,0,'cool'],[5,8,'boat'],[7,9,'game'],[20,19,'pair'],[16,12,'slow']]){
  if((j===a||j===b)&&m.slice(0,-1).includes(j===a?b:a))return tr(x[1],k)
 }
 return tr(x[1],banana(x)?'saveSeat':'c'+j)
}
let lang=home,mode='',x,historyList=[],phase='',rounds=0,ribbon=0,age=0,last=0,raf,away=false,job,file,prepared,here,
 draft=null,previous=null,muted=true,retry=false,ac,backTo='',savedHall=null
let c
const ink='#392234',cream='#fff0bd',coal='#20203a',gold='#fbb449',red='#bb4340',green='#18716c'
function at(x=0,y=0,z=1,a=0,h=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,h)}
function pop(){c.restore()}
function paint(f,s,n=3,p){
 if(f){c.fillStyle=f;p?c.fill(p):c.fill()}
 if(s){c.lineWidth=n;c.strokeStyle=s;p?c.stroke(p):c.stroke()}
}
function box(f,x,y,w,h,r=0,s,n){
 c.beginPath()
 if(r){r=min(r,w/2,h/2);c.moveTo(x+r,y);for(let k of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...k,r);c.closePath()}
 else c.rect(x,y,w,h)
 paint(f,s,n)
}
function o(f,x,y,w,h=w,a=0,s,n){c.beginPath();c.ellipse(x,y,w,h,a,0,2*PI);paint(f,s,n)}
function p(f,d,s,n){paint(f,s,n,new Path2D('M'+d))}
function line(f,d,n){p(null,d,f,n)}
function grad(x,y,u,v,...a){let g=c.createLinearGradient(x,y,u,v);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
function glow(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');o(g,x,y,r)}
function star(x,y,z,f=cream){at(x,y,z);p(f,'0 -1Q.1 -.1 .76 0Q.1 .1 0 1Q-.1 .1 -.76 0Q-.1 -.1 0 -1');pop()}
function text(s,x,y,n,w,f=ink,serif=false,d=G.way(s)){
 c.font=serif?'italic '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.direction=d;c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,w)
}
function make(w,h,draw){
 let v=el('canvas');v.width=w;v.height=h
 use(v.getContext('2d'),draw);return v
}
function use(g,draw){
 let was=c;c=g;at();c.lineCap=c.lineJoin='round'
 try{draw()}finally{pop();c=was}
}
function wool(x,y,w,a=0){
 at(x,y,1,a)
 box(red,w*.2,5,36,98,9,ink,6)
 for(let j=0;j<3;j++)box(gold,w*.2,48+j*18,36,6)
 box(red,-w/2,-16,w,44,21,ink,6)
 for(let i=0;i<5;i++)line('#ff9163',(-w*.37+i*w*.18)+' -6l-5 20',5)
 pop()
}
function bow(x,y,z,f){
 at(x,y,z)
 p(f,'0 0l-24 51 18 -6 8 10 3 -50 19 49 5 -16 14 4 -34 -47Z',ink,3)
 for(let j of [-1,1])o(f,21*j,-6,24,15,-.35*j,ink,4)
 o(cream,0,0,10,10,0,ink,3);pop()
}

// Simple understudies. Transparent squares use the same registration as the paintings.
function puppet(j){
 const e=(f,x,y,w,h=w,a=0)=>o(f,x,y,w,h,a,ink,7),
 b=(f,x,y,w,h,r=10)=>box(f,x,y,w,h,r,ink,7),
 d=(f,path)=>p(f,path,ink,7),a='#93bd53',h='#eeb274',w='#fff4d5',y='#ffce46',m='#ea9170',u='#5db7c6'
 function eyes(x=192,v=191,s=1){
  at(x,v,s)
  for(let i of [-1,1])o(ink,32*i,0,7,10)
  pop()
 }
 function feet(){
  for(let i of [-1,1]){
   let x=192+i*41
   box(ink,x-6,257,12,82,5);e('#874233',x+i*10,336,34,14)
  }
 }
 if(![5,8,9,16,19,20,21,22,23].includes(j))feet()
 if(j===0){
  for(let i=-2;i<=2;i++)e(i%2?'#76ab55':'#b1d867',192+43*i,163+13*i*i,65,113,i*.21)
  e('#cedf74',192,216,111,96)
  for(let i of [-1,1]){
   at(192,261,i,0,1);d('#68af5d','0 26Q-42 -75 -132 -89Q-162 37 0 26');line('#bfda7e','-19 15L-106 -60M-70 -28l-24 1',6);pop()
  }
  eyes();wool(192,247,238,-.09)
 }else if([1,6,13].includes(j)){
  let f=j===1?w:j===6?h:'#dbc1a3'
  if(j===6){b(red,22,228,340,109);b(y,49,145,285,82)}
  e(f,192,224,84,93)
  for(let i of [-1,1]){
   at(192,0,i,0,1)
   if(j!==6)d(cream,'42 90Q106 70 86 25Q139 65 93 109Z')
   e(f,113,111,57,30,j===6?-1.3:.34);o(m,119,115,33,13,j===6?-1.3:.34)
   pop()
  }
  if(j===13)d(w,'150 219L190 301L233 219Z')
  e(f,192,144,105,99)
  if(j===1)o('#593848',137,115,44,47)
  eyes(192,130,1.26);e(m,192,194,88,50)
  for(let i of [-1,1])o(ink,192+i*34,185,9,7)

  if(j===6){b(green,18,268,109,79);b('#984933',246,241,125,108);b(h,250,183,115,60)}
  else bow(192,262,.95,red)
 }else if(j===2||j===15||j===7){
  let f=j===2?'#ab5e41':j===7?coal:w
  e(f,192,222,100,94)
  if(j===15)for(let i=-1;i<=1;i++)e(red,183+32*i,63,23,34,i*.6)
  if(j===2)d(f,'90 157L85 37L189 88L299 37L290 157Z')
  e(f,192,151,113,95)
  for(let i of [-1,1])e(w,192+i*43,139,44,48)
  eyes(192,134,1.4)
  d(y,j===7?'177 166Q341 127 356 224Q250 234 177 196Z':'162 175L220 175L192 208Z')
  if(j===7){b(red,62,238,180,95);for(let i=0;i<5;i++)for(let k=0;k<2;k++)box((k+i)%2?w:ink,74+i*31,250+k*34,30,32)}
  if(j===2){b(ink,272,220,54,44);b(h,222,242,142,105);for(let i of [251,326])box('#803e34',i,246,11,96)}
  if(j===15)e(cream,294,276,54,73)
 }else if([3,11,14].includes(j)){
  if(j!==14)for(let i of [-1,1])e(a,192+26*i,90,27,62,i*.99)
  e(j===3?'#fb891f':j===11?w:h,192,202,127,116)
  if(j===11)d('#c883bc','68 195Q193 214 316 195C313 44 74 44 68 195Z')
  if(j===14){e('#ef9787',192,189,115,100);e('#824835',192,227,40,34);for(let i=1;i<10;i++)line(cream,(93+i*19)+' '+(136+8*sin(i*7))+'l9 -7',6)}
  eyes(192,160)
  if(j===14){b(cream,224,234,113,69);line(ink,'225 236L279 275 335 236',5);o(red,279,271,12)}
 }else if(j===4||j===17){
  if(j===4){d(y,'115 44L153 47C134 202 252 257 338 222C235 404 28 295 115 44Z');b(h,111,38,50,30);eyes(154,222,.88)}
  else{d('#db6936','194 314Q-31 190 203 38Q397 195 194 314Z');line(y,'191 292L202 81M196 255l55 -44M200 139l-43 -34',7);eyes()}
 }else if(j===5||j===19){
  if(j===5){line(ink,'82 169L262 333',15);d('#d56d39','13 174Q185 267 370 174Q319 402 75 330Z');line(gold,'48 220Q180 270 337 220',10);eyes(174,276)}
  else{d(y,'51 129Q109 165 181 117Q180 209 294 178Q378 178 363 290Q330 368 38 336Z');line(red,'62 165q52 12 90 -2M62 187l61 6',9);eyes(250,248)}
 }else if(j===8){
  b('#afdede',38,88,308,249,42);b('#51abc8',47,145,290,182,29);b(green,29,322,326,28)
  d('#f57833','120 217L65 178L68 270Z');e('#ff9531',200,226,94,70);eyes(226,216,.8)
  for(let i=0;i<3;i++)o(w,290+8*sin(5*i),168-i*23,9)
 }else if(j===9){
  d(w,'68 336V173C66 16 309 5 308 174L331 329Q286 303 260 331T185 329T117 328Z');eyes(198,183,.83)
 }else if(j===10){
  at(108,193,1,.18);b(y,-44,-118,88,229);b(red,-44,-134,88,50);d(h,'-44 112L-42 141L-22 119L0 139L30 113L44 130V105Z');pop()
  at(273,200,1,-.27);b(y,-43,-76,86,144);d(h,'-43 -75L-2 -157L44 -75Z');o(ink,0,-139,9,14);pop()
  eyes(113,190,.63);eyes(271,204,.66)
 }else if(j===12){
  e(green,193,239,122,79)
  d('#a5475c','71 206L305 207L190 319Z');line(gold,'95 214L190 297L279 215',9)
  e('#a3bc6d',189,136,110,84);e('#d3dc96',196,162,92,50)
  eyes(191,140,1.16);for(let i of [153,229])o('#fff9ea44',i,146,37,34,0,ink,6)
  for(let i=-2;i<=2;i++)e('#dad6cf',190+37*i,52+i*i*12,26,22)
 }else if(j===16){
  e('#b96a44',142,240,102,99);line(gold,'151 233q-21 34 -31 -3q10 -43 56 -21q54 48 -19 77q-82 12 -72 -60',12)
  d(a,'39 327Q145 301 222 302L241 207Q252 152 318 190Q360 296 282 341H50Z')
  for(let i of [245,312]){line(ink,i+' 218v-65',8);o(ink,i,154,12)}

 }else if(j===18){
  for(let i of [-1,1]){e('#bbe1ef',192+i*81,139,52,82,i*.76);line(ink,'192 125l'+i*48+' -73',8);o(ink,192+i*48,51,14)}
  e(y,192,209,100,98);eyes(192,171);line(ink,'108 234q78 27 167 0M133 274q65 22 116 0',19)
 }else if(j===20){
  for(let i of [-1,1]){
   at(192+i*85,197,.86,i*.09);e(red,0,-11,80,134);e(red,-i*65,24,32,63,-.52*i)
   b(w,-74,105,148,52);star(0,47,28);eyes(0,-42,.7);pop()
  }
 }else if(j===21){
  line(ink,'192 58V284',11);d(red,'28 162Q58 -38 356 162Q303 137 277 164Q227 140 193 165Q154 139 108 162Q60 138 28 162Z')
  b(y,84,203,216,110);eyes(192,239);b('#84bec4',39,306,306,43,22)
 }else if(j===22){
  line(ink,'112 172L280 40',10);b('#ad5035',45,123,291,222,26);b(cream,66,149,249,71)
  eyes(192,174,.8);for(let i=0;i<5;i++)line(ink,'137 '+(250+i*13)+'h110',6)
  for(let i of [93,287])e(y,i,281,22)
 }else{
  for(let i of [108,272]){e('#ad9491',i,99,59);o('#ffc4b3',i,99,39)}
  e(green,190,268,72,78);e('#bba4a0',190,167,99,92);eyes(190,155,1.28)
  e(ink,190,190,13,10);line(ink,'158 190l-81 -20M158 200l-82 8M229 190l79 -16M229 202l80 14',4)
  e('#be6843',190,287,70,51);e(h,190,311,100,19)
  for(let i of [108,274])e('#dec0ac',i,299,21)
 }
}

function pup(x,y,z,ears=0,up=false,tired=0){
 at(x,y,z)
 o('#c06d36',26,2,94,49,-.1,ink,6)
 line('#fff0bf','90 16q52 -14 27 -53',19)
 at(-39,up?-71:-6+8*tired,1,up?-.23:.1)
 o('#db8649',0,0,61,54,0,ink,6)
 o('#784031',37,-10,29,41,-.46)
 o('#fff0c2',-28,22,47,27,0,ink,5);o(ink,-55,14,17,11)
 o('#783635',53,-18-24*ears,23,51,.6+ears*.59,ink,5)
 if(up)o(ink,-27,-9,8,10);else line(ink,'-35 -8q9 8 20 0',5)
 pop()
 for(let j of [-1,1])o(cream,j*30,34,25,13,0,ink,4)
 pop()
}
function bedside(awake,empty=false,ear=0,tired=0){
 let [x,y,w,h]=P.basket
 at(x+w/2,y+h*.61,w/278,0,h/194)
 o('#3c2731',0,-14,132,70,0,ink,8)
 o('#9f3c36',0,3,124,45)
 if(!empty)pup(-6,-7,.91,ear,awake,tired)
 if(tired>=2){
  o(cream,-58,-16,40,17,-.48,ink,4)
  if(tired===3){
   p('#307779','-109 -46Q-41 -105 53 -70Q131 -62 133 0L89 28H-38Q-45 -31 -109 -46Z',ink,5)
   for(let j=0;j<3;j++)star(-19+48*j,-51+j*8,14)
  }
 }
 p('#a24f30','-135 -12Q0 65 135 -12L105 62Q0 101 -106 62Z',ink,7)
 for(let i=-5;i<=5;i++)line('#e69a51',i*20+' '+(31-i*i*1.2)+'l6 37',6)
 line('#f3ba70','-132 -10Q0 63 132 -10',12);pop()
}
function winter(t){
 for(let i=1;i<44;i++)o('#fffcebcb',344+(i*93+13*sin(t+i))%421,211+(i*79+t*(22+i%5*5))%853,2+i%4)
}
function panel(x,y,w,h){
 box('#1c343a',x,y,w,h,7,'#be8150',5)
 box('#25505a',x+10,y+12,w-22,h-28,5,'#142632',7)
 line('#689387',x+15+' '+(y+h-9)+'h'+(w-27),5)
}
function knob(){
 let [x,y,w,h]=P.flap
 box('#8a542d',x,y,w,h,7,ink,6);box('#edb251',x+6,y+6,w-12,h-15,6)
 line('#fff2b8',(x+17)+' '+(y+9)+'h'+(w-34),5)
}
function standby(open){
 box(grad(0,0,0,1100,'#391f39','#984335','#663240'),0,0,P.w,P.h)
 for(let i=0;i<16;i++){
  box('#45192d44',i*76,0,36,1050)
  for(let j=0;j<13;j++)star(i*76+18,j*84,12,'#ffbd693f')
 }
 box('#462439',0,944,1122,125);line('#dc8c4a','0 947H1122',10)
 box(grad(0,1050,0,1402,'#71372c','#b25836','#653338'),0,1055,1122,400)
 for(let i=-5;i<=5;i++)line('#411e30',560+i*91+' 1057l'+i*66+' 352',5)
 for(let i=0;i<4;i++)line('#552131','0 '+(1104+i*99)+'h1122',4)
 o('#83303b',526,1293,481,173,0,ink,11)
 for(let i of [0,1,2])o(null,526,1293,447-32*i,151-10*i,0,i===1?'#c5593d':'#f4b060',i===1?16:6)
 for(let j=-4;j<5;j++)star(531+j*84,1273,26,'#e58048')
 let [x,y,w,h]=P.door
 box('#371d28',x-55,y-53,w+110,h+58,15,ink,10)
 for(let i=0;i<4;i++)box(null,x-43+i*11,y-43+i*11,w+86-i*22,h+60-i*11,8,['#c77541','#733733','#e6974b','#552737'][i],10)
 if(open){
  box(grad(0,y,0,1080,'#14325d','#6f93b7','#e2eff3'),x,y,w,h)
  o(cream,427,338,53);o('#214068',449,315,51)
  for(let i=0;i<6;i++){
   at(386+i*66,813,.86+.26*sin(i))
   p('#24425c','-62 0L0 -302L62 0Z');p('#dae7ec','-34 -149L0 -305L34 -150L0 -183Z');pop()
  }
  p('#deeff7','358 838Q480 758 764 840V1088H358Z')
  let [u,v,r]=P.porch
  box(ink,u-6,v,12,403);glow(u,v,r,'#fdda6ac4');box(cream,u-25,v-49,50,83,7,ink,7);star(u,v,28,gold)
  p(ink,(u-42)+' '+(v-48)+'l42 -41 42 41Z')
  o('#865348',558,976,133,25,0,ink,5)
  p('#22525a','337 216L180 116V1222L337 1080Z',ink,14)
  line('#c18248','316 251L208 181V1169L317 1071Z',8)
  o(gold,219,743,18,27)
 }else{
  box(grad(0,y,0,1090,'#357575','#194553','#17303b'),x,y,w,h)
  for(let j=0;j<2;j++)panel(374+j*200,838,172,199)
  let [a,b,d,e]=P.glass
  panel(a-20,b-21,d+40,e+42)
  box(grad(a,b,a+d,b+e,'#5488a8','#a3d0d3','#ffe0a2'),a,b,d,e,3)
  glow(a+d*.73,b+e*.29,105,'#fff1a9bd')
  for(let i=0;i<1600;i++)o(i%2?'#fffcdc30':'#12446218',a+6+(i*83)%316,b+7+(i*i*37+i)%348,3+i%6)
  knob()
  box('#ae6d38',709,674,43,137,16,ink,5);o(gold,732,715,30,30,0,ink,6);o(cream,721,701,8)
 }
 box('#cb8048',x,open?1027:1076,w,9)
 // Coats on brass hooks and a lamp in pleated silk.
 box('#502836',0,246,226,42,5,ink,6)
 for(let i of [0,1]){
  at(43+i*109,258,.73,-.09+i*.18)
  o(gold,0,0,17)
  p(i?'#276467':'#a93730','0 14L87 91 113 371 69 375 92 567Q0 612 -92 577L-68 375 -96 383 -114 109Z',ink,8)
  line('#ffe5a5','-21 65L13 117 0 548',6)
  for(let j=0;j<4;j++)o(gold,28,151+j*72,9)
  wool(0,66,142,.09);pop()
 }
 let [l,m,r]=P.lamp
 at(l,m-39);glow(0,0,r,'#ffaf48ce');box('#572834',-97,216,173,320,6,ink,8)
 box('#a44a32',-115,206,199,23,4,ink,7);box('#9e4934',-82,248,141,84,4,ink,6);o(gold,-13,288,13)
 line(ink,'0 0V181',19);o(gold,0,188,58,13,0,ink,7);o('#ca7733',0,131,35,41,0,ink,7)
 p('#ffd277','-105 38L-59 -93H59L102 38Z',ink,8)
 for(let j=-2;j<=2;j++)line('#ef9a47',j*22+' -85L'+(j*37)+' 33',5)
 o(cream,0,38,99,13,0,'#df8336',5);glow(0,59,146,'#ffdf6c88');pop()
 at(956,228,.77,.07);box('#a35936',-104,-136,208,272,5,ink,9);box('#f8cb81',-87,-118,174,236,0,ink,5)
 box('#273c57',-71,-100,142,200);o(cream,19,-51,26);p('#78929f','-70 44L-21 -34L49 34L70 12V98H-70Z');star(-42,-65,9);pop()
 at(-823,132,.98);line('#351d30','983 1032L920 697q-3 -41 34 -46q43 -2 36 36',15)
 p('#bb5735','952 705L1034 1001H925Z',ink,6)
 box(green,885,888,149,176,15,ink,7);box(gold,880,888,161,28,5,ink,6);pop()
 box(grad(0,0,0,194,'#170f2599','#170f2500'),0,0,1122,211)
}

// The two halls always get the first requests. A missing painting costs one request.
const art=new Map(),standins=new Map(),shadows=new Map()
function loadArt(key){
 if(!art.has(key)){
  let img=new Image(),entry={}
  art.set(key,entry)
  entry.ready=new Promise(resolve=>{
   img.onload=()=>{entry.image=img;shadows.delete(key);resolve();if(!job&&!away)refresh()}
   img.onerror=()=>resolve()
   img.src=P.root+(typeof key==='number'?P.folder+P.visitors[key][0]+P.ext:P[key])
  })
 }
 return art.get(key).ready
}
function painted(k){return job?.fallback?.has(k)?null:art.get(k)?.image}
function pic(k){
 let v=painted(k)
 if(v)return v
 if(!standins.has(k))standins.set(k,typeof k==='number'?make(P.square,P.square,()=>puppet(k)):make(P.w,P.h,()=>standby(k==='open')))
 return standins.get(k)
}
function needed(z){
 return [...new Set(['shut','open',...z[2].map(id),z[3],guest(z),...(banana(z)?['paws','under']:mouse(z)?['empty','lean']:[])])]
}
function warm(z){return Promise.all(needed(z).map(loadArt))}
function ghost(j){
 let original=pic(j)
 if(shadows.get(j)?.original!==original){
  // Small alpha mask, then a soft penumbra even on Safari without ctx.filter.
  let mask=make(32,32,()=>{
   c.drawImage(original,4,4,24,24);c.globalCompositeOperation='source-in';box('#233650',0,0,32,32)
  })
  let image=make(200,200,()=>{
   c.globalAlpha=.075
   for(let a=0;a<24;a++){
    let r=P.shadow[3]*.4*Math.sqrt(a/24)
    c.drawImage(mask,r*cos(2.4*a),r*sin(2.4*a),200,200)
   }
  })
  shadows.set(j,{original,image})
 }
 return shadows.get(j).image
}
const ribbons=['#ef4945','#428add','#ffcd36']
function actor(k,x,y,h,light=1,tilt=0){
 let j=id(k),[,high,dx,dy]=P.visitors[j],z=h/high
 at(x,y,z,tilt)
 o('#26152550',0,-3,121,18)
 at(-dx,-dy)
 c.drawImage(pic(j),0,0,P.square,P.square)
 if(k>=24)bow(...P.ribbon,ribbons[k-24])
 pop()
 // A warm floor bounce inside, a cool pool on the step.
 if(light>=0){
  c.globalCompositeOperation='screen'
  glow(0,-high*.56,high*.58,light>.5?'#ff9e3318':'#91caff29')
 }
 pop()
}
function door(amount,t,shudder,empty,ear,tired,waiting){
 let [x,y,w,h]=P.door
 c.drawImage(pic(amount?'open':'shut'),0,0,P.w,P.h)
 if(amount){
  if(amount<1){
   // Keep the left wall until the swinging leaf reaches it.
   at();box(null,0,0,x,P.h);c.clip();c.globalAlpha=1-E((amount-.69)/.31)
   c.drawImage(pic('shut'),0,0,P.w,P.h);pop()
  }
  at();box(null,...P.clear);c.clip();winter(t)
  if(waiting)actor(...waiting)
  pop()
 }
 if(amount<1){
  // Project the hinged door in narrow strips. Neither the walls nor the floor stretch.
  let angle=amount*1.56,a=sin(angle),b=cos(angle),pic0=pic('shut')
  let sx=pic0.naturalWidth||pic0.width,sy=pic0.naturalHeight||pic0.height
  let edge=u=>x+w*u*b/(1-.24*u*a)+shudder
  if(amount||shudder)for(let i=0;i<36;i++){
   let f=i/36,z=1/(1-.24*f*a)
   c.drawImage(pic0,(x+w*f)*sx/P.w,y*sy/P.h,w*sx/(36*P.w),h*sy/P.h,edge(f),y+(1-z)*h/2,edge(f+1/36)-edge(f)+1,h*z)
  }
 }
 let base=amount?'open':'shut'
 if(!painted(base)){
  bedside(!!amount,empty,ear,amount?0:tired)
 }else if(empty||!amount&&(ear||tired)){
  let [bx,by,bw,bh]=P.bed,q=empty?'empty':tired>=3?'under':tired?'paws':'open'
  let a=painted(q)
  if(a){
   let whole=q==='open',f=(a.naturalWidth||a.width)/(whole?P.w:bw)
   at();c.globalAlpha=empty||tired?1:ear
   c.drawImage(a,whole?bx*f:0,whole?by*f:0,bw*f,bh*f,bx,by,bw,bh);pop()
  }else if(empty){
   box(grad(bx,by,bx,by+bh,'#653338','#873e34'),bx,by,bw,bh)
   bedside(false,true)
  }
 }
}
function glass(k,flap,fog,t,deep=.34){
 let [x,y,w,h]=P.glass,[a,b,d]=P.shadow
 at();box(null,x,y,w,h,5);c.clip()
 c.globalAlpha=deep;c.drawImage(ghost(k),a-d/2,b-d/2,d,d);c.globalAlpha=1
 if(pic('shut')===art.get('shut')?.image){
  let q=pic('shut'),f=(q.naturalWidth||q.width)/P.w
  c.globalCompositeOperation='overlay';c.globalAlpha=.62;c.drawImage(q,x*f,y*f,w*f,h*f,x,y,w,h);c.globalAlpha=1;c.globalCompositeOperation='source-over'
 }else for(let i=0;i<450;i++)o(i%2?'#fff4bf28':'#1a3f5421',x+i*119%w,y+(i*i*17+i)%h,2+i%6)
 if(fog){
  c.globalAlpha=.22*fog;box('#ecf6ed',x,y,w,h)
  for(let i=0;i<19;i++)o('#ffffff8a',x+13+i*67%(w-30),y+60+i*i*17%(h-90),4,11)
 }
 pop()
 if(flap){
  let [u,v,r,s]=P.flap
  if(pic('shut')===art.get('shut')?.image){
   let q=pic('shut'),f=(q.naturalWidth||q.width)/P.w,z=1-.8*flap
   box('#0b0806',u+5,v+4,r-10,s-6,3);box('#ffcf7a26',u+7,v+s*.45,r-14,s*.42,3)
   c.drawImage(q,u*f,v*f,r*f,s*f,u-3*flap,v-3*flap,r+6*flap,s*z)
   box('#00000038',u,v+s*z-3*flap,r,4*flap,1);return
  }
  box(ink,u,v,r,s,6,gold,4)
  at(u+r/2,v,1,0,1-.88*flap)
  box('#d99548',-r/2,0,r,s,5,ink,4);line(cream,(-r/2+6)+' 4h'+(r-12),5);pop()
 }
}
function kettle(t){
 at(...P.kettle)
 glow(0,0,205,'#ffb64da1')
 line(ink,'-65 0C-133 -176 119 -174 63 0',17)
 p(gold,'-76 19L-143 -54L-107 -61L-49 -19Z',ink,7)
 o('#c84834',0,0,88,70,0,ink,8);o(gold,0,-63,58,14,0,ink,6);o(ink,0,-86,13)
 for(let i=-1;i<=1;i++){at(-125,-70,1,i*.22+.05*sin(t*3+i));line('#fff4dbad','0 0q31 -36 0 -62t0 -63',8);pop()}
 pop()
}
function room(z,v){
 let {time:t=0,opening=0,walk=-1,r=null,fog=0,flap=0,ear=0,kick=0,focus=0,done=false}=v
 let prior=z[2],j=guest(z),n=prior.length,k=native(z)&&j===12&&r!=null?24+r:j
 let near=mouse(z)&&walk>=0,move=K(walk),step=slow(z)?P.snail:P.step
 // The first canoe fits upright beside the umbrellas. Swap its usual place, even in a full hall.
 let canoe=[...prior,k].indexOf(5)
 function slot(i){
  if(canoe>=0&&i===canoe)return [P.stand[0]+P.stand[2]*1.21,P.stand[1]+12,201,-1.19]
  let [a,b,h]=P.places[i===4&&canoe>=0?canoe:i];return [a,b,h*(n<2?1.36:n<4?1.16:1)]
 }
 let [tx,ty,th,lean=0]=slot(n),size=P.visitors[j][4]
 if(near&&n===0)tx=494
 let zoom=1+focus*.56
 at(P.w/2*(1-zoom),P.h*(1-zoom)*.88,zoom)
 let doorstep=step[2]*(slow(z)?1:size)*(j===5?1.25:1)
 let waiting=walk<0&&!slow(z)&&opening?[k,step[0],step[1],doorstep,0]:null
 door(opening,t,kick,near,ear,fog,waiting)
 if(!opening&&!v.rest)glass(fog===3?3:z[3],flap,fog,t)
 let crowd=prior.map((q,i)=>{
  let [a,b,h,angle=0]=slot(i)
  return [q,a,b,h*P.visitors[id(q)][4],1,angle]
 })
 if(walk>=0){
  let [a,b,h]=step,s=E(move),lift=sin(PI*move)*abs(sin(PI*move*4))
  // Cross the sill before turning, including for a seat to the left.
  let turn=E((move-.24)/.76),pos=[k,a+(tx-a)*turn,b+(ty-b)*s-15*lift,doorstep+(th*size-doorstep)*s,s,lean*s+.054*sin(8*PI*move)*sin(PI*move)]
  if(move<.34){
   let [x,y,w,h]=P.clear,margin=E(move/.34)*P.w
   at();box(null,x-margin,y,w+margin*2,h+margin);c.clip();actor(...pos);pop()
  }else crowd.push(pos)
 }
 crowd.sort((a,b)=>a[2]-b[2]).forEach(p=>actor(...p))
 if(near){
  let [a,b,h]=P.dog,s=E((move-.17)/.83),side=tx<700?1:-1
  at(a+(tx+side*th*.51-a)*s,b+116+(ty-24-b-116)*s-9*sin(move*PI*5)**2,side*h*.78,-.12*s*side,h*.78)
  let d=painted('lean')
  if(d){at(0,132,1.02);c.drawImage(d,-192,-352);pop()}else pup(0,0,1,0,true)
  pop()
 }
 if(done&&n===11)kettle(t)
 pop()
}
function plate(s,x,y,w,h,n){
 at(x,y);at(0,0,w*.66,0,h*1.02);let dark=c.createRadialGradient(0,0,.1,0,0,1);dark.addColorStop(0,'#17121ff0');dark.addColorStop(.45,'#17121fc4');dark.addColorStop(1,'#17121f00');c.fillStyle=dark;c.fillRect(-1,-1,2,2);pop();c.shadowColor='#0a0710';c.shadowBlur=18*Math.abs(c.getTransform().a)
 let a=n===108?[s]:G.fold(s,max(8,Math.floor(1.77*(w-84)/n)),5)
 let fs=n===108?n:min(n,h/(a.length+0.6)*.91)
 let outside=s.replace(/\u2068[^\u2069]*\u2069/g,'')
 let direction=G.way(/\p{L}/u.test(outside)?outside:s)
 a.forEach((q,i)=>text(q,0,fs*1.08*(i-(a.length-1)/2),fs,w-68,cream,true,direction))
 c.shadowBlur=0;pop()
}
function poster(g,l){
 use(g,()=>{
  let [x,y,w]=P.poster,z=max(g.canvas.width/w,g.canvas.height/P.h)
  c.translate(g.canvas.width/2-x*z,g.canvas.height/2-y*z);c.scale(z,z)
  c.drawImage(pic('shut'),0,0,P.w,P.h);glass(1,0,0,0,.66)
  let [u,v,b,h]=P.plate;v=752
  plate(tr(l,'title'),u,v,b,h,108)
 })
}

const knock1=.16,knock2=.53,knockBeat=t=>[knock1,knock2].reduce((v,n)=>v+(t>=n?6*sin((t-n)*62)*exp(-19*(t-n)):0),0)
function cues(z){
 let open=cow(z)?5.3:banana(z)?9.45:ines(z)?9.16:6.88
 let enter=open+(cow(z)?.34:slow(z)?2.64:.67)
 return {open,enter,cross:enter+(cow(z)?1.43:slow(z)?1.52:2.18)}
}
function opened(z,t,r,motion=true){
 let {open,enter,cross}=cues(z),walk=t<enter-open?-1:K((t-(cross-open))/1.75)
 return {opening:motion?E(t/(cow(z)?.34:.67)):1,time:motion?t:0,r,walk:motion?walk:walk>0?1:walk,
  focus:motion&&slow(z)?E((t-1.08)/1.4)*(1-E((t-4.1)/1.5)):0,
  done:walk===1}
}
function movie(g,t,z){
 let [,l]=z,{open,enter}=cues(z),r=banana(z)?min(3,max(0,Math.floor((t-3.1)/1.51))):0
 let [a,q,b]=lines(z,r),v={time:t,kick:knockBeat(t),ear:E((t-.24)/.24),flap:E((t-2.76)/.36),fog:r}
 let s=t<1.43?tr(l,'title'):t<3.1?tr(l,'who'):t<4.64?a:q
 if(cow(z)&&t>=4.08)s=q
 if(banana(z)&&t>=3.1)s=t-3.1-r*1.51<.77?a:q
 if(ines(z)&&t>=5.85)s=t<7?b:t<8?tr(l,'color'):tr(l,'blue')
 if(t>=open){
  v=opened(z,t-open,ines(z)?1:null)
  s=t<enter?(slow(z)&&t>open+1.34?tr(l,'down'):''):ines(z)?tr(l,'ines'):b
  if(t>=13.55&&z[2].length===11)s=tr(l,'end')
 }
 use(g,()=>{
  let w=g.canvas.width,h=g.canvas.height,scale=min(w/P.w,h/P.h)
  box(ink,0,0,w,h);at((w-P.w*scale)/2,(h-P.h*scale)/2,scale);room(z,v)
  if(s){
   let n=G.letters(s).length,high=n>45?341:n>24?244:176
   let [cx,cy,cw]=P.caption
   if(cow(z)&&s===b)plate(s,...P.shout,182)
   else plate(s,cx,high/2+cy,cw,high,n>45?62:n>24?74:94)
  }
  pop()
 })
}
// Short modal resonances of a wood panel. Delayed, damped returns from the hall.
function mix(duration,events,ctx){
 let rate=48000,n=round(duration*rate),b=ctx?ctx.createBuffer(1,n,rate):new AudioBuffer({length:n,numberOfChannels:1,sampleRate:rate}),a=b.getChannelData(0),seed=133
 function put(start,length,fn){
  let j=round(start*rate),N=min(n-j,round(length*rate))
  for(let i=0;i<N;i++){
   seed=Math.imul(seed,1664525)+1013904223>>>0
   a[j+i]+=fn(i/rate,i/N,seed/2147483648-1)*min(1,i/33,(N-i)/270)
  }
 }
 const tau=PI*2
 for(let [name,t] of events){
  if(name==='knock'){
   for(let j of [0,1]){
    let h=0
    put(t+(j?knock2:knock1),.62,(s,u,r)=>{
     h+=.42*(r-h)
     let p=tau*s*(j?1.022:1)
     return (j?.91:1)*(.33*sin(104*p)*exp(-16*s)+.27*sin(193*p)*exp(-24*s)+.22*sin(357*p)*exp(-34*s)
      +.12*sin(682*p)*exp(-55*s)+.49*h*exp(-82*s)+.19*r*exp(-330*s))
    })
   }
  }
  if(name==='door'){
   let wind=0,air=0,phase=0
   put(t,1.02,(s,u,r)=>{
    phase+=tau*(317+118*sin(u*3.4)+12*sin(s*46))/rate
    return .032*sin(PI*u)**2*(.66+.34*sin(52*s))*(sin(phase)+.39*sin(2*phase)+.27*r)
   })
   put(t,6.1,(s,u,r)=>{
    wind+=.033*(r-wind);air+=.28*(r-air)
    return (.145*wind+.023*air)*E(s/.86)*(1-E((s-3.9)/2.2))*(.78+.21*sin(4*s))
   })
  }
  if(name==='flap')for(let j=0;j<2;j++)put(t+j*.14,.16,(s,u,r)=>.061*exp(-38*s)*(sin(2113*s)+sin(5393*s)+r))
  if(name==='woof'||name==='moo'){
   let moo=name==='moo',ph=0,h=0
   put(t,moo?1.15:.32,(s,u,r)=>{
    h+=.19*(r-h)
    ph+=tau*(moo?121-22*u+11*sin(4*u)+1.4*sin(s*29):178+116*sin(PI*(.12+u)))* (1+.018*r)/rate
    let e=moo?E(s/.18)*(1-E((u-.66)/.34)):sin(PI*u)**1.4
    return (moo?.13:.109)*e*(sin(ph)+.63*sin(ph*2)+.28*sin(ph*3)+(.12+.2*sin(PI*u))*sin(ph*5)+(moo?.22:1.3)*h)
   })
  }
 }
 for(let delay of [.019,.042,.081,.134]){
  let k=round(rate*delay),h=0
  for(let i=k;i<n;i++){h+=.28*(a[i-k]-h);a[i]+=(.2-delay)*h}
 }
 for(let i=0;i<n;i++)a[i]=.92*Math.tanh(a[i]*1.95)
 return b
}
function score(z){
 let {open,enter}=cues(z)
 return mix(seconds,[['knock',0],['flap',2.76],['door',open],[cow(z)?'moo':mouse(z)?'quiet':'woof',enter+.06]])
}
function soundLabel(){
 S.textContent=L(retry?'retry':muted?'off':'on');S.setAttribute('aria-pressed',String(!muted&&!retry))
}
let playing,alarm
function hush(){
 clearTimeout(alarm)
 if(playing){playing.onended=null;try{playing.stop()}catch{}}
 playing=null;G.close(ac);ac=null;G.loud(false)
}
function listen(name){
 if(away||job||muted)return
 let q,src
 function fail(){
  if(q!==ac||playing!==src)return
  hush();retry=true;muted=true;soundLabel()
 }
 try{
  clearTimeout(alarm)
  if(playing){playing.onended=null;try{playing.stop()}catch{}}
  playing=null
  G.loud(true)
  q=ac=ac||new(window.AudioContext||window.webkitAudioContext)()
  let start=q.currentTime
  src=playing=q.createBufferSource()
  q.onstatechange=()=>{
   if(q.state==='interrupted'||q.state==='closed'||q.state==='suspended'&&q.currentTime>start)fail()
  }
  q.resume().catch(fail)
  let events=[[name,0]]
  if(name==='door'&&!mouse(x))events.push([cow(x)?'moo':'woof',slow(x)?2.78:cow(x)?.34:.76])
  src.buffer=mix(name==='door'?6.15:name==='knock'||name==='moo'?1.26:.45,events,q)
  src.connect(q.destination)
  src.onended=()=>{if(playing===src)hush()}
  src.start()
  alarm=setTimeout(()=>{if(q.state!=='running'||q.currentTime<=start)fail()},1050)
 }catch{q=ac;src=playing;fail()}
}

const add=(p,t,s='',id='')=>{let b=el(t);b.textContent=s;if(id)b.id=id;p.append(b);return b},
 set=(s,v)=>$(s).textContent=v,elRow=p=>{let b=add(p,'div');b.className='row';return b},
 hint=(p,s)=>{let b=add(p,'p',s);b.className='hint';return b},
 heading=s=>{let h=$('h1');h.textContent=s;h.dir='auto'},
 topPage=()=>{
  $('h1').focus({preventScroll:true});scrollTo(0,0)
  keepChoices()
 }
function keepChoices(){
 let last=$('#later')||$('#next')
 if(!last)return
 let top=$('h1').getBoundingClientRect().top,bottom=last.getBoundingClientRect().bottom
 let delta=min(top-8,bottom-(window.visualViewport?.height||innerHeight)+10)
 if(delta>0)window.scrollBy(0,delta)
}
function btn(p,s,f,id='',cls=''){
 let b=add(p,'button',s,id);b.type='button';b.className=cls
 b.onclick=()=>{if(!away&&!job&&b.isConnected)f()}
 return b
}
function clear(){
 I.replaceChildren();B.value='';B.hidden=true;B.setAttribute('aria-label',L('box'))
}
function language(){
 document.documentElement.lang=lang?'es':'en'
 document.title=L('title')
 let b=$('#lang');b.textContent=L(lang?'english':'spanish');b.lang=lang?'en':'es'
 soundLabel()
}
function page(m){
 cancelAnimationFrame(raf)
 mode=m;$('#stage').className=m
 if(m==='play'||m==='finish')$('#words').append(X)
 else $('#voice').before(X)
 for(let a of [T,W,X,$('#voice')])a.replaceChildren()
 $('#tools').hidden=true
 $('#lang').hidden=m==='quiet'
 S.hidden=!['play','finish'].includes(m)
 if(S.hidden)hush()
 clear();language();file=prepared=null
 C.removeAttribute('aria-label')
}
function speak(s){set('#voice',s)}
function finalId(){return ribbon==null?guest(x):24+ribbon}
function count(){return [...x[2],finalId()]}
function notes(){
 let [,l,prior]=x,a=[L('dark')]
 if(prior.length)a.push(L('here')+' · '+prior.map(n=>who(l,n)).join(', '))
 a.push(L('title')+' '+L('knocks'))
 let p=phase==='wait'?backTo:phase
 if(p!=='start'){
  a.push(L('who'))
  for(let j=0;j<=rounds;j++){
   let s=lines(x,j)
   a.push((j?'':L('flap')+' ')+s[0])
   if(j===1)a.push(L('fog'))
   if(j===2)a.push(L('enough'))
   if(j<rounds||['open','in','color'].includes(p))a.push(s[1])
  }
  if(ines(x)&&p!=='answer'){
   if(p==='color'||ribbon!=null)a.push(L('b12'),L('color'))
   if(ribbon!=null)a.push(L(color(ribbon)))
  }
  if(p==='open'||p==='in'){
   if(slow(x)){a.push(L('empty'));if(age>=1.1||p==='in')a.push(L('down'))}
   if(p==='in'||(slow(x)?age>=2.64:cow(x)||calm.matches||age>=.53)){
    a.push(cow(x)?L('cow'):L('step',{guest:who(l,finalId())}),ines(x)?L(ribbon==null?'shawl':'ines'):lines(x,rounds)[2])
   }
   if(p==='in'){
    a.push(L('enter',{guest:who(l,finalId())}))
   a.push(chat(x,count()))
    if(count().length===12)a.push(L('end'),L('tea'))
   }
  }
 }
 if(phase==='wait')a.push(L('later'),L('wait'))
 return a
}
function transcript(){
 let details=$('#story')||add(X,'details','','story')
 let summary=details.querySelector('summary')||add(details,'summary')
 if(summary.textContent!==L('story'))summary.textContent=L('story')
 let ol=details.querySelector('ol')||add(details,'ol'),a=notes()
 while(ol.children.length>a.length)ol.lastChild.remove()
 a.forEach((s,i)=>{
  let li=ol.children[i]||add(ol,'li')
  if(li.textContent!==s){li.textContent=s;li.dir='auto'}
 })
}
function current(){
 if(mode==='ready')return {opening:1,walk:0,r:ines(x)?1:null}
 if(phase==='in')return {opening:1,walk:1,r:ribbon,done:true}
 if(phase==='open')return opened(x,age,ribbon,!calm.matches)
 let waiting=phase==='wait',first=phase==='start',t=calm.matches?3:age
 if(waiting)return {rest:true}
 return {ear:rounds>1?0:first?E((t-.17)/.24):1,fog:rounds,
  flap:first||waiting?0:E(t/.22),kick:first&&!calm.matches?knockBeat(t):0}
}
function paintHall(){
 if(away||job||!['play','finish','ready'].includes(mode))return
 use(C.getContext('2d'),()=>room(x,current()))
}
function refresh(){
 if(mode==='pick')icons()
 else paintHall()
}
function tick(){
 cancelAnimationFrame(raf)
 if(away||job||mode!=='play')return
 let t=now(),prev=age;age+=min(.12,t-last);last=t
 if(phase==='open'){
  if(prev<.53&&age>=.53&&!slow(x)&&!cow(x)&&!calm.matches)playText()
  if(slow(x)){
   if(prev<1.1&&age>=1.1)playText()
   if(prev<2.64&&age>=2.64)playText()
  }
  let {open,cross}=cues(x)
  if(age>=(calm.matches?(slow(x)?4.16:1.8):cross-open+1.75))return inside()
 }
 paintHall()
 if(phase==='open'||(!calm.matches&&phase!=='wait'&&age<(phase==='start'?1.06:.36)))raf=requestAnimationFrame(tick)
}
function time(p){
 phase=p;age=0;last=now();cancelAnimationFrame(raf)
}
function play(z,preview=false){
 x=z;lang=z[1];previous=preview?draft:null;rounds=0;ribbon=null
 page('play');time('start');warm(z)
 playText();topPage();tick()
 speak(notes().join(' '))
 if(!muted)listen('knock')
}
function ask(){
 time('answer');listen('flap');playText(true);tick()
}
function later(){
 backTo=phase;hush();time('wait');playText(true);tick()
}
function resume(){
 time(backTo);age=2
 playText(true);tick()
}
function next(){
 if(phase==='start')return ask()
 if(phase==='wait')return resume()
 if(banana(x)&&rounds<3){rounds++;return ask()}
 if(ines(x)){time('color');playText(true);tick();return}
 openDoor()
}
function openDoor(){
 if(phase==='open'||phase==='in')return
 time('open')
 listen('door');playText();tick()
}
function inside(){
 time('in')
 if(mode==='play'){mode='finish';$('#stage').className=mode}
 else page('finish')
 historyList=count()
 playText();paintHall()
 if(document.activeElement===document.body){
  let h=$('h1')
  h.focus({preventScroll:true})
  h.scrollIntoView({block:'nearest'})
 }
}
function quick(p){
 btn(p,L('pick'),()=>pick([]),'pick','plain')
 btn(p,L('mouse'),()=>compose(23,[]),'mouse','plain')
}
function playText(focus=false){
 let [a,q,b]=lines(x,rounds),first=phase==='start',wait=phase==='wait',end=phase==='in',turtle=phase==='color'
 let call=phase==='answer',snail=phase==='open'&&slow(x)&&age<2.64
 let turning=phase==='open'&&!cow(x)&&!slow(x)&&!calm.matches&&age<.53
 let title=turning?a:first?L('title'):wait?L('wait'):call?a:turtle?L('b12'):snail?L(age<1.1?'empty':'down'):ines(x)?L(ribbon==null?'shawl':'ines'):b
 let name=who(lang,finalId()),last=end&&x[2].length===11
 W.replaceChildren();T.replaceChildren();$('#company')?.remove()
 if(phase!=='open'&&!end)set('#voice','')
 heading(title)
 let alt=wait?L('rest'):first?L('dark'):call||turtle||turning?L('flap'):snail?title:last?L('tea'):end?L('enter',{guest:name}):L('step',{guest:name})
 C.setAttribute('aria-label',alt)
 if(end){
  hint(T,chat(x,count()))
  if(last){
   add(T,'h2',L('end'));if(!previous)btn(W,L('new'),()=>pick([]),'new','gold')
  }else if(!previous)btn(W,L('back'),()=>pick(count()),'back','gold')
  if(previous)btn(W,L('cancel'),()=>ready(previous),'return','gold')
  btn(W,L('again'),()=>play(x,!!previous),'again','plain')
  let list=add(X,'details','','company');add(list,'summary',L('inside')+' · '+count().length)
  let ol=add(list,'ol')
  for(let j of count())add(ol,'li',who(lang,j))
  speak([L('enter',{guest:name}),T.innerText,last?L('tea'):''].join(' '))
 }else if(phase==='open'){
  if(cow(x))speak(b+' '+L('cow'))
  else if(!turning)speak(snail?title:alt+' '+title)
 }else{
  let primary
  if(turtle){
   add(T,'p',L('color'))
   for(let j=0;j<3;j++){
    let choice=btn(W,L(color(j)),()=>{ribbon=j;openDoor()},color(j))
    choice.style.borderBottom='5px solid '+ribbons[j];primary??=choice
   }
  }else{
   primary=btn(W,wait?L('resume'):first?L('who'):q,next,'next','gold')
   primary.dir='auto'
  }
  if(!wait)btn(W,L('later'),later,'later','plain')
  if(previous)btn(W,L('cancel'),()=>ready(previous),'return','plain')
  else if(!incoming&&(wait||first))quick(elRow(W))
  if(focus){
   let spoken=title
   if(call)spoken=[rounds===1?L('fog'):rounds===2?L('enough'):L('flap'),title].join(' ')
   if(turtle)spoken+=' '+L('color')
   primary.setAttribute('aria-label',spoken+' '+primary.textContent)
   primary.focus({preventScroll:true})

   primary.scrollIntoView({block:'nearest'})
   keepChoices()
  }
 }
 transcript()
}
S.onclick=()=>{
 if(away||job)return
 muted=!muted;retry=false;soundLabel()
 if(muted){hush();return}
 if(phase==='start'){
  age=0;last=now();tick();listen('knock')
 }else if(phase==='answer'||phase==='color')listen('flap')
 else if((phase==='open'||phase==='in')&&!mouse(x))listen(cow(x)?'moo':'woof')
}


let incoming=false,formData=null,observer
function remember(){
 set('#bad','')
 if(mode==='finish'||mode==='play')savedHall={x,phase,backTo,ribbon,rounds}
}
function pick(prior){
 remember()
 page('pick');historyList=prior;previous=draft=formData=null
 heading(L('choose'))
 if(prior.length)hint(T,L('return'))
 btn(W,L('edit'),()=>compose(-1,prior),'own','gold')
 btn(W,L('cancel'),returnToHall,'return','plain')
 let grid=add(X,'div','','grid')
 let list=[lang?12:0,23,...Array.from({length:23},(_,i)=>i).filter(i=>i!==(lang?12:0))]
 observer?.disconnect()
 if(window.IntersectionObserver)observer=new IntersectionObserver(items=>{
  for(let e of items)if(e.isIntersecting){observer.unobserve(e.target);loadArt(+e.target.dataset.j)}
 },{rootMargin:'90px'})
 for(let j of list){
  let b=btn(grid,'',()=>j===23?compose(j,prior):ready([1,lang,prior,j]))
  b.dataset.j=j
  let icon=add(b,'canvas')
  icon.width=icon.height=200;icon.setAttribute('aria-hidden','true')
  add(b,'span',j===23?L('mouse'):j===4?L('routine'):L('n'+j))
  add(b,'small',j===23?L('n23'):L('a'+j))
  if(observer)observer.observe(b);else loadArt(j)
 }
 icons();topPage()
}
function icons(){
 for(let canvas of X.querySelectorAll('canvas')){
  let j=+canvas.parentNode.dataset.j
  if(canvas.art===pic(j))continue
  canvas.art=pic(j);let g=canvas.getContext('2d')
  g.clearRect(0,0,200,200);g.drawImage(canvas.art,0,0,200,200)
 }
}
function returnToHall(){
 if(!savedHall)return play(sample(lang))
 ;({x,phase,backTo,ribbon,rounds}=savedHall)
 lang=x[1];previous=null
 if(phase==='in'){inside();topPage();return}
 page('play');time(phase);age=3
 playText();topPage();paintHall()
}
function quiet(saved){
 page('quiet');heading(L('kind'))
 let line=add(T,'p')
 add(line,'a',L('say')).href='/say/'
 line.append(' '+L('or')+' ')
 add(line,'a',L('awake')).href='/awake/'
 if(saved)btn(W,L('change'),()=>compose(saved.j,saved.prior,saved),'change','plain')
 topPage()
}
function compose(j,prior,saved={}){
 remember();page('write');observer?.disconnect()
 let own=j<0
 formData={j,prior,guest:saved.guest??0,clue:saved.clue||'',line:saved.line||'',name:saved.name||''}
 heading(L(own?'edit':'mouse'));hint(T,L('privacy'))
 let form=add(T,'form'),fields=[]
 form.autocomplete='off'
 function field(k,n,type='input'){
  let lab=add(form,'label',L(k)),input=add(lab,type,'',k)
  input.dir='auto';input.autocomplete='off'
  if(type==='select'){
   for(let i=0;i<23;i++)add(input,'option',L('n'+i)).value=i
  }else fields.push([input,n,k])
  input.value=formData[k]
  input.oninput=()=>{
   formData[k]=input.value
  if(input.hasAttribute('aria-invalid'))clearError()
  }
  return input
 }
 if(own){
  field('custom',0,'select').value=formData.guest
  $('#custom').onchange=()=>formData.guest=+$('#custom').value
  field('clue',22);field('line',90,'textarea')
 }else field('name',12)
 let error=add(form,'p','','error');error.setAttribute('role','alert')
 let b=add(form,'button',L('preview'),'go');b.type='submit';b.className='gold'
 function clearError(){
  error.textContent=''
  for(let [field] of fields){
   field.removeAttribute('aria-invalid');field.removeAttribute('aria-describedby')
  }
 }
 form.onsubmit=e=>{
  e.preventDefault();clearError()
  let a=[1,lang,prior,own?+$('#custom').value:23]
  if(concerned(fields.map(([input])=>clean(input.value)).join(' ')))return quiet(formData)
  for(let [input,n,k] of fields){
   let s=clean(input.value)
   if(!word(s,n)){
    input.setAttribute('aria-invalid','true');input.setAttribute('aria-describedby','error')
    input.closest('label').after(error)
    error.textContent=k==='name'?L('badname'):L('badword',{n})
    input.focus();error.scrollIntoView({block:'nearest'});return
   }
   a.push(s)
  }
  if(!valid(a)){error.textContent=L('short');error.scrollIntoView({block:'nearest'});return}
  ready(a)
 }
 btn(W,L('cancel'),()=>pick(prior),'return','plain');topPage()
}
function ready(z){
 observer?.disconnect();page('ready')
 x=draft=z;previous=null;rounds=ribbon=0
 warm(z)
 heading(banana(z)?L('routine'):L('n'+z[3]));C.setAttribute('aria-label',L('step',{guest:L('n'+guest(z))}))
 let a=lines(z),all=[L('title'),L('who'),a[0],a[1],a[2]]
 if(banana(z))all.splice(4,0,a[0],a[1],a[0],a[1],L('a3'),L('q3'))
 if(ines(z))all.push(L('color'),L('blue'),L('ines'))
 for(let s of all)add(T,'p',s).dir='auto'
 if(z[2].length)hint(T,L('return'))
 btn(W,L('preview'),()=>play(draft,true),'try','plain')
 if(z.length>4)btn(W,L('change'),()=>{
  if(mouse(z))compose(23,z[2],{name:z[4]})
  else compose(-1,z[2],{guest:z[3],clue:z[4],line:z[5]})
 },'change','plain')
 btn(W,L('choose'),()=>pick(z[2]),'other','plain')
 $('#tools').hidden=false
 set('#send',L('send'));F.textContent=L('film')
 paintHall();topPage()
}
$('#send').onclick=()=>{
 if(!job&&mode==='ready'&&valid(draft))G.send(location.origin+'/es/knockknock/you/#'+G.write(draft),{info:I,box:B})
}
$('#lang').onclick=()=>{
 if(job||away)return
 lang=1-lang;language()
 if($('#bad').textContent)set('#bad',L('broken'))
 if(mode==='pick')return pick(historyList)
 if(mode==='write'){
  for(let input of T.querySelectorAll('input,textarea,select')){
   if(input.id==='custom')formData.guest=Number(input.value)
   else formData[input.id]=input.value
  }
  return compose(formData.j,formData.prior,formData)
 }
 x=!incoming&&!previous&&mode==='play'&&phase==='start'?sample(lang):x.slice()
 x[1]=lang;warm(x)
 if(mode==='ready')return ready(x)
 if(previous){previous=draft=x}
 if(phase==='color'&&!ines(x)){time('answer')}
 if(phase==='wait'&&backTo==='color'&&!ines(x))backTo='answer'
 if(phase==='in')historyList=count()
 playText();paintHall()
 if(phase==='start')speak(notes().join(' '))
 if(phase==='start'||phase==='answer'||phase==='color')keepChoices()
}
let fieldFrame
function fitField(){
 let b=document.activeElement,v=window.visualViewport
 if(!v||v.scale>1.05||!b?.matches('input,textarea'))return
 cancelAnimationFrame(fieldFrame)
 fieldFrame=requestAnimationFrame(()=>{
  if(document.activeElement!==b||!b.isConnected||v.scale>1.05)return
  let r=b.getBoundingClientRect(),top=v.offsetTop+10,bottom=v.offsetTop+v.height-10
  if(r.height>bottom-top)return
  let error=b.hasAttribute('aria-invalid')&&$('#error')
  let end=error?error.getBoundingClientRect().bottom:r.bottom
  let shift=r.top<top?r.top-top:min(r.top-top,max(0,end-bottom))
  if(abs(shift)>1)window.scrollBy(0,shift)
 })
}
for(let event of ['resize','scroll'])window.visualViewport?.addEventListener(event,fitField)
document.addEventListener('focusin',fitField)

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
 let canvas=el('canvas'),frames=[],err,video,audio,head,first
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m.decoderConfig?.description}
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
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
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
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{}),
 spec={width:864,height:1080,fps:30,bitrate:4200000}
let plan
const probe=import('/weightless/movie.js').then(async lib=>{
 let result=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 return result.ok?{lib,how:result.how}:null
}).catch(()=>null)
probe.then(p=>{plan=p})
setTimeout(()=>{if(plan===undefined)plan=null},3500)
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
     if(t>=seconds){full=true;r.stop();return}
     movie(g,t,x);progress(t/seconds);id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||mode!=='ready')return
 if(file)return share(file)
 let ready=prepared,x=draft;if(!valid(x))return
 clear()
 if(plan===undefined){I.textContent=L('loading');return}
 let token=job=new AbortController(),signal=token.signal,rec,
  controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');refresh()
 }
 signal.addEventListener('abort',done,{once:true})
 let progress=p=>{if(!signal.aborted)F.textContent=L('stop',{n:Math.round(K(p)*100)})}
 controls.forEach(b=>b.disabled=true);progress(0);hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  if(mime)try{
   rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{})
  }catch{}
  let sound=ready?.sound,blob
  if(!sound){
   sound=score(x)
   await Promise.race([Promise.all([fonts,warm(x)]),new Promise(r=>setTimeout(r,1800))])
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'){prepared={x,sound};return}
  }
  token.fallback=new Set(needed(x).filter(k=>!art.get(k)?.image))
  prepared=null
  if(signal.aborted)return
  if(plan)try{
   blob=(await plan.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob&&rec?.state==='running'&&mime)blob=await live(x,rec,sound,mime,signal,progress)
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let el of [I,...I.querySelectorAll('button')])for(let t of el.childNodes)
  if(t.nodeType===3&&messages.has(t.data))t.data=messages.get(t.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{childList:true,subtree:true})
function load(){
 here=location.href;job?.abort();hush();observer?.disconnect()
 incoming=!!location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)
 let z=sample(home)
 lang=home;muted=true;retry=false;backTo='';set('#bad','')
 savedHall=draft=previous=formData=x=null;historyList=[]
 if(incoming){
  try{
   let a=G.read();if(!valid(a))throw 0
   z=a
  }catch{incoming=false;set('#bad',L('broken'))}
 }
 lang=z[1]
 if(concerned(z.slice(4).join(' ')))return quiet()
 play(z)
}
function navigate(){if(here!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true;cancelAnimationFrame(raf);job?.abort();hush()
},()=>{
 away=false;navigate();last=now()
 if(mode==='play')tick();else refresh()
})
calm.onchange=()=>{
 last=now()
 if(mode!=='play')return refresh()
 if(phase==='open')playText()
 tick()
}
loadArt('shut');loadArt('open')
load();fonts.then(refresh)
window.KNOCKKNOCK={seconds,get ready(){return Promise.all([fonts,warm(demo)])},draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx,home)
 else{
  warm(demo)
  movie(ctx,Number.isFinite(t)?min(seconds,max(0,t)):0,demo)
 }
}}
})()
