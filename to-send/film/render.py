"""the New Year's film: sixteen presents, two seconds each, cut to "Room for a Wish".
python3 film/render.py stills            one frame from the middle and the end of every cut, to look at
python3 film/render.py film [name ...]   draw the cuts (or only the ones named), one file each, then join them and add the song
"""
import sys,os,subprocess,concurrent.futures as cf; sys.path.insert(0,'/home/claude/work/house'); from tools import *
W='/home/claude/work/film/'; FPS=30
# name, window name, what's in the link, from, to (seconds of its own film), what it's called on screen
SHOTS=[
('notyet','NOTYET',"['jo','it was a good year because you were in it.','sam','2000-01-01T00:00',0,0]",4.05,5.95,'a letter that waits for midnight'),
('sparkler','SPARKLER','2027',.1,3.35,'your word, in sparklers'),
('clink','CLINK',"['to the good spoon','jo',0]",2.3,4.3,'a toast from wherever you are'),
('goodmorning','GOODMORNING',"['good morning, jo','sam',0,[35,24,0],btoa('')]",1.05,3.6,'a morning'),
('noodles','SOUP',"['get well soon','jo',0]",3.0,5.8,'soup that says it for you'),
('plane','PLANE',None,3.9,8.1,'a note, by air'),
('tape','TAPE',"[0,['for you','000'],null]",.55,2.55,'eight seconds of a song'),
('knit','KNIT',"[['thank you'],53,0]",1.9,6.6,'something knitted'),
('snap','SNAP',"SNAPLINK",3.55,5.5,'snap, for two'),
('scratch','SCRATCH',None,.75,4.6,'news they have to scratch for'),
('fortune','FORTUNE',None,2.2,5.1,'a fortune you wrote'),
('twelve','TWELVE',None,1,5.6,'your year, on a paper strip'),
('fireworks','FIREWORKS',None,8.25,10.25,'fireworks that spell'),
('goodnight','GOODNIGHT',"['jo','good night',0]",2.1,8.1,'a good night'),
('candles','CANDLES',"['juniper','happy birthday','',0,0,0]",6.55,8.55,''),
('ovation','OVATION',"['happy new year.','jo','',0]",1.5,5.9,''),
]
LEN=lambda i:4 if i==15 else 2
CAP="""window.cap=(c,s,u,end)=>{const k=x=>Math.max(0,Math.min(1,x)),e=x=>{x=k(x);return x*x*(3-2*x)};c.save();c.textAlign='center';c.textBaseline='middle';
if(s){const a=e(u/.16);c.globalAlpha=a;c.font='500 52px Jost';const w=c.measureText(s).width+92,x=540-w/2,y=1452+18*(1-a);c.fillStyle='#10162acc';c.beginPath();c.roundRect(x,y,w,104,52);c.fill();c.fillStyle='#fff4d6';c.fillText(s,540,y+55)}
if(end){const a=e((u-1.95)/.4);if(a){c.globalAlpha=a;const y=1190+26*(1-a);c.fillStyle='#10162ae8';c.beginPath();c.roundRect(110,y,860,270,46);c.fill();c.fillStyle='#ffd68a';c.font='600 98px Jost';c.fillText('pointcast.xyz/hi',540,y+108);c.fillStyle='#fff4d6';c.font='400 50px Jost';c.fillText('small things to send somebody',540,y+202)}}
c.restore()};0"""
def ready(p,i):
    n,A,v,f,t,s=SHOTS[i]; b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':500,'height':800}); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto(B+f'/{n}/'); g.wait_for_timeout(700)
    if n=='sparkler': g.locator('#type').click(); g.locator('#word').fill(v); g.locator('form .gold').click(); g.wait_for_timeout(700)
    elif v and v!='SNAPLINK': l=g.evaluate(f"()=>location.origin+'/{n}/you/#'+GIFT.write({v})"); g.goto('about:blank'); g.goto(l); g.wait_for_timeout(1500)
    g.add_style_tag(url='/weightless/jost.css'); g.evaluate("()=>Promise.all(['400','500','600'].map(w=>document.fonts.load(w+' 50px Jost')))"); g.evaluate(CAP); g.evaluate("()=>{window.K=document.createElement('canvas');K.width=1080;K.height=1920}"); return b,g,er
def frame(g,i,u,q=.93):
    n,A,v,f,t,s=SHOTS[i]; x=f+(t-f)*u/LEN(i)
    return base64.b64decode(g.evaluate("""([a,t,s,u,end,q])=>{const c=K.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';window[a].draw(c,t,1080,1920);c.setTransform(1,0,0,1,0,0);cap(c,s,u,end);return K.toDataURL('image/jpeg',q).split(',')[1]}""",[A,x,s,u,i==15,q]))
def cut(i):
    n=SHOTS[i][0]; out=f'{W}cut-{i:02d}.mp4'; tmp=f'{W}cut-{i:02d}.part.mp4'
    with sync_playwright() as p:
        b,g,er=ready(p,i); N=LEN(i)*FPS
        ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-vf','scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','17','-preset','medium','-g','30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-video_track_timescale','30000',tmp],stdin=subprocess.PIPE)
        for k in range(N): ff.stdin.write(frame(g,i,k/FPS))
        ff.stdin.close(); r=ff.wait(); b.close()
    if r==0: os.replace(tmp,out)
    return n,r,er
if __name__=='__main__':
    if sys.argv[1]=='stills':
        want=sys.argv[2:]; T=[]
        with sync_playwright() as p:
            for i in range(16):
                if want and SHOTS[i][0] not in want: continue
                b,g,er=ready(p,i); L=LEN(i); T+=[(i,Image.open(io.BytesIO(frame(g,i,u))).convert('RGB').resize((270,480),Image.LANCZOS)) for u in (.03,L*.33,L*.66,L-.04)]; b.close(); print(SHOTS[i][0],er)
        c=8; S=Image.new('RGB',(c*273,-(-len(T)//c)*483),'white'); [S.paste(im,(k%c*273,k//c*483)) for k,(i,im) in enumerate(T)]; S.save(W+'stills.jpg',quality=88); print(S.size)
    else:
        want=sys.argv[2:]; L=[i for i in range(16) if not want or SHOTS[i][0] in want]
        with cf.ProcessPoolExecutor(2) as x:
            for r in x.map(cut,L): print(*r,flush=True)
        with sync_playwright() as p:
            b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(); g.goto(B+'/hi/'); g.evaluate(open('/home/claude/work/song/song-0.txt',encoding='utf-8').read())
            r=g.evaluate("""()=>{const b=SONG.song(48000),n=b.length,o=new Int16Array(n*2);for(let j=0;j<2;j++){const d=b.getChannelData(j);for(let i=0;i<n;i++)o[2*i+j]=Math.max(-1,Math.min(1,d[i]))*32767}let s='',u=new Uint8Array(o.buffer);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)}"""); open(W+'song.s16','wb').write(base64.b64decode(r)); b.close()
        open(W+'cuts.txt','w').write(''.join(f"file '{W}cut-{i:02d}.mp4'\n" for i in range(16)))
        subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',W+'cuts.txt','-f','s16le','-ar','48000','-ac','2','-i',W+'song.s16','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',W+'small-things.mp4'],check=True)
        print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,nb_frames,duration','-of','csv=p=0',W+'small-things.mp4'],capture_output=True,text=True).stdout)
