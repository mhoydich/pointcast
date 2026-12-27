/* Hardly anybody can draw a bicycle from memory, and everybody is sure they can. Forty seconds, one finger, no looking at one. A grasshopper who mends them turns the drawing over, writes a repair ticket, and rides it exactly as it was drawn, so whatever was left out stays left out. Then it goes round the chat, and everybody’s bicycles end up in the same street. The ticket is about the bicycle and never about the person. The drawings are in the link and nowhere else: pointcast.xyz/bicycle/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('#street'),F=$('#film'),I=$('#status'),B=$('#link'),
D=$('#order'),J=$('#join'),calm=matchMedia('(prefers-reduced-motion: reduce)'),
{PI,sin,cos,abs,min,max,hypot,round,floor}=Math,TAU=PI*2,now=()=>performance.now()/1000,
bound=(x,l=0,h=1)=>min(h,max(l,x)),E=x=>(x=bound(x),x*x*(3-2*x)),
put=(s,t)=>$(s).textContent=t,hide=(s,v)=>$(s).hidden=!!v,
fmt=(s,n)=>s.replace('{n}',n),each=(n,f)=>Array.from({length:n},(_,i)=>f(i)),
dist=([x,y],[u,v])=>hypot(x-u,y-v),
choices=[
 ['¿cuántas ruedas?','none','una','dos','tres'],
 ['¿de qué forma?','redondas','en forma de huevo','una grande y otra chica'],
 ['¿dónde va el cuadro?','sobre las ruedas','un poquito más arriba','hecho bolita a un lado'],
 ['¿dónde va el asiento?','sobre el cuadro','sobre la rueda delantera','sin asiento'],
 ['¿con qué manejo la bici?','un manubrio','una cuchara','con nada'],
 ['¿dónde van los pedales?','en medio','en la rueda delantera','en un palo','sin pedales'],
 ['¿a dónde va la cadena?','a la rueda de atrás','a la rueda de adelante','hasta el asiento','sin cadena'],
 ['¿con timbre?','sí','no']
]
function oval(x,y,w,h=w,egg=0){
 return each(33,i=>{let t=i*PI/16;return [x+w*cos(t)*(1+egg*sin(t)),y+h*sin(t)]})
}
function build(code){
 let [n,kind,frame,seat,bar,pedal,chain,bell]=Array.from(code,Number)
 let a=[],add=(...ps)=>a.push(ps),axle=kind===1?225:244,
 rear=[n===1?236:105,axle],front=[n===1?236:370,kind===2?266:axle]
 for(let x of [105,370,236].slice(0,n)){
  let h=kind===1?81:kind===2&&x===370?40:62
  a.push(oval(x,306-h,kind===1?50:h,h,kind===1?.24:0))
 }
 if(n===1){a[0]=a[0].map(([x,y])=>[x+131,y])}
 let dy=frame===1?-55:0
 let r=[rear[0],rear[1]+dy],f=[front[0],front[1]+dy],hub=[232,248+dy],s=[188,133+dy],u=[325,133+dy]
 if(frame===2){add([18,110],[96,89],[41,45],[73,115],[18,110])}
 else{add(r,s,hub,r);add(s,u,hub);add(f,u,[315,102+dy])}
 if(seat!==2){let x=seat?front[0]:188,y=seat?141:s[1]-13;add([x-37,y],[x+31,y-2],[x+10,y+7],[x-30,y+8],[x-37,y]);add([x,y],[x,seat?front[1]:s[1]])}
 let y=max(18,101+dy)
 if(bar!==2){
  add([315,y],[337,y-10],[370,y-10],[375,y],[360,y+7])
  if(bar)a.push(oval(383,y-10,15,8))
 }
 let p=pedal===1?front:pedal===2?[271,70]:hub
 if(pedal!==3){
  a.push(oval(...p,16))
  add([p[0]-12,p[1]+28],[p[0]-23,p[1]+28],p,[p[0]+23,p[1]-28],[p[0]+34,p[1]-28])
  if(pedal===2)add(hub,p)
 }
 if(chain!==3){
  let [x,z]=[rear,front,seat===1?[front[0],141]:seat===0?[188,s[1]-13]:s][chain]
  if(dist([x,z],p)<12)a.push(oval(x,z,26,21))
  else add([x,z-6],[p[0],p[1]-15],[p[0]+9,p[1]],[p[0],p[1]+15],[x,z+6],[x,z-6])
 }
 if(!bell){add([340,y-10],[340,y-19]);a.push(oval(340,y-24,7))}
 return a.map(l=>l.map(([x,y])=>[round(x),bound(round(y),2,358)]))
}
// Nine bits for each coordinate. Reduce a line by keeping the bends furthest from its chords.
function gap([x,y],[a,b],[u,v]){
 let dx=u-a,dy=v-b,t=bound(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1))
 return hypot(x-a-dx*t,y-b-dy*t)
}
function simplify(a,e){
 if(a.length<3)return a
 let left=[[0,a.length-1]],out=[a[0]]
 while(left.length){
  let [i,j]=left.pop(),d=e,k=0
  for(let h=i+1;h<j;h++){let v=gap(a[h],a[i],a[j]);if(v>d){k=h;d=v}}
  if(k)left.push([k,j],[i,k]);else out.push(a[j])
 }
 return out
}
const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',
id=()=>Array.from(crypto.getRandomValues(new Uint8Array(9)),x=>abc[x&63]).join(''),
pack=a=>a.map(l=>l.map(([x,y])=>abc[x>>3]+abc[(x&7)*8+(y>>6)]+abc[y&63]).join('')).join('.')
function unpack(s){
 if(!s||s.length>2840||!/^[\w.-]+$/.test(s))throw 0
 let ls=s.split('.')
 if(ls.length>120)throw 0
 return ls.map(l=>{
  if(!l.length||l.length%3)throw 0
  return each(l.length/3,i=>{
   let n=abc.indexOf(l[3*i])*4096+abc.indexOf(l[3*i+1])*64+abc.indexOf(l[3*i+2])
   let x=n>>9,y=n&511
   if(x>480||y>360)throw 0
   return [x,y]
  })
 })
}
function entry(s){
 if(typeof s!=='string'||!/^[\w-]{9}[dp]/.test(s))throw 0
 let key=s.slice(0,9),data=s.slice(10)
 if(s[9]==='p'){
  if(data.length!==choices.length||!/^\d+$/.test(data)||choices.some((a,i)=>+data[i]>a.length-2))throw 0
  return {key,lines:build(data),code:data}
 }
 return {key,lines:unpack(data)}
}
function read(v){
 if(!Array.isArray(v)||v.length<2||v.length>9||typeof v[0]!=='string'||!/^[\w-]{9}$/.test(v[0]))throw 0
 let a=v.slice(1).map(entry)
 if(new Set(a.map(b=>b.key)).size!==a.length)throw 0
 return [v[0],a]
}
function encode(b,e){
 return b.key+(b.code?'p'+b.code:'d'+pack(e?b.lines.map(l=>simplify(l,e)):b.lines))
}
const route=location.origin+'/es/bicycle/you/#'
function letter(group,a){
 let list=a.slice(0,8)
 while(list.length){
  for(let e of [0,1,1.5,2,3,4,5.5]){
   let v=[group,...list.map(b=>encode(b,e))]
   if(v.some(s=>s.length>2850))continue
   let url=route+G.write(v)
   if(url.length<4000)return {url,n:list.length}
  }
  list.pop()
 }
 throw 0
}
// A rim can be drawn on its own, or be part of a longer line.
function box(l){
 let x=1e4,y=x,r=-x,b=r
 for(let [u,v] of l){x=min(x,u);r=max(r,u);y=min(y,v);b=max(b,v)}
 return {x,y,r,b,w:r-x,h:b-y,c:[(x+r)/2,(y+b)/2]}
}
function loops(lines){
 let found=[]
 for(let [idx,l] of lines.entries()){
  let a=l.length>160?simplify(l,3):l
  if(a.length>160)a=each(160,i=>a[round(i*(a.length-1)/159)])
  let best=[]
  for(let i=0;i<a.length-4;i++){
   let len=0,area=0,X=500,Y=500,R=0,H=0
   for(let j=i;j<a.length;j++){
    let [x,y]=a[j]
    X=min(X,x);Y=min(Y,y);R=max(R,x);H=max(H,y)
    if(j===i)continue
    let [u,v]=a[j-1];len+=hypot(x-u,y-v);area+=u*y-v*x
    let w=R-X,h=H-Y,d=max(w,h)
    if(j<i+4||min(w,h)<.43*d||d<6)continue
    let close=dist(a[i],a[j])
    if(close>d*.36&&(i||j!==a.length-1||close>d*.55||min(w,h)<.72*d||len<2.25*d))continue
    let ar=abs(area+x*a[i][1]-y*a[i][0])/2,roundness=4*PI*ar/(len+close)**2
    if(roundness<.51||ar<w*h*.54||ar>w*h*.97)continue
    let merit=roundness-.32*close/d+.14*min(w,h)/d+.04*(i===0)+.04*(j===a.length-1)
    best.push({i,j,merit,d})
   }
  }
  let taken=[]
  for(let z of best.sort((a,b)=>b.merit-a.merit)){
   if(taken.some(t=>t.i<z.j&&t.j>z.i))continue
   taken.push(z)
   let i=l.indexOf(a[z.i]),j=l.indexOf(a[z.j],i+1),path=l.slice(i,j+1)
   found.push({...box(path),idx,i,j,path,d:z.d,merit:z.merit})
  }
 }
 return found
}
// Two arcs traced separately may describe one rim. Keep the gap in the pencil.
function halves(lines,span,rings){
 let used=new Set(rings.map(r=>r.idx)),limit=max(5,span*.038)
 for(let [i,a] of lines.entries()){
  if(used.has(i)||a.length<3||dist(a[0],a[a.length-1])<span*.085)continue
  for(let j=i+1;j<lines.length;j++){
   let b=lines[j]
   if(used.has(j)||b.length<3)continue
   if(dist(a[0],b[0])<limit)b=b.slice().reverse()
   if(dist(a[0],b[b.length-1])>limit||dist(a[a.length-1],b[0])>limit)continue
   let path=a.concat(b),r=loops([path]).find(t=>!t.i&&t.j===path.length-1)
   if(!r)continue
   rings.push({...r,idx:i,j:a.length-1,extra:j,arcs:[a,b]})
   used.add(i);used.add(j);break
  }
 }
}
function inspect(b,oriented=false){
 if(b.model)return b.model
 let lines=b.lines,all=box(lines.flat()),span=max(12,all.w,all.h),rings=loops(lines),cfg=b.code&&Array.from(b.code,Number)
 if(!cfg)halves(lines,span,rings)
 let wheels=[],candidates=rings.filter(r=>r.d>span*.145&&r.d>=12&&r.b>=all.b-.16*span)
 if(candidates.length===1){
  let face=candidates[0]
  let inside=rings.filter(q=>q!==face&&q.d<face.d*.35&&q.x>face.x&&q.r<face.r&&q.y>face.y&&q.b<face.b)
  if(inside.some(q=>inside.some(p=>p.c[0]-q.c[0]>face.w*.2&&abs(p.c[1]-q.c[1])<face.h*.12)))candidates=[]
 }
 for(let r of candidates.sort((a,b)=>b.d*b.merit-a.d*a.merit)){
  if(wheels.length===3)break
  if(wheels.length&&(r.d<wheels[0].d*.4||wheels.some(t=>dist(t.c,r.c)<.4*(r.d+t.d))))continue
  wheels.push(r)
 }
 if(cfg)wheels=lines.slice(0,cfg[0]).map((path,idx)=>({...box(path),idx,i:0,j:path.length-1,path}))
 wheels.sort((a,b)=>a.c[0]-b.c[0])
 let n=wheels.length,rest=[]
 lines.forEach((l,i)=>{
  if(wheels.some(w=>w.extra===i))return
  let start=0,ws=wheels.filter(w=>w.idx===i).sort((a,b)=>a.i-b.i)
  for(let w of ws){if(w.i>start)rest.push(l.slice(start,w.i+1));start=w.j}
  if(!ws.length||start<l.length-1)rest.push(l.slice(start))
 })
 // A spoke turns with its rim. A long fork passing through it stays on the frame.
 for(let w of wheels){
  w.spokes=cfg?[]:rest.filter(l=>l.length>1&&l.every(q=>dist(q,w.c)<max(w.w,w.h)*.56)&&
   l.some(p=>dist(p,w.c)>min(w.w,w.h)*.37)&&l.some((p,i)=>i&&gap(w.c,l[i-1],p)<span*.022))
  rest=rest.filter(l=>!w.spokes.includes(l))
 }
 let left=wheels[0]?.c||[all.x,all.b],right=wheels[n-1]?.c||[all.r,all.b],
 base=(left[1]+right[1])/2,mid=all.c[0],tol=max(5,span*.034),
 near=(p,l)=>dist(p,l[0])<=tol||l.some((q,j)=>j&&gap(p,l[j-1],q)<=tol),
 touches=(r,l)=>near(r.c,l)||r.path.some(p=>near(p,l))||l.some(p=>near(p,r.path)),
 frameLines=rest.filter(l=>max(box(l).w,box(l).h)>span*.21),
 joined=new Set(wheels.length?frameLines.filter(l=>touches(wheels[0],l)):[]),
 free=false,
 misc=rings.filter(r=>!wheels.includes(r)&&r.d<span*.23),
 flats=rest.flatMap(l=>l.slice(1).map((p,i)=>box([l[i],p]))).filter(r=>r.w>span*.05&&r.h<r.w*.36&&r.c[1]<base-span*.105),
 seat=flats.filter(r=>r.w<span*.34&&r.c[0]<mid+span*.06).sort((a,b)=>a.y-b.y)[0]?.c,
 bar=flats.filter(r=>r.c[0]>mid+span*.06&&r.w<span*.31).sort((a,b)=>a.y-b.y)[0]?.c,
 bell=misc.some(r=>bar&&dist(r.c,bar)<span*.17&&r.d<span*.1),
 crank=misc.filter(r=>abs(r.c[0]-mid)<span*.24&&r.c[1]>base-span*.26).sort((a,b)=>b.w-a.w)[0]?.c,
 chain=0
 if(!cfg&&!oriented&&n===2){
  let grip=flats.filter(r=>r.w<span*.31&&r.y<base-span*.19)
   .sort((a,b)=>abs(b.c[0]-mid)-abs(a.c[0]-mid))[0]
  if(grip&&grip.c[0]<mid-.2*span){
   let model=inspect({lines:lines.map(l=>l.map(([x,y])=>[all.x+all.r-x,y]))},true)
   model.leftward=true
   return b.model=model
  }
 }
 // Follow the connected pieces from the back wheel, including crossed lines.
 let crosses=(p,q,a,b)=>{
  let side=([x,y],[u,v],[h,k])=>(u-x)*(k-y)-(v-y)*(h-x)
  return side(p,q,a)*side(p,q,b)<0&&side(a,b,p)*side(a,b,q)<0
 }
 let meets=(a,b)=>a.some((p,i)=>near(p,b)||i&&b.some((q,j)=>j&&crosses(p,a[i-1],q,b[j-1])))||b.some(p=>near(p,a))
 for(let l of joined)for(let k of rest)if(!joined.has(k)&&meets(k,l))joined.add(k)
 free=n>=2&&frameLines.length>0&&!joined.size&&wheels.every(w=>rest.every(l=>!touches(w,l)))
 if(n&&crank)for(let l of rest){
  let a=box(l)
  if(a.w<span*.15||a.h>a.w*.46||abs(a.c[1]-crank[1])>tol*2||!l.some(p=>dist(p,crank)<tol*2))continue
  if(abs(a.x-left[0])<tol*2&&a.r>=crank[0]-tol)chain=1
  if(abs(a.r-right[0])<tol*2&&a.x<=crank[0]+tol)chain=2
 }
 if(cfg){
  let [,shape,f,s,h,p,k,r]=cfg,dy=f===1?-55:0
  seat=[ [188,120+dy],[right[0],141],null ][s];bar=h===2?null:[360,max(18,101+dy)]
  crank=[[232,248+dy],right,[271,70],null][p]
  free=!!(n&&f);chain=k===2&&s===2?0:[1,2,3,0][k];bell=!r
 }
 let shaft=crank&&rest.find(l=>{
  if(cfg)return l.length===5&&dist(l[2],crank)<1
  let a=box(l)
  if(dist(l[0],l[l.length-1])<max(a.w,a.h)*.7)return false
  return a.h>span*.065&&a.h<span*.34&&a.w<span*.3&&near(crank,l)&&
   l.some(q=>q[1]<crank[1]-tol)&&l.some(q=>q[1]>crank[1]+tol)
 })
 let drive=!!(crank&&n&&(chain===1||chain===2||wheels.some(w=>dist(w.c,crank)<tol)))
 let egg=wheels.some(r=>abs(r.w-r.h)>.13*max(r.w,r.h)),
 uneven=n>1&&abs(wheels[0].h-wheels[n-1].h)>max(wheels[0].h,wheels[n-1].h)*.24,
 good=!!(n===2&&!egg&&!uneven&&!free&&seat&&bar&&crank&&chain===1&&(!cfg||cfg[3]===0&&cfg[4]===0&&cfg[5]===0)),
 seed=lines.flat().reduce((s,[x,y])=>(s*31+x*11+y)>>>0,13)
 let m={lines,wheels,rest,shaft,drive,n,all,free,seat,bar,crank,chain,bell,egg,uneven,good,seed,cfg}
 return b.model=m
}
const book={
 carry:["peso: casi nada.", "ruedas: con las dos manos basta.", "entrega: a pulso hasta la esquina."],
 solo:["rueda: hace el trabajo de dos.", "rueda: una y muy puntual.", "equilibrio: a cargo de las rodillas."],
 trike:["un triciclo. me quito el sombrero.", "tres ruedas. mis respetos.", "triciclo: un gusto conocer a las tres."],
 egg:["suspensión: viene en las ruedas.", "ruedas: un saltito en cada vuelta.", "paseo: la calle sube y baja.", "las ruedas se acuerdan de cuando eran huevos."],
 uneven:["rueda chica: dos vueltas para contar un cuento.", "ruedas: una da pasos más largos.", "ruedas: distinta talla. misma esquina."],
 pair:["rueda delantera: mucho entusiasmo.", "rueda trasera: le siguió el paso de maravilla.", "ruedas: llegaron juntas.", "ruedas: se hablan.", "rueda delantera: se sabe el camino."],
 free:["cuadro: volví por él.", "cuadro: me esperó donde lo dejé.", "cuadro: hubo que invitarlo dos veces.", "cuadro: ya viene con nosotros."],
 joined:["cuadro: buen apretón de manos.", "cuadro: nadie se soltó.", "cuadro: llegó de una pieza."],
 seat:["asiento: valiente.", "asiento: a mi delantal le gustó.", "asiento: aquí me quedo a vivir."],
 noseat:["asiento: hice el viaje de pie.", "asiento: ya me tocaba estirar las piernas.", "asiento: hoy toca ir de pie."],
 steer:["dirección: qué bonita vuelta dio.", "manubrio: le dio gusto conocer mis manos.", "dirección: la esquina vino a buscarnos."],
 nosteer:["dirección: con las antenas.", "dirección: seguí mi nariz.", "dirección: me incliné un poquito."],
 back:["cadena: entregó el recado.", "cadena: hasta la rueda de atrás.", "cadena: qué gusto volver a verla."],
 front:["cadena: le gusta ir adelante.", "cadena: pidió ir adelante.", "cadena: primera fila."],
 zero:["cadena: puse a trabajar los pies.", "cadena: nos fuimos por el camino bonito.", "cadena: mis botas saben qué hacer."],
 pedal:["pedales: uno sube y el otro baja.", "pedales: mis botas mandan saludos.", "pedales: se dieron una buena vuelta."],
 feet:["pedales: traje los míos.", "pedales: se incluyen dos botas.", "pedales: la calle echó una mano."],
 ring:["timbre: se oyó hasta la panadería.", "timbre: un toque para el camino.", "timbre: lo toqué dos veces. por probar."],
 end:["destino: la esquina, como quedamos.", "mano de obra: con mucho gusto.", "pago: otra vuelta, por favor.", "aceite: una gota. en el delantal.", "próxima revisión: cuando quede poquito lápiz."],
 special:["cadena: hasta el asiento.", "pedales: excelente palo.", "dirección: una cucharada al ras.", "asiento: hasta adelante."],
}
function report(m){
 let {cfg:a,n,good,free,egg,uneven,bell,seat,bar,chain,crank,seed}=m
 let pick=k=>book[k][seed%book[k].length],s=book.special
 let verdict='opinión profesional: quiero una.'
 if(!a){
  let ride=!n?book.carry[2]:good?verdict:free?pick('free'):egg?book.egg[2]:
   n===2?uneven?pick('uneven'):pick('pair'):'prueba en la calle: la gorra sigue en su sitio.'
  let detail=bell?pick('ring'):n&&m.shaft?pick('pedal'):
   ['lápiz: todavía tibio.','viento: las dos antenas coinciden.','herramientas: dos manos.'][seed%3]
  return [ride,detail,pick('end')]
 }
 let first=good?verdict:pick(!n?'carry':n===1?'solo':n===3?'trike':egg?'egg':uneven?'uneven':'pair')
 let choose=[a?.[3]===1?s[3]:pick(seat?'seat':'noseat'),a?.[4]===1?s[2]:pick(bar?'steer':'nosteer'),
 chain===3?s[0]:pick(['zero','back','front'][chain]),a?.[5]===2?s[1]:pick(crank?'pedal':'feet')]
 let i=!n?1:chain>1?2:a?.[5]===2?3:a?.[4]===1?1:a?.[3]===1?0:seed%4
 if(!n)return [first,pick('end'),bell?pick('ring'):book.carry[(seed+1)%3]]
 if(crank&&!m.drive&&chain!==3&&a?.[5]!==2)choose[i]='pedales: dan vueltas por su cuenta.'
 if(!free&&seat&&bar&&chain===1&&i===0)choose[i]=pick('joined')
 return [first,free?pick('free'):choose[i],bell?pick('ring'):free?choose[i]:pick('end')]
}
function story(m){
 let a=[['con las dos manos bajo el dibujo. pesa muy poquito.','una rueda. mantiene el equilibrio hasta el final.','dos ruedas. allá va.','un triciclo. mis respetos.'][m.n]]
 if(!m.cfg&&m.n)a[0]=m.shaft?'se sube al dibujo y sale pedaleando.':'impulsa el dibujo con las botas.'
 if(m.good)a.unshift('se queda mirando un buen rato.')
 if(m.free)a.push('el cuadro se quedó atrás. volvió por él.')
 if(m.egg)a.push('sube y baja a cada vuelta.')
 if(m.cfg&&m.n){
  if(!m.bar)a.push('da la vuelta con las antenas.')
  if(!m.seat)a.push('va de pie.')
  if(!m.shaft)a.push('se impulsa con las botas.')
  if(m.chain===1)a.push('la cadena va a la rueda de atrás.')
  if(m.chain===2)a.push('la cadena va a la rueda de adelante.')
 }
 if(m.chain===3)a.push('la cadena sube al asiento.')
 a.push(m.bell?'en la esquina toca el timbre dos veces.':'llegó a la esquina.')
 return a.join(' ')
}
// The shop sign and the street are painted on the same 480 by 360 board.
let c
const ink='#262a29',pine='#134c47',teal='#267e72',mint='#77b9a0',leaf='#94bd43',
lime='#cddb59',fern='#507b36',red='#c3442a',rust='#852d22',gold='#ffb940',
cream='#ffedbf',paper='#dba869',brown='#724331',blue='#34596a'
function at(x=0,y=0,r=0,z=1,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r||!c.roundRect)c.fillRect(x,y,w,h)
 else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,TAU);c.fill()}
function path(f,d,w=0){
 let p=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}
}
function line(f,w,...ps){
 c.strokeStyle=f;c.lineWidth=w;c.beginPath()
 ps.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()
}
function grad(y,h,...fs){
 let g=c.createLinearGradient(0,y,0,h);fs.forEach((f,i)=>g.addColorStop(i/(fs.length-1),f));return g
}
function type(t,x,y,n,w,f=ink,serif=false){
 c.font=serif?'italic bold '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y,w)
}
function page(g,w,h,fn){
 c=g
 let W=c.canvas.width,H=c.canvas.height,z=min(W/w,H/h)
 at();c.lineJoin=c.lineCap='round';if(w===84)c.clearRect(0,0,W,H);else rect(pine,0,0,W,H)
 at((W-w*z)/2,(H-h*z)/2,0,z);fn();pop();pop()
}
function stock(){
 rect(grad(0,360,'#f2ca8e',paper,'#d39b5e'),0,0,480,360)
 for(let i=1;i<550;i++){
  let x=i*137.09%480,y=i*i*17.23%360
  rect(i%2?'#73361619':'#fff5bb44',x,y,1+i%6,.85)
 }
}
function stroke(l,w=4){
 if(l.length===1)o(ink,...l,w/2)
 else{
  line('#49362a88',w+1,...l);line(ink,w*.7,...l)
  at(.8,-.7);line('#2f272750',w*.42,...l);pop()
 }
}
function pencil(x,y){
 at(x,y,.65)
 path(ink,'-2 0L-9 -23H9L2 0Z');path('#f6d8a2','-2 -7L-9 -26H9L2 -7Z')
 rect(gold,-9,-152,18,129);rect('#ed7427',3,-152,6,129);rect('#fff0ac',-7,-144,3,120)
 rect(red,-9,-170,18,19,5);rect(blue,-10,-155,20,16);rect(cream,-10,-151,20,3);pop()
}
function timer(x,y,r,sec){
 at(x,y,0,r/40)
 o('#43261355',1,5,39);rect(rust,-31,22,62,16,5);rect(red,-9,-42,18,11,3)
 o(rust,0,0,38);o('#ed5734',0,-2,37);o(cream,0,-2,31)
 for(let i=0;i<40;i++){at(0,-2,i*TAU/40);rect(ink,-.8,-29,1.6,i%5?3:6);pop()}
 at(0,-2,sec*TAU/40);path(red,'-5 -17L0 -28L5 -17Z');pop()
 type(String(Math.ceil(sec)),0,-1,24,33);pop()
}
function boot(x,y,r){
 at(x,y,r);path(ink,'-6 -10H5L6 -4Q22 -6 19 4H-7Z')
 path(red,'-5 -9H4L5 -2Q17 -5 18 1H-5Z');rect(gold,-6,-11,11,4,1);pop()
}
function leg(x,y,i,walk){
 let k=[x*.42+(walk?14:30)+i*7,y*.42-(walk?1:30)]
 line(ink,6,[0,0],k,[x,y]);line(leaf,3,k,[x,y])
 let r=Math.atan2(k[1],k[0])
 at(0,0,r);o(ink,0,0,9);o(fern,hypot(...k)/2,0,hypot(...k)/2+2,8);o(i>0?lime:leaf,hypot(...k)/2,-2,hypot(...k)/2,5);pop()
 boot(x,y,walk?.18*i:0)
}
function arm(hand,i){
 let elbow=[(hand[0]+17)*.45-9+i*6,(hand[1]-36)*.5+18]
 line(ink,6,[13,-43],elbow,hand);line(i<0?fern:leaf,3,[13,-43],elbow,hand)
 at(...hand);o(ink,0,0,7);o(lime,0,-1,5.7)
 for(let j=-1;j<=1;j++)o(fern,2+j*3,2,1,2);pop()
}
function hopper(t,lean,tip,coat=0,turn=false){
 let fabric=[blue,rust,pine,'#70476a'][coat%4]
 at(0,0,lean)
 // hind wing, three veins, apron with a spanner in its pocket
 path(ink,'14 -55Q-35 -33 -65 12Q-8 15 22 -32Z')
 path(fern,'12 -52Q-32 -31 -60 9Q-14 8 18 -30Z')
 path('#a9c465','9 -46L-51 5M-27 -15L-45 -12M-18 -22L-23 -4',1.7)
 o(ink,6,-24,20,36,.33);o(leaf,6,-25,18,34,.33)
 path(ink,'-8 -48Q15 -39 28 -53L27 -20L37 3Q10 13 -17 2L-10 -27Z')
 path(fabric,'-6 -46Q17 -36 26 -50L25 -19L33 1Q9 11 -14 0L-8 -26Z')
 path(cream,'-4 -43L-1 -30L22 -30L25 -45',1.6)
 path('#181e28a6','-7 -4Q-10 -21 1 -14T12 1Z')
 rect('#e0d5ae',13,-28,3,19);o('#e0d5ae',14,-29,4);o(fabric,15,-31,2.5)
 rect(ink,5,-19,17,13,2);rect('#6392a1',6,-18,15,10,2);rect(gold,7,-18,13,2)
 path(red,'5 -53L-28 -64L-20 -54L-32 -46L9 -49Z');o('#eb6034',15,-52,16,6,.24)
 at(21,-75,tip+.035*sin(5*t),turn?-1:1,1)
 for(let j of [-1,1]){
  let x=10+j*32+4*sin(t*7+j)
  path(ink,'0 -17Q'+j*12+' -53 '+x+' -52',2.5)
  o(ink,x,-52,3.6);o(gold,x-.6,-53,2)
 }
 o(ink,-1,0,31,26,.2);o(leaf,0,-1,29,24,.2)
 o(lime,9,6,26,15,-.05);o(fern,-18,7,6,5)
 for(let j of [0,1]){
  let x=5+j*18
  o(ink,x,-6,11,14);o('#fff8d7',x,-6,9.5,12.6);o(ink,x+3,-5,5,8)
  o('white',x+4,-8,2.2)
  if(t%3.8>3.66){o(leaf,x,-6,11,14);line(ink,1.5,[x-6,-5],[x+7,-6])}
 }
 o(lime,29,6,8,6);o(fern,30,4,1.3)
 path(ink,'9 11Q16 19 27 11',2);o('#f47c45',0,9,5,3)
 for(let j=0;j<3;j++)o(fern,-12+4*j,3-j%2*5,1.3)
 at(-4,-19,-.13-.22*tip)
 path(ink,'-28 6Q-27 -18 -1 -17Q18 -18 24 -1L40 -2Q48 6 19 7Z')
 path(red,'-26 3Q-22 -17 1 -15Q17 -14 21 0Z')
 path('#ff8346','-17 -3Q-8 -16 7 -12',3)
 path(rust,'-22 4L34 0Q43 4 20 6Z');o(gold,-2,-16,4,2);pop()
 pop();pop()
}
function shop(covered){
 rect(grad(0,317,'#123636','#246255'),0,0,480,360)
 for(let x=0;x<480;x+=30)rect('#081f2433',x,0,2,310)
 for(let side of [0,1]){
  at(side?480:0,0,0,side?-1:1,1)
  rect(brown,0,74,127,153);rect('#a66a3c',0,78,122,141)
  for(let i=0;i<112;i++)o('#78432a',7+i%8*15,84+floor(i/8)*10,1.6)
  for(let j=0;j<3;j++){
   at(22+j*38,100+j%2*22,.12-j*.13,.8+j*.1)
   rect(ink,-6,1,12,70,5);rect('#b3b698',-5,0,10,67,4)
   if(j===1){rect(rust,-9,28,18,49,6);rect(red,-7,30,9,41,4)}
   else{o('#b3b698',0,0,12);path(brown,'-7 -15L-5 0L1 6L7 -2V-15Z');o(ink,0,58,3)}
   pop()
  }
  rect(ink,0,222,137,12);rect('#e19253',0,220,137,5)
  rect(brown,0,0,13,360);rect('#f2af58',11,0,3,360)
  pop()
 }
 rect('#f4b34822',135,46,210,212)
 for(let i=0;i<16;i++){let x=i*30;rect(i%2?red:cream,x,0,30,27);o(i%2?red:cream,x+15,26,15,13)}
 if(covered){
  for(let i=0;i<16;i++){let x=i*30;rect(i%2?'#903127':'#b4432a',x,40,31,244);o(i%2?'#903127':'#b4432a',x+15,283,15,10)}
  for(let y=49;y<282;y+=33)rect('#ffb35944',0,y,480,4)
  rect(gold,0,268,480,6)
  at(240,154,-.06);rect(brown,-126,-47,252,99,10);rect(cream,-126,-52,252,98,10)
  type('tú primero',0,-5,43,222,pine,true);pop()
  line(cream,3,[425,40],[425,213]);o(gold,425,213,7);path(gold,'425 215L415 242H435Z')
 }else{
  at(218,267,0,1.55);arm([74,0],-1);hopper(1,.05,.06);arm([-42,-2],1);pop()
 }
 rect(brown,0,273,480,87);rect('#c78047',0,269,480,53)
 for(let i=0;i<32;i++)rect('#7a411f66',i*118%480,275+i*31%41,44,1)
 rect('#e39855',0,322,480,5);rect('#572d23',0,330,480,4)
 at(239,286,-.04);rect('#68342666',-103,-9,208,40);rect('#edbd7d',-105,-12,208,39);pop()
 timer(75,270,46,40);at(298,295,.63,.8);pencil(0,0);pop()
}
function street(scroll,last){
 rect(grad(0,277,'#67b9be','#ffedb2','#ffb773'),0,0,480,360)
 o('#fff2b7',384,58,35)
 for(let i=0;i<5;i++){
  let x=(i*159+900-scroll*.07)%730-100,y=38+i%3*32
  o('#fff8dc99',x,y,61,6);o('#fff8dc99',x-19,y-6,24,9)
 }
 for(let i=0;i<3;i++){
  at(105+26*i-scroll*.03,52+11*sin(i*8));path(pine,'-9 -2Q-3 -3 0 3Q2 -4 10 -5',1.7);pop()
 }
 for(let i=0;i<8;i++)o('#7ca58f',(i*110+1760-scroll*.17)%880-150,192,132,74+22*sin(i*7))
 for(let i=0;i<7;i++){
  let x=(i*142+1988-scroll*.59)%994-190,y=104+22*sin(4*i)
  at(x,y)
  let wall=['#dda068','#e2b574','#d57a56','#efc784'][i%4]
  rect(wall,0,0,143,280-y);rect('#bf6646',0,0,10,271-y)
  rect(brown,0,-8,142,9);rect('#fce3a7',0,2,142,7);rect(wall,110,-29,15,28)
  for(let j of [23,82]){
   rect(cream,j,18,38,48);rect(blue,j+4,22,30,40)
   rect('#94c4b6',j+7,24,25,29);rect(cream,j+17,22,3,40);rect(cream,j+3,38,30,3)
   rect(rust,j-2,64,42,5)
  }
  rect(pine,13,83,118,186-y+85);rect('#95c5ad',20,92,62,158-y+80)
  rect('#d5e2b9',23,93,4,57);rect(teal,89,93,35,155-y+85)
  for(let j=0;j<9;j++){
   let f=j%2?cream:i%2?teal:red
   rect(f,9+j*14,75,14.3,16);o(f,16+j*14,91,7,7)
  }
  pop()
 }
 rect('#fff2ce9c',0,0,480,276)
 for(let i=0;i<3;i++){
  let x=(i*360+2160-scroll*.85)%1080-234
  rect('#875e43',x,154,11,124)
  for(let j=0;j<7;j++)o(j%2?'#76a363':'#9fb458',x+34*cos(4*j),146+32*sin(4*j),33)
  rect('#594638',x-10,268,32,10,3)
 }
 rect('#e8bd82',0,275,480,85);rect('#ffdf9c',0,278,480,9)
 rect('#ac7652',0,287,480,4);rect('#fcd698',0,291,480,68)
 for(let i=0;i<48;i++)rect(i%3?'#c98e5a77':'#fff2be',(i*101+2400-scroll)%600-50,296+i*97%63,6+i%24,2)
 let x=442+1000-last
 if(x<510){
  rect(pine,x-4,123,9,171);rect(pine,x-11,271,23,24,3);o(gold,x,122,7)
  at(x,147);path(pine,'-54 -14H14L36 0L14 14H-54Z');path(cream,'-38 0H17M7 -8L17 0L7 8',4);pop()
  for(let i=0;i<4;i++)rect(cream,x-5,214+i*14,11,6)
 }
}
// Each rim rests on its actual lowest point after rotation. The axle heights
// set the tilt of the original frame. Feet and gloves follow its moving anchors.
function rider(m,t,x,y,size=1,coat=0,spin=1){
 let {wheels,rest,n,all,seat,bar,crank,free,good,bell}=m
 let z=min(284/max(all.w,1),157/max(all.h,1),3),X=all.c[0],Y=all.b
 let map=([u,v])=>[(u-X)*z,(v-Y)*z],start=good?.24:.055,
 travel=E((t-start)/(.91-start)),d=1000*travel,
 slip=free?E((t-.05)/.15)-E((t-.29)/.17):0
 if(free)d=1000*E((t-.46)/.46)+133*slip
 let step=d/21,look=good?E(t/.1)-E((t-.19)/.05):slip
 at(x,y,0,size)
 o('#77452334',0,6,143,10)
 if(!n){
  let bob=abs(sin(step))*5
  at(-68,-79-bob)
  for(let j of [-1,1])leg(j*26*cos(step),81+bob-max(0,j*sin(step))*19,j,true)
  hopper(step,.03,.14*sin(step),coat)
  let held=rest.map(l=>l.map(p=>{
   let [x,y]=map(p);return [103+x*.63,y*.63+10+sin(step)*x*.04]
  }))
  for(let l of held)stroke(l)
  let tips=held.flat()
  for(let j of [-1,1]){
   let aim=[98+j*33,-18]
   let hand=tips.reduce((a,b)=>dist(a,aim)<dist(b,aim)?a:b)
   arm([hand[0]+j*3,hand[1]],j)
  }
  pop()
 }else{
  let hubs=wheels.map(w=>{
   let [x,y]=map(w.c),r=(w.h+w.w)*z/4,a=spin*d/max(r,8),pts=w.path.map(([i,j])=>[(i-w.c[0])*z,(j-w.c[1])*z])
   let top=max(...pts.map(([u,v])=>v*cos(a)+u*sin(a)))
   return {x,y,a,pts,lift:-top-y,w}
  })
  let l=hubs[0],r=hubs[n-1],slope=n>1?bound((r.lift-l.lift)/max(24,r.x-l.x),-.48,.48):0
  let lift=x=>l.lift+(x-l.x)*slope,pt=p=>{let [x,y]=map(p);return [x,y+lift(x)]}
  let hip=seat?pt(seat):[n===1?l.x:-26,-119+lift(-26)]
  let [hx,hy]=hip
  hx=bound(hx,-102,98);hy=bound(hy,-166,-72)-(!seat?8*abs(sin(step)):0)
  let axis=crank?pt(crank):null,pedal=m.shaft&&slip<.05?axis:null,ph=spin*d/46
  function foot(j){
   if(pedal){
    let [u,v]=m.shaft[j>0?0:m.shaft.length-1],dx=(u-crank[0])*z,dy=(v-crank[1])*z,a=ph*(1-slip)
    return [pedal[0]-125*slip+dx*cos(a)-dy*sin(a)-hx,pedal[1]+dx*sin(a)+dy*cos(a)-hy]
   }
   return [24+j*29*cos(step),-hy-4-max(0,j*sin(step))*25]
  }
  for(let w of hubs){
   at(w.x,w.y+w.lift,w.a)
   if(w.w.arcs)for(let a of w.w.arcs)stroke(a.map(([x,y])=>[(x-w.w.c[0])*z,(y-w.w.c[1])*z]))
   else stroke(w.pts)
   for(let l of w.w.spokes)stroke(l.map(([x,y])=>[(x-w.w.c[0])*z,(y-w.w.c[1])*z]))
   pop()
  }
  at(hx,hy);leg(...foot(-1),-1,!pedal);pop()
  let shift=-125*slip
  for(let line of rest){
   if(line===m.shaft){
    at(axis[0]+shift,axis[1],ph*(1-slip));stroke(line.map(([x,y])=>[(x-crank[0])*z,(y-crank[1])*z]));pop()
   }else stroke(line.map(p=>{
    let [u,v]=pt(p);return [u+shift,v+slip*(map(p)[1]-v)]
   }))
  }
  let handle=bar?pt(bar):[hx+72,hy-44]
  at(hx,hy)
  let hands=j=>[handle[0]-hx+shift+j*4,handle[1]-hy+j*3+(bar?0:sin(step)*6)]
  let ring=bell&&t>.9?sin((t-.9)*PI*10):0
  arm(hands(-1),-1)
  hopper(step,.06+.17*!!bar-.35*look,.07*sin(ph)+.43*look,coat,slip>.65)
  leg(...foot(1),1,!pedal)
  arm(bar?[hands(1)[0],hands(1)[1]-ring*11]:[54,-63+sin(step)*9],1)
  pop()
 }
 if(bell&&t>.9&&t<1){
  at(117,-194,0,1+.13*sin(t*220))
  for(let i=-1;i<=1;i++){at(0,0,i*.58);line(rust,4,[0,-9],[0,-26]);pop()}
  pop()
 }
 pop()
 return d
}
function road(a,t,turned=false){
 let single=a.length===1,m=inspect(a[0]),s=m.good?.24:.055
 if(single&&m.leftward&&!turned){
  at(480,0,0,-1,1);road(a,t,true);pop();return
 }
 let d=single&&m.free?1000*E((t-.46)/.46)+133*(E((t-.05)/.15)-E((t-.29)/.17)):1000*E((t-(single?s:.055))/(.91-(single?s:.055)))
 let rows=a.length>2?2:1
 if(rows===2){
  for(let i=0;i<2;i++){
   at(0,i*180,0,.5)
   c.beginPath();c.rect(0,0,960,360);c.clip()
   for(let j=0;j<2;j++){
    at(j*480,0);c.beginPath();c.rect(0,0,480,360);c.clip()
    street(d+i*280+j*96,j?d:0);pop()
   }
   pop()
  }
 }else street(d,d)
 if(single)rider(m,t,202+67*E((d-140)/860)+62*(m.free?E((t-.05)/.15)-E((t-.29)/.17):0),316)
 else{
  let cols=Math.ceil(a.length/rows)
  a.forEach((b,i)=>{
   let j=floor(i/cols),k=i%cols,w=466/cols,z=min(w/354,326/rows/320)
   let u=bound(t*1.11-i*.012)
   let x=240+w*(k-(min(cols,a.length-j*cols)-1)/2)+6*sin(j*7+u*12)*sin(PI*u)
   let model=inspect(b)
   at(x,0,0,model.leftward?-1:1,1)
   rider(model,u,0,rows===2?159+j*180:318,z,i,model.leftward?-1:1)
   pop()
  })
 }
}
function intake(b,t){
 let turn=E((t-.45)/.65),face=cos(PI*turn)
 stock()
 at(240,180,0,max(.01,abs(face)),1);at(-240,-180)
 if(face>0){
  rect('#f6da9e',8,6,464,348)
  for(let l of b.lines)stroke(l)
 }else ticket(inspect(b),bound((t-1.1)/2.1)*3)
 pop();pop()
 if(t<1.1||t>=3.2){at(58,343,0,.65);hopper(t,.1,.25);arm([61,-18],1);pop()}
}
function ticket(m,progress=3){
 at(240,180,-.026)
 rect('#331c1755',-193,-133,398,284,4);rect('#fff3d4',-199,-142,398,284,4)
 for(let i=0;i<19;i++)for(let j of [-1,1])o(pine,-181+i*20,j*142,4)
 type('nota del taller',0,-103,34,270,rust,true)
 for(let i=0;i<3;i++){
  let rows=G.fold(report(m)[i],30,2)
  let u=bound(progress-i),y=-48+62*i
  at();c.beginPath();c.rect(-185,y-30,370*u,60);c.clip()
  rows.forEach((s,j)=>type(s,0,y+(j-(rows.length-1)/2)*25,23,367))
  pop()
  rect('#97724e77',-180,y+29,360,1)
  if(u>0&&u<1){
   let x=-185+370*u,v=y+8+3*sin(60*u)
   pencil(x,v)
   at(x+45,v+23,0,-.46,.46);hopper(progress,.08,.2);arm([74,-80],1);pop()
  }
 }
 pop()
}
const demo={lines:[oval(111,245,68,60,.22),oval(364,238,50,72,.19),
 [[114,243],[186,136],[229,252],[115,245]],[[187,136],[317,143],[230,252]],
 [[366,239],[317,143],[309,97],[350,92],[367,103],[350,114]],[[150,128],[217,125],[190,137],[150,128]],
 oval(227,250,18),[[209,277],[226,249],[247,223],[265,224]],[[236,240],[365,232],[369,241],[228,261],[232,241]],oval(339,80,10)]}
function poster(){
 street(780,1000)
 at(118,106,-.06)
 rect('#482e2755',-99,-78,209,178,10);rect(pine,-103,-85,209,178,10)
 rect(gold,-96,-78,195,164,8);rect(pine,-93,-75,189,158,6)
 type('dibuja una',1,-27,48,170,cream,true);type('bici',0,31,54,174,gold,true)
 pop()
 rider(inspect(demo),.68,342,242,.83)
}
function trace(lines,u){
 stock()
 let lengths=lines.map(l=>l.reduce((a,p,i)=>a+(i?dist(p,l[i-1]):6),0))
 let left=u*lengths.reduce((a,b)=>a+b,0),tip
 for(let [i,l] of lines.entries()){
  let a=[l[0]];left-=6
  for(let j=1;j<l.length&&left>0;j++){
   let [x,y]=l[j-1],d=dist(l[j-1],l[j]),k=min(1,left/(d||1))
   a.push([x+(l[j][0]-x)*k,y+(l[j][1]-y)*k]);left-=d
  }
  tip=a[a.length-1];stroke(a)
  if(left<=0)break
 }
 if(tip&&u<1)pencil(...tip)
}
const seconds=18
function movie(g,t,b){
 if(g.canvas.width>g.canvas.height)return page(g,480,252,poster)
 page(g,480,600,()=>{
  let m=inspect(b)
  rect(grad(0,600,pine,'#092d31'),0,0,480,600)
  type('dibuja una bici',240,61,43,436,cream,true)
  at(0,114);c.beginPath();c.rect(0,0,480,360);c.clip()
  if(t<4.5)trace(b.lines,bound(t/4.15))
  else if(t<14)road([b],(t-4.5)/9.5)
  else ticket(m)
  pop()
  if(t<4.5)timer(240,534,50,max(0,40-t*40/4.15))
  else if(t<14){
   let words=!m.n?'pesa muy poquito.':m.free&&t<9?'un momento. el cuadro.':report(m)[0]
   let rows=G.fold(words,29,2)
   rows.forEach((s,i)=>type(s,240,534+(i-(rows.length-1)/2)*32,27,446,gold,true))
  }else type('la esquina. como quedamos.',240,533,28,445,gold,true)
 })
}
// The same little hammers strike the spring and the bell in the shop and on film.
let ac,muted=false,away=false,job=null,file=null
function hush(){G.close(ac);ac=null;G.loud(false)}
function wake(explicit=false){
 if(muted||away||job)return
 try{
  if(explicit)G.loud(true)
  if(ac?.state==='interrupted'){G.close(ac);ac=null}
  if(!ac||ac.state==='closed')ac=new(window.AudioContext||window.webkitAudioContext)()
  let a=ac
  if(a.state==='running')return
  let src=a.createBufferSource()
  src.buffer=a.createBuffer(1,1,a.sampleRate);src.connect(a.destination);src.start()
  a.resume().catch(()=>{if(ac===a)retry()})
  setTimeout(()=>{if(ac===a&&a.state!=='running')retry()},900)
 }catch{retry()}
}
function retry(){
 muted=true;hush();put('#sound','probar sonido');$('#sound').setAttribute('aria-pressed','false')
}
function strike(a,rate,t,f,volume,len){
 for(let i=0,j=round(t*rate);i<rate*len*5&&j+i<a.length;i++){
  let s=i/rate
  a[j+i]+=volume*min(1,s*1300)*Math.exp(-s/len)*(sin(TAU*f*s)+.37*sin(TAU*f*2.72*s))
 }
}
function chime(bell=false){
 if(muted||away)return
 if(ac?.state!=='running')return retry()
 try{playChime(bell)}catch{retry()}
}
function playChime(bell){
 let s=ac.createBufferSource(),r=ac.sampleRate
 s.buffer=ac.createBuffer(1,round(1.5*r),r)
 for(let i=0;i<(bell?2:7);i++)strike(s.buffer.getChannelData(0),r,i*(bell?.29:.048),bell?1480:890,bell?.21:.085,bell?.21:.065)
 s.connect(ac.destination);s.start()
}
const louder=(b,k)=>{for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
function soundtrack(b){
 let r=48000,s=new AudioBuffer({numberOfChannels:1,sampleRate:r,length:r*seconds}),a=s.getChannelData(0)
 for(let i=0;i<16;i++)strike(a,r,i*.26,690+200*(i%2),.06,.022)
 for(let i=0;i<7;i++)strike(a,r,4.16+i*.048,890,.085,.065)
 let m=inspect(b)
 for(let i=0;i<42;i++)strike(a,r,5+i*.19,m.n?320+i%3*70:116,.037,.038)
 if(m.bell)for(let t of [13.05,13.34])strike(a,r,t,1480,.21,.21)
 strike(a,r,14,147,.18,.065)
 return s
}
$('#sound').onclick=()=>{
 if(file)fresh()
 muted=!muted
 if(muted)hush();else {wake(true);if(muted)return}
 put('#sound',muted?'sin sonido':'con sonido');$('#sound').setAttribute('aria-pressed',String(!muted))
}
let mode='welcome',group,windowBikes=[],incoming=[],mine,selected,lines=[],pen=null,
 started=null,rideStart=0,length=0,cast=[],raf=0,rang=false,hiddenAt=0,
 destination='',here='',lastSecond=-1,shownCount=0
const clock=$('#clock'),label=s=>C.setAttribute('aria-label',s),
 announce=s=>put('#live',s),focus=()=>{$('h1').focus({preventScroll:true});window.scrollTo(0,0)}
function change(k){
 cancelAnimationFrame(raf);mode=k
 for(let s of ['welcome','work','watch','results'])hide('#'+s,s!==k)
 document.body.classList.toggle('pencil',k==='work')
 put('#note','')
}
function render(){
 if(away||job)return
 let g=C.getContext('2d')
 page(g,480,360,()=>{
  if(mode==='welcome')shop(!!incoming.length)
  if(mode==='work'){stock();for(let l of lines)stroke(l)}
  if(mode==='watch'){
   let elapsed=now()-rideStart
   if(elapsed<0)intake(cast[0],elapsed+4)
   else road(cast,bound(elapsed/length))
  }
  if(mode==='results')road(cast,1)
 })
 if(mode==='work'){
  let sec=started===null?40:max(0,40-now()+started)
  page(clock.getContext('2d'),84,84,()=>timer(42,43,39,sec))
 }
}
function tick(){
 if(away||job)return
 if(mode==='work'){
  let s=started===null?40:Math.ceil(40-now()+started)
  if(s<=0){chime();finish();return}
  if(s!==lastSecond){
   lastSecond=s
   let msg=s===1?'queda un segundo.':fmt('quedan {n} segundos.',s)
   put('#time',started===null?'el reloj arranca con tu primer trazo.':msg)
   if([20,10,5].includes(s))announce(msg)
   render()
  }
  if(started===null)return
 }else if(mode==='watch'){
  let u=(now()-rideStart)/length,m=inspect(cast[0])
  if(u>=.90&&!rang){rang=true;if(cast[0]!==demo&&cast.some(b=>inspect(b).bell))chime(true)}
  if(u>=1){results();return}
  if(cast.length===1&&u>=0){
   let s=!m.n?'pesa muy poquito.':m.free&&u>.19&&u<.46?'un momento. el cuadro.':m.good&&u<.2?'…':report(m)[0]
   if($('#note').textContent!==s)put('#note',s)
  }
  render()
 }else return
 raf=requestAnimationFrame(tick)
}
function fresh(){
 I.replaceChildren();B.hidden=true;B.value='';file=null;F.textContent='en video'
}
function opening(){
 put('#peek','solo ver')
 change('welcome');hide('#peek',!incoming.length);hide('#cloth',!incoming.length);hide('#hello',incoming.length)
 label(incoming.length?'una tela de rayas tapa la vitrina del taller.':'un saltamontes con el delantal manchado de aceite en el taller.')
 render()
}
function begin(){
 wake();change('work');started=null;lines=[];lastSecond=-1
 label('papel de estraza. dibuja con el dedo, el ratón o el lápiz.');$('#undo').disabled=$('#done').disabled=true
 focus();tick()
}
$('#draw').onclick=begin
function release(){
 if(!pen)return
 let p=pen;pen=null
 if(C.hasPointerCapture(p.id))C.releasePointerCapture(p.id)
}
function point(e){
 if(!pen)return
 let r=C.getBoundingClientRect(),l=pen.line
 let u=(e.clientX-r.left)*480/r.width,v=(e.clientY-r.top)*360/r.height
 if(l.length&&(u<0||u>480||v<0||v>360)){
  let [x,y]=l[l.length-1]
  let t=min(u<0?x/(x-u):u>480?(480-x)/(u-x):1,v<0?y/(y-v):v>360?(360-y)/(v-y):1)
  if(dist([x,y],[u,v])*t>=1.5)l.push([round(x+(u-x)*t),round(y+(v-y)*t)])
  return release()
 }
 let p=[round(bound((e.clientX-r.left)/r.width)*480),round(bound((e.clientY-r.top)/r.height)*360)]
 if(!l.length||dist(p,l[l.length-1])>=1.5)l.push(p)
 if(l.length>=600)pen.line=lines[lines.length-1]=simplify(l,1.6).filter((_,i,a)=>a.length<480||i%2===0||i===a.length-1)
}
C.addEventListener('touchmove',e=>{if(pen&&e.cancelable)e.preventDefault()},{passive:false})
C.onpointerdown=e=>{
 if(mode!=='work'||pen||away||e.button!==0)return
 if(lines.length>=120){put('#note','se acabó el papel. deshaz un trazo o sal a dar una vuelta.');return}
 try{C.setPointerCapture(e.pointerId)}catch{return}
 let l=[];lines.push(l);pen={id:e.pointerId,line:l};point(e)
 $('#undo').disabled=$('#done').disabled=false
 if(started===null){started=now();lastSecond=-1;tick()}
 render()
}
let paintDue=false
C.onpointermove=e=>{
 if(pen?.id!==e.pointerId)return
 for(let p of e.getCoalescedEvents?.()||[])point(p)
 point(e)
 if(!paintDue){
  paintDue=true
  requestAnimationFrame(()=>{paintDue=false;if(mode==='work')render()})
 }
}
C.onpointerup=e=>{
 if(pen?.id!==e.pointerId)return
 if(ac?.state!=='running')wake()
 point(e);release();render()
}
C.onpointercancel=C.onlostpointercapture=e=>{if(pen?.id===e.pointerId)release()}
$('#undo').onclick=()=>{
 release();lines.pop();put('#note','');$('#undo').disabled=$('#done').disabled=!lines.length
 if(!lines.length){cancelAnimationFrame(raf);started=null;lastSecond=-1;tick()}
 else render()
}
function finish(){
 release()
 if(!lines.length){started=null;lastSecond=-1;tick();return}
 let a=lines.map(l=>simplify(l,1))
 for(let e=1.5;pack(a).length>2840;e*=1.25)a=a.map(l=>simplify(l,e))
 append({key:id(),lines:a})
}
$('#done').onclick=()=>{wake();finish()}
$('#back').onclick=()=>{release();if(selected)results();else opening();focus()}
choices.forEach(([q,...options],i)=>{
 let l=document.createElement('label');l.textContent=q
 let s=document.createElement('select')
 options.forEach((v,j)=>s.add(new Option(v,j)))
 s.selectedIndex=i===0?2:0
 let face=document.createElement('span')
 face.className='choice';face.setAttribute('aria-hidden','true')
 l.append(face,s);$('#list').append(l)
 function show(){
  face.textContent=s.options[s.selectedIndex].text+' ▾'
  face.style.opacity=s.disabled?'.6':'1'
 }
 show();D.addEventListener('change',show)
})
const [quantity,shape,,saddle,,pedals,chain]=D.querySelectorAll('select')
quantity.onchange=saddle.onchange=()=>{
 let none=quantity.value==='0'
 function block(menu,i,off,fallback){
  menu.options[i].disabled=off
  if(off&&menu.selectedIndex===i)menu.selectedIndex=fallback
 }
 shape.disabled=none
 block(shape,2,+quantity.value<2,0)
 block(saddle,1,none,0)
 block(pedals,1,none,0)
 block(chain,0,none,3)
 block(chain,1,none,3)
 block(chain,2,saddle.value==='2',3)
}
G.fit(D);G.fit(J)
$('#parts').onclick=()=>{D.showModal();D.scrollTop=0}
$('#cancel').onclick=()=>D.close()
D.querySelector('form').onsubmit=e=>{
 e.preventDefault();wake()
 let code=Array.from(D.querySelectorAll('select'),s=>s.value).join('')
 D.close();append({key:id(),lines:build(code),code})
}
// Only branches with a shared window number meet automatically. Opening the
// curtain is what admits a drawing. No one else's chat is consulted.
function union(...lists){
 let a=new Map()
 for(let b of lists.flat())if(!a.has(b.key))a.set(b.key,b)
 return [...a.values()]
}
function cache(){
 try{
  let data=JSON.parse(localStorage.getItem('bicycle.'+group))
  if(Array.isArray(data)&&data.length<=8)return data.map(entry)
 }catch{}
 return []
}
function remember(){
 try{localStorage.setItem('bicycle.'+group,JSON.stringify(windowBikes.map(b=>encode(b,0))))}catch{}
}
function collect(first=[]){
 let bikes=union(first,windowBikes,incoming,cache())
 shownCount=bikes.length
 windowBikes=bikes.slice(0,8);remember()
}
function append(b){
 mine=b;collect([b]);ride([b])
}
$('#peek').onclick=()=>{
 if(incoming.length){collect();ride([incoming[0]])}
 else{results();focus()}
}
function ride(a){
 if(a[0]!==demo)wake()
 fresh();change('watch')
 cast=a;selected=a[0];length=a.length===1?10:15;rideStart=now()+(a.length===1?4:0);rang=false
 label(a.length===1?story(inspect(selected)):fmt('{n} bicis de paseo en grupo.',a.length))
 focus()
 if(calm.matches){results();return}
 if(a.length>1)put('#note','salió todo el taller a dar una vuelta.')
 tick()
}
function results(){
 let returnFocus=document.activeElement===$('#skip')
 if(selected!==demo&&windowBikes.length<8&&cache().some(b=>!windowBikes.some(t=>t.key===b.key)))collect()
 change('results');render()
 let m=inspect(selected),multi=cast.length>1
 label(multi?fmt('{n} bicis en la esquina.',cast.length):story(m))
 put('#note',multi?'llegaron todas.':story(m))
 if(returnFocus){$('#note').tabIndex=-1;$('#note').focus({preventScroll:true})}
 hide('#slip',multi)
 let list=$('ol');list.replaceChildren()
 for(let s of report(m)){let li=document.createElement('li');li.textContent=s;list.append(li)}
 hide('#theirs',!mine||!incoming.length||selected===incoming[0]&&!multi);hide('#film',!mine);hide('#all',windowBikes.length<2)
 let w=$('#window');w.replaceChildren()
 for(let s of ['#send','#count','#window','#results>h2','#merge'])hide(s,selected===demo)
 if(selected===demo){announce(report(m).join(' '));return}
 windowBikes.forEach((b,i)=>{
  let key=document.createElement('button'),tile=document.createElement('canvas')
  tile.width=360;tile.height=270;key.append(tile);w.append(key)
  key.setAttribute('aria-label',fmt('ver la bici {n} en marcha.',i+1)+' '+story(inspect(b)))
  key.setAttribute('aria-pressed',String(!multi&&selected===b))
  key.onclick=()=>ride([b])
  page(tile.getContext('2d'),480,360,()=>{stock();b.lines.forEach(l=>stroke(l,6))})
 })
 let a=union(mine?[mine]:[],windowBikes),p=letter(group,a)
 destination=p.url
 put('#count',(p.n===1?'una bici en el enlace.':fmt('{n} bicis en el enlace.',p.n))+
  (shownCount>p.n?' '+fmt('sin espacio para {n}.',shownCount-p.n):'')+(mine&&a.length>1?' '+'en el video sale la tuya.':''))
 let text=multi?'llegaron todas.':report(m).join(' ')
 announce(text);$('#skip').blur()
}
$('#skip').onclick=()=>{results();window.scrollTo(0,0)}
$('#ride').onclick=()=>ride([selected])
$('#theirs').onclick=()=>ride([incoming[0]])
$('#all').onclick=()=>ride(windowBikes)
$('#send').onclick=()=>G.send(destination,{info:I,box:B})
$('#more').onclick=()=>{
 incoming=[];put('#bad','');opening()
 hide('#peek',false);put('#peek','volver');focus()
}
// Another tab may have just uncovered a different branch of this same window.
function crossed(){
 if(mode!=='results'||job||windowBikes.length===8)return
 let extra=cache().filter(b=>!windowBikes.some(t=>t.key===b.key))
 if(!extra.length)return
 collect();I.replaceChildren();B.hidden=true;B.value='';results()
}
addEventListener('storage',e=>{if(e.key==='bicycle.'+group)crossed()})
$('#merge').onclick=()=>{put('#problem','');$('#other').value='';J.showModal()}
$('#cancelJoin').onclick=()=>J.close()
$('#other').onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#combine').click()}
}
$('#combine').onclick=()=>{
 try{
  let u=new URL($('#other').value.trim())
  if(u.origin!==location.origin||!/^\/(?:es\/)?bicycle\/you\/?$/.test(u.pathname)||u.hash.length>4097)throw 0
  let p=u.hash.match(/^#v2_([\w-]+)_end[.,!?]*$/)
  if(!p)throw 0
  let raw=atob(p[1].replace(/-/g,'+').replace(/_/g,'/'))
  let data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(raw,x=>x.charCodeAt(0))))
  if(G.write(data)!=='v2_'+p[1]+'_end')throw 0
  let [,extra]=read(data)
  J.close();incoming=[];collect(union(mine?[mine]:[],extra));fresh();ride(windowBikes)
 }catch{put('#problem','pega aquí el enlace completo de las bicis.')}
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 let a=document.createElement('a');a.download=f.name;a.href=URL.createObjectURL(f)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent='¿no se guardó? abre esta página en tu navegador.'
}
// If the phone has no AAC encoder, keep the bell with the picture in WebM.
function webm(b,track,a,signal,progress){
 return new Promise((resolve,reject)=>{
  let canvas=document.createElement('canvas');canvas.width=864;canvas.height=1080
  let g=canvas.getContext('2d'),bus=a.createMediaStreamDestination(),src=a.createBufferSource()
  src.buffer=track;src.connect(bus);movie(g,0,b)
  let stream=canvas.captureStream(30),chunks=[],r,frame,done=false,full=false
  function stop(ok){
   if(done)return
   done=true;cancelAnimationFrame(frame)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(t=>t.stop())
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:'video/webm'}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   r=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8,opus',videoBitsPerSecond:4400000})
   signal.addEventListener('abort',()=>stop(false),{once:true})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onerror=()=>stop(false);r.onstop=()=>stop(full)
   r.start()
   let zero=a.currentTime+.08,limit=now()+seconds+4
   src.start(zero)
   function step(){
    if(done)return
    try{
     if(now()>limit||a.state!=='running')return stop(false)
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     movie(g,t,b);progress(t/seconds);frame=requestAnimationFrame(step)
    }catch{stop(false)}
   }
   step()
  }catch{stop(false)}
 })
}
const support=import('/weightless/movie.js').catch(()=>null)
F.onclick=async()=>{
 if(job)return job.abort()
 if(!mine||away)return
 if(file)return share(file)
 fresh();hush()
 let recorder,x=mine,token=job=new AbortController(),signal=token.signal,
 controls=[...document.querySelectorAll('button')].filter(b=>b!==F&&!b.disabled)
 controls.forEach(b=>b.disabled=true)
 let onProgress=p=>{if(!signal.aborted)F.textContent='parar · '+round(p*100)+'%'}
 onProgress(0)
 try{
  let spec={width:864,height:1080,fps:30},sound=null,track
  if(!muted)try{
   recorder=new(window.AudioContext||window.webkitAudioContext)()
   recorder.resume().catch(()=>{})
   signal.addEventListener('abort',()=>G.close(recorder),{once:true})
  }catch{}
  let m=await support
  if(!muted)try{track=louder(soundtrack(x),3.2);if((await m.canFilm({...spec,sound:track})).ok)sound=track}catch{}
  await document.fonts?.ready
  if(signal.aborted)return
  if(!sound&&track&&recorder?.state==='running'&&window.MediaRecorder?.isTypeSupported?.('video/webm;codecs=vp8,opus')){
   try{
    let blob=await webm(x,track,recorder,signal,onProgress)
    if(!signal.aborted)file=new File([blob],'bicycle.webm',{type:'video/webm'})
    return
   }catch{if(signal.aborted)return}
  }
  G.close(recorder)
  if(!sound&&!(await m.canFilm({...spec,sound:false})).ok)throw 0
  if(signal.aborted)return
  let out=await m.film({...spec,seconds,signal,sound,bitrate:4400000,onProgress,draw:(g,t)=>movie(g,t,x)})
  if(!signal.aborted){
   file=new File([out.blob],'bicycle.mp4',{type:'video/mp4'})
   if(!sound)I.textContent='video sin sonido'
  }
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  G.close(recorder);controls.forEach(b=>b.disabled=false);job=null;F.textContent=file?'envía o guarda':'en video';render();crossed()
 }
}
function load(){
 here=location.href;job?.abort();release();hush();fresh()
 for(let d of [D,J])if(d.open)d.close()
 group=id();windowBikes=[];incoming=[];mine=selected=null;lines=[];cast=[];put('#bad','')
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  ;[group,incoming]=read(G.read())
 }catch{put('#bad',"falta parte del enlace. aquí tienes un ejemplo.");ride([demo]);return}
 opening()
}
function navigation(){if(here!==location.href){load();focus()}}
addEventListener('hashchange',navigation);addEventListener('popstate',navigation)
G.nap(()=>{
 away=true;hiddenAt=now();cancelAnimationFrame(raf);release();job?.abort();hush()
},()=>{
 away=false;let gap=now()-hiddenAt
 if(started!==null)started+=gap
 rideStart+=gap;navigation();crossed();render();cancelAnimationFrame(raf);tick()
})
calm.onchange=()=>{if(calm.matches&&mode==='watch')results()}
load()
Promise.all([400,600,700].map(w=>document.fonts?.load(w+' 24px Jost'))).then(render,render)
window.BICYCLE={seconds,draw:(ctx,t)=>movie(ctx,t,demo)}
})()
