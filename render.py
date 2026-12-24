import sys,json,base64,time,subprocess,os
from playwright.sync_api import sync_playwright
a,b,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; tmp=out.replace('.mp4','.part.mp4')
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=in_range=full:out_range=limited:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','17','-threads','1','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',tmp],stdin=subprocess.PIPE)
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=br.new_page(viewport={'width':1280,'height':720},device_scale_factor=1.5); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200])); pg.goto('file:///home/claude/work/film/page.html'); time.sleep(.6); pg.evaluate('()=>Promise.all(["300","400","500"].map(w=>document.fonts.load(w+" 20px Jost")))')
    line=open('line.txt').read().strip() if os.path.exists('line.txt') else ''; pg.evaluate('l=>{if(l)window.__line=l}',line); pg.evaluate('L=>window.__film.begin(L)',json.load(open('levels.json')))
    if a: pg.evaluate('a=>{for(let n=0;n<a;n++)window.__film.step(n,false)}',a)
    t=time.time()
    for n in range(a,b):
        ff.stdin.write(base64.b64decode(pg.evaluate('n=>window.__film.step(n,true)',n)[23:]))
        if (n-a)%150==149: print(f'{n-a+1}/{b-a} {time.time()-t:.0f}s',er[:1],flush=True)
    br.close()
ff.stdin.close(); assert ff.wait()==0; os.replace(tmp,out); print('done',out,flush=True)
