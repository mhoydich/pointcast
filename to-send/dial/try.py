import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text(),g.locator('#tune').evaluate('e=>e.ariaValueText'),[b.inner_text() for b in g.locator('button').all() if b.is_visible()])
def dialat(g,x): b=g.evaluate("()=>{const r=document.querySelector('canvas').getBoundingClientRect();return [r.width,r.height]}"); s=min(b[0]/400,b[1]/510); return (b[0]/2+(x*1.45-145)*s,b[1]*.49-100*s)
def turn(k,g,a,b,n=26,step=24): k.drag(g,[dialat(g,a+(b-a)*i/n) for i in range(n+1)],step=step)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/dial/',film=True,wait=1600); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g))
    turn(k,g,40,66); g.wait_for_timeout(500); k.shot(g); print('66:',st(g)[1]); turn(k,g,66,95); g.wait_for_timeout(500); k.shot(g); print('95:',st(g)[1]); turn(k,g,95,136); g.wait_for_timeout(1500); k.shot(g); print('there:',st(g))
    b=g.evaluate("()=>{const r=document.querySelector('canvas').getBoundingClientRect();return [r.width,r.height]}"); s=min(b[0]/400,b[1]/510); cx,cy=b[0]/2+105*s,b[1]*.49+87*s
    k.drag(g,[(cx+40*s*math.cos(t*.35),cy+40*s*math.sin(t*.35)) for t in range(16)],step=20); g.wait_for_timeout(400); k.shot(g); print('knob:',st(g)[1])
    for _ in range(3): g.keyboard.press('ArrowLeft')
    g.wait_for_timeout(400); print('keys:',st(g)[1])
    g.locator('#call').tap(); g.wait_for_timeout(400); k.shot(g); f=g.locator('dialog input'); f.nth(0).fill('juniper'); f.nth(1).fill('sam'); g.locator('#idea').tap(); print('line:',g.locator('textarea').input_value()); g.locator('textarea').fill('play it loud enough for next door.'); g.locator('select').select_option('brass band'); g.locator('#band').fill('1047'); print(g.locator('output').inner_text()); g.locator('#play').tap(); g.wait_for_timeout(300); print('listen:',g.locator('#play').inner_text()); g.locator('#play').tap()
    if film: k.film(g,'#film',f'/home/claude/work/dial/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=1200); k.shot(q); print('they open it:',st(q)); a=q.evaluate("()=>+document.querySelector('#tune').value"); turn(k,q,a,167,60,20); q.wait_for_timeout(1600); k.shot(q); print('found:',st(q)); q.locator('#read').tap(); q.wait_for_timeout(300); k.shot(q); q.keyboard.press('Escape'); q.wait_for_timeout(200); q.locator('#call').tap(); q.wait_for_timeout(300); print('back:',[x.input_value() for x in q.locator('dialog input').all()][:2]); q.close()
    q=k.new('/dial/',wait=300); m=[q.evaluate("v=>location.origin+'/dial/you/#'+GIFT.write(v)",v) for v in (['أمل','جو','ارفعي الصوت قليلا',2,880],['','','we made it to the sea and it was much colder than we said ok',6,1080])]; q.close()
    for u,to in zip(m,(0,200)): q=k.new(u,wait=900); a=q.evaluate("()=>+document.querySelector('#tune').value"); turn(k,q,a,to,40,18); q.wait_for_timeout(1500); k.shot(q); print(st(q)[1]); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/dial/you/')): q=k.new(u,wait=700); print(name,st(q)[0]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/dial/try-{eng}-{w}.jpg',620,8); k.b.close()
