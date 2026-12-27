"""a folder, two who take a job on the same link at once, the copies joined, and the night. python3 job.py chrome|webkit [es] [film]"""
import sys,math,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/heist/'
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value||'').trim().slice(0,30)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',g.locator('main').inner_text())[:460]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): print(n,T(g)); print('   ',vis(g)[:700]); k.shot(g)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/heist/',wait=1800,film='film' in sys.argv); tap(a,'#start'); show('START',a,k)
    a.locator('#what').fill('la última rebanada.' if es else 'dad’s good biscuits.'); a.locator('#whose').fill('nuestra' if es else 'ours'); tap(a,'#next'); show('JOB',a,k)
    def role(g,k,n,name,thing):
        g.locator('#job').select_option(index=n); g.locator('#name').fill(name); g.locator('#thing').fill(thing); g.wait_for_timeout(250); k.shot(g); tap(g,'#add',1400); show('IN',g,k)
    def link(g,k): tap(g,'#send',900); return k.copied(g)
    N=[('mo','un trombón'),('jo','mi tía'),('지우','🧦'),('أمل','una sombrilla y un caballo muy chiquito')] if es else [('mo','a trombone'),('jo','my aunt'),('지우','🧦'),('أمل','an umbrella and a very small horse'[:24])]
    role(a,k,1,*N[0]); L=link(a,k); print('LINK',len(L or ''),L[:80]); kb=k.other(); kb.S=k.S; kc=k.other(); kc.S=k.S; out=[]
    for kk,n,(w,t) in ((kb,1,N[1]),(kc,5,N[2])):
        g=kk.new(L,wait=1800); show('OPEN',g,k); b=g.locator('#join,#take,#work button').filter(visible=True)
        if not g.locator('#job').is_visible(): print('  ->',b.count(),b.first.inner_text()); b.first.scroll_into_view_if_needed(); b.first.tap(); g.wait_for_timeout(900)
        role(g,kk,n,w,t); out.append(link(g,kk)); print('L',len(out[-1] or ''))
    a=k.new(out[0],wait=1800,film='film' in sys.argv); show('BACK',a,k)
    tap(a,'#merge',800); show('MERGE',a,k); f=a.locator('textarea,input:not([readonly])').filter(visible=True); n=f.count(); print('  inputs',n); (f.nth(0).fill(out[1]) if n==1 else [f.nth(i).fill(out[i]) for i in range(n)]); b=a.locator('main button').filter(has_text=re.compile('join|together|unir|junt',re.I),visible=True).last; print('press',b.inner_text()); b.tap(); a.wait_for_timeout(1400); show('MERGED',a,k)
    tap(a,'#go',2500); k.shot(a); a.wait_for_timeout(16000); k.shot(a); tap(a,'#read',900); print('NIGHT',re.sub(r'\s*\n\s*','\n   ',(a.locator('dialog[open]').first if a.locator('dialog[open]').count() else a.locator('body')).inner_text())[:3600]); k.shot(a)
    if 'film' in sys.argv:
        a.locator('dialog[open] button').filter(visible=True).last.tap(); a.wait_for_timeout(700)
        for q in ('#back','#return','#folder'): 
            if a.locator(q).is_visible(): tap(a,q,900); break
        print(vis(a)); print(k.film(a,'#film',O+f'v-{eng}.mp4','#status'))
    print(k.er); k.sheet(O+f'job-{eng}.jpg',700,8); k.b.close()
