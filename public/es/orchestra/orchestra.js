/* An orchestra you conduct with one finger. Eleven players and a snail with a triangle who’s been counting since Monday. How fast and how loud is up to you, and what comes back in the link is your performance, played again exactly the way you waved it. Nobody’s ever told they were bad at it, and for somebody who’s had a hard day the snail doesn’t miss: pointcast.xyz/orchestra/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 set=(s,v)=>$(s).textContent=v,show=(s,v=true)=>$(s).hidden=!v,
 C=$('#art'),F=$('#film'),I=$('#status'),B=$('#link'),S=$('#sound'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now()/1000,
 {min,max,abs,sin,cos,PI,round,floor,ceil,exp,hypot}=Math,tau=2*PI,
 K=(x,l=0,h=1)=>min(h,max(l,x)),E=x=>K(x)**2*(3-2*K(x)),mix=(a,b,u)=>a+(b-a)*u,
 iso=s=>'\u2068'+s+'\u2069',hz=24,rate=48000,block=rate/hz,limit=32*hz,
 entries=`
another trip round the sun|otra vuelta al sol
the chair by the window|la silla junto a la ventana
a very grand entrance|entrada triunfal
the upstairs moon|la luna del piso de arriba
for a birthday|para un cumpleaños
for a hard day|para un día difícil
for something you did|por algo que lograste
a lullaby|para dormir
pointcast|pointcast
sound on|sonido
sound off|sin audio
retry sound|reintentar
my own turn|mi turno
i conducted this for you.|dirigí esto para ti.
eleven players on a wooden stage. one snail on triangle.|once músicos en un escenario de madera. y un caracol al triángulo.
tap tap|toc toc
one more tap|otra vez
for · 16 letters|para · 16 letras
conductor · 16 letters|quien dirige · 16 letras
a line for the program · 60 letters|una línea para el programa · 60 letras
anyone with the link can read the program.|quien tenga el enlace puede leer el programa.
go back|volver
take the baton|a dirigir
cue the snail|dale la señal
faster|rápido
slower|lento
louder|sube
softer|baja
hush the dog|sin canto
let him sing|que cante
pause|pausa
resume|seguir
send it|enviar
as a video|en video
copy link|copiar
the street orchestra|la orquesta de la calle
with the snail (triangle)|con el caracol (triángulo)
how to conduct|cómo dirigir
draw beats on the stage. quick beats for speed, wide ones for volume. tiny ones at the edge for a whisper.|marca el compás en el escenario. rápido para acelerar, amplio para subir el volumen. muy cortito en la orilla para un susurro.
point to bring someone out. hold still to stretch a note. lift your finger and they’ll keep your beat for two bars.|señala a quien quieras oír más. deja el dedo quieto para alargar una nota. si lo levantas, siguen tu ritmo dos compases.
or tap in time. ↑ faster, ↓ slower, → louder, ← softer. space cues the snail. you can use the buttons for everything.|también puedes dar toques al ritmo. ↑ más rápido, ↓ más lento, → más fuerte, ← más suave. la barra espaciadora avisa al caracol. todo se puede hacer con los botones.
watch for the gold circle. point at the snail as it closes, or tap his button. there’s another chance on the last chord.|cuando se cierre el círculo dorado, señala al caracol o toca su botón. hay otra oportunidad en el último acorde.
you can also just listen. they know the way.|también puedes escuchar sin hacer nada. se la saben.
the conductor has a cold. could you fill in?|quien dirige se resfrió. ¿nos ayudas?
pick a piece|elige pieza
hear a little concert|ver un concierto
he’s been counting since Monday. he has one note.|lleva contando desde el lunes. tiene una sola nota.
the triangle comes in near the end.|el triángulo entra casi al final.
{n} of 60 letters|{n} de 60 letras
a name, please. up to 16 letters.|escribe un nombre de hasta 16 letras.
just a line, up to 60 letters.|una sola línea, hasta 60 letras.
a shorter name or line will fit the link.|usa nombres más cortos o una frase más breve.
everyone looks up.|todos levantan la vista.
use a finger on the stage, or the buttons below.|usa un dedo sobre el escenario o los botones de abajo.
a small conductor in tails. a coat on the next seat.|alguien de frac dirige la orquesta. en la butaca de al lado hay un abrigo.
row C. a good seat. the coat next to you is mine.|fila C. buen lugar. el abrigo de al lado es mío.
row C. this seat is yours.|fila C. este lugar es para ti.
take your seat|a tu lugar
play it again|otra vez
start over|de nuevo
another take|otra toma
edit program|editar
applaud|aplaude
throw a flower|una flor
conduct one back|dirige otra
the house applauds.|aplausos en la sala.
a flower lands by the triangle.|cae una flor junto al triángulo.
for {name}|para {name}
conducted by {name}|dirige {name}
keep the program|guardar
print program|imprimir
program.png|programa.png
save picture|guardar
large print|ampliar
close|salir
you have the baton.|la batuta es tuya.
your performance is on the program.|tu concierto ya está en el programa.
they played this one for you, all by themselves.|esta vez tocaron para ti, sin que nadie dirigiera.
they played without a conductor.|la orquesta tocó por su cuenta.
the snail came in on cue.|el caracol entró a tiempo.
the snail came in on the last chord.|el caracol entró en el último acorde.
he lowered the triangle very gently.|bajó el triángulo con mucho cuidado.
one clear note from the triangle.|una nota clara del triángulo.
the strings take the tune.|las cuerdas llevan la melodía.
the flute takes a breath.|la flauta toma aire.
the piano comes in just behind.|el piano entra un poquito después.
the brass comes forward.|se oyen más los metales.
the harp takes its time.|el arpa se toma su tiempo.
a note held between two bows.|una nota entre dos arcos.
the whole room goes quiet.|la sala se queda en silencio.
two bars on their own.|dos compases por su cuenta.
they hold the note. they look at each other.|sostienen la nota. se miran.
strings. too loud. the badger’s enjoying himself.|cuerdas. demasiado fuerte. el tejón está feliz.
the orchestra swells.|crece la música.
the goose is there already.|el ganso ya se adelantó.
the elephant is on the way.|el elefante ya viene.
the moles have turned the same page twice.|los topos pasaron dos veces la misma página.
the cricket would rather be asked.|el grillo prefiere que le pidan permiso.
the sloth has decided to come in.|el perezoso decidió entrar.
the hen takes the tune.|la gallina lleva la melodía.
the hedgehog is playing very softly.|el erizo toca muy suave.
a little more tuba.|un poco más de tuba.
the dog is saving his breath.|el perro guarda el aliento.
the last note belongs to the dog.|la última nota es del perro.
one last chord.|un último acorde.
the snail is ready.|el caracol ya está listo.
point now|ahora
the snail lifts his triangle.|el caracol levanta el triángulo.
ting. he’s quite overcome.|tin. está que no cabe en su concha.
the triangle rings.|suena el triángulo.
the last chord is his, too.|el último acorde también es suyo.
the last chord is coming.|ya llega el último acorde.
the music is paused.|la música está en pausa.
the hall is quiet.|la sala está en silencio.
the program is ready. tap again to save it.|ya está el programa. toca otra vez para guardarlo.
no picture this time. try printing.|no salió la imagen. prueba a imprimir.
one moment, then try again.|un momento y vuelve a intentar.
nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
cancel · {n}%|parar · {n}%
send or save|compartir
tap to record|grabar
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
orchestra.mp4|orquesta.mp4
orchestra.webm|orquesta.webm
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
this one’s|esta va
for you.|para ti.
C|C
Jo|Jo
Sol|Sol
i saved you the good seat.|te guardé el mejor lugar.
meet the orchestra|la orquesta
back row, from the left. elephant, piano. badger on a box, double bass. walrus, tuba. sloth, harp.|al fondo, desde la izquierda. elefante al piano. tejón sobre una caja al contrabajo. morsa a la tuba. perezoso al arpa.
middle row. hen, flute. goose, trombone. hedgehog, clarinet. dog, the last note.|en medio. gallina a la flauta. ganso al trombón. erizo al clarinete. perro a cargo de la última nota.
front row. cricket, first violin. two moles, two violins, one stand, one pair of glasses. on the right, the snail and his triangle.|en primera fila. grillo, primer violín. dos topos, dos violines, un atril y un par de lentes. a la derecha, el caracol y su triángulo.
the snail’s part is taken care of.|el caracol ya sabe cuándo entrar.
without voice|sin voz
with voice|con voz
at the stand, tap twice. then move your finger over the players.|toca dos veces el atril. luego mueve el dedo sobre la orquesta.
the snail is counting.|el caracol está contando.
a good seat in row C|un buen lugar en la fila C
the snail waits for the last chord.|el caracol espera el último acorde.
the strings get louder.|las cuerdas suenan más fuerte.
the triangle is next.|sigue el triángulo.
ting!|¡tin!
your cue, snail|¡va, caracol!
cue given|señal dada
save changes|guardar
player|músico
hold note|alargar
elephant|elefante
badger|tejón
walrus|morsa
sloth|perezoso
hen|gallina
goose|ganso
hedgehog|erizo
dog|perro
cricket|grillo
left mole|topo de la izquierda
right mole|topo de la derecha
dog on vocals|canta el perro
listen to a concert|oír un concierto
the snail’s been counting since Monday. he has one note.|el caracol lleva contando desde el lunes. tiene una sola nota.
ting. he forgets what comes after one.|¡tin! se le olvidó qué viene después del uno.
tap in time, or use ↑ faster, ↓ slower, → louder, ← softer. choose a player and press hold note. press again to let go.|marca el ritmo con toques, o usa ↑ más rápido, ↓ más lento, → más fuerte, ← más suave. elige quién toca y pulsa «alargar». pulsa otra vez para soltar la nota.
point at the snail as the gold circle closes. missed it? try the last chord. his button lets you cue him early, too.|señala al caracol cuando se cierre el círculo dorado. si se te pasa, prueba en el último acorde. con el botón puedes avisarle antes.
 `.trim().split('\n').map(s=>s.split('|')),dict=new Map(entries),
 route=location.origin+'/es/orchestra/you/#',
 clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 word=(s,n)=>typeof s==='string'&&s.length<=750&&clean(s)===s&&G.letters(s).length<=n&&
 /[^\p{Z}\p{M}\p{C}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s),
 idx=(v,n)=>Number.isInteger(v)&&v>=0&&v<n
// Each tick is two bytes. The high bit is the finger. Otherwise it's a rest or a button.
function compress(a){
 let s=''
 for(let v of a)s+=String.fromCharCode(v>>8,v&255)
 return btoa(s).replace(/=+$/,'')
}
function expand(s){
 if(typeof s!=='string'||!s.length||s.length>2048||!/^[a-zA-Z0-9+/]+$/.test(s))throw 0
 let raw=atob(s),a=[]
 if(raw.length%2)throw 0
 for(let i=0;i<raw.length;i+=2){
  let n=raw.charCodeAt(i)*256+raw.charCodeAt(i+1)
  if(n<32768&&n>6)throw 0
  a.push(n)
 }
 if(compress(a)!==s)throw 0
 return a
}
// version, piece, for, by, dedication, gestures, language
function valid(x){
 return Array.isArray(x)&&x.length===7&&(x[0]===1||x[0]===2)&&idx(x[1],4)&&word(x[2],16)&&word(x[3],16)&&
 (x[4]===''||word(x[4],60))&&idx(x[6],2)&&typeof x[5]==='string'&&x[5].length<=2048&&
 (route+G.write(x)).length<4000
}
const spanishPage=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')
function locale(){
 if(spanishPage)return true
 try{let x=G.read();return !!valid(x)&&x[6]===1}catch{return false}
}
const es=locale(),L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),title=i=>entries[i][+es],
 xy=(x,y)=>32768|(round(K(x/800)*255)<<7)|round(K(y/680)*127)
if(es){
 document.documentElement.lang='es';document.title=L(location.pathname.includes('/you/')?'a good seat in row C':'i conducted this for you.')
 function translate(e){
  for(let t of e.childNodes)if(t.nodeType===3&&dict.has(t.data)&&L(t.data)!==t.data)t.data=L(t.data)
 }
 document.querySelectorAll('button,h1,p,legend,label,summary,#crest').forEach(translate)
 for(let e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',L(e.getAttribute('aria-label')))
 new MutationObserver(()=>{
  translate(I);I.querySelectorAll('button').forEach(translate)
  if(!B.hidden)B.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(I,{childList:true,subtree:true})
}
// Four original miniatures. The tune is in eighth notes, a dot ties the preceding note.
// An uppercase chord is major. A lowercase chord is minor.
const scores=[
 [4,108,'C G a F C e F G a F G C',
 'E.G.AGC+.|B.AG.D.E|A.C+E+D+C+B.|G.F.A...|E.GA.C+.E+|D+.B.G...|A.B.C+..A|G...D.G.|C+.BA.E.G|A..GF.ED|G.ABG.D.|C.......'],
 [4,104,'F a d C B F g C d B C F',
 'A...G.F.|E...A...|D...F.G.|E.......|F...A.C+.|A...G...|D.G.A...|G...E...|F...E.D.|D...F...|G...G.E.|F.......'],
 [4,112,'G D G C e a D G C a D G',
 'D.D.G..B|A..FD...|G.B.D+..B|C+..GE...|B.B.E+..D+|C+.A.E...|F.A.D+..C+|B...G...|E.G.C+.E+.|A.A.C+.E+.|D+.C+BA.FD|G.......'],
 [3,79,'D G D b G D e A b G A D',
 'F.A.D+.|B...A.|F...E.|D.....|G.B.A.|F...D.|E...G.|E.....|D.F.B.|A...G.|E...C.|D.....']
]
const roots={C:48,D:50,E:52,F:53,G:43,A:45,B:46},scale={C:60,D:62,E:64,F:65,G:67,A:69,B:71}
const music=scores.map(([beats,bpm,chords,tune],piece)=>{
 let bars=chords.split(' ').map(n=>{
  let root=roots[n.toUpperCase()]+(n==='b'?1:0)
  return [root,root+(n===n.toUpperCase()?4:3),root+7]
 })
 let melody=tune.split('|').map(s=>{
  let notes=s.match(/[A-G]\+?|\./g),note
  return Array.from({length:beats*2},(_,j)=>{
   let a=notes[j]
   if(a&&a!=='.')note=scale[a[0]]+(a.length>1?12:0)+
    (piece===1&&a[0]==='B'?-1:(piece===2&&a[0]==='F'||piece===3&&'FC'.includes(a[0]))?1:0)
   return [note,a!=='.'&&!!a]
  })
 })
 return {beats,bpm,bars,melody,end:beats*11,solo:beats*7+beats-2}
})
// Piano, bass, tuba, harp, flute, trombone, clarinet, dog, cricket, left and right desks, guest.
const seats=[[104,237],[298,221],[489,226],[690,240],[100,394],[286,375],[474,381],[681,395],
 [83,553],[213,557],[342,555],[668,555]]
const offsets=[.145,.04,0,.31,.028,-.103,.045,0,.021,.048,.066]
function point(x,y){
 let best=1,found=-1
 for(let j=0;j<12;j++){
  let [a,b]=seats[j],q=((x-a)/(j===11?123:92))**2+((y-b+79)/(j===11?95:85))**2
  if(q<best){best=q;found=j}
 }
 return found
}
function session(piece){
 return {piece,...music[piece],frames:[],raw:[],beat:-.18,speed:1,goal:1,level:.66,vol:.66,hit:0,dog:true,
  used:false,held:false,down:false,brave:0,free:false,lastBeat:-40,lastTap:-40,lastMove:-40,lastCue:-40,
  final:-1,first:-1,focus:-1,fx:430,fy:440,vx:0,vy:0,arc:0,peak:0,until:-1,done:false}
}
function advance(m,input){
 let i=m.frames.length,t=i/hz,press=input>=32768,cmd=!press&&input,
  down=press||!!cmd&&m.down,x=press?((input>>7)&255)*800/255:m.fx,y=press?(input&127)*680/127:m.fy
 if(input)m.used=true
 let hit=point(x,y),newTap=down&&!m.down
 function beat(tap){
  let gap=i-(tap?m.lastTap:m.lastBeat)
  if(gap>=6&&gap<=32){
   m.goal=mix(m.goal,K(hz*60/m.bpm/gap,.5,1.51),.65)
   m.brave=0
  }
  if(tap)m.lastTap=i
  m.lastBeat=i
 }
 if(down){
  let dx=x-m.fx,dy=y-m.fy,d=newTap&&!m.legacy?0:hypot(dx,dy)
  if(newTap){
   beat(true);m.arc=m.peak=0;m.since=i;m.vx=m.vy=0;m.lastMove=i
   m.vol=m.level
  }else{
   m.arc+=d
   if(d>4){
    if((dx*m.vx+dy*m.vy<0||m.arc>325)&&m.arc>26&&i-m.lastBeat>=6){beat(false);m.arc=0}
    m.vx=mix(m.vx,dx,.46);m.vy=mix(m.vy,dy,.46)
   }
   if(d>6||hypot(x-m.restX,y-m.restY)>11)m.lastMove=i
  }
  if(m.lastMove===i){m.restX=x;m.restY=y}
  m.peak=max(m.peak*.91,m.arc,d)
  let edge=min(x,800-x,y,680-y)
  if(edge<52&&d<10)m.peak*=.56
  if(edge<52&&m.peak<55)m.vol=.009
  else if(!newTap&&(m.legacy||m.peak>6)&&i-m.lastMove<6)m.vol=K(.25+m.peak/305,.22,1)
  m.held=i-m.lastMove>=10;m.free=false;m.brave=0
  m.focus=hit;m.until=i+13;m.fx=x;m.fy=y
  if(hit===11){
   m.lastCue=i
   // A point held inside the closing circle lets his beat arrive.
   if(!m.legacy||!m.hit&&(m.first<0?(m.beat>=m.solo-4||i>=553):(m.beat>=m.end-4||i>=660))){
    m.held=false;m.lastMove=i
   }
  }
 }else{
  if(m.down){m.brave=m.beat+2*m.beats;m.free=true}
  if(i>=m.until)m.focus=-1
  if(m.free&&m.beat>=m.brave){m.goal=1;m.vol=.66;m.free=false}
  m.held=false
 }
 if(cmd===1||cmd===2){m.goal=K(m.goal+(cmd===1?.16:-.16),.5,1.51);m.free=false}
 if(cmd===3||cmd===4){m.vol=K(m.vol+(cmd===3?.17:-.17),.012,1);m.free=false}
 if(cmd===5&&m.piece!==1){
  m.lastCue=i
  if(!m.legacy&&!m.hit)m.armed=true
 }
 if(cmd===6&&m.final<0)m.dog=!m.dog
 m.down=down
 m.speed=mix(m.speed,m.goal,.21);m.level=mix(m.level,m.vol,.23)
 let b=m.beat
 if(m.final<0){
  if(!m.legacy){
   let ticks=(m.end-b)*60*hz/m.bpm
   if(ticks>1.51*(710-i))m.held=false
   if(!m.held)m.speed=max(m.speed,min(1.51,ticks/(711-i)))
  }
  if(!m.held)b+=m.bpm*m.speed/60/hz
  if(b>=m.end||i>=710){b=m.end;m.final=i;m.held=false}
 }else m.held=false
 m.beat=b
 if((b>=m.solo||i>=608)&&m.first<0)m.first=i
 // The visible baton trails the touch by four frames. Allow the cue through
 // that beat, including the time it takes to lower a finger onto the glass.
 let a=i-m.first,z=i-m.final,first=m.first>=0&&a<=14,last=m.final>=0&&z<=14
 if(!m.hit&&(first||last)&&(m.armed||i-m.lastCue<=15||m.piece===1)){
  m.hit=first?1:2;m.ting=i
 }
 let soon=!m.hit&&m.final<0&&(m.first<0&&(b>=m.solo-4||i>=553)||m.first>=0&&a>14&&(b>=m.end-4||i>=660))
 let left=first?0:m.first<0?min(m.solo-b,(608-i)*m.bpm*m.speed/(60*hz)):min(m.end-b,(710-i)*m.bpm*m.speed/(60*hz))
 let flash=m.piece!==1&&!m.hit&&(first&&a<=8||last&&z<=8||soon&&left*60/(m.bpm*m.speed)<.57)
 let px=down?x:441+70*sin(PI*b),py=down?y:421+50*cos(tau*b)
 if(i-m.lastCue<6&&!down){px=713;py=469}
 let f={i,t,b,px,py,down,level:m.level,speed:m.speed,held:m.held,focus:m.focus,dog:m.dog,
  cue:soon||!m.hit&&(first||last),armed:!!m.armed&&!m.hit,flash:flash&&!m.armed,left:K(left/4),hit:m.hit,ting:m.hit?i-m.ting:-1,lower:m.final>=0?z-14:a-14,miss:m.first>=0&&!m.hit&&a>14,
  final:m.final>=0?z:-1,brave:m.free}
 m.raw.push(input);m.frames.push(f)
 if(m.final>=0&&z>=56)m.done=true
 return f
}
function replay(x){
 let m=session(x[1])
 m.legacy=x[0]===1
 for(let a of expand(x[5])){
  if(m.done)throw 0
  advance(m,a)
 }
 if(!m.done)throw 0
 return m
}
function automatic(piece){
 let m=session(piece)
 while(!m.done)advance(m,0)
 return m
}

// The timbres are generated here, including the air, rosin and unison beats.
// Cycles keep the per-sample work off the trigonometric functions on older phones.
const waves=[
 [1,.57,.33,.13,.15,.06,.035,.02], [1,.72,.39,.06,.18,.1,.041],
 [1,.68,.42,.27,.085,.031],[1,.41,.102,.23,.08,.032],
 [1,.118,.04,.012],[1,.56,.43,.25,.17,.055,.025],
 [1,.045,.42,.05,.133,.015,.048],[1,.63,.094,.22,.064,.03],
 [1,.62,.31,.38,.22,.19,.08,.11,.045,.05,.025],
 [1,.51,.46,.26,.18,.22,.097,.04,.033],[1,.58,.31,.17,.17,.09,.06]
].map((h,j)=>{
 let a=new Float32Array(2048)
 for(let i=0;i<2048;i++)for(let k=0;k<h.length;k++)a[i]+=h[k]*sin(tau*i/2048*(k+1)+.29*k*(j+1))
 return a
})
const levels=[.073,.095,.055,.063,.051,.054,.048,.081,.061,.036,.038],
 attack=[.007,.048,.073,.006,.048,.065,.04,.09,.044,.061,.058]
function part(m,f,j){
 let fin=f.final>=0,k=m.piece,b=f.b-offsets[j],u=m.beats
 if(fin)b=m.end
 if(b<0)return [0,-1]
 let bar=min(11,floor(b/u)),q=b-bar*u,i=min(2*u-1,floor(q*2)),n=bar*u*2+i,
  a=m.bars[bar],bass=a[0],beat=floor(q),mel=m.melody[bar][i][0]
 let accent=beat===0?1:.83
 let slow=k===1||k===3
 if(bar===11){
  if(!fin)return [0,0]
  if(j===7)return [f.dog&&f.final>3?bass+12:0,199]
  return [[bass+12,bass-12,bass,bass+19,bass+24,bass+7,a[1]+12,0,bass+24,a[1]+12,bass+7][j],199]
 }
 if(j===7)return [0,0]
 switch(j){
 case 0:return [a[(beat+bar%2)%3]+12,n-i+2*beat,accent*(k===2?.9:.78)]
 case 1:return [bass-12+(beat>=2&&!slow?7:0),bar*2+(!slow&&beat>=2?1:0)]
 case 2:return [k===2||bar%3===0||f.focus===2?bass:0,bar,slow?.42:.84]
 case 3:return [a[(i+1)%3]+(i%3===2?24:12),n,slow?.73:.44]
 case 4:return [(f.focus===4||bar%4===2||bar===6||bar===9)?mel+12:beat===u-1?a[2]+12:0,n-i+beat*2,.77]
 case 5:return [k===2?(beat===1?0:a[beat%3]):f.focus===5||bar%4===3||bar===9?a[1]:0,bar*4+(k===2?beat:0),slow?.52:.95]
 case 6:return [bar%4===1||bar===8?mel:a[1]+12,bar,bar%4===1?1:.53]
 case 8:{
  let r=i
  while(r&&!m.melody[bar][r][1])r--
  return [mel,n-i+r,bar%4===2?.69:1.15]
 }
 case 9:return [a[beat<u-1?1:2]+12,bar*2+(beat===u-1?1:0)]
 default:return [a[beat%2===0?2:0]+(beat%2===0?0:12),bar*4+beat,.77]
 }
}
function ensemble(m){
 let buf=new Float32Array(limit*block),seed=327,air=0,done=0,ting=-1,
 voices=waves.map((_,j)=>({p:70*j,q:0,g:0,r:0,id:-1,n:0,age:0,body:0})),
 memory=[.0227,.0413,.0777,.1191].map((d,i)=>({line:new Float32Array(round(rate*d)),i:0,g:.48-i*.04}))
 function render(f){
  let base=f.i*block,end=base+block
  if(f.ting===0)ting=base
  let quiet=m.piece===1||m.piece===3
  for(let j=0;j<11;j++){
   let v=voices[j],wave=waves[j], [note,id,gain=1]=part(m,f,j)
   if(note&&(!v.n||id!==v.id||note!==v.n)){
    v.age=0;v.id=id;v.step=440*2**((note-69)/12)*2048/rate
   }
   if(!v.n&&note&&v.g<.0001)v.r=v.step
   if(!v.age&&note&&v.g>.001)v.stroke=1
   v.n=note
   let pluck=j===0||j===3,strings=j>=8,wind=j>=2&&j<=6&&j!==3
   let group=[0,1,2,3,4,2,4,7,1,1,1]
   let target=levels[j]*gain*(note?1:0)*(f.focus===j?2.05:group[f.focus]===group[j]?1.32:f.focus>=0?.77:1)
   if(f.ting>=0&&f.ting<19)target*=.62
   if(quiet)target*=.83
   if(f.final>=0)target*=1-E((f.final-19)/33)
   let vib=1+(strings?.0043:j===7?.012:wind?.002:0)*sin(5.2*tau*f.t+j*11)
   let bend=j===7?1-.23*exp(-v.age*11):1
   let step=(v.step||0)*vib*bend,decay=pluck?(j===3?3.8:2.3):0
   let breath=(strings?.083:wind?.12:.021)*(v.age<.085?2.5:1)
   let {p,q,r,g,body}=v
   let g1=target*exp(-v.age*decay),slope=1/(rate*(g1>g?attack[j]*.38:.033))
   let glide=j===7?.00031:pluck?.009:.0035
   let dip=v.stroke?(pluck?.83:strings?.46:.31):0
   v.stroke=0
   if(g1||g>.000002)for(let k=base;k<end;k++){
    let hit=dip?1-dip*max(0,1-abs(k-base-220)/220):1
    g+=(g1*hit-g)*(dip&&k-base<440?.015:slope)
    r+=(step-r)*glide
    p=(p+r)%2048;q=(q+r*(strings?1.0046:1.0014))%2048
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    air+=(seed/2147483648-1-air)*.49
    let sample=wave[p|0]*.74+wave[q|0]*.26+air*breath
    body+=(sample-body)*(strings?.33:wind?.28:.45)
    buf[k]+=g*body
   }
   v.p=p;v.q=q;v.g=g;v.body=body;v.r=r
   if(!f.held)v.age+=1/hz
  }
  if(ting>=0&&base-ting<rate*2.2){
   for(let [freq,amp,d] of [[1572,.088,1.8],[2310,.062,2.5],[3527,.044,2.1],[4423,.039,3],[6540,.019,5]]){
    let v=amp*exp(-d*(base-ting)/rate),dec=exp(-d/rate),inc=tau*freq/rate
    for(let i=base;i<end;i++){buf[i]+=v*sin(inc*(i-ting))*min(1,(i-ting)/100);v*=dec}
   }
  }
  let prev=m.frames[f.i-1]?.level??f.level
  for(let k=base;k<end;k++){
   let dry=buf[k]*mix(prev,f.level,(k-base)/block),wet=0
   for(let r of memory){
    let e=r.line[r.i];wet+=e;r.line[r.i]=dry+e*r.g
    if(++r.i===r.line.length)r.i=0
   }
   let a=(dry+.16*wet)*1.78
   buf[k]=a/(1+.82*abs(a))*(f.final>=0?K((56-f.final+1-(k-base)/block)/6):1)
  }
  done++
 }
 return {buf,through:n=>{while(done<n)render(m.frames[done])},get done(){return done}}
}
let c,grain
const ink='#20343c',deep='#132e34',teal='#176262',pine='#174b49',jade='#428980',foam='#a5c9ad',
 paper='#fff1c9',white='#fff8dc',blue='#779baa',sky='#b9d0cb',brick='#92332f',red='#c94638',
 coral='#f78457',oak='#985032',brown='#582f25',gold='#efab3f',sun='#ffda76',pink='#ffc7b9',yellow='#ffe598'
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function up(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 else c.fillRect(x,y,w,h)
}
function oval(f,x,y,w,h=w,r=0,n=0){
 c.beginPath();c.ellipse(x,y,w,h,r,0,tau)
 if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke()}else{c.fillStyle=f;c.fill()}
}
function path(f,d,n=0){
 let p=new Path2D('M'+d)
 if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}
}
function fill(f,d,n=3,s=ink){path(s,d,2*n);path(f,d)}
function line(f,x,y,X,Y,n=2){path(f,x+' '+y+'L'+X+' '+Y,n)}
function edge(f,x,y,w,h,r=4,n=3,s=ink){rect(s,x-n,y-n,w+2*n,h+2*n,r+n);rect(f,x,y,w,h,r)}
function clip(x,y,w,h){c.beginPath();c.rect(x,y,w,h);c.clip()}
function grad(y,v,...a){let g=c.createLinearGradient(0,y,0,v);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
function glow(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');rect(g,x-r,y-r,r*2,r*2)}
function text(s,x,y,n,w,f=ink,style=''){
 c.font=style?style+' '+n+'px Georgia,serif':'700 '+n+'px Jost,system-ui,sans-serif'
 c.textBaseline='middle';c.textAlign='center';c.direction=G.way(s);c.fillStyle=f;c.fillText(s,x,y,w)
}
function star(x,y,z=1,f=white){at(x,y,z);path(f,'0 -17Q1 -2 12 0Q1 1 0 17Q-1 1 -12 0Q-1 -2 0 -17');up()}
function paint(g,w,h,fn){
 let before=c;c=g
 let W=c.canvas.width,H=c.canvas.height,z=min(W/w,H/h)
 c.save();c.setTransform(1,0,0,1,0,0);rect(pine,0,0,W,H)
 c.translate((W-w*z)/2,(H-h*z)/2);c.scale(z,z);clip(0,0,w,h)
 c.lineCap=c.lineJoin='round'
 try{
  fn()
  if(!grain){
   grain=el('canvas');grain.width=grain.height=192
   let q=grain.getContext('2d'),a=q.createImageData(192,192),v=74
   for(let i=0;i<a.data.length;i+=4){
    v=(Math.imul(v,1664525)+1013904223)>>>0
    a.data[i]=a.data[i+1]=a.data[i+2]=v&65536?255:17;a.data[i+3]=v>>>27
   }
   q.putImageData(a,0,0)
  }
  at(0,0,.62);rect(c.createPattern(grain,'repeat'),0,0,w/.62,h/.62);up()
 }finally{c.restore();c=before}
}
function chair(x,y,z){
 at(x,y,z)
 for(let i of [-1,1]){
  line(ink,i*46,-78,i*65,0,12);line(teal,i*46,-78,i*65,0,6)
  line(ink,i*48,-42,i*51,-144,11)
 }
 edge(oak,-78,-64,156,22,8,4);rect(gold,-73,-61,146,6,3)
 fill(coral,'-72 -142Q-68 -164 0 -164Q68 -164 72 -142L68 -104Q0 -117 -68 -104Z',4)
 for(let i of [-1,1])oval(ink,i*49,-134,5)
 up()
}

// The hall belongs to the street. The chairs have to go back after the dance.
const black='#211d2e',plum='#632638',violet='#453856',fur='#b96a3e',buff='#ffd597',moss='#648d4d',
 varnish='#bf4f27',wine='#812d35',brass=()=>grad(-48,42,'#fff0a2','#f2a73a','#a75123','#ffd55b')
let backdrop
function hall(){
 rect(grad(0,500,'#0d2d39','#276467','#143645'),0,0,800,680)
 for(let x=0;x<805;x+=22){
  rect('#07192931',x,0,3,403);rect('#e3faad14',x+3,0,1,403)
 }
 for(let x of [133,663]){
  at(x,101)
  edge('#223355',-65,-70,130,175,58,6,brown)
  for(let i=0;i<13;i++)star(i*31%88-42,i*41%91-27,.11+i%3*.09)
  oval(paper,15,-28,17);oval('#223355',22,-33,16)
  rect(oak,-4,-70,8,166);rect(oak,-64,0,128,7);up()
 }
 for(let j=0;j<3;j++){
  let y=208+j*145
  rect(brown,0,y,800,220)
  for(let i=0;i<10;i++){
   rect(grad(y,y+177,'#965234','#d48a46','#703527'),0,y+i*19,800,18)
   rect('#ffcf835e',0,y+i*19,800,2)
   for(let k=0;k<6;k++)oval('#642c273a',(i*39+131*k)%800,y+8+i*19,38,1.35)
  }
  for(let i=0;i<8;i++)rect(brown,i*108-38,y,2,20)
 }
 for(let j of [-1,1]){
  at(400,0,j,0,1)
  path(plum,'190 -2Q310 34 359 293L302 559H405V-1Z')
  for(let i=0;i<5;i++){
   at(i*15,0)
   path(i%2?wine:red,'209 -7Q326 44 327 251Q305 340 250 570H291Q339 358 342 242Q356 33 274 -8Z')
   path('#f579462f','262 10Q344 123 331 251Q344 48 267 -6Z');up()
  }
  path(gold,'314 236Q348 270 411 260',12)
  path(sun,'315 233Q346 263 412 255',3)
  for(let i=0;i<6;i++)chair(352,425-i*21,.55)
  up()
 }
 for(let i=0;i<5;i++){
  let x=i*165-12
  at(x,0)
  path(wine,'0 -2Q79 93 174 0Z');path(red,'0 -5Q90 67 174 -2Z')
  path(gold,'0 -2Q79 93 174 0',5)
  for(let j=0;j<8;j++){
   let t=j/8,a=171*t,h=185*t*(1-t)
   oval(sun,a,h+6,4);glow(a,h+6,24,'#ffcc5c85')
  }
  up()
 }
 for(let i of [140,360,630]){
  path(grad(0,560,'#ffeba226','#ffc56212','#fbd46700'),i+' 0l-205 599h385Z')
 }
 rect(brown,0,581,800,99);rect(gold,0,577,800,6)
 for(let i=0;i<22;i++)rect(oak,39*i,588,35,68,2)
 for(let i=0;i<12;i++){
  let x=11+i*71
  oval(ink,x,578,18,8);oval(yellow,x,574,11,7);glow(x,574,39,'#ffd65681')
 }
}
function scenery(){
 if(!backdrop){
  let prev=c
  backdrop=el('canvas');backdrop.width=1440;backdrop.height=1224
  c=backdrop.getContext('2d');c.scale(1.8,1.8);c.lineCap=c.lineJoin='round';hall();c=prev
 }
 c.drawImage(backdrop,0,0,800,680)
}
function audience(){
 rect('#241a29',0,644,800,36)
 for(let i=0;i<7;i++){
  at(i*147-38,614+8*cos(i*2))
  edge(wine,-71,0,142,120,32,6,black)
  rect('#bd513e',-64,4,128,75,27);rect(plum,-59,12,118,80,25)
  if(i===1){
   fill('#386468','-59 66L-49 7Q-15 -19 32 3L62 66Z')
   fill('#83aea1','-45 10L2 44L46 8L26 -6L0 18L-13 -8Z')
   for(let k=0;k<2;k++)oval(gold,1,46+17*k,4)
   path(gold,'21 -4Q5 15 44 89',16);path(red,'26 2Q17 21 49 85',5)
  }else{edge(oak,-18,21,36,21,5,2);text(L('C'),0,31,15,24,white)}
  up()
 }
}
function dot(x,y,r,f=white){oval(black,x,y,r+2);oval(f,x,y,r)}
function eye(x,y,z,dx,dy,closed=false){
 at(x,y,z)
 if(closed)path(black,'-8 1Q0 -6 8 1',3.3)
 else{
  oval(black,0,0,10,12);oval(white,0,0,8.2,10)
  oval(black,dx,dy,4,6);oval(white,dx+1.2,dy-2.6,1.6)
 }
 up()
}
function bow(x,y,f,z=1){
 at(x,y,z);fill(f,'-4 -4L-23 -13Q-29 0 -23 12L0 5L24 13Q29 -1 23 -12L4 -5Z',2,black)
 dot(0,0,6,f);oval('#fff8dbb0',-2,-2,2);up()
}
function musician(j,t,look,upbeat,sing,quiet){
 let dx=look?3*(j%2?1:-1):j%4<2?1.8:-1.8,dy=upbeat?-2:3
 let shut=!quiet&&(t+j*.885)%4.13<.12
 function eyes(x=18,y=0,z=1){for(let s of [-1,1])eye(x*s,y,z,dx,dy,shut)}
 function cheek(x=31,y=15){for(let s of [-1,1])oval('#f17b6499',s*x,y,8,5)}
 if(j===0){
  for(let s of [-1,1]){
   dot(s*46,0,35,blue);oval('#da9e99',s*52,3,20,24)
  }
  oval(ink,0,-3,53,51);oval('#98b2bd',0,-4,49,48)
  for(let i=0;i<3;i++)path(blue,'-12 '+(-33+i*5)+'q12 -3 24 0',1.8)
  eyes(23,-4,1.04);cheek(35,12)
  for(let s of [-1,1]){at(0,0,s,0,1);fill(white,'16 20Q20 34 40 23Q32 43 11 33Z',2);up()}
  path(ink,'1 11Q-18 71 30 66Q48 65 52 39',31)
  path('#9fb8bd','1 11Q-18 71 30 66Q48 65 52 39',24)
  for(let i=0;i<3;i++)line(blue,-10,15+7*i,5,17+7*i)
  oval(blue,53,37,12,7,.29);oval(ink,55,36,6,3,.3)
 }else if(j===1){
  for(let i of [-1,1])dot(i*29,-31,15,sky)
  fill(paper,'-46 -8Q-41 -47 0 -45Q44 -46 47 4Q42 40 0 51Q-58 30 -46 -8Z')
  for(let i of [-1,1]){
   at(0,0,i,0,1);path(ink,'11 -42Q47 -21 42 16L14 38Q27 0 11 -42Z');up()
  }
  eyes(24,0,.9);oval(black,0,30,16,11);oval(blue,-5,26,5,2)
 }else if(j===2){
  dot(0,0,51,'#a5684b');eyes(19,-11,.86)
  for(let i of [-1,1]){
   at(0,0,i,0,1)
   fill(white,'20 13Q17 41 33 63Q37 27 32 10Z',2)
   oval(buff,17,13,20,17)
   for(let k=0;k<6;k++)line(paper,8+k*4,6,18+k*5,26+k%2*6,2.2)
   up()
  }
  oval(black,0,0,13,8);oval(paper,0,-52,32,10,-.22);rect(ink,-24,-51,46,6)
 }else if(j===3){
  dot(0,0,51,fur);oval(buff,0,4,45,41)
  for(let i of [-1,1])oval(brown,25*i,1,23,13,.39*i)
  eyes(19,-1,.78);oval(ink,0,9,9,6);path(brown,'-10 18Q-4 29 11 18',3)
  for(let s of [-1,1])path(black,(s*19-8)+' -5q7 -5 16 -1',3)
 }else if(j===4||j===5){
  if(j===4){
   for(let i=-1;i<=1;i++)dot(14*i,-40+7*abs(i),14,red)
   dot(0,36,14,red)
  }else{
   fill(white,'-17 6Q-28 24 -8 77H29Q5 53 14 9Z')
   path(paper,'-2 -25Q-29 -39 -32 -55Q-8 -50 6 -34')
  }
  dot(0,0,j===4?44:39,white);eyes(16,-4,.95);cheek()
  if(j===4)fill(gold,'-14 11Q-2 29 18 10L1 6Z',2)
  else{fill(coral,'-16 9Q-4 4 12 8L47 18Q31 36 -8 23Z',2);line(brick,5,19,42,20);oval(oak,16,13,3,2)}
 }else if(j===6){
  for(let i=0;i<15;i++){at(0,0,1,i*tau/15);fill(i%2?brown:fur,'-19 -31L-4 -62L17 -29Z',2);up()}
  oval(buff,0,5,41,39);eyes(17,0);cheek(29,16);oval(ink,0,17,11,8)
 }else if(j===7){
  dot(0,0,45,buff)
  for(let s of [-1,1]){
   at(0,0,s,0,1);fill(fur,'25 -32Q65 -60 61 23Q50 57 38 24Z');up()
  }
  oval(fur,-17,-5,16,23,-.38);eyes(16,-6,.93)
  oval(paper,1,19,29,18);oval(black,0,10,14,9)
  if(sing){oval(black,1,32,13,16);oval(coral,1,39,9,6)}
  else path(brown,'-9 24Q0 31 11 24',2)
 }else if(j===8){
  for(let i of [-1,1]){
   at(0,-34,i,0,1);path(ink,'0 0Q13 -38 36 -33',4);dot(36,-33,6,moss);up()
  }
  dot(0,0,43,'#8cb854')
  for(let i of [-1,1])eye(i*24,-12,1.36,dx,dy,shut)
  cheek(26,15);path(ink,'-11 19Q-2 15 10 19',3)
 }else{
  dot(0,0,42,j===9?violet:'#76535a')
  oval(buff,0,14,29,19);eyes(17,-4,.82);oval(coral,0,7,14,9)
  for(let i of [-1,1])for(let k=0;k<3;k++)line(white,19*i,15+k*4,47*i,5+k*12,1.5)
  path(ink,'-5 24q5 5 10 -1',2)
 }
}
function pad(x,y,f=gold){dot(x,y,8,f)}
function fiddle(b){
 at(-8,-53,1,.64)
 fill(varnish,'-11 -21Q-32 -22 -25 -1Q-21 10 -28 17Q-41 45 1 47Q39 43 25 18Q18 8 24 1Q31 -24 11 -21Z')
 path(ink,'0 -64V30',9)
 for(let j of [-1,1]){
  path(brown,(j*13)+' 3q6 -6 4 2t4 6',2)
  line(sun,2*j,-61,3*j,29,1.4)
 }
 edge(brown,-7,-73,14,19,4,2);rect(buff,-12,12,24,4)
 line(black,-50+b,-1,72+b,8,5);line(paper,-50+b,3,72+b,12,2);pad(-43+b,2,paper)
 up()
}
function horn(x,y,z,r){
 at(x,y,z,r)
 fill(brass(),'-13 39Q-8 -17 -44 -42H44Q6 -14 13 39Z')
 oval(ink,0,-42,50,18);oval(sun,0,-42,47,15);oval('#985029',0,-42,42,11)
 oval(brown,1,-39,26,7);line(paper,-17,-29,-12,7,4);up()
}
function instrument(j,b){
 function tube(d,n=13){path(black,d,n+5);path(gold,d,n);path(yellow,d,2)}
 if(j===0){
  edge(brown,-87,-60,172,62,4,4,black);rect(oak,-83,-55,165,10)
  for(let i=0;i<18;i++){rect(paper,-78+9*i,-41,8,22);if(i%7!==2&&i%7!==6)rect(black,-73+9*i,-41,6,13)}
  for(let i of [-1,1]){oval(ink,i*49,-44+i*b/3,23,11);oval(blue,i*49,-47+i*b/3,20,9)}
  edge(gold,-22,-13,45,7,3,1)
 }else if(j===1){
  at(-52,-46,1,.16)
  fill(varnish,'-13 -55C-61 -45 -16 -16 -39 1Q-63 57 0 52Q59 56 39 1C18 -16 59 -51 10 -55Z')
  line(ink,0,-137,0,26,12);edge(oak,-10,-155,20,29)
  for(let x of [-1,1]){path(black,x*20+' -13q8 4 1 14t3 9',3);line(yellow,x*4,-130,x*4,23,2)}
  line(black,-46+b,0,95+b,8,5);line(paper,-46+b,4,95+b,11)
  pad(66+b,6);up()
 }else if(j===2){
  tube('17 -88Q52 -87 40 -32C34 5 -39 4 -31 -33Q-27 -57 2 -50Q19 -45 12 -22',18)
  horn(52,-114,.84,.36)
  tube('-3 -76q-57 0 -36 43',7)
  for(let k=0;k<3;k++)edge(sun,-20+12*k,-60,7,33,2,1)
  pad(-26,-38);pad(26,-43)
 }else if(j===3){
  at(-32,-70,1,-.19)
  fill(ink,'-57 -90Q-11 -40 39 -53L9 62Q-42 58 -57 -90Z',7,gold)
  for(let i=0;i<11;i++)line(i%4?paper:red,-44+7*i,-62+1.2*i,-44+5.4*i,-21+8*i,2)
  line(gold,-56,-88,11,64,12);line(sun,-56,-88,11,64,4)
  oval(gold,10,63,32,8);pad(-8+b,-9,buff);up()
 }else if(j===4){
  at(-13,-77,1,.05+.004*b)
  line(ink,-20,0,105,0,15);line(sky,-19,0,104,0,10);line(white,-17,-3,103,-3,2)
  for(let i=0;i<8;i++)dot(i*12,2,3,white)
  pad(25,9);pad(77,9);up()
 }else if(j===5){
  horn(60,-66,.62,1.27)
  tube('27 -77L-25 -77Q-56 -60 -23 -46H48',9)
  at(b,0);tube('0 -46H84Q109 -33 88 -21H6',6);pad(36,-28);up()
 }else if(j===6){
  at(2,-77,1,-.59+.003*b)
  edge(ink,-7,0,14,82);for(let i=0;i<6;i++)rect(i%2?sun:paper,-9,i*12+9,18,4)
  fill(black,'-6 72L-18 92H18L6 72Z');line(gold,-17,90,17,90,4);pad(-8,28);pad(11,49);up()
 }else if(j>=8)fiddle(b)
}

const coats=[plum,jade,teal,red,wine,teal,plum,jade,wine,teal,wine]
function player(j,f,ready,calmly,quiet){
 let [x,y]=seats[j],t=f.t,focus=j===f.focus,sing=j===7&&f.dog&&f.final>=4&&f.final<47,
 pulse=sin((f.b-offsets[j])*PI),w=calmly?0:pulse*f.level*(focus?1.34:.74),b=calmly?0:pulse*17*f.level
 if(j===1){edge(oak,x-43,y-10,86,51,2,2);rect(gold,x-39,y-8,78,6);y-=8}
 at(x,y,1+.045*(focus?1:0))
 oval('#27142772',3,1,74,11)
 if(focus)glow(0,-96,134,'#ffed82bc')
 for(let k of [-1,1])oval(black,21*k,-5,21,8)
 fill(coats[j],'-55 -10Q-53 -88 0 -88Q47 -88 53 -10Q12 5 -55 -10Z')
 path(paper,'-26 -81L0 -19L22 -78Z')
 for(let k=0;k<2;k++)oval(gold,0,-22-11*k,3)
 at(0,-107+(j===0?-17:j===5?-17:0)+(ready?0:6)+w*5-(sing?7:0),1,w*.105+(sing?-.26:ready?0:.11))
 musician(j,t,f.held,ready,sing,calmly);up()
 bow(0,-63,j%2?red:sun,.69)
 instrument(j,b)
 if(sing){for(let i=0;i<3;i++)star(45+14*i,-128-14*i,.6,sun)}
 up()
}
function shared(){
 at(275,548)
 edge(ink,-4,-43,8,61);line(ink,-25,18,25,18,6)
 fill(white,'-49 -67L0 -61L50 -67L47 -19L0 -14L-47 -19Z')
 for(let i=0;i<5;i++)line(oak,-41,-55+i*6,42,-55+i*6,1)
 for(let i=0;i<10;i++)oval(ink,-37+i*8,-48+6*sin(i*16),3,2)
 edge(oak,-54,-19,108,9,3,2)
 for(let s of [-1,1]){
  oval(ink,16*s,-25,14,12,0,4)
  oval('#99cabfb0',16*s,-25,13,11)
  line(ink,s*29,-29,s*45,-41,3)
 }
 line(ink,-3,-27,3,-27,3);up()
}
function snail(f,quiet,waiting=false){
 let happy=f.hit&&f.ting>=0,raise=f.cue||waiting,low=f.miss&&!raise,
  lift=waiting?1:raise?E((1-f.left)*4):low?1-E(f.lower/17):0,lower=low?E(f.lower/17):0,
  t=f.t,jolt=happy&&!quiet?sin(PI*K(f.ting/18))*12:0
 if(raise||happy)glow(-4,-82,139,raise?'#fff291cd':'#fff2917a')
 oval('#56221f91',0,3,108,11)
 edge(wine,-92,-8,184,30,8,3);rect(gold,-89,-6,178,6);star(0,9,.47,sun)
 at(0,-9-jolt)
 fill('#a4cd79','-82 -19Q-63 -19 -33 -29Q-18 -40 -11 -71Q-5 -91 13 -79Q38 -77 19 -27Q34 -17 34 -5Q-33 3 -84 -6Z')
 dot(-47,-47,43,coral);oval(gold,-47,-47,35)
 path(brick,'-48 -45c-4 -9 12 -12 14 1c4 23 -37 23 -36 -3c-2 -39 56 -44 57 1',6)
 path(sun,'-80 -58Q-74 -77 -56 -80',4)
 for(let i of [-1,1]){
  let X=3+i*22,Y=-101-16*lift+14*lower
  line(ink,1+9*i,-57,X,Y,12);line('#aed77c',1+9*i,-57,X,Y,7)
  eye(X,Y,1.38,raise?-2:2,raise?-3:2,happy&&!quiet&&f.ting<31)
 }
 oval('#f19668',-10,-60,6,4)
 if(happy&&!quiet){oval(ink,6,-57,9,8);oval(pink,6,-53,6,4)}
 else path(ink,'0 -58q8 7 16 -2',2.5)
 at(67,-65-29*(happy?1:lift)+21*lower,.93,.23*lower)
 path(ink,'0 -30V-51L-31 -44',5)
 path(black,'0 -31L-31 23H29L5 -22',12);path('#d9f2ec','0 -31L-31 23H29L5 -22',6)
 path(white,'0 -31L-31 23H29',2.3)
 line(ink,-46,55,-21,32,12);pad(-23,30,'#a4cd79')
 let strike=f.ting<0?0:1-E(f.ting/7)
 at(-18,27,1,.62*strike-(raise?.29:.08))
 line(black,0,0,-4,-47,7);line(paper,0,0,-4,-47,3.6);dot(-4,-47,4,white);up()
 up()
 if(happy)for(let k=0;k<4;k++)star(30+k*22,-148+13*sin(k),quiet?.48:.84,sun)
 up()
 if(raise&&!waiting&&!quiet){
  let r=92+34*f.left
  oval(black,0,-89,r,r,0,7);oval(sun,0,-89,r,r,0,4)
  if(f.flash){oval(white,0,-89,91,91,0,4);star(-80,-164,1.4)}
 }
}
function maestro(f,calmly){
 let x=478,y=554,a=Math.atan2(f.py-y,f.px-x),d=min(95,hypot(f.px-x,f.py-y)),sway=calmly?0:6*sin(f.b*PI)
 at(x,y)
 for(let s of [-1,1]){line(black,s*10,45,s*16,101,19);oval(black,20*s,102,16,6)}
 at(sway,0)
 fill('#283246','-43 95L-30 33Q-62 -33 0 -34Q51 -34 33 33L47 98L4 64L-9 38L-17 84Z',4,black)
 path(black,'-25 -16L-6 26L-1 61L26 -18Z');path(white,'-21 -31H23L20 -20H-21Z')
 path(ink,'-22 -6Q-45 -4 -62 -38',21);dot(-62,-39,11,paper)
 oval(buff,0,-54,32,32);oval(black,0,-60,35,32)
 for(let i=0;i<6;i++)oval(black,-28+i*11,-71+6*sin(13*i),10,12)
 path('#595065','-24 -70Q-15 -84 3 -81',4);up()
 let hx=cos(a)*d,hy=sin(a)*d
 line(black,21,-8,hx,hy,23);line(violet,23,-4,hx,hy,13)
 line('#2f1b29d9',hx,hy,f.px-x,f.py-y,6);line(white,hx,hy,f.px-x,f.py-y,3)
 dot(hx,hy,11,paper)
 if(f.down){oval(sun,f.px-x,f.py-y,9);star(f.px-x,f.py-y,1.18)}
 up()
}
function flower(t){
 let u=E(t/1.12)
 at(174+419*u,721-146*u-310*sin(PI*u),1,5*u)
 line(pine,-52,19,0,0,6);oval(moss,-30,19,17,8,.45)
 for(let k=0;k<9;k++){c.rotate(tau/9);oval(pink,0,-12,9,14)}
 dot(0,0,9,gold);up()
}
function standArt(){
 at(425,574,.96)
 line(black,0,-45,0,113,14)
 edge(brown,-133,-92,266,104,7,4,black)
 for(let s of [-1,1]){
  at(0,-20,s,0,1)
  fill(paper,'0 -60Q48 -79 119 -63V15Q54 0 0 16Z',2,oak)
  for(let i=0;i<5;i++)path(ink,'11 '+(-50+i*6)+'q44 -11 96 -2',1)
  for(let i=0;i<6;i++){
   let x=21+i*15,y=-41+sin(i*4)*7
   oval(ink,x,y,4,3);line(ink,x+3,y,x+3,y-14,2)
  }
  up()
 }
 edge(oak,-141,2,282,12,4,3)
 up()
}
function stage(m,f,audienceView,ready=true,still=false,response='',age=0){
 let quiet=m.piece===1
 if(still){
  f={...f,left:0,lower:17,ting:f.ting<0?-1:32}
  if(audienceView)Object.assign(f,{px:557,py:558,down:false,focus:-1})
 }
 scenery()
 for(let j=0;j<11;j++)player(j,f,ready,still,quiet)
 shared()
 at(...seats[11]);snail(f,quiet);up()
 audience()
 if(ready&&!still&&f.final<0){
  // The footlights breathe with the beat, even with the ringer off.
  let pulse=.52+.48*cos(f.b*tau)
  for(let i=0;i<12;i++){
   let x=11+71*i
   if(i/12<f.level)glow(x,572,18+28*pulse,"#fff5afa8")
  }
 }
 if(audienceView)maestro(m.used?f:{...f,px:557,py:558},still||!m.used)
 else if(f.down){oval(ink,f.px,f.py,15,15,0,5);oval(sun,f.px,f.py,14,14,0,3);star(f.px,f.py,.78)}
 if(response==='flower')flower(age)
 if(response==='clap')for(let j=0;j<8;j++){
  let t=age*4+j
  at(45+j*101,665-23*abs(sin(t)),.83)
  for(let i of [-1,1]){
   at(i*(14+10*abs(cos(t))),0,1,i*.27)
   edge(j%2?fur:buff,-11,-41,22,56,11,2,black);up()
  }up()
 }
}
function poster(g){
 paint(g,1200,630,()=>{
  at(0,-95,1.5);scenery();up()
  rect('#15243a7a',0,0,1200,630)
  at(875,527,2.84);snail({t:0,hit:0,miss:false,ting:-1},false,true);up()
  at(302,287,1,-.055)
  edge(paper,-271,-153,542,310,6,7,brown)
  c.strokeStyle=oak;c.lineWidth=2;c.strokeRect(-258,-141,516,284)
  for(let j of [-1,1]){line(oak,-192,j*116,192,j*116,2);star(0,j*116,1.22,red)}
  text(L('this one’s'),0,-54,94,476,pine,'italic bold')
  text(L('for you.'),0,43,112,460,brick,'italic bold');up()
  line(black,358,645,980,300,15);line(white,358,645,980,300,9)
  star(979,299,2.1,sun)
 })
}

// What the front row can see, including the rests.
function result(m){
 return L(m.piece===1?'one clear note from the triangle.':m.hit===1?'the snail came in on cue.':
  m.hit===2?'the snail came in on the last chord.':'he lowered the triangle very gently.')
}
function caption(m,f,live=false){
 let soft=m.piece===1,b=floor(f.b/m.beats)
 if(f.ting>=0&&f.ting<38)return L(soft?'the triangle rings.':f.hit===1?'ting. he forgets what comes after one.':'the last chord is his, too.')
 if(f.armed&&live&&f.cue)return L('the snail is ready.')
 if(f.flash)return L(live?'point now':f.miss?'the snail waits for the last chord.':'the triangle is next.')
 if(f.cue)return L(f.miss?'the last chord is coming.':soft?'the triangle comes in near the end.':'the snail lifts his triangle.')
 if(f.miss&&f.lower>=0&&f.lower<31)return L('he lowered the triangle very gently.')
 if(f.final>=0)return L(f.dog&&!soft?'the last note belongs to the dog.':'one last chord.')
 if(!soft&&b===5&&!f.hit&&!f.held)return L('the snail is counting.')
 if(f.held)return L(soft?'a note held between two bows.':'they hold the note. they look at each other.')
 if(f.level<.12)return L('the whole room goes quiet.')
 if(f.level>.92&&b%3===1)return L('the strings get louder.')
 if(f.level>.92&&b%3===0)return L(soft?'the orchestra swells.':'strings. too loud. the badger’s enjoying himself.')
 if(f.focus===11&&!soft)return L('the snail is ready.')
 if(f.brave&&b<10&&m.frames[max(0,f.i-22)].down&&f.focus<0)return L('two bars on their own.')
 if(f.i<27)return L('everyone looks up.')
 if(soft)return L(['the strings take the tune.','the piano comes in just behind.','the flute takes a breath.',
  'the brass comes forward.','a note held between two bows.','the harp takes its time.','the strings take the tune.',
  'the triangle comes in near the end.','the strings take the tune.','the orchestra swells.','the last chord is coming.'][b])
 let j=f.focus
 if(j>=0&&j<11&&m.frames[max(0,f.i-9)].focus===j)return L(['the elephant is on the way.',
 'the strings take the tune.','a little more tuba.','the sloth has decided to come in.','the hen takes the tune.',
 'the goose is there already.','the hedgehog is playing very softly.','the dog is saving his breath.',
 'the cricket would rather be asked.','the moles have turned the same page twice.','the moles have turned the same page twice.'][j])
 return L(['the cricket would rather be asked.','the elephant is on the way.','the hen takes the tune.',
 'the goose is there already.','the moles have turned the same page twice.','the sloth has decided to come in.',
 'the hen takes the tune.','the snail is ready.','the hedgehog is playing very softly.','a little more tuba.','the dog is saving his breath.'][b])
}
const forName=x=>L('for {name}',{name:iso(x[2])}),credit=x=>L('conducted by {name}',{name:iso(x[3])})
function movie(g,t,p){
 if(g.canvas.width>g.canvas.height)return poster(g)
 let {x,m}=p,f=m.frames[K(floor(t*hz+.000001),0,m.frames.length-1)]
 paint(g,720,900,()=>{
  rect(deep,0,0,720,900)
  text(title(m.piece),360,50,45,658,paper,'italic bold')
  text(credit(x),360,105,31,642,sun)
  at(0,138,.9);clip(0,0,800,680);stage(m,f,true);up()
  for(let y of [135,752])rect(gold,0,y,720,4)
  let lines=G.fold(caption(m,f),30,2)
  lines.forEach((s,j)=>text(s,360,808+(j-(lines.length-1)/2)*37,32,652,paper))
  text(forName(x),360,869,32,641,sun,'italic')
 })
}
function sample(){
 let m=session(0)
 while(!m.done){
  let t=m.frames.length/hz,a=t*tau*(.81+.046*sin(.96*t)),w=t<6?86:t<13?138:76
  let cue=m.beat>=m.solo-.32&&m.beat<m.solo+.34
  advance(m,cue?xy(702,463):t>8&&t<9?xy(420,319):t>17&&t<20?0:xy(413+w*sin(a*.5),371+w*cos(a)))
 }
 return {m,x:[2,0,L('Sol'),L('Jo'),L('i saved you the good seat.'),compress(m.raw),+es]}
}
const demo=sample(),fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})
function programArt(g,p){
 let {m,x}=p
 paint(g,800,1100,()=>{
  rect(paper,0,0,800,1100)
  for(let i of [22,31]){
   c.strokeStyle=i===22?pine:oak;c.lineWidth=i===22?5:2;c.strokeRect(i,i,800-2*i,1100-2*i)
  }
  for(let x of [62,738])for(let y of [66,1034])star(x,y,1.27,brick)
  text(L('the street orchestra').toUpperCase(),400,94,30,590,pine)
  line(oak,98,137,702,137,2)
  text(forName(x),400,196,40,645)
  let lines=G.fold(title(m.piece),17,2)
  lines.forEach((s,j)=>text(s,400,304+(j-(lines.length-1)/2)*74,68,652,brick,'italic bold'))
  text(credit(x),400,430,39,632,pine)
  at(397,691,1.24);snail(m.frames[m.frames.length-1],m.piece===1);up()
  text(L('with the snail (triangle)'),400,772,39,642,brick,'italic')
  text(result(m),400,826,30,660)
  line(oak,93,871,707,871,2)
  let note=G.fold(x[4],24,3)
  note.forEach((s,j)=>text(s,400,963+(j-(note.length-1)/2)*52,40,647,pine,'italic'))
 })
}
// A small advance queue. AudioBufferSourceNodes run on the audio clock. No audio
// callback depends on the browser getting the drawings out on time.
let ac,muted=false,away=false,job,view,pack,own,received,take,raf,timer,gesture,down=0,tap=0,queue=[],
 file,prepared,png,reply='',age=0,generation=0,selected=0
const form=$('#maker'),to=$('#to'),from=$('#from'),note=$('#note'),stand=$('#stand'),cue=$('#cue'),dog=$('#dog')
let requested=false
function hush(){G.close(ac);ac=null;G.loud(false)}
function sound(v,retry=false){
 muted=!v
 if(muted)hush()
 S.setAttribute('aria-pressed',String(v));S.textContent=L(retry?'retry sound':v?'sound on':'sound off')
}
function listen(manual=false){
 if(muted||away||job)return
 try{
  if(manual)requested=true
  if(requested)G.loud(true)
  if(ac?.state==='running')return ac
  if(!ac||ac.state==='closed'){
   let Context=window.AudioContext||window.webkitAudioContext
   try{ac=new Context({sampleRate:rate})}catch{ac=new Context()}
  }
  let a=ac,fail=()=>{if(a===ac)sound(false,true)}
  a.onstatechange=()=>{if(a.state==='interrupted'||a.state==='closed'||a.state==='suspended'&&a.currentTime>.05)fail()}
  let wake=a.createBufferSource();wake.buffer=a.createBuffer(1,1,a.sampleRate);wake.connect(a.destination);wake.start()
  a.resume()?.catch(fail)
  setTimeout(()=>{if(a.state!=='running'||a.currentTime<.02)fail()},850)
  return a
 }catch{sound(false,true)}
}
function noise(claps=false){
 let a=listen()
 if(!a)return
 try{
  let b=a.createBuffer(1,claps?72000:8400,rate),pcm=b.getChannelData(0),seed=72
  for(let j=0;j<(claps?45:1);j++){
   let base=j?round((j+sin(j*9)*.75)*1390):0,h=0
   for(let i=0;i<7700;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    h+=.61*(seed/2147483648-1-h)
    let s=i/rate,w=claps?.27*h:.18*(sin(2740*s)+.63*sin(4190*s)+h)
    pcm[i+base]+=w*exp(-(claps?34:49)*s)*min(1,i/35)
   }
  }
  let src=a.createBufferSource();src.buffer=b;src.connect(a.destination);src.start()
 }catch{sound(false,true)}
}
function release(){
 sustain(false)
 let id=gesture;gesture=undefined;down=tap=0;queue=[]
 if(id!=null)try{C.releasePointerCapture(id)}catch{}
}
function conducting(){return take?.live&&!take.paused&&!away&&!take.m.done}
let spot=0
const hold=$('#hold'),playerList=$('#players')
for(let name of ['elephant','badger','walrus','sloth','hen','goose','hedgehog','dog','cricket','left mole','right mole']){
 playerList.add(new Option(L(name)))
}
function sustain(on){
 let [x,y]=seats[playerList.selectedIndex]||seats[0]
 spot=on?xy(x,y-79):0
 hold.setAttribute('aria-pressed',String(on))
}
hold.onclick=()=>sustain(!spot)
playerList.onchange=()=>{if(spot)sustain(true)}
function pos(e){
 let a=C.getBoundingClientRect()
 return xy(800*(e.clientX-a.left)/a.width,680*(e.clientY-a.top)/a.height)
}
C.onpointerdown=e=>{
 if(!conducting()||gesture!=null||!e.isPrimary||e.button)return
 sustain(false)
 gesture=e.pointerId;down=tap=pos(e)
 try{C.setPointerCapture(gesture)}catch{}
}
C.onpointermove=e=>{
 if(gesture!==e.pointerId)return
 let b=C.getBoundingClientRect()
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)return end(e)
 down=pos(e)
}
function end(e){
 if(gesture!==e.pointerId)return
 gesture=undefined;down=0
 if(e.type!=='pointerup')tap=0
 try{C.releasePointerCapture(e.pointerId)}catch{}
}
addEventListener('pointerup',end);addEventListener('pointercancel',end);C.onlostpointercapture=end
addEventListener('blur',release)
function command(n){
 if(!conducting()||n===6&&take.m.final>=0)return
 if(n===5){
  let m=take.m
  if(m.piece!==1&&!m.hit&&!m.armed&&(m.final<0||m.frames.length-m.final<=14)&&!queue.includes(5))queue.unshift(5)
 }else if(queue.length<5)queue.push(n)
}
;['fast','slow','loud','soft','cue','dog'].forEach((s,i)=>$('#'+s).onclick=()=>command(i+1))
cue.onclick=()=>command(5)
addEventListener('keydown',e=>{
 if(!conducting()||e.altKey||e.metaKey||e.ctrlKey||e.target===playerList)return
 let n=['ArrowUp','ArrowDown','ArrowRight','ArrowLeft',' '].indexOf(e.key)
 if(n<0||n===4&&e.target.closest('button')&&e.target!==cue)return
 e.preventDefault();if(!e.repeat)command(n+1)
})
function input(){
 let q=queue.shift()
 if(q)return q
 let a=down||tap||spot;tap=0;return a
}
function stop(keepSound=false){
 clearInterval(timer);cancelAnimationFrame(raf);release();if(!keepSound)hush()
}
function update(s,v){if($(s).textContent!==v)set(s,v)}
function drawHouse(){
 if(job||away)return
 let m=take?.m||pack?.m||demo.m,live=take?.live,playing=!!take
 let f=playing?m.frames[take.i]:view==='end'?m.frames[m.frames.length-1]:m.frames[0]
 if(!f)f=demo.m.frames[0]
 if(!playing&&view!=='end')f={...f,t:1,down:false,focus:-1,px:534,py:424}
 if(live&&down)f={...f,down:true,px:((down>>7)&255)*800/255,py:(down&127)*680/127}
 let inSeats=playing?!live:view==='door'||view==='end'
 paint(C.getContext('2d'),800,680,()=>{stage(m,f,inSeats,playing||view==='end',calm.matches,reply,age);if(view==='stand')standArt()})
 if(!playing||take.paused)return
 update('#caption',caption(m,f,live))
 $('#track i').style.width=(100*K(f.b/m.end))+'%'
 if(!live)return
 cue.classList.toggle('now',f.flash)
 cue.setAttribute('aria-disabled',String(f.armed||!!f.hit||f.final>10))
 update('#cue',L(f.hit?'ting!':f.armed?'cue given':f.flash?'point now':'your cue, snail'))
 dog.setAttribute('aria-disabled',String(f.final>=0))
 if(dog.getAttribute('aria-pressed')!==String(f.dog))dog.setAttribute('aria-pressed',String(f.dog))
 update('#dog',L('dog on vocals'))
}
function startClock(){
 let r=take,a=listen()
 r.drawing=false;r.paused=false;r.sent=r.i;r.shown=-1
 let lead=.155
 r.time=now()+lead-r.i/hz
 r.zero=(a?.currentTime||0)+lead-r.i/hz
 r.context=a;r.checked=now();r.at=a?.currentTime
 C.classList.toggle('baton',r.live)
 show('#hands',r.live);show('#buttons',!r.live)
 show('#cue',r.m.piece!==1)
 if(r.live&&!r.m.frames.length){
  update('#cue',L('your cue, snail'));cue.classList.remove('now');cue.removeAttribute('aria-disabled')
  update('#dog',L('dog on vocals'));dog.setAttribute('aria-pressed','true');dog.removeAttribute('aria-disabled')
 }
 if(!r.live){$('#buttons').replaceChildren();button('pause',pause)}
 show('#pause');set('#pause',L('pause'))
 let target=r.live?(r.m.piece===1?$('#fast'):cue):$('#buttons button')
 target.focus({preventScroll:true})
 target.scrollIntoView({block:'nearest'})
 pump();if(take)timer=setInterval(pump,18)
}
function pump(){
 let r=take
 if(!r||r.paused||away)return
 let {m,synth}=r,wall=now()
 if(ac&&ac===r.context){
  let at=ac.currentTime
  if(at!==r.at){r.at=at;r.checked=wall}
  r.time=wall+r.zero-at
  if(wall-r.checked>.85)sound(false,true)
 }
 let n=min(limit,floor((wall-r.time+.155)*hz)+1)
 if(r.live)while(!m.done&&m.frames.length<n)advance(m,input())
 n=min(m.frames.length,n)
 synth.through(n)
 if(ac&&ac===r.context&&r.sent<n&&(n-r.sent>=2||m.done&&n===m.frames.length)){
  try{
   let a=ac,v=a.createBufferSource(),b=a.createBuffer(1,(n-r.sent)*block,rate)
   b.getChannelData(0).set(synth.buf.subarray(r.sent*block,n*block))
   v.buffer=b;v.connect(a.destination)
   let t=r.zero+r.sent/hz
   if(t<a.currentTime+.01){r.zero+=a.currentTime+.05-t;t=a.currentTime+.05}
   v.start(t);r.sent=n
  }catch{sound(false,true)}
 }
 let elapsed=ac&&ac===r.context?ac.currentTime-r.zero:now()-r.time
 let i=max(r.i,floor(elapsed*hz))
 if(m.done&&i>=m.frames.length)return finish()
 r.i=K(i,0,max(0,n-1))
 if(r.i!==r.shown&&!r.drawing){
  r.drawing=true;raf=requestAnimationFrame(()=>{r.drawing=false;r.shown=r.i;drawHouse()})
 }
}
function pause(){
 if(!take||take.paused)return
 stop();take.paused=true;C.classList.remove('baton')
 set('#caption',L('the music is paused.'))
 show('#hands',false);show('#buttons');$('#buttons').replaceChildren()
 button('resume',startClock,true).focus({preventScroll:true})
 button('start over',()=>{let r=take;r.live?desk():run(pack,false)})
}
$('#pause').onclick=pause
S.onclick=()=>{
 sound(muted)
 if(!muted){
  let a=listen(true)
  if(take&&!take.paused&&a){
   take.context=a;take.sent=take.i;take.zero=a.currentTime+.055-take.i/hz
   take.checked=now();take.at=a.currentTime
  }
  else noise()
 }
}

function button(s,fn,main=false,where='#buttons'){
 let b=el('button');b.type='button';b.textContent=L(s);b.onclick=fn
 if(main)b.className='main'
 $(where).append(b);return b
}
function screen(name,s='',focus=true,keepSound=false){
 stop(keepSound);generation++;take=null;view=name;reply='';age=0
 file=prepared=png=null;F.textContent=L('as a video')
 C.classList.remove('baton')
 for(let q of ['#pieces','#buttons','#extras','#status'])$(q).replaceChildren()
 B.hidden=true;B.value=''
 $('main').className=name==='run'?'playing':name==='form'?'writing':''
 for(let q of ['#out','#hands','#stand','#program'])show(q,false)
 show('#maker',name==='form');show('#ticker',name==='run')
 show('#new',name==='end'||name==='door')
 show('#help',!['end','door','run'].includes(name))
 show('#cast',name!=='run'&&name!=='form'&&name!=='stand')
 $('#help p:nth-of-type(4)').hidden=selected===1&&name!=='home'
 if(focus)set('#bad','')
 show('#buttons');set('#story',L(s));set('#error','')
 C.setAttribute('aria-label',L(['end','door'].includes(name)?'a small conductor in tails. a coat on the next seat.':'eleven players on a wooden stage. one snail on triangle.'))
 if(focus){
  if(name!=='run')$('h1').focus({preventScroll:true})
  scrollTo(0,0)
 }
}
function home(back=false){
 pack=null;own=null
 screen('home',back?'pick a piece':'the conductor has a cold. could you fill in?',back)
 for(let i=0;i<4;i++){
  let b=button('',()=>{selected=i;write()},false,'#pieces')
  for(let j=0;j<2;j++){
   let a=el(j?'span':'strong');a.textContent=title(i+4*j);b.append(a)
  }
 }
 button('listen to a concert',()=>{pack=demo;run(demo,false)})
 drawHouse()
}
function fresh(){
 to.value=from.value=note.value=''
 home(true)
}
$('#new').onclick=fresh
function count(){
 set('#count',L('{n} of 60 letters',{n:G.letters(clean(note.value.slice(0,2048))).length}))
}
function clearError(){
 set('#error','')
 for(let field of [to,from,note]){
  field.removeAttribute('aria-invalid')
  if(field===note)field.setAttribute('aria-describedby','count')
  else field.removeAttribute('aria-describedby')
 }
}
form.oninput=()=>{clearError();count()}
function write(edit=false){
 screen('form',title(selected))
 clearError()
 if(edit)[to.value,from.value,note.value]=own.x.slice(2,5)
 set('#maker button[type="submit"]',L(edit?'save changes':'take the baton'))
 count();$('#back').onclick=edit?()=>ending(own):()=>home(true)
 drawHouse()
}
function invalid(e,s){
 clearError()
 let error=$('#error')
 e.closest('label').after(error)
 e.setAttribute('aria-invalid','true')
 e.setAttribute('aria-describedby',e===note?'error count':'error')
 error.textContent=L(s)
 e.focus()
 requestAnimationFrame(()=>e.scrollIntoView({block:'center'}))
}
form.onsubmit=e=>{
 e.preventDefault()
 for(let a of [to,from])if(!word(clean(a.value),16))return invalid(a,'a name, please. up to 16 letters.')
 let line=clean(note.value)
 if(line&&!word(line,60))return invalid(note,'just a line, up to 60 letters.')
 let x=[2,selected,clean(to.value),clean(from.value),line,'A'.repeat(2048),+es]
 if(!valid(x))return invalid(note,'a shorter name or line will fit the link.')
 if(own){own.x=x;x[5]=compress(own.m.raw);return ending(own)}
 pack={x,m:session(selected)};desk()
}
function desk(){
 screen('stand','at the stand, tap twice. then move your finger over the players.')
 show('#stand');set('#stand',L('tap tap'))
 let first=true
 stand.onclick=()=>{
  noise()
  if(first){
   first=false;set('#stand',L('one more tap'))
   set('#story',L('use a finger on the stage, or the buttons below.'))
  }else run(pack,true)
 }
 button('go back',()=>{own=null;write()})
 let a=el('p');a.textContent=L(selected===1?'the snail’s part is taken care of.':'the snail’s been counting since Monday. he has one note.')
 $('#extras').append(a);drawHouse()
}
function run(p,live){
 // The second knock and the downbeat share the context the tap just woke.
 screen('run','',true,true)
 let m=live?session(p.x[1]):p.m
 take={m,live,i:0,synth:ensemble(m)}
 if(!live)C.setAttribute('aria-label',L('a small conductor in tails. a coat on the next seat.'))
 set('#caption',L(live?'you have the baton.':'everyone looks up.'))
 $('#track i').style.width='0%';startClock()
}
function finish(){
 let {m,live,synth}=take
 if(live){
  let x=pack.x.slice();x[5]=compress(m.raw)
  own={m,x,synth};pack=own
 }
 ending(pack)
}
function program(p,finished){
 show('#program');set('#piece',title(p.m.piece));set('#credit',credit(p.x))
 set('#dedication',forName(p.x));set('#line',p.x[4])
 show('#result',finished);set('#result',finished?result(p.m):'')
}
function door(){
 pack=received
 screen('door',pack.m.piece===1?'row C. this seat is yours.':'row C. a good seat. the coat next to you is mine.',false)
 program(pack,false)
 button('take your seat',()=>run(pack,false),true)
 drawHouse()
}
function ending(p){
 pack=p
 let mine=p===own,m=p.m
 screen('end',!m.used?(mine?'they played this one for you, all by themselves.':'they played without a conductor.'):
  mine?'your performance is on the program.':'the hall is quiet.')
 program(p,true)
 if(mine){
  show('#out')
  button('another take',()=>{pack={x:p.x.slice(),m:session(selected)};own=null;desk()})
  button('edit program',()=>write(true))
 }else{
  button('applaud',()=>respond('clap'))
  button('throw a flower',()=>respond('flower'))
  if(p===received)button('conduct one back',()=>{
   to.value=p.x[3];from.value=p.x[2];note.value='';home(true)
  },true)
  else button('pick a piece',fresh,true)
 }
 button('play it again',()=>run(p,false))
 button('keep the program',e=>keep(p,e.currentTarget),false,'#extras')
 button('print program',()=>window.print(),false,'#extras')
 button('large print',()=>{
  G.bigger([...$('#program').children].map(a=>a.textContent).filter(Boolean).join('\n\n'))
  $('#bigger').setAttribute('aria-label',L('the street orchestra'));set('#bigger button',L('close'))
  $('#bigger p').scrollTop=0
  $('#bigger p').focus({preventScroll:true})
 },false,'#extras')
 drawHouse()
}
function respond(s){
 stop();reply=s
 if(s==='clap')noise(true)
 set('#story',L(s==='flower'?'a flower lands by the triangle.':'the house applauds.'))
 C.setAttribute('aria-label',$('#story').textContent)
 $('#stage').scrollIntoView({block:'nearest'})
 let start=now()
 function animate(){
  age=calm.matches?1.6:now()-start
  drawHouse()
  if(age<1.6)raf=requestAnimationFrame(animate)
 }
 animate()
}
async function share(f){
 let files=[f],id=generation
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(generation!==id)return
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name;document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 set(f===png?'#story':'#status',L('nothing saved? open this page in your browser.'))
}
async function keep(p,b){
 if(png)return share(png)
 let id=generation,a=el('canvas')
 b.disabled=true
 try{
  await fonts
  a.width=1600;a.height=2200;programArt(a.getContext('2d'),p)
  let blob=await new Promise(r=>a.toBlob(r))
  if(!blob)throw 0
  if(generation!==id)return
  png=new File([blob],L('program.png'),{type:'image/png'})
  b.textContent=L('save picture');set('#story',L('the program is ready. tap again to save it.'))
 }catch{if(generation===id)set('#story',L('no picture this time. try printing.'))}
 finally{a.width=a.height=1;b.disabled=false}
}
$('#send').onclick=()=>{
 if(own&&view==='end'&&!job&&valid(own.x))G.send(route+G.write(own.x),{info:I,box:B})
}
// VP8 and Opus for phones without an MP4 audio encoder. Even the longest
// performance fits in one cluster of signed millisecond offsets.
async function fixed(p,sound,signal,progress){
 const total=p.m.frames.length,seconds=total/hz
 const clock=()=>performance.now()/1000,bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256)
 }
 function tag(id,...args){
  let b=new Blob(args.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(id),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:hz,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let sheet=el('canvas');sheet.width=v.width;sheet.height=v.height
 let g=sheet.getContext('2d',{alpha:false}),frames=[],err,video,audio,head,first,count=0
 function check(){if(err||signal.aborted)throw 0}
 function encoder(Type,config,i){
  let q=new Type({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   else count++
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 function close(){for(let q of [audio,video])if(q&&q.state!=='closed')q.close()}
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  signal.addEventListener('abort',close,{once:true})
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:min(960,pcm.length-j),numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<total;i++){
   let limit=clock()+6
   while(video.encodeQueueSize>5){check();if(clock()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%4===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/hz,p)
   let frame=new VideoFrame(sheet,{timestamp:round(i*1e6/hz),duration:round((i+1)*1e6/hz)-round(i*1e6/hz)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(total))
  }
  await video.flush();check()
  if(count!==total||first===undefined)throw 0
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,41666667),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let delay=round(new DataView(head).getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{signal.removeEventListener('abort',close);close();sheet.width=sheet.height=1}
}

const spec={width:864,height:1080,fps:hz,bitrate:4200000}
let encoder
import('/weightless/movie.js').then(async lib=>{
 let test=await lib.canFilm({...spec,sound:{sampleRate:rate,numberOfChannels:1}})
 encoder=test.ok?{lib,how:test.how}:null
}).catch(()=>{encoder=null})
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||view!=='end'||!own||own!==pack)return
 if(file)return share(file)
 if(encoder===undefined){I.textContent=L('one moment, then try again.');return}
 let token=job=new AbortController(),signal=token.signal,p=own,seconds=p.m.frames.length/hz
 stop();I.replaceChildren();B.hidden=true
 let controls=[...document.querySelectorAll('button,input,textarea')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'send or save':prepared?'tap to record':'as a video')
  drawHouse()
 }
 signal.addEventListener('abort',done,{once:true})
 let progress=q=>{if(!signal.aborted)F.textContent=L('cancel · {n}%',{n:round(K(q)*100)})}
 controls.forEach(b=>b.disabled=true);progress(0)
 try{
  let sound=prepared,blob
  if(!sound){
   await fonts
   if(signal.aborted)return
   sound=new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:p.m.frames.length*block})
   sound.getChannelData(0).set(p.synth.buf.subarray(0,sound.length))
   if(encoder&&encoder.how!=='fast'){prepared=sound;return}
  }
  prepared=null
  if(encoder)try{
   blob=(await encoder.lib.film({...spec,sound,seconds,signal,onProgress:progress,draw:(g,t)=>movie(g,t,p)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size)blob=await fixed(p,sound,signal,progress)
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'orchestra.webm':'orchestra.mp4'),{type:blob.type})
 }catch{if(!signal.aborted)I.textContent=L('no video this time. try the link.')}
 finally{done()}
}
let here
function load(){
 here=location.href;job?.abort()
 if($('#bigger')?.open)$('#bigger').close()
 received=own=pack=null;to.value=from.value=note.value=''
 set('#bad','')
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  try{
   let x=G.read()
   if(!valid(x))throw 0
   received={x,m:replay(x)}
  }catch{set('#bad',L("part of this link is missing. here's one anyway."))}
 }
 if(received)door();else home()
}
function navigate(){
 if(here!==location.href){
  if(locale()!==es)return location.reload()
  load();scrollTo(0,0)
 }
}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true;job?.abort();if(take)pause();else stop()
},()=>{away=false;navigate();if(reply)age=1.6;drawHouse()})
calm.onchange=drawHouse
load();fonts.then(drawHouse)
window.ORCHESTRA={seconds:demo.m.frames.length/hz,draw:(ctx,t)=>movie(ctx,Number.isFinite(t)?t:0,demo)}
})()
