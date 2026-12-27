"""a note hidden in a coat, found by feel, unfolded twice, and something put back; then the coat again. python3 coat.py chrome|webkit [es] [quiet|bad|risk] [film]"""
import sys,math,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/pocket/'; fl='film' in sys.argv; kind=next((x for x in ('quiet','bad','risk') if x in sys.argv),'plain')
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,30)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('main')).inner_text())[:420]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): print(n,T(g)); print('   ',vis(g)[:420]); k.shot(g)
NOTE={'plain':('estuviste increíble el sábado.','you were wonderful on saturday.'),'quiet':('el abrigo de papá. todavía huele a él.','dad’s coat. it still smells of him.'),'bad':('ya llegó la biopsia.','the biopsy came back.'),'risk':('ya no puedo más','i can’t do this anymore.')}[kind][0 if es else 1]
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/pocket/',wait=1800,film=fl); show('PAGE',a,k); tap(a,'#make'); print(a.evaluate("[...document.querySelectorAll('dialog[open] input,dialog[open] textarea,dialog[open] select')].map(e=>e.id+'|'+e.type+'|'+(e.closest('label')?.textContent||e.getAttribute('aria-label')||'').trim().slice(0,60)+'|'+(e.options?[...e.options].map(o=>o.textContent).join(','):'')).join(' ;; ')"))
    f=a.locator('dialog[open] textarea').filter(visible=True).first; f.fill(NOTE); a.wait_for_timeout(500); show('HIDE',a,k)
    if fl: print(k.film(a,'#film',O+f'v-{eng}.mp4','#status'))
    tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:90]); k.shot(a)
    kb=k.other(); kb.S=k.S; g=kb.new(L,wait=2300); show('HALLWAY',g,k); 
    for i in range(14):
        b=g.locator('main button').filter(visible=True); names=[b.nth(j).inner_text() for j in range(b.count())]; w=next((j for j,n in enumerate(names) if re.search('feel|bring it|put it on|leave it|again|unfold|fold|doble|put .*down|table|keep|otra|toca|busca|seguir|sác|sacar|pliegue|abr|otro lado|desdobla|mesa|sigue|mete|saca|abre|open',n,re.I)),None)
        print('  ',i,names)
        if w is None: break
        b.nth(w).scroll_into_view_if_needed(); b.nth(w).tap(); g.wait_for_timeout(1500); show('NOW',g,k)
        if g.locator('dialog[open]').count(): break
    b=g.locator('main button').filter(has_text=re.compile('back|pon|deja|guarda|devuelve',re.I),visible=True); print('RETURN',b.count(),[b.nth(i).inner_text() for i in range(b.count())])
    if b.count():
        b.first.scroll_into_view_if_needed(); b.first.tap(); g.wait_for_timeout(900); show('PUT BACK',g,k)
        if g.locator('dialog[open] textarea').count():
            g.locator('dialog[open] textarea').filter(visible=True).first.fill('tú también. mira en el otro.' if es else 'so were you. check the other one.'); g.wait_for_timeout(300)
            z=g.locator('#thing'); z.select_option(index=9) if z.is_visible() and z.is_enabled() else None; k.shot(g); tap(g,'#send',900); R=kb.copied(g); print('BACK LINK',len(R or ''),(R or '')[:60])
            h=k.new(R,wait=2300); show('AGAIN',h,k); b=h.locator('main button').filter(has_text=re.compile('read|leer|lee',re.I),visible=True).first; b.scroll_into_view_if_needed(); b.tap(); h.wait_for_timeout(1500); show('READ',h,k)
    print(k.er); k.sheet(O+f'coat-{kind}-{eng}.jpg',700,8); k.b.close()
