from pathlib import Path
import re
labels={'html':'Body','css':'CSS','js':'JS','es':'Spanish','small':'Small print'}
src={k:Path('old/'+k).read_text() for k in labels if Path('old/'+k).exists()}
out=src.copy()
edits={k:[] for k in labels}
def edit(why,old,new,k='js'):
 assert old!=new and old and new and not old.endswith('\n') and not new.endswith('\n')
 assert src[k].count(old)==out[k].count(old)==1,(k,why,src[k].count(old),out[k].count(old),old[:120])
 out[k]=out[k].replace(old,new)
 edits[k].append(f'{labels[k]} · {why}\n<<<<\n{old}\n====\n{new}\n>>>>')
def span(a,b,k='js'):
 s=src[k];i=s.index(a);return s[i:s.index(b,i+len(a))].rstrip('\n')
def line(a,k='js'):
 return span(a,'\n',k)
def css(why,a,b): edit(why,a,b,'css')
def pair(why,first,last,new,eswhy):
 a=span('\n'+first+' ','\n'+last+' ').lstrip('\n')
 def cut(s):return '\n'.join(t.split(' ',1)[1] for t in s.splitlines())
 edit(why,a,new)
 edit(eswhy,cut(a),cut(new),'es')
edit('Keep a single keyboard stop for each action. The cord and lens on the picture have matching text buttons.',
'''<button id="pull" type="button" hidden=""></button>
<button id="lens" type="button" hidden=""></button>''','''<button id="pull" type="button" tabindex="-1" hidden=""></button>
<button id="lens" type="button" tabindex="-1" hidden=""></button>''','html')
css('Give a thumb just inside the cord a little more room, keep the rest of the square scrollable and allow pinch zoom over the tassel.',line('#pull{','css'),'''#pull{position:absolute;right:0;top:8%;height:58%;width:26%;min-width:54px;touch-action:pinch-zoom;border:none;border-radius:0;padding:0;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}''')
css('Keep the live regions in the accessibility tree before their first message. An empty alert that starts at display none can miss its first announcement.',line('p:empty','css'),'''p:empty,div:empty:not(.sr){display:none}
:is(p,div):empty:is([role="status"],[role="alert"]):not([hidden]){display:block;position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0}''')
css('Keep the heading in the page language and isolate the original line and the answer from each other, including when one starts in Arabic.',line('.card p{','css'),'''.card p,.inscription,.context,#speech,#gallery span{unicode-bidi:plaintext}
#desk .context{font-size:1rem;color:#345457}
#desk .inscription{overflow-wrap:anywhere}
#desk h1{overflow-wrap:anywhere}
#desk .inscription:focus{outline-offset:2px}''')
css('Reserve a stable spot for the pull button above a long speech. At double text size let each line wrap without pushing the control away.',line('#speech{','css'),'''#speech{min-height:2.56em}
#speech:focus{outline:none}
#work .cue{margin-top:0}
#work .cue+#speech{margin-top:.45rem}''')
css('Give a short landscape keyboard the current viewport height even before the first resize. Leave room to scroll a focused field clear of the rim.',line('#maker,#archive','css'),line('#maker,#archive','css').replace('max-height:var(--vh,90vh);','max-height:var(--vh,90vh);max-height:var(--vh,90dvh);')+'''
#maker :is(input,textarea,button){scroll-margin-block:12px}
#maker #privacy{font-size:1rem}
@media(max-height:510px){#maker,#archive,#bigger[open]{padding:12px}}''')
css('At 200% the fixed close button can cover the last lines of the transcript. Keep the text in its own scroll area with the button below it.',span('#bigger #giftWords','#maker .row','css'),'''#bigger[open]{display:flex;flex-direction:column;overflow:hidden}
#bigger #giftWords{min-height:0;overflow:auto;max-width:100%;width:100%;font-size:1.3rem;line-height:1.42;text-align:start;white-space:pre-wrap;unicode-bidi:plaintext;padding:.25rem;margin:0 0 .5rem}
#bigger[open] button{position:static;align-self:center;flex:none;background:var(--ink);color:white}''')
css('A stamp and its neighbor can look identical at phone size. Give each a readable caption with a solid background.',line('#gallery span','css'),'''#gallery span{display:block;font-size:1rem;background:var(--cream);color:var(--ink);padding:.35rem;border-radius:4px}
#gallery button{min-width:0;overflow-wrap:anywhere}''')
css('The short landscape grid stayed one pixel taller than the 390px screen and can hide the end of an oversized sticky picture. Let the picture scroll when there is no room.',line(' main{gap:12px','css'),''' main{gap:12px;grid-template-columns:minmax(0,.86fr) minmax(0,1fr);min-height:0}''')
css('Letter and A4 both fit on one page. Remove the cream strip below the certificate that Chromium printed with background graphics enabled.', '@media print{\n body{display:block;margin:0;padding:0;max-width:none;background:white}', '''@media print{
 :root,body{background:white}
 body{display:block;margin:0;padding:0;max-width:none}''')
pair('Give the card a private form of address and give a reply a heading that works without a plaque.', 'own','seal',
'''own my own words|con mis palabras
answer a reply to the plaque for {name}|respuesta a la placa de {name}
letter a reply for {name}|respuesta para {name}
inReply in reply|respuesta
againFor the same plaque for {name}|la misma placa de {name}
deedFor a certificate for {name}|constancia para {name}''','Keep the name on each return, including the quiet one.')
pair('Make the wet footprint the signature. “Firma con la pata mojada” can sound like an instruction to the reader.', 'ink','retry',
'''ink put in writing, as requested.|se hace constar por escrito, a petición de parte.
foot signed with one wet foot.|en lugar de firma, la huella de una pata mojada.
off sound off|sin sonido
on sound on|con sonido''','Give the certificate a clerk’s voice and distinguish both sound states.')
pair('A reply link contains earlier messages too. Say so once, where the sender can see it.', 'safe','go',
'''safe if you’re not safe,|si estás en peligro,
help help is here|aquí hay ayuda
privacy anyone with the link can read everything on this wall.|quien tenga el enlace puede leer todo lo que hay en esta pared.''','Make it clear that the link shares the whole wall.')
pair('Name the cord on the button away from the picture. After the catch, ask for another pull.', 'pull','view',
'''pull pull the cord|tira del cordón
stuck it’s stuck. a little more.|se atoró. un poquito más.
more pull again|tira otra vez''','Make both actions clear without pointing at the screen.')
pair('Let the microphone catch the end of the speech first. Give the rain a job in the Spanish joke and keep the tuba in both.', 'sp0','gloves',
'''sp0 “fellow citizens. fellow visitors. fellow …”|«con su permiso, con el de la banda y con el de quienes nomás venían por pan…»
sp1 “ah. that’s the bottom.”|«…se da por terminado el acto. ¿cómo que ya?»
sp2 “much obliged to the rain for holding off.”|«traigo la hoja al revés. ahora sí. muy buenas tardes tengan ustedes.»
sp3 “and to the umbrella holding it off the tuba.”|«a ver, el del paraguas, ¿lo recorre tantito, por favor? se nos está llenando la tuba.»
invite “would you do the honors?”|«ahora sí, ¿nos haces los honores?»
jam the cord catches. the heron tries to look as if this is part of it.|se atora el cordón. la garza asiente como si viniera en el programa.
fall one curtain opens. the other takes the short way down.|una cortina se abre. la otra se va por la vía rápida.''','Let the garza thank the passersby, close the ceremony early and ask for a little help with the tuba.')
pair('Save the paper joke until the reader has seen how short “i know.” is. Let the heron read a personal reply without commenting on its punctuation.', 'know0','write0',
'''know0 “i have here the reply, in full.”|«con su permiso, procedo a dar lectura a la respuesta íntegra.»
know1 “the rest of the paper is available for other business.”|«queda el resto de la hoja para asuntos generales.»
own0 “a reply. on very good paper.”|«con su permiso. llegó la respuesta.»
own1 “i shall read it exactly as it came.”|«la voy a leer tal como llegó.»''','Use the language of the minutes for the shortest possible reply.')

edit('“About him.” stopped getting help as soon as a second sentence followed it. Catch that boundary while the punctuation and the accent in “él” are still there.', 'function tone(s){',r'''function tone(s){
 const clause=s.normalize().toLowerCase().replace(/[\p{Cf}]/gu,'').replace(/\s+/gu,' ')
 if(/(?:^|[\s¿¡])(?:about (?:him|her|them)(?: all along)?|(?:lo de|sobre|acerca de|con|respecto a|en cuanto a) (?:él|ella|ellos|ellas))\s*(?:[.!?,;:…—]|$)/u.test(clause))return 2''')
a=line(' .replace(/\\b(?:dying to see')
edit('Keep laughter, a chess game and ordinary uncertainty out of the emergency path. Check for danger again in the rest of the line.',a,r''' .replace(/\b(?:dying to see|(?:nearly |almost )?died laughing|(?:me muero|me mori|me quiero morir|quiero morirme) de (?:la )?risa|por accidente|by accident|heart of gold|(?:the |my )?(?:phone|battery) died|no estoy segur[oa] (?:de|si|que)|beat me at (?:chess|cards|tennis)|help me (?:move|choose|pick)|lost (?:my|our) (?:keys|wallet|phone|way)|me sigue (?:gustando|haciendo reir))\b/g,' ')''')
a=line(' if(/(?:^| )(?:about')
edit('“Tenías razón, no estoy bien” got the band. Give distress, threats, control and a repeat incident the same quiet link in either language, including on re-opened replies.',a,r''' if(/\b(?:i(?:m| am) not (?:ok|okay|safe|doing well)|im in trouble|(?:he|she|they) did it again (?:last night|today|yesterday)|(?:he|she|they) (?:took my keys|checks? my phone|wont let me leave)|cant (?:get out|keep myself safe)|afraid to go home|dont feel safe|wish i (?:was|were) dead|nobody would (?:notice|miss me)|no one would (?:notice|miss me)|better off without me|i want to disappear|i might hurt myself|no (?:estoy|me siento) bien|no estoy a salvo|(?:lo )?(?:volvio a hacerlo|volvio a hacer|hizo otra vez) (?:anoche|ayer|hoy)|anoche (?:lo hizo otra vez|lo volvio a hacer)|me (?:revisa el (?:movil|celular|telefono)|quito las llaves|encerr[oó]|da miedo volver|obliga|violo|forzo)|no me (?:deja|dejan) (?:irme|hablar|llamar)|no puedo salir|nadie (?:me echaria de menos|notaria|se daria cuenta)|quiero desaparecer|no quiero estar aqui|ojala no despertara)\b/u.test(t))return 2
'''+a)
a=line(' if(/\\b(?:lump')
edit('Let a bare “i should have gone” be regret. Add the scan, the loss of a pregnancy and bereavement in both languages without putting a help link on every sad card.',a,r''' if(/^(?:i should(?:ve| have) gone|debi (?:haber )?ido|debi ir|tenia que haber ido|deberia haber ido)$/.test(t)||
 /\b(?:stillborn|lost the baby|ectopic pregnancy|terminally ill|the (?:ultrasound|mri|mammogram)|no heartbeat|bad results|in intensive care|didnt make it home|never woke up|passed on last night|el (?:ultrasonido|escaner|diagnostico)|la (?:ecografia|resonancia|mamografia|perdida del bebe)|embarazo ectopico|no (?:hay|habia) latido|perdi (?:al bebe|a mi)|se murio|no desperto|nos dejo anoche|en cuidados intensivos|el funeral|el velorio|depresion|me despidieron)\b/u.test(t))return 1
'''+a)
edit('A surname such as Heart should not determine the ceremony. Still recognize a plea for help in either field.', 'const custom=kind===3?r[3]:\'\',level=max(tone(why),tone(custom),tone(name))',"""const custom=kind===3?r[3]:'',level=max(tone(why),tone(custom),tone(name)===2?2:0)""")
edit('Each repeat belongs to its original ID. Let the drawing use every casting that fits instead of stopping at the fourth.',line(' const depth=kind'),""" const depth=kind===1&&!plain?rows.slice(0,i+1).filter(a=>a[1]===id&&a[2]===1).length:0""")
edit('A change to the tone check could erase a previously sent “i know.” from a received wall. Keep the exact reply on the plain card.',span(' const reply=plain?', '\n}',),""" const reply=plain||kind===0||kind===3?request:''
 return {id,l,name,why,kind,depth,reply,request,plain,sorry:!!(mode&1),danger:level===2}""")
edit('A link that opened from a message could fail when pasted into the other wall with the same tracking suffix, escaped fragment or closing quote. Keep the seal and canonical byte check.',span('  if(u.origin','  if(s.length>3990'),r'''  if(u.origin!==location.origin||!/^\/(?:es\/)?youwereright\/(?:you(?:\/(?:index\.html)?)?|index\.html)?$/.test(u.pathname))throw 0
  let s=decodeURIComponent(u.hash.slice(1))
  if(/^(?:%76|v%|v2%)/i.test(s))s=decodeURIComponent(s)
  s=s.replace(/(_end)[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*[)\].,!?]*$/,'$1')
   .replace(/[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]+$/u,'')''')
edit('The same two walls opened on different people in reverse order. Keep a complete copy intact, otherwise use a stable branch order, preserving each branch’s sequence and its reply IDs.',span(' if(all.size===a[2]', '\n}'),''' if(all.size===a[2].length)throw 'same'
 if(all.size===b[2].length)return b
 const ids=x=>x[2].map(r=>r[0]).join('.')
 const [first,second]=ids(a)<ids(b)?[a,b]:[b,a]
 const included=new Set(first[2].map(r=>r[0]))
 const joined=first[2].concat(second[2].filter(r=>!included.has(r[0])))
 try{return check([1,first[1],joined])}catch{throw 'full'}''')
edit('The heron used to give away the reply before opening the curtains. Keep requests up front and read the short answer before the joke about the rest of the sheet.',span(" const key=q.depth===4"," return a.concat"),""" const key=q.depth>=4?'tiny':q.kind<0?'sp':['know','again','write','own'][q.kind]
 const a=q.request&&!q.reply?[iso(q.request)]:[]
 for(let i=0;i<(key==='sp'?4:key==='know'?1:2);i++)a.push(tr(q.l,key+i))""")
edit('Read the original inscription and its answer in order. A personal card needs no Sunday, plaque or public proclamation.', line(' return [q.plain?'),r""" const heading=q.plain?iso(q.name)+'\n'+tr(l,'title'):iso(q.name)+' '+tr(l,'right')
 return [q.plain?'':tr(l,'here'),heading,iso(q.why),q.sorry?tr(l,'sorry'):'',q.reply?(q.plain?tr(l,'inReply'):tr(l,'answer',{name:iso(q.name)}))+'\n'+iso(q.reply):''].filter(Boolean).join('\n')""")
edit('Give the reading copy the same punch line, and describe the magnifying glass on every stamp.'," if(q.depth===4)all.push(L('stamp'))",""" if(q.kind===0)all.push(L('know1'))
 if(q.depth>=4)all.push(L('stamp'))""")
edit('At 320 pixels a wide sixteen-letter name shrank to a single tiny line. Let it take two balanced lines when needed and keep shaped runs intact.',"  if(one&&n>10&&g.measureText(s).width>w)continue", """  if(one&&n>10&&g.measureText(s).width>w){
   if(n>42)continue
   const mid=Math.ceil(a.length/2)
   const parts=[a.slice(0,mid).join('').trim(),a.slice(mid).join('').trim()]
   if(parts.some(s=>g.measureText(s).width>w))continue
   if(parts.every(Boolean)){
    up()
    for(let i=0;i<2;i++)fit(parts[i],x,y+(i?1:-1)*n*.59,w,h/2,n,font,c,raise)
    return
   }
  }""")
edit('Move the lettering clear of the top ornament and the bottom screws, especially when the name takes two lines.',span("  fit(tr(l,'here')","  fit(why,0"),"""  fit(tr(l,'here'),0,-128,518,46,35,'italic @px '+serif,cream,true)
  fit(name.toLocaleUpperCase(l?'es':'en'),0,-53,604,100,88,'bold @px '+serif,cream,true,true)
  fit(tr(l,'right').toUpperCase(),0,26,565,62,50,'bold @px '+serif,'#ffda84',true)""")
edit('In a quiet film, address the person directly and mark the change of speaker before a reply.',span(" fit(tr(l,'right'),500,443","})\n}\nfunction ceremony"),""" fit(tr(l,'title'),500,443,835,105,77,font,ink)
 fit(why,500,reply?630:681,843,reply?246:320,69,font,ink)
 if(sorry)fit(tr(l,'sorry'),500,reply?815:1008,843,94,65,font,ink)
 if(reply){
  fit(tr(l,'inReply'),500,901,843,60,40,font,teal)
  fit(reply,500,1073,843,244,65,font,ink)
 }""")

edit('Let the last ring hold for a beat, then let go. A tiny curtain still has to travel all the way down the wall.',span(' let width=.99',' g.drawImage(velvet()'),""" const width=.99-.85*fold
 const snag=step(0,.16,fall),free=K((fall-.36)/.64)
 const swing=snag*(.38+.065*sin(fall*21))+.85*free
 at(x+side*(391+free*46)*s,y-253*s+1550*free*free,-side*s*width,swing,s*(1-.18*free))""")
edit('Finish opening the first curtain before the other gets into trouble. Keep the reduced-motion frames on stable poses.',span(' if(still)t=t<2','  open=soft?'),""" if(still)t=t<2?0:t<3.1?2.3:t<5.5?4.1:t<8?6:12
 const r=q.depth,tiny=r>=4,n=[9,5,3,1,0][min(4,r)],soft=q.sorry,
  first=step(2.8,4.05,t),last=K((t-4.19)/1.15),bow=step(.36,2.7,t),""")
edit('Keep the fifth, sixth and last possible repeat visible below the stamp. Refit the stack inside the same masonry.',line('  const sizes='),"""  const sizes=[1,.68,.46,.31,.19,.16,.135,.115].slice(0,r+1)""")
edit('Leave the guilty ring on the rod, swinging by itself. The folded cloth otherwise vanishes without a trace.',line(' drape(500,yy,z,1'),""" drape(500,yy,z,1,soft?open:.2*step(3.97,4.2,t),soft?0:last)
 if(!soft&&last>.36){
  const dt=t-4.604
  at(500+391*z,y-252*z,z,still?0:.85*cos(13*dt)*exp(-2.4*dt))
  oval(0,5,7,14,null,'#6e391e',7)
  oval(0,5,7,14,null,'#ffdc77',4)
  bead(0,20,5);up()
 }""")
edit('Put the rustle and thump under the departing curtain and let the audience wait for it to clear the square.',span(' let list=[[.5',' return list'),""" const list=[[.5,1],[1.68,2],[4.03,3]]
 if(!q.depth)list.push([5.34,4])
 if(q.depth<4)list.push([5.42,5],[q.kind===2?7.75:7.48,q.kind===2?7:6])""")
edit('Make the wet gloves start with the clapping heard on the soundtrack.',line('  flight=step'),"""  flight=step(7.25,8.49,t),clap=!soft&&!still&&t>5.42&&t<7.9""")
edit('In the film give every iron inscription a full-width reading at the end, including long names. Cut straight to it with reduced motion.',span('  if(!q.plain&&q.depth&&t>9.1)','\\n })'.replace('\\n','\n')),"""  if(!q.plain&&!q.sorry&&q.kind!==2&&t>9.1){
   at()
   g.globalAlpha=plan.still?1:step(9.1,9.7,t)
   box(0,0,1000,1250,grad(0,0,0,1250,'#243a40','#10262c'))
   at(500,606,1.32);plaque(q);up()
   up()
  }""")
edit('The pigeon in the link picture has its feet in the lettering. Perch it on the upper edge of the iron with its head inside the crop.'," at(429,-17,.76);pigeon(0,1);up()", " at(522,-45,.74);pigeon(0,1);up()")
edit('A stale sound failure can leave a prepared film with audio after the switch has gone off. Clear that version before offering a retry.'," hush();on=false;retry=true;labelSound()", " hush();on=false;retry=true;labelSound();if(!job)dropFile()")
edit('Closing the maker or canceling a recording could leave “sound on” with no audio context. Reopen on a user gesture, including the end of a long pull, as iPhone browsers require.',"S.onclick=()=>{", """function wakeSound(e){
 if(!e.isTrusted||!on||ac||blocked()||paused||e.target.closest?.('#sound,#film,#send,#status'))return
 if(e.type==='keydown'&&!['Enter',' '].includes(e.key))return
 listen()
}
for(const k of ['click','pointerup','touchend','keydown'])document.addEventListener(k,wakeSound,{capture:true,passive:true})
S.onclick=()=>{""")
edit('Starting an audio context after an encoder promise settles can lose the tap on iOS. Wait for the next gesture.',"""  F.textContent=L(file?'save':prepared?'recordFilm':'film');last=now();draw()
  if(on&&!away&&!paused&&!G.reading())listen()""","""  F.textContent=L(file?'save':prepared?'recordFilm':'film');last=now();draw()""")
edit('Opening the share sheet can hide the page. Keep a finished movie and the sound choice across a lock or a canceled share, with the audio context closed.',""" if(on)dropFile()
 on=false;labelSound()""",""" labelSound()""")
edit('On a second reading, start at the first sentence even when the text itself was scrolled. Return focus to the same control on close.',""" w.focus({preventScroll:true});d.scrollTop=0""",""" w.focus({preventScroll:true});w.scrollTop=d.scrollTop=0""")
edit('Name the subject before anyone pulls a returned cord. A forwarded link cannot establish which person is looking at it.'," set('h1',q.plain?q.name:L('title'))", """ const key=q.kind===2?'deedFor':q.kind===1?'againFor':'answer'
 const heading=q.plain?q.name:q.kind<0?L('title'):L(key,{name:iso(q.name)})
 set('h1',heading)
 if(q.kind>=0&&!q.plain)document.title=heading""")
edit('Keep the long Spanish address below a stationary pull button. The microphone can carry on while someone reaches for the cord.',""" const r=row(W)
  btn(r,'pull',tapPull,'primary','handle')
  P.hidden=false;pullLabel()
  if(demo)btn(r,'make',()=>maker())
  if(calm.matches)W.prepend(r)""".replace(' const r=row(W)','  const r=row(W)'),"""  const r=row(W)
  r.classList.add('cue')
  btn(r,'pull',tapPull,'primary','handle')
  P.hidden=false;pullLabel()
  if(demo)btn(r,'make',()=>maker())
  W.prepend(r)""")
edit('Turn the sheet when the heron discovers the problem. The longer Spanish greeting was still going when the paper flipped.',line(' if(i===(q.request?'),""" if(i===(q.request&&!q.reply?2:1))noise(1)""")
edit('Keep the seal upside down until the end of the greeting in either language, including after a pause.',line(' heron(still?'),""" const turnAt=q.kind<0&&q===globalScene()?max(2.64,G.letters(tr(q.l,'sp0')).length*.073):2.95
 const turn=t>=2?1:step(turnAt,turnAt+.56,air)
 heron(still?0:air,soft?bow:0,soft?1:1-turn,!soft&&t<2&&!still,tiny)""".replace("q.kind<0&&q===globalScene()?max(2.64,G.letters(tr(q.l,'sp0')).length*.073):2.95","q.kind<0?(q.l?5.3:3.2):2.95"))
edit('Make the sample readable below the iron too. On a returned link keep the original subject visible beside the reply, even if both plaques have the same name.',span(' if(!demo){\n  document.body.classList.add','\n if(q.plain){'),""" document.body.classList.add('finished')
 if(q.plain)set('h1',q.name)
 else{
  set('h1',q.reply?L('answer',{name:iso(q.name)}):iso(q.name)+' '+L('right'))
  if(q.reply)put(W,'p',q.why,'','context').dir='auto'
  put(W,'p',q.reply||q.why,'','inscription').dir='auto'
 }""")
edit('Keep the plain card in the sender’s voice and avoid a public heading for a quiet reply.',span("  const a=put(W,'div','','','card')","   put(a,'p',q.reply)"),"""  const a=put(W,'div','','','card')
  put(a,'p',L('title'))
  put(a,'p',q.why).dir='auto'
  if(q.sorry)put(a,'p',L('sorry'))
  if(q.reply){
   put(a,'p',L('inReply'),'','small')""")
edit('Leave the magnifier active on each smaller stamp and announce the same ending as the picture.',"   const k=q.kind===2?'document':q.depth===4?'stamp':'bird'","""   const k=q.kind===2?'document':q.depth>=4?'stamp':'bird'""")
edit('Keep the drawing of the lens tappable after the fourth repeat.',"   if(q.depth===4){","   if(q.depth>=4){")
edit('Give a keyboard reader the original words and the ending without relying on an image label change being announced.',line('  announce(words(q)'),"""  announce(words(q)+' '+(quiet?'':L(q.kind===2?'document':q.depth>=4?'stamp':'bird')))""")
edit('Before someone chooses “i know.”, identify the exact plaque being answered. Nothing about the viewer’s identity is inferred from the address.',""" put(W,'p',L('respond'),'','speech')""",""" put(W,'p',L('answer',{name:iso(q.name)}),'','context')
 put(W,'p',q.why,'','inscription').dir='auto'
 put(W,'p',L('respond'),'','speech')""")
edit('Give wall thumbnails readable names and subjects. Keep the request or answer next to the right original when two similar ceremonies meet.',line("   if(a.request&&!a.reply)put"),r"""   const caption=put(b,'span',[iso(a.name),iso(a.why),a.request&&iso(a.request)].filter(Boolean).join('\n'))
   caption.dir='auto'""")
edit('Adopt the joined wall’s language on screen immediately. Without this, its controls and its iron can disagree until reload.'," data=x;demo=false;owner=who;mine=!!owner",""" data=x;lang=x[1];demo=false;owner=who;mine=!!owner
 set('#privacy',L('privacy'))""")
edit('A full return link has no editable words to shorten. Keep the original and give a useful explanation.',"  set(D.open?'#error':'#notice',L('short'));return","""  set(D.open?'#error':'#notice',L(D.open?'short':'full'));return""")

