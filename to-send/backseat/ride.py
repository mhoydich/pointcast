"""there and back: somebody sends an elbow, it comes back, it gets dark"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; pre='/es' if 'es' in sys.argv else ''; film='film' in sys.argv; O='/home/claude/work/backseat/'
txt=lambda g:g.locator('main').inner_text().replace('\n',' / ')[:260]
vis=lambda g:' | '.join(g.evaluate("[...document.querySelectorAll('button,input,select')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className||b.tagName)+':'+(b.tagName=='SELECT'?b.value:(b.textContent||'').trim().slice(0,26)))"))
def tap(g,s,ms=500): e=g.locator(s).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/backseat/',film=film,wait=1500); a.locator('#line').fill('i’m not even touching you.' if not pre else 'ni te estoy tocando.'); tap(a,'#send',600); L=k.copied(a); print(len(L),L[:70])
    if film: k.film(a,'#film',O+f'v-{eng}{"-es" if pre else ""}.mp4','#status')
    b=k.other().new(L,wait=700); k.shot(b)
    for t in (1500,2500,3500): b.wait_for_timeout(t); k.shot(b)
    print('B',txt(b)); print('  ',vis(b))
    tap(b,'#reply',700); print('B2',vis(b)); b.locator('#gesture').select_option(index=5); b.wait_for_timeout(500); k.shot(b); tap(b,'#send',600); L=k.copied(b); print(len(L),L[:60])
    c=k.new(L,wait=6500); print('C',txt(c)); print('  ',vis(c)); k.shot(c)
    if c.locator('#dark').count(): tap(c,'#dark',900); print('DARK',txt(c)); print('  ',vis(c)); k.shot(c)
    for t in (4000,6000,7000,8000,9000): c.wait_for_timeout(t); k.shot(c); print('   +',t,txt(c)[:170])
    print('  ',vis(c)); print(k.er); k.sheet(O+f'ride-{eng}{"-es" if pre else ""}.jpg',700,6); k.b.close()
