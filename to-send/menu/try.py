import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/menu/'
say=lambda g:(g.locator('#bad').inner_text()+' '+g.locator('#say').inner_text()).replace('\n',' ').strip(); btns=lambda g:[(b.get_attribute('aria-label') or b.inner_text()) for b in g.locator('section button:visible, #share button:visible').all()]; info=lambda g:g.locator('#status').inner_text(); marks=lambda g:[b.get_attribute('aria-label') for b in g.locator('#marks button').all()]
def mark(g,t): g.locator('#marks button[aria-label*="%s"]'%t).first.tap(); g.wait_for_timeout(700)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/menu/',wait=2200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),btns(g),marks(g)[:4])
    for i in range(4):
        if not g.locator('#mind:visible').count(): break
        g.locator('#mind').tap(); g.wait_for_timeout(1300); k.shot(g); print('i don’t mind',i+1,':',say(g))
    g.locator('#read').tap(); g.wait_for_timeout(700); print('big:',repr(g.locator('#bigger p').inner_text()[:220])); g.locator('#bigger button').tap(); g.wait_for_timeout(200); g.close()
    g=k.new('/menu/',film=True,wait=2200); g.locator('#make').tap(); g.wait_for_timeout(400); print(g.locator('#people option').all_inner_texts(),[i.get_attribute('placeholder') for i in g.locator('#items input').all()]); g.locator('#people').select_option(index=1); I=g.locator('#items input')
    for i,t in enumerate(['the noodle place','tacos on the corner','toast at home','국수집']): I.nth(i).fill(t)
    k.shot(g); g.locator('#first').tap(); g.wait_for_timeout(1500); print('at the table:',say(g),marks(g)); k.shot(g); m=marks(g); mark(g,'toast at home') ; k.shot(g); print(say(g),marks(g)[4:6]); g.locator('#pass').tap(); g.wait_for_timeout(300); print('no name:',say(g)); g.locator('#name').fill('juniper'); g.locator('#pass').tap(); g.wait_for_timeout(900); print('passed:',say(g),btns(g))
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    for who,x in (('أمل','noodle'),('sam','tacos')):
        q=k.new(l,wait=2300); k.shot(q); print(who,'sees:',say(q),btns(q)); a=marks(q); print('   ',a[:2])
        for t in [y for y in a if x in y and ('circle' in y or 'love' in y)][:1]: q.locator(f'#marks button[aria-label="{t}"]').tap(); q.wait_for_timeout(700)
        q.locator('#name').fill(who); k.shot(q); q.locator('#pass').tap(); q.wait_for_timeout(1000); print('   ',say(q),btns(q)); 
        if who=='sam': break
        q.locator('#send').tap(); q.wait_for_timeout(300); l=k.copied(q); q.close()
    for _ in range(120):
        if q.locator('#end:visible').count(): break
        q.wait_for_timeout(200)
    q.wait_for_timeout(900); k.shot(q); print('the lid:',say(q),btns(q)); q.locator('#time').fill('8:15'); q.wait_for_timeout(200)
    if q.locator('#send:visible').count(): q.locator('#send').tap(); q.wait_for_timeout(300); l2=k.copied(q); print(len(l2)); r=k.new(l2,wait=2000); print('everybody:',say(r),btns(r)); r.locator('#skip').count() and r.locator('#skip:visible').count() and r.locator('#skip').tap(); r.wait_for_timeout(4500); k.shot(r); print(say(r),r.locator('#time').input_value()); r.close()
    q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/menu/you/')): q=k.new(x,wait=900); print(name,say(q),btns(q)[:3]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
