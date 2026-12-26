"""The copies the site hands out: 720 by 900, about 2 MB each, a still for each, and their exact sizes written into clip-files.mjs.
python3 web.py        does whatever has sound and isn't there yet (or is older)"""
import json,os,re,subprocess
R='/home/claude/pointcast'; OUT=R+'/public/weightless/clips'; LIST=R+'/functions/_lib/for-film/clip-files.mjs'
info=json.loads(subprocess.run(['node','-e',f"Promise.all([import('{LIST}'),import('{R}/functions/_lib/for-film/deck.mjs'),import('{R}/functions/_lib/for-film/asks.mjs')]).then(([c,d,a])=>console.log(JSON.stringify(Object.values(c.SHELVES).flatMap(s=>s[1]).map(id=>[id,d.DECK[id].slug||a.tidy(d.said(d.DECK[id]))]))))"],capture_output=True,text=True,check=True).stdout)
os.makedirs(OUT,exist_ok=True); sizes={}
for id,slug in info:
    src,dst=f'{id}.mp4',f'{OUT}/{slug}.mp4'
    if not os.path.exists(src): continue
    if not os.path.exists(dst) or os.path.getmtime(dst)<os.path.getmtime(src):
        tmp=f'web/{slug}.mp4'; subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-vf','scale=720:900:flags=lanczos','-c:v','libx264','-preset','slow','-b:v','700k','-maxrate','1100k','-bufsize','2200k','-profile:v','high','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g','60','-c:a','aac','-b:a','112k','-movflags','+faststart',tmp],check=True)
        subprocess.run(['ffmpeg','-v','error','-y','-ss','0','-i',src,'-frames:v','1','-vf','scale=720:900:flags=lanczos','-q:v','4',f'{OUT}/{slug}.jpg'],check=True); os.replace(tmp,dst); print(slug,os.path.getsize(dst),os.path.getsize(f'{OUT}/{slug}.jpg'),flush=True)
    sizes[id]=os.path.getsize(dst)
s=open(LIST,encoding='utf-8').read(); s,n=re.subn(r'export const BYTES = \{.*?\};','export const BYTES = { '+', '.join(f'{k}: {v}' for k,v in sizes.items())+' };',s,flags=re.S); assert n==1; open(LIST,'w',encoding='utf-8').write(s); print(len(sizes),'videos',round(sum(sizes.values())/1e6,1),'MB')
