import sys; sys.path.insert(0,'/home/claude/work/house'); import listed,re
A="path: '/firstfoot/'"; M="pointcast.xyz/firstfoot/'"; K='- [The first foot](https://pointcast.xyz/firstfoot/)'
def add(n,l,note,text,by='By Astra.'): listed.add(n,l,note,f"- [{l}](https://pointcast.xyz/{n}/): {text} {by}",after_label=A,after_map=M,after_llms=K)
want=sys.argv[1:]; P_='By Astra, with paintings by ChatGPT.'; B_='Built and painted by ChatGPT.'
E=[
('hug','This is a hug','He asks first, and he lets go when you do',
 "a hug with something in it. A large brown bear stands under a porch lamp in the snow and asks; if the answer's yes he comes closer until there's only fur, and he holds on for as long as a thumb does. A wave's fine, and so is just standing there a minute. There's also a walrus, a heron, an octopus, a hedgehog and a mouse, and the whole family can end up in one scarf. For a death or an illness it's the bear, and he stays until they go.",B_),
('holdthis','Could you hold this a second?','It’s a goose, and it comes back with a cello on top',
 "somebody hands you a goose and goes round the corner. You can hand it back, or put a cello on top first, and then a jelly, and a ladder, back and forth until it's a tower; whatever slides off is caught by an octopus from the cloakroom. There's also something small in brown paper, for a thing somebody can't put down. That one gets no goose and no pile, only another pair of hands under it.",'By Astra, with a painting by ChatGPT.'),
('youwereright','You were right','A small band, a heron’s speech and a plaque in cast iron',
 "hardly anybody can say it, so there's a ceremony: two little red curtains, a band of two, a heron whose speech is upside down, and a plaque with their name on it. They can ask to hear it again, or to have it in writing. If what somebody was right about was terrible, or it comes with an apology, there's no curtain, only a plain card.",'By Astra.'),
('noreply','You don’t have to answer this','A note, two moles, and the reply button going out of the door',
 "a note for somebody with more messages than they can face. While they read it two moles in overalls unscrew the reply button, put it on a trolley and take it away, together with the dishes and Monday morning. If somebody would like the button back they bring it back and don't say a word. The page tells nobody the note was opened.",'By Astra.'),
]
for e in E:
    if e[0] in want: add(*e)
P=lambda s,a,b:s if b in s else (s.replace(a,b) if s.count(a)==1 else (_ for _ in ()).throw(AssertionError((s.count(a),a))))
names=[n for n in ('noreply','youwereright','holdthis','hug') if n in want]
listed.edit('src/lib/standalone-static-rooms.mjs',lambda s:P(s,'/iremember and /tincan are things somebody sends,','/iremember, /tincan, '+', '.join('/'+n for n in names[:-1])+' and /'+names[-1]+' are things somebody sends,'))
listed.edit('public/llms.txt',lambda s:re.sub(r'a street of [a-z-]+ houses with [a-z ]+ ways in','a street of sixty-eight houses with two hundred and four ways in',s))
