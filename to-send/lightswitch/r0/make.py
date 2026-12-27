import sys,re; sys.path.insert(0,'/home/claude/work/house'); from house import std
R=open('/home/claude/work/lightswitch/lightswitch.js',encoding='utf-8').read(); i=R.index(" guests:["); j=R.index(" tail:[380")
# where everybody stands in the paintings, looked at one by one: x and y of their feet, how big, where they hide, where their eyes show, 1 = in front of the furniture
G=''' guests:[
 ['bear','behind the sofa',478,905,470,466,985,486,690,0],
 ['heron','behind the curtain',120,1030,335,40,1040,87,739,1],
 ['otters','under the table',216,1122,292,216,1150,213,1063,1],
 ['hare','inside the clock',262,966,330,225,900,236,618,1],
 ['moose','in the wardrobe',890,958,470,905,930,850,470,1],
 ['hedgehog','under the rug',527,1196,262,550,1300,550,1194,1],
 ['goat','behind the plant',618,506,262,612,660,640,505,0],
 ['cat','on the bookcase',400,353,182,404,448,403,325,0],
 ['dog','behind the door',1000,1172,262,1172,1180,1078,1064,1],
 ['owl','under the lampshade',742,990,290,749,990,750,605,1],
 ['dormouse','in the log basket',921,986,320,925,1052,918,918,1],
 ['pig','in the hall with the cake',728,1268,330,1300,1230,1102,1062,1]
 ],
 // Name centers in the same order. The last tag travels in from the hall with the pig.
 tags:[[478,762],[112,886],[214,1146],[262,950],[884,800],[527,1216],[618,420],[400,376],[1000,1196],[742,1010],[921,1068],[728,1292]],
 order:[1,3,2,4,8,9,10,5,6,7,0,11],
'''
std('lightswitch','A surprise party, by text. People in the chat hide one at a time in a dark living room, each with something to shout, and then somebody sends the other link, which only says that it’s very dark in here and asks where the switch is. The address, the title and the picture give nothing away, and neither should whoever reads this. Click, and they all come up from behind the sofa in paper hats, except the dormouse, who has to be woken. For somebody who doesn’t like surprises the lamp comes up slowly and they whisper it. The paintings are by ChatGPT’s picture engine from descriptions by Claude. The names and what they shout travel in the link and nowhere else',
 mine=[("(()=>{\n'use strict'","(()=>{\n/*as is*/'use strict'"),(R[i:j],G),
  ("card:[561,1272,988,216]","card:[561,1312,940,162]"),
  # the painted clock keeps its door: the hare’s already out in front of it
  (" at(cx,cy);box('#312235',0,0,cw,ch,8,wood,6)\n box(yellow,cw*.5,0,5,ch*.8);o(yellow,cw*.5,ch*.8,cw*.26);pop()"," if(!art.lit){at(cx,cy);box('#312235',0,0,cw,ch,8,wood,6)\n box(yellow,cw*.5,0,5,ch*.8);o(yellow,cw*.5,ch*.8,cw*.26);pop()}"),
  ("function clockDoor(open){\n","function clockDoor(open){\n if(art.lit)return c.drawImage(flat.front,0,0)\n"),
  # who stands in front of whom: the table goes back over the heron’s legs and the hare’s
  (" for(let i=0;i<bag.length;i++)popUp(i,true)\n"," for(let i of P.order){\n  popUp(i,true)\n  if(i===1&&art.lit)c.drawImage(flat.front,0,40,124,1010,0,40,124,1010)\n  if(i===3&&art.lit){let [x,y,w,h]=P.desk;c.drawImage(flat.front,x-40,y-4,w+80,h+8,x-40,y-4,w+80,h+8)}\n }\n"),
  ("    // The curtain stays in front of the left wing.\n    c.beginPath();c.rect(P.curtain[0]-17,0,P.w,P.h);c.clip()","    if(!art.lit){c.beginPath();c.rect(P.curtain[0]-17,0,P.w,P.h);c.clip()}"),
  ("box('#081225',0,0,P.tile,P.tile)\n    c.globalCompositeOperation='destination-in'\n    o('#081225',","box('#03060d',0,0,P.tile,P.tile)\n    c.globalCompositeOperation='destination-in'\n    o('#03060d',"),
  ("line('#111a2d','0 -16Q-85 -28 -56 45Q-42 92 -107 75',24)\n line('#606880','-98 78l-11 -3',16)","line('#151c30','0 -16Q-85 -28 -56 45Q-42 92 -107 75',19)\n line('#4c5468','-98 78l-11 -3',13)"),
  # a lump in the rug, made of the rug
  (" ;[x,y,w]=P.rug;o('#302439',x,y,w,w*.47+3*sin(t*1.73))"," ;[x,y,w]=P.rug\n if(art.dark){\n  let b=w*.4+4*sin(t*1.73)\n  at();c.beginPath();c.ellipse(x,y,w,b,0,0,T);c.clip();c.drawImage(flat.dark,x-w/1.22,y-b/1.5,2*w/1.22,2*b/1.5,x-w,y-b*1.12,2*w,2*b)\n  let q=c.createRadialGradient(x-w*.22,y-b*.55,0,x,y,w)\n  q.addColorStop(0,'#8fb4ff30');q.addColorStop(.5,'#8fb4ff0a');q.addColorStop(1,'#00000090');box(q,x-w,y-b,2*w,2*b);pop()\n }else o('#302439',x,y,w,w*.47+3*sin(t*1.73))"),
  # quieter names and a quieter card
  (" box(bright?yellow:'#241d32',-w/2,-h/2,w,h,h*.42,cream,3)"," box(bright?yellow:'#24130de6',-w/2,-h/2,w,h,h*.5,bright?null:'#ffe2ad66',2)"),
  ("box('#19192df7',-w/2,-h/2,w,h,54,cream,5)","box('#1c0f0aeb',-w/2,-h/2,w,h,40,'#ffe2ad55',3)"),
  ("text(sub,0,-68,50,w-70,yellow)","text(sub,0,-54,38,w-70,yellow)"),
  ("text(q,0,27+(i-(rows.length-1)/2)*64,59,w-70,cream,true)","text(q,0,22+(i-(rows.length-1)/2)*48,rows.length>1?44:54,w-70,cream,true)")])
