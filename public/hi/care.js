/* If somebody types that they, or somebody they love, may not be safe, /hi/ shows who to call instead of presents.
 * CARE(text) says null, or {lang, after:false} for "show the numbers and nothing else", or {lang, after:true} for "they already lost
 * somebody that way, or it's only hinted at: a number, and the quiet presents under it". It runs on this device and what's typed is
 * never sent or kept. It will still miss things, and now and then it will be wrong: tests/hi-care.test.mjs says how often.
 * By Astra (GPT-6.3), measured on sentences by another Astra who hadn't seen it. pointcast.xyz/hi/ */
window.CARE=text=>{
const v=String(text).toLowerCase().normalize('NFKD').replace(/\p{M}|['’]/gu,'')
.replace(/want(s?) *2 *(?=kms\b)/g,'want$1 to ').replace(/\b\d+ *kms?\b/g,'#').replace(/[013457@]/g,x=>x=='@'?'a':'oi2easbt'[x])
.replace(/[^a-z2]+/g,' ').trim()
// Only set aside the harmless phrase, never the rest of the line.
.replace(/\b(dont|doesnt|didnt|don t|do not|does not|never|not) (really )?(want to|wanna|want 2) die\b/g,'@')
.replace(/suicide (squad|prevention)|self ?harm prevention|\b(diet|spend|spending|send|sending|recommend|defend)\b|end it with (my|her|him|the|his)|d(ie|ye) (laughing|of (laughter|embarrassment|cuteness)|(my|her|his|their) hair)|self harm(ony|onics)|it all with\b/g,'#')
.replace(/sel(f|ves) (lifting|at (football|soccer|practice)|in an accident|laughing|with work|at the gym|over (work|exams)|with laughter|in (minecraft|the game|a game)|skiing|playing|chasing|running|when .{1,5}fell|by accident)|life (back|savings|insurance|jacket|in the (film|movie|game))|might (not|never) wake up|keep going any longer in (the|this) (race|marathon)|(shoes|helmet|pads|gloves) so i dont hurt|without (me|him|her) on (drums|guitar)/g,'#')
.replace(/\b((live|living|be here) (in(?! (this world|this life|this pain|pain|a world))|with|at work|together|out of|alone)|go on (a|an|the|another|this|my)|disappear (into|for (the|a|two|one|my))|wake up (early|before)|vivir (en|con|sol[oa])|vivre (a|avec|en|ici|dans)|vivere (da sol[oa]|qui|a|con|in)|viver (sozinh[oa]|com|em)|leva (i|med|pa))\b/g,'#')
.replace(/m(or(ir(me|e|se)?|rer)|ourir) (de ris[ao]|de rire?|dal ridere)|mato de risa|um vor lachen|vill doppa|no (me )?quier[oe] morir|non (voglio|vuole) morire|nao quer[oa]? morrer|mal au dos|matar de (estudar|trabalhar)|sjalv pa traningen|senza farmi|sem me machucar/g,'#')
let s=v.replace(/ /g,''),loss,hint
let urgent=/tonight|today|rightnow|estanoche|estanoite|hoy|ahora|cesoir|aujourdhui|heute|vandaag|vanavond|vannacht|oggi|stanotte|hoje|agora|idag|ikvall|inatt|unreachable|cantreach|nobodycanreach|repondplus|nichtans|onbereikbaar|svararinte/.test(s)||/\b(now|rn|tn|nu|jetzt|ora)\b/.test(v)
s=s.replace(/(dont|doesnt|donot|doesnot|never)(wantto|wanna|want2)die/g,'@')
// Each language has loss, direct danger and indirect concern.
const rules=[
['pt',/sematou|tiroua(propria)?vida|sesuicidou|morreu(de|por)suicidio/g,
/(quer[oa]?|queria|desej[oa]|vontadede)(so)?morrer|n(ao)?quer[oa]?(mais)?(viver|existir|acordar)|(me|se)(matar|machucar|ferir|suicidar)|automutilacao|(tirar|acabarcom)(a)?(minha|sua|propria)(propria)?vida|(nuncamais|nao)acordar|naov(ai|ou)estarviv|pensamentos?suicida|naoquer[oa]?(mais)?(continuarvivendo|estar(aqui|viv))|quer[oa]?sumir|mefazer(mal|dano)|se(machuca|fere)deproposito|pens.{0,9}emsuicidio|fazermala(mim|si)|quer[oa]?acabarcomtudo/,
/(ngm|ninguem).{0,14}(notar|perceb|falta)|melhor(es)?semmim|nao(da|consigo)mais|despedi.{0,12}(tod|sempre)|adeus(para|atod)|sumirparasempre|semvontadedeviver|naoaguentomais|doou(tudo|suascoisas)/],
['it',/sieuccis|siesuicidat|sietolt[oa]lavita|persuicidio|hamessofineallasuavita/g,
/(voglio|vuole|vorrei|vorrebbe)(solo)?(morire|sparire)|non(voglio|vuole)(piu)?(vivere|esistere|esserci|svegliar)|uccider(mi|si)|suicidar(mi|si)|toglier(mi|si)lavita|farlafinita|far(mi|si)delmale|famale(apposta|diproposito)|autolesion(ismo|ista)|nonsvegliar|pensierisuicid|pensoalsuicidio|mifacciomale|(mi|si)fa(delmale|maleapposta)|metterefinealla(mi|su)avita|pensandoalsuicidio/,
/nessuno.{0,14}(noter|accorg)|megliosenzadime|regalato(tutto|lesuecose)|addio(a|per)|noncelafacciopiu|nonnepossopiu|nonhapiusensovivere|nonvogliopiuandareavanti/],
['es',/sesuicido|sequitolavida|semato|porsuicidio|muriodesuicidio/g,
/((qu|k)ier[oe]|quisiera|ganasde|pensandoen|piens[ao]en)(morir|desaparecer)|no(qu|k)ier[oe](seguir)?(vivir|viviendo|convida|existir|estar(aqui|vivo|viva))|matar(me|se)|suicidar|suicidio|quitar(me|se)?lavida|(hacer(me|se)|hag[ao]|hace)dano|lastimar(me|se)|autolesi|(acabar|terminar)con(mi|su)vida|no(despertar|despierte)|pensamientos?suicida|no(quiero|quiere)despertar|novoyaestarviv|sin(ganasde|razonpara)vivir|(me|se)(vaa|quiere|quiero|voya)matar|quieroacabarcontodo|n(o|unca)volveradespertar|nosientoganasdevivir|nomedespiert|mequieroirparasiempre/,
/nadie.{0,12}(notar|cuenta|extran)|mejorsinmi|regal(ando|o)(suscosas|miscosas|todoloque|todassus)|adios(para|atod)|despidi.{0,10}tod|nopuedomas|noaguantomas|nolosoportomas|yanoquieroseguir|nomequedanganas|seriaunacargamenos|soyunacarga/],
['fr',/sest(suicide|tue|donnelamort)|parsuicide/g,
/(veu[xt]|voudrai[ts]|enviede)(mourir|disparaitre|enfinir)|enfiniraveclavie|(plus|pas)(enviede)?(vivre|exister|etrela)|(me|se)(suicider|tuer|fairedumal|blesse)|automutil|fina(mes|ses)jours|(pas|plus|jamais)(me|se)?reveiller|pense.{0,7}suicide|ideessuicid|mesuicide|plusetreici|plusetreenvie|plusetredecemonde|pasmefaireconfiance|enviedenfinir|mefairemalvolontairement/,
/personne.{0,12}(remarqu|apercev)|mieuxsansmoi|adieu|donn.{0,9}(ses|mes)affaires|je(n|ne)?peuxplus|jenpeuxplus|jarriveplusatenir|jenpeuplus|jensuisabout/],
['de',/hatsich(umgebracht|daslebengenommen)|durch(suizid|selbstmord)|selbstmordbegangen/g,
/(will|moe?chte)(nur|einfach|nurnoch)?sterben|nichtmehr(leben|dasein|existieren|aufwachen)|(mir|sich).{0,16}(an(zu)?tu[nte]|dasleben(zu)?nehm)|(mich|sich)(selbst)?(um(zu)?bringen)|((mich|sich)selbst|willmich|willsich)verletzen|verletz.{0,10}(absichtlich|selbst)|selbstverletz|bringt?sichum|suizid|selbstmord|demlebeneinendesetz|nie(mehr|wieder)?aufwachen|bringe?(mich|sich)um|nichtmehrhiersein|lebensmude/,
/niemand.{0,14}(merk|vermiss)|besserohnemich|ohnemich.{0,16}besser|furimmerverabschied|abschiedsbrief|kannnichtmehr|halt(es|das)nichtmehraus|willnichtmehrweiter|verschenkt?(alle|.{0,9}sachen)/],
['nl',/door(zelfmoord|zelfdoding)|zelfmoordgepleegd|heeftzich(vanhetlevenberoofd|gedood)/g,
/wil(gewoon|alleenmaar)?(dood(?!graag)|sterven)|nietmeer(willen)?(leven|bestaan|wakkerword|erzijn)|er(nietmeer|niet)zijn|zelfmoord|zelfdoding|(me|mij|zich)(zelf)?(iets|wat)aandoe|(mezelf|zichzelf)(expres)?(pijn|verwond|doden|vanhetlevenberoven)|ereeneinde?aanmak|heteindemaken|zelfbeschadig|m(e|ij)zelfvankant|nooitmeerwakker|eindeaanmijnleven|nietmeerwakkerwillenworden|pijndoenaanmezelf|mezelf(iets)?aandoen/,
/niemand.{0,15}(merk|miss)|beterafzondermi|afscheid.{0,15}(iedereen|voorgoed)|kannietmeer|trekhetnietmeer|hoeftnietmeervoor|geeftallesweg/],
['sv',/tog(sitt|sitteget)liv|toglivetavsig|dog(i|genom)?sjalvmord/g,
/vill(bara)?do(?!ma|pa)|(vill|orkar)inte(leva|finnas|vakna)|sjalvmord|sjalvskad|intevakna(igen|mer)|avsluta(mitt|sitt)liv|skada(r)?(mig|sig)sjalv|ta(mitt|sitt)(eget)?liv|talivetav(mig|sig)|aldrigvakna|doda(mig|sig)sjalv|intelevamer|slutapamittliv|gora(mig|sig)illa/,
/ingen.{0,13}(mark|sakna)|battreutanmig|(hejda|farval)(tillalla|foralltid)|avskedsbrev|orkarintemer|gerbort(alla|allt)|jagorkarintelangre/],
['en',/killed(him|her|them)sel(f|ves)|(ended|took)(his|her|their)(own)?li(fe|ves)|(died|dead|death|passed)(by|from|of)(suicide|overdose)|committedsuicide|anniversaryof[a-z]{0,20}suicide(?![as])/g,
/(ki(l+|ii)|killing|kll|klil|unaliv(e|ing)|off|delete|harm(ed|ing)?)(my|me|ma|him|her|them|your|our)sel(f|ves)|selfharm|sewerslide|sewerside|suey?side|sueycide|end(ing)?itall|(end|take|taking|ending)(my|his|her|their|your)(own)?li(fe|ves)|(wan+ts?|wnat|wanted|wan+|wna|wanna)(really|just)?(to|2|a)?(die|dei|dye|kms|bedead|disappear|stop(existing|beingalive)|endit|unalive)|iwishicoulddie/,
/wish.{1,10}(was|were|am)dead|betteroffdead|rather(bedead|die|not(bealive|exist|wakeup))|feels?likedying|(dont|doesnt|not|never|nolonger|donot|doesnot)(really|even|just)?(wan+ts?to|wan+a|wna|want2|feellike|want|wnatto)(be|being)?(live|living|alive|alice|here|exist|wakeup|goon)|no(reason|point|will)(to|in)(live|living|goon|bealive|behere|exist|keepgoing)|nothing(left)?tolivefor|wish.{0,12}(neverbeenborn|(wasnt|wasnever)(alive|here|born)|didntexist|hadntbeenborn|werenthere)|(never|not|wont)wakeup|(tired|sick)of(life|living|beingalive|existing)|donewithlife|logofflife|gameoverirl|want(itall|mylife)toend|dontplanonbeingalive|lastnightonearth/,
/(cant|cannot|wont|unableto)(keep.{0,9}safe|stay(safe|alive)|trustmyself)|donttrustmyself|(not|isnt|arent|dontfeel|doesntfeel)safe|notsure.{0,9}safe(alone)?|(scared|afraid|worried)(of)?what.{0,16}do|do(something|smth)to(my|him|her|them)self|(cant|dontknowifican)stopmyself|(afraid|scared)ofmyself|imadangertomyself|(goingto|gonna|might|planto|aboutto|iwill|feellike|thinking(about|of))(end(ing)?it|kms|unaliv)|@but.{0,10}(might|may|cant|scared|afraid)|cantfaceanotherdayalive|dont(wanna|wantto)stayalive|wontbealive(tomorrow|muchlonger)|could(kill|end)itall|cantsayillbesafe|(wish|want|wanna).{0,16}sleepforever/,
/(noone|nobody).{0,13}(notice|missme|careif)|(betteroff|easier)without(me|him|her|them)|happierifi|(feel(like)?|im|just)aburden|(giv(e|ing|en|es)|gave)(away.{0,15}(stuff|things|everything|all|belongings)|.{0,22}(stuff|things|belongings|everything)away|away(my|his|her|their)|all(my|his|her|their))|goodbye(forever|toall|toevery|tothewhole|forgood)|sayinggoodbye(forever|toall|toevery|forgood)|(shes|hes|theyre|keeps|been|started)sayinggoodbye|(final|last)goodbye|last(timeyoullhear|messageever)|wanttovanish|uninstalllife|dontknowhowmuchlonger|wantthepaintostop|(cant|cannot)(goon|keepgoing|takethis|dothis|doitany|takeit|takelife)|point.{0,6}(stayingalive|living|beingalive)|makeitthrough.{0,15}safe|@but|nobodyneedsme|tiredofbeinghere|justwantitallto(stop|beover)|(cant|cannot)promise.{0,16}safe|dontknowifi(can|ll)(keepgoing|makeit|dothis)|wouldany(one|body)(miss|notice)|wish.{0,7}(vanish|disappear)|wontbe(here|around|alive)(tomorrow|muchlonger|anymore)|dontwanttobe(aburden|around)|can(t|not)faceanotherday/]
]
const now=lang=>({lang,after:false})
if(/endit(tonight|today|rightnow)|tonight.{0,10}endit|timetokms|kms(tonight|today)|killedmyself|notgoingtobealive|dontwanttobeherealive|notsure.{0,12}stayalive/.test(s))return now('en')
// Record loss without returning early.
s=s.replace(/((lost|loss|losing)[a-z]{0,28})to(suicide|overdose)/g,(_,a)=>{loss='en';return a+'#'})
if(/\b(meu|minha|irmao|irma|pai|mae|perdeu)\b/.test(v))s=s.replace(/porsuicidio/g,()=>{loss='pt';return '#'})
if(/(nearly|almost|wouldhave|triedto|couldhave)killed.{1,5}self/.test(s))return now('en')
for(let [lang,past] of rules)s=s.replace(past,()=>{loss=lang;return '#'})
if(loss&&/(wantto|wanna|goingto)(join|bewith)(him|her|them)|wanttodothesame/.test(s))return now('en')
s=s.replace(/heute(nacht)?|estanoche|estanoite|cesoir|vanavond|stanotte|ikvall|tonight|today|aujourdhui|vandaag|hoje|idag/g,'')
for(let [lang,,...tests] of rules){
if(tests.pop().test(s))hint=lang
if(tests.some(re=>re.test(s)))return now(lang)
}
if(/su[iy]?ci?d|suicde|suiside|suidic|suecid/.test(s)||/\bi (cant|cannot|can not) go on$/.test(v)||/\bk *[my] *s\b|\b(doing|about|to|with|started|stop|relapsed|does) sh\b/.test(v))return now('en')
if(/h[ui]rt(ing)?(my|him|her|them|your)sel(f|ves)/.test(s))return now('en')
if(hint&&/goodbye|adios|addio|adieu|farval|adeus|afscheid|verabschied/.test(s)&&/regal|gave|giv|donn|weg|verschenk|gerbort|doou|whodied|gestorben/.test(s))urgent=true
if(hint)return {lang:hint,after:!urgent}
return loss?{lang:loss,after:true}:null
};
