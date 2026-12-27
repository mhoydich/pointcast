"""somebody starts a cast, two people sign the same link at the same moment, the copies go back together, and later it's off. python3 round.py chrome|webkit [es] [film] [quiet]"""
import sys,re,math; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; film='film' in sys.argv; quiet='quiet' in sys.argv; O='/home/claude/work/signhere/'
T=lambda g,s='main': re.sub(r'\s*\n\s*',' / ',g.locator(s).first.inner_text()).strip()
vis=lambda g:' | '.join(g.evaluate("[...document.querySelectorAll('button,input:not([hidden]),select,textarea,summary')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className||b.tagName)+':'+(b.textContent||b.value||'').trim().slice(0,24))"))
def tap(g,s,ms=500): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/signhere/',wait=1800,film=film); k.shot(a); tap(a,'#gentle' if quiet else '#start',700); print('start',T(a)[:360]); print(vis(a)); k.shot(a)
    a.locator('#name').fill('juniper'); a.locator('#story').fill('for mum, from all of us.' if quiet else 'the ladder won.'); tap(a,'#make',1200); print('A',T(a)[:400]); print(vis(a)); k.shot(a)
    def link(g):
        if g.locator('#send').is_visible(): tap(g,'#send',800); return k.copied(g)
    L=link(a); print('LINK',len(L or ''))
    def box(g): return g.locator('#stage')
    def sign(g,name,how):
        print('  opens',T(g)[:260]); print('  ',vis(g)[:500]); k.shot(g)
        for s in ('#sign','#leave','#add'):
            if g.locator(s).count() and g.locator(s).first.is_visible(): tap(g,s,900); break
        else:
            b=g.locator('button').filter(has_text=re.compile('firmar|sign|dejar unas|leave',re.I),visible=True).first; b.scroll_into_view_if_needed(); b.tap(); g.wait_for_timeout(900)
        print('  form',T(g)[:420]); print('  ',vis(g)[:900]); k.shot(g)
    def done(g,name):
        g.locator('#from').fill(name); k.shot(g); tap(g,'#commit',2200); print('  after',T(g)[:300]); k.shot(g); return link(g)
    kb=k.other(); kb.S=k.S; kc=k.other(); kc.S=k.S
    b=kb.new(L,wait=2200); sign(b,'mo','draw'); box(b).scroll_into_view_if_needed(); b.evaluate('scrollTo(0,0)'); b.wait_for_timeout(300); r=box(b).bounding_box(); print('   pad',r); X=lambda u,v:(r['x']+r['width']*u,r['y']+r['height']*v)
    for q in range(3): k.drag(b,[X(.25+.05*i,.35+.12*q+.08*math.sin(i*.9+q)) for i in range(11)]+[X(.75,.4+.12*q)]*4)
    print('   drawn',vis(b)[-200:]); LB=done(b,'mo'); print('LB',len(LB or ''))
    c=kc.new(L,wait=2200); sign(c,'지우','type'); tap(c,'#type',500); f=c.locator('#work input, #work textarea').filter(visible=True); print('   fields',f.count(),[x.get_attribute('id') for x in f.all()]); f.first.fill('dance again soon'); LC=done(c,'지우'); print('LC',len(LC or ''))
    # one of them has both links now
    d=kb.new(LC,wait=2200); print('D',T(d)[:200]); tap(d,'#join',700); f=d.locator('#work textarea, #work input').filter(visible=True).last; f.fill(LB or L); k.shot(d); print('  join',vis(d)[:400])
    e=d.locator('button').filter(has_text=re.compile('put them together|juntar',re.I),visible=True).last; e.scroll_into_view_if_needed(); e.tap(); d.wait_for_timeout(1500); print('  joined',T(d)[:300]); k.shot(d); LF=link(d); print('LF',len(LF or ''))
    ke=k.other(); ke.S=k.S; g=ke.new(LF,wait=1500,film=film); print('E',T(g)[:300]); print('  ',vis(g)[:500]); k.shot(g); g.wait_for_timeout(5000); k.shot(g); print('E2',T(g)[:260],'|',vis(g)[:400])
    if film: print(k.film(g,'#film',O+f'v-{eng}.mp4','#status'))
    g.locator('summary').filter(visible=True).last.tap(); g.wait_for_timeout(500); k.shot(g)
    if g.locator('#take').count() and g.locator('#take').is_visible():
        tap(g,'#take',900); print('TAKE',T(g)[:260],'|',vis(g)[:300]); k.shot(g)
        for n in range(4):
            y=g.locator('button').filter(has_text=re.compile("it.s off|take it off|call the stork|yes|ya|quít|sí|adelante",re.I),visible=True)
            if not y.count(): break
            print('  ->',y.first.inner_text()); y.first.scroll_into_view_if_needed(); y.first.tap(); g.wait_for_timeout(5200); k.shot(g); print('  OFF',T(g)[:260],'|',vis(g)[:260])
    print(k.er); k.sheet(O+f'round-{eng}.jpg',640,8); k.b.close()
