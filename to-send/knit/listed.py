import sys; sys.path.insert(0,'/home/claude/work/house'); import listed
listed.add('folded','You draw the head','A drawing in three folds. Send it on, somebody does the middle, somebody does the legs, and then it is unfolded',
 "- [A drawing in three folds](https://pointcast.xyz/folded/): the old parlor game, by text. You draw the head on a folded sheet, somebody else draws the middle and can only see where your lines cross the fold, a third person draws the legs, and then it's unfolded. Each person's ink is its own color, there's a suggestion if you're stuck, and the whole drawing stays under 2,800 characters because the ink runs out. It travels after the # in the link, and it can be saved as a video that draws itself. By Astra.",after_label="path: '/icebreakers/'",after_map="pointcast.xyz/fireworks/'",after_llms='- [A toast](https://pointcast.xyz/clink/)')
listed.add('snap','Snap','Six quick either/ors. They answer the same six, and then both hands come down together',
 "- [Snap](https://pointcast.xyz/snap/): six quick either/ors, answered by two people who can't see each other's. Dog or cat, window seat or aisle, unpack tonight or live out of it. Tap through yours in ten seconds and send it. When they've answered the same six, both hands are dealt again and the ones that match snap together. 100 pairs, picked at random, and the answers travel after the # in the link. It can be saved as a video. By Astra.",after_label="path: '/icebreakers/'",after_map="pointcast.xyz/fireworks/'",after_llms='- [A toast](https://pointcast.xyz/clink/)')
listed.add('knit','A knitted note','Thank you for the socks. A few words and a picture, knitted while they watch. There is a loose end, and they can pull it',
 "- [A knitted note](https://pointcast.xyz/knit/): three short lines and one of 61 small pictures, knitted stitch by stitch while somebody watches. Six yarns, any script, 20 notes to start from, thank-yous first. Pull the loose end and it comes undone row by row, let go and it knits itself again. The words travel after the # in the link, and it can be saved as a video. By Astra.",after_label="path: '/fortune/'",after_map="pointcast.xyz/fortune/'",after_llms='- [A fortune cookie](https://pointcast.xyz/fortune/)')
listed.edit('src/lib/standalone-static-rooms.mjs',lambda s:s.replace('// /sparkler, /fortune, /clink, /fireworks, /twelve, /coupon and /scratch are things somebody sends.','// /sparkler, /fortune, /clink, /fireworks, /twelve, /coupon, /scratch, /folded, /snap and /knit are things somebody sends.'))
f='/home/claude/pointcast/tests/sending.test.mjs'; s=open(f,encoding='utf-8').read()
s=s.replace("'twelve', 'coupon', 'scratch'];","'twelve', 'coupon', 'scratch', 'folded', 'snap', 'knit'];")
if 'a hundred pairs' not in s:
    s=s.rstrip('\n')+"""
test('a hundred pairs for snap: two different pictures each, no pair twice, and links from today keep their numbers', async () => {
  const list = (await read('snap/snap.js')).match(/pairs=`([^`]+)`/)[1].split('\\n'); assert.equal(list.length, 100); assert.equal(new Set(list).size, 100); assert.equal(list[0], '0dog/2cat'); assert.equal(list[99], '51warm glow/59fairy lights');
  for (const line of list) { const [a, b] = line.split('/').map((s) => s.match(/^(\\d+)(.+)$/)); assert.ok(a && b && a[1] !== b[1] && +a[1] < 60 && +b[1] < 60 && a[2].length < 22 && b[2].length < 22, line); }
});
"""
    s=s.replace("for (const g of GIFTS) assert.match(await read(`${g}/${g}.js`), new RegExp(`location\\\\.origin\\\\+'/${g}/(you/#)?'`));","for (const g of GIFTS) assert.match(await read(`${g}/${g}.js`), new RegExp(`location\\\\.origin\\\\+'/${g}/(you/#)?'`));")
open(f,'w',encoding='utf-8').write(s)
