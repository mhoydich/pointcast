"""something good told to two pigeons, the window opened, and an answer. python3 sill.py chrome|webkit [es] [risk|mean|loss] [film]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/pigeons/'; fl='film' in sys.argv; kind=next((x for x in ('risk','mean','loss') if x in sys.argv),'plain')
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"],a[href^=\"/es/awake\"],a[href*=\"/say/\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>'#'+(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,40)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:700]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): g.evaluate('scrollTo(0,0)'); print(n,T(g)); print('   ',vis(g)[:560]); k.shot(g)
W={'plain':(['siempre se acuerda de cómo te gusta el café','canta en el coche, muy mal y con muchas ganas'],['always remembers how you take your coffee','sings in the car, badly and with everything']),'risk':(['ya no quiere vivir'],['doesn’t want to live anymore']),'mean':(['está gordo y es un pesado'],['is fat and boring']),'loss':(['nos enseñó a todos a silbar. murió en marzo'],['taught us all to whistle. she died in march'])}[kind][0 if es else 1]
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/pigeons/',wait=1500,film=fl); tap(a,'#make'); a.locator('#name').fill('sam')
    for i,w in enumerate(W):
        if i: tap(a,'#more',400)
        a.locator('textarea').filter(visible=True).nth(i).fill(w)
    a.wait_for_timeout(1000); show('MAKE',a,k); tap(a,'#finish',1200); show('READY',a,k)
    if a.locator('#send').filter(visible=True).count():
        if fl: print(k.film(a,'#film',O+f'v-{kind}-{eng}.mp4','#status'))
        tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:80])
        kb=k.other(); kb.S=k.S; g=kb.new(L,wait=1800); show('SILL',g,k)
        if g.locator('#go').filter(visible=True).count():
            tap(g,'#go',1500)
            k.shot(g); said=[]
            for i in range(40):
                t=g.evaluate("(document.querySelector('#say,#caption,#line')||document.querySelector('main')).innerText"); said.append(re.sub(r'\s+',' ',t)[:110])
                if not g.locator('#next').filter(visible=True).count(): break
                g.locator('#next').filter(visible=True).first.tap(); g.wait_for_timeout(260)
                if i%4==3: k.shot(g)
            print('\n      '.join(said)); g.wait_for_timeout(2500)
        show('AFTER',g,k)
        b=g.locator('main button').filter(visible=True); print('answers',[b.nth(i).inner_text()[:40] for i in range(b.count())])
    print(k.er); k.sheet(O+f'sill-{kind}-{eng}.jpg',700,8); k.b.close()
