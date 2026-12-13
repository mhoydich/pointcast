'use strict';
const brushes=[[160,'Block'],[0,'Heart'],[20,'Ball'],[42,'Star'],[8,'Triangle left'],[10,'Triangle right'],[18,'Horizontal'],[124,'Vertical'],[96,'Diamond'],[6,'Slash'],[7,'Backslash'],[13,'Half block']];
const draftKey='club130:art:v1',stack=[];
let brush=160,mag=1,left=0,topRow=0,gridOn=false,printing='',last=null,drag=null,keyboard=false,cx=20,cy=12;
const encode=()=>btoa(String.fromCharCode(...cells)).replaceAll('+','-').replaceAll('/','_');
function decode(s){
 if(!/^[A-Za-z0-9_-]{1280}$/.test(s||''))return null;
 return Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
}
function draft(){try{return decode(localStorage.getItem(draftKey))}catch{return null}}
function remember(){
 stack.push(cells.slice());if(stack.length>50)stack.shift();
 $('shareURL').hidden=true;$('undo').disabled=false;
}
function saveArt(){
 if(location.hash!=='#art')history.replaceState(null,'',location.pathname+'#art');
 try{localStorage.setItem(draftKey,encode())}catch{}
 $('restore').disabled=!draft();
}
function status(s){$('say').textContent=s}
function mirror(){
 const rows=[];
 for(let i=0;i<24;i++)rows.push(Array.from(cells.slice(i*40,i*40+40),v=>{
 const n=v&127;return v===32?' ':v===160?'█':n===0?'♥':n>=33&&n<123?String.fromCharCode(n):'◆';
 }).join('').trimEnd());
 $('copy').textContent=rows.join('\n');
}
function tile(out,v,x,y,size){
 out.drawImage(atlas,v%16*16,(v>>4)*16,16,16,x,y,size,size);
}
function drawArt(){
 if(mode!=='art')return;
 const w=40/mag,h=24/mag,s=16*mag;
 left=Math.min(40-w,Math.max(0,left));topRow=Math.min(24-h,Math.max(0,topRow));
 g.imageSmoothingEnabled=false;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)tile(g,cells[(y+topRow)*40+x+left],x*s,y*s,s);
 if(gridOn){
 g.fillStyle='#92bcfe72';
 for(let x=0;x<w;x++)g.fillRect(x*s,0,1,384);
 for(let y=0;y<h;y++)g.fillRect(0,y*s,640,1);
 }
 if(keyboard){
 g.strokeStyle='#ffab47';g.lineWidth=3;
 g.strokeRect((cx-left)*s+2,(cy-topRow)*s+2,s-4,s-4);
 }
 $('signal').textContent=mag===1?'● 40×24':mag+'× '+(left+1)+','+(topRow+1);
 $('zoom').textContent=mag===4?'Full view':'Zoom '+(mag*2)+'×';
 $('pan').hidden=mag===1;
}
function preset(key){
 reset();
 if(key==='blank')return;
 function block(x,y){put(x,y,160)}
 function pattern(rows,x,y){
 rows.forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='#')block(x+i,y+j)}));
 }
 function stars(){
 for(let i=0;i<26;i++)put((i*17+3)%40,2+(i*i+i*7)%18,i%4?46:42);
 }
 if(key==='coast'){
 bar(0,'D E A T H   S T A R    /    1 9 8 7');
 stars();
 for(let y=-5;y<=3;y++)for(let x=-7;x<=7;x++){
 if(x*x/49+y*y/25<=1)put(24+x,10+y,y<1?160:y===1?13:y===2?18:95);
 }
 for(let x=0;x<40;x++){
 put(x,14,18);
 for(let y=15;y<=20;y++)if((x*11+y*13)%17<3||Math.abs(x-24)<(y%3+2))put(x,y,18);
 const h=Math.max(0,Math.floor(5-Math.abs(x-5)*.45),Math.floor(4-Math.abs(x-39)*.4));
 for(let j=0;j<h;j++)block(x,20-j);
 }
 for(let y=7;y<18;y++)block(7+Math.round((y-7)*.12),y);
 pattern(['    #    #',' ##  # ##','   ####',' #######','##  #   ##','#  # #   #','   #  #'],2,4);
 mid(22,' LAST CALL FROM EL SEGUNDO ',true);
 }else if(key==='robot'){
 bar(0,'CLUB 130    //    NIGHT OPERATOR');
 stars();
 pattern(['         ##','         ##','         ##','   ##############','  ################','  ##            ##','####  ##    ##  ####','####  ##    ##  ####','####            ####','  ##    ####    ##','  ################','   ##############','       ######','    ############','   ##############'],10,3);
 mid(21,' PIP IS ON THE LINE ',true);
 }else{
 bar(0,'SPECIAL DELIVERY   /   SHORTWAVE');
 stars();
 pattern(['    #####    #####','  ########  ########',' ####################','######################','######################','######################',' ####################','  ##################','    ##############','      ##########','        ######','          ##'],9,4);
 mid(9,'  YO, GUNDO!  ');
 mid(19,'OVERLORD + FREDDIE');
 mid(21,' LEAVE A NOTE FOR THE NEXT CALLER ',true);
 }
}
function pick(v){
 brush=v;printing='';
 [...$('brushes').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(brushes[i][0]===(v===160?160:v&127)&&v!==32)));
 $('erase').setAttribute('aria-pressed',String(v===32));
 $('invert').setAttribute('aria-pressed',String(v>=128&&v!==160));
 status(v===32?'Erase cells by tapping or dragging.':'Tap or drag on the blue screen. Zoom for larger cells.');
}
function tools(){
 $('brushes').replaceChildren();
 for(const [v,name] of brushes){
 const b=document.createElement('button'),c=document.createElement('canvas');
 c.width=c.height=16;tile(c.getContext('2d'),v,0,0,16);
 b.setAttribute('aria-label',name);b.title=name;b.append(c);b.onclick=()=>pick(v);
 $('brushes').append(b);
 }
}
function openDesk(incoming=null){
 if(!loaded){status('Waiting for the ATASCII sheet. Check the connection and reload if needed.');return}
 enter('art',[]);ascii=false;stack.length=0;keyboard=false;mag=1;gridOn=false;drag=null;
 $('grid').setAttribute('aria-pressed','false');
 $('keys').hidden=$('make').hidden=$('intro').hidden=true;
 $('studio').hidden=$('help').hidden=false;
 $('shareURL').hidden=true;$('undo').disabled=true;$('restore').disabled=!draft();
 $('template').value='';$('caption').value='';
 screenCanvas.tabIndex=0;screenCanvas.classList.add('draw');screenCanvas.setAttribute('aria-label','Art desk. Move with arrow keys and stamp with Space.');
 const startArt=incoming||draft();
 if(typeof incoming==='string')preset(incoming);else if(startArt)cells.set(startArt);else preset('coast');
 tools();pick(160);drawArt();mirror();
 if(incoming)status('Shared screen. Your first edit saves a new local draft.');
 else if(startArt)status('Your draft is back. Choose a stamp or load another design.');
 document.querySelector('.case').scrollIntoView({block:'start'});
}
function exitDesk(){
 $('keys').hidden=$('make').hidden=$('intro').hidden=false;
 $('studio').hidden=$('help').hidden=true;drag=null;
 screenCanvas.removeAttribute('tabindex');screenCanvas.classList.remove('draw');
 screenCanvas.setAttribute('aria-label','40-column terminal. A readable transcript follows the keys.');
 if(location.hash.startsWith('#art'))history.replaceState(null,'',location.pathname+location.search);
}
$('make').onclick=()=>openDesk();
$('return').onclick=()=>{menu();$('make').focus({preventScroll:true})};
$('erase').onclick=()=>pick(32);
$('invert').onclick=()=>pick(brush^128);
$('template').onchange=e=>{
 remember();preset(e.target.value);e.target.value='';printing='';mag=1;drawArt();mirror();saveArt();status('Screen loaded. Undo brings back the previous picture.');
};
$('undo').onclick=()=>{
 if(!stack.length)return;
 cells.set(stack.pop());$('undo').disabled=stack.length===0;
 $('shareURL').hidden=true;printing='';drawArt();mirror();saveArt();status('Last edit undone.');
};
$('restore').onclick=()=>{
 const art=draft();if(!art)return;
 remember();cells.set(art);mag=1;drawArt();mirror();status('Local draft loaded.');
};
$('zoom').onclick=()=>{mag=mag===4?1:mag*2;left=cx-20/mag;topRow=cy-12/mag;drawArt()};
$('grid').onclick=()=>{gridOn=!gridOn;$('grid').setAttribute('aria-pressed',String(gridOn));drawArt()};
for(const b of $('pan').children)b.onclick=()=>{
 const dir=b.dataset.dir;
 left+=((dir==='right')-(dir==='left'))*20/mag;
 topRow+=((dir==='down')-(dir==='up'))*12/mag;
 keyboard=false;drawArt();cx=left+20/mag;cy=topRow+12/mag;
};
$('write').onsubmit=e=>{
 e.preventDefault();printing=$('caption').value.replace(/[^ -z]/g,'?').trim().slice(0,40);
 if(!printing){status('Type a line first.');return}
 $('caption').blur();status('Tap the row for your centered text.');
 screenCanvas.scrollIntoView({block:'center'});
};
function stamp(x,y){
 if(printing){
 text(Math.floor((40-printing.length)/2),y,printing);printing='';$('caption').value='';status('Text placed.');
 }else cells[y*40+x]=brush;
}
function point(e){
 const rect=screenCanvas.getBoundingClientRect();
 const x=left+Math.max(0,Math.min(40/mag-1,Math.floor((e.clientX-rect.left)/rect.width*40/mag)));
 const y=topRow+Math.max(0,Math.min(24/mag-1,Math.floor((e.clientY-rect.top)/rect.height*24/mag)));
 const n=last?Math.max(Math.abs(x-last.x),Math.abs(y-last.y),1):1;
 for(let i=1;i<=n;i++)stamp(Math.round(cx+(x-cx)*i/n),Math.round(cy+(y-cy)*i/n));
 cx=x;cy=y;last={x,y};drawArt();
}
screenCanvas.onpointerdown=e=>{
 if(mode!=='art'||drag!==null||e.button!==0)return;
 const once=!!printing;keyboard=false;remember();last=null;
 drag=e.pointerId;screenCanvas.setPointerCapture(drag);point(e);
 if(once)endDrag(e);
};
function endDrag(e){if(e.pointerId!==drag)return;drag=null;saveArt();mirror()}
screenCanvas.onpointermove=e=>{if(e.pointerId===drag)point(e)};
screenCanvas.onpointerup=screenCanvas.onpointercancel=screenCanvas.onlostpointercapture=endDrag;
screenCanvas.onkeydown=e=>{
 if(mode!=='art'||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key))return;
 e.preventDefault();keyboard=true;
 cx=Math.max(0,Math.min(39,cx+(e.key==='ArrowRight')-(e.key==='ArrowLeft')));
 cy=Math.max(0,Math.min(23,cy+(e.key==='ArrowDown')-(e.key==='ArrowUp')));
 left=Math.max(cx-40/mag+1,Math.min(left,cx));topRow=Math.max(cy-24/mag+1,Math.min(topRow,cy));
 if(e.key===' '){remember();stamp(cx,cy);mirror();saveArt()}
 drawArt();status('Column '+(cx+1)+' · Row '+(cy+1));
};
document.addEventListener('keydown',e=>{if(mode==='art'&&e.key==='Escape')menu()});
$('disk').onclick=download;
$('png').onclick=()=>{
 paint();const a=document.createElement('a');a.download='CLUB130.png';a.href=screenCanvas.toDataURL();a.click();drawArt();
};
$('file').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 const run=seq;
 if(f.size!==960){status('Choose a 960-byte Graphics 0 screen.');return}
 try{
 const bytes=new Uint8Array(await f.arrayBuffer());
 if(run!==seq||mode!=='art')return;
 remember();cells.set(bytes.map(v=>{const n=v&127;return (v&128)+(n<64?n+32:n<96?n-64:n)}));
 mag=1;printing='';drawArt();mirror();saveArt();status('Screen loaded. Undo restores your previous art.');
 }catch{status('Could not read that file.')}
};
$('load').onclick=()=>$('file').click();
$('share').onclick=async()=>{
 const url=location.origin+location.pathname+'#art='+encode();
 try{await navigator.clipboard.writeText(url);status('Link copied. Send it to another caller.')}
 catch{$('shareURL').value=url;$('shareURL').hidden=false;$('shareURL').select();status('Copy the selected link.')}
};
function openLink(){
 if(!loaded)return;
 if(location.hash==='#art')openDesk();
 else if(['#art-coast','#art-heart','#art-robot','#art-blank'].includes(location.hash))openDesk(location.hash.slice(5));
 else if(location.hash.startsWith('#art=')){
 const incoming=decode(location.hash.slice(5));
 if(incoming)openDesk(incoming);else status('Incomplete link. Ask the sender for the full address.');
 }
}
window.addEventListener('hashchange',openLink);
if(loaded)openLink();else sheet.addEventListener('load',openLink);
