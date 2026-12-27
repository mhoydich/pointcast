"""the front door for a hundred: Astra's page (body.html, door2.css, door2.js), with the shelves taken from newdoor/build.py's page.
python3 door2/build.py            -> /tmp/wr/site/public/hi2/ to look at
python3 door2/build.py live       -> public/hi/"""
import sys,re,os,html; sys.path.insert(0,'/home/claude/work/house'); from house import parse
D='/home/claude/work/door2/'; P='/home/claude/pointcast/public/'; live='live' in sys.argv
old=open('/tmp/door1.html',encoding='utf-8').read()
body,css,js=(open(D+f,encoding='utf-8').read().rstrip('\n') for f in ('body.html','door2.css','door2.js'))
def one(s,a,b): assert s.count(a)==1,(s.count(a),a[:90]); return s.replace(a,b)
for f in ('mine.txt','read.txt','edits.txt','mine2.txt','mine3.txt'):
    if not os.path.exists(D+f): continue
    t=open(D+f,encoding='utf-8').read(); t='\n'.join(re.findall(r'^<<<<\n.*?^>>>>$',t,flags=re.S|re.M))
    for a,b in parse(t):
        w=[k for k,s in (('b',body),('c',css),('j',js)) if s.count(a)==1]; assert len(w)==1,(f,w,a[:90])
        if w==['b']: body=body.replace(a,b)
        elif w==['c']: css=css.replace(a,b)
        else: js=js.replace(a,b)
# who to call, in eight languages: the opening ¦ the call ¦ the text ¦ anything between ¦ everywhere else. # is the number or the address
for kind in ('aid','gone'):
    rows=[l.rstrip('\n').split('|') for l in open(D+'notice.txt',encoding='utf-8') if l.startswith(kind+'|')]; assert len(rows)==8 and all(len(r)==5 and r[4].count('¦')==4 for r in rows),kind
    t=f'<template id="{kind}">\n'+'\n'.join(f'<div lang="{l}" data-call="{c}" data-text="{x}">{w}</div>' for _,l,c,x,w in rows)+'\n</template>'; body,k=re.subn(rf'<template id="{kind}">.*?</template>',lambda m:t,body,flags=re.S); assert k==1
rows=[l.rstrip('\n').split('|') for l in open(D+'notice.txt',encoding='utf-8') if l.startswith('danger|')]; assert len(rows)==8
body,k=re.subn(r'(<template id="gone">.*?</template>)',lambda m:m[1]+'\n<template id="danger">\n'+'\n'.join(f'<div lang="{l}">{w}</div>' for _,l,w in rows)+'\n</template>',body,flags=re.S); assert k==1
shelf=old[old.index('<div id="shelf">')+len('<div id="shelf">'):old.rindex('</div>\n<footer>')]
two=lambda en,es,t='span':f'<{t} lang="en">{en}</{t}><{t} lang="es">{es}</{t}>'
n=0; seen=set()
def item(m):
    global n; n+=1; w,es,at,href,img,name,line=m.groups(); a,b=es.split('|',1); slug=href.strip('/').replace('/','-'); have=set(w.split(';')[0].split()); see=' '.join(x for x in SEE.get(slug,'').split() if x not in have); seen.add(slug)
    return f'<li data-for="{w}"{f' data-see="{see}"' if see else ""}{at or ""}><a href="{href}">{img}<div lang="en"><b>{name}</b><span>{line}</span></div><div lang="es"><b>{a}</b><span>{b}</span></div></a>'
SEE=dict((a.strip().replace('/','-'),b.strip()) for a,b in (l.split(' | ') for l in open(D+'see.txt',encoding='utf-8').read().strip().split('\n')))
shelf=re.sub(r'<li data-for="([^"]*)" data-es="([^"]*)"( data-at="[^"]*")?><a href="([^"]+)">(<img [^>]*>)<b>(.*?)</b><span>(.*?)</span></a>',item,shelf)
OPEN=sys.argv[sys.argv.index('open')+1] if 'open' in sys.argv else ''
def shelves(s):
    out=[]
    for m in re.finditer(r'<section><h2 data-es="([^"]*)">(.*?)</h2>(<ul>.*?</ul>)</section>',s,flags=re.S):
        es,en,ul=m.groups(); k=ul.count('<li '); pics=re.findall(r'<img [^>]*>',ul)[:5]
        out.append(f'<section><details><summary>{two(f"{en}, {k} things",f"{es}, {k} cosas")}<span class="strip" aria-hidden="true">{"".join(pics)}</span></summary>{ul}</details></section>')
    return out
L=shelves(shelf); assert len(L)==7,len(L); shelf='\n'.join(L)
assert 'data-es' not in shelf,re.findall(r'.{60}data-es.{60}',shelf)[:2]
# The small pictures come on a few sheets, five to a row: one for the strips above the shelves, and one for every twenty things on a shelf.
from PIL import Image
def sheet(names,name,size):
    o=Image.new('RGB',(5*size,-(-len(names)//5)*size),'#22335a')
    for k,x in enumerate(names): o.paste(Image.open(P+f'hi/s/{x}.jpg').convert('RGB').resize((size,size),Image.LANCZOS),(k%5*size,k//5*size))
    folder=(P+'hi/' if live else '/tmp/wr/site/public/hi/')+'sheet/'; os.makedirs(folder,exist_ok=True); o.save(folder+name+'.webp',quality=80,method=6); made.append(name+'.webp')
    rows=-(-len(names)//5); pc=lambda n:f'{-n:.4f}'.rstrip('0').rstrip('.')+'%' if n else '0%'  # how far the sheet moves, in parts of itself. its size is written down, or a phone doesn't know it's there and never fetches it
    return {x:f'<i class="t"><img src="/hi/sheet/{name}.webp" width="{5*size}" height="{rows*size}" style="--x:{pc(k%5*20)};--y:{pc(k//5*100/rows)}" alt="" loading="lazy" decoding="async"></i>' for k,x in enumerate(names)}
made=[]; PIC=r'<img src="/hi/s/([a-z-]+)\.jpg"[^>]*>'
def onsheets(L):
    top=[re.findall(PIC,s[:s.index('</summary>')]) for s in L]; tiles=sheet(sum(top,[]),'top',240); out=[]
    for i,s in enumerate(L):
        j=s.index('</summary>'); names=re.findall(PIC,s[j:]); mine={}
        for k in range(0,len(names),20): mine.update(sheet(names[k:k+20],f'{i+1}{"abcdef"[k//20]}',240))
        out.append(re.sub(PIC,lambda m:tiles[m[1]],s[:j])+re.sub(PIC,lambda m:mine[m[1]],s[j:]))
    folder=(P+'hi/' if live else '/tmp/wr/site/public/hi/')+'sheet/'
    for f in os.listdir(folder):
        if f not in made and f!='first.webp': os.remove(folder+f)
    return out
# Two hundred things is a lot to be shown at once. These twelve go first: the ones that say what they are in one look, one for each of the reasons people have most.
FIRST='films candles sparkler hug noreply umbrella string pigeons youwereright permission tincan thekey'.split()
def first():
    from PIL import ImageFilter
    w,h=480,252; o=Image.new('RGB',(3*w,4*h),'#22335a')
    for k,x in enumerate(FIRST):
        i=Image.open(P+f'hi/pic/{x}.jpg').convert('RGB'); i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS); o.paste(i.crop((0,(i.height-h)//2,w,(i.height-h)//2+h)),(k%3*w,k//3*h))
    folder=(P+'hi/' if live else '/tmp/wr/site/public/hi/')+'sheet/'; o.save(folder+'first.webp',quality=78,method=6); print('first dozen',os.path.getsize(folder+'first.webp')//1024,'KB')
    li=[]
    for k,x in enumerate(FIRST):
        m=re.search(rf'<li data-for="[^"]*"[^>]*><a href="(/{x}/)">.*?(<div lang="en">.*?</div><div lang="es">.*?</div>)</a>',shelf,re.S); assert m,x
        li.append(f'<li><a href="{m[1]}"><i class="t"><img src="/hi/sheet/first.webp" width="{3*w}" height="{4*h}" style="--x:{-k%3*0 or -(k%3)*100/3:.4f}%;--y:{-(k//3)*25}%" alt="" loading="lazy" decoding="async"></i>{m[2]}</a></li>')
    return '<section id="first"><h2>'+two('a dozen to start with','doce para empezar')+'</h2><ul>'+'\n'.join(li)+'</ul></section>'
shelf='\n'.join(onsheets(L))
DOZEN=first()
body=re.sub(r'</main>.*$','',body,flags=re.S).replace('<main>\n','',1); body=re.sub(r'(\shidden)=""',r'\1',body); shelf='<p id="walk"><a href="/ourstreet/">'+two('or walk down our street','o pasea por nuestra calle')+' →</a></p>\n'+shelf.strip()
body=one(body,'<!-- shelves -->',shelf.strip()); body=one(body,'<div id="shelf"',DOZEN+'\n<div id="shelf"')
page=old[:old.index('<main>')]+'<main id="top">\n'+body.strip()+'\n</main>\n<script src="/hi/care.js"></script>\n<script src="/hi/hi.js"></script>\n</html>\n'
H=P+'hi/' if live else '/tmp/wr/site/public/hi2/'; os.makedirs(H,exist_ok=True)
if not live: page=page.replace('/hi/hi.css','/hi2/hi.css').replace('/hi/hi.js','/hi2/hi.js')
open(H+'index.html','w',encoding='utf-8').write(page); open(H+'hi.css','w',encoding='utf-8').write(css+'\n'); open(H+'hi.js','w',encoding='utf-8').write((js[1:] if js.startswith(';') else js)+'\n')
print('pictures described for nothing on the page:',set(SEE)-seen,'and not described:',seen-set(SEE)); print(n,'presents; page',len(page),'css',len(css),'js',len(js))
