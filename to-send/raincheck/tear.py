"""a ticket torn by hand, the other half opened, held up to the glass, answered, and the two halves put together. python3 tear.py chrome|webkit [es] [soft] [film]"""
import sys,math,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/raincheck/'; soft='soft' in sys.argv; fl='film' in sys.argv
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,30)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('main')).inner_text())[:560]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): print(n,T(g)); print('   ',vis(g)[:420]); k.shot(g)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/raincheck/',wait=1600,film=fl); show('PAGE',a,k); tap(a,'#make')
    a.locator('#from').fill('jo'); a.locator('#to').fill('sam'); a.locator('#plan').fill('los tacos del jueves' if es else 'dinner at the noodle place'); a.locator('#reason').fill('no puedo ni con mi alma, perdón.' if es else 'i’m wiped out, i’m sorry.'); a.wait_for_timeout(250)
    if soft: a.locator('#soft').check(); a.locator('#reason').fill('se puso mal mi papá. estoy en el hospital con él.' if es else 'dad’s in the hospital. i’m with him.'); a.wait_for_timeout(300)
    show('FORM',a,k)
    if fl: print(k.film(a,'#film',O+f'v-{"soft-" if soft else ""}{eng}.mp4','#status'))
    if a.locator('#try').is_visible(): tap(a,'#try',1500); show('TEAR',a,k)
    if a.locator('dialog[open]').count()==0:
        c=a.locator('canvas').bounding_box(); y=c['y']+c['height']*.8
        k.drag(a,[(c['x']+c['width']*(.66+.3*i/24),y) for i in range(25)],hold=80); a.wait_for_timeout(1800); show('TORN',a,k)
    print('AFTER',vis(a)[:500])
    for _ in range(5):
        if a.locator('#send').is_visible(): break
        b=a.locator('nav button').filter(visible=True)
        if not b.count(): break
        print('  ->',b.first.inner_text()); b.first.scroll_into_view_if_needed(); b.first.tap(); a.wait_for_timeout(1500)
    tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:90]); show('SENT',a,k)
    kb=k.other(); kb.S=k.S; g=kb.new(L,wait=2200); show('OPEN',g,k); g.wait_for_timeout(2500); k.shot(g)
    for _ in range(7):
        b=g.locator('nav button').filter(visible=True); n=b.count()
        if not n: break
        t=b.first.inner_text(); print('  ->',[b.nth(i).inner_text() for i in range(n)]); b.first.scroll_into_view_if_needed(); b.first.tap(); g.wait_for_timeout(1900); show('THEN',g,k)
        if g.locator('dialog[open]').count(): break
    if g.locator('#choices button').count():
        print('CHOICES',[g.locator('#choices button').nth(i).inner_text() for i in range(g.locator('#choices button').count())]); g.locator('#choices button').first.tap(); g.wait_for_timeout(700); k.shot(g)
        if g.locator('#send').is_visible(): tap(g,'#send',900)
        R=kb.copied(g); print('REPLY',len(R or ''))
        if R:
            a=k.new(R,wait=2200); show('BACK',a,k); b=a.locator('nav button').filter(visible=True).first; print('  ->',b.inner_text()); b.scroll_into_view_if_needed(); b.tap(); a.wait_for_timeout(2600); show('TONIGHT',a,k)
            tap(a,'#print',700) if a.locator('#print').is_visible() and not a.locator('dialog[open]').count() else None; k.shot(a)
            if a.locator('dialog[open] button').count(): a.locator('dialog[open] button').filter(visible=True).last.tap(); a.wait_for_timeout(500)
            if a.locator('#send').is_visible(): tap(a,'#send',900)
            else:
                b=a.locator('nav button').filter(visible=True); print([b.nth(i).inner_text() for i in range(b.count())]); b.first.tap(); a.wait_for_timeout(1500); show('NEXT',a,k)
            J=k.copied(a); print('TONIGHT LINK',len(J or ''))
            if J: h=kb.new(J,wait=2600); show('SAM',h,k); b=h.locator('nav button').filter(visible=True); print([b.nth(i).inner_text() for i in range(b.count())]); b.first.tap(); h.wait_for_timeout(3500); show('JOINED',h,k)
    print(k.er); k.sheet(O+f'tear-{"soft-" if soft else ""}{eng}.jpg',700,8); k.b.close()
