/* February 2. A groundhog in a striped tie comes up out of his front door, and whether he sees his shadow is up to whoever’s got the sun. The forecast is about one person and somebody who loves them wrote it, and if they don’t care for it there’s a second opinion. On the Spanish side, and for anybody who asks, he’s come up about the tamales, because whoever got the little figure in the king cake owes everybody. No real town, no real groundhog. What’s written is in the link and nowhere else: pointcast.xyz/groundhog/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 set=(q,t)=>$(q).textContent=t,show=(q,b)=>$(q).hidden=!b,
 C=$('#field'),D=$('#maker'),F=$('#film'),S=$('#sound'),R=$('#sun'),I=$('#status'),B=$('#link'),
 es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'),
 root=es?'/es':'',calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {min,max,round,floor,sin,cos,abs,exp,PI}=Math,T=PI*2,clamp=x=>min(1,max(0,x)),
 E=x=>clamp(x)**2*(3-2*clamp(x)),clock=()=>performance.now()/1000,
 seconds=16,dict=new Map([["pointcast", "pointcast"],
 ["sound on", "sonido"],
 ["sound off", "sin audio"],
 ["retry sound", "reintentar"],
 ["write one", "escribir"],
 ["a little front door in the frost. two moles have brought a scroll.", "una puertita entre la escarcha. dos topos traen un pergamino."],
 ["he came up. he saw you.", "salió. te vio."],
 ["slide the sun along the fence", "desliza el sol junto a la cerca"],
 ["sun", "sol"],
 ["cloud", "nube"],
 ["read aloud", "escuchar"],
 ["stop reading", "parar"],
 ["large print", "ampliar"],
 ["knock", "toca"],
 ["open the door", "que salga"],
 ["skip ahead", "saltar"],
 ["unroll the scroll", "leer el mensaje"],
 ["send a reply", "responder"],
 ["second opinion", "otra opinión"],
 ["third opinion", "una tercera"],
 ["back to him", "que vuelva"],
 ["edit mine", "editar"],
 ["again", "otra"],
 ["copy link", "copiar"],
 ["ask about tamales", "¿y los tamales?"],
 ["a forecast instead", "ver pronóstico"],
 ["a forecast for one", "un pronóstico para ti"],
 ["go back", "volver"],
 ["forecast", "pronóstico"],
 ["tamales", "tamales"],
 ["just a note", "una nota"],
 ["for · optional · 18 letters", "para · opcional · 18 letras"],
 ["your forecast · 60 letters", "tu pronóstico · 60 letras"],
 ["your note · 60 letters", "tu nota · 60 letras"],
 ["give me an idea", "dame una idea"],
 ["how many? · 1 to 99", "¿cuántos? · del 1 al 99"],
 ["what kind? · 26 letters", "¿de qué? · 26 letras"],
 ["salsa verde", "salsa verde"],
 ["what time?", "¿a qué hora?"],
 ["anyone with the link can read it.", "quien tenga el enlace puede leerlo."],
 ["try it", "probar"],
 ["send it", "enviar"],
 ["as a video", "en video"],
 ["six more weeks of soup.", "seis semanas más de sopa."],
 ["six more weeks of being right about the thermostat.", "seis semanas más de tener razón sobre el termostato."],
 ["six weeks of “let’s get together.” in week seven, we do.", "seis semanas de «hay que vernos». a la séptima, nos vemos."],
 ["an early spring, in your case.", "en tu caso, la primavera se adelanta."],
 ["six more weeks of checking the oven through the glass.", "seis semanas más de espiar el horno por el vidrio."],
 ["a brief shower of crumbs on your side of the table.", "lluvia ligera de migas de tu lado de la mesa."],
 ["by noon, the good chair will be in the sun.", "al mediodía, el sol llega a tu sillón favorito."],
 ["a little more daylight for the walk home.", "un poquito más de luz para el camino a casa."],
 ["i’ll take it.", "me sirve."],
 ["i’d like it in writing.", "por escrito, por favor."],
 ["tell him to go back to bed.", "que se vuelva a dormir."],
 ["i thought you’d forgotten all about it.", "yo pensé que no te acordabas."],
 ["one tamal · {kind}", "un tamal · {kind}"],
 ["{n} tamales · {kind}", "{n} tamales · {kind}"],
 ["at {time}.", "a las {time}."],
 ["the pot is on.", "ya puse la olla."],
 ["back feb 2", "vuelvo el 2 feb"],
 ["6", "6"],
 ["2", "2"],
 ["feb", "feb"],
 ["weeks", "semanas"],
 ["for {name}", "para {name}"],
 ["for you alone", "solo para ti"],
 ["who got the little figure?", "¿a quién le tocó el muñeco?"],
 ["oh. it’s you. now what was i going to say?", "ah. eres tú. ¿qué iba a decir?"],
 ["let the minutes show", "que conste en actas"],
 ["a note for you", "una nota para ti"],
 ["he saw", "¿y los"],
 ["you.", "tamales?"],
 ["february 2 · before sunrise", "2 de febrero · antes del amanecer"],
 ["the sky. his feet. the shadow.", "el cielo. las patas. la sombra."],
 ["the whole street wants to know", "pregunta toda la calle"],
 ["signed, both moles.", "firman los dos topos."],
 ["no sound yet. try again or read along.", "no se oye. vuelve a intentar o sigue leyendo."],
 ["no voice here. you can read along.", "no hay voz aquí. puedes leer el mensaje."],
 ["by order of the entire street.", "por orden de toda la calle."],
 ["in many Mexican families, whoever finds the little figure in the Three Kings bread on January 6 brings tamales for Candlemas on February 2.", "en muchas familias de México, si te tocó el muñeco en la rosca de Reyes el 6 de enero, tú pones los tamales el 2 de febrero, día de la Candelaria."],
 ["he brought a plate. just in case.", "la marmota trajo un plato. por si acaso."],
 ["a shadow. it’s the pot’s.", "hay sombra. es de la olla."],
 ["no shadow. the pot’s still there.", "sin sombra. la olla sigue ahí."],
 ["i brought the atole.", "yo traje el atole."],
 ["there’s room here for both of us.", "aquí hay sitio para ti y para mí."],
 ["part of this link is missing. here's one anyway.", "falta parte del enlace. aquí tienes un ejemplo."],
 ["i had the oddest feeling i’d done this before.", "qué curioso. juraría que esto ya lo hice."],
 ["no shadow. early spring. there goes the thermos.", "sin sombra. se adelanta la primavera. se les cayó el termo."],
 ["a shadow. six more weeks. he sighs.", "hay sombra. seis semanas más. suspira."],
 ["spring.", "primavera."],
 ["both moles have signed.", "ya firmaron los dos topos."],
 ["the door shuts. a little light comes on under the lawn.", "se cierra la puerta. se enciende una lucecita bajo el césped."],
 ["my family did this first. we still have the original cloud.", "mi familia lo hacía antes. aún guardamos la nube original."],
 ["behind the cloud", "detrás de la nube"],
 ["sun at {n}%", "sol al {n}%"],
 ["a groundhog grins at you.", "una marmota te sonríe de oreja a oreja."],
 ["a badger in a tie.", "un tejón de corbata."],
 ["a hen has the floor.", "tiene la palabra una gallina."],
 ["off duty", "fuera de horario"],
 ["send one back", "contestar"],
 ["a reply from the lawn", "respuesta desde el jardín"],
 ["the badger", "el tejón"],
 ["the hen", "la gallina"],
 ["he’s left a note. “back feb 2.” you can knock.", "dejó una nota. «vuelvo el 2 de febrero». puedes tocar."],
 ["the whole street is waiting for one shadow.", "toda la calle espera una sola sombra."],
 ["“do you know what time it is?” · {time}", "«¿sabes qué hora es?» · {time}"],
 ["ask her anything.", "pregúntale lo que sea."],
 ["a letter on the snow beside a lighted door.", "una carta en la nieve junto a una puerta iluminada."],
 ["a steaming pot of tamales.", "una olla de tamales humeantes."],
 ["two moles hold the reply.", "dos topos sostienen la respuesta."],
 ["a groundhog comes up and spots you.", "sale una marmota y te ve."],
 ["someone stamps their feet.", "alguien zapatea de frío."],
 ["ahem.", "ejem."],
 ["the sky.", "el cielo."],
 ["his feet.", "sus patas."],
 ["oh!", "¡ah!"],
 ["in large letters", "en letra grande"],
 ["close", "salir"],
 ["tap a reply to share its link.", "toca una respuesta para compartir el enlace."],
 ["give a time", "di la hora"],
 ["send the pot", "va la olla"],
 ["write a note", "escribe algo"],
 ["my own forecast", "mi pronóstico"],
 ["{n} of 60", "{n} de 60"],
 ["just your words on paper. no jokes.", "solo tus palabras en el papel. sin bromas."],
 ["keep it to little things you’d both smile about.", "algo pequeño que les dé risa a los dos."],
 ["clear the line first to see an idea.", "borra la frase para ver una idea."],
 ["up to 18 letters for the name.", "hasta 18 letras para el nombre."],
 ["a number from 1 to 99, please.", "un número del 1 al 99, por favor."],
 ["tell him which kind in up to 26 letters.", "dile de qué, en 26 letras o menos."],
 ["choose a time.", "elige una hora."],
 ["a line of up to 60 letters, please.", "una frase de hasta 60 letras, por favor."],
 ["a little shorter for the link, please.", "un poco más corto para que quepa en el enlace."],
 ["nothing saved? open the page in your browser.", "¿no se guardó? abre la página en el navegador."],
 ["cancel · {n}%", "parar · {n}%"],
 ["send or save", "envía/guarda"],
 ["tap to record", "grabar"],
 ["groundhog.mp4", "marmota.mp4"],
 ["groundhog.webm", "marmota.webm"],
 ["video without sound", "video sin sonido"],
 ["no video this time. try the link.", "no salió el video. prueba con el enlace."],
 ["the link. use copy, or press and hold", "el enlace. toca copiar o mantén el dedo encima"],
 ["use copy or press and hold", "toca copiar o mantén el dedo encima"],
 ["show the link", "ver enlace"],
 ["copy the link", "copiar enlace"],
 ["link copied ", "enlace copiado "],
 ["Candlemas · february 2", "Candelaria · 2 de febrero"]]),
 L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.normalize().trim().replace(/\s+/gu,' ')
function translate(n){
 for(let t of n.childNodes)if(t.nodeType===3&&dict.has(t.data)&&t.data!==L(t.data))t.data=L(t.data)
}
if(es){
 document.documentElement.lang='es'
 $('#home').href='/es/hi/'
 document.querySelectorAll('button,p,span,label,h1,h2,a').forEach(translate)
 for(let n of document.querySelectorAll('[aria-label]'))n.setAttribute('aria-label',L(n.getAttribute('aria-label')))
 $('#kind').placeholder=L('salsa verde')
 new MutationObserver(()=>{
  translate(I);I.querySelectorAll('button').forEach(translate)
  if(!B.hidden)B.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(I,{childList:true,subtree:true})
}
// The five entries are version, kind, addressee, text or choice, and quantity.
// 0 forecast, 1 tamales, 2 quiet letter, 3 audience reply, 4 time, 5 pot.
const ideas=['six more weeks of soup.','six more weeks of being right about the thermostat.',
 'six weeks of “let’s get together.” in week seven, we do.','an early spring, in your case.',
 'six more weeks of checking the oven through the glass.',
 'a brief shower of crumbs on your side of the table.',
 'by noon, the good chair will be in the sun.',
 'a little more daylight for the walk home.'],
 answers=['i’ll take it.','i’d like it in writing.','tell him to go back to bed.','i thought you’d forgotten all about it.'],
 samples=[[1,0,'',0,0],[1,1,'','salsa verde',6]],sample=samples[+es],
 idx=(n,a)=>Number.isInteger(n)&&n>=0&&n<a.length,
 word=(s,n)=>typeof s==='string'&&s.length<=768&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ud800-\udfff]/u.test(s)
function valid(p){
 if(!Array.isArray(p)||p.length!==5||p[0]!==1)return false
 let [,k,n,v,a]=p
 if(!Number.isInteger(k)||k<0||k>5||n!==''&&!word(n,18)||k>=3&&n!=='')return false
 if(k===1)return word(v,26)&&Number.isInteger(a)&&a>=1&&a<=99
 if(a!==0)return false
 if(k===0)return idx(v,ideas)||word(v,60)
 if(k===2)return word(v,60)
 if(k===3)return idx(v,answers)
 if(k===4)return typeof v==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(v)
 return k===5&&v===''
}
function note(p){
 let [,k,,v,a]=p
 if(k===1)return L(a===1?'one tamal · {kind}':'{n} tamales · {kind}',{n:a,kind:iso(v)})
 if(k===3)return L(answers[v])
 if(k===4)return L('at {time}.',{time:v})
 if(k===5)return L('the pot is on.')
 return typeof v==='number'?L(ideas[v]):v
}
// A sender can choose plain paper for any reason. These extra checks only
// turn off the performance. No labels, guesses or changes to anyone’s words.
function quiet(p){
 if(p[1]===2)return true
 let name=/^(?:amor|bill|sadie|sadia|sadira|sadik|d(?:o|ó)lores|sol)$/iu.test(p[2])?'':p[2]
 let s=[name,typeof p[3]==='string'?p[3]:''].join(' ').normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}]/gu,'')
 if(/[💔⚰🪦🏥🚑🆘😭]/u.test(s))return true
 let a=s.replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim(),b=a.replace(/ /g,'')
 return [
  /\b(dead|died|dying|death|die|disease|miss you|funeral|passed away|gone|grie\w*|mour\w*|loss|lost|euthan\w*|cancer\w*|chemo\w*|hospi\w*|hosp|hospt\w*|sick\w*|ill|illness\w*|pain|painful\w*|pains|surg\w*|doctor\w*|injur\w*|pregnan\w*|miscar\w*|health|diagnos\w*|vet|icu|depress\w*|abuse\w*|scared|alone|lonely|sad\w*|worr\w*|anxi\w*|hurt\w*|kill\w*|suic\w*|harm\w*|panic\w*|unsafe|terrified|cry\w*)\b/,
  /\b(bad weeks?|terrible|awful|hell|rough|worst|horrible|hard times?|struggl\w*|suffer\w*|divorc\w*|break ?up|left me|broke\w*|dumped|debt\w*|rent|evict\w*|laid off|fired|job\w*|sacked|money|bills?|war|homeless|prison|jail|accident\w*|goodbye|no hope|give up|cant|cannot|dont want|wish i (?:wasnt|were dead)|dont wanna|dont feel safe|miss my|injured|rehab|radiation|treatment|fighting|sleeping rough|lost my|unemploy\w*|rock bottom|roughest|last days|hospital|hopsital|hospitl|hspital|hospice|cheemo|deth|no longer|didnt wake|put down|not coming home|passed|six (?:bad|hard|long|rough|painful) weeks|done with|enough|not ok\w*|no more|anymore|end it|help)\b/,
  /\b(muri\w*|muer\w*|falle\w*|morir\w*|duelo|luto|funeral|adios|perdi\w*|perder|se (?:nos |me )?fue|extrano|enferm\w*|quimio\w*|salud|diagnos\w*|ospital\w*|medic\w*|dolor\w*|duele\w*|terapia|operacion\w*|cirugia|urgenc\w*|veterin\w*|aborto|miedo|trist\w*|ansie\w*|angust\w*|malo\w*|malas?|fatal|pesim\w*|dificil\w*|duras?|sufr\w*|violenc\w*|maltrat\w*|abus\w*|llor\w*|ayuda|hambre|soledad|deud\w*|renta|dinero|alquiler|despid\w*|desped\w*|sin (?:trabajo|chamba|casa|ganas)|me dejo|divorci\w*|ruptura|separacion|ya no|me rindo|no aguanto|no doy mas|matar\w*|suic\w*)\b/,
  /\b(heartbreak\w*|heart attack|stroke|dialysis|hospital|meds|no work|put to sleep|rainbow bridge|put (?:her|him|them) down|not coming back|split up|she left|he left|separat\w*|homeless|prison|evict\w*|bereav\w*|burnout|struggling|out of work|bullied|caring for|bad news|no longer here|laid ?off|no point|so tired|end my life|give up|hardest|hellish|misery|bad days?|hell|hurting|fear|miserable|awful|dread\w*)\b/,
  /\b(hospit\w*|ingresad\w*|internad\w*|uci|pnemon\w*|duel\w*|accident\w*|sin dinero|fallec\w*|se murio|partio|nos dejo|me cort\w*|no sigue|nos separamos|nos echaron|me corrieron|sin (?:empleo|techo|comer)|pesadilla|infierno|terribles?|mal|estoy hart\w*|no vale la pena|no mas|semanas pesadas|desesper\w*|angust\w*)\b/,
  /\b(luck\w*|unlucky|fortune|dating|romance|marriage|boyfriend|girlfriend|love life|ugly|fat|skinny|weight|diet|body|older|old age|age|years old|birthday|bald|looks|uglier|height|single|married|widow\w*|crush|dating|old man|old lady|waist|overweight|wrinkle\w*|calv\w*|cumpleanos|barriga|arruga\w*|fea|feo|kilos?|casad[oa]|suerte|fortuna|novi[oa]\w*|pareja|amor\w*|solter\w*|cuerpo|gord\w*|flac\w*|peso|dieta|edad|viejo|vieja|anos)\b/
  ,/\b((?:hard|bad|long|brutal) winter|invierno (?:muy )?(?:duro|largo|pesado)|get rich|pay raise|pay rise|lottery|loteria|sueldo|salario|te haras ric[oa]|new love|fall in love|enamor\w*|you look|tu aspecto|recover\w*|recuperar\w*)\b/
 ].some(r=>r.test(a))||/nopued|noquier|nokier|nomass|wanttodie|wanttoend|killmyself|dontwannalive|matarme/.test(b)
}
function canvas(w,h){let a=el('canvas');a.width=w;a.height=h;return a}
function dice(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
const ink='#271e39',sky='#405284',blue='#2b4676',ice='#bdddf5',snow='#fff9e7',paper='#ffeabe',
 honey='#ffb638',gold='#ffda73',red='#c42d34',coral='#ff5841',wine='#751f37',pine='#11495a',jade='#1a9290',mint='#81e1ca'
let c
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function up(){c.restore()}
function layer(g,w,h,fn){
 let prev=c;c=g;let W=c.canvas.width,H=c.canvas.height,z=min(W/w,H/h)
 c.save();c.setTransform(1,0,0,1,0,0);c.lineCap=c.lineJoin='round'
 box(ink,0,0,W,H);at((W-w*z)/2,(H-h*z)/2,z);crop(0,0,w,h)
 try{fn()}finally{up();up();c=prev}
}
function crop(x,y,w,h){c.beginPath();c.rect(x,y,w,h);c.clip()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)
}
function o(f,x,y,a,b=a,r=0,n=0){
 c.beginPath();c.ellipse(x,y,a,b,r,0,T)
 if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke()}else{c.fillStyle=f;c.fill()}
}
const pens=new Map()
function path(f,d,n=0){
 let q=pens.get(d)
 if(!q){q=new Path2D('M'+d);if(pens.size<420)pens.set(d,q)}
 if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}
}
function line(f,x,y,X,Y,n=1){
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=n;c.stroke()
}
function grad(x,y,X,Y,...a){
 let g=c.createLinearGradient(x,y,X,Y)
 a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g
}
function glow(x,y,r,f){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');o(g,x,y,r)
}
function star(x,y,z,f=snow){
 at(x,y,z);path(f,'0 -6Q0 -1 4 0Q0 0 0 6Q0 0 -4 0Q0 -1 0 -6');up()
}
function font(n,style){c.font=style?style+' '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'}
function text(s,x,y,n,w,f=ink,style='',dir=G.way(s)){
 font(n,style);c.direction=dir;c.textBaseline='middle';c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y,w)
}
const layout=new Map()
function block(s,x,y,w,h,n,rows=3,f=ink,style='italic bold'){
 let key=[s,w,h,n,rows,style].join('\n'),result=layout.get(key)
 if(!result){
  let best=0,lines=[s],len=G.letters(s).length
  font(40,style)
  for(let i=1;i<=rows;i++){
   let a=i===1?[s]:G.fold(s,Math.ceil(len/i),i)
   let v=min(n,h/(1.16*a.length),...a.map(t=>40*w/max(1,c.measureText(t).width)))
   if(v>best){best=v;lines=a}
  }
  result={lines,best}
  if(layout.size>48)layout.clear()
  layout.set(key,result)
 }
 let {lines,best}=result
 lines.forEach((q,i)=>text(q,x,y+(i-(lines.length-1)/2)*best*1.16,best,w,f,style,G.way(s)))
}
// Cut paper at the back of the stage. Only the sun and the bird move up here.
let landscape,ground,grain,mask
function tree(x,y,z,dir=1){
 at(x,y,z*dir,0,z)
 let r=dice(68)
 function branch(x,y,a,len,d){
  let X=x+sin(a)*len,Y=y-cos(a)*len
  line(d>2?'#302749':'#524265',x,y,X,Y,d*d*.47)
  if(d>=2)line('#d5cff1',x-1.2,y-2,X-1.3,Y-2,d*.6)
  if(d>0){
   branch(X,Y,a-.23-r()*.32,len*(.63+r()*.22),d-1)
   branch(X,Y,a+.3+r()*.4,len*(.57+r()*.18),d-1)
  }else if(r()>.5)o('#d1ccee',X,Y,2.2)
 }
 branch(0,0,-.12,56,6)
 for(let j of [0,1,2]){
  at(7+j*8,-88-j*13,.8);o(red,0,0,5);o(coral,3,-5,4);o(gold,-1,-5,1.8);up()
 }
 up()
}
function cottage(x,y,z,k){
 at(x,y,z)
 let wall=['#7c4258','#3f5881','#bf6650','#685780'][k%4]
 box('#443856',15,-68,8,28)
 box(ice,13,-70,13,4)
 for(let j=0;j<5;j++)o('#ffe3c566',20+6*j,-73-5*j,4+j*1.2,3+j*.8)
 box(wall,-28,-41,56,46)
 path(wall,'-28 -39L-9 -65L28 -39Z')
 path('#373053','-34 -37L-9 -71H9L35 -37H17L-9 -62L-26 -37Z')
 path('#fff1de','-37 -39L-10 -74H10L37 -39H17L-9 -65L-29 -39Z')
 for(let i of [-14,11]){
  box(ink,i-7,-29,14,19);box(honey,i-5,-27,10,14)
  box(snow,i-5,-27,4,13);line(ink,i-6,-21,i+6,-21,1.5)
  glow(i,-20,19,'#ffa04e66')
 }
 o(gold,-9,-48,3);up()
}
function winter(){
 if(landscape)return
 let prev=c,r=dice(218)
 landscape=canvas(1200,1200);ground=canvas(1200,1200)
 c=landscape.getContext('2d');c.scale(2,2)
 c.lineJoin=c.lineCap='round'
 box(grad(0,0,0,245,'#212458','#595088','#cb7890','#ffab87','#ffdb9b'),0,0,600,600)
 for(let j=0;j<93;j++){
  let x=r()*600,y=r()*116
  if(j%8) o('#fff4e2b0',x,y,r()*1.5)
  else star(x,y,.55+r()*.6)
 }
 for(let j=0;j<68;j++)box('#ffdebf33',r()*690-90,108+87*r(),12+110*r(),r()*3,2)
 path('#a26a86','0 162Q100 165 184 200Q227 171 285 195Q354 213 445 166L600 143V300H0Z')
 path('#776492','0 183Q120 164 273 225Q438 161 600 190V300H0Z')
 for(let i=0;i<74;i++){
  let x=r()*600,y=218+15*sin(x*.024),z=.2+r()*.6
  at(x,y,z);path('#534f7d','-13 9L-4 -10H-10L-3 -24H-6L0 -44L7 -22H4L12 -8H6L16 9Z');up()
 }
 path('#f9cad0','0 213Q127 181 307 225T600 194V270H0Z')
 path('#8c89bc','0 224Q112 193 337 236T600 209V300H0Z')
 for(let [i,x] of [42,101,152,204,384,426,475,548].entries())cottage(x,218+14*sin(i*.56),.46+r()*.38,i)
 path('#fff0da','0 244Q112 188 338 234Q479 262 600 205V300H0Z')
 tree(44,251,1.15);tree(583,244,1.28,-1)
 box(grad(0,231,0,600,'#eed9da','#acc9ec','#7096ce'),0,233,600,367)
 c=ground.getContext('2d');c.scale(2,2);c.lineJoin=c.lineCap='round'
 for(let y of [236,256]){
  box('#4e4065',0,y,600,8);box('#9088ac',0,y,600,2);box(snow,0,y-3,600,4)
 }
 for(let i=0;i<26;i++){
  let x=i*25-9
  at(x,271,1,.025*cos(i*.79))
  path('#44395c','-7 0V-49L0 -55L8 -49V0Z')
  box('#725679',-3,-49,11,49)
  path('#fff0dc','-10 -47L-8 -54L-1 -58Q8 -58 10 -47L6 -44L4 -48L0 -46Z')
  box('#b78185',4,-47,2,38);o(ink,0,-30,1.7);up()
 }
 path(grad(0,262,0,610,'#ffeddb','#bfdafa','#dceaf8','#b7daef','#95bfed'),'0 249Q77 279 144 263T315 267Q482 238 600 261V600H0Z')
 for(let i=0;i<720;i++){
  let x=r()*600,y=274+r()*330
  if(i%12===1)star(x,y,r()*.7+.4)
  else box(i%3?'#fffefa8a':'#5270b448',x,y,1+r()**4*20,.6+1.6*r(),1)
 }
 for(let j=0;j<15;j++){
  let x=r()*600,y=268+245*r()
  for(let i=0;i<5;i++)line('#6594bd',x,y,x+18*r()-9,y-11*r(),1.5)
 }
 grain=canvas(196,196)
 let g=grain.getContext('2d'),a=g.createImageData(196,196)
 for(let i=0;i<a.data.length;i+=4){
  a.data.fill(r()>.5?255:12,i,i+3);a.data[i+3]=floor(r()*26)
 }
 g.putImageData(a,0,0)
 mask=canvas(900,900);c=prev
}
function fleck(w=600,h=600){
 at(0,0,.65);box(c.createPattern(grain,'repeat'),0,0,w/.65,h/.65);up()
}
function robin(t){
 at(185,222,.92)
 o(ink,-3,-12,12,10);o(red,1,-11,9,9)
 path(wine,'-6 -15L-33 -7L-14 -8L-6 -1Z')
 line(ink,3,-8,2,0,2);line(ink,-4,-8,-6,0,2)
 at(3,-20,1,-.2+.28*sin(t*2))
 o(ink,0,0,9);o('#ea513d',4,3,6);o(ink,3,-1,3.4);o(snow,4,-2,1)
 path(honey,'8 -1L17 2L8 4Z');up();up()
}
const sunX=p=>59+482*p,cover=p=>E((55-abs(sunX(p)-434))/27),cloudy=p=>cover(p)>.96
function dawn(p){
 let x=sunX(p),h=109+156*(p-.5)**2,f=1-cover(p)
 c.drawImage(landscape,0,0,600,600)
 at();crop(0,0,600,235)
 c.globalAlpha=f
 glow(x,h,177,'#ff9b36c9')
 for(let j=0;j<18;j++){
  at(x,h,1,T*j/18);line('#ffde9099',0,-52,0,j%2?-63:-58,2.3);up()
 }
 o('#ffdc8f55',x,h,48);o(snow,x,h,41)
 o(grad(0,h-40,0,h+40,'#ffce55','#ff712c','#ed3431'),x,h,39)
 path('#ffed998c',(x-27)+' '+(h-19)+'q7 -11 22 -13',3)
 up()
 at(434,113)
 let d='-77 35Q-102 22 -86 3Q-78 -8 -61 -6Q-64 -34 -36 -39Q-17 -65 10 -49Q41 -48 44 -21Q69 -22 69 -1Q102 3 87 29Q80 39 64 39H-67Z'
 path('#424476',d,4);path(grad(0,-49,0,42,'#fffced','#f0ddec','#9d9dd4','#676aa7'),d)
 path('#ffebce','-84 4Q-74 -8 -57 0Q-62 -29 -35 -31Q-10 -63 20 -40Q-9 -52 -29 -25Q-53 -25 -52 9Q-70 -2 -84 4')
 path('#d5c3dc','-36 20Q-18 -10 5 9Q30 -5 45 16Q36 -2 16 -2Q-17 -27 -36 20')
 line('#ffdaae',-62,35,52,35,3);up()
 c.drawImage(ground,0,0,600,600)
 at();c.globalAlpha=f*.38;crop(0,270,600,330);glow(x,276,259,'#fff9b0ed');up()
}
function vapor(x,y,t,z=1){
 let u=(t*.72)%1
 at(x-u*32*z,y-u*27*z,z*(.4+u))
 c.globalAlpha*=.58*sin(PI*u)
 for(let i=0;i<4;i++)o('#fffaff',-i*7,sin(i*4)*3,6+i*1.4,6+i)
 up()
}
function jar(x,y,z,r){
 at(x,y,z,r)
 box(ink,-12,-49,24,49,6);box(red,-10,-45,20,42,5)
 box(coral,-8,-44,6,36,2);box(paper,-10,-34,20,17)
 box(ink,-10,-58,20,12,3);box(ice,-8,-56,16,9,2)
 box(snow,-7,-55,4,8);star(0,-26,1.04,red)
 line(ink,-10,-7,10,-7,2);up()
}
const people=[
 [27,337,1.07,pine,honey,'#ac5943'],[92,319,1.02,wine,mint,'#ffd498'],[148,349,.84,red,honey,'#dc8255'],
 [447,327,1.04,jade,coral,'#ffd5a1'],[512,348,.88,blue,gold,'#985448'],[573,326,1.14,wine,ice,'#e6a474']
]
function neighbor(i,t,joy,stamp){
 let [,,,jacket,scarf,skin]=people[i],side=i<3?1:-1
 at(0,0,side,0,1)
 for(let j of [-1,1]){
  let y=j===1?-6*stamp:0
  box(ink,j*10-6,y-31,12,27,2)
  box(ink,j*10-8,y-11,22,11,5);line('#64516e',j*10-4,y-8,j*10+4,y-8,2)
 }
 at(0,-stamp*2)
 let d='-26 -21Q-24 -83 -8 -82H7Q24 -84 27 -21Q0 -12 -26 -21Z'
 path(ink,d,4);path(jacket,d)
 path('#ffffff22','-24 -26Q-20 -74 -9 -76L-9 -25Z')
 for(let j=0;j<3;j++)o(paper,9,-33-j*12,2.3)
 o(ink,0,-95,27,29);o(skin,6,-91,22,23)
 o(skin,25,-88,7,5);o('#f05849',9,-84,6,4)
 if(joy>.5)path(ink,'11 -92q3 -6 7 0',2)
 else o(ink,15,-93,2.8,4)
 path(ink,'17 -81q3 3 6 -1',2)
 if(i%3===1){o(ink,15,-93,8,8,0,1.8);line(ink,7,-94,-9,-95,2)}
 if(i%3===2){
  path(ink,'-24 -89Q-30 -136 20 -113L29 -104Q8 -101 -1 -89L-24 -83Z')
  path(scarf,'-28 -88Q-35 -148 22 -111',5)
  o(ink,-14,-91,15);o(scarf,-14,-91,12)
 }else{
  at(-3,-115,1,-.08)
  o(ink,-3,0,27,28);o(jacket,-3,1,25,26)
  for(let j=-2;j<=2;j++)line('#ffffff38',-3+j*6,-22,j*8,-3,2)
  box(ink,-35,-4,67,15,6);box(scarf,-33,-2,63,11,5)
  if(i%2===0){o(ink,-7,-29,12);o(scarf,-7,-30,10)}
  up()
 }
 at(-9,-71,1,.14+.09*cos(t*2+i))
 box(scarf,-9,-2,16,42,3)
 for(let j=0;j<3;j++)box(jacket,-9,11+10*j,16,4)
 for(let j=-1;j<2;j++)line(scarf,j*6,39,j*6-2,46,3)
 up()
 box(ink,-28,-79,57,17,6);box(scarf,-26,-78,53,13,6)
 for(let j=-2;j<=2;j++)line('#fff7d677',j*9,-76,j*9+3,-67,2)
 for(let j of [-1,1]){
  let x=j*(21+14*joy)+6,y=-48-43*joy+(j>0?-4:0)
  line(ink,j*17,-58,x,y,16);line(jacket,j*17,-58,x,y,12)
  o(ink,x,y,10);o(scarf,x,y,8)
 }
 up();up()
}
// Hinges are on the left. The lamp shines through a little round window.
function arch(open,lit,memo){
 let d='-94 0V-82A94 94 0 0 1 94 -82V0Z'
 o('#624662',0,-8,144,30)
 path('#58405c',d,24);path('#936050',d,15)
 for(let i=0;i<=16;i++){
  at(0,-82,1,PI*i/16)
  box(i%2?'#ba7057':'#ae6153',-106,-8,20,16,2);up()
 }
 path('#2c2138',d,4);path('#291c2e',d)
 at(0,0);c.clip(new Path2D('M'+d));glow(20,-88,117,'#f5704a99')
 for(let j=0;j<5;j++){box('#502b3a',-90+j*9,-9-j*10,171,8);box('#d26a3c',-90+j*9,-10-j*10,171,2)}
 up()
 let width=cos(open*1.93)
 if(abs(width)>.002){
  at(-94,0,width,0,1);at(94,0)
  path(ink,d,6);path(grad(-95,-108,95,-10,'#cf3f32','#aa1f30','#721932'),d)
  at();c.clip(new Path2D('M'+d))
  for(let j=-4;j<=4;j++){
   box('#500e2e77',j*21-10,-179,3,180)
   box('#ffac6444',j*21-7,-179,1.5,180)
  }
  path('#ffd195','-89 -31V-82A89 89 0 0 1 65 -143',2);up()
  for(let y of [-24,-96]){
   box(ink,-94,y,32,10,4);o(honey,-70,y+5,2.6)
  }
  o(ink,0,-129,31);o(honey,0,-131,28);o(ink,0,-131,24)
  o(lit?gold:'#47365c',0,-131,21)
  if(lit)glow(0,-131,86,'#ffb139e6')
  for(let j=0;j<2;j++){at(0,-131,1,j*PI/2);box('#431c2f',-2,-21,4,42);up()}
  o(ink,72,-57,15);o('#b96032',72,-58,12);o(honey,72,-61,10);o(snow,69,-65,3)
  if(memo&&open<.25){
   at(-6,-58,1,-.07)
   box('#42152b99',-52,-32,111,71,2);box(snow,-55,-35,110,70,2)
   line('#f6b195',-46,-7,46,-7)
   o(wine,0,-31,5);o(coral,0,-33,4)
   text(L('back feb 2'),0,-16,16,95,ink,'italic bold')
   text(L('knock'),0,12,26,91,wine,'bold');up()
  }
  up();up()
 }
 path('#fff5e2','-133 -40Q-126 -55 -106 -57L-104 -103Q-95 -171 -30 -185Q75 -205 105 -114Q81 -153 60 -152Q-21 -182 -88 -113L-102 -42Z')
 path('#e3f3ff','-160 2Q-127 -43 -96 -27L-76 -3Q69 7 104 -22Q124 -42 162 3L144 10H-136Z')
 box('#472834',-96,-2,192,10,3);box('#ed9e5b',-93,-2,186,4)
 if(lit){box(gold,-88,2,176,6);glow(0,6,82,'#ffb948cc')}
}
function paw(x,y,r,z=1,f='#843e30'){
 at(x,y,z,r)
 o(ink,0,0,20,23);o(f,0,-1,17.6,20)
 for(let i=-1;i<=1;i++)path('#ffbc78',i*9+' 9q-3 5 0 8',2)
 up()
}
function animal(t,w){
 let {op,look,happy,down,sigh,robe,check}=w,badger=op===1
 if(op===2)return hen(t,happy)
 let pale=badger?'#fff7e0':'#ffd392',fur=badger?'#4c5065':'#a7502d',deep=badger?'#343348':'#783427'
 let coat=grad(-67,-29,52,-132,deep,fur,badger?'#64687a':'#dc7c39')
 for(let j of [-1,1]){
  at(j*45,0,j,0,1)
  o(ink,0,-3,33,14);o(deep,0,-5,29,11)
  for(let i=0;i<3;i++)o(pale,6+8*i,-2,2.3,4)
  up()
 }
 let d='-65 -12Q-88 -46 -57 -97Q-45 -128 -5 -134Q59 -142 69 -66Q84 -12 52 -5Q5 10 -65 -12Z'
 path(ink,d,6);path(coat,d)
 o(pale,0,-51,49,52)
 if(robe){
  path(ink,'-62 -106L0 -34L64 -106Q101 -40 68 -1H-67Q-86 -69 -62 -106Z',6)
  path(blue,'-62 -106L0 -34L64 -106Q101 -40 68 -1H-67Q-86 -69 -62 -106Z')
  for(let j of [-1,1]){
   at(0,0,j,0,1);path('#8fbacd','51 -112L61 -84L44 -75L51 -65L-4 -22L0 -41Z')
   for(let i=0;i<4;i++)star(19+i*12,-15-i%2*10,.75,gold)
   up()
  }
  box(pine,-70,-41,141,12,4);box('#79b7c9',-65,-41,133,6,3)
  path(ink,'0 -39L-24 -2M0 -39L23 -12',9);path(ice,'0 -39L-24 -2M0 -39L23 -12',5)
 }else{
  path(snow,'-55 -93L-21 -55L0 -76L26 -54L58 -101Z')
  at(0,-80,1,-.1+.12*sigh)
  path(ink,'0 5L18 49L1 65L-16 50Z',5);path(red,'0 5L18 49L1 65L-16 50Z')
  path(gold,'-9 33L9 24L12 32L-12 44ZM-12 53L15 40L17 47L-6 58Z')
  box(ink,-16,-6,32,22,6);box(coral,-13,-5,26,18,5);up()
 }
 at(0,-157+down*18-happy*5+8*sigh,1,look*.09-.07*happy+.06*check)
 for(let j of [-1,1]){
  o(ink,64*j,-47,25,26);o(fur,64*j,-48,22,22);o('#733034',64*j,-47,15);o('#fc9575',64*j,-43,12)
 }
 d='-84 15Q-91 -32 -62 -56Q-41 -78 -3 -77Q57 -85 78 -28L87 7L83 4Q99 58 53 72Q2 91 -48 73Q-94 58 -86 28L-92 30Z'
 path(ink,d,6)
 path(grad(0,-80,0,75,badger?'#c0bfd0':'#ffb855',badger?'#848598':'#d37739',fur,deep),d)
 if(!badger){
  path('#e68a3e','-25 -71Q-35 -93 -7 -78Q-8 -100 8 -83L16 -88L20 -67Z')
  path('#ffd481','-64 -44Q-48 -65 -21 -66M-13 -82Q3 -75 6 -68',3)
 }
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  if(badger){
   path(pale,'0 -76Q19 -75 55 -59L32 -43L49 -8L78 28L61 52L0 44Z')
   path(ink,'23 -60Q40 -61 56 -46Q51 -14 78 18L68 43L31 24Q17 4 18 -30Z')
  }else{
   for(let i=0;i<7;i++)path('#f7a452',(56+i%3*7)+' '+(7+i*5)+'l5 -4',2)
   path('#a64c29','12 -63l7 9M23 -66l5 7M33 -60l3 6',2)
  }
  up()
 }
 let dy=down*12-6*look
 at(0,dy)
 for(let j of [-1,1]){
  at(j*39,-12,1,j*.08)
  let blink=check>.6||sigh>.55
  if(blink)path(ink,'-15 3Q0 14 15 1',5)
  else{
   o(ink,0,0,19,23);o(snow,0,0,16,20)
   let u=4*j*look,v=-9*look+8*down
   o('#653127',u,v,13.8,16.4);o('#201b2a',u,v-1,12.7,15.4)
   o('white',u-4,v-8,5.4);o(gold,u+5,v+4,2.1)
  }
  at(0,-29-7*happy,j,0,1);path(ink,'-13 1Q0 -7 13 3',5);up()
  o('#fb7562',j*19,27,15,8)
  for(let i=0;i<3;i++)o('#ffbe89',j*(12+6*i),25+i%2*4,1.7)
  up()
 }
 o(pale,0,35,52,39)
 let h=happy*(1-sigh)
 if(h>.06){
  at(0,28,1,0,h)
  path('#481929','-31 -2Q-1 9 31 -2Q24 35 1 36Q-25 35 -31 -2Z')
  o('#ff7e73',2,26,14,7);up()
 }else if(check>.45||sigh>.25)o(ink,0,41,8,9)
 else path(ink,'-18 33Q-7 42 1 33Q11 43 18 31',3)
 for(let j of [-1,1]){
  box(ink,j*7-7,26,14,20,4);box(snow,j*6-5.5,27,11,17,3)
  o(pale,j*20,14,25,20,j*.24)
  for(let i=0;i<3;i++)o('#994d38',j*(19+7*i),14+i%2*6,1.7)
  line(ink,39*j,21,74*j,17,1.5);line(ink,38*j,26,78*j,32,1.5)
 }
 path(ink,'-21 1Q-19 -10 1 -9Q24 -10 21 4Q16 17 0 18Q-21 11 -21 1Z')
 o('#926772',-7,-2,8,3,-.18);up();up()
 for(let j of [-1,1]){
  let v=j===-1?check:0
  paw(j*(59-19*v),-50-18*h-48*v,j*.53,.94,deep)
 }
}
function hen(t,happy){
 for(let j of [-1,1]){
  line(ink,22*j,-32,24*j,2,8);line(honey,22*j,-30,24*j,0,5)
  for(let i=-1;i<=1;i++)line(honey,24*j,0,24*j+i*11,6,5)
 }
 for(let i=0;i<3;i++)o(ink,58+11*i,-105+17*i,17,42,.65)
 o(ink,0,-76,78,68);o(snow,0,-77,74,64);o('#f0c594',39,-78,37,29,-.43)
 for(let j=-1;j<=1;j++)o(red,18*j-13,-203+abs(j)*9,16,29,.42*j)
 o(ink,-13,-151,57,61);o(snow,-13,-151,53,57)
 for(let j of [-1,1]){o(ink,-12+j*27,-159,8,12);o(snow,-15+j*27,-163,3)}
 o(red,-13,-109,14,25);path(ink,'-37 -135L-13 -151L11 -135L-13 -107Z')
 path(honey,'-34 -135L-13 -149L8 -135L-13 -127Z')
 path(coral,'-29 -124L-12 -115L6 -125L-12 -104Z')
}
function mole(x,y,j,t,lift){
 at(x,y,j*.91,.13*j*(1-lift),.91)
 o(ink,0,0,43,12);o('#493049',0,-16,36,29)
 o(ink,0,-49,40,38);o('#49405f',0,-49,37,35)
 o('#6d6279',8,-44,31,24)
 for(let k of [-1,1]){
  o(ink,8+16*k,-48,14);o(ice,8+16*k,-49,11);o(ink,11+16*k,-47,5,7)
  o(snow,8+16*k,-50,2.4)
 }
 line(ink,1,-49,15,-49,3)
 o(ink,13,-32,15,11);o('#ff898a',13,-34,13,9);o(snow,9,-37,4,2)
 let f=j===1?jade:wine
 path(ink,'-38 -64Q-31 -113 14 -95Q29 -87 32 -64Z',5)
 path(f,'-38 -64Q-31 -113 14 -95Q29 -87 32 -64Z')
 box(ink,-43,-75,81,14,6);box(j===1?mint:coral,-41,-74,77,10,4)
 o(gold,-17,-98,10);box(f,-25,-19,50,13,4)
 up()
}
function pot(x,y,z,t){
 at(x,y,z)
 for(let i=0;i<3;i++)vapor(20*i-20,-108,t+i*.48,1.3)
 for(let j of [-1,1]){o(ink,60*j,-54,20,12,0,8);o(ice,60*j,-54,19,12,0,4)}
 box(ink,-63,-77,126,78,16);box(grad(-60,0,60,0,blue,jade,mint,jade,pine),-60,-76,120,73,13)
 box('#055568',-60,-55,120,31)
 for(let j=-2;j<=2;j++){at(j*23,-40,1,.785);box(gold,-7,-7,14,14);box(coral,-4,-4,8,8);up()}
 for(let j=-2;j<=2;j++){
  at(j*20,-74,1,j*.27);path(ink,'-11 0Q-15 -43 -3 -58L3 -48L10 -53Q16 -28 10 0Z',4)
  path(j%2?honey:paper,'-11 0Q-15 -43 -3 -58L3 -48L10 -53Q16 -28 10 0Z')
  for(let k=-1;k<=1;k++)line('#c38242',k*6,-3,k*5,-36,1.5);up()
 }
 box(ink,-67,-78,134,11,5);box(ice,-64,-76,128,6,3)
 at(74,-99,1,1.35);o(ink,0,-13,11);o(pine,0,0,64,12);o(jade,0,-1,60,9);up()
 up()
}
function calendar(x,y,flip,turn=1){
 at(x,y,1,-.08)
 box(ink,-43,-84,86,85,7);box('#ecbe79',-39,-81,78,76,4);box(snow,-39,-82,78,72,4)
 box(red,-40,-83,80,18,3)
 for(let j of [-1,1])line(ink,j*22,-89,j*22,-77,5)
 function leaf(spring){
  box(snow,-39,0,78,55,2)
  if(spring){
   path(pine,'0 46Q4 31 0 17M0 46Q-2 24 -24 26Q-17 45 0 46Q20 45 24 26Q10 27 0 46',3)
   for(let j=-1;j<=1;j++)o(j?red:coral,j*8,19,8,13,j*.51)
  }else{
   text('6',0,20,40,65,ink,'bold')
   text(L('weeks'),0,44,14,64,wine)
  }
 }
 at(0,-65);leaf(flip>.5)
 if(turn<1){
  let h=cos(PI*turn/2)
  at(0,0,1,0,h)
  box(paper,-39,0,78,55)
  text('2',0,20,40,67,ink,'bold');text(L('feb'),0,44,16,66,red);up()
 }
 if(flip>.002&&flip<.998){
  let a=cos(PI*flip)
  if(abs(a)>.01){at(0,0,1,0,a);leaf(flip>.5);up()}
 }
 up();up()
}
// Project the same drawings onto the frost. Composite once so that
// overlapping shadows never get darker than a single one.
function cast(objects,p){
 let light=1-cover(p)
 if(light<.005)return
 let prev=c;c=mask.getContext('2d')
 c.clearRect(0,0,900,900);at(0,0,1.5)
 c.lineCap=c.lineJoin='round'
 for(let [x,y,z,fn] of objects){
  at(x,y,z)
  c.transform(1,0,(sunX(p)-x)/158,-.78-abs(p-.5)*.51,0,0)
  fn();up()
 }
 c.globalCompositeOperation='source-in'
 box(grad(0,310,0,600,'#273e89','#414ea8','#4961bfb8'),0,0,600,600)
 up();c=prev
 at();c.globalAlpha=.64*light;c.drawImage(mask,0,0,600,600);up()
}
function scroll(p,u,wrote,center=300){
 let a=22+208*u,h=38+40*u
 at(center,487+15*u)
 box('#4837683d',-a+3,-h+10,2*a,2*h,9)
 box('#864033',-a,-h-3,2*a,2*h+6)
 box(grad(0,-h,0,h,'#ecbe84',paper,'#fff4d7','#ffe9bb','#ecba7b'),-a,-h,2*a,2*h)
 for(let j of [-1,1]){
  line('#ad6242',-a,j*(h-8),a,j*(h-8),1.8)
  at(a*j,0,j,0,1)
  box(ink,-4,-h-15,10,2*h+30,4)
  for(let k of [-1,1])o(honey,1,k*(h+10),5)
  box('#7f432d',-14,-h-5,28,2*h+10,6)
  box(grad(-13,0,15,0,'#ab5b36','#fff2ca','#ebb571','#bf743c'),-12,-h-3,24,2*h+6,4)
  up()
 }
 if(wrote&&u>.72){
  at();crop(-a+15,-h,2*a-30,2*h)
  c.globalAlpha=E((u-.72)/.28)
  block(note(p),0,0,404,123,39,3);up()
 }else if(u<.25){
  o(wine,0,0,19);o(red,0,-2,16);star(0,-2,1.68,gold)
 }
 up()
}
const addressee=p=>p[2]?L('for {name}',{name:iso(p[2])}):L('for you alone'),
 tamal='who got the little figure?',heading='he came up. he saw you.',
 forgotten='oh. it’s you. now what was i going to say?',
 decree='let the minutes show',
 title=p=>quiet(p)?L('a note for you'):p[1]===1?L(tamal):L(heading)
function stage(p,w){
 winter()
 let {t=0,sun=.23,rise=0,open=0,op=0,flip=0,drop=0,roll=0,happy=0,lit=false}=w
 dawn(sun)
 if(w.letter||p[1]===5){
  at(300,376);arch(0,true,false);up()
  if(p[1]===5)pot(291,540,1.85,t)
  else scroll(p,1,true)
  fleck();return
 }
 let list=[],x=300+op*39,y=398
 robin(t)
 for(let [i,[X,Y,z]] of people.entries()){
  let stamp=i===4?max(0,sin(t*8.2))**3:0
  list.push([X,Y,z,()=>neighbor(i,t,drop,stamp)])
 }
 let pass=E((t-1)/1.3)+E((t-3.4)/1.22),jx=55+36*pass-24*drop,
 jy=290+14*pass-16*sin(pass*PI)**2+42*drop**2-17*sin(PI*drop),
 turn=.14*cos(t*3)*(1-drop)-1.45*drop
 list.push([jx,jy,1,()=>jar(0,0,1,turn)])
 let door=[300,389,1,()=>arch(open,lit,w.memo)]
 list.push(door)
 if(rise>0)list.push([x,y,op?.88:1,()=>{
  at();crop(-129,-270,258,282);c.translate(0,290*(1-rise))
  animal(t,{op,happy,look:0,down:0,check:0,sigh:0,...w});up()
 }])
 if(rise>.95&&!w.sleep){
  if(p[1]===1)list.push([op?495:439,415,.73,()=>pot(0,0,1,t)])
  else list.push([op?495:438,424,.88,()=>calendar(0,0,op===2?1:flip,w.turn)])
 }
 let gap=80+180*roll,center=300-181*rise*(1-roll)
 for(let j of [-1,1])list.push([center+gap*j,527+5*j-13*roll,1,()=>mole(0,0,-j,t,roll)])
 if(!w.sleep)list.push([center,524+56*roll,1,()=>{at(-300,-524-56*roll);scroll(p,roll,true);up()}])
 cast(rise>.95?list.filter(a=>a!==door):list,sun)
 for(let [X,Y,z,fn] of list){
  at(X,Y,z);o('#38295b33',0,0,29,5);fn();up()
 }
 for(let j of [-1,1])if(!w.sleep)paw(center+(31+205*roll)*j,508-8*roll,.53*j,.54,'#563d52')
 for(let i of [0,2,4,5]){
  let [X,Y,z]=people[i]
  vapor(X+(i<3?29:-29)*z,Y-83*z,t+.26*i,.73)
 }
 if(rise===1&&op!==2)vapor(x-28,y-(op?103:119),t+.3,.86)
 if(happy>.78&&!op&&!w.sleep){
  star(x-110,y-187,1.73,gold);star(x+103,y-216,1.33);star(x-99,y-211,.78)
 }
 fleck()
}
function arrival(t){
 let bump=(a,b)=>E((t-a)/.34)-E((t-b)/.32)
 return {t,open:E((t-.37)/.77),rise:E((t-.9)/1.06),check:bump(1.96,2.4),
  look:bump(2.55,3.15),turn:E((t-3.65)/.55),sigh:bump(3.8,4.08)*.8,down:bump(3.37,4.06),happy:E((t-4.52)/.54)}
}
function poster(){
 winter()
 at(0,-16,4/3);dawn(.48);up()
 box(grad(0,0,456,0,'#201e53ef','#32224cc7','#371b4600'),0,0,800,420)
 at(564,481,1.72,-.045)
 animal(4,{op:0,happy:1,look:0,down:0,check:0,sigh:0});up()
 for(let j of [-1,1])star(556+177*j,148-57*j,2.25,gold)
 text(L('he saw'),207,156,87,331,snow,'italic bold')
 text(L('you.'),207,252,109,329,gold,'italic bold')
 if(es)pot(695,452,.89,1)
 else mole(721,426,-1,4,1)
 fleck(800,420)
}
function movie(g,t,p){
 if(g.canvas.width>g.canvas.height)return layer(g,800,420,poster)
 layer(g,600,750,()=>{
  let letter=quiet(p),s=t-.88,w=arrival(max(0,s))
  let sun=.05+.73*E((t-1.45)/5.73)-.28*E((t-8.05)/1.93)
  let shadow=E((t-6.3)/.52)-E((t-8.79)/.47)
  Object.assign(w,{t,sun,letter,flip:shadow,drop:shadow,roll:E((t-9.89)/1.35),sigh:w.sigh+sin(PI*clamp((t-9.04)/.78))})
  box(grad(0,0,0,750,'#202152','#43315f',ink),0,0,600,750)
  at(0,75);crop(0,0,600,600);stage(p,w);up()
  block(addressee(p),300,39,531,59,35,2,gold,'italic bold')
  let line=letter?L('a note for you'):t<3.48?L('february 2 · before sunrise'):
   t<5.48?L(p[1]===1?'a shadow. it’s the pot’s.':'the sky. his feet. the shadow.'):
   t<8.72?L(p[1]===1?'he brought a plate. just in case.':forgotten):
   t<11.35?L(p[1]===1?'the whole street wants to know':decree):
   L(p[1]===1?tamal:'signed, both moles.')
  block(line,300,711,550,62,30,2,snow,'')
 })
}
// The bird, two felt boots and a door with one dry hinge.
function score(p,ctx){
 let rate=48000,r=dice(281),b=ctx?ctx.createBuffer(1,rate*seconds,rate):
  new AudioBuffer({numberOfChannels:1,length:rate*seconds,sampleRate:rate})
 let a=b.getChannelData(0)
 function put(start,len,fn){
  let low=0
  for(let i=0,j=round(start*rate);i<len*rate;i++){
   let t=i/rate,u=t/len,n=r()*2-1
   low+=(n-low)*.19
   a[j+i]+=min(1,t*160,(1-u)*16)*fn(t,u,low,n)
  }
 }
 if(quiet(p)||muted)return b
 put(0,16,(t,u,l)=>l*.018*(1+.38*sin(t*2)))
 function thud(s,f,v){
  put(s,.31,(t,u,l)=>v*exp(-8*u)*(.78*sin(T*t*(f-39*u))+.31*sin(2024*t)+l))
 }
 for(let j of [.1,.51,1.89,2.65])thud(j,128,.24)
 for(let j of [.86,1.05])thud(j,231,.32)
 put(1.25,.72,(t,u,l)=>.086*sin(PI*u)*(l+sin(T*t*(340-125*u)+1.3*sin(57*t))))
 for(let j of [2.01,2.17,2.38])put(j,.137,(t,u)=>.067*sin(PI*u)**2*sin(T*t*(1960-560*u+148*sin(j*17))))
 for(let j of [2.86,3.09])put(j,.21,(t,u,l)=>{
  let w=T*t*(149+47*sin(u*3))+.16*sin(123*t)
  return .126*sin(PI*u)**2*(sin(w)+.6*sin(w*2)+.35*sin(w*3)+l)
 })
 put(4.38,.51,(t,u,l)=>.18*l*sin(u*PI))
 function bell(s,f,v=.075){
  put(s,1.55,(t,u)=>v*exp(-4*u)*(sin(T*t*f)+.32*sin(T*t*f*2.008)+.16*sin(T*t*f*3.1)))
 }
 bell(5.53,587);bell(5.68,880)
 thud(6.83,327,.31);bell(6.86,715,.123);thud(7.02,263,.18)
 put(9.11,.48,(t,u,l)=>.16*sin(PI*u)*(l+.52*sin(T*t*(239-59*u))))
 for(let j of [9.17,10,10.37,10.79])put(j,.33,(t,u,l,n)=>.164*sin(PI*u)**2*(l+.2*n)*(.65+.35*sin(87*u)))
 for(let [i,f] of [294,440,587,740,880].entries())bell(10.49+i*.195,f,.122)
 thud(13,182,.31);thud(13.1,467,.14);bell(13.66,659,.066)
 return b
}
let ac,spoken,muted=false,asked=false,track
function stop(){
 G.close(ac);ac=null;G.loud(false)
 if(spoken){spoken=null;try{speechSynthesis.cancel()}catch{}}
 set('#voice',L('read aloud'))
}
function mute(b,failed=false){
 muted=b;stop()
 S.setAttribute('aria-pressed',String(!b));S.textContent=L(failed?'retry sound':b?'sound off':'sound on')
 set('#audio',failed?L('no sound yet. try again or read along.'):'')
}
function sound(offset,len){
 if(away||job||muted||quiet(gift)||spoken)return
 stop()
 try{
  if(asked)G.loud(true)
  let a=ac=new(window.AudioContext||window.webkitAudioContext)()
  function fail(){if(ac===a)mute(true,true)}
  a.onstatechange=()=>{if(a.state==='interrupted'||a.state==='closed')fail()}
  let s=a.createBufferSource();a.resume().catch(fail)
  track??=score(samples[0],a)
  s.buffer=track;s.connect(a.destination);s.start(0,offset,len)
  s.onended=()=>{if(ac===a)stop()}
  setTimeout(()=>{if(ac===a&&(a.state!=='running'||!a.currentTime))fail()},920)
 }catch{mute(true,true)}
}
S.onclick=()=>{
 asked=muted;mute(!muted)
 if(!muted)sound(2,.55)
}
function speak(){
 if(spoken){stop();return}
 stop()
 let u
 function fail(){
  if(u&&spoken!==u)return
  stop();set('#audio',L('no voice here. you can read along.'))
 }
 try{
  let s=note(gift),q=quiet(gift)||gift[1]>=3?'':L(gift[1]===1?tamal:'by order of the entire street.')+' '
  let lang=/\p{Script=Arabic}/u.test(s)?'ar':/\p{Script=Hangul}/u.test(s)?'ko':es?'es':'en'
  let voices=speechSynthesis.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().startsWith(lang))
  if(!voices.length)return fail()
  u=spoken=new SpeechSynthesisUtterance((lang==='ar'||lang==='ko'?'':q)+s)
  u.voice=voices.find(v=>v.lang===(es?'es-MX':'en-US'))||voices[0]
  u.lang=u.voice.lang;u.rate=q ? .81 : .94;u.pitch=q ? .88 : 1
  u.onend=()=>{if(spoken===u){spoken=null;set('#voice',L('read aloud'))}}
  let started=false
  u.onstart=()=>{started=true}
  u.onerror=fail
  set('#audio','');set('#voice',L('stop reading'));speechSynthesis.speak(u)
  setTimeout(()=>{if(spoken===u&&!started)fail()},4000)
 }catch{fail()}
}
$('#voice').onclick=speak
let gift=sample,kind='sample',mode='wait',here,away=false,job,raf,stamp,drag,op=0,
 sun=.23,flip=0,drop=0,age=0,from=0,reaction=2,repeat=false,robe,time,
 file,ready,writing=0,idea=-1,ownIdea
const day=()=>{let d=new Date();return d.getMonth()===1&&d.getDate()===2},
 locale=es?'es-MX':'en-US',
 custom='in many Mexican families, whoever finds the little figure in the Three Kings bread on January 6 brings tamales for Candlemas on February 2.',
 bed=p=>p[1]===3&&p[3]===2,
 playing=()=>['play','roll','read'].includes(mode),
 wait=()=>mode==='wait',
 asleep=()=>mode==='sleep',
 label='a little front door in the frost. two moles have brought a scroll.',
 wrong="part of this link is missing. here's one anyway.",
 minutes='i had the oddest feeling i’d done this before.',
 spring='no shadow. early spring. there goes the thermos.',
 weeks='a shadow. six more weeks. he sighs.',
 bird='spring.',
 signer='both moles have signed.',
 drawer='the door shuts. a little light comes on under the lawn.',
 next='my family did this first. we still have the original cloud.'
function focusTop(){
 $('h1').focus({preventScroll:true});window.scrollTo(0,0)
}
function cue(s){if($('#cue').textContent!==s)set('#cue',s)}
function weather(){
 let hidden=cloudy(sun)
 let result=gift[1]===1
  ?L(op===2?'i brought the atole.':hidden?'no shadow. the pot’s still there.':'a shadow. it’s the pot’s.')
  :L(op===2?bird:hidden?spring:weeks)
 R.setAttribute('aria-valuetext',L('sun at {n}%',{n:R.value})+(hidden?' · '+L('behind the cloud'):''))
 let desc=L(op===0?'a groundhog grins at you.':op===1?'a badger in a tie.':'a hen has the floor.')
 C.setAttribute('aria-label',desc+' '+result)
 if(playing())cue(result)
}
function frame(){
 let w={t:5.99,sun,rise:1,open:1,happy:1,op,robe:robe&&op===0,flip,drop,
  sigh:op||cloudy(sun)?0:sin(PI*clamp(reaction/.72))}
 if(wait())return {sun,memo:robe}
 if(mode==='enter')return {...arrival(age),sun,robe}
 if(asleep())return {sun,robe,sleep:true,t:5.99,rise:1-E(age/.78),open:1-E((age-.66)/.66),lit:age>1.48}
 if(mode==='letter')return {letter:true,t:1.21}
 if(mode==='roll'||mode==='read'||mode==='reply')w.roll=mode==='roll'?E(age/1.14):1
 return w
}
function paint(){
 if(away||job)return
 layer(C.getContext('2d'),600,600,()=>stage(gift,frame()))
}
function lift(e){
 if(!drag||e&&drag.id!==e.pointerId)return
 let d=drag;drag=null;try{C.releasePointerCapture(d.id)}catch{}
}
function pause(){cancelAnimationFrame(raf);lift();stop()}
function wake(){
 cancelAnimationFrame(raf)
 if(away||job||G.reading())return
 stamp=clock();tick()
}
function tick(){
 if(away||job||G.reading())return
 let dt=min(.11,clock()-stamp);stamp=clock()
 age+=calm.matches?10:dt
 if(mode==='enter'){
  if(age>=5.52)return arrive()
  cue(L(age<1.94?'someone stamps their feet.':age<2.59?'ahem.':age<3.45?'the sky.':age<4.49?'his feet.':'oh!'))
 }else if(mode==='roll'&&age>=1.16)return read()
 else if(asleep()&&age>1.48)cue(L(drawer))
 if(playing()&&reaction<1){
  reaction+=calm.matches?2:dt
  let to=+cloudy(sun)
  flip=from+(to-from)*E(reaction/.54)
  drop=from+(to-from)*E(reaction/.42)
 }
 paint()
 if(mode==='enter'||mode==='roll'||asleep()&&age<=1.48||playing()&&reaction<1)raf=requestAnimationFrame(tick)
}
function refresh(){
 let text=mode==='read'||mode==='letter'||mode==='reply'||asleep(),trial=kind==='try',
  isFood=gift[1]===1,answer=gift[1]>=3,plain=mode==='letter'
 for(let [id,on] of Object.entries({
  knock:wait(),skip:mode==='enter',sky:playing(),read:mode==='play',paper:text,
  answer:text&&!answer&&kind==='sent',other:playing()&&mode!=='roll',
  again:playing()&&!answer,edit:trial&&mode!=='enter',
  switch:kind==='sample'&&mode!=='enter',sound:!plain&&!answer,make:mode!=="enter"&&mode!=="roll"
 }))show('#'+id,on)
 C.className=playing()?'live':wait()?'':'rest'
 if(!playing())lift()
 let d=new Date()
 set('#date',plain||answer?'':robe?L('off duty'):isFood?L('Candlemas · february 2'):d.toLocaleDateString(locale,{weekday:'long',day:'numeric',month:'long'}))
 set('#knock',L(robe?'knock':'open the door'))
 set('#switch',L(isFood?'a forecast instead':'ask about tamales'))
 set('#other',L(['second opinion','third opinion','back to him'][op]))
 set('#make',L(kind==='sent'&&!answer?'send one back':'write one'))
 set('h1',plain?L('a note for you'):answer?L('a reply from the lawn'):
  playing()&&op?L(op===1?'the badger':'the hen'):wait()&&!isFood&&gift[2]?addressee(gift):title(gift))
 let intro=''
 if(wait())intro=isFood?(gift[2]?addressee(gift)+' · ':'')+L(custom):
  L(robe?'he’s left a note. “back feb 2.” you can knock.':'the whole street is waiting for one shadow.')
 if(mode==='enter')intro=robe?L('“do you know what time it is?” · {time}',{time}):addressee(gift)
 if(playing())intro=op?L(op===1?next:'ask her anything.'):mode==='read'?addressee(gift)+' · '+L(signer):
  isFood?L('he brought a plate. just in case.'):repeat?L(minutes):L(forgotten)
 if(robe&&mode==='play'&&calm.matches&&!op)intro=L('“do you know what time it is?” · {time}',{time})+' '+intro
 if(plain&&gift[2])intro=addressee(gift)
 set('#intro',intro);set('#message',text?note(gift):'')
 if(playing())weather()
 else{
  cue('')
  C.setAttribute('aria-label',L(plain?'a letter on the snow beside a lighted door.':asleep()?drawer:gift[1]===5?'a steaming pot of tamales.':answer?'two moles hold the reply.':mode==='enter'?'a groundhog comes up and spots you.':label))
 }
}
function enter(again=false){
 pause();clear();show('#return',false);repeat=again;op=0;mode='enter';age=0
 robe=!day();time=new Date().toLocaleTimeString(locale,{hour:'numeric',minute:'2-digit'})
 R.value=30;sun=.78*R.value/100;flip=drop=0;reaction=2
 refresh();focusTop()
 if(!calm.matches)sound(.81,5.27)
 wake()
}
function arrive(){
 mode='play';age=0;refresh();paint();window.scrollTo(0,0)
 R.focus({preventScroll:true})
 let bottom=$('#read').getBoundingClientRect().bottom
 if(bottom+8>innerHeight)window.scrollBy(0,C.getBoundingClientRect().top-4)
 R.scrollIntoView({block:'nearest'})
}
function read(){
 mode='read';refresh();paint()
 $('#message').focus({preventScroll:true});$('#message').scrollIntoView({block:'nearest'})
 if(playing()&&reaction<1)wake()
}
function sleep(){
 pause();mode='sleep';age=0;op=0;refresh();focusTop();wake()
}
$('#knock').onclick=()=>enter()
C.onclick=()=>{if(wait())enter()}
$('#skip').onclick=()=>{pause();arrive()}
$('#again').onclick=()=>enter(true)
$('#read').onclick=()=>{mode='roll';age=0;refresh();focusTop();sound(9.97,2.73);wake()}
$('#other').onclick=()=>{
 op=(op+1)%3;refresh();paint();focusTop();sound(op===2?2.01:2.85,.55)
}
$('#big').onclick=()=>{
 stop();G.bigger([gift[2]?addressee(gift):'',!quiet(gift)&&gift[1]===1?L(tamal):'',note(gift)].filter(Boolean).join('\n\n'))
 $('#bigger').setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'))
 $('#bigger').onclose=wake
}
function move(v,click=false){
 if(!playing()||job||away)return
 let old=cloudy(sun),prev=sun
 R.value=round(clamp(v/.78)*100)
 sun=.78*R.value/100
 let changed=old!==cloudy(sun)
 if(changed||click||abs(sun-.5)<.04&&abs(prev-.5)>=.04&&reaction>.6){
  reaction=0;from=flip
  if(click||changed&&!drag)sound(cloudy(sun)?6.74:9.1,.77)
  weather();wake()
 }else{weather();paint()}
}
$('#shine').onclick=()=>move(0,true)
$('#shade').onclick=()=>move(.78,true)
R.oninput=()=>move(.78*R.value/100)
function point(e){
 let b=C.getBoundingClientRect()
 return (600*(e.clientX-b.left)/b.width-59)/482
}
C.onpointerdown=e=>{
 if(!playing()||drag||away||job||!e.isPrimary||e.button)return
 try{C.setPointerCapture(e.pointerId)}catch{return}
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}
}
C.onpointermove=e=>{
 if(e.pointerId!==drag?.id)return
 if(!drag.moved&&abs(e.clientX-drag.x)<4)return
 drag.moved=true;move(point(e))
}
C.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return
 if(drag.moved)move(point(e))
 else if(abs(e.clientY-drag.y)<9)move(point(e),true)
 if(drag.moved&&reaction<.46)sound(cloudy(sun)?6.74:9.1,.77)
 lift(e)
}
C.onlostpointercapture=C.onpointercancel=lift
addEventListener('blur',()=>lift())
function present(p,k){
 pause();clear();show('#return',false);gift=p;kind=k;age=0;repeat=false;sun=.23;op=0
 set('#bad','');set('#audio','');robe=!day()
 if(bed(p))return sleep()
 mode=quiet(p)?'letter':p[1]>=3?'reply':'wait'
 refresh();paint()
}
$('#switch').onclick=()=>{present(samples[+(gift[1]!==1)],'sample');focusTop()}
function send(p){
 if(valid(p)&&G.write(p).length<=4000)G.send(location.origin+'/groundhog/you/#'+G.write(p),{info:I,box:B})
}
$('#answer').onclick=()=>{
 let options=$('#options');options.replaceChildren();show('#return',true)
 set('#prompt',L('tap a reply to share its link.'))
 function button(s,fn){
  let b=el('button');b.type='button';b.textContent=L(s);b.onclick=fn;options.append(b)
 }
 function quick(p){
  stop();clear()
  send(p)
 }
 if(!quiet(gift)){
  if(gift[1]===1){
   button('give a time',()=>maker(4))
   button('send the pot',()=>quick([1,5,'','',0]))
   button(answers[3],()=>quick([1,3,'',3,0]))
  }else for(let i=0;i<3;i++)button(answers[i],()=>quick([1,3,'',i,0]))
 }
 button(quiet(gift)?'write a note':'my own forecast',()=>maker(quiet(gift)?2:0))
 options.firstChild.focus({preventScroll:true});options.scrollIntoView({block:'nearest'})
}
const A=$('#line'),W=$('#who'),H=$('#kind'),U=$('#amount'),V=$('#time'),outbox=$('#outbox')
function clear(){
 ready=null;file=null;I.replaceChildren();B.hidden=true;B.value='';F.textContent=L('as a video')
 set('#error','')
 for(let e of D.querySelectorAll('[aria-invalid]')){e.removeAttribute('aria-invalid');e.removeAttribute('aria-describedby')}
}
function checkLine(){
 let s=clean(A.value),n=s.length>768?769:G.letters(s).length
 set('#count',L('{n} of 60',{n}))
 let v=writing===1?clean(H.value):s
 let gentle=writing!==4&&quiet([1,writing,clean(W.value),v,0])
 set('#guide',writing===4?'':L(gentle?'just your words on paper. no jokes.':
  writing===1?'the whole street wants to know':'keep it to little things you’d both smile about.'))
 show('#idea',writing===0&&!gentle||writing===2)
}
function select(k){
 clear();writing=k;let time=k===4
 set('#heading',L(time?'what time?':k===2?'just a note':k===1?tamal:'a forecast for one'))
 for(let [i,q] of ['#weather','#food','#quiet'].entries())$(q).setAttribute('aria-pressed',String(k===i))
 show('#kinds',!time);show('#name',!time);show('#writing',!time&&k!==1)
 show('#order',k===1);show('#clock',time);show('#film',!time);show('#try',!time)
 set('#label',L(k===2?'your note · 60 letters':'your forecast · 60 letters'))
 set('#custom',L(custom));checkLine()
}
function maker(k,edit=false){
 if(job||D.open||away)return
 pause();$('#receipt').append(outbox)
 if(!edit){
  $('form').reset();ownIdea=null;idea=-1
 }else{
  W.value=gift[2]
  if(k===1){U.value=gift[4];H.value=gift[3]}
  else{
   A.value=note(gift);ownIdea=typeof gift[3]==='number'?gift[3]:null;idea=ownIdea??-1
  }
 }
 select(k);D.showModal();D.scrollTop=0
}
$('#make').onclick=()=>maker(quiet(gift)?2:gift[1]===1?1:0)
$('#edit').onclick=()=>maker(gift[1],true)
;['#weather','#food','#quiet'].forEach((q,i)=>$(q).onclick=()=>select(i))
$('#idea').onclick=()=>{
 clear();let s=clean(A.value)
 if(writing===2){
  if(s){set('#guide',L('clear the line first to see an idea.'));A.focus();return}
  ownIdea=null;A.value=L('there’s room here for both of us.');checkLine();return
 }
 if(s&&s!==L(ideas[idea]||'')){
  set('#guide',L('clear the line first to see an idea.'));A.focus();return
 }
 ownIdea=idea=(idea+1)%ideas.length;A.value=L(ideas[idea]);checkLine()
}
D.oninput=e=>{if(e.target===A)ownIdea=null;clear();checkLine()}
G.fit(D)
if(window.ResizeObserver)new ResizeObserver(()=>{if(D.open)D.dispatchEvent(new Event('focusin'))}).observe(D)
$('#back').onclick=()=>{job?.abort();D.close()}
D.oncancel=()=>job?.abort()
D.onclose=()=>{
 if(D.open)return
 job?.abort();clear();$('#switch').before(outbox);wake()
}
function warn(a,s){
 let b=$('#error');set('#error',L(s));a.closest('label').after(b)
 a.setAttribute('aria-invalid','true');a.setAttribute('aria-describedby','error');a.focus()
 requestAnimationFrame(()=>b.scrollIntoView({block:'nearest'}))
}
function draft(){
 clear()
 let k=writing,n=k===4?'':clean(W.value),v=clean(A.value),qty=0
 if(n&&!word(n,18))return warn(W,'up to 18 letters for the name.')
 if(k===1){
  if(!/^[1-9]\d?$/.test(U.value))return warn(U,'a number from 1 to 99, please.')
  qty=+U.value;v=clean(H.value)
  if(!word(v,26))return warn(H,'tell him which kind in up to 26 letters.')
 }else if(k===4){
  if(!V.value)return warn(V,'choose a time.')
  v=V.value
 }else{
  if(!word(v,60))return warn(A,'a line of up to 60 letters, please.')
  if(k===0&&idx(ownIdea,ideas)&&v===L(ideas[ownIdea]))v=ownIdea
 }
 let p=[1,k,n,v,qty]
 if(!valid(p)||G.write(p).length>4000)return warn(k===1?H:k===4?V:A,'a little shorter for the link, please.')
 return p
}
$('form').onsubmit=e=>{e.preventDefault();if(!job){let p=draft();if(p)send(p)}}
$('#try').onclick=()=>{
 let p=draft();if(!p)return
 D.close();present(p,'try');focusTop()
 if(!quiet(p))enter()
}
// When there is VP8 and Opus but no AAC, encode against frame numbers.
// A single 16 s WebM cluster keeps every block within a signed 16-bit timecode.
async function fixed(p,sound,signal,progress){
 const bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256)
 }
 function tag(id,...args){
  let b=new Blob(args.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(id),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let sheet=canvas(v.width,v.height),g=sheet.getContext('2d',{alpha:false}),frames=[],err,video,audio,head,first,count=0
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
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=clock()+6
   while(video.encodeQueueSize>5){check();if(clock()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%4===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,p)
   let frame=new VideoFrame(sheet,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
  if(count!==seconds*30||first===undefined)throw 0
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let delay=round(new DataView(head).getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{signal.removeEventListener('abort',close);close();sheet.width=sheet.height=1}
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(f!==file)return
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent=L('nothing saved? open the page in your browser.')
}
function record(p,a,track,signal,progress,mime){
 return new Promise((resolve,reject)=>{
  let canvas=el('canvas');canvas.width=576;canvas.height=720
  let g=canvas.getContext('2d'),bus=a.createMediaStreamDestination(),src=a.createBufferSource()
  src.buffer=track;src.connect(bus);movie(g,0,p)
  let stream=canvas.captureStream(20),r,chunks=[],frame,done=false,full=false
  let timeout=setTimeout(()=>stop(false),(seconds+7)*1000)
  function stop(ok){
   if(done)return
   done=true;clearTimeout(timeout);cancelAnimationFrame(frame)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(t=>t.stop());canvas.width=canvas.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:mime.split(';')[0]}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:2400000})
   signal.addEventListener('abort',()=>stop(false),{once:true})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onstop=()=>stop(full);r.onerror=()=>stop(false);r.start()
   let zero=a.currentTime+.08,limit=clock()+seconds+4
   let shown=-1
   src.start(zero)
   function step(){
    if(done)return
    try{
     if(clock()>limit||a.state!=='running')return stop(false)
     let t=max(0,a.currentTime-zero)
     if(t>=seconds+.42&&shown===seconds){full=true;r.stop();return}
     if(t>=seconds||t-shown>=1/22){
      shown=min(t,seconds);movie(g,shown,p)
      stream.getVideoTracks()[0].requestFrame?.()
      progress(shown/seconds)
     }
     frame=requestAnimationFrame(step)
    }catch{stop(false)}
   }
   step()
  }catch{stop(false)}
 })
}
let fileData
function draftValue(){return [writing,W.value,A.value,U.value,H.value]}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||writing===4)return
 if(file&&JSON.stringify(draftValue())===fileData)return share(file)
 let plan=ready,x=draft();if(!x)return
 fileData=JSON.stringify(draftValue())
 pause()
 let signal=(job=new AbortController()).signal,rec,
 buttons=[...D.querySelectorAll('button,input,textarea')].filter(b=>b!==F&&b.id!=='back'&&!b.disabled),
 progress=p=>{if(!signal.aborted)F.textContent=L('cancel · {n}%',{n:round(100*p)})}
 function finish(){
  if(job?.signal!==signal)return
  job=null;buttons.forEach(b=>b.disabled=false)
  F.textContent=L(file?'send or save':ready?'tap to record':'as a video')
  paint()
 }
 signal.addEventListener('abort',finish,{once:true})
 buttons.forEach(b=>b.disabled=true);progress(0)
 try{
  let spec={width:864,height:1080,fps:30,bitrate:4200000},m,audio,fast
  if(plan&&JSON.stringify(plan.p)===JSON.stringify(x))({m,audio}=plan)
  else{
   try{rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{});signal.addEventListener('abort',()=>G.close(rec),{once:true})}catch{}
   m=await import('/weightless/movie.js').catch(()=>null)
   if(signal.aborted)return
   let track
   try{track=score(x,rec);if(track){fast=await m.canFilm({...spec,sound:track});if(fast.ok)audio=track}}catch{}
   await document.fonts?.ready
   if(signal.aborted)return
   if(!audio&&track&&window.AudioEncoder&&window.VideoEncoder)try{
    let blob=await fixed(x,track,signal,progress)
    if(!signal.aborted)file=new File([blob],L('groundhog.webm'),{type:'video/webm'})
    return
   }catch{if(signal.aborted)return}
   if(!audio&&track&&rec?.state==='running'){
    let mime=['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/webm;codecs=vp8,opus'].find(t=>window.MediaRecorder?.isTypeSupported?.(t))
    if(mime)try{
     let blob=await record(x,rec,track,signal,progress,mime)
     if(!signal.aborted)file=new File([blob],mime.startsWith('video/mp4')?L('groundhog.mp4'):L('groundhog.webm'),{type:blob.type})
     return
    }catch{if(signal.aborted)return}
   }
   G.close(rec)
   if(!audio)fast=await m.canFilm({...spec,sound:false})
   if(!fast.ok)throw 0
   if(signal.aborted)return
   if(fast.how!=='fast'){ready={m,audio,p:x};return}
  }
  let out=await m.film({...spec,seconds,signal,sound:audio||null,onProgress:progress,draw:(g,t)=>movie(g,t,x)})
  if(!signal.aborted){
   file=new File([out.blob],L('groundhog.mp4'),{type:'video/mp4'})
   if(!audio)I.textContent=L('video without sound')
  }
 }catch{if(!signal.aborted)I.textContent=L('no video this time. try the link.')}
 finally{G.close(rec);finish()}
}
function load(){
 here=location.href;job?.abort();pause()
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 $('form').reset()
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  let p
  try{p=G.read();if(!valid(p)||G.write(p).length>4000)throw 0}
  catch{present(sample,'sample');set('#bad',L(wrong));return}
  present(p,'sent')
 }else present(sample,'sample')
}
function navigate(){if(here!==location.href){load();focusTop()}}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
let midnight
function checkDay(){
 clearTimeout(midnight)
 if(away)return
 let d=new Date()
 if(wait()&&robe===day()){robe=!day();refresh();paint()}
 d.setHours(24,0,0,0)
 midnight=setTimeout(checkDay,max(100,d.getTime()-Date.now()+50))
}
G.nap(()=>{away=true;clearTimeout(midnight);pause();job?.abort()},()=>{
 away=false;navigate();checkDay();wake()
})
calm.onchange=wake
load();checkDay()
Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).then(()=>{layout.clear();paint()},paint)
window.GROUNDHOG={seconds,draw:(ctx,t)=>movie(ctx,min(seconds,max(0,t||0)),sample)}
})()
