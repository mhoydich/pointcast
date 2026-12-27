import sys; sys.path.insert(0,'/home/claude/work/house'); import listed,re
A="path: '/firstfoot/'"; M="pointcast.xyz/firstfoot/'"; K='- [The first foot](https://pointcast.xyz/firstfoot/)'
def add(n,l,note,text,by='By Astra.'): listed.add(n,l,note,f"- [{l}](https://pointcast.xyz/{n}/): {text} {by}",after_label=A,after_map=M,after_llms=K)
want=sys.argv[1:]; P_='By Astra, with paintings by ChatGPT.'; B_='Built and painted by ChatGPT.'
E=[
('tincan','Can you hear me?','Five seconds of a real voice and a very long piece of string',
 "two tomato tins and a piece of string, with a real voice in the link. Somebody talks into a can for up to five seconds, and it's squeezed small enough to be part of the link itself, so there's no recording kept anywhere else. The friend pulls the string tight and there they are, a bit tinny; then it's their turn. Or send some knocks, a tune, or only the words. Whoever has the link can hear it, and it says so.",P_),
('iremember','I remember','One tree, one thing from each of us, and the year going round',
 "a tree for one person, that goes round a family or a team. Everybody hangs up one thing they remember, with the time of year it was, and when it's opened the year goes round and each one comes into the light in its own season. Two people can hang one at the same moment and the copies join up; whoever sends it on can leave one off. For somebody who isn't here to read it there's a quieter one. It never says who hasn't hung anything.",B_),
('umbrella','There’s room under here','A wet street, a short walk and one umbrella',
 "it's raining on the way home, and somebody comes up alongside with an umbrella. They walk the street together, one step for each tap, past the bakery and the palm tree, and at the door there's one line from whoever sent it. It never explains itself.",B_),
('pigeons','The pigeons like you','They’re talking about somebody and they haven’t noticed the window',
 "a compliment, overheard. Somebody tells two pigeons on a windowsill something good about a friend; the friend opens the window and the two of them are already talking about it, with their backs turned. They only pass on good things.",'By Astra.'),
('shadows','Look at the wall','Two hands, one lamp, and a rabbit with something to say',
 "hand shadows for a phone. Bend the fingers until there's an animal on the wall, give it something to say and send it; what comes back is another one, and then there are two of them up there. Nothing frightening, and fewer than five fingers does just as well.",'By Astra.'),
('dots','A very slow garden','One hedge from you, one from me, and it’s fine if it takes till May',
 "dots and boxes for two people in two places, with hedges. One side at a time, back and forth in a chat for as long as it takes, and whoever closes a bed plants it. It never says who's ahead or whose turn it is. At the end nobody's won anything; there's a garden.",'By Astra.'),
('pocket','There’s something in your coat pocket','A bus ticket, a button, half a mint and a folded note',
 "a coat in a hallway, and somebody's left things in the pocket. A thumb goes in and finds them by feel, a bus ticket gone soft, a button, half a mint, and then a note folded twice. They can put something back and send the coat home.",B_),
('sweater','Take a sweater','Then a hat, then two umbrellas, then a lamp',
 "for somebody who's off somewhere. There's a bear at the door and somebody who isn't going to let them leave without a sweater, then a hat, then two umbrellas, then a lamp, until there's only a nose; and at the bottom of it all is what they were really trying to say. For something hard there's one sweater and no pile.",P_),
('walk','Walk with me','Two walks, two towns, one bench where they meet',
 "for two people who'd like to go for a walk and don't live near each other. The same six small things to find, each on their own street, and each walk turns into a pencil map; put together they come up to the same bench from opposite edges. No steps, distance or minutes, a window's as good as a street, and it never asks where anybody is.",'By Astra.'),
('goodbit','What was the good bit?','A lantern each, and a garden nobody can see yet',
 "a question for a family chat at the end of the day. Everybody puts one good thing in a paper lantern and hangs it on the wire, and each one lights up a little more of a dark garden, till there's a cat, and a pond, and whoever left the hose out. There wasn't one today is a real lantern, a blue one, and nobody asks why. It never says who hasn't hung one.",P_),
('kettle','Say it to the kettle','The words turn to steam and a friend gets the other cup',
 "for whatever you'd have said if you'd said it. Type it at the kettle and it boils, and the words go up as steam and they're gone: they're never sent, stored or put in the link, and the box they're typed in is sealed off from the rest of the page. All a friend gets is a cup of tea and one line. If it sounds as though somebody isn't safe, the ring goes off, the words stay, and it says where there's a person.",B_),
('dish','It never goes back empty','A covered dish on the step, and three lemons coming back',
 "a dish left on a friend's doorstep, with whatever you like under the cloth. When it goes home there's something in it: three lemons, a note, a pair of socks. It never says anybody owes anything or how long it's been. After a loss it's a plain white dish, and there's no need to give it back.",P_),
('nameit','What shall we call him?','Shouted across a park, read out at the vet’s, tried on a mug',
 "for a new dog, or cat, or boat, or sourdough, that hasn't got a name. Everybody in the chat puts one in, and they get tried on: shouted across a park at dusk, read out at the vet's, painted on a mug. Nobody votes. He chooses, off slips of paper on the kitchen floor, and the rest are his middle names.",B_),
('heist','You’re in','One cake, 2:14 in the morning, and a job for everybody',
 "a group chat is going to steal its own cake out of its own fridge. Everybody picks a job and brings one thing, anything at all, and at 2:14 in the morning every one of those things gets used, once, at the worst possible moment, and works. It's the same night for everybody on the same link. No police, and nobody's caught.",P_),
('raincheck','A rain check','Half a ticket each, and it doesn’t run out',
 "for when somebody has to cancel. An usher at a very small theater in the rain, a heron in a cap, tears a ticket down the middle; each of them has half, and in a week or in five months either one holds it up and the tear matches. It never asks why, and it never says anybody let anybody down.",B_),
('birds','Put a bird on the wire','Everybody draws one, and then the wind gets up',
 "a drawing game for a group chat. Five telephone wires after sunset; everybody draws a bird with a finger and puts it somewhere, and when the wind comes along each one sings as it goes past, high wire, low wire, a tune they made between them without knowing. No scores, and nobody hears who hasn't drawn one.",'By Astra.'),
('pop','Pop this','A whole sheet, two thumbs, and the hard one in the corner',
 "a sheet of bubble wrap with a note under it. Every bubble gives, goes, and stays flat with its own crease; a thumb does a row, two hands twist the lot. It never counts, never times anybody and never says how many are left, and a note with bad news never has to be popped.",'By Astra.'),
]
for e in E:
    if e[0] in want: add(*e)
P=lambda s,a,b:s if b in s else (s.replace(a,b) if s.count(a)==1 else (_ for _ in ()).throw(AssertionError((s.count(a),a))))
names=[n for n in ('pop','birds','raincheck','heist','nameit','dish','kettle','goodbit','walk','sweater','pocket','dots','shadows','pigeons','umbrella','iremember','tincan') if n in want]
listed.edit('src/lib/standalone-static-rooms.mjs',lambda s:P(s,'/houserules and /parrot are things somebody sends,','/houserules, /parrot, '+', '.join('/'+n for n in names[:-1])+' and /'+names[-1]+' are things somebody sends,'))
listed.edit('public/llms.txt',lambda s:re.sub(r'a street of [a-z-]+ houses with [a-z ]+ ways in','a street of sixty-seven houses with two hundred ways in',s))
