import sys,json,time,subprocess,os
from playwright.sync_api import sync_playwright
a,b,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; tmp=out.replace('.mp4','.part.mp4')
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=in_range=full:out_range=limited:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','medium','-crf','17','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',tmp],stdin=subprocess.PIPE)
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); g=br.new_page(viewport={'width':540,'height':960},device_scale_factor=2); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto('file:///home/claude/work/short/short.html'); time.sleep(1); g.evaluate('document.fonts.ready.then(()=>1)'); g.evaluate('L=>__short.begin(L)',json.load(open('levels.json')))
    if a: g.evaluate('a=>{for(let n=0;n<a;n++)__short.step(n)}',a)
    t=time.time()
    for n in range(a,b):
        g.evaluate('n=>__short.step(n)',n); ff.stdin.write(g.screenshot(type='jpeg',quality=95))
        if (n-a)%100==99: print(f'{n-a+1}/{b-a} {time.time()-t:.0f}s',er[:1],flush=True)
    br.close()
ff.stdin.close(); assert ff.wait()==0; os.replace(tmp,out); print('done',out,er[:2],flush=True)
