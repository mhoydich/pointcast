import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/onmyway/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'h1'),T(g,'#place'),T(g,'#box'),T(g,'#hint'),T(g,'details'),T(g,'#privacy')) if x); tools=lambda g:[b.inner_text() for b in g.locator('#actions button:visible').all()]; info=lambda g:T(g,'#status')
b=lambda g,t:g.locator('button:visible',has_text=t).first
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/onmyway/',film=film); g.wait_for_timeout(800); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',page(g),tools(g))
    print('stops:',g.locator('#stop option').all_inner_texts(),'words:',g.locator('#words option').all_inner_texts())
    for i in (4,7,10): g.locator('#stop').select_option(index=i); g.wait_for_timeout(1300); k.shot(g); print('  at',i,':',page(g)[:260])
    g.locator('#stop').select_option(index=0); g.locator('#words').select_option(index=5); g.wait_for_timeout(200); g.locator('#own').fill('be there in 5'); g.wait_for_timeout(600); k.shot(g); print('own words:',page(g)[:200],tools(g))
    if film: k.film(g,'#actions button >> nth=1',O+f'v-{eng}.mp4','#status')
    b(g,'send').tap(); g.wait_for_timeout(700); l=k.copied(g); print('sent:',info(g),len(l),'|',page(g)[:300],tools(g)); k.shot(g)
    # on another phone
    def other(link): a=k.new(link); a.evaluate('localStorage.clear();sessionStorage.clear()'); a.goto('about:blank'); a.goto(link if link.startswith('http') else B+link); a.wait_for_timeout(1500); return a
    a=other(l); k.shot(a); print('they see:',page(a),tools(a)); b(a,'answer').tap(); a.wait_for_timeout(400); k.shot(a); print('answers:',tools(a)); a.locator('#actions button').nth(1).tap(); a.wait_for_timeout(700); r=k.copied(a); print('answered:',info(a),len(r),'|',page(a)[:300],tools(a)); k.shot(a); a.close()
    # the sender again: moved on
    q=other(r); k.shot(q); print('sender sees the answer:',page(q)[:300],tools(q)); q.close()
    m=[x for x in tools(g) if 'moved' in x]; print('moved button:',m)
    if m:
        b(g,'moved').tap(); g.wait_for_timeout(600); print('  then:',page(g)[:240],tools(g)); g.locator('#stop').select_option(index=12) if g.locator('#stop').is_visible() else None; g.wait_for_timeout(700); k.shot(g); print('  the car:',page(g)[:300],tools(g)); s=b(g,'send'); 
        if s.count(): s.tap(); g.wait_for_timeout(900); print('  sent:',info(g),page(g)[:300],tools(g)); k.shot(g); l2=k.copied(g); z=other(l2); k.shot(z); print('  they see the car:',page(z),tools(z)); z.close()
    for name,x in (('cut short',l[:-9]),('nothing','/onmyway/you/')): q=k.new(x,wait=600); print(name,page(q)[:200]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
