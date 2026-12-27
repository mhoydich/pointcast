import sys; sys.path.insert(0,'/home/claude/work/house'); from house import std
std('dish','It never goes back empty. Somebody leaves a covered dish on a friend’s step; under the cloth is whatever they put there; and when the dish goes home it’s got three lemons in it, or a note, or a pair of socks. It never says anybody owes anything, whose turn it is or how long it’s been. After a loss it’s a plain white dish, and there’s no need to give the dish back',
 day='December 27, 2026', mine=[
 ("sound=soundtrack('film',x.q||!on)","sound=soundtrack('film',x.q)"),
 ('#lang{text-decoration:underline}','#lang{text-decoration:underline}:lang(es) #lang{display:none}'),
 ("  if(!mode||mode==='safe'||current.q||motion||drag)return\n","  if(current.q&&mode&&!stillArt&&whole(current)){stillArt=snapshot();redraw();return}\n  if(!mode||mode==='safe'||current.q||motion||drag)return\n"),
 ("function snapshot(){\n","// The plain dish waits a moment for its painting, then holds still.\nfunction whole(x){const {k,unit}=fillingInfo(x.food||'');return ['table','white',k,unit].every(n=>!names.includes(n)||pictures[n].complete)}\nfunction snapshot(){\n"),
 (" stillArt=x.q?(stillArt||snapshot()):null\n"," stillArt=x.q?(stillArt||(whole(x)?snapshot():null)):null\n if(x.q&&!stillArt)setTimeout(()=>{if(current.q&&!stillArt){stillArt=snapshot();redraw()}},3000)\n"),
 (" const alive=moves&&!motion&&"," if(current.q&&!stillArt)return frame(C.getContext('2d'),1000,840,()=>{})\n const alive=moves&&!motion&&"),
 ("const z=min(dx*.93/im.naturalWidth,dy*1.05/im.naturalHeight)","const z=min(dx*.93/im.naturalWidth,dy*(rows>1?1.45:1.05)/im.naturalHeight)"),
 ("   const r=floor(i/cols),across=min(cols,count-r*cols)\n   at(500+dx*(i%cols-(across-1)/2),383+dy*(r-(rows-1)/2),1,.09*sin(5*i))\n",
  "   const r=floor(i/cols),across=min(cols,count-r*cols),heap=rows>1?min(64,112/(rows-1)):0 // they stand on the bottom of the dish, the near ones in front\n   at(500+dx*(i%cols-(across-1)/2)+(rows>2?(r%2?.17:-.17)*dx:0),(rows>1?546:528)-heap*(rows-1-r)-h/2,1,.09*sin(5*i))\n   dot('#5c2a1140',0,h/2-4,w*.4,h*.09)\n"),
 ("   at(500+118*(i%4-(row===2?1:1.5)),309+row*82+8*sin(7*i),1,sin(i)*.9)","   at(500+118*(i%4-(row===2?1:1.5)),362+row*62+8*sin(7*i),1,sin(i)*.9)"),
 ("(()=>{\n'use strict'","(()=>{\n/*as is*/'use strict'"),('data[i]=min(.98,max(-.98,data[i]))*min(1','data[i]=Math.tanh(data[i]*2.4)*min(1')])
