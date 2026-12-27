/* For everybody whose name gets tripped over. They write it the way it is written, cut it into the bits they say, write how each bit sounds, mark the strong one and the long one, and nudge the tune up or down. Whoever gets the link reads the sounds, hears a parrot hum the rhythm and the tune, taps it out three times, and can send back that they have been practicing. There is a line to copy for a signature and a picture big enough to read from a lectern. It never calls a name hard, unusual or foreign, and it never apologizes for one. The name is in the link and nowhere else: pointcast.xyz/myname/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const louder=(b,k)=>{for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 add=(p,t,s='')=>{let a=el(t);a.textContent=s;p.append(a);return a},
 set=(s,t)=>$(s).textContent=t,hide=(s,b)=>$(s).hidden=!!b,
 C=$('#box'),D=$('#maker'),N=$('#input'),F=$('#film'),I=$('#status'),B=$('#link'),T=$('#tap'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),{min,max,sin,cos,PI,round,floor}=Math,
 tau=2*PI,clamp=x=>min(1,max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),now=()=>performance.now()/1000,
 iso=s=>'\u2068'+s+'\u2069',fill=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 clean=s=>s.trim().replace(/\s+/gu,' '),count=s=>G.letters(s).length,
 int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b,
 labels=['suena como','cómo llamarme','algo de mi nombre que quiero contarte'],
 tones=['parejo','sube','baja','baja y sube','sube y baja'],
 samples=[
 [[['Sio','shi',0,0,-1,0],['bhán','von',1,1,1,2]],'','','mi abuela lo canta desde la puerta del patio.',0],
 [[['민','min',0,0,0,0],['지','yi',0,0,1,0]],'','','mi hermano lo escribió en mi primera bici.',0],
 [[['Niamh','niv',0,1,0,0]],'alarga la i. la v suena como en inglés.','','',0]
 ],
 full=x=>x[0].map(p=>p[0]).join(''),
 sep=/[\s\p{Pd}]/u,
 capitals=s=>{
  let upper=s.toUpperCase()
  return upper!==s&&upper.toLowerCase()===s&&!/[\u0250-\u02af]/u.test(s)?upper:s
 },
 written=p=>p[2]?capitals(p[1]):p[1],
 marked=p=>p[2]&&written(p)===p[1]?'•'+p[1]:written(p),
 guide=x=>x[0].map((p,i)=>i?(x[0][i-1][0].endsWith(' ')?' ':'-')+marked(p):marked(p)).join(''),
 signature=x=>G.way(full(x))===G.way(guide(x))?full(x)+' ('+guide(x)+')':iso(full(x))+' ('+iso(guide(x))+')',
 safe=(s,n)=>typeof s==='string'&&s.length<=640&&s===clean(s)&&count(s)<=n&&
 !/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s)&&/[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}]/u.test(s),
 nameOK=s=>safe(s,24)&&/\p{L}/u.test(s),
 soundOK=s=>safe(s,24)&&/[\p{L}\p{N}]/u.test(s)&&!/(?:^\p{Pd}|\p{Pd}$)/u.test(s),
 optional=s=>s===''||safe(s,60)
function units(s){
 let a=[]
 for(let ch of G.letters(s)){
  if(a.length&&sep.test(ch))a[a.length-1]+=ch
  else a.push(ch)
 }
 return a
}
function valid(x){
 if(!Array.isArray(x)||x.length!==5||!int(x[4],0,1)||!x.slice(1,4).every(optional))return false
 let a=x[0]
 if(!Array.isArray(a)||!int(a.length,1,24)||!a.every(p=>Array.isArray(p)&&p.length===6&&
  typeof p[0]==='string'&&/\p{L}/u.test(p[0])&&soundOK(p[1])&&int(p[2],0,1)&&int(p[3],0,1)&&int(p[4],-4,4)&&int(p[5],0,4)))return false
 let name=full(x)
 if(!nameOK(name))return false
 let ends=new Set(),i=0
 for(let u of units(name))ends.add(i+=u.length)
 i=0
 return a.every(p=>ends.has(i+=p[0].length))&&G.write(x).length<=4096
}
function guess(a){
 let cuts=new Set(),vowel=-1
 a.forEach((s,i)=>{
  if(i&&sep.test(a[i-1])){cuts.add(i);vowel=-1}
  if(i&&/[\p{Script=Han}\p{Script=Hangul}]/u.test(s))cuts.add(i)
  if(/^[aeiou]/i.test(s.normalize('NFD'))){
   if(i>=2&&/^uye\u0302/iu.test((a[i-2]+a[i-1]+s).normalize('NFD'))){vowel=i;return}
   if(vowel>=0&&i-vowel>1)cuts.add(i-vowel>2&&/^(bh|ch|ph|sh|th|kh|gh|dh)$/i.test(a[i-2]+a[i-1])?i-2:i-1)
   vowel=i
  }
 })
 let from=0
 for(let i of cuts){
  if(!/\p{L}/u.test(a.slice(from,i).join(''))||!/\p{L}/u.test(a.slice(i).join('')))cuts.delete(i)
  else from=i
 }
 return cuts
}
const part=(i,p)=>fill('parte {n} · {part}',{n:i+1,part:iso(p[0].trim())}),
 pitch=n=>n>0?fill('{n} arriba',{n}):n<0?fill('{n} abajo',{n:-n}):'tono medio',
 detail=(i,p,spoken=false)=>[part(i,p),iso(spoken?p[1]:written(p)),p[2]?'loud':'',p[3]?'long':'',pitch(p[4]),tones[p[5]]].filter(Boolean).join(' · ')
let v,mode,job,file,away=false,slow=false,quiet=false,player,raf,ctx,
 draft=[],alphabet=[],cuts=new Set(),draftName='',buttons=[],practiced=0,ready=false,turn=0
// Cut positions count whole characters. Keep the music on untouched spans.
const music=new Map()
let manualCuts=false
function chunks(){
 let a=[]
 alphabet.forEach((s,i)=>{if(!i||cuts.has(i))a.push('');a[a.length-1]+=s})
 return a
}
function keepMusic(){
 let j=0
 for(let p of draft){
  music.set(j+' '+p[0],p);j+=p[0].length
 }
}
function rebuild(){
 let j=0
 draft=chunks().map(s=>{
  let p=music.get(j+' '+s);j+=s.length
  return p||[s,'',0,0,0,0]
 })
}
function rubrics(){
 let d=$('#cuts');d.replaceChildren();d.dir=G.way(draftName)
 alphabet.forEach((s,i)=>{
  let span=add(d,'span')
  add(span,'bdi',s.replace(/ $/,'␣'))
  if(i===alphabet.length-1)return
  let b=add(span,'button',cuts.has(i+1)?'│':'·')
  b.type='button';b.setAttribute('aria-pressed',String(cuts.has(i+1)))
  b.setAttribute('aria-label',fill('corte entre {a} y {b} · posición {n}',{a:iso(s),b:iso(alphabet[i+1]),n:i+1}))
  b.onclick=()=>{
   halt()
   keepMusic()
   if(cuts.has(i+1))cuts.delete(i+1);else cuts.add(i+1)
   let a=chunks()
   if(a.some(s=>!/\p{L}/u.test(s))){
    if(cuts.has(i+1))cuts.delete(i+1);else cuts.add(i+1)
    return set('#nameError','cada parte necesita al menos una letra.')
   }
   manualCuts=true;rebuild()
   editor();$('#cuts').querySelectorAll('button')[i].focus({preventScroll:true})
  }
 })
 set('#parts',chunks().join(' · '))
}
function editor(){
 unflag();rubrics();set('#nameError','');set('#feedback','')
 let d=$('#sounds');d.replaceChildren()
 draft.forEach((p,i)=>{
  let group=add(d,'fieldset');add(group,'legend',part(i,p))
  let label=add(group,'label','cómo suena'),input=add(label,'input')
  input.dir='auto';input.value=written(p);input.autocomplete='off';input.autocapitalize='none';input.spellcheck=false
  let row=add(group,'div');row.className='row'
  function button(t,fn){let b=add(row,'button',t);b.type='button';b.onclick=fn;return b}
  let force=!!p[2],loud=button('fuerte',()=>{p[2]=1-p[2];force=!!p[2];input.value=written(p);mark();tryPart()}),
   long=button('largo',()=>{p[3]=1-p[3];mark();tryPart()})
  function mark(){loud.setAttribute('aria-pressed',String(!!p[2]));long.setAttribute('aria-pressed',String(!!p[3]))}
  function tryPart(){if(heardDraft&&!quiet&&!blocked)preview([p])}
  mark()
  function store(){
   let s=clean(input.value)
   if(s===written(p)&&s)return
   let lower=s.toLowerCase(),caps=s!==lower&&s===lower.toUpperCase()&&capitals(lower)===s
   p[1]=caps?lower:s
   p[2]=+(force||caps)
   mark()
  }
  input.oninput=e=>{if(!e.isComposing)store()}
  input.oncompositionend=input.onchange=store
  input.onblur=()=>{store();input.value=written(p)}
  button('oír la parte',()=>preview([p]))
  row=add(group,'div');row.className='row'
  function move(n){
   p[4]=min(4,max(-4,p[4]+n));out.textContent=pitch(p[4])
   down.disabled=p[4]===-4;up.disabled=p[4]===4
   if(n)tryPart()
  }
  let down=button('−',()=>move(-1)),out=add(row,'output'),up=button('+',()=>move(1))
  down.setAttribute('aria-label','bajar el tono');up.setAttribute('aria-label','subir el tono');move(0)
  let select=add(add(group,'label','cómo cambia el tono en esta parte'),'select')
  tones.forEach(t=>select.add(new Option(t)));select.selectedIndex=p[5]
  select.onchange=()=>{p[5]=select.selectedIndex;tryPart()}
 })
}
function split(){
 let s=clean(N.value)
 if(s===draftName)return
 halt()
 let key=t=>t.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
 let next=nameOK(s)?units(s):[]
 if(next.length&&next.length===alphabet.length&&next.every((u,i)=>key(u)===key(alphabet[i]))){
  keepMusic();alphabet=next;draftName=s
  let spans=chunks()
  draft=draft.map((p,i)=>[spans[i],...p.slice(1)])
  editor();return
 }
 let old=alphabet,breaks=cuts
 keepMusic();draftName=s;alphabet=next;cuts=guess(alphabet)
 if(manualCuts){
  let i=0
  while(i<old.length&&old[i]===alphabet[i]){if(i){if(breaks.has(i))cuts.add(i);else cuts.delete(i)}i++}
 }
 if(!s){music.clear();manualCuts=false}
 rebuild();editor()
 if(s&&!alphabet.length)set('#nameError','use a name of 1 to 24 letters.')
}
N.oninput=e=>{if(!e.isComposing)split()}
N.oncompositionend=split
const notes=[$('#like'),$('#call'),$('#truth')]
function open(){
 if(job)return
 halt();if(!v[4])instructions();paint()
 let edit=mode==='own'
 music.clear();manualCuts=edit
 draft=edit?v[0].map(p=>p.slice()):[]
 N.value=draftName=edit?full(v):''
 alphabet=units(draftName);cuts=new Set()
 let j=0
 for(let p of draft.slice(0,-1))cuts.add(j+=units(p[0]).length)
 notes.forEach((e,i)=>e.value=edit?v[i+1]:'')
 heardDraft=false;hide('#unmute',!quiet);editor();D.showModal();D.scrollTop=0;N.focus()
}
$('#make').onclick=open
$('#close').onclick=()=>D.close()
D.onclose=()=>{halt();if(!v[4])instructions();paint()}
G.fit(D)
function unflag(){
 let b=D.querySelector('[aria-invalid]')
 if(b){b.removeAttribute('aria-invalid');b.removeAttribute('aria-describedby')}
 set('#error','');$('#done').before($('#error'))
}
function flag(b,s){
 unflag()
 let p=$('#error')
 b.closest('label').before(p);p.textContent=s
 b.setAttribute('aria-invalid','true');b.setAttribute('aria-describedby','error')
 b.focus();b.scrollIntoView({block:'center'})
 return false
}
D.addEventListener('input',unflag)
function fieldsOK(){
 split();unflag()
 if(!nameOK(draftName)){set('#nameError','');return flag(N,'use a name of 1 to 24 letters.')}
 let i=draft.findIndex(p=>!/\p{L}/u.test(p[0]))
 if(i>=0)return flag(N,'cada parte necesita al menos una letra.')
 i=draft.findIndex(p=>!soundOK(p[1]))
 if(i>=0){
  let s=draft[i][1]
  return flag($('#sounds').querySelectorAll('input')[i],/^\p{Pd}|\p{Pd}$/u.test(s)?'quita el guion del principio o del final.':'escribe cómo suena en 1 a 24 letras.')
 }
 return true
}
$('#listen').onclick=()=>{if(fieldsOK())preview(draft)}
$('form').onsubmit=e=>{
 e.preventDefault()
 if(!fieldsOK())return
 let a=notes.map(e=>clean(e.value)),i=a.findIndex(s=>!optional(s))
 if(i>=0)return flag(notes[i],'escribe hasta 60 letras o deja el campo en blanco.')
 let x=[draft.map(p=>p.slice()),...a,0]
 if(!valid(x))return set('#error','acórtalo un poco para que quepa en el enlace, por favor.')
 D.close();show(x,'own');top()
}
// The voice has no words. Both performances use the same score.
function score(parts,speed=1,start=0){
 let time=start
 let bars=parts.map((p,i)=>{
  let len=(.222+.044*p[2]+.164*p[3]+(i===parts.length-1?.058:0))*speed
  let bar={p,i,time,len};time+=len
  return bar
 })
 return {bars,end:time}
}
function tune(p,u){
 return p[4]*1.65+[0,4*(u-.5),4*(.5-u),2*cos(tau*u),-2*cos(tau*u)][p[5]]
}
function hum(a,seconds,bars){
 let rate=a?.sampleRate||48000,n=Math.ceil(seconds*rate)
 let buf=a?a.createBuffer(1,n,rate):new AudioBuffer({numberOfChannels:1,sampleRate:rate,length:n})
 let data=buf.getChannelData(0),phase=0
 for(let {p,time,len} of bars){
  let offset=round(time*rate),m=round(len*rate)
  for(let i=0;i<m&&offset+i<n;i++){
   let u=i/m,t=i/rate,at=time+t
   let f=181*2**((tune(p,ease(u))+.095*sin(31*at)+.15*sin(8*at))/12)
   phase+=tau*f/rate
   let env=ease(t/.042)*ease((len-t)/.063)*(.92+.08*sin(PI*u))
   let wave=sin(phase)+.42*sin(phase*2+.46)+.115*sin(phase*3+.21)+.045*sin(phase*5)
   data[offset+i]=env*(p[2]?.41:.27)*wave
  }
 }
 return buf
}
function barAt(bars,t){
 let b=bars.find(b=>b.time<=t&&t<b.time+b.len)
 return b?{i:b.i,u:(t-b.time)/b.len,p:b.p}:null
}
let lastHit=-1,blocked=false,heardDraft=false
function hush(){G.close(ctx);ctx=null;G.loud(false)}
function halt(){
 cancelAnimationFrame(raf);player=null;hush()
 if(v)light()
}
function soundLabel(){
 set('#sound',blocked?'reintentar':quiet?'sin audio':'sonido')
 $('#sound').setAttribute('aria-pressed',String(!quiet&&!blocked))
}
function run(s,type,offset=0){
 if(away||job)return
 halt()
 let session=player={s,type,offset,clock:null}
 let start=()=>{
  if(session!==player||session.clock)return
  let origin=now()
  session.clock=()=>now()-origin
  tick()
 }
 function fallback(){
  if(session!==player||session.clock)return
  hush();blocked=true;soundLabel()
  if(D.open)set('#feedback','toca «oír todo» para escuchar al loro.')
  else set('#cue','toca «reintentar» para oír al loro tararear.')
  start()
 }
 if(quiet||blocked)return start()
 try{
  G.loud(true)
  let a=ctx=new (window.AudioContext||window.webkitAudioContext)()
  let source=a.createBufferSource()
  let resumed=a.resume()
  source.buffer=hum(a,s.end+.03,s.bars);source.connect(a.destination)
  let zero=a.currentTime+.018
  source.start(zero)
  function begin(){
   if(session!==player||session.clock||a.state!=='running')return
   session.clock=()=>a.currentTime-zero
   session.until=now()+s.end+1
   tick()
  }
  begin();resumed.then(begin,fallback)
  setTimeout(()=>{begin();fallback()},850)
 }catch{fallback()}
}
$('#unmute').onclick=()=>{
 quiet=blocked=false;soundLabel();hide('#unmute',true)
 $('#listen').focus();$('#listen').click()
}
function preview(a){
 if(quiet){set('#feedback','el sonido está apagado.');$('#unmute').focus();return}
 if(blocked){blocked=false;soundLabel()}
 heardDraft=true;set('#feedback','');run(score(a,1.48),'draft')
}
function tick(){
 let r=player
 if(!r||away||job)return
 let t=r.clock(),m=barAt(r.s.bars,t)
 if(r.until&&now()>r.until){
  blocked=true;soundLabel();t=r.s.end
  if(D.open)set('#feedback','toca «oír todo» para escuchar al loro.')
  else instructions()
 }
 if(t>=r.s.end){
  let fullRun=r.type==='escuchar'
  halt()
  if(fullRun){ready=true;instructions()}
  paint();return
 }
 if(r.type!=='draft'){
  let i=m?m.i+r.offset:r.offset
  light(i,m?.u||0,r.type==='escuchar');paint(m)
 }
 raf=requestAnimationFrame(tick)
}
function instructions(){
 let done=practiced===3
 hide('#tap',!ready||done);hide('#reply',!done||mode!=='sent')
 set('#play',ready?'volver a oír':'oír la melodía')
 let cue=!ready?'lee cómo suena. toca la primera parte para oír al loro tararear.':done?
  (mode==='sent'?'ya puedes contestar.':'tres ensayos.'):
  fill('ensayo {n} de 3 · toque {i} de {total} · {sound}',{n:practiced+1,i:turn+1,total:v[0].length,sound:iso(written(v[0][turn]))})
 if(blocked&&!done)cue+=' '+'toca «reintentar» para oír al loro tararear.'
 set('#cue',cue)
 set('#voice',!ready?'':practiced===0?'el loro anotó un ensayo en su agenda.':practiced===1?
  'y otro ensayo para ensayar el ensayo.':practiced===2?'el loro le sacó brillo a la batuta.':'el loro hace una reverencia.')
}
function listen(){
 if(job||D.open||v[4])return
 if(player?.type==='escuchar'){halt();paint();instructions();return}
 if(blocked){quiet=false;blocked=false;soundLabel()}
 set('#play','detener')
 run(score(v[0],slow?1.75:1),'escuchar')
}
$('#play').onclick=listen
$('#slow').onclick=()=>{
 slow=!slow;$('#slow').setAttribute('aria-pressed',String(slow))
 if(player?.type==='escuchar'){halt();listen()}
}
$('#sound').onclick=()=>{
 if(quiet||blocked){
  quiet=blocked=false;soundLabel();if(!v[4]){halt();listen()}
 }else{quiet=true;halt();soundLabel();instructions();paint()}
}
T.onclick=()=>{
 if(!ready||practiced===3||job||away)return
 let i=turn,b=score(v[0],slow?1.75:1).bars[i]
 run({bars:[{...b,i:0,time:0}],end:b.len},'tap',i)
 if(++turn===v[0].length){
  turn=0;practiced++
  instructions()
  if(practiced===3)$(mode==='sent'?'#reply':'#play').focus({preventScroll:true})
 }else instructions()
}
function light(i=-1,u=0,moving=false){
 if(!buttons.length)return
 let on=i>=0,still=calm.matches,chosen=on?i:ready&&practiced<3?turn:0
 if(lastHit!==i){
  if(lastHit>=0&&buttons[lastHit]){
   let old=buttons[lastHit];old.classList.remove('on');old.lastChild.style.transform=''
  }
  if(on)buttons[i].classList.add('on')
  lastHit=i
 }
 buttons.forEach((b,j)=>b.classList.toggle('next',!on&&ready&&practiced<3&&j===chosen))
 let a=buttons[chosen],p=v[0][chosen],b=buttons[chosen+1],ball=$('#ball')
 if(on&&!still){
  let w=sin(PI*u)
  a.lastChild.style.transform='translateY('+(-6*p[2]*w)+'px) scaleX('+(1+.09*p[3]*w)+')'
 }
 let x=a.offsetLeft+a.offsetWidth/2,y=a.offsetTop-17
 if(on&&!still){
  let j=moving&&b?ease((u-.38)/.62):0
  if(j){x+=(b.offsetLeft+b.offsetWidth/2-x)*j;y+=(b.offsetTop-a.offsetTop)*j}
  y-=max(0,12*sin(PI*u)+tune(p,u))
 }
 ball.style.transform='translate('+(x-8.5)+'px,'+(y-8.5)+'px)'
 ball.hidden=still
}
function fitName(){
 let a=$('#nameplate'),width=a.clientWidth
 if(!width)return
 let g=C.getContext('2d');g.font='600 100px Jost,system-ui,sans-serif'
 let n=100*(width-4)/max(1,g.measureText(full(v)).width)
 a.style.fontSize='max(1.65rem,'+min(n,92,width*.24)+'px)'
 if(!player)light()
}
function clear(){
 I.replaceChildren();B.hidden=true;B.value='';file=null;F.textContent='en video'
 set('#notice','');hide('#manual',true);hide('#image',true)
 let img=$('#image');if(img.src){URL.revokeObjectURL(img.src);img.removeAttribute('src')}
}
// A little line follows the same pitch as the hum.
function contour(parent,p){
 let a=add(parent,'canvas')
 a.width=96;a.height=54;a.setAttribute('aria-hidden','true')
 let g=a.getContext('2d')
 g.strokeStyle='#967a5e';g.lineWidth=2;g.beginPath();g.moveTo(2,27);g.lineTo(94,27);g.stroke()
 g.beginPath()
 for(let i=0;i<=42;i++)g.lineTo(6+2*i,27-2.65*tune(p,i/42))
 g.lineWidth=6;g.lineCap='round';g.strokeStyle='#256458';g.stroke()
}
function show(x,kind,index=0){
 halt();clear();v=x;mode=kind;turn=practiced=0;ready=slow=false;buttons=[];lastHit=-1
 set('#bad','');set('#name',full(x));set('h1',x[4]?'estuve practicando':'cómo se dice mi nombre')
 set('#make',kind==='own'?'editar':'crear guía')
 $('#slow').setAttribute('aria-pressed','false')
 hide('#samples',kind!=='sample');hide('#out',kind!=='own')
 for(let s of ['#transport','#score','#key','#extras','#sound'])hide(s,x[4])
 $('#samples').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)))
 let d=$('#bits');d.replaceChildren();d.dir=G.way(guide(x))
 let notes=$('#notes');notes.replaceChildren()
 if(!x[4]){
  x[0].forEach((p,i)=>{
   let b=add(d,'button')
   b.setAttribute('aria-label',detail(i,p,true)+' · '+(i?'oír la parte':'oír la melodía'))
   let small=add(b,'small');add(small,'bdi',p[0].trim())
   contour(small,p)
   let a=add(b,'bdi',written(p));a.className='how'+(p[2]?' loud':'')+(p[3]?' long':'')
   b.onclick=()=>{
    if(!i)return listen()
    instructions();run(score([p],slow?1.75:1),'one',i)
   }
   buttons.push(b)
  })
  labels.forEach((s,i)=>{if(x[i+1]){
   let p=add(notes,'p');add(p,'small',s);add(p,'bdi',x[i+1])
  }})
  set('#line',signature(x))
  set('#key',[x[0].some(p=>p[2])?'lo que está en negrita suena más fuerte.':'',x[0].some(p=>p[3])?'alarga lo que está subrayado.':'',x[0].some(p=>marked(p)!==written(p))?'en la copia, un punto antes de una parte indica que va más fuerte.':''].filter(Boolean).join(' '))
  $('#reading').setAttribute('aria-label',fill('{name}. se pronuncia {how}.',{name:iso(full(x)),how:x[0].map(p=>[iso(p[1]),p[2]?'loud':'',p[3]?'long':'',p[4]?pitch(p[4]):'',p[5]?tones[p[5]]:''].filter(Boolean).join(' · ')).join(', ')}))
  instructions()
 }else{
  hide('#reply',true);hide('#tap',true);set('#cue','');set('#voice','el loro da fe. tres ensayos.')
 }
 fitName();paint()
}
function top(){$('h1').focus({preventScroll:true});window.scrollTo(0,0)}
samples.forEach((x,i)=>add($('#samples'),'button',full(x)).onclick=()=>{show(x,'sample',i);top()})
function send(x){G.send(location.origin+'/es/myname/you/#'+G.write(x),{info:I,box:B})}
$('#send').onclick=()=>send(v)
$('#reply').onclick=()=>{if(practiced===3&&mode==='sent')send([v[0],'','','',1])}
$('#large').onclick=()=>G.bigger([iso(full(v)),iso(guide(v)),...v[0].map((p,i)=>detail(i,p)),...v.slice(1,4).map((s,i)=>s&&labels[i]+'\n'+iso(s)).filter(Boolean)].join('\n\n'))
$('#copy').onclick=async()=>{
 let x=v,s=signature(x),a=$('#manual')
 try{await navigator.clipboard.writeText(s);if(x===v)set('#notice','línea copiada')}
 catch{
  if(x!==v)return
  a.value=s;a.hidden=false;a.focus();a.select();a.setSelectionRange(0,s.length)
  set('#notice','mantén presionada la línea para copiarla.')
 }
}
// The royal box. The parrot brings a spare baton.
const ink='#20182e',wine='#681630',red='#c03840',gold='#ffb936',sun='#ffe99a',
 ivory='#fff1d1',sea='#09787a',mint='#62d7bc',forest='#124555'
let c
function at(x=0,y=0,r=0,z=1,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r||!c.roundRect)c.fillRect(x,y,w,h)
 else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,tau);c.fill()}
function path(f,s,n=0){
 let a=new Path2D('M'+s)
 if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(a)}
 else{c.fillStyle=f;c.fill(a)}
}
function grad(y,h,...a){
 let g=c.createLinearGradient(0,y,0,h);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function star(x,y,z){
 at(x,y,0,z);path(sun,'0 -8Q1 0 6 0Q0 1 0 9Q-1 1 -6 0Q-1 -1 0 -8');pop()
}
function glow(x,y,r){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'#ffdd7a88');g.addColorStop(1,'#ff993300');o(g,x,y,r)
}
function stand(){
 at(310,111,-.065)
 box(ink,-5,3,10,55);box(gold,-2,7,3,49)
 box(ink,-58,-26,116,59,5);box('#824037',-56,-25,112,53,4)
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  path('#de984b','0 -24Q23 -32 49 -28L54 26H0Z')
  path(ivory,'0 -26Q19 -36 48 -30L50 20Q24 16 0 23Z')
  for(let i=0;i<5;i++)box('#ba8567',6,-17+i*6,37,1)
  for(let i=0;i<3;i++){
   at(10+12*i,(j===1?[-3,1,-6]:[1,-7,-3])[i])
   o(ink,0,0,4,2.8,-.32);box(ink,2,-14,1.6,14);pop()
  }
  pop()
 }
 box('#512437',-62,26,124,8,2);box(gold,-60,26,120,3)
 path(red,'6 -27L9 38L14 33L18 39L13 -29Z')
 pop()
}
function parrot(t,nod,hum,proud){
 // Origin at the rail.
 o('#210f2580',0,4,73,9)
 path(ink,'-35 -68Q-97 -3 -106 -10Q-74 13 -12 -12')
 path(sea,'-29 -65Q-80 -7 -103 -10Q-83 5 -13 -17')
 o(ink,-3,-48,50,55,-.15)
 o(grad(-105,5,'#14a999','#168881',forest),-2,-49,47,53,-.15)
 o(grad(-89,0,'#ffe778','#ffb339','#ed5a37'),9,-44,33,42,-.2)
 for(let j=0;j<3;j++)path('#ef833b',(-8+j*11)+' -43q5 7 10 0',2)
 path(ink,'-27 -55Q0 -42 25 -60L20 -41L1 -50L-21 -36Z')
 path(red,'-23 -52L-3 -49L21 -57L17 -43L1 -50L-19 -39Z')
 o(wine,0,-49,6);o('#f75446',0,-51,5)
 o(forest,33,-32,16,34,-.46);o(sea,38,-34,13,27,-.48)
 at(-33,-53,-.23+.38*nod+.06*sin(6*t))
 path(ink,'-3 -10Q-36 -3 -55 -28Q-67 1 -37 19Q6 40 10 3')
 path('#159b8c','-2 -9Q-37 0 -55 -25Q-63 -2 -36 16Q1 37 7 3')
 path(mint,'-4 5Q-32 14 -51 -9M-12 15Q-26 17 -37 11',2)
 at(-48,-11,.33+.34*nod)
 path(ink,'-4 14L-2 -69H2L4 14Z');path(ivory,'-2 7L0 -69L2 7Z')
 o(gold,0,-68,4);star(0,-68,.83)
 box(gold,-4,-7,8,21,3);o(ink,0,15,4)
 for(let i=0;i<3;i++)o('#ff8e49',-2,-7+i*5,7,3,-.16)
 pop();pop()
 at(-4,-95+11*nod,.19*nod-.09*proud+.02*sin(t*4))
 for(let j=0;j<3;j++){
  at(-19,-30,-.65-j*.3)
  o(ink,0,-14,9,20);o(j===0?gold:j===1?red:mint,0,-14,7,18);pop()
 }
 o(ink,0,0,49,48);o('#16aa90',0,-2,46,44)
 path('#087b73','-44 -7Q-38 25 3 41Q-51 42 -44 -7')
 o('#87deb1',-13,-28,20,8,-.34)
 o(ivory,10,0,33,34,-.3);o('#ffd492',-5,17,11,5,.15)
 let shut=nod>.8||hum>.88
 o(ink,8,-3,shut?10:11,shut?1.7:14)
 if(!shut){o('#fff',11,-10,4);o(sun,5,4,1.6)}
 path(ink,'-4 -24Q4 -31 18 -26',3.3)
 path('#bb6334','-15 -6L-36 -14M-15 -5a23 23 0 1 0 46 0a23 23 0 1 0 -46 0',3.3)
 path(gold,'-15 -7a23 23 0 1 0 46 0a23 23 0 1 0 -46 0',1.8)
 path('#fff','-9 -14q3 -6 10 -8',2.6)
 at(32,12,.33*hum)
 path(ink,'-6 1Q-1 34 24 14L22 1Z');path('#ed6836','-2 4Q2 28 21 13L19 5Z');pop()
 path(ink,'32 -18Q70 -11 62 28Q56 13 26 14Q19 -4 32 -18')
 path(gold,'33 -15Q61 -10 60 20Q48 9 28 11Q25 -4 33 -15')
 path(sun,'35 -10Q51 -5 53 4',4);o('#9b3a27',39,0,2.2,1.7)
 pop()
 for(let x of [-26,12])for(let j=0;j<3;j++){
  o(ink,x+j*8,0,6,9,.24);o('#fb8c42',x+j*8,-1,4.6,7,.23);o(sun,x+j*8,-4,3,3)
 }
}
function stage(t=0,nod=0,hum=0,proud=0,wide=false){
 box(grad(0,174,'#191739','#264866','#126574'),0,0,440,188)
 for(let j of [-1,1]){
  at(j<0?0:440,0,0,j<0?1:-1,1)
  path('#ffe89b18','96 -10L135 -10L317 167H62Z')
  path('#ffecaa0f','117 0L126 0L260 160H210Z')
  path(wine,'0 0H115Q103 60 43 95L79 165H0Z')
  path(grad(0,95,'#8c1e40','#c23444','#6c102e'),'0 0H98Q69 87 16 98H0Z')
  for(let i=0;i<3;i++){
   let x=10+32*i
   path(i?'#e24542':'#981e3b',x+' -6Q'+(x+4)+' 45 15 98L'+(12+24*i)+' 165',12)
   path('#721431',x+11+' -6Q'+(x+1)+' 54 21 101L'+(20+22*i)+' 165',5)
  }
  path(gold,'-3 90Q24 109 49 83',8);path(sun,'-3 87Q24 105 49 81',2)
  path(gold,'47 82Q72 96 49 119',2);o(sun,50,117,5)
  path(gold,'45 124Q50 117 55 124L60 143H41Z')
  path(wine,'0 -6H153Q98 46 0 32Z');path(gold,'0 31Q100 48 152 -5',3)
  path(red,'-4 13Q80 45 138 -7',11)
  for(let i=0;i<11;i++)o(sun,i*13,36-i*i*.23,2.5)
  pop()
 }
 for(let i=0;i<24;i++)star(66+i*71%312,20+i*37%116,.24+.42*(i%5)/4)
 glow(222,82,107)
 box(wine,0,150,440,39);box(red,0,157,440,20)
 for(let j=0;j<8;j++){
  at(55*j,157);path('#861d3c','0 0Q26 34 55 0Z');path(gold,'0 0Q26 34 55 0',2.6);pop()
 }
 box('#812937',0,143,440,14);box(gold,0,146,440,6);box(sun,0,146,440,2)
 box(gold,0,181,440,3)
 for(let i=0;i<9;i++){glow(55*i,160,13);o(sun,55*i,160,4)}
 at(193,148,0,.89);parrot(t,nod,hum,proud);pop()
 if(wide){at(57,36,0,.74);stand();pop()}else stand()
}
function begin(g,w,h){
 c=g;let z=min(g.canvas.width/w,g.canvas.height/h)
 at();c.lineJoin=c.lineCap='round';box(ink,0,0,g.canvas.width,g.canvas.height)
 at((g.canvas.width-w*z)/2,(g.canvas.height-h*z)/2,0,z)
}
function end(){pop();pop()}
function paint(m){
 if(away||job)return
 let u=calm.matches||!m?0:sin(PI*m.u)
 begin(C.getContext('2d'),440,188)
 stage(m&&!calm.matches?m.i+m.u:0,u,u,+(practiced===3||v[4]));end()
}
function type(s,x,y,n,w,f=ivory,bold=600){
 c.font=bold+' '+n+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.textAlign='center';c.direction=G.way(s);c.textBaseline='middle';c.fillText(s,x,y,w)
}
// A clean plate for a lectern. Break the reading at its own boundaries.
function linesOf(a,w){
 let lines=[],s=''
 for(let t of a){
  if(s&&c.measureText(s+t).width>w){lines.push(s.trim());s=''}
  s+=t
 }
 if(s)lines.push(s.trim())
 return lines
}
function fitText(s,x,y,w,h,size,f,bold=600,reading=false){
 let a=reading?s.match(/[^ -]+[ -]*/gu)||[s]:[s],rows
 for(;;){
  c.font=bold+' '+size+'px Jost,system-ui,sans-serif'
  rows=linesOf(a,w)
  if(size<=4||rows.length*1.32*size<=h&&rows.every(l=>c.measureText(l).width<=w))break
  size-=2
 }
 size=min(size,h/(rows.length*1.32))
 rows.forEach((l,i)=>type(l,x,y+(i-(rows.length-1)/2)*size*1.32,size,w,f,bold))
}
function picture(x){
 let a=el('canvas');a.width=2400;a.height=1500
 begin(a.getContext('2d'),800,500)
 box('#fffefa',0,0,800,500)
 let hints=x[0].map((p,i)=>{
  let cues=[p[3]?'long':'',p[4]?pitch(p[4]):'',p[5]?tones[p[5]]:''].filter(Boolean)
  return cues.length?fill('parte {n} · {part}',{n:i+1,part:cues.join(' · ')}):''
 }).filter(Boolean).join('   /   ')
 fitText(full(x),400,hints?120:155,736,202,150,ink,700)
 fitText(guide(x),400,hints?304:340,736,hints?152:238,98,forest,500,true)
 if(hints)fitText(hints,400,434,736,96,31,ink,500,true)
 end();return a
}
function poster(){
 begin(c,800,420)
 at(66,0,0,2.24);stage(0,0,0,0,true);pop()
 at(0,0,0,.79,1)
 box(grad(0,414,'#351930','#661a36','#341931'),0,0,400,420)
 path('#ffc060','14 15H382V404H14Z',3)
 path('#eead61','22 22H374V397H22Z',1.5)
 for(let x of [45,349])for(let y of [44,375])star(x,y,1.2)
 star(200,86,2)
 type('cómo se dice',200,160,63,329,ivory,700)
 type('mi nombre',200,246,79,340,gold,700)
 path(gold,'104 322H294',2);star(200,322,1.9)
 pop();end()
}
function plan(x){
 let one=score(x[0],1.76,.7),two=score(x[0],1,max(4,one.end+1.15))
 let reveal=max(6.5,two.end+.9)
 return {one,two,reveal,seconds:Math.ceil(reveal+6.5)}
}
function film(g,t,x,q){
 if(g.canvas.width>g.canvas.height){c=g;poster();return}
 let second=t>=q.two.bars[0].time-.45,bars=second?q.two:q.one,m=barAt(bars.bars,t)
 let endNote=t>=q.reveal,k=t<bars.bars[0].time?-1:m?m.i:x[0].length-1
 let u=m?sin(PI*m.u):0
 begin(g,440,550)
 box(grad(0,550,'#392246',ink),0,0,440,550)
 stage(t,u,u,+endNote)
 let name=x[0].slice(0,k+1).map(a=>a[0]).join('').trim()
 if(name)fitText(name,220,251,408,110,78,ivory,700)
 if(endNote){
  fitText(guide(x),220,330,401,96,42,gold,600,true)
  if(x[3]){
   star(220,403,1.2)
   let a=G.fold(x[3],27,3)
   a.forEach((s,i)=>type(s,220,466+32*(i-(a.length-1)/2),26,396,ivory,500))
  }
 }else{
  let base=max(0,(floor(max(0,k)/4))*4),a=x[0].slice(base,base+4),w=402/a.length
  let pos=i=>220+(i-(a.length-1)/2)*w*(G.way(guide(x))==='rtl'?-1:1)
  a.forEach((p,i)=>{
   if(i+base>k)return
   let active=m&&m.i===i+base
   at(pos(i),394-(active?9*u*p[2]:0),0,1+(active?.085*u*p[3]:0),1)
   box(active?gold:ivory,5-w/2,-39,w-10,78,10)
   fitText(written(p),0,0,w-18,62,42,p[2]?wine:ink,p[2]?700:500)
   if(p[3])box(forest,16-w/2,28,w-32,3)
   pop()
  })
  if(m){
   let i=m.i-base,X=pos(i)+(i<a.length-1?pos(i+1)-pos(i):0)*ease((m.u-.44)/.56)
   let y=332-22*u-tune(m.p,m.u)
   o(gold,X,y,10);o(sun,X-3,y-3,4)
  }
  type(second?'otra vez':'con el loro',220,493,24,385,mint,500)
 }
 end()
}
function download(f){
 let a=el('a');a.download=f.name;a.href=URL.createObjectURL(f)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function share(f,photo=false){
 let files=[f],snapshot=v
 if(photo){
  let img=$('#image')
  if(img.src)URL.revokeObjectURL(img.src)
  img.alt=$('#reading').getAttribute('aria-label');img.src=URL.createObjectURL(f);img.hidden=false
  set('#notice','también puedes mantener presionada la imagen.')
 }
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(snapshot!==v)return
 download(f)
 if(!photo)I.textContent='¿no se guardó? abre esta página en tu navegador.'
}
$('#save').onclick=async()=>{
 let x=v
 try{
  await document.fonts?.ready
  let a=picture(x),blob=await new Promise(r=>a.toBlob(r))
  if(!blob)throw 0
  if(x===v)await share(new File([blob],'my-name.png',{type:'image/png'}),true)
 }catch{if(x===v)set('#notice','prueba a copiar la línea.')}
}
// Keep the hum even in browsers that can encode video but have no AAC encoder.
const support=import('/weightless/movie.js').catch(()=>null)
function liveFilm(given,audio,q,ac,signal,progress){
 return new Promise((resolve,reject)=>{
  let canvas=el('canvas'),g=canvas.getContext('2d')
  canvas.width=864;canvas.height=1080
  let mimeType=['video/mp4','video/webm;codecs=vp8,opus'].find(s=>MediaRecorder.isTypeSupported(s))
  if(!mimeType||ac?.state!=='running'||signal.aborted)throw 0
  let bus=ac.createMediaStreamDestination(),s=ac.createBufferSource(),pieces=[]
  s.buffer=audio;s.connect(bus)
  film(g,0,given,q)
  let stream=canvas.captureStream(30)
  stream.addTrack(bus.stream.getAudioTracks()[0])
  let r,id,done=false,complete=false
  function finish(ok){
   if(done)return
   done=true;cancelAnimationFrame(id)
   if(r&&r.state!=='inactive')r.stop()
   stream.getTracks().forEach(t=>t.stop())
   if(ok&&pieces.length)resolve(new Blob(pieces,{type:mimeType.split(';')[0]}))
   else reject(0)
  }
  try{
   r=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:4000000})
   signal.addEventListener('abort',()=>finish(false),{once:true})
   r.ondataavailable=e=>{if(e.data.size)pieces.push(e.data)}
   r.onerror=()=>finish(false);r.onstop=()=>finish(complete)
   let start=ac.currentTime+.05,until=now()+q.seconds*1.6+2
   function frame(){
    if(done)return
    let t=max(0,ac.currentTime-start)
    if(t>=q.seconds){complete=true;r.stop();return}
    if(now()>until||ac.state!=='running')return finish(false)
    try{film(g,t,given,q);progress(t/q.seconds);id=requestAnimationFrame(frame)}
    catch{finish(false)}
   }
   r.start();s.start(start);frame()
  }catch{finish(false)}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(mode!=='own'||away)return
 if(file)return share(file)
 halt();paint();instructions();clear()
 let x=v,q=plan(x),token=job=new AbortController(),signal=token.signal,ac
 let controls=[...document.querySelectorAll('button')].filter(b=>b!==F&&!b.disabled)
 controls.forEach(b=>b.disabled=true)
 let onProgress=p=>{if(!signal.aborted)F.textContent='parar · '+round(p*100)+'%'}
 onProgress(0)
 try{
  try{
   ac=new (window.AudioContext||window.webkitAudioContext)()
   ac.resume().catch(()=>{});signal.addEventListener('abort',()=>G.close(ac))
  }catch{}
  let m=await support,sound=louder(hum(null,q.seconds,[...q.one.bars,...q.two.bars]),.55)
  let spec={width:864,height:1080,fps:30,sound},blob
  let can=false
  try{can=m&&(await m.canFilm(spec)).ok}catch{}
  await document.fonts?.ready
  if(signal.aborted)return
  if(can){
   try{
    let out=await m.film({...spec,seconds:q.seconds,signal,onProgress,bitrate:4200000,draw:(g,t)=>film(g,t,x,q)})
    blob=out.blob
   }catch{if(signal.aborted)return}
  }
  if(!blob?.size&&!signal.aborted){
   onProgress(0);blob=await liveFilm(x,sound,q,ac,signal,onProgress)
  }
  if(!signal.aborted)file=new File([blob],blob.type.startsWith('video/webm')?'my-name.webm':'my-name.mp4',{type:blob.type})
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. la melodía va en el enlace.'}
 finally{
  G.close(ac);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=file?'enviar o guardar':'en video';paint();fitName()
 }
}
let here
function load(){
 here=location.href
 job?.abort();if(D.open)D.close();$('#bigger[open]')?.close()
 let broken=false,x
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  x=G.read();if(!valid(x))throw 0
 }catch{x=null;broken=true}
 show(x||samples[0],x?'sent':'sample')
 if(broken)set('#bad',"falta parte del enlace. aquí tienes un ejemplo.")
}
function navigate(){if(here!==location.href){load();top()}}
G.nap(()=>{away=true;job?.abort();halt()},()=>{
 away=false;navigate();if(!v[4])instructions();fitName();paint()
})
addEventListener('hashchange',navigate)
addEventListener('popstate',navigate)
addEventListener('resize',fitName)
calm.onchange=()=>{halt();if(!v[4])instructions();paint()}
load()
Promise.all([400,500,600,700].map(w=>document.fonts?.load(w+' 24px Jost'))).then(()=>{fitName();paint()},paint)
const demo=plan(samples[0])
window.MYNAME={seconds:demo.seconds,draw:(ctx,t)=>film(ctx,t,samples[0],demo)}
})()
