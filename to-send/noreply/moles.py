"""two moles and a reply button. python3 moles.py chrome|webkit [es] [ask|bad|risk] [film] [fast]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/noreply/'; fl='film' in sys.argv; kind=next((x for x in ('ask','bad','risk') if x in sys.argv),'plain'); fast='fast' in sys.argv
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"],a[href^=\"/es/awake\"],a[href*=\"/say/\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>'#'+(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,40)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:460]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): g.evaluate('scrollTo(0,0)'); print(n,T(g)); print('   ',vis(g)[:420]); k.shot(g)
W={'plain':('vi un perro con tu corte de pelo.','i saw a dog with your haircut.'),'ask':('¿recoges tú a los niños?','are you picking up the kids?'),'bad':('se murió esta mañana. no quería que te enteraras por otro.','he died this morning. i didn’t want you to hear it from somebody else.'),'risk':('ya no puedo con esto','i’m not going to be around much longer.')}[kind][0 if es else 1]
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/noreply/',wait=1500,film=fl); tap(a,'#make'); a.locator('#note').fill(W); a.wait_for_timeout(500)
    if kind in ('plain','ask'): tap(a,'#item0',200); tap(a,'#item5',200)
    show('MAKE',a,k); tap(a,'#see',900); show('SEE',a,k)
    if fl: print(k.film(a,'#film',O+f'v-{kind}-{eng}.mp4','#status'))
    tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:80])
    q=k.other(); q.S=k.S; g=q.new(L,wait=1300); show('FRIEND',g,k); said=''
    for i in range(16 if not fast else 40):
        if fast: # two thumbs all over the room
            b=g.locator('#picture').bounding_box(); g.touchscreen.tap(b['x']+b['width']*(.2+.6*((i*7)%10)/10),b['y']+b['height']*(.3+.5*((i*3)%10)/10))
        g.wait_for_timeout(2200 if not fast else 700); t=re.sub(r'\s+',' ',g.locator('#live').inner_text()+' · '+g.locator('#care').inner_text())
        if t!=said: print('   ',i,t[:200]); said=t
        if i%2==0 and (not fast or i%8==0): k.shot(g)
    show('AFTER',g,k); b=g.locator('#work button,#more button').filter(visible=True); print([x.inner_text()[:50] for x in b.all()])
    for x in b.all():
        if re.search(r'have that back|regres',x.inner_text(),re.I): x.tap(); break
    g.wait_for_timeout(4500); show('BACK AGAIN',g,k)
    if g.locator('#returned').filter(visible=True).count(): tap(g,'#returned',900); show('ANSWER',g,k)
    h=q.new(L,wait=2500); show('TOMORROW',h,k)
    print(k.er,q.er); k.sheet(O+f'moles-{kind}-{eng}{"-fast" if fast else ""}.jpg',560,8); k.b.close()
