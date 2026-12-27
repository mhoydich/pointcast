import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
a=sys.argv[1:]; eng='webkit' if 'webkit' in a else 'chrome'; ES='/es' if 'es' in a else ''
W=[('the kettle is on',0),('happy birthday, juniper!',1),('dinner at 7? bring nothing.',2),('أمل، تعالي نشرب الشاي',0),('지우야 밥 먹자',1),('te guardé pan',2),('谢谢你',0),('❤️🐈',1)]
if 'hard' in a: W=[('so sorry about your mum',0),('i don’t feel safe at home',1),('get well soon, mo',2)]
with sync_playwright() as p:
    k=Kit(p,eng)
    for w,h in W:
        g=k.new(ES+'/string/',wait=900); g.locator('#make').click(); g.wait_for_timeout(200); g.locator('#type').click(); g.wait_for_timeout(200); g.locator('#message').fill(w); g.wait_for_timeout(900); g.locator('#hands button').nth(h).click(); g.wait_for_timeout(150)
        if w in (W[0][0],W[3][0] if len(W)>3 else W[1][0]) or 'hard' in a: k.shot(g)
        print(w,'| hint:',g.locator('#hint').inner_text(),'| help:',g.evaluate("!document.querySelector('#awake').hidden||!!document.querySelector('#awakeLine')"))
        g.locator('#maker button[type=submit]').click(); g.wait_for_timeout(700); 
        if g.locator('#auto').is_visible(): g.locator('#auto').click(); g.wait_for_timeout(9800)
        k.shot(g); print('   end:',g.evaluate("[document.querySelector('#words').textContent,document.querySelector('#hint').textContent,document.querySelector('#awake').hidden,document.title,document.querySelector('#wind').textContent]")); g.close()
    print('errors',k.er); k.sheet('/tmp/types-'+eng+ES.replace('/','-')+'.jpg',620,8); k.b.close()
