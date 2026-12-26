import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':900,'height':900}); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto(B+'/sparkler/'); g.locator('#type').click(); g.locator('#word').fill('hi'); g.locator('form .gold').click(); g.wait_for_timeout(300)
    r=g.evaluate("""()=>{const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d'),E=SPARKLER.seconds-3,t0=performance.now();for(let i=0;i<60;i++)SPARKLER.draw(x,E*i/60,1080,1350);const ms=(performance.now()-t0)/60;SPARKLER.draw(x,E*1.02,1080,1350);return [ms,c.toDataURL('image/png').split(',')[1]]}""")
    i=Image.open(io.BytesIO(base64.b64decode(r[1]))).convert('RGB'); i.crop((150,350,950,950)).save('/home/claude/work/spark/glow.png'); print('ms a picture',round(r[0],1),er); b.close()
