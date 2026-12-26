import base64,io,sys
from playwright.sync_api import sync_playwright
from PIL import Image
link=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':390,'height':844}); g.goto(link); g.wait_for_timeout(900)
    r=g.evaluate("""async()=>{ const c=document.createElement('canvas'); c.width=1080; c.height=1350; const x=c.getContext('2d'), o=[]; for(const t of [1.2,2.4,5.5,7.2,10.3]){ FIREWORKS.draw(x,t,1080,1350); o.push(c.toDataURL('image/png').split(',')[1]); } const a=await FIREWORKS.sound(48000); let k=0,s=0; for(let ch=0;ch<2;ch++) for(const v of a.getChannelData(ch)){ k=Math.max(k,Math.abs(v)); s+=v*v; } return [o,20*Math.log10(k),10*Math.log10(s/a.length/2)]; }"""); print('peak',round(r[1],1),'rms',round(r[2],1))
    V=[Image.open(io.BytesIO(base64.b64decode(o))).convert('RGB') for o in r[0]]; T=Image.new('RGB',(2160,900)); T.paste(V[0].crop((200,150,920,1050)),(0,0)); T.paste(V[2].crop((180,60,900,960)),(720,0)); T.paste(V[4].crop((180,150,900,1050)),(1440,0)); T.save('crops.jpg',quality=88)
    V[3].save('whole.png'); b.close()
