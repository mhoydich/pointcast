"""a goose on the wall, what somebody thinks it is, and one back. python3 wall.py chrome|webkit [es] [risk|bad] [film]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/shadows/'; fl='film' in sys.argv; kind=next((x for x in ('risk','bad') if x in sys.argv),'plain')
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"],a[href^=\"/es/awake\"],a[href*=\"/say/\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>'#'+(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,40)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:600]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): g.evaluate('scrollTo(0,0)'); print(n,T(g)); print('   ',vis(g)[:520]); k.shot(g)
def perform(g,k):
    if g.locator('#skip').filter(visible=True).count() and not g.locator('#send').filter(visible=True).count(): show('PLAYING',g,k); tap(g,'#skip',1200)
    if g.locator('#auto').filter(visible=True).count():
        show('TEN SECONDS',g,k); tap(g,'#auto',1200)
        for i in range(8):
            if g.locator('#send').filter(visible=True).count(): break
            print('   ..',vis(g)[:200]) if i==0 else None
            g.wait_for_timeout(1800)
W={'plain':('nadie se lo esperaba','nobody was expecting me'),'risk':('ya no puedo más','i can’t do this anymore'),'bad':('murió mi abuela','my grandmother died this morning')}[kind][0 if es else 1]
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/shadows/',wait=1500,film=fl); tap(a,'#make'); tap(a,'#animal2',900); tap(a,'#next',800); a.locator('#message').fill(W); a.wait_for_timeout(1000); show('LINE',a,k); tap(a,'#ok',1200); perform(a,k); show('READY',a,k)
    if fl: print(k.film(a,'#film',O+f'v-{kind}-{eng}.mp4','#status'))
    tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:80])
    kb=k.other(); kb.S=k.S; g=kb.new(L,wait=2200); show('WALL',g,k); g.wait_for_timeout(2600); show('LATER',g,k)
    for step in range(5):
        b=g.locator('main button,section button').filter(visible=True); names=[b.nth(i).inner_text().strip()[:40] for i in range(b.count())]; print('choices',names)
        if g.locator('#animal5').filter(visible=True).count(): break
        want=[i for i,s in enumerate(names) if re.search(r'hand up|ahora tú|pon la mano',s,re.I)] or [i for i,s in enumerate(names) if re.search(r'see the wall|ver la pared|a la pared',s,re.I)]
        if not want: break
        b.nth(want[0]).tap(); g.wait_for_timeout(1800); show('NEXT',g,k)
    if g.locator('#animal5').filter(visible=True).count():
        tap(g,'#animal5',900); tap(g,'#next',800)
        if g.locator('#message').filter(visible=True).count(): g.locator('#message').fill('yo tampoco' if es else 'neither was i'); tap(g,'#ok',1200)
        perform(g,k); show('ANSWER',g,k); tap(g,'#send',900); R=kb.copied(g); print('BACK',len(R or ''),(R or '')[:80]); h=k.new(R,wait=2200); show('HOME',h,k); h.wait_for_timeout(3500); k.shot(h); h.wait_for_timeout(3500); k.shot(h)
    print(k.er,kb.er); k.sheet(O+f'wall-{kind}-{eng}.jpg',700,8); k.b.close()
