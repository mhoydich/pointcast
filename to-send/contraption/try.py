import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/contraption/'
say=lambda g:g.locator('#say').inner_text(); go=lambda g:g.locator('#go').inner_text(); info=lambda g:g.locator('form [role=status]').inner_text()
def until(g,t,n=260):
    for _ in range(n):
        if go(g)==t: return True
        g.wait_for_timeout(80)
    print('never saw',t,go(g)); return False
MIC="()=>{window.__mic={asked:0,stopped:0};const m={getUserMedia:async()=>{__mic.asked++;const c=new AudioContext(),o=c.createOscillator(),g=c.createGain(),d=c.createMediaStreamDestination();g.gain.value=0;o.connect(g);g.connect(d);o.start();setTimeout(()=>g.gain.value=.9,900);const s=d.stream;s.getTracks().forEach(t=>{const f=t.stop.bind(t);t.stop=()=>{__mic.stopped++;f()}});return s}};Object.defineProperty(navigator,'mediaDevices',{value:m,configurable:true})}"
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/contraption/',wait=100); g.evaluate(MIC); g.reload(); g.wait_for_timeout(700); g.evaluate(MIC); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),go(g)); g.locator('#go').tap(); seen=[]
    for i in range(9): g.wait_for_timeout(1250); k.shot(g); seen.append(say(g))
    print('floors:',list(dict.fromkeys(seen))); until(g,'nudge'); k.shot(g); print('stuck:',say(g),'blow' if g.locator('#blow').is_visible() else 'no blow')
    if eng=='chrome':
        g.locator('#blow').tap(); g.wait_for_timeout(300); print('  ',say(g)); g.wait_for_timeout(1500); print('  mic',g.evaluate('__mic'),go(g))
    if go(g)=='nudge': g.locator('#go').tap()
    until(g,'again'); k.shot(g); print('flag:',say(g),g.locator('#make').inner_text(),'mic',g.evaluate('__mic')); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); k.shot(g); print('now yours:',[s.evaluate('e=>e.options[e.selectedIndex].text') for s in d.locator('select').all()],repr(d.locator('input').first.input_value())); g.close()
    g=k.new('/contraption/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); d.locator('input').first.fill(''); g.locator('form button:not([type])').tap(); g.wait_for_timeout(120); S=d.locator('select'); print(S.first.locator('option').count(),'pieces')
    for i,n in enumerate((10,4,6,13,8)): S.nth(i).select_option(index=n)
    S.nth(0).select_option(index=4); print('swapped:',[s.evaluate('e=>e.selectedIndex') for s in S.all()]); d.locator('input').first.fill('happy birthday, juniper. sorry i’m late.'); g.locator('#try').tap(); g.wait_for_timeout(1100); k.shot(g); until(g,'nudge'); b=g.locator('body>canvas').bounding_box(); k.drag(g,[(b['x']+b['width']*(.6+.03*j),b['y']+b['height']*(.5+.03*j)) for j in range(9)],step=40); g.wait_for_timeout(300); print('tilted:',go(g)); until(g,'again'); k.shot(g); print('flag:',say(g)); g.locator('#make').tap(); g.wait_for_timeout(300)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','form [role=status]')
    g.locator('form button:not([type])').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    for n,a in enumerate(([[0,5,7,9,11],'أهلا يا أمل'],[[12,14,3,2,1],'지우야, 안녕!'],[[6,8,10,13,15],'W'*40])):
        q=k.new('/contraption/',wait=150); u=q.evaluate("v=>location.origin+'/contraption/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500); q.locator('#go').tap(); 
        for _ in range(4): q.wait_for_timeout(2700); k.shot(q)
        until(q,'nudge'); q.locator('#go').tap(); until(q,'again'); k.shot(q); print(len(u),say(q)[:50]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/contraption/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
