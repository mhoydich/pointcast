1. At midnight “send back” can reopen an old exam draft. Keep the two drafts apart.
<<<<
P.onchange=()=>{let d=T.value;fill();if(d)T.value=d}
F.oninput=fresh
M.onclick=()=>{
hush()
if(!T.value){P.selectedIndex=diff<0&&!v[1]?0:1;fill()}
====
let drafts=[],slot,lastAction
const inputs=[P,T,U,...fields.flat()]
function swap(i){
if(slot!=null)drafts[slot]=inputs.map(x=>x.value)
slot=i
if(drafts[i]){
 inputs.forEach((x,j)=>x.value=drafts[i][j])
 fresh()
}else{P.selectedIndex=i;fill()}
}
P.onchange=()=>{
let d=T.value,i=+!!P.selectedIndex
fill()
if(i&&slot===i&&d)T.value=d
slot=i;fresh()
}
F.oninput=fresh
M.onclick=()=>{
hush();clock()
let i=+(diff>=0||v[1])
if(!proof&&i!==lastAction&&i!==slot)swap(i)
lastAction=i
>>>>
2. The day and magnet can be 15 seconds late. Wake on the minute.
<<<<
setInterval(()=>{clock();paint()},15000)
G.nap(()=>{hush();cancelAnimationFrame(raf)},g=>{if(start)start+=g;clock();paint()})
====
function tick(){
 clearTimeout(tick.id)
 if(document.hidden)return
 let d=diff,i=current
 clock()
 if(d!==diff||i!==current)paint()
 tick.id=setTimeout(tick,60000-Date.now()%60000)
}
tick()
G.nap(()=>{clearTimeout(tick.id);hush();cancelAnimationFrame(raf)},g=>{if(start)start+=g;tick();paint()})
>>>>
3. At the second 01:00 the bear goes back to before 01:30. Keep the first showing.
<<<<
diff=Date.parse(v[0])/864e5-date()
current=0
rows.forEach(([t],i)=>{if(!diff&&+t.replace(':','')<=d.getHours()*100+d.getMinutes())current=i})
====
diff=Date.parse(v[0])/864e5-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5
current=0
rows.forEach(([t],i)=>{
 if(!diff&&(new Date(v[0]+'T'+t)<=d||+t.replace(':','')<=d.getHours()*100+d.getMinutes()))current=i
})
>>>>
4. A fast phone can put tomorrow a day out. Show the sender which day they picked.
<<<<
function fresh(){
I.textContent=''
====
function fresh(){
let day=T.value?new Date(T.value+'T12:00').toLocaleDateString('en-GB',{dateStyle:'full'}):'pick a date'
$('form small').textContent=day+' · check their date. clear a place to leave it out · 24 letters per place · 48 per line'
I.textContent=''
>>>>
5. After a fortnight the date stands alone. Give the question back to them.
<<<<
diff==1?'tomorrow':diff?v[0]:'today'
====
diff<0?'the forecast was for '+v[0]+'. how was it really?':diff==1?'tomorrow':diff?v[0]:'today'
>>>>
6. A tapped magnet can keep drawing all evening. Give it a few seconds, then let it settle.
<<<<
now()-stamp<1.1||![6,10].includes(rows[pick][2])
====
now()-stamp<([6,10].includes(rows[pick][2])?1.1:8)
>>>>
