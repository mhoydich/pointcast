import html
e=lambda t:html.escape(t,quote=True)
title='say hi to somebody'; desc='fireworks, a drawing in three folds, a film with their name in it. small things to text somebody, with nothing to sign up for.'
groups=[('party','for new year’s eve',[
 ('/notyet/','notyet','a letter that waits','seal it now. it stays shut until midnight where they are.','An envelope on a dark table, sealed with red wax. There is a star pressed into the wax, and it has begun to glow.'),
 ('/fireworks/','fireworks','fireworks','tap the sky. they open it and look up, and it says what you want at the end.','Fireworks in blue, pink and gold over a bay at dusk, with their light on the water.'),
 ('/twelve/','twelve','the year in twelve','one small thing from every month, on a paper strip that plays.','A music box with a paper strip. November, pizza for breakfast. December, snow at last.'),
 ('/clink/','clink','a toast','pick a drink and say what it’s to. they bring their glass over.','A glass of something bubbly and a mug of tea, touching.'),
 ('/sparkler/','sparkler','a sparkler','write it in the dark with your finger. they watch it get written.','The word hello written in the dark with a sparkler, over the sea.'),
 ('/newyear/','midnight','when it’s midnight there','new year’s takes 26 hours to get around. know the minute to text.','A map of the world in dots, with a line of light crossing it and the word midnight above.'),
]),('turn','and then it’s their turn',[
 ('/folded/','folded','you draw the head','fold it, send it. somebody does the middle, somebody does the legs.','A creature drawn by several people on a folded sheet: a bird in a top hat, with a concertina for a middle.'),
 ('/snap/','snap','snap','dog or cat. they answer the same six, and then you both see.','Two playing cards on green felt, a dog and a cat, under the word snap.'),
 ('/tape/','tape','a tape for somebody','eight seconds of a song on six keys. side b is theirs.','A cassette with orange stripes and a handwritten label that says for you.'),
 ('/plane/','plane','a paper plane','fold a note, throw it out of the window. it lands on their table.','A paper plane that has just landed on a wooden table, beside a red lamp and a cup of coffee.'),
 ('/icebreakers/','ask','cake or pie?','a small film that asks. they tap an answer and it comes back to you.','Six small cards that ask things, and the word icebreakers.'),
 ('/sign/','sign','a card everybody signs','start it, pass it around, and at the end they all sing.','Five little people in a row on yellow, and an empty place that says you.'),
 ('/pass/','pass','pass it on','a song that gets one name longer every time.','Five little people under a night sky, and an empty place that says you.'),
]),('names','for somebody in particular',[
 ('/candles/','candles','a birthday cake','their name in icing. they blow the candles out.','A birthday cake in a dark room, with five candles lit.'),
 ('/knit/','knit','a knitted note','thank you for the socks. it knits itself while they watch.','Knitting on two needles, with the words thank you, jo in blue wool.'),
 ('/noodles/','noodles','alphabet soup','get well soon, in noodles. they have to stir it first.','A bowl of alphabet soup on a kitchen table. The noodles spell get well soon.'),
 ('/clover/','clover','a four-leaf clover','good luck tomorrow. you hide it, and they go and look.','A big four-leaf clover with a drop of dew on it, over a field of ordinary ones.'),
 ('/clips/for/','names','a video with their name','your phone draws it and sings the letters. twenty seconds.','Three small films. Happy birthday, juniper. Happy new year, sam and alex. Thank you, jo.'),
 ('/for/','film','a small film','one minute, one name. there’s a new tune for every one.','A mug and a moon in glasses, and the words a small film for someone.'),
 ('/coupon/','coupon','a little book of coupons','good for one airport ride. they tear it out when they need it.','A coupon with tulips in the corners and a red plane, good for one airport ride, half torn off.'),
 ('/scratch/','scratch','scratch to find out','your news, under the silver. they scratch it off.','A card with a red and blue suitcase. A coin is scratching the silver off the words.'),
]),('why','for no reason at all',[
 ('/goodmorning/','goodmorning','good morning','they pull the curtains, and it’s written on the glass.','Green curtains pulled open on rooftops in the morning sun, and on the glass the words good morning.'),
 ('/goodnight/','goodnight','good night','sixty windows. they put them out, one by one.','A small harbor town at dusk with every window lit, a pier and two sailing boats.'),
 ('/fortune/','fortune','a fortune cookie','press until it cracks. write your own if you like.','A glossy fortune cookie on a small plate, under a night sky.'),
 ('/cards/','cards','115 cards','happy birthday, get well soon, you can have the last slice.','Six small cards, each with a little person in glasses.'),
 ('/clips/','videos','157 videos','tacos? sorry about that. happy birthday, mom. send the video itself.','Four small films: get well soon, cake or pie, happy new year, break a leg.'),
])]
first=True; out=[]
for gid,h,items in groups:
    lis=[]
    for href,pic,name,line,alt in items:
        lis.append(f'<li><a href="{href}"><img src="/hi/{pic}.jpg" width="800" height="420" alt="{e(alt)}"{"" if first else " loading=\"lazy\""} decoding="async"><b>{e(name)}</b><span>{e(line)}</span></a></li>')
    out.append(f'<section id="{gid}" aria-labelledby="h-{gid}">\n<h2 id="h-{gid}">{e(h)}</h2>\n<ul>\n'+'\n'.join(lis)+'\n</ul>\n</section>'); first=False
page=f'''<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="theme-color" content="#141b2c">
<link rel="canonical" href="https://pointcast.xyz/hi/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PointCast">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="https://pointcast.xyz/hi/">
<meta property="og:image" content="https://pointcast.xyz/hi/card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The word hi, written over the sea at night with a sparkler. The dot on the i is still burning.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://pointcast.xyz/hi/card.jpg">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/weightless/jost.css">
<link rel="stylesheet" href="/hi/hi.css">
<main>
<header>
<h1>say hi</h1>
<p class="lead">small things to text somebody. nothing to install, nothing to sign up for. pick one, make it theirs, send it.</p>
</header>
{chr(10).join(out)}
<footer>
<p>nobody keeps what you write. it goes in the link, or it stays on your phone.</p>
<p>the games and the small gifts are by astra. the rooms in the films are tone bloom, by antigravity. the little people are nouns, and nouns are cc0.</p>
<p><a href="/">pointcast</a></p>
</footer>
</main>
<script src="/hi/hi.js"></script>
</html>
'''
open('/home/claude/pointcast/public/hi/index.html','w',encoding='utf-8').write(page); print(len(page))
