import json, random
import os
K = os.path.dirname(os.path.abspath(__file__)) + '/'
D = json.load(open(K + 'image-data.json'))['images']
PRE = {'bodies': 'body-', 'accessories': 'accessory-', 'heads': 'head-', 'glasses': 'glasses-'}
names = {k: [p['filename'] for p in v if p['filename'].startswith(PRE[k])] for k, v in D.items()}
BAN = ('peyote', 'weed', 'beer', 'wine', 'pill', 'bomb', 'chainsaw')
heads = [h for h in names['heads'] if not any(b in h for b in BAN)]
R = random.Random(20261219)
def noun(head=None):
    return [R.choice(names['bodies']), R.choice(names['accessories']), head or R.choice(heads), R.choice(names['glasses'])]
NICE = {'rgb': 'RGB', 'blackhole': 'Black Hole', 'faberge': 'Faberge Egg', 'ruler triangular': 'Ruler', 'mountain snowcap': 'Mountain', 'toothbrush fresh': 'Toothbrush',
 'baseball gameball': 'Baseball', 'whale alive': 'Whale', 'pencil tip': 'Pencil', 'icepop': 'Ice Pop', 'factory dark': 'Factory', 'burger dollarmenu': 'Burger', 'crt bsod': 'Old Monitor',
 'bubble speech': 'Speech Bubble', 'cottonball': 'Cotton Ball', 'toiletpaper full': 'Toilet Paper', 'taco classic': 'Taco', 'horse deepfried': 'Horse', 'porkbao': 'Pork Bao',
 'cannedham': 'Canned Ham', 'crystalball': 'Crystal Ball', 'firehydrant': 'Fire Hydrant', 'highheel': 'High Heel', 'hockeypuck': 'Hockey Puck', 'bigfoot yeti': 'Yeti',
 'cordlessphone': 'Cordless Phone', 'boxingglove': 'Boxing Glove', 'bubblegum': 'Bubble Gum', 'lipstick2': 'Lipstick', 'washingmachine': 'Washing Machine', 'wallsafe': 'Wall Safe',
 'treasurechest': 'Treasure Chest', 'piggybank': 'Piggy Bank', 'goldcoin': 'Gold Coin', 'chefhat': 'Chef Hat', 'film 35mm': 'Film Roll', 'console handheld': 'Game Handheld',
 'snowglobe': 'Snow Globe', 'skilift': 'Ski Lift', 'pirateship': 'Pirate Ship', 'wizardhat': 'Wizard Hat', 'queencrown': "Queen's Crown", 'cassettetape': 'Cassette',
 'chart bars': 'Bar Chart', 'diamond blue': 'Blue Diamond', 'diamond red': 'Red Diamond', 'star sparkles': 'Star', 'ghost': 'Ghost', 'whale': 'Whale', 'cash register': 'Cash Register',
 'skeleton hat': 'Skeleton Hat', 'cash-register': 'Cash Register', 'index card': 'Index Card', 'vending machine': 'Vending Machine', 'wine barrel': 'Barrel', 'curling stone': 'Curling Stone',
 'fax machine': 'Fax Machine', 'cotton candy': 'Cotton Candy', 'sand castle': 'Sand Castle', 'shrimp tempura': 'Shrimp Tempura', 'green snake': 'Snake', 'bigfoot': 'Bigfoot',
 'paperclip': 'Paper Clip', 'trashcan': 'Trash Can', 'saguaro': 'Cactus', 'nigiri': 'Sushi', 'retainer': 'Retainer', 'turing': 'Turing', 'rangefinder': 'Rangefinder', 'lint': 'Lint'}
def hn(h):
    s = h[5:].replace('-', ' ')
    s = s[:-2] if s.endswith(' b') or s.endswith(' B') else s
    return NICE.get(s, s.title())
PD = {  # file, display name, year, themed heads, stat words
 'pooh': ('pooh.svg', 'Pooh', 1926, ['head-pie', 'head-bear', 'head-cake', 'head-cookie'], ['Snack', 'Nap', 'Kindness']),
 'tigger': ('tigger.svg', 'Tigger', 1928, ['head-tiger', 'head-volleyball', 'head-cottonball', 'head-skateboard'], ['Bounce', 'Zoom', 'Mischief']),
 'popeye': ('popeye.svg', 'Popeye', 1929, ['head-whale', 'head-sailboat', 'head-pirateship', 'head-weight'], ['Grip', 'Sail', 'Grit']),
 'peter': ('peter.svg', 'Peter Rabbit', 1902, ['head-beet', 'head-onion', 'head-rabbit', 'head-fence'], ['Hop', 'Sneak', 'Garden']),
 'rabbit': ('rabbit.svg', 'The White Rabbit', 1865, ['head-watch', 'head-calendar', 'head-mailbox', 'head-maze'], ['Hurry', 'Manners', 'Luck']),
 'cheshire': ('cheshire.svg', 'The Cheshire Cat', 1865, ['head-smile', 'head-cat', 'head-moon', 'head-void'], ['Grin', 'Vanish', 'Riddle']),
 'humpty': ('humpty.svg', 'Humpty Dumpty', 1871, ['head-egg', 'head-wall', 'head-faberge', 'head-dictionary'], ['Balance', 'Words', 'Pluck']),
 'tin': ('tinwoodman.svg', 'The Tin Woodman', 1900, ['head-heart', 'head-robot', 'head-saw', 'head-outlet'], ['Heart', 'Shine', 'Chop']),
 'scare': ('scarecrow.svg', 'The Scarecrow', 1900, ['head-brain', 'head-raven', 'head-mushroom', 'head-sunset'], ['Brains', 'Stuffing', 'Wave']),
 'pino': ('pinocchio.svg', 'Pinocchio', 1883, ['head-pencil-tip', 'head-fir', 'head-ruler-triangular', 'head-whale-alive'], ['Nose', 'Honesty', 'Dance']),
 'puss': ('puss.svg', 'Puss in Boots', 1697, ['head-boot', 'head-crown', 'head-queencrown', 'head-mouse'], ['Swagger', 'Wit', 'Boots']),
}
FROGS = [20, 22, 113, 252, 302, 639, 645, 768, 924, 1032, 1074, 1101, 1290, 1302, 1486, 1521, 1625, 1698, 1774, 2071, 2141, 2144, 2185, 2195, 2232, 2366, 2388]
SKY = [('#cfe8f5', '#ffd27a', '#9fd08a'), ('#f9e0d0', '#ff8a5c', '#7fbf7a'), ('#e8f3d0', '#ffe27a', '#d8b87a'), ('#d7d0f5', '#ffc2d4', '#8fbfdc'),
       ('#fde7a6', '#f2552c', '#c9a46a'), ('#bfe0f2', '#ffffff', '#6fc49e'), ('#ffd9e6', '#ffe9a8', '#b5e0a0'), ('#1f2a4a', '#f2e6b0', '#2e4a3a'),
       ('#d5d7e1', '#f3322c', '#9fa3b5'), ('#e1d7d5', '#2b83f6', '#c9b29a'), ('#c8f0e4', '#ffc110', '#5fae8a'), ('#f4ece0', '#068940', '#d9c39a')]
PIP = {'C': '#ffc110', 'U': '#8fd3ff', 'R': '#f3a32c', 'X': '#ff8ac0', 'G': '#f2d27a'}
ED = {'C': 25, 'U': 10, 'R': 5, 'X': 2, 'G': 1}
GEN = ['Luck', 'Glow', 'Croak', 'Patience', 'Spin', 'Hustle', 'Charm', 'Snack', 'Nap', 'Groove', 'Focus', 'Wander']
cards = []
pdkeys = list(PD)
for k in pdkeys:  # 4 cards per PD character: 4 themed heads
    f, nm, yr, hs, st = PD[k]
    for i, h in enumerate(hs): cards.append(('pd', k, h, st))
for fr in FROGS: cards.append(('frog', fr, None, None))
while len(cards) < 99:
    cards.append(('duo' if len(cards) % 2 else 'solo', None, None, None))
cards = cards[:99]
R.shuffle(cards)
tiers = ['C'] * 60 + ['U'] * 24 + ['R'] * 10 + ['X'] * 5
R.shuffle(tiers)
posters = []
for n, (kind, a, h, st) in enumerate(cards, 1):
    sky, sun, ground = R.choice(SKY); tier = tiers[n - 1]
    if kind == 'pd':
        f, nm, yr, hs, stw = PD[a]; t = noun(h)
        title = f'{nm} & the {hn(h)}'
        credit = f'{nm} ({yr} public domain) × CC0 Noun'
        cast = [{'img': f, 'x': 70, 'w': 470}, {'noun': t, 'x': 560, 'w': 360}]
        if R.random() < .5: cast = [{'noun': t, 'x': 70, 'w': 360}, {'img': f, 'x': 450, 'w': 470}]
        words = stw
    elif kind == 'frog':
        t = noun(); title = f'Froggo #{a} & the {hn(t[2])}'
        credit = f'Froggo #{a} × CC0 Noun'
        cast = [{'img': f'froggo-{a}.png', 'x': 0, 'w': 600}, {'noun': t, 'x': 590, 'w': 330}]
        words = ['Croak'] + R.sample([w for w in GEN if w != 'Croak'], 2)
    elif kind == 'duo':
        t = noun(); u = noun(); title = f'The {hn(t[2])} & the {hn(u[2])}'
        credit = 'Two whole CC0 Nouns'
        cast = [{'noun': t, 'x': 60, 'w': 420}, {'noun': u, 'x': 460, 'w': 420}]
        words = R.sample(GEN, 3)
    else:
        t = noun(); title = f'The {hn(t[2])}'
        credit = 'Whole CC0 Noun'
        cast = [{'noun': t, 'x': 200, 'w': 540}]
        words = R.sample(GEN, 3)
    base = {'C': (2, 7), 'U': (4, 8), 'R': (5, 9), 'X': (6, 9)}[tier]
    stats = [[w, R.randint(*base)] for w in words]
    alt = f"A trading card, number {n} of 100, {dict(C='common',U='uncommon',R='rare',X='ultra')[tier]}: {credit.replace('×', 'and')} under a {sky} sky."
    posters.append({'id': f'MX{n:03d}', 'n': n, 'style': 'mash', 'tier': tier, 'ed': ED[tier], 'title': title, 'h': title, 'credit': credit,
                    'cast': cast, 'traits': [c['noun'] for c in cast if 'noun' in c][0], 'stats': stats, 'sky': sky, 'sun': sun, 'ground': ground,
                    'sunX': R.randint(500, 700), 'sunY': R.randint(40, 120), 'pip': PIP[tier], 'alt': alt})
# Grail
g = noun('head-crown')
posters.append({'id': 'MX100', 'n': 100, 'style': 'mash', 'tier': 'G', 'ed': 1, 'title': 'Everybody', 'h': 'Everybody',
  'credit': 'Eleven public-domain friends, Froggos and CC0 Nouns', 'traits': g,
  'cast': [{'img': 'puss.svg', 'x': -30, 'w': 300}, {'img': 'froggo-1302.png', 'x': 110, 'w': 380}, {'img': 'pooh.svg', 'x': 330, 'w': 300}, {'noun': g, 'x': 470, 'w': 300},
           {'img': 'tinwoodman.svg', 'x': 660, 'w': 300}, {'img': 'humpty.svg', 'x': 760, 'w': 230}],
  'stats': [['Together', 9], ['Open', 9], ['Forever', 9]], 'sky': '#1f2a4a', 'sun': '#f2d27a', 'ground': '#2e4a3a', 'sunX': 380, 'sunY': 50, 'pip': '#f2d27a',
  'alt': 'The grail card, number 100 of 100, black and gold: a line-up of Puss in Boots, a Froggo, Pooh, a crowned CC0 Noun, the Tin Woodman and Humpty Dumpty under a night sky.'})
E = {'id': 'mash-100', 'title': 'Mash 100', 'prefix': 'MX', 'date': '2026-12-19', 'motif': 'star',
 'series': 'MASH 100 · A TRADING-CARD SET',
 'lede': 'One hundred numbered cards: public-domain friends, Froggos and whole CC0 Nouns, mashed up in pairs. Five tiers, from Common to a single Grail.',
 'short': 'A 100-card trading set: public-domain friends, Froggos and CC0 Nouns',
 'llms': 'is a 100-card trading set in five tiers (60 Common, 24 Uncommon, 10 Rare, 5 Ultra, 1 Grail): public-domain characters drawn fresh from their original book designs (Pooh 1926, Tigger 1928, Popeye 1929, Peter Rabbit 1902, the White Rabbit and Cheshire Cat 1865, Humpty Dumpty 1871, the Tin Woodman and Scarecrow 1900, Pinocchio 1883, Puss in Boots 1697), cut-out Froggos, and whole CC0 Nouns',
 'posters': posters}
json.dump(E, open(K + 'editions/2026-12-19-mash-100.json', 'w'), indent=1, ensure_ascii=False)
from collections import Counter
print(Counter(p['tier'] for p in posters), Counter(c[0] for c in cards))
