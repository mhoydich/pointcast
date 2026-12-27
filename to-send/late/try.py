import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import datetime as dt
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/late/'
T=lambda g,s:g.locator(s).inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).is_visible() else ''
say=lambda g:T(g,'h1')+' / '+T(g,'#say'); nav=lambda g:[b.inner_text() for b in g.locator('#actions button:visible, #make:visible').all()]; info=lambda g:(T(g,'#problem'))+T(g,'#status'); act=lambda g,t:g.locator('#actions button',has_text=t).first
log=lambda g:g.locator('#book').inner_text().replace('\n',' / ')
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/late/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),nav(g)); g.wait_for_timeout(1600); act(g,'lettuce').tap(); g.wait_for_timeout(700); k.shot(g); act(g,'logbook').tap(); g.wait_for_timeout(300); k.shot(g); print('log:',log(g)[:900]); g.locator('#shut').tap(); g.wait_for_timeout(200); print('back:',say(g),nav(g)); act(g,'open the letter').tap(); g.wait_for_timeout(1300); k.shot(g); print(say(g),nav(g)); g.wait_for_timeout(2800); k.shot(g); print(say(g),nav(g)); act(g,'answer').count() and act(g,'answer').tap(); act(g,'word back').count() and act(g,'word back').tap(); g.wait_for_timeout(300); k.shot(g); print(say(g),nav(g)); act(g,'glad you wrote').tap(); act(g,'send my reply').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    q=k.new(l); print('the answer:',say(q),nav(q)); act(q,'open the letter').tap(); q.wait_for_timeout(4200); k.shot(q); print(say(q),nav(q)); q.close()
    g=k.new('/late/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); g.locator('#send').tap(); print('empty:',info(g)); g.locator('#to').fill('juniper'); g.locator('#from').fill('mo'); D=lambda n:(dt.date.today()-dt.timedelta(days=n)).isoformat(); L={}
    for n,kind,line in ((4,'thank you','for the lift, and for not mentioning the map.'),(1,'sorry','about the soup.'),(546,'a reply','yes. to all of it. sorry about the delay.'),(3600,'something else','i still have your umbrella.'),(0,'congratulations','you did it.'),(21,'happy birthday','there was going to be cake. there still could be.')):
        g.locator('#kind').select_option(label=kind); g.locator('#date').fill(D(n)); g.locator('#desk textarea').fill(line); g.wait_for_timeout(100); hint=g.locator('#hint').inner_text(); g.locator('#send').tap(); g.wait_for_timeout(250); L[n]=k.copied(g); print(n,hint,'|',info(g))
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#kind').select_option(label='in sympathy'); g.wait_for_timeout(100); print('kept apart:',repr(g.locator('#desk textarea').input_value())); g.locator('#desk textarea').fill('i think about her laugh every time i pass the bakery.'); print('loss:',g.locator('#hint').inner_text(),g.locator('#date').is_visible()); k.shot(g); g.locator('#send').tap(); g.wait_for_timeout(250); L['loss']=k.copied(g)
    if film: k.film(g,'#film',O+f'v-{eng}-loss.mp4','#status')
    g.close()
    for n in (4,1,546,3600,0,21):
        q=k.new(L[n]); print(n,say(q),nav(q)); act(q,'logbook').tap(); q.wait_for_timeout(300); n in (546,3600) and k.shot(q); print('    ',log(q)[:1500]); q.locator('#shut').tap(); q.wait_for_timeout(200); 
        if n==21: act(q,'open the letter').tap(); q.wait_for_timeout(4200); k.shot(q); act(q,'word back').count() and act(q,'word back').tap(); q.wait_for_timeout(200); print('    ',say(q),nav(q))
        q.close()
    q=k.new(L['loss']); q.wait_for_timeout(1500); k.shot(q); print('loss:',say(q),nav(q),q.locator('#sound').is_visible()); act(q,'open the letter').tap(); q.wait_for_timeout(4300); k.shot(q); print(say(q),nav(q)); act(q,'word back').count() and act(q,'word back').tap(); q.wait_for_timeout(200); k.shot(q); print(say(q),nav(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/late/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text(),'|',say(q),nav(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
