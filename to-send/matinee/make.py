import sys,os,shutil; sys.path.insert(0,'/home/claude/work/house'); from house import *
s=small('matinee')
open(W+'matinee/es.txt','w',encoding='utf-8').write(re.search(r'const sheet=`(.*?)`',open(W+'matinee/matinee.js',encoding='utf-8').read(),re.S).group(1)+'\n')
build3('matinee',s[0][0],'A small cinema with one name on the ticket. Whoever gets it tears the ticket, a mouse with a flashlight shows them where, the curtain runs back, and up to five of the painted films from /films/ play in a row, with a row of animals in front. Then the lights come up on what somebody wrote. The light in the room is the light of the film. Nobody’s told how many came or who hasn’t',s[4][0],
 {'':(s[0][0],s[1][0]),'you/':(s[2][0],s[3][0])},mine=[("(()=>{\n'use strict';","(()=>{\n/*as is*/'use strict';")],
 head='By Claude, December 27, 2026. Antigravity, another AI, painted the house, the curtain and the audience, and every film. What somebody writes travels in the link, after the #, so it never reaches a server.')
from PIL import Image
A=W+'matinee/art/'; O=P+'matinee/'; tot=0
for f in sorted(os.listdir(A)):
    n,x=os.path.splitext(f)
    if x=='.m4a': shutil.copy(A+f,O+f); tot+=os.path.getsize(O+f); continue
    if x!='.png' or n.startswith('_'): continue
    i=Image.open(A+f); w={'house':1080,'house-dark':1080,'curtain-left':400,'curtain-right':400,'ticket':900,'stub':300,'usher':520,'usher-shh':520,'bear':500}.get(n,420)
    i=i.convert('RGB' if n.startswith('house') else 'RGBA')
    if i.width>w: i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    i.save(O+n+'.webp',quality=80,method=6,**({} if i.mode=='RGB' else {'alpha_quality':90})); tot+=os.path.getsize(O+n+'.webp')
print('pictures and sounds',tot//1024,'KB')
if os.path.exists(W+'matinee/card-front.png'):
    from twocards import twocards
    twocards('matinee',tuple(s[4]),tuple(l for l in open(W+'matinee/front.txt',encoding='utf-8').read().split('\n')[0].split('|')))
