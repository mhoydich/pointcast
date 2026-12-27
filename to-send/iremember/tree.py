"""a tree goes round: python3 tree.py chrome|webkit [es] [about|risk] [film]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/iremember/'; fl='film' in sys.argv; kind=next((x for x in ('about','risk') if x in sys.argv),'plain')
vis=lambda g:g.evaluate("[...((document.querySelector('dialog[open]'))||document).querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"],a[href^=\"/es/awake\"],a[href*=\"/say/\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>'#'+(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,30)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:520]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): g.evaluate('scrollTo(0,0)'); print(n,T(g)); print('   ',vis(g)[:420]); k.shot(g)
M={'plain':[('you let the dog drive the boat.',7,1),('you sang at my graduation. louder than the band.',5,3),('the snow day we built a sofa.',0,4),('soup, when i had nothing in the house.',10,2)],
 'about':[('he waved at every train.',3,1),('her hands always smelled of oranges.',6,3),('he let me win. i found out years later.',11,2),('she danced in the kitchen.',1,4)],
 'risk':[('the night i didn’t want to be here anymore, and you came.',9,1),('i don’t want to be here anymore',2,2)]}[kind]
ME={'plain':[('dejaste que el perro llevara la lancha.',7,1),('cantaste en mi graduación, más fuerte que la banda.',5,3),('el día que nevó hicimos un sofá.',0,4),('la sopa, cuando no había nada en mi casa.',10,2)],
 'about':[('saludaba a todos los trenes.',3,1),('sus manos olían siempre a naranja.',6,3),('me dejaba ganar. me enteré años después.',11,2),('bailaba en la cocina.',1,4)],
 'risk':[('la noche que ya no quería vivir, y viniste.',9,1),('ya no quiero vivir',2,2)]}[kind]
M=[(a,min(b,4) if False else b,c) for a,b,c in (ME if es else M)]
def hang(g,k,m,first=False):
    tap(g,'#new' if first else '#add')
    if first:
        g.locator('#name').fill('Mabel')
        if kind=='about': g.locator('#voice').select_option('1')
    g.locator('#note').fill(m[0]); n_=g.locator('#when option').count(); print('  times',n_,g.locator('#when').inner_text().replace(chr(10),'|')[:120],'· things',g.locator('#what').inner_text().replace(chr(10),'|')[:200]) if first else 0; g.locator('#when').select_option(index=m[1]*n_//12); g.locator('#what').select_option(index=m[2]); g.wait_for_timeout(600)
    show('HANG',g,k); tap(g,'#send',900); print('status',g.locator('#status').inner_text()); L=k.copied(g); print('LINK',len(L or ''),(L or '')[:70]); return L
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/iremember/',wait=2500,film=fl); show('FRONT',a,k); L=hang(a,k,M[0],True)
    ks=[k]; 
    for m in M[1:]:
        q=k.other(); q.S=k.S; q.er=k.er; g=q.new(L,wait=3000,film=fl); show('OPENED',g,k); L=hang(g,q,m)
    q=k.other(); q.S=k.S; q.er=k.er; g=q.new(L,wait=2600,film=fl); g.wait_for_timeout(400)
    n=len(M); print('branches',g.evaluate("document.querySelectorAll('#entries button').length"))
    for i in range(n+2):
        if g.locator('#next').is_disabled(): break
        tap(g,'#next',1500); print('  page',i,re.sub(r'\s+',' ',g.locator('#reading').inner_text())[:160]); k.shot(g)
    tap(g,'#prev',900)
    if g.locator('#echo').filter(visible=True).count():
        tap(g,'#echo',900); show('SO DO I',g,k); tap(g,'#send',900); R=q.copied(g); print('BACK',len(R or ''),(R or '')[:70])
        if R: h=k.new(R,wait=2500); show('RECEIVED',h,k)
    if fl:
        if g.locator('dialog[open]').count(): tap(g,'#back')
        tap(g,'#pass'); show('PASS',g,k); print(q.film(g,'#film',O+f'v-{kind}-{eng}.mp4','#status'))
    print(k.er); k.sheet(O+f'tree-{kind}-{eng}.jpg',600,9); k.b.close()
