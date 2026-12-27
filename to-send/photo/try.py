import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/photo/'
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); nav=lambda g:[b.inner_text() for b in g.locator('#actions button:visible, #post button:visible, #who:visible').all()]; info=lambda g:g.locator('#status').inner_text(); act=lambda g,t:g.locator('#actions button',has_text=t).first
def me(k,g,name,picks=(),shot=False):
    act(g,'draw yourself').tap(); g.wait_for_timeout(250); shot and k.shot(g)
    for i,j in picks: g.locator(f'input[name="part{i}"]').nth(j).evaluate('e=>{e.checked=true;e.onchange()}')
    g.locator('#name').fill(name); shot and k.shot(g); g.locator('#done').tap(); g.wait_for_timeout(250)
    if g.locator('#maker').get_attribute('open') is not None: print('asked:',g.locator('#error').inner_text()); shot and k.shot(g); g.locator('#done').tap(); g.wait_for_timeout(250)
def link(k,g): g.locator('#send').tap(); g.wait_for_timeout(250); return k.copied(g)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/photo/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),nav(g)); act(g,'take the picture').tap(); g.wait_for_timeout(1500); k.shot(g); heard=[]
    for _ in range(110):
        t=say(g); t in heard or heard.append(t)
        if g.locator('#prints button').count(): break
        g.wait_for_timeout(100)
        if _ in (22,34,60): k.shot(g)
    g.wait_for_timeout(400); k.shot(g); print('heard',heard,nav(g)); g.locator('#prints button').first.tap(); g.wait_for_timeout(200); k.shot(g); print(say(g)); g.locator('#who').tap(); g.wait_for_timeout(300); print('who:',g.locator('#bigger').inner_text().replace('\n',' / ')[:600]); g.close()
    g=k.new('/photo/',film=True); act(g,'set up a photo').tap(); g.wait_for_timeout(300); k.shot(g); g.locator('#name').fill('juniper'); g.locator('#scene').select_option(index=2); g.locator('#line').fill('everyone who fits on a pier'); g.locator('#done').tap(); g.wait_for_timeout(300); k.shot(g); print('mine:',say(g),nav(g)); act(g,'save a place').tap(); g.wait_for_timeout(200); g.locator('#name').fill('nonna'); g.locator('#done').tap(); g.wait_for_timeout(300); k.shot(g); print('a place:',nav(g)); l1=link(k,g); print(info(g),len(l1))
    # two answer the same link at once, on two other phones
    c2=k.b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True); c2.add_init_script("if(navigator.clipboard)navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}"); old=k.c; k.c=c2
    a=k.new(l1); print('أمل sees:',say(a),nav(a)); me(k,a,'أمل',[(0,2),(3,1),(8,3),(9,2)],True); k.shot(a); la=link(k,a); a.close()
    c3=k.b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True); c3.add_init_script("if(navigator.clipboard)navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}"); k.c=c3
    b=k.new(l1); me(k,b,'지우',[(8,6),(9,4),(3,4)]); lb=link(k,b); b.close(); k.c=old
    g.goto(la); g.wait_for_timeout(900); print('after the first:',g.locator('#view canvas').get_attribute('aria-label').replace('\n',' / ')[:300]); g.goto('about:blank'); g.goto(lb); g.wait_for_timeout(900); k.shot(g); print('after both:',g.locator('#view canvas').get_attribute('aria-label').replace('\n',' / ')[:420],nav(g)); l3=link(k,g); print(len(l3))
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    c4=k.b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True); c4.add_init_script("if(navigator.clipboard)navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}"); k.c=c4; n=k.new(l3); me(k,n,'Nonna',[(3,0),(4,1)],True); print('nonna:',say(n),n.locator('#view canvas').get_attribute('aria-label').replace('\n',' / ')[:300]); k.shot(n); n.close(); k.c=old
    g.close(); full=k.new('/photo/',wait=200)
    many=full.evaluate("n=>location.origin+'/photo/you/#'+GIFT.write([77,1,'W'.repeat(40),Array.from({length:10},(_,i)=>[i+1,1,['Bartholomew ','WWWWWWWWWWWW','jo','أمل','지우','mar','sam','bea','ravi','juniper'][i].trim(),['1410101040','4002010120','2124003053','3540206303','0303004111','5210001462','2333110214','0105217420','4421003361','1500116403'][i]]),['nonna','the twins'],0])",10); full.close(); q=k.new(many); k.shot(q); print('ten:',say(q),nav(q),len(many)); act(q,'draw yourself').count() and print('still room?'); q.close()
    for name,x in (('cut short',l1[:-9]),('nothing','/photo/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text(),'|',say(q),nav(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
