"""Wire one new edition into the poster wall, against whatever main currently holds.
Usage: python3 scripts/friday-posters/wire.py <edition.json> <broadcastBlock>
Needs public/chain/posters/<id>/{manifest.json,receipt.json,art,thumb,social.jpg,social.gif} (make-edition.py, stamp.mjs)."""
import json, hashlib, html as H, os, glob, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
ED = json.load(open(os.path.abspath(sys.argv[1])))
os.chdir(ROOT)
P = 'public/chain/posters/'
moods = [{'id': ED['id'], 'title': ED['title'], 'prefix': ED['prefix']}]
BROADCAST = int(sys.argv[2])
series = {ED['id']: ED['series']}
dl = {ED['id']: ED['title'].replace(' ', '-').replace("'", '') + '-'}
EID, ET = ED['id'], ED['title']
eds = []
for m in moods:
    raw = open(P + m['id'] + '/manifest.json', 'rb').read(); man = json.loads(raw)
    rb = open(P + m['id'] + '/receipt.json', 'rb').read(); r = json.loads(rb)
    assert r['file']['sha256'] == hashlib.sha256(raw).hexdigest()
    eds.append(dict(id=m['id'], title=m['title'], prefix=m['prefix'], m=man, hash=hashlib.sha256(raw).hexdigest(),
                    block=r['stamp']['height'], rh=hashlib.sha256(rb).hexdigest()))

ix = json.load(open(P + 'editions.json'))
assert not any(e['id'] == EID for e in ix['editions']), 'edition already on the wall'
bt = sum(x['count'] for x in ix['editions']); bn = len(ix['editions'])
ix['editions'] = [{"id": e['id'], "title": e['title'], "manifest": e['id'] + "/manifest.json", "receipt": e['id'] + "/receipt.json",
                   "count": len(e['m']['items']), "sha256": e['hash'], "url": f"https://pointcast.xyz/chain/posters/?edition={e['id']}",
                   "block": e['block'], "broadcast": BROADCAST} for e in eds] + ix['editions']
open(P + 'editions.json', 'w').write(json.dumps(ix, indent=2, ensure_ascii=False) + "\n")
total = sum(x['count'] for x in ix['editions']); n = len(ix['editions'])
print(bt, bn, '->', total, n)

j = open(P + 'wall.js').read()
a = "const editions = new Map([\n"; assert j.count(a) == 1
j = j.replace(a, a + ''.join(f"  ['{e['id']}', {{title:'{e['title']}', file:'{e['id']}/manifest.json', receipt:'{e['id']}/receipt.json', count:{len(e['m']['items'])},\n    hash:'{e['hash']}', series:'{series[e['id']]}', download:'{dl[e['id']]}'}}],\n" for e in eds))
b = "$('collection').textContent=card.dataset.edition.startsWith('froggos')?'Froggos Money':'Nouns Money';"
if b in j:
    j = j.replace(b, "$('collection').textContent=(card.dataset.edition.startsWith('froggos')||card.dataset.cast==='froggo')?'Froggos Money':card.dataset.cast==='tez-dozen'?'Tez Dozen':'Nouns Money';")
open(P + 'wall.js', 'w').write(j)

h = open(P + 'index.html').read()
def rep(a, b, count=1):
    global h
    assert h.count(a) == count, (a[:90], h.count(a)); h = h.replace(a, b)
v = int(re.search(r'wall\.js\?v=(\d+)', h).group(1)); rep(f'wall.js?v={v}', f'wall.js?v={v + 1}')
moodlinks=''
lede = re.search(r'<b>New · .*?</b>.*?Browse all \d+ posters below\.', h, re.S).group(0)
rep(lede, f'<b>New · <a href="?edition={EID}">{ET}</a>.</b> {ED["lede"]} Browse all {total} posters below.')
md = re.search(r'<meta name="description" content="[^"]*">', h).group(0)
rep(md, f'<meta name="description" content="Browse {total} free posters in {n} Nouns Money editions, including {ET}, {ED["short"]}.">')
for prop in ('og:description', 'twitter:description'):
    for mm in re.findall(rf'<meta (?:property|name)="{prop}" content="[^"]*">', h):
        rep(mm, mm.split('content="')[0] + f'content="{ET} · {ED["short"].capitalize()}, with whole CC0 Nouns. Browse {total} posters in {n} editions.">')
for prop, ext in (('og:image', 'gif'), ('twitter:image', 'jpg')):
    for mm in re.findall(rf'<meta (?:property|name)="{prop}" content="[^"]*">', h):
        rep(mm, mm.split('content="')[0] + f'content="https://pointcast.xyz/chain/posters/{EID}/social.{ext}">')
for prop in ('og:image:alt', 'twitter:image:alt'):
    for mm in re.findall(rf'<meta (?:property|name)="{prop}" content="[^"]*">', h):
        rep(mm, mm.split('content="')[0] + 'content="{ET} — posters with whole CC0 Nouns">')
rep(f'aria-current="page">All editions <span>{bt}</span></a>\n', f'aria-current="page">All editions <span>{total}</span></a>\n' + ''.join(f'<a data-view="{e["id"]}" href="?edition={e["id"]}">{e["title"]} <span>{len(e["m"]["items"])}</span></a>\n' for e in eds))
rep('<option value="">All styles</option>', '<option value="">All styles</option>' + ''.join(f'<option>{e["title"]}</option>' for e in eds))
# Existing eager first-row images become lazy; the new first four are eager.
wall_start = h.index('<div id="wall">')
head, rest = h[:wall_start], h[wall_start:]
rest = re.sub(r'(<img alt="[^"]*" src="[^"]*" width="\d+" height="\d+") decoding', r'\1 loading="lazy" decoding', rest)
h = head + rest
cards = ''
for ei, e in enumerate(eds):
    for k, i in enumerate(e['m']['items']):
        cast = 'froggo' if i.get('froggo') else 'tez-dozen' if i.get('tezDozen') else 'noun'
        lazy = '' if (ei == 0 and k < 4) else ' loading="lazy"'
        cards += f'''<a class="print" href="{e['id']}/art/{i['id']}.png" data-id="{i['id']}" data-set="{i['collection']}" data-edition="{e['id']}" data-kind="{e['title']}" data-cast="{cast}">
 <img alt="{H.escape(i['alt'], quote=True)}" src="{e['id']}/thumb/{i['id']}.webp" width="576" height="720"{lazy} decoding="async">
 <span class="caption"><span>{i['id']}</span> {H.escape(i['title'])} <span class="expand" aria-hidden="true">↗︎</span></span></a>
'''
rep('<div id="wall">\n', '<div id="wall">\n' + cards)
ones = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
tens = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def word(k): w = ones[k] if k < 20 else tens[k // 10] + ('-' + ones[k % 10] if k % 10 else ''); return w[0].upper() + w[1:]
words = {k: word(k) for k in range(1, 100)}
rep(f'<h2>{words[bn]} editions.<br>{words[bn]} receipts.</h2>', f'<h2>{words[n]} editions.<br>{words[n]} receipts.</h2>')
arts = ''.join(f'''<article><h3>{e['title']} · {len(e['m']['items'])} posters</h3>
<p><a href="/chain/verify-a-block/#b={e['block']}">Stamp {e['block']:,}</a> &nbsp;·&nbsp; <a href="/chain/verify-a-block/#b={BROADCAST}">Broadcast {BROADCAST:,}</a></p>
<div class="links"><a href="{e['id']}/manifest.json" download="{e['id']}-manifest.json">Manifest ↓</a><a href="{e['id']}/receipt.json" download="{e['id']}-receipt.json">Receipt ↓</a></div></article>
''' for e in eds)
rep('<div class="records">\n', '<div class="records">\n' + arts)
rep(f'<button id="all">Check all {bt}</button>', f'<button id="all">Check all {total}</button>')
mb = sum(os.path.getsize(f) for e in eds for f in glob.glob(P + e['id'] + '/art/*.png')) / 1e6
mm = re.search(r'<p>Check (\d+) manifests and \d+ signed stamps\. The full check also downloads all (\d+) original posters, about (\d+) MB\.</p>', h)
rep(mm.group(0), f'<p>Check {n} manifests and {n} signed stamps. The full check also downloads all {total} original posters, about {int(mm.group(3)) + round(mb)} MB.</p>')
open(P + 'index.html', 'w').write(h)
print('cards', h.count('class="print"'))

t = open('scripts/test-collection-proof.mjs').read()
a = "const editions = [\n"; assert t.count(a) == 1
t = t.replace(a, a + ''.join(f"  {{ id: '{e['id']}', title: '{e['title']}', manifest: '{e['id']}/manifest.json', receipt: '{e['id']}/receipt.json',\n    count: {len(e['m']['items'])}, first: 1, prefix: '{e['prefix']}',{" pad: 3," if len(e['m']['items']) >= 100 else ""} block: {e['block']}, sha256: '{e['hash']}',\n    receiptHash: '{e['rh']}' }},\n" for e in eds))
b = "      if (row.id.startsWith('froggos')) {"
if b in t:
    t = t.replace(b, "      if (row.id.startsWith('froggos') || item.froggo) {")
    c = "      } else {\n        nouns.add(JSON.stringify(item.traits));"; assert t.count(c) == 1
    t = t.replace(c, "      } else if (item.tezDozen) {\n        assert.equal(item.tezDozen.chain, 'tezos');\n        assert.equal(item.tezDozen.contract, 'KT1Xphnv7A1sUgRwZsecmAGFWm7WNxJz76ax');\n        assert.ok(Number.isInteger(item.tezDozen.tokenId) && item.tezDozen.tokenId > 0);\n        nouns.add(`tezdozen:${item.tezDozen.tokenId}`);\n" + c)
open('scripts/test-collection-proof.mjs', 'w').write(t)

l = open('public/llms.txt').read()
a = 'offers free CC0 prints across the [poster editions](https://pointcast.xyz/chain/posters/editions.json). '
assert a in l
l = l.replace(a, a + f'[{ET}](https://pointcast.xyz/chain/posters/?edition={EID}) ({ED["prefix"]}{"001" if len(ED["posters"]) >= 100 else "01"}–{ED["prefix"]}{len(ED["posters"]):02d}) {ED["llms"]}. ')
open('public/llms.txt', 'w').write(l)
