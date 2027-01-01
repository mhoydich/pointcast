/* Somebody’s staying the night. A card on the pillow with the wi-fi on it (a square they can point a camera at, and the password spelled out so an l can’t be mistaken for a 1), a few things about the house, and what that noise is, so nobody lies awake wondering. A moth keeps the late shift. Anyone with the link can read the password and it says so once. It asks for no alarm code and no key. The square is worked out on the phone: pointcast.xyz/guestroom/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#bed'),D=$('#desk'),A=$('#ssid'),P=$('#pass'),O=$('#open'),H=$('#hidden'),
 F=$('#film'),B=$('#print'),I=$('#status'),X=$('#link'),R=$('#read'),M=$('#mute'),
 es=/^es\b/i.test(document.documentElement.lang),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {PI,sin,cos,exp,min,max,floor,round,abs,hypot}=Math,tau=2*PI,
 clamp=x=>min(1,max(0,x)),E=x=>clamp(x)**2*(3-2*clamp(x)),now=()=>performance.now()/1000,
 random=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296),
 bytes=s=>new TextEncoder().encode(s),set=(s,t)=>$(s).textContent=t,
 opt={width:864,height:1080,fps:30},
 fonts=Promise.all([400,500,600,700].map(w=>document.fonts?.load(w+' 30px Jost'))).catch(()=>{})
// Probe the codecs before the tap so the recorder can start during that tap.
let movie
import('/weightless/movie.js').then(async lib=>{
 let can=async sound=>{try{return (await lib.canFilm({...opt,sound})).ok}catch{return false}}
 let [audio,silent]=await Promise.all([can({sampleRate:48000,numberOfChannels:1}),can(false)])
 movie={lib,audio,silent}
}).catch(()=>{movie=null})
const copy=`
pointcast|pointcast
the guest room|el cuarto de visitas
sound on|sonido
sound off|sin audio
make a card|haz la guía
edit the card|editar guía
bedside lamp|lámpara de noche
lamp on|prender
lamp off|apagar
wi-fi|wifi
read the card|leer la guía
what was that?|¿qué fue eso?
sign the guest book|firma el libro
go back|volver
wi-fi network|red wifi
password|contraseña
anyone with this link can read the password, just as if you’d texted it. the moth would rather not know the alarm code or where the spare key is. say those out loud.|quien tenga el enlace podrá leer la contraseña, igual que si la mandaras por mensaje. la polilla prefiere no saber la clave de la alarma ni dónde está la otra llave. eso, mejor de viva voz.
open network|red abierta
hidden network|red oculta
up to six things · 100 letters each|hasta seis cosas · 100 letras por cosa
add a house note|añade una nota
+ something of my own|+ algo mío
help yourself to · 80 letters|sírvete lo que quieras · 80 letras
next door, ask for · 40 letters|en la casa de al lado, pregunta por · 40 letras
night noises · pick up to three|ruidos de noche · elige hasta tres
try the room|ver cuarto
the picture includes the network and its password. the film leaves those out. it shows your first house note and, if sound is available and on, plays the first noise you pick.|la imagen incluye la red y su contraseña. el video omite esos datos. muestra tu primera nota de la casa y, si hay sonido y está activado, reproduce el primer ruido que elijas.
send your note back to your host. only your note goes in the link.|manda tu nota a quien te invitó. en el enlace solo va tu nota.
in the guest book · 60 letters|en el libro de visitas · 60 letras
copy password|copiar clave
read aloud|escuchar
stop reading|parar
letter by letter|letra por letra
show QR code for another phone|ver QR para otro celular
wi-fi QR code|código QR del wifi
on the phone you want to connect, open the camera. point it at the whole square. no need to take a photo. tap the wi-fi message if it appears, then join.|abre la cámara del celular que quieres conectar. apunta al cuadrado completo. no hace falta tomar una foto. si aparece un aviso de wifi, tócalo y acepta la conexión.
copy network name|copiar nombre
a little open box marks one space.|cada cajita abierta indica un espacio.
in wi-fi settings, add a hidden network. paste the name exactly.|en los ajustes de wifi, agrega una red oculta. pega el nombre tal cual.
come back here to copy the password.|vuelve aquí para copiar la contraseña.
no password needed.|no necesitas contraseña.
copy the password. open wi-fi settings, choose this network and paste it.|copia la contraseña. abre los ajustes de wifi, elige esta red y pega la contraseña.
choose this network in wi-fi settings. no password needed.|elige esta red en los ajustes de wifi. no necesitas contraseña.
back to wi-fi|ver wifi
send it|enviar
as a video|en video
fridge copy|imagen
you can also press and hold the picture to save it.|también puedes mantener el dedo sobre la imagen para guardarla.
nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
copy link|copiar
save picture|guardar
send or save|envía/guarda
cancel · {n}%|parar · {n}%
silent video|video sin sonido
one moment, then try again.|espera un momento y vuelve a intentarlo.
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
no picture this time. try the link.|esta vez no salió la imagen. prueba con el enlace.
guest-room.png|visitas.png
guest-room.mp4|visitas.mp4
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
in large letters|en letra grande
close|salir
the light switch by the door does nothing. we don’t know either.|el interruptor de la puerta no hace nada. tampoco sabemos por qué.
the cat has been fed. the cat will tell you otherwise.|el gato ya comió. él te va a decir que no.
the left tap’s the hot one. give it a minute.|el agua caliente sale por la izquierda. dale un minuto.
the good towels are the blue ones. use them.|las toallas buenas son las azules. úsalas.
the extra blanket is in the bottom drawer.|hay otra manta en el último cajón.
the front door needs a little lift as you turn the key.|levanta un poquito la puerta de la entrada al girar la llave.
the coffee is in the tin that says tea.|el café está en la lata que dice té.
the shower takes a minute to make up its mind.|la ducha tarda un minuto en decidirse.
the dog likes company for breakfast.|al perro le gusta desayunar en compañía.
the books on the windowsill can go home with you.|te puedes llevar los libros de la ventana.
pipes|tubos
fridge|refri
the heating|calefacción
owl|búho
dog upstairs|perro arriba
gate|reja
the last train|último tren
rain|lluvia
that’s the pipes. it isn’t anything.|son las tuberías. no pasa nada.
the fridge. it does that little sigh when it’s done.|es el refri. cuando termina, suspira así.
that’s the heating waking up. you can go back to sleep.|se despertó la calefacción. tú sigue durmiendo.
the owl in the tree. i’m up too.|el búho del árbol. yo tampoco duermo.
the dog upstairs. even in his sleep, he’s on duty.|el perro de arriba. hasta dormido hace guardia.
the gate. we keep meaning to oil it.|es la reja. siempre se nos olvida ponerle aceite.
that’s the last train. the next one brings the morning.|es el último tren. el siguiente trae la mañana.
rain on that one bit of roof.|es la lluvia. solo suena así en ese pedacito de techo.
the moth in the lampshade has stayed up with every guest.|la polilla de la lámpara ha pasado la noche en vela con cada visita.
“oh, good. i was reading over your shoulder.”|«ah, qué bien. estaba leyendo por encima de tu hombro».
“i’ll be right here.”|«aquí me quedo».
a bedside lamp and a card on the pillow.|una lámpara de noche y una tarjeta en la almohada.
a moth circles the lamp once and settles on the shade.|una polilla da una vuelta y se posa en la pantalla de la lámpara.
a moth rests on the lampshade.|una polilla descansa en la pantalla de la lámpara.
the bed is made. a note rests on the pillow.|la cama está hecha. hay una nota en la almohada.
the guest book|el libro de visitas
“i kept your place.”|«te guardé el lugar».
help yourself to|sírvete lo que quieras
next door, ask for|en la casa de al lado, pregunta por
good night.|buenas noches.
pears, toast and the jam in the little jar.|peras, pan tostado y mermelada del frasquito.
jo|jo
PorchLight|LuzDelPatio
Bee-0Ol1I|Abeja-0Ol1I
thing {n}|nota {n}
remove|quitar
{n} of 3|{n} de 3
three already. tap one to take it out.|ya hay tres. toca uno para quitarlo.
an example. the wi-fi is make-believe.|es un ejemplo. esta red wifi es inventada.
wi-fi network · optional|red wifi · opcional
no password|sin contraseña
enter the network name first.|primero escribe el nombre de la red.
check the network name. the limit is 32 bytes. emoji can take several.|revisa el nombre de la red. el límite es de 32 bytes. un emoji puede ocupar varios.
add the password or choose “no password.”|escribe la contraseña o marca «sin contraseña».
up to 64 characters for the password.|hasta 64 caracteres para la contraseña.
up to {n} letters here, please.|aquí caben hasta {n} letras.
a line for the guest book, up to 60 letters.|una nota de hasta 60 letras para el libro.
put one thing on the card first.|primero escribe algo o elige un ruido.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
network name copied.|nombre de la red copiado.
password copied.|contraseña copiada.
press and hold to copy.|mantén el dedo encima para copiar.
i can’t read it aloud here. here it is letter by letter.|aquí no puedo leerla en voz alta. te la dejo letra por letra.
try the sound again|prueba el sonido
capital {x}|{x} mayúscula
lowercase {x}|{x} minúscula
zero|cero
one|uno
two|dos
three|tres
four|cuatro
five|cinco
six|seis
seven|siete
eight|ocho
nine|nueve
space|espacio
dash|guion
underscore|guion bajo
dot|punto
comma|coma
colon|dos puntos
semicolon|punto y coma
slash|diagonal
backslash|diagonal inversa
exclamation point|signo de admiración
question mark|signo de interrogación
at sign|arroba
number sign|numeral
dollar sign|signo de pesos
percent|por ciento
caret|acento circunflejo
ampersand|y comercial
asterisk|asterisco
left parenthesis|abre paréntesis
right parenthesis|cierra paréntesis
plus|más
equals|igual
double quote|comillas dobles
apostrophe|apóstrofo
left bracket|abre corchete
right bracket|cierra corchete
left brace|abre llave
right brace|cierra llave
less than|menor que
greater than|mayor que
vertical bar|barra vertical
tilde|virgulilla
backtick|acento grave
still up?|¿sin sueño?
`
const rows=copy.trimStart().split('\n').filter(Boolean).map(s=>s.split('|')),dict=new Map(rows),
 L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 list=(s,n)=>rows.slice(rows.findIndex(r=>r[0]===s)).slice(0,n).map(r=>r[+es]),
 hints=list('the light switch by the door does nothing. we don’t know either.',10),
 sounds=list('pipes',8),reasons=list('that’s the pipes. it isn’t anything.',8),
 sample=[0,L('PorchLight'),L('Bee-0Ol1I'),false,hints.slice(0,4),L('pears, toast and the jam in the little jar.'),L('jo'),[0,3,7]],
 clean=s=>s.trim().replace(/\s+/gu,' '),
 plain=s=>typeof s==='string'&&s.length<=700&&!/[\x00-\x1f\x7f-\x9f\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s),
 text=(s,n)=>plain(s)&&s===clean(s)&&G.letters(s).length<=n&&(!s||/[^\p{M}\p{C}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))
// The first field distinguishes a house card from a reply. A reply has no other payload.
function valid(v){
 if(!Array.isArray(v))return false
 if(v[0]===1)return v.length===2&&!!v[1]&&text(v[1],60)&&G.write(v).length<=4096
 let [k,a,p,h,f,u,n,r]=v
 return k===0&&v.length===8&&plain(a)&&bytes(a).length<=32&&plain(p)&&[...p].length<=64&&
 typeof h==='boolean'&&(a||!p&&!h)&&Array.isArray(f)&&f.length<=6&&f.every(x=>x&&text(x,100))&&
 text(u,80)&&text(n,40)&&Array.isArray(r)&&r.length<=3&&r.every(x=>Number.isInteger(x)&&x>=0&&x<8)&&
 new Set(r).size===r.length&&!!(a||f.length||n||u||r.length)&&G.write(v).length<=4096
}
function wifi(v){
 let esc=s=>s.replace(/[\\;,:"]/g,'\\$&')
 return 'WIFI:T:'+(v[2]?'WPA':'nopass')+';S:'+esc(v[1])+';'+(v[2]?'P:'+esc(v[2])+';':'')+(v[3]?'H:true;':'')+';'
}

// QR Model 2, level M. UTF-8 ECI, byte mode, short blocks before long ones.
function matrix(s){
 let payload=bytes(s),spec=[[1,28,16],[1,44,26],[2,32,18],[2,43,24],[4,27,16],
 [4,31,18],[4,38,22,2],[5,36,22,2],[5,43,26,1],[5,50,30,4],[8,36,22,2],
 [9,37,22,1],[9,40,24,5],[10,41,24,5],[10,45,28,3]]
 let idx=spec.findIndex(([n,d,e,l=0],i)=>n*d+l>=payload.length+(i<8?3:4))
 if(idx<0)throw RangeError()
 let [count,len,ecc,long=0]=spec[idx],v=idx+2,N=17+4*v,bits=[]
 function put(x,n){for(let i=n-1;i>=0;i--)bits.push(x>>i&1)}
 let ascii=payload.every(b=>b<128) // plain letters go without the extra header: some older cameras can't read it
 if(!ascii){put(7,4);put(26,8)}
 put(4,4);put(payload.length,v<10?8:16)
 for(let x of payload)put(x,8)
 if(ascii)put(0,4) // the end mark, which also brings it back to whole bytes
 let data=[]
 for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,x)=>2*a+x,0))
 if(data.length<count*len+long)data.push(0)
 for(let j=0;data.length<count*len+long;j++)data.push(j%2?17:236)
 function mul(x,y){
  let a=0
  while(y){if(y&1)a^=x;x=(x<<1)^(x&128?285:0);y>>=1}
  return a
 }
 let poly=[1]
 for(let j=0,r=1;j<ecc;j++,r=mul(r,2)){
  poly.push(0)
  for(let i=j+1;i>0;i--)poly[i]^=mul(poly[i-1],r)
 }
 let blocks=[],checks=[]
 for(let i=0;i<count;i++){
  let a=data.splice(0,len+(i>=count-long)),b=a.concat(Array(ecc).fill(0))
  for(let k=0;k<a.length;k++){
   let r=b[k]
   for(let j=0;j<=ecc;j++)b[k+j]^=mul(poly[j],r)
  }
  blocks.push(a);checks.push(b.slice(a.length))
 }
 bits=[]
 for(let group of [blocks,checks])for(let j=0;j<group[count-1].length;j++)
  for(let a of group)if(j<a.length)put(a[j],8)
 let base=Array.from({length:N},()=>Array(N).fill(null))
 function mark(x,y,b){if(x>=0&&y>=0&&x<N&&y<N)base[y][x]=+b}
 for(let i=0;i<N;i++){mark(6,i,!(i%2));mark(i,6,!(i%2))}
 for(let [x,y] of [[3,3],[N-4,3],[3,N-4]])for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  let d=max(abs(i),abs(j));mark(x+i,y+j,d!==2&&d!==4)
 }
 let a=v<7?[6,N-7]:v<14?[6,8+2*v,N-7]:[6,26,N-7-[20,22,24][v-14],N-7]
 for(let x of a)for(let y of a){
  if(x===6&&(y===6||y===N-7)||x===N-7&&y===6)continue
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)mark(x+i,y+j,max(abs(i),abs(j))!==1)
 }
 function bch(x,n,g){
  let r=x<<n
  for(let j=5;j>=0;j--)if(r>>(n+j)&1)r^=g<<j
  return x<<n|r
 }
 if(v>=7)for(let i=0;i<18;i++){
  let x=N-11+i%3,y=floor(i/3),b=bch(v,12,0x1f25)>>i&1
  mark(x,y,b);mark(y,x,b)
 }
 mark(8,N-8,1)
 function make(k){
  let f=bch(k,10,0x537)^0x5412
  for(let i=0;i<15;i++){
   let b=f>>i&1
   if(i<8)mark(8,i<6?i:i+1,b);else mark(i===8?7:14-i,8,b)
   if(i<8)mark(N-1-i,8,b);else mark(8,N-15+i,b)
  }
  let m=base.map(r=>r.slice()),j=0,up=true
  for(let col=N-1;col>0;col-=2,up=!up){
   if(col===6)col--
   for(let i=0;i<N;i++)for(let x of [col,col-1]){
    let y=up?N-1-i:i
    if(m[y][x]!==null)continue
    let z=x*y,r=z%2+z%3
    let mask=[(x+y)%2,y%2,x%3,(x+y)%3,(floor(y/2)+floor(x/3))%2,r,r%2,(z%3+(x+y)%2)%2][k]
    m[y][x]=(bits[j++]||0)^(!mask)
   }
  }
  let cost=0,total=0
  for(let i=0;i<N;i++){
   for(let row of [m[i],m.map(r=>r[i])]){
    let run=1
    for(let j=1;j<N;j++){
     run=row[j]===row[j-1]?run+1:1
     cost+=run===5?3:run>5?1:0
    }
    cost+=40*(row.join('').match(/10111010000|00001011101/g)||[]).length
   }
   m[i].forEach((b,x)=>{
    total+=b
    if(i&&x&&b===m[i-1][x]&&b===m[i][x-1]&&b===m[i-1][x-1])cost+=3
   })
  }
  return {m,cost:cost+10*floor(abs(total*20/N/N-10))}
 }
 return Array.from({length:8},(_,i)=>make(i)).sort((a,b)=>a.cost-b.cost)[0].m
}
function qr(g,v,x,y,w){
 let m=matrix(wifi(v)),n=m.length+8,z=floor(w/n),pad=floor((w-z*m.length)/2)
 g.fillStyle='#fff';g.fillRect(x,y,w,w);g.fillStyle='#000'
 m.forEach((row,j)=>row.forEach((b,i)=>{if(b)g.fillRect(x+pad+i*z,y+pad+j*z,z,z)}))
}

let c
const ink='#231c35',berry='#ab4758',gold='#ffbf64',milk='#ffe3a5',sea='#216678'
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 else c.fillRect(x,y,w,h)
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
function p(f,d,w){
 let a=new Path2D('M'+d)
 if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function stops(g,a){a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
function grad(y,h,...a){return stops(c.createLinearGradient(0,y,0,h),a)}
function glow(x,y,r,f){o(stops(c.createRadialGradient(x,y,0,x,y,r),[f,f.slice(0,7)+'00']),x,y,r)}
function star(x,y,z,f=milk){at(x,y,z);p(f,'0 -1Q.1 -.1 .82 0Q.1 .1 0 1Q-.1 .1 -.82 0Q-.1 -.1 0 -1');pop()}
function start(ctx){c=ctx;at();c.lineCap=c.lineJoin='round'}
function txt(s,x,y,n,w,f=milk,serif=false){
 c.direction=G.way(s);c.textAlign='center';c.textBaseline='middle';c.fillStyle=f
 c.font=serif?'italic '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 c.fillText(s,x,y,w)
}
function lines(s,x,y,w,h,n,rows,f=ink,serif=false){
 let a=G.fold(s,max(5,floor(w/n/.56)),rows),z=min(n,h/a.length/1.33)
 a.forEach((v,i)=>txt(v,x,y+z*1.31*(i-(a.length-1)/2),z,w,f,serif))
}
function moth(x,y,z,r,flap){
 at(x,y,z,r)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  p('#51223b','2 -16Q16 -46 34 -33',4)
  p(milk,'2 -17Q16 -47 34 -34',2)
  for(let i=0;i<7;i++)p(gold,(10+3*i)+' '+(-29-6*sin(i*.47))+'l2 -6',1.6)
  at(0,0,.98-flap*.64,.14*flap,1)
  p(ink,'3 -5C54 -20 59 23 47 24Q29 28 34 49Q20 46 20 27Q7 23 3 -5')
  p('#e16950','4 -5C51 -19 57 21 45 22Q26 26 32 46Q23 42 22 25Q10 22 4 -5')
  o(gold,28,10,17,13,.3);o('#833748',29,11,9);o('#492743',29,11,6);o(milk,31,9,3)
  p(ink,'0 -6Q40 -35 74 -28Q58 24 4 9Z')
  p(grad(-26,13,'#feda86','#ffac58','#ef7162'),'3 -5Q42 -34 71 -26Q54 20 4 7Z')
  p('#fae199','6 -5Q45 -30 70 -26Q47 -23 19 3Z')
  p('#ab4453','12 7Q46 3 63 -19Q52 9 12 7')
  p('#914356','4 -4L48 -22M9 -1L38 -4',1)
  o('#7b3147',46,-11,9,7,-.5);o(ink,46,-11,6);star(46,-11,4)
  for(let i=0;i<4;i++)o(milk,20+i*6,6-i*i*.8,1.4)
  pop();pop()
 }
 o('#693047',0,10,9,20);o('#f9b660',0,8,7,20)
 for(let j=0;j<3;j++)p('#914356','-6 '+(8+6*j)+'q6 4 12 0',3)
 for(let i=0;i<12;i++)o(milk,10*cos(i*tau/12),2+6*sin(i*tau/12),4)
 o('#762e41',0,-10,14,12);o('#f8a560',0,-11,13,11)
 for(let j of [-1,1]){
  o(ink,j*7,-12,3,4);o('#fff9ca',j*7+.7,-13,1.25);o('#ed6962',j*9,-6,3,1.6)
 }
 p(ink,'-3 -6q3 3 6 0',1.3);pop()
}
function lamp(x,y,z,q){
 at(x,y,z)
 if(q){at();c.globalAlpha=q;glow(0,-67,216,'#ffad418c');glow(0,10,112,'#ffcd7599');pop()}
 o('#29152999',0,87,61,10)
 box('#8b4642',-6,-97,12,159);box('#ecaa56',-3,-97,4,158)
 o('#a65f40',0,80,40,9);o(gold,0,77,37,7)
 o('#163347',0,73,32,5)
 p(ink,'-11 -16C-9 27 -65 24 -24 72Q0 82 24 72C65 24 9 27 11 -16')
 p(grad(0,74,'#68ae99','#347578','#1c3b55'),'-9 -16C-9 27 -62 24 -22 70Q0 80 22 70C62 24 9 27 9 -16')
 o('#90bb9a',-16,37,6,14,.54)
 p('#e59b53','-26 62Q0 71 26 62M-17 13Q0 18 17 13',3)
 for(let i of [-1,0,1])star(23*i,44,i?5:11)
 o('#bf7855',0,-13,16,6);o(gold,0,-16,15,5)
 p(gold,'58 -54V18',1.5);o('#b45447',58,22,5,9);o(milk,58,16,3)
 o('#b76447',0,-150,7,10);o(gold,-2,-154,3)
 let shade='-51 -143Q0 -157 51 -143L91 -44Q0 -22 -91 -44Z'
 p('#48243d',shade,7);p(grad(-151,-30,'#864655','#c86851','#a74b46'),shade)
 at();c.globalAlpha=q
 p(grad(-150,-30,'#ffad5e','#ffe897','#ffc35c'),shade);glow(0,-76,113,'#ffdf7bbd');pop()
 for(let i=-5;i<5;i++){
  let u=i*10,v=i*18
  p('#701f3c32',u+' '+(-148+i*i*.25)+'l4 0L'+(v+8)+' '+(-35-i*i*.35)+'H'+v+'Z')
  at(v+9,-37-(i+.5)**2*.32)
  o('#87313d',0,1,9,6);o('#ef9254',0,-2,9,6);o(milk,0,4,1.8);pop()
 }
 p('#682a3e','-51 -143Q0 -157 51 -143M-89 -49Q0 -31 89 -49',4)
 p(gold,'-52 -144Q0 -158 52 -144M-88 -52Q0 -34 88 -52',2)
 for(let i=-3;i<=3;i++)star(i*20,-76-i*i*.81,i%2?4:9,'#86323e99')
 pop()
}
function windowLight(){
 at(278,-26)
 box('#15192d',-12,0,176,159,7);box('#8b5552',-5,0,162,152)
 box(grad(0,152,'#111c42','#384987','#ca7767'),0,0,152,146)
 for(let i=0;i<33;i++)o(milk,i*47%151,32+i*19%80,i%4?.77:1.6)
 o(milk,109,68,20);o('#35447c',117,60,19);glow(106,68,44,'#ffdb7d44')
 for(let i=0;i<6;i++){
  at(i*26,110+sin(i*8)*9);box('#20253e',0,0,26,36)
  p('#20253e','-3 0L13 -11L29 0');box('#20253e',3,-13,4,12)
  for(let j of [4,15])box(i%2?gold:'#64506a',j,5,6,9)
  pop()
 }
 box('#4d394e',72,0,8,146);box('#4d394e',0,96,152,6)
 for(let j of [0,1]){
  at(152*j,0,j?-1:1,0,1)
  p('#462d4d','-34 0H41Q34 64 1 106L23 169H-34Z')
  p('#754059','-22 0H23Q18 64 -7 106L8 158H-22Z')
  p('#a16167','12 0Q6 66 -9 105',4);p(gold,'-24 99L2 106',4)
  pop()
 }
 pop()
}
function quilt(made){
 box('#3b263a',165,133,335,151,29);box('#ae5a45',171,128,324,150,28)
 box('#643449',178,137,320,155,22);box('#87404b',186,144,315,122,20)
 for(let x=197;x<500;x+=39){
  p('#632f45',x+' 146l39 49 -39 49 -39 -49Z',2);o('#cf7955',x,195,4)
 }
 at(348,226,1,made?0:-.048)
 let shape='-128 -51Q0 -41 128 -51Q111 0 128 47Q0 65 -128 47Q-110 -2 -128 -51'
 p('#5b3647',shape,16);p('#d69579',shape,8)
 p(grad(-52,56,'#f5d59d','#ffdda7','#ce907d'),shape)
 for(let j of [-1,1]){
  at(0,0,j,0,1);p('#ba7466','123 -46L88 -20L112 -31M119 38L81 31L103 40')
  p('#ffebbf','108 -40Q82 -4 108 40',3);pop()
 }
 pop()
 box('#14253e',153,264,335,100,12);box('#336777',156,266,333,96,9)
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){
  at(172+47*i,310+41*j)
  p('#245066','-23 0L0 -21L23 0L0 21Z',4)
  star(0,0,10,(i+j)%2?'#e89b6b':'#6fad9e')
  o(milk,0,0,2);pop()
 }
 at(147,260,1,made?0:.055)
 box('#663446',0,0,350,36,10);box('#c66050',1,-4,349,33,9);box('#f9b16d',2,18,350,4)
 for(let i=0;i<21;i++)p('#843948',(8+i*17)+' 5l7 6 7 -6',2)
 pop()
}
function slip(s,made){
 at(337,237,made?1.15:1,made?-.022:-.1)
 box('#3b193474',-79,-47,169,112,5);box('#ffc77c',-84,-54,168,109,4)
 box('#ffe2ab',-83,-54,166,104,3)
 p('#ad5b48','-76 -47H76V43H-76Z',1.4)
 if(s)lines(s,0,-1,139,75,17,5,ink,true)
 else{
  o(berry,0,-19,13);o('#ffe2ab',5,-23,11);star(12,-21,6,berry)
  for(let i=0;i<3;i++)box('#aa6352',-50,4+9*i,i===2?61:100,2)
 }
 pop()
}
function night(q,t,made=false,s=''){
 box(grad(0,360,'#24213d','#59334d','#341f36'),0,0,480,360)
 for(let i=0;i<17;i++){
  box('#974c611f',i*30,0,12,260)
  for(let j=0;j<6;j++)star(6+30*i,18+42*j,5,'#fa9a6829')
 }
 windowLight();quilt(made)
 box('#643047',0,291,190,75);box('#a45143',0,297,182,67,9)
 box('#51253a',9,317,158,39,5);box('#873a42',12,320,152,33,4)
 o(ink,92,338,11,9);o(gold,92,336,9,8)
 box('#5f283a',-9,279,208,29,6);box('#dc8051',-9,275,208,24,7);box('#ffc16f',-9,296,206,3)
 for(let j=0;j<2;j++){
  at(22+9*j,269-13*j)
  box(j?berry:'#266574',0,0,113,14,3);box('#efbc85',8,3,104,8)
  box('#a6715f',13,7,91,1);pop()
 }
 lamp(99,172,.98,q)
 o('#873448',161,287,23,4);p('#ffc791','173 259Q197 255 177 276',5)
 box('#f1bf84',144,256,34,31,7);o('#ffe4a9',161,256,17,4);o('#713442',161,257,15,3)
 star(161,271,7,berry)
 at();c.globalAlpha=.49*(1-q);box('#11112f',0,0,480,360);pop()
 if(q){at();c.globalAlpha=q;glow(99,117,271,'#ffac3c38');pop()}
 slip(s,made)
 let u=E(t/5.6),a=u*tau+.33
 let x=103+69*cos(a),y=101+65*sin(a)
 if(q){
  at();c.globalAlpha=q;glow(x,y,53,'#ffc36566');c.globalAlpha=1
  moth(x,y,.51+.12*sin(u*PI),.17+.39*sin(u*tau),u<1?(.5+.5*sin(10*t))*(1-E((u-.86)/.14)):0)
  pop()
 }else moth(168,122,.51,.17,.5)
}

// One close sound, with early reflections and a much quieter return from the hall.
const rate=48000,duration=5,cache=new Map()
function noise(k){
 if(cache.has(k))return cache.get(k)
 let out=new Float32Array(rate*duration),r=random(937+k),white=()=>r()*2-1
 function layer(at,len,vol,rise,fall,fn){
  let low=0,mid=0,ph=0
  for(let j=0,h=round(at*rate);j<len*rate&&h+j<out.length;j++){
   let t=j/rate,w=white()
   low+=.028*(w-low);mid+=.18*(w-mid)
   let osc=f=>(ph+=f*tau/rate)
   out[h+j]+=vol*E(t/rise)*E((len-t)/fall)*fn(t,osc,low,mid,w)
  }
 }
 function ring(at,f,v,d,hit=.012){
  layer(at,d,v,hit,d*.42,t=>sin(t*f*tau)*exp(-5*t/d))
 }
 if(k===0){
  layer(0,4,.45,.38,2,(t,o,l,m)=>l*1.4+m*.13+sin(o(96+sin(7*t)))*.18)
  for(let [a,v] of [[.51,.74],[.72,.4],[1.26,.58],[2.16,.4],[3.48,.26]]){
   ring(a,167,v,.58);ring(a,342,v*.44,.29);ring(a,520,v*.23,.19);ring(a,709,v*.1,.43)
   layer(a,.1,.15,.012,.09,(t,o,l,m)=>m)
  }
 }else if(k===1){
  layer(0,3.53,.42,.65,.59,(t,o,l)=>{
   let a=o(59.8+.22*sin(t*4)-17*E((t-3)/.48))
   return (.5*sin(a)+.86*sin(2*a)+.34*sin(3.02*a)+.2*sin(4*a))*(.74+.14*cos(17*t))+l*1.3
  })
  ring(3.07,257,.25,.21);ring(3.11,416,.1,.18)
  layer(2.97,1.72,.65,.38,1.31,(t,o,l,m)=>l*1.6+.08*m+.11*sin(o(243-68*t)))
 }else if(k===2){
  layer(.08,4.8,1,.94,1.76,(t,o,l,m)=>l*1.61+m*.25+.18*sin(o(103+.44*cos(t*8))))
  for(let a of [.3,.92,1.38,1.72,2.08,2.39,2.73,3.24,4.04]){
   let f=595+29*r()
   ring(a,f,.19,.54);ring(a,f*1.93,.12,.34);ring(a,f*.51,.28,.31)
  }
 }else if(k===3){
  for(let [a,len,f,v] of [[.18,.83,384,.82],[1.39,.21,412,.6],[1.74,1.13,370,.78],[3.49,.93,322,.23]]){
   layer(a,len,v,.11,len*.56,(t,o,l)=>{
    let z=o(f+29*sin(PI*t/len)-24*t/len+3*sin(34*t))
    return (.84*sin(z)+.14*sin(2*z)+.16*l)*(1+.048*sin(t*40))
   })
  }
 }else if(k===4){
  for(let [a,len,f,v] of [[.53,.42,159,.64],[1.14,.55,136,.82],[3.3,.34,150,.28]]){
   layer(a,len,v,.066,len*.82,(t,o,l,m)=>{
    let u=t/len,z=o(f+86*sin(PI*min(1,u*2))-54*u+42*l)
    return (.45*sin(z)+.72*sin(2*z)+.42*sin(3*z)+.19*sin(5*z)+l+m*.23)*(.86+.14*sin(t*147))
   })
   ring(a+.16,123,.3,.48,.04)
  }
  ring(2.48,112,.26,.64,.04);ring(2.59,202,.14,.47)
 }else if(k===5){
  for(let [a,len,f] of [[.23,1.5,380],[2.02,1.03,326]]){
   layer(a,len,.4,.27,.32,(t,o,l)=>{
    let u=t/len,z=o(f+114*sin(PI*u)+13*sin(t*26)+l*48)
    return (sin(z)+.36*sin(2.02*z)+.21*sin(3*z)+.6*l)*(.55+.27*sin(37*t)+.12*sin(t*122))
   })
  }
  for(let a of [3.08,3.25]){
   ring(a,132,.74,.65);ring(a,275,.31,.37);ring(a,846,.21,.57);ring(a+.04,625,.15,.49)
  }
 }else if(k===6){
  layer(0,4.99,1,1.74,2.74,(t,o,l,m)=>2*l+.16*m+.27*sin(o(92-3*t)))
  for(let f of [311,392,466])layer(.24,3.84,.13,.82,2.35,(t,o)=>sin(o(f*(1-.06*E((t-1)/1.84)))))
  for(let i=0;i<10;i++)for(let d of [0,.103]){
   let a=.24+i*.42+d
   ring(a,167,.37*sin(a*.65),.27);ring(a,327,.2*sin(a*.65),.2)
  }
 }else{
  layer(0,5,.69,.56,1.16,(t,o,l,m,w)=>(l+m*.6+w*.07)*(.81+.15*sin(3*t)))
  for(let i=0;i<160;i++){
   let a=.16+4.53*r(),v=(.04+.42*r()**5)*E(a/.5)*E((4.8-a)/.86),f=520+920*r()
   ring(a,f,v,.15,.004);ring(a,381,v,.2,.006)
   layer(a,.067,v,.005,.06,(t,o,l,m)=>m)
  }
 }
 let peak=.001,prev=0
 for(let i=0;i<out.length;i++){
  let y=out[i]+.19*(out[i-1629]||0)+.12*(out[i-2747]||0)+.08*(out[i-5487]||0)
  prev+=.37*(y-prev);out[i]=prev*E(i/5200)*E((out.length-i)/12000)
  peak=max(peak,abs(out[i]))
 }
 for(let i=0;i<out.length;i++)out[i]*=.145/peak
 cache.set(k,out);return out
}
let ac,muted=false,asked=false,away=false,job,voice,watch,token=0
function hush(){
 token++;clearTimeout(watch)
 if(voice)try{speechSynthesis.cancel()}catch{}
 voice=null;R.textContent=L('read aloud')
 G.close(ac);ac=null;G.loud(false)
 for(let b of $('#sounds').children)b.setAttribute('aria-pressed','false')
}
function soundLabel(retry=false){
 M.textContent=L(retry?'try the sound again':muted?'sound off':'sound on')
 M.setAttribute('aria-pressed',String(!muted&&!retry))
}
let lastNoise=-1
function hear(k,b){
 lastNoise=k
 let playing=b.getAttribute('aria-pressed')==='true'
 hush();set('#heard',reasons[k])
 $('#heard').scrollIntoView({block:'nearest'})
 if(playing||muted||away||job)return
 let id=token
 function fail(){
  if(token!==id)return
  hush();muted=true;asked=false;soundLabel(true)
  M.scrollIntoView({block:'nearest'})
 }
 try{
  if(asked)G.loud(true)
  let a=ac=new (window.AudioContext||window.webkitAudioContext)(),src=a.createBufferSource()
  a.resume().then(()=>{if(token===id)soundLabel()},fail)
  src.buffer=a.createBuffer(1,duration*rate,rate)
  src.buffer.getChannelData(0).set(noise(k));src.connect(a.destination)
  b.setAttribute('aria-pressed','true')
  src.onended=()=>{if(id===token)hush()};src.start()
  watch=setTimeout(()=>{if(a.state!=='running')fail()},1000)
 }catch{fail()}
}
M.onclick=()=>{
 muted=M.getAttribute('aria-pressed')==='true';asked=!muted;hush();soundLabel()
 if(asked){
  let buttons=$('#sounds').children
  buttons[max(0,data[7].indexOf(lastNoise))]?.click()
 }
}

// Draw the same five letterforms on paper and on the phone. Keep the credential itself intact.
const glyph={
 O:'M10 4C-1 4 -1 25 10 25C21 25 21 4 10 4Z',
 0:'M10 4C1 4 1 25 10 25C19 25 19 4 10 4ZM4 24L16 5',
 I:'M4 5H16M10 5V24M4 24H16',
 l:'M5 3H9V20Q9 26 16 24',
 1:'M4 10L11 5V24M4 24H17',
 ' ':'M4 20V24H16V20'
}
const punctuation=Array.from(' -_.,:;/\\!?@#$%^&*()+="\'[]{}<>|~'+String.fromCharCode(96)),
 marks=list('space',punctuation.length),digits=list('zero',10)
function spelling(s){
 return G.letters(s).map(x=>{
  let j=punctuation.indexOf(x)
  if(j>=0)return marks[j]
  if(/^\d$/.test(x))return digits[+x]
  if(x!==x.toLowerCase())return L('capital {x}',{x:x.toLowerCase()})
  if(x!==x.toUpperCase())return L('lowercase {x}',{x})
  return x
 }).join(', ')
}
function large(node,s){
 node.replaceChildren()
 let run=''
 function flush(){if(run){node.append(run);run=''}}
 for(let x of G.letters(s)){
  if(!Object.prototype.hasOwnProperty.call(glyph,x)){run+=x;continue}
  flush()
  let svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),
   path=document.createElementNS(svg.namespaceURI,'path')
  svg.setAttribute('viewBox','0 0 20 30');svg.setAttribute('aria-hidden','true')
  path.setAttribute('d',glyph[x]);svg.append(path)
  let ch=el('span');ch.append(x,svg);node.append(ch)
 }
 flush();node.dir=G.way(s);node.setAttribute('role','img');node.setAttribute('aria-label',spelling(s))
}
function spell(){
 let stop=!!voice;hush();if(stop)return
 let id=token
 function fail(){
  if(id!==token)return
  hush();set('#copied',L('i can’t read it aloud here. here it is letter by letter.'))
  $('#secured details').open=true
  $('#secured summary').scrollIntoView({block:'start'})
 }
 try{
  let lang=es?'es':'en',a=speechSynthesis.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().split(/[-_]/)[0]===lang)
  let v=a.find(v=>v.lang===(es?'es-MX':'en-US'))||a[0]
  if(!v)return fail()
  let u=voice=new SpeechSynthesisUtterance(spelling(data[2]))
  u.voice=v;u.lang=v.lang;u.rate=.82;u.volume=.38
  u.onstart=()=>{if(id===token)clearTimeout(watch)}
  u.onerror=fail;u.onend=()=>{if(id===token)hush()}
  R.textContent=L('stop reading');set('#copied','')
  watch=setTimeout(fail,3200);speechSynthesis.speak(u)
 }catch{fail()}
}
R.onclick=spell
try{window.speechSynthesis?.getVoices()}catch{}
function credential(s,x,y,w,h){
 let a=G.letters(s),latin=/^[\x20-\x7e]+$/.test(s),best=0,rows,step
 for(let n=1;n<=min(8,a.length);n++){
  let cols=Math.ceil(a.length/n),z=min(h/n,w/cols/(latin?.78:1.05),115)
  if(z>best){best=z;step=cols;rows=n}
 }
 function mark(ch,u,v){
  at(u-best/3,v-best/2,best/30);c.strokeStyle=ink;c.lineWidth=2.8;c.stroke(new Path2D(glyph[ch]));pop()
 }
 for(let j=0;j<rows;j++){
  let row=a.slice(j*step,(j+1)*step),v=y+best*(j+.5)
  if(!latin){
   // Preserve the shaping of entire words. Draw lookalikes in their own cells.
   let chunks=[],run=''
   for(let ch of row){
    if(!glyph[ch]){run+=ch;continue}
    if(run)chunks.push(run)
    chunks.push(ch);run=''
   }
   if(run)chunks.push(run)
   if(G.way(row.join(''))==='rtl'){txt(row.join(''),x,v,best*.75,w,ink);continue}
   c.font='500 '+best*.75+'px Jost,system-ui,sans-serif'
   let widths=chunks.map(part=>min(G.letters(part).length*best*1.05,
    Object.prototype.hasOwnProperty.call(glyph,part)?best*.78:c.measureText(part).width+best*.09))
   let left=x-widths.reduce((sum,n)=>sum+n,0)/2
   chunks.forEach((part,i)=>{
    let cx=left+widths[i]/2
    if(Object.prototype.hasOwnProperty.call(glyph,part))mark(part,cx,v)
    else txt(part,cx,v,best*.75,widths[i],ink)
    left+=widths[i]
   })
   continue
  }
  row.forEach((ch,i)=>{
   let u=x+best*.78*(i-(row.length-1)/2)
   if(glyph[ch])mark(ch,u,v)
   else txt(ch,u,v,best*.86,best*.74,ink)
  })
 }
}
function fridge(ctx,v){
 start(ctx);box('#fff5db',0,0,2400,1680)
 box(ink,0,0,2400,174);moth(180,81,1.54,-.1,0)
 txt(L('the guest room'),1200,84,114,1440,milk,true);star(2200,82,47);star(2270,49,19)
 let [,a,b,,f,u,n,r]=v
 if(a){
  txt(L(v[3]?'hidden network':'wi-fi network'),570,244,46,970,berry);credential(a,570,295,968,152)
  txt(L(b?'password':'open network'),570,492,46,970,berry)
  if(b)credential(b,570,545,971,222)
  qr(ctx,v,150,797,840)
  box('#d29572',1118,252,4,1312)
 }
 let x=a?1744:1200,w=a?1100:2020,notes=f.slice()
 if(u)notes.push(L('help yourself to')+' · '+u)
 if(n)notes.push(L('next door, ask for')+' · '+n)
 if(!notes.length)notes=r.map(k=>reasons[k])
 if(!notes.length)notes.push(L('good night.'))
 let step=min(320,1410/notes.length),y=922-(notes.length-1)*step/2
 notes.forEach((s,j)=>{
  star(x-w/2+4,y,25,berry)
  lines(s,x+26,y,w-66,step*.86,56,4,ink)
  if(j+1<notes.length)box('#cea58b',x-w/2,y+step/2,w,2)
  y+=step
 })
 pop()
}
const seconds=15
function film(ctx,t,v=sample){
 let {width:w,height:h}=ctx.canvas
 start(ctx);box(ink,0,0,w,h)
 if(w>h){
  c.scale(w/600,w/600)
  box(grad(0,315,'#171730','#553048'),0,0,600,315)
  for(let i=0;i<39;i++)star(i*139%600,i*43%315,i%4?2:6,'#ffc57166')
  lamp(145,326,1.88,1)
  at(439,193,1,-.065)
  box('#63263b',-154,-72,316,162,9);box('#ffdda2',-157,-78,314,154,8)
  p(berry,'-147 -68H147V66H-147Z',2)
  lines(L('still up?'),0,3,259,105,68,2,ink,true);pop()
  moth(305,100,1.64,.27,.12)
 }else{
  let z=min(w/400,h/500)
  c.translate((w-400*z)/2,(h-500*z)/2);c.scale(z,z)
  c.beginPath();c.rect(0,0,400,500);c.clip()
  let q=E((t-.58)/1.18),scale=1.33-.49*E((t-1.7)/4)
  at(-49*(scale-.84),8,scale);night(q,max(0,t-1.32));pop()
  let fact=v[4][0]||L('the moth in the lampshade has stayed up with every guest.')
  let sound=v[7][0],reveal=t>=9.7&&sound!=null
  let s=t<2.6?L('the guest room'):reveal?t<11.45?L('what was that?'):reasons[sound]:fact
  let alpha=1
  for(let k of (sound==null?[2.6]:[2.6,9.7,11.45]))alpha=min(alpha,E(abs(t-k)/.36))
  box(ink,0,310,400,190);star(200,331,9,gold)
  c.globalAlpha=alpha
  lines(s,200,412,357,130,t<2.6?41:28,5,milk,true)
 }
 pop()
}
function soundtrack(v){
 let b=new AudioBuffer({length:rate*seconds,sampleRate:rate,numberOfChannels:1})
 let a=b.getChannelData(0)
 if(v[7].length)a.set(noise(v[7][0]),round(9.51*rate))
 for(let i=0;i<rate*.14;i++){
  let t=i/rate
  a[round(rate*.64)+i]+=.035*E(t/.005)*exp(-65*t)*sin(2*PI*431*t)
 }
 return louder(b,3.4)
}
const louder=(b,k)=>{for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}

let data,lit=false,t=0,last,raf,current,mode,preview=false,picks=[],file,image
function btn(node,s,f){
 let b=el('button');b.textContent=s;b.onclick=f;node.append(b);return b
}
function paint(){
 if(job||away||!data)return
 start(C.getContext('2d'));c.scale(C.width/480,C.height/360)
 night(lit?E(t/.88):0,max(0,t-.6),!!data[0],data[0]?data[1]:'');pop()
}
function tick(){
 cancelAnimationFrame(raf)
 if(away||job||D.open)return
 let n=now()
 if(calm.matches)t=7
 else t+=min(.08,n-last)
 last=n;paint()
 if(lit&&t<6.25)raf=requestAnimationFrame(tick)
}
function wake(){last=now();tick()}
function lighting(){
 $('#lamp').setAttribute('aria-pressed',String(lit));set('#light',L(lit?'lamp off':'lamp on'))
 C.setAttribute('aria-label',L(data[0]?'the bed is made. a note rests on the pillow.':'a bedside lamp and a card on the pillow.')+
  (lit?' '+L(calm.matches||t>=6.25?'a moth rests on the lampshade.':'a moth circles the lamp once and settles on the shade.'):''))
}
$('#lamp').onclick=$('#light').onclick=()=>{
 lit=!lit;t=0;lighting()
 set('#line',L(lit?'“oh, good. i was reading over your shoulder.”':'“i’ll be right here.”'));wake()
}
function bigger(){
 hush();G.bigger(data[1]);$('#bigger').setAttribute('aria-label',L('in large letters'))
 set('#bigger button',L('close'))
}
$('#note').onclick=bigger
$('#pillow').onclick=()=>data[0]?bigger():desk('house')
$('#card').onclick=()=>desk('house')
$('#wifi').onclick=()=>desk('net')
$('#scan').onclick=()=>desk('code')
$('#again').onclick=()=>desk('net')
$('#make').onclick=()=>desk('host')
$('#write').onclick=()=>desk('book')
let fromCard=false
$('#back').onclick=()=>{
 if(mode==='code')return desk('net')
 if(mode==='net'&&fromCard)return desk('house')
 job?.abort();D.close()
}
G.fit(D);D.oncancel=()=>job?.abort()
function page(v,trying=false){
 hush();data=v;preview=trying;lit=!!v[0];t=7
 $('#sample').hidden=v!==sample
 set('h1',L(lit?'the guest book':'the guest room'))
 set('#line',L(lit?'“i kept your place.”':'the moth in the lampshade has stayed up with every guest.'))
 set('#make',L(preview?'edit the card':'make a card'))
 $('#guest').hidden=M.hidden=lit;$('#note').hidden=!lit
 set('#note',lit?v[1]:'')
 $('#pillow').setAttribute('aria-label',L(lit?'in large letters':'read the card'))
 let soundsBox=$('#sounds')
 soundsBox.replaceChildren();set('#heard','');soundLabel()
 if(!lit){
  $('#wifi').hidden=!v[1]
  $('#listen').hidden=M.hidden=!v[7].length
  for(let k of v[7]){
   let b=btn(soundsBox,sounds[k],()=>hear(k,b));b.setAttribute('aria-pressed','false')
  }
 }
 lighting();wake()
}
function content(parent,tag,s){
 let e=el(tag);e.dir='auto';e.textContent=s;parent.append(e);return e
}
function desk(m){
 if(job)return
 if(m==='net'&&(!D.open||mode!=='code'))fromCard=D.open&&mode==='house'
 copyTurn++;$('#manual').value=''
 hush();clear();mode=m
 D.classList.toggle('scanning',m==='code')
 for(let e of ['book','host','net','code','house'])$('#'+e).hidden=e!==m
 $('#share').hidden=m!=='book'&&m!=='host'
 F.hidden=B.hidden=m!=='host'
 set('#title',L({book:'the guest book',host:preview?'edit the card':'make a card',net:'wi-fi',code:'wi-fi QR code',house:'the guest room'}[m]))
 if(m==='house'){
  let d=$('#house');d.replaceChildren()
  if(data[1])btn(d,L('wi-fi'),()=>desk('net')).className='gold'
  if(data[4].length){
   let list=el('ol');d.append(list)
   for(let s of data[4])content(list,'li',s)
  }
  for(let [i,label] of [[5,'help yourself to'],[6,'next door, ask for']])if(data[i]){
   content(d,'h3',L(label));content(d,'p',data[i])
  }
  if(!data[4].length&&!data[5]&&!data[6])for(let k of data[7])content(d,'p',reasons[k])
  if(!d.querySelector('p,ol'))content(d,'p',L('good night.'))
 }else if(m==='net'){
  large($('#network'),data[1]);$('#secured').hidden=!data[2]
  let steps=data[3]?L('in wi-fi settings, add a hidden network. paste the name exactly.')+' '+L(data[2]?'come back here to copy the password.':'no password needed.'):
   data[2]?L('copy the password. open wi-fi settings, choose this network and paste it.'):
   L('choose this network in wi-fi settings. no password needed.')
  set('#join',data===sample?L('an example. the wi-fi is make-believe.'):steps)
  $('#spaces').hidden=!data[1].includes(' ')&&!data[2].includes(' ')
  large($('#secret'),data[2]);set('#spell',spelling(data[2]));set('#copied','')
  $('#manual').hidden=true;$('#secured details').open=false
 }else if(m==='code'){
  let a=$('#qr');a.height=a.width=1000;qr(a.getContext('2d'),data,0,0,a.width)
 }
 if(!D.open)D.showModal()
 else $('#back').focus({preventScroll:true})
 D.scrollTop=0
}
let copyTurn=0
async function copyPart(i){
 let s=data[i],id=++copyTurn,x=$('#manual')
 let here=()=>copyTurn===id&&D.open&&mode==='net'&&!away
 x.hidden=true;x.value='';set('#copied','')
 try{
  await navigator.clipboard.writeText(s)
  if(!here())return
  set('#copied',L(i===1?'network name copied.':'password copied.'))
 }catch{
  if(!here())return
  x.setAttribute('aria-label',L(i===1?'wi-fi network':'password'))
  x.hidden=false;x.value=s;x.focus();x.select();x.setSelectionRange(0,s.length)
  set('#copied',L('press and hold to copy.'))
 }
 $('#copied').scrollIntoView({block:'nearest'})
}
$('#copy').onclick=()=>copyPart(2)
$('#copyName').onclick=()=>copyPart(1)
D.onclose=()=>{
 if(D.open)return
 job?.abort();hush();clear();wake()
 $('#manual').value='';$('#qr').width=1
}
function clear(){
 if($('#error').parentNode!==$('#share'))$('#share').prepend($('#error'))
 file=image=null;I.replaceChildren();X.hidden=true;X.value=''
 F.textContent=L('as a video');B.textContent=L('fridge copy');set('#error','')
 let e=D.querySelector('[aria-invalid]')
 if(e){e.removeAttribute('aria-invalid');e.removeAttribute('aria-describedby')}
}
D.oninput=clear
if(es){
 for(let e of document.querySelectorAll('a,h1,h2,h3,legend,label,button,p,summary'))
  for(let t of e.childNodes)if(t.nodeType===3)t.data=L(t.data)
 for(let e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',L(e.getAttribute('aria-label')))
 new MutationObserver(()=>{
  for(let e of [I,...I.querySelectorAll('button')])for(let t of e.childNodes)
   if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
  if(!X.hidden)X.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(I,{childList:true,subtree:true})
}
const add=$('#add'),facts=$('#facts'),pick=$('#pick')
for(let s of [L('add a house note'),L('+ something of my own'),...hints])add.add(new Option(s))
function number(){
 add.hidden=facts.children.length>=6
 Array.from(facts.children).forEach((d,i)=>{
  let label=L('thing {n}',{n:i+1})
  d.firstChild.setAttribute('aria-label',label)
  d.lastChild.setAttribute('aria-label',L('remove')+' · '+label)
 })
}
function addFact(s){
 if(facts.children.length>=6)return
 let d=el('div'),x=el('textarea')
 x.rows=3;x.value=s;x.dir='auto';d.append(x);facts.append(d)
 btn(d,L('remove'),()=>{clear();d.remove();number();add.focus()})
 number()
 if(!s)x.focus()
 else if(!add.hidden)add.scrollIntoView({block:'nearest'})
 else x.focus()
}
add.onchange=()=>{
 clear();let j=add.selectedIndex;add.selectedIndex=0
 if(j)addFact(j===1?'':hints[j-2])
}
function checkNoises(){
 Array.from(pick.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(picks.includes(j))))
 set('#count',L('{n} of 3',{n:picks.length}))
}
sounds.forEach((s,i)=>btn(pick,s,()=>{
 clear()
 if(picks.includes(i))picks=picks.filter(j=>i!==j)
 else if(picks.length===3)return set('#count',L('three already. tap one to take it out.'))
 else picks.push(i)
 checkNoises()
}))
function openChanged(){
 P.disabled=O.checked;P.closest('label').hidden=O.checked
}
O.onchange=()=>{openChanged();clear()}
function warn(e,s){
 let p=$('#error')
 e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby','error')
 p.textContent=s
 let target=e.closest('label')||e.parentNode
 target.after(p);e.focus()
 requestAnimationFrame(()=>{
  if(!D.open||!p.textContent)return
  if(p.getBoundingClientRect().bottom-e.getBoundingClientRect().top<=D.clientHeight-12)
   p.scrollIntoView({block:'nearest'})
  else e.scrollIntoView({block:'nearest'})
 })
}
function draft(){
 clear()
 let v
 if(mode==='book'){
  let s=clean($('#message').value)
  if(!s||!text(s,60))return warn($('#message'),L('a line for the guest book, up to 60 letters.'))
  v=[1,s]
 }else{
  let a=A.value,p=O.checked?'':P.value,f=[]
  if(!a&&(p||O.checked||H.checked))return warn(A,L('enter the network name first.'))
  if(!plain(a)||bytes(a).length>32)return warn(A,L('check the network name. the limit is 32 bytes. emoji can take several.'))
  if(a&&!O.checked&&!p)return warn(P,L('add the password or choose “no password.”'))
  if(!plain(p)||[...p].length>64)return warn(P,L('up to 64 characters for the password.'))
  for(let e of [...facts.querySelectorAll('textarea'),$('#help'),$('#next')]){
   let s=clean(e.value),n=e.id==='help'?80:e.id==='next'?40:100
   if(!text(s,n))return warn(e,L('up to {n} letters here, please.',{n}))
   if(s&&!e.id)f.push(s)
  }
  v=[0,a,p,H.checked,f,clean($('#help').value),clean($('#next').value),picks.slice()]
  if(!a&&!f.length&&!v[5]&&!v[6]&&!picks.length)return warn(A,L('put one thing on the card first.'))
 }
 if(valid(v))return v
 I.textContent=L('a little shorter for the link, please.')
}
$('#try').onclick=()=>{
 let v=draft();if(!v)return
 D.close();set('#bad','');page(v,true);window.scrollTo(0,0);$('h1').focus({preventScroll:true})
}
$('#send').onclick=()=>{
 let v=draft();if(v)G.send(location.origin+'/es/guestroom/you/#'+G.write(v),{info:I,box:X})
}
function load(){
 current=location.href;job?.abort();hush();clear()
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 for(let x of D.querySelectorAll('input,textarea'))if(x.type==='checkbox')x.checked=false;else x.value=''
 openChanged();facts.replaceChildren();number();picks=[];checkNoises()
 $('#house').replaceChildren();$('#network').replaceChildren();$('#secret').replaceChildren()
 for(let id of ['#network','#secret'])$(id).removeAttribute('aria-label')
 set('#spell','');set('#bad','')
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let v=G.read();if(!valid(v))throw 0
  return page(v)
 }catch{set('#bad',L("part of this link is missing. here's one anyway."))}
 page(sample)
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(!D.open||mode!=='host'||f!==image&&f!==file)return
 let a=el('a')
 a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove()
 if(f===image){
  let img=el('img')
  img.src=a.href;img.alt=L('fridge copy');img.style.width='100%'
  I.replaceChildren(L('you can also press and hold the picture to save it.'),img)
 }else I.textContent=L('nothing saved? open this page in your browser.')
 I.scrollIntoView({block:'nearest'})
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function build(video){
 if(job)return job.abort()
 let saved=video?file:image
 if(saved)return share(saved)
 let v=draft();if(!v)return
 if(video&&(movie===undefined||!fontsReady)){I.textContent=L('one moment, then try again.');return}
 hush();cancelAnimationFrame(raf)
 let controller=job=new AbortController(),signal=job.signal,b=video?F:B,
 controls=Array.from(D.querySelectorAll('input,button,textarea,select')).filter(e=>!e.disabled&&e!==b&&e!==$('#back')),
 onProgress=x=>{if(!signal.aborted)b.textContent=L('cancel · {n}%',{n:round(x*100)})}
 let stopped=new Promise(resolve=>signal.addEventListener('abort',()=>resolve(null),{once:true}))
 controls.forEach(e=>e.disabled=true);onProgress(0)
 try{
  await Promise.race([fonts,stopped])
  if(signal.aborted)return
  if(video){
   if(!movie)throw 0
   let {lib,audio,silent}=movie,sound=null
   if(audio)try{sound=soundtrack(v)}catch{}
   if(!sound&&!silent)throw 0
   let out=await lib.film({...opt,seconds,sound,signal,onProgress,bitrate:4100000,draw:(ctx,t)=>film(ctx,t,v)})
   if(!signal.aborted){
    file=new File([out.blob],L('guest-room.mp4'),{type:'video/mp4'})
    if(!sound)I.textContent=L('silent video')
   }
  }else{
   let a=el('canvas');a.width=2400;a.height=1680;fridge(a.getContext('2d'),v)
   let blob=await Promise.race([new Promise(resolve=>a.toBlob(resolve,'image/png')),stopped])
   if(!blob)throw 0
   if(!signal.aborted)image=new File([blob],L('guest-room.png'),{type:'image/png'})
  }
 }catch{if(!signal.aborted)I.textContent=L(video?'no video this time. try the link.':'no picture this time. try the link.')}
 finally{
  controls.forEach(e=>e.disabled=false);job=null;P.disabled=O.checked
  F.textContent=L(file?'send or save':'as a video');B.textContent=L(image?'save picture':'fridge copy');wake()
 }
}
F.onclick=()=>build(true);B.onclick=()=>build(false)
function navigate(){if(current!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{away=true;hush();job?.abort();cancelAnimationFrame(raf)},()=>{away=false;navigate();wake()})
calm.onchange=()=>{lighting();wake()}
let fontsReady=false
load();fonts.then(()=>{fontsReady=true;paint()})
window.GUESTROOM={seconds,draw:(ctx,t)=>film(ctx,min(seconds,max(0,t)))}
})()
