import sys; sys.path.insert(0,'/home/claude/work/house'); import listed
listed.add('notyet','A letter that waits','Write a few words and press the wax. It stays shut until midnight on New Year’s Eve where they are, or any day you say',
 "- [A letter that waits](https://pointcast.xyz/notyet/): write up to 240 characters, choose the wax and what's pressed into it, and say when it opens: midnight on New Year's Eve wherever the reader is, a date and time where they are, or when something happens. Until then they can turn it over, hold it up to the light and see that something is written, and count down. Then the wax glows and they break it. The words travel after the # in the link, so it's a paper lock and the page says so. By Astra.",after_label="path: '/clink/'",after_map="pointcast.xyz/clink/'",after_llms='- [A toast](https://pointcast.xyz/clink/)')
listed.add('noodles','Alphabet soup','Get well soon, spelled in noodles. They stir it, and it surfaces',
 "- [Alphabet soup](https://pointcast.xyz/noodles/): up to 60 characters, spelled in noodles. Whoever gets it stirs the bowl with a finger, the letters swim, and the message comes together in the middle. Six soups, 20 lines to start from, get well soon first. Any script works. You can eat the letters. The words travel after the # in the link, and it can be saved as a video. By Astra.",after_label="path: '/knit/'",after_map="pointcast.xyz/knit/'",after_llms='- [A knitted note](https://pointcast.xyz/knit/)')
listed.add('clover','A four-leaf clover','Good luck tomorrow. You hide it in a whole field of them, and they go and find it',
 "- [A four-leaf clover](https://pointcast.xyz/clover/): good luck, hidden by hand. You choose where it goes in a field of 672, and whoever gets the link drags through the field until they find it. There's a ladybug who helps after a while, a warmer and colder way to do it with buttons or a keyboard, and the found clover can be kept as a pressed picture. The words travel after the # in the link, and it can be saved as a video. By Astra.",after_label="path: '/knit/'",after_map="pointcast.xyz/knit/'",after_llms='- [A knitted note](https://pointcast.xyz/knit/)')
listed.edit('src/lib/standalone-static-rooms.mjs',lambda s:s.replace('/scratch, /folded, /snap and /knit are things somebody sends.','/scratch, /folded, /snap, /knit, /notyet, /noodles and /clover are things somebody sends.'))
f='/home/claude/pointcast/tests/sending.test.mjs'; s=open(f,encoding='utf-8').read()
s=s.replace("'folded', 'snap', 'knit'];","'folded', 'snap', 'knit', 'notyet', 'noodles', 'clover'];")
if 'a paper lock' not in s:
    s=s.rstrip('\n')+"""
test('the letter that waits: it says the lock is a paper one, midnight is theirs and not the sender\\'s, and nothing reads the words out early', async () => {
  const js = await read('notyet/notyet.js'); assert.match(await read('notyet/index.html'), /it's a paper lock\\. anyone determined can get in\\./);
  assert.match(js, /year\\+'-01-01T00:00'/); assert.doesNotMatch(js, /01-01T00:00(:00)?(Z|[+-]\\d\\d)/); assert.match(js, /aria-label',mode===3\\?data\\.slice\\(0,3\\)/); assert.match(js, /the link waits\\. the video doesn\\\\'t\\./);
});
"""
open(f,'w',encoding='utf-8').write(s)
