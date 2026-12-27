"""an invitation, a walk each, and one map. python3 two.py chrome|webkit [es] [film]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/walk/'; fl='film' in sys.argv
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"],a[href^=\"/es/awake\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>'#'+(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,34)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:520]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): g.evaluate('scrollTo(0,0)'); print(n,T(g)); print('   ',vis(g)[:520]); k.shot(g)
def go(g,k,pat,words):
    for i in range(9):
        if not g.locator('#yes').filter(visible=True).count(): break
        if i in (0,2): k.shot(g)
        print('   thing',i,re.sub(r'\s*\n\s*',' / ',g.locator('main').inner_text())[:110])
        tap(g,'#yes' if pat[i%len(pat)] else '#miss',500)
        f=g.locator('textarea,input[type=text]').filter(visible=True)
        if f.count():
            if i in (0,3): show('  says',g,k)
            f.first.fill(words[i%len(words)]); b=g.locator('dialog[open] button,main button').filter(visible=True); print('     ',vis(g)[:260]); 
            q=g.locator('#keep,#next,#on,#ok').filter(visible=True)
            (q.first if q.count() else b.first).tap(); g.wait_for_timeout(700)
        else: g.wait_for_timeout(500)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/walk/',wait=1500); tap(a,'button.go'); a.locator('#note').fill('por el lado de la panadería' if es else 'the bakery side, if you can'); tap(a,'#ok',900); tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:80])
    kb=k.other(); kb.S=k.S; g=kb.new(L,wait=1600); show('FRIEND',g,k); tap(g,'#start'); show('BEFORE',g,k); tap(g,'#begin',1000)
    go(g,k,[1,1,0,1,1,1],['una puerta azul','el gato del 14','pan','un paraguas','','mi mano'] if es else ['a blue door','the cat at 14','bread','an umbrella','','my own hand']); g.wait_for_timeout(1500); show('MAP',g,k)
    b=g.locator('#send').filter(visible=True)
    if not b.count(): print('no send',vis(g))
    else:
        b.first.tap(); g.wait_for_timeout(900); R=kb.copied(g); print('BACK',len(R or ''),(R or '')[:80])
        h=k.new(R,wait=1800,film=fl); show('HOME',h,k)
        if h.locator('#start').filter(visible=True).count():
            tap(h,'#start'); 
            if h.locator('#begin').filter(visible=True).count(): tap(h,'#begin',1000)
            go(h,k,[1,0,1,1,0,1],['la tetera','','un taxi','una nube','','el banco'] if es else ['the kettle','','a taxi','a cloud','','the bench']); h.wait_for_timeout(2500); show('BOTH',h,k); h.wait_for_timeout(2500); k.shot(h)
        if fl:
            q=h.locator('#movie').filter(visible=True); print('film button',q.count()); 
            if q.count(): print(k.film(h,'#movie',O+f'v-{eng}.mp4','#status'))
    print(k.er,kb.er); k.sheet(O+f'two-{eng}.jpg',700,8); k.b.close()
