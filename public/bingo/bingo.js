/* Bingo for a room full of people: new year’s eve, a family lunch, a wedding, a long car ride, a work party, the airport, moving house, the first day back. One link for everybody. Each of them types a name and gets a card of their own, and marks a square when it really happens: somebody counts up, the oven clock wins. Eight lists to start from, or write your own. The card and the name stay on that phone, so a winner shows the picture: pointcast.xyz/bingo/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),P=$('select'),F=$('#film'),A=$('#win'),M=$('#more'),Y=$('#say'),N=$('form'),H=$('footer'),U=$('section'),I=$('dialog div'),B=$('#link'),W=$('textarea'),L=G.letters,
{sin,cos,min,max,exp,floor,PI}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
sets=`new year's eve|three official clocks|dog in a bow tie|dip gets its own spoon|midnight on mute|test bang at eight|tinsel on the lamp|is that live?|chips in the good bowl|cat leaves at ten|somebody counts up|next door cheers first|one fork in the dip|sofa guest asleep|ten lasts a minute|wrong verse in unison|firework or a trash can?|group photo of ceiling|oven clock wins|last year's confetti|someone films the tv|dog in last year's hat|see you next year|phone call all sky|one loud party horn
family lunch|chair from upstairs|two kinds of peas|pass it the long way|dog under best chair|who made this?|story gets corrected|a tin of buttons|foil saved|the little plates|photo of a shed|too many forks|one fork conducts|gravy in a mug|doorbell at dessert|cat takes a seat|table gets longer|secret ingredient told|your usual seat|a mystery lid|one pea escapes|weather in three towns|bye in the hall|more tea after bye|wave through glass
wedding|flowers on a car|ring gets a close-up|someone tunes a cello|matching umbrellas|tiny formal shoes|quiet candy wrapper|a hat waves|late door squeak|one very loud yes|confetti in a bag|where do we look?|wind takes a program|table six cheers|a spoon on glass|speech on a phone|a story gets vetoed|cake has floors|a small solo dancer|jacket saves a chair|dj sings along|conga loses its end|napkin fan|taxi for the flowers|one more song twice
long car ride|wrong cable|first cow called|bag rustles|tunnel echo|are we still here?|map spins|tractor parade|window down then up|radio fades on chorus|a dog overtakes|lost grape|miles or minutes?|same red van again|bridge wave|a cloud like toast|detour for a view|first sea disputed|banana on dashboard|a sheep on a roof|exit just missed|everyone goes quiet|we know this bit|turn music down to see|gravel applause
work party|badge upside down|the good paper cups|quiet room found|playlist by committee|printer joins in|who booked this?|name tag on a plant|tiny pies in a row|someone brings a quiz|projector says no|team name too long|photo by the elevator|napkin notes|speech over the music|hummus with a label|a song gets vetoed|plant wins a prize|desk chair ballet|somebody labels cake|a very formal thanks|all the pens vanish|coat mix-up|cake for tomorrow|elevator full of singers
airport|bag gets a tray|gate says wait|a lonely sock|moving walkway race|someone runs in boots|tiny rolling case|a line for the line|final call again|window full of wing|wave at a pilot|one plug six phones|a pillow on tour|passport check again|gate changes sides|group five stands up|a bag with a bow|coffee on a suitcase|picnic at gate nine|a lone orange cone|the carpet ends|plane gets a bath|seat number debate|last call for lee|someone claps
moving house|kettle goes first|box marked stuff|van reverses twice|old key appears|new key sticks|one screw left|door held by a shoe|can it go sideways?|plant rides up front|lost tape found|box of boxes|pizza on the floor|who packed the cups?|tiny old drawing|lamp with no shade|mystery switch|a room gets renamed|sofa takes a rest|chair used as table|neighbor waves|book box too heavy|box marked light lies|first nail|echo in old room
first day back|forgot the code|clock still wrong|a new mug|old joke survives|two hellos at once|same seat as ever|pen needs a warmup|a plant did well|new paint smell|one slow door|where did this go?|someone says last year|pencil says hotel|lunch at eleven|a new shortcut|who moved the clock?|old note in bag|name said twice|the good cookies|a very clean page|is it only tuesday?|rain at going-home time|familiar bus driver|same old puddle`.split("\n").map(s=>s.split("|"))
let v=[1,'we made it',sets[0].slice(1)],bad='',who='',d,marks,award,photo,file,movie,clip,ac,frame,start=0,last=-1,prize=false
const unique=l=>new Set(l.map(s=>s.trim().normalize().toLowerCase().replace(/\s+/g,' '))).size==l.length
function valid(a){
let ok=s=>typeof s=='string'&&s.trim()&&L(s).length<=42
return Array.isArray(a)&&a.length==3&&Number.isInteger(a[0])&&ok(a[1])&&Array.isArray(a[2])&&a[2].length>=16&&a[2].length<=24&&a[2].every(ok)&&unique(a[2])&&G.write(a).length<2400
}
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!valid(a)||location.hash.length>2400)throw 0
v=a
}catch{bad="part of this link is missing. here's one anyway."}
let key='bingo.'+G.write(v)
function deal(a,n){
let l=a[2].slice(),h=7
for(let s of G.write(a)+n)h=(h*131+s.codePointAt(0))%4294967291
let r=Array.from({length:15},()=>{
h=(h*48271+1)%4294967291
return l.splice(h%l.length,1)[0]
})
r.splice(5,0,a[1]);return r
}
let lines='0123 4567 89ab cdef 048c 159d 26ae 37bf 05af 369c'.split(' ').map(s=>[...s].map(x=>parseInt(x,16))),
win=m=>lines.find(l=>l.every(i=>m[i]))
function draw(c,t,w,h,live=false){
let [a,n]=live?[d,who]:clip||[deal(v,'near the dip'),'near the dip'],m=live?marks:a.map((_,i)=>i==5||i<4&&t>=1.5+2*i?i+1:0),
line=win(m),full=m.every(Boolean),u=live?t:t-7.5,l=live?prize:u>=0,g=l?E(u*2):0,
ink='#143c44',red='#b33130',iv='#ffedc2',gold='#ffc454',z=min(w/360,h/450),
b=(f,...p)=>{c.fillStyle=f;c.fillRect(...p)},
o=(f,x,y,r,h=r,j=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,j,0,7);c.fill()},
at=(x,y,r=0)=>{c.save();c.translate(x,y);c.rotate(r)},pop=()=>c.restore(),
txt=(s,x,y,k,w,f=ink)=>{c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.font='700 '+k+'px Jost,system-ui';c.fillText(s,x,y,w)},
grad=(x,y,...f)=>{let q=c.createLinearGradient(0,0,x,y);f.forEach((v,i)=>q.addColorStop(i/(f.length-1),v));return q}
at(w/2,h/2);c.scale(z,z);c.translate(-180,-225)
b(grad(0,102,l?'#803644':'#19363b',l?'#ef9853':'#548077','#2a2526'),-400,-400,1200,1300)
for(let x=0;x<360;x+=12)b('#31162122',x,0,3,100)
if(l){
at(180,89,1.5)
for(let i=0;i<24;i++){
c.rotate(.14);b('#ffcc6226',0,0,11,230)
}
pop()
for(let i=0;i<64;i++){
at((i*133+8*sin(i+u*4))%360,(i*57+u*35)%98,i+u)
b([red,iv,gold][i%3],-2,-3,4,6);pop()
}
}
for(let i=0;i<25;i++){
let x=i*15,y=6+10*sin(i*.39)**2
o(ink,x,y-4,3)
if(g){c.globalAlpha=g;for(let j=1;j<6;j++)o('#ffd76b30',x,y,5*j);c.globalAlpha=1}
o(l?iv:'#ad9970',x,y,3,4)
}
for(let i=0;i<4;i++){
at(30+i*2,75-i*6,-.09)
for(let j of [-17,17])b(ink,j,0,3,33)
b(ink,-20,-26,4,30);b('#943430',-22,-27,33,17);b('#da7550',-22,-27,33,2);b(ink,-22,0,46,6);b('#df8150',-22,0,46,2);pop()
}
b(ink,293,77,65,5)
for(let i of [299,348])b(ink,i,81,4,23)
at(324,53-(full?g*(11+4*sin(u*6)):0))
if(full)for(let j of [-1,1])for(let i=0;i<5;i++)o(iv,j*(23-i*2),i*5-10,13,4,j*(.45*sin(u*14)-.3))
b(grad(-17,0,'#867763',iv,'#718582'),-16,-20,32,37)
b('#fff9',6,-19,3,34);b(ink,-18,-22,36,4);o(ink,0,-24,4)
b(ink,-12,17,24,7);b(ink,-22,5,11,4);b(ink,-23,2,4,12)
if(full)for(let j of [-1,1])o(ink,j*6,-5,2,3)
pop()
let title=l?full?'FULL HOUSE':'BINGO!':'BINGO'
if(l)for(let x=-2;x<4;x++)txt(title,180+x,58+sin(x*4)*2,46,218,ink)
txt(title,182,60,46,218,red);txt(title,180,58,46,218,l?iv:'#ffdfa6')
b(ink,57,64,236,23)
let j=min(3,floor(t/2)),call=!live&&!l
txt(call?a[j]:n||'sample · name below for yours',175,81,16,223,iv)
if(l){
at(33,47,-.22)
for(let x of [-12,1])b(red,x,5,11,34)
for(let i=0;i<16;i++)o(red,18*sin(i*.393),18*cos(i*.393),6)
o(gold,0,0,19);o(ink,0,0,16);txt('★',0,8,24,28,gold);pop()
}
b('#4d211b',5,94,352,356);b(iv,3,91,354,357)
for(let i=0;i<1100;i++)b('#74371014',6+i*139%347,92+i*i*17%352,1+i%3,1)
for(let i=0;i<=4;i++){
b(red,11+84*i,100,2,330);b(red,11,100+82*i,338,2)
b(ink,13+84*i,100,1,330);b(ink,11,102+82*i,338,1)
}
a.forEach((s,i)=>{
at(54+i%4*84,142+(i>>2)*82)
if(i==5){b('#ffd67f',-40,-39,81,79);txt('★ FREE ★',0,-26,10,74)}
if(m[i]){
let r=m[i]*45,k=live?i==last?t:1:t-1.5-2*i
if(i==5)k=1
at(5*sin(r),5*cos(r))
let y=.76+.24*E(k*5)
c.scale(y,y)
o('#d423355a',0,0,38,37);o('#c4122625',1,1,35,34)
for(let j=0;j<70;j++){
let a=j*2.4,x=sin(a),y=cos(a),d=35+3*sin(r+j*8)
o('#c3152821',x*d,y*d,3,4);o('#b815273a',x*(d+6),y*(d+5),1)
o('#ffefc45c',x*32*sin(r*j),y*34*sin(r*j),1.3)
}
pop()
}
if(l&&(full||line.includes(i))){
c.strokeStyle=red;c.lineWidth=3;c.strokeRect(-38,-37,77,74)
}
let q=L(s),rows=[]
c.font='700 14px Jost,system-ui'
while(q.length){
let j=min(q.length,15)
while(j>1&&c.measureText(q.slice(0,j).join('')).width>75)j--
let k=q.lastIndexOf(' ',j)
rows.push(q.splice(0,j==q.length?j:k>0?k+1:j).join('').trim())
}
let f=min(14,(i==5?57:72)/rows.length-1)
rows.forEach((r,j)=>txt(r,0,(i==5?6:0)+.35*f+(j-(rows.length-1)/2)*(f+1),f,76))
pop()
})
txt(l?(full?'★ HOUSE ★  ':'★ LINE ★  ')+(live?award[1]:'four in a row'):full?'the urn has taken flight':'✦   S T A C K   T H E   C H A I R S   A F T E R   P L A Y   ✦',180,443,11,317,red)
if(!live&&t<8){
let k=t%2,y=E((k-.8)*1.5)*E((2-k)*3)
at(54+84*j,142-275*(1-y),.32)
o('#56233199',0,0,26,10);b(red,-21,-26,42,26);b(ink,-26,-125,52,104);b(red,-23,-120,46,86);b('#fff6',-19,-118,6,92);txt('★',0,-57,30,40,iv);pop()
}
pop()
}
function sound(rate,hit){
let b=new AudioBuffer({length:rate*(hit?2:12),sampleRate:rate,numberOfChannels:1}),x=b.getChannelData(0),r=1
function add(o,n,f){
for(let i=0;i<n*rate;i++){
let t=i/rate
x[Math.round(o*rate)+i]+=f(t,(r=r*16807%2147483647)/1073741824-1)*K(t*900)*K((n-t)*30)
}
}
for(let j=0;j<(hit?1:4);j++){
let q=hit?0:1.5+2*j
if(!hit)add(q-1.4,.6,t=>.19*sin((1800+j*350)*t)*exp(-6*t))
add(q,.24,(t,r)=>.52*sin(t*450+9*(1-exp(-85*t)))*exp(-22*t)+.26*r*exp(-37*t)+.1*sin(1411*t)*exp(-43*Math.abs(.064-t)))
}
if(hit!=1)[0,4,7,12,16,19,24].slice(0,hit==3?7:4).forEach((k,i)=>add((hit?0:7.5)+.11+i*.107,1,t=>.17*sin(t*1960*2**(k/12))*exp(-5*t)))
return b
}
window.BINGO={seconds:12,draw,sound}
function paint(){
cancelAnimationFrame(frame)
let t=matchMedia('(prefers-reduced-motion: reduce)').matches?5:now()-start
draw(C.getContext('2d'),t,C.width,C.height,true)
if(t<(prize?3:.26))frame=requestAnimationFrame(paint)
}
function save(){
try{localStorage[key]=who;localStorage[key+'.'+who]=JSON.stringify([marks,award,prize])}catch{Y.textContent+=' · this tab only'}
}
function show(){
for(let [i,b] of [...U.children].entries())b.setAttribute('aria-pressed',!!marks[i])
M.hidden=!prize||marks.every(Boolean)
A.hidden=!award
Y.textContent=bad||(prize?(M.hidden?'full house! the tea urn grew wings.':'bingo!')+' same minute? you both win.':who?award?marks.filter(x=>!x).length+' to a full house · tap again to undo':'four across, down or diagonally · tap again to undo':'same name, same card · add an initial if you share a name')
A.disabled=!photo
if(award&&photo?.award!=award){
A.disabled=true
let a=document.createElement('canvas'),p=marks,l=prize,f=award
a.width=1080;a.height=1350;marks=f[0];prize=true
draw(a.getContext('2d'),3,1080,1350,true)
marks=p;prize=l
a.toBlob(b=>{if(b&&award==f){photo=new File([b],'bingo.png',{type:b.type});photo.award=f;A.disabled=false}})
}
paint()
}
function dab(i){
if(!who||i==5)return
bad='';last=i;start=now()
marks[i]=marks[i]?0:1+floor(Math.random()*999)
let full=marks.every(Boolean),hit=1
prize=false
if(!win(marks))award=null
else if(award&&!marks[i]&&award[0][i]){
let old=award[0].slice()
old[i]=0
award=win(old)?[old,award[1]]:null
}
if(win(marks)&&(!award||full)){
award=[marks.slice(),new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})];prize=true;hit=full?3:2
}
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=sound(24000,hit);s.connect(ac.destination);s.start()
}catch{}
show();save()
}
let big=document.createElement('button')
big.textContent='big print'
big.onclick=()=>{big.textContent=U.classList.toggle('list')?'card':'big print';U.firstChild.focus()}
U.parentElement.before(big)
function play(n){
big.hidden=!n
who=n;d=deal(v,n||'near the dip')
H.hidden=U.hidden=!n;N.hidden=!!n
marks=d.map((_,i)=>+(i==5));award=null;prize=false
if(n)try{
let r=JSON.parse(localStorage[key+'.'+n])
if(Array.isArray(r?.[0])&&r[0].length==16&&r[0][5]&&(!r[1]||r[1][0]?.length==16))[marks,award,prize]=r
}catch{}
U.replaceChildren()
d.forEach((s,i)=>{
let b=document.createElement('button')
b.setAttribute('aria-label','row '+(1+(i>>2))+', column '+(1+i%4)+', '+(i==5?'free, ':'')+s)
if(i==5)b.setAttribute('aria-disabled','true')
b.textContent=(i==5?'free · ':'')+s
b.onclick=()=>dab(i);U.append(b)
})
start=-5;show()
if(n)save()
}
function join(n){
n=n.trim().normalize()
if(!n||L(n).length>20)return Y.textContent='your name · up to 20 letters'
bad='';play(n);U.firstChild.focus({preventScroll:true})
}
N.onsubmit=e=>{e.preventDefault();join(N.elements[0].value)}
for(let s of ['the dj','near the dip','the plus one','the quiet one','dad','the cat']){
let b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=()=>join(s);$('form div').append(b)
}
$('#name').onclick=()=>{try{localStorage.removeItem(key)}catch{}
N.reset();play('');N.elements[0].focus()}
M.onclick=()=>{prize=false;show();save()}
A.onclick=()=>photo?share(photo):show()
let opt={width:1080,height:1350,fps:30},id=location.hash&&!bad?v[0]:Date.now()
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
async function share(f){
let files=[f]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
G.fit(D)
$('#make').onclick=()=>D.showModal()
$('#back').onclick=()=>D.close()
P.add(new Option('this game'))
sets.forEach(([s])=>P.add(new Option(s)))
let X=$('dialog input')
X.value=v[1];W.value=v[2].join('\n')
D.oninput=()=>{id=Date.now();file=null;I.textContent='';B.hidden=true;F.textContent='as a video'}
P.onchange=()=>{W.value=(P.selectedIndex?sets[P.selectedIndex-1].slice(1):v[2]).join('\n');D.oninput()}
function draft(){
let a=[id,X.value.trim(),W.value.split('\n').map(s=>s.trim()).filter(Boolean)]
if(valid(a))return a
let k=[a[1],...a[2]].findIndex(s=>L(s).length>42)
I.textContent=k>=0?(k?'line '+k:'free square')+' · 42 letters at most':a[2].length<16||a[2].length>24?'16–24 lines, please':!unique(a[2])?'one line repeats':!a[1]?'write the free square':'a little shorter for the link'
}
$('#join').onclick=()=>{let a=draft();if(a){D.close();location.href='/bingo/you/#'+G.write(a)}}
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(location.origin+'/bingo/you/#'+G.write(a),{info:I,box:B})
}
D.oncancel=e=>{if(clip)e.preventDefault()}
F.onclick=async()=>{
if(file)return share(file)
let a=draft()
if(!a)return
if(!movie)return I.textContent='try the link instead'
D.inert=true;clip=[deal(a,who||'near the dip'),who||'near the dip']
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'bingo.mp4',{type:'video/mp4'});F.textContent='send the video'
}catch{F.textContent='try again'}
finally{clip=null;D.inert=false}
}
try{who=localStorage[key]||''}catch{}
play(who)
document.fonts.load('700 16px Jost').then(()=>{photo=null;show()},paint)
G.nap(()=>{G.close(ac);ac=null;cancelAnimationFrame(frame)},paint)
window.onhashchange=()=>location.reload()
})()
