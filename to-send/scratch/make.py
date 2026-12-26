import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build
build('scratch','a card to scratch','A card you scratch with a coin to find out somebody’s news',
 'A printed card with a red and blue suitcase on it. A coin is scratching the silver off the middle, and there are words underneath.',
 {'':('scratch to find out','write your news under the silver and send it. they have to scratch it off to find out.'),'you/':('somebody has news for you','it’s under the silver. scratch it off to find out.')},
 mine=[("// Scratch to find out. Astra for pointcast.xyz/scratch/\n",""),("onhashchange=load;onresize=layout;load()","window.onhashchange=load;window.onresize=layout;load()"),
 (" if(q.pen&&d<2)return\n stroke(q,x,y,t,force)"," if(q.pen&&d<2)return\n if(d>2)swipe=true // letting go of a mouse after a scratch isn't a tap\n stroke(q,x,y,t,force)"),
 (" n=min(n,194/rows.length)\n",""" if(rows.length>1&&n>=28)for(let w=440;w>150;w-=12){ // lines of about the same length, never one word alone
 let fit=['']
 for(let v of t.trim().split(/\\s+/)){let j=fit.length-1,s=(fit[j]+' '+v).trim();if(fit[j]&&c.measureText(s).width>w)fit.push(v);else fit[j]=s}
 if(fit.length>rows.length||fit.some(s=>c.measureText(s).width>w))break
 rows=fit
 }
 n=min(n,194/rows.length)
""")])
