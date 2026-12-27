import sys,datetime; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/visiting/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'h1'),T(g,'#title'),'VOICE '+T(g,'#voice'),T(g,'#rest'),'RULES '+T(g,'#rules'),'HELP '+T(g,'#help'),T(g,'#answer'),T(g,'#alert'),'BOOK '+T(g,'#book'),'HINT '+T(g,'#hint'),T(g,'#status'),T(g,'#picNote')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    a=k.new('/visiting/',film=film); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),'|',page(a)[:900],btn(a))
    a.locator('#ding').tap(); a.wait_for_timeout(500); print('ding on the sample:',T(a,'#voice'),'| dialog',a.locator('#guest').is_visible()); a.locator('#guest .back').tap() if a.locator('#guest').is_visible() else None
    a.locator('#new').tap(); a.wait_for_timeout(400); print('maker:',T(a,'#maker')[:700]); a.locator('#boss').fill('biscuit'); day=(datetime.date.today()+datetime.timedelta(days=2)).isoformat(); a.locator('#day').fill(day)
    for i in (28,29,34): a.locator('#hour').select_option(index=i); a.locator('#add').tap(); a.wait_for_timeout(80)
    print('  chosen',T(a,'#chosen'),T(a,'#timeError')); q=a.locator('#quick button, #quick label'); print('  quick rules',q.count(),[x[:40] for x in q.all_inner_texts()]); 
    for i in range(min(2,q.count())): q.nth(i).tap()
    k.shot(a); a.locator('#custom').fill('shoes off, please'); a.locator('#addRule').tap(); a.locator('#wish').fill('soup'); a.locator('#addHelp').tap(); a.wait_for_timeout(150); print('  picked',T(a,'#picked'),'| wants',T(a,'#wants'),T(a,'#ruleError'),T(a,'#helpError')); a.locator('#create button.gold').tap(); a.wait_for_timeout(700); print('open:',T(a,'#makeError'),page(a)[:900],btn(a)); k.shot(a)
    a.locator('#send').tap(); a.wait_for_timeout(400); l=k.copied(a); print('sent',len(l),l[:54])
    if film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
    o=k.other(); b=o.new(l); print('grandma sees:',page(b)[:900],btn(b)); k.shot(b); b.locator('#ring').tap(); b.wait_for_timeout(600); print('  book:',T(b,'#guest')[:600]); b.locator('#visitor').fill('mabel'); s=b.locator('#slots button, #slots label, #slots input'); s.nth(1).tap(); b.wait_for_timeout(100); k.shot(b); b.locator('#save').tap(); b.wait_for_timeout(600); print('  after:',T(b,'#signError'),page(b)[:700],btn(b)); k.shot(b); b.locator('#send').tap(); b.wait_for_timeout(400); r1=k.copied(b)
    o2=k.other(); c=o2.new(l); c.locator('#ring').tap(); c.wait_for_timeout(400); c.locator('#visitor').fill('sam'); c.locator('#slots button, #slots label, #slots input').nth(1).tap(); c.locator('#save').tap(); c.wait_for_timeout(400); c.locator('#send').tap(); c.wait_for_timeout(300); r2=k.copied(c); print('two for the same time:',len(r1),len(r2))
    for x in (r1,r2): a.goto('about:blank'); a.goto(x); a.wait_for_timeout(500)
    print('the desk now:',page(a)[:900],btn(a)); k.shot(a); a.locator('#send').tap(); a.wait_for_timeout(300); l3=k.copied(a); c.goto('about:blank'); c.goto(l3); c.wait_for_timeout(500); print('sam now sees:',page(c)[:600],btn(c)); k.shot(c)
    a.locator('#pause').tap(); a.wait_for_timeout(600); print('not yet:',page(a)[:600],btn(a)); k.shot(a); a.locator('#send').tap(); a.wait_for_timeout(300); l4=k.copied(a); b.goto('about:blank'); b.goto(l4); b.wait_for_timeout(500); print('mabel, not yet:',page(b)[:600],btn(b)); k.shot(b); b.locator('#wave').tap(); b.wait_for_timeout(400); print('  wave:',T(b,'#guest')[:300]); b.close(); c.close(); a.close()
    e=k.other().new('/es/visiting/'); print('es:',page(e)[:700],btn(e)); k.shot(e); e.locator('#new').tap(); e.wait_for_timeout(300); print('es maker:',T(e,'#maker')[:500]); k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/visiting/you/')): z=k.other().new(x,wait=700); print(name,page(z)[:160]); z.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
