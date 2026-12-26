/* Six quick either/ors answered by two people, and then both hands come down together. New pairs go at the end of the list, because links hold their numbers: pointcast.xyz/snap/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),el=$('canvas'),L=$('#l'),R=$('#r'),say=$('#say'),foot=$('footer'),who=$('#who'),send=$('#send'),film=$('#film'),hear=$('#hear'),again=$('#again'),info=$('#status'),box=$('#link'),
{PI,sin,cos,min,max,abs,round,exp}=Math,cl=x=>min(1,max(0,x)),ease=x=>1-(1-cl(x))**3,
ink='#312141',red='#f06243',gold='#ffcc62',milk='#fff2d9',art=PICTURES,
pairs=`0perro/2gato
7nieve/8sol
10barco/14tren
11ventana/12pasillo
1lluvia en el vidrio/3pájaros al amanecer
9trasnochar/8madrugar
17quedarme en casa/12escaparme
16acampar/17cabaña
15paseo en bici/44larga caminata
41casa del árbol/10casa flotante
24el libro/49la película
37doblar la rebanada/22cortarla
38helado suave/4pescado con papas
33sopa para mojar pan/36pan tostado para mojar
36primero mantequilla/6miel sin más
34recoger manzanas/39recoger calabazas
32glaseado/38chispas de colores
33cultivar tomates/40cultivar flores
36hornear pan/37lanzar la masa al aire
39pay de calabaza/32pastel de zanahoria
45piscina/10lago
4bucear con tubo/57volar una cometa
8al sol/41a la sombra
51fogata/59mirar las estrellas
7día de nieve/1día de lluvia
42hojas que crujen/7nieve recién caída
40primavera/42otoño
16en tienda de campaña/59a cielo abierto
45de un salto/44poco a poco
3pájaros al alba/5conejos al atardecer
50ojalá estuvieras aquí/49mira esto
21pintura fresca/23carboncillo
47saberme la letra/48saberme los acordes
20poner un estante/21pintar una pared
22cadenas de papel/18cajas de papel
24leer en silencio/47con música
50guardar la carta/40prensar la flor
49posar/5en pleno salto
48una guitarra/47toda la orquesta
24adivinar el final/9que me sorprenda
14tren con literas/13viaje por carretera
12hacer la maleta antes/58a última hora
11ir en avión/13ir en auto
15dos ruedas/13cuatro ruedas
14viajar en tren/10salir a navegar
16bosque adentro/8junto al mar
41sendero de montaña/45camino por la costa
17porche de entrada/40jardín de atrás
20caseta de herramientas/40invernadero
19cuarto secreto/41jardín secreto
0perros en el sofá/53perros en la cama
5conejo blanco/2gato negro
3oír un búho/59ver un meteoro
4bajo el agua/11sobre las nubes
0paseo por el lodo/1lluvia en la ventana
6miel/34mermelada
4pecera/40maceta en la ventana
3dar de comer a las aves/33regar las plantas
41trepar al árbol/42sentarme debajo
7hacer un fuerte/57atrapar el viento
47música en vivo/49noche de cine
48solo de guitarra/47solo de batería
43jugar/46llevar la cuenta
45salir al final/8llegar antes a la toalla
24una página más/53apagar la luz
49cine/53sofá
58poner la alarma/3despertar con los pájaros
53dormir hasta tarde/36pan tostado temprano
51chimenea/8sala soleada
1ventana abierta/53otra manta
56abrir despacio/22cortar el moño
18guardar la caja/56guardar la cinta
50mandar una nota/32llevar pastel
56sorpresa/58hacer un plan
23escribir al margen/50dejar una nota
24doblar la esquina/42usar una hoja
22cortar la cinta/18despegarla
49grabarlo/50anotarlo
48canciones de fogata/51cuentos de fogata
59estrella fugaz/9luna llena
54sombrero/1paraguas
7bajar en trineo/15bajar sin pedalear
17deshacer la maleta esta noche/12dejar todo en la maleta
30que me regalen calcetines/24que me regalen libros
52ropa tibia de la secadora/8ropa recién descolgada
30calcetines a juego/2a juego con el gato
21pintar el techo/40empapelar el cuarto
31corazones/59estrellas
40flores silvestres/41árboles de hoja perenne
9paseo a la luz de la luna/8paseo al amanecer
33salsa roja/37pizza blanca
38dos bolas de helado/32pastel de queso
36pan con ajo/37extra de queso
34crujiente de manzana/38helado
39tallarla/21pintarla
10remar/45dejarme llevar
23hacer una lista/12improvisar
58cinco minutos más/3arriba con los pájaros
17mesa de la cocina/53desayuno en la cama
51luz cálida/59guirnalda de luces`.split('\n').map(s=>s.split('/').map(v=>[parseInt(v),v.replace(/^\d+/,'')])),
lines=["ni una. no hay que compartir la última rebanada.","una. esa la hacemos dos veces.","dos. hay cuatro temas pendientes.","tres y tres. un caos muy ordenado.","cuatro. hablemos de las otras dos.","cinco. queda una discusión buenísima.","seis. mejor pedir dos de todo."],
times=[.3,1.88,3.29,4.54,5.65,6.65,7.6],seconds=10,
still=matchMedia('(prefers-reduced-motion:reduce)')
function picture(c,i,x,y,w){
 c.save();c.translate(x-w/2,y-w/2);c.scale(w/24,w/24)
 c.fillStyle=red;c.strokeStyle=ink;c.lineWidth=1.43;c.lineJoin=c.lineCap='round'
 c.fill(art[i][2]);c.stroke(art[i][3]);c.restore()
}
let ids,A,B,a,b,n,mode,time,then,raf,flight,bad,file,busy,ac,cloth,cache={},voices=new Set
const pair=i=>pairs[ids[i]],bit=(x,i)=>x>>i&1,same=i=>bit(A,i)==bit(B,i),
score=()=>ids.filter((_,i)=>same(i)).length,
url=x=>location.origin+'/es/snap/you/#'+GIFT.write(x),
clean=x=>GIFT.letters(x.slice(0,160).replace(/[\u0000-\u001f\u202a-\u202e]/g,'').trim()).slice(0,16).join(''),
valid=x=>Number.isInteger(x)&&x>=0&&x<64
function choose(){
 let pool=pairs.map((_,i)=>i).filter(i=>!ids?.includes(i)),out=[]
 while(out.length<6){
  let k=pool[Math.floor(Math.random()*pool.length)]
  out.push(k)
  pool=pool.filter(j=>pairs[j].every(([x])=>pairs[k].every(([y])=>x!=y)))
 }
 return out
}
function start(){
 stop();fresh();cache={};returned=bad=false;who.value=a=b='';A=null;B=n=0;ids=choose()
 try{
  let v=location.hash?GIFT.read():location.pathname.includes('/you/')?null:[]
  if(!Array.isArray(v)||![0,3,5].includes(v.length))throw 0
  if(v.length){
   let [p,x,s,y,t]=v
   if(!Array.isArray(p)||p.length!=6||!p.every(i=>Number.isInteger(i)&&pairs[i])||new Set(p.flatMap(i=>pairs[i].map(q=>q[0]))).size!=12)throw 0
   if(!valid(x)||typeof s!='string'||v.length==5&&(!valid(y)||typeof t!='string'))throw 0
   ids=p;A=x;a=clean(s)
   if(v.length==5){returned=true;B=A;b=a;A=y;a=clean(t);return reveal()}
  }
 }catch{bad=true}
 stage(0)
}
function noise(k,r){
 let z=72,d=new Float32Array(r*.32),f=0
 for(let i=0;i<d.length;i++){
  let t=i/r,x=(z=z*16807%2147483647)/1073741824-1
  f+=.32*(x-f)
  let y=t-[.035,.012,.17][k],h=max(0,y)
  d[i]=min(1,t*2200)*(f*.24*exp(-(k==2?12:24)*t)+(y>0?min(1,y*2600)*(
   (k==1?.75:.47)*(x-f)*exp(-(k==1?230:120)*h)+.28*sin(h*(k==1?10300:1370)*exp(-8*h))*exp(-68*h)+
   .48*f*exp(-32*h)+.16*sin(h*594)*exp(-35*h)):0))
 }
 return d
}
function sound(r=48000){
 let buf=new AudioBuffer({length:r*seconds,sampleRate:r,numberOfChannels:2}),d=noise(0,r),s=noise(1,r)
 ids.forEach((_,i)=>{
  let t=times[i],g=times[i+1]-t
  for(let j of [0,1]){
   let x=buf.getChannelData(j)
   function add(a,u,v){let k=round((t+u*g)*r);for(let y of a)x[k++]+=y*v}
   add(d,.27,j?.32:.83)
   add(d,.348,j?.83:.32)
   if(same(i))add(s,.49,.94)
  }
 })
 return buf
}
let slap=new AudioBuffer({length:14112,sampleRate:44100,numberOfChannels:1})
slap.copyToChannel(noise(2,44100),0)
function listen(){
 ac??=new AudioContext()
 ac.onstatechange=sync
 ac.resume().catch(()=>{})
}
function stop(){for(let v of voices)v.stop();voices.clear()}
function play(d,offset=0){
 if(!ac)return
 if(d==slap&&ac.state!='running'){
  let t=now()
  ac.resume().then(()=>{
   if(ac.state=='running'&&!document.hidden&&now()-t<.1)play(d)
  }).catch(()=>{})
  return
 }
 let s=ac.createBufferSource();s.buffer=d;s.connect(ac.destination);s.start(0,offset)
 voices.add(s);s.onended=()=>voices.delete(s)
}
function felt(w,h){
 if(cloth?.width==w&&cloth.height==h)return cloth
 if(cloth)cloth.width=0
 cloth=document.createElement('canvas');cloth.width=w;cloth.height=h
 let c=cloth.getContext('2d'),g=c.createRadialGradient(w*.18,h*.19,0,w*.38,h*.37,max(w,h)*.77),z=99,f=()=> (z=z*16807%2147483647)/2147483647
 g.addColorStop(0,'#368575');g.addColorStop(.6,'#15594e');g.addColorStop(1,'#082d2b')
 c.fillStyle=g;c.fillRect(0,0,w,h)
 for(let i=0;i<w*h/12;i++){
  c.fillStyle=i%2?'#fff2ce12':'#001b222a'
  c.fillRect(f()*w,f()*h,1+f()*3,1)
 }
 return cloth
}
const scale=(w,h)=>min(w/384,h/530,4)
function draw(c,t,w,h,m=2){
 let u=scale(w,h),p=m>=2
 c.save();c.imageSmoothingQuality='high';c.drawImage(felt(w,h),0,0);c.translate(w/2,h/2);c.scale(u,u)
 function text(s,x,y,z,color=milk,width=355,bold=500){
  c.font=bold+' '+z+'px Jost,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.direction=GIFT.way(s)
  c.fillText(s,x,y,width)
 }
 function line(x,y,a,b,f=gold,l=2){
  c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=f;c.lineWidth=l;c.stroke()
 }
 function rays(x,y,r){
  for(let j=0;j<12;j++){
   let a=j*PI/6
   line(x+r*cos(a),y+r*sin(a),x+(r+15)*cos(a),y+(r+15)*sin(a),gold,4)
  }
 }
 function card(q,x,y,k=1,angle=0,flip=1,j=0){
  if(k<.005)return
  c.save();c.translate(x,y);c.rotate(angle);c.scale(k*max(.03,abs(flip)),k)
  let back=!q||flip<0,key=back?'back':q[0]+'-'+j
  if(!cache[key]){
   let old=c,o=cache[key]=document.createElement('canvas')
   o.width=400;o.height=540;c=o.getContext('2d')
   c.scale(2.5,2.5);c.translate(80,108)
   let col=back?'#432857':milk,edge=back?'#ffb39c':j?'#ba4135':'#066557'
   function rect(d,f){
    c.beginPath();c.roundRect(d-80,d-108,160-2*d,216-2*d,max(1,14-d*.65))
    if(d){c.strokeStyle=f;c.lineWidth=d==7?2:1;c.stroke()}
    else{c.fillStyle=f;c.fill()}
   }
   rect(0,col);rect(7,edge)
   if(back){
    rect(11,edge)
    for(let r=-4;r<=4;r++)for(let l=-2;l<=2;l++){
     let a=l*25,b=r*20
     line(a-8,b,a,b-8,edge,1);line(a,b-8,a+8,b,edge,1)
     line(a+8,b,a,b+8,edge,1);line(a,b+8,a-8,b,edge,1)
    }
    c.beginPath();c.arc(0,0,38,0,PI*2);c.fillStyle=gold;c.fill()
    text('iguales',0,-2,25,ink,68,700)
   }else{
    for(let d of [-1,1]){
     c.save();c.rotate(d<0?PI:0)
     text('✦',-56,-82,17,edge);c.restore()
    }
    picture(c,q[0],0,-19,94)
    let s=q[1],i=s.indexOf(' ',2)
    if(s.length>10&&i>0){
     text(s.slice(0,i),0,49,21,ink,133)
     text(s.slice(i+1),0,72,21,ink,133)
    }else text(s,0,60,23,ink,133)
   }
   c=old
  }
  c.shadowColor='#021813bb';c.shadowBlur=13*u*k;c.shadowOffsetY=11*u*k;c.shadowOffsetX=4*u*k
  c.drawImage(cache[key],-80,-104,160,216)
  c.shadowColor='transparent';c.fillStyle='#2b102d66'
  c.beginPath();c.roundRect(-80,-104,160,216,14);c.fill()
  c.drawImage(cache[key],-80,-108,160,216)
  c.restore()
 }
 if(!p){
  for(let d of [-1,1])for(let j=-1;j<=1;j++)line(94*d,-196+j*8,(114-abs(j)*6)*d,-196+j*15,gold,3)
  text('iguales',2,-196,67,'#10332e',200,700)
  text('iguales',0,-200,67,milk,200,700)
  text(bad&&!n?"falta parte del enlace. igual hay regalo.":m?'quien lo recibe elige antes de ver tus respuestas.':A==null?'¿cuál?':(a||'alguien')+' ya eligió. te toca.',0,-135,18)
  if(m){
   for(let i=0;i<6;i++)card(null,(i-2.5)*34,15+abs(i-2.5)*10,.92,(i-2.5)*.16)
  }else{
   let f=flight&&!still.matches?cl(t/.19):1
   if(n<6)for(let j of [0,1]){
    let d=j*2-1
    for(let k=2;k;k--)card(null,d*(89+k*2),k*3,.97,d*(.045+k*.025))
    card(pair(n)[j],d*89,12*(1-ease(f)),.98,d*.048,1,j)
   }
   for(let i=0;i<n-(f<1);i++)card(null,(i-2)*7,164,.36,(i-2)*.08)
   if(f<1){
    let j=bit(B,n-1),d=j*2-1,e=f*f
    card(pair(n-1)[1-j],-d*(89+250*f),-60*f,.98,-d*(.05+f*.5),1,1-j)
    card(pair(n-1)[j],d*89*(1-e),164*e-30*sin(PI*f),.98-.62*e,d*.16*sin(PI*f),cos(PI*f),j)
   }
   if(!n)text('toca una de cada par',0,157,19,milk)
   for(let j=0;j<6;j++)text('◆',(j-2.5)*20,225,11,j<n?gold:'#fffa')
  }
 }else{
  text(a||'esa persona',-114,-222,20,milk,130);text(b||'tú',114,-222,20,milk,130)
  text('iguales',0,-225,30,gold,87,700)
  for(let i=0;i<6;i++){
   let f=cl((t-times[i])/(times[i+1]-times[i]))
   if(!f)break
   if(still.matches&&m==3)f=1
   let k=ease((f-.69)/.31),x=(i%2-.5)*183*k,y=(Math.floor(i/2)-1)*116*k,z=1-.54*k,hit=same(i)
   if(i&&k<1){
    c.globalAlpha=.68*(1-k)*cl(f*6)
    let g=c.createLinearGradient(0,-205,0,205) // the table goes dim behind the next two, with no hard edge
    ;[0,1,1,0].forEach((o,j)=>g.addColorStop([0,.17,.83,1][j],o?'#052b26':'#052b2600'))
    c.fillStyle=g;c.fillRect(-w/u,-205,2*w/u,410);c.globalAlpha=1
   }
   if(hit&&f>.47&&f<.72)rays(0,0,122+70*(f-.47))
   for(let j of [0,1]){
    let d=2*j-1,e=ease((f-.075*j)/.31),s=hit?cl((f-.34)/.16):0
    card(pair(i)[bit(j?B:A,i)],x+d*z*(89+(w/u/2+60)*(1-e)-82*s),y+d*6*z-40*sin(e*PI),z*(1+.08*sin(s*PI)),d*(.09+(1-e)*.38),-cos(PI*e),j)
   }
  }
  if(t>=times[6]){
   text(score()+' de seis',0,184,19,gold)
   let s=lines[score()],i=s.indexOf('.')+1
   text(s.slice(0,i),0,211,21);text(s.slice(i),0,235,19)
  }
 }
 c.restore()
}
window.SNAP={seconds,draw,sound}
const now=()=>performance.now()/1000
function paint(){
 if(busy||document.hidden)return
 draw(el.getContext('2d'),time,el.width,el.height,mode)
}
function size(){
 if(busy)return
 let w=el.clientWidth,h=el.clientHeight,d=min(2,devicePixelRatio),u=scale(w*d,h*d)/d
 el.width=round(w*d);el.height=round(h*d)
 ;[L,R].forEach((e,j)=>Object.assign(e.style,{left:w/2+(j*178-169)*u+'px',top:h/2-108*u+'px',width:160*u+'px',height:216*u+'px'}))
 paint()
}
function stage(m){
 hear.hidden=m!=3||!!ac
 mode=m;flight=false;time=m==4?seconds:0
 halt()
 foot.hidden=m!=1&&m!=4
 L.hidden=R.hidden=m!=0
 again.hidden=film.hidden=m==1
 who.hidden=send.hidden=m==4&&returned
 send.textContent=m==1?'envíaselo a alguien':a?'dile a '+a:'enviar resultados'
 again.textContent='volver a ver'
 hear.textContent='repetir con sonido'
 if(!m)labels()
 el.tabIndex=m==4?0:-1
 if(m==4)say.textContent=summary()
 size()
}
function summary(){
 return (a||'esa persona')+' / '+(b||'tú')+'\n'+ids.map((_,i)=>pair(i)[bit(A,i)][1]+' / '+pair(i)[bit(B,i)][1]).join('\n')+'\n'+lines[score()]
}
el.onclick=()=>{if(mode==4)GIFT.bigger(summary())}
el.onkeydown=e=>{if(e.key=='Enter')el.click()}
function labels(){
 for(let j of [0,1])[L,R][j].setAttribute('aria-label',pair(n)[j][1])
 say.textContent=(n+1)+' de seis. '+pair(n).map(x=>x[1]).join(' o ')
}
function tick(){
 if(busy||document.hidden)return
 time=now()-then
 if(flight&&time>=.19){
  flight=false
  if(n==6)return A==null?stage(1):reveal()
 }
 if(mode==3&&time>=times[6])return stage(4)
 if(still.matches){
  if(mode==3)paint()
  if(flight||mode==3)timer=setTimeout(tick,flight?200:1000*(times.find(t=>t>time)-time)+8)
 }else{
  paint()
  if(flight||mode==3)raf=requestAnimationFrame(tick)
 }
}
function halt(){cancelAnimationFrame(raf);clearTimeout(timer)}
function run(){
 halt();then=now();tick()
}
function pick(j){
 if(mode||n>=6)return
 listen();play(slap)
 B|=j<<n++
 if(n<6)labels()
 flight=true
 if(still.matches)time=.24,paint()
 run()
}
;[L,R].forEach((e,j)=>{
 let hand
 e.onpointerdown=p=>{hand=p.isPrimary&&(!flight||now()-then>.09)?n:-1}
 e.onclick=p=>{
  if(!p.detail||hand==n)pick(j)
 }
})
function reveal(){
 stage(3);stop()
 if(ac)play(sound())
 run()
}
hear.onclick=()=>{listen();GIFT.loud(true);frozen=false;reveal()}
again.onclick=()=>{listen();reveal()}
function fresh(){
 file=null;film.textContent='en video';info.textContent='';box.hidden=true
}
who.oninput=()=>{
 let s=GIFT.letters(who.value)
 if(s.length>16)who.value=s.slice(0,16).join('')
 b=clean(who.value);fresh();paint()
}
send.onclick=()=>GIFT.send(url(A==null?[ids,B,b]:[ids,A,a,B,b]),{info,box})
$('#new').onclick=()=>{
 history.replaceState(null,'',url([]));start()
}
let timer,record,returned=false,opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>{
 record=(await m.canFilm({...opt,sound:true})).ok?m.film:null
}).catch(()=>record=null)
film.onclick=async()=>{
 if(file){
  let x={files:[file]}
  if(navigator.canShare?.(x))return navigator.share(x).catch(()=>{})
  let a=document.createElement('a')
  a.href=URL.createObjectURL(file);a.download=file.name;a.click()
  return setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
 if(!record)return info.textContent=record===null?'aquí no hay video. el enlace sigue funcionando.':'un segundo y prueba otra vez'
 stop()
 for(let [k,o] of Object.entries(cache)){
  if(k!='back'&&!ids.some((_,i)=>[A,B].some((x,j)=>k==pair(i)[bit(x,i)][0]+'-'+j))){
   o.width=0;delete cache[k]
  }
 }
 busy=foot.inert=true;info.textContent=''
 try{
  let m=await record({...opt,seconds,sound:sound(),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>film.textContent=round(100*p)+'%'})
  file=new File([m.blob],'snap.mp4',{type:'video/mp4'})
  film.textContent='enviar o guardar'
 }catch{film.textContent='en video';info.textContent='prueba otra vez sin cerrar esta pestaña'}
 finally{busy=foot.inert=false;size()}
}
let away=false,frozen=false
function sync(){
 if(away||document.hidden||ac&&ac.state!='running'){
  stop()
  if(mode==3){halt();frozen=true;hear.hidden=false}
  if(!away&&!document.hidden)ac?.resume().catch(()=>{})
 }else if(frozen&&mode==3){
  frozen=false;hear.hidden=!!ac;then=now()-time;tick()
  if(ac&&mode==3){
   let d=sound(),from=seconds
   ids.forEach((_,i)=>{
    for(let f of same(i)?[.27,.348,.49]:[.27,.348]){
     let t=times[i]+f*(times[i+1]-times[i])
     if(t>=time)from=min(from,t)
    }
   })
   for(let j of [0,1])d.getChannelData(j).fill(0,0,round(from*d.sampleRate))
   play(d,time)
  }
 }
}
GIFT.nap(()=>{away=true;halt();sync()},g=>{
 away=false;then+=g;size();sync()
 if(flight)tick()
})
new ResizeObserver(size).observe($('main'))
function fit(){
 let v=window.visualViewport
 if(!v||v.scale>1.05)return
 document.body.style.height=v.height+'px'
 let e=document.activeElement
 if(e==who||e==box){
  let r=e.getBoundingClientRect()
  if(r.top<v.offsetTop||r.bottom>v.offsetTop+v.height)e.scrollIntoView({block:'center'})
 }
}
for(let k of ['resize','scroll'])window.visualViewport?.addEventListener(k,fit)
foot.addEventListener('focusin',()=>requestAnimationFrame(fit))
window.onhashchange=()=>location.reload()
document.fonts.load('500 22px Jost').then(()=>{cache={};size()})
start()
})()
