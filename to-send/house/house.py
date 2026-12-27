"""Astra's one file plus its edits -> the three files a page has here. python3 house.py NAME [check SUM]"""
import re,html,sys,os
def S(s):
    h=0
    for ch in s:
        o=ord(ch)
        for u in ([o] if o<65536 else [0xD800+((o-65536)>>10),0xDC00+((o-65536)&1023)]): h=(h*31+u)&0xffffffff
    return h
W='/home/claude/work/'; P='/home/claude/pointcast/public/'
def parse(t):
    out=[]
    for b in re.split(r'^>>>>\n?',t,flags=re.M):
        if not b.strip(): continue
        a,c=b.split('\n====\n',1) if '\n====\n' in b else (b.rstrip('\n')[:-5],''); assert a.startswith('<<<<\n'),b[:80]
        out.append((a[5:],c[:-1] if c.endswith('\n') else c))
    return out
def apply(s,pairs,where=''):
    for i,(a,b) in enumerate(pairs):
        n=s.count(a); assert n==1,(where,i,n,a[:120]); s=s.replace(a,b)
    return s
def folds(name):
    f=W+name+'/fold.txt'; return parse(open(f,encoding='utf-8').read()) if os.path.exists(f) else []  # words stay whole: the page's own wrapping gives way to GIFT.fold
def quote(body): return re.sub(r'<[a-zA-Z](?:[^>"]|"[^"]*")*>',lambda m:re.sub(r'(\s[\w:-]+)=([^\s"\'>]+)(?=[\s>])',r'\1="\2"',m.group(0)),body)
def fonts(s):
    for a in ('Futura,Jost,','Jost,Futura,'): s=s.replace(a,'\x01')
    s=re.sub(r'(?<![\w,"-])Futura,(?=")',  'Jost,Futura,',s); return s.replace('\x01','Jost,Futura,')
def split(s):
    css=re.search(r'<style>\n(.*?)\n</style>',s,re.S).group(1); js=re.search(r'<script>\n(.*?)\n</script>',s,re.S).group(1); body=s[s.index('</style>')+8:s.index('<script>')].strip()
    return css,js,body
def page(name,path,title,desc,alt,body,home,cardv=''):
    e=lambda t:html.escape(t,quote=True); card=f'https://pointcast.xyz/{name}/card{cardv}.jpg'
    return f'''<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="theme-color" content="#141b2c">
<meta name="referrer" content="no-referrer">
{f'<link rel="canonical" href="https://pointcast.xyz/{name}/">' if home else '<meta name="robots" content="noindex">'}
<link rel="alternate" hreflang="es" href="https://pointcast.xyz/es/{path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PointCast">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="https://pointcast.xyz/{path}">
<meta property="og:image" content="{card}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{card}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/weightless/jost.css">
<link rel="stylesheet" href="/hi/gift.css">
<link rel="stylesheet" href="/{name}/{name}.css">
{body}
<script src="/hi/gift.js"></script>
<script src="/{name}/{name}.js"></script>
</html>
'''
def build(name,about,note,alt,pages,mine=(),raw=None):
    src=open(W+name+'/astra.html',encoding='utf-8').read()
    if os.path.exists(W+name+'/edits.txt'): t=open(W+name+'/edits.txt',encoding='utf-8').read(); print('edits',len(t.rstrip('\n')),S(t.rstrip('\n'))); src=apply(src,parse(t),'astra')
    src=apply(src,list(mine)+folds(name),'mine'); css,js,body=split(src); css=fonts(css); js=fonts(js); os.makedirs(P+name,exist_ok=True)
    js=re.sub(r'^/\*.*?\*/\n','',js,count=1,flags=re.S) if js.startswith('/*') else js
    open(P+f'{name}/{name}.css','w',encoding='utf-8').write(f'/* {about}, pointcast.xyz/{name}/ */\n{css}\n')
    open(P+f'{name}/{name}.js','w',encoding='utf-8').write(f"/* {note}: pointcast.xyz/{name}/\n * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */\n(()=>{{\n'use strict'\n{js}\n}})()\n")
    for path,(title,desc) in pages.items():
        os.makedirs(P+f'{name}/{path}',exist_ok=True); open(P+f'{name}/{path}index.html','w',encoding='utf-8').write(page(name,f'{name}/{path}',title,desc,alt,quote(body),path==''))
    print(name,'css',len(css),'js',len(js),'body',len(body))
def build3(name,about,note,alt,pages,mine=(),extra=(),cardv='',head='By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server.'):
    """the same, for a page that came as three files. edits.txt can hold a line of why before each edit"""
    T={k:open(W+f'{name}/{f}',encoding='utf-8').read().rstrip('\n') for k,f in (('body','body.html'),('css',f'{name}.css'),('js',f'{name}.js'))}
    def go(pairs,where):
        for i,(a,b) in enumerate(pairs):
            hit=[k for k in T if T[k].count(a)==1]; assert len(hit)==1,(where,i,{k:T[k].count(a) for k in T},a[:140]); T[hit[0]]=T[hit[0]].replace(a,b)
    f=W+name+'/edits.txt'
    if os.path.exists(f):
        t=open(f,encoding='utf-8').read(); t='\n'.join(re.findall(r'^<<<<\n.*?^>>>>$',t,flags=re.S|re.M)); pairs=parse(t); print('edits',len(pairs)); go(pairs,'astra')
    go(list(mine)+folds(name),'mine'); css,js,body=T['css'],T['js'],T['body']
    body=re.sub(r'</?(?:body|html)>\n?|<script src="[^"]*"></script>\n?','',body).strip(); body=re.sub(r'(\s(?:hidden|readonly|disabled|muted|playsinline|loop|required))="[^"]*"',r'\1',body)
    js=re.sub(r'^(?:/\*.*?\*/|//[^\n]*)\n','',js,count=1,flags=re.S); js=js[1:] if js.startswith(';') else js; assert js.startswith('(()=>{'),js[:60]
    os.makedirs(P+name,exist_ok=True); css=fonts(css); js=fonts(js)
    open(P+f'{name}/{name}.css','w',encoding='utf-8').write(f'/* {about}, pointcast.xyz/{name}/ */\n{css}\n'); open(P+f'{name}/{name}.js','w',encoding='utf-8').write(f"/* {note}: pointcast.xyz/{name}/\n * {head} */\n{js}\n")
    for path,(title,desc) in pages.items():
        os.makedirs(P+f'{name}/{path}',exist_ok=True); h=page(name,f'{name}/{path}',title,desc,alt,quote(body),path=='',cardv)
        for x in extra: h=h.replace('<script src="/hi/gift.js"></script>\n',f'<script src="/hi/gift.js"></script>\n<script src="{x}"></script>\n')
        open(P+f'{name}/{path}index.html','w',encoding='utf-8').write(h)
    print(name,'css',len(css),'js',len(js),'body',len(body))
def small(name): return [l.split('|') for l in open(W+name+'/small.txt',encoding='utf-8').read().split('\n') if '|' in l]
def std(name,note,mine=[],by='GPT-6.3',day='December 26, 2026'):
    s=small(name); build3(name,s[0][0],note,s[4][0],{'':(s[0][0],s[1][0]),'you/':(s[2][0],s[3][0])},mine=mine,head=f'By Astra ({by}), {day}. What somebody writes travels in the link, after the #, so it never reaches a server.')
