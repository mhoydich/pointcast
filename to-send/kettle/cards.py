"""two pictures: whoever finds the page gets the kettle, a link somebody is sent gets the cup and the chair"""
import sys,base64; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(); g.goto(B+'/kettle/you/#v2_WyJ0ZWEiLCIiXQ_end'); g.wait_for_timeout(2500)
    for n,s in (('front','page'),('plain','friend')):
        r=g.evaluate("async s=>{const c=document.createElement('canvas');c.width=2400;c.height=1260;await window.kettle.draw(c.getContext('2d'),0,s);await new Promise(r=>setTimeout(r,900));await window.kettle.draw(c.getContext('2d'),0,s);const o=document.createElement('canvas');o.width=1200;o.height=630;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,1200,630);return o.toDataURL('image/png').split(',')[1]}",s)
        open(f'/home/claude/work/kettle/card-{n}.png','wb').write(base64.b64decode(r))
    b.close()
