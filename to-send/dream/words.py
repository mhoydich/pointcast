"""what people might write, in six alphabets, and how it comes out on the page and in the film"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import base64
L=[('أنتِ كنتِ هناك وكانت أمي تضحك',0),('엄마가 거기 있었어. 웃고 있었어.',1),('你在月亮上洗衣服，很认真',0),('मैंने तुम्हें सपने में देखा',0),('👨‍👩‍👧‍👦 everybody came and nobody minded 🫖🦭',0),('Donaudampfschifffahrtsgesellschaftskapitänsmütze war auch da',0),('w'*60,0),('i was still scared when i woke up. he hits me.',1),('she died in april and she was laughing at the dog',0)]
with sync_playwright() as p:
    k=Kit(p,'webkit' if 'webkit' in sys.argv else 'chrome'); 
    for s,quiet in L:
        g=k.new('/dream/',wait=500); g.locator('#make').tap(); g.wait_for_timeout(250)
        if quiet: g.locator('#somebody').tap()
        else: [ (g.locator('#picks button').nth(i).tap(),g.wait_for_timeout(180)) for i in (3,4,6) ]
        g.wait_for_timeout(200); g.locator('#message').fill(s); g.wait_for_timeout(900); g.locator('#that').tap(); g.wait_for_timeout(500)
        if g.locator('#wipe').is_visible(): g.wait_for_timeout(1500); g.locator('#wipe').tap(); g.wait_for_timeout(3600)
        k.shot(g); print(repr(s[:26]),g.evaluate("[document.documentElement.scrollWidth,!document.querySelector('#awake').hidden,document.querySelector('#notice').textContent,document.querySelector('#hint').textContent,document.querySelector('#words').textContent.length]"))
        r=g.evaluate("""async()=>{const D=window.dream,x=D.check(JSON.parse(JSON.stringify(GIFT.read?(()=>{try{return null}catch{}})():null))||[1,1,0,[[0,0,0,'']],0,'']);return 1}""") if 0 else None
    print(k.er); k.sheet('/tmp/dwords.jpg',640,9); k.b.close()
