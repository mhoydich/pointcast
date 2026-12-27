"""Look at the videos page as it will be, before every video is ready: the ones that aren't yet borrow another's picture."""
import json,re,subprocess,shutil,os
R='/tmp/wr/site'; L=R+'/functions/_lib/for-film/clip-files.mjs'
ids=json.loads(subprocess.run(['node','-e',f"import('{L}').then(m=>console.log(JSON.stringify([...m.madeOut,...Object.values(m.SHELVES).flatMap(s=>s[1])])))"],capture_output=True,text=True,check=True).stdout)
s=open(L,encoding='utf-8').read(); b=re.search(r'export const BYTES = \{(.*?)\};',s,re.S).group(1); have=dict(re.findall(r"'?([\w.]+)'?: (\d+)",b)); s=re.sub(r'export const BYTES = \{.*?\};','export const BYTES = { '+', '.join(f"'{i}': {have.get(i,1997671)}" for i in ids)+' };',s,flags=re.S); open(L,'w',encoding='utf-8').write(s)
info=json.loads(subprocess.run(['node','-e',f"import('{L}').then(m=>console.log(JSON.stringify(m.clipIds().map(i=>[i,m.clipOf(i).slug]))))"],capture_output=True,text=True,check=True).stdout); C='/home/claude/work/clips/'; n=0
for id,slug in info:
    d=f'{R}/public/weightless/clips/{slug}.jpg'
    if os.path.exists(d): continue
    if os.path.exists(C+id+'.mp4'): subprocess.run(['ffmpeg','-v','error','-y','-ss','0','-i',C+id+'.mp4','-frames:v','1','-vf','scale=720:900:flags=lanczos','-q:v','4',d],check=True)
    else: shutil.copy(R+'/public/weightless/clips/cake-or-pie.jpg',d); n+=1
print(len(info),'on the page,',n,'borrowed')
