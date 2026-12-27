"""a bear at the door, the pile, the words at the bottom, and an answer. python3 door.py chrome|webkit [es] [hard|risk] [film]"""
import sys,math,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/sweater/'; fl='film' in sys.argv; kind=next((x for x in ('hard','risk') if x in sys.argv),'plain')
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,30)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:460]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): g.evaluate('scrollTo(0,0)'); print(n,T(g)); print('   ',vis(g)[:420]); k.shot(g)
W={'plain':(('sam','la mudanza','te va a ir muy bien. llámame cuando llegues.'),('sam','the new place','you’re going to be great. call me when you land.')),'hard':(('sam','el hospital','voy contigo si quieres. si no, aquí estoy.'),('sam','the hospital','i’ll come with you if you want. i’m here if you don’t.')),'risk':(('sam','a casa','no quiero volver ahí esta noche. me da miedo.'),('sam','home','i don’t want to go back there tonight. i’m scared.'))}[kind][0 if es else 1]
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/sweater/',wait=1800,film=fl); show('PAGE',a,k); tap(a,'#make'); print(a.evaluate("[...document.querySelectorAll('#maker input,#maker textarea,#maker select,dialog input,dialog textarea')].map(e=>e.id+'|'+e.type+'|'+(e.closest('label')?.textContent||e.getAttribute('aria-label')||'').trim().slice(0,60)).join(' ;; ')"))
    F=a.locator('input:not([type=checkbox]):not([readonly]),textarea').filter(visible=True); n=F.count(); print('fields',n,[F.nth(i).get_attribute('id') for i in range(n)])
    for i,v in zip(range(n),W if n>=3 else (W[0],W[2])): F.nth(i).fill(v)
    a.wait_for_timeout(500); show('MAKE',a,k)
    if a.locator('#ready').is_visible(): tap(a,'#ready',1500); show('READY',a,k)
    if fl: print(k.film(a,'#film',O+f'v-{kind}-{eng}.mp4','#status'))
    tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:90]); k.shot(a)
    kb=k.other(); kb.S=k.S; g=kb.new(L,wait=2300); show('DOOR',g,k)
    n=3 if 'long' not in sys.argv else 14
    if kind=='plain':
        for i in range(n):
            b=g.locator('#no').filter(visible=True); b.first.tap(); g.wait_for_timeout(2400)
        k.shot(g); g.locator('#take').filter(visible=True).first.tap(); g.wait_for_timeout(1500); k.shot(g); g.wait_for_timeout(3800)
    show('OFF',g,k); g.wait_for_timeout(3000)
    if kind!='plain' and g.locator('#take').filter(visible=True).count(): tap(g,'#take',4200)
    if g.locator('#skip').filter(visible=True).count(): show('BEFORE SKIP',g,k); tap(g,'#skip',2500)
    show('WORDS',g,k)
    kb.b.contexts[0].pages if False else None
    if g.locator('#own').filter(visible=True).count() and 'own' in sys.argv: g.locator('#own').first.fill('llegué. hace calor. traje los dos.' if es else 'made it. it’s warm here. i kept both.'); tap(g,'#return',1200)
    else: tap(g,'#warm',1200)
    R=kb.copied(g); print('BACK',len(R or ''),(R or '')[:80]); k.shot(g)
    if R: h=kb.new(R,wait=2500); show('HOME',h,k); h.wait_for_timeout(3500); k.shot(h)
    show('END',g,k); print(k.er); k.sheet(O+f'door-{kind}-{eng}.jpg',620,8); k.b.close()
