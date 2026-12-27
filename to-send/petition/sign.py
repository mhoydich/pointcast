"""somebody starts one, two people sign the same link at once, and both copies come back"""
import sys,math; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; pre='/es' if 'es' in sys.argv else ''; O='/home/claude/work/petition/'
vis=lambda g:' | '.join(g.evaluate("[...document.querySelectorAll('button,input,select,textarea,summary')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className||b.tagName)+':'+((b.textContent||b.placeholder||b.getAttribute('aria-label')||'').trim().slice(0,24))).slice(0,34)"))
body=lambda g,s='#copy':g.locator(s).inner_text().replace('\n',' / ')[:420]
def tap(g,s,ms=500): e=g.locator(s).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
def btn(g,t,ms=500,scope='dialog[open] button, #bar button, #actions button'): e=g.locator(scope).filter(has_text=t,visible=True).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new('/petition/',wait=1200); btn(a,'make one',700)
    a.locator('#f-request').fill('move monday to the afternoon.'); a.locator('#f-office').select_option(index=1); k.shot(a); btn(a,'sign it first',800); 
    def mark(g,how,name,why):
        if how=='draw':
            b=g.locator('dialog[open] canvas').first.bounding_box(); k.drag(g,[(b['x']+b['width']*(.2+.05*i),b['y']+b['height']*(.5+.25*math.sin(i*1.1))) for i in range(13)]+[(b['x']+b['width']*.8,b['y']+b['height']*.5)]*3,20,16); g.wait_for_timeout(500)
        else: btn(g,how,400)
        g.locator('#f-name').fill(name); g.locator('#f-reason').fill(why); k.shot(g); btn(g,'put it on the scroll',1200)
    def link(g):
        btn(g,'send',700); return k.copied(g)
    mark(a,'paw print','sam','i’m not ready.'); print('A',body(a)); print('  ',vis(a)); L=link(a); print(len(L),L[:60]); k.shot(a)
    if 'film' in sys.argv: print(k.film(a,'#film',O+f'v-{eng}.mp4','#status') if a.locator('#film').count() else 'no film button here')
    kb=k.other(); kb.S=k.S; kc=k.other(); kc.S=k.S
    b=kb.new(L,wait=1500); print('B',body(b)); print('  ',vis(b)); k.shot(b); btn(b,'sign',700); mark(b,'draw','mo','mondays happened to me too.'); LB=link(b); print('B link',len(LB))
    c=kc.new(L,wait=1500); btn(c,'sign',700); mark(c,'potato print','지우','the potato agrees.'); LC=link(c); print('C link',len(LC))
    # sam opens mo's copy on the phone that made it, then 지우's
    d=k.new(LB,wait=1800); print('D1',body(d)); d2=k.new(LC,wait=1800); print('D2',body(d2)); print('  ',vis(d2)); k.shot(d2)
    # and somebody new, who has only the two links, joins them by hand
    ke=k.other(); ke.S=k.S; e=ke.new(LC,wait=1500); print('E1',body(e)[-140:]); print('  ',vis(e)); 
    if not e.locator('button').filter(has_text='join two copies',visible=True).count(): btn(e,'more',500)
    btn(e,'join two copies',600,'button'); print('  ',vis(e)); t=e.locator('dialog[open] textarea, dialog[open] input').first; t.fill(LB); k.shot(e); btn(e,'join them',1600,'#box button')
    print('E2',body(e)); k.shot(e); print(k.er); k.sheet(O+f'sign-{eng}.jpg',700,7); k.b.close()
