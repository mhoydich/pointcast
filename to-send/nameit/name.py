"""a book of names: made at home, a private link kept, two friends who add at once, joined, and he chooses. python3 name.py chrome|webkit [es] [quiet] [film]"""
import sys,math,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/nameit/'; quiet='quiet' in sys.argv; fl='film' in sys.argv
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,30)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('main')).inner_text())[:620]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): print(n,T(g)); print('   ',vis(g)[:500]); k.shot(g)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/nameit/',wait=1600,film=fl); tap(a,'#quiet' if quiet else '#make')
    if quiet:
        show('QUIET',a,k); print(a.evaluate("document.querySelector('#memory').checked"))
        a.locator('#first').fill('Canela' if es else 'Clementine'); a.wait_for_timeout(300); k.shot(a); tap(a,'#send',900); L=k.copied(a); show('SENT',a,k); print('LINK',len(L or ''),L)
        g=k.other().new(L,wait=1800); show('OPEN',g,k); 
        if fl: tap(g,'#make',600); show('AGAIN',g,k)
        if fl: print(k.film(a,'#film',O+f'v-quiet-{eng}.mp4','#status'))
        print(k.er); k.sheet(O+f'quiet-{eng}.jpg',700,8); k.b.close(); sys.exit()
    a.locator('#ask').fill('mo'); a.locator('#desc').fill('una oreja sí, la otra no.' if es else 'one ear up, one ear down.'); a.locator('#family').fill('García' if es else 'Pickle')
    print('pron',a.evaluate("[...document.querySelector('#pron').options].map(o=>o.textContent).join('|')"),'kind',a.evaluate("[...document.querySelector('#kind').options].map(o=>o.textContent).join('|')")); a.locator('#pron').select_option(index=1)
    a.locator('#first').fill('Garbanzo' if es else 'Gravy'); a.locator('#second').fill('Don Ramón' if es else 'Professor'); a.wait_for_timeout(300); show('FORM',a,k)
    tap(a,'#send',900); show('PRIVATE',a,k); tap(a,'#copyTicket',500); K=k.copied(a); print('KITCHEN',len(K or ''),(K or '')[:70]); tap(a,'#saved',900); show('AFTER',a,k)
    if a.locator('#send').is_visible(): tap(a,'#send',900)
    L=k.copied(a); print('LINK',len(L or ''),(L or '')[:70],'same' if L==K else 'different'); out=[]
    for w in ((['Churro','지우'],['أمل','🧦']) if es else (['Moss','지우'],['أمل','🧦'])):
        kk=k.other(); kk.S=k.S; g=kk.new(L,wait=1800); show('OPEN',g,k); tap(g,'#addNames',700); g.locator('#first').fill(w[0]); g.locator('#second').fill(w[1]); g.wait_for_timeout(300); k.shot(g); tap(g,'#send',900); out.append(kk.copied(g)); show('ADDED',g,k); print('L',len(out[-1] or ''))
    a=k.new(K,wait=1800,film=fl); show('KITCHEN',a,k)
    for o in out:
        if a.locator('#tools summary').is_visible() and not a.evaluate("document.querySelector('#tools').open"): tap(a,'#tools summary',300)
        print('  links',vis(a)[:300]); m=a.locator('#merge,#links button').filter(visible=True); print('  n',m.count(),[m.nth(i).inner_text() for i in range(m.count())]); m.nth(1).tap(); a.wait_for_timeout(600); a.locator('#incoming').fill(o); a.wait_for_timeout(300); k.shot(a); tap(a,'#send',1200); show('JOINED',a,k)
    for t in ('on the kitchen floor|en el piso|cocina','let him|que él|elija|escoja'):
        b=a.locator('nav button').filter(has_text=re.compile(t,re.I),visible=True); print(t,b.count(),vis(a)[:300]); b.first.scroll_into_view_if_needed(); b.first.tap(); a.wait_for_timeout(1500); k.shot(a)
    a.wait_for_timeout(9000); show('CHOSEN',a,k)
    for _ in range(3):
        b=a.locator('nav button').filter(visible=True).first; print('  ->',b.inner_text()); b.tap(); a.wait_for_timeout(1800); show('THEN',a,k)
    if fl:
        if not a.locator('#film').is_visible(): 
            for s in ('#pass','#share','#give'): 
                if a.locator(s).count() and a.locator(s).first.is_visible(): tap(a,s,700); break
        print(vis(a)); print(k.film(a,'#film',O+f'v-{eng}.mp4','#status') if a.locator('#film').is_visible() else 'no film button here')
    print(k.er); k.sheet(O+f'name-{eng}.jpg',700,8); k.b.close()
