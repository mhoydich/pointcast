"""what's on a page: python3 look.py NAME[/you/#…] chrome|webkit [es] [step step …] ; a step is #sel to tap, #sel=text to fill, ~ms to wait, * to print"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
name=sys.argv[1]; a=sys.argv[2:]; eng=next((x for x in a if x in('chrome','webkit')),'chrome'); es='es' in a; a=[x for x in a if x not in('chrome','webkit','es')]
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>'#'+(b.id||b.name||b.className||b.type)+(b.tagName=='INPUT'||b.tagName=='TEXTAREA'||b.tagName=='SELECT'?'['+b.type+' '+(b.maxLength>0?b.maxLength:'')+']':'')+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,34)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:700]
with sync_playwright() as p:
    k=Kit(p,eng); g=k.new(name if name.startswith('http') else ('/es' if es else '')+'/'+name+('/' if '/' not in name else ''),wait=2200)
    def out(): print('TEXT',T(g)); print('HAS',vis(g)[:1500]); k.shot(g)
    out()
    for s in a:
        if s=='*': out(); continue
        if s=='link': print('LINK',k.copied(g)); continue
        if s[0]=='~': g.wait_for_timeout(int(s[1:])); continue
        q,_,v=s.partition('='); e=g.locator(q).filter(visible=True).first
        try:
            e.scroll_into_view_if_needed(timeout=4000)
            if _: e.fill(v)
            else: e.tap(timeout=4000)
        except Exception as x: print('!!',s,str(x)[:160])
        g.wait_for_timeout(700)
    print(k.er); k.sheet('/tmp/look.jpg',760,6); k.b.close()
