import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import datetime as dt
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/textme/'
T=lambda g,s:g.locator(s).inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).is_visible() else ''
say=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'h1'),T(g,'#note'),T(g,'#road'),T(g,'#hint'),T(g,'#how'),T(g,'#earNote')) if x); nav=lambda g:[b.inner_text() for b in g.locator('#actions button:visible, #actions summary:visible, #make:visible').all()]; info=lambda g:g.locator('#status').inner_text(); act=lambda g,t:g.locator('#actions button',has_text=t).first
low=lambda g:g.evaluate("(()=>{let x=document.querySelector('#arrive');if(!x)return'';let r=x.getBoundingClientRect();return Math.round(r.bottom)+' of '+innerHeight})()")
pic=lambda g:g.locator('canvas').get_attribute('aria-label'); clip=lambda g:g.evaluate('window.__copied||""')
with sync_playwright() as p:
    k=Kit(p,eng,w,h); old=k.c
    def ctx(when=None,loc='en-US',tz='America/Los_Angeles',share=False):
        c=k.b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True,locale=loc,timezone_id=tz); c.add_init_script("if(navigator.clipboard)navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}"+(";navigator.share=x=>{window.__shared=x;return Promise.resolve()}" if share else ''))
        if when: c.clock.install(time=when)
        return c
    g=k.new('/textme/',film=film); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),nav(g)); act(g,'see the ending').tap(); g.wait_for_timeout(1500); k.shot(g); g.wait_for_timeout(2500); k.shot(g); print('ending:',say(g),nav(g)); g.wait_for_timeout(3300); k.shot(g); g.wait_for_timeout(3300); k.shot(g); print('    later:',say(g),nav(g)); act(g,'back').tap(); g.wait_for_timeout(200)
    g.locator('#actions button',has_text='make one').tap(); g.wait_for_timeout(300); k.shot(g); g.locator('form .gold').tap(); g.wait_for_timeout(100); print('empty:',info(g)); g.locator('#away').fill('mo'); g.locator('form summary').tap(); g.wait_for_timeout(200); g.locator('#wait').fill('juniper'); g.locator('#line').fill('there’s soup. the good bowl’s clean.'); k.shot(g); g.locator('#preview').tap(); g.wait_for_timeout(500); k.shot(g); print('try:',say(g),nav(g),low(g)); act(g,'home').tap(); g.wait_for_timeout(300); print('    ',say(g),nav(g)); act(g,'back').tap(); g.locator('#make').tap(); g.wait_for_timeout(300); print('kept:',g.locator('#wait').input_value(),g.locator('#line').input_value())
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('form .gold').tap(); g.wait_for_timeout(300); l=k.copied(g); print('sent:',info(g),len(l)); g.locator('#back').tap(); g.wait_for_timeout(600); k.shot(g); print('waiting:',say(g),nav(g)); g.close()
    k.c=ctx(); a=k.new(l); k.shot(a); print('mo sees:',say(a),nav(a),low(a),'|',pic(a)); a.locator('#actions summary').tap(); a.wait_for_timeout(200); k.shot(a); print('updates:',nav(a)); act(a,'fries').tap(); a.wait_for_timeout(500); k.shot(a); m2=clip(a); l2=m2.split(' ')[-1]; print('fries:',say(a),repr(m2[:40]),len(m2)); act(a,'i’m home').tap(); a.wait_for_timeout(400); m4=clip(a); l4=m4.split(' ')[-1]; print('home:',say(a),nav(a),repr(m4[:30])); a.reload(); a.wait_for_timeout(500); print('again:',say(a),nav(a)); a.close()
    k.c=ctx(share=True); a=k.new(l); act(a,'i’m home').tap(); a.wait_for_timeout(400); print('with a share sheet:',a.evaluate('window.__shared'),'|',say(a),nav(a)); a.close(); k.c=old
    q=k.new(l2); q.wait_for_timeout(1900); k.shot(q); print('juniper sees fries:',say(q),nav(q),'|',pic(q)); q.goto('about:blank'); q.goto(l4); q.wait_for_timeout(2600); k.shot(q); print('home:',say(q),nav(q),'|',pic(q)); q.wait_for_timeout(5200); k.shot(q); q.wait_for_timeout(3000); k.shot(q); print('asleep:',say(q),nav(q),'|',pic(q)); act(q,'again').count() and act(q,'again').tap(); q.close()
    if eng=='chrome':
        for name,when,at in (('an hour on','2026-12-31T23:10:00-08:00','2027-01-01T00:20:00-08:00'),('three in the morning','2026-12-31T23:10:00-08:00','2027-01-01T03:05:00-08:00'),('morning','2026-12-31T23:10:00-08:00','2027-01-01T08:05:00-08:00')):
            for pet in (0,1,2):
                c=k.c=ctx(dt.datetime.fromisoformat(at)); ms=int(dt.datetime.fromisoformat(when).timestamp()*1000); q=k.new('/textme/'); u=q.evaluate("a=>location.origin+'/textme/you/#'+GIFT.write(a)",[ms,'juniper','mo','',pet,0]); q.goto(u); q.wait_for_timeout(500); c.clock.run_for(800); q.wait_for_timeout(200); (pet==0 or name=='morning') and k.shot(q); print(name,pet,say(q),nav(q),'|',pic(q)); q.close(); k.c=old
    k.c=ctx(None,'ko-KR','Asia/Seoul'); q=k.new('/textme/'); u=q.evaluate("a=>location.origin+'/textme/you/#'+GIFT.write(a)",[1798300000000,'','أمل','국 끓여놨어. 천천히 와.',1,0]); q.goto(u); q.wait_for_timeout(1400); k.shot(q); print('no name, two scripts:',say(q)); q.close(); k.c=old
    for name,x in (('cut short',l[:-9]),('nothing','/textme/you/')): q=k.new(x,wait=600); print(name,'|',say(q),nav(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
