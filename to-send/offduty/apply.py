import re,sys
B='/home/claude/pointcast/'; F=['scripts/offduty/paintings.mjs','scripts/offduty/build.mjs','public/offduty/offduty.css','public/offduty/offduty.js']
T={f:open(B+f,encoding='utf-8').read() for f in F}
mine={ # a few lines I'd say another way
 "T('the dryer sings harmony.', 'el secador le hace segunda.')":"T('the dryer’s next. it’s her favorite part.', 'ahora viene el secador. es su parte favorita.')",
 "'tap a painting. write on the back and send it, or keep it as your wallpaper.'":"'tap a painting. write on the back and send it, or keep it as your wallpaper.'"}
k=lost=0
for a,b in re.findall(r'^<<<<\n(.*?)\n====\n(.*?)\n>>>>$',open(sys.argv[1],encoding='utf-8').read(),flags=re.S|re.M):
    for x,y in mine.items(): b=b.replace(x,y)
    hit=[f for f in F if T[f].count(a)==1]
    if len(hit)==1: T[hit[0]]=T[hit[0]].replace(a,b); k+=1
    else: lost+=1; print('LOST',{f[-14:]:T[f].count(a) for f in F},a[:160].replace('\n','/'))
for f in F: open(B+f,'w',encoding='utf-8').write(T[f])
print(k,'in',lost,'lost')
