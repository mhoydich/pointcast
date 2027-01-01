/* A New Year’s Eve countdown for people who go to bed early: children first, then grandparents, and anybody with a flight. Somebody chooses when midnight is and writes up to six names, and everybody with the link gets to twelve in the same second. It can be an early one, at any time, or a real one: seven in the evening in New York is midnight in London and Accra, and half past seven in Madrid is midnight in Mumbai. An old gold clock is brought down to twelve by a small bat in a nightcap, who hangs from the minute hand and works for biscuits. Ten enormous numbers, twelve bells, the windows across the street, the names in lights, and then it’s bed. There’s a practice, a way for a grown-up to bring midnight forward, and a certificate for the fridge that says they stayed up until midnight. The moment and the names are in the link and nowhere else: pointcast.xyz/early/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('#maker'),Q=$('#sooner'),P=$('#paper'),A=$('#go'),B=$('#try'),V=$('#sound'),F=$('#full'),U=$('#use'),L=$('#link'),I=$('#status'),N=$('textarea'),H=$('#hour'),J=$('#day'),R=$('#real'),Z=$('#place'),W=$('#warn'),Y=$('#say'),root=document.documentElement,
{PI,sin,cos,min,max,abs,floor,ceil,exp}=Math,T=2*PI,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>Date.now()/1000,calm=matchMedia('(prefers-reduced-motion: reduce)'),
pad=x=>String(x).padStart(2,'0'),local=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-'),
date=s=>new Date(s+'T12:00').toLocaleDateString('es-MX',{dateStyle:'long'}).toLowerCase(),
zones=('Europe/London Africa/Accra Europe/Paris Europe/Madrid Europe/Athens Africa/Cairo Africa/Nairobi Europe/Istanbul Asia/Tehran Asia/Dubai Asia/Kabul Asia/Karachi Asia/Kolkata Asia/Kathmandu Asia/Dhaka Asia/Yangon Asia/Bangkok Asia/Shanghai Asia/Singapore Asia/Tokyo Asia/Seoul Australia/Eucla Australia/Darwin Australia/Adelaide Australia/Brisbane Australia/Sydney Australia/Lord_Howe Pacific/Noumea Pacific/Fiji Pacific/Auckland Pacific/Tongatapu Pacific/Chatham Pacific/Apia Pacific/Kiritimati Pacific/Pago_Pago Pacific/Honolulu Pacific/Marquesas America/Anchorage America/Adak Pacific/Gambier Pacific/Pitcairn America/Los_Angeles America/Phoenix America/Denver America/Chicago America/Guatemala America/New_York America/Bogota America/Puerto_Rico America/Halifax America/Caracas America/St_Johns America/Sao_Paulo America/Noronha Atlantic/Azores Atlantic/Cape_Verde').split(' '),
city=z=>({'Atlantic/Azores':'las Azores','Atlantic/Cape_Verde':'Cabo Verde','Pacific/Pago_Pago':'Pago Pago','America/Bogota':'Bogotá','Asia/Kolkata':'Bombay','America/Puerto_Rico':'San Juan','America/St_Johns':'San Juan de Terranova','America/Sao_Paulo':'São Paulo','America/Noronha':'Fernando de Noronha'}[z]||z.split('/')[1].replaceAll('_',' ')),
fmt=z=>{
let make=timeZone=>new Intl.DateTimeFormat('es-MX',{timeZone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
try{return make(z)}catch(e){
let old={'Asia/Kolkata':'Asia/Calcutta','Asia/Kathmandu':'Asia/Katmandu','Asia/Yangon':'Asia/Rangoon'}[z]
if(!old)throw e
return make(old)
}
},
valid=a=>Array.isArray(a)&&a.length==4&&Number.isSafeInteger(a[0])&&a[0]>0&&a[0]%60==0&&a[0]<253402214400&&typeof a[1]=='string'&&(!a[1]||zones.includes(a[1])&&fmt(a[1]).format(a[0]*1000)=='00:00')&&typeof a[2]=='string'&&/^\d{4}-\d\d-\d\d$/.test(a[2])&&new Date(a[2]).toISOString().slice(0,10)==a[2]&&abs(Date.parse(a[2])/1000-a[0])<140400&&Array.isArray(a[3])&&a[3].length<=6&&a[3].every(s=>typeof s=='string'&&s.trim()&&s.length<=500&&!/[\p{Cc}\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=48)&&G.write(a).length<=4096
let d=new Date()
if(d.getMonth()==11)d.setDate(31)
d.setHours(19,30,0,0)
if(+d<=Date.now()){
let next=new Date(ceil((Date.now()+600000)/900000)*900000)
if(d.getMonth()==11&&local(next)!=local(d))d.setHours(23,59)
else d=next
}
H.value=pad(d.getHours())+':'+pad(d.getMinutes())
let gift=[+d/1000,'',local(d),[]]
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!valid(a))throw 0
gift=a
}catch{$('#bad').textContent="falta parte del enlace. aquí tienes otro reloj."}
function slots(day){
let list=[],t=Date.parse(day+'T17:00'),last=Date.parse(day+'T22:00')
if(Number.isFinite(t))for(let z of zones)try{
let f=fmt(z)
for(let u=t;u<=last;u+=9e5)if(f.format(u)=='00:00')list.push([u,z])
}catch{}
return list.sort((a,b)=>a[0]-b[0])
}
function places(){
let prior=Z.value.split(' ')[1],clock=fmt()
Z.replaceChildren()
for(let [u,z] of slots(J.value))Z.add(new Option(clock.format(u)+' · '+city(z),u/1000+' '+z,false,z==prior))
if(prior&&!Z.value.endsWith(' '+prior))Z.selectedIndex=-1
}
function draft(){
let [t,z]=R.checked?Z.value.split(' '):[Date.parse(J.value+'T'+H.value)/1000,'']
let a=[+t,z,J.value,N.value.split('\n').map(x=>x.trim()).filter(Boolean)]
if(!/^\d{4}-\d\d-\d\d$/.test(J.value)||R.checked&&local(new Date(+t*1000))!=J.value||!R.checked&&(!isFinite(t)||!H.value||fmt().format(t*1000)!=H.value)||!valid(a)){I.textContent='revisa la hora y la fecha. hasta seis nombres de 48 letras cada uno.';return}
if(+t<=now()){
fresh()
I.textContent='esa medianoche ya pasó. '
let d=new Date(),clock=fmt(),next
d.setHours(12,0,0,0)
for(let i=0;i<3&&!next;i++,d.setDate(d.getDate()+1)){
let day=local(d)
if(z)next=slots(day).find(([u,c])=>u>Date.now()&&c==z)
else{
let u=Date.parse(day+'T'+H.value)
if(u>Date.now()&&clock.format(u)==H.value)next=[u,'']
}
}
if(!next){I.append('elige otra hora u otra ciudad.');return}
let [u,c]=next,day=local(new Date(u)),b=document.createElement('button')
b.textContent='prueba con '+date(day)+' · '+clock.format(u)+(c?' · '+city(c):'')
b.onclick=()=>{
J.value=day
if(c){places();Z.value=u/1000+' '+c}
fresh();U.focus()
}
I.append(b);b.focus()
return
}
return a
}
const ink='#111334',plum='#39254d',gold='#ffbf58',milk='#fff0bc',red='#d84045'
let c
function at(x,y,a=0,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)}
function end(){c.restore()}
function box(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function o(f,x,y,w,h=w,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,T);c.fillStyle=f;c.fill()}
function p(f,s,w){
let l=new Path2D('M'+s)
if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(l)}else{c.fillStyle=f;c.fill(l)}
}
function grad(y,h,...a){
let g=c.createLinearGradient(0,y,0,h)
a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function txt(s,x,y,n,w,f=milk,font='500'){
c.fillStyle=f;c.textAlign='center';c.direction=G.way(s)
c.font=font+' '+n+'px '+(font=='italic'?'Georgia,serif':'Jost,system-ui')
c.fillText(s,x,y,w)
}
function star(x,y,r,f=milk){
at(x,y,0,r);p(f,'0 -1Q.12 -.1 .8 0Q.1 .09 0 1Q-.1 .1 -.8 0Q-.1 -.1 0 -1');end()
}
function cookie(x,y,r){
at(x,y,.4,r/10);o('#874528',0,2,10);o('#efa451',0,0,10);o('#ffcf7b',0,-1,8)
for(let j=0;j<6;j++)o('#7e3d34',sin(j*5)*5,cos(j*5)*5,1.4)
end()
}
function bat(x,y,s,t,j){
at(x,y,.09*sin(t*2),s)
for(let i of [-1,1]){
at(0,0);c.scale(i,1)
p('#171029','17 -3Q30 -31 66 -31Q53 -4 64 12Q43 3 43 24Q27 16 16 35Z')
p('#584175','19 1Q34 -24 61 -28Q47 -10 58 7Q41 -1 40 18Q28 12 20 25Z')
p('#9573ad','22 10Q39 -16 60 -26Q40 -9 40 17',1.6)
o(ink,18,-19,11,21,.52);o('#ef807e',19,-22,6,13,.52);end()
}
o(ink,0,14,25,25);o('#795587',0,15,19,21)
o(ink,0,0,31,25);o('#594273',0,1,28,22)
for(let i of [-1,1]){
o('#e97c83',i*18,8,6,3)
o('#a780a8',i*13,27,6,4)
if(j||t%5>4.8)p(ink,(i*12-6)+' 0q6 6 12 0',3)
else{o(milk,i*12,0,8,9);o(ink,i*11,0,6,8);o('white',i*11-2,-3,2.4)}
}
o('#281634',0,10,4,2+max(0,j)*7);o('#ff9d91',0,5,4,2.7)
p(red,'-25 -15Q-9 -55 33 -36L46 -14Q25 -29 21 -17Z')
p('#ff8d5b','-12 -32Q5 -41 18 -33L7 -20H0Z')
p(milk,'-25 -17Q-5 -23 22 -17',8);o(milk,45,-14,8);star(21,-32,5)
end()
}
function town(t,u,w){
box(grad(0,460,'#0b1230','#223270','#81476d','#ff9562'),-w,-5,w*2,510)
for(let i=0;i<145;i++){
let x=i*149%1343-670,y=i*i*19%388
if(i%6)o('#ffdca6aa',x,y,.7+i%3*.31)
else star(x,y,4+sin(i+t))
}
at(-w+44,51,-.3);p(milk,'14 10A18 18 0 1 1 -7 -17Q-13 12 14 10');end()
for(let i=-14;i<15;i++){
let h=394+abs(i*23%50)
at(i*52,h)
box(ink,-26,0,53,124);box(['#345177','#944556','#357482','#733557'][abs(i)%4],-25,2,49,115)
box(ink,10,-29,8,23);p(ink,'-30 2L0 -24L30 2Z');p('#eabfae','-29 0L0 -24L29 0',3)
for(let j=0;j<6;j++){
let x=j%2*21-16,y=10+floor(j/2)*26,on=(i*5+j)%7==0
box(ink,x,y,12,18)
c.globalAlpha=on?1:E((u-((i+14)*7+j*11)%32*.4)*2)
box(j%3?gold:milk,x+1,y+1,10,16)
c.globalAlpha=1;box(plum,x+5,y,1,17);box(plum,x,y+7,12,1)
}
end()
}
}
function dial(t,u,names,still,heading){
let m=min(0,still?floor(u/60)*60:u)/3600*T,h=m/12,last=u>=-10,party=u>=0
at(0,215)
o('#24183388',3,10,188)
o('#99542e',0,0,190)
o(grad(-185,184,'#ffda85','#ac592c','#ffe29d','#df8031'),0,0,186)
o(ink,0,0,178);o(gold,0,0,164);o(grad(-160,150,'#214967','#10294d','#111733'),0,0,161)
for(let i=0;i<60;i++){
at(0,0,i*T/60)
o(i%5?'#ec954e':milk,0,-171,i%5?1.4:3)
box(gold,-1,-158,2,i%5?5:11)
if(!last&&i%5==0){
at(0,-128,-i*T/60)
txt(String(i/5||12),0,10,31,48,milk,'600');end()
}
end()
}
if(!last){
o('#ffd78755',0,0,103);o('#142946',0,0,101)
for(let i=0;i<12;i++){
at(0,0,i*T/12);star(0,-91,5,gold);end()
}
for(let a of [h,m]){
at(0,0,a,a==h?.65:1)
p(gold,'0 -119L9 -88L4 -72L3 27L0 40L-4 27L-4 -72L-9 -88Z')
p(milk,'0 -107L2 7',2);o(ink,0,-86,4)
end()
}
o('#963a39',0,0,12);o(gold,0,0,8);o(milk,-2,-2,3)
let x=sin(m)*106,y=-cos(m)*106
at(x,y)
p(gold,'-8 0Q-8 -8 -3 -4L-5 28M6 0L7 28',2)
bat(0,40,.61,t,0);end()
}else if(!party){
txt(String(ceil(-u)),0,87,260,268,milk,'600')
bat(105,123,.89,t,0)
}else{
let focus=names.length&&u>=2&&u<26
let a=focus?G.fold(names[floor((u-2)*names.length/24)],12,4):names.length?names:['feliz medianoche']
let n=a.length,l=min(82,216/n)
txt(heading,0,-113,19,159,gold)

for(let i=0;i<n;i++){
let y=(i-(n-1)/2)*l
c.shadowColor='#ffb436';c.shadowBlur=9
txt(a[i],0,y+.31*l,.88*l,278-.74*abs(y),milk,'600')
c.shadowBlur=0
}
star(0,128,10,gold)
bat(77,158,1.12,t,still||u>=28?-1:E(u-24)*(1-E(u-27)))
cookie(76,189,13)
}
end()
}
function scene(ctx,a,u,film=false){
c=ctx
let {width:w,height:h}=c.canvas
if(!w||!h)return
let z=min(w/400,h/500),r=w/z/2,still=!film&&calm.matches,t=still?0:u+1e6
at(w/2,h/2,0,z);c.translate(0,-250);c.lineCap=c.lineJoin='round'
box('#0b102b',-r,-h/z,2*r,3*h/z)
town(t,still&&u>=0?20:u,r)
at(0,14)
o(gold,0,1,14);o(ink,0,1,10);box('#bd6c30',-16,9,32,17)
for(let i of [-1,1]){
at(i*32,23,i*.34)
p(gold,'0 4Q-18 -22 -39 -9Q-52 4 -30 10Q-40 -3 -26 -4Q-13 -4 -6 13Z')
end()
}
end()
let year=Number(a[2].slice(0,4))
dial(t,u,a[3],still,a[2].endsWith('-12-31')?String(year+1):'medianoche')
if(u>=-3600){
p(ink,'-146 458H146L127 486H-127Z')
p(gold,'-142 463H142L126 483H-126Z',2)
for(let i=0;i<(u<0?12:11)&&i<=12+u/300;i++)cookie((i-5.5)*21,473,9)
}
if(film&&a[1]&&u>=0){
box(ink,-153,414,306,36)
txt('medianoche en '+city(a[1]),0,439,22,292)
}
if(u>=0){
for(let i=0;i<128;i++){
let v=(i*.237+(still?0:u*.18))%1,x=(i*73%(r*2))-r+8*sin(v*12+i),y=v*530-15
if(!still&&(v>u*.18||u>19+v*5.56)||x*x+(y-215)**2<150**2)continue
at(x,y,i+v*9);box([gold,red,milk,'#46c9bf'][i%4],-2,-5,4,10);end()
}
}
end()
}
// A pair of clock bells. One track, scheduled before the first stroke.
function bells(film=false){
let r=film?48000:24000,b=film?new AudioBuffer({sampleRate:r,length:r*14}):ac.createBuffer(1,r*22,r),x=b.getChannelData(0)
let tones=new Map()
function ring(s,f,g){
let k=Math.round(s*r),tone=tones.get(f)
if(!tone){
tone=new Float32Array(r*2.7)
for(let [h,v,l] of [[.5,.38,2],[1,1,2.5],[1.006,.3,2],[1.19,.33,4],[2.01,.47,4],[2.68,.27,6],[4.2,.23,9],[6.35,.13,17]]){
for(let i=0;i<tone.length;i++){
let t=i/r
tone[i]+=v*sin(T*f*h*t)*exp(-t*l)*K(400*t)*K((2.7-t)*4)
}
}
tones.set(f,tone)
}
for(let i=0;i<tone.length&&k+i<x.length;i++)x[k+i]+=g*tone[i]
}
let a=film?3:10
for(let i=0;i<a;i++)ring(i,659,.16)
for(let i=0;i<12;i++)ring(a+i*(film?.55:.76),[330,494,415,494][i%4],.22)
for(let i=0;i<x.length;i++)x[i]=.44*Math.tanh(x[i]*2.3)
return b
}
let ac,song,source,tick,zero,lock,muted=false,armed=false,sleep=false,
target=gift[0],late=target+30<=now(),trial=false,watching=false,changed=false,timer,held,pid,job,file,png
let painted,whenKey,whenText
const release=()=>{lock?.release().catch(()=>{});lock=null}
async function awake(){
if(!armed||lock||sleep)return
try{
let l=await navigator.wakeLock.request('screen')
if(!armed||lock||sleep)return l.release()
lock=l;W.textContent=''
l.onrelease=()=>{if(lock===l){lock=null;if(armed&&!sleep)W.textContent='puede que se apague la pantalla. toca para volver a intentarlo.'}}
}catch{if(armed&&!sleep&&!lock)W.textContent='puede que se apague la pantalla. tócala de vez en cuando.'}
}
document.addEventListener('click',()=>{if(W.textContent)awake()})
function stop(){
for(let s of [source,tick])try{s?.stop()}catch{}
source=tick=null
}
function close(){
stop();G.close(ac);ac=null;G.loud(false)
}
function retry(){
close();V.textContent='probar sonido'
}
function sync(){
if(!armed||muted||ac?.state!='running')return
song??=bells()
let t=ac.currentTime,z=t+target-now()
if(source&&abs(z-zero)<.12)return
stop()
if(t>=z+12)return
zero=z
source=ac.createBufferSource();source.buffer=song;source.connect(ac.destination)
source.start(max(t,z-10),max(0,t-z+10))
if(z-t>10){
let b=ac.createBuffer(1,24000,24000),x=b.getChannelData(0)
for(let i=0;i<1600;i++)x[i]=.019*sin(i*.28)*exp(-i/230)
tick=ac.createBufferSource();tick.buffer=b;tick.loop=true;tick.connect(ac.destination)
tick.start(t,(1-(z-t)%1)%1);tick.stop(z-10)
}
}
function listen(){
if(muted||!armed||sleep)return
try{
if(ac?.state=='running')return sync()
close();G.loud(true)
const a=ac=new (window.AudioContext||window.webkitAudioContext)()
let started=false
function check(){
if(a!==ac)return
if(a.state!='running')return retry()
started=true
V.textContent='silenciar'
try{sync()}catch{retry()}
}
a.onstatechange=()=>{if(started||a.state=='running')check()}
let s=a.createBufferSource()
s.buffer=a.createBuffer(1,1,a.sampleRate);s.connect(a.destination);s.start()
a.resume().then(check,check)
setTimeout(check,900)
}catch{retry()}
}
function start(){
armed=true;V.hidden=false;awake();listen();show()
}
V.onclick=()=>{
if(!armed){muted=false;start();return}
muted=!muted&&V.textContent!='probar sonido'
V.textContent=muted?'activar sonido':'silenciar'
if(muted)close();else listen()
}
function endNight(){
armed=false;release();close();V.hidden=true;W.textContent='';muted=false
}
function again(seconds,practice=false){
watching=armed;trial=practice;late=false;target=now()+seconds
stop();start()
}
A.onclick=()=>late||now()>=target+30?again(10):start()
B.onclick=()=>{
if(trial)finishPractice()
else again(10,true)
}
function finishPractice(){
target=gift[0];trial=false;stop()
if(!watching&&target-now()>12)endNight()
show()
}
function say(e,s){if(e.textContent!=s)e.textContent=s}
const place=()=>!changed&&gift[1]?'medianoche en '+city(gift[1]):'medianoche'
function left(s){
let x=ceil(s)
return (x>=86400?floor(x/86400)+'d ':'')+pad(floor(x/3600)%24)+':'+pad(floor(x/60)%60)+':'+pad(x%60)
}
function resize(){
let w=C.clientWidth,h=C.clientHeight,k=min(2,1920/max(w,h))
if(C.width!=Math.round(w*k)||C.height!=Math.round(h*k)){C.width=Math.round(w*k);C.height=Math.round(h*k)}
}
function show(){
clearTimeout(timer)
if(sleep||job)return
let u=now()-target
if(trial&&(u>=.72||now()>=gift[0]-12))return finishPractice()
let done=late||u>=30,ten=!done&&u>=-10&&u<0,party=!done&&u>=0
if(done&&armed)endNight()
if(Q.open){
if(u>=-11)Q.close()
else $('#minute').hidden=u>=-60
}
if(!done&&u>=-11&&armed&&D.open)D.close()
let big=!done&&u>=-10&&!trial,waiting=!done&&u< -10
root.classList.toggle('show',big)
let label=trial?'ensayo':place()
if(waiting&&whenKey!=target){
whenKey=target
let d=new Date(target*1000)
whenText=date(local(d))+' · '+fmt().format(d)+' aquí'
}
say($('#when'),waiting?label+' · '+whenText:'')
say($('#hint'),!waiting?'':!armed?'deja la página abierta. la cuenta empieza sola. toca la pantalla para oír las campanas y ayudar a que no se apague.':muted?'deja la página abierta. las campanas están en silencio.':V.textContent=='probar sonido'?'toca «probar sonido» para oír las campanas.':'deja la página abierta. las campanas sonarán los últimos diez segundos.')
Y.classList.toggle('time',waiting)
say(Y,late?'esa medianoche ya pasó.':done?'y ahora, a dormir.':ten?label:party?u>=24?'una última galleta.':label:left(-u))
say($('#names'),done?gift[3].join('\n'):'')
A.hidden=armed&&!done||big
V.hidden=!armed&&(!big||u>=12)
if(!armed&&big)say(V,'oír campanas')
$('#soon').hidden=!waiting||!armed||u>=-11
say(A,done?'¡otra vez!':'oír campanas')
B.hidden=!trial&&(done||changed||u>=-25)
say(B,trial?'volver al reloj':'ensayo · 10 s')
$('#keep').hidden=$('#reel').hidden=!done
$('#make').hidden=trial
resize()
let minute=!done&&u< -60?floor(u/60):null
let key=minute==null?null:[minute,C.width,C.height,calm.matches].join('/')
if(!key||key!=painted){
painted=key
scene(C.getContext('2d'),gift,done?30:minute==null?u:minute*60)
}
let a=done||party?[...gift[3],done?'el murciélago ya duerme.':'se iluminan las ventanas.'].join(' · '):ten?String(ceil(-u)):'un murciélago con gorro de dormir cuelga del minutero.'
say($('#voice'),ten?(trial?'ensayo · ':'')+a:done?Y.textContent:party?trial?'fin del ensayo.':'feliz medianoche. '+a:armed?'reloj listo. '+whenText:'')
if(C.getAttribute('aria-label')!=a)C.setAttribute('aria-label',a)
try{sync()}catch{retry()}
if(!done){
let next=1000*(floor(u)+1-u)+4
timer=setTimeout(show,party&&!calm.matches?min(40,next):next)
}
}
function cancel(){clearTimeout(held);pid=null}
function sooner(){
cancel()
if(sleep||job||trial||late||G.reading()||target-now()<=11)return
$('#minute').hidden=target-now()<=60
Q.showModal()
}
$('#soon').onclick=sooner
function hold(id){
if(job||late||trial||target-now()<=11||pid!=null)return
pid=id;held=setTimeout(sooner,2000)
}
let sx,sy
C.oncontextmenu=e=>e.preventDefault()
C.onpointerdown=e=>{
if(!e.isPrimary||e.button)return cancel()
sx=e.clientX;sy=e.clientY
C.setPointerCapture(e.pointerId);hold(e.pointerId)
}
C.onpointermove=e=>{
if(pid==e.pointerId&&Math.hypot(e.clientX-sx,e.clientY-sy)>14)cancel()
}
addEventListener('blur',cancel)
C.onpointerup=C.onlostpointercapture=C.onpointercancel=e=>{if(pid===e.pointerId)cancel()}
C.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)hold(-1)}}
C.onkeyup=C.onblur=cancel
$('#no').onclick=()=>Q.close()
for(let [id,n] of [['#ten',10],['#minute',60]])$(id).onclick=()=>{
Q.close()
if(target-now()>n){changed=true;again(n)}
}
F.hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled)
F.onclick=async()=>{
try{
if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root)
}
catch{F.hidden=true}
}
for(let e of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,()=>{F.textContent=document.fullscreenElement||document.webkitFullscreenElement?'vista normal':'ampliar';show()})
addEventListener('resize',show)
G.fit(D);G.fit(Q);G.fit(P)
$('#make').onclick=()=>{D.showModal();D.scrollTop=0}
$('#back').onclick=()=>{abort();D.close()}
J.value=local(d)
function fresh(){
Z.hidden=!R.checked;H.hidden=R.checked
L.hidden=true;L.value='';I.textContent='';makerFile=null;$('#film').textContent='como video'
}
J.onchange=places
R.onchange=()=>{if(R.checked)places()}
D.oninput=fresh
function adopt(a){
endNight();file=null;say(reel,'como video');$('#note').textContent='';gift=a;target=a[0];trial=changed=false;late=target<=now()
$('#bad').textContent='';show()
}
U.onclick=()=>{let a=draft();if(a){D.close();adopt(a);if(!late)start()}}
$('#send').onclick=()=>{
let a=draft()
if(a){
if(!armed)adopt(a)
else{gift=a;target=a[0];changed=late=false;file=null;stop();show()}
G.send(location.origin+'/es/early/you/#'+G.write(a),{info:I,box:L})
}
}
async function share(f){
let files=[f]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}
catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
$('#keep').onclick=()=>{
let a=gift,e=document.createElement('canvas'),img=$('#paper img'),save=$('#save')
e.width=1200;e.height=1500;c=e.getContext('2d')
c.scale(3,3);c.translate(200,0)
box(ink,-200,0,400,500)
for(let [w,f] of [[187,gold],[185,ink],[180,'#fff1c9'],[169,'#ae592d'],[168,'#fff1c9']])box(f,-w,200-w,2*w,100+2*w)
for(let i of [-1,1])for(let j of [-1,1])star(i*157,250+j*206,11,red)
for(let j=-3;j<=3;j++)star(25*j,55-12*cos(j*.55),j?5:9,'#b36728')
let ns=a[3].length?a[3]:['todo el grupo'],l=min(38,184/ns.length)
ns.forEach((s,i)=>txt(s,0,169+(i-(ns.length-1)/2)*l,l*.89,301,ink,'600'))
txt('en pie hasta medianoche',0,293,26,312,ink,'italic')
txt(date(a[2]),0,329,20,298,'#9e3d2a')
bat(0,402,1.11,0,1)
for(let i of [-1,1])cookie(i*115,410,16)
img.src=e.toDataURL()
img.alt=ns.join(', ')+' en pie hasta medianoche. '+date(a[2])
save.disabled=true;P.showModal()
e.toBlob(b=>{if(b){png=new File([b],'midnight.png',{type:b.type});save.disabled=false}})
}
$('#close').onclick=()=>P.close()
$('#save').onclick=()=>share(png)
const film=$('#film'),reel=$('#reel')
let makerFile,deadline
function abort(){
if(!job)return
clearInterval(deadline);job.abort();job=null
for(let e of D.querySelectorAll('input,select,textarea,#send,#use'))e.disabled=false
$('#make').disabled=A.disabled=false
say(film,makerFile?'envía o guarda':'como video')
say(reel,file?'envía o guarda':'como video')
show()
}
D.oncancel=abort
for(let b of [film,reel])b.onclick=async()=>{
if(job)return abort()
let maker=b==film,ready=maker?makerFile:file,msg=maker?I:$('#note')
if(ready)return share(ready)
let a=maker?draft():changed?[target,'',gift[2],gift[3]]:gift
if(!a)return
let live=!late&&now()<target+30
if(live&&target-now()<60){msg.textContent='primero la cuenta regresiva.';return}
let j=job=new AbortController(),signal=j.signal,opt={width:1080,height:1350,fps:30}
for(let e of D.querySelectorAll('input,select,textarea,#send,#use'))e.disabled=true
$('#make').disabled=A.disabled=true
const progress=x=>{if(!signal.aborted)b.textContent='cancelar · '+Math.round(x*100)+'%'}
progress(0);msg.textContent=''
if(live)deadline=setInterval(()=>{if(now()>=target-20){abort();msg.textContent='ya empieza la cuenta regresiva.'}},500)
try{
let m=await import('/weightless/movie.js')
if(!(await m.canFilm({...opt,sound:true})).ok)throw 0
if(signal.aborted)return
let r=await m.film({...opt,seconds:14,signal,sound:bells(true),onProgress:progress,draw:(ctx,t)=>scene(ctx,a,t<3?t-3:(t-3)*2.68,true)})
if(signal.aborted)return
let f=new File([r.blob],'midnight.mp4',{type:'video/mp4'})
if(maker)makerFile=f;else file=f
}catch{if(!signal.aborted)msg.textContent='esta vez no salió el video. prueba con el enlace.'}
finally{if(job===j)abort()}
}
window.EARLY={seconds:14,draw:(ctx,t)=>scene(ctx,gift,t<3?t-3:(t-3)*2.68,true),sound:()=>bells(true)}
G.nap(()=>{
sleep=true;clearTimeout(timer);cancel();abort();close();release()
},()=>{
sleep=false;painted=whenKey=null;show()
if(armed){awake();listen()}
})
onhashchange=()=>location.reload()
show()
for(let w of [500,600])document.fonts?.load(w+' 28px Jost').then(()=>{painted=null;show()},show)
})()
