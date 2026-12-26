/* eighty-four. No libraries, no network, no accounts. One key in this browser remembers which poses you have done. */
(function(){
'use strict';
var B=window.BOOK,P=B.poses,byN={},byId={};
P.forEach(function(p){byN[p.n]=p;byId[p.id]=p;});
var still=matchMedia('(prefers-reduced-motion: reduce)');
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function h(tag,at){
  var e=tag==='svg'||h.svg[tag]?document.createElementNS('http://www.w3.org/2000/svg',tag):document.createElement(tag),i,k,c;
  for(k in at||{}){
    if(k==='on'){for(i in at.on)e.addEventListener(i,at.on[i]);}
    else if(k==='style'){for(i in at.style)e.style.setProperty(i,at.style[i]);}
    else if(at[k]===true)e.setAttribute(k,'');
    else if(at[k]!==false&&at[k]!=null)e.setAttribute(k,at[k]);
  }
  for(i=2;i<arguments.length;i++){c=arguments[i];if(c==null||c===false)continue;(Array.isArray(c)?c:[c]).forEach(function(x){if(x==null||x===false)return;e.append(x);});}
  return e;
}
h.svg={path:1,circle:1,text:1,g:1,image:1};
function small(p){return h('span',{'class':'f',style:{'--x':(p.n-1)%12,'--y':Math.floor((p.n-1)/12)}});}
function large(p){var i=(p.n-1)%12;return h('span',{'class':'F',role:'img','aria-label':'A frog in '+p.en.toLowerCase()+' pose',style:{'--x':i%4,'--y':Math.floor(i/4),'background-image':'url(./media/c'+(Math.floor((p.n-1)/12)+1)+'.webp)'}});}
function chapterOf(p){return B.chapters[Math.floor((p.n-1)/12)];}
function link(p,cls){return h('a',{href:'#pose/'+p.id,'class':cls||null},p.en.toLowerCase());}
function clear(e){while(e.firstChild)e.removeChild(e.firstChild);return e;}
function mmss(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
function about(s){var m=s/60;return m<1.25?'about a minute':'about '+(m<10?Math.round(m*2)/2:Math.round(m)).toString().replace('.5','½')+' minutes';}

/* ---------- what this browser remembers ---------- */
var KEY='eighty-four-v1',mem={did:[],bell:true,voice:false,lvl:1};
try{var got=JSON.parse(localStorage.getItem(KEY)||'{}');for(var g in mem)if(g in got)mem[g]=got[g];mem.did=(mem.did||[]).filter(function(n){return byN[n];});}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(mem));}catch(e){}}
function did(n,on){var i=mem.did.indexOf(n);if(on===false){if(i>=0)mem.did.splice(i,1);}else if(i<0)mem.did.push(n);save();marks();}
function has(n){return mem.did.indexOf(n)>=0;}
function marks(){$$('.p').forEach(function(a){a.classList.toggle('did',has(+a.dataset.n));});if(wheel)wheel.wake();}

/* ---------- a day has one pose ---------- */
var now=new Date(),day=Math.floor((now-now.getTimezoneOffset()*6e4)/864e5);
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
var gentle=P.filter(function(p){return p.lv<3;}),today=gentle[(day*37+11)%gentle.length];

/* ---------- breath: in for four, out for six ---------- */
var IN=4,OUT=6,CYC=IN+OUT;
function lung(t){t=((t%CYC)+CYC)%CYC;return t<IN?(1-Math.cos(Math.PI*t/IN))/2:(1+Math.cos(Math.PI*(t-IN)/OUT))/2;}

/* ---------- sound, only ever after a tap ---------- */
var ac=null;
function audio(){var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;if(!ac)ac=new A();if(ac.state==='suspended')ac.resume();return ac;}
function bell(vol,f,any){
  if(!mem.bell&&!any)return;var a=audio();if(!a)return;var t=a.currentTime+.02,out=a.createGain();out.gain.value=vol||.22;out.connect(a.destination);
  [[1,1,5.5],[2.01,.5,4],[2.98,.28,2.6],[4.17,.16,1.6],[5.43,.09,1]].forEach(function(q){
    var o=a.createOscillator(),g=a.createGain();o.frequency.value=(f||261.6)*q[0];o.detune.value=q[0]*3;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(q[1]*.5,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+q[2]);
    o.connect(g);g.connect(out);o.start(t);o.stop(t+q[2]+.1);});
}
var voices=[];
function loadVoices(){try{voices=speechSynthesis.getVoices()||[];}catch(e){}}
if('speechSynthesis' in window){loadVoices();speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',loadVoices);}
function voiceFor(l){return voices.filter(function(v){return v.lang.toLowerCase().replace('_','-').indexOf(l)===0;})[0];}
function speak(text,lang,rate){
  if(!('speechSynthesis' in window))return;var u=new SpeechSynthesisUtterance(text),v=voiceFor(lang||'en');
  u.lang=lang==='hi'?'hi-IN':'en-US';if(v)u.voice=v;u.rate=rate||.88;u.pitch=.95;speechSynthesis.cancel();speechSynthesis.speak(u);
}

/* ---------- the wheel ---------- */
var wheel=null;
function makeWheel(cv){
  var c=cv.getContext('2d'),sunB=$('#sun'),light=$('#light'),W=0,H=0,D=1,cx=0,cy=0,R=0,K=1.3,CELL=240,ray=null;
  var col=[],blu=[],ready=false,zoom=0,zv=0,want=0,focus=0,foc=[0,0,0,0,0,0,0,0],rot=-.12,spin=0,beam=-Math.PI/2,hover=0,open=0,t0=0,last=0,raf=0,seen=true,drag=null,lit=0,litAt=0,need=true,lab=-1,spot='';
  var img=new Image();img.decoding='async';img.onload=prep;img.src='./media/small.webp';
  function sheet(w,h2){var k=document.createElement('canvas');k.width=w;k.height=h2;return k;}
  function halves(first){var a=[first],w=first.width,h2=first.height,i,k,x;for(i=0;i<2;i++){w>>=1;h2>>=1;k=sheet(w,h2);x=k.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(a[i],0,0,w,h2);a.push(k);}return a;}
  function prep(){
    var w=CELL*12,h2=CELL*7,a=sheet(w,h2),x=a.getContext('2d',{willReadFrequently:true}),b=sheet(w,h2),d,px,i,l,v,al;
    x.drawImage(img,0,0,w,h2);d=x.getImageData(0,0,w,h2);px=d.data;
    /* the blueprint: ink turns to chalk, skin and belly to thin washes */
    for(i=0;i<px.length;i+=4){al=px[i+3];if(!al)continue;l=(px[i]*.3+px[i+1]*.59+px[i+2]*.11)/255;v=1-l;px[i]=206;px[i+1]=227;px[i+2]=249;px[i+3]=al*(.17+.83*Math.min(1,Math.pow(v*1.12,2.1)));}
    b.getContext('2d').putImageData(d,0,0);
    col=halves(a);blu=halves(b);ready=true;t0=performance.now();cv.dataset.ready='1';wake();
  }
  function size(){
    var r=cv.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(W*D);cv.height=Math.round(H*D);
    if(innerWidth>860){K=1.3;R=Math.min(H*.405,W*.3);cx=Math.min(W-R*1.22,W*.665);cy=H*.5;}else{K=1.275;R=W*.408;cx=W/2;cy=H/2;}
    need=true;wake();
  }
  function ringR(n){return R*Math.pow(K,zoom-(n-1));}
  function sunR(){return Math.min(ringR(7)*.68,R*.4);}
  /* the sunbeam is painted once, pointing right, and turned after that */
  function beamArt(){
    var n=600,k=sheet(n,n),x=k.getContext('2d'),g;if(!x.createConicGradient)return null;g=x.createConicGradient(-Math.PI,n/2,n/2);
    [[-.1,0],[-.062,.1],[-.034,.5],[0,1],[.034,.5],[.062,.1],[.1,0]].forEach(function(v){g.addColorStop(.5+v[0],'rgba(255,196,86,'+v[1]+')');});x.fillStyle=g;x.fillRect(0,0,n,n);
    x.globalCompositeOperation='destination-in';g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);[[0,.95],[.2,.8],[.55,.42],[.86,.24],[1,0]].forEach(function(v){g.addColorStop(v[0],'rgba(0,0,0,'+v[1]+')');});x.fillStyle=g;x.fillRect(0,0,n,n);return k;
  }
  function at(n){var q=Math.floor((n-1)/12)+1,i=(n-1)%12,th=rot+(i+(q%2?0:.5))*Math.PI/6-Math.PI/2,r=ringR(q)*open;return{q:q,th:th,r:r,x:cx+Math.cos(th)*r,y:cy+Math.sin(th)*r};}
  function put(set,n,x,y,th,s,a){
    if(a<.01)return;var px=s*D,l=px>CELL*.62?0:px>CELL*.3?1:2,k=CELL>>l,i=(n-1)%12,j=Math.floor((n-1)/12),co=Math.cos(th),si=Math.sin(th);
    c.globalAlpha=a;c.setTransform(co*D,si*D,-si*D,co*D,x*D,y*D);c.drawImage(set[l],i*k,j*k,k,k,-s/2,-s/2,s,s);
  }
  function near(a,b){var d=(a-b)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return Math.abs(d);}
  function draw(time){
    var b=still.matches?.6:lung(time),q,n,p,s,a,w,i,co,si,g,sr=sunR()*(.93+.1*b)*Math.min(1,open*1.2);
    c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);c.imageSmoothingQuality='high';
    /* construction lines */
    c.lineWidth=1;c.strokeStyle='#bcd8f5';
    for(q=1;q<=7;q++){s=ringR(q)*open;if(s>R*1.5)continue;c.globalAlpha=.17*Math.max(0,1-Math.max(0,s/R-1)*2.4);c.beginPath();c.arc(cx,cy,s,0,7);c.stroke();}
    c.globalAlpha=.1;c.beginPath();for(i=0;i<12;i++){a=rot+i*Math.PI/6;c.moveTo(cx+Math.cos(a)*sr*1.5,cy+Math.sin(a)*sr*1.5);c.lineTo(cx+Math.cos(a)*R*1.2*open,cy+Math.sin(a)*R*1.2*open);}c.stroke();
    /* the light */
    if(!ray)ray=beamArt()||1;
    if(ray!==1){s=R*1.3*open;co=Math.cos(beam)*D;si=Math.sin(beam)*D;c.globalCompositeOperation='lighter';c.globalAlpha=Math.max(0,open*2-1)*(.62+.2*b)*(1-.7*(focus?foc[focus]:0));c.setTransform(co,si,-si,co,cx*D,cy*D);c.drawImage(ray,-s,-s,s*2,s*2);c.globalCompositeOperation='source-over';}
    /* frogs, small ones first */
    if(ready)for(q=7;q>=1;q--){
      s=ringR(q)*open*.37;w=ringR(q)/R;if(w>1.42)continue;var fade=w>1.04?Math.max(0,1-(w-1.04)/.3):1;if(s<3)continue;
      for(i=1;i<=12;i++){
        n=(q-1)*12+i;p=at(n);
        a=Math.max(0,Math.min(1,(.36-near(p.th,beam))/.15));a=a*a*(3-2*a)*(1-(focus?foc[focus]:0));
        w=Math.max(a,foc[q],has(n)||n===today.n?1:0,hover===n?1:0,1-Math.min(1,Math.max(0,(time-1.5)/1.4)));if(still.matches)w=Math.max(a,foc[q],has(n)||n===today.n||hover===n?1:0);
        a=s*(hover===n?1.14:1);
        put(blu,n,p.x,p.y,p.th+Math.PI/2,a,fade*(1-w)*(focus?1-.35*foc[focus]:1));put(col,n,p.x,p.y,p.th+Math.PI/2,a,fade*w);
      }
    }
    /* the sun */
    c.setTransform(D,0,0,D,0,0);c.globalAlpha=1;c.strokeStyle='#f8c04c';c.lineCap='round';c.lineWidth=Math.max(1.2,sr*.052);c.beginPath();
    for(i=0;i<24;i++){a=beam*.5+i*Math.PI/12;s=sr*(1.1+.03*Math.sin(i*2.7));w=sr*(i%2?1.24:1.36+.07*b);c.moveTo(cx+Math.cos(a)*s,cy+Math.sin(a)*s);c.lineTo(cx+Math.cos(a)*w,cy+Math.sin(a)*w);}c.stroke();
    g=c.createRadialGradient(cx-sr*.15,cy-sr*.2,0,cx,cy,sr);g.addColorStop(0,'#ffe391');g.addColorStop(.6,'#f9c14b');g.addColorStop(1,'#f0a233');c.fillStyle=g;c.beginPath();c.arc(cx,cy,sr,0,7);c.fill();
    w=Math.round(sunR()*Math.min(1,open*1.2));if(w!==lab){lab=w;sunB.style.width=sunB.style.height=w*2+'px';sunB.style.margin=-w+'px 0 0 '+-w+'px';sunB.style.fontSize=(w*.7).toFixed(1)+'px';}
    s=cx+' '+(cy+cv.offsetTop);if(s!==spot){spot=s;sunB.style.transform='translate('+cx+'px,'+(cy+cv.offsetTop)+'px)';}
  }
  function tell(){
    var n=hover,i,bn=0,bd=9,p,q=focus||1,own;
    if(!n){for(i=(q-1)*12+1;i<=q*12;i++){p=near(at(i).th,beam);if(p<bd){bd=p;bn=i;}}n=bn;}
    if(!n||n===lit)return;lit=n;p=byN[n];$$('.more a').forEach(function(x){x.classList.toggle('lit',+x.dataset.n===n);});own=n===today.n;clear(light).append(own?'Today’s pose is ':hover?'That’s ':'In the light now, ',link(p),h('br'),h('span',{},p.sa+', “'+p.mean+'”'));
  }
  function frame(ms){
    raf=0;if(!seen||!window.PrayQuiet.active)return;
    var slow=!drag&&Math.abs(zoom-want)<.002&&Math.abs(spin)<.05&&!hover;if(slow&&ms-last<30&&!need){wake();return;}
    var dt=Math.max(0,Math.min(.06,(ms-last)/1000||.016)),time=Math.max(0,(ms-(t0||ms))/1000),i,k;last=ms;need=false;
    if(still.matches){open=1;zoom=want;for(i=1;i<8;i++)foc[i]=focus===i?1:0;beam=at(today.n).th;draw(0);tell();return;}
    if(ready)open=1-Math.pow(1-Math.min(1,time/1.7),4);
    k=70;zv+=((want-zoom)*k-zv*2*Math.sqrt(k))*dt;zoom+=zv*dt;
    for(i=1;i<8;i++)foc[i]+=((focus===i?1:0)-foc[i])*Math.min(1,dt*5);
    if(!drag){rot+=(-.018+spin)*dt+(open<1?(1-open)*dt*1.4:0);spin*=Math.exp(-dt*1.7);}
    beam+=2*Math.PI/(12*CYC)*dt;draw(time);if(ms-litAt>250){litAt=ms;tell();}wake();
  }
  function wake(){if(!raf&&W)raf=requestAnimationFrame(frame);}
  function hit(e){
    var r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,b=0,bd=1,n,p,d;
    if(Math.hypot(x-cx,y-cy)<sunR()*1.15)return -1;
    for(n=1;n<=84;n++){p=at(n);if(p.r>R*1.2)continue;d=Math.hypot(x-p.x,y-p.y)/(p.r*.19);if(d<bd){bd=d;b=n;}}return b;
  }
  function ang(e){var r=cv.getBoundingClientRect();return Math.atan2(e.clientY-r.top-cy,e.clientX-r.left-cx);}
  cv.addEventListener('pointerdown',function(e){if(e.button)return;drag={a:ang(e),r:rot,x:e.clientX,y:e.clientY,go:false,la:0,lt:e.timeStamp};spin=0;wake();});
  window.addEventListener('pointermove',function(e){
    if(drag){var a=ang(e),d=a-drag.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;
      if(!drag.go&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7){drag.go=true;cv.classList.add('drag');}
      if(drag.go){rot+=d;drag.a=a;var dt=Math.max(8,e.timeStamp-drag.lt)/1000;spin=spin*.6+(d/dt)*.4;drag.lt=e.timeStamp;need=true;wake();}
    }else if(e.pointerType==='mouse'&&e.target===cv){var n=hit(e);cv.classList.toggle('hot',n!==0);n=Math.max(0,n);if(n!==hover){hover=n;lit=0;tell();wake();}}
    else if(hover){hover=0;wake();}
  });
  function up(e){if(!drag)return;var d=drag;drag=null;cv.classList.remove('drag');if(d.go){spin=Math.max(-5,Math.min(5,spin));if(e.type==='pointercancel')spin=0;wake();return;}
    if(e.type!=='pointerup')return;var n=hit(e);if(n===-1)sunB.click();else if(n)location.hash='pose/'+byN[n].id;}
  window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  if('IntersectionObserver' in window)new IntersectionObserver(function(x){seen=x[0].isIntersecting;if(seen)wake();}).observe(cv);
  document.addEventListener('pray:visibility',function(){last=performance.now();wake();});
  if('ResizeObserver' in window)new ResizeObserver(size).observe(cv);window.addEventListener('resize',size);size();
  return{wake:function(){need=true;wake();},chapter:function(q){focus=q;want=q?q-1:0;lit=0;need=true;wake();},point:function(n){hover=n;lit=0;need=true;tell();wake();}};
}

/* ---------- chapters beside the wheel ---------- */
function chapters(){
  var box=$('#chapters'),panel=$('#panel'),intro=$('#intro'),bs=$$('button',box),cur=0,more=h('div',{'class':'more',id:'more'}),wide=matchMedia('(min-width: 861px)');
  function place(){intro.hidden=!!cur&&wide.matches;more.remove();if(!cur)return;if(wide.matches)panel.append(more);else box.append(more);}
  bs.forEach(function(b,i){b.addEventListener('click',function(){
    cur=cur===i+1?0:i+1;bs.forEach(function(x,j){x.setAttribute('aria-expanded',String(j+1===cur));});
    if(cur){var ch=B.chapters[i],l=h('p');P.slice(ch.from-1,ch.from+11).forEach(function(p,j){if(j)l.append(', ');var a=link(p);a.dataset.n=p.n;a.addEventListener('mouseenter',function(){wheel.point(p.n);});a.addEventListener('mouseleave',function(){wheel.point(0);});l.append(a);});l.append('.');
      clear(more).append(h('p',{},ch.line),l);}
    place();wheel.chapter(cur);
  });});
  wide.addEventListener('change',place);
}

/* ---------- sets ---------- */
var tray=[],trayName='';
function len(s){return s.reduce(function(a,x){return a+x.t*(x.p.sd?2:1);},0);}
var ORDER=[0,2,3,1,4,5,6,7];
function build(mins,need,lvl,seed){
  var T=mins*60,r=rng(seed),slow=need==='slow'||need==='sleep',each=slow?(mins<10?60:90):need==='strong'?30:mins<10?30:45;
  function item(n,t){return{p:byN[n],t:t};}
  var end=Math.max(45,Math.round(T*(slow?.2:.13)/15)*15),out=need==='wake'&&mins<=10?[]:[item(84,end)],first=slow?[item(73,mins<10?45:75)]:[item(25,30),item(26,30)];
  var skip={84:1,25:1,26:1,73:1,36:1,28:1},pool=P.filter(function(p){return!skip[p.n]&&p.k.indexOf(need)>=0&&p.lv<=lvl&&(p.k.indexOf('flip')<0||p.n===81||lvl===3);});
  if(lvl===3)pool.sort(function(a,b){return b.lv-a.lv+(r()-.5)*2.2;});else pool=pool.map(function(p){return[r(),p];}).sort(function(a,b){return a[0]-b[0];}).map(function(x){return x[1];});
  var left=T-len(out)-len(first),pick=[],i,p,cost;
  for(i=0;i<pool.length;i++){p=pool[i];cost=each*(p.sd?2:1);if(p.lv===3)cost=30*(p.sd?2:1);if(cost<=left+8){pick.push({p:p,t:p.lv===3?30:each});left-=cost;}}
  /* time over: friendly fillers that go with nearly anything, then longer holds */
  [29,3,42,61,79,75,83,81,1,2,13,6,34,30,45,60,76,77,78,82,62,7].forEach(function(n){var q=byN[n],co=each*(q.sd?2:1);if(left>=co&&!pick.some(function(x){return x.p===q;})&&!(slow&&(n===1||n===2||n===29))){pick.push({p:q,t:each});left-=co;}});
  for(i=0;left>=20&&i<900;i++){var x=pick[i%pick.length];if(!x)break;cost=10*(x.p.sd?2:1);if(cost<=left&&x.p.lv<3&&x.t<(slow?240:need==='strong'?90:120)){x.t+=10;left-=cost;}}
  pick.sort(function(a,b){return ORDER[Math.floor((a.p.n-1)/12)+1]-ORDER[Math.floor((b.p.n-1)/12)+1]||a.p.lv-b.p.lv||a.p.n-b.p.n;});
  return first.concat(pick,out);
}
var shuffle=0;
function rebuild(){var m=+$('#mins').value,n=$('#need').value,l=+$('#lvl').value;mem.lvl=l;save();trayName='';tray=build(m,n,l,day*101+m*7+n.length*13+n.charCodeAt(0)+l*1009+shuffle*7919);showTray();}
function code(s){return s.map(function(x){return x.p.n+'.'+x.t;}).join('-');}
function decode(s){var o=[];(s||'').split('-').slice(0,60).forEach(function(q){var m=/^(\d{1,2})\.(\d{1,4})$/.exec(q);if(m&&byN[+m[1]])o.push({p:byN[+m[1]],t:Math.max(5,Math.min(1800,+m[2]))});});return o;}
function stripItem(x,i,edit){
  var li=h('li',{},h('a',{href:'#pose/'+x.p.id},small(x.p),h('b',{},x.p.en.toLowerCase())));
  if(edit){
    li.append(h('span',{'class':'t'},h('button',{type:'button','aria-label':'Shorter '+x.p.en,on:{click:function(){x.t=Math.max(10,x.t-10);showTray(true);}}},'−'),h('span',{},mmss(x.t)+(x.p.sd?' ×2':'')),h('button',{type:'button','aria-label':'Longer '+x.p.en,on:{click:function(){x.t=Math.min(1800,x.t+10);showTray(true);}}},'+')));
    li.append(h('button',{type:'button','class':'x','aria-label':'Take out '+x.p.en,on:{click:function(){tray.splice(i,1);showTray(true);}}},'×'));
  }
  return li;
}
function showTray(keep){
  var t=$('#tray'),old=$('.strip',t),sl=keep&&old?old.scrollLeft:0;clear(t);
  if(!tray.length){t.append(h('p',{},'Nothing in it yet. Pick a time above, or open any pose and add it.'));return;}
  var ol=h('ol',{'class':'strip'});tray.forEach(function(x,i){ol.append(stripItem(x,i,true));});
  t.append(ol,h('div',{'class':'go'},h('button',{'class':'big',type:'button',on:{click:function(){play(tray,trayName);}}},'start'),
    h('p',{'class':'sum'},tray.length+(tray.length===1?' pose, ':' poses, ')+about(len(tray))+(tray.some(function(x){return x.p.sd;})?'. ×2 means both sides.':'.')),
    h('button',{'class':'plain',type:'button',on:{click:function(){shuffle++;rebuild();}}},'a different one'),
    h('button',{'class':'plain',type:'button',on:{click:share}},'copy the link'),
    h('button',{'class':'plain',type:'button',on:{click:function(){tray=[];trayName='';showTray();}}},'empty it')));
  ol.scrollLeft=sl;
}
function share(){
  var u=location.origin+location.pathname+'#set/'+code(tray);
  function ok(){toast('Copied. Whoever opens it gets this set.');}
  function no(){history.replaceState(null,'','#set/'+code(tray));toast('The link is in the address bar now.');}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,no);else no();
}
function add(p){tray.push({p:p,t:Math.min(p.t,120)});trayName='';showTray();toast(p.en+' is in your set. '+tray.length+(tray.length===1?' pose':' poses')+' so far.');}
function sets(){
  var H=now.getHours();$('#need').value=H>=4&&H<11?'wake':H<17&&H>=11?'desk':H>=17&&H<21?'back':'sleep';$('#lvl').value=String(mem.lvl||1);
  ['mins','need','lvl'].forEach(function(i){$('#'+i).addEventListener('change',function(){shuffle=0;rebuild();});});
  $$('#ready button').forEach(function(b){b.addEventListener('click',function(){var s=B.sets.filter(function(x){return x.id===b.dataset.s;})[0];if(s.breath){play(expand(s),s.name,true);return;}tray=expand(s);trayName=s.name;showTray();$('#tray').scrollIntoView({behavior:still.matches?'auto':'smooth',block:'center'});});});
  rebuild();
}
function expand(s){var o=[],i;for(i=0;i<(s.loops||1);i++)s.items.forEach(function(x){o.push({p:byN[x[0]],t:s.breath?CYC:x[1],fl:s.breath&&i%2&&x[0]===30});});return o;}
var MORNING=B.sets[0];

/* ---------- find ---------- */
var TAGS=[['wake','for the morning'],['desk','after sitting'],['back','back'],['hips','hips'],['legs','legs'],['strong','strong'],['balance','balance'],['open','backbends'],['twist','twists'],['slow','slow ones'],['sleep','before bed'],['flip','upside down'],['zoo','animals'],['easy','easy to start'],['tale','a good story']];
var ZOO=[14,19,22,23,24,25,26,29,31,32,35,37,38,39,41,44,46,48,54,55,57,64,65,71,74,76],TALES=[33,30,57,24,21,64,65,20,5,44,50,15,13,14,76,48,42,72];
var TITLE={33:'The jump to Lanka',30:'The baby who went for the sun',57:'The man inside the fish',24:'Two small birds against the sea',21:'Eight bends and one great debate',64:'Holding up the mountain',65:'The first poem',20:'The hymn to the frogs',5:'What came out of Shiva’s hair',44:'The fish that towed a boat',50:'The flower on the sea',15:'The dance that keeps it all going',13:'The holy man and the cat',14:'The bird called devourer',76:'Ganga’s ride',48:'On the gate at Chidambaram',42:'A bridge built by monkeys',72:'The tree with its roots in heaven'};
function plainText(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\u0900-\u097f ]/g,' ');}
function find(){
  var q=$('#q'),on=null,box=$('#tags'),all=$('#all');
  var idx=P.map(function(p){return{p:p,s:' '+plainText([p.en,p.sa,p.say.replace(/-/g,''),p.mean,p.feel,p.k.join(' '),p.ln.map(function(l){return B.lines.filter(function(x){return x.id===l;})[0].name;}).join(' '),TITLE[p.n]||'',p.story].join(' '))+' '+p.de};});
  function test(p,t){return!t||(t==='zoo'?ZOO.indexOf(p.n)>=0:t==='easy'?p.lv===1:t==='tale'?TALES.indexOf(p.n)>=0:p.k.indexOf(t)>=0);}
  function run(){
    var w=plainText(q.value).split(' ').filter(Boolean),n=0,deva=/[\u0900-\u097f]/.test(q.value)?q.value.trim():'';
    idx.forEach(function(x){var ok=test(x.p,on)&&(deva?x.p.de.indexOf(deva)>=0:w.every(function(v){return x.s.indexOf(' '+v)>=0||(v.length>3&&x.s.indexOf(v)>=0);}));$('[data-n="'+x.p.n+'"]',all).classList.toggle('out',!ok);if(ok)n++;});
    var f=!!(w.length||on||deva);all.classList.toggle('filtered',f);$('#count').textContent=!f?'':n?n+(n===1?' pose':' poses')+'.':'No frog does that one. Try a body part, an animal, or the Sanskrit without the marks.';
  }
  TAGS.forEach(function(t){box.append(h('button',{type:'button','aria-pressed':'false',on:{click:function(e){var b=e.currentTarget,was=b.getAttribute('aria-pressed')==='true';$$('button',box).forEach(function(x){x.setAttribute('aria-pressed','false');});on=was?null:t[0];b.setAttribute('aria-pressed',String(!was));run();}}},t[1]));});
  q.addEventListener('input',run);
}

/* ---------- watch him move ---------- */
var RE=window.REEL,lean=!!(navigator.connection&&navigator.connection.saveData);
function at(f,t){var k=0;f.marks.forEach(function(m,i){if(t>=(i?(m[1]+m[2])/2:0))k=i;});return k;}
function watch(){
  var box=$('#watch');if(!RE||!RE.films.length)return;
  var cv=h('canvas',{'aria-hidden':'true'}),reel=RE.make(cv);if(!reel)return;
  var orb=h('i',{'class':'orb'}),wait=h('span',{'class':'frame0'}),name=h('a',{'class':'nm',href:'#pose/mountain',on:{click:function(){mine=true;halt();}}}),btn=h('button',{type:'button','class':'big',on:{click:function(){tap();}}},'play'),
    ding=h('button',{type:'button','class':'ding','aria-pressed':'false','aria-label':'Ring a bell at each pose',title:'A bell at each pose. The taller he is, the higher it rings.',on:{click:function(){bells=!bells;ding.setAttribute('aria-pressed',String(bells));if(bells){audio();toll(shown);}}}},
      h('svg',{viewBox:'0 0 40 40','aria-hidden':'true'},h('path',{d:'M8,29C12,26 12,22 12.6,16.6C13.2,11 15.6,8 20,8C24.4,8 26.8,11 27.4,16.6C28,22 28,26 32,29C24.4,30.4 15.6,30.4 8,29Z'}),h('path',{d:'M16.8,32.6C18.4,35 21.6,35 23.2,32.6M20,8V4.8'}),h('path',{'class':'no',d:'M6,35L34,6'}))),
    bells=false,rung=-1,sky=h('button',{type:'button','class':'sky','aria-label':'Play or pause',tabindex:'-1',on:{click:function(){tap();}}},orb,wait,cv),film=null,shaped=null,on=false,mine=false,seen=false,shown=-1,hop=0;
  $('#cine').append(sky,h('div',{'class':'earth'},name,ding,btn));
  RE.films.forEach(function(f){$('#reels').append(h('li',{},h('button',{type:'button','aria-pressed':'false','data-f':f.id,on:{click:function(){pick(f);start(true);}}},f.name)));});
  function label(){btn.textContent=on?'pause':'play';box.classList.toggle('on',on);}
  function toll(k){var m=film&&film.marks[k];if(bells&&m&&m[4])bell(.17,m[4],true);}
  function show(k){
    if(k===shown)return;shown=k;var p=byN[film.marks[k][0]];name.textContent=p.en.toLowerCase();name.href='#pose/'+p.id;
    $$('#cue li').forEach(function(li,i){li.classList.toggle('now',i===k);if(i===k){var ul=li.parentNode;if(ul.scrollWidth>ul.clientWidth+4)ul.scrollTo({left:li.offsetLeft-ul.clientWidth/2+li.offsetWidth/2,behavior:still.matches?'auto':'smooth'});}});
  }
  function shape(f){shaped=f;box.classList.toggle('moon',!f.sun);[['--w',f.w],['--h',f.h],['--g',f.g],['--r',f.arc[0]]].forEach(function(v){sky.style.setProperty(v[0],v[1]);});}
  function ready(f){if(shaped!==f)shape(f);box.classList.add('live');}
  function pick(f){
    clearTimeout(hop);film=f;shown=-1;rung=-1;on=false;if(!shaped)shape(f);
    $$('#reels button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.f===f.id));});
    var cue=clear($('#cue'));f.marks.forEach(function(m,i){var p=byN[m[0]];cue.append(h('li',{},h('button',{type:'button','aria-label':p.en,title:p.en,on:{click:function(){jump(i);}}},small(p))));});
    show(0);label();
  }
  function start(byHand){
    if(byHand)mine=true;clearTimeout(hop);on=true;label();var f=film;
    reel.load(f).then(function(){if(film!==f)return;ready(f);if(on)reel.play(1);},function(){if(film===f){on=false;label();}});
  }
  function halt(){on=false;clearTimeout(hop);reel.pause();label();}
  function tap(){mine=true;if(on)halt();else{if(reel.film===film&&reel.video.ended)reel.seek(0);start(true);}}
  function jump(i){mine=true;clearTimeout(hop);var f=film,m=f.marks[i];on=false;label();show(i);reel.load(f).then(function(){if(film!==f)return;ready(f);reel.go(i?Math.max(0,f.marks[i-1][2]):0,m[2]+.12,.8);},function(){});}
  reel.on=function(t){if(!film||shaped!==film)return;var a=-1;film.marks.forEach(function(m,i){if(t>=m[2]-.22)a=i;});if(a!==rung){if(a>rung)toll(a);rung=a;}var d=reel.video.duration||1,q=film.arc;sky.style.setProperty('--r',(q[0]+(q[1]-q[0])*t/d).toFixed(4));show(at(film,t));};
  /* one chapter runs into the next, all the way to the end of the book */
  reel.end=function(){if(!on)return;var i=RE.films.indexOf(film)+1;if(i>=RE.films.length){halt();return;}hop=setTimeout(function(){pick(RE.films[i]);start();},1500);};
  wait.style.backgroundImage='url(./media/film/'+RE.films[0].id+'.webp)';box.hidden=false;$('#towatch').hidden=false;pick(RE.films[0]);
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){
    var vis=e[e.length-1].isIntersecting;
    if(vis&&!seen&&!mine&&!still.matches&&!lean){seen=true;start();}
    else if(!vis&&on){reel.hold();box.dataset.away='1';}
    else if(vis&&on&&box.dataset.away){delete box.dataset.away;reel.resume();}
  },{threshold:.45}).observe($('#cine'));
}

/* ---------- one pose ---------- */
var dlg=$('#pose'),peek=null;
function getThere(hold,fm,b){
  if(peek){b.disabled=true;peek.go(fm.from,fm.to+.12,.8,function(){b.disabled=false;});return;}
  var cv=h('canvas',{role:'img','aria-label':'The same frog moving into the pose'}),r=RE.make(cv);if(!r){b.remove();return;}
  peek=r;b.disabled=true;b.textContent='one second';
  r.load(fm.film).then(function(){if(peek!==r)return;hold.append(cv);r.seek(fm.from);r.video.addEventListener('seeked',function s(){r.video.removeEventListener('seeked',s);if(peek!==r)return;hold.classList.add('film');b.textContent='again';r.go(null,fm.to+.12,.8,function(){b.disabled=false;});});},function(){if(peek===r)peek=null;b.textContent='couldn’t load it';});
}
function showPose(p){
  var i=p.n,prev=byN[(i+82)%84+1],next=byN[i%84+1],ch=chapterOf(p),hi=voiceFor('hi');
  var bar=h('div',{'class':'bar'},h('p',{},p.n+' of 84, '+ch.name),h('button',{type:'button',on:{click:function(){dlg.close();}}},'close the page'));
  var doneB=h('button',{type:'button','class':'plain',on:{click:function(){did(p.n,!has(p.n));lab();}}});function lab(){doneB.textContent=has(p.n)?'You’ve done this one. Undo':'I’ve done this one';}lab();
  var txt=h('div',{'class':'txt'},
    h('h2',{id:'p-name',tabindex:'-1'},p.en),
    h('p',{'class':'sa'},h('span',{lang:'sa'},p.de),h('span',{lang:'sa-Latn'},p.sa)),
    h('p',{'class':'said'},'say '+p.say+', it means “'+p.mean+'”',hi?h('button',{type:'button',on:{click:function(){speak(p.de,'hi',.7);}}},'hear it'):null),
    p.lv===3?h('p',{'class':'warn'},'This one’s hard. Learn it with a teacher in the room.'):null,
    h('ol',{'class':'steps'},h('li',{},h('b',{},'start here'),h('span',{},p.a)),h('li',{},h('b',{},'then'),h('span',{},p.b)),h('li',{},h('b',{},'one day'),h('span',{},p.c))),
    h('div',{'class':'go'},h('button',{type:'button','class':'big',on:{click:function(){play([{p:p,t:p.t}],p.en.toLowerCase());}}},'hold it with me'),h('button',{type:'button','class':'plain',on:{click:function(){add(p);}}},'add it to my set'),doneB),
    h('dl',{'class':'bits'},h('dt',{},'You’ll feel it in'),h('dd',{},p.feel),h('dt',{},'Go easy if'),h('dd',{},p.care),h('dt',{},'Stay for'),h('dd',{},p.stay)),
    h('h3',{},TITLE[p.n]?TITLE[p.n].toLowerCase():'the story'),h('p',{'class':'tale'},p.story),h('p',{'class':'first'},'Earliest we’ve found: '+p.src+'.'),
    h('h3',{},p.ln.length>4?'every line':'the lines it’s on'),
    p.ln.length>4?h('p',{},'You’re lying on or under all twelve, so nobody argues about this one.'):h('ul',{'class':'pl'},p.ln.map(function(id){var l=B.lines.filter(function(x){return x.id===id;})[0];return h('li',{},h('a',{href:'#line/'+id},l.name),', '+clock(l.h));})),
    h('nav',{'class':'nx','aria-label':'Next and previous pose'},h('a',{href:'#pose/'+prev.id},small(prev),prev.en.toLowerCase()),h('a',{href:'#pose/'+next.id},next.en.toLowerCase(),small(next))));
  if(peek){peek.close();peek=null;}var hold=h('div',{'class':'hold'},large(p)),fm=RE&&RE.find(p.n);
  clear(dlg).append(h('div',{'class':'pic'},bar,hold,fm?h('button',{type:'button','class':'see',on:{click:function(e){getThere(hold,fm,e.currentTarget);}}},'watch him get there'):null),txt);
  var pic=$('.pic',dlg),sx=null;pic.addEventListener('touchstart',function(e){sx=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;},{passive:true});
  pic.addEventListener('touchend',function(e){if(!sx)return;var t=e.changedTouches[0],dx=t.clientX-sx[0],dy=t.clientY-sx[1];sx=null;if(Math.abs(dx)>56&&Math.abs(dx)>Math.abs(dy)*1.8)location.hash='pose/'+(dx<0?next:prev).id;},{passive:true});
  if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#p-name').focus({preventScroll:true});document.title=p.en+' ('+p.sa+'), eighty-four';
}
dlg.addEventListener('close',function(){if(peek){peek.close();peek=null;}document.title='eighty-four, a yoga book';if(/^#pose\//.test(location.hash))history.pushState(null,'',location.pathname+location.search);});
dlg.addEventListener('keydown',function(e){var m=/^#pose\/(.+)$/.exec(location.hash),p=m&&byId[m[1]];if(!p||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowRight')location.hash='pose/'+byN[p.n%84+1].id;if(e.key==='ArrowLeft')location.hash='pose/'+byN[(p.n+82)%84+1].id;});
function clock(x){function f(v){v%=24;return(v%12||12)+(v<12?'am':'pm');}var a=f(x),b=f(x+2);return a.slice(-2)===b.slice(-2)?a.slice(0,-2)+' to '+b:a+' to '+b;}

/* ---------- do it with me ---------- */
var pd=$('#play'),run=null;
function play(list,name,flow){
  if(!list.length)return;audio();
  var steps=[];list.forEach(function(x){if(!flow&&x.p.sd){steps.push({p:x.p,t:x.t,s:1});steps.push({p:x.p,t:x.t,s:2});}else steps.push({p:x.p,t:x.t,s:x.fl?2:0});});
  var S={i:-1,left:0,at:0,go:true,clk:0,lead:0,lock:null,raf:0,all:steps.reduce(function(a,x){return a+x.t;},0)};run=S;
  var stage,frog=h('div',{style:{display:'contents'}}),disc=h('div',{'class':'disc'}),nm=h('h2',{id:'y-name'}),say=h('p'),br=h('p',{'class':'br'}),nxt=h('p',{'class':'ynext'}),
    ring=h('svg',{viewBox:'0 0 100 100','aria-hidden':'true'},h('circle',{'class':'bgc',cx:50,cy:50,r:48.6}),h('circle',{'class':'fgc',cx:50,cy:50,r:48.6,pathLength:100,'stroke-dasharray':'0 100'})),
    pause=h('button',{type:'button','class':'big',on:{click:function(){S.go=!S.go;if(S.film){if(S.go)mv.resume();else mv.hold();}pause.textContent=S.go?'pause':'carry on';if(!S.go&&'speechSynthesis' in window)speechSynthesis.cancel();}}},'pause');
  function tog(k,a,b){var x=h('button',{type:'button','aria-pressed':String(mem[k]),on:{click:function(){mem[k]=!mem[k];save();x.textContent=mem[k]?a:b;x.setAttribute('aria-pressed',String(mem[k]));if(k==='voice'){if(mem.voice)talk();else if('speechSynthesis' in window)speechSynthesis.cancel();}}}},mem[k]?a:b);return x;}
  var tools=h('div',{},tog('bell','bell on','bell off'));if('speechSynthesis' in window)tools.append(tog('voice','voice on','voice off'));
  pd.classList.remove('end');
  clear(pd).append(h('div',{'class':'ytop'},tools,h('button',{type:'button',on:{click:function(){pd.close();}}},'stop')),
    stage=h('div',{'class':'stage'},disc,ring,frog),h('div',{'class':'ywords'},nm,say,br),
    h('div',{},h('div',{'class':'yctl'},h('button',{type:'button',on:{click:function(){step(-1);}}},'back'),pause,h('button',{type:'button',on:{click:function(){step(1);}}},'skip')),nxt));
  /* the sun salutation has a film: he moves on the change of breath and stands still for the rest of it */
  var F=flow&&RE&&!still.matches&&!lean&&RE.films.filter(function(f){return f.id==='morning';})[0],mv=null;
  if(F){mv=RE.make(h('canvas',{'aria-hidden':'true'}));if(mv)mv.load(F).then(function(){if(run===S)S.film=true;},function(){});}
  function move(i){
    if(!S.film)return;var k=i%F.marks.length,m=F.marks[k],a=k?F.marks[k-1][2]:0;
    if(!mv.el.parentNode){stage.append(mv.el);mv.video.addEventListener('seeked',function s(){mv.video.removeEventListener('seeked',s);stage.classList.add('film');});if(!k)mv.seek(0);}
    if(!k)mv.seek(m[2]);else mv.go(a,m[2],Math.max(.42,Math.min(1,(m[2]-a)/3.4)));
    if(!S.go)mv.hold();
  }
  function cue(p){return[p.a,p.b,p.c][Math.max(0,Math.min(2,(mem.lvl||1)-1))];}
  function talk(){var x=steps[S.i];if(!x)return;speak(flow?x.p.en:(x.s===2?'Other side.':x.p.en+'. '+cue(x.p)+(x.s===1?' One side first.':'')));}
  function step(d){
    var o=steps[S.i];if(d>0&&o&&S.left<o.t*.5&&(o.s!==1))did(o.p.n);
    S.i=Math.max(0,S.i+d);if(S.i>=steps.length){done();return;}
    var x=steps[S.i],y=steps[S.i+1];S.left=x.t;if(!flow)S.lead=0;
    var f=large(x.p);if(x.s===2)f.classList.add('flip');clear(frog).append(f);move(S.i);
    nm.textContent=x.p.en.toLowerCase();say.textContent=x.s===2?(flow?'Same thing, other leg.':'Now the other side.'):cue(x.p);
    nxt.textContent=y?'Next, '+(!flow&&y.p===x.p&&y.s===2?'the other side':y.p.en.toLowerCase())+'.':'Last one.';
    if(y){var im=new Image();im.src='./media/c'+(Math.floor((y.p.n-1)/12)+1)+'.webp';}
    if(!flow||S.i===0)bell(S.i?.16:.24,S.i%2?293.7:261.6);if(mem.voice)talk();
  }
  function tick(ms){
    if(run!==S)return;var dt=Math.min(.25,(ms-S.at)/1000||0);S.at=ms;
    if(S.go){S.clk+=dt;S.left-=dt;if(S.left<=0){step(1);if(run!==S||S.i>=steps.length)return;}}
    var x=steps[S.i],b=lung(S.clk),inn=(S.clk%CYC)<IN;
    disc.style.transform='scale('+(still.matches?.92:.78+.24*b).toFixed(4)+')';br.textContent=S.go?(inn?'breathe in':'breathe out')+(flow?'':', '+mmss(Math.ceil(S.left))):'paused';
    $('.fgc',ring).setAttribute('stroke-dasharray',(100*(1-S.left/x.t)).toFixed(2)+' 100');S.raf=requestAnimationFrame(tick);
  }
  function done(){
    run=null;cancelAnimationFrame(S.raf);if(mv)mv.close();mv=null;S.film=false;bell(.26,196);setTimeout(function(){bell(.18,196);},2400);var seen=[],ol=h('ol',{'class':'strip'});
    steps.forEach(function(x){if(seen.indexOf(x.p)<0){seen.push(x.p);did(x.p.n);}});seen.slice(0,16).forEach(function(p){ol.append(stripItem({p:p}));});
    pd.classList.add('end');clear(pd).append(h('div',{'class':'ytop'},h('span'),h('button',{type:'button',on:{click:function(){pd.close();}}},'close')),
      h('div',{'class':'bye ywords'},h('h2',{id:'y-name'},'that’s it'),h('p',{},seen.length===1?'One more frog on the wheel has its colours now.':'Those frogs keep their colours on the wheel now. You’ve done '+mem.did.length+' of the 84.'),ol,h('p',{},'Sit for a minute before you look at anything else.')));
    if(mem.voice)speak('That’s it. Sit for a minute.');unlock();
  }
  function unlock(){try{S.lock&&S.lock.release();}catch(e){}S.lock=null;}
  function lock(){try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(function(l){if(run===S)S.lock=l;else l.release();},function(){});}catch(e){}}
  S.stop=function(){run=null;cancelAnimationFrame(S.raf);if(mv)mv.close();mv=null;S.film=false;unlock();if('speechSynthesis' in window)speechSynthesis.cancel();};S.pause=function(){pause.click();};S.step=step;S.lockAgain=lock;
  if(!pd.open)pd.showModal();lock();step(1);S.at=performance.now();S.raf=requestAnimationFrame(tick);pause.focus();
}
pd.addEventListener('close',function(){if(run)run.stop();clear(pd);pd.classList.remove('end');});
pd.addEventListener('keydown',function(e){if(!run)return;if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();run.pause();}if(e.key==='ArrowRight')run.step(1);if(e.key==='ArrowLeft')run.step(-1);});
document.addEventListener('pray:visibility',function(){if(window.PrayQuiet.active&&run)run.lockAgain();});

/* ---------- a story ---------- */
var told=0;
function story(n){
  var p=byN[n],box=$('#story');clear(box).append(large(p),h('div',{},h('h2',{id:'h-stories'},TITLE[n]),h('p',{'class':'tale'},p.story),
    h('div',{'class':'go'},h('button',{type:'button','class':'big',on:{click:function(){told=(told+1)%TALES.length;story(TALES[told]);}}},'tell me another'),h('a',{href:'#pose/'+p.id},'how to do '+p.en.toLowerCase()))));
}

/* ---------- the lines ---------- */
/* routes on the chart frog, drawn in the order the old charts run them. Each one is mirrored onto the other side of the body. */
var ROUTE={
LU:'M291,352C300,336 312,326 322,330C342,344 356,376 366,398C374,420 384,452 387,474C385,492 380,506 373,515',
LI:'M374,515C384,498 396,486 402,472C404,440 398,410 390,392C376,360 356,326 340,306C330,292 318,280 306,268C290,250 274,236 266,222',
ST:'M314,229C318,244 322,254 318,266C308,284 296,296 294,318C298,350 300,390 292,430C286,462 296,486 306,506C322,540 334,566 336,590C336,622 328,652 318,684C330,706 366,726 398,739',
SP:'M345,743C328,726 312,716 302,700C300,676 304,650 310,626C314,606 318,596 314,582C302,558 292,534 290,508C304,486 322,460 326,424C328,402 326,386 320,366',
HT:'M327,352C340,362 362,388 384,410C397,440 404,462 408,480C416,498 424,512 431,526',
SI:'M1176,528C1168,508 1162,494 1158,478C1156,446 1148,416 1136,394C1122,360 1108,334 1092,320L1056,352L1034,322L1062,300C1074,282 1082,262 1084,240',
BL:'M1010,182C1008,220 1010,270 1013,320C1016,380 1014,440 1020,486C1032,520 1058,550 1072,588C1072,620 1062,650 1060,680C1062,706 1090,716 1146,713M1036,300C1042,360 1040,430 1038,490',
KI:'M312,722C300,716 294,706 297,692C300,668 302,640 306,618C312,602 316,594 311,582C296,558 280,536 270,512C262,470 260,410 264,372C268,346 276,328 288,314',
PC:'M301,372C308,350 318,336 328,336C346,350 364,382 376,404C388,436 396,462 398,482C401,502 404,522 405,541',
TB:'M1154,541C1152,520 1150,500 1146,480C1140,446 1132,420 1126,398C1112,364 1098,330 1084,306C1076,288 1076,268 1082,250C1092,232 1086,208 1066,196C1056,190 1046,190 1038,194',
GB:'M648,208C636,222 632,236 624,246C612,232 604,212 620,196C600,200 584,220 584,246C584,272 576,290 574,306C562,336 552,352 560,376C574,398 566,420 552,440C546,462 556,480 568,492C588,520 610,556 616,590C606,624 592,652 590,686C600,712 632,730 662,743',
LR:'M344,740C332,722 320,712 313,698C310,672 312,646 316,622C322,604 322,594 318,582C304,554 288,534 280,512C290,490 312,470 320,448C322,430 314,414 302,402'};
function figure(i,at){var o={viewBox:'0 0 420 600'},k;for(k in at||{})o[k]=at[k];return h('svg',o,h('svg',{width:420,height:600,viewBox:i*420+' 0 420 600'},h('image',{href:'./media/body.webp',width:1680,height:600})));}
function wire(d,cls,t){return h('g',{'class':'wire '+(cls||''),transform:t||null},h('path',{'class':'glow',d:d}),h('path',{'class':'core',d:d}),h('path',{'class':'spark',d:d,pathLength:100}));}
function bodyFor(l){
  var v={front:[0,40,498],side:[1,427,0],back:[2,790,2000]}[l.view],f=figure(v[0],{x:-65.8,y:-94,width:131.6,height:188}),g=h('g',{transform:'translate('+-v[1]+',-160)'},wire(ROUTE[l.id]));
  if(v[2])g.append(wire(ROUTE[l.id],'',"translate("+v[2]+",0) scale(-1,1)"));f.append(g);return f;
}
function nadis(){
  var f=figure(3,{'class':'seat',role:'img','aria-label':'The frog sitting, with one straight channel up the middle and two that wind round it'});
  f.append(wire('M205,512V214','mid'),wire('M205,512C239,500 239,474 205,462C171,450 171,424 205,412C239,400 239,374 205,362C171,350 171,324 205,312C236,300 240,272 221,255','moon'),wire('M205,512C171,500 171,474 205,462C239,450 239,424 205,412C171,400 171,374 205,362C239,350 239,324 205,312C174,300 170,272 190,255'),
    h('text',{x:86,y:236,'text-anchor':'end'},'pingala'),h('text',{x:328,y:236},'ida'),h('text',{x:205,y:186,'text-anchor':'middle'},'sushumna'));return f;
}
function lines(){
  var box=$('#map'),hour=now.getHours(),L=B.lines,cur=L.filter(function(l){var d=(hour-l.h+24)%24;return d<2;})[0];
  var ck=h('svg',{'class':'clock',viewBox:'-200 -200 400 400',role:'group','aria-label':'Twelve lines round a twenty-four hour clock'}),mid=h('g'),who=h('div',{'class':'who','aria-live':'polite'});
  function pt(r,x){var a=(x/24)*2*Math.PI+Math.PI/2;return[+(Math.cos(a)*r).toFixed(1),+(Math.sin(a)*r).toFixed(1)];}
  function arc(r0,r1,a,b){return'M'+pt(r1,a)+'A'+r1+' '+r1+' 0 0 1 '+pt(r1,b)+'L'+pt(r0,b)+'A'+r0+' '+r0+' 0 0 0 '+pt(r0,a)+'Z';}
  ck.append(mid);
  L.forEach(function(l){
    var m=pt(147,l.h+1);if(l.id==='PC')m=[m[0]-2,m[1]-9];var w=l.name.split(' '),g=h('g',{'class':'seg',tabindex:'0',role:'button','aria-label':l.name+', '+clock(l.h),'data-l':l.id,on:{click:function(){show(l);},keydown:function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(l);}}}},
      h('path',{d:arc(108,184,l.h+.045,l.h+1.955)}),h('text',{'class':'zh',x:m[0],y:m[1]-(w.length>1?14:9)},l.zh));
    w.forEach(function(s,k){g.append(h('text',{x:m[0],y:m[1]+(w.length>1?6:14)+k*12},s.toLowerCase()));});ck.append(g);
    var t=pt(193,l.h);ck.append(h('text',{'class':'hr',x:t[0],y:t[1]},(l.h%12||12)+(l.h===1||l.h===13?(l.h<12?'am':'pm'):'')));
  });
  var s=pt(108,hour+now.getMinutes()/60);ck.append(h('circle',{'class':'ngl',cx:s[0],cy:s[1],r:9}),h('circle',{'class':'nsun',cx:s[0],cy:s[1],r:4.6}));
  function show(l){
    $$('.seg',ck).forEach(function(g){g.classList.toggle('on',g.dataset.l===l.id);});clear(mid).append(bodyFor(l));
    var ol=h('ol',{'class':'strip'}),pr=L.filter(function(x){return x.id===l.pair;})[0];P.filter(function(p){return p.ln.indexOf(l.id)>=0&&p.n!==84;}).sort(function(x,y){return x.lv-y.lv||x.n-y.n;}).slice(0,14).forEach(function(p){ol.append(stripItem({p:p}));});
    clear(who).append(h('h3',{},l.name.toLowerCase()),h('p',{'class':'meta'},clock(l.h)+(l===cur?', which is now':'')+'. Its element is '+l.el+' and its partner is the '+pr.name.toLowerCase()+' line.'),h('p',{},l.route),h('p',{},l.aim),ol);
  }
  lines.show=function(id){var l=L.filter(function(x){return x.id===id;})[0];if(l)show(l);};
  clear(box).append(h('div',{},ck,h('p',{'class':'note'},'The small sun is what time it is. The frog only has three fingers, so some of the lines have to share.')),who);show(cur);
  $('#nadi').append(nadis());
}

/* ---------- small things ---------- */
var tt;function toast(s){var t=$('#toast');t.textContent=s;(document.querySelector('dialog[open]')||document.body).append(t);requestAnimationFrame(function(){t.classList.add('up');});clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('up');},2600);}
function route(){
  var x=location.hash.slice(1),m;
  if((m=/^pose\/([a-z0-9-]+)$/.exec(x))&&byId[m[1]]){showPose(byId[m[1]]);return;}
  if(dlg.open)dlg.close();
  if((m=/^set\/([0-9.\-]+)$/.exec(x))){var s=decode(m[1]);if(s.length){tray=s;trayName='';showTray();$('#sets').scrollIntoView();toast('Somebody sent you a set. Press start when you’re on the floor.');}}
  if((m=/^line\/([A-Z]{2})$/.exec(x))){lines.show(m[1]);$('#lines').scrollIntoView();}
}

document.documentElement.classList.add('js');
wheel=makeWheel($('#wheel'));chapters();watch();sets();find();lines();marks();
told=day%TALES.length;story(TALES[told]);
$('#sun').setAttribute('aria-label','Begin the morning wheel, two rounds, about four minutes');
$('#sun').addEventListener('click',function(){play(expand(MORNING),MORNING.name,true);});
$('#print').addEventListener('click',function(){window.print();});
window.addEventListener('hashchange',route);route();
})();
