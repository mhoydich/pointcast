import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#news').inner_text().replace('\n',' | ')[:110],g.locator('main > p').inner_text()[:70],[b.inner_text() for b in g.locator('header button,main button').all() if b.is_visible()])
def answer(g,s,ms=1300): g.locator('main input').fill(s); g.locator('main form button').tap(); g.wait_for_timeout(ms)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/hunt/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); g.locator('#start').tap(); g.wait_for_timeout(500); k.shot(g); g.wait_for_timeout(900); k.shot(g); print('open:',st(g)); answer(g,'moon',300); print(' wrong:',st(g)); answer(g,'star',300); print(' wrong twice:',st(g)); g.locator('#bird').tap(); g.wait_for_timeout(100); print(' parrot:',st(g)); k.shot(g); answer(g,' SUN '); print(' found:',st(g))
    for s in ('cat','bee','fox'): answer(g,s)
    k.shot(g); print('treasure:',st(g))
    g.locator('#make').tap(); g.wait_for_timeout(400); s=g.locator('dialog select'); s.select_option('about eleven'); print('clues',g.locator('fieldset').count()); [g.locator('#less').tap() for _ in range(4)]; F=g.locator('fieldset'); print('left',F.count()); F.nth(0).locator('textarea').fill('look where the rain goes when it comes inside.'); F.nth(0).locator('input').nth(0).fill('Éléphant'); F.nth(0).locator('input').nth(1).fill('the umbrella stand'); g.locator('dialog > label textarea').fill('it’s behind the cereal. share it.'); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/hunt/v-{eng}.mp4','#status')
    if eng=='chrome':
        g.evaluate("window.print=()=>{window.__printed=1}"); g.locator('#paper').tap(); print('print:',g.evaluate('window.__printed'),g.locator('#status').inner_text()); g.pdf(path='/tmp/hunt.pdf',prefer_css_page_size=True); print(subprocess.run(['pdfinfo','/tmp/hunt.pdf'],capture_output=True,text=True).stdout.split('Pages:')[1][:60].replace('\n',' ')); subprocess.run(['pdftoppm','-r','70','-png','/tmp/hunt.pdf','/tmp/hunt'])
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l),'word in the link:','phant' in l); g.close()
    q=k.new(l+'.',wait=900); print('they open it:',st(q)); q.locator('#start').tap(); q.wait_for_timeout(1300); answer(q,'elephent'); print('one letter wrong:',st(q)); q.reload(); q.wait_for_timeout(800); print('reloaded:',st(q)); q.locator('#start').tap(); q.wait_for_timeout(1300); k.shot(q); print('still there:',st(q)); q.close()
    q=k.new('/hunt/',wait=300); u=q.evaluate("()=>location.origin+'/hunt/you/#'+GIFT.write(['تحت الوسادة',['ابحث في الحذاء','قمر'],['خلف الكرسي','شمس'],['في الجيب','بحر']])"); q.close(); q=k.new(u,wait=700); q.locator('#start').tap(); q.wait_for_timeout(1300); [answer(q,s) for s in ('قمر','شمس','بحر')]; k.shot(q); print(st(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/hunt/you/')): q=k.new(x,wait=700); print(name,q.locator('#bad').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/hunt/try-{eng}-{w}.jpg',600,9); k.b.close()
