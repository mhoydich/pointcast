import sys; sys.path.insert(0,'/home/claude/work/house'); import listed
listed.add('coupon','A little book of coupons','Good for one airport ride. Write up to five promises, and they tear one out and stamp it when they need it',
 "- [A little book of coupons](https://pointcast.xyz/coupon/): promises, printed like good coupons. Write up to five (60 characters each, with small print), say who they're from and for, and send the book. Whoever gets it tears one out along the perforation, stamps it USED, and a link goes back to whoever made the promise. 60 ideas if you're stuck, from one airport ride to untangling the holiday lights. Everything travels after the # in the link, and it can be saved as a video or a picture. By Astra.",after_label="path: '/fortune/'",after_map="pointcast.xyz/fortune/'",after_llms='- [A fortune cookie](https://pointcast.xyz/fortune/)')
listed.add('scratch','Scratch to find out','Write your news under the silver and send it. They have to scratch it off to find out',
 "- [Scratch to find out](https://pointcast.xyz/scratch/): a card in a sleeve with a silver panel. Write your news (60 characters), pick one of six fronts, and send it. They slide it out and scratch it off with a coin, and the front opens or lights up when they're through. 40 lines to start from: we got the keys, it's a girl, pack a bag. The words travel after the # in the link, and it can be saved as a video or a picture. By Astra.",after_label="path: '/fortune/'",after_map="pointcast.xyz/fortune/'",after_llms='- [A fortune cookie](https://pointcast.xyz/fortune/)')
listed.edit('src/lib/standalone-static-rooms.mjs',lambda s:s.replace('// /sparkler, /fortune, /clink, /fireworks and /twelve are things somebody sends.','// /sparkler, /fortune, /clink, /fireworks, /twelve, /coupon and /scratch are things somebody sends.'))
f='/home/claude/work/hi/page.py'; s=open(f,encoding='utf-8').read()
if "'/coupon/'" not in s:
    a=" ('/fortune/','fortune','a fortune cookie'"; assert s.count(a)==1
    s=s.replace(a," ('/coupon/','coupon','a little book of coupons','good for one airport ride. they tear it out when they need it.','A coupon with tulips in the corners and a red plane, good for one airport ride, half torn off.'),\n ('/scratch/','scratch','scratch to find out','your news, under the silver. they scratch it off.','A card with a red and blue suitcase. A coin is scratching the silver off the words.'),\n"+a)
    s=s.replace('the fireworks, the year, the toast, the sparkler, the cookie and the map are by astra.','the fireworks, the year, the toast, the sparkler, the coupons, the scratch card, the cookie and the map are by astra.'); open(f,'w',encoding='utf-8').write(s)
f='/home/claude/pointcast/tests/sending.test.mjs'; s=open(f,encoding='utf-8').read()
s=s.replace("const GIFTS = ['sparkler', 'fortune', 'clink', 'fireworks', 'twelve'];","const GIFTS = ['sparkler', 'fortune', 'clink', 'fireworks', 'twelve', 'coupon', 'scratch'];")
if 'sixty promises' not in s:
    s=s.replace("for (const g of GIFTS) assert.match(await read(`${g}/${g}.js`), new RegExp(`location\\\\.origin\\\\+'/${g}/you/#'\\\\+`));","for (const g of GIFTS) assert.match(await read(`${g}/${g}.js`), new RegExp(`location\\\\.origin\\\\+'/${g}/(you/#)?'`));")
    s=s.rstrip('\n')+"""
test('sixty promises and forty pieces of news, all different, and each one fits', async () => {
  for (const [file, count] of [['coupon/coupon.js', 60], ['scratch/scratch.js', 40]]) { const all = (await read(file)).match(/\\nideas=`([^`]+)`/)[1].split('\\n'); assert.equal(all.length, count, file); assert.equal(new Set(all).size, count, file); for (const line of all) assert.ok(line.length <= 60 && line === line.toLowerCase(), line); }
  const used = await read('coupon/used/index.html'); assert.ok(used.includes('noindex') && used.includes('/coupon/coupon.js') && isStandaloneStaticRoom('/coupon/used/'));
});
"""
open(f,'w',encoding='utf-8').write(s)
