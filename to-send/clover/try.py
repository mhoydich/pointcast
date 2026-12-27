import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
"""plays it like a person: drag until it comes into view, tap where it is. the test page hands out the field's positions, nothing else is changed"""
SRC=open('/home/claude/pointcast/public/clover/clover.js',encoding='utf-8').read()
A="const field=Array"; assert SRC.count(A)==1; SRC=SRC.replace(A,"const field=window.__field=Array"); A="function resize(){"; assert SRC.count(A)==1; SRC=SRC.replace(A,"window.__v=()=>({x,y,u,W,H,d,id,mode});function resize(){")
def tap(k,g,x,y):
    if k.eng=='chrome': k.touch(g,'Start',x,y); g.wait_for_timeout(60); k.touch(g,'End')
    else: g.mouse.move(x,y); g.mouse.down(); g.wait_for_timeout(60); g.mouse.up()
hint=lambda g:g.locator('#hint').inner_text()
at=lambda g,i:g.evaluate("i=>{const v=__v(),q=__field[i<0?v.id:i];return [((q.x-v.x)*v.u+v.W/2)/v.d,((q.y-v.y)*v.u+v.H/2)/v.d,v.mode]}",i)
def look(k,g):
    for n in range(14):
        x,y,_=at(g,-1)
        if 40<x<w-40 and 70<y<h-170: return n
        dx=max(-w*.6,min(w*.6,w/2-x)); dy=max(-h*.4,min(h*.4,h*.42-y)); s=(w/2-dx/2,h*.45-dy/2); k.drag(g,[(s[0]+dx*t/12,s[1]+dy*t/12) for t in range(13)],step=12); g.wait_for_timeout(120)
    return 'lost'
def page(k,u,**a):
    g=k.c.new_page(); g.close(); return k.new(u,**a)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); k.c.route('**/clover/clover.js',lambda r:r.fulfill(body=SRC,content_type='text/javascript'))
    g=k.new('/clover/',film=True,wait=1300); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),hint(g)); tap(k,g,w*.3,h*.4); g.wait_for_timeout(250); print('a wrong one:',hint(g)); print('drags to find it:',look(k,g)); k.shot(g); x,y,_=at(g,-1); tap(k,g,x,y); g.wait_for_timeout(700); k.shot(g); g.wait_for_timeout(2300); k.shot(g); print('found:',at(g,-1)[2],hint(g))
    g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); g.locator('#next').tap(); print('another line:',g.locator('textarea').input_value()); g.locator('textarea').fill('good luck tomorrow. they are lucky to be getting you.'); g.locator('#name').fill('sam'); g.locator('form button:not([type])').tap(); g.wait_for_timeout(300); print('hiding:',hint(g),'|',g.locator('#trail').inner_text())
    k.drag(g,[(w*.8-t*w*.05,h*.3+t*h*.015) for t in range(12)],step=12); g.wait_for_timeout(200); tap(k,g,w*.5,h*.4); g.wait_for_timeout(400); k.shot(g); print('hidden:',hint(g),at(g,-1))
    if film: k.film(g,'#film',f'/home/claude/work/clover/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l),l[-50:]); g.close()
    q=k.new(l+'.',wait=1300); k.shot(q); print('they open it:',hint(q),'| drags:',look(k,q)); x,y,_=at(q,-1); tap(k,q,x,y); q.wait_for_timeout(3000); k.shot(q); print('found:',hint(q))
    with q.expect_download() as d: q.locator('#keep').tap()
    d.value.save_as(f'/home/claude/work/clover/keep-{eng}.png'); q.wait_for_timeout(200); print('kept:',q.locator('#keep').inner_text(),Image.open(f'/home/claude/work/clover/keep-{eng}.png').size); q.close()
    q=k.new(l,wait=700); q.locator('#trail').tap(); n=0
    while 'very warm' not in hint(q) and n<20:
        t=hint(q); b=q.evaluate("()=>{const v=__v();return [Math.floor(v.id%24/4)-Math.floor(v.x/4),Math.floor(v.id/96)-Math.floor(v.y/4)]}"); q.locator('nav button').nth(3 if b[0]>0 else 0 if b[0]<0 else 2 if b[1]>0 else 1).tap(); q.wait_for_timeout(120); n+=1
    print('warmer, by buttons:',n,hint(q)); q.locator('nav button').nth(4).tap(); q.wait_for_timeout(2700); print('   picked:',hint(q)); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/clover/you/')): q=k.new(u,wait=700); print(name,hint(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/clover/try-{eng}-{w}.jpg',560,10); k.b.close()
