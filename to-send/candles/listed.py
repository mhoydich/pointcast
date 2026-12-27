import sys; sys.path.insert(0,'/home/claude/work/house'); import listed
A="path: '/knit/'"; M="pointcast.xyz/knit/'"; K='- [A knitted note](https://pointcast.xyz/knit/)'
listed.add('candles','A birthday cake','Their name in icing, as many candles as it takes. They blow them out, with a finger or with their own breath',
 "- [A birthday cake](https://pointcast.xyz/candles/): a door opens in the dark and a cake comes in with its candles lit, up to 99 of them. Whoever gets it blows them out by sweeping a finger or, if they choose to, with their own breath. One comes back on. Then the lamp comes on and there's their name in icing, and they can cut a slice and keep a picture of it. The microphone only listens for loudness, nothing is recorded or sent, and it's off again when the last candle is out. The words travel after the # in the link, and it can be saved as a video. By Astra.",after_label=A,after_map=M,after_llms=K)
listed.add('tape','A tape for somebody','Tap six keys for eight seconds, write on the label, send it. Side B is theirs',
 "- [A tape for somebody](https://pointcast.xyz/tape/): eight seconds of a song tapped on six keys, in two layers, on a cassette with a label you write. Four sounds: kitchen, beach, rainy window, garage. Whoever gets it puts it in, hears it, turns it over and records side B. Nothing is recorded from a microphone, only which key and when, and that travels after the # in the link. It can be saved as a video. By Astra.",after_label=A,after_map=M,after_llms=K)
listed.add('plane','A paper plane','Write a note, fold it with your thumb, throw it out of the window. It lands on their table',
 "- [A paper plane](https://pointcast.xyz/plane/): write up to 60 characters on one of six kinds of paper, fold it five times and throw it. It lands on their table, they unfold it, write on it and throw it back, up to six times, and the paper remembers the earlier notes. The words travel after the # in the link, and it can be saved as a video. By Astra.",after_label=A,after_map=M,after_llms=K)
listed.add('goodnight','Good night','Sixty windows in a harbor town. They put them out one by one, and the lights go up and make a picture',
 "- [Good night](https://pointcast.xyz/goodnight/): sixty lit windows in a small harbor town that is grown from their name, so everybody has their own. They put them out one by one or a street at a time, each light goes up into the sky, and together they make a picture with a few words under it. The words travel after the # in the link, and it can be saved as a video. By Astra.",after_label=A,after_map=M,after_llms=K)
listed.add('goodmorning','Good morning','They pull the curtains, and it’s written on the glass. You pick the weather',
 "- [Good morning](https://pointcast.xyz/goodmorning/): two curtains, and behind them a street in the morning with a few words or a small drawing on the glass. You pick the weather (sun, fog, rain, snow or wind) and what's on the windowsill, and they can write back. A drawing travels as its points and never as a picture, after the # in the link, and it can be saved as a video. By Astra.",after_label=A,after_map=M,after_llms=K)
listed.edit('src/lib/standalone-static-rooms.mjs',lambda s:s.replace('/knit, /notyet, /noodles and /clover are things somebody sends.','/knit, /notyet, /noodles, /clover, /goodmorning, /goodnight, /tape, /plane and /candles are things somebody sends.'))
f='/home/claude/pointcast/tests/sending.test.mjs'; s=open(f,encoding='utf-8').read()
s=s.replace("'notyet', 'noodles', 'clover'];","'notyet', 'noodles', 'clover', 'goodmorning', 'goodnight', 'tape', 'plane', 'candles'];")
if 'only its loudness' not in s:
    s=s.rstrip('\n')+"""
test('the birthday cake: the microphone says what it does before it asks, keeps nothing and is switched off with the last candle', async () => {
  const js = await read('candles/candles.js'); assert.match(js, /only its loudness, nothing recorded, nothing sent\\./);
  assert.doesNotMatch(js, /MediaRecorder|fetch\\(|XMLHttpRequest|sendBeacon|WebSocket/); assert.match(js, /getTracks\\(\\)\\.forEach\\(\\w+=>\\w+\\.stop\\(\\)\\)/); assert.match(js, /getFloatTimeDomainData/); assert.doesNotMatch(js, /getUserMedia[^\\n]*\\n?[^\\n]*(video|camera)/);
});
"""
open(f,'w',encoding='utf-8').write(s)
