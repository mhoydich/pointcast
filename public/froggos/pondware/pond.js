'use strict';
const $=id=>document.getElementById(id);
const series=[
 [1710,'Night Operator','The phone rings once. The whole pond wakes up.','#ff6638','Overlord', [0,3,5,7,10,7,5,3,0,7,3,5]],
 [420,'Moon Bounce','One small hop for a frog. One giant leap for a lily pad.','#b4a1fc','Lunar relay',[7,12,10,7,3,5,0,3,5,12,10,5]],
 [777,'Lucky Disk','Three sevens. Two floppy drives. One more turn.','#ffcf36','Triple seven',[3,3,7,10,12,10,7,3,5,7,12,15]],
 [1648,'Cat Courier','The smallest mail carrier on the biggest board in town.','#ff9ab4','Mail drop',[0,2,3,7,5,3,2,0,7,5,3,2]],
 [2078,'Sleep Mode','Close your eyes. We’ll hold the line.','#a4daff','Lullaby',[12,10,7,5,7,3,5,2,3,2,0,-5]],
 [294,'Golden Hour','Last light on the water. First caller of the evening.','#ff9843','Sunset',[0,4,7,9,12,9,7,4,2,4,7,9]],
 [1482,'Signal Garden','Plant a little noise. Come back tomorrow for a song.','#b1f682','Sprout',[0,7,12,7,2,9,14,9,3,10,15,10]],
 [2360,'Star Pupil','A night class in the fine art of doing absolutely nothing.','#f27bef','After school',[7,5,3,2,0,3,7,10,14,12,10,7]]
];
const stamp=n=>String(n).padStart(2,'0');
const ink='#15171c',paper='#fff5d7',blue='#173990';
const frame=$('poster'),pen=frame.getContext('2d');
const make=(w,h)=>{const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;return canvas.getContext('2d',{willReadFrequently:true})};
const atlas=make(256,256),glyphs=[],covers=[];
let current=0,playing=false,ctx,voices=[],endTimer;
function loadImage(url){const img=new Image();img.src=url;return img.decode().then(()=>img)}
function readGlyphs(sheet){
 atlas.drawImage(sheet,0,0);
 const raw=atlas.getImageData(0,0,256,256),p=raw.data,src=p.slice();
 for(let i=0;i<65536;i++){
 const light=(i>=32768)!==(src[(i%32768)*4]<128);
 p.set(light?[230,246,255,255]:[23,57,144,255],i*4);
 }
 atlas.putImageData(raw,0,0);
 for(let k=0;k<256;k++){
 const v=[];
 for(let y=0;y<8;y++)for(let x=0;x<8;x++)v.push(p[((16*(k>>4)+2*y)*256+(k%16)*16+2*x)*4]>100?1:0);
 v.density=v.reduce((a,b)=>a+b,0);glyphs.push(v);
 }
}
// Match the silhouette to the actual 128 glyphs plus their inverses.
function convert(img,idx){
 const sample=make(240,192);
 sample.imageSmoothingQuality='high';
 sample.drawImage(img,0,img.naturalHeight*.2,img.naturalWidth,img.naturalHeight*.8,0,0,240,192);
 const p=sample.getImageData(0,0,240,192).data;
 const cells=new Uint8Array(960).fill(32);
 const levels=[];
 for(let n=0;n<p.length;n+=4){
 const dist=Math.hypot(p[n]-p[0],p[n+1]-p[1],p[n+2]-p[2]);
 const l=.3*p[n]+.57*p[n+1]+.13*p[n+2];
 levels.push(dist<28?0:Math.min(1,.08+.87*l/245));
 }
 for(let y=0;y<24;y++)for(let x=0;x<30;x++){
 const sample=[];
 for(let j=0;j<8;j++)for(let i=0;i<8;i++)sample.push(levels[(y*8+j)*240+x*8+i]);
 let best=32,loss=Infinity;const target=sample.reduce((a,b)=>a+b,0);
 if(sample.some(v=>v>0))for(let g=0;g<256;g++){
 let e=.029*(target-glyphs[g].density)**2;
 for(let a=0;a<64&&e<loss;a++)e+=(sample[a]-glyphs[g][a])**2;
 if(e<loss){best=g;loss=e}
 }
 cells[y*40+x+5]=best;
 }
 for(let y=0;y<24;y++){
 cells[y*40+3]=cells[y*40+36]=124;
 cells[y*40+1]=y%4===0?42:32;
 cells[y*40+38]=y%4===2?42:32;
 }
 for(const [x,label] of [[1,'FROGGOS'],[38,'#'+series[idx][0]]]){
 [...label].forEach((c,i)=>cells[(i+8)*40+x]=c.charCodeAt(0)+128);
 }
 const display=make(640,384);
 cells.forEach((c,i)=>display.drawImage(atlas.canvas,(c%16)*16,(c>>4)*16,16,16,(i%40)*16,Math.floor(i/40)*16,16,16));
 return {img,cells,display:display.canvas};
}
function box(x,y,w,h,color){pen.fillStyle=color;pen.fillRect(x,y,w,h)}
function label(s,x,y,size,color,font='M',max=Infinity){
 pen.fillStyle=color;pen.font=size+'px '+font+',monospace';
 pen.fillText(s,x,y,Math.min(max,2000));
}
function cover(){
 const [id,title,,color]=series[current],{img,display}=covers[current];
 const mix=Number($('split').value);
 const cut=Math.round(12*mix);
 box(0,0,1200,1500,ink);
 label('POINTCAST  /  PONDWARE',46,57,32,paper);
 label('130XE',1015,59,39,color,'A');
 pen.save();pen.translate(19,0);pen.transform(1,0,-.125,1,0,0);
 label('FROGGOS',35,229,207,paper,'A',1124);pen.restore();
 ['#ff4933','#ff9038','#ffd555','#b7ed63','#4bcfe1','#bb91ff'].forEach((c,i)=>box(i*200,260,200,22,c));
 box(0,282,1200,960,blue);
 pen.imageSmoothingEnabled=false;
 pen.drawImage(display,80,0,480,384,0,282,1200,960);
 if(cut){
 pen.save();pen.beginPath();pen.rect(0,282,cut,960);pen.clip();
 pen.imageSmoothingEnabled=true;pen.imageSmoothingQuality='high';
 pen.drawImage(img,0,img.naturalHeight*.2,img.naturalWidth,img.naturalHeight*.8,0,282,1200,960);pen.restore();
 }
 if(cut>0&&cut<1200)box(cut-3,282,6,960,paper);
 box(0,1242,1200,258,paper);box(0,1242,1200,10,ink);
 box(40,1290,156,164,ink);
 label(stamp(current+1),49,1409,99,color,'A',138);
 label(title.toUpperCase(),234,1374,99,ink,'A',905);
 label('FROGGO #'+id+'   /   40 × 24   /   VOL. 01',240,1444,30,ink,'M',885);
 frame.setAttribute('aria-label',title+' software cover featuring Froggo '+id+', '+mix+' percent color');
 $('split').setAttribute('aria-valuetext',mix+' percent original color, '+(100-mix)+' percent ATASCII');
 $('flip').textContent=mix===0?'Show color':mix===100?'Split cover':'Show ATASCII';
}
function address(){return location.origin+location.pathname+'?id='+series[current][0]+'&mix='+$('split').value}
function refresh(){
 cover();$('url').hidden=true;
 history.replaceState(null,'',address());
 $('notice').textContent='Slide under the cover to mix the two styles.';
}
function select(i){
 stop();
 current=(i+series.length)%series.length;
 const [id,title,line,color,song]=series[current];
 $('name').textContent=title;$('edition').textContent='DISK '+stamp(current+1)+' / 08   ·   #'+id;
 $('line').textContent=line;
 $('play').setAttribute('title',song);
 $('source').href='https://objkt.com/tokens/froggos/'+id;
 $('source').textContent='#'+id+' on objkt ↗';
 $('edit').href='/shortwave/club/xe/#art='+btoa(String.fromCharCode(...covers[current].cells)).replaceAll('+','-').replaceAll('/','_');
 for(const [j,b] of Array.from($('tray').children).entries())b.setAttribute('aria-pressed',String(j===current));
 refresh();
}
function stop(){
 clearTimeout(endTimer);
 for(const node of voices)try{node.stop()}catch{}
 if(playing)$('notice').textContent="Choose another disk or play again.";voices=[];playing=false;$('play').textContent='▶︎  Play tune';
}
function play(){
 if(playing){stop();return}
 try{
 ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>stop());
 const [,titles,,,song,pattern]=series[current],beat=.177+current*.006;
 const voice=(step,pitch,vol,len,shape)=>{
 const osc=ctx.createOscillator(),env=ctx.createGain(),t=ctx.currentTime+.03+step*beat;
 osc.type=shape;osc.frequency.value=220*2**(pitch/12);
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(vol,t+.009);
 env.gain.exponentialRampToValueAtTime(.0001,t+beat*len);
 osc.connect(env).connect(ctx.destination);osc.start(t);osc.stop(t+beat*len+.01);voices.push(osc);
 };
 for(let i=0;i<24;i++){
 const note=pattern[i%12];
 voice(i,note+(i>=12?12:0),.073,1.35,'square');
 voice(i+.52,note+12,.027,1.9,'triangle');
 if(i%3===0)voice(i,pattern[i%12]-12,.155,3.1,'triangle');
 }
 voice(24,pattern[0],.09,4,'square');
 playing=true;$('play').textContent='■  Stop tune';endTimer=setTimeout(stop,beat*28000+50);
 $('notice').textContent='Now playing “'+song+'” · '+titles;
 }catch{stop();$('notice').textContent='Sound unavailable in this browser.'}
}
function save(url,ext){
 const a=document.createElement('a');a.href=url;a.download='Pondware-'+series[current][0]+'.'+ext;a.click();
}
async function boot(){
 const [images,sheet]=await Promise.all([fetch('portraits.json').then(r=>r.json()),loadImage('/images/atari-bbs/atascii.gif'),document.fonts.load('200px A'),document.fonts.load('32px M')]);
 readGlyphs(sheet);
 const imgs=await Promise.all(series.map(([id])=>loadImage(images[id])));
 imgs.forEach((img,i)=>{
 covers.push(convert(img,i));
 const b=document.createElement('button');img.alt='Froggo '+series[i][0];b.title=series[i][1];b.append(img);b.onclick=()=>select(i);$('tray').append(b);
 });
 const q=new URLSearchParams(location.search),idx=series.findIndex(a=>String(a[0])===q.get('id'));
 if(/^([0-9]{1,2}|100)$/.test(q.get('mix')||''))$('split').value=q.get('mix');
 select(Math.max(0,idx));
 $('split').oninput=cover;$('split').onchange=refresh;
 $('flip').onclick=()=>{const v=+$('split').value;$('split').value=v===0?100:v===100?57:0;refresh()};
 $('prev').onclick=()=>select(current-1);$('next').onclick=()=>select(current+1);
 $('save').onclick=()=>save(frame.toDataURL(),'png');
 $('gra').onclick=()=>{
 const raw=covers[current].cells.map(c=>{const n=c&127;return (c&128)+(n<32?n+64:n<96?n-32:n)});
 const url=URL.createObjectURL(new Blob([raw],{type:'application/octet-stream'}));save(url,'GRA');setTimeout(()=>URL.revokeObjectURL(url),15000);
 };
 $('share').onclick=async()=>{
 try{await navigator.clipboard.writeText(address());$('notice').textContent='Cover link copied.'}
 catch{$('url').hidden=false;$('url').value=address();$('url').select();$('notice').textContent='Copy the selected cover link.'}
 };
 $('play').onclick=play;
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
}
boot().catch(()=>{$('name').textContent='Disk read error';$('notice').textContent='Reload to try again.'});
