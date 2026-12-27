"""wrap a line, somebody pops it, bad news doesn't have to be popped. python3 wrap.py chrome|webkit [es] [film] [sad] [risk]"""
import sys,math,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/pop/'
kind='sad' if 'sad' in sys.argv else 'risk' if 'risk' in sys.argv else 'plain'
LINE={'plain':['you left your charger.','dejaste tu cargador.'],'sad':['nana died this morning.','la abuela murió esta mañana.'],'risk':['i don’t want to be here anymore.','ya no quiero estar aquí.']}[kind][es]
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input,summary,a,select,[role=button]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className)+':'+(b.textContent||b.placeholder||b.value||'').trim().slice(0,34)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',g.locator('body').inner_text())[:420]
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/pop/',wait=1800,film='film' in sys.argv); a.locator('#write').tap(); a.wait_for_timeout(700); print('WRITE',T(a)); print('  ',vis(a)); k.shot(a)
    t=a.locator('dialog[open] textarea, dialog[open] input[type=text], textarea, input[type=text], input:not([type])').filter(visible=True); print(t.count())
    t.first.fill(LINE); a.wait_for_timeout(400); print('  ',vis(a)); k.shot(a)
    a.locator('#wrap').scroll_into_view_if_needed(); a.locator('#wrap').tap(); a.wait_for_timeout(1600); print('WRAPPED',T(a)); print('  ',vis(a)); k.shot(a); a.locator('#send').scroll_into_view_if_needed(timeout=3000); a.locator('#send').tap(); a.wait_for_timeout(900); L=k.copied(a); print('LINK',len(L or ''),L); print('  ',T(a)[:300]); k.shot(a)
    if 'film' in sys.argv: print(k.film(a,'#film',O+f'v-{eng}.mp4','#status'))
    ko=k.other(); ko.S=k.S; b=ko.new(L,wait=1800); print('OPEN',T(b)); print('  ',vis(b)); k.shot(b)
    c=b.locator('canvas').first.bounding_box()
    for r in range(3): k.drag(b,[(c['x']+c['width']*(.06+.88*i/30),130+r*62+3*math.sin(i)) for i in range(31)],16,12) if eng=='chrome' else ko.drag(b,[(c['x']+c['width']*(.06+.88*i/30),130+r*62+3*math.sin(i)) for i in range(31)],16,12)
    b.wait_for_timeout(500); k.shot(b); print('AFTER',T(b)[:300])
    if b.locator('#all').is_visible(): b.locator('#all').tap(); b.wait_for_timeout(2600); print('ALL',T(b)); print('  ',vis(b)); k.shot(b)
    print(k.er,ko.er); k.sheet(O+f'wrap-{eng}{"-es" if es else ""}-{kind}.jpg',760,8); k.b.close()
