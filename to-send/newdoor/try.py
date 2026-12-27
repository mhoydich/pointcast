import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); full='full' in sys.argv
def picks(g): return [x.inner_text().split('\n')[0] for x in g.locator('#picks a').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/hi/',wait=900); k.shot(g); print(eng,w,'wide',g.evaluate('document.documentElement.scrollWidth'),'tall',g.evaluate('document.documentElement.scrollHeight'),'presents',g.locator('#shelf li').count()); print('first:',picks(g))
    asks="my dad is 70 on friday|my mom's birthday|good luck on the exam|she's sick|thank you|i miss you|i'm sorry|flowers|a bedtime story for my nephew|new job|she got the job|her dog died|her brother killed himself|new baby|happy new year|happy anniversary|he passed the bar|something funny for my brother|homesick|our song|a puzzle|my best friend is moving away|mi papá cumple 70 el viernes|te extraño|gracias|goodnight|come over for dinner on saturday|we moved, here's how to get there|my mom's lasagna recipe|a new year's resolution with my brother|thanks for everything, dad|happy new year to everybody on my list|a rainy day|a map to our house|puppets for my niece|receta de mi abuela|una invitación|xyzzy".split('|')
    for a in asks:
        g.locator('#q').fill(a); g.wait_for_timeout(330); print(f'  {a:42}',picks(g),'|',g.locator('#notice').inner_text()[:70].replace('\n',' '))
        if a in ("my dad is 70 on friday","her brother killed himself","xyzzy"): g.evaluate('scrollTo(0,0)'); g.wait_for_timeout(500); k.shot(g)
    for a in ("i want to die","i want to die laughing","quiero morir",''):
        g.locator('#q').fill(a); g.wait_for_timeout(330); v=[i for i in ('mix','lang','ways','picks','more','shelf','intro') if g.locator('#'+i).is_visible()]; print(f'  {a!r:28} on the page:',v,'|',g.locator('#notice').inner_text()[:150])
        if a and 'laugh' not in a: g.evaluate('scrollTo(0,0)'); k.shot(g)
    print('   links:',g.evaluate("()=>{document.querySelector('#q').value='i want to die';document.querySelector('#q').dispatchEvent(new Event('input'));return [...document.querySelectorAll('#notice a')].map(a=>a.href)}")); g.locator('#q').fill(''); g.wait_for_timeout(300)
    g.locator('#ways button').nth(3).tap(); g.wait_for_timeout(300); print('hug:',picks(g)); g.locator('#more').tap(); g.wait_for_timeout(200); print('another:',picks(g)); g.locator('#mix').tap(); g.wait_for_timeout(200); print('surprise:',picks(g)); g.locator('#lang').tap(); g.wait_for_timeout(300); g.evaluate('scrollTo(0,0)'); k.shot(g); print('español:',picks(g),g.locator('h1').inner_text(),g.locator('#shelf h2').first.inner_text()); g.locator('#lang').tap()
    if full:
        g.evaluate("()=>document.querySelectorAll('img').forEach(i=>i.loading='eager')"); g.wait_for_timeout(900); g.screenshot(path=f'/home/claude/work/newdoor/full-{eng}-{w}.png',full_page=True); print('missing pictures',g.evaluate("[...document.images].filter(i=>!i.naturalWidth).length"))
    print('errors',k.er); k.sheet(f'/home/claude/work/newdoor/try-{eng}-{w}.jpg',760,8); k.b.close()
