const $=id=>document.getElementById(id);
const prompts={
1:'Listen for a swing at the top of its arc.',
2:'Imagine two soccer teams trading a beat across the fields.',
3:'A pocket of grass on Whiting. Give the smallest park a second listen.',
6:'Count the seconds between two planes passing overhead.',
7:'Try playing the three parks along Washington in order.',
8:'Pick out a collar jingling underneath the traffic.',
9:'Listen for the change in volume as you turn off Illinois.',
12:'Imagine a pool splash stretched into a long note.',
13:'Give each of the two little swings a different rhythm.',
14:'Trace this long green strip along Imperial with your ear.',
15:'Let your footsteps set the tempo for a short loop.',
17:'Tap out a quiet pattern on a picnic table.',
18:'Imagine a single handclap inside the gazebo.',
19:'Build a beat from a paddle strike, a bounce and a pause.',
21:'Imagine the crack of a bat and the long wait for the catch.',
23:'Listen for the playground through the rustle of leaves.',
26:'Try this note between Constitution and Freedom.'
};
const offsets={1:[62,155],14:[113,69],21:[143,283],18:[242,278],15:[649,98],7:[729,176],26:[659,261],9:[701,353],17:[592,405],2:[947,285],12:[463,409]};
const pad=n=>String(n).padStart(2,'0');
const scale=[50,52,54,57,59,62,64,66,69,71,74,76];
const note=p=>scale[Math.max(0,Math.min(11,Math.round((500-p.y)/38)))];
const pitch=m=>['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'][m%12]+(Math.floor(m/12)-1);
let parks,selected,mode='west',mix=[],step=-1,timer=0,ctx,master;
const order=()=>mode==='mix'?mix:mode==='size'?[...parks].sort((a,b)=>a.acres-b.acres):parks;
function sound(p){
 try{
 if(!ctx){
 ctx=new AudioContext();
 master=ctx.createGain();master.gain.value=.64;
 const limiter=ctx.createDynamicsCompressor();master.connect(limiter).connect(ctx.destination);
 const delay=ctx.createDelay(),echo=ctx.createGain(),filter=ctx.createBiquadFilter();
 filter.frequency.value=1800;delay.delayTime.value=.39;echo.gain.value=.24;
 master.connect(delay).connect(filter).connect(echo);echo.connect(delay);echo.connect(limiter);
 }
 if(ctx.state==='suspended')ctx.resume().catch(()=>warn());
 const pan=ctx.createStereoPanner();pan.pan.value=(p.x-500)/760;pan.connect(master);
 const t=ctx.currentTime,f=440*2**((note(p)-69)/12),life=.85+.8*Math.sqrt(p.acres);
 for(const [ratio,level,tail,lag] of [[1,.31,1,0],[2.002,.09,.48,.004],[3.01,.035,.2,0],[.5,.13,.92,.019],[1.004,.07,.82,.008]]){
 const osc=ctx.createOscillator(),vol=ctx.createGain(),start=t+lag;
 osc.frequency.value=f*ratio;vol.gain.setValueAtTime(0,start);vol.gain.linearRampToValueAtTime(level,start+.018);
 vol.gain.exponentialRampToValueAtTime(.0001,start+life*tail);
 osc.connect(vol).connect(pan);osc.start(start);osc.stop(start+life*tail+.02);
 }
 }catch{warn()}
}
function warn(){$('notice').textContent='Audio unavailable here. Try this page in a browser with sound enabled.'}
function show(p,hear=true){
 selected=p;
 for(const b of document.querySelectorAll('[data-id]')){
 b.classList.toggle('active',+b.dataset.id===p.id);
 b.setAttribute('aria-pressed',String(+b.dataset.id===p.id));
 }
 $('name').textContent=p.name;$('address').textContent=p.address;
 $('number').textContent='NO. '+pad(p.num)+' · '+p.acres+' ac';
 $('tone').textContent=(p.access.startsWith('Restricted')?'Restricted · ':'')+pitch(note(p));
 $('prompt').textContent=prompts[p.id];$('city').href=p.url;
 $('locate').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+', El Segundo CA');
 $('sun').setAttribute('cx',150+p.x*.11);$('sun').setAttribute('cy',30+p.y*.1);
 $('bars').replaceChildren(...Array.from({length:42},(_,i)=>{
 const bar=document.createElement('i');
 bar.style.height=(8+88*Math.abs(Math.sin(i*note(p)/39)*Math.cos(i*.24))*Math.exp(-i/(15+8*Math.sqrt(p.acres))))+'%';
 return bar;
 }));
 if(hear)sound(p);
}
function update(){
 const seq=order();
 $('line').setAttribute('points',seq.map(p=>p.pos.join(',')).join(' '));
 $('mixbox').hidden=mode!=='mix';$('notes').textContent=mix.map(p=>pad(p.num)).join(' · ')||'—';
 $('play').disabled=$('next').disabled=!seq.length;
 $('play').textContent=timer?'Ⅱ Pause':mode==='mix'?'▶︎ Play loop':'▶︎ Play town';
 for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
 $('notice').textContent=mode==='mix'?'Tap parks to add up to 8 notes. Repeat a park to repeat its note.':mode==='size'?'From Candy Cane to Recreation Park. Bigger parks ring longer.':'Follow the dotted line east. Northern parks sing higher notes.';
 $('url').hidden=true;
}
function stop(){clearInterval(timer);timer=0;update()}
function choose(p){
 stop();
 if(mode==='mix'&&mix.length<8)mix.push(p);
 step=order().lastIndexOf(p);show(p);update();
 if(mode==='mix'){step=-1;if(mix.length===8)$('notice').textContent='Eight notes ready. Play, undo or share your loop.'}
}
function advance(){const seq=order();if(!seq.length)return;step=(step+1)%seq.length;show(seq[step])}
function init(data){
 parks=data;
 const params=new URLSearchParams(location.search);
 parks.forEach((p,i)=>{
 p.num=i+1;p.pos=offsets[p.id]||[p.x,p.y];
 const [x,y]=p.pos;
 if(offsets[p.id])$('leaders').insertAdjacentHTML('beforeend','<path d="M'+p.x+' '+p.y+' L'+x+' '+y+'"/>');
 for(const pin of [true,false]){
 const b=document.createElement('button');b.dataset.id=p.id;
 b.className=(pin?'pin ':'')+(p.access.startsWith('Restricted')?'square':'');
 b.setAttribute('aria-label',pad(p.num)+' '+p.name+', '+p.access+', '+pitch(note(p)));
 if(pin){b.style.left=x/10+'%';b.style.top=y/5.9+'%';b.textContent=pad(p.num);b.title=p.name}
 else{b.innerHTML='<span>'+pad(p.num)+'</span>'+p.name+'<small>'+pitch(note(p))+'</small>'}
 b.onclick=()=>choose(p);
 if(pin){$('pins').append(b);continue}
 // Keep the city listing beside its play button and available without JavaScript.
 const row=$('station-'+p.id);
 if(!row){$('list').append(b);continue}
 const link=row.querySelector('a');
 link.href=p.url;link.textContent='City ↗';link.setAttribute('aria-label','City listing for '+p.name);
 row.prepend(b);
 }
 });
 mix=(params.get('loop')||'').split('.').slice(0,8).map(s=>parks.find(p=>p.id===Number(s))).filter(Boolean);
 mode=mix.length?'mix':params.get('mode')==='size'?'size':'west';
 const first=mix[0]||parks.find(p=>p.id===Number(params.get('park')))||order()[0];
 show(first,false);step=order().indexOf(first)-1;
 for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>{mode=b.dataset.mode;step=-1;stop();if(order().length)show(order()[0],false)};
 $('play').onclick=()=>{if(timer)return stop();advance();timer=setInterval(advance,1170);update()};
 $('next').onclick=()=>{stop();advance()};
 $('clear').onclick=()=>{mix=[];step=-1;stop()};
 $('undo').onclick=()=>{mix.pop();step=-1;stop();if(mix.length)show(mix.at(-1),false)};
 $('share').onclick=async()=>{
 const u=new URL(location.pathname,location.origin);
 if(mode==='mix'&&mix.length)u.searchParams.set('loop',mix.map(p=>p.id).join('.'));
 else{u.searchParams.set('park',selected.id);if(mode==='size')u.searchParams.set('mode','size')}
 try{await navigator.clipboard.writeText(u.href);$('notice').textContent='Link copied. Share this '+(u.searchParams.has('loop')?'loop':'station')+' with a friend.'}
 catch{$('url').hidden=false;$('url').value=u.href;$('url').select();$('notice').textContent='Copy the selected link to share.'}
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 update();
}
fetch('parks.json').then(r=>r.json()).then(init).catch(()=>{$('name').textContent='Stations unavailable';$('notice').textContent='Reload to try again.'})
