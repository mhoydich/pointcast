/* A video shop kept by a sloth. Somebody tells a friend what they have to watch, read, hear, cook or go to, when it gets good, and one thing they can’t say yet, which waits in an envelope until it’s been seen. Everything anybody ever recommended goes on one shelf on that phone. It looks nothing up, links nowhere, never shows a real poster and never nags. The envelope is on trust: it is in the link: pointcast.xyz/staffpick/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 set=(s,t)=>$(s).textContent=t,hide=(s,b)=>$(s).hidden=!!b,
 es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'),
 table=new Map([["pointcast", "pointcast"],
 ["sound off", "sin audio"],
 ["sound on", "sonido"],
 ["retry sound", "reintentar"],
 ["my shelf", "mi lista"],
 ["a sloth at a shop counter, under shelves full of stories.", "un perezoso en el mostrador de una tienda, entre estantes llenos de historias."],
 ["skip ahead", "saltar"],
 ["you have to watch this.", "tienes que ver esto."],
 ["you have to read this.", "tienes que leer esto."],
 ["you have to hear this.", "tienes que oír esto."],
 ["you have to cook this.", "tienes que cocinar esto."],
 ["you have to go here.", "tienes que ir a este lugar."],
 ["open with sound", "abrir con audio"],
 ["read now · no sound", "leer sin sonido"],
 ["he’s been watching the same movie since august. he’s enjoying it very much.", "lleva desde agosto viendo la misma película. le está gustando mucho."],
 ["make a staff pick", "recomendar algo"],
 ["he’s looking up. it takes a moment.", "está levantando la vista. tarda un poco."],
 ["the bell swings. a sloth in round glasses slowly looks up.", "se mueve la campanita. un perezoso con lentes redondos levanta la vista muy despacio."],
 ["STAFF PICK", "DE LA CASA"],
 ["STAFF", "DE LA"],
 ["PICK", "CASA"],
 ["when it gets good", "cuándo se pone bueno"],
 ["turn it over", "darle la vuelta"],
 ["large print", "ampliar"],
 ["started", "empecé"],
 ["finished", "terminé"],
 ["left it here", "aquí lo dejé"],
 ["write back", "responder"],
 ["see it again", "otra vez"],
 ["back to the counter", "al mostrador"],
 ["add by hand", "anotar"],
 ["share up to six", "compartir hasta 6"],
 ["back to the picks", "volver a la lista"],
 ["revisar ({n})", "revisar ({n})"],
 ["sealed note", "nota en sobre"],
 ["six chosen. tap one to put it back.", "ya hay seis. toca una para quitarla."],
 ["they’re on your shelf. open whichever one you like.", "ya están en tu lista. abre la que se te antoje."],
 ["print shelf", "imprimir"],
 ["the cards and envelopes go with them. what you’ve tried stays here.", "se envían las fichas y los sobres. lo que hiciste con cada recomendación se queda aquí."],
 ["anyone with the link can read the note. the seal works on trust.", "quien tenga el enlace puede leer la nota. el sello es de confianza."],
 ["copy link", "copiar"],
 ["staff pick", "recomendación"],
 ["go back", "volver"],
 ["what is it?", "¿qué es?"],
 ["title · 40 letters", "título · 40 letras"],
 ["who picked it · 20 letters", "quién lo recomienda · 20 letras"],
 ["just the title will do.", "con el título basta."],
 ["why this one · 80 letters", "por qué · 80 letras"],
 ["add your handwriting", "con tu propia letra"],
 ["write the same words here. keep the typed copy for large print.", "escribe aquí lo mismo a mano. deja el texto de arriba para la versión en letra grande."],
 ["write on the card with a finger or pencil.", "escribe en la ficha con el dedo o un lápiz."],
 ["undo stroke", "deshacer"],
 ["clear ink", "borrar"],
 ["when it gets good · optional · 40 letters", "cuándo se pone bueno · opcional · 40 letras"],
 ["for afterward · optional · 60 letters", "para después · opcional · 60 letras"],
 ["when the garlic goes in.", "cuando le pones el ajo."],
 ["just around the corner.", "a la vuelta de la esquina."],
 ["a little shorter for the link, please.", "un poco más corto para que quepa en el enlace."],
 ["your answer · 40 letters", "tu respuesta · 40 letras"],
 ["try it", "probar"],
 ["send it", "enviar"],
 ["as a video", "en video"],
 ["watch", "ver"],
 ["read", "leer"],
 ["hear", "oír"],
 ["cook", "cocinar"],
 ["go", "ir"],
 ["a case", "un estuche"],
 ["a book", "un libro"],
 ["a record sleeve", "una funda de disco"],
 ["a recipe card", "una receta"],
 ["a folded map", "un mapa doblado"],
 ["straight away", "al instante"],
 ["after twenty minutes", "a los veinte minutos"],
 ["episode three. please trust me.", "episodio tres. confía en mí."],
 ["started. don’t say anything.", "ya empecé. no digas nada."],
 ["i’m in. that’s all you’re getting.", "me atrapó. hasta ahí te cuento."],
 ["how did you know?", "¿cómo lo supiste?"],
 ["why did nobody tell me.", "¿por qué nadie me lo dijo antes?"],
 ["you were right.", "tenías razón."],
 ["can we talk about it now?", "¿ya podemos hablar?"],
 ["i respect you but no.", "con todo respeto, no."],
 ["asleep by the titles, both of us.", "nos dormimos al salir el título."],
 ["i liked being thought of.", "me gustó que pensaras en mí."],
 ["on the shelf", "en el estante"],
 ["The Laundromat at Sea", "La lavandería en alta mar"],
 ["jo", "jo"],
 ["that laugh you do when you’re trying not to wake the dog. that one.", "esa risa tuya cuando tratas de no despertar al perro. esa."],
 ["when the tide comes in. minute nine.", "cuando sube la marea. minuto nueve."],
 ["did you see who was folding the waves?", "¿viste quién doblaba las olas?"],
 ["de {who}", "de {who}"],
 ["RETURNS", "DEVOLUCIONES"],
 ["this browser can’t save the shelf. keep the links.", "este navegador no puede guardar tu lista. guarda los enlaces."],
 ["a note back.", "una respuesta."],
 ["a pick for you.", "una recomendación para ti."],
 ["the back of the cover.", "la parte de atrás."],
 ["desliza {item} por el mostrador.", "desliza {item} por el mostrador."],
 ["a sample from the shop", "una muestra de la casa"],
 ["a preview. only you can see it.", "así se verá. solo tú puedes verlo."],
 ["from the shelf you were sent", "de la lista que te mandaron"],
 ["on your shelf", "en tu lista"],
 ["see the front", "ver portada"],
 ["for afterward", "para después"],
 ["he’s got a hand on the envelope. it opens when you finish.", "tapa el sobre con la mano. se abre cuando termines."],
 ["he nods. not a word.", "asiente. ni una palabra."],
 ["he nods. twice.", "asiente. dos veces."],
 ["he nods. plenty of room in returns.", "asiente. siempre hay espacio para devoluciones."],
 ["finished · open it", "terminé · abrir"],
 ["in large letters", "en letra grande"],
 ["close", "listo"],
 ["a shelf for you", "una lista para ti"],
 ["heard something good in the kitchen? put it here.", "¿te recomendaron algo en la cocina? anótalo aquí."],
 ["choose up to six. tap again to put one back.", "elige hasta seis. toca otra vez para devolverlo."],
 ["tap a spine to take it down.", "toca un lomo para sacarlo del estante."],
 ["cancel", "volver"],
 ["my whole shelf", "toda mi lista"],
 ["six fit on the shelf. tap one to put it back.", "caben seis. toca uno para devolverlo."],
 ["estas fichas necesitan {n} enlaces. mándalos en orden.", "estas fichas necesitan {n} enlaces. mándalos en orden."],
 ["send shelf", "enviar"],
 ["enviar {n}", "enviar {n}"],
 ["one link with typed cards only", "un enlace solo con el texto"],
 ["the ink is full. undo a stroke or keep the typed card.", "no cabe más tinta. deshaz un trazo o deja solo el texto."],
 ["add to shelf", "guardar"],
 ["edit my pick", "editar"],
 ["usa de 1 a {n} letras aquí.", "usa de 1 a {n} letras aquí."],
 ["too much for one link. shorten the note or clear the ink.", "no cabe en un enlace. acorta la nota o borra la tinta."],
 ["part of this link is missing. here's one anyway.", "falta parte del enlace. aquí tienes un ejemplo."],
 ["nothing saved? open the page in your browser.", "¿no se guardó? abre la página en tu navegador."],
 ["parar · {n}%", "parar · {n}%"],
 ["video without sound", "video sin sonido"],
 ["no video this time. try the link.", "esta vez no salió el video. prueba con el enlace."],
 ["send or save", "enviar o guardar"],
 ["tap to record", "toca y graba"],
 ["the link. use copy, or press and hold", "el enlace. toca copiar o mantén el dedo encima"],
 ["use copy or press and hold", "toca copiar o mantén el dedo encima"],
 ["show the link", "ver enlace"],
 ["copy the link", "copiar enlace"],
 ["link copied ", "enlace copiado "],
 ["staffpick.mp4", "staffpick.mp4"],
 ["staffpick.webm", "staffpick.webm"]]),
 L=(s,v={})=>(es&&table.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 iso=s=>'\u2068'+s+'\u2069',clock=()=>performance.now()/1000,
 {PI,sin,cos,abs,min,max,floor,round}=Math,tau=2*PI,
 clip=x=>min(1,max(0,x)),E=x=>clip(x)**2*(3-2*clip(x)),
 C=$('#shop'),D=$('#editor'),F=$('#film'),S=$('#sound'),info=$('#status'),box=$('#link'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),
 verbs=['watch','read','hear','cook','go'],
 titles=['you have to watch this.','you have to read this.','you have to hear this.','you have to cook this.','you have to go here.'],
 formats=['a case','a book','a record sleeve','a recipe card','a folded map'],
 starts=['straight away','after twenty minutes','episode three. please trust me.'],
 answers=[
 ['started. don’t say anything.','i’m in. that’s all you’re getting.','how did you know?'],
 ['why did nobody tell me.','you were right.','can we talk about it now?'],
 ['i respect you but no.','asleep by the titles, both of us.','i liked being thought of.']],
 states=['on the shelf','started','finished','left it here'],
 sample=['example',0,L('The Laundromat at Sea'),L('jo'),L('that laugh you do when you’re trying not to wake the dog. that one.'),L('when the tide comes in. minute nine.'),L('did you see who was folding the waves?'),''],
 seconds=16,route=location.origin+'/es/staffpick/you/#',
 id=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),v=>v.toString(36).padStart(2,'0')).join(''),
 clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 good=(s,n,optional=false)=>optional&&s===''||typeof s==='string'&&s.length<=1024&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ud800-\udfff]/u.test(s),
 num=(n,h)=>Number.isInteger(n)&&n>=0&&n<=h,
 url=x=>route+G.write(x),fits=x=>url(x).length<4000,
 author=x=>x[3]?L('de {who}',{who:iso(x[3])}):'',
 theme=x=>L(titles[x[1]])
function translate(e){
 for(let t of e.childNodes)if(t.nodeType===3&&table.has(t.data))t.data=L(t.data)
}
if(es){
 document.querySelectorAll('button,p,summary,h1,h2,label,strong,b').forEach(translate)
 for(let e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',L(e.getAttribute('aria-label')))
 new MutationObserver(()=>{
  translate(info);info.querySelectorAll('button').forEach(translate)
  if(!box.hidden)box.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(info,{childList:true,subtree:true})
}
function button(parent,s,fn){
 let b=el('button');b.type='button';b.textContent=s;b.onclick=fn;parent.append(b);return b
}
function focus(e){e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'})}
function top(e){e.focus({preventScroll:true});window.scrollTo(0,0)}
function clear(){
 info.replaceChildren();box.hidden=true;box.value=''
}
function send(x){clear();G.send(url(x),{info,box})}
// Ink has its own 480 by 160 coordinate system. Two bytes per point.
function encode(paths){
 let a=[]
 for(let p of paths){
  if(a.length)a.push(255,255)
  for(let [x,y] of p)a.push(x>>1,(x&1)*128+y)
 }
 return btoa(String.fromCharCode(...a)).replace(/=+$/,'')
}
function decode(s){
 if(!s)return []
 if(typeof s!=='string'||s.length>2700||!/^[a-zA-Z0-9+/]+$/.test(s))throw 0
 let a=atob(s),p=[[]]
 if(a.length%2)throw 0
 for(let i=0;i<a.length;i+=2){
  let u=a.charCodeAt(i),v=a.charCodeAt(i+1)
  if(u===255&&v===255){if(!p[p.length-1].length)throw 0;p.push([])}
  else{if(u>239)throw 0;p[p.length-1].push([u*2+(v>>7),v&127])}
 }
 if(!p[p.length-1].length||encode(p)!==s)throw 0
 return p
}
function valid(x){
 if(!Array.isArray(x)||x.length!==8)return false
 let [k,f,n,a,r,w,s,i]=x
 if(typeof k!=='string'||!/^[a-z0-9]{20}$/.test(k)||!num(f,4)||!good(n,40)||!good(a,20,true)||
 !good(r,80,true)||!good(w,40,true)||!good(s,60,true)||typeof i!=='string'||i&&!r)return false
 try{decode(i);return fits([1,x])}catch{return false}
}
function unpack(v){
 if(!Array.isArray(v))throw 0
 if(v[0]===2&&v.length===3&&good(v[1],40)&&good(v[2],40))return v
 if(v[0]!==1||v.length<2||v.length>7||!v.slice(1).every(valid)||new Set(v.slice(1).map(x=>x[0])).size!==v.length-1)throw 0
 return v
}
// The shop. The objects are made from the letters of the title alone.
let c
const ink='#291e33',plum='#482942',wine='#8a383b',wood='#a45139',red='#c6372e',
 tomato='#f05439',gold='#ffbe43',butter='#ffe88e',paper='#fff1c9',teal='#166963',
 mint='#71c7ab',navy='#1c4156',fur='#a96238',honey='#e59856',mask='#502e2b',
 palettes=[['#1b485e','#fc6440','#ffce4f','#f9ebc9'],['#ac302b','#ffc84d','#392841','#ffedbc'],
 ['#105750','#ffb43b','#fa6d4c','#fff4c9'],['#53325b','#f09aac','#77d0b9','#fff6ce'],
 ['#2e3582','#fbbe51','#ec5342','#ffefd3'],['#532034','#76c3ac','#f78846','#ffebbb']],
 hues=['#f9c15a','#8acdb0','#ffa986','#c2bced','#f3da96','#ffaeb6']
function at(x=0,y=0,a=0,z=1,h=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,h)}
function up(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r){c.fillRect(x,y,w,h);return}
 r=min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y)
 for(let p of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...p,r)
 c.fill()
}
function oval(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,tau);c.fill()}
function path(f,d,w=0){
 let p=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}
}
function cut(x,y,w,h){c.beginPath();c.rect(x,y,w,h);c.clip()}
function wash(y,b,...a){let g=c.createLinearGradient(0,y,0,b);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
function font(n,pen){c.font=pen?'italic bold '+n+'px Georgia,serif':'700 '+n+'px Jost,system-ui,sans-serif'}
function text(s,x,y,n,w,f=ink,pen=false){
 font(n,pen);c.direction=G.way(s);c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
function block(s,x,y,w,h,n,rows,f=ink,pen=false){
 if(!s)return
 let size=0,lines
 font(40,pen)
 for(let i=1;i<=rows;i++){
  let a=i===1?[s]:G.fold(s,Math.ceil(G.letters(s).length/i),i)
  let z=min(n,h/(a.length*1.23),...a.map(q=>40*w/max(1,c.measureText(q).width)))
  if(z>size){size=z;lines=a}
 }
 lines.forEach((q,i)=>text(q,x,y+size*1.23*(i-(lines.length-1)/2),size,w,f,pen))
}
function draw(g,w,h,fn){
 c=g;let W=c.canvas.width,H=c.canvas.height,z=min(W/w,H/h)
 c.save();c.setTransform(1,0,0,1,0,0);c.lineCap=c.lineJoin='round'
 rect(ink,0,0,W,H);at((W-w*z)/2,(H-h*z)/2,0,z);cut(0,0,w,h);fn();up();up()
}
function penLines(g,paths){
 g.strokeStyle=g.fillStyle='#183b64';g.lineCap=g.lineJoin='round';g.lineWidth=2.9
 for(let p of paths){
  g.beginPath()
  if(p.length===1){g.arc(p[0][0],p[0][1]*1.25,1.5,0,tau);g.fill()}
  else{for(let [x,y] of p)g.lineTo(x,y*1.25);g.stroke()}
 }
}
function seed(s){
 let k=71
 for(let a of s)k=Math.imul(k^a.codePointAt(0),16777619)>>>0
 return k
}
function star(x,y,z,f){
 at(x,y,0,z);path(f,'0 -18L4 -4L16 0L4 4L0 18L-4 4L-16 0L-4 -4Z');up()
}
function design(s,w,h){
 let r=seed(s),[a,b,d,e]=palettes[r%6]
 let rnd=()=>((r=Math.imul(1664525,r)+1013904223>>>0)/4294967296)
 at();cut(0,0,w,h);rect(a,0,0,w,h)
 at(w/2,h*.32,(rnd()-.5)*.5,w/200)
 let x=rnd()*76-38,y=rnd()*20-6
 for(let j=0;j<13;j++)star(rnd()*192-96,rnd()*120-80, .1+.22*rnd(),e)
 switch(floor(rnd()*5)){
 case 0:
  for(let j=6;j>=1;j--)oval([e,b,d][j%3],x,y,j*10)
  path(a,'-150 28L-74 -12L-42 13L0 -2L54 38L98 -19L144 68V115H-150');break
 case 1:
  oval(b,x,y,51)
  for(let j=0;j<7;j++){at(-135,j*8+9);path(j%2?d:a,'0 0Q50 -23 94 0T188 0T282 0V35H0');up()}break
 case 2:
  at(x,y,rnd()*3)
  for(let j=0;j<12;j++){c.rotate(PI/6);oval(j%2?d:b,0,-36,10,25,.3)}
  oval(e,0,0,21);oval(a,0,0,11);up();break
 case 3:
  for(let j=0;j<7;j++){at(x,y,j*.27);rect(j%2?d:b,-53+j*6,-53+j*6,106-12*j,106-12*j,6);up()}
  star(x,y,1.1,e);break
 default:
  oval(d,x,y,47);oval(a,x+18,y-16,43)
  for(let i=0;i<5;i++){at(-90+i*35,43-14*rnd(),-.56);rect(b,-6,-61,15,84,8);star(0,-60,.63,e);up()}
 }
 up()
 rect(a,0,h*.57,w,h*.43)
 rect(b,10,h*.57,w-20,3)
 block(s,w/2,h*.765,w-19,h*.34,32,4,e)
 for(let j=0;j<3;j++)rect([b,e,d][j],w/2-20+14*j,h-8,12,3)
 up()
}
function clipCard(x,y,z,who){
 at(x,y,-.105,z)
 rect('#31172866',4,6,183,78,4);rect(paper,0,0,183,78,3)
 rect(red,6,6,171,30,2);text(L('STAFF PICK'),101,21,21,128,paper)
 rect('#d69271',12,66,159,1);text(who,92,51,23,158,navy,true)
 path(ink,'18 18V-7Q18 -18 30 -15Q36 -14 36 -6V28Q36 38 26 33Q23 32 23 25V-3',5)
 path('#d7e3cb','18 18V-7Q18 -18 30 -15Q36 -14 36 -6V28Q36 38 26 33Q23 32 23 25V-3',2.7);up()
}
function object(p,back,card,open){
 let [,k,s,who]=p,w=[175,191,226,235,169][k],h=[254,248,226,174,252][k]
 at(-w/2,-h/2)
 rect('#180f2f77',-2,10,w+9,h+7,7)
 if(k===2){oval(ink,w*.69,h*.5,w*.46);for(let i=0;i<8;i++)oval(i%2?ink:'#443e51',w*.69,h*.5,w*.45-i*4)}
 if(k===3)rect(paper,14,-23,81,32,5)
 rect(ink,-7,-5,w+14,h+13,6);rect(k===0?'#54475f':paper,-4,-3,w+8,h+7,4)
 if(k===1){rect('#cdaa77',2,h,w-2,6);rect('#fff5cd',6,h+1,w-10,2);rect(red,-9,-4,18,h+9,6)}
 if(!back)design(s,w,h)
 else{
  rect(palettes[seed(s)%6][0],0,0,w,h)
  for(let i=0;i<7;i++)rect('#ffedb455',14,18+i*15,w-28-i%3*17,5)
  if(p[6]){
   at(w/2,h*.56,.075,min(1,w/186))
   rect('#16092366',-87,-47,180,111)
   if(open)path('#e6b15e','-90 -54L0 '+(15-134*open)+'L90 -54Z')
   rect('#edc581',-90,-55,180,110)
   if(open>.5){at(0,60*(1-E((open-.5)*2)));rect(paper,-74,-94,148,110);for(let j=0;j<4;j++)rect(navy,-58,-76+j*13,112-j%2*25,2);up()}
   path('#fff0b9','-90 -54L0 16L90 -54V55H-90Z')
   path('#f4cd85','-90 55L0 -9L90 55Z')
   if(open<.5){let y=15-134*open;path(paper,'-90 -55L0 '+y+'L90 -55Z');oval(red,0,y-3,17);star(0,y-3,.64,butter)}
   for(let i of [-1,1]){at(i*76,-46,i*.61);rect('#ffefbeaf',-12,-31,24,62);up()}
   up()
  }else text(L('STAFF PICK'),w/2,h*.72,23,w-24,paper)
 }
 if(k===4)for(let i=1;i<=2;i++){rect('#160e2f45',w*i/3-5,0,5,h);rect('#fff5bc66',w*i/3,0,2,h)}
 if(k===0){rect('#fff3dc40',-4,1,5,h-2);rect('#fff3dc40',w-3,0,3,h);rect(ink,w+3,83,5,79,2)}
 if(k===3)for(let j=0;j<5;j++)oval(paper,4,17+j*34,3.1)
 if(!back&&card>0)clipCard(-8,h*.56-47-155*(1-card),.72,who)
 up()
}

// A wall of spines, painted once, and a carpet with one bald patch.
let wall,grain
function shelves(){
 if(!wall){
  let g=c
  wall=el('canvas');wall.width=1120;wall.height=884;c=wall.getContext('2d');c.scale(2,2)
  rect(wash(0,362,'#2d213a','#5d373e','#291e33'),0,0,560,442)
  let colors=[teal,red,'#7f6180','#f6a557','#eec684',navy,'#62998e','#c25b43']
  for(let i=0;i<5;i++){
   let y=48+72*i
   for(let j=0;j<44;j++){
    let n=(i*67+j)*137%419,w=7+n%7,h=40+n%19
    at(j*13,y,n%9===1?.12:0)
    rect(colors[n%8],1,-h,w,h,2);rect('#ffe9cc55',1,-h,1,h)
    rect(n%2?paper:ink,2,-h+5,w-3,3);rect(ink,2,-9,w-3,2)
    if(n%3)rect('#ffe6c499',4,-h+12,2,h*.35)
    else oval(butter,w/2,-19,2.5)
    up()
   }
   rect('#2c1522',0,y,560,15);rect(wood,0,y,560,10);rect('#ef935a',0,y,560,3)
   for(let j=0;j<4;j++)rect('#efc780',38+137*j,y+1,31,8,1)
  }
  for(let x of [3,221,422,551]){
   rect(mask,x-8,0,16,330);rect('#c36e42',x-7,0,5,330)
  }
  rect('#180e304d',0,0,560,342)
  rect('#291c2d',429,0,119,341)
  rect(teal,435,0,108,341)
  rect(wash(0,258,'#27385c','#72658b','#f19365'),445,0,87,310)
  rect('#fff6c22b',450,0,9,287)
  for(let i=0;i<5;i++){
   let h=(i*31)%53
   rect(navy,445+18*i,161+h,15,130);rect(gold,449+18*i,173+h,6,10)
  }
  for(let y of [88,238])rect('#104543',435,y,108,9)
  rect('#764044',0,310,560,132)
  for(let j=0;j<10;j++)for(let k=0;k<40;k++){
   let x=k*15+j%2*7
   if(j>3&&x>120&&x<350)continue
   at(x,314+j*13,.785);rect(j%2?'#c1704e':'#ad5b51',-4,-4,8,8);rect(plum,-2,-2,4,4);up()
  }
  rect(wash(312,394,'#e0944c','#b45238'),0,309,560,84)
  for(let i=0;i<74;i++)rect(i%2?'#81393253':'#ffdd815a',i*139%560,311+i*43%76,13+i%66,1.3)
  rect(mask,0,389,560,24);rect('#f09c55',0,389,560,5);rect(gold,0,399,560,2)
  rect(wine,0,404,560,5)
  grain=el('canvas');grain.width=grain.height=300
  let a=grain.getContext('2d'),m=a.createImageData(300,300),r=14
  for(let j=0;j<m.data.length;j+=4){
   r=(Math.imul(r,1664525)+1013904223)>>>0
   m.data[j]=m.data[j+1]=m.data[j+2]=r&256?255:16;m.data[j+3]=r>>>27
  }
  a.putImageData(m,0,0);c=g
 }
 c.drawImage(wall,0,0,560,442)
}
function dust(w,h){
 at(0,0,0,.52);c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,w/.52,h/.52);up()
}
function bell(t){
 let swing=sin(t*18)*.53*Math.exp(-t*1.7)
 at(485,12,swing)
 rect(ink,-3,-15,6,38);oval(gold,0,22,8);oval(ink,0,22,4)
 oval(ink,9*swing,71,9);oval(gold,9*swing,71,6)
 let d='-31 64Q-18 57 -20 43C-20 17 20 17 20 43Q19 55 31 64Z'
 path(ink,d,7);path('#d97526',d);path(gold,'-27 63Q-17 54 -18 39Q-13 19 4 28L8 63Z')
 path(butter,'-13 48Q-14 36 -8 33',4)
 rect(ink,-35,59,70,11,5);rect(gold,-33,60,66,6,3);rect(butter,-26,61,30,2)
 if(t<1.7)for(let i of [-1,1]){at(i*39,43,0,i,1);path(butter,'0 0L9 -6M2 11L14 9',3);up()}
 up()
}
function bucket(){
 at(61,348,-.062)
 oval('#48213366',0,39,64,10);path(ink,'-56 -34L-47 40Q0 56 47 40L56 -34Z')
 path(teal,'-52 -34L-43 37Q0 50 43 37L52 -34Z')
 oval(ink,0,-33,56,15);oval(mint,0,-32,54,11);oval(navy,0,-31,48,8)
 for(let j of [-1,1]){
  at(14*j,-32,.26*j);rect(ink,-15,-32,33,37,3);rect(j<0?red:gold,-12,-30,27,33);rect(paper,-8,-23,18,10);up()
 }
 path(ink,'-57 -34Q0 -11 57 -34',9);path(mint,'-56 -35Q0 -13 56 -35',5)
 rect(paper,-43,-11,86,35,3);text(L('RETURNS'),0,7,16,79,ink)
 up()
}
function palm(x,y,a,z=1){
 at(x,y,a,z)
 oval(ink,0,-1,35,27);oval(fur,0,-3,32,24)
 for(let j=-1;j<=1;j++){
  at(19*j,5-4*abs(j),-.24*j)
  path(ink,'-10 -3Q-11 23 5 39Q9 38 8 23L10 -4Z')
  path('#ffe3ac','-7 1Q-7 18 4 33L7 3Z')
  oval(honey,0,-4,10,9);up()
 }
 up()
}
function keeper(t,nod,armVisible=true){
 let look=E((t-.65)/2.81),breath=sin(t*1.93)*2
 oval(ink,184,282,113,101);oval(fur,184,281,109,99)
 path('#6f3c30','95 245Q95 314 162 334L103 360L77 283Z')
 path(ink,'112 222L134 218L156 268L211 260L234 219L261 233L246 328H126Z',6)
 path(teal,'112 222L134 218L156 268L211 260L234 219L261 233L246 328H126Z')
 path(mint,'134 246L146 275L213 269L230 241M161 300H216V326',2)
 for(let x of [141,219]){oval(ink,x,267,7);oval(gold,x,266,5);oval(mask,x,266,1.8)}
 rect(paper,158,279,50,21,3);path(red,'167 290q8 -11 11 -1t10 -2l11 2',2)
 at(175+7*look,154+38*(1-look)+24*nod+breath,-.16+.23*look+.082*nod)
 // Pencil tucked into the fur.
 at(-90,-37,-.42);rect(ink,-8,-75,16,92,4);rect(gold,-6,-73,12,88)
 rect(tomato,-6,-73,12,13);rect(mint,-7,-61,14,8);rect(butter,-4,-50,3,52);up()
 let outer='-111 -9Q-125 -27 -111 -23Q-104 -64 -66 -83Q-45 -97 -12 -96L-23 -109Q-3 -108 9 -98L10 -111Q23 -108 32 -93C104 -82 122 -28 114 23L123 18Q121 40 106 51Q88 91 38 99L48 106Q12 114 -14 103Q-101 102 -112 34L-121 40Q-123 19 -111 -9Z'
 path(ink,outer,8);path(wash(-105,104,'#ffbd62','#b76938','#70372e'),outer)
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  path('#ffcc7a','49 -76q30 8 44 34M82 -49l16 24M55 -68l15 9',3)
  up()
 }
 let face='0 -52C-52 -92 -112 -44 -96 22C-83 79 -39 89 0 89C54 89 102 58 100 1C98 -46 53 -84 0 -52Z'
 path('#79372b',face,5);path('#ffd895',face)
 path('#fff0c2','-87 -2Q-79 -68 -15 -47Q0 -38 19 -48Q73 -66 92 -9Q79 61 4 74Q-71 67 -87 -2Z')
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  path(mask,'17 -6Q21 -45 58 -34Q86 -26 98 19Q94 48 66 57Q61 36 42 28Q12 16 17 -6Z')
  path('#844636','28 -16Q47 -43 69 -17Q45 -27 28 -11Z')
  oval('#ed8a64',55,29,13,5,.35)
  for(let i=0;i<3;i++)oval('#ffc075',68+i*5,15+i%2*5,1.5)
  let open=(.07+.93*E((look-.27)/.6))*(1-E((.11-abs(t-5.95))/.055))*(1-nod*.97)
  if(open<.16)path(ink,'28 1Q42 12 57 -1',4)
  else{
   oval(ink,42,-1,14,17*open);oval('#fff6d3',42,-2,12,15*open)
   oval('#291a27',42+j*(5-3*look),0,8,11*open)
   oval('white',41+j*2,-4*open,2.8,3*open)
  }
  path(mask,'26 -36q13 -9 26 -6',4)
  // Round tortoiseshell spectacles.
  c.beginPath();c.ellipse(43,1,32,30,0,0,tau);c.lineWidth=6;c.strokeStyle=ink;c.stroke()
  path(gold,'16 -6Q24 -30 47 -27Q63 -26 71 -11',2.2)
  path('#fff9d980','24 -10L32 -17',3)
  up()
 }
 oval('#fff2cc',0,37,39,34)
 path(mask,'-22 38Q-9 57 13 49Q23 45 26 40',4)
 oval(ink,0,21,18,11);oval('#8a5041',-4,17,8,3,-.1)
 path(ink,'-14 0Q0 -8 14 0M76 1L98 -7M-76 1L-97 -7',5)
 up()
 if(armVisible){path(ink,'110 255Q97 314 142 320',53);path(fur,'110 255Q97 314 142 320',45)}

}
function arm(x,y,tilt){
 let line='259 257Q300 321 '+x+' '+y
 path(ink,line,53);path(fur,line,45)
 path(honey,'272 256Q286 277 '+(x-7)+' '+(y-11),7)
 palm(x,y,tilt)
}
function shop(t,p,turn=0,hand=0,nod=0,open=false){
 shelves();bell(t)
 let a=E((t-3)/2.23),x=715-321*a,y=247+5*a
 let b=turn>.5,grip=E((a-.64)/.36)
 at();cut(0,0,560,310);keeper(t,nod);up();palm(145,316,-.27,.85)
 oval('#36182e61',x,375,114,14)
 at(x,y,.15*(1-a)-.045,cos(turn*PI)*(b?-1:1),1)
 object(p,b,E((t-5.99)/.6),open)
 up()
 arm(259+7*grip+127*hand,328-40*grip-36*hand,-.33+.46*hand)
 bucket();dust(560,442)
}
function poster(){
 at(0,-54,0,1.44);shelves();up()
 rect('#27122c66',0,0,800,420)
 at(458,-21,0,1.16);keeper(6.8,0,false);up()
 at(233,198,-.07)
 for(let x of [-164,164]){rect(ink,x-5,-235,10,178);rect(gold,x-2,-235,4,178)}
 rect(ink,-206,-137,417,294,25);rect(red,-207,-143,414,287,23)
 rect(gold,-198,-134,396,269,18);rect(red,-194,-130,388,261,16)
 for(let x of [-178,178])for(let y of [-113,114])oval(paper,x,y,5)
 text(L('STAFF'),0,-54,102,337,paper);text(L('PICK'),0,58,124,307,butter)
 up()
 at(482,269,.12,.58);object(sample,true,0,false);up()
 path(ink,"586 303Q537 339 494 260",64);path(fur,"586 303Q537 339 494 260",55);palm(494,260,-.2,1.1);dust(800,420)
}
function movie(g,t,p){
 if(g.canvas.width>g.canvas.height)return draw(g,800,420,poster)
 draw(g,560,700,()=>{
  rect(plum,0,0,560,700)
  text(theme(p),280,28,34,520,butter,true)
  at(0,55);cut(0,0,560,442)
  let turn=p[6]?E((t-11.45)/1.44):0,hand=p[6]?E((t-12.9)/1.38):0
  shop(t,p,turn,hand,0);up()
  rect(red,0,495,560,205);rect(paper,0,500,560,200)
  if(t<3.6){
   text(L('STAFF PICK'),280,560,40,470,red)
   block(author(p),280,628,490,87,42,2,navy,true)
  }else if(t<6.25){
   block(p[2],280,599,512,168,54,3,ink)
  }else if(t<11.85){
   if(p[7]&&t<8.6){
    at(40,520);penLines(c,decode(p[7]));up()
   }else block(p[4]||p[2],280,598,500,173,37,4,navy,true)
  }else{
   text(p[5]?L('when it gets good'):L('STAFF PICK'),280,540,25,500,red)
   block(p[5]||p[2],280,623,500,128,37,3,navy,true)
  }
 })
}

// Only the card crosses the counter. A shelf row is [card, private position].
let previous,rows=new Map(),lost=false,current=sample,mode='sample',position=0,
 back=false,stage='still',away=false,job,file,plan,raf,anim,activeGroup=[],choosing=false,
 selected=new Set(),here,ac,muted=true,action,draftID,strokes=[],pen
const key='staffpick.shelf.1',animEnd=6.6,
 onShelf=()=>mode==='pick',
 frame=(t=animEnd,flip=+back,hand=back&&current[6]&&position!==2?1:0,nod=0,open=+(position===2))=>{
  if(away||job||mode==='library')return
  draw(C.getContext('2d'),560,442,()=>shop(t,current,flip,hand,nod,open))
 }
function memory(){
 lost=true;set('#storage',L('this browser can’t save the shelf. keep the links.'))
}
function read(){
 try{
  let raw=localStorage.getItem(key)
  if(raw===null){if(!lost)rows.clear();return}
  let saved=JSON.parse(raw)
  if(!Array.isArray(saved))throw 0
  let m=new Map()
  for(let row of saved){
   if(!Array.isArray(row)||row.length!==2||!valid(row[0])||!num(row[1],3))throw 0
   m.set(row[0][0],row)
  }
  if(lost){for(let [k,r] of m)if(!rows.has(k))rows.set(k,r)}
  else rows=m
 }catch{memory()}
}
function store(){
 if(lost)return
 try{localStorage.setItem(key,JSON.stringify([...rows.values()]))}catch{memory()}
}
function shelve(items){
 read()
 let added=false
 // A typed shelf and its handwritten original can arrive in either order.
 for(let x of items){
  let old=rows.get(x[0])?.[0]
  if(old&&(old.slice(0,7).some((s,i)=>s!==x[i])||old[7]&&x[7]&&old[7]!==x[7]))throw 0
 }
 for(let x of items){
  let row=rows.get(x[0])
  if(!row||!row[0][7]&&x[7]){rows.set(x[0],[x,row?.[1]||0]);added=true}
 }
 if(added)store()
}
function sync(){
 read()
 if(D.open||job)return
 if(mode==='library'){
  if(!choosing){
   let k=document.activeElement?.dataset.id
   rack()
   if(k)$('#rack [data-id="'+k+'"]')?.focus({preventScroll:true})
  }
  return
 }
 let row=onShelf()&&rows.get(current[0])
 if(row&&(position!==row[1]||current[7]!==row[0][7])){
  current=row[0]
  if(position!==row[1]&&stage==='still'){
   stop();back=!!current[6]&&row[1]===2
  }
  position=row[1];render()
 }
}
addEventListener('storage',e=>{if(e.key===key||e.key===null)sync()})
function stop(){
 cancelAnimationFrame(raf);anim=null;hush()
}
function tick(){
 cancelAnimationFrame(raf)
 if(away||job||!anim||G.reading())return
 let a=anim,t=clock(),u=min(1,(t-a.start)/a.length)
 if(u>=1||calm.matches){anim=null;a.end();return}
 a.draw(u);raf=requestAnimationFrame(tick)
}
function play(length,draw,end){
 cancelAnimationFrame(raf);anim={start:clock(),length,draw,end};tick()
}
function finishMotion(){
 if(anim){let a=anim;stop();a.end()}
}
function art(){
 if(mode==='reply')return frame(2.99)
 if(anim)tick()
 else frame(stage==='door'?0:animEnd)
}
function arrival(){
 stop();stage='walk';back=false;render();top($('#headline'))
 sound(0)
 play(animEnd,u=>frame(animEnd*u),()=>{
  let waiting=[$('#headline'),$('#skip'),document.body].includes(document.activeElement)
  stage='still';render()
  if(waiting)focus($('#name'))
 })
}
function display(x,m,door=false){
 stop();clear();current=x;mode=m;position=onShelf()?rows.get(x[0])?.[1]||0:0
 stage=door?'door':'still';back=false;render();top($('#headline'))
}
function render(){
 let x=current,home=mode==='sample',trial=mode==='preview',mail=mode==='reply',
 door=stage==='door',still=stage==='still',done=position===2
 hide('#library',true);hide('#counter',false)
 hide('#door',!door);hide('#intro',!home||!still);hide('#detail',mail||!still)
 hide('#mail',!mail);hide('#arrive',stage!=='walk');hide('#skip',stage!=='walk')
 hide('#shelf',false);hide('#answer',!onShelf()||!position)
 hide('#return',!onShelf());hide('#replay',calm.matches);hide('#new',home);hide('#ready',!trial)
 set('#new',L(trial?'edit my pick':'make a staff pick'))
 set('#headline',mail?L('a note back.'):door?[L('a pick for you.'),author(x)].filter(Boolean).join(' '):theme(x))
 let alt=L(stage==='walk'?'the bell swings. a sloth in round glasses slowly looks up.':'a sloth at a shop counter, under shelves full of stories.')
 if(still&&!mail)alt+=' '+(back?L('the back of the cover.'):L('desliza {item} por el mostrador.',{item:L(formats[x[1]])}))
 C.setAttribute('aria-label',alt)
 if(mail){frame(2.99);return}
 set('#tag',home?L('a sample from the shop'):trial?L('a preview. only you can see it.'):activeGroup.includes(x[0])?L('from the shelf you were sent'):L('on your shelf'))
 set('#name',x[2]);set('#by',author(x));set('#why',x[4])
 hide('#good',!x[5]);set('#when',x[5])
 hide('#script',!x[7])
 if(x[7])inkOn($('#script'),decode(x[7]))
 set('#turn',L(back?'see the front':'turn it over'))
 let show=!!x[6]&&(back||done)
 hide('#letter',!show)
 set('#seal',show?L(done?'for afterward':'he’s got a hand on the envelope. it opens when you finish.'):'')
 set('#inside',done&&x[6]?x[6]:'')
 hide('#nodFace',true)
 let nods=['','he nods. not a word.','he nods. twice.','he nods. plenty of room in returns.']
 set('#nod',position?L(nods[position]):'')
 set('#finish',L(x[6]&&!done?'finished · open it':'finished'))
 ;['#start','#finish','#quit'].forEach((s,i)=>$(s).setAttribute('aria-pressed',String(position===i+1)))
 art()
}
$('#name').tabIndex=-1
$('#enter').onclick=()=>{mute(false);arrival()}
$('#quiet').onclick=()=>{mute(true);stage='still';render();focus($('#name'))}
$('#skip').onclick=finishMotion
$('#replay').onclick=arrival
function flip(){
 if(stage!=='still'||mode==='reply'||job)return
 finishMotion()
 let origin=+back
 back=!back;render()
 play(.85,u=>{
  let f=abs(origin-E(u))
  frame(animEnd,f,current[6]&&position!==2?E((f-.53)/.47):0)
 },()=>frame())
}
$('#turn').onclick=flip
C.onclick=()=>{if(!G.reading())flip()}
$('#big').onclick=()=>{
 finishMotion();hush()
 let x=current
 G.bigger([x[2],author(x),x[4],x[5]?L('when it gets good')+'\n'+x[5]:'',position===2&&x[6]?L('for afterward')+'\n'+x[6]:''].filter(Boolean).join('\n\n'))
 let d=$('#bigger');d.setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'));d.onclose=sync
}
function mark(n){
 finishMotion();clear()
 let was=back
 position=n===position?0:n
 if(onShelf()){
  read()
  let row=rows.get(current[0])
  if(row){current=row[0];row[1]=position;store()}
 }
 back=!!(current[6]&&position===2);render()
 if(back)focus($('#letter'))
 let tiny=$('#nodFace')
 tiny.hidden=!position||$('#stage').getBoundingClientRect().bottom>135
 function portrait(u){
  if(!tiny.hidden)draw(tiny.getContext('2d'),240,236,()=>{at(-62,-28);keeper(6.6,u);up()})
 }
 portrait(0)
 let delay=was!==back?.68:0,length=position===2?1.65:1.04
 play(delay+length,u=>{
  let time=(delay+length)*u,v=delay?E(time/delay):1
  let dip=sin(PI*clip((time-delay)/length)*(position===2?2:1))**2
  portrait(dip)
  frame(animEnd,Number(was)+(Number(back)-Number(was))*v,0,dip,back?E((time-delay)/.8):0)
 },()=>{frame();portrait(0)})
}
$('#letter').tabIndex=-1
;['#start','#finish','#quit'].forEach((s,i)=>$(s).onclick=()=>mark(i+1))
function library(group=[]){
 if(mode!=='library')previous=[current,mode,stage==='door']
 stop();clear();activeGroup=group;mode='library';choosing=false;selected.clear()
 hide('#counter',true);hide('#library',false);read();rack();top($('#heading'))
}
function rack(){
 let rack=$('#rack'),subset=activeGroup.length>0
 let list=subset?activeGroup.map(k=>rows.get(k)).filter(Boolean):[...rows.values()]
 rack.replaceChildren()
 set('#heading',L(subset?'a shelf for you':'my shelf'))
 set('#guide',L(!list.length?'heard something good in the kitchen? put it here.':choosing?'choose up to six. tap again to put one back.':subset?'they’re on your shelf. open whichever one you like.':'tap a spine to take it down.'))
 hide('#tools',!list.length);hide('#rack',!list.length);hide('#bundle',!choosing)
 hide('#shelf',true);hide('#kitchen',subset||choosing);hide('#print',choosing)
 set('#choose',L(choosing?'cancel':'share up to six'))
 set('#leave',L(subset?'my whole shelf':'back to the counter'))
 for(let [x,s] of list){
  let b=button(rack,'',()=>{
   if(!choosing)return display(x,'pick',false)
   if(selected.has(x[0]))selected.delete(x[0])
   else if(selected.size<6)selected.add(x[0])
   else{
    set('#review',L('six chosen. tap one to put it back.'))
    return
   }
   clear();b.setAttribute('aria-pressed',String(selected.has(x[0])));label();parts()
  })
  b.dataset.id=x[0];b.className='spine';b.style.setProperty('--cloth',hues[seed(x[2])%6])
  if(choosing)b.setAttribute('aria-pressed',String(selected.has(x[0])))
  let tag=el('span'),name=el('strong'),by=el('small')
  name.dir='auto';name.textContent=x[2]
  b.append(tag,name,by)
  function label(){
   tag.textContent=(choosing&&selected.has(x[0])?'✓ ':'')+L(verbs[x[1]])
   by.textContent=[author(x),s&&!choosing?L(states[s]):''].filter(Boolean).join(' · ')

  }
  label()
 }
 parts()
}
function parts(){
 let d=$('#parts'),list=$('#chosen');d.replaceChildren();list.replaceChildren()
 let items=[...selected].map(k=>rows.get(k)?.[0]).filter(Boolean)
 hide('#review',!choosing||!items.length)
 hide('#bundle',!choosing||!items.length)
 if(!choosing||!items.length)return
 set('#review',L('revisar ({n})',{n:items.length}))
 for(let x of items){
  let li=el('li'),title=el('bdi')
  title.textContent=x[2];li.append(title)
  if(x[6])li.append(' · '+L('sealed note'))
  list.append(li)
 }
 let groups=[[1]]
 for(let x of items){
  let a=groups[groups.length-1]
  if(fits([...a,x]))a.push(x);else groups.push([1,x])
 }
 if(groups.length>1){
  let p=el('p');p.textContent=L('estas fichas necesitan {n} enlaces. mándalos en orden.',{n:groups.length});d.append(p)
 }
 groups.forEach((v,i)=>button(d,groups.length===1?L('send shelf'):L('enviar {n}',{n:i+1}),()=>send(v)).className='hot')
 if(groups.length>1&&items.some(x=>x[7])){
  let typed=[1,...items.map(x=>[...x.slice(0,7),''])]
  if(fits(typed))button(d,L('one link with typed cards only'),()=>send(typed))
 }
}
$('#shelf').onclick=()=>{
 let k=onShelf()?current[0]:''
 library(activeGroup.includes(k)?activeGroup:[])
 let b=$('#rack [data-id="'+k+'"]')
 if(b)focus(b)
}
$('#return').onclick=()=>$('#shelf').click()
$('#leave').onclick=()=>activeGroup.length?library():display(...(previous||[sample,'sample']))
$('#choose').onclick=()=>{choosing=!choosing;selected.clear();clear();rack()}
$('#review').onclick=()=>{
 let d=$('#bundle')
 d.focus({preventScroll:true});d.scrollIntoView({block:'start'})
}
// Print from public fields only, never from the open envelope or progress controls.
function fridge(){
 let root=$('#fridge');root.replaceChildren()
 let heading=el('h1');heading.textContent=L('STAFF PICK');root.append(heading)
 let list=mode!=='library'?mode==='reply'?[]:[[current,0]]:activeGroup.length?activeGroup.map(k=>rows.get(k)).filter(Boolean):[...rows.values()]
 for(let [x] of list){
  let r=el('article'),g=el('canvas'),copy=el('div')
  g.width=264;g.height=288;r.append(g,copy);root.append(r)
  draw(g.getContext('2d'),264,288,()=>{rect('white',0,0,264,288);at(126,145,-.04,.94);object(x,false,0,false);up()})
  for(let [i,s] of [[L(verbs[x[1]]),author(x)].filter(Boolean).join(' · '),x[2],x[4],x[5]&&L('when it gets good')+' · '+iso(x[5])].entries()){
   if(!s)continue
   let p=el(i===1?'h2':'p');p.textContent=s;p.dir='auto';copy.append(p)
  }
 }
}
addEventListener('beforeprint',fridge)
addEventListener('afterprint',()=>$('#fridge').replaceChildren())
$('#print').onclick=()=>{fridge();window.print()}

// The maker and the reply slip share a counter and the phone's copy controls.
const fields=['title','from','reason','time','secret'].map(k=>$('#'+k)),pad=$('#pad')
function inkOn(canvas,paths){
 let g=canvas.getContext('2d')
 g.clearRect(0,0,960,320);g.save();g.scale(2,2);penLines(g,paths);g.restore()
}
function release(){
 if(pen)try{pad.releasePointerCapture(pen.id)}catch{}
 pen=null
}
function reset(){
 file=plan=null;F.textContent=L('as a video');draftID=null;clear()
 set('#error','')
 for(let a of D.querySelectorAll('[aria-invalid]')){
  a.removeAttribute('aria-invalid')
  if(a.getAttribute('aria-describedby')==='error')a.removeAttribute('aria-describedby')
 }
 $('#secret').setAttribute('aria-describedby','trust')
}
function point(e){
 let r=pad.getBoundingClientRect()
 if(pen.out||e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){
  pen.out=true;return
 }
 let x=round(479*clip((e.clientX-r.left)/r.width)),y=round(127*clip((e.clientY-r.top)/r.height))
 let a=pen.line,b=a[a.length-1],prev=a[a.length-2]
 if(b&&abs(x-b[0])+abs(y-b[1])<2)return
 if(prev){
  let u=x-prev[0],v=y-prev[1]
  if(abs(u*(b[1]-y)-v*(b[0]-x))<1.25*Math.hypot(u,v)&&(x-b[0])*u+(y-b[1])*v>=0)a.pop()
 }
 if(strokes.reduce((n,l)=>n+1+l.length,0)>1011){
  if(!a.length)strokes.pop()
  release();$('#hand').append($('#error'));set('#error',L('the ink is full. undo a stroke or keep the typed card.'));return
 }
 a.push([x,y]);inkOn(pad,strokes)
}
pad.onpointerdown=e=>{
 if(pen||job||!e.isPrimary||e.button)return
 try{pad.setPointerCapture(e.pointerId)}catch{return}
 reset();pen={id:e.pointerId,line:[]};strokes.push(pen.line);point(e)
}
pad.onpointermove=e=>{if(pen?.id===e.pointerId)point(e)}
pad.onpointerup=e=>{if(pen?.id===e.pointerId){point(e);release()}}
pad.onpointercancel=pad.onlostpointercapture=e=>{if(pen?.id===e.pointerId)release()}
$('#undo').onclick=()=>{release();reset();strokes.pop();inkOn(pad,strokes)}
$('#erase').onclick=()=>{release();reset();strokes=[];inkOn(pad,strokes)}
D.oninput=reset
for(let s of verbs)$('#kind').add(new Option(L(s)))
function suggestions(){
 let k=$('#kind').selectedIndex,d=$('#suggest')
 d.replaceChildren()
 let list=k===0?starts:k===3?['straight away','when the garlic goes in.']:k===4?['straight away','just around the corner.']:starts.slice(0,2)
 for(let s of list)button(d,L(s),()=>{reset();$('#time').value=L(s)})
}
$('#kind').onchange=suggestions
function openEditor(a){
 if(job||D.open)return
 finishMotion();hush();reset();action=a
 let reply=a==='reply',manual=a==='manual',edit=a==='edit'
 hide('#response',!reply);hide('#fields',reply);hide('#spoken',!manual)
 hide('#preview',manual||reply);F.hidden=manual||reply
 set('#send',L(manual?'add to shelf':'send it'))
 set('#top',L(reply?'write back':manual?'add by hand':'staff pick'))
 if(reply){
  set('#responding',current[2]);$('#words').value=''
  let d=$('#options');d.replaceChildren()
  for(let s of answers[position-1]){
   if(s==='asleep by the titles, both of us.'&&current[1]!==0)continue
   button(d,L(s),()=>{reset();$('#words').value=L(s);focus($('#words'))})
  }
 }else{
  $('#kind').selectedIndex=edit?current[1]:0
  suggestions()
  fields.forEach((e,i)=>e.value=edit?current[i+2]:'')
  strokes=edit?decode(current[7]):[];$('#hand').open=!!strokes.length;inkOn(pad,strokes)
 }
 hide('#trust',reply)
 $('#out').append($('#post'));D.showModal();D.scrollTop=0
}
G.fit(D)
if(window.ResizeObserver)new ResizeObserver(()=>{if(D.open)D.dispatchEvent(new Event('focusin'))}).observe(D)
$('#make').onclick=$('#another').onclick=()=>openEditor('make')
$('#new').onclick=()=>openEditor(mode==='preview'?'edit':'make')
$('#kitchen').onclick=()=>openEditor('manual')
$('#answer').onclick=()=>openEditor('reply')
$('#close').onclick=()=>{job?.abort();D.close()}
D.oncancel=()=>job?.abort()
D.onclose=()=>{
 if(D.open)return
 release();reset();$('#foot').append($('#post'))
 sync();art()
}
function fail(e,s){
 e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby','error')
 set('#error',s);(e.closest('label')||e).after($('#error'));focus(e)
}
function draft(){
 let manual=action==='manual',values=[]
 for(let [i,e] of fields.entries()){
  let n=[40,20,80,40,60][i],s=clean(e.value)
  if(!good(s,n,i>=3||manual&&i>0&&(i!==2||!strokes.length)))return fail(e,L('usa de 1 a {n} letras aquí.',{n}))
  values.push(s)
 }
 let x=[draftID||(draftID=id()),$('#kind').selectedIndex,...values,encode(strokes)]
 if(valid(x))return x
 if(!strokes.length){
  let longest=fields.reduce((a,b)=>new TextEncoder().encode(a.value).length>=new TextEncoder().encode(b.value).length?a:b)
  return fail(longest,L('a little shorter for the link, please.'))
 }
 $('#hand').open=true
 $('#hand').append($('#error'))
 set('#error',L('too much for one link. shorten the note or clear the ink.'))
 focus($('#error'))
}
$('form').onsubmit=e=>{
 e.preventDefault()
 if(job)return
 if(action==='reply'){
  let w=clean($('#words').value)
  if(!good(w,40))return fail($('#words'),L('usa de 1 a {n} letras aquí.',{n:40}))
  let reply=[2,current[2],w]
  if(!fits(reply))return fail($('#words'),L('a little shorter for the link, please.'))
  return send(reply)
 }
 let x=draft();if(!x)return
 if(action==='manual'){shelve([x]);D.close();library();focus($('#rack').lastElementChild)}
 else send([1,x])
}
$('#ready').onclick=()=>{if(mode==='preview'&&valid(current))send([1,current])}
$('#preview').onclick=()=>{
 let x=draft();if(!x)return
 D.close();display(x,'preview');arrival()
}
function load(){
 here=location.href;job?.abort();release()
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
 activeGroup=[];set('#bad','');read()
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let v=unpack(G.read())
  if(v[0]===2){
   set('#subject',v[1]);set('#message',v[2]);return display(sample,'reply')
  }
  let items=v.slice(1)
  shelve(items)
  if(items.length>1){library(items.map(x=>x[0]));previous=null;return}
  return display(rows.get(items[0][0])[0],'pick',true)
 }catch{set('#bad',L("part of this link is missing. here's one anyway."))}
 display(sample,'sample')
}
function navigate(){if(here!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)

// Two brass notes on the door, wool underfoot, then one cassette and its latch.
function score(ctx){
 let r=48000,b=ctx?ctx.createBuffer(1,seconds*r,r):new AudioBuffer({length:seconds*r,sampleRate:r,numberOfChannels:1})
 let a=b.getChannelData(0),seed=4
 function note(t,len,f,level,decay,noise=0,bend=0){
  let phase=0,low=0
  for(let i=0,j=round(t*r);i<len*r&&j<a.length;i++,j++){
   let u=i/(len*r),s=i/r
   seed=seed*16807%2147483647
   low+=.24*(seed/1073741824-1-low)
   phase+=tau*(f+bend*u)/r
   a[j]+=level*min(1,s*520,(1-u)*12)*Math.exp(-decay*u)*((1-noise)*sin(phase)+noise*low)
  }
 }
 note(0,16,61,.017,0,.79)
 for(let t of [.04,.36]){
  for(let [f,v] of [[974,.11],[1482,.072],[2583,.035],[3112,.018]])note(t,2.1,f+(t>.2?-45:0),v,5.6)
  note(t,.06,343,.17,4,.65)
 }
 for(let i=0;i<3;i++){
  let t=1+i*.55
  note(t,.36,91,.13,4,.65,-30);note(t+.03,.32,0,.12,2,1)
 }
 note(2.48,.24,112,.16,3,.61,-80);note(2.66,.39,240,.025,1,.1,-75)
 for(let t of [2.53,2.71,3.08,3.14])note(t,.11,223,.21,5,.56,-56)
 for(let i=0;i<17;i++)note(3.24+i*.12,.21,105,.09*sin(PI*i/17),1,.87,38)
 note(5.51,.22,104,.24,5,.44,-23);note(5.88,.12,670,.072,5,.33,-180)
 note(11.53,.88,0,.16,1,1);note(12.76,.15,100,.1,4,.45);note(14.01,.24,152,.17,4,.55,-75)
 return b
}
function hush(){G.close(ac);ac=null;G.loud(false)}
function mute(v,retry=false){
 muted=v
 if(v)hush()
 S.setAttribute('aria-pressed',String(!v));S.textContent=L(retry?'retry sound':v?'sound off':'sound on')
}
function sound(offset){
 if(muted||away||job)return
 hush()
 try{
  G.loud(true)
  let a=ac=new(window.AudioContext||window.webkitAudioContext)(),s=a.createBufferSource()
  let fail=()=>{if(ac===a)mute(true,true)}
  a.resume().catch(fail)
  s.buffer=score(a);s.connect(a.destination);s.onended=()=>{if(ac===a)hush()}
  s.start(0,offset,stage==='walk'&&!calm.matches?max(.1,animEnd-offset):1.85)
  let started=a.currentTime
  setTimeout(()=>{if(ac===a&&(a.state!=='running'||a.currentTime<=started))fail()},880)
 }catch{mute(true,true)}
}
S.onclick=()=>{mute(!muted);if(!muted)sound(stage==='walk'&&anim?max(0,clock()-anim.start):0)}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 info.textContent=L('nothing saved? open the page in your browser.')
}
// A real-time recording keeps the bell on phones without an AAC encoder.
function record(p,a,track,signal,progress,mime){
 return new Promise((resolve,reject)=>{
  let canvas=el('canvas');canvas.width=864;canvas.height=1080
  let g=canvas.getContext('2d'),bus=a.createMediaStreamDestination(),src=a.createBufferSource()
  src.buffer=track;src.connect(bus);movie(g,0,p)
  let stream=canvas.captureStream(30),r,chunks=[],frame,done=false,full=false
  let watchdog=setTimeout(()=>stop(false),(seconds+9)*1000)
  function cancel(){stop(false)}
  function stop(ok){
   if(done)return
   done=true;clearTimeout(watchdog);cancelAnimationFrame(frame)
   signal.removeEventListener('abort',cancel)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(t=>t.stop());canvas.width=canvas.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:mime.split(';')[0]}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4200000})
   signal.addEventListener('abort',cancel,{once:true})
   if(signal.aborted)return cancel()
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onstop=()=>stop(full);r.onerror=()=>stop(false);r.start()
   let zero=a.currentTime+.08,limit=clock()+seconds+4
   src.start(zero)
   function step(){
    if(done)return
    try{
     if(clock()>limit||a.state!=='running')return stop(false)
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     movie(g,t,p);progress(t/seconds);frame=requestAnimationFrame(step)
    }catch{stop(false)}
   }
   step()
  }catch{stop(false)}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||action==='reply'||action==='manual')return
 if(file)return share(file)
 release();let x=draft();if(!x)return
 clear();stop()
 let signal=(job=new AbortController()).signal,rec,
 buttons=[...D.querySelectorAll('button,input,textarea,select')].filter(b=>b!==F&&b.id!=='close'&&!b.disabled),
 progress=p=>{if(!signal.aborted)F.textContent=L('parar · {n}%',{n:round(100*p)})}
 buttons.forEach(b=>b.disabled=true);progress(0)
 try{
  let spec={width:864,height:1080,fps:30,bitrate:4200000},m,audio,fast
  if(plan)({m,audio}=plan)
  else{
   try{rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{});signal.addEventListener('abort',()=>G.close(rec),{once:true})}catch{}
   m=await import('/weightless/movie.js').catch(()=>null)
   if(signal.aborted)return
   let track
   try{track=louder(score(rec),2.4);fast=await m.canFilm({...spec,sound:track});if(fast.ok)audio=track}catch{}
   await document.fonts?.ready
   if(signal.aborted)return
   if(!audio&&track&&rec?.state==='running'){
    let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus'].find(t=>window.MediaRecorder?.isTypeSupported?.(t))
    if(mime)try{
     let blob=await record(x,rec,track,signal,progress,mime)
     if(!signal.aborted)file=new File([blob],mime.startsWith('video/mp4')?'staffpick.mp4':'staffpick.webm',{type:blob.type})
     return
    }catch{if(signal.aborted)return}
   }
   G.close(rec)
   if(!audio)fast=await m.canFilm({...spec,sound:false})
   if(!fast.ok)throw 0
   if(signal.aborted)return
   if(fast.how!=='fast'){plan={m,audio};return}
  }
  let out=await m.film({...spec,seconds,signal,sound:audio||null,onProgress:progress,draw:(g,t)=>movie(g,t,x)})
  if(!signal.aborted){
   file=new File([out.blob],'staffpick.mp4',{type:'video/mp4'})
   if(!audio)info.textContent=L('video without sound')
  }
 }catch{if(!signal.aborted)info.textContent=L('no video this time. try the link.')}
 finally{
  G.close(rec);job=null;buttons.forEach(b=>b.disabled=false)
  F.textContent=L(file?'send or save':plan?'tap to record':'as a video')
  art()
 }
}
G.nap(()=>{
 away=true;cancelAnimationFrame(raf);release();job?.abort()
 if(ac)mute(true,true)
},gap=>{
 away=false;if(anim)anim.start+=gap
 navigate();sync();art()
})
calm.onchange=()=>{if(calm.matches)finishMotion();hide('#replay',calm.matches)}
load()
Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).then(art,art)
const louder=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
window.STAFFPICK={seconds,draw:(ctx,t)=>movie(ctx,min(seconds,max(0,t)),sample)}
})()
