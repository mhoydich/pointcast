import sys; sys.path.insert(0,'/home/claude/work/house'); import listed,re
A="path: '/firstfoot/'"; M="pointcast.xyz/firstfoot/'"; K='- [The first foot](https://pointcast.xyz/firstfoot/)'
def add(n,l,note,text,by='By Astra.'): listed.add(n,l,note,f"- [{l}](https://pointcast.xyz/{n}/): {text} {by}",after_label=A,after_map=M,after_llms=K)
want=sys.argv[1:]; D=[]
E=[
('string','Pull this','Red wool, a wooden floor, and a cat who says she’s asleep',
 "a loose end of red wool. Pull it and the tangle comes undone a loop at a time and writes what somebody wrote, in one piece from end to end. Somebody can write or draw with a finger, or type and pick a hand, in any alphabet. The cat holds on to it once. At the end it can be wound back up and sent the other way with something new in it. For bad news there's no tangle to pull: the wool is already lying there, with the words in plain letters underneath.",'By Astra, with paintings by ChatGPT.'),
('dream','You were in my dream','Mist on a bedroom window, and what was behind it',
 "say where it was, what they were doing and who else was there, one tap each, before it goes: a railway station full of beds, a greenhouse at sea, a laundry on the moon. The friend opens it and mist comes off a pillow until it's all over the glass, somebody's finger writes in it, and they wipe it away with a thumb. The dream's underneath, as one painting. It doesn't keep: the edges go first and then the middle, and the next time it's wiped something isn't quite the same. Then they can say what happened next, and send it back, up to six pictures, or wake up, to toast. There's a quieter way in for when somebody was in a dream: a garden table early in the morning, two chairs, and one line, and nothing changes. It never says what a dream means.",'By Claude, with paintings by ChatGPT.'),
]
for e in E:
    if e[0] in want: add(*e)
P=lambda s,a,b:s if b in s else (s.replace(a,b) if s.count(a)==1 else (_ for _ in ()).throw(AssertionError((s.count(a),a))))
if 'string' in want: listed.edit('src/lib/standalone-static-rooms.mjs',lambda s:P(s,'/holdthis, /hug and /films are things somebody sends,','/holdthis, /hug, /films and /string are things somebody sends,'))
if 'dream' in want: listed.edit('src/lib/standalone-static-rooms.mjs',lambda s:P(s,'/holdthis, /hug, /films and /string are things somebody sends,','/holdthis, /hug, /films, /string and /dream are things somebody sends,'))
n=sum(1 for _ in re.finditer('<li data-for',open('/home/claude/pointcast/public/hi/index.html',encoding='utf-8').read())); W={205:'two hundred and five',206:'two hundred and six',207:'two hundred and seven',208:'two hundred and eight'}
listed.edit('public/llms.txt',lambda s:re.sub(r'a street of [a-z-]+ houses with [a-z ]+ ways in','a street of sixty-nine houses with '+W[n]+' ways in',s))
