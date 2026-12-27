import sys; sys.path.insert(0,'/home/claude/work/house'); import listed,re
A="path: '/films/'"; M="pointcast.xyz/films/'"; K='- [Little painted films](https://pointcast.xyz/films/)'
def add(n,l,note,text,by): listed.add(n,l,note,f"- [{l}](https://pointcast.xyz/{n}/): {text} {by}",after_label=A,after_map=M,after_llms=K)
want=sys.argv[1:]
E=[
('matinee','A matinee','Five little films in a row, and their name on the ticket',
 "a small old cinema for one person. Somebody picks up to five of the painted films from /films/, or a ready-made program (a whole day, a birthday, a day in bed, a long week, somebody far away, a big day tomorrow), and writes a line for the end. Whoever gets it tears a ticket with their name on it, a mouse with a flashlight shows them where, the curtain opens, and the films play one after another on a tall screen, over the ears of a bear, a rabbit and an owl. The rabbit folds hers down if you ask, and the owl turns all the way round. Then the lights come up on what somebody wrote. For the sad films nobody rustles and nobody claps.",'The house and the audience by Antigravity, the page by Claude.'),
]
for e in E:
    if e[0] in want: add(*e)
P=lambda s,a,b:s if b in s else (s.replace(a,b) if s.count(a)==1 else (_ for _ in ()).throw(AssertionError((s.count(a),a))))
if 'matinee' in want: listed.edit('src/lib/standalone-static-rooms.mjs',lambda s:P(s,'/holdthis, /hug, /films, /string, /dream and /firstlight are things somebody sends,','/holdthis, /hug, /films, /matinee, /string, /dream and /firstlight are things somebody sends,'))
n=sum(1 for _ in re.finditer('<li data-for',open('/home/claude/pointcast/public/hi/index.html',encoding='utf-8').read())); W={208:'two hundred and eight',209:'two hundred and nine',210:'two hundred and ten'}
listed.edit('public/llms.txt',lambda s:re.sub(r'a street of [a-z-]+ houses with [a-z ]+ ways in','a street of seventy houses with '+W[n]+' ways in',s))
