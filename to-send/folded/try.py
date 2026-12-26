import sys,math; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
M="()=>{const r=document.querySelector('canvas').getBoundingClientRect();return [r.left,r.top,r.width,r.height]}"
def at(g,x,y): # a place on the panel, 0..360 by 0..180, found by reading the drawn paper back is not possible, so use the page's own numbers
    l,t,W,H=g.evaluate(M); s=min((W*2-30)/360,(H*2-38)/225)/2; return s
def scribble(k,g,n):
    l,t,W,H=g.evaluate(M); d=2; cw,ch=W*d,H*d; K=n; fold=K*180+168; top=K*180-12 if K else 0; start=top; s=min((cw-30)/360,(ch-38)/225); x0=(cw-s*360)/2; y0=max(14-s*start,(ch-s*(540+start))/2)
    P=lambda x,y:(l+(x0+x*s)/d,t+(y0+(K*180+y)*s)/d)
    if n==0: k.drag(g,[P(180+60*math.cos(a/10),80+50*math.sin(a/10)) for a in range(0,64)],step=9); k.drag(g,[P(152,120+i*3) for i in range(19)],step=9); k.drag(g,[P(208,120+i*3) for i in range(19)],step=9); k.drag(g,[P(160,70),P(162,72)]); k.drag(g,[P(200,70),P(202,72)])
    if n==1: k.drag(g,[P(150,4),P(140,40),P(110,80),P(120,130),P(131,176)],step=20); k.drag(g,[P(210,4),P(230,40),P(260,80),P(240,130),P(229,176)],step=20)
    if n==2: k.drag(g,[P(129,3),P(120,60),P(118,120),P(90,140)],step=20); k.drag(g,[P(231,3),P(240,60),P(238,120),P(270,140)],step=20)
info=lambda g:(g.locator('#intro').inner_text(),g.locator('#go').inner_text(),g.locator('#status').inner_text())
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/folded/',film=True,wait=1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),info(g)); g.locator('#go').tap(); g.wait_for_timeout(400); print(info(g),'|',g.locator('#idea').inner_text())
    scribble(k,g,0); g.wait_for_timeout(200); k.shot(g); print('ink left',round(g.evaluate("()=>document.getElementById('well').value"),2)); g.locator('#who').fill('juniper'); g.locator('#go').tap(); g.wait_for_timeout(380); k.shot(g); g.wait_for_timeout(700); print(info(g)); g.locator('#go').tap(); g.wait_for_timeout(300); l=k.copied(g); print('link',len(l),l[-6:]); g.close()
    g=k.new(l+'.',wait=1000); k.shot(g); print('second',info(g)); g.locator('#go').tap(); g.wait_for_timeout(400); scribble(k,g,1); g.wait_for_timeout(150); k.shot(g); g.locator('#who').fill('أمل'); g.locator('#go').tap(); g.wait_for_timeout(1000); print(info(g)); g.locator('#go').tap(); g.wait_for_timeout(300); m=k.copied(g); g.close()
    g=k.new(m,film=True,wait=1000); print('third',info(g),len(m)); g.locator('#go').tap(); g.wait_for_timeout(400); scribble(k,g,2); g.wait_for_timeout(150); k.shot(g); g.locator('#go').tap(); g.wait_for_timeout(700); k.shot(g); g.wait_for_timeout(1200); k.shot(g); print(info(g))
    if film: k.film(g,'#film',f'/home/claude/work/folded/v-{eng}.mp4','#status')
    g.locator('#go').tap(); g.wait_for_timeout(300); f=k.copied(g); print('finished link',len(f)); g.close()
    for name,u in (('finished',f),('cut short',f[:-9]),('nothing','/folded/you/')): q=k.new(u); print(name,info(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/folded/try-{eng}-{w}.jpg',560,9); k.b.close()
