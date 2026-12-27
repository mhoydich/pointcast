"""a whole game of telephone: four people, one link at a time"""
import sys,math; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; film='film' in sys.argv; O='/home/claude/work/telephone/'; pre='/es' if es else ''
vis=lambda g:' | '.join(g.evaluate("[...document.querySelectorAll('button,input,select,textarea,summary')].filter(b=>b.offsetParent).map(b=>(b.id||b.className||b.tagName)+':'+(b.textContent||b.placeholder||b.getAttribute('aria-label')||'').trim().slice(0,26)).slice(0,26)"))
txt=lambda g:g.locator('main').inner_text().replace('\n',' / ')[:430]
def tap(g,s,ms=500): e=g.locator(s).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
def draw(g,sel,shapes):
    b=g.locator(sel).bounding_box()
    for s in shapes: k.drag(g,[(b['x']+b['width']*x,b['y']+b['height']*y) for x,y in s]+[(b['x']+b['width']*s[-1][0],b['y']+b['height']*s[-1][1])]*3,20,16); g.wait_for_timeout(120)
ring=lambda x,y,r,n=18:[(x+r*math.cos(a*6.2832/n),y+r*1.1*math.sin(a*6.2832/n)) for a in range(n+1)]
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/telephone/',film=film); tap(a,'#new'); a.locator('#line').fill('hay un alce en la bañera.' if es else 'there’s a moose in the bath.'); a.locator('#name').fill('sam'); k.shot(a); tap(a,'#submit',900); print('A',txt(a)); k.shot(a); tap(a,'#send',600); L=k.copied(a); print(len(L),L[:60])
    b=k.other().new(L,wait=1500); print('B',txt(b)); print('  ',vis(b)); k.shot(b)
    cv=[x for x in b.evaluate("[...document.querySelectorAll('canvas')].filter(c=>c.offsetParent).map(c=>c.id)")]; print(cv)
    q=b.locator('button').filter(has_text=__import__('re').compile('draw it|dibuj',__import__('re').I),visible=True)
    if q.count(): q.first.tap(); b.wait_for_timeout(500)
    pad='#pad' if '#pad' in ['#'+c for c in cv] else '#'+cv[-1]
    b.locator(pad).scroll_into_view_if_needed()
    draw(b,pad,[ring(.5,.42,.14),[(.4,.32),(.3,.2),(.24,.26)],[(.3,.2),(.28,.1)],[(.6,.32),(.7,.2),(.76,.26)],[(.7,.2),(.72,.1)],ring(.45,.4,.015,6),ring(.55,.4,.015,6),[(.1,.6),(.9,.6),(.82,.88),(.18,.88),(.1,.6)]]); b.wait_for_timeout(400); k.shot(b); print('  ',vis(b)); print('  ',b.locator('#notice').inner_text(),'|',b.locator('#error').inner_text())
    if b.locator('#name').count(): b.locator('#name').fill('mo')
    tap(b,'#submit',900); print('B2',txt(b)); k.shot(b); tap(b,'#send',600); L=k.copied(b); print(len(L)); k.shot(b)
    c=k.other().new(L,wait=1500); print('C',txt(c)); print('  ',vis(c)); k.shot(c); c.locator('#line').fill('una vaca muy elegante en una sopa.' if es else 'a very elegant cow in some soup.'); tap(c,'#submit',900); print('C2',txt(c)); tap(c,'#send',600); L=k.copied(c); print(len(L))
    ko=k.other(); d=ko.new(L,wait=1500,film=film); print('D',txt(d)); d.locator(pad).scroll_into_view_if_needed(); draw(d,pad,[ring(.5,.6,.3),ring(.5,.4,.1),[(.45,.32),(.4,.24)],[(.55,.32),(.6,.24)],[(.2,.6),(.8,.6)]]); k.shot(d); tap(d,'#submit',1200); print('D2',txt(d)); print('  ',vis(d)); k.shot(d)
    if 'end' in sys.argv:
        tap(d,'summary:has-text("enough"), summary:has-text("basta"), summary:has-text("hasta aquí")',500); tap(d,'#end',2500); print('END',txt(d)); print('  ',vis(d)); k.shot(d)
        if d.locator('#film').is_visible(): k.film(d,'#film',O+f'v-{eng}.mp4','#status')
        for ms in (3000,5000,6000,8000): d.wait_for_timeout(ms); k.shot(d); print('  +',txt(d)[:200])
        print('  ',vis(d))
    L=None
    if d.locator('#send').is_visible(): tap(d,'#send',600); L=k.copied(d); print(len(L),L)
    print(k.er); k.sheet(O+f'play-{eng}{"-es" if es else ""}.jpg',760,8); k.b.close()
