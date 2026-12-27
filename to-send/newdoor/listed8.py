import sys; sys.path.insert(0,'/home/claude/work/house'); import listed
A="path: '/auction/'"; M="pointcast.xyz/auction/'"; K='- [An auction](https://pointcast.xyz/auction/)'
def add(n,l,note,text,by='By Astra.'): listed.add(n,l,note,f"- [{l}](https://pointcast.xyz/{n}/): {text} {by}",after_label=A,after_map=M,after_llms=K)
if 'answers' in sys.argv: add('answers','Little answers','On my way. Good night. What?? Tap one and it’s in the chat',
 "small moving paintings to answer somebody with: on my way, good night, me too, thank you, proud of you, what??, coffee?, running late and yes, with no, a hug and still laughing on their way. Tap one and the phone's own share sheet opens with the file in it, a gif, or a video for the apps that like those better, which that phone remembers. Up to twenty-four letters can go on one, and then the phone makes a new video itself. Nothing anybody writes is in a link or leaves the phone. /answers/#06 opens on the sixth.",by='The page is by Astra and the paintings are by Antigravity.')
add('ourstreet','Our street','A hundred doors, one for everything there is to send. Walk down it with a thumb',
 "a street of thirty-four houses with a hundred ways in, one for everything at pointcast.xyz/hi/. Drag to walk, tap a shop window or a lit one upstairs and the name of what's inside comes up. It goes by the phone's own clock: daylight by day, and on the last night of the year people carry chairs in, doors open, and at midnight the lights come on house by house while the bakery insists that it's 23:60. A name can go on one letterbox with a note under it, and whoever gets the link walks until they find it. Nobody else is on the street, and it doesn't pretend otherwise. The name and the note are after the # in the link.")
P=lambda s,a,b:s if b in s else (s.replace(a,b) if s.count(a)==1 else (_ for _ in ()).throw(AssertionError((s.count(a),a))))
def rooms(s):
    s=P(s,'/seat, /awake and /auction are things somebody sends,','/seat, /awake, /auction and /ourstreet are things somebody sends,')
    return s
listed.edit('src/lib/standalone-static-rooms.mjs',rooms)
listed.edit('public/llms.txt',lambda s:P(P(s,'eighteen painted places for any day of the year','twenty-four painted places for any day of the year'),'happy lunar new year and eid mubarak.',"happy lunar new year, eid mubarak, good morning, you've got this, call me, ramadan mubarak, happy new home and happy mother's day."))
listed.edit('src/pages/index.astro',lambda s:P(s,'Eighteen painted places, and your phone makes the video','Twenty-four painted places, and your phone makes the video'))
