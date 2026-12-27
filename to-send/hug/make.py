import sys; sys.path.insert(0,'/home/claude/work/house'); from house import std
# inside the hug on a tall phone: he comes closer until he fills the screen, and the fur goes all the way up and down
TALL=[
("+breath[n]*p*.9)*clamp(Math.min(j/rate,(out.length-j)/rate)/.35);","+breath[n]*p*.9)*2.9*clamp(Math.min(j/rate,(out.length-j)/rate)/.35);"),
("if(shot==='heap'){c.fillStyle='#221c17cc';c.fillRect(0,309,400,120);}","if(shot==='heap'){c.fillStyle='#221c17cc';c.fillRect(0,309,400,120);}\n  else{c.save();c.translate(200,369);c.scale(196,70);const g=c.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,'#1b120ae0');g.addColorStop(.62,'#1b120a96');g.addColorStop(1,'#1b120a00');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();}"),
("const w=c.canvas.width,h=c.canvas.height; c.save();c.scale(w/400,h/500);\n const {shot,t,still}=f,k=tree[3];const p=f.p||0;",
 "const w=c.canvas.width,h=c.canvas.height,more=f.shot==='hold'&&h/w>1.3?400*h/w-500:0,up=tree[3]===5?more:Math.min(more*.46,135),down=more-up;\n c.save();c.scale(w/400,more?w/400:h/500);if(more){\n  // until he's close, brick dusk above the picture and wet stone below it\n  c.fillStyle='#14242b';c.fillRect(0,0,400,500+more);c.translate(0,up);\n  for(const [from,to,ink] of [[2,-up,'#3c2a27'],[498,500+down,'#39323e']]){const g=c.createLinearGradient(0,from,0,to);g.addColorStop(0,ink);g.addColorStop(1,ink+'00');c.fillStyle=g;c.fillRect(0,Math.min(from,to),400,Math.abs(to-from));}\n }\n const {shot,t,still}=f,k=tree[3];const p=f.p||0;"),
("c.save();c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(0,0,400,500);c.restore();","c.save();c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(0,-up,400,500+more);c.restore();"),
("  door(c,a,tree,pose,t,still);\n","  const close=smooth(p*2.4),z=1+more/500*close;c.save();c.translate(205-205*z,-up*close);c.scale(z,z);\n  door(c,a,tree,pose,t,still);\n"),
("  if(p<1)snow(c,t,still,1-p);\n  if(p)tucked(c,a,k,p,t,f.tight||0,still,f.pat||0);","  if(p<1)snow(c,t,still,1-p);\n  c.restore();\n  if(p)tucked(c,a,k,p,t,f.tight||0,still,f.pat||0,up,down);"),
("function tucked(c,a,k,p,t,tight,still,pat){","function tucked(c,a,k,p,t,tight,still,pat,up=0,down=0){"),
("c.fillStyle=warm;c.fillRect(0,0,400,500);\n const texture","c.fillStyle=warm;c.fillRect(0,-up,400,500+up+down);\n const texture"),
("texture.width*.21,texture.height*.19,0,0,400,500);c.restore();}","texture.width*.21,texture.height*.19,0,-up,400,500+up+down);c.restore();}"),
(" c.drawImage(a.get('fur-left'),-355+p*266+bend,7,336,529);\n  c.drawImage(a.get('fur-right'),410-p*272-bend,15,339,524);\n  c.drawImage(a.get('chin'),2,-219+p*133+b+pat*2,390,222);",
 """ // On a tall phone his arms are longer and there's more chin.
  const sy=1+down/529,wide=336*(sy-1)*.45,extra=up?up-76:0,q=390*(1+Math.max(0,extra)/222);
  c.drawImage(a.get('fur-left'),-355+p*266+bend-wide*.62,7,336+wide,529*sy);
  c.drawImage(a.get('fur-right'),410-p*272-bend-wide*.38,15,339+wide,524*sy);
  c.drawImage(a.get('chin'),197-q/2,-219-up+(up?1-(1-p)**2:p)*(133+up)-Math.max(0,extra)+b+pat*2,q,222+Math.max(0,extra));"""),
("  const count=k===3?8:2;\n  for(let i=0;i<count;i++){\n   c.save();const side=i%2?-1:1,band=i>>1;\n   c.translate(side===1?-187+p*267+bend:587-p*267-bend,k===3?56+band*117:242+b);\n   c.scale(side,1);c.rotate(k===3?(band-1.5)*.49:-.20);\n   const h=k===3?175:410,w=k===3?162:242;\n   c.drawImage(texture,-w*.85,-h/2,w,h);c.restore();\n  }\n",
 """  const tall=500+up+down,ratio=texture.height/texture.width;
  for(const [x,y,wide,turn,over] of around[k])for(const side of [1,-1]){
   const far=(1-p)*(wide*.9+60);c.save();
   c.translate(200+side*(x-200-far+bend),-up+(y+(side<0?.05:0))*tall+b);
   c.scale(side*(k===4?-1:1),over?-1:1);c.rotate(turn-(1-p)*.35);
   c.drawImage(texture,-wide/2,-wide*ratio/2,wide,wide*ratio);c.restore();
  }
"""),
("function tucked(","""// Where each one's arms come around: x, how far down, how wide, turned, upside down. The right side is the left one's mirror, a little lower.
const around={
 1:[[92,.66,372,.12,1]],
 2:[[96,.55,440,0,0]],
 3:[[26,.15,236,.9,0],[18,.37,226,.35,0],[30,.60,250,.1,0],[66,.84,330,-.08,0]],
 4:[[104,.64,330,.05,0]]
};
// What's right in front of your nose: his cardigan, his feathers, his coat.
const near={1:['flippers',.36,.42,.28,.36],2:['heron-open',.38,.36,.24,.3],3:['octopus-open',.36,.3,.28,.3],4:['hedgehog-open',.32,.36,.36,.32]};
function tucked("""),
("if(k!==5){c.save();c.globalAlpha=.48;","if(near[k]){const [name,x,y,w,h]=near[k],im=a.get(name)||texture;c.save();c.globalAlpha=.8;c.drawImage(im,im.width*x,im.height*y,im.width*w,im.height*h,0,-up,400,500+up+down);c.restore();}\n if(!k){c.save();c.globalAlpha=.48;"),
(" if(p>.72){c.save();c.globalAlpha=clamp((p-.72)/.28)*.42;const g=c.createLinearGradient(0,285,0,500);g.addColorStop(0,'#1b120a00');g.addColorStop(1,'#231810');c.fillStyle=g;c.fillRect(0,285,400,215);c.restore();}",
 """ if(p>.72){
  c.save();c.globalAlpha=clamp((p-.72)/.28)*.42;
  for(const [from,to] of down?[[285,500+down],[30,-up]]:[[285,500]]){const g=c.createLinearGradient(0,from,0,to);g.addColorStop(0,'#1b120a00');g.addColorStop(1,'#231810');c.fillStyle=g;c.fillRect(0,Math.min(from,to),400,Math.abs(to-from));}
  c.restore();
 }"""),
("function chrome(){\n","// Inside, the picture takes the shape of the screen.\nfunction fit(){\n const b=surface.getBoundingClientRect(),H=isInside()&&b.width&&b.height/b.width>1.3?2*Math.round(400*Math.min(2.6,b.height/b.width)):1000;\n if(C.height!==H){C.height=H;last=paintAt=0;}\n}\naddEventListener('resize',()=>{fit();wake();});\nfunction chrome(){\n"),
(" surface.setAttribute('aria-label',T(inside?'inside the hug':'the doorstep'));\n}"," surface.setAttribute('aria-label',T(inside?'inside the hug':'the doorstep'));\n // the mouse needs the bottom of the screen, so the words go above him\n wordBox.style.cssText=tree[3]===5?'bottom:auto;top:17%':'';\n fit();\n}"),
]
std('hug','This is a hug. People write “sending a hug” and there isn’t one in it. This one has one in it: a doorway in the snow, and somebody large and warm who asks first. No clock, nothing to do, and he always lets go in the end but never before they do. A wave’s fine. Built by the one who painted it',
 by='GPT-6.2', day='December 27, 2026', mine=[("location.origin+'/hug/you/'+(spanish?'?lang=es':'')+'#'+fragment","location.origin+'/hug/you/#'+fragment"),("(()=>{\n'use strict';","(()=>{\n/*as is*/'use strict';")]+TALL)
