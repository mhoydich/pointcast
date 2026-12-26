/* Write a name in the dark with light, and send it: pointcast.xyz/sparkler/
 * By Astra (GPT-6.3), December 26, 2026. What they write travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s), canvas=$('canvas'), ctx=canvas.getContext('2d'),
 prompt=$('#prompt'), type=$('#type'), form=$('form'), word=$('#word'), mute=$('#mute'),
 actions=$('#actions'), reply=$('#reply'), copy=$('#copy'), note=$('#note'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'), {min,max,abs,sin,cos,exp,round,hypot,PI}=Math,
 clamp=(n,a=0,b=1)=>max(a,min(b,n)), last=a=>a[a.length-1], now=()=>performance.now()/1000
function seed(n){
 return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)
}
let textHeight, lines=[], label='', W,H, version=0, used=0
function scene(w,h){
 packed=null
 let k=400/min(w,h)
 W=round(w*k*4)/4; H=round(h*k*4)/4; lines=[]; used=0; label=''; version++
}
const end=()=>lines.length?last(last(lines))[2]:0
function start(a,x,y,t){a.push([x,y,t])}

// Pairs of grid coordinates. Each slash lifts the pen.
const glyph={
 a:'05234313164653465675',b:'05224020061636544322153565',
 c:'05143353433313263665',d:'052343131646537060566675',
 e:'052543322316265665',f:'05315030162909145665',
 g:'052343131646534909083755',h:'052240201616235354465665',
 i:'0523263665/2121',j:'05333919093655/3131',k:'05224020161623434315274665',
 l:'0522402016264565',m:'05131616234346465373768695',
 n:'051316162343465665',o:'0523431316465333344565',
 p:'05232923335356362565',q:'0523431316465349593665',
 r:'0523224333364665',s:'05143333453616155665',t:'053121263655/0343',
 u:'051316265353566675',v:'0513263653433465',w:'05131636535676838595',
 x:'05134665/5306',y:'05131636534929093765',z:'05135316265639193765',
 0:'204053563606031020',1:'122126/0646',2:'02104153060656',
 3:'011050532353562605',4:'400464/4146',5:'5000032354562605',
 6:'502004163656532315',7:'0000505016',8:'23005023065623',
 9:'1653502010133342','&':'75662210305103164664',"'":'2012','-':'0343','!':'3014/1616','.':'1616'
}
const clean=s=>s.toLowerCase().replace(/’/g,"'").replace(/[^a-z0-9&'!. -]/g,'').slice(0,24)
function script(s){
 label=s
 let rows=[], limit=clamp(round(17*W/H),8,16)
 while(s.length>limit){
  let n=Math.ceil(s.length/Math.ceil(s.length/limit)), cut=n,best=Infinity
  for(let i=1;i<=limit;i++){
   if(s.length-i-1>limit*(2-rows.length))continue
   let cost=abs(n-i)+(s[i]===' '?0:10)
   if(cost<best){cut=i;best=cost}
  }
  rows.push(s.slice(0,cut));s=s.slice(cut).trimStart()
 }
 if(s)rows.push(s)
 let paths=[], widest=0
 rows.forEach((row,j)=>{
  let x=0,join=false, parts=[],extras=[]
  for(let c of row){
   if(c===' '){x+=4; join=false;continue}
   let letter=/[a-z]/.test(c), width=0
   glyph[c].split('/').forEach((part,b)=>{
    let p=[]
    for(let i=0;i<part.length;i+=2){
     let u=+part[i],v=+part[i+1]
     width=max(width,u)
     p.push([x+u+.18*(6-v),v+10*j+.19*sin(x*1.3)-.035*(x+u)])
    }
    if(b)extras.push(p)
    else if(letter&&join)last(parts).push(...p.slice(1))
    else parts.push(p)
   })
   join=letter; x+=width+(letter?0:2)
  }
  widest=max(widest,x)
  for(let p of parts.concat(extras))paths.push(p.map(([u,v])=>[u-x/2,v-4-5*(rows.length-1)+x*.0175]))
 })
 let k=min(W*.81/(widest+1),H*.51/(rows.length*12),14), t=.12
 textHeight=k*12*rows.length
 for(let p of paths){
  let a=[], point=(x,y)=>{
   x=W/2+x*k;y=H*.428+y*k
   if(a.length)t+=max(.001,hypot(x-last(a)[0],y-last(a)[1])/(285+66*sin(t*8)))
   start(a,x,y,t)
  }
  point(...p[0])
  if(p.length===2&&p[0]+""===p[1]+""){t+=.055;p[1][0]+=.09}
  let [x,y]=p[0]
  for(let i=1;i<p.length;i++){
   let [u,v]=p[i], [r,q]=p[i+1]||p[i], X=(u+r)/2,Y=(v+q)/2
   for(let m=1;m<=8;m++){
    let b=m/8,d=1-b
    point(d*d*x+2*d*b*u+b*b*X,d*d*y+2*d*b*v+b*b*Y)
   }
   x=X;y=Y
  }
  lines.push(a);t+=.09
 }
 let f=min(1,19.9/t)
 for(let a of lines)for(let p of a)p[2]*=f
}

// Preserve pauses and changes of speed as well as corners.
function simplify(a){
 let keep=new Set([0,a.length-1]), stack=[[0,a.length-1]]
 while(stack.length){
  let [i,j]=stack.pop(), [x,y,t]=a[i], [u,v,s]=a[j], best=.92,h
  for(let k=i+1;k<j;k++){
   let [r,q,b]=a[k], f=(b-t)/(s-t||1), e=(x+f*(u-x)-r)**2+(y+f*(v-y)-q)**2
   if(e>best){best=e;h=k}
  }
  if(h){keep.add(h);stack.push([i,h],[h,j])}
 }
 return a.filter((_,i)=>keep.has(i))
}
let packed
function pack(){
 if(packed)return packed
 let bytes=[],prev=[0,0,0]
 function put(n){while(n>=128){bytes.push(128|n&127);n>>>=7}bytes.push(n)}
 put(1);put(round(W*4));put(round(H*4))
 if(label){put(0);for(let c of label)put(c.charCodeAt(0))}
 else for(let line of lines){
  let a=simplify(line);put(a.length)
  for(let p of a)p.forEach((v,i)=>{
   let n=round(v*(i===2?200:2)),d=n-prev[i]
   put(i===2?d:d<0?-2*d-1:2*d);prev[i]=n
  })
 }
 return packed=btoa(bytes.map(n=>String.fromCharCode(n)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function unpack(hash){
 if(!hash||hash.length>64000)throw 0
 let b=atob(hash.replaceAll('-','+').replaceAll('_','/')),i=0,prev=[0,0,0]
 function get(){
  let n=0
  for(let f=1;f<=2097152&&i<b.length;f*=128){
   let x=b.charCodeAt(i++);n+=(x&127)*f;if(x<128)return n
  }
  throw 0
 }
 if(get()!==1)throw 0
 let w=get(),h=get()
 if(min(w,h)!==1600||max(w,h)>16000)throw 0
 scene(w,h)
 while(i<b.length){
  let n=get(),a=[]
  if(!n){
   let s=b.slice(i)
   if(lines.length||!s.trim()||clean(s)!==s)throw 0
   return script(s)
  }
  while(n--){
   let p=prev.map((v,k)=>{
    let d=get();prev[k]=v+(k===2?d:d%2?-(d+1)/2:d/2)
    return prev[k]/(k===2?200:2)
   })
   if(p[0]<0||p[0]>W+1||p[1]<0||p[1]>H+1||p[2]>120)throw 0
   a.push(p)
  }
  lines.push(a)
 }
 if(!lines.length)throw 0
}

// Interpolate the pen at any instant, including during a replay.
function pen(t){
 let lo=0,hi=lines.length
 while(lo<hi){let m=lo+hi>>1;if(lines[m][0][2]<=t)lo=m+1;else hi=m}
 let a=lines[lo-1]
 if(!a)return
 let left=1,right=a.length-1
 while(left<right){let m=left+right>>1;if(a[m][2]<t)left=m+1;else right=m}
 let p=a[left-1],q=a[left]||p,d=q[2]-p[2],f=clamp((t-p[2])/(d||1)),
 dx=q[0]-p[0],dy=q[1]-p[1],age=max(0,t-last(a)[2])
 return [p[0]+dx*f,p[1]+dy*f,age,clamp(hypot(dx,dy)/(d*540||1))]
}
function line(c,x,y,u,v,w,col){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u+(x===u&&y===v?.01:0),v);c.stroke()
}
function glow(c,x,y,r,col,aspect=1){
 c.save();c.translate(x,y);c.scale(1,aspect)
 let g=c.createRadialGradient(0,0,0,0,0,r)
 g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
 c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()
}
function night(c,w,h){
 let r=seed(752), sea=h*.73, g=c.createLinearGradient(0,0,0,h)
 for(let [t,v] of [[0,'#020306'],[.48,'#070d16'],[.685,'#142330'],[.73,'#343843'],
 [.731,'#0a151e'],[.78,'#152431'],[.87,'#0a1019'],[1,'#030509']])g.addColorStop(t,v)
 c.fillStyle=g;c.fillRect(0,0,w,h)
 glow(c,w*.23,sea,w*.6,'#cc6a313b',h*.13/w)
 for(let i=0;i<w*h/2200;i++){
  let x=r()*w,y=r()*sea*.89
  c.fillStyle='rgba(220,236,255,'+r()**4*.6+')';c.fillRect(x,y,1,.8)
 }
 for(let x=0;x<w;x++){
  let y=sea-1-max(0,8-35*x/w+sin(x*.08)+r(),28*x/w-24+cos(x*.12))
  c.fillStyle='#0a1119';c.fillRect(x,y,1.1,sea-y+1)
 }
 for(let x of [.084,.107,.111,.812]){
  glow(c,x*w,sea-2,6,'#ff903533')
  c.fillStyle='#ffc47fb0';c.fillRect(x*w,sea-2,1,.8)
  for(let i=0;i<50;i++)c.fillRect(x*w+r()*5-3,sea+2+r()**3*25,r()*2,.16)
 }
 for(let i=0;i<w*h*.055;i++){
  let f=r(),x=r()*w,y=sea+1+.27*h*f
  c.fillStyle=r()<.55?'#01040942':'#99cceb0c'
  c.fillRect(x,y,1+15*r(),.18+r()*.8)
 }
 for(let j=0;j<5;j++)for(let x=0;x<w;x+=.7){
  let y=sea+h*(.009+j*j*.006+.003*sin(x*.037+j)+.002*j*sin(x*.018-j))+r()
  c.fillStyle='rgba(163,197,215,'+(.11+.09*sin(x*.06+j))*r()+')'
  c.fillRect(x,y,1+r()*5,.45+r())
 }
}
function view(w,h,framed){
 if(framed&&!label&&lines.length){
  let p=lines.flat(),X=p.map(q=>q[0]),Y=p.map(q=>q[1]),x=min(...X),y=min(...Y),a=max(...X)-x,b=max(...Y)-y,
  s=min(w*.76/max(a,60),h*.5/max(b,60),1.5)
  return [s,w/2-(x+a/2)*s,h*.385-(y+b/2)*s]
 }
 let s=min(w/W,label?h*.58/textHeight:h/H)
 return [s,(w-W*s)/2,(h-H*s)*.43]
}
let live={},film={}
const movieQuiet=calm.matches
function render(out,t,width,height,cache,intro=false){
 let d=min(width,height)/400,w=width/d,h=height/d,[s,l,b]=view(w,h,cache===film),
 floor=h*.822, key=[width,height,version].join()
 if(cache.sky&&cache.sky.canvas.width===width&&cache.sky.canvas.height===height){ // the night stays up, only the writing is wiped
  if(cache.key!==key||cache.t>t){
   for(const g of [cache.ink,cache.core]){g.save();g.resetTransform();g.clearRect(0,0,width,height);g.restore()}
   Object.assign(cache,{key,i:0,j:0})
  }
 }else{
  let layer=()=>{
   let el=document.createElement('canvas');el.width=width;el.height=height
   let c=el.getContext('2d');c.scale(d,d);c.lineCap='round';return c
  }
  Object.assign(cache,{key,sky:layer(),ink:layer(),core:layer(),i:0,j:0})
  night(cache.sky,w,h)
 }
 cache.t=t
 let ink=cache.ink, c=out, tip=pen(t), size=clamp(s,.65,1.45),r=seed(65)
 function segment(g,a,i,f,heat){
  let p=a[max(0,i-1)],q=a[i],x=l+p[0]*s,y=b+p[1]*s,u=l+q[0]*s,v=b+q[1]*s,
  speed=hypot(u-x,v-y)/max(.001,q[2]-p[2]), z=size*(.8+1.7/(1+speed/140))
  u=x+(u-x)*f;v=y+(v-y)*f
  if(heat===0){
   let len=hypot(x-u,y-v),count=max(1,Math.ceil(len/5))
   g.globalAlpha=clamp(len/count*.17,.04,1)
   for(let j=0;j<count;j++){
    let f=(j+.5)/count
    if(!cache.halo){ // one soft halo with a little headroom, instead of hundreds of thin gradients that leave a grid
     const a=cache.halo=document.createElement('canvas')
     a.width=a.height=64
     const h=a.getContext('2d'),p=h.createImageData(64,64)
     for(let n=0;n<4096;n++){
      const k=n*4,r=Math.hypot(n%64-31.5,(n>>6)-31.5)/32
      p.data[k]=255;p.data[k+1]=r<.25?87:77
      p.data[k+3]=9*(1-r)+66*max(0,1-4*r)
     }
     h.putImageData(p,0,0)
    }
    const R=20*z
    g.drawImage(cache.halo,x+(u-x)*f-R,y+(v-y)*f-R,2*R,2*R)
   }
   g.globalAlpha=1
   g.lineCap=x===u&&y===v?'round':'butt' // see-through round ends would pile up into beads along the line
   line(g,x,y,u,v,3.4*z,'#ff59003b')
   line(g,x,y,u,v,1.9*z,'#ff6800b0')
   g.lineCap='round'
   line(g===ink?cache.core:g,x,y,u,v,z*.92,'#ffb847')
  }else{
   g.globalAlpha=heat
   line(g,x,y,u,v,z*1.58,'#ffda83')
   line(g,x,y,u,v,z,'#ffffff')
   g.globalAlpha=1
  }
 }
 // Deposit the permanent exposure only once.
 while(cache.i<lines.length){
  let a=lines[cache.i]
  if(cache.j>=a.length){
   if(cache.i+1===lines.length)break
   cache.i++;cache.j=0;continue
  }
  if(a[cache.j][2]>t)break
  segment(ink,a,cache.j++,1,0)
 }
 c.save();c.setTransform(d,0,0,d,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.lineCap='round'
 c.drawImage(cache.sky.canvas,0,0,w,h)
 c.globalCompositeOperation='lighter'
 if(lines.length){
  // Broken, compressed reflection in the shallows.
  for(let i=0;i<108;i++){
   let f=i/108,y=h*(.749+.206*f)
   c.globalAlpha=r()**2*.88*(1-.67*f)
   c.drawImage(ink.canvas,0,(1-f)*height-1,width,max(1,height*.047),
    (r()-.5)*(9+45*f),y,w,r()*h*.006)
  }
  c.globalAlpha=1
 }
 c.drawImage(ink.canvas,0,0,w,h)
 c.globalCompositeOperation='source-over'
 c.drawImage(cache.core.canvas,0,0,w,h)
 for(let j=min(cache.i,lines.length-1);j>=0;j--){
  let a=lines[j]
  if(t-last(a)[2]>1.8)break
  for(let i=j===cache.i?min(cache.j,a.length-1):a.length-1;i>=0;i--){
   let age=t-a[i][2]
   if(age>1.8)break
   if(age<0){
    if(i){
     let f=1+age/(a[i][2]-a[i-1][2])
     segment(c,a,i,f,0);segment(c,a,i,f,1)
    }
   }else segment(c,a,i,1,(1-age/1.8)**1.4)
  }
 }
 c.globalCompositeOperation='lighter'
 const quiet=cache===film?movieQuiet:calm.matches, rate=quiet?16:64
 function fleck(x,y,vx,vy,age,life,split){
  if(age>life)return
  let land=max(y+3,floor+r()*h*.066), hit=(Math.sqrt(vy*vy+1300*(land-y))-vy)/650,
  drag=a=>(1-exp(-2*a))*.5, X=a=>x+vx*drag(a),
  Y=a=>a<hit?y+vy*a+325*a*a:land-75*(a-hit)+325*(a-hit)**2
  if(age>hit+.23)return
  let u=X(age),v=Y(age),k=(1-age/life)**.65
  if(age>hit){
   glow(c,X(hit),land,5,'#ff720082',.42)
   k*=1-(age-hit)/.23
  }
  c.globalAlpha=k
  let prev=max(0,age-.016)
  line(c,X(prev),Y(prev),u,v,3,'#ff600044')
  line(c,X(prev),Y(prev),u,v,1.1,age<.21?'#fff6ba':'#ff9129')
  c.globalAlpha=1
  if(split&&age>.17&&hit>.17)fleck(X(.17),Y(.17),-vx*.47,vy*.5,age-.17,life*.55,false)
 }
 for(let n=max(0,Math.ceil((t-1.65)*rate));n<=t*rate;n++){
  let a=n/rate,p=pen(a)
  if(!p||p[2])continue
  r=seed(Math.imul((n+79)**2,2654435761));r();let angle=r()*PI*2,v=(quiet?65:240)*(r()+.28)
  fleck(l+p[0]*s,b+p[1]*s,v*cos(angle),v*sin(angle)-50,t-a,r()<.19?1.65:.18+r()*.59,r()<.12)
 }
 if(intro||tip&&tip[2]<.65){
  let x=intro?w/2:l+s*tip[0],y=intro?h*.387:b+s*tip[1],
   power=intro?.68:(1-tip[2]/.65)**3, hot=intro||tip[2]<.04
  if(!quiet&&!intro&&spent(t)>18)power*=.76+.24*cos(t*36)
  c.globalAlpha=power
  glow(c,x,y,114,'#ff570020');glow(c,x,y,54,'#ff630049')
  glow(c,x,y,16,'#ff880095');glow(c,x,y,6,'#ffd968')
  r=seed(845)
  if(hot){
   for(let i=0;i<(intro?13:22);i++){
    let a=r()*PI*2,z=r()**2*(intro?24:42)*(quiet||intro?1:1+.32*sin(t*17+i))+4
    line(c,x,y,x+cos(a)*z,y+sin(a)*z,.35+r()*.55,'#ffca7099')
   }
   glow(c,x,y,intro?3:8,'#fffff8')
  }
  glow(c,x,floor,68,'#ff81142c',.64)
  for(let i=0;i<270;i++){
   let f=r(),z=(r()+r()-1)*(12+f*48)
   c.fillStyle=i%4?'#ff922016':'#ffc55f47'
   c.fillRect(x+z-4,h*(.739+.16*f),r()*12,.35+r()*.7)
  }
 }
 c.restore()
}
function spent(t){
 let sum=0
 for(let a of lines)sum+=max(0,min(t,last(a)[2])-a[0][2])
 return sum
}

// The same stereo noise generator feeds the live speaker and the recorder.
let audio,node,muted=false
function synth(){
 let r=seed(74),low=0,click=0,vol=0,pan=.5
 return (buffer,t,on=true,manual=false)=>{
  let L=buffer.getChannelData(0),R=buffer.getChannelData(1),hz=buffer.sampleRate
  for(let i=0;i<L.length;){
   let p=on&&pen(t+(manual?0:i/hz)), speed=p?p[3]:0,
    level=p&&(manual||!p[2])?.055+speed*.046:0, target=p?p[0]/W:.5
   for(let n=min(i+128,L.length);i<n;i++){
    let noise=r()*2-1
    low+=(noise-low)*min(1,11000/hz)
    vol+=(level-vol)*min(1,110/hz);pan+=(target-pan)*min(1,60/hz)
    if(r()<(21+speed*32)/hz)click=r()**2*4
    click*=1-380/hz
    let v=vol*((noise-low)*.53+low*.58+noise*click)
    L[i]=v*Math.sqrt(1-pan);R[i]=v*Math.sqrt(pan)
   }
  }
 }
}
function listen(){
 if(muted)return
 try{
  if(!audio||audio.state==='closed'){
   audio=new (window.AudioContext||window.webkitAudioContext)()
   node=audio.createScriptProcessor(1024,0,2)
   let fill=synth()
   node.onaudioprocess=e=>fill(e.outputBuffer,time(),!muted&&(down||playing),!!down)
   node.connect(audio.destination)
  }
  audio.onstatechange=()=>{if(audio?.state==='interrupted')quiet()}
  audio.resume().catch(()=>{})
 }catch{}
 return audio
}
function quiet(){
 const ac=audio;audio=null
 node?.disconnect();node=null
 GIFT.close(ac);GIFT.loud(false)
}
addEventListener('pagehide',quiet)
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()})
mute.onclick=()=>{
 muted=!muted;mute.setAttribute('aria-pressed',muted)
 if(muted)quiet();else{GIFT.loud(true);listen()}
}
window.SPARKLER={
 get seconds(){return end()+3},
 draw(c,t,w,h){render(c,t,w,h,film)},
 async sound(sampleRate){
  let a=new AudioBuffer({numberOfChannels:2,sampleRate,length:Math.ceil((end()+3)*sampleRate)})
  synth()(a,0);return a
 }
}
let down=null,playing=false,received=false,clock=0,offset=0,stop=0,raf=0
function time(){return down?min(now()-clock,offset+20-used):now()-clock}
function resize(){
 let d=min(devicePixelRatio||1,2,Math.sqrt(2600000/(innerWidth*innerHeight)))
 const w=round(innerWidth*d),h=round(innerHeight*d)
 if(canvas.width!==w)canvas.width=w
 if(canvas.height!==h)canvas.height=h
 if(!lines.length)scene(innerWidth,innerHeight)
 frame()
}
function frame(){
 cancelAnimationFrame(raf)
 let t=max(0,time())
 if(down){
  let a=last(lines),p=last(a)
  if(t-p[2]>.045)start(a,p[0],p[1],t)
  if(t>=offset+20-used){lift();return}
 }
 render(ctx,t,canvas.width,canvas.height,live,!prompt.hidden)
 if(playing&&t>end()+1.85){
  playing=false
  if(!muted)audio?.suspend().catch(()=>{})
  if(received)reply.hidden=false
  else actions.hidden=false
 }
 if(down||playing||!received&&lines.length&&t<end()+1.95)raf=requestAnimationFrame(frame)
}
function record(e,t){
 let [s,x,y]=view(innerWidth,innerHeight)
 start(last(lines),clamp((e.clientX-x)/s,0,W),clamp((e.clientY-y)/s,0,H),t)
}
canvas.onpointerdown=e=>{
 if(!e.isPrimary||received)return
 if(down||playing||used>=20||e.button||!form.hidden||!copy.hidden)return
 e.preventDefault();listen()
 down={id:e.pointerId}
 canvas.setPointerCapture(e.pointerId)
 offset=lines.length?end()+clamp(now()-stop,0,min(3,max(0,99+used-end()))):.1
 packed=null;clock=now()-offset;lines.push([])
 record(e,offset)
 type.hidden=actions.hidden=prompt.hidden=copy.hidden=true;note.textContent='';version++;fresh()
 frame()
}
canvas.onpointermove=e=>{
 if(!down||down.id!==e.pointerId)return
 const t=time(),a=last(lines)
 for(const q of e.getCoalescedEvents?.()||[]){ // every point the finger went through, not only the last one before each picture
  const u=t-(e.timeStamp-q.timeStamp)/1000
  if(u>last(a)[2]&&u<t)record(q,u)
 }
 record(e,t)
}
function lift(e){
 if(!down||e&&e.pointerId!==down.id)return
 let a=last(lines),p=last(a),t=min(offset+20-used,max(offset+.035,time()))
 if(e&&e.type==='pointerup')record(e,t)
 else start(a,p[0],p[1],t)
 used=min(20,used+t-offset);if(used>19.999)used=20
 down=null;stop=now();clock=stop-t
 setTimeout(()=>{if(!down&&!playing)audio?.suspend().catch(()=>{})},90)
 actions.hidden=false;frame()
 const id=version
 ;(window.requestIdleCallback||setTimeout)(()=>{if(id===version&&!down&&lines.length)pack()}) // so the share sheet opens right away
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=lift
window.onblur=()=>lift()
function play(){
 listen();clock=now();playing=true;prompt.hidden=form.hidden=type.hidden=true
 $('#spoken').textContent=label;frame()
}
function reset(keep){
 fresh()
 received=playing=false;down=null;scene(innerWidth,innerHeight)
 form.hidden=actions.hidden=reply.hidden=copy.hidden=true;type.hidden=prompt.hidden=false
 prompt.disabled=true;prompt.textContent='escribe en la oscuridad'
 word.value=note.textContent=$('#spoken').textContent=''
 if(keep!==true&&location.hash)try{history.replaceState(null,'','/sparkler/')}catch{}
 frame()
}
$('#again').onclick=reset
reply.onclick=()=>{ // back still leads to what they were sent
 if(location.hash)try{history.pushState(null,'','/sparkler/')}catch{}
 reset()
}
prompt.onclick=play
canvas.addEventListener('click',()=>{if(received&&!prompt.hidden)play()})
type.onclick=()=>{gate.shut();listen();type.hidden=prompt.hidden=true;form.hidden=false;word.focus();frame()}
$('#cancel').onclick=()=>{reset();type.focus()}
word.oninput=()=>{note.textContent=''}
word.onkeydown=e=>{if(e.key==='Escape')$('#cancel').click()}
form.onsubmit=e=>{
 e.preventDefault()
 const raw=word.value.trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[–—]/g,'-'),s=clean(raw)
 if(s!==raw){note.textContent='para algunos de esos signos hace falta tu propia letra. prueba a dibujarlos.';word.focus();return}
 if(!s){note.textContent='prueba con una letra o un número';word.focus();return}
 note.textContent='';word.blur();script(s);used=20;version++;play()
}
$('#send').onclick=()=>{
 const p=pack()
 if(p.length>64000){note.textContent='no cabe en un enlace. prueba con el video.';return}
 // its own address, so the preview in a text says somebody wrote it
 GIFT.send(location.origin+'/es/sparkler/you/#'+GIFT.seal(p),{info:note,box:copy,shown:()=>{actions.hidden=true},done:()=>{actions.hidden=false}})
}
// The same writing as a real video, made on this phone by movie.js. Nothing is uploaded.
const reel=$('#film');let movie,file
import('/weightless/movie.js').then(m=>movie=m,()=>{})
reel.onclick=async()=>{
 if(file)return give()
 if(!movie){note.textContent='un segundo y vuelve a intentarlo';return}
 let was=version,all=[...actions.children];all.forEach(b=>b.disabled=true);reel.textContent='0%'
 try{
  let S=window.SPARKLER,seconds=S.seconds,sound=S.sound(48000),go=movie.film,size={width:1080,height:1350,fps:30}
  let can=await movie.canFilm({...size,sound:true});if(!can.ok)throw 0
  sound=await sound;let made=await go({...size,seconds,sound,bitrate:5e6,draw:(c,t)=>S.draw(c,t,1080,1350),onProgress:p=>{reel.textContent=round(p*100)+'%'}})
  if(was!==version)return
  file=new File([made.blob],(label.replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'bengala')+'.mp4',{type:'video/mp4'})
  reel.textContent='enviar el video';reel.className='gold';$('#send').className='';note.textContent=''
  $('#send').textContent='el enlace'
 }catch(e){reel.textContent='video';note.textContent='este navegador no permite crear videos. el enlace funciona en todas partes.'}
 finally{all.forEach(b=>b.disabled=false)}
}
async function give(){
 if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[file]})}catch{}return}
 let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();note.textContent='guardado'
}
function fresh(){file=null;reel.textContent='video';reel.className='';$('#send').className='gold';$('#send').textContent='enviar'}
copy.onclick=()=>copy.select()
function load(){
 try{
  unpack(GIFT.payload(70000))
  received=true;playing=false;down=null;clock=now()+1e6
  type.hidden=actions.hidden=reply.hidden=form.hidden=copy.hidden=true
  prompt.hidden=prompt.disabled=false;prompt.textContent='alguien te escribió algo'
  note.textContent=$('#spoken').textContent=''
 }catch{
  const broken=!!location.hash
  reset(broken)
  if(broken)note.textContent='falta parte del enlace. pide que te lo manden otra vez.'
 }
 resize()
}
function keyboard(){
 let v=window.visualViewport
 if(v&&v.scale<=1.05)for(const n of [$('footer'),note])n.style.transform='translateY('+min(0,v.height+v.offsetTop-innerHeight)+'px)'
}
for(const e of ['resize','scroll'])window.visualViewport?.addEventListener(e,keyboard)
GIFT.nap(()=>{lift();cancelAnimationFrame(raf)},gap=>{clock+=gap;stop+=gap;resize()})
const gate=GIFT.gate({art:[canvas,prompt],listen,muted:()=>muted,hush:()=>mute.click(),enter:()=>{if(received)play();else frame()}})
function begin(){load();gate.open(received?'alguien te escribió algo. enciende la bengala para verlo.':'enciéndela')}
window.onresize=resize;window.onhashchange=begin
begin()
})()
