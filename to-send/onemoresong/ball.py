"""one card, two friends with shoes at the same moment, both copies back, and the dance. python3 ball.py chrome|webkit [es] [film] [solo]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; film='film' in sys.argv; solo='solo' in sys.argv; O='/home/claude/work/onemoresong/'
T=lambda g,s='main': re.sub(r'\s*\n\s*',' / ',g.locator(s).first.inner_text()).strip()
vis=lambda g:' | '.join(g.evaluate("[...document.querySelectorAll('button,input:not([hidden]),select,textarea,summary')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className||b.tagName)+':'+(b.textContent||b.value||'').trim().slice(0,26))"))
def tap(g,s,ms=500): e=g.locator(s).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
def btn(g,t,ms=600):
    e=g.locator('dialog[open] button, button, summary').filter(has_text=re.compile(t,re.I),visible=True).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
W=dict(make='haz una tarjeta|hacer una tarjeta|tarjeta' if es else 'make a card',hang='colg' if es else 'hang it up',shoes='zapatos' if es else 'shoes',send='envi|mand' if es else 'send')
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/onemoresong/',wait=1800,film=film); k.shot(a); print(vis(a)); btn(a,W['make'])
    a.locator('#name0').fill('juniper'); 
    if not solo: a.locator('#name1').fill('أمل')
    a.locator('#line').fill('you two and your terrible waltz.'); k.shot(a); btn(a,W['hang'],1500); print('A',T(a)[:400]); print(vis(a)); k.shot(a)
    if a.locator('#send').is_visible(): tap(a,'#send',900)
    L=k.copied(a); print('LINK',len(L or ''),L)
    kb=k.other(); kb.S=k.S; b=kb.new(L,wait=2500,film=film); print('B',T(b)[:420]); print(vis(b)); k.shot(b)
    def shoe(g,pair,name):
        btn(g,W['shoes'],700); g.locator('#tag').fill(name); btns=g.locator('button').filter(visible=True); g.locator('button').filter(has_text=re.compile(pair,re.I),visible=True).first.tap(); g.wait_for_timeout(250); k.shot(g); tap(g,'button.go',900)
        print('  after',T(g)[:260]); tap(g,'#send',800); return k.copied(g)
    LB=shoe(b,'roller skates' if not es else 'patines','mo'); print('LB',len(LB)); kc=k.other(); kc.S=k.S; c=kc.new(L,wait=1800); LC=shoe(c,'good brown' if not es else 'caf','지우'); print('LC',len(LC)); k.shot(c)
    d=kb.new(LB,wait=1800,film=film); print('D',vis(d)[:400]); d.locator('summary').filter(visible=True).first.tap(); d.wait_for_timeout(400); f=d.locator('#paste, input[id*=paste], textarea').filter(visible=True).first; f.fill(LC); k.shot(d); btn(d,'join|unir|juntar',900); print('joined',T(d)[:420]); k.shot(d)
    btn(d,'get it ready|preparar',900); print('READY',T(d)[:420]); print(vis(d)); k.shot(d)
    if film: print(k.film(d,'#film',O+f'v-{eng}.mp4','#status'))
    if d.locator('#send').is_visible(): tap(d,'#send',800)
    LF=k.copied(d); print('FINAL',len(LF),LF[:80]); ke=k.other(); ke.S=k.S; e=ke.new(LF,wait=2600,film=film); print('E',T(e)[:300]); print(vis(e)); k.shot(e); tap(e,'#song',1500); k.shot(e); e.wait_for_timeout(6000); k.shot(e); print('E dancing',T(e)[:260]); e.wait_for_timeout(16000); k.shot(e); print('E after',T(e)[:420]); print(vis(e)[:500])
    print(k.er); k.sheet(O+f'ball-{eng}{"-es" if es else ""}.jpg',640,8); k.b.close()
