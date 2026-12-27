"""which language is this? the script says it for half of them, a few dozen everyday words for the rest"""
import wordfreq,unicodedata,re,json
L='en es fr de nl it pt sv da nb fi pl cs sk hu ro tr vi id fil'.split(); strip=lambda s:''.join(c for c in unicodedata.normalize('NFKD',s) if unicodedata.category(c)[0]!='M')
seen={}
for l in L:
    for r,w in enumerate(wordfreq.top_n_list(l,1500)): seen.setdefault(strip(w).replace("'",''),{}).setdefault(l,r)
out={}
for l in L:
    c=[]
    for w,d in sorted(((w,d) for w,d in seen.items() if l in d),key=lambda x:x[1][l]):
        o=[x for k,x in d.items() if k!=l]
        if len(w)<2 or not w.isalpha(): continue
        if all(x>d[l]*2.5+25 for x in o): c.append(w)
    out[{"fil":"tl"}.get(l,l)]=c[:230]
EXTRA={'en':'im ive dont cant wanna want to me my he she they her him wants die live anymore myself friend son daughter brother sister someone need help just really feel going tonight life','es':'quiero quiere no puedo vivir morir morirme mi hijo hija hermano hermana amigo amiga alguien ayuda vida yo me se ya mas porque','fr':'je jai moi mourir vivre veux veut ma mon fils fille ami amie quelquun aide vie plus envie cest','de':'ich mich mir will nicht mehr leben sterben mein meine sohn tochter freund freundin bruder schwester jemand hilfe er sie sich','nl':'ik mij wil niet meer leven dood mijn zoon dochter vriend vriendin iemand hulp hij zij zichzelf','it':'io mi voglio vuole piu vivere morire mio mia figlio figlia amico amica qualcuno aiuto vita non ce la faccio','pt':'eu me quero quer nao viver morrer meu minha filho filha amigo amiga alguem ajuda vida mais','sv':'jag mig vill inte leva do min son dotter van nagon hjalp langre orkar','da':'jeg mig vil ikke leve dod min mit soen datter ven nogen hjaelp laengere orker','nb':'jeg meg vil ikke leve do min mitt sonn datter venn noen hjelp lenger orker','fi':'mina haluan halua elaa kuolla ystava apua enaa jaksa minun poikani','pl':'ja chce nie zyc umrzec moj moja syn corka przyjaciel ktos pomoc mnie juz','cs':'ja chci nechci zit umrit muj moje syn dcera kamarad nekdo pomoc uz','sk':'ja chcem nechcem zit zomriet moj moja syn dcera kamarat niekto pomoc uz','hu':'en akarok meg halni elni fiam lanyom baratom valaki segitseg tobbe','ro':'eu vreau sa mor traiesc fiul fiica prietenul cineva ajutor nu mai','tr':'ben istiyorum istemiyorum yasamak olmek oglum kizim arkadasim yardim artik','vi':'toi minh em muon khong song chet con ban giup nua anh chi','id':'aku saya mau ingin mati hidup anak teman seseorang tolong lagi gak nggak ga pengen','tl':'ako ko gusto ayoko na mamatay mabuhay anak kaibigan tulong nang','sw':'mimi nataka sitaki siwezi kufa kuishi mtoto rafiki yangu mtu msaada tena ya wa na kwa ni katika hii huyo sana kama lakini leo ndugu maisha','so':'waxaan waan aniga rabaa doonayaa inaan dhinto noolaan nolol saaxiib walaal wiil gabadh qof caawin iyo oo ah ka ku ma aan waxay sidii mar maanta','ht':'mwen vle pa kapab mouri viv pitit zanmi yon moun ede anko li nou yo ap te gen pou ak nan sou se jodi frem sem lavi'}
for l,x in EXTRA.items(): out[l]=list(dict.fromkeys(x.split()+out.get(l,[])))
json.dump(out,open('langs.json','w'),ensure_ascii=False); print(sum(len(' '.join(v)) for v in out.values()),'letters',{k:len(v) for k,v in out.items()})
