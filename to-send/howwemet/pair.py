"""two versions of the same meeting: one tells it, the other tells it blind, then both are played. python3 pair.py chrome|webkit [es] [film] [hard]"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; pre='/es' if 'es' in sys.argv else ''; film='film' in sys.argv; hard='hard' in sys.argv; O='/home/claude/work/howwemet/'
T=lambda g,s='main': __import__('re').sub(r'\s*\n\s*',' / ',g.locator(s).first.inner_text()).strip()
vis=lambda g:' | '.join(g.evaluate("[...document.querySelectorAll('button,input:not([hidden]),select,textarea')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className||b.tagName)+':'+(b.textContent||b.value||'').trim().slice(0,24))"))
def tap(g,s,ms=450): e=g.locator(s).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
def answer(g,ch,words):
    for n in range(5):
        q=T(g,'#work')[:200]; b=g.locator('#work button[id^=answer]'); m=b.count(); print('  q',n+1,q[:150])
        if hard and n==1:
            h=g.locator('#work button').filter(has_text='not a good day' if not pre else 'no fue un buen día')
            if h.count(): h.first.scroll_into_view_if_needed(); h.first.tap(); g.wait_for_timeout(400); print('   hard'); 
            else: b.nth(ch[n]%m).tap()
        elif m: b.nth(ch[n]%m).scroll_into_view_if_needed(); b.nth(ch[n]%m).tap(); g.wait_for_timeout(300)
        if g.locator('#speaker0').count(): tap(g,'#speaker%d'%(ch[n]%2),250)
        f=g.locator('#work textarea:visible, #work input:visible')
        if f.count() and (n==4 or not m): f.first.fill(words); g.wait_for_timeout(100)
        k.shot(g); print('   ',vis(g)[:260])
        for s in ('#go','#next','#ask','#done','#finish','#tell','#play'):
            if g.locator(s).count() and g.locator(s).first.is_visible() and g.locator(s).first.is_enabled(): tap(g,s,600); break
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/howwemet/',wait=1500,film=film); k.shot(a); tap(a,'#start',700); print(vis(a)); a.locator('#me').select_option(index=2); a.locator('#you').select_option(index=5); k.shot(a); tap(a,'#ask',700)
    answer(a,[0,1,2,0,1],'you had a sandwich in your coat.'); print('A after',T(a)[:500]); print(vis(a)); k.shot(a)
    tap(a,'#send',600); L=k.copied(a); print('LINK',len(L or ''),L)
    if film and a.locator('#film').is_visible(): print(k.film(a,'#film',O+f'solo-{eng}.mp4','#status'))
    b=k.other().new(L,wait=2200,film=film); print('B opens',T(b)[:300]); print(vis(b)); k.shot(b)
    for s in ('#start','#ask','#mine','#answer'):
        if b.locator(s).count() and b.locator(s).first.is_visible(): tap(b,s,700); print('B',s,T(b)[:200]); 
    answer(b,[1,0,2,3,0],'it was raining and you gave me half.'); print('B after',T(b)[:600]); print(vis(b)); k.shot(b); b.wait_for_timeout(9000); k.shot(b); b.wait_for_timeout(12000); k.shot(b); print('B end',T(b)[:700])
    if b.locator('#send').is_visible():
        tap(b,'#send',600); L2=k.copied(b); print('LINK2',len(L2 or ''))
        if film: print(k.film(b,'#film',O+f'v-{eng}.mp4','#status'))
        c=k.new(L2,wait=3000); print('A sees',T(c)[:500]); k.shot(c); c.wait_for_timeout(16000); k.shot(c); print('A end',T(c)[:500])
    print(k.er); k.sheet(O+f'pair-{eng}{"-es" if pre else ""}{"-hard" if hard else ""}.jpg',640,8); k.b.close()
