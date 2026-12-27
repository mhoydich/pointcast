Change the verdict at midnight, including after sleep.
<<<<
setInterval(date,30000)
====
function watch(){
clearTimeout(watch.timer)
if(document.hidden)return
date()
watch.timer=setTimeout(watch,60000-Date.now()%60000)
}
watch()
>>>>
<<<<
hook=0;G.close(ac);ac=null},date)
====
hook=0;G.close(ac);ac=null},watch)
>>>>
Keep the agreed date visible when editing so they can deliberately extend or remove it.
<<<<
U.value=edit&&days()>=0?u:''
====
U.value=edit?u:''
>>>>
