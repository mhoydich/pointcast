"""a postcard and a station board for the desks, made by the real pages"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844)
    g=k.new('/greetings/',wait=1200); x=g.evaluate("()=>{const c=document.createElement('canvas');c.width=1800;c.height=1200;GREETINGS.draw(c.getContext('2d'),3.8,1800,1200);return c.toDataURL('image/png').split(',')[1]}"); i=Image.open(io.BytesIO(base64.b64decode(x))).convert('RGB'); i.save('/home/claude/work/posts/greetings-from-el-segundo.jpg',quality=90,optimize=True,progressive=True); print(i.size,os.path.getsize('/home/claude/work/posts/greetings-from-el-segundo.jpg')); g.close()
    g=k.new('/arrivals/',film=True,wait=900); g.locator('#make').tap(); g.wait_for_timeout(300); F=g.locator('#edit section input'); F.nth(0).fill("the 10 o'clock"); F.nth(1).fill('could be an email'); [F.nth(j).fill('') for j in (2,3)]; g.locator('input[type=time]').fill('10:00'); g.locator('[aria-label="platform or gate"]').fill('room b'); g.locator('[aria-label="status"]').first.fill('cancelled'); k.shot(g); k.film(g,'#film','/home/claude/work/posts/the-ten-oclock.mp4','#status'); g.get_by_role('button',name='send it').tap(); g.wait_for_timeout(300); print(k.copied(g)); g.close()
    print(k.er); k.sheet('/home/claude/work/posts/more.jpg',700,4); k.b.close()
