import base64,io,time
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
JS='''([id])=>{const {state,audio,gpu,ROOMS,PACES,triggerAt,triggerAction,fxCanvas,glCanvas}=window.__tb; audio.play=()=>{};audio.chord=()=>{}; const i=ROOMS.findIndex(r=>r.id===id);
if(!gpu.__r){gpu.__r=gpu.render.bind(gpu); gpu.render=p=>{if(window.__draw)gpu.__r(p)}; glCanvas.width=960;glCanvas.height=540;gpu.gl.viewport(0,0,960,540); window.__n=0;}
state.inRoom=true;state.autoConduct=false;state.openPlay=true;state.roomIdx=i; const r=ROOMS[i]; state.curColA=[...r.cA];state.curColB=[...r.cB];state.curColC=[...r.cC]; let e=.3; audio.sample=()=>{audio.energy=e;audio.bands={low:.35,mid:.3,high:.18};return e};
const t0=performance.now(); for(let k=0;k<150;k++){window.__n++; window.__clock.set(window.__n*1000/30+8000); if(k%24==3)triggerAt(.2+.6*((k*7%24)/24),.3+.4*((k*5%24)/24),{isUser:false,vel:.6}); if(k==100)triggerAction(false); window.__draw=k==149; window.__clock.raf();}
const c=document.createElement('canvas');c.width=1920;c.height=1080;const x=c.getContext('2d'); x.imageSmoothingQuality='high'; x.drawImage(glCanvas,0,0,1920,1080); x.drawImage(fxCanvas,0,0,1920,1080); return c.toDataURL('image/jpeg',.9)}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=1.5); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200])); pg.goto('file:///home/claude/work/film/page.html'); time.sleep(1)
    print('webgl2 ok:',pg.evaluate('window.__tb.gpu.ok'),'fx',pg.evaluate('[window.__tb.fxCanvas.width,window.__tb.fxCanvas.height]'),er[:2])
    ids=pg.evaluate('window.__tb.ROOMS.map(r=>r.id)'); sh=Image.new('RGB',(3*640+20,4*360+30),'#222')
    for n,i in enumerate(ids):
        t=time.time(); im=Image.open(io.BytesIO(base64.b64decode(pg.evaluate(JS,[i]).split(',')[1]))); im.save(f'room-{i}.jpg'); 
        if n<3: print(i,'one drawn frame + 150 steps',round(time.time()-t,2),'s')
        im=im.resize((640,360)); ImageDraw.Draw(im).text((10,8),i,fill='white'); sh.paste(im,((n%3)*650,(n//3)*370))
    sh.save('sheet.png'); print(er[:3]); b.close()
