"""three people draw a bird, two of them at once, and the copies go together. python3 fly.py chrome|webkit [es] [film]"""
import sys,math,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/birds/'
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input,summary,a,select,[role=button]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className)+':'+(b.textContent||b.placeholder||b.value||'').trim().slice(0,34)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',g.locator('body').inner_text())[:420]
ring=lambda x,y,r,n=16:[(x+r*math.cos(a*6.2832/n),y+r*math.sin(a*6.2832/n)) for a in range(n+1)]
SHAPES=[[ring(.45,.55,.2),ring(.7,.4,.1),[(.8,.38),(.92,.42),(.8,.45)],[(.25,.5),(.08,.4),(.1,.55)]],[[(.2,.7),(.4,.4),(.6,.5),(.8,.3),(.7,.7),(.2,.7)],ring(.68,.42,.03,6)],[[(.3,.8),(.3,.3),(.7,.3),(.7,.8),(.3,.8)],[(.7,.4),(.9,.45),(.7,.5)]]]
def one(k,g,shape,name,at):
    s=g.locator('#start,#more').filter(visible=True).first; s.scroll_into_view_if_needed(); s.tap(); g.wait_for_timeout(700); c=g.locator('canvas').filter(visible=True).last.bounding_box()
    for sh in shape: k.drag(g,[(c['x']+c['width']*x,c['y']+c['height']*y) for x,y in sh],10,14); g.wait_for_timeout(90)
    g.locator('#name').fill(name); k.shot(g); g.locator('#where').scroll_into_view_if_needed(); g.locator('#where').tap(); g.wait_for_timeout(700); print('PLACE',T(g)[:260]); print('  ',vis(g)); c=g.locator('#stage').bounding_box(); g.touchscreen.tap(c['x']+c['width']*at[0],c['y']+c['height']*at[1]); g.wait_for_timeout(500); k.shot(g)
    b=g.locator('#land,#sit,#leave,#place,#put,#done').filter(visible=True); print('  ->',b.count(),vis(g)); (b.first.scroll_into_view_if_needed(),b.first.tap()) if b.count() else None; g.wait_for_timeout(1800); print('BOOK',T(g)[:300]); print('  ',vis(g)); k.shot(g)
    g.locator('#send').scroll_into_view_if_needed(timeout=3000); g.locator('#send').tap(); g.wait_for_timeout(800); return k.copied(g)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/birds/',wait=2500,film='film' in sys.argv); print('START',T(a)); L=one(k,a,SHAPES[0],'mo',(.25,.35)); print('LINK',len(L or ''),(L or '')[:90])
    kb=k.other(); kb.S=k.S; kc=k.other(); kc.S=k.S; out=[]
    for kk,sh,n,at in ((kb,SHAPES[1],'jo',(.6,.2)),(kc,SHAPES[2],'지우',(.75,.65))):
        g=kk.new(L,wait=2500); print('OPEN',T(g)[:260]); print('  ',vis(g)); kk.shot(g); X=one(kk,g,sh,n,at); print('L',len(X or '')); out.append(X)
    a=k.new(out[0],wait=2200,film='film' in sys.argv); j=a.locator('#join'); j.scroll_into_view_if_needed(); j.tap(); a.wait_for_timeout(700); print('JOIN',T(a)[:300]); print('  ',vis(a)); k.shot(a)
    f=a.locator('textarea,input:not([readonly]):not([type=radio]):not([type=checkbox])').filter(visible=True); print(f.count()); [f.nth(i).fill(out[1-f.count()+1+i] if f.count()==1 else out[i]) for i in range(f.count())]; b=a.locator('#combine'); print('press',b.inner_text()); b.scroll_into_view_if_needed(); b.tap(); a.wait_for_timeout(1500); print('JOINED',T(a)[:300]); print('  ',vis(a)); k.shot(a)
    w=a.locator('#wind'); w.scroll_into_view_if_needed(); w.tap(); a.wait_for_timeout(2500); k.shot(a); print('WIND',T(a)[:200]); q=a.locator('#pole'); q.scroll_into_view_if_needed(); q.tap(); a.wait_for_timeout(900); k.shot(a); a.wait_for_timeout(4000); k.shot(a)
    if 'film' in sys.argv: print(k.film(a,'#film',O+f'v-{eng}.mp4','#status'))
    print(k.er,kb.er,kc.er); k.sheet(O+f'fly-{eng}{"-es" if es else ""}.jpg',640,8); k.b.close()
