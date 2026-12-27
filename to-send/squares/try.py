import sys,random; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/squares/'; random.seed(5)
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#call'),T(g,'#teams'),'TILE '+T(g,'#tile'),'NEWS '+T(g,'#news'),'GUIDE '+T(g,'#guide'),T(g,'#error'),'STEPS '+T(g,'#steps'),'RESULT '+T(g,'#result'),'PASS '+T(g,'#pass'),'FAIR '+T(g,'#fair'),T(g,'#status'),T(g,'#note')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all() if not x.evaluate("e=>!!e.closest('#grid')")]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    a=k.new('/squares/',film=film); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),T(a,'#intro'),btn(a))
    a.locator('#start').tap(); a.wait_for_timeout(300); print('maker:',T(a,'#firstStep')); a.locator('#top').fill('the ducks'); a.locator('#side').fill('the geese'); I=a.locator('#four input'); print('  prizes',[I.nth(i).input_value() or I.nth(i).get_attribute('placeholder') for i in range(I.count())]); I.nth(3).fill('the good chair'); k.shot(a); a.locator('#create button.gold').last.tap(); a.wait_for_timeout(500); print('board:',page(a),btn(a)); k.shot(a)
    def take(g,name,cells):
        for i in cells: g.locator(f'#grid [data-num="{i}"]').tap(); g.wait_for_timeout(40)
        g.locator('#name').fill(name) if g.locator('#name').is_visible() else None; g.wait_for_timeout(80); t=T(g,'#guide'); g.locator('#claim').tap(); g.wait_for_timeout(300); return t+' -> '+T(g,'#news')
    print('mabel takes:',take(a,'mabel',(0,11,22))); k.shot(a); a.locator('#send').tap(); a.wait_for_timeout(500); l=k.copied(a); print('sent',T(a,'#status'),len(l),l[:54])
    back=[]
    for i,(n,c) in enumerate((('sam',(22,23,24)),('alex',(50,51)),('sam',(77,)),('지우',(33,44,55)),('أمل',(60,61)))):
        o=k.other(); g=o.new(l); i==0 and (print('they see:',page(g),btn(g)),k.shot(g)); print(' ',n,take(g,n,c)); g.locator('#send').tap(); g.wait_for_timeout(300); back.append(k.copied(g)); g.close(); o.c.close()
    for x in back: a.goto('about:blank'); a.goto(x); a.wait_for_timeout(350)
    print('combined:',page(a)[:900],btn(a)); k.shot(a); a.locator('#list').tap(); a.wait_for_timeout(300); print('by name:',T(a,'#inside')); k.shot(a); a.locator('#panel .back').tap(); a.wait_for_timeout(200)
    a.locator('#closeBoard').tap(); a.wait_for_timeout(400); print('close?',T(a,'#panel')[:600],[x.inner_text() for x in a.locator('#inside button:visible,#inside option').all()]); k.shot(a); a.locator('#inside button.gold,#inside button').last.tap(); a.wait_for_timeout(3500); print('draw:',T(a,'#caption'),btn(a)); k.shot(a); a.wait_for_timeout(9500); print('  then:',T(a,'#caption')); k.shot(a)
    a.locator('#show .back').tap() if a.locator('#show .back').is_visible() else None; a.wait_for_timeout(400); print('drawn:',page(a)[:900],btn(a)); k.shot(a)
    a.locator('#x').fill('7'); a.locator('#y').fill('3'); a.locator('#whistle').tap(); a.wait_for_timeout(700); print('quarter one 7-3:',T(a,'#result'),'|',T(a,'#call'),'|',T(a,'#tile')); k.shot(a); a.locator('#send').tap(); a.wait_for_timeout(300); l2=k.copied(a); print('sent',len(l2))
    a.locator('#save').tap(); a.wait_for_timeout(1200); print('picture:',T(a,'#note'),a.evaluate("[...document.querySelectorAll('img')].map(i=>[i.id,i.naturalWidth,i.naturalHeight,i.hidden])")); k.shot(a); a.locator('#panel .back').tap() if a.locator('#panel .back').is_visible() else None; a.wait_for_timeout(200)
    if film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
    o=k.other(); g=o.new(l2); print('late friend sees:',page(g)[:700],btn(g)); k.shot(g); g.close(); a.close()
    e=k.other().new('/es/squares/'); print('es:',T(e,'#intro'),btn(e)); k.shot(e); e.locator('#start').tap(); e.wait_for_timeout(300); print('es maker:',T(e,'#maker')[:500]); k.shot(e); e.close()
    for name,x in (('cut short',l2[:-9]),('nothing','/squares/you/')): q=k.other().new(x,wait=700); print(name,T(q,'#bad'),page(q)[:200]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
