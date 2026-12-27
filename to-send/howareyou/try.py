import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text(); info=lambda g:g.locator('#status').inner_text(); care=lambda g:g.locator('#care').inner_text() if g.locator('#care').is_visible() else ''
vals=lambda g:[(x.get_attribute('aria-label'),x.get_attribute('aria-valuetext')) for x in g.locator('section input').all()]
def dial(k,g,i,fx,fy,tx,ty): b=g.locator('section input').nth(i).bounding_box(); P=lambda x,y:(b['x']+x*b['width'],b['y']+y*b['height']); k.drag(g,[P(fx+(tx-fx)*j/8,fy+(ty-fy)*j/8) for j in range(9)],hold=30); g.wait_for_timeout(60)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/howareyou/',film=True); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),repr(say(g)),vals(g)); before=vals(g)
    dial(k,g,0,.5,.2,.85,.4); dial(k,g,1,.2,.4,.6,.62); dial(k,g,2,.5,.6,.5,.25); dial(k,g,3,.7,.6,.7,.2); dial(k,g,4,.5,.4,.78,.4); dial(k,g,5,.5,.12,.8,.3); k.shot(g); print('turned',sum(a!=b for a,b in zip(before,vals(g))),'of 6',vals(g))
    g.locator('#choose').tap(); g.wait_for_timeout(250); D=g.locator('dialog[aria-label="choose six"]'); D.locator('select').nth(5).select_option(label='the weather in here'); D.locator('select').nth(0).select_option(label='room for pie'); k.shot(g); D.locator('button').tap(); g.wait_for_timeout(250); k.shot(g); print('new ones',vals(g))
    N,W=g.locator('footer input:not(#link)').nth(0),g.locator('footer input:not(#link)').nth(1); N.fill('jo')
    for t in ("i can’t go on","work is killing me","better than tuesday."): W.fill(t); g.wait_for_timeout(120); print(f'  {t!r}:',care(g)[:120],'| send',g.locator('#send').is_visible(),'film',g.locator('#film').is_visible()); (t.startswith('i can') and k.shot(g))
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.locator('#read').tap(); g.wait_for_timeout(200); print(g.locator('#bigger p').inner_text().replace('\n',' / ')); (g.wait_for_timeout(450),g.locator('#bigger button').tap())
    if film: k.film(g,'#film',f'/home/claude/work/howareyou/one-{eng}.mp4','#status')
    g.close(); q=k.new(l,film=True); k.shot(q); print('there:',repr(say(q)),'go shown',q.locator('#go').is_visible()); q.locator('#power').tap(force=True); q.wait_for_timeout(1500); k.shot(q); q.wait_for_timeout(2300); k.shot(q); print(repr(say(q))); q.wait_for_timeout(2300); k.shot(q); q.wait_for_timeout(1000); print('mine now:',repr(say(q)),vals(q))
    for i,(a,b) in enumerate((((.5,.2),(.3,.25)),((.2,.4),(.4,.62)),((.5,.6),(.5,.5)),((.7,.3),(.7,.6)),((.5,.4),(.35,.4)),((.5,.12),(.5,.12)))): dial(k,q,i,*a,*b)
    q.wait_for_timeout(700); k.shot(q); q.wait_for_timeout(2600); k.shot(q); print('both:',repr(say(q)),'| go',q.locator('#go').inner_text()); q.locator('footer input:not(#link)').nth(0).fill('sam'); q.locator('#send').tap(); q.wait_for_timeout(300); l2=k.copied(q); print(len(l2))
    if film: k.film(q,'#film',f'/home/claude/work/howareyou/two-{eng}.mp4','#status')
    q.close(); q=k.new(l2); print('back:',repr(say(q))); q.locator('#power').tap(force=True); q.wait_for_timeout(9800); k.shot(q); print(repr(say(q)),'| footer',q.locator('footer').is_visible()); q.close()
    I=[0,1,2,3,4,5]
    for a in ([I,['أمل','تعبانة قليلا، تعال.',[2,3,10,4,1,0]],['سام','أنا في الطريق',[2,5,10,1,1,2]]],[I,['지우','커피가 필요해',[0]*6]],[[12,13,15,17,19,20],['W'*20,'W'*60,[99,99,99,50,3,0]],['M'*20,'M'*60,[99,1,2,50,3,0]]],[I,['sam','i don’t want to be here anymore',[1,0,2,0,1,0]]]):
        q=k.new('/howareyou/',wait=100); u=q.evaluate("v=>location.origin+'/howareyou/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=600); q.locator('#power').tap(force=True); q.wait_for_timeout(9800 if len(a)>2 else 7400); k.shot(q); print(len(u),repr(say(q))[:150],'| care:',care(q)[:90]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/howareyou/you/')): q=k.new(x,wait=600); print(name,repr(say(q))); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/howareyou/try-{eng}-{w}.jpg',600,9); k.b.close()
