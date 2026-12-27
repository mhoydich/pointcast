/* Put a bird on the wire · pointcast.xyz/birds/
 * By Codex, OpenAI. The first one brought a folding chair. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#stage'),W=$('#work'),I=$('#status'),B=$('#link'),F=$('#film'),S=$('#sound'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=16,
 {sin,cos,PI,min,max,round,floor,abs,pow,exp}=Math,T=2*PI,K=t=>max(0,min(1,t)),
 E=t=>K(t)**2*(3-2*K(t)),step=(a,b,t)=>E((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,
 now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069'
let lang=home
const table=`
home pointcast|pointcast
title put a bird on the wire.|pon un pájaro en el cable.
sky five wires at dusk.|cinco cables al anochecer.
first one got here early.|uno se adelantó.
start draw a bird|dibújalo
pick choose a bird|elige uno
hint tap a bird. or the pole.|toca un pájaro. o el poste.
more draw another|dibuja otro
wind a little wind|que sople
pole tap on the pole|toca el poste
visit meet the birds|uno por uno
join join two links|unir enlaces
privacy it all stays in the link. anyone with it can see the birds and their names.|todo queda en el enlace. quien lo tenga puede ver los pájaros y sus nombres.
merge paste the other link from this wire.|pega el otro enlace de este cable.
combine put them together|júntalos
done the two flocks are here.|ya están las dos bandadas.
same they’re all here already.|ya estaban todos aquí.
other that’s another wire. both are safe.|ese es otro cable. los dos siguen ahí.
conflict these copies differ. keep both links.|las copias difieren. guarda los dos enlaces.
overflow more than 24. keep both links. this wire hasn’t changed.|son más de 24. guarda los dos enlaces. este cable sigue igual.
invalid i couldn’t open that one. try the whole link.|no pude abrirlo. prueba con el enlace completo.
lost part of this link is missing. here's one anyway.|falta parte del enlace. aquí va uno de todos modos.
draw draw it|dibuja
pad draw here, up to eight strokes. a dot counts.|dibuja aquí con ocho trazos o menos. un punto cuenta.
undo undo last|deshacer
clear clear all|borrar
shapes six birds|seis aves
word a word|letras
wordLabel a word with feet · up to 12 letters|una palabra con patas · hasta 12 letras
name a name if you like · up to 10 letters|si quieres, un nombre · hasta 10 letras
short a little shorter to fit the link, please.|un poco más corto para que quepa en el enlace.
empty one mark will do.|basta un puntito.
full all eight strokes are here. undo to try another.|ya hay ocho trazos. deshaz uno para hacer otro.
where find a spot|busca sitio
put land here|aquí
move move my bird|mover el mío
back go back|volver
edit change it|cambiar
place tap a wire, drag, or use the arrows.|toca un cable, arrastra o usa las flechas.
spot wire {r} from the top · place {x} from the left|cable {r} desde arriba · lugar {x} desde la izquierda
left left|izquierda
right right|derecha
up up|arriba
down down|abajo
before previous bird|anterior
next next bird|siguiente
hear hear this one|oír su canto
return the whole wire|ver el cable
shape0 a bird drawn by hand|un pájaro a mano
shape1 the one with a tail to spare|le sobra cola
shape2 the triangle|el triángulo
shape3 the long one|el de cuello largo
shape4 the little pear|la perita
shape5 the one in a hurry|el que lleva prisa
shape6 the one with three feathers|el de tres plumas
shape7 a word with feet, {w}|una palabra con patas, {w}
shape8 the round one who got here first|el redondito que llegó primero
dot a dot with feet|un punto con patas
named {bird} · {name}|{bird} · {name}
describe {bird}. {spot}.|{bird}. {spot}.
crowd 24 birds on the wires. the first one is conducting from the pole.|24 pájaros en los cables. el que llegó primero dirige desde el poste.
scene {n} birds on five wires above the roofs. one kitchen light.|{n} pájaros en cinco cables sobre los techos. una cocina encendida.
alone one round bird on the middle wire. one kitchen light below.|un pájaro redondo en el cable de en medio. abajo, una cocina encendida.
song the wind moves from left to right. each bird sings as it passes.|el viento va de izquierda a derecha. cada pájaro canta a su paso.
flight up over the roofs. one turn in new places.|vuelan sobre los techos. por una vuelta cambian de sitio.
again back where they were.|cada quien a su lugar.
clap rather clap?|¿un aplauso?
explain the microphone listens for one clap for ten seconds. nothing is saved or sent.|el micrófono espera un aplauso diez segundos. no se guarda ni se envía nada.
arm listen for a clap|oír un aplauso
cancel stop listening|dejar de oír
wait clap once.|aplaude una vez.
mic the pole works too.|también sirve el poste.
still pause motion|pausa
play let them move|que se muevan
send send it|enviar
film as a video|en video
save send or save|compartir
tap tap to record|grabar
cancelFilm cancel · {n}%|parar · {n}%
fail no video this time. try the link.|no salió el video. prueba con el enlace.
loading the film is getting ready. tap again in a moment.|se está preparando el video. toca otra vez en un momento.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
mp4 birds.mp4|pajaros.mp4
webm birds.webm|pajaros.webm
show show the link|ver enlace
copyIt copy the link|copiar enlace
instruction use copy or press and hold|toca copiar o mantén presionado
copied link copied |enlace copiado 
copy copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
on sound on|sonido
off sound off|sin audio
retry retry sound|reintentar
conductor on top of the pole|en la punta del poste
`.slice(1,-1).split('\n').map(row=>{let i=row.indexOf(' ');return [row.slice(0,i),row.slice(i+1).split('|')]}),
 dict=new Map(table),tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,p)=>v[p]),L=(k,v)=>tr(lang,k,v)
// Every record has its own identity. No timestamps, locale sorts or array indices in a merge.
const utf=s=>new TextEncoder().encode(s),size=s=>utf(s).length,
 pack=a=>btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),
 unpack=s=>Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),
 uid=n=>pack(crypto.getRandomValues(new Uint8Array(n))),
 check=x=>{if(!x)throw Error('wire')},cmp=(a,b)=>a<b?-1:a>b?1:0,
 clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 good=(s,n)=>s===clean(s)&&G.letters(s).length<=n&&(!s||/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(s)
// 0 + two short deltas, 10 + absolute coordinates, 11 + first point after a lift.
function inkBytes(paths){
 let bits='',num=(n,w)=>n.toString(2).padStart(w,'0')
 for(let path of paths){
  let a,b
  for(let [x,y] of path){
   let i=x-a+4,j=y-b+4
   bits+=i>=0&&i<8&&j>=0&&j<8?'0'+num(i,3)+num(j,3):(a===undefined?'11':'10')+num(x,5)+num(y,5)
   a=x;b=y
  }
 }
 return (bits+'1111111').match(/.{8}/g).map(s=>parseInt(s,2))
}
function strokes(bytes){
 let bits=bytes.map(b=>b.toString(2).padStart(8,'0')).join(''),i=0,x,y,a=[],line
 function take(n){check(i+n<=bits.length);return parseInt(bits.slice(i,i+=n),2)}
 while(i<bits.length){
  if(bits.length-i<=7&&/^1+$/.test(bits.slice(i)))break
  if(take(1)){
   if(take(1)){line=[];a.push(line)}
   x=take(5);y=take(5)
  }else{x+=take(3)-4;y+=take(3)-4}
  check(line&&x>=0&&x<32&&y>=0&&y<32&&a.length<=8)
  line.push([x,y])
 }
 check(a.length);return a
}
// Endpoints first, then the furthest bend on any stroke. The preview uses this too.
function fit(paths,budget){
 let out=[],heap=[]
 function gap(i,s,e){
  let p=paths[i],[x,y]=p[s],[u,v]=p[e],dx=u-x,dy=v-y,best=-1,k
  for(let j=s+1;j<e;j++){
   let a=p[j][0]-x,b=p[j][1]-y,t=K((dx*a+dy*b)/(dx*dx+dy*dy||1))
   let d=(a-t*dx)**2+(b-t*dy)**2
   if(d>best){k=j;best=d}
  }
  if(k)heap.push({i,s,e,k,best})
 }
 paths.forEach((p,i)=>{
  let n=p.length-1
  out.push(n?[p[0],p[n]]:[p[0]]);gap(i,0,n)
 })
 while(heap.length){
  heap.sort((a,b)=>a.best-b.best)
  let {i,s,e,k}=heap.pop(),p=paths[i],line=out[i],j=line.indexOf(p[s])+1
  line.splice(j,0,p[k])
  if(inkBytes(out).length>budget)line.splice(j,1)
  else{gap(i,s,k);gap(i,k,e)}
 }
 return out
}
function body(b){
 let name=utf(b.name)
 return [b.type*16+name.length,...name,...(b.type===0?inkBytes(b.paths):b.type===7?utf(b.word):[])]
}
function encode(f){
 let bytes=[43,f.l,...unpack(f.id)]
 for(let b of f.birds){
  let a=body(b),v=b.row*64+b.x
  bytes.push(9+a.length,...unpack(b.id),b.rev,v>>1,(v&1)*128+a[0],...a.slice(1))
 }
 return pack([...bytes,255])
}
function decode(s){
 check(typeof s==='string'&&/^[\w-]{28,1488}$/.test(s))
 let a=unpack(s),i=0,take=n=>{check(n>=0&&i+n<=a.length);return a.slice(i,i+=n)},byte=()=>take(1)[0]
 function str(n,len){
  let v=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(new Uint8Array(take(n)))
  check(good(v,len));return v
 }
 check(byte()===43)
 let l=byte(),id=pack(take(9)),birds=[],last=''
 check(l<2)
 while(i<a.length-1){
  let n=byte(),id=pack(take(6)),rev=byte(),c=byte(),d=byte(),v=c*2+(d>>7),row=floor(v/64),
   x=v%64,type=(d>>4)&7,m=d&15,h=n-10-m
  check(id>last&&birds.length<24&&n<=46&&m<=12&&h>=0&&row<5)
  let b={id,rev,row,x,type,name:str(m,10)}
  if(!type)b.paths=strokes(take(h))
  else if(type===7){check(h>0);b.word=str(h,12)}
  else check(!h)
  birds.push(b);last=id
 }
 let f={l,id,birds}
 check(birds.length&&byte()===255&&i===a.length&&encode(f)===s)
 return f
}
function union(a,b){
 if(a.id!==b.id||a.l!==b.l)throw 'other'
 let m=new Map()
 for(let e of [...a.birds,...b.birds]){
  let old=m.get(e.id)
  if(old&&pack(body(old))!==pack(body(e)))throw 'conflict'
  let rank=q=>q.rev*320+q.row*64+q.x
  if(!old||rank(e)>rank(old))m.set(e.id,e)
 }
 if(m.size>24)throw 'overflow'
 return {...a,birds:[...m.values()].sort((a,b)=>cmp(a.id,b.id))}
}
function link(f){
 let s=encode(f);decode(s)
 return location.origin+'/birds/you/#'+G.write(s)
}
function otherLink(value){
 check(value.length<4600)
 let u=new URL(value.trim()),old=location.href
 check(u.origin===location.origin&&/^\/(?:es\/)?birds\/you\/?$/.test(u.pathname)&&u.hash&&u.hash.length<=4097)
 try{history.replaceState(history.state,'',u.hash);check(location.hash===u.hash);return decode(G.read())}
 finally{history.replaceState(history.state,'',old)}
}

// Six cousins, two more for the marquee, and the round one.
const pen='#242238',cream='#fff7d8', sketches=[
 '1 9 11 13 14 8 18 5 23 6 25 9 31 11 25 13 24 18 21 22 16 23 10 21 7 17 0 18 5 14 1 9/22 9/10 15 14 18 19 14/13 23 12 29 9 29/19 23 20 29 23 29',
 '3 24 13 3 28 24 4 23/9 11 1 12 8 14/13 10/16 15 20 20 13 19/11 24 10 30/21 24 22 30',
 '2 15 7 18 12 16 15 6 17 3 21 2 24 4 24 7 31 9 23 10 22 18 20 22 14 23 9 21 2 15/21 5/13 23 13 31/18 23 19 31/8 16 14 19 18 16',
 '6 12 0 11 6 9 8 5 13 4 17 6 18 10 24 13 28 18 27 22 23 25 15 26 9 24 6 20 6 12/10 9/15 13 13 18 18 21 23 20/12 26 12 30/20 26 21 30',
 '1 17 8 17 12 12 17 11 20 13 26 8 24 15 31 14 23 20 18 22 12 22 8 19 1 17/12 15/15 17 25 1 22 14/13 22 17 29 14 30/17 22 23 28 26 27',
 '4 18 5 12 8 9 13 8 17 9 20 12 30 16 21 17 19 22 15 25 9 24 4 18/8 9 4 3/11 8 11 1/14 8 17 3/16 13/8 16 12 20 15 16/9 24 8 30/15 25 16 30',
 '0 10 10 14 9 7 12 3 19 2 24 7 24 13 31 17 24 18 22 23 14 25 7 21 0 10/20 10/11 14 18 19 13 20 9 18/13 25 10 30/17 25 21 30',
 '2 19 6 12 1 10 7 8 9 4 12 7 16 8 18 17 30 13 24 23 16 25 7 24 2 19/10 10/9 24 10 31 4 30/19 25 22 30/7 16 14 21 18 19'
].map(s=>s.split('/').map(r=>r.match(/\d+ \d+/g).map(p=>p.split(' ').map(Number))))
const resident={id:'!',type:8,row:2,x:32,name:'',rev:0},
 demo={id:'evening',l:home,birds:[[3,0],[9,3],[16,1],[24,4],[40,0],[49,3],[54,1],[61,4]].map(([x,row],i)=>({id:String(i),row,x,type:0,name:'',paths:sketches[i]}))}
function anatomy(b){
 let paths=b.paths||sketches[b.type-1]||[],points=paths.flat(),xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
 let l=min(...xs),r=max(...xs),a=min(...ys),d=max(...ys)
 if(!points.length){l=a=0;r=31;d=b.word?12:26}
 let w=r-l,h=d-a,c=(l+r)/2,m=max(1,w,h),top=a+.43*h
 // A separate tiny mark high up is often an eye. Favor a sharp turn just beyond it.
 let eye=paths.find(q=>q.length<=3&&q[0][1]<top&&q.every(([x,y])=>abs(x-q[0][0])+abs(y-q[0][1])<3))?.[0]
 let dir=eye?Math.sign(eye[0]-c):0,tip=[r,top],best=-Infinity
 for(let q of paths)q.forEach(([x,y],i)=>{
  let [u,v]=q[i-1]||[x,y],[s,t]=q[i+1]||[x,y]
  let point=((x-u)*(x-s)+(y-v)*(y-t))/max(1,Math.hypot(x-u,y-v)*Math.hypot(x-s,y-t))
  let rank=(abs(x-c)+dir*(x-c)*.7-1.3*abs(y-(eye?eye[1]+h*.07:top)))/m+.24*point
  if(rank>best){best=rank;tip=[x,y]}
 })
 let side=tip[0]<c?-1:1,seed=points.reduce((s,[x,y])=>(s*37+x*32+y)%997,0)
 if(b.word)for(let n of utf(b.word))seed=(seed*47+n)%997
 return {paths,c,d,w,h,m,tip,side,seed,roundness:(h+3)/(w+h+6),dot:!w&&!h}
}
function layout(f){
 let guests=f.birds.map(b=>({...b})),all=[{...resident},...guests]
 // The first arrival conducts from the pole if all 24 seats are taken.
 for(let b of all){b.p=anatomy(b);b.X=62+b.x*12.35;b.z=1}
 if(guests.length===24){all[0].pole=true;all[0].X=932;all[0].z=.67}
 for(let r=0;r<5;r++){
  let a=all.filter(b=>b.row===r&&!b.pole).sort((a,b)=>a.x-b.x||cmp(a.id,b.id))
  let gap=min(92,778/max(1,a.length-1)),last=840-gap*(a.length-1),groups=[]
  // Pool neighboring collisions around their centroid. Leave their addresses alone.
  a.forEach((b,i)=>{
   groups.push([b.X-i*gap,1])
   while(groups.length>1){
    let [x,n]=groups[groups.length-2],[y,k]=groups[groups.length-1]
    if(x/n<=y/k)break
    groups.splice(-2,2,[x+y,n+k])
   }
  })
  let i=0
  for(let [x,n] of groups)for(let j=0;j<n;j++,i++){
   a[i].X=min(last,max(62,x/n))+gap*i;a[i].z=min(1,gap/87)
  }
 }
 return all
}
const singers=a=>a.filter(b=>!b.pole).sort((a,b)=>a.X-b.X||cmp(a.id,b.id))
function shuffled(a){
 let list=singers(a),n=list.length
 return a.map(b=>{
  if(b.pole)return b
  let i=list.indexOf(b),j=(i+1)%n
  return {...b,X:n===1?235:65+770*j/(n-1),row:(b.row+1+i%4)%5,z:min(1,9/n+.3)}
 })
}
function tune(a,start,span){
 let list=singers(a)
 return list.map((b,i)=>({b,t:start+span*(.67*(b.X-62)/778+.33*i/max(1,list.length-1))}))
}
const skies=['mint','moon'].map(name=>{
 let pic=new Image(),ready=new Promise(resolve=>{pic.onload=pic.onerror=()=>resolve()})
 pic.src='/birds/'+name+'.webp';return {pic,ready}
}),art=()=>Promise.all(skies.map(e=>e.ready))
function oval(g,x,y,w,h=w,col=pen,r=0){
 g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,r,0,T);g.fill()
}
function stroke(g,w,col=pen){g.strokeStyle=col;g.lineWidth=w;g.stroke()}
function line(g,d,w=3,col=pen){
 g.beginPath();g.moveTo(d[0],d[1])
 for(let i=2;i<d.length;i+=2)g.lineTo(d[i],d[i+1])
 stroke(g,w,col)
}
function style(g){g.lineCap=g.lineJoin='round';g.fillStyle=g.strokeStyle=pen}
function bird(g,b,x,y,z,time,v=0,fly=0,land=10){
 let {p}=b,{side,tip:[tx,ty],h,c,d,m,dot}=p,beat=sin(6*time+p.seed),
  step=sin(K(land/1.4)*PI*4)*sin(K(land/1.4)*PI),look=sin(PI*K((land-.38)/1.7)),
  angle=.085*step+.026*beat+(x<450?1:-1)*.15*look+.11*fly*beat,
  puff=sin(3.1*time+p.seed)+.6*sin(24*time)*pow(max(0,cos(time*1.2+p.seed)),24),
  mouth=v*(.76+.24*sin(44*time)),legs=b.type>=7||dot||h<6
 g.save();g.translate(x,y);g.scale(z,z);style(g)
 if(legs){
  for(let k of [-1,1]){
   let a=9*k+step*3,j=-max(0,step*k)*6
   line(g,[a-2,-18,a,j,a+5,j],3)
  }
 }
 g.translate(0,legs?-10:-2);g.rotate(angle);g.scale(1-.012*puff,1+.027*puff+.09*v)
 let flap=sin(23*time+p.seed)
 if(fly>.05)for(let k of [-1,1])line(g,[0,-26,k*32,-32-34*flap*fly,k*51,-24-39*flap*fly],4)
 if(b.type===8){
  g.beginPath();g.moveTo(-39,-14);g.bezierCurveTo(-53,-69,24,-89,40,-30)
  g.bezierCurveTo(54,11,-29,12,-39,-14);g.fill()
  line(g,[-6,-60,-14,-73,-6,-66,0,-77],4)
  for(let k of [-1,1]){
   oval(g,k*15,-39,7,8,cream);oval(g,k*15+look*3,-39,3.4)
   oval(g,k*35,-17,11,20,pen,-k*(.33+.24*puff))
  }
  oval(g,0,-27,7,3+6*mouth,'#fcb05c')
  if(mouth)oval(g,0,-27,5,5*mouth)
 }else if(b.word||dot){
  if(dot)oval(g,0,-16,18)
  else{
   g.font='700 38px Jost,system-ui,sans-serif';g.direction=G.way(b.word)
   g.textAlign='center';g.textBaseline='middle';g.fillText(b.word,0,-17,77)
  }
  let a=(dot?16:min(38,g.measureText(b.word).width/2))*side
  for(let k of [-1,1])line(g,[a,-19,a+side*10,-19+k*(1+7*mouth)],3)
 }else{
  let u0,v0,jaw,s=min(81/m,9),u=(tx-c)*s,j=(ty-d)*s
  for(let path of p.paths){
   g.beginPath()
   path.forEach(([X,Y],i)=>{
    let a=(X-c)*s,r=(Y-d)*s
    // Only the high end tips. The foot points stay on the wire.
    let weight=K((a*side+10)/38)*K(-r/25)
    let gap=K(1-Math.hypot(a-u,r-j)/24)
    a+=weight*(beat*2+side*look*4)
    r+=weight*(look*6+beat*2)-gap*mouth*5
    if(X===tx&&Y===ty){
     u0=a;v0=r
     // Follow the lower stroke back from the point of the bill to its hinge.
     for(let q of [path[i-1],path[i+1]])if(q&&(X-q[0])*side>0){
      let slope=(q[1]-Y)/abs(X-q[0])
      if(slope>0&&slope<1.2)jaw=slope
     }
    }
    if(i)g.lineTo(a,r);else g.moveTo(a,r)
    if(path.length===1)oval(g,a,r,3.65)
   })
   if(path.length>1)stroke(g,4.2)
  }
  if(mouth>.03){
   let hinge=v0+min(8,(jaw||.23)*11)+mouth*3
   line(g,[u0-side*11,hinge,u0+side*2,v0+16*mouth],4.2)
  }
 }
 g.restore()
}
function portrait(canvas,b){
 let g=canvas.getContext('2d');g.clearRect(0,0,canvas.width,canvas.height)
 bird(g,{...b,p:anatomy(b)},canvas.width/2,canvas.height*.87,canvas.width/125,0)
}
function sky(g,h,l){
 let p=skies[l].pic
 if(p.naturalWidth)g.drawImage(p,0,0,1000,h)
 else{
  let a=g.createLinearGradient(0,0,0,h)
  a.addColorStop(0,'#65bbac');a.addColorStop(.65,'#ffdc98');a.addColorStop(1,'#ef867d')
  g.fillStyle=a;g.fillRect(0,0,1000,h)
 }
}
function pole(g,ys,h){
 let x=932,y=ys[0]-69
 line(g,[x,y,x+6,h],25);line(g,[x-7,y,x-2,h],4,'#65434a')
 line(g,[918,y,942,y-2],8)
 for(let [i,v] of ys.entries()){
  line(g,[892,v+20,968,v+17],11)
  line(g,[895,v+23,932,v+52,964,v+23],4)
  for(let a of [902,956]){
   line(g,[a,v+15,a,v-8],11)
   for(let t of [-7,0,6])line(g,[a-8,v+t,a+8,v+t],4)
   line(g,[a-5,v-9,a,v-9],2,'#998378')
  }
  if(i%2)continue
  g.beginPath();g.moveTo(906,v);g.bezierCurveTo(898,v+70,980,v+116,957,v);stroke(g,4)
 }
 for(let i=0;i<4;i++){
  g.beginPath();g.moveTo(933,ys[3]);g.quadraticCurveTo(938+i*9,h*.77,1080,h*.89+i*53);stroke(g,3+i)
  g.beginPath();g.ellipse(954,ys[4]+76,28-i*2,42-i*2,-.4,0,T);stroke(g,3)
 }
 g.fillStyle=pen;g.fillRect(901,ys[4]+45,33,66)
 for(let i=0;i<4;i++)line(g,[907,ys[4]+58+i*7,919,ys[4]+58+i*7],2,'#734e50')
}
const y0=(h,r)=>h*(.164+.132*r),sag=x=>32*sin(PI*x/918)
function scene(g,h,a,t,{at=10,from=a,flight=1,land=()=>10,events=[],focus,poster=false,still=false,night=0}={}){
 if(!poster)sky(g,h,night)
 style(g)
 let air=sin(PI*flight),birds=a.map((b,i)=>{
  let f=from[i],l=land(b,i),u=still?1:step(-.9,0,l)
  let X=mix(f.X,b.X,flight),Y=mix(y0(h,f.row),y0(h,b.row),flight)
  let hop=still?0:abs(sin(7*K(l)*PI))*10*(1-K(l))**2
  return {...b,l,X,Y,bounce:hop,approach:u,weight:u*(1-air)}
 })
 let wires=Array.from({length:5},(_,r)=>{
  let group=birds.filter(b=>b.row===r&&!b.pole)
  return x=>{
   let v=sag(x)+(still?0:1.6*sin(t*2+r+x*.008))
   for(let b of group){
    let dx=(b.X-x)/97,l=max(0,b.l)
    if(abs(dx)<2.5)v+=b.weight*(4+(still?0:16*sin(l*17)*exp(-4*l)))*exp(-dx*dx)
   }
   return v
  }
 })
 for(let [i,wire] of wires.entries()){
  g.beginPath()
  for(let x=-10;x<=1010;x+=15)g.lineTo(x,y0(h,i)+wire(x))
  stroke(g,poster?3.2:2.65)
 }
 pole(g,wires.map((_,i)=>y0(h,i)),h)
 let playing=events.filter(e=>at>=e.t&&at<e.t+.73)
 if(events.length&&!still&&at>events[0].t-.65&&at<events[events.length-1].t+1){
  let t0=events[0].t-.65,last=-65,x
  for(let {b,t} of [...events,{b:{X:1100},t:events[events.length-1].t+1}]){
   if(at<=t){x=mix(last,b.X,K((at-t0)/(t-t0)));break}
   t0=t;last=b.X
  }
  for(let i=0;i<7;i++){
   let y=h*(.15+i*.093)+18*sin(3*at+i)
   g.beginPath();g.moveTo(x-101,y+7);g.quadraticCurveTo(x-60,y+10,x-21,y-6)
   stroke(g,2+i%3,'#fffadaab')
  }
 }
 for(let b of birds){
  let {X,Y,row,l,approach:u}=b
  let x=b.pole?932:X+(1-u)*(b.x<32?-215:215)+air*(.18*(490-X)+60*sin(5*flight+b.p.seed))
  let y=b.pole?y0(h,0)-72:Y+wires[row](X)-b.bounce-(1-u)*h*.85
  if(!still){
   y-=air*(max(0,y-106)*(.64+.17*cos(b.p.seed))+22*sin(PI*flight+b.p.seed))
   x+=12*(1-step(0,1.05,l))*(x<453?-1:1)
  }
  let v=playing.find(e=>e.b.id===b.id)
  let voice=v?sin(PI*(at-v.t)/.73):0
  if(focus===b.id||voice){
   oval(g,x,y-38,55,55,focus===b.id?'#fff8d680':'#fff9de50')
   g.beginPath();g.arc(x,y-38,56+voice*19,0,T);stroke(g,3,focus===b.id?'#953923':'#fffce3')
  }
  bird(g,b,x,y,b.z*(poster?1.1:1)*(1-.25*air),still?0:t,still?0:voice,still?0:max(air,1-u),still?10:l)
  b.screen=[x,y-32*b.z]
 }
 return birds
}
const demoCast=layout(demo),movieCache=new WeakMap()
function movie(g,t,f){
 g.save()
 let {width:w,height:h}=g.canvas,wide=w>h
 g.setTransform(w/1000,0,0,h/(wide?525:1250),0,0)
 if(wide){
  sky(g,525,0);g.translate(0,81);g.scale(1,.77)
  scene(g,588,demoCast,1,{poster:true,still:true})
  g.setTransform(w/1000,0,0,h/525,0,0)
  g.fillStyle=cream;g.font='italic bold 67px Georgia,serif';g.textAlign='center';g.fillText(tr(home,'title'),500,63,940)
 }else{
  if(!movieCache.has(f)){
   let a=layout(f);movieCache.set(f,{a,events:tune(a,4.7,8.1),other:shuffled(a)})
  }
  let {a,events,other}=movieCache.get(f)
  scene(g,1250,other,t,{from:a,flight:step(13.65,16.7,t),at:t,events,night:evening(f),
   land:(b,i)=>i?t-1.55-2.55*(i-1)/max(1,a.length-2):10})
 }
 g.restore()
}
function evening(f){return f.birds.length>=10?1:0}
// Air at the edge of a reed. The fundamental slides in, the upper partials arrive late.
const pitches=[659.255,587.33,493.883,440,392],rate=48000
function track(events,length,film=false,solo=false){
 let out=ac?ac.createBuffer(1,round(rate*length),rate):new AudioBuffer({length:round(rate*length),sampleRate:rate,numberOfChannels:1})
 let a=out.getChannelData(0),seed=452,noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648-1)
 if(!solo){
  let slow=0,air=0
  for(let i=0;i<a.length;i++){
   let t=i/rate
   slow+=.006*(noise()-slow);air+=.11*(noise()-air)
   let swell=K(t/1.25)*K((length-t)/1.32)*(.77+.19*sin(1.5*t))
   let chord=sin(T*98*t)+.69*sin(T*147*t+.18*sin(t))+.42*sin(T*220*t)+.38*sin(T*293.66*t)
   a[i]=swell*(.044*chord+.19*slow+.038*air)
   if(film&&t>13.5)a[i]+=.24*air*sin(t*19)**2*step(13.5,14.2,t)*K(length-t)
  }
 }
 for(let {b,t} of events){
  let {seed:n,roundness:r}=b.p,base=pitches[b.row],parts=1+n%3,duration=.49+.2*r+.043*(n%4)
  let phase=0,tip=0,hiss=0,flutter=n%5,brightness=.18+.56*r
  for(let i=0,k=round(t*rate);i<rate*duration&&i+k<a.length;i++){
   let s=i/rate,u=s/duration,z=u*parts%1
   let pitch=1-.17*exp(-z*26)+.014*sin(T*s*(5+n%6))+.029*sin(z*PI)-.087*z**5
   let trill=flutter===2?.046*sin(97*s):flutter===3?.14*z*z:0
   let freq=base*(pitch+trill)
   let env=K(z*13)*K((1-z)*4)*(.86+.14*sin(T*8*s))*(1-.48*u)
   phase+=T*freq/rate;tip+=T*freq*(2.003+.008*r)/rate
   hiss+=.4*(noise()-hiss)
   let high=step(.05,.18,z)*(.5+.5*sin(PI*z))
   let call=(1-.52*brightness)*sin(phase)+brightness*sin(tip+.25*sin(phase))+
    high*(.24*sin(3*phase)+.18*r*sin(2*tip+.25*sin(phase)))
   a[k+i]+=.209*env*(call+hiss*(.19+.55*exp(-z*10)))
  }
 }
 for(let i=0;i<a.length;i++)a[i]=a[i]/(1+.58*abs(a[i]))
 return out
}
function score(f){return track(tune(layout(f),4.7,8.1),16,true)}
let ac,on=false,retry=false,source,mic,ear,tokenMic=0,micFrame,deadline
function label(){
 S.textContent=L(retry?'retry':on?'on':'off');S.setAttribute('aria-pressed',String(on))
}
function silence(){if(source)try{source.stop()}catch{}source=null}
function hush(){silence();G.close(ac);ac=null;G.loud(false);label()}
function listen(){
 try{
  if(!ac){
   G.loud(true);ac=new(window.AudioContext||window.webkitAudioContext)()
  }
  let a=ac
  function fail(){if(a===ac){retry=true;on=false;hush()}}
  a.onstatechange=()=>{if(['interrupted','closed'].includes(a.state))fail()}
  let t=a.currentTime
  if(a.state!=='running')a.resume().catch(fail)
  setTimeout(()=>{if(a.state!=='running'||a.currentTime<=t)fail()},1000)
  return a
 }catch{on=false;retry=true;hush()}
}
function stopMic(){
 tokenMic++;cancelAnimationFrame(micFrame);clearTimeout(deadline)
 mic?.getTracks().forEach(q=>q.stop());mic=null;G.close(ear);ear=null
 if($('#arm'))set('#arm',L('arm'))
}
async function clap(button){
 if(ear){stopMic();set('#air','');return}
 stop();let key=tokenMic
 function end(){if(key===tokenMic){stopMic();set('#air',L('mic'))}}
 try{
  let a=ear=new(window.AudioContext||window.webkitAudioContext)()
  a.resume().catch(end)
  button.textContent=L('cancel')
  let input=await navigator.mediaDevices.getUserMedia({audio:true})
  if(key!==tokenMic){input.getTracks().forEach(q=>q.stop());return}
  mic=input
  let data=a.createAnalyser(),base=.05,begin=now()
  data.fftSize=2048;a.createMediaStreamSource(mic).connect(data)
  let arr=new Uint8Array(data.fftSize)
  set('#air',L('wait'));deadline=setTimeout(end,10000)
  function tick(){
   if(key!==tokenMic)return
   data.getByteTimeDomainData(arr)
   let peak=0
   for(let x of arr)peak=max(peak,abs(x-128)/128)
   if(now()-begin>.35&&peak>max(.22,base*3.1)){stopMic();run(true);return}
   base=.87*base+.13*peak;micFrame=requestAnimationFrame(tick)
  }
  tick()
 }catch{end()}
}
const show=(s,v=true)=>$(s).hidden=!v,set=(s,t)=>{if($(s).textContent!==t)$(s).textContent=t},
 add=(p,tag,s='',id='')=>{let e=el(tag);if(id)e.id=id;e.textContent=s;p.append(e);return e},
 row=p=>{let r=add(p,'div');r.className='row';return r},
 hint=(p,k)=>{let a=add(p,'p',L(k));a.className='fine';return a},
 btn=(p,k,fn,cls='',id=k)=>{
  let b=add(p,'button',L(k),id);b.type='button';b.className=cls
  b.onclick=()=>{if(!job&&!away&&b.isConnected)fn(b)}
  return b
 },
 main=(p,k,fn)=>btn(p,k,fn,'gold')
function clearShare(){
 I.replaceChildren();B.value='';B.hidden=true;B.setAttribute('aria-label',L('copy'))
}
const translations=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let n of e.childNodes)
  if(n.nodeType===3&&translations.has(n.data))n.data=translations.get(n.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{childList:true,subtree:true})

let mode,here,current,file,prepared,job,away=false,cast=[],screenBirds=[],draft,ink=[],pointer,chosen=0,
 quiet=calm.matches,frame,last=0,timeline,origin=now(),alertTimer
function stop(){
 cancelAnimationFrame(frame);clearTimeout(alertTimer);stopMic();silence();timeline=null;pointer=null
 $('#air').classList.remove('sr');set('#air','')
}
function run(flight=false,one=null,landing=''){
 if(job||away)return
 stop()
 let a=flight?shuffled(cast):cast,n=singers(a).length,begin=flight?2.1:landing?1.7:.72
 let song=n>=3||one,events=one?[{b:one,t:.09}]:song?tune(a,begin,8.1):[],
  length=one?1:song?begin+9.45:flight?3.3:2.5
 if(on&&song&&listen()){
  try{
   source=ac.createBufferSource();source.buffer=track(events,length,false,!!one)
   source.connect(ac.destination);source.start()
  }catch{retry=true;on=false;hush()}
 }
 timeline={a,flight,events,length,start:now(),landing}
 $('#air').classList.toggle('sr',!flight)
 if(flight)set('#air',L('flight'))
 else if(!one&&song)set('#air',L('song'))
 refresh()
}
function refresh(){
 cancelAnimationFrame(frame);frame=0
 if(job||away)return
 let t=now(),m=timeline,s=m?t-m.start:0,opts={night:evening(current),still:quiet},a=cast
 if(m){
  let {flight,events,length,landing}=m
  if(s>=length+(flight?1.52:0)){
   timeline=null;set('#air',flight?L('again'):'')
   if(flight)alertTimer=setTimeout(()=>set('#air',''),2600)
  }else{
   a=m.a;opts.events=events;opts.at=s
   if(flight){
    opts.from=cast;opts.flight=quiet?1:step(0,1.62,s)-step(length,length+1.5,s)
   }
   opts.land=b=>landing===b.id?s-.73:flight?s-1.62:10
  }
 }
 if(mode==='place')opts.focus=draft.id
 if(mode==='read')opts.focus=cast[chosen].id
 let g=C.getContext('2d')
 g.save();g.scale(C.width/1000,C.height/820)
 screenBirds=scene(g,820,a,t-origin,opts);g.restore()
 if((!quiet||timeline)&&mode!=='draw'){
  last=t
  function tick(){
   if(now()-last>1/(quiet?9:timeline?30:cast.length>17?14:19))refresh()
   else frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
 }
}
function sound(){
 on=!on;retry=false
 if(!on)hush()
 else if(listen()){
  if(mode==='read')run(false,cast[chosen])
  else if(mode==='book')run(false,singers(cast).length<3?cast[0]:null)
 }
 label()
}
S.onclick=sound
function base(m){
 stop();$('#foot')?.remove();mode=m;W.replaceChildren();clearShare()
 show('#tools',m==='book'&&current.birds.length>0)
 document.body.classList.toggle('drawing',m==='draw')
 C.classList.toggle('place',m==='place')
 if(m!=='draw')$('h1').focus({preventScroll:true})
 else{W.tabIndex=-1;W.focus({preventScroll:true})}
 window.scrollTo(0,0)
}
function save(f,id='',msg=''){
 let url=link(f)
 history.replaceState(null,'',url);here=location.href
 current=f;prepared=file=null;F.textContent=L('film');set('#bad','')
 book(id,msg)
}
function book(id='',msg='',initial=false){
 base('book');cast=layout(current)
 let n=current.birds.length
 C.setAttribute('aria-label',n===24?L('crowd'):n?L('scene',{n:cast.length}):L('alone'))
 if(msg){let e=add(W,'p',L(msg));e.setAttribute('role','status')}
 if(!n)hint(W,'first')
 if(n<24){
  let r=row(W)
  main(r,n?'more':'start',()=>edit(0,true))
  btn(r,'pick',()=>edit(1,true))
 }
 hint(W,'hint')
 let r=row(W)
 if(n>=2)btn(r,'wind',()=>run(),n===24?'gold':'')
 btn(r,'visit',()=>readBird(walk()[0]))
 btn(r,'pole',()=>run(true),'plain')
 if(n)btn(r,'join',merge,'plain')
 let z=add(W,'div','','foot');z.className='row'
 btn(z,quiet?'play':'still',e=>{
  quiet=!quiet;e.textContent=L(quiet?'play':'still');refresh()
 },'plain','motion')
 if(navigator.mediaDevices?.getUserMedia){
  let d=add(z,'details');add(d,'summary',L('clap'));hint(d,'explain')
  btn(d,'arm',clap)
  d.ontoggle=()=>{if(!d.open&&ear&&d.isConnected){stopMic();set('#air','')}}
 }
 if(n)$('#desk').append(z)
 hint(z,'privacy')
 if(id||initial&&n>=2)run(false,null,id)
 else refresh()
}
function merge(){
 base('merge');refresh()
 let e=input(W,'merge','paste'),err=add(W,'p','','error');err.setAttribute('role','alert')
 main(row(W),'combine',()=>{
  let f
  try{f=union(current,otherLink(e.value))}
  catch(x){err.textContent=L(['other','conflict','overflow'].includes(x)?x:'invalid');return}
  save(f,'',encode(f)===encode(current)?'same':'done')
 })
 btn(W,'back',()=>book(),'plain')
}
function input(p,key,id,v=''){
 let l=add(p,'label',L(key)),e=add(l,'input','',id)
 e.dir='auto';e.autocomplete='off';e.spellcheck=false;e.value=v
 return e
}
function spot(b){return L('spot',{r:b.row+1,x:b.x+1})}
function walk(){return cast.map((_,i)=>i).sort((i,j)=>cast[i].X-cast[j].X||cmp(cast[i].id,cast[j].id))}
function readBird(i){
 let keep=mode==='read'?document.activeElement?.id:''
 base('read');chosen=(i+cast.length)%cast.length
 let b=cast[chosen],pic=add(W,'canvas','','portrait')
 pic.width=pic.height=280;pic.setAttribute('aria-hidden','true');portrait(pic,b)
 let name=L(b.p.dot?'dot':'shape'+b.type,{w:iso(b.word||'')})
 if(b.name)name=L('named',{bird:name,name:iso(b.name)})
 let txt=L('describe',{bird:name,spot:b.pole?L('conductor'):spot(b)})
 let q=add(W,'p',txt);q.tabIndex=-1;q.id='about'
 let order=walk(),index=order.indexOf(chosen)
 let r=row(W)
 if(cast.length>1)btn(r,'before',()=>readBird(order[(index+order.length-1)%order.length]))
 main(r,'hear',()=>{
  on=true;retry=false;run(false,b);label()
 })
 if(cast.length>1)btn(r,'next',()=>readBird(order[(index+1)%order.length]))
 if(b.type!==8&&b.rev<255)btn(row(W),'move',()=>{draft={...b,rev:b.rev+1};place(true)})
 btn(W,'return',()=>book(),'plain')
 if(['before','next'].includes(keep)){
  let e=$('#'+keep);e.setAttribute('aria-describedby','about');e.focus()
 }
 else q.focus()
 refresh()
}
$('#send').onclick=()=>{
 if(job||away||mode!=='book')return
 clearShare();G.send(link(current),{info:I,box:B})
}
// A flick of the pen can suppress the next synthesized click on a phone.
// Accept a short release on these two controls, leaving keyboard clicks alone.
function afterPen(b){
 let first
 b.ontouchstart=e=>{first=e.touches.length===1?e.touches[0]:null}
 b.ontouchcancel=()=>{first=null}
 b.addEventListener('touchend',e=>{
  let p=e.changedTouches[0]
  if(first&&e.cancelable&&!e.touches.length&&first.identifier===p.identifier&&
     Math.hypot(first.clientX-p.clientX,first.clientY-p.clientY)<10&&
     b.contains(document.elementFromPoint(p.clientX,p.clientY))){
   e.preventDefault();b.click()
  }
  first=null
 },{passive:false})
}
function touch(e){
 return !pointer&&!e.button&&e.isPrimary&&!job&&!away&&
  (e.pointerType!=='touch'||max(e.width,e.height)<72)
}
function point(e,c){
 let r=c.getBoundingClientRect()
 return [K((e.clientX-r.left)/r.width),K((e.clientY-r.top)/r.height)]
}
function edit(type,fresh=false){
 if(fresh){
  ink=[];draft={id:uid(6),name:'',row:2,x:16,rev:0,word:''}
 }
 base('draw');draft.type=type
 let left=add(W,'div'),right=add(W,'div'),r=row(left)
 for(let [k,n] of [['draw',0],['shapes',1],['word',7]]){
  let b=btn(r,k,()=>edit(n),'plain')
  b.setAttribute('aria-pressed',String(n===type||n===1&&type>1&&type<7))
 }
 let pad,word,options
 if(!type){
  pad=add(left,'canvas','','pad');pad.width=pad.height=620
  pad.setAttribute('aria-label',L('pad'))
  let r=row(left)
  btn(r,'undo',()=>{ink.pop();paintInk()})
  btn(r,'clear',()=>{ink=[];paintInk()},'plain')
  hint(left,'pad')
 }else if(type===7){
  word=input(left,'wordLabel','wordText',draft.word)
  word.oninput=()=>{draft.word=word.value}
 }else{
  options=add(left,'div','','options')
  for(let k=1;k<=6;k++){
   let q=btn(options,'shape'+k,()=>choose(k),'','option'+k)
   q.setAttribute('aria-label',q.textContent);q.textContent=''
   let sample=add(q,'canvas');sample.width=sample.height=220
   portrait(sample,{type:k})
  }
  function choose(n){
   draft.type=n
   for(let i=1;i<=6;i++)$('#option'+i).setAttribute('aria-pressed',String(i===n))
  }
  choose(type)
 }
 let who=input(right,'name','name',draft.name),err=add(right,'p','','error')
 err.setAttribute('role','alert')
 who.oninput=()=>{draft.name=who.value;if(pad)paintInk()}
 let buttons=row(right)
 main(buttons,'where',()=>{
  if(pointer)return
  let name=clean(who.value)
  if(!good(name,10)||size(name)>12){who.focus();err.textContent=L('short');return}
  draft.name=name;delete draft.paths
  if(pad){
   if(!ink.length){err.textContent=L('empty');return}
   draft.paths=fit(ink,36-size(name))
  }else if(word){
   let w=clean(word.value)
   if(!w||!good(w,12)||size(w)+size(name)>36){word.focus();err.textContent=L(w?'short':'wordLabel');return}
   draft.word=w
  }
  place(false)
 })
 afterPen($('#where'))
 btn(buttons,'back',()=>book(),'plain')
 function paintInk(raw=false){
  err.textContent=''
  let g=pad.getContext('2d')
  g.save();style(g);g.clearRect(0,0,620,620)
  g.translate(16,16);g.scale(19,19)
  let paths=raw?ink:fit(ink,36-min(12,size(clean(who.value))))
  for(let path of paths){
   if(path.length===1)oval(g,...path[0],.74)
   else line(g,path.flat(),1.2)
  }
  g.restore()
 }
 if(!pad)return
 paintInk()
 function mark(e){
  let path=ink[ink.length-1],p=point(e,pad).map(v=>round(31*K((620*v-16)/589)))
  let last=path[path.length-1]
  if(path.length<2048&&(!last||last[0]!==p[0]||last[1]!==p[1]))path.push(p)
 }
 pad.onpointerdown=e=>{
  if(!touch(e))return
  if(ink.length>=8){err.textContent=L('full');return}
  try{pad.setPointerCapture(e.pointerId)}catch{return}
  pointer={id:e.pointerId,pad};ink.push([]);mark(e);paintInk(true)
 }
 pad.onpointermove=e=>{
  if(pointer?.id!==e.pointerId)return
  for(let p of e.getCoalescedEvents?.()||[])mark(p)
  mark(e);paintInk(true)
 }
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
  if(pointer?.id!==e.pointerId)return
  if(e.type==='pointerup')mark(e)
  pointer=null;paintInk()
 }
}
function position(){
 cast=layout(union(current,{...current,birds:[draft]}))
 set('#spot',spot(draft));C.setAttribute('aria-label',L('place')+' '+spot(draft));refresh()
}
function place(moving){
 base('place');hint(W,'place')
 let r=row(W);r.id='arrows'
 for(let [k,a,x,y] of [['left','←',-1,0],['up','↑',0,-1],['down','↓',0,1],['right','→',1,0]]){
  let e=btn(r,k,()=>{
   draft.x=max(0,min(63,draft.x+x));draft.row=max(0,min(4,draft.row+y));position()
  })
  e.setAttribute('aria-label',e.textContent);e.textContent=a
 }
 let q=add(W,'p','','spot');q.setAttribute('role','status');q.className='fine'
 r=row(W)
 main(r,'put',()=>save(union(current,{...current,birds:[draft]}),draft.id))
 afterPen($('#put'))
 if(!moving)btn(r,'edit',()=>edit(draft.type))
 btn(r,'back',()=>book(),'plain');position()
}
function drop(e){
 let [u,v]=point(e,C)
 draft.x=max(0,min(63,round((1000*u-62)/12.35)))
 draft.row=round(4*K((820*v-sag(u*1000)-y0(820,0))/(4*.132*820)))
 position()
}
C.onpointerdown=e=>{
 if(!touch(e)||!['book','place','read'].includes(mode))return
 try{C.setPointerCapture(e.pointerId)}catch{return}
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY}
 if(mode==='place')drop(e)
}
C.onpointermove=e=>{
 if(pointer?.id===e.pointerId&&mode==='place')drop(e)
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=e=>{
 if(pointer?.id!==e.pointerId)return
 let d=pointer;pointer=null
 if(e.type!=='pointerup')return
 if(mode==='place')return drop(e)
 if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>12)return
 let [u,v]=point(e,C),near=screenBirds.map(({screen:[x,y]},i)=>[Math.hypot(x-u*1000,y-v*820),i]).sort((a,b)=>a[0]-b[0])
 if(u>.88&&(!cast[0].pole||near[0][0]>42))return run(true)
 if(near[0][0]<76)readBird(near[0][1])
}
addEventListener('keydown',e=>{
 if(mode!=='place'||e.altKey||e.ctrlKey||e.metaKey||!/^Arrow/.test(e.key))return
 let button=$('#'+e.key.slice(5).toLowerCase());if(button){e.preventDefault();button.click()}
})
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
   let limit=now()+6
   while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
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
  for(let q of [audio,video])if(q&&q.state!=='closed')q.close()
  canvas.width=canvas.height=0
 }
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f)return
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name
 document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 I.textContent=L('nothing')
}
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{}),
 spec={width:864,height:1080,fps:30,bitrate:4200000}
let plan
setTimeout(()=>{if(plan===undefined)plan=null},5500)
import('/weightless/movie.js').then(async lib=>{
 let result=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 plan=result.ok?{lib,how:result.how}:null
}).catch(()=>{plan=null})
// A recorder with its own audio clock for browsers without an AAC encoder.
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
   let zero=a.currentTime+.08
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     movie(g,t,x);progress(t/seconds);id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||mode!=='book')return
 if(file)return share(file)
 let ready=prepared,x=current
 if(plan===undefined){I.textContent=L('loading');return}
 clearShare()
 let token=job=new AbortController(),signal=token.signal,rec,timeout,
  controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');refresh();if(on&&!away)listen()
 }
 signal.addEventListener('abort',done,{once:true})
 let previous=-1
 function progress(p){
  if(signal.aborted||p===previous)return
  previous=p
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(token===job){token.abort();I.textContent=L('fail')}},45000)
  F.textContent=L('cancelFilm',{n:round(K(p)*100)})
 }
 controls.forEach(b=>b.disabled=true);progress(0);stop();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  if(mime)try{
   rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{})
  }catch{}
  let sound=ready?.sound,blob
  if(!sound){
   ;[sound]=await Promise.all([score(x),fonts,art(x)])
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'){prepared={x,sound};return}
  }

  prepared=null
  if(signal.aborted)return
  if(plan)try{
   blob=(await plan.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob?.size&&rec?.state==='running'&&mime)blob=await live(x,rec,sound,mime,signal,progress)
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
function load(){
 job?.abort();stop();on=retry=false;hush();prepared=file=null
 here=location.href;lang=home
 current={id:uid(9),l:home,birds:[]}
 let broken=false
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  try{current=decode(G.read());lang=current.l}catch{broken=true}
 }
 document.documentElement.lang=lang?'es':'en'
 set('#bad',broken?L('lost'):'');set('h1',L('title'))
 set('#send',L('send'));F.textContent=L('film');label();book('','',true)
}
function navigate(){if(here!==location.href)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
calm.onchange=()=>{quiet=calm.matches;if($('#motion'))set('#motion',L(quiet?'play':'still'));refresh()}
G.nap(()=>{
 away=true;job?.abort();cancelAnimationFrame(frame);if(ear){stopMic();set('#air','')}
 pointer=null;on=retry=false;hush()
},gap=>{
 away=false;origin+=gap
 if(timeline)timeline.start+=gap
 navigate();refresh()
})
load()
const ready=Promise.all([fonts,art()]).then(()=>{
 if(mode==='read')portrait($('#portrait'),cast[chosen])
 refresh()
})
window.BIRDS={seconds:16,ready,draw:(ctx,t)=>movie(ctx,K((+t||0)/16)*16,demo)}
})()