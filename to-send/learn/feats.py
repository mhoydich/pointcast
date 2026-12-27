"""the same few lines in python and in the page: text -> a set of numbers"""
import re,unicodedata
LEET=dict(zip('013457@','oieasta'))
def norm(t):
    t=unicodedata.normalize('NFKD',t.lower()); t=''.join(c for c in t if unicodedata.category(c)[0]!='M' and c not in "'’‘`´")
    t=''.join(LEET.get(c,c) for c in t)
    t=''.join(c if unicodedata.category(c)[0]=='L' or c=='2' else ' ' for c in t)
    t=re.sub(r'(.)\1{2,}',r'\1',t)
    return ' '.join(t.split())
def h32(s):
    h=0x811c9dc5
    for c in s.encode('utf-16-le')[::1]: h=((h^c)*0x01000193)&0xffffffff
    h^=h>>15; h=(h*0x2c1b3c6d)&0xffffffff; h^=h>>12
    return h
def grams(t,cn=(3,4,5),wn=(1,2,3)):
    v=norm(t); w=v.split(); out=set()
    for n in wn:
        for i in range(len(w)-n+1): out.add('w'+' '.join(w[i:i+n]))
    s=''.join(w)
    for n in cn:
        for i in range(len(s)-n+1): out.add('c'+s[i:i+n])
    return out
