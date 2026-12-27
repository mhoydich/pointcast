"""pointcast.xyz/films/ and /es/films/. python3 page/make.py  writes both pages, the pictures and the films into public/"""
import os,sys,json,html,shutil,subprocess
W='/home/claude/work/films/'; P='/home/claude/pointcast/public/'; esc=lambda s:html.escape(s,quote=True)
# id: what the film says, what happens in it, what it's made of; in English and in Spanish
ANY=[
('birthday','happy birthday.','the candle goes out, and everybody turns up with another one.','watercolor','feliz cumpleaños.','se apaga la vela, y llegan todos con otra.','acuarela'),
('late-birthday','happy late birthday.','a snail with a cake on its back. it left on time.','watercolor','feliz cumple atrasado.','un caracol con un pastel en la espalda. él salió a tiempo.','acuarela'),
('good-morning','good morning.','the sun comes up, and so does the toast.','cut paper','buenos días.','sale el sol, y también el pan tostado.','papel recortado'),
('thank-you','thank you.','a crow leaves you everything it has ever found.','watercolor','gracias.','un cuervo te deja todo lo que se ha encontrado.','acuarela'),
('i-love-you','i love you.','a sliding puzzle, and a bird that hops one branch closer.','painted tiles','te quiero.','un rompecabezas de azulejos, y un pájaro que se acerca una rama.','azulejos pintados'),
('good-day','have a good day.','somebody packs a lunchbox, and puts a note in it.','gouache on brown paper','que tengas un buen día.','alguien prepara una lonchera y le mete una notita.','gouache sobre papel kraft'),
('friday','happy friday.','an office chair checks nobody’s looking, and rolls off to the sea.','cut paper','feliz viernes.','una silla de oficina ve que nadie la mira y se va rodando al mar.','papel recortado'),
('take-a-break','take a break.','the notebook shuts itself, and a cup of tea comes in from the side.','needle and thread','tómate un descanso.','el cuaderno se cierra solo, y por un lado entra una taza de té.','hilo y aguja'),
('sorry','i’m sorry.','a cake that got a little squashed, and two forks.','soft pastel','perdón.','un pastel un poco aplastado, y dos tenedores.','gis pastel'),
('we-are-okay','we’re okay.','two hedgehogs, and a cork on every spine that’s in the way.','colored pencil','estamos bien.','dos erizos, y un corcho en cada púa que estorba.','lápices de colores'),
('get-well','get well soon.','a mouse brings the soup on a roller skate.','watercolor','que te mejores.','un ratón trae la sopa en un patín.','acuarela'),
('good-luck','good luck.','some ants went and found you a four-leaf clover.','pencil and watercolor','suerte.','unas hormigas te consiguieron un trébol de cuatro hojas.','lápiz y acuarela'),
('first-day','have a good first day.','new shoes. the laces take three tries.','gouache on brown paper','suerte en tu primer día.','zapatos nuevos. las agujetas salen a la tercera.','gouache sobre papel kraft'),
('new-baby','hello, little one.','one more pair on the line.','felt and thread','hola, bebé.','un par más en el tendedero.','fieltro e hilo'),
('congratulations','congratulations.','a sheep with a party popper. every bush had somebody in it.','watercolor','felicidades.','una oveja con un lanzaconfeti. en cada arbusto había alguien.','acuarela'),
('graduation','you did it.','all the hats go up. one comes down on a pigeon.','gouache','lo lograste.','todos los birretes al aire. uno cae en una paloma.','gouache'),
('proud-of-you','so proud of you.','a drawing on a fridge, and the museum around it.','oil pastel','qué orgullo.','un dibujo en el refri, y el museo que tiene alrededor.','pastel al óleo'),
('wedding','happy wedding day.','two birds, some tin cans, and a knot that holds.','linocut','feliz boda.','dos pájaros, unas latas y un nudo que aguanta.','grabado en linóleo'),
('anniversary','happy anniversary.','two otters row all the way around a lake, and leave a ring on it.','wood inlay','feliz aniversario.','dos nutrias le dan toda la vuelta al lago en bote, y dejan un anillo.','marquetería'),
('new-home','happy new home.','a moving box turns into a house. there’s smoke in the chimney already.','cardboard','feliz casa nueva.','una caja de mudanza se vuelve casa. ya sale humo de la chimenea.','cartón'),
('retirement','happy retirement.','an alarm clock rings, thinks better of it, and opens like a flower.','printed tin','feliz jubilación.','un despertador suena, lo piensa mejor y se abre como una flor.','hojalata pintada'),
('we-will-miss-you','we’ll miss you.','one mug goes. nobody takes its hook.','clay','te vamos a extrañar.','se va una taza. nadie ocupa su gancho.','plastilina'),
('miss-you','i miss you.','two windows, two mugs, and a cloud that goes over the wall.','gouache','te extraño.','dos ventanas, dos tazas y una nube que pasa por encima del muro.','gouache'),
('got-this','you’ve got this.','a small dog on a very high diving board.','watercolor','tú puedes.','un perro chiquito en un trampolín altísimo.','acuarela'),
('safe-travels','safe travels.','a map folds itself into a car, and drives off along its own road.','folded paper','buen viaje.','un mapa se dobla solo, se vuelve coche y se va por su propia carretera.','papel doblado'),
('on-my-way','on my way.','a duck crosses the road with some toast. so does everybody else. the last one goes back for his.','linocut','voy en camino.','una pata cruza la calle con un pan tostado. los demás también. el último regresa por el suyo.','grabado en linóleo'),
('dinner','dinner’s ready.','the smell goes out of the window, round the corner, and taps a dog on the shoulder.','gouache','ya está la cena.','el olor sale por la ventana, da la vuelta y le toca el hombro a un perro.','gouache'),
('welcome-home','welcome home.','the slippers get themselves ready, and the cat makes room on the stairs.','clay','ya estás en casa.','las pantuflas se acomodan solas, y el gato hace lugar en la escalera.','plastilina'),
('good-night','good night.','a cat turns off the moon.','linocut','buenas noches.','un gato apaga la luna.','grabado en linóleo'),
('thinking-of-you','thinking of you.','an otter winks with a lighthouse. somebody across the water winks back.','watercolor','pensando en ti.','una nutria hace un guiño con el faro. del otro lado del agua, alguien contesta.','acuarela'),
('here','i’m here.','somebody sits down next to you and doesn’t say anything.','watercolor','aquí estoy.','alguien se sienta a tu lado y no dice nada.','acuarela'),
('no-need-to-answer','no need to answer.','a heron leaves a plum on a stone, and goes.','ink','no hace falta que contestes.','una garza deja una ciruela en una piedra, y se va.','tinta china'),
('so-sorry','so very sorry.','people leave their lanterns on the wall outside.','gouache, mostly gray','lo siento mucho.','la gente deja sus faroles en el muro de afuera.','gouache, casi todo gris'),
]
ASK=[ # they ask something, so somebody writes back
('coffee','coffee?','a cup comes down the counter by itself, and stops at an empty stool.','risograph','¿un café?','una taza se desliza sola por la barra y se para frente a un banco vacío.','risografía'),
('walk','walk?','the leash. then, after some thought, one shoe.','watercolor','¿salimos a caminar?','la correa. y después de pensarlo, un zapato.','acuarela'),
('are-you-up','are you up?','one window comes on. then one across the street.','woodblock print','¿ya te dormiste?','se enciende una ventana. luego, otra del otro lado de la calle.','xilografía'),
('how-was-it','how was it?','somebody puts the kettle on, and pulls out the other chair.','charcoal and pastel','¿cómo te fue?','alguien pone el agua a calentar y saca la otra silla.','carboncillo y pastel'),
('tell-me-everything','tell me everything.','a cat sits down, folds one paw, then the other, and leans in.','oil pastel','cuéntamelo todo.','un gato se sienta, dobla una pata, luego la otra, y se acerca.','pastel al óleo'),
('guess-what','guess what.','somebody’s behind the curtain. we can see the tail.','velvet','adivina qué.','hay alguien detrás del telón. se le ve la cola.','terciopelo'),
('you-pick','you pick.','two ice creams, each trying to look like the better one.','gouache','tú escoges.','dos helados, y cada uno quiere verse mejor que el otro.','gouache'),
('remember-this','remember this?','a photo slides out of a book, and a bit of the beach comes with it.','gouache','¿te acuerdas?','de un libro sale una foto, y con ella un poco de playa.','gouache'),
]
DAYS=[ # …, the day it's for, and the last day the label is true
('happy-new-year','happy new year.','the moon blows a party horn all the way down to a chimney, and the lights come on.','january 1','feliz año nuevo.','la luna sopla un espantasuegras hasta una chimenea, y se encienden las ventanas.','1 de enero','2027-01-03'),
('kings','happy three kings day.','somebody’s camel eats the straw out of your shoe, and doesn’t leave it empty.','january 6','feliz día de reyes.','el camello se come la paja del zapato, y no lo deja vacío.','6 de enero','2027-01-06'),
('lunar-new-year','happy new year.','a lantern shaped like a sheep goes by, and the street lights up.','february 6 · the 7th in korea','feliz año nuevo lunar.','pasa un farol con forma de oveja y se enciende la calle.','6 de febrero · el 7 en corea','2027-02-07'),
('ramadan','ramadan mubarak.','the sun goes down, the moon comes out, and somebody passes the dates.','starts around february 8','ramadán mubarak.','baja el sol, sale la luna y alguien pasa los dátiles.','empieza hacia el 8 de febrero','2027-03-09'),
('valentine','happy valentine’s day.','two socks that don’t match work their way along the line.','february 14','feliz día de san valentín.','dos calcetines que no son par se van juntando en el tendedero.','14 de febrero','2027-02-14'),
('eid','eid mubarak.','a plate goes from door to door and never comes back empty.','around march 9','feliz eid.','un plato va de puerta en puerta y nunca vuelve vacío.','hacia el 9 de marzo','2027-03-12'),
('nowruz','happy nowruz.','the table’s laid, and the branch at the window comes into flower.','march 20 or 21','feliz nowruz.','la mesa está puesta, y florece la rama de la ventana.','20 o 21 de marzo','2027-04-02'),
('holi','happy holi.','white shirts on a line, for about four seconds. the dog sleeps through it.','march 22','feliz holi.','camisas blancas en un tendedero, unos cuatro segundos. el perro ni se entera.','22 de marzo','2027-03-23'),
('easter','happy easter.','a hen hides an egg, walks off, and comes back to check.','march 28','feliz pascua.','una gallina esconde un huevo, se va, y regresa a ver si sigue ahí.','28 de marzo','2027-03-28'),
('passover','happy passover.','the door opens by itself. there’s an empty chair, and a full glass.','starts the evening of april 21','feliz pésaj.','la puerta se abre sola. hay una silla vacía y una copa llena.','empieza la noche del 21 de abril','2027-04-29'),
]
SOON={'happy-new-year':'2026-12-27 2027-01-02','kings':'2027-01-02 2027-01-06','lunar-new-year':'2027-02-01 2027-02-07','ramadan':'2027-02-05 2027-02-10','valentine':'2027-02-09 2027-02-14','eid':'2027-03-05 2027-03-11','nowruz':'2027-03-16 2027-03-22','holi':'2027-03-17 2027-03-23','easter':'2027-03-24 2027-03-28','passover':'2027-04-17 2027-04-29'}
CROP={'happy-new-year':0,'valentine':.34,'easter':.72,'passover':.3} # the tall ones hang as 4:5 with the others in the row of days; this is how far down the cut starts
NAMES={'en':'english','es':'español','pt':'português','de':'deutsch','it':'italiano','tl':'tagalog','ja':'日本語','zh-hans':'简体中文','zh-hant':'繁體中文','ko':'한국어','vi':'tiếng việt','ar':'العربية','ur':'اردو','id':'bahasa indonesia','ms':'bahasa melayu','tr':'türkçe','fr':'français','fa':'فارسی','ku':'kurdî','hi':'हिन्दी','he':'עברית'}
FILE={'happy-new-year':['all','en','es','pt','fr','de','it','tl','vi','zh-hans','zh-hant','ja','ko','ar'],'kings':['es','en'],'lunar-new-year':['en','zh-hans','zh-hant','ko','vi','es'],'ramadan':['en','ar','ur','id','tr','fr','es'],'eid':['en','ar','ur','ms','tr','fr','es'],'nowruz':['en','fa','ku','es'],'holi':['en','hi','es'],'passover':['en','he','es']}
SEVEN='birthday thank-you get-well congratulations got-this thinking-of-you here'.split()
TALL='wedding take-a-break graduation easter passover coffee walk are-you-up how-was-it tell-me-everything guess-what you-pick remember-this happy-new-year on-my-way valentine late-birthday dinner friday we-are-okay we-will-miss-you good-morning good-night good-luck proud-of-you miss-you sorry new-baby so-sorry good-day i-love-you first-day anniversary new-home retirement safe-travels welcome-home no-need-to-answer'.split()
UI={
'en':dict(title='little painted films',about='happy birthday. so proud of you. i’m sorry. eid mubarak. little painted films with sound, a few seconds each. tap one, and send the film itself.',
 lead='a few seconds each, with sound. tap one to see it. send it, and the film itself lands in the text.',any='for any day',ask='to ask something',days='for days that are coming',soon='this week',all='all thirteen',
 send='send it',save='save it',wait='one second',again='tap once more',fail='that didn’t load. try again.',on='sound on',off='sound off',shut='back to the wall',next='the next one',prev='the one before',langs='the words in another language',play='play',
 alt='Four little paintings on a wall: good morning, over a toaster at a window. so proud of you, over a fridge in a museum. i’m sorry, over a door with a cake on the step. i miss you, under two windows with a wall between them.',
 by='painted, animated and given their sounds by antigravity. each of the newest is made of something else: cut paper, linocut, felt, cardboard, clay, ink.',l1='videos with a name on them',l2='a name, painted',l3='everything else you can send'),
'es':dict(title='cortos pintados',about='feliz cumpleaños. qué orgullo. perdón. feliz día de reyes. cortos pintados, con sonido, de unos segundos cada uno. toca uno y manda el video.',
 lead='de unos segundos cada uno, con sonido. toca uno para verlo. si lo mandas, le llega el video.',any='para cualquier día',ask='para preguntar algo',days='para los días que vienen',soon='esta semana',all='los trece',
 send='mandarlo',save='guardarlo',wait='un segundo',again='toca otra vez',fail='no cargó. inténtalo otra vez.',on='con sonido',off='sin sonido',shut='volver a la pared',next='el siguiente',prev='el anterior',langs='las palabras en otro idioma',play='ver',
 alt='Cuatro cuadros pequeños en una pared: buenos días, sobre un tostador junto a la ventana. qué orgullo, sobre un refri en un museo. perdón, sobre una puerta con un pastel en el escalón. te extraño, debajo de dos ventanas con un muro en medio.',
 by='los pintó, los animó y les puso sonido antigravity. cada uno de los más nuevos está hecho de otra cosa: papel recortado, linóleo, fieltro, cartón, plastilina, tinta.',l1='videos con nombre',l2='un nombre, pintado',l3='todo lo demás que puedes mandar'),
}
def src(i,l): return W+f'out/{i}-{l}.mp4'
def page(L):
    u=UI[L]; base='https://pointcast.xyz'+('/es' if L=='es' else '')+'/films/'; pic=base+'card.jpg'; e=0 if L=='en' else 3; items=[]; ld=[]
    def li(i,says,does,label,tall,langs=None,until=None):
        k=len(ld); h=960 if tall else 675; size=('class="tall"'+(f' style="--y:{CROP[i]}"' if i in CROP else '')) if tall else ''
        items.append(f'<li{f" data-until={chr(34)}{until}{chr(34)} data-soon={chr(34)}{SOON[i]}{chr(34)}" if until else ""}><a {size} href="/films/{i}{'-es' if L=='es' else ''}" data-id="{i}"{f" data-langs={chr(34)}"+" ".join(langs)+chr(34) if langs else ""} aria-label="{esc(says)} {esc(does)}"><img src="/films/{i}-{L}.webp" width="540" height="{h}" alt=""{"" if k<2 else " loading="+chr(34)+"lazy"+chr(34)} decoding="async"></a><p>{esc(label)}</p></li>')
        ld.append({'@type':'VideoObject','name':says,'description':does,'thumbnailUrl':f'https://pointcast.xyz/films/{i}-{L}.webp','contentUrl':f'https://pointcast.xyz/films/{i}-{L}.mp4','uploadDate':'2026-12-27T10:00:00-08:00','duration':'PT9S'})
    for r in ANY: li(r[0],r[1+e],r[2+e],r[3+e],r[0] in TALL)
    a=''.join(items); items.clear()
    for r in ASK: li(r[0],r[1+e],r[2+e],r[3+e],r[0] in TALL)
    q=''.join(items); items.clear()
    for r in DAYS:
        g=FILE.get(r[0],['en','es']); g=[L]+[x for x in g if x!=L]; li(r[0],r[1+e],r[2+e],r[3+e],r[0] in TALL,g,r[7])
    d=''.join(items); other='es' if L=='en' else 'en'; oh='https://pointcast.xyz'+('/es' if other=='es' else '')+'/films/'
    ld=[dict({'@type':'ListItem','position':n+1},item=x) for n,x in enumerate(ld)]
    root='/es' if L=='es' else ''
    return f'''<!doctype html>
<html lang="{L}">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{esc(u['title'])}</title>
<meta name="description" content="{esc(u['about'])}">
<meta name="theme-color" content="#e7dfd0">
<meta name="referrer" content="no-referrer">
<link rel="canonical" href="{base}">
<link rel="alternate" hreflang="{other}" href="{oh}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PointCast">
<meta property="og:title" content="{esc(u['title'])}">
<meta property="og:description" content="{esc(u['about'])}">
<meta property="og:url" content="{base}">
<meta property="og:image" content="{pic}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{esc(u['alt'])}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{pic}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/weightless/jost.css">
<link rel="stylesheet" href="/films/films.css">
<header><a id="home" href="{root}/hi/">pointcast</a><h1>{esc(u['title'])}</h1><p>{esc(u['lead'])}</p></header>
<main>
<section id="soon" hidden><h2 id="week">{esc(u['soon'])}</h2><ul class="wall days" aria-labelledby="week"></ul></section>
<h2 id="any">{esc(u['any'])}</h2>
<ul class="wall" aria-labelledby="any">{a}</ul>
<h2 id="ask">{esc(u['ask'])}</h2>
<ul class="wall" aria-labelledby="ask">{q}</ul>
<h2 id="days">{esc(u['days'])}</h2>
<ul class="wall days" aria-labelledby="days">{d}</ul>
</main>
<footer><p>{esc(u['by'])}</p><p><a href="/clips/">{esc(u['l1'])}</a> <a href="{root}/painted/">{esc(u['l2'])}</a> <a href="{root}/hi/">{esc(u['l3'])}</a></p></footer>
<dialog id="show" data-lang="{L}" data-send="{esc(u['send'])}" data-save="{esc(u['save'])}" data-wait="{esc(u['wait'])}" data-again="{esc(u['again'])}" data-fail="{esc(u['fail'])}" data-on="{esc(u['on'])}" data-off="{esc(u['off'])}" data-names="{esc(json.dumps(dict(NAMES,all=u['all']),ensure_ascii=False,separators=(',',':')))}">
<button id="shut" type="button" aria-label="{esc(u['shut'])}"><svg viewBox="0 0 24 24" width="24" aria-hidden="true"><path d="M5 5 19 19M19 5 5 19"/></svg></button>
<button id="prev" class="side" type="button" aria-label="{esc(u['prev'])}"><svg viewBox="0 0 24 24" width="26" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button>
<div id="stage"><img alt=""><video loop playsinline preload="auto"></video></div>
<button id="next" class="side" type="button" aria-label="{esc(u['next'])}"><svg viewBox="0 0 24 24" width="26" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button>
<div id="under"><p id="does"></p><div id="langs" role="group" aria-label="{esc(u['langs'])}"></div>
<div id="keys"><button id="send" type="button">{esc(u['send'])}</button><button id="sound" type="button" aria-pressed="true" aria-label="{esc(u['on'])}"><svg viewBox="0 0 24 24" width="24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path id="wave" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path id="cut" d="m16 10 5 5M21 10l-5 5"/></svg></button></div>
<p id="told" role="status"></p></div>
</dialog>
<script type="application/ld+json">{json.dumps({'@context':'https://schema.org','@type':'ItemList','name':u['title'],'itemListElement':ld},ensure_ascii=False,separators=(',',':'))}</script>
<script src="{root}/hi/gift.js"></script>
<script src="/films/films.js"></script>
</html>
'''.replace('/es/hi/gift.js','/es/gift.js')
if __name__=='__main__':
    os.makedirs(P+'films',exist_ok=True); os.makedirs(P+'es/films',exist_ok=True)
    open(P+'films/index.html','w',encoding='utf-8').write(page('en')); open(P+'es/films/index.html','w',encoding='utf-8').write(page('es'))
    for f in ('films.css','films.js'): shutil.copy(W+'page/'+f,P+'films/'+f)
    if 'pages' in sys.argv: raise SystemExit
    n=0
    for r in ANY+ASK+DAYS:
        for l in FILE.get(r[0],['en','es']):
            s=src(r[0],l); t=P+f'films/{r[0]}-{l}.mp4'; shutil.copy(s,t); n+=1
            for q in (80,72,64,56,48) if l!='all' else ():
                w=P+f'films/{r[0]}-{l}.webp'; subprocess.run(['ffmpeg','-v','error','-y','-ss','8.4','-i',s,'-frames:v','1','-vf','scale=540:-2:flags=lanczos','-c:v','libwebp','-quality',str(q),w],check=True)
                if os.path.getsize(w)<82000: break
    # every film has a page of its own too, and functions/films/[id].ts makes it from this
    import json as _j
    rows=[[r[0],r[1],r[2],r[4],r[5],1 if r[0] in TALL else 0,[x for x in FILE.get(r[0],['en','es'])]] for r in ANY+ASK+DAYS]
    open('/home/claude/pointcast/functions/_lib/for-film/film-list.mjs','w',encoding='utf-8').write('/** What hangs on the wall at pointcast.xyz/films/: id, the words, what happens, las palabras, qué pasa, whether it is a tall one, and the languages it comes in. Written by the wall\'s own builder. */\nexport const FILMS = [\n'+''.join('  '+_j.dumps(r,ensure_ascii=False)+',\n' for r in rows)+'];\nexport const NAMES = '+_j.dumps(dict(NAMES),ensure_ascii=False)+';\n')
    # what there is, for a page that puts films together: id, the words, what happens, in both languages, and whether it's a tall one; and all their pictures on one sheet a language
    import json as _j; from PIL import Image as _I
    R=ANY+ASK+DAYS; open(P+'films/list.json','w',encoding='utf-8').write('[\n'+',\n'.join(_j.dumps([r[0],r[1],r[2],r[4],r[5],1 if r[0] in TALL else 0],ensure_ascii=False) for r in R)+'\n]\n')
    for l in ('en','es'):
        c,w,h=8,150,267; S=_I.new('RGB',(c*w,-(-len(R)//c)*h),'#2b1524')
        for k,r in enumerate(R):
            i=_I.open(P+f'films/{r[0]}-{l}.webp').convert('RGB'); i=i.resize((w,round(i.height*w/i.width)),_I.LANCZOS); S.paste(i.crop((0,0,w,min(h,i.height))),((k%c)*w,(k//c)*h+(h-min(h,i.height))))
        for q in (66,58,50,42):
            S.save(P+f'films/sheet-{l}.webp',quality=q,method=6)
            if os.path.getsize(P+f'films/sheet-{l}.webp')<260000: break
        print('sheet',l,S.size,os.path.getsize(P+f'films/sheet-{l}.webp'),q)
    print(n,'films')
