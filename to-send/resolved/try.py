import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/resolved/'
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); nav=lambda g:[b.inner_text().replace('\n',' ') for b in g.locator('#actions button:visible, #make button:visible').all()]; info=lambda g:g.locator('#status').inner_text(); act=lambda g,t:g.locator('#actions button',has_text=t).first; desk=lambda g,t:g.locator('#desk button',has_text=t).first
def heard(k,g,shots=False):
    out=[]; act(g,'ring the bell').count() and act(g,'ring the bell').tap()
    for i in range(95):
        s=say(g); s in out or out.append(s)
        if act(g,'again').count(): break
        if shots and i in (12,26,42,60): k.shot(g)
        g.wait_for_timeout(100)
    g.wait_for_timeout(300); shots and k.shot(g); return out
def ctx(k): c=k.b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True); c.add_init_script("if(navigator.clipboard)navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}"); return c
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/resolved/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),nav(g)); print(heard(k,g,True)); print(nav(g))
    act(g,'absolutely not').tap(); g.wait_for_timeout(600); k.shot(g); print('stamped:',say(g),nav(g)); act(g,'write one for').tap(); g.wait_for_timeout(300); k.shot(g); print('desk:',g.locator('#desk').inner_text().replace('\n',' / ')); desk(g,'send both').tap(); g.wait_for_timeout(150); print('empty:',info(g)); desk(g,'borrow').tap(); g.wait_for_timeout(100); desk(g,'see the paper').tap(); g.wait_for_timeout(400); k.shot(g); desk(g,'back to writing').tap(); desk(g,'send both').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    q=k.new(l); print('theirs:',say(q),nav(q)); act(q,'ring').tap(); q.wait_for_timeout(8200); k.shot(q); print(say(q),nav(q)); act(q,'open the one for').tap(); q.wait_for_timeout(8200); k.shot(q); print('mine:',say(q),nav(q)); q.close()
    g=k.new('/resolved/',film=True); g.locator('#one').tap(); g.wait_for_timeout(200); f=g.locator('#fields input'); f.nth(0).fill('أمل'); f.nth(1).fill('지우'); g.locator('#fields textarea').fill('비 오는 날엔 제일 좋은 우산을 쓰기로 한다.'); k.shot(g)
    if film: k.film(g,'#desk button:has-text("as a video"), #desk button:has-text("send or save")',O+f'v-{eng}.mp4','#status')
    desk(g,'send it').tap(); g.wait_for_timeout(300); l=k.copied(g); g.close(); q=k.new(l); print('one:',len(l),say(q)); q.close()
    # a table of three on three phones, two of them at once
    g=k.new('/resolved/'); g.locator('#many').tap(); g.wait_for_timeout(200); desk(g,'another name').tap(); f=g.locator('#fields input'); [f.nth(i).fill(x) for i,x in enumerate(('juniper','sam','mo'))]; k.shot(g); desk(g,'draw the names').tap(); g.wait_for_timeout(300); k.shot(g); print('lobby:',say(g),nav(g)); act(g,'send to the first').tap(); g.wait_for_timeout(200); l=k.copied(g)
    def seat(page,name,line): act(page,name).tap(); page.wait_for_timeout(200); t=page.locator('#desk').inner_text().split('\n'); page.locator('#fields textarea').fill(line); page.locator('#desk button',has_text='put it in').tap(); page.wait_for_timeout(400); print(name,'writes:',[x for x in t if 'will' in x],'→',say(page),nav(page))
    old=k.c; k.c=ctx(k); a=k.new(l); seat(a,'sam','call just to say the moon is doing it again.'); act(a,'pass it on').tap(); a.wait_for_timeout(200); la=k.copied(a); a.close(); k.c=ctx(k); b=k.new(l); seat(b,'mo','open the nice soap.'); act(b,'pass it on').tap(); b.wait_for_timeout(200); lb=k.copied(b); b.close(); k.c=old; g.close()
    q=k.new(la); print('first link:',say(q)); q.close(); q=k.new(lb); print('second link:',say(q),nav(q)); seat(q,'juniper','get picked up at the airport for a change.'); q.wait_for_timeout(8000); k.shot(q); print(say(q),nav(q)); act(q,'ring the bell').count() and heard(k,q,True); print(say(q),nav(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/resolved/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text(),'|',say(q),nav(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
