"""Every video on the live site: the file, its still, the piecemeal address an iPhone uses, its own page, and its wide picture."""
import json,subprocess,sys,concurrent.futures as f,urllib.request,urllib.error
L='/home/claude/pointcast/functions/_lib/for-film/clip-files.mjs'; S='https://pointcast.xyz'
I=json.loads(subprocess.run(['node','-e',f"import('{L}').then(m=>console.log(JSON.stringify(m.clipIds().map(i=>({{id:i,...m.clipOf(i)}})))))"],capture_output=True,text=True,check=True).stdout)
def head(u,h={}):
    try:
        with urllib.request.urlopen(urllib.request.Request(S+u,headers={'User-Agent':'Mozilla/5.0 check',**h}),timeout=60) as r: return r.status,dict((k.lower(),v) for k,v in r.headers.items()),r.read()
    except urllib.error.HTTPError as e: return e.code,{},b''
def one(c):
    out=[]; s,h,b=head(c['file'],{'Range':'bytes=0-99'}); s2,h2,b2=head(c['play'],{'Range':'bytes=0-1'}); out+= [] if s2==206 and h2.get('content-range')==f"bytes 0-1/{c['bytes']}" and len(b2)==2 else [('pieces',s2,h2.get('content-range'),c['bytes'])]
    if s not in (200,206) or b[4:8]!=b'ftyp': out.append(('file',s))
    s,h,b=head(c['still']); out+= [] if s==200 and b[:2]==b'\xff\xd8' else [('still',s)]
    s,h,b=head(c['page']); t=b.decode('utf-8','replace'); out+= [] if s==200 and f'og:video" content="{S}{c["file"]}"' in t else [('page',s)]
    if '--wide' in sys.argv: s,h,b=head('/og/clips/'+c['slug']+'.png'); out+= [] if s==200 and b[1:4]==b'PNG' else [('wide',s)]
    return c['id'],out
with f.ThreadPoolExecutor(6) as p: R=list(p.map(one,I))
print(len(R),'videos, wrong:',[r for r in R if r[1]])
