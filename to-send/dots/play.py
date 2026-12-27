"""two people and a very slow garden. python3 play.py chrome|webkit [es] [film] [N turns]"""
import sys,re,random; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/dots/'; fl='film' in sys.argv; N=next((int(x) for x in sys.argv if x.isdigit()),7); random.seed(5)
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"],a[href^=\"/es/awake\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>'#'+(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,26)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:360]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): g.evaluate('scrollTo(0,0)'); print(n,T(g)); print('   ',vis(g)[:360]); k.shot(g)
def plant(g,i):
    # a real thumb on a real gap for the first few, the list after that
    s=g.locator('summary').filter(visible=True).first; 
    if not g.locator('#hedge').is_visible(): s.tap(); g.wait_for_timeout(250)
    for r in range(8):
        g.locator('#rowPick').select_option(index=random.randrange(6)); g.wait_for_timeout(120); o=g.evaluate("[...document.querySelector('#hedge').options].map((o,i)=>[i,o.disabled,o.textContent])"); f=[x for x in o if x[0] and not x[1]]
        if f: break
    c=random.choice(f); g.locator('#hedge').select_option(index=c[0]); g.wait_for_timeout(150)
    if i==1: g.locator('#note').fill('hoy llovió' if es else 'it rained today')
    tap(g,'#plant',900); return c[2]
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/dots/',wait=1500); tap(a,'#start'); a.locator('#name').fill('sam'); tap(a,'#p2',250); tap(a,'#join',900); kb=k.other(); kb.S=k.S; L=None
    who=[k,kb]; g=a
    for i in range(N):
        kk=who[i%2]
        if i:
            g=kk.new(L,wait=1500,film=fl and i==N-1)
            if i<4: show(f'TURN {i}',g,k)
            for s in ('#take','#mine','#go','#play','#answer','#plantMine','#turn'):
                if g.locator(s).filter(visible=True).count(): tap(g,s,700); break
            if g.locator('#name').filter(visible=True).count(): g.locator('#name').fill('jo'); tap(g,'#p0',250); tap(g,'#join',900)
        if not g.locator('#rowPick').count(): show('STUCK',g,k); break
        w=plant(g,i); print('   planted',w)
        if i in (0,1,N-1): show('PLANTED',g,k)
        if i==N-1 and fl and g.locator('#film').filter(visible=True).count(): print(kk.film(g,'#film',O+f'v-{eng}.mp4','#status'))
        if g.locator('#send').filter(visible=True).count(): tap(g,'#send',800); L=kk.copied(g); print('LINK',len(L or ''),(L or '')[:70])
        else: show('NO SEND',g,k); break
    print(k.er,kb.er); k.sheet(O+f'play-{eng}.jpg',640,9); k.b.close()
