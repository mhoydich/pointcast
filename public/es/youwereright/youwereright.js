/* You were right. Hardly anybody can say it, so there’s a ceremony: a small wet square, a band of two, a heron with his speech the wrong way up, and a plaque in cast iron. It goes both ways, and it never says who’s been right more often. If what somebody was right about was terrible there’s no curtain, only a plain card: pointcast.xyz/youwereright/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=q=>document.querySelector(q),el=t=>document.createElement(t),
 C=$('#square'),W=$('#work'),F=$('#film'),S=$('#sound'),D=$('#maker'),A=$('#archive'),P=$('#pull'),post=$('#post'),
 {sin,cos,abs,max,min,PI,round,floor,exp,sqrt}=Math,T=PI*2,seconds=13,now=()=>performance.now()/1000,
 K=x=>max(0,min(1,x)),mix=(a,b,t)=>a+(b-a)*t,step=(a,b,t)=>{let f=K((t-a)/(b-a));return f*f*(3-2*f)},
 rng=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)')
let lang=home
const text=`
home pointcast|pointcast
title you were right.|tenías razón.
sample Sam|Sam
about about the left turn.|había que girar a la izquierda.
here on this spot, on a sunday,|en esta plaza, un domingo,
right was right|tenía razón
sorry and i’m sorry.|y lo siento.
first i know.|lo sé.
again say it again.|repítelo.
writing could i have that in writing?|¿me lo das por escrito?
own my own words|con mis palabras
answer a reply to the plaque for {name}|respuesta a la placa de {name}
letter a reply for {name}|respuesta para {name}
inReply in reply|respuesta
againFor the same plaque for {name}|la misma placa de {name}
deedFor a certificate for {name}|constancia para {name}
seal under the seal of the heron|con el sello de la garza
deed certificate|constancia
ink put in writing, as requested.|se hace constar por escrito, a petición de parte.
foot signed with one wet foot.|en lugar de firma, la huella de una pata mojada.
off sound off|sin sonido
on sound on|con sonido
retry try sound again|probar sonido
make put up a plaque|poner una placa
new another plaque|otra placa
start a new wall|otra pared
whose whose name goes on it?|¿para quién es?
name name · up to 16 letters|nombre · hasta 16 letras
topic what were they right about? · up to 60 letters|¿en qué tenía razón? · hasta 60 letras
say a reply · up to 60 letters|respuesta · hasta 60 letras
card plain card|sin ceremonia
auto just the words on a plain card.|solo las palabras, sin ceremonia.
safe if you’re not safe,|si estás en peligro,
help help is here|aquí hay ayuda
privacy anyone with the link can read everything on this wall.|quien tenga el enlace puede leer todo lo que hay en esta pared.
privacyCard anyone with the link can read this card.|quien tenga el enlace puede leer esta tarjeta.
go see it|ver
edit change the words|editar frase
cancel go back|volver
close close|salir
invalid a name of up to 16 letters, please.|un nombre de hasta 16 letras, por favor.
line a line of up to 60 letters, please.|una frase de hasta 60 letras, por favor.
short a little shorter for the link, please.|un poquito menos para que quepa en el enlace.
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
pull pull the cord|tira del cordón
stuck it’s stuck. a little more.|se atoró. un poquito más.
more pull again|tira otra vez
view in large letters|letra grande
read the ceremony in words|leer la ceremonia
repeat watch again|repetir
pause pause|pausa
resume keep going|seguir
reply send a reply|responder
respond what shall the heron take back?|¿qué le encargamos a la garza?
quietReply write back|contestar
wall see the wall|ver la pared
join join two walls|unir paredes
paste each link keeps its own wall. paste another link to put both on this one.|cada enlace guarda su pared. pega otro enlace para juntarlas aquí.
combine bring both here|juntarlas
same they’re all here already.|ya están todas aquí.
conflict there are two versions of the same plaque. keep both links.|hay dos versiones de la misma placa. guarda los dos enlaces.
full there isn’t room for both. keep both links.|no caben juntas. guarda los dos enlaces.
badLink try the whole link.|pega el enlace completo.
joined both walls are here. send this link to share them together.|ya están juntas. envía este enlace para compartirlas.
saveLink keep a copy from the send button. the address didn’t change.|guarda una copia con el botón de enviar. la dirección no cambió.
long a long link. send it in a message of its own.|el enlace es largo. envíalo en un mensaje aparte.
print print the certificate|imprimir
glass use the magnifying glass|usar la lupa
send send it|enviar
film as a video|en video
latest the film is for this ceremony. the link keeps the wall.|el video es de esta ceremonia. el enlace guarda la pared.
simpleFilm the film shows this card. the link keeps the wall.|el video muestra esta tarjeta. el enlace guarda la pared.
save send or save|compartir
recordFilm tap to record|grabar
progress cancel · {n}%|parar · {n}%
fail the film didn’t work. try the link.|no salió el video. prueba con el enlace.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
mp4 plaque.mp4|placa.mp4
webm plaque.webm|placa.webm
box copy link|copiar
copy copy the link|copiar enlace
show show the link|ver enlace
copied link copied |enlace copiado 
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
press use copy or press and hold|toca copiar o mantén el dedo encima
scene rain on the little square. bunting. velvet curtains on a wall. a heron in a chain of office unfolds a speech upside down.|llovizna en la plaza. banderitas. cortinas de terciopelo en la pared. la garza, con su medalla, desdobla el discurso al revés.
sp0 “fellow citizens. fellow visitors. fellow …”|«con su permiso, con el de la banda y con el de quienes nomás venían por pan…»
sp1 “ah. that’s the bottom.”|«…se da por terminado el acto. ¿cómo que ya?»
sp2 “much obliged to the rain for holding off.”|«traigo la hoja al revés. ahora sí. muy buenas tardes tengan ustedes.»
sp3 “and to the umbrella holding it off the tuba.”|«a ver, el del paraguas, ¿lo recorre tantito, por favor? se nos está llenando la tuba.»
invite “would you do the honors?”|«ahora sí, ¿nos haces los honores?»
jam the cord catches. the heron tries to look as if this is part of it.|se atora el cordón. la garza asiente como si viniera en el programa.
fall one curtain opens. the other takes the short way down.|una cortina se abre. la otra se va por la vía rápida.
gloves wet gloves clap.|aplausos de guantes mojados.
claps wet gloves clap. the tuba finds its note.|aplausos de guantes mojados. la tuba da con la nota.
bird a pigeon lands on the plaque. now it’s official.|se posa una paloma en la placa. ahora sí, es oficial.
apology the band lowers its instruments. the heron takes off his hat. no applause.|la banda baja los instrumentos. la garza se quita el sombrero. nadie aplaude.
know0 “i have here the reply, in full.”|«con su permiso, procedo a dar lectura a la respuesta íntegra.»
know1 “the rest of the paper is available for other business.”|«queda el resto de la hoja para asuntos generales.»
own0 “a reply. on very good paper.”|«con su permiso. llegó la respuesta.»
own1 “i shall read it exactly as it came.”|«la voy a leer tal como llegó.»
write0 “in writing? certainly.”|«¿por escrito? faltaba más.»
write1 “i’ll just put my foot here.”|«un momento, que ya tengo la pata en el tintero.»
again0 “by special request, the very same words.”|«a petición del público, se repite el acto.»
again1 “we’ve taken a little off the curtains.”|«se le hizo un dobladillo a la cortina y aquí no ha pasado nada.»
tiny0 “i’ve brought the sandwiches.”|«traje unos sándwiches. por si se alarga la cosa.»
tiny1 “and the municipal magnifying glass.”|«y con el debido permiso, la lupa del municipio.»
smaller another plaque goes underneath, with curtains of its own.|debajo hay otra placa más chica, con sus propias cortinas.
stamp the plaque is the size of a stamp. the heron is here alone, with sandwiches and a magnifying glass on a string.|la placa cabe en una estampilla. solo queda la garza, con sándwiches y una lupa colgada de un cordón.
document the heron steps on the seal. the certificate is ready.|la garza pisa el sello. ya está la constancia.
replySign the curtains open on a reply.|se abren las cortinas y aparece la respuesta.
`
const dict=new Map(text.slice(1,-1).split('\n').map(s=>{const i=s.indexOf(' ');return [s.slice(0,i),s.slice(i+1).split('|')]}))
const tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,key)=>v[key]),L=(k,v)=>tr(lang,k,v),
 iso=s=>'\u2068'+s+'\u2069',set=(s,v)=>$(s).textContent=v

// Types are decided again when a link opens. No safety label travels with it.
const clean=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' ')
function tone(s){
 const clause=s.normalize().toLowerCase().replace(/[\p{Cf}]/gu,'').replace(/\s+/gu,' ')
 if(/(?:^|[\s¿¡])(?:about (?:him|her|them)(?: all along)?|(?:lo de|sobre|acerca de|con|respecto a|en cuanto a) (?:él|ella|ellos|ellas))\s*(?:[.!?,;:…—]|$)/u.test(clause))return 2
 const t=s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}’']/gu,'').replace(/[^\p{L}]+/gu,' ').trim()
  .replace(/\b(?:kiero|qiero|kro)\b/g,'quiero').replace(/\baki\b/g,'aqui')
  .replace(/\b(?:dying to see|(?:nearly |almost )?died laughing|(?:me muero|me mori|me quiero morir|quiero morirme) de (?:la )?risa|por accidente|by accident|heart of gold|(?:the |my )?(?:phone|battery) died|no estoy segur[oa] (?:de|si|que)|beat me at (?:chess|cards|tennis)|help me (?:move|choose|pick)|lost (?:my|our) (?:keys|wallet|phone|way)|me sigue (?:gustando|haciendo reir))\b/g,' ')
 if(/\b(?:i(?:m| am) not (?:ok|okay|safe|doing well)|im in trouble|(?:he|she|they) did it again (?:last night|today|yesterday)|(?:he|she|they) (?:took my keys|checks? my phone|wont let me leave)|cant (?:get out|keep myself safe)|afraid to go home|dont feel safe|wish i (?:was|were) dead|nobody would (?:notice|miss me)|no one would (?:notice|miss me)|better off without me|i want to disappear|i might hurt myself|no (?:estoy|me siento) bien|no estoy a salvo|(?:lo )?(?:volvio a hacerlo|volvio a hacer|hizo otra vez) (?:anoche|ayer|hoy)|anoche (?:lo hizo otra vez|lo volvio a hacer)|me (?:revisa el (?:movil|celular|telefono)|quito las llaves|encerr[oó]|da miedo volver|obliga|violo|forzo)|no me (?:deja|dejan) (?:irme|hablar|llamar)|no puedo salir|nadie (?:me echaria de menos|notaria|se daria cuenta)|quiero desaparecer|no quiero estar aqui|ojala no despertara)\b/u.test(t))return 2
 if(/(?:^| )(?:about (?:him|her|them)(?: all along)?|(?:lo de|sobre|acerca de|con|respecto a|en cuanto a) (?:el|ella|ellos|ellas)|^him|^her)$/.test(t)||
 /\b(?:(?:his|her|their) temper|what (?:he|she|they) did to me|lo que me hizo|su violencia|me quiero morir|no aguanto mas|me tiene encerrad[oa]|no me deja ir|im scared|i am scared|im afraid|i feel unsafe|unsafe|not safe|isnt safe|dont feel safe|in danger|scared (?:at home|of|to)|afraid (?:of|to)|wont let me|wont leave me alone|forced me|my safety|mi seguridad|me obligo|no me deja en paz|cant go home|i need help|help me|trapped|stalking|being followed|abuse\w*|violence|assault\w*|rape\w*|(?:hits?|hitting|hurts?|hurting|struck|beat\w*|threaten\w*|follow\w*|chok\w*|kill\w*|attack\w*) (?:me|you|us|her|him|myself)|self harm|suicid\w*|overdos\w*|(?:want to|wanna) die|end (?:it all|my life)|(?:dont|do not) (?:want to|wanna) (?:be here|live|wake up|be alive)|(?:cant|cannot) (?:go on|do this any ?more)|emergency|en peligro|violencia|abuso\w*|maltrato|acoso|viola(?:cion|ron)|no (?:estoy|me siento|estamos|es) (?:a salvo|segur[oa]s?)|tengo miedo|me da miedo|no me deja\w* salir|no puedo volver a casa|(?:me|nos|te) (?:ha |esta |estan |han )?(?:peg\w*|golpe\w*|amenaz\w*|persigu\w*|acosa\w*|lastim\w*|maltrat\w*|hace\w* dano|hizo dano|quiere matar|van? a (?:matar|pegar|hacer dano))|ayudame|necesito ayuda|auxilio|socorro|emergencia|no quiero (?:vivir|seguir|estar (?:aqui|aca)|despertar)|quiero (?:morir\w*|matarme)|me quiero matar|quitarme la vida|hacerme dano|no puedo mas|me sigue|me estan siguiendo)\b/u.test(t)||
 /죽고 싶|도와줘|살려줘|무서워|لست بأمان|ساعدني|انتحار|🆘/u.test(s))return 2
 if(/^(?:i should(?:ve| have) gone|debi (?:haber )?ido|debi ir|tenia que haber ido|deberia haber ido)$/.test(t)||
 /\b(?:stillborn|lost the baby|ectopic pregnancy|terminally ill|the (?:ultrasound|mri|mammogram)|no heartbeat|bad results|in intensive care|didnt make it home|never woke up|passed on last night|el (?:ultrasonido|escaner|diagnostico)|la (?:ecografia|resonancia|mamografia|perdida del bebe)|embarazo ectopico|no (?:hay|habia) latido|perdi (?:al bebe|a mi)|se murio|no desperto|nos dejo anoche|en cuidados intensivos|el funeral|el velorio|depresion|me despidieron)\b/u.test(t))return 1
 if(/\b(?:lump\w*|mass|tumou?r\w*|heart|stroke|chest pain|cancer|biopsy|diagnos\w*|illness|very ill|sick|hospital\w*|hospice|ambulance|surgery|chemo\w*|the scan|test results|relapse|the bruises|las pruebas|la recaida|los moretones|los golpes|hurt|injur\w*|accident|crash|miscarri\w*|stillb\w*|death|dead|died|dying|killed|passed away|funeral|grief|condolences|we lost|lost (?:him|her|my|our|the baby)|not coming home|is gone|bad news|divorc\w*|depress\w*|laid off|got fired|evict\w*|bulto\w*|bolita\w*|nodul\w*|corazon|infarto\w*|derrame|ictus|biopsia|los resultados|quimio\w*|ambulancia|enferm\w*|dolor|le duele|operacion|cirugia|urgencias|grave|accidente|choque|aborto|perdimos|murio|fallec\w*|muert\w*|se nos fue|ya no esta|no vuelve a casa|duelo|entierro|pesame|malas? noticias?|despido|desahucio)\b/u.test(t)||/💔|🕊|사망|돌아가셨|병원|암에|توفي|وفاة|سرطان|القلب/u.test(s))return 1
 return 0
}
const uid=()=>btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(9)))).replace(/\+/g,'-').replace(/\//g,'_')
const valid=(s,n)=>typeof s==='string'&&s.length<=960&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{M}\p{Z}\p{C}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s)
const base=row=>typeof row[2]==='string',physical=row=>base(row)||row[2]===1
// is there a real plaque on the wall, or only cards?
const iron=()=>data[2].some((r,i)=>base(r)&&!scene(data,i).plain)
const link=x=>location.origin+'/es/youwereright/you/#'+G.write(x)
function check(x){
 if(!Array.isArray(x)||x.length!==3||x[0]!==1||![0,1].includes(x[1])||!Array.isArray(x[2])||!x[2].length||x[2].length>32)throw 0
 const seen=new Set(),roots=new Map()
 for(const r of x[2]){
  if(!Array.isArray(r)||r.length!==4)throw 0
  const [id,a,b,c]=r
  if(typeof id!=='string'||!/^[\w-]{12}$/.test(id)||seen.has(id))throw 0
  seen.add(id)
  if(base(r)){
   if(!valid(a,16)||!valid(b,60)||![0,1,2,3].includes(c))throw 0
   roots.set(id,r)
  }else if(!roots.has(a)||![0,1,2,3,4].includes(b)||(b>=3?!valid(c,60):c!==''))throw 0
 }
 if(x[2].filter(physical).length>8||G.write(x).length>3990)throw 0
 return x
}
function scene(x,i=x[2].length-1){
 const [,l,rows]=x,r=rows[i],kind=base(r)?-1:min(3,r[2])
 const [id,name,why,mode]=base(r)?r:rows.find(a=>a[0]===r[1])
 const custom=kind===3?r[3]:'',level=max(tone(why),tone(custom),tone(name)===2?2:0)
 const plain=!!level||mode>=2||r[2]===4||mode===1&&kind!==-1
 const depth=kind===1&&!plain?rows.slice(0,i+1).filter(a=>a[1]===id&&a[2]===1).length:0
 const request=kind<0?'':kind===3?custom:tr(l,['first','again','writing'][kind])
 const reply=plain||kind===0||kind===3?request:''
 return {id,l,name,why,kind,depth,reply,request,plain,sorry:!!(mode&1),danger:level===2}
}
const sample=l=>[1,l,[['plazaMuestra',tr(l,'sample'),tr(l,'about'),0]]]
function paste(value){
 try{
  if(value.length>4300)throw 0
  const u=new URL(value.trim())
  if(u.origin!==location.origin||!/^\/(?:es\/)?youwereright\/(?:you(?:\/(?:index\.html)?)?|index\.html)?$/.test(u.pathname))throw 0
  let s=decodeURIComponent(u.hash.slice(1))
  if(/^(?:%76|v%|v2%)/i.test(s))s=decodeURIComponent(s)
  s=s.replace(/(_end)[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*[)\].,!?]*$/,'$1')
   .replace(/[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]+$/u,'')
  if(s.length>3990||!/^v2_[\w-]+_end$/.test(s))throw 0
  const bin=atob(s.slice(3,-4).replace(/-/g,'+').replace(/_/g,'/'))
  const x=check(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(bin,c=>c.charCodeAt(0)))))
  if(G.write(x)!==s)throw 0
  return x
 }catch{throw 'badLink'}
}
function combine(a,b){
 const all=new Map(a[2].map(r=>[r[0],r]))
 for(const row of b[2]){
  const old=all.get(row[0])
  if(old&&JSON.stringify(old)!==JSON.stringify(row))throw 'conflict'
  if(!old)all.set(row[0],row)
 }
 if(all.size===a[2].length)throw 'same'
 if(all.size===b[2].length)return b
 const ids=x=>x[2].map(r=>r[0]).join('.')
 const [first,second]=ids(a)<ids(b)?[a,b]:[b,a]
 const included=new Set(first[2].map(r=>r[0]))
 const joined=first[2].concat(second[2].filter(r=>!included.has(r[0])))
 try{return check([1,first[1],joined])}catch{throw 'full'}
}
function speech(q){
 if(q.plain||q.sorry)return []
 const key=q.depth>=4?'tiny':q.kind<0?'sp':['know','again','write','own'][q.kind]
 const a=q.request&&!q.reply?[iso(q.request)]:[]
 for(let i=0;i<(key==='sp'?4:key==='know'?1:2);i++)a.push(tr(q.l,key+i))
 return a.concat(tr(q.l,'invite'))
}
function words(q){
 const l=q.l
 const heading=q.plain?iso(q.name)+'\n'+tr(l,'title'):iso(q.name)+' '+tr(l,'right')
 return [q.plain?'':tr(l,'here'),heading,iso(q.why),q.sorry?tr(l,'sorry'):'',q.reply?(q.plain?tr(l,'inReply'):tr(l,'answer',{name:iso(q.name)}))+'\n'+iso(q.reply):''].filter(Boolean).join('\n')
}
function story(q){
 if(q.plain)return words(q)
 if(q.sorry)return L('apology')+'\n\n'+words(q)
 const all=[L('scene'),...speech(q),L('jam'),L('fall')]
 if(q.depth)all.push(L('smaller'))
 all.push(words(q))
 if(q.kind===0)all.push(L('know1'))
 if(q.depth>=4)all.push(L('stamp'))
 else if(q.kind===2)all.push(L('claps'),L('document'),L('seal'),L('deed'),L('ink'),L('foot'))
 else all.push(L(q.depth?'gloves':'claps'),L('bird'))
 return all.join('\n\n')
}

// A few brushes. Work in a thousand units, even on the small screen.
let g
function use(ctx,fn){
 const prev=g;g=ctx;g.save();g.lineJoin=g.lineCap='round'
 try{fn()}finally{g.restore();g=prev}
}
function layer(w,h,fn){
 const a=el('canvas');a.width=w;a.height=h
 use(a.getContext('2d'),fn);return a
}
function at(x=0,y=0,s=1,a=0,v=s){g.save();g.translate(x,y);g.rotate(a);g.scale(s,v)}
const up=()=>g.restore(),ink='#182d38',cream='#fff1bf',brass='#e6a340',red='#a41024',teal='#164448'
function paint(p,f,s,w=2){
 if(f){g.fillStyle=f;g.fill(p)}
 if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}
}
function path(d,f,s,w){paint(new Path2D('M'+d),f,s,w)}
function line(d,s=ink,w=3){path(d,null,s,w)}
function oval(x,y,a,b,f,s,w,angle=0){
 let p=new Path2D();p.ellipse(x,y,a,b,angle,0,T);paint(p,f,s,w)
}
function box(x,y,w,h,f){g.fillStyle=f;g.fillRect(x,y,w,h)}
function rect(x,y,w,h,r,f,b,n){
 const p=new Path2D();r=min(w/2,h/2,r)
 p.moveTo(x+r,y);p.arcTo(x+w,y,x+w,y+h,r);p.arcTo(x+w,y+h,x,y+h,r)
 p.arcTo(x,y+h,x,y,r);p.arcTo(x,y,x+w,y,r);p.closePath();paint(p,f,b,n)
}
function stops(a,c){c.forEach((v,i)=>a.addColorStop(i/(c.length-1),v));return a}
const grad=(x,y,u,v,...a)=>stops(g.createLinearGradient(x,y,u,v),a),rad=(x,y,r,...a)=>stops(g.createRadialGradient(x,y,0,x,y,r),a)
const gold=(x,w)=>grad(x,0,x+w,0,'#6b3924','#ffbe3b','#fff2a0','#db8835','#8c4b26','#ffde79')
function bead(x,y,r){
 oval(x,y,r,r,rad(x-r*.35,y-r*.42,r*1.49,'#fffddd','#ffd56e','#a35321','#ffcb55'),'#6e4126',1.3)
}
function shade(blur=0,y=0,color='#18122a80'){g.shadowColor=blur?color:'transparent';g.shadowBlur=blur;g.shadowOffsetY=y}
function drop(x,y,r){
 at(x,y,r/10)
 path('0 -17Q16 3 5 8Q-9 13 -8 1Z','#d1eff8aa','#37475770',1)
 oval(-3,1,2,4,'#fff');up()
}
function grain(w,h,amount){
 const a=g.getImageData(0,0,w,h),p=a.data,r=rng(351)
 for(let j=0;j<p.length;j+=4){
  let v=(r()+r()-1)*amount
  p[j]+=v;p[j+1]+=v;p[j+2]+=v
 }
 g.putImageData(a,0,0)
}
let scenery
function town(){
 if(scenery)return scenery
 return scenery=layer(1000,1250,()=>{
  const r=rng(33651)
  box(0,0,1000,1250,grad(0,0,0,450,'#90b6bf','#ffeed1','#f2c181'))
  for(let i=0;i<70;i++)oval(r()*1000,40+r()*250,52+130*r(),15+r()*36,'#fffbea28')
  // Roofs, chimneys, lit windows and shutters receding up the hill.
  for(let i=0;i<11;i++){
   let w=117+r()*85
   at(i*113-87,95+r()*211,1,r()*.053-.026)
   box(24,-105,28,100,'#935145');box(19,-111,38,13,ink)
   box(0,0,w,727,['#ce9071','#f8cb86','#edd3ae','#d59765'][i%4])
   path('-10 11L25 -73H'+(w-31)+'L'+(w+8)+' 11Z',grad(0,-76,0,10,'#315060','#61747b','#223b49'),ink)
   for(let j=0;j<5;j++)box(28-6*j,-65+j*16,w-60+12*j,3,'#bed5ce63')
   for(let j=0;j<7;j++)for(let k of [0,1]){
    at(w*(.26+k*.48),52+j*96)
    rect(-19,-1,40,65,6,ink,'#ffdb99',5)
    box(-13,7,28,51,r()<.52?'#ffc964':'#68828a')
    box(0,7,3,51,'#654132');box(-14,30,32,4,ink);box(-27,60,54,7,'#faf0cb')
    if(r()<.38)for(let n=0;n<24;n++)oval(r()*44-22,55+r()*12,5,5,r()<.27?'#eb6336':'#31594a')
    up()
   }
   up()
  }
  box(0,0,1000,810,'#e5ecdc29')
  // The stone apron. Reflected windows break at the joints in the paving.
  box(0,754,1000,500,grad(0,739,0,1250,'#6f776d','#b7bbb0','#637e84','#455864'))
  for(let j=0,y=764;y<1260;j++){
   let h=16+4*j,w=h*3.7
   for(let x=-(j%2)*w*.5;x<1100;x+=w){
    rect(x+1,y+1,w-3,h-3,5,['#d3c6ad67','#a6948450','#26445455','#eedcb539'][floor(r()*4)],'#2d393f70',2)
    box(x+6,y+2,w*r(),2,'#ffefbf99')
   }
   y+=h
  }
  for(let j=0;j<1500;j++){
   let x=r()*1000,y=760+r()*490
   box(x,y,r()*76,r()*4,abs((x%227)-86)<30?'#ffdb8277':r()<.6?'#d0fafb39':'#23284522')
  }
  // Rendered ochre, limestone blocks, a projecting cornice.
  shade(16,12)
  rect(110,106,780,692,4,grad(100,0,900,0,'#a47760','#e2b17e','#efc996','#ce9b76','#966958'))
  shade()
  for(let i=0;i<11;i++)for(let j=-1;j<7;j++){
   const x=112+j*141+(i%2)*70,y=130+i*58
   let a=max(113,x),b=min(887,x+141)
   if(b>a+5)rect(a,y,b-a-2,56,4,r()<.5?'#ffefc12a':'#83594b15','#67423b39',2)
  }
  for(let [x,y,w,h] of [[98,91,804,41],[85,83,830,19],[103,742,794,59],[95,732,810,18]]){
   rect(x,y,w,h,4,grad(0,y,0,y+h,'#fff3c5','#daaa7b','#84584d','#563b37'))
  }
  for(let x of [114,845]){
   box(x,130,42,599,grad(x,0,x+42,0,'#98684b','#ffda9b','#d1a16e','#6d463c'))
   for(let i=0;i<7;i++)rect(x-3,136+i*85,48,78,4,'#cf997a56','#885942a8')
  }
  for(let i=0;i<12500;i++){
   let x=r()*787+109,y=r()*680+101
   box(x,y,1+r()**5*6,1+r()*3,i%2?'#62373629':'#fff1be4a')
  }
  for(let side of [0,1]){
   at(side?1000:0,0,side?-1:1,0,1)
   box(0,565,85,212,ink)
   box(0,602,65,144,grad(0,602,0,737,'#ffce72','#d78539'))
   for(let j=0;j<3;j++)box(j*30,592,6,168,ink)
   for(let j=0;j<180;j++)oval(r()*102,705+r()*88,5+r()*7,7,r()<.12?'#ce5241':r()<.5?'#496038':'#243d34')
   if(!side){
    shade(9,10)
    path('-8 412L86 412Q79 495 147 556H-9Z','#e7bb90')
    shade()
    for(let j=0;j<6;j++){
     let b=j*26-9
     const c=j%2?'#f4d3a0':'#ae3930'
     path((j*16-9)+' 411h16Q'+(b+1)+' 525 '+(b+26)+' 551v26q-13 23 -26 0v-26Q'+(b-23)+' 525 '+(j*16-9)+' 411',c,'#5c3a3399',1)
    }
    line('-10 551Q57 565 146 551','#62392e',6)
    line('2 503Q53 552 102 524','#ffe8ad9c',4)
    drop(48,596,7)
   }else{
    box(30,282,5,118,ink);line('0 280H59Q80 307 41 304',ink,8)
    path('5 389L32 348 61 389 53 462 14 462Z','#ffce71',ink,6)
    path('0 394L32 358 66 394Z',ink)
    box(31,394,4,66,ink);bead(33,470,8)
   }
   up()
  }
  for(let side of [0,1]){
   at(side?1000:0,0,side?-1:1,0,1)
   const y=x=>12+x*.58-.00069*x*x
   line('0 12Q250 157 500 129',ink,3)
   for(let i=0;i<10;i++){
    let x=i*51+3
    at(x,y(x),1,Math.atan(.58-.00138*x))
    path('0 0H41L25 '+(38+18*r())+'Z',['#a4292a','#efad3a','#256163','#ffeabc'][(i+side)%4],'#5537356b',1)
    line('3 3H37','#fff7d585',2);up()
   }
   up()
  }
  grain(1000,1250,23)
 })
}
// The lettering is laid out as complete runs. No tracking between Arabic letters.
const serif='Georgia,"Times New Roman",serif',sans='Jost,system-ui,sans-serif'
function fit(s,x,y,w,h,top,font='bold @px '+serif,c=cream,raise=false,one=false){
 if(!s)return
 const a=G.letters(s)
 at(x,y)
 g.direction=G.way(s);g.textAlign='center';g.textBaseline='middle'
 for(let n=top;n>=8;n-=2){
  g.font=font.replace('@',n)
  if(one&&n>10&&g.measureText(s).width>w){
   if(n>42)continue
   const mid=Math.ceil(a.length/2)
   const parts=[a.slice(0,mid).join('').trim(),a.slice(mid).join('').trim()]
   if(parts.some(s=>g.measureText(s).width>w))continue
   if(parts.every(Boolean)){
    up()
    for(let i=0;i<2;i++)fit(parts[i],x,y+(i?1:-1)*n*.59,w,h/2,n,font,c,raise)
    return
   }
  }
  let rows=[],i=0
  while(i<a.length){
   let j=i,gap=-1
   while(j<a.length){
    if(a[j]===' ')gap=j
    if(j>i&&g.measureText(a.slice(i,j+1).join('')).width>w)break
    j++
   }
   if(j<a.length&&gap>i)j=gap
   rows.push(a.slice(i,j).join(''));i=j
   while(a[i]===' ')i++
  }
  if(rows.length*n*1.24>h&&n>10)continue
  rows.forEach((r,i)=>{
   const y=(i-(rows.length-1)/2)*n*1.24
   if(raise){
    g.fillStyle='#051d23';g.fillText(r,1,y+n*.055,w)
    g.fillStyle='#b77b42';g.fillText(r,0,y+n*.029,w)
   }
   g.fillStyle=c;g.fillText(r,0,y,w)
  })
  break
 }
 up()
}
const faces=new Map()
function cached(id,w,h,fn){
 if(!faces.has(id)){
  if(faces.size>=5){let key=faces.keys().next().value;faces.get(key).width=1;faces.delete(key)}
  faces.set(id,layer(w,h,fn))
 }
 return faces.get(id)
}
function screw(x,y,i){
 at(x,y,1,i)
 oval(0,0,14,14,'#081d25','#658077')
 oval(0,-1,11,11,rad(-5,-6,18,'#fff8b0','#c39354','#4e3727','#f7ca79'))
 line('-9 1H9','#fff2ae',3);line('-9 -1H9','#503024',3);up()
}
function plaque(q,poster=false){
 const {name,why,l,reply}=q
 const key=JSON.stringify([l,poster,name,why,reply])
 const a=cached(key,1500,1000,()=>{
  g.scale(2,2);g.translate(375,250)
  const d='-349 -139Q-320 -139 -320 -176H-182Q-128 -176 -94 -211Q0 -247 94 -211Q128 -176 182 -176H320Q320 -139 349 -139V148Q319 148 319 183H117Q0 228 -117 183H-319Q-319 148 -349 148Z'
  shade(23,12)
  path(d,'#0e1719','#271e21',11);shade()
  at(0,-9)
  path(d,grad(-325,-160,302,183,'#356565','#165059','#07343e','#082832'),gold(-346,692),6)
  at(0,0,.963,0,.935);path(d,null,'#e8bd76',3);up()
  at(0,0,.946,0,.905);path(d,null,'#a97d44',1.5);up()
  for(let x of [-298,298])for(let y of [-124,128])screw(x,y,x*.06+y*.13)
  for(let side of [-1,1]){
   at(0,-188,side,0,1)
   line('13 4Q50 4 87 19','#f4c778',2.6)
   for(let j=0;j<4;j++)for(let s of [-1,1]){
    at(25+j*14,3+j*3,1,.24+s*.61)
    path('0 0Q5 -9 17 0Q10 6 0 0',j%2?cream:'#e6a95b');up()
   }
   up()
   at(0,169,side,0,1);line('8 0H82Q100 0 93 -8Q87 -13 84 -6','#e6b871',2);up()
  }
  path('0 -200L6 -190 16 -187 6 -182 0 -172 -6 -182 -16 -187 -6 -190Z',cream)
  bead(0,169,5)
  if(poster){
   const s=tr(l,'title'),i=s.lastIndexOf(' '),lines=[s.slice(0,i),s.slice(i+1)]
   fit(lines[0],0,-59,544,150,122,'bold @px '+serif,cream,true)
   fit(lines[1],0,69,550,191,154,'italic bold @px '+serif,cream,true)
  }else if(reply){
   fit(tr(l,'answer',{name:iso(name)}),0,-109,510,69,30,'500 @px '+sans,cream,true)
   fit(reply,0,35,554,208,89,'bold @px '+serif,cream,true)
  }else{
   fit(tr(l,'here'),0,-128,518,46,35,'italic @px '+serif,cream,true)
  fit(name.toLocaleUpperCase(l?'es':'en'),0,-53,604,100,88,'bold @px '+serif,cream,true,true)
  fit(tr(l,'right').toUpperCase(),0,26,565,62,50,'bold @px '+serif,'#ffda84',true)
   fit(why,0,106,537,112,48,'500 @px '+sans,'#fffcdd',true)
  }
  up()
  drop(276,185,9)
 })
 g.drawImage(a,-375,-250,750,500)
}

// A little touring company.
function umbrella(x,y,s,color,lean){
 at(x,y,s,lean)
 line('0 -12V160q0 22 -14 13',ink,5)
 bead(0,-8,5)
 path('-98 54C-76 -19 73 -19 98 54Q73 37 48 54Q21 39 0 54Q-23 38 -48 54Q-73 39 -98 54Z',color,ink,3)
 path('-98 54Q-78 1 0 0Q-46 6 -48 54Q-77 38 -98 54M0 0Q74 5 98 54Q75 40 48 54Q39 7 0 0','#10192943')
 path('-48 51Q-39 8 0 0L0 51Q-23 36 -48 51','#fff8cc31')
 line('-76 27Q-49 3 -3 2M8 3Q43 15 48 50','#fff4c478',3)
 for(let i of [-91,-52,37,89])oval(i,48,2,4,'#fffabb')
 up()
}
const skin=['#f4bc89','#995635','#cf8053','#edab78','#75422f']
function face(i,x,y,a=0){
 at(x,y,1,a)
 const c=skin[i%5],hair=[ink,'#82502e','#ddd3af','#522c23'][i%4]
 oval(0,-2,36,42,hair)
 oval(-32,5,7,9,c);oval(32,5,7,9,c)
 oval(0,0,32,38,c,'#60342a',2)
 path('-32 2Q-18 -4 -12 -25Q6 -9 33 -11Q26 -48 -12 -38Q-38 -28 -32 2',hair)
 for(let j of [-1,1]){
  oval(15*j,-1,3.3,5,ink);oval(21*j,10,7,4,'#c1393666')
  if(i%3===1)oval(j*15,0,12,12,'#ffefbc24',ink,2.6)
 }
 if(i%3===1)line('-3 0H3',ink,3)
 line('0 -1L-3 8 2 9','#864232',2)
 line('-8 18Q0 24 9 17','#542928',2.5)
 if(i%4===2)path('0 11Q-11 7 -20 19L-3 17 0 14 5 18 21 19Q8 6 0 11',hair)
 if(i%2===0){
  path('-36 -17Q-36 -50 3 -50L34 -29 33 -14Z',i===2?'#a44029':teal,ink,2)
  rect(-38,-24,79,13,6,ink);bead(2,-20,4)
 }
 up()
}
const coats=['#a24031','#e29a28','#2d706d','#383957','#5e3943','#395473','#b56138','#325453','#ac7527']
function person(i,x,y,s,t,clap){
 at(x,y,s,(i%3-1)*.036)
 oval(0,2,60,10,'#16243866')
 for(let j of [-1,1]){
  line(j*17+' -66v54',ink,18)
  oval(j*25,-7,20,8,'#261e28')
 }
 const co=coats[i%9]
 path('-34 -159Q0 -178 35 -159L51 -42Q-7 -32 -50 -43Z',co,ink,3)
 path('-30 -148L-17 -45H-49Z','#131c282d')
 for(let j=0;j<3;j++)bead(0,-105+j*23,3)
 face(i,0,-186,.08*sin(i+2))
 path('-32 -159Q-4 -142 30 -159L32 -142 -13 -133 -24 -94 -36 -103 -26 -143Z',i%2?'#ecb449':'#eee2be',ink,2)
 for(let j of [-1,1]){
  let d=clap?(1-cos(20*t+i*.77))*.5:1
  let hx=j*(11+22*d),hy=-112-(clap?13:0)+j*3
  let arm=(j*30)+' -143q'+(j*21)+' 35 '+j*9+' 47L'+hx+' '+hy
  line(arm,ink,23);line(arm,co,17);oval(hx,hy,11,17,ink,null,0,j*.26)
  line((hx-4)+' '+(hy-9)+'l-1 8','#cead84',2)
 }
 up()
}
// Only the gloves move. Reuse the still crowd during the speech and the long hold.
let listeners,seated
function bystanders(n){
 if(seated!==n){
  if(listeners)listeners.width=1
  listeners=layer(1000,512,()=>{g.translate(0,-738);publicSquare(n,0,false)})
  seated=n
 }
 return listeners
}
function publicSquare(n,t,clap){
 for(let i=0;i<n;i++){
  const row=n===9&&i>=5
  const x=(row?461:497)+(row?(i-6.5)*122:(i-(min(n,5)-1)/2)*113)
  let size=row?1.02:.84,y=row?1213:1017
  person(i,x,y,size,t,clap)
  umbrella(x+(row?36:-36),y-size*286,size*.81,['#355e70','#c44831','#e5af36','#34675a','#693c4d','#d18a33','#224356','#af3b33','#318688'][i],(i%3-1)*.12)
 }
}
function band(t,down){
 for(let j of [0,1]){
  at(j?175:69,j?1131:1042,j?.94:.84)
  oval(0,2,58,9,'#1c293856')
  for(let i of [-1,1]){line(i*17+' -10v-66',ink,23);oval(19*i+6,-7,21,9,ink)}
  path('-48 -54L-38 -166Q0 -191 39 -166L51 -54Z','#244363',ink,4)
  for(let i of [-1,1])for(let k=0;k<4;k++)bead(16*i,-128+k*19,4)
  face(j+2,0,-199,.07*sin(t*3+j))
  path('-33 -216L-40 -269H40L34 -216Z',ink)
  box(-35,-237,70,13,'#ad2828');bead(0,-230,9)
  oval(10,-217,43,7,ink)
  at(7,-111+down*49,1,down*.32)
  if(!j){
   let tube='28 -67Q8 -62 29 -26Q56 47 4 61Q-59 75 -49 21L-41 -35Q-34 -52 -14 -38L14 -5Q27 32 0 37Q-35 42 -21 13L4 -33'
   line(tube,'#643b20',19);line(tube,'#efa934',15);line(tube,'#fff38f',4)
   at(1,-39,1,.6)
   path('-7 10Q-12 -53 -48 -81H45Q13 -51 7 10Z',gold(-43,89),'#7d3c18',3)
   oval(0,-82,49,20,'#914722','#ffda77',6);oval(2,-77,28,12,'#51251a')
   up()
  }else{
   rect(-54,-21,114,80,9,grad(-56,0,61,0,'#8c2929','#e05338','#842323'),ink,4)
   for(let i=0;i<4;i++)line((-53+i*28)+' -19l14 72 14 -72','#f0bf70',3)
   oval(3,-22,56,16,cream,ink,3);line('-53 51Q5 76 59 52',brass,7)
   for(let k of [-1,1])line(52*k+' -45L'+k*14+' '+(-33+k*12*sin(t*16)),'#754026',6)
  }
  for(let i of [-1,1])oval(i*46,j?-42:7,13,15,cream,ink)
  up();up()
 }
}
function hat(){
 path('-54 0L-57 -62Q-13 -81 50 -69L42 1Z',grad(-57,0,51,0,'#192137','#374759','#141e30'),ink,4)
 box(-54,-23,99,20,'#982829')
 oval(-7,-1,82,13,'#192538','#0c1925',3)
 line('-82 0Q-50 9 -4 6','#79838a',3)
 for(let i=0;i<6;i++)oval(34+10*cos(i),-22+11*sin(i),8,8,'#cb2e34')
 bead(34,-22,6)
}
function heron(t,doff,flip,talk,snack,foot=0){
 at(855,1151,1.075)
 oval(-7,4,136,17,'#1e253966')
 for(let j of [-1,1]){
  at(23*j,0,1,j<0?foot*.69:0)
  line('0 -129L-4 -72 0 -12 -45 0M0 -12L21 -5M0 -12L-24 4','#603823',10)
  line('0 -129L-4 -72 0 -12 -45 0M0 -12L21 -5M0 -12L-24 4','#d5852d',6)
  up()
 }
 path('40 -216Q118 -193 141 -71L64 -110Z','#425c6b',ink,4)
 path('6 -250C-53 -260 -75 -173 -39 -104Q15 -62 112 -127Q114 -238 6 -250Z',grad(-66,0,115,0,'#edf1da','#a3b8b8','#507688'),ink,4)
 // The S of the neck stays attached even during the bow.
 const bow=doff*28+(talk?3*sin(t*7):0)
 const neck='0 -213C-46 -262 94 -289 52 -343Q31 -362 -16 '+(-355+bow)
 line(neck,ink,58);line(neck,'#aec0bd',52);line(neck,'#f7f0d7',37)
 path('-23 -231L15 -224 -29 -126 -52 -159Z',cream)
 path('-7 -250Q121 -273 128 -94L64 -76 16 -98 -24 -115Z',teal,ink,4)
 path('8 -244L32 -208 1 -200 16 -183 -26 -130Z','#347470',ink,3)
 for(let j=0;j<4;j++)bead(2,-159+j*15,3.5)
 for(let i=0;i<15;i++){
  let f=i/14
  bead(-47+107*f,-211-21*f+91*sin(f*PI),6.5)
 }
 bead(-21,-112,23);oval(-21,-112,16,16,'#af7228','#ffdc7c',2)
 path('-21 -124L-17 -115 -8 -114 -15 -108 -14 -101 -21 -105 -28 -101 -27 -109 -34 -114 -25 -115Z',cream)
 at(-14,-360+bow,1,-doff*.27+(talk?.025*sin(5*t):0))
 path('29 -23Q56 -32 91 -3L49 -12 96 14 35 2Z',ink)
 oval(0,0,55,41,'#fff5d8',ink,4)
 path('-39 -23Q-9 -57 50 -20L63 -4Q8 -21 -39 -11Z',ink)
 at(-44,3,1,-.145)
 const beak=talk?9*(.5+.5*sin(t*16)):0
 path('9 -14L-115 3 7 6Z','#ffb43e','#643b21',3)
 path('6 5L-112 '+(4+beak)+' 6 19Z','#d78129','#6c3726',2)
 line('-89 0L-6 -9','#ffe78f',2)
 up()
 oval(-23,-6,15,16,'#f8bc42',ink,2)
 oval(-28,-5,6,8,ink);oval(-30,-9,2,2,'white')
 line('-45 3L-54 15M-8 4L16 1',ink,2)
 oval(-39,5,18,18,'#bce9e335',ink,3)

 up()
 const hx=-8+109*step(0,.57,doff),hy=-394-71*sin(PI*doff)+197*doff**2
 if(doff>.005){
  at();g.globalAlpha=step(0,.09,doff)
  line('58 -205Q127 -240 '+(hx+39)+' '+hy,ink,23);up()
 }
 at(hx,hy,.9,.12+doff*.82);hat();up()
 if(snack){
  at(-104,-134)
  rect(-51,-14,120,48,8,'#b77836',ink,3)
  for(let j=0;j<3;j++){
   at(-45+12*j,-j*14)
   path('0 0L42 -39 87 -2V7H0Z','#fbd799','#b76a2d',4)
   line('1 1H85','#528348',6);up()
  }
  up()
 }else if(!doff){
  at(-82,-181,.89,-.15+flip*PI)
  path('-54 -61L56 -57 59 70 -47 64Z','#fff0c1','#71472b',3)
  oval(0,-39,10,10,'#ab2c25')
  for(let i=0;i<6;i++)box(-32,-18+i*11,i===5?30:67,3,'#785a49')
  up()
 }
 path('65 -229Q105 -205 66 -174Q47 -151 -68 -159Q-30 -178 -12 -206Z','#738e99',ink,4)
 for(let j=0;j<4;j++)line((-55+j*29)+' -164q32 -9 39 -30','#c6d7ce',4)
 up()
}
function pigeon(t,f){
 if(f<=0)return
 at(504+595*(1-f),173-245*(1-f)-59*sin(PI*f),.82,.05*sin(t*3))
 const flap=f<1?sin(41*f)*(1-f):0
 for(let j of [-1,1])line(j*15+' -40v32l-14 5','#a94729',6)
 path('35 -69L111 -39 44 -31Z',ink)
 oval(0,-55,62,39,'#91a8ae',ink,3,-.23)
 oval(-37,-76,29,41,grad(-61,-98,-27,-48,'#233847','#35786e','#774767'),ink,2)
 at(-46+5*cos(3*t),-109,1,.17*sin(4*t))
 oval(0,0,27,26,'#34495a',ink,3);path('-23 -2L-47 7 -20 8Z',brass,ink,2)
 bead(-11,-5,7);oval(-13,-5,3.5,4,ink);up()
 at(-13,-57,1,-.44-1.39*abs(flap))
 path('0 4Q15 -46 94 4Q9 39 0 4Z','#a2b4b7',ink,3)
 line('40 -13L29 15M56 -10L46 13',ink,7);up();up()
}

function velvet(){
 return cached('cloth',432,540,()=>{
  const edge=x=>490+11*cos(x*.081)+5*sin(x*.138)
  const p=new Path2D()
  p.moveTo(14,29);p.lineTo(409,29);p.lineTo(419,edge(419))
  for(let x=419;x>=14;x--)p.lineTo(x,edge(x))
  p.closePath()
  shade(10,8);paint(p,'#62091b');shade()
  at();g.clip(p)
  box(0,0,432,529,'#ae1222')
  for(let j=0;j<10;j++){
   let x=j*43-3
   at(x,0,1,.013*sin(j))
   box(-3,0,48,525,grad(-3,0,45,0,'#710818','#b20f22','#ed3534','#b51221','#880719','#53081a'))
   line('12 35Q18 129 18 475','#ff8e6647',3)
   up()
  }
  box(0,0,432,520,grad(0,0,0,522,'#260422ae','#9200090a','#780f1a11','#35011b58'))
  for(let n of [11,22]){
   g.beginPath()
   for(let x=12;x<420;x++)g.lineTo(x,edge(x)-n)
   g.strokeStyle=n===11?'#fec367':'#cc9039';g.lineWidth=n===11?6:2;g.stroke()
  }
  up()
  for(let x=21;x<411;x+=14)line(x+' '+edge(x)+'v12',brass,4)
  for(let j=0;j<9;j++){
   let x=28+46*j
   oval(x,27,6,13,null,'#cc9444',5);bead(x,38,5)
  }
  for(let j=0;j<3;j++){
   let x=12+133*j
   path(x+' 38h142q-70 97 -142 0Z',grad(0,35,0,89,'#650c1d','#cd1b29','#8a0a1b'),'#e9ac51',3)
   line(x+' 42q75 59 140 -3','#ff574e84',4)
  }
 })
}
function drape(x,y,s,side,fold,fall=0){
 if(fall>=1)return
 const width=.99-.85*fold
 const snag=step(0,.16,fall),free=K((fall-.36)/.64)
 const swing=snag*(.38+.065*sin(fall*21))+.85*free
 at(x+side*(391+free*46)*s,y-253*s+1550*free*free,-side*s*width,swing,s*(1-.18*free))
 g.drawImage(velvet(),-12,-20,432,540);up()
}
function rod(x,y,s){
 at(x,y,s)
 rect(-411,-259,822,13,5,grad(0,-259,0,-246,'#ffe28c','#b97a30','#6c3d2b'))
 for(let j of [-1,1]){bead(j*418,-252,14);bead(j*393,-252,8)}
 up()
}
function rope(y,x,b){
 const end=561+b
 line(x+' '+y+'Q917 '+(y+14)+' 912 '+end,'#5c311f',10)
 line(x+' '+y+'Q917 '+(y+14)+' 912 '+end,'#edb955',6)
 for(let i=0;i<6;i++)line((904+3*i)+' '+(end+34)+'l'+(i*3-8)+' 46',i%2?'#a35a25':'#ffcb59',5)
 oval(912,end+17,21,28,null,'#713e20',12);oval(912,end+17,21,28,null,'#ffce62',7);bead(912,end+45,12)
}
function seal(x,y,s,mark=true){
 at(x,y,s,-.17)
 for(let j=0;j<34;j++){g.rotate(T/34);oval(0,82,12,13,'#a52025')}
 oval(0,0,88,88,'#b32b2a','#7a1a1c',4)
 oval(0,0,74,74,null,'#f7905e',4)
 if(!mark){up();return}
 line('-2 52L0 3 -42 -37M1 2L-1 -56M1 3L39 -35M0 6L23 22','#641920',10)
 line('-5 51L-3 1 -44 -38M-2 0L-4 -56M-2 1L36 -35M-2 8L21 23','#f58b58',4);up()
}
function certificate(q){
 const {l,name,why}=q
 return cached('cert'+JSON.stringify([l,name,why]),1500,1950,()=>{
  g.scale(1.5,1.5)
  box(0,0,1000,1300,'#fff8df')
  for(let m of [32,42,59])rect(m,m,1000-2*m,1300-2*m,4,null,m===42?'#b68743':teal,m===32?8:3)
  for(let x of [76,924])for(let y of [76,1224]){
   at(x,y,1,.785);rect(-26,-26,52,52,3,teal);bead(0,0,12);up()
  }
  fit(tr(l,'seal').toUpperCase(),500,161,770,65,38,'600 @px '+sans,teal)
  fit(tr(l,'deed'),500,273,820,151,110,'italic bold @px '+serif,teal)
  line('201 355H455M545 355H799','#b78a4a',4)
  for(let j of [-1,0,1])bead(500+j*25,355,j?5:11)
  fit(name,500,504,817,205,140,'bold @px '+serif,ink)
  fit(tr(l,'right'),500,665,799,108,81,'bold @px '+serif,teal)
  fit(why,500,830,788,211,64,'500 @px '+sans,ink)
  fit(tr(l,'ink'),383,1033,555,99,42,'italic @px '+serif,ink)
  fit(tr(l,'foot'),383,1107,550,69,35,'italic @px '+serif,teal)
  seal(763,1069,1.23)
 })
}
function card(q){
 const {l,name,why,reply,sorry}=q
 return cached('paper'+JSON.stringify([l,name,why,reply,sorry]),1000,1250,()=>{
  box(0,0,1000,1250,'#fffaf0')
  const font='500 @px '+sans
  fit(name,500,282,845,210,108,font,ink)
  fit(tr(l,'title'),500,443,835,105,77,font,ink)
 fit(why,500,reply?630:681,843,reply?246:320,69,font,ink)
 if(sorry)fit(tr(l,'sorry'),500,reply?815:1008,843,94,65,font,ink)
 if(reply){
  fit(tr(l,'inReply'),500,901,843,60,40,font,teal)
  fit(reply,500,1073,843,244,65,font,ink)
 }
 })
}
function ceremony(q,t,pull=0,still=false,air=t){
 if(q.plain){g.drawImage(card(q),0,0);return}
 if(still)t=t<2?0:t<3.1?2.3:t<5.5?4.1:t<8?6:12
 const r=q.depth,tiny=r>=4,n=[9,5,3,1,0][min(4,r)],soft=q.sorry,
  first=step(2.8,4.05,t),last=K((t-4.19)/1.15),bow=step(.36,2.7,t),
  open=soft?step(1.75,4.05,t):first,
  flight=step(7.25,8.49,t),clap=!soft&&!still&&t>5.42&&t<7.9
 g.drawImage(town(),0,0)
 let z=1,y=412
 if(r){
  // Keep each earlier casting above the next one, including the stamp.
  const sizes=[1,.68,.46,.31,.19,.16,.135,.115].slice(0,r+1)
  const unit=(578-14*r)/sizes.reduce((sum,a)=>sum+490*a,0)
  let top=138
  for(let i=0;i<=r;i++){
   z=sizes[i]*unit;y=top+255*z
   if(i<r){at(500,y,z);plaque(q);up()}
   top+=490*z+14
  }
 }
 if(q.kind===2){
  at(500,y,.84);plaque({...q,reply:''});up()
 }else{
  at(500,y,z);plaque(q);up()
 }
 const stuck=step(1.1,2,t)-step(2.5,3.35,t)
 const shift=soft?0:max(pull,stuck)
 const yy=y+shift*6
 rod(500,y,z)
 drape(500,yy,z,-1,open)
 drape(500,yy,z,1,soft?open:.2*step(3.97,4.2,t),soft?0:last)
 if(!soft&&last>.36){
  const dt=t-4.604
  at(500+391*z,y-252*z,z,still?0:.85*cos(13*dt)*exp(-2.4*dt))
  oval(0,5,7,14,null,'#6e391e',7)
  oval(0,5,7,14,null,'#ffdc77',4)
  bead(0,20,5);up()
 }
 if(!soft&&last<1)rope(y-251*z,500+414*z,shift*105+first*39)
 if(!tiny){
  if(!r)band(still||soft?0:air,soft?bow:0)
  if(clap)publicSquare(n,t,true)
  else g.drawImage(bystanders(n),0,738)
 }
 const turnAt=q.kind<0?(q.l?5.3:3.2):2.95
 const turn=t>=2?1:step(turnAt,turnAt+.56,air)
 heron(still?0:air,soft?bow:0,soft?1:1-turn,!soft&&t<2&&!still,tiny)
 if(!soft){
  if(r&&!tiny){
   const size=.72
   at(500-504*size,138-173*size+14,size)
   pigeon(still?0:t,flight);up()
  }else if(!tiny&&q.kind!==2)pigeon(still?0:t,flight)
  if(tiny){
   line('587 140Q689 266 659 555','#7b421d',6)
   at(651,594,1,.42)
   rect(-9,50,18,122,8,ink);oval(0,0,63,63,'#b0eef838',ink,13);oval(0,0,64,64,null,brass,5)
   line('-44 -10Q-42 -34 -17 -41','white',5);up()
  }
 }
 if(!still){
  let random=rng(371)
  for(let j=0;j<56;j++){
   let y=(random()*1250+air*(278+random()*133))%1250,x=random()*1060-y*.07
   if(y<150||x<114||x>890||y>744)line(x+' '+y+'l-2 14','#fffde981',2)
  }
  drop(50,590+132*((air*.57)%1)**3,5)
 }
 if(soft&&t>2.7){
  at();g.globalAlpha=step(2.7,4.52,t)
  box(0,0,1000,1250,grad(0,0,0,1250,'#243a40','#10262c'))
  at(500,412+110*step(2.7,4.52,t),1.11);plaque(q);up()
  fit(tr(q.l,'sorry'),500,908,832,156,82,'italic @px '+serif,cream)
  up()
 }
 if(q.kind===2&&t>5){
  let f=step(5,6.6,t)
  at(500,634+1250*(1-f),.88,-.12*(1-f))
  shade(34,12);g.drawImage(certificate(q),-500,-650,1000,1300);shade()
  if(t<7.75)seal(263,419,1.23,false)
  if(t>6.68&&t<8.68&&!still){
   const lift=1-step(6.68,7.75,t)+step(7.98,8.68,t)
   at(263+470*lift,419-173*lift,1.23,-.17+.32*lift)
   const toes='-2 52L0 3 -42 -37M1 2L-1 -56M1 3L39 -35M0 6L23 22M0 3L91 102 320 152'
   line(toes,ink,16);line(toes,'#db8f33',10);line(toes,'#f9cb77',3)
   up()
  }
  up()
 }
}
function poster(ctx,l,plain){
 use(ctx,()=>{
  g.setTransform(g.canvas.width/1200,0,0,g.canvas.height/630,0,0)
  if(plain){
   box(0,0,1200,630,'#fbf4df');box(147,102,906,430,'#d8c6a5');box(150,105,900,424,'#fffcf3')
   fit(tr(l,'title'),600,318,780,210,104,'500 @px '+sans,ink);return
  }
  at(0,-119,1.2);g.drawImage(town(),0,0);up()
  at(600,339,1.22);plaque({l},true);up()
  rod(600,333,1.2)
  for(let j of [-1,1])drape(600,332,1.2,j,.955)
  at(522,-45,.74);pigeon(0,1);up()
 })
}
function movie(ctx,t,plan){
 const q=plan.c
 use(ctx,()=>{
  g.setTransform(g.canvas.width/1000,0,0,g.canvas.height/1250,0,0)
  ceremony(q,t,0,plan.still)
  if(!q.plain&&!q.sorry&&q.kind!==2&&t>9.1){
   at()
   g.globalAlpha=plan.still?1:step(9.1,9.7,t)
   box(0,0,1000,1250,grad(0,0,0,1250,'#243a40','#10262c'))
   at(500,606,1.32);plaque(q);up()
   up()
  }
 })
}

// The square has no microphones. Felt on brass, leather on leather, a wet rope.
let ac=null,on=false,retry=false,watch
const rate=48000
function audioBuffer(n){
 const length=round(n*rate)
 try{return new AudioBuffer({numberOfChannels:1,length,sampleRate:rate})}
 catch{return new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate).createBuffer(1,length,rate)}
}
function soundInto(a,start,k){
 const r=rng(772+k)
 function add(at,d,fn){
  let j=round((start+at)*rate),low=0
  for(let i=0;i<d*rate&&i+j<a.length;i++){
   let v=r()*2-1;low+=.19*(v-low)
   const t=i/rate,u=t/d
   a[i+j]+=fn(t,u,v,low)*min(1,i/36,(1-u)*40)
  }
 }
 if(k===0){
  add(0,4,(t,u,v,l)=>.034*l)
  for(let i=0;i<155;i++){
   const f=370+r()*1700,w=.018+.044*r()
   add(r()*3.93,.068,(t,u,v,l)=>w*(sin(T*f*t)+l*2)*exp(-u*10))
  }
 }else if(k===1){
  for(let at of [0,.25])add(at,.19,(t,u,v,l)=>.125*sin(PI*u)*(.42*sin(T*(139-37*u)*t)+l*2+v*.17))
 }else if(k===2){
  add(0,.37,(t,u,v,l)=>.084*sin(PI*u)*(.6*l+sin(1170*t+2*sin(t*90))))
  add(.3,.16,(t,u,v,l)=>.18*(sin(916*t)+l)*exp(-8*u))
 }else if(k===3){
  for(let j of [0,.13,.28,.44,.63])add(j,.2,(t,u,v,l)=>.09*(v*.41+l+sin((3800-j*2400)*t)*.3)*exp(-6*u))
  add(.87,.57,(t,u,v,l)=>.146*(l+.35*sin(t*297))*sin(PI*u))
 }else if(k===4){
  add(0,1.93,(t,u,v,l)=>{
   let p=T*(116.54*t-2.38*(1-exp(-14*t)))+.061*sin(t*32)
   return .111*step(0,.17,u)*(1-step(.72,1,u))*(sin(p)+.74*sin(p*2)+.39*sin(p*3)+.21*sin(p*4)+.14*sin(p*5)+l*.18)
  })
 }else if(k===5){
  for(let i=0;i<9;i++)for(let at=.28*r();at<2.48;at+=.25+r()*.21){
   const f=180+340*r()
   add(at,.114,(t,u,v,l)=>.124*exp(-u*6)*(2*l+v*.32+.44*sin(T*t*f)))
  }
 }else if(k===6){
  for(let i=0;i<5;i++)add(i*.14,.17,(t,u,v,l)=>.099*l*sin(u*PI)**2)
  add(.72,.29,(t,u,v,l)=>.096*exp(-6*u)*(l+sin(t*2335)+.5*sin(t*3092)))
 }else add(0,.23,(t,u,v,l)=>.22*exp(-u*7)*(l+sin(t*524)))
}
function events(q){
 const list=[[.5,1],[1.68,2],[4.03,3]]
 if(!q.depth)list.push([5.34,4])
 if(q.depth<4)list.push([5.42,5],[q.kind===2?7.75:7.48,q.kind===2?7:6])
 return list
}
function track(q){
 const b=audioBuffer(seconds),a=b.getChannelData(0)
 if(!q.plain&&!q.sorry){
  for(let i=0;i<seconds;i+=4)soundInto(a,i,0)
  for(const [t,k] of events(q))soundInto(a,t,k)
  for(let i=0;i<a.length;i++)a[i]=.94*Math.tanh(a[i]*1.35)*min(1,(a.length-i)/24000)
 }
 return b
}
function labelSound(){
 S.textContent=L(retry?'retry':on?'on':'off');S.setAttribute('aria-pressed',String(on))
}
function hush(){
 clearTimeout(watch);G.close(ac);ac=null;G.loud(false)
}
function failSound(a){
 if(a&&a!==ac)return
 hush();on=false;retry=true;labelSound();if(!job)dropFile()
}
function noise(k){
 if(!ac||!on||away||job||q.plain||q.sorry)return
 try{
  const b=ac.createBufferSource()
  b.buffer=ac.createBuffer(1,round(rate*[4,.5,.6,1.5,2,2.7,1.1,.3][k]),rate)
  soundInto(b.buffer.getChannelData(0),0,k)
  b.loop=k===0;b.connect(ac.destination);b.start()
 }catch{failSound(ac)}
}
function listen(){
 if(!on||away||job||ac||q.plain||q.sorry)return
 let a
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  const t=a.currentTime
  a.onstatechange=()=>{if(ac===a&&(a.state==='interrupted'||a.state==='closed'||a.state==='suspended'&&a.currentTime>t))failSound(a)}
  const s=a.createBufferSource();s.buffer=a.createBuffer(1,1,a.sampleRate);s.connect(a.destination);s.start()
  a.resume().catch(()=>failSound(a));noise(0)
  watch=setTimeout(()=>{if(ac===a&&(a.state!=='running'||a.currentTime<=t))failSound(a)},1500)
 }catch{failSound(a)}
}
function wakeSound(e){
 if(!e.isTrusted||!on||ac||blocked()||paused||e.target.closest?.('#sound,#film,#send,#status'))return
 if(e.type==='keydown'&&!['Enter',' '].includes(e.key))return
 listen()
}
for(const k of ['click','pointerup','touchend','keydown'])document.addEventListener(k,wakeSound,{capture:true,passive:true})
S.onclick=()=>{
 if(job||away||G.reading())return
 on=!on;retry=false;hush();dropFile();labelSound()
 if(on)listen()
}

let data,q,here,demo=true,mine=false,index=0,away=false,job=null,prepared,file,
 I=$('#status'),B=$('#link'),phase='',age=0,elapsed=0,raf=0,last=0,drag=null,pull=0,
 paused=false,said=-1,failedSave=false,choice=false,owner='',editing=false
const more=$('#more'),announce=s=>set('#live',s),blocked=()=>away||job||G.reading()
function put(parent,tag,s='',id='',cls=''){
 const e=el(tag);e.textContent=s;if(id)e.id=id;if(cls)e.className=cls
 parent.append(e);return e
}
const row=p=>put(p,'div','','','row')
function btn(p,key,fn,cls='',id=key){
 const a=put(p,'button',L(key),id,cls)
 a.type='button';a.onclick=()=>{if(!blocked()&&a.isConnected)fn(a)}
 return a
}
function support(p,yes){
 if(!!p.querySelector('a')===yes)return
 p.replaceChildren()
 if(yes){p.append(L('safe')+' ');put(p,'a',L('help')).href='/awake/'}
}
function big(message,label='view'){
 release()
 G.bigger(message)
 const d=$('#bigger'),w=$('#giftWords')
 if(!d.dataset.fit){G.fit(d);d.dataset.fit='1'}
 d.setAttribute('aria-label',L(label));d.removeAttribute('aria-describedby')
 d.querySelector('button').textContent=L('close')
 w.focus({preventScroll:true});w.scrollTop=d.scrollTop=0
 d.onclose=()=>{last=now();draw()}
}
const translations=new Map(['show','copy','press','copied'].map(k=>dict.get(k)))
const observer=new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let a of e.childNodes)
  if(a.nodeType===3&&translations.has(a.data))a.data=translations.get(a.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
})
function clearShare(){
 observer.disconnect()
 let a=I.cloneNode(false),b=B.cloneNode(false)
 I.replaceWith(a);B.replaceWith(b);I=a;B=b
 B.hidden=true;B.value='';B.setAttribute('aria-label',L('box'))
 observer.observe(I,{subtree:true,childList:true})
}
function dropFile(){file=prepared=null;F.textContent=L('film')}
$('#send').onclick=()=>{
 if(blocked()||demo||post.hidden)return
 clearShare();G.send(link(data),{info:I,box:B})
}
function showPost(){
 if(demo||index!==data[2].length-1)return
 post.hidden=false;set('#send',L('send'))
 if(data[2].length>1&&iron())put(more,'p',L(q.plain?'simpleFilm':'latest'),'','small')
 if(failedSave)put(more,'p',L('saveLink'))
 if(link(data).length>2000)put(more,'p',L('long'))
}
function clearDesk(keep=false){
 W.replaceChildren();more.replaceChildren();set('#notice','');announce('')
 post.hidden=true;P.hidden=true;$('#lens').hidden=true;if(!keep)clearShare()
}
function focus(){
 $('h1').focus({preventScroll:true});scrollTo(0,0)
}
function pullLabel(){
 const k=phase==='stuck'?'more':'pull'
 P.setAttribute('aria-label',L(k));set('#handle',L(k))
}
function waiting(){
 const lines=speech(q)
 let i=0,t=age
 while(i<lines.length-1&&t>max(2.64,G.letters(lines[i]).length*.073)){
  t-=max(2.64,G.letters(lines[i]).length*.073);i++
 }
 if(i===said)return
 said=i;set('#speech',lines[i])
 if(i===(q.request&&!q.reply?2:1))noise(1)
}
function pause(button){
 paused=!paused;button.textContent=L(paused?'resume':'pause')
 last=now()
 if(paused)hush()
 else{listen();draw()}
}
function play(focusPage=false){
 release();clearDesk();dropFile()
 age=elapsed=0;last=now();paused=false;said=-1;pull=0
 phase=q.plain?'done':q.sorry?'running':'waiting'
 document.body.className=q.plain?'plain':''
 document.title=L('title');document.documentElement.lang=lang?'es':'en'
 const key=q.kind===2?'deedFor':q.kind===1?'againFor':'answer'
 const heading=q.plain?q.name:q.kind<0?L('title'):L(key,{name:iso(q.name)})
 set('h1',heading)
 if(q.kind>=0&&!q.plain)document.title=heading
 $('#art').hidden=q.plain
 S.hidden=q.plain||q.sorry
 if(S.hidden){hush();on=retry=false}
 labelSound()
 const paper=$('#paper')
 paper.replaceChildren();document.body.classList.remove('hasPaper')
 if(q.kind===2&&!q.plain){
  const c=el('canvas');c.width=1500;c.height=1950
  c.getContext('2d').drawImage(certificate(q),0,0)
  paper.append(c);document.body.classList.add('hasPaper')
 }
 if(q.plain){finish();if(focusPage)focus();return}
 if(focusPage)focus()
 C.setAttribute('aria-label',L(q.sorry?'apology':'scene'))
 if(q.sorry){
  if(calm.matches){finish();return}
  announce(L('apology'))
 }else{
  const a=put(W,'p','','speech','speech')
  a.setAttribute('role','status');a.setAttribute('aria-atomic','true')
  if(calm.matches)a.textContent=speech(q).join('\n')
  else waiting()
  const r=row(W)
  r.classList.add('cue')
  btn(r,'pull',tapPull,'primary','handle')
  P.hidden=false;pullLabel()
  if(demo)btn(r,'make',()=>maker())
  W.prepend(r)
 }
 const r=row(more)
 if(!calm.matches)btn(r,'pause',pause,'minor')
 btn(r,'read',()=>big(story(q),'read'),'minor')
 if(mine&&!demo){
  showPost()
  if(q.kind===-1||q.kind===3)btn(row(more),'edit',()=>maker(q.kind===3,true),'minor')
 }
 draw()
}
function finish(){
 const active=document.activeElement
 const moveFocus=W.contains(active)||more.contains(active)||active===P
 phase='done';elapsed=seconds;paused=false;release()
 clearDesk(true)
 const quiet=q.sorry||q.plain
 document.body.classList.add('finished')
 if(q.plain)set('h1',q.name)
 else{
  set('h1',q.reply?L('answer',{name:iso(q.name)}):iso(q.name)+' '+L('right'))
  if(q.reply)put(W,'p',q.why,'','context').dir='auto'
  put(W,'p',q.reply||q.why,'','inscription').dir='auto'
 }
 if(q.plain){
  const a=put(W,'div','','','card')
  put(a,'p',L('title'))
  put(a,'p',q.why).dir='auto'
  if(q.sorry)put(a,'p',L('sorry'))
  if(q.reply){
   put(a,'p',L('inReply'),'','small')
   put(a,'p',q.reply).dir='auto'
  }
  support(put(W,'div'),q.danger)
 }else{
  C.setAttribute('aria-label',words(q))
  if(q.sorry){
   put(W,'p',L('sorry'),'','quote')
  }else{
   const k=q.kind===2?'document':q.depth>=4?'stamp':'bird'
   put(W,'p',L(k),'','speech')
   if(q.kind===2)btn(row(W),'print',()=>window.print(),'primary')
   if(q.depth)btn(row(W),'glass',()=>big(words(q)),'primary')
   if(q.depth>=4){
    const lens=$('#lens')
    lens.hidden=false;lens.setAttribute('aria-label',L('glass'))
    lens.onclick=()=>{if(!blocked())big(words(q))}
   }
  }
  announce(words(q)+' '+(quiet?'':L(q.kind===2?'document':q.depth>=4?'stamp':'bird')))
 }
 if(demo)btn(row(W),'make',()=>maker(),'primary')
 else{
  if(mine||!quiet)showPost()
  set('#privacy',L(quiet&&!iron()?'privacyCard':'privacy'))
  if(!mine&&data[2].length<32){
   const r=row(mine?more:W)
   if(quiet)btn(r,'quietReply',()=>maker(true),'minor')
   else btn(r,'reply',answers,'primary')
  }
  if(mine&&(q.kind===-1||q.kind===3))btn(row(more),'edit',()=>maker(q.kind===3,true),'minor')
 }
 let r=row(more)
 if(!q.plain){
  btn(r,'repeat',()=>play(true),'minor')
  btn(r,'read',()=>big(story(q),'read'),'minor')
 }
 if(!q.depth)btn(r,'view',()=>big(words(q)),'minor')
 // The wall has its own buttons once there's a wall.
 if(!demo&&data[2].length>1&&iron()){
  r=row(more)
  if(!quiet&&hasSpace())btn(r,'new',()=>maker(),'minor')
  btn(r,'wall',archive,'minor')
  if(!quiet){btn(r,'start',fresh,'minor');joinUI()}
 }else if(!demo&&!quiet&&hasSpace())btn(row(more),'new',()=>maker(),'minor')
 if(moveFocus)focus()
 draw()
}
function hasSpace(){return data[2].length<32&&data[2].filter(physical).length<8}
function answers(){
 clearDesk()
 put(W,'p',L('answer',{name:iso(q.name)}),'','context')
 put(W,'p',q.why,'','inscription').dir='auto'
 put(W,'p',L('respond'),'','speech')
 const a=row(W)
 for(const [k,key] of ['first','again','writing'].entries()){
  if(k===1&&!hasSpace())continue
  btn(a,key,()=>commit([uid(),q.id,k,''],false))
 }
 btn(a,'own',()=>maker(true))
 btn(row(more),'cancel',finish,'minor')
 a.querySelector('button').focus()
}
function fresh(){
 try{history.pushState(null,'',lang?'/es/youwereright/':'/youwereright/');load();focus()}
 catch{location.assign(lang?'/es/youwereright/':'/youwereright/')}
}
function archive(){
 const gallery=$('#gallery');gallery.replaceChildren()
 set('#wallTitle',L('wall'));set('#closeWall',L('close'))
 data[2].forEach((r,i)=>{
  const a=scene(data,i),b=put(gallery,'button')
  b.type='button'
  b.setAttribute('aria-label',words(a)+(a.request&&!a.reply?' '+a.request:''))
  if(a.plain||a.sorry){b.className='letter';b.textContent=words(a)}
  else{
   const c=put(b,'canvas');c.width=360;c.height=240;c.setAttribute('aria-hidden','true')
   use(c.getContext('2d'),()=>{
    if(a.kind===2)g.drawImage(certificate(a),90,3,180,234)
    else{at(180,120,.49-.045*a.depth);plaque(a);up()}
   })
   const caption=put(b,'span',[iso(a.name),iso(a.why),a.request&&iso(a.request)].filter(Boolean).join('\n'))
   caption.dir='auto'
  }
  b.onclick=()=>{
   A.close();index=i;q=a;mine=r[0]===owner&&i===data[2].length-1
   play(true)
  }
 })
 A.showModal();A.scrollTop=0
}
G.fit(A);$('#closeWall').onclick=()=>A.close()
A.onclose=()=>{last=now();draw()}
function joinUI(){
 const open=btn(row(more),'join',()=>{
  f.hidden=!f.hidden;open.setAttribute('aria-expanded',String(!f.hidden))
  if(!f.hidden)other.focus();else other.value=''
 },'minor')
 const f=put(more,'form','','joinBox')
 f.hidden=true;open.setAttribute('aria-expanded','false');open.setAttribute('aria-controls',f.id)
 const label=put(f,'label',L('paste')),other=put(label,'textarea','','other')
 other.rows=2;other.spellcheck=false;other.autocomplete='off';other.dir='ltr'
 const error=put(f,'p');error.setAttribute('role','alert')
 const submit=put(f,'button',L('combine'));submit.type='submit'
 f.onsubmit=e=>{
  e.preventDefault()
  if(blocked())return
  let x
  try{x=combine(data,paste(other.value))}
  catch(k){error.textContent=L(['full','same','conflict'].includes(k)?k:'badLink');return}
  enter(x,'');finish();set('#notice',L('joined'))
 }
}
const field=$('#line'),nick=$('#name'),sorry=$('#sorry'),quiet=$('#quiet')
let custom=false
function maker(reply=false,edit=false){
 release();hush()
 custom=reply;editing=edit
 const r=data[2][index]
 nick.value=edit&&!reply?q.name:''
 field.value=edit?(reply?r[3]:q.why):''
 sorry.checked=edit&&!reply&&q.sorry
 choice=edit&&(reply?r[2]===4:r[3]>=2)
 $('#nameBox').hidden=$('#sorryBox').hidden=reply
 $('#quietBox').hidden=false
 set('#ask',L(reply?'answer':'whose',{name:iso(q.name)}));set('#nameBox span',L('name'))
 set('#topic',L(reply?'say':'topic'));set('#sorryBox span',L('sorry'))
 set('#quietBox span',L('card'));set('#go',L('go'));set('#cancel',L('cancel'))
 typing()
 D.showModal();D.scrollTop=0
 ;(reply?field:nick).focus()
}
function typing(){
 set('#error','')
 for(const a of [nick,field])a.removeAttribute('aria-invalid')
 const level=max(tone(field.value.slice(0,960)),custom?0:tone(nick.value.slice(0,960)))
 const forced=!!level||custom&&(q.plain&&!editing||q.sorry)
 quiet.checked=forced||choice;quiet.disabled=forced
 set('#soft',forced?L('auto'):'')
 support($('#help'),level===2)
}
for(const e of [nick,field]){
 e.oninput=v=>{if(!v.isComposing)typing()}
 e.oncompositionend=typing
}
quiet.onchange=()=>{choice=quiet.checked;typing()}
G.fit(D)
$('#cancel').onclick=()=>D.close()
D.onclose=()=>{
 if(D.open)return
 nick.value=field.value='';$('#help').replaceChildren()
 last=now();draw()
}
D.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 if(!D.open||job||away)return
 function warn(s,a){
  set('#error',L(s));a.setAttribute('aria-invalid','true');a.focus()
  $('#error').scrollIntoView({block:'nearest'})
 }
 const n=clean(nick.value.slice(0,961)),s=clean(field.value.slice(0,961))
 if(!custom&&(nick.value.length>960||!valid(n,16)))return warn('invalid',nick)
 if(field.value.length>960||!valid(s,60))return warn('line',field)
 let id=editing?data[2][index][0]:uid()
 const r=custom?[id,q.id,choice||q.sorry||q.plain&&!editing?4:3,s]:[id,n,s,2*Number(choice)+Number(sorry.checked)]
 commit(r,editing)
}
function commit(r,edit){
 const rows=demo?[]:data[2].slice()
 if(edit)rows.pop()
 const x=[1,lang,[...rows,r]]
 try{check(x)}catch{
  set(D.open?'#error':'#notice',L(D.open?'short':'full'));return
 }
 if(D.open)D.close()
 enter(x,r[0])
}
function enter(x,who){
 data=x;lang=x[1];demo=false;owner=who;mine=!!owner
 set('#privacy',L('privacy'))
 index=x[2].length-1;q=scene(x)
 try{history.pushState({owner},'','#'+G.write(x));here=location.href;failedSave=false}
 catch{failedSave=true}
 set('#bad','');play(true)
 if(!q.plain&&!q.sorry)listen()
}

// The cord can be pulled right through the speech. The catch holds between taps.
function release(){
 if(drag){let id=drag.id;drag=null;try{P.releasePointerCapture(id)}catch{}}
 pull=0
}
function jam(){
 phase='stuck';paused=false;last=now()
 noise(2);pullLabel()
 set('#speech',L('stuck'))
 if($('#pause'))$('#pause').textContent=L('pause')
 draw()
}
function reveal(){
 release();paused=false;phase='running';elapsed=2.64;last=now()
 P.hidden=true;$('#handle').hidden=true
 if($('#pause'))$('#pause').textContent=L('pause')
 if(calm.matches){finish();return}
 set('#speech',L('fall'));C.setAttribute('aria-label',L('fall'))
 draw()
}
function tapPull(){
 if(blocked())return
 listen()
 if(phase==='waiting')jam()
 else if(phase==='stuck')reveal()
}
let lastTouch=-1
P.onpointerdown=e=>{
 if(blocked()||drag||e.button||!e.isPrimary||!['waiting','stuck'].includes(phase))return
 try{P.setPointerCapture(e.pointerId)}catch{return}
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,stuck:phase==='stuck',dist:0}
}
function pullMove(e){
 if(!drag||drag.id!==e.pointerId||blocked())return
 const d=drag,x=e.clientX-d.x,y=e.clientY-d.y
 if(abs(x)>max(70,abs(y)*1.5)||y< -44){release();draw();return}
 d.dist=max(d.dist,y)
 const h=max(28,min(54,C.getBoundingClientRect().height*.113))
 pull=K(y/h)
 if(phase==='waiting'&&y>=h*.77)jam()
 if(y>=h*(d.stuck?.52:1.75)){lastTouch=now();reveal();return}
 draw()
}
P.onpointermove=pullMove
P.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const d=drag;lastTouch=now()
 pullMove(e)
 if(!drag)return
 release();listen()
 if(d.stuck||phase==='waiting')tapPull()
 else draw()
}
P.onlostpointercapture=P.onpointercancel=e=>{
 if(e.pointerId===drag?.id){lastTouch=now();release();draw()}
}
P.onclick=e=>{if(!e.detail||now()-lastTouch>.48)tapPull()}
P.oncontextmenu=e=>e.preventDefault()
addEventListener('blur',release)
function stop(){cancelAnimationFrame(raf);raf=0}
function render(){
 if(!q||q.plain||away||job)return
 let t=phase==='stuck'?2.32:phase==='waiting'?min(1,age*.22):elapsed
 use(C.getContext('2d'),()=>{
  g.setTransform(C.width/1000,0,0,C.height/1250,0,0)
  ceremony(q,t,pull,calm.matches,phase==='done'?t:age)
 })
}
function tick(){
 raf=0
 if(blocked()||paused||phase==='done'||calm.matches)return
 let time=now(),dt=time-last
 if(dt<(phase==='running'?1/26:1/12)){raf=requestAnimationFrame(tick);return}
 last=time;dt=min(.2,max(0,dt))
 age+=dt
 if(phase==='waiting')waiting()
 if(phase==='running'){
  let before=elapsed;elapsed+=dt
  if(!q.sorry){
   for(const [t,k] of events(q))if(before<t&&elapsed>=t)noise(k)
   if(before<5.22&&elapsed>=5.22){
    const s=q.kind===2?L('ink'):q.depth?L('smaller'):q.reply?L('replySign'):L('claps')
    set('#speech',s);C.setAttribute('aria-label',words(q))
   }
  }
  if(elapsed>=(q.sorry?4.8:8.8)){finish();return}
 }
 render();schedule()
}
function schedule(){
 if(!raf&&!blocked()&&!calm.matches&&!paused&&phase!=='done')raf=requestAnimationFrame(tick)
}
function draw(){render();schedule()}
function load(){
 stop();job?.abort();release()
 for(const d of document.querySelectorAll('dialog[open]'))d.close()
 hush();on=retry=false;here=location.href;lang=home
 demo=true;owner='';failedSave=false;data=sample(home)
 set('#bad','')
 if(here.includes('#')||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  try{data=check(G.read());demo=false;lang=data[1]}
  catch{set('#bad',L('broken'))}
 }
 index=data[2].length-1;q=scene(data)
 if(!demo&&history.state?.owner===data[2][index][0])owner=history.state.owner
 mine=!!owner
 set('#privacy',L('privacy'))
 play()
}
function navigate(){if(here!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true;stop();release();job?.abort();hush()
 labelSound()
},()=>{
 away=false;navigate();last=now();draw()
})
function preference(){
 job?.abort();dropFile()
 if(calm.matches&&phase==='running')return finish()
 if(phase==='waiting'||phase==='stuck'){
  const stuck=phase==='stuck'
  play();if(stuck)jam()
 }else draw()
}
if(calm.addEventListener)calm.addEventListener('change',preference)
else calm.addListener?.(preference)
function quietFilm(){release();stop();hush()}
async function fixedWebm(x,sound,signal,progress){
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>Math.floor(n/256**(w-i-1))%256)
 }
 function tag(n,...data){
  let b=new Blob(data.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(n),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=el('canvas'),frames=[],err,video,audio,head,first,count=0
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function closeCodecs(){
  for(let q of [audio,video])try{if(q&&q.state!=='closed')q.close()}catch{}
 }
 signal.addEventListener('abort',closeCodecs,{once:true})
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   else count++
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=performance.now()/1000+6
   while(video.encodeQueueSize>5){check();if(performance.now()/1000>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check();if(count!==seconds*30||first===undefined)throw 0
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let view=ArrayBuffer.isView(head)?new DataView(head.buffer,head.byteOffset,head.byteLength):new DataView(head)
 let delay=round(view.getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{
  signal.removeEventListener('abort',closeCodecs);closeCodecs()
  canvas.width=canvas.height=0
 }
}
function live(x,a,b,mime,signal,progress){
 return new Promise((resolve,reject)=>{
  let v=el('canvas');v.width=spec.width;v.height=spec.height
  let g=v.getContext('2d',{alpha:false}),bus=a.createMediaStreamDestination(),s=a.createBufferSource()
  s.buffer=b;s.connect(bus);movie(g,0,x)
  let stream=v.captureStream(30),r,done=false,full=false,id,chunks=[]
  let timer=setTimeout(cancel,(seconds+8)*1000)
  function cancel(){finish(false)}
  function finish(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(id);signal.removeEventListener('abort',cancel)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(q=>q.stop());v.width=v.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:(chunks[0].type||r.mimeType||mime).split(';')[0]}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   signal.addEventListener('abort',cancel,{once:true})
   if(signal.aborted)return cancel()
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:spec.bitrate})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onerror=cancel;r.onstop=()=>finish(full);r.start()
   let zero=a.currentTime+.08,lastFrame=-1
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     let index=floor(t*spec.fps)
    if(index!==lastFrame){lastFrame=index;movie(g,t,x);progress(t/seconds)}
    id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
const spec={width:864,height:1080,fps:30,bitrate:4200000}
const engine=import('/weightless/movie.js').catch(()=>null)
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 28px Jost'))).catch(()=>{})
async function deliver(f){
 try{let files=[f];if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f||away)return
 const a=put(document.body,'a');a.download=f.name;a.href=URL.createObjectURL(f)
 a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);I.textContent=L('nothing')
}
function timeout(p,ms,backup=null){return Promise.race([p,new Promise(r=>setTimeout(()=>r(backup),ms))])}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||demo||post.hidden||G.reading())return
 if(file)return deliver(file)
 const token=job=new AbortController(),signal=token.signal,x=q,enabled=true
 const buttons=[...document.querySelectorAll('input:enabled,button:enabled,textarea:enabled')].filter(b=>b!==F)
 let rec,timer,plan=prepared,previous=-1
 function done(){
  if(job!==token)return
  clearTimeout(timer);G.close(rec);job=null
  for(let b of buttons)b.disabled=false
  F.textContent=L(file?'save':prepared?'recordFilm':'film');last=now();draw()
 }
 function progress(p){
  if(signal.aborted||token!==job)return
  let n=round(K(p)*100)
  if(n===previous)return
  previous=n;F.textContent=L('progress',{n})
  clearTimeout(timer);timer=setTimeout(()=>{if(job===token){token.abort();I.textContent=L('fail')}},45000)
 }
 quietFilm();clearShare();buttons.forEach(b=>b.disabled=true)
 signal.addEventListener('abort',done,{once:true});progress(0)
 try{
  if(!plan){
   const [lib]=await Promise.all([timeout(engine,2600),timeout(fonts,1400)])
   if(signal.aborted)return
   const sound=enabled?track(x):audioBuffer(seconds)
   let test
   if(lib)try{test=await timeout(lib.canFilm({...spec,sound}),3000)}catch{}
   if(signal.aborted)return
   plan={c:x,sound,lib:test?.ok?lib:null,still:calm.matches}
   if(plan.lib&&test.how!=='fast'){prepared=plan;return}
  }
  let blob
  prepared=null
  if(plan.live){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await timeout(rec.resume(),2000)
   if(signal.aborted)return
   if(rec.state!=='running')throw 0
   blob=await live(plan,rec,plan.sound,plan.live,signal,progress)
  }else{
   if(plan.lib)try{
    blob=(await plan.lib.film({...spec,seconds,sound:plan.sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,plan)})).blob
   }catch{if(signal.aborted)return}
   if(signal.aborted)return
   if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder&&window.AudioData&&window.VideoFrame){
    try{blob=await fixedWebm(plan,plan.sound,signal,progress)}catch{if(signal.aborted)return}
   }
   if(!blob?.size&&!signal.aborted&&C.captureStream){
    const mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(m=>window.MediaRecorder?.isTypeSupported?.(m))
    if(mime){prepared={...plan,live:mime};return}
   }
  }
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted){prepared=null;I.textContent=L('fail')}}
 finally{done()}
}
load()
fonts.then(()=>{
 for(const a of faces.values())a.width=1
 faces.clear()
 if(q.kind===2&&!q.plain&&$('#paper canvas'))$('#paper canvas').getContext('2d').drawImage(certificate(q),0,0)
 draw()
})
const preview={c:scene(sample(home)),still:false}
window.youwereright={seconds:13,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx,home,t<0)
 else movie(ctx,K((+t||0)/seconds)*seconds,preview)
}}
})()
