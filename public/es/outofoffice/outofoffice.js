/* An automatic reply somebody could really paste into their mail, in four lengths, from one line to one fit for a client. Four members of staff can write it: the plant, the chair, the stapler or the mug. The link opens the desk itself, for whoever is wondering where somebody is: it answers four questions, and after the day they are due back it hands over. No mail is sent from here and no mailbox is read. The names and the dates are in the link and nowhere else: pointcast.xyz/outofoffice/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),N=$('#name'),A=$('#away'),B=$('#back'),
U=$('#ask'),S=$('#staff'),P=$('#paper'),K=$('#copy'),F=$('#film'),I=$('#status'),L=$('#link'),
T=$('#switch'),Q=$('#questions'),H=$('#speech'),R=$('#read'),M=$('#maker'),Z=$('#sizes'),
calm=matchMedia('(prefers-reduced-motion: reduce)'),lang='es-MX',
{min,max,sin,cos,PI,floor}=Math,E=x=>(x=min(1,max(0,x)),x*x*(3-2*x)),now=()=>performance.now()/1000,
staff=['la planta','la silla','la engrapadora','la taza'],
sizes=['1 línea','la normal','todo el cuento','para clientes'],
short=['Soy una planta.','La silla guarda el lugar.','La engrapadora tiene un formulario para eso.','Aquí la taza. Aquí sigo.'],
normal=[
"Soy la planta de la oficina. Recibí tu mensaje y giré un poquito hacia él.",
"Soy la silla. Conozco muy bien esos pasos. En cuanto los oiga, me doy la vuelta.",
"Soy la engrapadora. Adjunté tu mensaje a la fecha de regreso. No hace falta otra copia.",
"Soy la taza. He tenido tiempo de pensar. Creo que la cucharita se fue a casa con alguien más."
],
stories=[
["Soy la planta de la ventana.","Mi horario lo lleva un cuadrito de sol que cruza el escritorio. A eso de las cuatro llega al teclado.","A esa hora contesto el correo."],
["Aquí la silla. Estoy guardando el lugar.","Ya vinieron a preguntar si estoy libre. No lo estoy. Para que no haya dudas, me quedé viendo hacia la puerta.","El suéter del respaldo también se queda."],
["Soy la engrapadora. Para el archivo, favor de llenar este formulario.","¿Enviaste un mensaje? Sí.\n¿Llegó? Sí.\n¿Te toca llenar el formulario? No.","Me tomé la libertad."],
["Aquí la taza. Sigo en el escritorio.","He pensado mucho en la diferencia entre una reunión y una charla. A las charlas casi siempre se acuerdan de llevarme.","Extraño el paseo a la cocina."]
],
clients=[
"La planta ya recibió las instrucciones correspondientes.",
"Su mensaje está en muy buenos reposabrazos.",
"La engrapadora mantiene todo en orden.",
"Disculpe el círculo de café alrededor de mi firma."
],
handover=[
["el sol llegó hasta el teléfono.","me empezó a salir una hoja.","me quedé a la mitad.","quería que la vieras abrirse."],
["el suéter está a salvo.","dije que no a tres reuniones.","el escritorio creció cinco centímetros.","reconocí tus pasos."],
["no falta ni un papel.","un clip volvió con su familia.","mantuve en orden el primer cajón.","tu dibujo sigue encima de todo."],
["volvió la cucharita.","el círculo del escritorio es mío.","tuve tiempo de pensar.","me gusta más cuando estás aquí."]
],
questions=['¿está {name}?','es urgente.','¿cuándo vuelve {name}?','¿lo haces tú?'],
// Two answers for each question, including urgent with no cover.
answers=[
['no. solo estamos el sol y yo.','ya miré detrás de la maceta.',
'habla con {who}. no me esperes.','habla con {who}. yo trabajo por temporadas.',
'no dejaron otro nombre. prueba en la oficina.','llama a la oficina. no puedo reenviar mensajes.',
'{date}.','{date}. ya miro la puerta.',
'puedo hacer la fotosíntesis.','puedo darle sombra a la pantalla.'],
['no. yo lo sabría.','no. el suéter sí está.',
'habla con {who}. te guardo el lugar.','por favor, habla con {who}.',
'no dejaron otro nombre. llama a la oficina.','llama a la oficina. no puedo pasar la llamada.',
'{date}.','{date}. lugar reservado.',
'¿hay que tomar asiento?','sé girar. en ambos sentidos.'],
['ausencia confirmada. primera casilla marcada.','sigue sin llegar. otra casilla marcada.',
'habla con {who}. sin formulario.','habla con {who}. sin trámites.',
'sin suplente. llama directamente a la oficina.','llama a la oficina. aquí solo archivo.',
'{date}. confirmado.','{date}. confirmado por duplicado.',
'¿cuántas hojas son?','yo me encargo de la esquina superior izquierda.'],
['no. ya miré por todas partes.','no. solo hay una cucharita.',
'habla con {who}. de inmediato.','habla con {who}. no hace falta esperar.',
'no dejaron otro nombre. prueba en la oficina.','llama a la oficina. aquí no se reenvía nada.',
'{date}.','{date}. ¿habrá tiempo para té?',
'podría sostener un lápiz.','quizá dos. lo he pensado mucho.']
],
subjects=['una planta con lentes de lectura','una silla con lentes de lectura','una engrapadora con lentes de lectura','una taza con lentes de lectura'],
identity=['Soy una planta.','Soy la silla.','Soy la engrapadora.','Soy la taza.'],
fill=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k]),
day=86400000,iso=n=>new Date(n*day).toISOString().slice(0,10),
today=()=>{let d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/day},
next=n=>n+((8-new Date(n*day).getUTCDay())%7||7),
date=(n,weekday=true,month='long')=>new Intl.DateTimeFormat(lang,{timeZone:'UTC',weekday:weekday?'long':undefined,month,day:'numeric',year:'numeric'}).format(n*day).replace(',',''),
valid=(s,n)=>typeof s==='string'&&s.length<=600&&s===s.trim()&&G.letters(s).length<=n&&
 (!s||/[^\s\p{M}\p{C}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&
 !/[\p{Cc}\p{Cs}\p{Bidi_Control}\u2028\u2029\u200b\u00ad]/u.test(s),
int=(n,x,y)=>Number.isInteger(n)&&n>=x&&n<=y
function check(v){
 if(!Array.isArray(v)||v.length!==6)return false
 let [n,a,b,u,k,l]=v
 return !!n&&valid(n,14)&&valid(u,30)&&int(a,0,2932895)&&int(b,a+1,2932896)&&int(k,0,3)&&int(l,0,3)
}
function facts([name,a,b,who],brief=false){
 let v={name,start:date(a,false),date:date(b),who}
 let x=fill('Respuesta automática de {name}.\nFuera de la oficina a partir del {start}.\nDe regreso el {date}.',v)
 if(brief)x=x.replace(/\n/g,' ')
 if(who)x+=(brief?' ':'\n')+fill(brief?'¿Es urgente? Contacta a {who}.':'En caso de urgencia, favor de comunicarse con {who}.',v)
 return x
}
function mail(v){
 let [,,,,k,l]=v
 if(!l)return facts(v,true)+' '+short[k]
 let body=l===1?[normal[k]]:l===2?stories[k]:['Gracias por su mensaje y por su paciencia.',clients[k]]
 return [facts(v),...body].join('\n\n')
}

// One lamp. The far windows keep the time of the reader's phone.
const ink='#101c30',wood='#713f3c',paper='#ffedbe',gold='#ffbf58',red='#db493e'
let c
function at(x=0,y=0,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
function pop(){c.restore()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f;c.beginPath()
 if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)
 c.fill()
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
function p(f,d,w){
 let a=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function grad(y,h,...a){
 let g=c.createLinearGradient(0,y,0,h)
 a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function glow(x,y,r){
 let a=c.createRadialGradient(x,y,0,x,y,r)
 a.addColorStop(0,'#ffdd86af');a.addColorStop(1,'#ffce5a00');o(a,x,y,r)
}
function text(s,x,y,n,w,f=ink,serif=false){
 c.direction='ltr';c.font=serif?'italic bold '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.textAlign='center';c.fillText(s,x,y,w)
}
function glasses(x,y,t,talk,r=0,z=1){
 at(x,y,r,z)
 for(let j of [-1,1]){
  at(j*23,0,j*.055)
  p(ink,'0 -10L'+j*28+' -14',4)
  o('#2e1928',0,0,22,19);o('#eea950',0,0,20,17)
  o('#fff5d8',0,0,17,15)
  if(cos(t*2.17)<-.985)p(ink,'-9 1Q0 6 8 1',2.4)
  else{
   o(ink,-5+talk*6,3-talk*4,6,8)
   o('white',-6+talk*6,-1-talk*4,2.2)
  }
  p('#ffffff','5 -11q7 2 8 8',2.6)
  pop()
 }
 p(ink,'-4 -3Q0 -8 4 -3',4)
 pop()
}
function leaf(x,y,r,z,f){
 at(x,y,r,z)
 p(f,'0 0C-28 -12 -29 -44 0 -65C16 -55 34 -18 0 0')
 p('#fff59437','0 0C-25 -13 -28 -42 0 -65Q-9 -26 0 0')
 p('#dce8959e','0 0Q-5 -28 0 -55M-2 -18l-10 -13M-2 -29l12 -12',1.4)
 pop()
}
function plant(t,a,small=false){
 let sway=sin(t*1.7)*.036
 p('#186052','0 0Q-12 -51 -46 -80M0 0Q-6 -60 15 -92M0 0Q9 -36 54 -63',5)
 leaf(-18,-35,-.93+sway,.99,'#277460')
 leaf(0,-47,.1+sway,1.14,'#278562')
 leaf(23,-33,.93-sway,.94,'#49904c')
 leaf(1,-50,-.5-sway,.89,'#1e654b')
 leaf(5,-45,.57+sway,.86,'#69a344')
 leaf(3,-27,1.25+sway,.7,'#276a42')
 if(!small){
  at(-9,-25)
  p('#195244','0 0Q-56 -28 -78 '+(-7+65*a),6)
  leaf(-76,-7+65*a,-1.25-a*1.24,.7,'#5f9a40')
  pop()
 }
 p(grad(-5,72,'#e98b50','#bc4d32','#813041'),'-48 0H48L36 68Q0 76 -36 68Z')
 o('#713636',0,1,50,11);o('#402537',0,0,43,8)
 box('#cf5735',-52,-2,104,15,5);box('#ffad64',-49,-2,98,4,2)
 p('#ffc58266','-39 18l7 39',4)
 if(!small){
  glasses(0,30,t,a,-.06)
  p(ink,'-6 53q6 3 12 -1',2)
 }
}
function worker(k,t,a){
 o('#361c326b',286,207,83,14)
 at(285,135)
 if(k===0)plant(t,a)
 if(k===1){
  box(ink,-7,32,14,52)
  p(ink,'-61 85Q0 69 61 85',7)
  for(let x of [-59,59,0])o(ink,x,86,7)
  at(0,a*8,sin(t*2)*.015)
  box(ink,-59,-91,118,122,28)
  box(grad(-90,21,'#429797','#176074'),-54,-87,108,111,24)
  for(let x of [-34,-11,11,34])box('#16516388',x,-76,3,88)
  p('#efaa54','27 -92Q61 -103 66 -64L62 4L42 2L44 -58L27 -48Z')
  for(let y=0;y<4;y++)box('#a74f42',43,-56+y*8,22,3)
  for(let j of [-1,1]){
   box(ink,j*59-5,-4,10,39);box('#25354a',j*59-13,-9,28,12,4)
  }
  box('#153044',-65,18,130,34,14);box('#337b87',-64,15,128,26,12)
  box('#69afaf',-58,17,112,4,2)
  glasses(-6,-38,t,a,.06)
  p(ink,'-10 -11q6 4 12 -1',2)
  pop()
 }
 if(k===2){
  at(-4,57,-.05)
  box(ink,-77,-6,152,24,7);box('#bd3c34',-76,-8,149,18,7)
  box('#b8b9ad',-60,-9,43,7);box('#a42b30',41,-55,33,65,8)
  at(64,-14,-.16*a)
  box('#435161',-136,-31,137,20,4);box('#dce2cf',-136,-24,136,5)
  box(grad(-70,-28,'#ff8154','#d73736','#912b43'),-142,-73,151,49,15)
  box('#ffbe80',-131,-68,115,4,2)
  glasses(-77,-52,t,a,-.05,.97);pop()
  o(ink,57,-5,8);o(gold,57,-5,4)
  pop()
 }
 if(k===3){
  at(-12,8,-a*.12)
  p('#d68447','42 -14C105 -54 101 41 40 31',17)
  p(paper,'42 -14C104 -52 101 41 40 31',10)
  p(grad(-46,65,'#fffae3','#ffe59b','#c27549'),'-54 -40H54L46 46Q44 70 0 66Q-44 70 -46 46Z')
  o('#fff9e8',0,-40,54,14);o('#b27851',0,-40,48,10);o('#eed197',0,-38,44,7)
  for(let x of [-32,26,31])o('#aa633a99',x,-31,3,7+x%5)
  p('#50908f','-46 45Q0 57 46 45',7)
  glasses(0,-4,t,a,-.06);p(ink,'-8 22q8 3 16 -2',2)
  pop()
 }
 pop()
}
function office(k,h,t,a=0,msg=false,wide=false){
 let night=h<6||h>=19,dusk=h<8||h>=16
 box(night?grad(-128,160,'#0b1832','#24385e','#8c5c76'):dusk?grad(-128,160,'#36456c','#da7469','#ffd38d'):grad(-128,160,'#5486ac','#9cd1ce','#ffe7ab'),0,-135,400,410)
 for(let j=0;j<69;j++)if(night)o('#ffebba',j*73%400,j*31%230-130,j%3?.7:1.35)
 glow(178,19,38);o(paper,178,19,13)
 if(night)o('#2b3c61',183,15,12)
 for(let j=0;j<19;j++){
  let x=j*23-7,y=23+sin(j*7)*24+j*11%27
  box(night?'#192743':'#466281',x,y,24,142)
  if(j%3===1){box(ink,x+7,y-10,4,10);box(ink,x+8,y-27,1,19);o(red,x+8,y-27,2)}
  for(let n=0;n<15;n++)box((n+j)%4?'#586687':gold,x+3+n%3*7,y+6+floor(n/3)*13,4,7)
 }
 for(let x of [0,70,245,396])box(ink,x,-140,8,300)
 box(ink,0,-45,400,7);box(ink,0,117,400,48)
 box('#865243',0,120,400,5)
 for(let j=0;j<11;j++)box(['#b84a42','#367577','#e0a24a'][j%3],j*11,100-j%4*7,10,60)
 box(grad(157,260,'#a56343','#d6965a','#864436'),0,157,400,105)
 for(let j=0;j<87;j++)box('#67303438',j*47%400,158+j*73%107,10+j%56,1)
 box('#472838',0,243,400,20);box('#f8aa63',0,243,400,3)
 // The lamp.
 o(ink,373,168,37,8)
 p(ink,'376 166L385 55L340 19',10);p(gold,'376 166L385 55L340 19',3)
 o(gold,384,54,9);o(ink,384,54,5)
 at(336,29,.28)
 p('#ffe28430','-37 12L-95 189H84L37 12Z')
 glow(0,26,96);o(paper,0,15,21,12)
 p('#164950','-43 13L-24 -15Q0 -32 25 -15L43 13Z')
 p('#439083','-38 8L-23 -12L4 -19L-18 8Z')
 box(gold,-43,9,86,5);pop()
 // Monitor and keyboard.
 box('#17293b',87,133,31,44);box(ink,54,169,99,9,4)
 box('#0d1a2c',13,41,184,116,8)
 box(grad(47,148,'#344c63','#192639'),20,48,170,94,4)
 p('#a7d7e30b','23 48H107L53 142H23Z')
 o('#8cddab',180,150,2)
 if(wide){
  text('Soy',105,87,30,151,paper,true)
  text('una planta.',105,122,34,153,paper,true)
 }else if(msg){
  glow(105,94,58);box(paper,77,74,56,39,3)
  p(wood,'77 75L105 97L133 75M78 111L96 91M132 111L114 91',2)
  o(red,133,74,10);o(paper,133,74,3)
 }
 at(34,134,-.13)
 box('#ffdb71',-4,-4,34,31)
 for(let j of [3,9,15])box('#9f7057',1,j,j===9?16:23,1.7)
 pop()
 at(52,188,.04)
 box(ink,-3,1,165,41,6);box('#aea999',-3,-4,165,40,5)
 for(let j=0;j<4;j++)for(let l=0;l<13;l++){
  box(j===2&&l===(k?2:10)&&a>.88?gold:'#fff0cc',l*12,j*9,10,7,1)
 }
 box('#fff0cc',40,26,73,8);pop()
 if(k){
  at(32,163,0,.32);plant(t,0,true);pop()
  at(32,160)
  p('#195244','0 0Q32 -21 36 '+(-12+40*a),3)
  leaf(36,-12+40*a,1.1+1.76*a,.35,'#639b44');pop()
 }
 worker(k,t,a)
 at(345,224,-.19);box('#603338',-31,-7,66,11,4);box(gold,-27,-7,13,11);pop()
}

function begin(g,z){c=g;at(0,0,0,z);c.lineCap=c.lineJoin='round'}
const seconds=12,sample=()=>['Sam',today(),next(today()),'',0,1]
function beats([name,a,b,,k]){
 let list=[]
 let rows=[name,fill('Fuera desde el {start}',{start:date(a,false,'short')}),
  fill('De regreso el {date}',{date:date(b,false,'short')}),identity[k]]
 let times=[3.1,4.1,5.6,7.6,10.4]
 rows.forEach((s,j)=>G.letters(s).forEach((ch,i,letters)=>{
  list.push([times[j]+(times[j+1]-times[j])*i/letters.length,ch,j])
 }))
 return list
}
function frame(g,t,v=sample(),keys){
 let w=g.canvas.width,h=g.canvas.height
 if(w>h){
  begin(g,w/400);office(0,21,1,.97,false,true)
 }else{
  let z=min(w/400,h/500)
  begin(g,z);box(ink,0,0,w/z,h/z)
  c.translate((w/z-400)/2,(h/z-500)/2)
  let typed=['','','',''],press=0
  for(let [time,ch,j] of keys||beats(v))if(t>=time){
   typed[+j]+=ch;press=max(press,1-(t-time)*13)
  }
  at(0,110)
  office(v[4],21,t,E((t-2)/1.2)*(.88+.12*press),t>1.1&&t<3.1)
  pop()
  box('#eec280',0,367,400,3)
  box(ink,0,370,400,130)
  for(let j=0;j<3;j++)text(typed[j],200,396+26*j,22,366,paper)
  text(typed[3],200,484,29,362,gold,true)
  if(t>=1.1&&!typed[0])box(gold,41,388,3,20)
 }
 pop()
}
function sound(rate,n,events){
 let buf=new AudioBuffer({length:rate*n,sampleRate:rate,numberOfChannels:1}),x=buf.getChannelData(0),seed=13
 for(let [start,f] of events){
  let bell=f>400
  for(let j=0,i=floor(start*rate);j<rate*(bell?1:.085)&&i+j<x.length;j++){
   let t=j/rate,y=2*PI*f*t
   let noise=(seed=seed*16807%2147483647)/1073741824-1
   x[i+j]+=2.4*min(1,t*500)*Math.exp(-t*(bell?6:58))*(bell?.08*(sin(y)+.23*sin(2.1*y)):.135*(sin(y)+noise*.56))
  }
 }
 return buf
}
function track(v){
 return sound(48000,seconds,[[1.1,620],[1.26,825],...beats(v).map(([t],j)=>[t,145+j%4*17])])
}

let movie,withSound
let v,received=false,size=1,file,job,ac,revision=0,copyTimer,raf,last,t=0,hit=-9,away=false,counts,period
const phase=()=>today()<v[1]?0:today()<v[2]?1:2
function hush(){G.close(ac);ac=null}
function click(){
 try{
  if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)()
  ac.resume().catch(()=>{})
  let s=ac.createBufferSource();s.buffer=sound(24000,.2,[[0,166],[.064,214]])
  s.connect(ac.destination);s.start()
 }catch{}
}
function paint(){
 if(away||job)return
 begin(C.getContext('2d'),C.width/400)
 let tap=calm.matches?0:E((t-hit)/.2)-E((t-hit-.23)/.24)
 office(M.hidden?v[4]:S.selectedIndex,new Date().getHours(),calm.matches?1:t,tap)
 pop()
}
function tick(){
 cancelAnimationFrame(raf)
 if(away||job)return
 let n=now();t+=min(.1,n-last);last=n
 paint()
 if(!calm.matches&&t-hit<.6)raf=requestAnimationFrame(tick)
}
function wake(){last=now();tick()}
function describe(k){
 C.setAttribute('aria-label',fill('una lámpara, un monitor en reposo y {staff}.',{staff:subjects[k]}))
}
function answer(j){
 if(phase()!==period){desk();return}
 let k=v[4],again=counts[j]++%2,idx=j===0?0:j===1?v[3]?2:4:2*j+2
 let s=answers[k][idx+again]
 if(!period&&j===0)s=again?'el escritorio entra de turno más tarde.':'todavía no empieza la ausencia.'
 H.textContent=fill(s,{date:date(v[2]),who:v[3]})
 H.scrollIntoView({block:'nearest'})
 hit=t;click();wake()
}
function desk(){
 M.hidden=true;$('#chat').hidden=false
 T.textContent=received?'haz el tuyo':'volver'
 let [name,a,b,who,k]=v
 period=phase();counts=[0,0,0,0];Q.replaceChildren()
 $('h1').textContent=period===2?fill('ya volvió {name}.',{name}):staff[k]
 $('#facts').textContent=period===2?'':period===0?
  fill('{name} estará fuera desde el {start} y volverá el {date}.',{name,start:date(a),date:date(b)})+
  (who?'\n'+fill('En caso de urgencia, favor de comunicarse con {who}.',{who}):''):facts(v)
 H.textContent=period===2?handover[k].join('\n'):short[k]
 R.hidden=period===2
 questions.forEach((q,j)=>{
  if(period===2)return
  let btn=document.createElement('button')
  btn.textContent=fill(q,{name});btn.onclick=()=>answer(j);Q.append(btn)
 })
 describe(k);wake()
}
R.onclick=()=>{
 if(phase()!==period){desk();if(R.hidden)return}
 G.bigger(mail(v))
 $('#bigger p').scrollTop=0
}

function draft(required=true,focus=required,handoverOK=false){
 let name=N.value.trim().replace(/ +/g,' '),who=U.value.trim().replace(/ +/g,' '),a=A.valueAsNumber/day,b=B.valueAsNumber/day
 let error=$('#error')
 let old=M.querySelector('[aria-invalid]')
 if(old){
  old.removeAttribute('aria-invalid')
  if(old===U)old.setAttribute('aria-describedby','cope')
  else old.removeAttribute('aria-describedby')
 }
 error.textContent=''
 function fail(el,s){
  el.parentElement.append(error)
  el.setAttribute('aria-invalid','true')
  el.setAttribute('aria-describedby','error')
  error.textContent=s
  if(focus)el.focus()
 }
 if(!valid(name,14)||required&&!name)return fail(N,'tu nombre · de 1 a 14 letras.')
 if(!int(a,0,2932895))return fail(A,'elige el primer día de ausencia.')
 if(!int(b,a+1,2932896))return fail(B,'elige una fecha de regreso posterior al primer día de ausencia.')
 if(!handoverOK&&b<=today())return fail(B,'elige una fecha de regreso posterior a hoy.')
 if(!valid(who,30))return fail(U,'escribe un nombre visible de hasta 30 letras o deja el campo en blanco.')
 return [name||'Sam',a,b,who,S.selectedIndex,size]
}
function fit(){
 if(M.hidden)return
 P.style.height='auto'
 P.style.height=P.scrollHeight+4+'px'
}
function resetCopy(){
 clearTimeout(copyTimer);K.textContent='copiar'
}
function change(){
 revision++;resetCopy();file=null;F.textContent=movie?'crear video':'en video'
 I.replaceChildren();L.hidden=true;L.value=''
 Array.from(Z.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===size))
 let d=draft(false)
 P.value=d?mail(d):''
 fit();describe(S.selectedIndex);wake()
}
function maker(){
 M.hidden=false;$('#chat').hidden=true
 $('h1').textContent='fuera de la oficina';T.textContent=received?'volver':'preguntar'
 change()
}
T.onclick=()=>{
 if(job)return
 if(M.hidden)return maker()
 if(!received){let d=draft(false,true,true);if(!d)return;v=d}
 desk()
}
staff.forEach(s=>S.add(new Option(s)))
sizes.forEach((s,j)=>{
 let b=document.createElement('button')
 b.textContent=s;b.onclick=()=>{size=j;change()};Z.append(b)
})
for(let el of [N,A,B,U,S])el.oninput=change
S.onchange=change
K.onclick=async()=>{
 let d=draft();if(!d)return
 let id=revision,s=mail(d)
 if(P.value!==s){P.value=s;fit()}
 try{
  await navigator.clipboard.writeText(s)
  if(id!==revision)return
  K.textContent='listo';clearTimeout(copyTimer);copyTimer=setTimeout(resetCopy,2500)
 }catch{
  if(id!==revision)return
  P.before($('#error'))
  P.focus();P.select();P.setSelectionRange(0,P.value.length)
  $('#error').textContent='selecciona la respuesta y elige «copiar».'
 }
}
$('#send').onclick=()=>{
 let d=draft(true,true,true);if(!d)return
 let h=G.write(d)
 if(h.length>4096){I.textContent='un poco más corto para que quepa en el enlace, por favor.';return}
 G.send(location.origin+'/es/outofoffice/you/#'+h,{info:I,box:L})
}
function load(){
 job?.abort();hush();file=null;revision++;I.replaceChildren();L.hidden=true;L.value=''
 $('#bigger[open]')?.close();received=false;$('#bad').textContent=''
 let d=sample();A.value=iso(d[1]);B.value=iso(d[2]);U.value=N.value='';S.selectedIndex=0;size=1
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let data=G.read()
  if(!check(data))throw 0
  v=data;received=true;desk();return
 }catch{$('#bad').textContent="falta parte del enlace. aquí tienes un ejemplo."}
 v=d;maker()
}
F.onclick=async()=>{
 if(job)return job.abort()
 let d=draft();if(!d)return
 if(file){
  let files=[file]
  try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
  let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  return
 }
 let work=job=new AbortController(),opt={width:864,height:1080,fps:30}
 let controls=[N,A,B,U,S,T,K,$('#send'),...Z.children]
 controls.forEach(x=>x.disabled=true)
 function finish(){
  if(job!==work)return
  job=null;controls.forEach(x=>x.disabled=false)
  F.textContent=file?'enviar o guardar':movie?'crear video':'en video'
  refresh()
 }
 work.signal.addEventListener('abort',finish,{once:true})
 hush();I.replaceChildren();L.hidden=true;F.textContent='parar · 0%'
 try{
  if(!movie){
   let m=await import('/weightless/movie.js')
   let plan=await m.canFilm({...opt,sound:{sampleRate:48000,numberOfChannels:1}})
   let audio=plan.ok
   if(!audio)plan=await m.canFilm({...opt,sound:false})
   if(!plan.ok)throw 0
   await document.fonts?.ready
   if(work.signal.aborted)return
   movie=m;withSound=audio
   if(plan.how!=='fast')return
  }
  let music=null
  if(withSound)try{music=track(d)}catch{}
  let keys=beats(d)
  let out=await movie.film({...opt,seconds,signal:work.signal,sound:music,bitrate:4200000,
   draw:(g,t)=>frame(g,t,d,keys),onProgress:x=>F.textContent='parar · '+Math.round(x*100)+'%'})
  if(!work.signal.aborted){
   file=new File([out.blob],'out-of-office.mp4',{type:'video/mp4'})
   if(!music)I.textContent='video sin sonido'
  }
 }catch{if(!work.signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{finish()}
}
function refresh(){
 if(away||job)return
 if(M.hidden&&phase()!==period){$('#bigger[open]')?.close();desk()}
 else wake()
}
G.nap(()=>{away=true;hush();cancelAnimationFrame(raf);job?.abort()},()=>{away=false;refresh()})
setInterval(refresh,30000)
calm.onchange=wake
addEventListener('resize',fit)
addEventListener('hashchange',load)
load()
document.fonts?.load('500 20px Jost').then(()=>{fit();paint()},paint)
window.OUTOFOFFICE={seconds,draw:(ctx,t)=>frame(ctx,t)}
})()
