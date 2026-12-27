import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/snooze/'
say=lambda g:(g.locator('#when').inner_text()+' / '+g.locator('#say').inner_text()).replace('\n',' '); nav=lambda g:[b.inner_text() for b in g.locator('nav button:visible, #make:visible').all()]; info=lambda g:g.locator('#status').inner_text()
def night(k,g,shots=False):
    out=[]; g.locator('#go').tap(); g.wait_for_timeout(900)
    for i in range(6):
        out.append(say(g)); shots and k.shot(g); g.locator('#go').tap(); g.wait_for_timeout(2100)
    g.wait_for_timeout(700); shots and k.shot(g); out.append(say(g))
    for _ in range(80):
        if 'again' in nav(g) or 'reply' in nav(g): break
        g.wait_for_timeout(100)
    g.wait_for_timeout(900); k.shot(g); out.append(say(g)); return out
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/snooze/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),nav(g)); [print('  ',x) for x in night(k,g,True)]; print('end:',nav(g),'|',g.locator('#warning').inner_text()); g.locator('#words').tap(); g.wait_for_timeout(700); print('big:',repr(g.locator('#bigger p').inner_text()[:200])); g.locator('#bigger button').tap(); g.wait_for_timeout(200); g.close()
    g=k.new('/snooze/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); print(len(g.locator('#time option').all()),g.locator('#why option').all_inner_texts(),[i.input_value() for i in g.locator('#lines input').all()],g.locator('#last').input_value())
    g.locator('#last').fill(''); g.locator('#send').tap(); g.wait_for_timeout(200); print('empty:',info(g)); g.locator('#last').fill('one of us has to go to the airport. it’s you.'); g.locator('#to').fill('Mariam'); g.locator('#from').fill('أمل'); g.locator('#time').select_option(index=0); g.locator('#why').select_option(index=4); g.locator('#lines input').first.fill('the taxi’s called george.'); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); q=k.new(l); k.shot(q); print('theirs:',say(q),nav(q)); [print('  ',x) for x in night(k,q)]; print(nav(q)); q.locator('#reply').tap(); q.wait_for_timeout(300); k.shot(q); r=q.locator('#answers button'); print(r.all_inner_texts()); r.nth(3).tap(); q.wait_for_timeout(300); l2=k.copied(q); q.close()
    q=k.new(l2); k.shot(q); print('reply:',len(l2),say(q),nav(q)); q.close()
    for a in (['지우','민',480,3,'커피는 아래층에 있어.','','','','','일어나야 해. 시계가 피곤하대.'],['W'*16,'W'*16,720,0]+['W'*36]*5+['W'*48]):
        q=k.new('/snooze/',wait=200); u=q.evaluate("v=>location.origin+'/snooze/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u); print(len(u),q.locator('#bad').inner_text(),say(q)); q.locator('#go').tap(); q.wait_for_timeout(900); k.shot(q); print('  ',say(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/snooze/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text(),'|',say(q),nav(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
