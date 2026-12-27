"""a dish left on a step, lifted, sent home with something in it, and back again. python3 round.py chrome|webkit [es] [quiet] [film]"""
import sys,math,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/dish/'; quiet='quiet' in sys.argv; fl='film' in sys.argv
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,30)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:480]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): g.evaluate('scrollTo(0,0)'); g.wait_for_timeout(150); print(n,T(g)); print('   ',vis(g)[:360]); k.shot(g)
def put(g,k,food,line,to,name,first=False):
    if quiet and first: g.locator('#hard').check(); g.wait_for_timeout(300)
    for i,v in (('#food',food),('#line',line),('#to',to),('#name',name)):
        if v and g.locator(i).is_visible(): g.locator(i).fill(v)
    g.wait_for_timeout(500); show('PUT',g,k)
def send(g,k,n):
    for s in ('#leave','#send','#done'):
        if g.locator(s).count() and g.locator(s).first.is_visible(): tap(g,s,1400); break
    else: b=g.locator('button.blue').filter(visible=True).first; print('  ->',b.inner_text()); b.tap(); g.wait_for_timeout(1400)
    show(n,g,k); L=k.copied(g)
    if not L:
        for s in ('#send','#share'):
            if g.locator(s).count() and g.locator(s).first.is_visible(): tap(g,s,1000); break
        L=k.copied(g)
    print('LINK',len(L or ''),(L or '')[:80]); return L
A=(('una sopita. es solo sopa.','está buena con limón.','sam','jo'),('tres limones','son del árbol.','','sam')) if es else (('soup. it’s only soup.','it’s better with lemon.','sam','jo'),('three lemons','they’re off the tree.','','sam'))
if quiet: A=(('lasaña' if es else 'a lasagna','no hay que contestar.' if es else 'you don’t have to answer.','sam','jo'),A[1])
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/dish/',wait=1800,film=fl); show('PAGE',a,k); tap(a,'#start',900); put(a,k,*A[0],first=True)
    if fl: print(vis(a)); print(k.film(a,'#film',O+f'v-{"quiet-" if quiet else ""}{eng}.mp4','#status') if a.locator('#film').is_visible() else 'film later')
    L=send(a,k,'LEFT')
    if fl and a.locator('#film').is_visible(): print(k.film(a,'#film',O+f'v-{"quiet-" if quiet else ""}{eng}.mp4','#status'))
    kb=k.other(); kb.S=k.S; g=kb.new(L,wait=2200); show('ON THE STEP',g,k)
    if g.locator('#lift').is_visible(): tap(g,'#lift',2600); show('LIFTED',g,k)
    if quiet: print(k.er); k.sheet(O+f'quiet-{eng}.jpg',700,8); k.b.close(); sys.exit()
    tap(g,'#wash',2600); show('WASHED',g,k); tap(g,'#under',1500); show('UNDER',g,k)
    b=g.locator('#fill').filter(visible=True)
    if not b.count(): print('back up:',vis(g)); g.locator('button').filter(visible=True).nth(2).tap(); g.wait_for_timeout(900)
    tap(g,'#fill',900); put(g,k,*A[1]); R=send(g,kb,'SENT HOME')
    a=k.new(R,wait=2200); show('HOME AGAIN',a,k); tap(a,'#lift',2600); show('LEMONS',a,k); tap(a,'#wash',2600); show('GLAZE',a,k); tap(a,'#under',1500); show('UNDER',a,k)
    print(k.er); k.sheet(O+f'round-{eng}.jpg',700,9); k.b.close()
