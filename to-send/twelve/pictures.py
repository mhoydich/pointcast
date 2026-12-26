"""the sixty pictures go in a file of their own, so other pages can use them"""
P='/home/claude/pointcast/public/'; f=P+'twelve/twelve.js'; s=open(f,encoding='utf-8').read()
a=s.index('art=`'); e=s.index("}),\nguess=s=>{"); lst=s[a+4:e+2]
s=s[:a]+'art=PICTURES'+s[e+2:]
open(f,'w',encoding='utf-8').write(s)
open(P+'hi/pictures.js','w',encoding='utf-8').write("/* Sixty small pictures, a dog to a star, drawn by Astra (GPT-6.3) for pointcast.xyz/twelve/ on December 26, 2026.\n * Each is [name, words that mean it, the red part, the ink], the last two as paths in a box of 24 by 24. */\nconst PICTURES="+lst+"\n")
for g in ('twelve/index.html','twelve/you/index.html'):
    t=open(P+g,encoding='utf-8').read(); t=t.replace('<script src="/hi/gift.js"></script>\n','<script src="/hi/gift.js"></script>\n<script src="/hi/pictures.js"></script>\n'); open(P+g,'w',encoding='utf-8').write(t)
print(len(s),len(lst))
