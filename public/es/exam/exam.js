/* An exam about one person. Somebody writes three to seven questions about themselves, each with three answers, and ticks the right one. Whoever gets it sits it, in a hall with a big clock, and then a red pen comes down the page and marks it: ticks, a cross that turns into a kiss, half a mark for a wrong answer that’s better than the truth, and a remark in the margin. The marked paper goes back, and then it’s the other one’s turn. It prints blank on one sheet for a table of people. The answers are lightly scrambled in the link and it runs on trust: pointcast.xyz/exam/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,D=$('dialog'),F=$('form'),C=$('canvas'),N=$('#name'),S=$('#say'),V=$('#film'),B=$('footer input'),I=$('footer div'),A=$('nav'),T=$('section'),L=G.letters,
{sin,cos,min,max,floor,exp}=Math,K=x=>max(0,min(1,x)),list=s=>s.split('|'),
yes=list("tú sí estabas ahí.|punto completo.|lo revisé dos veces.|hasta la coma.|brillante y sin hacer ruido.|mi diario dice lo mismo.|¿quién te lo dijo?|hubo ayuda desde dentro.|muy mío.|yo también.|qué precisión.|caso cerrado.|estrella de oro.|buen ojo.|tomaste apuntes.|mamá dice que sí.|ya me preocupa un poco.|de manual.|palabra por palabra.|nada que corregir.|diste en el clavo.|para enmarcar.|esto sí es novedad.|con calma.|una delicia.|esa misma.|confiesa. fue suerte.|cuéntaselo a la clase.|yo también me acuerdo.|ahí me atrapaste.|un pequeño triunfo.|la mejor nota de la clase.|hasta los domingos.|se acabó el secreto.|buena investigación.|sí. todavía.|una palomita de terciopelo.|tal como decía el anuncio.|diez de diez.|los archivos lo confirman.|se nota el cariño.|sí que me conoces.|toma una galleta.|tanta precisión duele.|me declaro culpable.|sin dudarlo.|qué pulcritud.|tenías que ser tú.|esa parte la guardé.|tenemos testigo."),
no=list("de hecho, es mejor.|ya quisiera.|qué tentación.|el año que viene.|la intención era esa.|eso fue el martes.|te equivocaste de gemelo.|excelente rumor.|igual empiezo.|todavía no.|pregúntale al gato.|qué bonita teoría.|en otra vida.|guarda esa idea.|qué interpretación tan audaz.|en la película, sí.|ojalá.|tibio, tibio.|una vez, en un sueño.|poesía pura.|buen intento, eso sí.|casi somos así.|en un buen día.|te equivocaste de capítulo.|me gusta tu versión.|había que intentarlo.|qué detalle.|prueba con la segunda parte.|de eso me acabo de enterar.|con sombrero, tal vez.|en una vida paralela.|falta una página.|giro inesperado.|vuelve a preguntar en mayo.|culpa del reloj.|otra década.|apuestas alto.|buena coartada.|ficción muy creíble.|quédate con el lápiz.|te equivocaste de andén.|te acepto la idea.|por un momento te creí.|desde el diluvio, no.|tal vez después del té.|qué valor.|da para un cuento.|el jurado dudó.|casi digo eso.|mejor un beso."),
starts=list("qué pido cuando no tengo hambre|la canción a la que le subo el volumen|antes del café soy|lo que nunca presto|mi primera palabra|mi mejor excusa|cómo llamaría a mi barco|mi truco para las fiestas|siempre llevo de repuesto|dónde escondo los regalos|mi domingo por la mañana|lo primero que meto en la maleta"),
sample=['Sam','',[
['¿qué manejo al amanecer?','un tranvía','la camioneta de la panadería','un ferry',2],
['¿quién viaja gratis?','una garza','el alcalde','una banda de metales',0,'se baja en el molino.'],
['¿qué llevo en el termo?','té','sopa de chícharos','más río',10],
['mi sirena de niebla toca','una nota larga','abba','tres cortas',0,'','sí lo intentamos.'],
['¿qué estoy construyendo en casa?','una caseta','un ferry más pequeño','un nido',1,'para la garza.']
],'',[]]
let v=sample,clip,file,movie,busy,ac,bad='',page=0,raf,start,mode,anim,picks=[]
function pack(a){
let b=structuredClone(a)
b[2].forEach((r,i)=>{if(!Number.isInteger(r[4]))throw 0;r[4]^=37+i*13+r[0].length%31})
return b
}
const valid=(s,n)=>typeof s=='string'&&s.trim()&&L(s).length<=n
function read(){
let a=pack(G.read()),[x,y,q,g,p]=a
if(location.hash.length>2200||!Array.isArray(a)||a.length!=5||!valid(x,16)||y!==''&&!valid(y,16)||typeof g!='string'||g&&!/^[ABCD]\+$/.test(g)||!Array.isArray(q)||q.length<3||q.length>7||q.some(r=>!Array.isArray(r)||r.length<5||r.length>7||r.some((s,i)=>i==4?!Number.isInteger(s)||s<0||s>11:i>4&&s===''?false:!valid(s,[48,26,26,26,0,38,38][i])))||!Array.isArray(p)||p.length&&(!y||p.length!=q.length||p.some(i=>![0,1,2].includes(i))))throw 0
return a
}
if(location.hash||location.pathname.includes('/you/'))try{v=read()}catch{bad="falta parte del enlace. igual hay regalo."}
const title=a=>'examen sobre '+a[0]+' · sin apuntes',rules='tiempo límite: el que quieras. prohibido hablar. (sí puedes hablar.)',
points=(r,j)=>r[4]%3==j?1:floor(r[4]/3)==j+1?.5:0,
total=a=>a[2].reduce((n,r,i)=>n+points(r,a[4][i]),0),
grade=a=>'DCBA'[floor(3*total(a)/a[2].length)]+'+',
note=a=>['se prolonga el recreo hasta nuevo aviso.','te guardé un lugar.','nos vemos después de clase. llevo pastel.','el próximo examen lo pones tú.'][floor(3*total(a)/a[2].length)],
remark=(a,i)=>{
let r=a[2][i],ok=points(r,a[4][i])==1
return r[ok?5:6]||(ok?yes:no)[(a[0].length+i*17+a[4][i]*3)%50]
}
function scene(c,w,h,a,i,t=0,m=0,f=1,time=0){
let [x,y,q,g,p]=a,r=q[i],j=p[i],z=min(w/360,h/450),d='#232735',b='#be312a',e='#fff2cf',l='#e4a24f',
R=(f,x,y,w,h,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},
O=(f,x,y,r)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()},
P=(f,s,n)=>{let a=new Path2D('M'+s);if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}},
W=(s,y,n,w=290,f=d,x=180)=>{
c.direction=G.way(s);c.fillStyle=f;c.font=n+'px Georgia,serif';c.fillText(s,x,y,w)
},at=(x,y,u=0)=>{c.save();c.translate(x,y);c.rotate(u)},pop=()=>c.restore()
at(w/2,h/2);c.scale(z,z);c.translate(-180,-225)
c.textAlign='center';c.lineCap=c.lineJoin='round'
R('#35615c',-500,-500,1400,1400)
R('#d5b380',0,0,360,64)
for(let x of [9,237]){
R(d,x,0,114,61)
for(let j=0;j<3;j++)R('#ffe6a1',x+5+j*36,0,31,54)
for(let j=0;j<11;j++){
R('#693e32',x+j*10,35,9,48,3)
R('#ebc98e',x+j*10,35,5,46,3)
}
}
for(let [r,k] of [[39,d],[36,l],[32,d],[30,e]])O(k,180,43,r)
for(let j=0;j<12;j++){at(180,43,j*.5236);R(d,-1,-28,2,5);pop()}
P(d,'166 34L180 43L192 22',3)
at(180,43,time*.105);R(b,-.7,-26,1.4,33);pop()
R('#984830',-5,83,370,400)
for(let j=0;j<320;j++)R(j%4?'#ffc56724':'#54222c55',sin(j*7)*211+60,83+j*37%370,165,1)
at(180,260)
c.scale(f,1);c.translate(-180,-260)
R('#351e2277',21,99,328,350)
R(e,16,93,328,348)
for(let j=0;j<500;j++)R('#98652513',177+157*sin(j*81),95+j*79%344,4,.7)
if(f>0){
R('#b8625844',54,174,1,201)
for(let y of [130,171,174,375])R(d,28,y,304,1)
W(title(a),123,'bold 26',234)
W('nombre',157,14,60,d,60)
R(d,94,164,227,1)
W(y,157,'italic 19',210,d,202)
if(!r){
W('INFORME FINAL',204,'bold 15')
at(180,269,-.12)
W(grade(a),0,'bold 67',146,b,0)
P(b,'-67 0C-83 -65 74 -82 67 -16S-61 26 -67 0',3);pop()
W(y+'   ·   '+total(a)+' / '+q.length,330,21)
W(note(a),357,'italic 18',296,b)
if(g)W(x+'  '+g+'     /     '+y+'  '+grade(a),414,'bold 21')
else W('firma de '+x,416,'italic 21')
}else{
let parts=G.fold((i+1)+'. '+r[0],27,2)
if(!parts[1])W(parts[0],208,'bold 21',300)
else{
W(parts[0],195,'bold 17',300)
W(parts[1],215,'bold 17',300)
}
for(let k=0;k<3;k++){
let y=251+46*k
R('#83653455',60,y+18,257,1)
O('#ceac753d',43,y-6,14);W('ABC'[k],y,15,22,d,43)
W(r[k+1],y,18,222,d,177)
}
W((i+1)+' / '+q.length,115,11,30,d,320)
if(!m||m==3)W(rules,410,13,294)
let Y=245+j*46,h=m==2,v=points(r,j),ok=v==1,
u=K((t-.25)*2.6),X=43+18*cos(u*7),Z=Y+14*sin(u*7)+6*sin(30*t)*(1-u)
if(j!=null&&m!=3){
c.beginPath();c.ellipse(43,Y,18,14,-.1,0,7*(h||!m?1:u))
c.strokeStyle='#44393a';c.lineWidth=1.9;c.stroke()
}
if(h){
let s=K((t-.12)*3),k=K((t-.47)*3)
at(304,Y)
let pts=ok?[[-10,0],[-2,9],[18,-18]]:[[-10,-9],[9,10],[10,-10],[-9,9]]
for(let n of [0,1]){
let [[x,y],[a,b0]]=pts.slice(n*(ok?1:2)),u=K(s*2-n)
if(!n||u){X=x+(a-x)*u;Z=y+(b0-y)*u}
if(u)P(b,x+' '+y+'L'+X+' '+Z,3)
}
if(!ok){
c.globalAlpha=k
P(b,'-17 0Q-5 -13 0 -7Q7 -12 17 0Q0 21 -17 0')
P(e,'-10 0Q0 4 10 0',1.6);c.globalAlpha=1
W(v?'½':'',5,18,24,b,25)
O(b,-277,245+r[4]%3*46-Y,3)
}
pop();X+=304;Z+=Y
at(180,409,-.04)
let line=remark(a,i)
c.font='italic 20px Georgia,serif'
let span=min(288,c.measureText(line).width),dx=span*(G.way(line)=='rtl'?-1:1),x=(k-.5)*dx
c.beginPath();c.rect(x,-25,-dx*k,54);c.clip()
W(line,0,'italic 20',288,b,0);pop()
let travel=K((t-.43)*15)
X+=(180+x-X)*travel;Z+=(404+4*sin(t*98)-Z)*travel
}
if(!m||t<1){
if(m==3){X=72+sin(time*4)*7;Z=287+46*sin(time*2)*cos(time*.91)}
if(!m)at(332,385,-1.52)
else at(X+144*(1-K(t*7)+K((t-.8)*5)),Z,-.64)
P('#45202342','0 7L123 3V18Z')
P('#daa068','0 0L23 -6V6')
P(h?b:d,'0 0L9 -3V3')
R(h?b:l,21,-6,158,12,2)
R('#fff6',23,-4,152,2)
R(d,151,-6,8,12)
if(m){
P('#653335','44 3Q32 -22 53 -24Q86 -31 107 0L329 198L293 256L69 62Q29 54 44 3')
P('#da814e','46 3Q34 -21 55 -22Q84 -28 105 2L329 194L298 251L70 59Q36 52 46 3')
R('#f8b678',37,0,47,20,10);R('#ffe0ae',40,3,15,12,6)
at(115,65,.72);R(d,-8,-43,330,86,7);R('#547779',-6,-40,310,79,7);R(e,3,-40,7,79);O(l,23,17,5);pop()
P('#93452e','51 23L72 23M57 36L75 35',2)
}else R('#cf6d50',159,-6,20,12,2)
pop()
}
}
}
pop();pop()
}
function sound(rate,m=0){
let a=clip||v,n=a[2].length,b=new AudioBuffer({sampleRate:rate,length:rate*(m?2:12),numberOfChannels:1}),d=b.getChannelData(0),s=37,z=0
for(let i=0;i<d.length;i++){
let t=i/rate,k=m||(t<4||!a[4].length?1:2),u=m?t/(m==1?.72:1.9):k==1?t-2:(t-4)*n/6%1,
x=(s=s*16807%2147483647)/1073741824-1
z+=.24*(x-z)
d[i]=(x-z)*(.12+.08*sin(52*u)+.03*sin(371*u))*(k==1?exp(-95*(u-.46)**2):t>=10?0:exp(-470*(u-.16)**2)+exp(-290*(u-.34)**2)+exp(-90*(u-.64)**2))
if(!m)d[i]+=.1*z*exp(-24*(t-.7)**2)+.076*(sin(3100*t)+x)*exp(-58*(t%1))
}
return b
}
window.EXAM={seconds:12,sound,draw(c,t,w,h){
let a=clip||v,n=a[2].length,u=(t-4)*n/6,k=a[4].length
if(!k){
let t1=K(t/12)*n
return scene(c,w,h,a,min(n-1,floor(t1)),.44,3,t1<1||t1>=n?1:K((t1%1)*9),t)
}
scene(c,w,h,a,k&&u>=0?min(n,floor(u)):0,k&&u>=0?u%1:k&&t>=2?t-2:.44,k&&u>=0?2:k&&t>=2?1:3,-cos(3.14159*K(t-.2)),t)
}}
let q=v[2],n=q.length,done=v[4].length,returned=!!done,foot=$('footer'),home=foot.parentElement,calm=matchMedia('(prefers-reduced-motion:reduce)')
function button(p,s,fn){
let b=document.createElement('button')
b.textContent=s;b.onclick=fn;b.type='button';p.append(b);return b
}
let taps=[0,1,2].map(j=>{
let b=button($('main'),'',()=>{
if(anim||done)return
picks[page]=j;run(1)
})
b.style.top=49+j*10.2+'%'
return b
})
function fresh(){
file=null;V.textContent='en video';I.textContent='';B.hidden=true
}
function send(a){
let s=G.write(pack(a))
if(s.length>=2200)return I.textContent='un poco más corto para que quepa en el enlace'
G.send(location.origin+'/es/exam/you/#'+s,{info:I,box:B})
}
function paint(t=1,m=done?2:0){
scene(C.getContext('2d'),1080,1350,done?v:[v[0],'',q,'',picks],page,t,m,1,calm.matches?0:performance.now()/1000)
}
function ui(i=page){
anim=0;$('#make').disabled=false;page=i;A.replaceChildren()
let r=q[i],j=(done?v[4]:picks)[i],nav=(s,f)=>button(A,s,f)
N.hidden=!!done
taps.forEach((b,k)=>{
b.hidden=!!done
if(!done){
b.setAttribute('aria-label',r[k+1])
b.setAttribute('aria-pressed',k==j)
}
})
S.textContent=bad||(r?(i+1)+'. '+r[0]+(done?' · '+r[j+1]+' · '+points(r,j)+' pt · respuesta: '+r[r[4]%3+1]+' · '+remark(v,i):' · toca tu respuesta'):(v[3]?v[0]+' '+v[3]+' · ':'')+v[1]+' '+grade(v)+' · '+total(v)+' de '+n+' · '+note(v))
bad=''
if(i&&r)nav('volver',()=>ui(i-1))
if(i<n-1&&j!=null||done&&r)nav(done&&i==n-1?'nota':'siguiente',()=>ui(i+1))
if(!done&&q.every((_,k)=>picks[k]!=null))nav('entregar',()=>{
if(!valid(N.value.trim(),16)||G.write(pack([v[0],N.value.trim(),q,v[3],picks])).length>=2200){S.textContent='prueba con un nombre corto · hasta 16 letras';return N.focus()}
v[1]=N.value.trim();v[4]=picks;done=true;page=0;run(2)
})
if(done&&!r){
nav('ver notas',()=>ui(0))
if(!returned)nav('ahora te toca el mío',()=>edit(true))
A.append(foot)
$('#send').onclick=()=>send(v)
$('#send').textContent='enviar ya corregido'
fresh()
}
paint()
}
function run(k){
anim=k;$('#make').disabled=true
let i=page
A.replaceChildren();taps.forEach(b=>b.hidden=true);N.hidden=!!done
function begin(){
start=performance.now()
try{
ac??=new AudioContext();ac.resume()
let s=ac.createBufferSource();s.buffer=sound(24000,k);s.connect(ac.destination);s.start()
}catch{}
if(done)S.textContent='corrigiendo la '+(page+1)
tick()
}
function tick(){
let t=(performance.now()-start)/(done?2450:720)
if(t>=1){
if(done&&++page<n)return begin()
ui(done?n:min(n-1,i+1));if(!done)(i<n-1?taps[0]:A.lastChild).focus({preventScroll:true});return
}
let ink=done?K(t*2450/1900):t
if(!calm.matches||t<.05)paint(calm.matches?1:ink,k)
if(done&&ink>.79&&S.textContent.startsWith('corrigiendo la '))S.textContent=(page+1)+' · '+points(q[page],picks[page])+' pt · '+remark(v,page)
raf=requestAnimationFrame(tick)
}
begin()
}
N.setAttribute('aria-label',title(v)+'. '+rules+' tu nombre, hasta 16 letras')
N.value=v[1]
setInterval(()=>{if(!anim&&!done&&!D.open&&!document.hidden&&!calm.matches)paint()},1000)
G.nap(()=>{cancelAnimationFrame(raf);G.close(ac);ac=null},()=>{if(anim)run(anim)})
ui()

let setter=$('form input'),add=$('#add')
function row(){
let d=document.createElement('fieldset')
T.append(d)
function field(tag,s){
let x=document.createElement(tag)
x.setAttribute('aria-label',s);d.append(x);return x
}
function menu(s,a){
let b=field('select',s)
a.forEach(x=>b.add(new Option(x)));return b
}
let z=menu('ideas para empezar',['ideas para preguntas…',...starts])
list('pregunta|A|B|C|si acierta|si falla').forEach((s,i)=>{
let x=field('input',s)
x.dir='auto';x.required=i<4;x.placeholder=s+' · '+[48,26,26,26,38,38][i]
})
z.onchange=()=>{if(z.selectedIndex)d.children[1].value=z.value}
for(let s of ['✓','½'])menu(s,[s=='✓'?'respuesta correcta…':'sin medio punto',...list('A|B|C').map(x=>s+' '+x)])
button(d,'quitar',()=>{d.remove();count();fresh()})
count()
}
function count(){
for(let d of T.children)d.lastChild.hidden=T.children.length==3
add.hidden=T.children.length==7
}
for(let i=0;i<3;i++)row()
add.onclick=()=>{row();fresh();T.lastChild.scrollIntoView()}
function draft(local=false){
let a=[setter.value.trim(),mode?v[0]:'',[],mode?grade(v):'',[]]
if(!valid(a[0],16)){setter.setCustomValidity('nombre de hasta 16 letras');setter.reportValidity();setter.setCustomValidity('');return}
for(let d of T.children){
let [,q,a1,b,c,r,w,x,y]=d.children,k=x.selectedIndex,j=y.selectedIndex
let s=[q,a1,b,c,r,w].map(e=>e.value.trim()),i=s.findIndex((v,i)=>(i<4||v)&&!valid(v,[48,26,26,26,38,38][i]))
if(i>=0||!k||j==k){
let e=i>=0?d.children[i+1]:!k?x:y
e.setCustomValidity(i>=0?e.placeholder:!k?'elige la respuesta correcta':'dale el medio punto a otra respuesta')
e.reportValidity();e.setCustomValidity('');return
}
let answers=s.slice(1,4).map(x=>x.normalize())
let dup=answers.findIndex((x,i)=>answers.indexOf(x)<i)
if(dup>=0){
let e=d.children[dup+2]
e.setCustomValidity('escribe tres respuestas distintas')
e.reportValidity();e.setCustomValidity('');return
}
s.splice(4,0,k-1+3*j);a[2].push(s)
}
let b=structuredClone(a)
b[1]='W'.repeat(64);b[4]=b[2].map(()=>2)
if(local||G.write(pack(b)).length<2200)return a
I.textContent='acorta una línea para que quepa el examen corregido'
}
function edit(m){
if(anim||busy)return
mode=m;if(m)setter.value=v[1]
home.append(foot);fresh()
$('#send').onclick=null;$('#send').textContent='enviar'
D.showModal();D.scrollTop=0
}
$('#make').onclick=()=>edit(false)
G.fit(D)
F.oninput=fresh
F.onsubmit=e=>{e.preventDefault();let a=draft();if(a)send(a)}
$('#back').onclick=()=>D.close()
D.onclose=()=>ui()
D.oncancel=e=>{if(busy)e.preventDefault()}
$('#print').onclick=()=>window.print()
$('#paper').onclick=()=>{if(draft(true))window.print()}
window.onbeforeprint=()=>{
let a=D.open?draft(true):v
if(!a)return
let d=$('article')
d.textContent=''
let h=document.createElement('h2')
h.textContent=title(a);d.append(h,rules,'   nombre ______________')
a[2].forEach(([s,a,b,c],i)=>{
let p=document.createElement('p')
p.textContent=(i+1)+'. '+s
p.append(document.createElement('br'),'○ '+a+'     ○ '+b+'     ○ '+c)
d.append(p)
})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
V.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
if(!movie)return I.textContent='prueba con el enlace'
clip=D.open?draft(true):v
if(!clip)return
let p=D.open?F:document.body
busy=p.inert=true
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>EXAM.draw(c,t,1080,1350),onProgress:p=>V.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'exam.mp4',{type:'video/mp4'});V.textContent='enviar o guardar'
}catch{V.textContent='reintentar'}
finally{busy=p.inert=false;clip=null}
}
onhashchange=()=>location.reload()
})()
