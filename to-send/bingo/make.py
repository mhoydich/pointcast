import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('bingo','bingo for a room','Bingo for a room full of people: new year’s eve, a family lunch, a wedding, a long car ride, a work party, the airport, moving house, the first day back. One link for everybody. Each of them types a name and gets a card of their own, and marks a square when it really happens: somebody counts up, the oven clock wins. Eight lists to start from, or write your own. The card and the name stay on that phone, so a winner shows the picture',
 'A bingo card with a whole row stamped in red: next door cheers first, one loud party horn, dog in a bow tie, tinsel on the lamp.',
 {'':('bingo for a room','new year’s eve, family lunch, a long car ride. everybody gets a different card.'),'you/':('there’s a bingo card for you','type your name, it deals you one. mark things as they happen.')},
 # nobody at the party is called kit, but there's always one of each of these
 mine=[("['kit','jo','sam','mo','bea','ali']","['the dj','near the dip','the plus one','the quiet one','dad','the cat']"),
       ("[deal(v,'kit'),'kit']","[deal(v,'near the dip'),'near the dip']"),("n||'kit'","n||'near the dip'"),("clip=[deal(a,who||'kit'),who||'kit']","clip=[deal(a,who||'near the dip'),who||'near the dip']"),
       # said the way people say it here
       *[(a,b) for a,b in (x.split(' > ') for x in '''crisps in a good bowl > chips in the good bowl
firework or bin? > firework or a trash can?
doorbell at pudding > doorbell at dessert
quiet sweet wrapper > quiet candy wrapper
photo by the lift > photo by the elevator
lift full of singers > elevator full of singers
a queue for a queue > a line for the line
neighbour waves > neighbor waves
the good biscuits > the good cookies
rain at home time > rain at going-home time
tea on a suitcase > coffee on a suitcase'''.split('\n'))]])
