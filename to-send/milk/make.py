import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('milk','could you pick up milk','For the text that has never once been about milk. Somebody writes the list, up to twelve things, and sends it. If they remember eggs, one tap adds a line, and whatever is already in the basket stays in the basket. The person in the shop taps things in with one thumb, and when the shop hasn’t got it, sends home what they do have; one tap at home settles it. Links that cross are put together on whichever phone opens them. At ten to nine the checkout takes over. She has a scale, a light on a pole and red spectacles, she’s been here twenty years, and now and then she says something about a lemon. Before the receipt she asks what else was in the bag. The receipt goes home, and the last thing out of it is the doughnut. The list is in the link and on the phones that opened it, and nowhere else',
 'Ten to nine, rain on the window. A self-checkout with a face on its screen looks over her red spectacles at a pink doughnut on the scale, and the little amber light on her pole has just come on.',
 {'':('could you pick up milk', 'the list, the rain and the doughnut nobody asked for.'),'you/':('could you pick up milk', 'a shopping list for two, a talkative checkout and a little extra.')},
 mine=[("+=.13*min(1,x*110)","+=.3*min(1,x*110)"),("if(m==='shop')base=null","if(m!=='shop'&&m!=='ticket')bad.textContent=''\n if(m==='shop')base=null"),('my light used to be that colour.','my light used to be that color.'),('the first word i learnt to scan.','the first word i learned to scan.'),("load();frame(0)\n})()","""window.MILK={seconds:14,draw:(g,t)=>{
 let list=['milk','baguette','coffee','lemons','eggs'].map((s,i)=>row(i===4?13:i+1,s))
 if(g.canvas.width<=g.canvas.height)return clip(g,t,[1,'','',list,null])
 // the picture on the link: ten to nine, and the thing that wasn’t on the list
 c=g;at(0,0,0,g.canvas.width/420);c.lineJoin=c.lineCap='round';at(-59,-21,0,1.15)
 room(1.3,false);till(1.35,false,true,2);glasses(276,111,-.04);item('doughnut',178,181,1.8)
 at(101,152,-.05);rect('#0f242b66',-41,-43,88,96);rect('#fff4d4',-44,-47,88,96)
 list.filter((r,i)=>i!==1).forEach((r,i)=>text(added(r)?'oh, and '+r[1]:r[1],0,-26+i*20,13.5,added(r)?'#394ba1':ink,80))
 pop();pop();pop()
}}
load();frame(0)
})()""")])

# the American of it, everywhere it stands
import io
W=[('a rainy street at ten to nine. the shop is still open.', 'a rainy street at ten to nine. the store is still open.'), ('shop here', 'i’m at the store'), ("they haven't got it", 'they don’t have it'), ("they haven't got {}", 'they don’t have {}'), ('keep this page open in the shop. the film may need a signal.', 'keep this page open in the store. the film may need a signal.'), ('coffee. i’m here till ten, if you’re passing.', 'coffee. i’m here till ten, if you’re around.'), ('tea. i miss the bit where you ask me too.', 'tea. i miss the part where you ask me too.'), ('these will stay at the shop, including any unanswered swaps.', 'these will stay at the store, including any unanswered swaps.')]
for f in ('milk.js','index.html','you/index.html'):
    q='/home/claude/pointcast/public/milk/'+f; s=open(q,encoding='utf-8').read()
    for a,b in W: s=s.replace(a,b)
    open(q,'w',encoding='utf-8').write(s)
