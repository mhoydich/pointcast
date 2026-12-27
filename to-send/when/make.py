import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('when','finding a day','For a group chat that can decide anything except when. An old stork at a hotel desk has the appointment book. Somebody says what it’s for and which days to choose from, and the link goes round once: everybody crosses out the days they can’t do, with a thumb, circles one they’d love, and writes their name at the end. The newest link shows how many can come to each day and who’d be missed, links that crossed are put together on the phone that opens them, and when there’s a day everybody can do it’s circled in red. Whoever opened the book says that’s the day, and the page tears itself out to be pinned in the chat, with a calendar file made on the phone. Nobody’s calendar is read, there’s no account, and it never asks why. The names and the days are in the link, on the phones that opened it, and nowhere else',
 'An old stork in a hotel cap, spectacles and a red bow tie at the front desk, with a pencil tucked behind its head. Beside it a page from the appointment book: dumplings, six days crossed out in pencil, and saturday the 16th circled in red.',
 {'':('finding a day', 'cross out the days you can’t do. the stork has a pencil.'),'you/':('when can you come?', 'cross out the days you can’t do, then pass it on.')},
 mine=[("summary{cursor:pointer;padding:12px 0}","summary{cursor:pointer;padding:12px 0}\n#look{color:#fff1cb;margin:12px auto 8px}"),("return time(a)+(a[2]<0?'':' · '+zone(a[4][i]))","return time(a)+(a[2]<0||!here(a,i)?'':' · '+zone(a[4][i]))"),("setInterval(dayCheck,15000)","""window.WHEN={seconds:12,draw:(ctx,t)=>{
 let a=sampleBook(),d=a[3][6],days=[...a[3].slice(0,6),d]
 if(ctx.canvas.width<=ctx.canvas.height)return frame(ctx,t,a,days,d)
 // the picture on the link: the desk, and a page of the book
 c=ctx;at(0,0,0,c.canvas.width/400);c.lineCap=c.lineJoin='round';rect('#3b1a15',0,0,400,210);at(-94,-4,0,1.16);lobby(1.2);end()
 at(316,110,.035,.62);rect('#2e161688',-150,-143,310,304);rect('#fff4d4',-156,-150,310,304);rect('#af6a3b',-130,-91,260,1);text(a[1],0,-104,34,270,ink,true)
 for(let i=0;i<7;i++){let y=-62+i*30,s=['monday','tuesday','wednesday','thursday','friday','sunday','saturday the 16th'][i];rect('#b489645e',-130,y+9,260,1);text(s,0,y,22,240);if(i<6)path('#434349','-112 '+(y-1)+'l224 -9',3)}
 c.beginPath();c.ellipse(0,113,122,20,-.03,0,7);c.strokeStyle=red;c.lineWidth=4;c.stroke();end();end()
}}
setInterval(dayCheck,15000)""")])
