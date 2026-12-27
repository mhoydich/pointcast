import sys; sys.path.insert(0,'/home/claude/work/house'); from house import std
std('birds','Put a bird on the wire. Five telephone wires after sunset. Everybody in the chat draws a bird with a finger and puts it somewhere, and what nobody’s told is that five wires is a stave: when the wind comes along, each one sings as it goes past, high wire, low wire, and it’s a tune those people made by accident. Drawings come back exactly as they went in, on every phone. No score, no best, and nobody hears who hasn’t drawn one',
 day='December 27, 2026', mine=[("(()=>{\n'use strict'","(()=>{\n/*as is*/'use strict'"),
  # the two evenings as they were painted. the one drawn on the phone is there until they come
  ("let skyline\nfunction twilight(h,night){","let skyline\nconst painted=['mint','moon'].map(n=>{let i=new Image();i.done=new Promise(r=>{i.onload=()=>{skyline=null;r();try{refresh()}catch{}};i.onerror=r});i.src='/birds/'+n+'.webp';return i}),skies=Promise.race([Promise.all(painted.map(i=>i.done)),new Promise(r=>setTimeout(r,9000))])\nfunction twilight(h,night){"),
  (" skyline={h,night,pic}\n return pic"," let p=painted[night?1:0],pw=p.naturalWidth,ph=p.naturalHeight\n if(pw){\n  let a=1000/pw,b=h/ph\n  if(b/a<.8||b/a>1.25)a=b=max(a,b)\n  g.save();g.translate(1000,0);g.scale(-1,1);g.drawImage(p,(1000-pw*a)*.75,h-ph*b,pw*a,ph*b);g.restore()\n }\n skyline={h,night,pic}\n return pic"),
  # a few birds have room to be bigger. a crowd sits closer
  ("   a[i].X=min(last,max(62,x/n))+gap*i;a[i].z=min(1,gap/87)\n  }\n }\n return all\n","   a[i].X=min(last,max(62,x/n))+gap*i;a[i].z=min(1,gap/87)\n  }\n }\n for(let [b,d] of all.filter(b=>!b.pole).map((b,i,a)=>[b,min(...a.filter(o=>o!==b&&abs(o.row-b.row)<2).map(o=>abs(o.X-b.X)*(o.row===b.row?1:1.15)+(o.row===b.row?0:26)),300)]))b.z*=min(1.6,max(1,d/98))\n return all\n"),
  ("z:min(1,770/max(1,n-1)/98)","z:min(1.6,770/max(1,n-1)/98)"),
  ("const ready=fonts.then(()=>{","const ready=Promise.all([fonts,skies]).then(()=>{"),
  ("await Promise.race([fonts,new Promise(r=>setTimeout(r,2500))])","await Promise.race([Promise.all([fonts,skies]),new Promise(r=>setTimeout(r,2500))])")])
