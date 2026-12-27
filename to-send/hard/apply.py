import re,os,subprocess
R=lambda f:open(f,encoding='utf-8').read(); P='/home/claude/pointcast/public/'
ex=lambda t:re.findall(r'^<<<<\n.*?^>>>>$',t,flags=re.S|re.M)
S={}; 
for part in R('hard/edits.txt').split('@@@@')[1:]: n,t=part.split('\n',1); S[n]=ex(t)
# the languages already gave the calendar's rows their own shape
c=S['calendar']; c[0]="<<<<\n#dates div{display:grid;grid-template-columns:1fr 66px 1fr 44px;gap:2px;border-top:1px solid #fff4}\n====\nheader{flex-wrap:wrap}\nbutton,nav select{max-width:100%;overflow-wrap:anywhere}\ndialog{max-width:96vw}\n#dates div{display:grid;gap:2px;border-top:1px solid #fff4}\n>>>>"
for n in ('firstfoot','calendar','porchlight','midnights','bingo','notyet','candles'):
    p=f'{n}/fold.txt'; old=R(p).rstrip('\n') if os.path.exists(p) else ''; new=[b for b in S[n] if b not in old]; open(p,'w',encoding='utf-8').write((old+'\n' if old else '')+'\n'.join(new)+'\n'); print(n,len(new))
def inplace(f,blocks):
    s=R(P+f)
    for b in blocks:
        a,c=b[5:-5].split('\n====\n'); 
        if c in s: print('already',f); continue
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,c)
    open(P+f,'w',encoding='utf-8').write(s); print(f,len(blocks))
inplace('newyear/midnight.css',S['newyear']); inplace('weightless/cards.css',S['cards']); inplace('weightless/film.css',S['film']); inplace('clink/clink.css',S['clink']); inplace('sparkler/sparkler.css',S['sparkler']); inplace('fireworks/fireworks.css',S['fireworks'])
