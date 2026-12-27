Remember the date already written on each received mark.
<<<<
a.value=n;b.value=h?h/10+' cm':'';t.max=today();t.value=s
====
a.value=n;b.value=h?h/10+' cm':'';t.max=today();t.value=s
if(h)t.dataset.original=s
else{t.auto=true;t.oninput=()=>t.auto=false}
>>>>
Allow an existing mark from across the date line through unchanged.
<<<<
!t.value||t.value>today()||t.value<'1000-01-01'
====
!t.value||t.value>today()&&t.value!=t.dataset.original||t.value<'1000-01-01'
>>>>
At midnight, advance the picker and untouched blank rows. Leave actual measurements alone.
<<<<
D.showModal();D.scrollTop=0;$('#back').focus()
====
D.showModal();dates();D.scrollTop=0;$('#back').focus()
>>>>
<<<<
G.fit(D)
====
function dates(){
clearTimeout(dates.timer)
if(!D.open||document.hidden)return
let s=today()
for(let d of F.children){
let [n,h,t]=d.children
let old=t.dataset.original
t.max=old>s?old:s
if(t.auto&&!n.value&&!h.value&&t.value!=s)t.value=s
}
dates.timer=setTimeout(dates,60000-Date.now()%60000)
}
G.fit(D)
>>>>
Refresh the picker when the phone wakes, too.
<<<<
g=>{if(start)start+=g;ac?.resume().catch(()=>{});paint()})
====
g=>{dates();if(start)start+=g;ac?.resume().catch(()=>{});paint()})
>>>>
@@@@SNOWMAN
Check the snow again when they actually say yes to the freezer.
<<<<
keep(age);if(frozen!=null){ui();paint()}
====
keep(min(3,max(0,(Date.now()-d[0])/day)));if(frozen!=null){ui();paint()}
>>>>
Count the hours from elapsed milliseconds. At exactly two hours left I got “3 hours left”.
<<<<
let a=age,b=frozen??3*K((Date.now()-d[0])/(3*day))
====
let elapsed=min(3*day,max(0,Date.now()-d[0])),a=age,b=frozen??elapsed/day
>>>>
<<<<
let h=Math.ceil((3-b)*24),s=(h>1?h+' hours':'under an hour')
====
let left=3*day-elapsed,h=Math.ceil(left/36e5),s=(left<36e5?'under an hour':h==1?'1 hour':h+' hours')
>>>>
Honour the warm thumb even when it lifts between animation frames.
<<<<
hand=hold=null
if(make&&step==3)ui()
====
if(e.type=='pointerup'&&hold!=null&&now()-hold>=4)return paint()
hand=hold=null
if(make&&step==3)ui()
>>>>
