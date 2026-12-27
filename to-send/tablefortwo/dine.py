"""somebody writes what's for dinner, somebody lifts the lid, reads the bill, answers. python3 dine.py chrome|webkit [es] [film] [soft]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; film='film' in sys.argv; soft='soft' in sys.argv; O='/home/claude/work/tablefortwo/'
T=lambda g,s='main': re.sub(r'\s*\n\s*',' / ',g.locator(s).first.inner_text()).strip()
vis=lambda g:' | '.join(g.evaluate("[...document.querySelectorAll('button,input:not([hidden]),select,textarea,a[href*=awake]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className||b.tagName)+':'+(b.textContent||b.value||'').trim().slice(0,30))"))
def tap(g,s,ms=500): e=g.locator(s).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
def nav(g,i=0,ms=900): e=g.locator('#actions button').filter(visible=True).nth(i); t=e.inner_text(); e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms); return t
words=('the results came back.' if soft else 'lasagna. the good one. come at eight.') if not es else ('ya llegaron los resultados.' if soft else 'lasaña. la buena. ven a las ocho.')
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/tablefortwo/',wait=1800,film=film); k.shot(a); tap(a,'#menu',500); a.locator('#dish').fill(words); a.locator('#name').fill('sam'); a.wait_for_timeout(400); print('bill',a.locator('#bill').evaluate("e=>e.options[e.selectedIndex].textContent+' '+e.disabled")); k.shot(a); tap(a,'#send',700); L=k.copied(a); print('LINK',len(L or ''))
    if film: print(k.film(a,'#film',O+f'v-{eng}.mp4','#status'))
    kb=k.other(); kb.S=k.S; b=kb.new(L,wait=2500); print('B',T(b)[:200],'|',vis(b)); k.shot(b); print('->',nav(b,0,1800)); print('B2',T(b)[:220],'|',vis(b)); k.shot(b)
    # lift it with a thumb
    r=b.locator('#room').bounding_box(); x,y=r['x']+r['width']*.5,r['y']+r['height']*.60; k.drag(b,[(x,y-6*i) for i in range(34)]+[(x,y-198)]*4); b.wait_for_timeout(1500); print('B3 lifted',T(b)[:300],'|',vis(b)); k.shot(b)
    for n in range(5):
        if b.locator('dialog[open]').count(): break
        if not b.locator('#actions button').filter(visible=True).count(): b.wait_for_timeout(1500); 
        if not b.locator('#actions button').filter(visible=True).count(): break
        labels=[x.inner_text() for x in b.locator('#actions button').filter(visible=True).all()]; print('  choices',labels); print('  ->',nav(b,0,1500)); print('  B',T(b)[:260]); k.shot(b)
    if b.locator('dialog[open]').count():
        print('answer form',T(b,'dialog[open]')[:300]); b.locator('#dish').fill('yes. i’m bringing the bread.' if not es else 'sí. yo llevo el pan.'); b.locator('#name').fill('mo') if b.locator('#name').is_visible() else None; k.shot(b); tap(b,'#send',800); L2=k.copied(b); print('LINK2',len(L2 or ''))
        c=k.new(L2,wait=2600); print('C',T(c)[:260],'|',vis(c)); k.shot(c)
        for n in range(4):
            if c.locator('dialog[open]').count(): break
            if c.locator('#actions button').filter(visible=True).count(): print('  ->',nav(c,0,1800)); print('  C',T(c)[:240]); k.shot(c)
    print(k.er); k.sheet(O+f'dine-{eng}{"-es" if es else ""}{"-soft" if soft else ""}.jpg',640,8); k.b.close()
