"""four people hang their good bit. python3 hang.py chrome|webkit [es] [risk] [film]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/goodbit/'; fl='film' in sys.argv; risk='risk' in sys.argv
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"],a[href^=\"/es/awake\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>'#'+(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,34)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:620]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): g.evaluate('scrollTo(0,0)'); print(n,T(g)); print('   ',vis(g)[:560]); k.shot(g)
P=[('sam','el autobús me esperó'),('jo','nadie llamó'),('mo',None),('alex','los fideos')] if es else [('sam','the bus waited for me'),('jo','nobody rang'),('mo',None),('alex','soup')]
if risk: P[1]=('jo','ya no quiero estar aquí' if es else "i don’t want to be here anymore")
with sync_playwright() as p:
    k=Kit(p,eng); L=pre+'/goodbit/'; kk=k; er=[]
    for i,(n,b) in enumerate(P):
        g=kk.new(L,wait=1900,film=fl and i==3); show('OPEN '+n,g,k)
        if b: g.locator('#bit').fill(b); g.locator('#name').fill(n); g.wait_for_timeout(900 if risk and i==1 else 200)
        if risk and i==1: show('TYPED',g,k)
        tap(g,'#hang' if b else '#none',1900)
        if g.locator('#confirmBlue').filter(visible=True).count(): show('BLUE?',g,k); tap(g,'#confirmBlue',1900)
        show('HUNG '+n,g,k)
        if i==3 and fl:
            print(kk.film(g,'#film',O+f'v-{eng}.mp4','#status'))
        if i==3: break
        tap(g,'#send',900); L=kk.copied(g); print('LINK',len(L or ''),(L or '')[:80])
        if i==1 and risk: break
        o=kk.other() if i==0 else kk; 
        if i==0: o.S=k.S; er.append(k); kk=o
    show('END',g,k); print([x for q in er+[kk] for x in q.er]); k.sheet(O+f'hang-{"risk" if risk else "plain"}-{eng}.jpg',700,8); kk.b.close()
