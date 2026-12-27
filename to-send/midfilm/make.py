"""six painted midnights in one upright film: the page makes each name and its tune, ffmpeg lays the name over the painting cropped to 9:16"""
import sys,subprocess; sys.path.insert(0,'/home/claude/work/house'); from tools import *
W='/home/claude/work/midfilm/'; P='/home/claude/pointcast/public/midnights/'
#  place, name, how far from the left the painting is cut (it's 1536 wide at 1920 tall)
S=[(1,'dad',330),(2,'you two',236),(3,'neighbors',150),(4,'grandma',60),(5,'night shift',230),(6,'everybody',250)]
A,B=6.0,11.4; LAST=11.9
def sh(*a): subprocess.run(['ffmpeg','-y','-v','error',*map(str,a)],check=True)
if __name__=='__main__':
    if 'join' not in sys.argv:
     with sync_playwright() as p:
        k=Kit(p,'chrome',390,844)
        for n,who,x in S:
            g=k.new(f'/midnights/#{n}',film=True,wait=2600); g.locator('input').fill(who); g.wait_for_timeout(300); k.film(g,'#make',f'{W}page-{n}.mp4','#status')
            end=LAST if n==6 else B; N=round((end-A)*30); os.makedirs(f'{W}n{n}',exist_ok=True)
            for i in range(N):
                r=g.evaluate("""([n,s,t,end])=>{const c=window.K||=Object.assign(document.createElement('canvas'),{width:1080,height:1920}),d=c.getContext('2d');d.setTransform(1,0,0,1,0,0);d.globalAlpha=1;d.clearRect(0,0,1080,1920);d.translate(0,96);MIDNIGHTS.draw(d,Math.min(t,11.55),1080,1350,n,s);d.setTransform(1,0,0,1,0,0);
                 if(n==6){const e=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},a=e((t-9.2)/.5);if(a){d.globalAlpha=a;const y=1230+24*(1-a);d.fillStyle='#10162ae8';d.beginPath();d.roundRect(80,y,920,270,46);d.fill();d.textAlign='center';d.textBaseline='middle';d.fillStyle='#ffd68a';d.font='600 74px Jost';d.fillText('pointcast.xyz/midnights',540,y+108);d.fillStyle='#fff4d6';d.font='400 50px Jost';d.fillText('type a name',540,y+198)}}
                 return c.toDataURL('image/png').split(',')[1]}""",[n,who,A+i/30,end]); open(f'{W}n{n}/{i:03d}.png','wb').write(base64.b64decode(r))
            g.close(); print(n,who,N)
        print(k.er[:3]); k.b.close()
    for n,who,x in S:
        end=LAST if n==6 else B; d=end-A
        sh('-ss',A,'-t',d,'-i',f'{P}{n}.mp4','-framerate',30,'-i',f'{W}n{n}/%03d.png','-ss',A,'-t',d,'-i',f'{W}page-{n}.mp4','-filter_complex',f"[0:v]scale=1536:1920:flags=lanczos,crop=1080:1920:{x}:0[a];[a][1:v]overlay=format=auto,format=yuv420p[v];[2:a]afade=t=in:d=0.25,afade=t=out:st={d-.3:.3f}:d=0.3[s]",'-map','[v]','-map','[s]','-c:v','libx264','-crf',16,'-preset','medium','-r',30,'-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-c:a','pcm_s16le','-ar',48000,'-ac',2,'-shortest',f'{W}cut-{n}.mov')
    open(W+'cuts.txt','w').write(''.join(f"file '{W}cut-{n}.mov'\n" for n,_,_ in S)); sh('-f','concat','-safe','0','-i',W+'cuts.txt','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',W+'six-midnights.mp4')
    print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,nb_frames,duration','-of','csv=p=0',W+'six-midnights.mp4'],capture_output=True,text=True).stdout)
