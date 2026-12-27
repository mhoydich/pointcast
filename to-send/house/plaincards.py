"""the two link pictures of a page whose poster can also be plain (t<0). python3 plaincards.py NAME…"""
import sys,base64; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for name in sys.argv[1:]:
        g=b.new_page(); g.goto(B+f'/{name}/'); g.wait_for_timeout(2500)
        for n,t in (('front',1),('plain',-1)):
            r=g.evaluate("async([a,t])=>{const o=window[a],c=document.createElement('canvas');c.width=2400;c.height=1260;const d=c.getContext('2d');await o.draw(d,t);await new Promise(r=>setTimeout(r,900));await o.draw(d,t);return c.toDataURL('image/png').split(',')[1]}",[name,t])
            open(f'/home/claude/work/{name}/card-{n}.png','wb').write(base64.b64decode(r))
        g.close()
    b.close()
