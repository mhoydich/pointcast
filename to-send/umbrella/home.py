"""a walk home under one umbrella, there and back. python3 home.py chrome|webkit [es] [risk|bad] [film]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/umbrella/'; fl='film' in sys.argv; kind=next((x for x in ('risk','bad') if x in sys.argv),'plain')
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"],a[href^=\"/es/awake\"],a[href*=\"/say/\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>'#'+(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,40)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:420]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): g.evaluate('scrollTo(0,0)'); print(n,T(g)); print('   ',vis(g)[:420]); k.shot(g)
W={'plain':('soy yo. avísame cuando llegues.','this is me. text me when you’re in.'),'risk':('no quiero volver ahí esta noche','i don’t want to go back there tonight'),'bad':('siento mucho lo de tu mamá.','i’m sorry about your mom.')}[kind][0 if es else 1]
def walk(g,k,every=2):
    said=''
    for i in range(26):
        if not g.locator('#step').filter(visible=True).count(): break
        g.locator('#step').filter(visible=True).first.tap(); g.wait_for_timeout(900)
        t=g.evaluate("[...document.querySelectorAll('[aria-live],#say,#hint')].map(e=>e.textContent.trim()).join(' / ')")
        if t!=said: print('    ',i,t[:170]); said=t
        if i%every==0: k.shot(g)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/umbrella/',wait=1600,film=fl); tap(a,'#make'); a.locator('#line').fill(W); a.wait_for_timeout(1000); show('MAKE',a,k)
    if fl: print(k.film(a,'#film',O+f'v-{kind}-{eng}.mp4','#status'))
    tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:80])
    kb=k.other(); kb.S=k.S; g=kb.new(L,wait=2200); show('RAIN',g,k); walk(g,k); g.wait_for_timeout(1500); show('DOOR',g,k)
    b=g.locator('button').filter(visible=True); print('buttons',[b.nth(i).inner_text()[:40] for i in range(b.count())])
    w=g.locator('#wet,#reply,#back2,#shoulder').filter(visible=True)
    if w.count():
        w.first.tap(); g.wait_for_timeout(1200); show('REPLY',g,k)
        if g.locator('#send').filter(visible=True).count(): tap(g,'#send',900)
        R=kb.copied(g); print('BACK',len(R or ''),(R or '')[:80])
        if R: h=k.new(R,wait=2200); show('HOME',h,k); walk(h,k,3); h.wait_for_timeout(1500); show('THEIR DOOR',h,k)
    print(k.er,kb.er); k.sheet(O+f'home-{kind}-{eng}.jpg',640,9); k.b.close()
