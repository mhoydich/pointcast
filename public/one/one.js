/* A tear-off calendar with one reason a day to text somebody: ask for your book back, renew it. Send a gardener one wildflower. Each page opens one of the things here to send. They can miss as many as they like. Which page they’re on stays on that phone, and the reminder is a small calendar file, made on the phone, that goes in their own calendar: pointcast.xyz/one/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),A=$('#go'),B=$('#tear'),F=$('#film'),I=$('#info'),L=$('#link'),D=$('dialog'),H=$('select'),G=GIFT,
{sin,cos,min,max,floor,abs,PI}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
ms=864e5,date=n=>new Date(n*ms),iso=n=>date(n).toISOString().slice(0,10),
today=()=>{let d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/ms},
lines=`fireworks light up the sky for someone who finished.
midnights whose name belongs in lights?
smallparty invite a friend in. the cat can dj.
newyear who gets to next year before you?
twelve play a friend your year together.
everybody give the group chat separate envelopes.
clink toast the person who said try again.
sparkler write the nickname only you still use.
squeeze send a squeeze to someone waiting.
porchlight leave a light on for the last one home.
notyet write now for the day after the big day.
sleeps who else is counting the sleeps?
flowers pick flowers for someone who knows weeds.
bottle send a slow hello to a fast friend.
noodles spell out a little good luck in soup.
knit thank whoever taught you to drive.
clover who could use one more bit of luck?
drawers give a friend seven tiny surprises.
itemized list the little things a friend did.
overdue find out who's keeping your casserole dish.
candles give someone a rehearsal birthday.
ovation applaud whoever fixed the printer.
sign get the old crowd to sign for someone.
greetings send news from the good end of the sofa.
scratch hide a compliment for a modest friend.
arrivals announce a visitor. even a duck.
pack honor a champion parallel parker.
coupon give the usual planner a day off planning.
invite ask somebody over for toast.
snowglobe put a shared place under glass.
folded draw half a very unlikely animal.
snap still alike after all this time?
cootie give a friend a silly prediction.
icebreakers ask a quiet friend a tiny question.
plane send a note to your old desk mate.
fortune predict great things for a beginner.
pact agree to finish the puzzle. even the sky.
puppets tell a friend the story of how you met.
wordsearch hide a note for a crossword fan.
maze let them find their name the long way.
jigsaw give a good clue to a good guesser.
hunt hide a rainy day treasure.
rps settle the great window seat dispute.
napkin draw the way to your favorite bench.
dog let the dog explain the mail.
dial dedicate a song to the driver.
for give a film buff top billing.
clips/for put the friend who takes the pictures in one.
pass start a tune with somebody who hums.
tape trade eight seconds with a friend.
goodmorning say good morning to the first one up.
goodnight leave one light for a late reader.
story put a grown-up in a bedtime story.
recipe ask for the recipe you know by smell.
cards text a group chat friend separately.
clips keep someone company till the kettle boils.
painted paint a thank you for a teacher.
fridge leave a note for the milk thief.
windows ask somebody what's outside their window.
lunchbox pack luck for a first day.
extra print a friend's tiny victory.
weatherman send a little sun for tomorrow.
jar how long have you been neighbors?
straws who gets to name the playlist?
truths try to fool someone who was there.
slip let someone leave the party early.
glass save a good word for a monday.
handshake invent a secret way to say hi.
howareyou ask again. allow a messy answer.
jam start a band. skip rehearsal.
windows show a friend the five o’clock light.
overdue ask for your book back. renew it.
flowers send a gardener one wildflower.
goodnight put the city to bed for a night owl.
pact agree to call each other on tuesdays.
tape play the bit you both sing wrong.
ovation give a first attempt a full house.
invite set a place for someone new.
fridge announce pie. specify which pie.
jar when did you first get lost together?
icebreakers ask a friend what they'd call a boat.
fortune predict a win against a goose.
dog let the dog suggest a walk.
coupon volunteer to read the instructions.
plane fold an inside joke into a plane.
recipe share the dish that comes home empty.
smallparty throw a party for a party of one.
lunchbox pack a little luck for exam day.
scratch hide the weekend plan under silver.
extra report a missing sock sighting.
dial play a song for a late bus ride.
sign round up thanks for the organizer.
pack put the cat's finest season on record.
slip give a perfectionist permission to stop.
howareyou check on the one who checks on everyone.
jigsaw give a puzzle fan a rainy afternoon.
napkin draw a friend a way to the good tacos.
goodmorning wish an early bird a late good morning.
itemized thank the friend who waited in line with you.
clover send luck to someone trying again.
puppets reenact a serious chat with a pigeon.
drawers fill a week in a new place.
greetings send news across the table.
candles wish somebody a happy half birthday.
knit thank the friend who watered the fern.
bottle send a question across the water.
cootie predict the future of a houseplant.
snap compare notes with an old classmate.
glass save a joke for the next delayed train.
cards which of their sayings did you keep?
porchlight leave the light on for a faraway friend.
arrivals announce your arrival. finally.
maze give a shortcut expert a challenge.
sleeps count down to a shared treat.
weatherman forecast applause for a debut.
squeeze pass a squeeze across a time zone.
folded draw a monster with a sensible friend.
notyet save a hello for their first day there.
handshake start a club for exactly two.
jam give the kitchen drummer a band.
sparkler write to a fellow night owl.
clink toast the keeper of the spare key.`.split('\n'),extra=Object.fromEntries(`1224 porchlight leave a light on for someone still on the way.
1225 smallparty send a little company to someone staying in.
1226 slip give somebody permission to do very little.
1231 twelve pick one moment this year you want to keep together.
101 newyear send the year to somebody else's clock.
102 pact make a very small plan with a friend.
214 flowers send flowers to a friend, just because.
5 cards if today is tricky, a quiet hello is plenty.
6 squeeze if today is complicated, a squeeze will do.
1031 puppets tell someone a ghost story with a polite ghost.
11 knit thank someone for a small thing you still remember.
621 windows longest day up north. trade views of the light.
1221 goodnight shortest day up north. send a light.
229 bottle send a hello from the extra day.`.split('\n').map(x=>[x.split(' ')[0],x.slice(x.indexOf(' ')+1)]))
function page(n){
let d=date(n),m=d.getUTCMonth()+1,j=d.getUTCDate(),w=d.getUTCDay(),k=m*100+j,
s=extra[!w&&(m==5&&j>7&&j<15||m==6&&j>14&&j<22)||m==11&&w==4&&j>21&&j<29?m:k]||lines[(n*37%122+122)%122],
i=s.indexOf(' '),fmt=o=>d.toLocaleDateString('en-US',{timeZone:'UTC',[o]:'long'})
return [s.slice(0,i),s.slice(i+1),m,j,fmt('weekday'),fmt('month')+' '+d.getUTCFullYear()]
}
let cache=new Map
function sheet(n){
if(cache.has(n))return cache.get(n)
let [,line,m,j,w,month]=page(n),a=document.createElement('canvas'),c=a.getContext('2d')
a.width=900;a.height=756;c.scale(3,3)
function text(s,y,z,f='#233439'){
c.fillStyle=f;c.textAlign='center';c.font=z+'px Georgia,serif';c.fillText(s,150,y,270)
}
c.fillStyle='#fff4d7';c.fillRect(0,0,300,252)
for(let i=0;i<30;i++)c.clearRect(3+i*10,0,5,2)
text(month.toUpperCase(),25,'bold 15')
text(j+'',113,'bold 100','#bc382d')
text(w,142,'italic 25')
c.fillStyle='#cb956a';c.fillRect(31,157,238,1)
let q=[''];c.font='19px Georgia,serif'
for(let x of line.split(' ')){
if(c.measureText(q.at(-1)+x).width>263)q.push('')
q[q.length-1]+=x+' '
}
q.forEach((s,i)=>text(s.trim(),209+(i-(q.length-1)/2)*22,19))
if(cache.size>6)cache.clear()
cache.set(n,a);return a
}
function scene(c,W,H,n,next,p=0,side=1){
let z=min(W/360,H/450),m=date(p>.57?next:n).getUTCMonth()+1,ink='#173747',red='#bf4231',sun='#ffc85b',iv='#fff5d8',
b=(f,...v)=>{c.fillStyle=f;c.fillRect(...v)},
o=(f,x,y,r,h=r,d=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,d,0,7);c.fill()},
l=(f,d)=>{c.fillStyle=f;c.fill(new Path2D('M'+d))}
c.save();b('#193c3c',0,0,W,H)
c.translate(W/2,H/2);c.scale(z,z);c.translate(-180,-225)
for(let i=0;i<360;i+=18)b('#fff3c909',i,0,6,450)
b('#11262788',35,31,310,406);b('#ab7446',23,16,314,410);b('#e6b96c',25,16,310,396)
c.save();c.beginPath();c.rect(30,21,300,155);c.clip()
let g=c.createLinearGradient(0,22,0,149)
g.addColorStop(0,'#'+'467094 182450 248fb2 526488 6eaf99 ed7642 318da9 65428e c04b33 522753 525570 112648'.split(' ')[m-1])
g.addColorStop(1,m==1||m==4?iv:'#ffcb79')
b(g,30,20,300,160)
o(m%2?sun:iv,90+m*61%180,76,24)
for(let i=0;i<13;i++)o('#ffeec644',i*87%300+24,48+i*19%66,37,2)
for(let i=0;i<7;i++)o(i%2?'#365874':'#674762',i*60,155,83,30+19*sin(i*m))
b(m==1?iv:m==5?'#486d51':ink,30,139,300,40)
if(m==1){
o(iv,174,143,38);o(iv,174,91,24);b(ink,143,68,62,5);b(ink,155,44,38,25)
o(ink,164,88,3);o(ink,181,88,3);l(red,'172 94L210 100H172');b(red,148,109,53,9)
}
if(m==12)for(let x of [51,112,226,277]){
let y=118+9*cos(x)
b(red,x,y,46,42);b(ink,x+33,y-19,6,20)
for(let i=0;i<23;i++)b(iv,x-5+i,y-i,56-2*i,2)
for(let i=0;i<3;i++)b(sun,x+6+i*13,y+7,7,12)
}
if(m==2||m==12)for(let i=0;i<80;i++)o(iv,30+299*abs(sin(i)),32+i*47%132,1+i%2)
if(m==2)for(let x=31;x<340;x+=21)for(let i=0;i<51;i++)b(ink,x-i/3,78+25*sin(x)+i,1+i*.66,27)
if(m==3)l(red,'90 166Q210 115 210 81L172 67L217 36L252 69L211 83Q211 121 90 169')
if(m==4){
for(let i=0;i<80;i++)o('#fff8',22+i*79%318,32+i*21%128,.8,6,.23)
b(ink,173,83,4,76);l(red,'101 106Q172 -8 248 106Q210 88 175 106Q143 90 101 106')
}
if(m==5)for(let i=1;i<39;i++){
let x=33+i*91%296,y=159-43*abs(sin(i))
b('#94ac6b',x,y,2,55)
for(let j=0;j<5;j++)o(i%3?iv:red,x+6*sin(j*1.257),y+6*cos(j*1.257),4)
o(sun,x,y,4)
}
if(m==6){
l(iv,'113 131L180 48V131ZM187 124V66L235 124Z')
l(red,'101 135H253L231 152H124Z')
for(let i=0;i<27;i++)b('#ffdd9988',54+i*73%230,149+i*5%19,35,1)
}
if(m==7){
l(iv,'197 155L210 72H242L255 155Z')
b(red,205,91,43,17);b(ink,207,53,38,23);b(sun,213,56,26,16)
l(red,'200 54L226 35L252 54Z')
}
if(m==8){
b(ink,136,93,2,43);b(ink,154,93,2,43);b('#a35b32',134,128,24,16)
for(let i=4;i;i--)o(i%2?red:sun,146,77,11*i,43)
}
if(m==9){
b('#6b3734',172,78,16,93)
for(let i=1;i<37;i++)o('#315849',180+82*sin(i),82+27*cos(6*i),24)
for(let i=1;i<40;i++)o(red,180+86*sin(i*9),81+36*cos(i*5),6)
}
if(m==10)for(let x of [98,250,177]){
b(ink,x,73,7,38)
for(let i=-2;i<=2;i++)o(i%2?'#ea642d':'#f98c2d',x+i*13,128,26,31+10*cos(i))
}
if(m==11){
for(let i=1;i<8;i++)o('#fff8',251-i*23,83-i*6,9+i*2)
b(ink,246,74,17,65);b(red,37,101,252,43)
for(let i=0;i<9;i++){b(sun,44+i*27,107,18,19);o(ink,51+i*27,144,10)}
}
for(let i=0;i<1600;i++)b(i%2?'#fff3':'#24032421',30+i*37%299,21+149*abs(sin(23*i)),2,1)
c.restore()
o(ink,180,30,9);o('#ad8e70',180,27,7);o(iv,178,24,3)
for(let i=0;i<13;i++)b(i%2?'#b28867':'#ecd09b',30,410+i,300,1)
c.translate(30,160)
if(!p)c.drawImage(sheet(n),0,0,300,252)
else{
c.drawImage(sheet(next),0,0,300,252)
let a=sheet(n),f=K((p-.57)/.43)
c.translate(150+side*42*f,410*f*f)
c.rotate(side*.41*sin(f*5))
c.translate(-150,0)
for(let i=0;i<300;i+=2){
let x=side>0?i:298-i,u=max(0,floor(p*55)/30-x/300),y=75*u*u+13*f*sin(i/53+f*12)
b('#44242442',i,y+7,2.1,248)
c.drawImage(a,i*3,0,8.4,756,i,y,2.8,252-37*u)
b('rgba(95,42,18,'+(.19*sin(u*6)**2)+')',i,y,2.1,252-37*u)
}
}
c.restore()
}
let day=today(),n=day,key='one',sent=location.hash||location.pathname.includes('/you'),bad='',hint,hand,anim,p=0,side=1,ac,last=-5,speed=1,film,movie,file,queue,tape
if(sent)try{
let s=G.read(),k=Date.parse(s)/ms
if(typeof s!='string'||iso(k)!=s||!Number.isInteger(k))throw 0
n=k
}catch{n--;bad="part of this link is missing. here's one anyway."}
else try{
let k=+localStorage[key]
if(Number.isInteger(k)&&k<day&&k>0)n=k+1
else{n=day-1;hint=true}
}catch{}
function draw(c,t,w,h){
let d=F.disabled?film:n,i=min(3,floor(t/2.3))
scene(c,w,h,d-3+i,d-2+i,i==3?0:K((t-i*2.3-.55)/1.65),i==1?-1:1)
}
function sound(r,single=false){
let b=new AudioBuffer({length:r*(single?1.65:12),sampleRate:r,numberOfChannels:1}),a=b.getChannelData(0),s=17,v=0
for(let i=0;i<1.65*r;i++){
let t=i/r,x=(s=s*16807%2147483647)/1073741824-1
v+=.19*(x-v)
for(let j=0;j<(single?1:3);j++)a[i+(single?0:Math.round((.55+j*2.3)*r))]=((x-v)*.18*Math.exp(-6*(t/.03%1))*K((.92-t)*30)+.23*v*sin(t*5)**2)*min(1,t*200,(1.65-t)*12)
}
return b
}
window.ONE={seconds:12,draw,sound}
function paint(){scene(C.getContext('2d'),1080,1350,n,sent?day:n+1,p,side)}
function ui(){
let [path,line,,j,w,m]=page(n)
A.href='/'+path+'/';A.textContent='open '+(({'squeeze':'a squeeze','porchlight':'the porch light','notyet':'a letter','sleeps':'the paper chain','bottle':'the bottle','noodles':'the soup','knit':'the knitting','clover':'the clover','drawers':'seven drawers','itemized':'a receipt','overdue':'the library card','candles':'the cake','ovation':'the theater','sign':'a card to sign','greetings':'a postcard','scratch':'a scratch card','arrivals':'the station board','pack':'a card pack','coupon':'the coupons','invite':'an invitation','snowglobe':'the snow globe','folded':'the folded drawing','cootie':'a fortune teller','icebreakers':'cake or pie','plane':'a paper plane','fortune':'a cookie','pact':'a pact','puppets':'the puppets','wordsearch':'a word search','maze':'a maze','jigsaw':'a jigsaw','hunt':'a treasure hunt','rps':'rock, paper, scissors','napkin':'a napkin map','dog':'the dog’s message','dial':'the radio','for':'a film','clips/for':'a short film','pass':'the song','tape':'a tape','goodmorning':'good morning','goodnight':'good night','story':'a bedtime story','recipe':'a recipe card','cards':'the cards','clips':'the videos','painted':'a painting','fridge':'the fridge','windows':'your window','lunchbox':'the lunchbox','extra':'the front page','weatherman':'the forecast','jar':'the jar','straws':'the straws','truths':'the lie detector','slip':'a permission slip','glass':'the red box','handshake':'the handshake','howareyou':'how are you','jam':'the band','smallparty':'a small party','newyear':'midnight there','twelve':'the year in twelve','everybody':'your list','clink':'a toast','sparkler':'a sparkler','midnights':'a name at midnight'})[path]||path)
B.hidden=sent?n==day:n>=day
B.textContent=sent?'back to today':'tear off'
$('#jump').hidden=!!sent||n>=day-1
$('#send').textContent='send this page'
I.textContent='';L.hidden=true
if(!F.disabled)F.textContent=file&&film==n?'send the video':'as a video'
$('#say').textContent=bad||(hint&&n<day?'go on, pull it down.':sent?"i saw this and thought of you.":'miss as many as you like.')
C.setAttribute('aria-label',w+' '+j+' '+m+'. '+line)
paint()
}
function play(x,length=2,rate=1){
try{
ac??=new AudioContext();ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=tape??=sound(24000,true);s.playbackRate.value=rate
s.connect(ac.destination);s.start(0,x,length)
}catch{}
}
function tear(){
if(B.hidden)return
if(anim){queue=true;return}
let t=now(),start=p
speed=t-last<2.4?min(3,speed+.6):1;last=t
play(p*1.65,2,speed);anim=true
function frame(){
p=calm.matches?1:start+(now()-t)*speed/1.65
if(p<1){paint();requestAnimationFrame(frame);return}
p=0;anim=false
if(sent){sent=false;bad='';n=day}
else{n++;if(!location.hash&&!location.pathname.includes('/you'))try{localStorage[key]=n-1}catch{}}
ui()
if(queue){queue=false;tear()}
}
frame()
}
B.onclick=tear
$('#jump').onclick=()=>{
if(anim||hand)return
n=day
try{localStorage[key]=day-1}catch{}
ui()
}
C.onpointerdown=e=>{
if(e.button||!e.isPrimary)return
if(anim)return
C.setPointerCapture(e.pointerId);hand=e
side=e.clientX<C.getBoundingClientRect().left+C.clientWidth/2?1:-1
}
C.onpointermove=e=>{
if(e.pointerId!=hand?.pointerId||B.hidden||calm.matches)return
let q=.54*K((e.clientY-hand.clientY-9)/145)
if(floor(q*55)>floor(p*55))play(.03,.027)
p=q;paint()
}
C.onpointerup=e=>{
if(e.pointerId!=hand?.pointerId)return
let y=e.clientY-hand.clientY
hand=null
if(!B.hidden&&y>35)return tear()
p=0;paint()
if(abs(y)<10)read()
}
function read(){G.bigger(C.getAttribute('aria-label'))}
C.onclick=e=>{if(!e.detail)read()}
C.onkeydown=e=>{
if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)read()}
}
C.onpointercancel=C.onlostpointercapture=e=>{if(hand?.pointerId==e.pointerId){hand=null;p=0;paint()}}
function check(){
let d=today()
if(d!=day&&!anim){day=d;I.textContent='';L.hidden=true;if(!F.disabled)F.textContent='as a video';ui()}
}
setInterval(check,15000)
G.nap(()=>{G.close(ac);ac=null;hand=null;if(!anim)p=0},()=>{check();paint()})
onhashchange=()=>location.reload()
ui()
let home=location.origin+'/one/'
$('#send').onclick=()=>G.send(home+'you/#'+G.write(iso(n)),{info:I,box:L})
for(let i=0;i<12;i++)H.add(new Option((i||12)+' am',i))
H.value=8
$('#rem').onclick=()=>D.showModal()
$('#back').onclick=()=>D.close()
function save(b,n){
let a=document.createElement('a')
a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
$('#save').onclick=()=>{
let d=new Date,h=+H.value,t=d.toISOString().replace(/[-:]|\.\d+/g,'')
let s=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//pointcast//one//EN','BEGIN:VEVENT','UID:'+t+'@pointcast.xyz','DTSTAMP:'+t.slice(0,15)+'Z','DTSTART:'+iso(today()+(d.getHours()>=h)).replaceAll('-','')+'T'+('0'+h).slice(-2)+'0000','RRULE:FREQ=DAILY','TRANSP:TRANSPARENT','SUMMARY:one a day','URL:'+home,'DESCRIPTION:'+home,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:one a day','TRIGGER:PT0S','END:VALARM','END:VEVENT','END:VCALENDAR','']
save(new Blob([s.join('\r\n')],{type:'text/calendar'}),'one.ics');D.close()
I.textContent='open one.ics and add it to your calendar for a daily reminder.'
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok&&m.film).catch(()=>{})
F.onclick=async()=>{
if(file&&film==n){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
return save(file,file.name)
}
if(!movie)return I.textContent='try the link instead'
film=n;file=null;F.disabled=true
try{
let m=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
file=new File([m.blob],'one.mp4',{type:'video/mp4'});F.textContent=film==n?'send the video':'as a video'
}catch{F.textContent='try again'}
F.disabled=false
}
})()
