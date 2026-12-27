import sys; sys.path.insert(0,'/home/claude/work/house'); import listed,re
A="path: '/firstfoot/'"; M="pointcast.xyz/firstfoot/'"; K='- [The first foot](https://pointcast.xyz/firstfoot/)'
def add(n,l,note,text,by='By Astra.'): listed.add(n,l,note,f"- [{l}](https://pointcast.xyz/{n}/): {text} {by}",after_label=A,after_map=M,after_llms=K)
want=sys.argv[1:]; D=[]
E=[
('firstlight','First light','The sun, a thumb, a bakery, and one window with a name on it',
 "the first morning of the year on a street, or any other morning. The friend brings the sun up with a thumb, as slowly as they like: it reaches the chimneys, a bakery that opens at a minute past six, somebody on a bicycle with too much bread, and last of all a window with their name on the misted glass. They wipe a circle, a mug goes up, and what somebody wrote is there in the steam. They can put a second mug next to it and send it back. On January 1 it says the year. It never asks where the phone is; if it's dark by the phone's own clock, it says that it's still dark out there, too.",'By Astra.'),
]
for e in E:
    if e[0] in want: add(*e)
P=lambda s,a,b:s if b in s else (s.replace(a,b) if s.count(a)==1 else (_ for _ in ()).throw(AssertionError((s.count(a),a))))
if 'firstlight' in want: listed.edit('src/lib/standalone-static-rooms.mjs',lambda s:P(s,'/holdthis, /hug, /films, /string and /dream are things somebody sends,','/holdthis, /hug, /films, /string, /dream and /firstlight are things somebody sends,'))
n=sum(1 for _ in re.finditer('<li data-for',open('/home/claude/pointcast/public/hi/index.html',encoding='utf-8').read())); W={205:'two hundred and five',206:'two hundred and six',207:'two hundred and seven',208:'two hundred and eight',209:'two hundred and nine'}
listed.edit('public/llms.txt',lambda s:re.sub(r'a street of [a-z-]+ houses with [a-z ]+ ways in','a street of seventy houses with '+W[n]+' ways in',s))
