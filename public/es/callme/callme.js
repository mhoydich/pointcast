/* For two people who live in different hours. One paints when they’re awake and free on a strip of their own sky, the other lays theirs underneath, and where both lamps are lit it’s a good time to call. It uses the clock already on each phone, says every time in both places, and gets the week the clocks change right. It never asks for a phone number or a place, and never says anybody is busy or avoiding anybody. The hours are in the link and nowhere else: pointcast.xyz/callme/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),set=(s,x)=>$(s).textContent=x,
 es=/^es\b/i.test(document.documentElement.lang),lang=es?'es-MX':'en-US',
 calm=matchMedia('(prefers-reduced-motion: reduce)'),C=$('#sill'),F=$('#film'),info=$('#status'),link=$('#link'),
 {min,max,floor,ceil,round,cos,sin,PI,abs}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),
 iso=x=>'\u2068'+x+'\u2069',pad=n=>String(n).padStart(2,'0')
const copy=`
pointcast|pointcast
ring once|que suene
try sound|reintenta
start over|reiniciar
your phone now · {time} · {zone}|tu teléfono ahora · {time} · {zone}
looks wrong? check your phone’s time zone.|¿no coincide? revisa la zona horaria de tu teléfono.
midnight|medianoche
noon|mediodía
first|primera vez
second|segunda vez
the clock goes from {a} to {b}.|cambio de hora · {a} → {b}
choose a time|elige una hora
these are the closest starts, both on your clock.|estas son las dos opciones más cercanas, en tu horario.
i can do your time|me va bien tu hora
does mine work?|¿y a mi hora?
try next week?|¿otra semana?
the light’s off|la luz está apagada
our clocks disagree. check the date and time.|los relojes no coinciden. revisa la fecha y la hora.
we still have time.|todavía hay tiempo.
both birds are awake.|el gallo y la lechuza están despiertos.
anyone with the link can read the names, hours and time differences. no location or phone number.|quien tenga el enlace puede ver los nombres, los horarios y las diferencias de hora. no se comparte tu ubicación ni tu número.
the next seven days|siete días
shortcuts mark every day.|los botones de arriba marcan todos los días.
edit hours|editar horario
a rooster and an owl share a red telephone on a windowsill|un gallo y una lechuza comparten un teléfono rojo en la ventana
he’s up at five. she’s up till four. they’ve both been known to make an exception.|él se levanta a las cinco. ella se acuesta a las cuatro. a veces hacen una excepción.
a good time to call|buena hora para hablar
this week|la semana
now’s good|ahora sí
light it again|prender la luz
your clock changed. check the hours before sending.|cambió la hora de tu teléfono. revisa el horario antes de enviarlo.
your name · optional|tu nombre · opcional
how long?|¿cuánto rato?
keep the light on|deja la luz encendida
tap half an hour or slide across a sky. tap again to erase. use the date for five-minute steps.|toca para marcar media hora o desliza el dedo por el cielo. vuelve a tocar para borrar. toca la fecha para ajustar de cinco en cinco minutos.
clear my hours|borrar horas
read the hours|leer horarios
another time|otra hora
i can stretch|me ajusto
that’s our time|a esa hora
can you stretch?|¿te acomodas?
add to calendar|al calendario
save picture|guardar foto
ten quiet minutes|diez minutos
send it|enviar
as a video|en video
copy link|copiar
not this week|esta vez no
ask for another light|pedir otra luz
go back|volver
the link carries names, times and changes in your clock’s offset from UTC. no location or phone number.|el enlace lleva los nombres, horarios y cambios de hora respecto a UTC. no incluye tu ubicación ni tu número.
close|listo
ten minutes|diez minutos
half an hour|media hora
until somebody falls asleep|hasta que nos venza el sueño
rooster|gallo
owl|lechuza
up to 14 letters, please.|hasta 14 letras, por favor.
you · {hours}|tú · {hours}
their hours · {hours}|su horario · {hours}
from|desde
until|hasta
add hours|sumar
erase hours|borrar
no hours here.|sin horas.
mornings|mañanas
lunch|comer
after dinner|tras cenar
once the kids are down|con peques en cama
any time, honestly|a la hora que sea
{n} minutes|{n} minutos
their start|su hora
your start|tu hora
both awake.|¡coincidimos!
those hours have passed.|esas horas ya pasaron.
which hours suit you?|¿a qué hora te viene bien?
a little more room for the call?|¿nos das un poquito más de tiempo para hablar?
we’re close. these two starts are nearest, both on your clock.|casi. estas son las dos horas de inicio más cercanas, ambas en tu horario.
leave ten minutes to start. the rest is yours.|aparta diez minutos para empezar. lo demás, a tu gusto.
ready to send.|ya puedes enviarlo.
choose a little more time.|marca un poco más de tiempo.
that moment has passed. take another look.|esa hora ya pasó. elige otra.
from {name}|de {name}
the light’s on until|la luz se queda encendida hasta
the light’s off. another time would be lovely.|ya se apagó la luz. me encantará hablar otro día.
your clock|tu hora
in the small hours|de madrugada
in the morning|por la mañana
about lunch|a la hora de comer
in the afternoon|por la tarde
in the evening|al anochecer
at night|por la noche
that was our time.|esa era nuestra hora.
it’s time.|ya es la hora.
in a minute.|en un minuto.
in {n} minutes.|en {n} minutos.
today, {part}, your time.|hoy {part}, en tu horario.
tomorrow, {part}, your time.|mañana {part}, en tu horario.
in {n} days, {part}, your time.|en {n} días {part}, en tu horario.
your clock · {time}|tu hora · {time}
send it back|responder
another light?|¿otra luz?
top · theirs. bottom · yours. all times on your clock.|arriba, su cielo. abajo, el tuyo. todas las horas en tu horario.
the gold band is your time.|la franja dorada marca tus horas.
i’d still like to hear your voice. shall we try next week?|tengo ganas de oír tu voz. ¿probamos la próxima semana?
could you put the light on again when it suits you?|¿vuelves a encender la luz cuando te venga bien?
could we meet at one of these times?|¿hablamos a una de estas dos horas?
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
take another look at the hours.|revisa las horas.
stop the timer|parar
ten minutes. the owl looks up.|diez minutos. la lechuza levanta la mirada.
no bell. just the owl.|sin timbre. solo la lechuza.
you can also press and hold the picture.|también puedes mantener pulsada la imagen.
try the link instead.|prueba con el enlace.
my clock. the link shows yours.|es mi hora. en el enlace verás la tuya.
one time i can talk|una hora que me viene bien
cancel · {n}%|parar · {n}%
silent video|video sin sonido
tap to record|grabar
send or save|compartir
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
see our time|ver la hora
see the two times|ver las dos horas
go to send|al envío
call.mp4|call.mp4
call.ics|call.ics
call.png|call.png
am|a. m.
pm|p. m.
UTC|UTC
`
const dict=new Map(copy.trimStart().split('\n').filter(Boolean).map(x=>x.split('|'))),
 L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 good=s=>typeof s==='string'&&s.length<=96&&s===clean(s)&&G.letters(s).length<=14&&
 (!s||/[^\p{M}\p{C}\p{Z}\p{Default_Ignorable_Code_Point}]/u.test(s))&&
 !/[\x00-\x1f\x7f-\x9f\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ud800-\udfff]/u.test(s),
 int=(x,l,h)=>Number.isInteger(x)&&x>=l&&x<=h,
 uid=()=>Array.from(crypto.getRandomValues(new Uint32Array(2)),x=>x.toString(16).padStart(8,'0')).join(''),
 url=v=>location.origin+'/es/callme/you/#'+G.write(v)
// All schedules are half-open spans of UTC minutes. Only labels use wall time.
const minute=60000,now=()=>Date.now()/minute,local=t=>-new Date(t*minute).getTimezoneOffset()||0,
 slots=(a,b)=>Array.from({length:(b-a)/5},(_,i)=>a+5*i),
 day=(t,z)=>floor((t+off(z,t))/1440),wall=(t,z)=>t+off(z,t)-1440*day(t,z),
 dateFmt=new Intl.DateTimeFormat(lang,{timeZone:'UTC',weekday:'short',month:'short',day:'numeric'}),
 date=(t,z)=>dateFmt.format(day(t,z)*86400000).toLowerCase(),
 spokenDate=new Intl.DateTimeFormat(lang,{timeZone:'UTC',weekday:'long',month:'long',day:'numeric',year:'numeric'}),
 sayDate=(t,z)=>spokenDate.format(day(t,z)*86400000).toLowerCase(),
 twelve=new Intl.DateTimeFormat(undefined,{hour:'numeric'}).resolvedOptions().hour12
function week(){
 let x=new Date(),y=x.getFullYear(),m=x.getMonth(),n=x.getDate()
 return [new Date(y,m,n).getTime()/minute,new Date(y,m,n+7).getTime()/minute]
}
function offsets(a,b){
 let z=[a,local(a)]
 for(let t=a+1;t<=b;t++){
  let o=local(t)
  if(o!==z[z.length-1])z.push(t,o)
 }
 return z
}
function off(z,t){
 for(let i=z.length-2;i>=2;i-=2)if(t>=z[i])return z[i+1]
 return z[1]
}
function zone(n){return 'UTC'+(n<0?'−':'+')+pad(floor(abs(n)/60))+':'+pad(abs(n)%60)}
function occurrence(t,z){
 for(let i=2;i<z.length;i+=2){
  let back=z[i-1]-z[i+1],u=t-z[i]
  if(back>0&&u>=-back&&u<back)return L(u<0?'first':'second')
 }
 return ''
}
function clock(t,z,detail=false){
 let n=wall(floor(t),z),h=floor(n/60)
 let s=(twelve?(h%12||12):pad(h))+':'+pad(n%60)+(twelve?' '+L(h<12?'am':'pm'):'')
 if(!detail)return s
 if(n===0||n===720)s=L(n?'noon':'midnight')
 let which=occurrence(t,z)
 return which?s+' · '+which:s
}
function spoken(t,z){
 return sayDate(t,z)+' · '+clock(t,z,true)
}
function device(){
 let p=$('#device'),t=floor(now()),z=[t,local(t)]
 let city=(new Intl.DateTimeFormat().resolvedOptions().timeZone||zone(z[1])).replace(/_/g,' ')
 let s=page==='no'||page==='again'?'':L('your phone now · {time} · {zone}',{time:stamp(t,z),zone:city})+'\n'+L('looks wrong? check your phone’s time zone.')
 if(p.textContent!==s)p.textContent=s
}
const stamp=(t,z)=>date(t,z)+' · '+clock(t,z,true),
 duration=d=>L(d===10?'ten minutes':d===30?'half an hour':'until somebody falls asleep'),
 span=d=>(d||10)/5,
 alphabet='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_'
function encode(bits){
 let s=''
 for(let i=0;i<bits.length;i+=6){
  let x=0
  for(let j=0;j<6;j++)if(bits[i+j])x|=1<<j
  s+=alphabet[x]
 }
 return s
}
function decode(s,n){return Array.from({length:n},(_,i)=>!!(alphabet.indexOf(s[floor(i/6)])&(1<<(i%6))))}
function choices(bits,d,first=0){
 let out=[],run=0
 for(let i=max(first,0);i<bits.length;i++){
  run=bits[i]?run+1:0
  if(run>=span(d))out.push(i+1-span(d))
 }
 return out
}
// The closest pair of complete calls, including a short but insufficient overlap.
function nearest(x,y){
 let pair,gap=Infinity
 for(let i=0,j=0;i<x.length&&j<y.length;){
  let k=x[i]-y[j]
  if(abs(k)<gap){pair=[x[i],y[j]];gap=abs(k)}
  if(k<0)i++;else j++
 }
 return pair
}
function groups(a,b,z){
 let out=[]
 for(let [i,t] of slots(a,b).entries()){
  let last=out[out.length-1],k=day(t,z)
  if(!last||last.day!==k)out.push({day:k,i,end:i+1})
  else last.end++
 }
 return out
}
function zoneOK(z,a,b){
 if(!Array.isArray(z)||z.length<2||z.length>20||z.length%2||z[0]!==a)return false
 for(let i=0;i<z.length;i+=2){
  if(!int(z[i],i?z[i-2]+1:a,b)||!int(z[i+1],-720,840)||z[i+1]%5||i&&z[i]%5)return false
 }
 return true
}
function valid(v){
 if(!Array.isArray(v)||v[0]!==1||typeof v[2]!=='string'||!/^[0-9a-f]{16}$/.test(v[2]))return false
 let [,kind,,a,b,d,pp,at]=v
 if(kind==='no'||kind==='again')return v.length===4&&good(a)
 if(kind==='lamp')return v.length===7&&good(a)&&int(b,1577836800000,4102444800000)&&
  int(d,b+1,b+7200000)&&[10,30,60,120].includes((d-b)/minute)&&zoneOK(pp,floor(b/minute),ceil(d/minute))
 if(v.length!==8||!['ask','near','yes'].includes(kind)||!int(a,26297280,68374080)||a%5||
 !int(b,a+8640,a+11520)||b%5||![0,10,30].includes(d)||!Array.isArray(pp)||pp.length!==(kind==='ask'?1:2))return false
 let n=(b-a)/5,sets=[]
 for(let p of pp){
  if(!Array.isArray(p)||p.length!==3||!good(p[0])||!zoneOK(p[1],a,b)||typeof p[2]!=='string'||
   p[2].length!==ceil(n/6)||!/^[\w-]+$/.test(p[2]))return false
  let bits=decode(p[2],n)
  if(encode(bits)!==p[2]||!choices(bits,d).length)return false
  sets.push(bits)
 }
 if(kind==='yes'){
  if(!int(at,a,b-5*span(d))||at%5||!sets.every(s=>choices(s,d).includes((at-a)/5)))return false
 }else if(at!==0)return false
 return G.write(v).length<=4096
}
let a,b,d,me,them,chosen,page,id,when,grid,first,common,closePair,here,drag,job,file,plan,away=false,ac,
 timerEnd=0,alarmKey,raf,playTime=0,playing=false,latest,previousMinute
const moment=i=>a+i*5,firstLive=()=>max(0,ceil((now()-a)/5)),
 person=(name,z,bits)=>({name,z,bits}),pack=p=>[p.name,p.z,encode(p.bits)],
 unpack=p=>person(p[0],p[1],decode(p[2],(b-a)/5)),
 names=()=>[them?.name||L('rooster'),me.name||L('owl')],
 isEditing=()=>page==='ask'||page==='pick',
 isOn=v=>v[1]==='lamp'&&Date.now()>=v[4]&&Date.now()<v[5]

// Two panes of glass, one sill.
let c
const ink='#19243f',deep='#101d38',cream='#fff4cd',gold='#ffbf39',red='#e83929',rust='#a62730',
 aqua='#56c4b2',violet='#61527d',white='#fffdf0',brown='#773848'
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f;if(!r){c.fillRect(x,y,w,h);return}
 r=min(w/2,h/2,r);c.beginPath();c.moveTo(x+r,y)
 for(let p of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...p,r)
 c.fill()
}
function o(f,x,y,w,h=w,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,2*PI);c.fillStyle=f;c.fill()}
function path(f,s,w){
 let p=new Path2D('M'+s)
 if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}
}
function line(f,x,y,u,v,w=2){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=f;c.stroke()}
function grad(h,...colors){
 let g=c.createLinearGradient(0,0,0,h)
 colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
}
function text(s,x,y,n,w,f=cream,serif=false){
 c.font=serif?'italic '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
function paint(ctx,w,h,fn){
 c=ctx;let W=c.canvas.width,H=c.canvas.height,k=min(W/w,H/h)
 at();c.lineCap=c.lineJoin='round';box(ink,0,0,W,H)
 at((W-w*k)/2,(H-h*k)/2,k);c.beginPath();c.rect(0,0,w,h);c.clip()
 fn();pop();pop()
}
function star(x,y,z){at(x,y,z);path(cream,'0 -1Q0 0 .78 0Q0 0 0 1Q0 0 -.78 0Q0 0 0 -1');pop()}
function sky(side,h){
 at(side*250)
 c.beginPath();c.rect(0,0,250,208);c.clip()
 let u=h/24*PI*2,day=E((-cos(u)+.36)/.7),dusk=max(0,1-abs(cos(u))/.55)
 box(grad(202,'#172450','#675d98','#fb8468'),0,0,250,210)
 for(let i=1;i<39;i++){
  let x=i*63%251,y=i*i*23%154
  if(i%6)o(cream,x,y,i%2?.9:1.6)
  else star(x,y,6)
 }
 let x=125+86*sin(u)*(side?1:-1),y=134+84*(side?-1:1)*cos(u)
 at();c.globalAlpha=day;box(grad(207,'#3ea8cc','#a5e5da','#fff6c6'),0,0,250,210);pop()
 at();c.globalAlpha=dusk*.72;box(grad(205,'#b36092','#fe9658','#ffd773'),0,0,250,210);pop()
 for(let i=0;i<3;i++){
  let x=(i*97+37+sin(u)*29)%290-20,y=48+44*i
  o('#fff0cd54',x,y,53,4);o('#fff0cd54',x+37,y+8,31,2)
 }
 at(side?197:49,48+(1-abs(cos(u)))*86)
 o('#ffcf5929',0,0,43);o('#fff2b524',0,0,33)
 if(day>.5){
  for(let i=0;i<12;i++){c.rotate(PI/6);line(cream,0,-26,0,-31,2.2)}
  o('#ffed99',0,0,21);o(gold,0,0,17)
 }else path(cream,'6 -21C-25 -25 -29 23 2 22Q17 21 22 6C0 18 -11 -10 6 -21')
 pop()
 for(let i=0;i<11;i++){
  let x=i*25-8,y=144+11*sin(i*43)+9*cos(i*5)
  box('#303b60',x,y,26,70)
  path('#27334e',x+' '+y+'l12 -13l15 13Z')
  box('#27334e',x+3,y-12,5,16)
  for(let j=0;j<6;j++)box((j+i)%3?'#384d68':day>.5?'#82abae':gold,x+6+j%2*10,y+8+floor(j/2)*14,5,8)
 }
 box('#10163366',0,0,250,8)
 pop()
}
function foot(x){
 for(let i=-1;i<=1;i++){
  line(ink,x+i*4,0,x+i*9,9,7);line(gold,x+i*4,0,x+i*9,9,4)
 }
}
function eye(x,y,n,wake,dx,dy){
 at(x,y,n)
 o('#ffc083',0,4,13,12)
 if(wake>.1){
  at(0,0,1,0,wake)
  o(ink,0,0,12,14);o(white,0,0,10.5,12.5)
  o(deep,dx,dy,7,9);o(white,dx-2,dy-4,2.7);o(white,dx+3,dy+2,1.25);pop()
 }else path(ink,'-11 0Q0 11 11 0',3)
 pop()
}
function rooster(open,t){
 at(125,204)
 o('#38193366',-7,6,76,8)
 at(-43,-37,1,.07*sin(t*3))
 for(let [j,f] of [aqua,'#0e726f','#124666'].entries()){
  at(0,0,1,-.34*j)
  let s='12 9C-22 -41 -43 -24 -60 -56Q-67 -6 -16 17Z'
  path(ink,s,5);path(f,s);path('#95dacf','-53 -38Q-46 -24 -20 -20',2);pop()
 }
 pop()
 foot(-18);foot(21)
 o(ink,-3,-46,61,52);o('#ca4531',-3,-46,58,49)
 path('#ff9351','-47 -60Q2 -117 51 -66Q61 -27 19 -12Q43 -69 -47 -60')
 path(ink,'-35 -62Q-53 -68 -71 -22Q-20 -5 -7 -53Z',5)
 path('#137173','-35 -62Q-53 -68 -71 -22Q-20 -5 -7 -53Z')
 path(aqua,'-60 -27Q-37 -29 -24 -52Q-29 -26 -60 -27')
 at(6,-100+(1-open)*9,1,.08+.19*(1-open)+.022*sin(2*t))
 let comb='-29 -36C-64 -57 -36 -87 -19 -70C-13 -100 17 -93 14 -68C35 -85 52 -51 23 -38Z'
 path(ink,comb,6);path(red,comb);path('#ff8371','-12 -73Q-7 -86 3 -80',4)
 let head='-51 0C-68 -78 46 -88 53 -11Q57 14 69 31L47 26L42 47L26 35L13 54L-2 38L-21 51L-24 31L-53 36L-44 21L-66 21Z'
 path(ink,head,6);path(cream,head)
 path(white,'-44 -9Q-37 -64 23 -51Q-18 -51 -44 -9')
 for(let j of [-1,1]){
  o('#ff9682',j*33,11,11,6);eye(8+j*21,-6,1,open,3,1)
 }
 o(ink,11,29,11,16,.14);o(red,11,29,9,14,.14)
 path(ink,'-4 10L24 9L13 25Z',4);path('#f38b28','-4 10L24 9L13 25Z')
 path(ink,'-6 10Q7 -6 26 10Z',4);path(gold,'-6 10Q7 -6 26 10Z')
 pop();pop()
}
function owl(open,t,up){
 at(377,204)
 o('#38193366',0,6,70,8);foot(-22);foot(23)
 o(ink,0,-52,66,60);o('#81537a',0,-52,63,57);o('#f4a876',0,-43,46,40)
 for(let i=-1;i<2;i++)for(let j=0;j<2;j++)path(brown,(i*17-4)+' '+(-38+j*15)+'q4 7 9 0',2.8)
 for(let j of [-1,1]){
  at(j*52,-48,j,-.08*j,1)
  path(ink,'-7 -27Q29 -35 18 39Q-13 29 -7 -27',5);path(violet,'-7 -27Q29 -35 18 39Q-13 29 -7 -27')
  path('#ad88aa','6 3L10 23',3);pop()
 }
 at(0,-102+7*(1-open)-5*up,1,-.06-.14*(1-open)+.022*cos(2*t))
 let face='-62 -12Q-74 -45 -68 -72L-35 -53Q2 -67 34 -53L68 -72Q75 -46 62 -14C85 77 -83 76 -62 -12'
 path(ink,face,6);path(gradForOwl(),face)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  path('#ffa477','40 -47L62 -60L56 -35Z')
  o('#492f5c',27,-3,34,39,.4)
  o('#f4c68f',27,0,32,36,.4);o(cream,26,0,28,31)
  o('#ec8f7a',36,17,9,4)
  path(ink,'16 -27Q29 -33 43 -24',3)
  pop();eye(26*j,-3,1.36,open,up?0:-3,up?-3:1)
 }
 for(let j=-1;j<=1;j++)path('#f1ad99',(j*11-3)+' '+(-46+5*abs(j))+'l4 7l3 -7')
 path(ink,'-9 10L0 2L10 10L0 24Z',4);path(gold,'-9 10L0 2L10 10L0 24Z')
 pop();pop()
}
function gradForOwl(){
 let g=c.createLinearGradient(0,-60,0,52);g.addColorStop(0,'#ae78a0');g.addColorStop(1,'#644570');return g
}
function phone(ring){
 at(250,205,1,.055*ring)
 o('#6c343e9c',0,6,69,10)
 for(let j=0;j<14;j++)o(ink,-77+3*j,2,4,6)
 path(ink,'-77 1Q-89 -35 -49 -56',4)
 let body='-60 1L-48 -25L-31 -58L-30 -75H-20V-59H20V-75H30L33 -56L49 -26L60 1Z'
 path(deep,body,6);path(red,body)
 box(ink,-63,-9,126,18,7);box(rust,-60,-9,120,13,5);box('#ff7250',-56,-9,112,4,2)
 at(0,-33,1,0,.83)
 o(rust,1,4,33);o(ink,0,0,33);o(gold,0,0,30);o('#ffdf82',0,0,26)
 for(let i=0;i<10;i++){c.rotate(-.529);o(ink,2,22,5.4)}
 o(rust,0,0,13);o(cream,0,0,10)
 path(red,'0 6Q-12 -1 -5 -5Q-2 -7 0 -3Q3 -8 6 -4Q10 -1 0 6');pop()
 at(0,-74-abs(ring)*5,1,.055*ring)
 let receiver='-61 17Q-69 -28 0 -24Q69 -28 61 17L32 12Q34 -7 0 -5Q-34 -7 -32 12Z'
 path(deep,receiver,6);path(red,receiver)
 path('#ff916b','-44 -10Q0 -28 42 -10',4)
 for(let j of [-1,1]){
  at(47*j,13,1,.22*j)
  box(ink,-20,-5,40,17,6);box(rust,-18,-4,36,11,4);box('#ff714d',-17,-4,34,5,3);pop()
 }
 pop()
 if(ring)for(let j of [-1,1])for(let i of [0,1,2])line(cream,(31+14*i)*j,-102+6*i,(38+19*i)*j,-119+9*i,4)
 pop()
}
function scene(h1,h2,t,one,two,ring=0,light=false,up=0){
 sky(0,h1);sky(1,h2)
 box(ink,242,0,16,205);box('#a1664e',246,0,7,205);box('#edaa68',246,0,2,205)
 box(ink,0,195,500,50);box(grad(245,'#be6748','#f9bd75'),0,199,500,26)
 for(let i=0;i<18;i++)box('#aa514649',i*97%500,200+i*13%26,39,1.7)
 box('#a84b3c',0,226,500,19);box('#fc9755',0,227,500,5)
 if(light){
  let g=c.createRadialGradient(250,53,0,250,53,86)
  g.addColorStop(0,'#fff094');g.addColorStop(1,'#ffaf2400');o(g,250,53,86)
  line(ink,250,0,250,30,3);o(ink,250,50,17,23);o(gold,250,50,15,21);o(cream,250,50,9,15)
  box(ink,241,22,18,12,3)
 }
 rooster(one,t);owl(two,t,up);phone(ring)
}
function poster(){
 paintPosterBase()
 text(L('a good time to call'),250,244,39,454,cream,true)
}
function paintPosterBase(){scene(8,21,1,1,1,.83);box(ink,0,225,500,42)}

const P=$('#panel'),inside=$('#inside'),field=$('#name'),choice=$('#choice'),durationBox=$('#duration'),mins=$('#minutes')
function button(parent,s,act){
 let x=el('button');x.type='button';x.textContent=s;x.onclick=act;parent.append(x);return x
}
function panel(title){
 cancel();pause();inside.replaceChildren();set('#title',title)
 P.style.removeProperty('--vt');P.style.removeProperty('--vh')
 P.showModal();P.scrollTop=0
}
G.fit(P)
$('#close').onclick=()=>P.close()
P.onclose=()=>{if(!P.open)refresh(true)}
function clear(){
 info.replaceChildren();link.hidden=true;link.value='';set('#error','')
 plan=file=null;set('#film',L('as a video'))
}
function complaint(s){set('#error',L(s));$('#error').scrollIntoView({block:'nearest'})}
function getName(){
 let s=clean(field.value)
 if(s&&!good(s)){
  field.setCustomValidity(L('up to 14 letters, please.'));field.focus();field.reportValidity();field.setCustomValidity('');return false
 }
 me.name=s;return true
}
function ranges(p,l=0,r=p.bits.length){
 let a=[]
 for(let i=max(l,firstLive());i<r;){
  if(!p.bits[i]){i++;continue}
  let start=i++
  while(i<r&&p.bits[i])i++
  let x=moment(start),y=moment(i)
  let end=(day(x,me.z)!==day(y,me.z)?date(y,me.z)+' ':'')+clock(y,me.z,true)
  let actual=off(me.z,x)===off(me.z,y)?' ('+L('{n} minutes',{n:y-x})+')':''
  if(off(me.z,x)===off(me.z,y))actual=''
  else actual=' ('+L('{n} minutes',{n:y-x})+')'
  a.push(clock(x,me.z,true)+' – '+end+actual)
 }
 return a.join(', ')
}
function details(g){
 let m=ranges(me,g.i,g.end),s=m?L('you · {hours}',{hours:m}):''
 if(them){
  let h=ranges(them,g.i,g.end)
  if(h)s=L('their hours · {hours}',{hours:h})+(s?'\n'+s:'')
 }
 for(let i=2;i<me.z.length;i+=2){
  let t=me.z[i]
  if(t>=moment(g.i)&&t<moment(g.end)){
   let note=L('the clock goes from {a} to {b}.',{a:clock(t-1,me.z),b:clock(t,me.z)})
   s=[note,s].filter(Boolean).join('\n')
  }
 }
 return s
}
function dayBox(g){
 panel(date(moment(g.i),me.z))
 let hint=el('p');hint.textContent=details(g);inside.append(hint)
 let row=el('div');row.className='pair';inside.append(row)
 let start=max(g.i,firstLive())
 function menu(key){
  let l=el('label'),q=el('select');l.append(L(key),q);row.append(l);return q
 }
 let x=menu('from'),y=menu('until')
 for(let i=start;i<g.end;i++)x.add(new Option(clock(moment(i),me.z,true),i))
 function ends(){
  y.replaceChildren()
  for(let i=+x.value+1;i<=g.end;i++){
   let t=moment(i)
   y.add(new Option((day(t,me.z)===g.day?'':date(t,me.z)+' ')+clock(t,me.z,true),i))
  }
  y.value=min(g.end,+x.value+span(d))
 }
 if(start>=g.end){row.remove();return}
 let range=el('p');range.setAttribute('role','status');inside.append(range)
 let marked=me.bits.findIndex((on,i)=>on&&i>=start&&i<g.end)
 if(marked>=0)x.value=marked
 function preview(){
  range.textContent=x.selectedOptions[0].text+' – '+y.selectedOptions[0].text
 }
 x.onchange=()=>{ends();preview()};y.onchange=preview
 ends();preview()
 let actions=el('div');actions.className='row';inside.append(actions)
 for(let state of [true,false])button(actions,L(state?'add hours':'erase hours'),()=>{
  let moved=String(offsets(a,b))!==String(me.z)
  if(moved||+x.value<firstLive()){
   P.close();refresh(true)
   return complaint(moved?'your clock changed. check the hours before sending.':'that moment has passed. take another look.')
  }
  me.bits.fill(state,+x.value,+y.value);P.close();update()
 })
}
function strip(g){
 let start=g.i,len=g.end-start,z=me.z,h=them?142:82
 let summary=g.label
 if(!drag){
  let title=el('strong');title.textContent=sayDate(moment(start),z)
  summary.replaceChildren(title,'  +')
  let s=details(g)
  if(s)summary.append('\n'+s)
  summary.setAttribute('aria-label',[title.textContent,L('edit hours'),s].filter(Boolean).join('. '))
 }
 paint(g.canvas.getContext('2d'),500,h,()=>{
  box(ink,0,0,500,h)
  for(let [r,p] of (them?[them,me]:[me]).entries()){
   let y=r*60+1
   for(let j=0;j<len;j++){
    let i=start+j,t=moment(i),n=wall(t,p.z),sun=K(.52-.62*cos(n*PI/720)),
     dawn=max(0,1-abs(cos(n*PI/720))*2.3),x=j*500/len
    let color='rgb('+round(29+60*sun+136*dawn)+','+round(49+137*sun+14*dawn)+','+round(99+111*sun-62*dawn)+')'
    box(color,x,y,500/len+1,58)
    if(n<310||n>1200){if(j%7===2)star(x-3,y+5+j*19%26,2.3)}
    if(n===735)o('#fff5a5',x-9,y+15,8)
    if(n%60===0)box('#ffffff85',x,y+29,1.8,8)
    if(p.bits[i]){
     let both=them&&me.bits[i]&&them.bits[i]
     box(ink,x,y+35,500/len+1,21)
     box(both?'#80f4c1':'#ffcb4b',x,y+38,500/len+1,15)
     if(n%60===0)line(ink,x,y+40,x,y+50,1.6)
     if(both&&n%30===15)path(ink,(x-3)+' '+(y+45)+'l2 3l5 -6',1.8)
    }
    if(i<first)box('#202436b0',x,y,500/len+1,58)
   }
  }
  for(let j=0;j<4;j++){
   let u=floor(len*j/4),x=u*500/len
   text(clock(moment(start+u),z),x+48,h-11,16,94)
  }
  if(chosen!=null&&chosen>=start&&chosen<g.end){
   let x=(chosen-start)*500/len
   line(ink,x,3,x,h-24,6);line(cream,x,4,x,h-25,3)
   path(cream,(x-9)+' 2h18l-9 12Z')
  }
 })
}
function cancel(){
 if(!drag)return
 let g=drag.g;me.bits=drag.old;drag=null;strip(g)
}
function begin(g,e){
 if(drag||job||away||e.button||!e.isPrimary)return
 let r=g.canvas.getBoundingClientRect()
 drag={g,id:e.pointerId,x:e.clientX,r,old:me.bits.slice()}
 try{g.canvas.setPointerCapture(e.pointerId)}catch{}
 slide(e)
}
function slide(e){
 if(!drag||e.pointerId!==drag.id)return
 let {g,r,x,old}=drag
 if(e.clientY<r.top-12||e.clientY>r.bottom+12)return cancel()
 let idx=x=>max(g.i,min(g.end-1,g.i+floor((x-r.left)/r.width*(g.end-g.i))))
 let u=idx(x),v=idx(e.clientX),lo=min(u,v),hi=max(u,v)+1
 while(lo>g.i&&wall(moment(lo),me.z)%30)lo--
 while(hi<g.end&&wall(moment(hi),me.z)%30)hi++
 lo=max(lo,first)
 me.bits=old.slice()
 if(hi>lo){
  if(drag.on===undefined)drag.on=!old[max(lo,u)]
  me.bits.fill(drag.on,lo,hi)
 }
 strip(g)
}
function makeDays(){
 choice.dataset.starts=''
 grid=groups(a,b,me.z).filter(g=>g.end>firstLive())
 $('#days').replaceChildren()
 for(let g of grid){
  let div=el('div');div.className='day';$('#days').append(div)
  g.label=button(div,'',()=>dayBox(g));g.label.className='date'
  let pic=g.canvas=el('canvas')
  pic.width=1000;pic.height=them?284:164;pic.className='sky';pic.setAttribute('aria-hidden','true');div.append(pic)
  pic.onpointerdown=e=>begin(g,e)
  pic.onpointermove=slide
  pic.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId)return
   slide(e);if(!drag)return;drag=null;update()
  }
  pic.onpointercancel=pic.onlostpointercapture=pic.onpointerleave=e=>{if(drag?.id===e.pointerId)cancel()}
  pic.oncontextmenu=e=>e.preventDefault()
  pic.ontouchstart=()=>{g.tap=true}
  pic.ontouchmove=()=>{g.tap=false}
  pic.addEventListener('touchend',e=>{
   if(e.cancelable&&!e.touches.length&&g.tap)e.preventDefault()
  },{passive:false})
 }
}
addEventListener('blur',cancel)
addEventListener('resize',cancel)
addEventListener('pointerdown',e=>{if(drag&&e.pointerId!==drag.id)cancel()},true)
$('#jump').onclick=()=>{
 let target=$(page==='ask'?'#send':'#answer')
 target.scrollIntoView({block:'center'})
 target.tabIndex=-1;target.focus({preventScroll:true});if(page==='ask')target.removeAttribute('tabindex')
}
$('#read').onclick=()=>{
 pause()
 G.bigger(grid.map(g=>sayDate(moment(g.i),me.z)+'\n'+(details(g)||L('no hours here.'))).join('\n\n'))
 $('#bigger').setAttribute('aria-label',L('read the hours'));set('#bigger button',L('close'));$('#bigger').onclose=()=>refresh(true)
}
for(let [s,l,r] of [['mornings',8,12],['lunch',12,14],['after dinner',19,21],['once the kids are down',21,23],['any time, honestly',0,24]]){
 button($('#quick'),L(s),()=>{
  cancel()
  me.bits=me.bits.map((x,i)=>{
   let h=wall(moment(i),me.z)/60
   return i>=firstLive()&&(x||h>=l&&h<r)
  })
  update()
 })
}
$('#clear').onclick=()=>{cancel();me.bits.fill(false);update()}
for(let n of [10,30,0])durationBox.add(new Option(duration(n),n))
for(let n of [10,30,60,120])mins.add(new Option(L('{n} minutes',{n}),n))
durationBox.onchange=()=>{d=+durationBox.value;update()}
mins.onchange=()=>{when=Date.now();update()}
function nameChanged(e){
 clear()
 if(e.isComposing)return
 me.name=clean(field.value)
 if(page==='pick')match()
}
field.oninput=field.oncompositionend=nameChanged
function clocks(rows){
 let out=$('#times');out.replaceChildren()
 for(let [s,t,z] of rows){
  let p=el('div');p.className='time'
  let h=el('strong');h.textContent=clock(t,z,true)
  p.append(iso(s)+'\n'+sayDate(t,z),h)
  out.append(p)
 }
}
function both(t){
 let n=names()
 if(off(them.z,t)===off(me.z,t))clocks([[iso(n[0])+' · '+iso(n[1]),t,me.z]])
 else clocks([[n[0],t,them.z],[n[1],t,me.z]])
}
function pairTimes(){
 let [x,y]=closePair
 clocks([[L('their start'),moment(x),me.z],[L('your start'),moment(y),me.z]])
}
function match(){
 let x=choices(them.bits,d,first),y=choices(me.bits,d,first)
 common=choices(me.bits.map((on,i)=>on&&them.bits[i]),d,first)
 closePair=nearest(x,y)
 if(chosen!=null&&chosen<first)review=true
 if(!common.length)review=false
 if(!common.includes(chosen))chosen=review?null:common[0]??null
 let ok=chosen!==null,near=!common.length&&!!closePair
 $('#options').hidden=!review&&common.length<2
 $('#agree').hidden=!ok
 $('#stretch').hidden=$('#counter').hidden=!near
 $('#post').hidden=true
 if(ok||review){
  let key=review+':'+common.join()
  if(choice.dataset.starts!==key){
   choice.replaceChildren()
   if(review){
    let blank=new Option(L('choose a time'),'')
    blank.disabled=true;choice.add(blank)
   }
   for(let i of common)choice.add(new Option(stamp(moment(i),me.z),i))
   choice.dataset.starts=key
  }
  choice.value=chosen??''
  if(review){
   set('#news',L('that moment has passed. take another look.'))
   $('#times').replaceChildren()
  }else{
   let s=L('both awake.')+'\n'+L('your clock · {time}',{time:spoken(moment(chosen),me.z)})
   if($('#news').textContent!==s)set('#news',s)
   both(moment(chosen))
  }
 }else{
  set('#news',L(!x.length?'those hours have passed.':!me.bits.slice(first).some(Boolean)?'which hours suit you?':
   !y.length?'a little more room for the call?':'these are the closest starts, both on your clock.'))
  if(near){
   set('#stretch',L('i can do your time'));set('#counter',L('does mine work?'))
   pairTimes()
  }else $('#times').replaceChildren()
 }
 $('#ask').hidden=true
 $('#planning').hidden=!x.length
 set('#pass',L(x.length?'not this week':'try next week?'))
}
let review=false
choice.onchange=()=>{review=false;chosen=+choice.value;update()}
function update(reset=true){
 if(reset)clear()
 first=firstLive();device()
 if(isEditing()){
  if(grid.length&&grid[0].end<=first)makeDays()
  set('#lengthNote',d===0?L('leave ten minutes to start. the rest is yours.'):'')
  if(page==='pick')match()
  else{
   let n=choices(me.bits,d,first).length
   set('#news',n?L('ready to send.'):me.bits.slice(first).some(Boolean)?L('a little more room for the call?'):'')
  }
  grid.forEach(strip)
  let action=page==='ask'?choices(me.bits,d,first).length?'go to send':'':chosen!=null||review?'see our time':closePair?'see the two times':''
  $('#jump').hidden=!action
  set('#jump',L(action))
 }else if(page==='yes')countdown()
 else if(page==='lit'||page==='lamp')lamp()
 else if(page==='near')offer()
 draw()
}
function model(kind){
 if(kind==='lamp')return latest
 if(kind==='no'||kind==='again')return [1,kind,id,me.name]
 let only=(p,i)=>pack({...p,bits:p.bits.map((_,j)=>j>=i&&j<i+span(d))})
 let people=kind==='ask'?[pack(me)]:kind==='near'?
  [only(me,closePair[1]),only(them,closePair[0])]:[only(them,chosen),only(me,chosen)]
 return [1,kind,id,a,b,d,people,kind==='yes'?moment(chosen):0]
}
// Back from an answer keeps the reader’s brush strokes in this tab.
let drafts=new Map()
function saveDraft(){
 if(page!=='pick')return
 if(drafts.size>=8)drafts.delete(drafts.keys().next().value)
 drafts.set(here,[me.name,me.bits.slice(),chosen])
}
function push(v){
 if(!valid(v))return complaint('choose a little more time.')
 saveDraft()
 try{history.pushState({reply:G.write(v)},'',url(v))}catch{location.href=url(v);return}
 load(true)
}
function sameClock(){
 if(String(offsets(a,b))===String(me.z))return true
 refresh(true);complaint('your clock changed. check the hours before sending.')
 return false
}
$('#agree').onclick=()=>{
 if(!getName()||!sameClock())return
 if(chosen==null||chosen<firstLive()){update();return complaint('that moment has passed. take another look.')}
 push(model('yes'))
}
$('#stretch').onclick=()=>{
 if(!sameClock()||!closePair||min(...closePair)<firstLive())return update(false)
 chosen=closePair[0];me.bits.fill(true,chosen,chosen+span(d));update()
}
$('#counter').onclick=()=>{
 if(!getName()||!sameClock())return
 if(!closePair||min(...closePair)<firstLive())return update()
 push(model('near'))
}
$('#pass').onclick=()=>{if(getName())push(model('no'))}
$('#ask').onclick=()=>{if(!isEditing()||getName())push([1,'again',id,isEditing()?me.name:''])}
$('#back').onclick=()=>history.back()

function from(s){return s?L('from {name}',{name:iso(s)}):''}
function lamp(){
 let edit=page==='lamp',v=edit?lightValue():latest,on=isOn(v),t=v[5]/minute,z=offsets(floor(v[4]/minute),ceil(t))
 if(edit){
  latest=v
  if(!on)set('#light',L('light it again'))
  else set('#light',L('now’s good'))
 }
 let early=Date.now()<v[4]
 set('h1',L(on?'now’s good':'the light’s off'))
 $('#ask').hidden=on||edit||early;$('#post').hidden=!on
 set('#news',L(early?'our clocks disagree. check the date and time.':on?'the light’s on until':'the light’s off. another time would be lovely.'))
 clocks(on?[[L('your clock'),t,z]]:[])
}
function lightValue(){
 let end=when+Number(mins.value)*minute
 return [1,'lamp',id,me.name,when,end,offsets(floor(when/minute),ceil(end/minute))]
}
function countdown(){
 let t=moment(chosen),diff=t-now(),z=[0,local(t)],k=day(t,z)-day(now(),[0,local(now())]),h=wall(t,z)/60
 let phrase=L(h<5?'in the small hours':h<11?'in the morning':h<14?'about lunch':h<18?'in the afternoon':h<21?'in the evening':'at night')
 let s=diff<=-(d||10)?L('that was our time.'):diff<=-1?L('we still have time.'):diff<=0?L('it’s time.'):
  diff<=60?L(ceil(diff)===1?'in a minute.':'in {n} minutes.',{n:ceil(diff)}):
  L(k===0?'today, {part}, your time.':k===1?'tomorrow, {part}, your time.':'in {n} days, {part}, your time.',{n:k,part:phrase})
 if($('#news').textContent!==s)set('#news',s)
 both(t)
 let here=offsets(t-180,t+180)
 set('#note',duration(d)+'\n'+L('your clock · {time}',{time:spoken(t,here)}))
}
function show(outgoing){
 let edit=isEditing(),pick=page==='pick',yes=page==='yes',light=page==='lamp',lit=page==='lit'
 $('#editor').hidden=!edit&&!light;$('#tabs').hidden=pick
 set('#light',L('now’s good'))
 $('#week').setAttribute('aria-pressed',String(!light));$('#light').setAttribute('aria-pressed',String(light))
 set('#week',L('the next seven days'))
 set('#privacy',L('anyone with the link can read the names, hours and time differences. no location or phone number.'))
 set('#help',L('shortcuts mark every day.')+' '+L('tap half an hour or slide across a sky. tap again to erase. use the date for five-minute steps.'))
 $('#length').hidden=pick||light;$('#until').hidden=!light;$('#planning').hidden=light
 $('#pass').hidden=!pick;$('#kept').hidden=!yes;$('#timer').hidden=!yes&&!lit&&!light
 $('#back').hidden=!outgoing;$('#new').hidden=page==='ask'
 $('#ask').hidden=$('#stretch').hidden=$('#counter').hidden=$('#agree').hidden=$('#options').hidden=true
 $('#times').replaceChildren();$('#post').hidden=false
 set('#news','');set('#note','');set('#lengthNote','')
 set('#send',L(yes||outgoing?'send it back':'send it'))
 set('h1',L(yes?'that’s our time':light||lit?'now’s good':page==='no'?'not this week':page==='again'?'another light?':'a good time to call'))
 field.value=me.name;durationBox.value=d
 if(edit){
  makeDays();choice.dataset.starts=''
  set('#legend',pick?L('top · theirs. bottom · yours. all times on your clock.'):L('the gold band is your time.'))
  if(pick)set('#note',[from(them.name),duration(d)].filter(Boolean).join(' · '))
 }else if(page==='no'||page==='again'){
  set('#note',from(me.name));set('#news',L(page==='no'?'i’d still like to hear your voice. shall we try next week?':'could you put the light on again when it suits you?'))
 }else if(lit)set('#note',from(latest[3]))
 update()
}
function offer(){
 let q=nearest(choices(me.bits,d,first),choices(them.bits,d,first))
 $('#post').hidden=!q
 if(!q){
  clear();$('#times').replaceChildren();set('#news',L('those hours have passed.'))
  return false
 }
 let z=offsets(a,b)
 set('#news',L('could we meet at one of these times?'))
 clocks([[L('your start'),moment(q[0]),z],[L('their start'),moment(q[1]),z]])
 return true
}
function load(outgoing=history.state?.reply===location.hash.slice(1)){
 review=false;pause();cancel();job?.abort()
 for(let x of document.querySelectorAll('dialog[open]'))x.close()
 clear();here=location.href;set('#bad','')
 chosen=null;them=null;grid=[];first=0;common=[];closePair=null;when=Date.now()
 let v
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let x=G.read();if(!valid(x))throw 0
  v=x
 }catch{set('#bad',L("part of this link is missing. here's one anyway."))}
 latest=v;id=v?v[2]:uid()
 ;[a,b]=week();d=30;page=v?v[1]:'ask'
 me=person('',offsets(a,b),slots(a,b).fill(false))
 if(v){
  if(['ask','near','yes'].includes(page)){
   ;[a,b,d]=v.slice(3,6)
   them=unpack(v[6][0])
   me=v[6][1]?unpack(v[6][1]):person('',offsets(a,b),slots(a,b).fill(false))
   if(page==='yes')chosen=(v[7]-a)/5
   else if(page==='near'&&outgoing){let p=me;me=them;them=p}
   else{
    page='pick';me.z=offsets(a,b)
    let kept=drafts.get(here)
    if(kept){me.name=kept[0];me.bits=kept[1].slice();chosen=kept[2]}
   }
  }else if(page==='lamp')page='lit'
  else me.name=v[3]
 }
 previousMinute=floor(now());alarmKey='callme.egg.'+id;timerEnd=0
 try{
  let end=+localStorage.getItem(alarmKey)
  if(int(end,1,Date.now()+600000))timerEnd=end
 }catch{}
 show(outgoing);tickEgg()
 if(outgoing){window.scrollTo(0,0);$('h1').focus({preventScroll:true})}
}
$('#new').onclick=()=>{
 try{history.pushState(null,'','/callme/');load();window.scrollTo(0,0)}catch{location.href='/callme/'}
}
$('#week').onclick=()=>{page='ask';clear();set('#light',L('now’s good'));show(false)}
$('#light').onclick=()=>{page='lamp';when=Date.now();clear();show(false)}
function current(){
 if((page==='ask'||page==='lamp')&&!getName())return
 if(page==='near'){first=firstLive();if(!offer())return}
 if(page==='ask'){
  if(!sameClock())return
  if(week()[0]!==a){refresh(true);return complaint('take another look at the hours.')}
 }
 if(page==='ask'){
  if(!choices(me.bits,d,firstLive()).length)return complaint('choose a little more time.')
  latest=model('ask')
  let future=me.bits.slice();future.fill(false,0,firstLive())
  latest[6][0][2]=encode(future)
 }else if(page==='lamp'){
  if(!isOn(latest)){lamp();return}
  latest=lightValue()
 }
 if(page==='lit'&&!isOn(latest)){lamp();return}
 if(!valid(latest))return complaint('take another look at the hours.')
 return latest
}
$('#send').onclick=()=>{
 clear()
 let v=current()
 if(v)G.send(url(v),{info,box:link})
}
function tickEgg(){
 let n=max(0,ceil((timerEnd-Date.now())/1000)),done=timerEnd>0&&!n
 let text=timerEnd?pad(floor(n/60))+':'+pad(n%60):''
 if($('#sand').textContent!==text)set('#sand',text)
 $('#sand').setAttribute('aria-label',L('ten quiet minutes'))
 let label=L(n?'stop the timer':'ten quiet minutes')
 if($('#egg').textContent!==label)set('#egg',label)
 let s=done?L('ten minutes. the owl looks up.'):n?L('no bell. just the owl.'):''
 if(s!==$('#hush').textContent){set('#hush',s);draw()}
}
$('#egg').onclick=()=>{
 pause()
 timerEnd=timerEnd>Date.now()?0:Date.now()+600000
 try{localStorage.setItem(alarmKey,String(timerEnd))}catch{}
 tickEgg();draw()
}
// Escape calendar text, then fold at 75 UTF-8 bytes without splitting a character.
function foldLine(s){
 let out='',size=0,enc=new TextEncoder()
 for(let ch of s){
  let n=enc.encode(ch).length
  if(size+n>75){out+='\r\n ';size=1}
  out+=ch;size+=n
 }
 return out
}
function ics(v){
 let start=v[7],d=v[5],dt=t=>new Date(t*minute).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z')
 let details=v[6].map(([name,z],i)=>iso(name||L(i?'owl':'rooster'))+' · '+date(start,z)+' · '+clock(start,z)+' '+zone(off(z,start)))
 let safe=s=>s.replace(/[\\;,]/g,ch=>'\\'+ch)
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//pointcast.xyz//callme//EN','BEGIN:VEVENT',
 'UID:'+v[2]+'-'+start+'@pointcast.xyz','DTSTAMP:'+dt(now()),'DTSTART:'+dt(start),
 'DTEND:'+dt(start+(d||10)),'SUMMARY:'+safe(L('a good time to call')),
 'DESCRIPTION:'+[...details,duration(d)].map(safe).join('\\n'),
 'END:VEVENT','END:VCALENDAR',''].map(foldLine).join('\r\n')
}
function download(file){
 let a=el('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 download(f)
}
$('#calendar').onclick=()=>download(new File([ics(latest)],'call.ics',{type:'text/calendar;charset=utf-8'}))
$('#picture').onclick=()=>{
 let v=latest
 panel(L('save picture'))
 let save=button(inside,L('save picture'),()=>{});save.disabled=true
 let p=el('p');p.textContent=L('you can also press and hold the picture.');inside.append(p)
 let img=el('img');img.alt=$('#times').innerText+' '+duration(d);inside.append(img)
 document.fonts.ready.then(()=>{
  if(!img.isConnected||!P.open)return
  let pic=el('canvas');pic.width=1200;pic.height=1500
  film(pic.getContext('2d'),seconds,v,true)
  pic.toBlob(blob=>{
   pic.width=pic.height=1
   if(!img.isConnected||!P.open)return
   if(!blob){p.textContent=L('try the link instead.');return}
   let f=new File([blob],'call.png',{type:'image/png'}),src=URL.createObjectURL(f)
   img.src=src;save.disabled=false;save.onclick=()=>share(f)
   P.addEventListener('close',()=>URL.revokeObjectURL(src),{once:true})
  })
 })
}
function refresh(force=false){
 if(away||job||G.reading()||drag)return
 if(here!==location.href){load();return}
 tickEgg()
 if(force||previousMinute!==floor(now())||((isEditing()||page==='near')&&first!==firstLive())){
  previousMinute=floor(now())
  if(isEditing()){
   let moved=String(offsets(a,b))!==String(me.z)
   let [lo,hi]=week()
   if(page==='ask'&&(a!==lo||b!==hi)){
    let old=a,bits=me.bits
    a=lo;b=hi;me.bits=slots(a,b).map(t=>!!bits[(t-old)/5])
    me.z=offsets(a,b);makeDays();clear()
   }else if(moved){
    me.z=offsets(a,b);makeDays();clear()
   }
   if(moved)set('#error',L('your clock changed. check the hours before sending.'))
  }
  update(false)
 }
 if((page==='lit'||page==='lamp')&&($('#post').hidden===isOn(latest)||!isOn(latest)&&(info.childNodes.length||file||plan))){
  clear();lamp();draw()
 }
}
function navigate(){if(here!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
setInterval(refresh,500)

const seconds=13
function hours(v){
 if(v[1]==='yes')return v[6].map(p=>wall(v[7],p[1])/60)
 if(v[1]==='ask'||v[1]==='near'){
  let i=choices(decode(v[6][0][2],(v[4]-v[3])/5),v[5])[0],t=v[3]+5*i
  return [wall(t,v[6][0][1])/60,v[6][1]?wall(t,v[6][1][1])/60:21]
 }
 return [8,21]
}
function birds(h,t,awake,lit=false,up=false){
 if(t===null){scene(...h,1,1,awake||up?1:0,0,lit,+up);return}
 let turn=1-E(t/9),one=1-E((t-3.6)/.37),two=E((t-3.9)/.37)-E((t-8.45)/.3),
  meet=E((t-9)/.2),r=K(1-abs(t-9.54)/.44)*sin((t-9.12)*29)
 scene(h[0]+turn*24,h[1]+turn*24,t,one+meet,two+meet,r,lit||meet>0,+up)
}
function draw(){
 if(job||away||!me)return
 let h=chosen!=null&&them?[wall(moment(chosen),them.z)/60,wall(moment(chosen),me.z)/60]:[8,21]
 let lit=(page==='lamp'||page==='lit')&&isOn(latest),up=!$('#timer').hidden&&timerEnd>0&&timerEnd<=Date.now()
 paint(C.getContext('2d'),500,245,()=>birds(h,playing?playTime:null,lit||chosen!=null,lit,up))
 let s=L('a rooster and an owl share a red telephone on a windowsill')
 if(lit||chosen!=null)s+='. '+L('both birds are awake.')
 if(up)s+='. '+L('ten minutes. the owl looks up.')
 C.setAttribute('aria-label',s)
}
function film(ctx,t,v,still=false){
 let kind=v[1],h=hours(v)
 paint(ctx,500,625,()=>{
  box(grad(625,'#253952',deep),0,0,500,625)
  text(L('a good time to call'),250,50,47,464,cream,true)
  at(0,96);birds(h,still?null:t,true,kind==='lamp');pop()
  let label=(s,y,n=28,f=cream)=>text(s,250,y,n,452,f)
  if(kind==='yes'){
   for(let i of [0,1]){
    let [s,z]=v[6][i],x=130+i*240,m=v[7]
    box('#2a405c',16+i*240,376,228,164,19)
    text(s||L(i?'owl':'rooster'),x,404,27,202)
    text(date(m,z),x,441,24,206)
    text(clock(m,z),x,486,42,209,gold)
    text(zone(off(z,m)),x,521,17,206)
   }
   label(duration(v[5]),582,29)
  }else if(kind==='lamp'){
   label(from(v[3]),390)
   label(L('the light’s on until'),445,36,gold)
   let t=v[5]/minute,z=v[6]
   label(stamp(t,z)+' · '+zone(off(z,t)),501,31)
   label(L('my clock. the link shows yours.'),566,23)
  }else if(kind==='near'){
   let [mine,theirs]=v[6],n=(v[4]-v[3])/5
   let starts=p=>choices(decode(p[2],n),v[5])
   let pair=nearest(starts(mine),starts(theirs))
   label(from(mine[0])||duration(v[5]),389)
   label(L('could we meet at one of these times?'),435,29,gold)
   pair.forEach((j,i)=>label(stamp(v[3]+5*j,mine[1]),486+43*i,29))
   label(L('my clock. the link shows yours.'),585,24)
  }else if(kind==='ask'){
   let [s,z,bits]=v[6][0],d=v[5],j=choices(decode(bits,(v[4]-v[3])/5),d)[0]
   label(from(s)||duration(d),387)
   label(L('one time i can talk'),439,35,gold)
   let t=v[3]+5*j
   label(stamp(t,z)+' · '+zone(off(z,t)),495,31)
   label(L('my clock. the link shows yours.'),557,24)
   if(s)label(duration(d),593,20)
  }else{
   label(from(v[3]),392)
   let rows=G.fold(L(kind==='no'?'i’d still like to hear your voice. shall we try next week?':'could you put the light on again when it suits you?'),21,4)
   rows.forEach((s,i)=>label(s,498+(i-(rows.length-1)/2)*40,31,gold))
  }
 })
}
// One mechanical ring. The egg timer never calls this.
function track(short=false){
 let rate=48000,b=short?ac.createBuffer(1,rate,rate):new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:seconds*rate})
 let x=b.getChannelData(0)
 for(let j=0;j<12;j++){
  let f=j%2?962:758
  for(let k=0,i=round(rate*((short?0:9.15)+j*.047));k<rate*.38;k++){
   let t=k/rate,y=2*PI*t*f
   x[i+k]+=.101*min(1,t*1200)*Math.exp(-18*t)*(sin(y)+.45*sin(y*2.13)+.27*sin(y*3.55))
  }
 }
 return b
}
function stop(){G.close(ac);ac=null;G.loud(false)}
function pause(){playing=false;cancelAnimationFrame(raf);stop()}
$('#ring').onclick=()=>{
 if(job||away)return
 pause()
 try{
  G.loud(true);ac=new (window.AudioContext||window.webkitAudioContext)()
  let ctx=ac,s=ctx.createBufferSource()
  function fail(){if(ac===ctx){stop();set('#ring',L('try sound'))}}
  ctx.onstatechange=()=>{if(ctx.state==='interrupted')fail()}
  ctx.resume().catch(fail);s.buffer=track(true);s.connect(ctx.destination);s.start()
  s.onended=()=>{if(ac===ctx)stop()}
  setTimeout(()=>{if(ctx.state!=='running')fail()},800);set('#ring',L('ring once'))
 }catch{stop();set('#ring',L('try sound'))}
 if(!calm.matches){
  playing=true
  let start=performance.now()
  function ring(){
   playTime=9.13+(performance.now()-start)/1000
   playing=playTime<10.5;draw()
   if(playing)raf=requestAnimationFrame(ring)
  }
  ring()
 }
}
let filmed
F.onclick=async()=>{
 if(job)return job.abort()
 let v=current();if(!v)return
 if(file){
  if(filmed===G.write(v))return share(file)
  clear();return complaint('take another look at the hours.')
 }
 let ready=plan
 pause();clear()
 let token=job=new AbortController(),signal=token.signal,opt={width:864,height:1080,fps:30,bitrate:4100000}
 let buttons=Array.from(document.querySelectorAll('button:enabled,input:enabled,select:enabled')).filter(x=>x!==F)
 let progress=x=>{if(!signal.aborted)set('#film',L('cancel · {n}%',{n:round(x*100)}))}
 buttons.forEach(x=>x.disabled=true);progress(0)
 try{
  if(!ready){
   let aborted=new Promise(resolve=>signal.addEventListener('abort',()=>resolve(null),{once:true}))
   let wait=p=>Promise.race([p,aborted])
   let movie=await wait(import('/weightless/movie.js')),audio=null
   if(signal.aborted)return
   try{audio=track()}catch{}
   let test=await wait(movie.canFilm({...opt,sound:audio||false}))
   if(!test?.ok&&audio&&!signal.aborted){audio=null;test=await wait(movie.canFilm({...opt,sound:false}))}
   if(!test?.ok)throw 0
   await wait(document.fonts?.ready)
   if(signal.aborted)return
   ready={movie,audio}
   if(test.how!=='fast'){plan=ready;return}
  }
  let out=await ready.movie.film({...opt,seconds,signal,sound:ready.audio,onProgress:progress,draw:(g,t)=>film(g,t,v)})
  if(!signal.aborted){
   filmed=G.write(v)
   file=new File([out.blob],'call.mp4',{type:'video/mp4'})
   if(!ready.audio)info.textContent=L('silent video')
  }
 }catch{if(!signal.aborted)info.textContent=L('no video this time. try the link.')}
 finally{
  buttons.forEach(x=>x.disabled=false);job=null
  F.textContent=L(file?'send or save':plan?'tap to record':'as a video')
  refresh(true)
 }
}
if(es){
 function translate(e){
  for(let t of e.childNodes)if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
 }
 document.querySelectorAll('button,a,label,p,h1').forEach(translate)
 for(let e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',L(e.getAttribute('aria-label')))
 new MutationObserver(()=>{
  translate(info);info.querySelectorAll('button').forEach(translate)
  if(!link.hidden)link.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(info,{childList:true,subtree:true})
}
G.nap(()=>{away=true;pause();cancel();job?.abort()},()=>{away=false;navigate();refresh(true)})
calm.onchange=()=>{pause();draw()}
load()
Promise.all([400,500,600].map(n=>document.fonts?.load(n+' 24px Jost'))).then(()=>refresh(true),draw)
window.CALLME={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)paint(ctx,500,262.5,poster)
 else{
  let start=Date.UTC(2027,0,10,8)/minute
  let v=[1,'yes','',0,0,10,[['mo',[0,0]],['juniper',[0,-540]]],start]
  film(ctx,max(0,min(seconds,t)),v)
 }
}}
})()
