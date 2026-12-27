/* Our street. Two hundred doors, one for everything there is to send at pointcast.xyz/hi/, along one road that you walk down with a thumb. It goes by the phone’s own clock: daylight by day, and on the last night of the year people carry chairs in, doors start to open, and at midnight the lights come on house by house while the bakery insists it’s 23:60. Somebody can put a name on one letterbox and send the street, and whoever gets it walks until they find it. Nobody else is on it, and it doesn’t pretend. The name and the note are in the link and nowhere else: pointcast.xyz/ourstreet/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('nav a'),Y=$('#say'),S=$('select'),I=$('dialog div'),F=$('#film'),[N,W,B]=D.querySelectorAll('input'),
{min,max,floor,round,cos,sin,abs}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),calm=matchMedia('(prefers-reduced-motion:reduce)'),
L=`candles un pastel de cumpleaños|recipe una receta en una tarjeta|goodmorning buenos días|fireworks fuegos artificiales|midnights un nombre a medianoche|newyear medianoche allá|telegram un telegrama|greetingsfrom saludos desde el sofá|notyet una carta que espera|porchlight la luz de la entrada|firstfoot la primera visita|awake en vela|claw una máquina de peluches|scratch un raspadito|pack una tarjeta de colección|elevator un ascensor antiguo|arrivals el tablero de la estación|platform un adiós desde el andén|awards y el premio es para|ovation una ovación de pie|for una película para alguien|fort un refugio de mantas|sleeps ¿cuántas noches faltan?|story un cuento para dormir|seat te guardé un lugar|lunchbox un almuerzo para llevar|napkin un mapa en una servilleta|auction una subasta|itemized un recibo por todo|overdue un carnet de biblioteca|appraisal una evaluación anual|permission tienes permiso|exam un examen sobre ti|knit mil gracias|crayon un dibujo a crayón|folded el dibujo doblado|smallparty una fiesta muy pequeña|bingo bingo de medianoche|everybody toda la gente de tu lista|flowers flores|clover un trébol de la suerte|fruit un plato de fruta|dial una radio|tape una cinta|pass una canción que va de mano en mano|windows tu ventana|doorframe la puerta de la cocina|goodnight buenas noches|noodles sopa de letras|fortune una galleta de la fortuna|icebreakers ¿pastel o pay?|museum un museo en su honor|painted su nombre pintado|clips/for un video con su nombre|weatherman el pronóstico de mañana|howareyou ¿cómo estás?|extra la portada|dog un mensaje del perro|squeeze un apretón|lost se busca a un amigo|karaoke una canción de karaoke|jam una banda por mensaje|clips videos cortos|bottle una carta en una botella|jar un frasco de días|clink un brindis|stars estrellas con su nombre|sparkler una bengala|calendar un calendario para 2027|snowman un muñeco de nieve|snowglobe una bola de nieve|one una excusa al día|glass por si tienes un mal día|coupon una libreta de cupones|trick un truco de cartas|plane un avión de papel|cootie un adivinador de papel|snap ¿coincidimos?|drawers siete cajones|hunt una búsqueda del tesoro|answers respuestas cortas|putt minigolf|rps piedra, papel o tijera|straws el palito más corto|crossword un crucigrama|wordsearch una sopa de letras|caption ponle título al dibujo|pressone has llamado a un amigo|truths dos verdades y una mentira|handshake un saludo secreto|puppets una función de títeres|pact un pacto|sign una tarjeta para firmar entre todos|fridge una nota con imanes|invite una invitación|cards 115 tarjetas|contraption el camino largo para decir hola|maze un laberinto|grapes doce uvas|twelve el año en doce|jigsaw un rompecabezas|suitcase una maleta vacía|allday todo el día|slice una rebanada para cada quien|shoe un zapato junto a la puerta|snooze un despertador que se rinde|menu un mesero|early medianoche a las siete y media|photo la foto de la familia|resolved un propósito de año nuevo|forehead en la frente|nengajo una postal de año nuevo al estilo japonés|textme avísame cuando llegues|late perdón por la tardanza|when a ver qué día|say y ahora qué le digo|sitter notas del gato|decorations una nota en la caja de los adornos|milk me traes leche|potluck qué puedo llevar|bracket el torneo|onmyway ya voy|rabbit rabbit rabbit|offduty de descanso|newhome para estrenar casa|outofoffice fuera de la oficina|friday ya es viernes|samemoon mira arriba|thankyou el regalo te da las gracias|hearts corazones de azúcar|overhere estamos aquí|envelope un sobre rojo|ducks cinco patos|squares una casilla para ti|beans ¿cuántas gomitas?|visiting horario de visitas|myname cómo se dice mi nombre|bicycle dibuja una bici|check ¿de quién eran las papas?|guestroom el cuarto de visitas|truce una tregua|goldstar una estrella de oro|yourchair te guardamos una silla|leftbehind dejaste esto aquí|elephant que no se te olvide|callme buena hora para hablar|guesswhat adivina qué|fieldguide tu guía de campo|staffpick tienes que ver esto|vase el jarrón feo|swaps te cambio|thekey la llave está debajo de la maceta|snowday nieve de mentira|waitingroom te acompaño|helpmemove ¿me ayudas a mudarme?|portrait un retrato de tu mascota|violin el violín más pequeño|bigday se levantó toda la calle|lightswitch una fiesta sorpresa|gothere el día que llegaste|tooth recibo de un diente|groundhog salió. te vio.|knockknock toc, toc|accused que pase el gato|orchestra dirigí esto para ti|snailrace la carrera más lenta|comehere te toqué. te toca.|blanks me falta una palabra|sandwich queda una torta|pressplay tres, dos, uno, play|telephone ¿qué oíste?|vending ¿qué necesitas?|country el país de mo|petition quienes firmamos|backseat estás en mi lado|afteryou pasa tú|howwemet cómo nos conocimos|tablefortwo una mesa para dos|onemoresong la última y nos vamos|signhere firma mi yeso|welcomehome te oyó llegar|houserules reglas de casa|parrot se aprendió una frase|pop reviéntalas|birds pon un pájaro en el cable|raincheck mejor otro día|heist ya estás dentro|nameit ¿cómo le ponemos?|dish el plato nunca vuelve vacío|kettle díselo a la tetera|goodbit ¿qué fue lo mejor de hoy?|walk ¿caminamos?|sweater llévate un suéter|pocket algo en el bolsillo de tu abrigo|dots un jardín sin prisa|shadows mira la pared|pigeons las palomas hablan bien de ti|umbrella ven, que cabemos|iremember me acuerdo|tincan ¿me oyes?|noreply no hace falta que contestes|youwereright tenías razón|holdthis ¿me sujetas esto un segundo?|hug esto es un abrazo|films cortos pintados|string jala.|dream saliste en mi sueño.|firstlight primera luz`.split('|').map(s=>s.split(/ (.*)/)),many=70,number=i=>floor(i/3)+1,
valid=a=>Array.isArray(a)&&a.length==3&&Number.isInteger(a[0])&&L[a[0]]?.[0]&&a.slice(1).every((s,i)=>typeof s=='string'&&G.letters(s).length<=(i?60:18))&&a[1].trim()
let gift=[-3,'',''],bad='',clip,file,movie
if(location.hash||location.pathname.includes('/you/'))try{
gift=G.read()
if(!valid(gift))throw 0
}catch{bad="falta parte del enlace. igual hay regalo.";gift=[9,'jo','dejé la luz encendida.']}
let dest=number(gift[0])-1,x=dest<0?0:dest-3,tap,ac,loop,timer,here
function draw(c,t,w,h,live=false){
let [id,name,msg]=live?gift:clip||gift,goal=number(id)-1,
u=live?x:max(0,goal)-4+4*E(t/11),still=live&&calm.matches,d=new Date,H=d.getHours(),m=d.getMinutes(),
day=live&&H>=7&&H<18,eve=d.getMonth()==11&&d.getDate()==31,
sec=live?(H*60+m)*60+d.getSeconds()+d.getMilliseconds()/1000:0,
a=!live?-1e6:eve?sec-86400:!d.getMonth()&&d.getDate()==1&&!day&&H<7?sec:-1e6,
wave=still&&a>=0?1:K(a/9),z=min(w/310,h/450),r=w/z/2,
J='#18162e',R='#f26147',Y='#ffb43e',W='#fff0bd',T='#59ad9f',
b=(f,...v)=>{c.fillStyle=f;c.fillRect(...v)},
o=(f,x,y,w,h=w)=>{c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fillStyle=f;c.fill()},
p=(s,f=J,n=0)=>{let l=new Path2D('M'+s);if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(l)}else{c.fillStyle=f;c.fill(l)}},
at=(x,y,q=0)=>{c.save();c.translate(x,y);c.rotate(q)},end=()=>c.restore(),
g=(y,h,...v)=>{let l=c.createLinearGradient(0,y,0,h);v.forEach((f,i)=>l.addColorStop(i/(v.length-1),f));return l},
glow=(x,y,r)=>{let l=c.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,'#ffb23799');l.addColorStop(1,'#ff913000');o(l,x,y,r)},
txt=(s,x,y,n,w,f=J)=>{c.direction=G.way(s);c.fillStyle=f;c.font='600 '+n+'px Jost,serif';c.textAlign='center';c.fillText(s,x,y,w)}
if(still)t=0
if(live){
if(ac&&a>=-1&&a<1&&!ac.rang){
ac.rang=true
let bell=ac.createBufferSource()
bell.buffer=sound(24000,false);bell.connect(ac.destination)
bell.start(ac.currentTime+max(0,-a),7.6,.4)
}
here=a<0||a>=9?null:here??round(u)
}
at(w/2,h/2);c.scale(z,z);c.translate(0,-225)
b(g(0,170,...day?['#6fbaca',W]:['#121637','#454274','#ff9780']),-r,-900,2*r,1250)
o(day?Y:W,83,55,21);glow(83,55,62)
for(let i=-round(r/17)-1;i<=r/17+1;i++){
let X=i*17-(u-floor(u))*17,y=90+16*sin((i+floor(u))*47)
if(!day)o(W,X,45+39*sin(i*17),.7)
b(day?'#507589':'#292746',X,y,18,133)
for(let j=0;j<4;j++)b(day?T:wave&&(X+r)/2/r<wave*1.2||j==2?Y:J,X+3+j%2*7,y+6+10*(j>>1),4,6)
}
b(g(350,455,'#755065',J),-r,350,2*r,1e3)
for(let i=round(u-r/208);i<=u+r/208+.5;i++){
let k=(i%many+many)%many,j=3*k,lit=k==goal,v=cos(k*31),roof=120+23*v,wall=['#963e42','#235561','#94513c','#4c4667','#326662'][k%5],
on=wave==1||wave&&abs(((i-here)%many+1.5*many)%many-many/2)<=many/2*wave,open=a>=-600+17*k
at((i-u)*208,0)
b(g(168,350,wall,wall,J),-104,roof+27,209,322-roof)
if(k%3==1)for(let j=1;j<=4;j++)o('#fff6dc33',63+2*j*j,roof-14-j*8+3*sin(t+j),4+j*2,5)
if(k%3==2)p('-47 140V77M-62 87H-32M-57 81H-37',J,3)
b(J,54,roof-11,19,72);b(J,51,roof-16,25,7)
p('-105 173L-80 '+roof+'H80L105 173')
for(let y=roof+6;y<170;y+=8)b('#9e66774d',-80,y,161,2)
b('#120e3088',-104,169,208,10)
for(let j=0;j<80;j++)b('#ffd79919',j*47%190-98,178+j*19%161,13,3)
for(let j=0;j<16;j++)o(on||j%3?W:R,13*j-97,170+7*sin(j/5),1.8)
b(J,-104,346,208,7)
b('#ffb87045',-104,353,208,3)
if(k%3==0){
b(J,-101,238,5,130);o(J,-99,364,10,5)
o(W,-99,233,10,15);glow(-99,234,50)
p('-114 225L-99 211L-84 225')
}
for(let j=0;j<28;j++)b('#ffbd761e',sin(j*19)*80-22,362+j*7%76,37,2)
for(let n=1;n<=2;n++){
let q=n*98-149,f=on||id==j+n||!day&&(k+n)%3
b(J,q-32,185,64,57)
if(!L[j+n]?.[0]){
for(let y=190;y<238;y+=6)b(wall,q-26,y,52,4)
continue
}
b(f?g(187,240,Y,W):'#a0c3c6',q-26,189,52,48)
if(f)glow(q,212,62)
at(q,210)
p('-26 -21Q2 -5 -26 26M26 -21Q0 -5 26 26',wall)
if(k==7&&n==1)p('-25 27L0 -13L26 27H9L0 6L-8 27',R)
else if((k+n)%2){
b(J,-3,0,5,30);p('-16 6L-7 -12H9L15 6',R)
}else{
o(J,v*12,9,7);o(J,v*12,25,11,10)
b(J,-2,-22,4,50);b(J,-28,-4,56,3)
}
b('#f5b477',-34,30,68,4)
if(j+n==id)txt('★',0,22,22,33,W)
end()
}
b(J,22,252,71,97)
if(open||on||lit){b(W,27,255,61,91);glow(58,312,90)}
b(k%2?'#962c36':'#17414c',27,255,open?29:61,91)
o(lit||on||!day&&k%3?W:J,57,252,8)
if(lit||on)glow(57,252,58)
b(Y,39,301,37,6);o(Y,33,323,3)
txt(''+(k+1),open?40:56,280,15,26,W)
if(lit){
b(Y,14,288,88,23);txt(name,58,305,16,84)
if(msg){b(W,47,315,21,14);p('47 315L58 324L68 315',R,1)}
}
b(J,-94,251,111,97)
at(-88,260)
b(g(0,81,on?W:Y,on?'#fffbdc':'#eb7050'),0,0,99,81)
let h=sin(t*3),f=(s,n=4,l=J)=>p(s,l,n)
if(!k){
b(J,16,52,69,24);b(on?R:W,16,48,69,11)
for(let j=30;j<80;j+=20){b(R,j,32,5,16);o(W,j+2,25,4,7+h)}
}else if(k==1){
b(J,0,0,99,81)
for(let j=0;j<40;j++){let r=(j%3+2)*(8+2*h);o(j%2?W:R,50+cos(j*9)*r,38+sin(j*9)*r,1.6)}
}else if(k==2){
p('15 65V18H85V65');f('15 18L50 47L85 18',3,W)
}else if(k==3){
p('46 0H53V30L73 48H26L46 30');glow(50,49,47);o(W,50,54,10)
}else if(k==4){
f('50 0V29L32 45L42 56M50 29L69 45L61 56')
for(let j=0;j<8;j++)o(j%2?R:T,10+j*11,70-5*sin(j),9)
}else if(k==5){
for(let j=5;j<80;j+=17)f(j+' 22l17 56m0 -56l-17 56')
txt('▲ 7',50,18,15,46)
}else if(k==6){
p('33 21H67Q65 43 53 47V58H64V64H36V58H47V47Q33 43 33 21')
f('33 25H23Q23 42 42 42M66 25H77Q77 42 60 42')
b(J,0,0,99,20);txt('★ PREMIOS ★',50,16,13,90,W)
}else if(k==8){
b(T,3,15,92,54)
for(let j of [11,39,67])b(W,j,22,21,26)
for(let j of [20,77])o(J,j,68,10)
txt('guardado',49,43,10,21)
}else if(k==9){
b(J,7,30,3,51);b(T,0,13,23,18);txt('BUS',11,26,10,21,W)
f('31 81L35 53M48 80L46 50M41 57Q65 47 46 29T54 16',6)
o(J,35,53,19,10);o(J,52,16,9,6);p('55 13L80 18L54 19',R)
f('50 52L74 40');o(J,78,37,12);txt('14',78,41,12,20,W)
}else if(k==10){
b(J,0,62,99,19);p('18 43V14L35 27H53L69 14V43')
o(J,44,44,26,23)
for(let j of [33,54])o(Y,j,38,4,2)
f('49 52L84 65',6,Y)
}else if(k==11){
for(let j of [26,73]){b(W,j-22,18,44,60);o(J,j,51,20);o(T,j,51,15);o(W,j+5*h,57,6)}
}else if(k==12||k==22){
o(J,50,31,24);b(J,49,0,2,18)
for(let j=0;j<40;j++)b(j%2?W:R,46+18*sin(j),27+18*cos(37*j),6,5)
}else if(k==13||k==16){
p('15 50H85Q51 113 15 50')
for(let j=0;j<4;j++){f(26+j*15+' 53q-12 -10 0 -26');o(k==13?R:W,26+j*15,26,k==13?10:3)}
}else if(k==23||k==19){
o(J,47,58,23);o(J,47,31,17)
if(k==19)for(let j of [27,67])o(J,j,29,7,15)
else b(J,24,16,47,6)
o(Y,53,29,3);o(R,62,37,6,3)
}else if(k==14||k==20){
b(J,11,29,76,43)
for(let j=0;j<6;j++)b(Y,j*6+17,38,3,25)
o(W,69,50,11);f('15 34L47 9')
if(k==20){f('41 72L69 39',8);o(T,70,37,12)}
}else if(k==15||k==28){
b(J,17,10,65,65)
for(let j=0;j<25;j++)if(k==15||j*13%7>1)b(W,j%5*12+20,floor(j/5)*12+13,10,10)
}else if(k==17){
p('7 28L50 9L93 28M9 68H90V75H9')
for(let i=0;i<4;i++)b(J,16+i*19,31,10,34)
}else if(k==18||k==27){
f('50 20V70H37')
p(k==18?'9 46Q50 -16 91 46':'50 14L88 30H50')
o(W,68,68,7)
}else if(k==21){
at(47,42,.5);p('-6 -36H6V-17L16 -9V34H-16V-9L-6 -17');b(W,-12,-5,24,25);end()
}else if(k==24||k==31||k==26){
b(k==24?R:J,23,12,53,65)
for(let i=21;i<73;i+=k==31?28:17)b(W,31,i,36,9)
}else if(k==25||k==7)p('9 62L50 9L93 71L50 53L32 68L32 47')
else if(k==29){
o(J,49,44,40,25);b(Y,9,40,80,29);b(J,24,45,50,23);o(W,50,56,8)
}else if(k==30){
for(let x of [24,70]){o(J,x,32,16);b(J,x-13,40,26,38);o(W,x+(x<40?6:-6),30,3)}
}else{
o(J,50,42,32);o(W,50,42,26)
f('50 20V42L68 49')
if(k==32)for(let j=0;j<8;j++)o(J,50+32*cos(j*.785),42+32*sin(j*.785),6)
}
end()
if(k%3!=1&&k!=6)for(let l=0;l<10;l++)b(l%2?R:W,l*11-94,250,11,14)
if(!k){
b(J,-68,121,136,45)
txt(live?a>=0&&a<25?'23:60':d.toTimeString().slice(0,5):'00:00',0,141,21,88,W)
txt('P A N A D E R Í A',0,158,13,101,Y)
}
if(on||lit){
p('27 354H86L140 448H-23',g(350,450,'#ffce6599','#ffc68800'))
glow(52,354,98)
}
if(live&&(eve||a>=9)&&k%2==0){
let X=still?0:(t*26)%152-80
at(X,362)
o(J,0,-42,7);b(R,-7,-36,14,23)
for(let i of [-1,1])p('0 -15L'+i*(6+5*sin(t*6))+' 0',J,5)
p(eve?'3 -25H26V-47M7 -25V-14M26 -25V-14':'2 -29L30 2',J,3)
if(!eve)b(Y,23,-3,17,6)
end()
if(eve&&!k){b(J,25,222,46,16);txt('12:0'+round(4+4*sin(t)),48,234,12,45,Y)}
}
if(k==2){
at(t*28%136-72,370)
for(let j of [-22,22]){o(J,j,0,15);o(T,j,0,11)}
p('-22 0L-9 -19L0 0H-22M22 0L13 -27H22',J,4)
p('0 0L-10 -21L-3 -39L15 -27',J,7)
o(Y,-3,-44,7);b(R,-14,-51,23,5);b(W,-25,-35,15,14);end()
}
end()
}
if(a>=0&&a<9&&!still)for(let j=0;j<62;j++){
let l=(a+j%2*.7)%1.5
o(j%3?W:R,cos(j*7)*45*l+(j%2?89:-89),56+sin(j*7)*41*l+l*l*12,2*(1-l/1.5))
}
if(live&&a>-600&&a<10)txt(a>=0?'feliz año nuevo':d.toTimeString().slice(0,8),0,26,19,260,W)
if(goal>=0&&abs(u-round(u))<.49&&(round(u)%many+many)%many==goal){
let lines=G.fold(msg,24,3)
if(!still)c.globalAlpha=E(1-3*abs(u-round(u)))
b(W,-146,356,292,32+lines.length*19)
txt(name,0,378,21,270,'#98273c')
lines.forEach((s,i)=>txt(s,0,398+i*19,17,276))
}
end()
}
function sound(rate,walk=true){
let b=new AudioBuffer({sampleRate:rate,length:rate*15}),y=b.getChannelData(0),s=77
for(let i=0;i<y.length;i++){
let t=i/rate,d=t%.56,u=t-7.6,r=(s=s*16807%2147483647)/1073741824-1
y[i]=.025*sin(1460*t+2*sin(t*40))*sin(t*11)**4*E(t-2)*E(7-t)
if(walk&&t<11)y[i]+=.14*(r+sin(660*d))*K(d*170)*Math.exp(-21*d)
if(u>0&&u<.38)y[i]+=.09*sin(u*1640+21*sin(u*14)+sin(u*3400))*sin(8.26*u)**2
}
for(let i=0;i<y.length;i++)y[i]*=2.2 // loud enough for a phone speaker
return b
}
window.OURSTREET={seconds:15,draw,sound}
let mute=$('#sound'),pos=()=>((round(x)%many+many)%many)*3
function step(){
if(!ac)return
ac.resume().catch(()=>{})
if(ac.currentTime<loop)return
let s=ac.createBufferSource()
s.buffer=buf;s.connect(ac.destination);s.start(0,0,.27);loop=ac.currentTime+.35
}
let buf
function quiet(){G.close(ac);ac=null;mute.textContent='sin sonido'}
mute.onclick=()=>{
if(ac)return quiet()
try{
ac=new AudioContext();buf=sound(24000);loop=0
let s=ac.createBufferSource()
s.buffer=sound(24000,false);s.connect(ac.destination);s.start()
mute.textContent='con sonido';step()
}catch{quiet()}
}
function paint(){
clearTimeout(timer)
if(document.hidden||D.open)return
draw(C.getContext('2d'),performance.now()/1000,C.width,C.height,true)
timer=setTimeout(paint,!calm.matches&&([0,1,2,11].includes(pos()/3)||[0,11].includes(new Date().getMonth()))?160:750)
}
function size(){
let z=min(2,devicePixelRatio)
C.width=C.clientWidth*z;C.height=C.clientHeight*z;paint()
}
let address
function show(i=pos()==3*dest?gift[0]:pos()){
if(!L[i]?.[0])i=pos()
address=i
A.setAttribute('aria-live','polite');A.href=AT(L[i][0]);A.textContent=number(i)+' · '+L[i][1]
Y.textContent=(bad?bad+'\n':'')+(dest<0?'arrastra para caminar · toca una ventana':pos()==3*dest?gift.slice(1).filter(Boolean).join(' · '):'arrastra hasta el n.º '+(dest+1)+((dest-pos()/3+many)%many<=many/2?' →':' ←'))
paint()
}
function walk(n){
bad='';x=round(x)+n;show();step()
}
$('nav button').onclick=()=>walk(-1)
$('nav button:last-child').onclick=()=>walk(1)
onkeydown=e=>{
if(!D.open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();walk(e.key=='ArrowLeft'?-1:1)}
}
C.onpointerdown=e=>{
if(e.button||!e.isPrimary)return
C.setPointerCapture(e.pointerId)
tap=[e.pointerId,e.clientX,x,min(C.clientWidth/310,C.clientHeight/450)]
}
C.onpointermove=e=>{
if(e.pointerId!=tap?.[0])return
x=tap[2]+(tap[1]-e.clientX)/tap[3]/208
paint();step()
}
C.onpointerup=C.onlostpointercapture=C.onpointercancel=e=>{
if(e.pointerId!=tap?.[0])return
let [i,l,v,z]=tap,q=v+(e.clientX-C.getBoundingClientRect().left-C.clientWidth/2)/208/z,h=(e.clientY-C.getBoundingClientRect().top-C.clientHeight/2)/z+225
tap=null
if(e.type!='pointerup'){x=v;return paint()}
if(abs(e.clientX-l)<7){
bad='';x=round(q)
show(h>=179&&h<249?pos()+(q<x?1:2):h>=249&&q<x?pos():undefined)
}else{
x=v+(l-e.clientX)/208/z
walk(abs(x-v)>.12&&round(x)==round(v)?Math.sign(x-v):0)
}
}
L.forEach(([s,n],i)=>{
if(!s)return
let a=document.createElement('a')
a.href=AT(s);a.textContent=number(i)+' · '+n
$('details').append(a);S.add(new Option(a.textContent,i))
})
function fresh(){file=null;B.hidden=true;I.textContent='';F.textContent='en video'}
D.oninput=fresh
G.fit(D)
let last
$('#make').onclick=()=>{
if(address!==last){S.value=last=address;fresh()}
D.showModal()
}
$('#back').onclick=()=>D.close()
D.onclose=size
D.oncancel=e=>{if(clip)e.preventDefault()}
function draft(){
let a=[+S.value,N.value.trim(),W.value.trim()]
if(valid(a)&&G.write(a).length<=1500)return a
I.textContent='nombre de hasta 18 letras · mensaje de hasta 60 · prueba con un poco menos'
}
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(location.origin+'/es/ourstreet/you/#'+G.write(a),{info:I,box:B})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return I.textContent='prueba con el enlace'
clip=draft()
if(!clip)return
D.inert=true
try{
let r=await movie({...opt,seconds:15,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'ourstreet.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{F.textContent='reintentar'}
finally{clip=null;D.inert=false}
}
G.nap(()=>{if(tap)x=tap[2];tap=null;clearTimeout(timer);quiet()},size)
onresize=size;onhashchange=()=>location.reload()
size();show()
})()
