"""teach him, send him off, he lands, he says it, he's taught an answer, he takes it home. python3 teach.py chrome|webkit [es] [film] [sad]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; film='film' in sys.argv; sad='sad' in sys.argv; O='/home/claude/work/parrot/'
T=lambda g,s='main': re.sub(r'\s*\n\s*',' / ',g.locator(s).first.inner_text()).strip()
vis=lambda g:' | '.join(g.evaluate("[...document.querySelectorAll('button,input:not([hidden]),select,textarea,summary,main a')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className||b.tagName)+':'+(b.textContent||b.value||'').trim().slice(0,30))"))
def main(g,ms=900):
    for w in range(8):
        b=g.locator('main button:not(#line):not(#change):not(#hush):not(#sample):not(#film):not(#replay)').filter(visible=True)
        if b.count(): break
        g.wait_for_timeout(1000)
    if not b.count(): return None
    t=b.first.inner_text(); b.first.scroll_into_view_if_needed(timeout=3000); b.first.tap(timeout=4000); g.wait_for_timeout(ms); return t
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/parrot/',wait=2500,film=film); k.shot(a); print(T(a)[:260],'|',vis(a)); 
    for n in range(9):
        i=a.locator('main textarea, main input:not([hidden])').filter(visible=True)
        if i.count() and not i.first.input_value(): i.first.fill(('the biopsy is on tuesday.' if sad else 'did you turn the oven off?') if not es else ('la biopsia es el martes.' if sad else '¿apagaste el horno?')); k.shot(a); print('  wrote',T(a)[:200])
        if a.locator('#send').count() and a.locator('#send').is_visible(): break
        t=main(a,2600); print('  ->',t,'|',T(a)[:230],'|',vis(a)[:260]); k.shot(a)
    if a.locator('#send').is_visible():
        a.locator('#send').tap(); a.wait_for_timeout(900); L=k.copied(a); print('LINK',len(L or ''))
        if film and a.locator('#film').is_visible(): print(k.film(a,'#film',O+f'v-{eng}.mp4','#status'))
        kb=k.other(); kb.S=k.S; b=kb.new(L,wait=2500); print('B',b.title(),'|',T(b)[:260],'|',vis(b)); k.shot(b)
        for n in range(3): t=main(b,3200); print('  ->',t,'|',T(b)[:260],'|',vis(b)[:260]); k.shot(b)
        i=b.locator('main textarea').filter(visible=True)
        if i.count():
            i.first.fill('it was never on.' if not es else 'nunca estuvo prendido.')
            for n in range(5):
                if b.locator('#send').is_visible(): break
                t=main(b,2800); print('  =>',t,'|',T(b)[:200])
            b.locator('#send').tap(); b.wait_for_timeout(900); L2=k.copied(b); print('LINK2',len(L2 or '')); c=k.new(L2,wait=2500); print('C',T(c)[:200]); 
            for n in range(2): t=main(c,4200); print('  c>',t,'|',T(c)[:260]); k.shot(c)
    print(k.er); k.sheet(O+f'teach-{eng}{"-es" if es else ""}{"-sad" if sad else ""}.jpg',640,8); k.b.close()
