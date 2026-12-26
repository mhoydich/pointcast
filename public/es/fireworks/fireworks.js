/* A fireworks show you make with a finger and send somebody: pointcast.xyz/fireworks/
 * By Astra (GPT-6.3), December 26, 2026. The show travels in the link, after the #, so it never reaches a server. */
'use strict'
const $=id=>document.getElementById(id),sky=$('sky'),box=$('box'),who=$('who'),line=$('line')
const {sin,cos,exp,abs,min,max,round,floor,sqrt,PI}=Math
const clamp=x=>max(0,min(1,x)),tau=PI*2,fade=x=>clamp(x)**2*(3-2*clamp(x))
function random(s){return ()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
const code=n=>[18,12,6,0].map(i=>chars[n>>i&63]).join('')
const check=s=>[...s].reduce((a,c)=>(Math.imul(31,a)+c.charCodeAt(0))&16777215,923)
const trim=(v,n)=>[...v.trim()].slice(0,n).join('')
let shells=[],show=[],end=8,words='',name='',wind=0
// x:7 y:6 strength:3 relative time:8
function build(){
 name=trim(who.value,20)
 words=trim(line.value,24)||'feliz año nuevo'
 const span=shells.at(-1)?.t||0
 end=round(min(14,max(8,span+2))*10)/10
 let s=code(1<<20|shells.length<<13|round(end*10)<<5|[...name].length)
 show=shells.map(o=>{
  let q=round(o.t/(span||1)*255)
  s+=code(o.x<<17|o.y<<11|o.p<<8|q)
  return {...o,t:q*(end-2)/255}
 })
 for(const c of name+words)s+=code(c.codePointAt(0))
 wind=(shells[0]?.x%13-6||3)*.003
 return location.origin+'/es/fireworks/you/#'+s+code(check(s))
}
function load(){
 let hash=location.hash.slice(1).replace(/(%[0-9A-F]{2}|[^\w-])+$/i,''),s=hash.slice(0,-4)
 if(s.length>340||s.length%4||/[^\w-]/.test(s)||hash!==s+code(check(s)))return false
 let a=s.match(/..../g)?.map(b=>[...b].reduce((v,c)=>v*64+chars.indexOf(c),0))
 if(!a)return false
 let h=a.shift(),n=h>>13&127,d=(h>>5&255)/10,l=h&31
 if(h>>20!==1||!n||n>40||l>20||d<8||d>14||a.length<=l+n||a.length>l+n+24)return false
 let data=a.splice(0,n)
 if(![0,255].includes(data.at(-1)&255)||(data[0]&255)||data.some((v,i)=>i&&(v&255)<(data[i-1]&255))||a.some(v=>v>1114111||v<32||v>=55296&&v<=57343))return false
 who.value=String.fromCodePoint(...a.splice(0,l))
 line.value=String.fromCodePoint(...a)
 shells=data.map(v=>({x:v>>17,y:v>>11&63,p:v>>8&7,t:(v&255)*(d-2)/255}))
 return true
}
const colors=['#8adfff','#ffc284','#ff8a98','#ffcf74','#ff829f','#9cffcf']
function canvas(w,h){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 return c.getContext('2d')
}
function disc(c,x,y,r,color){
 c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
}
function halo(c,x,y,r,color,a=1){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(.34,color+'66');g.addColorStop(1,color+'00')
 c.globalAlpha=clamp(a);disc(c,x,y,r,g);c.globalAlpha=1
}
function stroke(c,x,y,u,v,color,r=1){
 c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=r;c.stroke()
}
let bg,txt,points,ink
function beach(w,h){
 let c=canvas(w,h),r=random(3721),m=min(w,h),H=h*.725,x,y
 const grad=(a,b,...cols)=>{
  let g=c.createLinearGradient(0,a,0,b)
  cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v))
  c.fillStyle=g;c.fillRect(0,a,w,b-a)
 }
 grad(0,H,'#101729','#172445','#24385e','#504575','#ba7782')
 for(let i=0;i<50;i++)halo(c,r()*w,r()*H,m*(.05+r()*.42),'#9baafa',r()*.04)
 for(let i=0;i<500;i++){
  x=r()*w;y=r()*H
  let z=(.15+r()**4)*m/430
  c.globalAlpha=.22+r()*.62;disc(c,x,y,z,'#fff6e4')
  if(i%26===0)halo(c,x,y,z*6,'#b0dfff',.32)
 }
 c.globalAlpha=1
 x=w*.76;y=h*.174
 halo(c,x,y,m*.17,'#ffdfa5',.16)
 const moon=m*.033
 c.fillStyle='#fff2cf';c.beginPath()
 c.arc(x,y,moon,-.12,PI*1.38)
 c.bezierCurveTo(x-moon*.99,y+moon*.29,x+moon*.43,y+moon*1.06,x+moon*.993,y-moon*.12)
 c.fill()
 for(let i=0;i<3;i++){
  c.beginPath();c.moveTo(0,H)
  for(let j=0;j<=500;j++){
   let u=j/500
   c.lineTo(w*u,H-h*(.012+(2-i)*.009+abs(u-.55)*(.12+.04*sin(16*u+i*3))+.008*cos(43*u+i*7)+.004*sin(111*u)+r()*.005))
  }
  c.lineTo(w,H);c.fillStyle=['#614968','#363452','#171d36'][i];c.fill()
 }
 grad(H,h,'#534366','#233456','#151f39','#151729')
 for(let i=0;i<3000;i++){
  let f=r(),l=(.002+.048*f*f)*w
  c.globalAlpha=r()*.24
  c.fillStyle=r()<.47?'#070f29':'#9e91b3'
  c.fillRect(r()*w,H+f*(h-H),l,m*(.0005+.002*f))
 }
 c.globalAlpha=1
 function shine(x,y,d,l,col){
  c.save();c.translate(x,y);c.scale(l/d,1)
  c.beginPath();c.rect(-d,0,2*d,d);c.clip()
  halo(c,0,0,d,col,.25);c.restore()
  for(let i=0;i<165;i++){
   let f=r(),u=(r()-r())*l*(.24+f)
   c.globalAlpha=(1-f)*r()*.72;c.fillStyle=col
   c.fillRect(x+u,y+f*d,r()*l*.5,m*.0025)
  }
  c.globalAlpha=1
 }
 shine(x,H,h*.29,m*.073,'#efc5ad')
 for(let i=0;i<92;i++){
  x=r()*w;y=H-(.004+r()**3*(.008+abs(x/w-.55)*.076))*h
  let z=m*(.0007+r()*.002)
  disc(c,x,y,z,r()<.8?'#ffd598':'#fdf7f3')
  halo(c,x,y,z*6,'#ffb16b',.37)
  if(i%8===0)shine(x,H,h*(.03+r()*.13),m*.016,'#ffc672')
 }
 // Lamp-lit pier
 y=h*.79
 c.fillStyle='#101326';c.fillRect(w*.78,y,w*.22,m*.012)
 for(let j=0;j<9;j++){
  x=w*(.79+.027*j)
  c.fillStyle="#101326";c.fillRect(x,y,m*.007,m*(.028+r()*.017))
  if(j%4===0){
   stroke(c,x,y,x,y-.043*m,'#141523',m*.005)
   halo(c,x,y-.043*m,m*.045,'#ffac53',.72)
   disc(c,x,y-.043*m,m*.006,'#fff2b9')
   shine(x,y+.036*m,h*.16,m*.023,'#ffc37c')
  }
 }
 for(let j=0;j<=800;j++){
  x=j*w/800;y=h*(.87+.14*(1-exp(-x/w*4))+.004*sin(j/49))
  c.fillStyle='#101223';c.fillRect(x,y,w/800+1,h)
  c.globalAlpha=r()*.56;c.fillStyle='#b8b2cb'
  c.fillRect(x,y-r()*m*.013,r()*m*.03,m*.002)
  c.globalAlpha=1
 }
 return c.canvas
}
const mist=colors.map(v=>{
 let c=canvas(40,40)
 halo(c,20,20,20,v)
 return c.canvas
})
const pale=v=>'#'+[1,3,5].map(i=>round(parseInt(v.slice(i,i+2),16)*.62+97).toString(16).padStart(2,'0')).join('')
const tips=colors.concat('#ff8041','#fff2cb','#abb4d5').map((v,i)=>{
 let c=canvas(40,40)
 halo(c,20,20,20,v,i===8?1:i>5?.45:.72)
 if(i!==8){
  disc(c,20,20,5,v)
  disc(c,20,20,3,i>5?'#fffbe4':pale(v))
 }
 return c.canvas
})
function letters(){
 let c=canvas(300,118),a=GIFT.letters?.(words)||[...words],k=0
 if(a.length>12){
  k=round(a.length/2)
  for(let j=0;j<5;j++){
   if(a[k-j]===' '){k-=j;break}
   if(a[k+j]===' '){k+=j;break}
  }
 }
 let lines=(k?[a.slice(0,k),a.slice(k)]:[a]).map(s=>s.join('').trim())
 c.textAlign='center';c.textBaseline='middle'
 c.fillStyle='#fff4cf'
 let size=48
 do{c.font='500 '+size--+'px Jost,Futura,system-ui,sans-serif'}
 while(size>10&&lines.some(v=>c.measureText(v).width>287))
 lines.forEach((v,i)=>{
  c.direction=GIFT.way?.(v)||'ltr'
  c.fillText(v,150,57+(k?i-.5:0)*size*1.23,289)
 })
 let d=c.getImageData(0,0,300,118).data,r=random(182)
 points=[];txt=words;ink=c.canvas
 for(let y=0;y<118;y+=2)for(let x=0;x<300;x+=2)
 if(d[(y*300+x)*4+3]>65){
  let a=r()*tau,v=40+r()*120
  points.push([x-150+r()*.52,y-59+r()*.52,v*cos(a),v*sin(a),r()])
 }
}
const X=(o,w)=>w*(.025+.95*o.x/127),Y=(o,h)=>h*(.035+.63*o.y/63)
const kind=o=>o.p>=6?1:[3,4,2,0,0,5,1,3][o.x>>4]
const delay=o=>.56+.42*(1-o.y/63)
const lives=[2.38,3.95,2.12,2.35,2.65,2.4]
function color(o,i){
 let k=kind(o)
 return k===0?[2,0,5,1][i%4]:[0,3,0,1,5,4][k]
}
function draw(c,t,w,h,events=show,final=true,film=false){
 if(!bg||bg.width!==w||bg.height!==h)bg=beach(w,h)
 c.save()
 c.resetTransform();c.globalAlpha=1;c.globalCompositeOperation='source-over'
 c.filter='none';c.shadowColor='transparent';c.setLineDash([]);c.lineCap='round'
 c.drawImage(bg,0,0)
 const still=motion.matches,m=min(w,h),H=h*.725,dt=t-end
 let weight=0
 // A lone volley gets a longer afterglow.
 const solo=final&&events.at(-1)?.t===0
 function age(o){
  let v=t-o.t-delay(o)
  return solo&&v>1.25?1.25+(v-1.25)*(lives[kind(o)]-1.25)/4.9:v
 }
 for(let o of events)weight+=fade((t-o.t)*3)*fade((lives[kind(o)]-age(o)+.24)*2)
 const density=film?min(1,sqrt(5/max(1,weight))):min(1,sqrt(2/max(1,weight)),5.8/max(1,weight)),scale=m/390
 if(film)weight=min(weight,1.9)
 const busy=weight>4
 c.fillStyle='#ffd7ae'
 for(let i=0;i<35;i++){
  let f=i/35
  c.globalAlpha=.11+.09*sin(i*33+(still?0:t*2.5))
  c.fillRect(w*.76+sin(74*i)*m*(.006+f*.083),H+h*.26*f,(2+7*f)*scale,scale)
 }
 function spark(x,y,s,i,a=1){
  if(a<.012)return
  if(busy&&(!final||dt<0)&&s<scale*10){
   c.globalAlpha=clamp(a*2.8);c.fillStyle=i===7?'#ffefbd':colors[i]||'#ff9251'
   let l=s*.45
   c.fillRect(x-l/2,y-l/2,l,l)
   return
  }
  c.globalAlpha=clamp(a)
  c.drawImage(tips[i],x-s,y-s,2*s,2*s)
 }
 function reflect(x,y,s,i,a,r){
  if(a<.006)return
  c.globalAlpha=clamp(a*.52/(1+9*(x/w-.9)**2))
  c.fillStyle=colors[i]
  c.fillRect(w*.78,h*.79,w*.22,scale*1.6)
  for(let j=0;j<8;j++)c.fillRect(w*(.79+.027*j),h*.79,scale,m*.031)
  let D=h*.26
  c.globalAlpha=clamp(a*.42)
  if(!busy)c.drawImage(mist[i],0,20,40,20,x-s*.69,H,s*1.38,D)

  c.fillStyle=colors[i]||'#ffd185'
  for(let j=0;j<(busy?54:92)*density;j++){
   let f=r(),u=r()-.5,l=s*(.05+r()*.24)
   c.globalAlpha=clamp(a*r()*(1-f)*.82)
   c.fillRect(x+s*u*(.56+f)+s*.06*sin(f*45+(still?0:t*3))-l/2,H+D*f,l,scale*(.8+f))
  }
 }
 function rocket(x,y,a,d,r,k){
  if(still||a<0||a>d)return
  for(let j=0;j<36*density;j++){
   let u=a/d-j*.007/density
   if(u<0)break
   let v=(1-u)*(1-u*.54)
   let px=x+m*(k===4?.073*sin(PI*u)*sin(5*u):.009*sin(u*6)*(1-u))
   let py=y+(H-y)*v
   spark(px+(r()-.5)*scale*j*.27,py,scale*(j?4:14),j?1:7,(1-j*density/36)*density)
  }
 }
 for(let [i,o] of events.entries()){
  let a=age(o)-.12
  if(a>=0&&a<4)reflect(X(o,w),0,m*(.09+.034*o.p),color(o,i),fade(a*3)*fade(1-a/lives[kind(o)])*density,random(i+30))
 }
 c.save();c.beginPath();c.rect(0,0,w,H);c.clip()
 // Old smoke catches light from neighboring shells.
 let smoke=0
 for(let j=0;j<events.length;j++){
  const i=film?j:events.length-1-j,o=events[i]
  let a=age(o)
  if(a<=0||a>5)continue
  if(!film&&++smoke>6)break // on a phone the six newest have smoke. a video has all of it.
  let x=X(o,w),y=Y(o,h),s=m*(.09+o.p*.027),light=0
  if(!busy)for(let b of events){
   let u=t-b.t-delay(b)
   if(u>=0&&u<1.1)light+=fade(u*5)*fade(1.1-u)/(1+((X(b,w)-x)**2+(Y(b,h)-y)**2)/s**2)
  }
  if(busy)light=.74
  for(let j=0;j<(weight>2?1:4);j++){
   let b=still?1.4:a
   spark(x+m*wind*b+s*.42*cos(j*4+i*2.4),y+s*.3*sin(j*4+i*2.4)-b*m*.013,s*(busy?.39:.44+b*.13),8,
     fade(a*2)*fade((5-a)/3)*(.065+min(.14,light*.12))*density)
  }
 }
 // Keep broad glows at least 350 ms apart, even across simultaneous taps.
 let glows=new Set(),last=-1
 for(let o of events){
  let at=o.t+delay(o)
  if(at-last>=.35){last=at;glows.add(o)}
 }
 c.globalCompositeOperation=busy?'source-over':'lighter'
 for(let [index,o] of events.entries()){
  const u=t-o.t,d=delay(o),a=age(o),k=kind(o),seed=187+index*179+o.x*43+o.y
  if(u<0||a>4.3)continue
  let x=X(o,w),y=Y(o,h),s=m*(.09+.034*o.p)
  let life=lives[k],col=color(o,index)
  if(!final&&!still&&u<d&&tip.has(o)){
   let f=u/d,[tx,ty]=tip.get(o)
   spark(x+(w*tx-x)*(1-f),y+(h*ty-y)*(1-f)-m*.042*sin(PI*f),9*scale,7)
  }
  rocket(x,y,u,d,random(index+1),k)
  if(a<0||a>life)continue
  let b=still?.76:a
  if(k===5)b=still?.8:a<.72?a:a<1.24?.72:a-.52
  const drag=k===1?1.13:1.94,F=v=>(1-exp(-drag*v))/drag
  const q=F(b),old=max(0,b-(k===1?min(.83,b*.76):k===4?.35:min(b*.74,.32))),z=F(old)
  const R=k===5?1/F(.72):k===1?1.32:2.42
  const g=m*(k===1?.092:.135)/drag
  const dx=v=>wind*m*(v-F(v)),dy=v=>g*(v-F(v))
  let bx=x+dx(b),by=y+dy(b),ox=x+dx(old),oy=y+dy(old)
  let n=round((k===5?70:k===4?40:k===1?84:112)*density)
  let alpha=density*fade(a*(still?2:6))*fade((life-a)*1.4)
  if(!busy&&glows.has(o)&&b<1){
   c.globalAlpha=alpha*.28*fade(1-b)
   c.drawImage(mist[col],x-s,y-s,2*s,2*s)
   spark(x,y,s*.18,7,alpha*.51*fade(1-b*2.6))
  }
  c.beginPath()
  let heads=[]
  for(let j=0;j<n;j++){
   let id=Math.imul(seed+j,1597334677)
   let r=random(Math.imul(id^id>>>16,2246822519))
   let angle=j*2.3999632+(k===5?0:index*.75),v=R*s,L=life*(.68+.32*r())
   let vx=cos(angle),vy=sin(angle)
   if(k===5){
    vx=sin(angle)**3
    vy=(-13*cos(angle)+5*cos(2*angle)+2*cos(3*angle)+cos(4*angle))/16
   }else if(k===4){
    angle=tau*(j%8)/8+.26+index*.36+(r()-.5)*.085
    vx=cos(angle);vy=sin(angle)-.24;v*=.8+r()*.3
   }else if(k!==2)v*=.08+.96*sqrt(r())
   else v*=.967+.066*r()
   vx*=v;vy*=v
   let px=bx+vx*q,py=by+vy*q
   let heat=fade((L-a)*2)*alpha
   let tint=b>L*.69?6:b>L*.43?1:k===0&&j%4===0?7:col
   if(heat<.01)continue
   if(k===5){
    c.globalAlpha=heat;c.fillStyle=b>1.25?'#ffbc78':'#ff8096'
    let l=scale*3.1
    c.fillRect(px-l/2,py-l/2,l,l)
   }else if(!still&&a<L*.86){
    c.moveTo(ox+vx*z,oy+vy*z)
    if(k===1){
     let v=(old+b)/2
     c.quadraticCurveTo(x+dx(v)+vx*F(v),y+dy(v)+vy*F(v),px,py)
    }else c.lineTo(px,py)
   }
   if(k===3&&b>.47){
    let f=(b-.47)*1.2
    for(let l=0;l<(busy?2:3);l++)
     spark(px+cos(j+l*2)*s*f*.16,py+sin(j+l*2)*s*f*.16,scale*4,7,heat*(.6+.3*sin(14*f+j)))
   }else{
    heads.push(px,py,scale*(3+r()*4),tint,heat)
    if(!busy&&!still&&(k===1||k===4||k===0))for(let l=0;l<(weight>2?1:k?3:2);l++){
     let f=r()
     let v=b+f*(old-b)
     spark(x+dx(v)+vx*F(v),y+dy(v)+vy*F(v),scale*3.9,1,heat*(1-f))
    }
   }
  }
  c.lineWidth=scale*(k===4?1.4:.84)
  c.strokeStyle=colors[col];c.globalAlpha=alpha*.56;c.stroke()
  for(let j=0;j<heads.length;j+=5)spark(heads[j],heads[j+1],heads[j+2],heads[j+3],heads[j+4])
 }
 c.restore()
 c.globalCompositeOperation="lighter"
 if(final&&dt>=-.85){
  if(txt!==words)letters()
  let x=w/2,y=h*.36,s=min(w,h*1.62)/320
  rocket(x,y,dt+.85,.85,random(42))
  if(dt>=0){
   let drift=still?0:dt
   for(let i=-2;i<=2;i++)spark(x+s*(39*i+wind*630*drift),y+s*(9*sin(i*4)-9*drift),s*(43+7*drift),8,.1*fade(dt-2)*fade((5-dt)*2))
   const a=fade(dt/.55)*fade((4.9-dt)/1.38)
   reflect(x,y,s*118,1,a*.57,random(87))
   for(let [u,v,j,k,r] of points){
    let f=still?1:fade(dt/(1+r*.25)),b=still?0:max(0,dt-3.35-r*.24)
    let p=4*f*(1-f)
    let px=x+s*(u*f+j*p+(wind*500+j*.12)*b)
    let py=y+s*(v*f+k*p+78*b*b)
    spark(px,py,s*3.5,r>.52?3:7,a*(.61+.32*r)*(1-b*.47))
   }
   c.globalCompositeOperation='source-over'
   c.globalAlpha=.82*fade((dt-1)*3)*fade((3.56-dt)*4)
   c.drawImage(ink,x-150*s,y-59*s,300*s,118*s)
  }
 }
 c.restore()
}
const duration=()=>end+5
function audio(...a){
 const g=mix(...a);let r
 do{r=g.next()}while(!r.done)
 return r.value
}
function* mix(rate,seconds,list,sea=true,limit=false){
 const buf=new AudioBuffer({numberOfChannels:2,sampleRate:rate,length:Math.ceil(seconds*rate)})
 let l=buf.getChannelData(0),r=buf.getChannelData(1)
 if(sea)for(let side=0;side<2;side++){
  let data=side?r:l,n=random(343+side),z=0
  for(let i=0;i<l.length;i++){
   z+=(n()-.5-z)*.18
   data[i]=z*(.074+.034*sin(i/rate*tau/4+side*.38))
  }
 }
 for(let o of list){
  yield
  let d=delay(o),p=.24+.52*o.x/127,g=.6+.064*o.p
  let n=random(o.x*899+o.y),z=0,b=0,j=round(o.t*rate),cr=kind(o)===3
  let echo=new Float32Array(round(rate*.34))
  for(let i=0;i<rate*(d+2.6)&&j+i<l.length;i++){
   let t=i/rate,a=t-d-.19-o.y*.001,s=n()-.5
   z+=(s-z)*.095;b+=(z-b)*.046
   let v=0
   if(t<d){
    v=(z*.106+sin(tau*t*(370+t*300))*.013)*sin(PI*t/d)
   }else if(a>0){
    v=(b*2.6+.095*sin(tau*a*(63+15*exp(-a*7)))+.04*sin(734*a))*min(1,a*45)*exp(-a*3.75)
    let slot=i%echo.length
    let tail=echo[slot]
    echo[slot]=v
    v+=tail*.22
    if(cr&&a>.41&&a<1.59){
     let q=(a-.41)*18
     v+=z*.59*exp(-(q%1)*7)*(.5+.45*sin(floor(q)*32))*(1.59-a)
    }
   }
   v*=g*min(1,(d+2.6-t)*9)
   l[j+i]+=v*(1-p);r[j+i]+=v*p
  }
 }
 if(limit){
  let n=random(91),b=0
  for(let j=0;j<5;j++){
   let k=round((seconds-[1.31,.91,.71,.47,.34][j])*rate)
   for(let i=0;i<rate*.27;i++){
    let t=i/rate,p=1250*t+62*(1-exp(-10*t))
    b+=.38*(n()-.5-b)
    let v=j?.084*b*(exp(-67*t)+.42*exp(-95*abs(t-.016))):
     .009*(sin(p)+sin(2*p)+.45*sin(3*p)+4*b)*exp(-16*t)
    v*=fade(t*(j?900:130))*fade((.27-t)*20)
    l[k+i]+=v;r[k+i]+=v*(j?.48:1.4)
   }
  }
 }
 if(limit)for(let a of [l,r])for(let i=0;i<a.length;i++)a[i]=.8*Math.tanh(a[i]*3.4)
 return buf
}
const score=rate=>[rate,duration(),[...show,{t:end-.85,x:64,y:19,p:4}],true,true]
function sound(rate=48000){return audio(...score(rate))}
let made
function prepare(){ // the sound of what they're about to watch, ready before they tap
 const g=mix(...score(32000)),mine=made={}
 const step=()=>{
  if(made!==mine)return
  const until=clock()+.008;let r
  do{r=g.next()}while(!r.done&&clock()<until)
  if(r.done)mine.buffer=r.value;else setTimeout(step,16)
 }
 setTimeout(step,250)
}
window.FIREWORKS={get seconds(){return duration()},draw:(c,t,w,h)=>draw(c,t,w,h,show,true,true),sound}
let ac,volume,bus,source,muted=false
function unlock(){
 try{
  if(!ac){
   ac=new AudioContext()
   ac.onstatechange=()=>{ // a call can take the sound away while the page is still in front of them
    if(ac.state!=='interrupted'&&(ac.state!=='suspended'||document.hidden))return
    if(state==='make'&&(cold||source||voices.size))hush()
    if(state==='playing'&&!frozen&&music&&clock()-started>.8){sleep();state='resume';ui()}
   }
   volume=ac.createGain()
   volume.gain.value=muted?0:1
   bus=ac.createWaveShaper()
   bus.curve=Float32Array.from({length:4097},(_,i)=>.8*Math.tanh((i/2048-1)*3.4))
   bus.connect(volume).connect(ac.destination)
  }
  ac.resume().catch(()=>{})
 }catch{}
}
function playBuffer(buf,loop=false,start=0,target=bus){
 let node=ac.createBufferSource()
 node.buffer=buf;node.loop=loop;node.connect(target);node.start(0,start)
 return node
}
function silence(){
 source?.stop();source=null
 if(ac){
  bus.disconnect()
  bus=ac.createWaveShaper()
  bus.curve=Float32Array.from({length:4097},(_,i)=>.8*Math.tanh((i/2048-1)*3.4))
  bus.connect(volume)
 }
}
$('mute').onclick=()=>{
 muted=!muted
 $('mute').setAttribute('aria-pressed',muted)
 $('mute').setAttribute('aria-label',muted?'activar sonido':'silenciar')
 $('waves').setAttribute('d',muted?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8m3-11q7 7 0 14')
 if(volume)volume.gain.setTargetAtTime(muted?0:1,ac.currentTime,.02)
 if(!muted)unlock()
}
let viewer,broken=false
function readShow(){
 viewer=!!location.hash||/\/fireworks\/you\/?$/.test(location.pathname)
 shells=[];who.value='';line.value='feliz año nuevo'
 broken=viewer&&!load()&&!!location.hash.slice(1)
 if(viewer&&!shells.length){
  shells=[54,22,94,66,39,83,104,25,74,52].map((x,i)=>({x,y:13+i*17%33,p:i===3?7:3,t:i*.92}))
 }
}
readShow()
let state=viewer?'ready':'make',base=0,offset=0,frozen=false,announced=false,music,hold
const clock=()=>performance.now()/1000
let ctx=sky.getContext('2d',{alpha:false})
let pending=0,painted=-1
function redraw(){ // a picture that isn't moving isn't painted again
 if(!pending&&!document.hidden)pending=requestAnimationFrame(()=>{pending=0
  let t=clock()
  if(shells.length>5&&!hold&&t-painted<.029)return redraw()
  painted=t;frame()})
}
function resize(){
 const d=min(devicePixelRatio||1,1.5,1250/max(innerWidth,innerHeight),sqrt(540000/(innerWidth*innerHeight)))
 const w=max(1,floor(innerWidth*d)),h=max(1,floor(innerHeight*d))
 if(sky.width!==w||sky.height!==h){
  if(bg){bg.width=bg.height=0;bg=null}
  sky.width=w;sky.height=h
 }
 redraw()
}
function ui(){
 redraw()
 const make=state==='make',empty=!shells.length,done=state==='done'
 $('prompt').hidden=!(state==='ready'||state==='resume'||make&&empty)
 $('title').textContent=make?'toca el cielo':state==='resume'?'seguir viendo':broken?'falta parte del enlace. igual hay fuegos artificiales.':(name?name+', ':'')+'mira al cielo'
 $('play').hidden=make
 $('bar').hidden=!(done||make&&!empty)
 for(let id of ['undo','count','send'])$(id).hidden=!make
 $('count').textContent=shells.length===40?'40 · lleno':shells.length+' / 40'
 $('again').hidden=$('back').hidden=!done
 $('back').textContent=viewer?'responde con otro':'enviar'
 sky.tabIndex=make?0:-1
 sky.setAttribute("aria-hidden",!make)
 sky.setAttribute('aria-label',make?'toca el cielo o pulsa enter para lanzar':'fuegos artificiales')
}
let first=0,started=0,early=clock()
// Three rockets and the sea, made ahead a few milliseconds at a time, so a quick string of taps never waits for its own sound
const clips=[],voices=new Set()
let cold,tip=new WeakMap,warmed=false
function warm(i=0){
 if(!i){if(warmed||!window.AudioBuffer)return;warmed=true}
 if(i===4)return
 const g=mix(24000,i===3?8:3.7,i===3?[]:[{x:[64,8,119][i],y:32,p:3,t:0}],i===3)
 const slice=()=>{
  const until=performance.now()+4;let r
  do{
   r=g.next()
   if(r.done){clips[i]=r.value;if(!i){cold?.();cold=null}warm(i+1);return}
  }while(performance.now()<until)
  setTimeout(slice,8)
 }
 setTimeout(slice,8)
}
function hush(){
 cold=null
 for(const v of voices){v.stop();v.disconnect()}
 voices.clear();silence()
}
function add(x,y,p,stamp=clock(),batch=false){
 if(shells.length===40)return
 if(!shells.length)first=stamp
 const o={x:round(127*clamp((x/innerWidth-.025)/.95)),y:round(63*clamp((y/innerHeight-.035)/.63)),t:max(shells.at(-1)?.t||0,stamp-first),p}
 shells.push(o)
 if(!batch)tip.set(o,[x/innerWidth,y/innerHeight])
 if(!batch){build();ui()}
 if(!ac||ac.state==='interrupted'||batch&&ac.state!=='running')return
 if(!source&&clips[3])source=playBuffer(clips[3],true)
 const target=bus,play=()=>{
  if(state!=='make'||target!==bus||!shells.includes(o)||voices.size>=6)return
  const rate=delay({y:32})/delay(o),late=clock()-first-o.t
  if(late>delay(o))return
  const v=playBuffer(clips[kind(o)===3?(o.x<64?1:2):0]||clips[0],false,max(0,late)*rate)
  v.playbackRate.value=rate;voices.add(v)
  v.onended=()=>{voices.delete(v);v.disconnect()}
 }
 if(clips[0])play();else cold=play
}
function launch(){
 if(shells.length===40)return
 unlock()
 let i=shells.length
 add(innerWidth*(.5+.32*sin(i*4)),innerHeight*(.34+.14*sin(i*8)),3)
}
sky.onpointerdown=e=>{
 if(hold||!e.isPrimary||e.button!==0)return
 if(state!=='make'||shells.length===40||e.clientY>innerHeight*.73)return
 e.preventDefault();redraw()
 if(e.pointerType==='mouse')unlock() // a finger can't start sound until it lifts
 sky.setPointerCapture(e.pointerId)
 hold={id:e.pointerId,x:e.clientX,y:e.clientY,t:clock()}
}
sky.onpointermove=e=>{
 if(hold?.id!==e.pointerId)return
 const before=shells.length,now=clock()
 for(const q of [...(e.getCoalescedEvents?.()||[]),e]){ // the points a slow phone would skip
  const dx=q.clientX-hold.x,dy=q.clientY-hold.y
  const n=floor(Math.hypot(dx,dy)/max(24,min(innerWidth,innerHeight)*.095))
  if(!n)continue
  const t=max(hold.t,now-(e.timeStamp-q.timeStamp)/1000),from=max(t-.06,hold.last??hold.t)
  for(let i=0;i<n&&shells.length<40;i++)add(hold.x+i*dx/n,hold.y+i*dy/n,0,from+(t-from)*i/n,true)
  hold.x=q.clientX;hold.y=q.clientY;hold.last=t;hold.drag=true
 }
 if(shells.length!==before){build();ui()}
}
sky.onpointerup=e=>{
 if(hold?.id!==e.pointerId)return
 unlock()
 if(!hold.drag&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>28)sky.onpointermove(e)
 add(e.clientX,e.clientY,hold.drag?0:min(7,3+floor((clock()-hold.t)*5)))
 hold=null
}
sky.onlostpointercapture=sky.onpointercancel=e=>{if(e.pointerId===hold?.id)hold=null;redraw()}
sky.onclick=e=>{if(state==='ready'||state==='resume')start();else if(!e.detail&&state==='make')launch()}
document.onkeydown=e=>{
 if(box.open||e.repeat||e.target.closest?.('a,button,input'))return
 if(e.key==='Enter'||e.key===' '){
  e.preventDefault()
  if(state==='make')launch()
  else if(state!=='playing')start()
 }
}
$('undo').onclick=()=>{
 shells.pop();build();ui()
 if(!shells.length)hush()
 sky.focus()
}
function fields(){
 let long=/[\x00-\x1f\uD800-\uDFFF]/u.test(who.value+line.value)||[...who.value.trim()].length>20||[...line.value.trim()].length>24
 $('note').textContent=long?'nombre 20 · cielo 24. revisa las tabulaciones y los emojis largos.':''
 $('link').hidden=true;fresh()
 reel.disabled=$('share').disabled=$('preview').disabled=long
 if(long)return
 return build()
}
who.oninput=line.oninput=fields
$('send').onpointerup=e=>{
 if(e.isPrimary&&e.pointerType==='touch'&&document.elementFromPoint(e.clientX,e.clientY)===$('send'))
  $('send').timer=setTimeout(()=>{if(!box.open&&state==='make'&&shells.length)$('send').click()},180)
}
$('send').onclick=()=>{
 clearTimeout($('send').timer)
 if(!box.open){fields();box.showModal()}
}
$('edit').onclick=()=>box.close()
$('share').onclick=()=>GIFT.send(fields(),{info:$('note'),box:$('link')})
GIFT.fit(box)
// The whole show, as a real video made on this phone by movie.js. Nothing is uploaded.
const reel=$('film');let movie,file,busy=0
import('/weightless/movie.js').then(m=>movie=m,()=>{})
function fresh(){busy++;file=null;reel.disabled=false;reel.textContent='en video'}
reel.onclick=async()=>{
 if(file){
  if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}
  let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);$('note').textContent='guardado';return
 }
 fields()
 if(!movie){$('note').textContent='un segundo y vuelve a intentarlo';return}
 let mine=++busy,size={width:1080,height:1350,fps:30}
 box.oncancel=e=>e.preventDefault();box.inert=reel.disabled=true;reel.textContent='0%'
 try{
  if(!(await movie.canFilm({...size,sound:true})).ok)throw 0
  filming=true
  let out=await movie.film({...size,seconds:duration(),sound:sound(48000),bitrate:5e6,draw:(c,t)=>FIREWORKS.draw(c,t,1080,1350),onProgress:p=>{if(mine===busy)reel.textContent=round(p*100)+'%'}})
  if(mine===busy){file=new File([out.blob],'fireworks.mp4',{type:'video/mp4'});reel.textContent='enviar el video'}
 }catch(e){if(mine===busy){reel.textContent='en video';$('note').textContent='este navegador no permite crear videos. el enlace funciona en todas partes.'}}
 finally{box.inert=false;box.oncancel=null;filming=false;redraw();if(mine===busy)reel.disabled=false}
}
function position(){
 if(frozen)return offset
 return offset+(music?ac.currentTime:clock())-base
}
function run(){
 early=null;started=clock();frozen=false
 base=music?ac.currentTime:clock()
 if(music&&offset<duration())source=playBuffer(music,false,offset,volume)
 state='playing';ui()
}
function start(){
 unlock()
 if(state!=='resume'){
  hush();build();announced=false;$('read').textContent=''
  offset=0;music=ac?made?.buffer||sound(32000):null
 }
 run()
}
$('play').onclick=$('again').onclick=start
$('preview').onclick=()=>{box.close();start()}
$('back').onclick=()=>{
 if(!viewer){state='make';ui();$('send').focus();$('send').click();return}
 made=null;viewer=false;state='make';shells=[];who.value='';line.value='feliz año nuevo'
 music=null;$('read').textContent=''
 try{history.replaceState(null,'','/fireworks/')}catch{}
 build();ui();warm();sky.focus()
}
window.onhashchange=()=>{
 box.close();hush();made=null;hold=null;music=null;frozen=false
 $('read').textContent=''
 readShow();state=viewer?'ready':'make';build();ui();if(viewer)prepare();else warm()
}
let away
function sleep(){
 hold=null;cancelAnimationFrame(pending);pending=0
 if(state==='make'){away??=clock();hush()}
 if(state==='playing'&&!frozen){
  offset=position();frozen=true;source?.stop();source=null
 }
 if(document.hidden&&ac?.state==='running')ac.suspend().catch(()=>{})
}
function wake(){
 if(document.hidden)return
 if(away!=null){if(state==='make')first+=clock()-away;away=null}
 redraw()
 if(frozen&&(state==='playing'||state==='resume')){
  if(!music)return run()
  state='resume';ui()
  ac.resume().then(()=>{if(state==='resume'&&!document.hidden&&ac.state==='running')run()}).catch(()=>{})
 }
}
document.onvisibilitychange=()=>document.hidden?sleep():wake()
window.onpagehide=sleep;window.onpageshow=wake
let filming=false
function frame(){
 if(filming)return
 let w=sky.width,h=sky.height
 if(state==='playing'){
  let t=position()
  if(!frozen&&music&&ac.state!=='running'&&clock()-started>.8){
   sleep();music=null;run()
  }
  draw(ctx,t,w,h)
  if(!announced&&t>=end+1.25){
   $('read').textContent=words;announced=true
  }
  if(t>=duration()){
   state='done';music=null;source=null;ui();$('again').focus({preventScroll:true})
  }
 }else if(state==='resume'){
  draw(ctx,offset,w,h)
 }else{
  if(hold||motion.matches||state!=='ready'&&!(state==='make'&&!shells.length))early=null
  if(early!=null&&clock()-early<4){
   draw(ctx,clock()-early,w,h,[{x:34,y:51,p:0,t:.5}],false)
   redraw()
  }else draw(ctx,clock()-first,w,h,state==='make'?shells:[],false)
  if(state==='make'&&!shells.length){
   let s=min(w,h)*.103
   let x=w/2,y=h*.37-s*1.34-10
   let a=motion.matches?1:.85+.15*sin(clock()*2)
   for(let i=0;i<26;i++){
    let u=cos(i*2.4)*s,v=sin(i*2.4)*s,l=.65+.32*sin(i*7)**2
    stroke(ctx,x+u*.25,y+v*.25,x+u*l*a,y+v*l*a,'#ffd48e',s*.027)
    disc(ctx,x+u*l,y+v*l,s*.025,'#fff0ca')
   }
  }
  if(hold&&!hold.drag&&!motion.matches){
   let d=w/innerWidth
   ctx.beginPath();ctx.arc(hold.x*d,hold.y*d,d*(8+clamp(clock()-hold.t)*26),0,tau)
   ctx.strokeStyle='#fff3cc99';ctx.stroke()
  }
 }
 const last=shells.at(-1)
 if(state==='playing'&&!frozen||state==='make'&&(last&&clock()-first<last.t+6||hold&&!hold.drag&&!motion.matches&&clock()-hold.t<1))redraw()
 else if(state==='make'&&source)hush()
}
window.onresize=resize
motion.addEventListener?.('change',redraw)
resize();build();ui();if(viewer)prepare();else warm()
document.fonts?.load('500 48px Jost').then(()=>{txt=null;redraw()},()=>{})
