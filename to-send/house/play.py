"""what every play-through starts with"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
A=sys.argv[1:]; eng='webkit' if 'webkit' in A else 'chrome'; es='es' in A; pre='/es' if es else ''; fl='film' in A
vis=lambda g:g.evaluate("[...((document.querySelector('dialog[open]'))||document).querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"],a[href^=\"/es/awake\"],a[href*=\"/say/\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>'#'+(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,40)).join(' | ')")
T=lambda g,n=460:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:n]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def has(g,s): return g.locator(s).filter(visible=True).count()>0
def show(n,g,k): g.evaluate('scrollTo(0,0)'); print(n,T(g)); print('   ',vis(g)[:460]); k.shot(g)
def heard(g,said): # what a screen reader has just been told
    t=re.sub(r'\s+',' ',g.evaluate("[...document.querySelectorAll('[role=status],[role=alert],[aria-live]')].map(e=>e.textContent.trim()).filter(Boolean).join(' · ')"))
    if t!=said: print('      “'+t[:200]+'”')
    return t
