"""make one like a person, both kinds. python3 dream/making.py chrome|webkit [es]"""
import sys,math; sys.path.insert(0,'/home/claude/work/house'); from tools import *
a=sys.argv[1:]; eng='webkit' if 'webkit' in a else 'chrome'; ES='/es' if 'es' in a else ''
with sync_playwright() as p:
    k=Kit(p,eng); g=k.new(ES+'/dream/',wait=900); q=lambda s:g.evaluate(s)
    g.locator('#make').tap(); g.wait_for_timeout(900); k.shot(g); print('wide?',q("document.documentElement.scrollWidth"),'tall',q("document.documentElement.scrollHeight"))
    g.locator('#picks button').nth(1).tap(); g.wait_for_timeout(1000); k.shot(g); print('tall',q("document.documentElement.scrollHeight"))
    g.locator('#picks button').nth(1).tap(); g.wait_for_timeout(1000); k.shot(g)
    g.locator('#picks button').nth(5).tap(); g.wait_for_timeout(1000); k.shot(g)
    g.locator('#message').fill('they all went the same way' if not ES else 'todos se fueron para el mismo lado'); g.locator('#that').tap(); g.wait_for_timeout(5600); k.shot(g)
    g.locator('#wipe').tap(); g.wait_for_timeout(3400); k.shot(g); print(q("document.querySelector('#telling').textContent"),q("document.querySelector('#words').textContent"),'tall',q("document.documentElement.scrollHeight"))
    g.locator('#edit').tap(); g.wait_for_timeout(700); k.shot(g); print('kept:',q("document.querySelector('#message').value")); g.locator('#back').tap(); g.wait_for_timeout(500); k.shot(g); g.locator('#forget').tap(); g.wait_for_timeout(600); k.shot(g)
    # the quiet way
    h=k.new(ES+'/dream/',wait=900); h.locator('#make').tap(); h.wait_for_timeout(500); h.locator('#somebody').tap(); h.wait_for_timeout(900); k.shot(h); h.locator('#message').fill('mom was in it. she was laughing at the dog.' if not ES else 'estaba mi mamá. se reía del perro.'); h.locator('#that').tap(); h.wait_for_timeout(1500); k.shot(h); print('quiet:',h.evaluate("[document.querySelector('h1').textContent,document.querySelector('#words').textContent,document.querySelector('#glass').getAttribute('aria-label')]"))
    # something heavy, written on the funny one
    j=k.new(ES+'/dream/',wait=900); j.locator('#make').tap(); j.wait_for_timeout(400)
    for i in (2,0,3): j.locator('#picks button').nth(i).tap(); j.wait_for_timeout(500)
    j.locator('#message').fill('grandpa was there. he died in june.' if not ES else 'estaba el abuelo. murió en junio.'); j.locator('#that').tap(); j.wait_for_timeout(1300); k.shot(j); print('heavy:',j.evaluate("document.querySelector('#notice').textContent"))
    print('errors',k.er); k.sheet(f'/tmp/making-{eng}{ES.replace("/","-")}.jpg',640,7); k.b.close()
