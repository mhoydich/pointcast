"""the kettle: what's said to it, the steam, the window, and the cup that goes to somebody. python3 tea.py webkit|chrome [es] [heavy|risk|empty] [film]"""
import sys,math,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'webkit'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/kettle/'; fl='film' in sys.argv; kind=next((x for x in ('risk','heavy','empty') if x in sys.argv),'plain')
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.name||b.className||b.type||b.getAttribute('href'))+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,34)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',g.locator('body').inner_text())[:520]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
SAY={'plain':('no puedo creer que otra vez dejaron la impresora sin papel y me echaron la culpa a mí','i cannot believe they left the printer empty again and said it was me'),'heavy':('hoy enterramos a mi abuela y no pude decir nada','we buried my grandmother today and i couldn’t say anything'),'risk':('ya no quiero vivir','i don’t want to be here anymore'),'empty':('','')}[kind][0 if es else 1]
with sync_playwright() as p:
    k=Kit(p,eng,390,844,1 if eng=='chrome' else 2); a=k.new(pre+'/kettle/',wait=2300,film=fl); F=lambda:next(x for x in a.frames if x!=a.main_frame)
    f=F(); print('KITCHEN',T(f)); print('   ',vis(f)); k.shot(a)
    if SAY:
        f.locator('#blank').tap(); a.wait_for_timeout(500); t=f.locator('#vent'); print('box',t.count(),t.first.is_visible()); t.first.press_sequentially(SAY,delay=22); a.wait_for_timeout(700); print('TYPED',T(f)); print('   ',vis(f)); k.shot(a)
        print('outside knows?',SAY[:12] in a.evaluate("document.documentElement.outerHTML+location.href+document.title+JSON.stringify(localStorage)+JSON.stringify(sessionStorage)+JSON.stringify(history.state)"),a.url[-40:])
    for i in range(26):
        if len(a.frames)<2: break
        b=f.locator('#actions button').filter(visible=True); n=b.count(); names=[b.nth(j).inner_text() for j in range(n)]
        if not n or (n==1 and re.search('ring|hornilla|fuego|apaga',names[0])): a.wait_for_timeout(1200); continue
        print('  ->',names)
        if kind=='risk': break
        b.first.scroll_into_view_if_needed(); b.first.tap(); a.wait_for_timeout(2600); k.shot(a); a.wait_for_timeout(2200); k.shot(a)
        if len(a.frames)>1 and not a.locator('dialog[open]').count(): print('STEP',T(f)); print('   ',vis(f)[:400])
        if a.locator('dialog[open]').count(): break
    if a.locator('dialog[open]').count():
        print('CUP',re.sub(r'\s*\n\s*',' / ',a.locator('dialog[open]').inner_text())); k.shot(a); a.locator('#friend').fill('hay té, si quieres.' if es else 'there’s tea, if you want it.'); a.wait_for_timeout(300)
        if fl: print(k.film(a,'#film',O+f'v-{eng}.mp4','#status'))
        tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),L); k.shot(a)
        if SAY: print('in the link?',SAY[:8] in (L or ''))
        g=k.other().new(L,wait=2300); print('FRIEND',T(g)); print('   ',vis(g)); k.shot(g)
        b=g.locator('#answers button').filter(visible=True); print([b.nth(i).inner_text() for i in range(b.count())]); b.first.tap(); g.wait_for_timeout(1200); k.shot(g); print('ANSWER',T(g)); R=g.evaluate('window.__copied'); print('REPLY',len(R or ''),R)
        if R: h=k.new(R,wait=2300); print('BACK',T(h)); print('   ',vis(h)); k.shot(h)
    print(k.er); k.sheet(O+f'tea-{kind}-{eng}.jpg',700,8); k.b.close()
