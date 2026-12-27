"""a rule, two more at the same moment, the copies joined, and the chart. python3 stitch.py chrome|webkit [es] [film]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; film='film' in sys.argv; O='/home/claude/work/houserules/'
T=lambda g,s='main': re.sub(r'\s*\n\s*',' / ',g.locator(s).first.inner_text()).strip()
vis=lambda g:' | '.join(g.evaluate("[...document.querySelectorAll('button,input:not([hidden]),select,textarea,summary')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className||b.tagName)+':'+(b.textContent||b.value||'').trim().slice(0,24))"))
def btn(g,t,ms=700,scope='dialog[open] button, button'):
    e=g.locator(scope).filter(has_text=re.compile(t,re.I),visible=True).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/houserules/',wait=2500,film=film); k.shot(a); print(T(a)[:300],'|',vis(a))
    a.locator('#start').tap(); a.wait_for_timeout(700); print('START',T(a,'dialog[open]' if a.locator('dialog[open]').count() else 'main')[:500],'|',vis(a)); k.shot(a)
    def rule(g,place,text,ini,c,m):
        if place and g.locator('#place').is_visible(): g.locator('#place').fill(place)
        g.locator('#rule').fill(text); g.locator('#c%d'%c).tap(); g.locator('#m%d'%m).tap(); g.locator('#initials').fill(ini); g.wait_for_timeout(200); k.shot(g); g.locator('#commit').scroll_into_view_if_needed(); g.locator('#commit').tap(); g.wait_for_timeout(1500); k.shot(g); g.wait_for_timeout(4500); print('  stitched',T(g)[:300],'|',vis(g)[:420]); k.shot(g)
    def link(g): g.locator('#send').scroll_into_view_if_needed(); g.locator('#send').tap(); g.wait_for_timeout(900); return k.copied(g)
    R=(['nobody sits in the blue chair.','one sock is a tragedy. two is laundry.','اخلع حذاءك من فضلك'],['nadie se sienta en el sillón azul.','un calcetín es una tragedia. dos son ropa sucia.','la llave está debajo del ñandú.'])[es]
    rule(a,'number 9' if not es else 'el número 9',R[0],'mo',0,0); L=link(a); print('LINK',len(L or ''))
    kb=k.other(); kb.S=k.S; kc=k.other(); kc.S=k.S; out=[]
    for kk,t,i_,c,m in ((kb,R[1],'jo',1,3),(kc,R[2],'أ',2,5)):
        g=kk.new(L,wait=2500); print('OPEN',T(g)[:260],'|',vis(g)[:300]); k.shot(g)
        for n in range(3):
            b=g.locator('#actions button, #desk button').filter(has_text=re.compile('add|write|regla|rule|agreg|escrib',re.I),visible=True)
            if b.count() and not g.locator('#rule').is_visible(): b.first.scroll_into_view_if_needed(); b.first.tap(); g.wait_for_timeout(800)
        rule(g,'',t,i_,c,m); X=link(g); print('L',len(X or '')); out.append(X)
    g=kb.new(out[1],wait=2500); g.locator('#join').scroll_into_view_if_needed(); g.locator('#join').tap(); g.wait_for_timeout(600); f=g.locator('dialog[open] textarea, dialog[open] input').filter(visible=True); print('JOIN',T(g,'dialog[open]')[:300],f.count()); [f.nth(n).fill(out[n]) for n in range(f.count())]; k.shot(g); b=g.locator('dialog[open] button').filter(visible=True).last; print(b.inner_text()); b.tap(); g.wait_for_timeout(2500); print('JOINED',T(g)[:300],'|',vis(g)[:500]); k.shot(g); LF=link(g); print('LF',len(LF or ''))
    if film: print(k.film(g,'#film',O+f'v-{eng}.mp4','#status'))
    print(k.er); k.sheet(O+f'stitch-{eng}.jpg',640,8); k.b.close()
