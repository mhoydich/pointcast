"""add a page to every list it belongs in. listed.add(...) is safe to run twice"""
import re
R='/home/claude/pointcast/'
def edit(f,fn):
    s=open(R+f,encoding='utf-8').read(); t=fn(s)
    if t!=s: open(R+f,'w',encoding='utf-8').write(t); print('changed',f)
def after(s,mark,new):
    if new.strip() in s: return s
    assert s.count(mark)==1,(s.count(mark),mark); i=s.index(mark); j=s.index('\n',i)+1; return s[:j]+new+s[j:]
def add(name,label,note,llms,sitemap=('monthly','0.8'),after_label="path: '/clink/'",after_map="pointcast.xyz/clink/'",after_llms='- [A toast](https://pointcast.xyz/clink/)'):
    edit('src/pages/index.astro',lambda s:s if f"path: '/{name}/'" in s else after(s,after_label,f"      {{ label: '{label}', path: '/{name}/', note: '{note}' }},\n"))
    edit('src/pages/sitemap-discovery.xml.ts',lambda s:s if f'pointcast.xyz/{name}/' in s else after(s,after_map,f"  ['https://pointcast.xyz/{name}/', '{sitemap[0]}', '{sitemap[1]}'],\n"))
    edit('src/lib/standalone-static-rooms.mjs',lambda s:s if f"'/{name}'" in s else s.replace("'/fireworks', ","'/fireworks', '/%s', "%name,1))
    edit('public/llms.txt',lambda s:s if f'pointcast.xyz/{name}/)' in s else after(s,after_llms,llms+'\n'))
