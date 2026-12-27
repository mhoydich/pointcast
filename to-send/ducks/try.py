import sys,random; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/ducks/'; random.seed(int(os.environ.get('SEED','3')))
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#notice'),T(g,'#message'),'SCORE '+T(g,'#score'),'H2 '+T(g,'h2'),'SAY '+T(g,'#say'),T(g,'#error'),T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all() if not x.evaluate("e=>!!e.closest('#squares')")]
with sync_playwright() as p:
    k=Kit(p,eng,w,h); o=k.other()
    a=k.new('/ducks/',film=film); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),'|',page(a),btn(a))
    a.locator('#help').tap(); a.wait_for_timeout(300); print('how:',T(a,'#bigger')); k.shot(a); a.locator('#bigger button').tap(); a.wait_for_timeout(200)
    n=a.locator('#squares button').count(); print('squares',n, a.locator('#squares button').first.bounding_box()); [a.locator('#squares button').nth(i).tap() for i in (0,3)]; a.wait_for_timeout(200); print('two by hand:',page(a)); a.locator('#squares button').nth(0).tap(); a.wait_for_timeout(150); print('picked up:',T(a,'#say')); a.locator('#squares button').nth(9).tap(); a.wait_for_timeout(150)
    a.locator('#actions button').first.tap(); a.wait_for_timeout(400); print('hidden:',page(a),btn(a)); a.locator('#name').fill('juniper'); a.locator('#line').fill('good luck, you’ll need it'); k.shot(a); a.locator('#send').tap(); a.wait_for_timeout(500); l=k.copied(a); print('sent:',page(a),len(l),l[:52]); k.shot(a)
    b=o.new(l); print('the other phone:',page(b),btn(b)); k.shot(b); b.locator('#actions button').first.tap(); b.wait_for_timeout(300); b.locator('#name').fill('sam'); print('  hidden:',page(b),btn(b)); b.locator('#actions button').last.tap(); b.wait_for_timeout(600); print('  now throw:',page(b),btn(b)); k.shot(b)
    tried={0:set(),1:set()}; near={0:[],1:[]}; turn=0
    def go(g,me):
        for _ in range(3):
            q=g.locator('#squares button'); names=[x.get_attribute('aria-label') or '' for x in q.all()]; free=[i for i,s in enumerate(names) if 'untried' in s]
            if not free or g.locator('#send').is_visible() and not g.locator('#squares button:not([disabled])').count(): break
            hints=[i for i,s in enumerate(names) if 'next door' in s]; m=int(len(names)**.5); cand=[j for i in hints for j in free if max(abs(i//m-j//m),abs(i%m-j%m))==1]; x=random.choice(cand or free); before=page(g); q.nth(x).tap(); g.wait_for_timeout(180)
        g.wait_for_timeout(250)
    go(b,1); print('  after three:',page(b),btn(b)); k.shot(b); b.locator('#line').fill('is that a lily pad'); b.locator('#send').tap(); b.wait_for_timeout(500); l=k.copied(b); print('  sent',len(l)); phones=[a,b]
    for t in range(60):
        g=phones[t%2]; g.goto('about:blank'); g.goto(l); g.wait_for_timeout(500)
        if t==0: print('back at the first:',page(g),btn(g)); k.shot(g); s=g.locator('#extra button').first; s.tap() if s.count() else None; g.wait_for_timeout(1500); k.shot(g); print('  their throws:',page(g),btn(g)); g.locator('#actions button').first.tap() if g.locator('#actions button').count() else None; g.wait_for_timeout(300)
        go(g,t%2); say=T(g,'#say')
        if not g.locator('#send').is_visible(): print('turn',t,'NO SEND',page(g),btn(g)); k.shot(g); break
        if t<3 or 'five' in say or 'win' in say or 'found all' in say: print('turn',t,page(g)[:420],btn(g))
        g.locator('#send').tap(); g.wait_for_timeout(350); l=k.copied(g)
        if '/5' in T(g,'#score') and ('5/5' in T(g,'#score') or '· 5' in T(g,'#score')) or g.locator('#extra button',has_text='again?').count(): print('END? turn',t,page(g),btn(g)); k.shot(g); 
        if g.locator('#extra button',has_text='again?').count(): 
            z=phones[(t+1)%2]; z.goto('about:blank'); z.goto(l); z.wait_for_timeout(6500); print('the other sees:',page(z),btn(z)); k.shot(z)
            print('record:',z.locator('#record li').all_inner_texts()[:4] if z.locator('#record').count() else ''); 
            if film: k.film(a if a.locator('#film').is_visible() else z,'#film',O+f'v-{eng}.mp4','#status')
            z.locator('#extra button',has_text='again?').tap(); z.wait_for_timeout(500); print('again:',page(z),btn(z)); break
    print('length of the last link',len(l)); a.close(); b.close()
    e=k.other().new('/es/ducks/'); print('es:',page(e),btn(e)); k.shot(e); e.locator('#actions button').first.tap(); e.wait_for_timeout(300); print('es:',page(e),btn(e)); k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/ducks/you/')): q=k.other().new(x,wait=700); print(name,page(q)[:200]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
