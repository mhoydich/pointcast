Remember which night made the town.
<<<<
hand=null;g=town(data);t=0
====
hand=null;g=town(data);g.night=night();t=0
>>>>
Choose tonight’s picture when the first light goes out, then keep it through midnight.
<<<<
if(!g.started){
if(calm.matches)last=0
====
if(!g.started){
if(g.night!=night()){
let next=town(data)
g.path=next.path
g.a.forEach((p,i)=>p.star=next.a[i].star)
g.night=night()
}
if(calm.matches)last=0
>>>>
