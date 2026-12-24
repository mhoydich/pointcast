import base64,json,time,wave
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=1.5); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300])); pg.goto('file:///home/claude/work/film/page.html'); time.sleep(.6)
    if er: print('ERR',er); raise SystemExit
    F=pg.evaluate('(()=>{const {sound,begin,step,...r}=window.__film;return r})()'); json.dump(F,open('film.json','w')); print(F)
    t=time.time(); r=pg.evaluate('window.__film.sound()'); print('sound',r,round(time.time()-t,1),'s',er)
    d=b''; 
    while len(d)<r['bytes']: d+=base64.b64decode(pg.evaluate('([a,n])=>window.__pcmPart(a,n)',[len(d),3145728]))
    w=wave.open('raw.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(48000); w.writeframes(d); w.close(); b.close()
