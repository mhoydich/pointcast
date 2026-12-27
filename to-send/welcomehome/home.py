"""somebody writes a letter; somebody turns the key; the dog brings it. or: just the letter. python3 home.py chrome|webkit [es] [film] [gentle]"""
import sys,re,math; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; film='film' in sys.argv; gentle='gentle' in sys.argv; O='/home/claude/work/welcomehome/'
T=lambda g,s='main': re.sub(r'\s*\n\s*',' / ',g.locator(s).first.inner_text()).strip()
vis=lambda g:' | '.join(g.evaluate("[...document.querySelectorAll('button,input:not([hidden]),select,textarea,summary,a[href*=porch],a[href*=awake]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className||b.tagName)+':'+(b.textContent||b.value||'').trim().slice(0,30))"))
def tap(g,s,ms=500): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/welcomehome/',wait=2000,film=film); k.shot(a); print(T(a)[:200],'|',vis(a)); tap(a,'#make',600); print('MAKER',T(a,'dialog[open]')[:420]); 
    a.locator('#who').fill('juniper'); a.locator('#line').fill('there’s soup in the freezer. the good one.' if not es else 'hay sopa en el congelador. de la buena.'); a.locator('#by').fill('sam'); a.locator('#name').fill('biscuit' if not es else 'galleta'); k.shot(a); tap(a,'#send',700); L=k.copied(a); print('LINK',len(L or ''))
    if film: print(k.film(a,'#film',O+f'v-{eng}.mp4','#status'))
    kb=k.other(); kb.S=k.S; b=kb.new(L,wait=2500); print('B',b.title(),'|',T(b)[:220],'|',vis(b)); k.shot(b)
    if gentle:
        tap(b,'#gentle',2500); print('GENTLE',b.title(),'|',T(b)[:300],'|',vis(b)); k.shot(b); b.wait_for_timeout(5000); k.shot(b); print('  later',T(b)[:300]); b.reload(); b.wait_for_timeout(2500); print('  reload',T(b)[:220],'|',vis(b)); k.shot(b)
    else:
        for n in range(14):
            q=b.locator('nav button').filter(visible=True)
            if q.count(): t=q.first.inner_text(); q.first.scroll_into_view_if_needed(); q.first.tap(); b.wait_for_timeout(1500); print('  ->',t,'|',T(b)[:200]); k.shot(b)
            else: b.wait_for_timeout(2200); print('  ..',T(b)[:200]); k.shot(b) if n%2 else None
            if b.locator('#paper').is_visible() and n>9: break
        print('END',T(b)[:300],'|',vis(b))
    print(k.er); k.sheet(O+f'home-{eng}{"-es" if es else ""}{"-gentle" if gentle else ""}.jpg',640,8); k.b.close()
