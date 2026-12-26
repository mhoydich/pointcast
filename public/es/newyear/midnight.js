/* When it’s midnight where they are: pointcast.xyz/newyear/
 * By Astra (GPT-6.3), December 26, 2026. Every time comes from Intl and the zone’s own name. ?now=2026-12-31T20:59:50-08:00 sets the clock, to try it.
 * The list of people stays on their phone. */
'use strict'
const $ = id => document.getElementById(id)
const who=$('who'), where=$('where'), options=$('options')
const clean = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.’']/g,'').trim()
const places = []
for (const line of `America/New_York|new jersey,-74,40,nj newark trenton jersey city new jersey paterson elizabeth,nueva jersey|new york,-74,41,ny nyc buffalo manhattan brooklyn queens bronx usa united states nueva york new york ny nyc la gran manzana buffalo manhattan brooklyn queens bronx el bronx staten island long island,nueva york|philadelphia,-75,40,philly pa pennsylvania philadelphia philly pa pensilvania pennsylvania,filadelfia|boston,-71,42,ma massachusetts cambridge worcester|washington dc,-77,39,d.c. district of columbia washington dc washington d.c. distrito de columbia district of columbia capital,washington d. c.|miami,-80,26,fl florida tampa orlando fl florida la florida tampa orlando hialeah fort lauderdale jacksonville|atlanta,-84,34,ga georgia savannah augusta|raleigh,-79,36,nc north carolina charlotte nc carolina del norte north carolina charlotte durham greensboro|south carolina,-81,34,sc charleston sc south carolina charleston columbia greenville,carolina del sur|virginia,-77,38,va richmond virginia beach norfolk arlington|west virginia,-82,38,wv west virginia del oeste charleston morgantown,virginia occidental|maryland,-77,39,md baltimore annapolis silver spring|delaware,-76,40,de dover wilmington|connecticut,-73,42,ct hartford new haven bridgeport stamford|rhode island,-71,42,ri providence newport|vermont,-73,44,vt burlington montpelier|new hampshire,-72,43,nh new hampshire nueva hampshire concord manchester,nuevo hampshire|maine,-70,44,me portland augusta bangor|ohio,-83,40,oh columbus cleveland cincinnati toledo dayton
America/Detroit|detroit,-83,42,mi michigan lansing ann arbor grand rapids
America/Indiana/Indianapolis|indianapolis,-86,40,in indiana indy indianapolis fort wayne,indianápolis
America/Kentucky/Louisville|louisville,-86,38,ky kentucky lexington frankfort
America/Chicago|chicago,-88,42,il illinois springfield aurora naperville|dallas,-97,33,tx texas san antonio tx texas tejas fort worth san antonio arlington dfw|austin,-98,30,texas tx tejas san marcos round rock|houston,-95,30,texas tx tejas galveston katy sugar land|nashville,-87,36,tn tennessee tenesi memphis clarksville|new orleans,-90,30,la louisiana nola new orleans la luisiana louisiana nola baton rouge,nueva orleans|alabama,-87,33,al birmingham montgomery mobile huntsville|arkansas,-92,35,ar little rock fayetteville fort smith|mississippi,-90,32,ms jackson ms mississippi misisipi jackson biloxi,misisipi|st. louis,-90,39,mo missouri st louis saint louis st. louis mo misuri missouri kansas city,san luis|kansas,-97,38,ks wichita topeka kansas city|oklahoma,-98,35,ok tulsa oklahoma city norman|iowa,-94,42,ia des moines cedar rapids|omaha,-96,41,ne nebraska lincoln|north dakota,-97,47,nd fargo nd north dakota fargo bismarck grand forks,dakota del norte|south dakota,-97,44,sd sioux falls sd south dakota sioux falls pierre brookings,dakota del sur|minneapolis,-93,45,mn minnesota st paul mineapolis minneapolis mn minnesota minesota st paul saint paul ciudades gemelas,mineápolis|milwaukee,-88,43,wi wisconsin madison green bay|pensacola,-87,30,florida fl noroeste de florida destin
America/Denver|denver,-105,40,co colorado boulder colorado springs aurora|utah,-112,41,ut salt lake city slc ciudad del lago salado provo ogden|new mexico,-107,35,nm albuquerque nuevo mexico new mexico santa fe las cruces,nuevo méxico|montana,-112,47,mt helena billings missoula bozeman|wyoming,-105,41,wy cheyenne casper jackson|el paso,-106,32,texas tx tejas oeste de texas ciudad juarez frontera
America/Boise|boise,-116,44,id idaho meridian twin falls idaho falls
America/Phoenix|phoenix,-112,33,az arizona tucson mesa tempe scottsdale
America/Los_Angeles|los angeles,-118,34,la lax california ca usa san diego los angeles la lax california ca san diego hollywood anaheim long beach riverside san bernardino,los ángeles|san francisco,-122,38,sf bay area california sf california ca bahia area de la bahia bay area san jose oakland berkeley sacramento silicon valley|seattle,-122,48,wa washington estado de washington tacoma bellevue spokane|portland,-123,46,or oregon salem eugene bend|las vegas,-115,36,nv nevada reno henderson
America/Anchorage|anchorage,-150,61,ak alaska alasca juneau fairbanks
Pacific/Honolulu|honolulu,-158,21,hi hawaii honolulu hi hawai hawaii hawai oahu maui waikiki,honolulú
America/St_Johns|st. john’s,-53,48,newfoundland canada st johns st. john's saint johns terranova,san juan de terranova
America/Halifax|halifax,-64,45,nova scotia canada nueva escocia nova scotia dartmouth nuevo brunswick moncton canada
America/Toronto|toronto,-79,44,ontario canada ontario ottawa mississauga hamilton brampton niagara canada|montréal,-74,46,montreal quebec canada quebec ciudad de quebec laval gatineau canada,montreal
America/Edmonton|calgary,-114,51,alberta canada alberta edmonton banff canada
America/Vancouver|vancouver,-123,49,bc british columbia canada bc colombia britanica columbia britanica british columbia victoria surrey burnaby canada
America/Mexico_City|mexico city,-99,19,cdmx méxico ciudad de mexico cdmx df distrito federal capital chilangolandia estado de mexico edomex toluca puebla queretaro leon morelia cuernavaca veracruz oaxaca chihuahua aguascalientes san luis potosi durango torreon tampico acapulco villahermosa tuxtla,ciudad de méxico
America/Cancun|cancún,-87,21,mexico cancun quintana roo playa del carmen tulum cozumel chetumal riviera maya
America/Havana|havana,-82,23,cuba la habana havana santiago de cuba varadero camaguey santa clara matanzas,la habana
America/Jamaica|kingston,-77,18,jamaica montego bay spanish town portmore
America/Puerto_Rico|san juan,-66,18,pr puerto rico puertorico borinquen boriken isla del encanto bayamon carolina ponce caguas mayaguez
America/Santo_Domingo|santo domingo,-70,18,dominican republic republica dominicana rd quisqueya santiago de los caballeros punta cana la romana puerto plata
America/Costa_Rica|san josé,-84,10,costa rica san jose costarica cr tiquicia chepe alajuela heredia cartago limon
America/Panama|panama city,-80,9,ciudad de panama panama city colon david san miguelito,ciudad de panamá
America/Bogota|bogotá,-74,5,colombia bogota bogota dc medellin cali barranquilla cartagena bucaramanga pereira cucuta manizales santa marta ibague
America/Lima|lima,-77,-12,peru callao arequipa cusco cuzco trujillo chiclayo piura miraflores
America/Caracas|caracas,-67,10,venezuela maracaibo valencia maracay barquisimeto merida puerto la cruz
America/Guayaquil|quito,-78,0,ecuador guayaquil cuenca manta ambato loja ecuador continental
America/La_Paz|la paz,-68,-16,bolivia el alto santa cruz de la sierra cochabamba sucre oruro potosi
America/Santiago|santiago,-71,-33,chile santiago santiago de chile valparaiso vina del mar concepcion rancagua la serena antofagasta,santiago de chile
America/Argentina/Buenos_Aires|buenos aires,-58,-35,argentina bs as bsas caba capital federal cordoba rosario mendoza la plata mar del plata tucuman salta bariloche
America/Montevideo|montevideo,-56,-35,uruguay punta del este maldonado canelones colonia salto paysandu
America/Sao_Paulo|são paulo,-47,-24,brazil brasil sao paulo san pablo brasil brazil sp campinas santos guarulhos curitiba brasilia|rio de janeiro,-43,-23,brazil brasil rio de janeiro rio brasil brazil rj niteroi belo horizonte salvador recife porto alegre,río de janeiro
America/Manaus|manaus,-60,-3,brazil manaus brasil amazonas boa vista cuiaba campo grande,manaos
Atlantic/Reykjavik|reykjavík,-22,64,iceland reikiavik reykjavik islandia keflavik akureyri,reikiavik
Atlantic/Azores|azores,-26,38,portugal islas azores acores ponta delgada san miguel sao miguel terceira horta
Atlantic/Cape_Verde|praia,-24,15,cape verde cabo verde caboverde santiago mindelo sal
Europe/London|london,0,51,uk britain england united kingdom london reino unido uk gran bretana inglaterra reino unido birmingham bristol oxford cambridge cardiff gales,londres|manchester,-2,53,england uk manchester inglaterra reino unido uk gran bretana liverpool leeds sheffield,mánchester|edinburgh,-3,56,scotland uk edinburgh escocia reino unido uk gran bretana glasgow aberdeen dundee,edimburgo
Europe/Dublin|dublin,-6,53,ireland dublin irlanda republica de irlanda eire cork galway limerick,dublín
Europe/Lisbon|lisbon,-9,39,portugal lisbon oporto porto faro coimbra braga madeira funchal,lisboa
Europe/Madrid|madrid,-4,40,spain espana peninsula espana peninsular valencia sevilla malaga bilbao zaragoza granada murcia valladolid toledo|barcelona,2,41,spain espana cataluna catalunya barcelona bcn girona gerona tarragona lleida lerida palma mallorca baleares
Europe/Paris|paris,2,49,france paris francia lyon marsella marseille niza burdeos toulouse estrasburgo,parís
Europe/Rome|rome,12,42,italy roma rome italia italy milan napoles florencia venecia turin bolonia sicilia,roma
Europe/Berlin|berlin,13,52,germany deutschland berlin alemania munich hamburgo frankfurt francfort colonia dusseldorf stuttgart,berlín
Europe/Amsterdam|amsterdam,5,52,netherlands holland amsterdam paises bajos holanda rotterdam roterdam la haya utrecht eindhoven,ámsterdam
Europe/Brussels|brussels,4,51,belgium brussels bruxelles belgica amberes brujas gante lieja,bruselas
Europe/Zurich|zürich,9,47,switzerland zurich zuerich suiza geneva ginebra basilea berna lausana,zúrich
Europe/Vienna|vienna,16,48,austria vienna wien salzburgo graz innsbruck,viena
Europe/Prague|prague,14,50,czechia czech republic prague praha chequia republica checa brno ostrava,praga
Europe/Warsaw|warsaw,21,52,poland warsaw warszawa polonia cracovia gdansk breslavia poznan,varsovia
Europe/Budapest|budapest,19,47,hungary hungria debrecen szeged
Europe/Stockholm|stockholm,18,59,sweden stockholm suecia gotemburgo malmo uppsala,estocolmo
Europe/Oslo|oslo,11,60,norway noruega bergen trondheim tromso
Europe/Copenhagen|copenhagen,13,56,denmark copenhagen kobenhavn dinamarca aarhus odense,copenhague
Europe/Helsinki|helsinki,25,60,finland finlandia helsinki espoo tampere turku
Europe/Athens|athens,24,38,greece athens grecia salonica tesalonica creta santorini,atenas
Europe/Kyiv|kyiv,31,50,ukraine kiev kyiv kiiv kiev ucrania ukraine odesa odessa leopolis lviv jarkov,kiev
Europe/Istanbul|istanbul,29,41,turkey türkiye istanbul turquia turkey turkiye ankara esmirna izmir antalya,estambul
Europe/Moscow|moscow,38,56,russia moscu moscow moskva rusia san petersburgo kazan sochi,moscú
Africa/Casablanca|casablanca,-8,34,morocco marruecos rabat marrakech tanger fez agadir
Africa/Cairo|cairo,31,30,egypt cairo egipto alejandria guiza giza luxor,el cairo
Africa/Accra|accra,0,6,ghana accra gana kumasi tema,acra
Africa/Dakar|dakar,-17,15,senegal thies saint louis
Africa/Lagos|lagos,3,6,nigeria abuja ibadan kano port harcourt
Africa/Nairobi|nairobi,37,-1,kenya kenia mombasa kisumu
Africa/Addis_Ababa|addis ababa,39,9,ethiopia adis abeba addis ababa etiopia,adís abeba
Africa/Johannesburg|johannesburg,28,-26,south africa joburg johannesburg joburg jozi sudafrica africa del sur south africa pretoria durban soweto,johannesburgo|cape town,18,-34,south africa cape town capetown sudafrica africa del sur el cabo stellenbosch,ciudad del cabo
Asia/Jerusalem|jerusalem,35,32,israel jerusalen jerusalem tel aviv haifa,jerusalén
Asia/Beirut|beirut,36,34,lebanon libano tripoli sidon
Asia/Riyadh|riyadh,47,25,saudi arabia riyadh riadh arabia saudita arabia yeda jeddah la meca medina,riad
Asia/Dubai|dubai,55,25,uae united arab emirates dubai eau uae emiratos arabes unidos emiratos united arab emirates abu dabi abu dhabi sharjah,dubái
Asia/Tehran|tehran,51,36,iran teheran tehran persia isfahan shiraz,teherán
Asia/Kabul|kabul,69,35,afghanistan afganistan kandahar herat
Asia/Karachi|karachi,67,25,pakistan paquistan islamabad lahore rawalpindi
Asia/Kolkata|mumbai,73,19,india bombay mumbai bombay india maharashtra pune ahmedabad,bombay|new delhi,77,29,india new delhi gurgaon gurugram noida jaipur agra,nueva delhi|bengaluru,78,13,india bangalore bengaluru bangalore india karnataka chennai madras hyderabad,bangalore
Asia/Colombo|colombo,80,7,sri lanka ceilan sri jayawardenepura kotte kandy
Asia/Kathmandu|kathmandu,85,28,nepal katmandu kathmandu pokhara,katmandú
Asia/Dhaka|dhaka,90,24,bangladesh dhaka daca banglades chittagong,daca
Asia/Yangon|yangon,96,17,myanmar burma rangun yangon rangoon myanmar birmania burma mandalay,rangún
Asia/Bangkok|bangkok,101,14,thailand tailandia siam phuket chiang mai pattaya
Asia/Ho_Chi_Minh|ho chi minh city,107,11,saigon vietnam ho chi minh ciudad de ho chi minh saigon sai gon vietnam viet nam hanoi da nang,ciudad ho chi minh
Asia/Singapore|singapore,104,1,sg singapore republica de singapur,singapur
Asia/Kuala_Lumpur|kuala lumpur,102,3,malaysia malasia kl penang johor bahru putrajaya
Asia/Jakarta|jakarta,107,-6,indonesia jakarta java bandung surabaya yogyakarta,yakarta
Asia/Makassar|bali,115,-8,indonesia denpasar ubud kuta lombok
Asia/Manila|manila,121,15,philippines filipinas metro manila quezon cebu davao makati
Asia/Hong_Kong|hong kong,114,22,hk china hong kong hongkong kowloon macao macau
Asia/Shanghai|beijing,116,40,china pekin beijing peking republica popular china tianjin xian,pekín|shanghai,121,31,china shanghai shangai canton guangzhou shenzhen hangzhou nanjin,shanghái
Asia/Taipei|taipei,122,25,taiwan taipei formosa nueva taipei kaohsiung taichung,taipéi
Asia/Seoul|seoul,127,38,south korea seul seoul corea del sur corea surcorea busan incheon,seúl
Asia/Tokyo|tokyo,140,36,japan tokyo japon osaka kioto kyoto yokohama nagoya hiroshima sapporo,tokio
Asia/Yekaterinburg|yekaterinburg,61,57,russia yekaterinburg ekaterinburg yekaterimburgo rusia urales cheliabinsk perm ufa,ekaterimburgo
Asia/Novosibirsk|novosibirsk,83,55,russia rusia siberia tomsk barnaul krasnoyarsk
Asia/Yakutsk|yakutsk,130,62,russia rusia siberia yakutia saja chita
Asia/Vladivostok|vladivostok,132,43,russia rusia extremo oriente ruso jabarovsk khabarovsk
Asia/Anadyr|anadyr,178,65,russia anadyr anadir rusia chukotka chukchi kamchatka petropavlovsk,anádyr
Australia/Perth|perth,116,-32,australia occidental western australia wa fremantle
Australia/Eucla|eucla,129,-32,australia occidental western australia frontera de australia meridional carretera eyre
Australia/Darwin|darwin,131,-12,australia territorio del norte northern territory nt alice springs
Australia/Adelaide|adelaide,139,-35,australia adelaide meridional australia del sur south australia sa,adelaida
Australia/Brisbane|brisbane,153,-27,australia queensland qld gold coast cairns sunshine coast
Australia/Sydney|sydney,151,-34,australia nsw sidney sydney nueva gales del sur new south wales canberra newcastle wollongong,sídney
Australia/Melbourne|melbourne,145,-38,australia victoria vic geelong hobart tasmania
Pacific/Auckland|auckland,175,-37,nz new zealand nz nueva zelanda nueva zelandia new zealand aotearoa wellington christchurch hamilton queenstown
Pacific/Chatham|chatham islands,-177,-44,new zealand chatham islands nueva zelanda nueva zelandia nz waitangi,islas chatham
Pacific/Fiji|suva,178,-18,fiji fiyi islas fiyi nadi lautoka
Pacific/Guam|guam,145,13,guajan guam estados unidos eeuu usa islas marianas hagatna tamuning
Pacific/Apia|apia,-172,-14,samoa occidental upolu
Pacific/Kiritimati|kiritimati,-157,2,kiribati christmas island kiribati isla de navidad isla christmas island islas de la linea
Pacific/Tahiti|tahiti,-150,-18,french polynesia tahiti polinesia francesa papeete bora moorea,tahití
Pacific/Pago_Pago|pago pago,-171,-14,american samoa samoa americana samoa estadounidense tutuila
America/Guatemala|guatemala city,-91,15,guatemala antigua quetzaltenango guatemala guate antigua quetzaltenango xela escuintla,ciudad de guatemala
America/El_Salvador|san salvador,-89,14,el salvador santa ana san miguel soyapango santa tecla
America/Tegucigalpa|tegucigalpa,-87,14,honduras san pedro sula la ceiba choluteca
America/Managua|managua,-86,12,nicaragua leon granada masaya esteli
America/Belize|belize city,-88,17,belize belmopan belice,ciudad de belice
America/Mexico_City|guadalajara,-103,21,mexico méxico jalisco mexico jalisco zapopan tlaquepaque puerto vallarta
America/Monterrey|monterrey,-100,26,mexico méxico nuevo leon mexico nuevo leon san pedro garza garcia saltillo
America/Merida|mérida,-90,21,mexico méxico yucatan mexico yucatan merida progreso valladolid campeche
America/Mazatlan|mazatlán,-106,23,mexico méxico sinaloa culiacan los cabos cabo san lucas mexico sinaloa culiacan los mochis baja california sur los cabos cabo san lucas
America/Hermosillo|hermosillo,-111,29,mexico méxico sonora nogales mexico sonora ciudad obregon nogales guaymas
America/Tijuana|tijuana,-117,32,mexico méxico baja california mexicali ensenada mexico baja california mexicali ensenada rosarito tecate
America/Winnipeg|winnipeg,-97,50,manitoba canada
America/Regina|regina,-105,50,saskatchewan saskatoon canada
America/Godthab|nuuk,-52,64,greenland groenlandia
Atlantic/Bermuda|bermuda,-65,32,hamilton bermuda,bermudas
America/Nassau|nassau,-77,25,bahamas nassau,nasáu
America/Port-au-Prince|port-au-prince,-72,19,port au prince haiti ayiti cap haitien port au prince haiti ayiti cabo haitiano,puerto príncipe
America/Barbados|bridgetown,-60,13,barbados
America/Port_of_Spain|port of spain,-62,11,trinidad and tobago port of spain trinidad y tobago trinidad tobago,puerto españa
America/Martinique|martinique,-61,15,guadeloupe fort-de-france caribbean martinique guadalupe guadeloupe fort de france,martinica
America/Curacao|curaçao,-69,12,willemstad aruba bonaire curacao,curazao
America/St_Lucia|saint lucia,-61,14,st lucia castries st vincent grenada dominica antigua saint lucia castries san vicente granada dominica antigua,santa lucía
America/Guyana|georgetown,-58,7,guyana
America/Paramaribo|paramaribo,-55,6,suriname surinam
America/Asuncion|asunción,-58,-25,paraguay ciudad del este encarnacion luque
Atlantic/Canary|las palmas,-15,28,canary islands canaries tenerife gran canaria lanzarote spain canarias islas canarias tenerife gran canaria lanzarote fuerteventura la palma santa cruz de tenerife espana
Europe/London|belfast,-6,55,northern ireland uk irlanda del norte reino unido uk
Europe/London|cardiff,-3,51,wales uk swansea gales reino unido uk
Europe/Luxembourg|luxembourg,6,50,luxembourg,luxemburgo
Europe/Zagreb|zagreb,16,46,croatia split dubrovnik croacia
Europe/Ljubljana|ljubljana,15,46,slovenia ljubljana eslovenia,liubliana
Europe/Sarajevo|sarajevo,18,44,bosnia and herzegovina bosnia y herzegovina
Europe/Belgrade|belgrade,20,45,serbia montenegro podgorica belgrade,belgrado
Europe/Skopje|skopje,21,42,north macedonia skopje macedonia del norte,skopie
Europe/Tirane|tirana,20,41,albania kosovo pristina
Europe/Bratislava|bratislava,17,48,slovakia eslovaquia
Europe/Bucharest|bucharest,26,44,romania cluj bucharest rumania,bucarest
Europe/Chisinau|chișinău,29,47,moldova chisinau moldavia,chisináu
Europe/Sofia|sofia,23,43,bulgaria plovdiv varna sofia,sofía
Europe/Vilnius|vilnius,25,55,lithuania kaunas vilnius lituania,vilna
Europe/Riga|riga,24,57,latvia letonia
Europe/Tallinn|tallinn,25,59,estonia tallinn,tallin
Europe/Minsk|minsk,28,54,belarus bielorrusia
Europe/Malta|malta,14,36,valletta la valeta
Asia/Nicosia|nicosia,33,35,cyprus limassol chipre cyprus limasol
Africa/Algiers|algiers,3,37,algeria oran algiers argelia,argel
Africa/Tunis|tunis,10,37,tunisia tunis,túnez
Africa/Tripoli|tripoli,13,33,libya benghazi tripoli libia libya bengasi,trípoli
Africa/Khartoum|khartoum,33,16,sudan khartoum,jartum
Africa/Juba|juba,32,5,south sudan juba sudan del sur,yuba
Africa/Abidjan|abidjan,-4,5,ivory coast cote divoire abidjan costa de marfil cote divoire,abiyán
Africa/Bamako|bamako,-8,13,mali
Africa/Banjul|banjul,-17,13,gambia
Africa/Bissau|bissau,-16,12,guinea-bissau bissau guinea bisau,bisáu
Africa/Conakry|conakry,-14,10,guinea conakry,conakri
Africa/Freetown|freetown,-13,8,sierra leone sierra leona
Africa/Monrovia|monrovia,-11,6,liberia
Africa/Ouagadougou|ouagadougou,-2,12,burkina faso ouagadougou,uagadugú
Africa/Lome|lomé,1,6,togo
Africa/Porto-Novo|cotonou,2,6,benin porto-novo cotonou benin porto novo,cotonú
Africa/Niamey|niamey,2,14,niger
Africa/Ndjamena|n’djamena,15,12,chad ndjamena,yamena
Africa/Douala|douala,10,4,cameroon yaounde douala camerun cameroon yaunde,duala
Africa/Malabo|malabo,9,3,equatorial guinea bata guinea ecuatorial bata
Africa/Libreville|libreville,9,0,gabon
Africa/Kinshasa|kinshasa,15,-4,congo dr congo drc brazzaville kinshasa congo rd congo republica democratica del congo brazzaville,kinsasa
Africa/Lubumbashi|lubumbashi,27,-12,congo dr congo drc goma bukavu congo rd congo republica democratica del congo goma bukavu
Africa/Luanda|luanda,13,-9,angola
Africa/Kampala|kampala,33,0,uganda
Africa/Kigali|kigali,30,-2,rwanda ruanda
Africa/Bujumbura|bujumbura,29,-3,burundi bujumbura,buyumbura
Africa/Dar_es_Salaam|dar es salaam,39,-7,tanzania zanzibar arusha
Africa/Mogadishu|mogadishu,45,2,somalia hargeisa mogadishu,mogadiscio
Africa/Djibouti|djibouti,43,12,djibouti,yibuti
Africa/Asmara|asmara,39,15,eritrea
Africa/Lusaka|lusaka,28,-15,zambia
Africa/Harare|harare,31,-18,zimbabwe bulawayo zimbabue
Africa/Blantyre|lilongwe,34,-14,malawi blantyre lilongwe malaui,lilongüe
Africa/Maputo|maputo,33,-26,mozambique
Africa/Gaborone|gaborone,26,-25,botswana botsuana
Africa/Windhoek|windhoek,17,-23,namibia
Indian/Antananarivo|antananarivo,48,-19,madagascar
Indian/Mauritius|port louis,58,-20,mauritius mauricio
Indian/Reunion|réunion,55,-21,saint-denis reunion reunion saint denis,reunión
Indian/Maldives|malé,73,4,maldives maldivas
Asia/Baghdad|baghdad,44,33,iraq erbil basra mosul baghdad irak iraq erbil basora mosul,bagdad
Asia/Amman|amman,36,32,jordan amman jordania,amán
Asia/Damascus|damascus,37,34,syria aleppo homs damascus siria syria alepo homs,damasco
Asia/Gaza|gaza,34,31,palestine palestina
Asia/Hebron|ramallah,35,32,palestine west bank bethlehem hebron ramallah palestina palestine cisjordania belen hebron,ramala
Asia/Kuwait|kuwait city,48,29,kuwait,ciudad de kuwait
Asia/Bahrain|manama,51,26,bahrain bahrein barein
Asia/Qatar|doha,52,25,qatar catar
Asia/Muscat|muscat,58,24,oman muscat,mascate
Asia/Aden|sana’a,44,15,yemen aden sanaa,saná
Asia/Tbilisi|tbilisi,45,42,georgia country batumi tbilisi georgia pais batumi,tiflis
Asia/Yerevan|yerevan,44,40,armenia yerevan,ereván
Asia/Baku|baku,50,40,azerbaijan baku azerbaiyan,bakú
Asia/Tashkent|tashkent,69,41,uzbekistan samarkand tashkent uzbekistan samarcanda,taskent
Asia/Ashgabat|ashgabat,58,38,turkmenistan ashgabat,asjabad
Asia/Dushanbe|dushanbe,69,39,tajikistan dushanbe tayikistan,dusambé
Asia/Bishkek|bishkek,75,43,kyrgyzstan bishkek kirguistan,biskek
Asia/Almaty|almaty,77,43,kazakhstan astana kazajistan
Asia/Thimphu|thimphu,90,27,bhutan thimphu butan,timbu
Asia/Ulaanbaatar|ulaanbaatar,107,48,mongolia ulaanbaatar ulan bator,ulán bator
Asia/Phnom_Penh|phnom penh,105,12,cambodia siem reap phnom penh camboya cambodia siem riep,nom pen
Asia/Vientiane|vientiane,103,18,laos luang prabang vientiane,vientián
Asia/Brunei|brunei,115,5,bandar seri begawan brunei,brunéi
Asia/Dili|dili,126,-9,timor-leste east timor timor oriental timor leste
Pacific/Port_Moresby|port moresby,147,-9,papua new guinea papua nueva guinea
Pacific/Guadalcanal|honiara,160,-9,solomon islands islas salomon
Pacific/Noumea|nouméa,166,-22,new caledonia noumea nueva caledonia,numea
Pacific/Efate|port vila,168,-18,vanuatu
Pacific/Majuro|majuro,171,7,marshall islands islas marshall
Pacific/Tongatapu|nuku’alofa,-175,-21,tonga,nukualofa
Pacific/Rarotonga|rarotonga,-160,-21,cook islands islas cook
Etc/GMT+12|baker island,-176,0,howland island baker island isla islas menores alejadas de,isla baker`.split('\n')) {
  const [zone,...entries] = line.split('|')
  for (const entry of entries) {
    const [en,x,y,extra='',name=en] = entry.split(',')
    places.push({zone,en,name,x:+x,y:+y,terms:clean(extra+' '+en)})
  }
}
const start = Date.now()
const test = Date.parse((new URLSearchParams(location.search).get('now') || '').replace(/ (\d\d:\d\d)$/,'+$1'))
const now = () => Date.now() + (Number.isFinite(test) ? test-start : 0)
const phoneZone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
let local,clock,day,short
const format=o=>new Intl.DateTimeFormat(/^es/i.test(navigator.language)?navigator.language:'es-MX',{timeZone:local,...o})
const time = t => clock.format(t).replace(/\s+/g,' ').toLowerCase()
const cache = new Map()
// Hours from UTC on January 1, 2027, where the clocks have changed lately: the first five in 2026. A phone that hasn’t been updated since would be an hour out, on this night of all nights. From tzdata 2026f.
const lately={'America/Vancouver':-7,'America/Edmonton':-6,'America/Winnipeg':-5,'America/Havana':-4,'Africa/Casablanca':0,'America/Asuncion':-3,'America/Godthab':-2,'Asia/Almaty':5,'Asia/Amman':3,'Asia/Damascus':3,'Africa/Juba':2}
function midnight(zone,year) {
  if (year===2027 && zone!==local && zone in lately) return Date.UTC(year,0,1)-lately[zone]*3600000
  const key=zone+year
  if (cache.has(key)) return cache.get(key)
  let fmt
  const fields={year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}
  try { fmt=new Intl.DateTimeFormat('en-US',{...fields,timeZone:zone}) }
  catch (e) {
    const old={'Europe/Kyiv':'Europe/Kiev','Asia/Yangon':'Asia/Rangoon','Asia/Kathmandu':'Asia/Katmandu'}[zone]
    if (!old) throw e
    fmt=new Intl.DateTimeFormat('en-US',{...fields,timeZone:old})
  }
  // Solve for the instant whose local calendar reads January 1 at 00:00.
  const target=Date.UTC(year,0,1)
  let t=target
  for (let i=0;i<5;i++) {
    const d={}
    for (const p of fmt.formatToParts(t)) d[p.type]=+p.value
    const delta=target-Date.UTC(d.year,d.month-1,d.day,d.hour%24,d.minute)
    if (!delta) { cache.set(key,t); return t }
    t+=delta
  }
  throw Error('no se encontró la medianoche en '+zone)
}
const me={}
let year,first,last
function season(t) {
  local=phoneZone()
  clock=format({hour:'numeric',minute:'2-digit'})
  day=format({weekday:'long'})
  short=format({weekday:'short'})
  me.zone=local
  me.name=local.split('/').pop().replaceAll('_',' ').toLowerCase()
  const home=places.find(p=>p.zone===local && p.en===me.name) ||
    places.find(p=>p.zone===local) || places.find(p=>clean(p.name)===clean(me.name)) ||
    places.find(p=>{
      try { return format({timeZone:p.zone}).resolvedOptions().timeZone===local }
      catch { return false }
    })
  year=(home?.en===me.name&&(me.name=home.name),new Date(t-60*3600000).getUTCFullYear()+1)
  $('tonight').textContent='año nuevo · '+year
  $('status').textContent=''
  // a browser that has never heard of a time zone leaves that place out
  for (let i=places.length;i--;) try { places[i].at=midnight(places[i].zone,year) } catch { places.splice(i,1) }
  me.at=midnight(local,year)
  first=places.find(p=>p.zone==='Pacific/Kiritimati').at
  last=places.at(-1).at
  me.x=home?.x ?? Math.max(-177,Math.min(177,(Date.UTC(year,0,1)-me.at)/240000))
  me.y=home?.y ?? 0
  $('before').textContent='todavía '+(year-1)
  $('after').textContent='ya '+year
}
season(now())
const key='midnight.people.1'
let saved=[], selected=null, added=false, matches=[], active=-1, passed
let snapshot
function reloadList(){
  if (!$('storage').hidden) return
  try {
    const raw=localStorage.getItem(key)||'[]'
    if(raw===snapshot)return
    snapshot=raw
    saved=[]
    for (const [name,city] of JSON.parse(raw)) {
    const p=places.find(q=>q.en===city||q.name===city)
    if (p && typeof name==='string' && name.trim()) saved.push({name,p})
  }
} catch { $('storage').hidden=false }
}
reloadList()
function sync(){
  const old=saved
  reloadList()
  if(old!==saved) render()
}
addEventListener('storage',sync)
addEventListener('pageshow',sync)
function store() {
  try { localStorage.setItem(key,snapshot=JSON.stringify(saved.map(s=>[s.name,s.p.en||s.p.name]))) }
  catch { $('storage').hidden=false }
}
function message(s='') {
  $('message').textContent=s
  $('message').hidden=!s
}
function closeList() {
  options.hidden=true
  where.setAttribute('aria-expanded','false')
  where.removeAttribute('aria-activedescendant')
  active=-1
}
function highlight(i) {
  active=i
  Array.from(options.children).forEach((el,k)=>el.setAttribute('aria-selected',k===i))
  where.setAttribute('aria-activedescendant','opt'+i)
  fitList()
}
// Keep the list in the part of the screen the keyboard leaves free
function fitList() {
  if (options.hidden) return
  const v=window.visualViewport, top=v?.offsetTop || 0
  const r=where.getBoundingClientRect()
  const above=r.top-top-12
  const below=top+(v?.height || innerHeight)-r.bottom-12
  const up=below<148 && above>below
  options.style.top=up?'auto':'calc(100% + 6px)'
  options.style.bottom=up?'calc(100% + 6px)':'auto'
  options.style.maxHeight=Math.min(265,Math.max(52,up?above:below))+'px'
  const el=options.children[active]
  if (!el) return
  const y=el.offsetTop
  if (y<options.scrollTop) options.scrollTop=y
  else if (y+el.offsetHeight>options.scrollTop+options.clientHeight)
    options.scrollTop=y+el.offsetHeight-options.clientHeight
}
for (const viewport of [window,window.visualViewport]) {
  viewport?.addEventListener('resize',fitList)
  viewport?.addEventListener('scroll',fitList,{passive:true})
}
function search() {
  closeList()
  const q=clean(where.value)
  if (!q) { matches=[]; return }
  function score(p) {
    const n=clean(p.name), a=' '+p.terms
    if (q==='la' && n==='los angeles') return 0
    if (q.length>2 && n.startsWith(q+' ')) return .5
    return n===q ? 0 : (a+' ').includes(' '+q+' ') ? 1 :
      n.startsWith(q) ? 2 : (' '+n).includes(' '+q) ? 3 :
      a.includes(' '+q) ? 4 : n.includes(q) ? 5 : 6
  }
  matches=places.filter(p=>score(p)<6).sort((a,b)=>score(a)-score(b)).slice(0,10)
  options.replaceChildren()
  matches.forEach((p,i)=>{
    const el=document.createElement('div')
    el.textContent=p.name
    el.id='opt'+i
    el.setAttribute('role','option')
    el.onmousedown=e=>e.preventDefault()
    el.onclick=()=>choose(p)
    options.append(el)
  })
  if (!matches.length) {
    message('prueba con una ciudad cercana.')
    return
  }
  options.hidden=false
  where.setAttribute('aria-expanded','true')
  highlight(0)
}
function choose(p,name=who.value,done=false) {
  closeList()
  message()
  selected=p
  who.value=name
  where.value=p.name
  if (document.activeElement===where) where.blur()
  update(done)
}
where.oninput=()=>{
  message()
  selected=null
  update(false)
  search()
}
where.onfocus=()=>{ if (where.value && !selected) search() }
function outside(e) {
  if (e.target!==where && !options.contains(e.target)) closeList()
}
document.addEventListener('pointerdown',outside,true)
document.addEventListener('focusin',outside,true)
where.onkeydown=e=>{
  if (e.isComposing) return
  if (e.key==='Escape') { closeList(); return }
  if (e.key==='ArrowDown' || e.key==='ArrowUp') {
    e.preventDefault()
    if (options.hidden) search()
    else highlight((active+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length)
  } else if (!options.hidden && (e.key==='Enter'||e.key==='Tab')) {
    if (e.shiftKey) { closeList();return }
    e.preventDefault()
    choose(matches[active])
    $('add').focus({preventScroll:true})
  }
}
who.oninput=()=>{
  if(selected===me){
    selected=places.find(p=>p.zone===local&&p.name===where.value)
    if(!selected)where.value=''
  }
  message();update(false)
}
function update(done) {
  added=done
  $('add').classList.toggle('extra',done)
  $('add').lastElementChild.textContent=done?'añadir a otra persona':'añadir a la lista'
  $('answer').hidden=!selected
  paint()
  if (!selected) return
  const name=who.value.trim()
  $('video').hidden=!name
  $('video').href='/es/midnights/#1='+encodeURIComponent(name)
  passed=undefined
  answer(now())
}
$('form').onsubmit=e=>{
  e.preventDefault()
  if (added) {
    selected=null
    who.value=where.value=''
    update(false)
    who.focus()
    return
  }
  const name=who.value.trim()
  if (!name) { who.focus(); message('un nombre, por favor.'); return }
  if (!selected && clean(where.value)) {
    search()
    if (matches.length===1 || matches.some(p=>clean(p.name)===clean(where.value))) choose(matches[0])
  }
  if (!selected) { where.focus(); message('elige un lugar de la lista.'); return }
  if (!saved.some(s=>s.name===name && s.p===selected)) saved.push({name,p:selected})
  store()
  render()
  update(true)
  $('status').textContent=name+' ya está en la lista.'
  $('sentence').focus({preventScroll:true})
  $('answer').scrollIntoView({block:'nearest'})
}
function answer(t) {
  const p=selected
  if (!p) return
  const left=Math.ceil((p.at-t)/1000), past=left<=0
  if (past!==passed) {
    passed=past
    const here=p===me
    const el=$('sentence')
    const big=document.createElement('em')
    big.textContent=past?year:time(p.at)
    if (past) el.replaceChildren('ya es ',big,here?' aquí.':' allá.')
    else el.replaceChildren((here?'tu medianoche es ':'en '+p.name+' será medianoche ')+(/^0?1\D/.test(time(p.at))?'a la ':'a las '),
      big,here?' del ':' según tu reloj, el ',day.format(p.at).toLowerCase()+'.')
    $('remind').hidden=past
  }
  const units=[[86400,'día'],[3600,'hora'],[60,'minuto'],[1,'segundo']]
  let n=left
  const parts=[]
  for (const [size,word] of units) {
    const count=Math.floor(n/size)
    if (count>0) parts.push(count+' '+word+(count===1?'':'s'))
    n%=size
  }
  $('remind').hidden=left<=300
  const line=past?'feliz año nuevo, '+(who.value.trim()||p.name)+'.':'dentro de '+parts.join(', ')+'.'
  if($('until').textContent!==line)$('until').textContent=line
}
let list=[],pins,next
function render() {
  pins=new Set([me,...saved.map(s=>s.p)])
  next=0
  list=[...saved,{name:'tú',p:me}].sort((a,b)=>a.p.at-b.p.at)
  $('rows').replaceChildren()
  list.forEach(({name,p},i)=>{
    const row=document.createElement('div')
    row.className='row'
    const pick=document.createElement('button')
    pick.className='pick'
    const stamp=document.createElement('time')
    stamp.dateTime=new Date(p.at).toISOString()
    const when=document.createElement('small')
    when.textContent=short.format(p.at).toLowerCase()
    stamp.append(when,time(p.at))
    stamp.setAttribute('aria-label',day.format(p.at)+' '+time(p.at))
    const text=document.createElement('span'), b=document.createElement('b')
    b.textContent=name
    text.append(b,', '+p.name)
    pick.append(stamp,text)
    pick.onclick=()=>{
      choose(p,p===me?'':name,true)
      $('sentence').focus()
      $('answer').scrollIntoView({block:'center'})
    }
    row.append(pick)
    if (p!==me) {
      const remove=document.createElement('button')
      remove.className='remove'
      remove.setAttribute('aria-label','quitar a '+name+' , en '+p.name)
      remove.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>'
      remove.onclick=()=>{
        saved.splice(saved.indexOf(list[i]),1)
        store()
        if (p===selected && who.value.trim()===name) update(false)
        render()
        $('rows').children[Math.min(i,list.length-1)].firstChild.focus()
        $('status').textContent=name+' ya no está en la lista.'
      }
      row.append(remove)
    }
    row.classList.toggle('lit',p.at<=now())
    $('rows').append(row)
  })
}
render()
const iso=t=>new Date(t).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')
const escapeText=s=>s.replace(/[\\,;]/g,c=>'\\'+c).replace(/\r?\n/g,'\\n')
function fold(s) {
  let line='',out='',len=0
  const encoder=new TextEncoder()
  for (const c of s) {
    const n=encoder.encode(c).length
    if (len+n>75) {out+=line+'\r\n';line=' ';len=1}
    line+=c
    len+=n
  }
  return out+line
}
$('remind').onclick=e=>{
  const p=selected, t=p.at
  if (t<=now()) {e.preventDefault();return}
  // An iPhone opens an event straight from an address, but not from a file a page made. Only the place goes in the address, not who it's for.
  if (/iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform==='MacIntel' && navigator.maxTouchPoints>1) {
    $('remind').removeAttribute('download')
    $('remind').href='/api/midnight-ics?'+new URLSearchParams({place:p.name,at:String(t/1000),lang:'es'})
    return
  }
  const title=escapeText('medianoche en '+p.name+(who.value.trim()?' para '+who.value.trim():''))
  const url=who.value.trim()?'https://pointcast.xyz'+$('video').getAttribute('href'):'https://pointcast.xyz/es/sparkler/'
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//midnight//new year//ES',
    'BEGIN:VEVENT','UID:'+Date.now()+'-'+Math.random().toString(36).slice(2)+'@pointcast.xyz',
    'DTSTAMP:'+iso(Date.now()),'DTSTART:'+iso(t),'DTEND:'+iso(t+300000),
    'SUMMARY:'+title,'URL:'+url,'DESCRIPTION:'+escapeText(url),
    'BEGIN:VALARM','TRIGGER:-PT5M','ACTION:DISPLAY','DESCRIPTION:'+title,
    'END:VALARM','END:VEVENT','END:VCALENDAR','']
  const href=URL.createObjectURL(new Blob([lines.map(fold).join('\r\n')],{type:'text/calendar;charset=utf-8'}))
  $('remind').href=href
  setTimeout(()=>URL.revokeObjectURL(href),60000)
}
const map=$('map'), ctx=map.getContext('2d')
const layer=document.createElement('canvas'), ink=layer.getContext('2d')
let painted
const mask=`00000VF_-00000000000
00003____m1m00000000
000V7u7__W00080_0000
001_WV1_-0000n____00
1__m7dmV-00_01_____u
7____nu__W3-________
1____08VW07R________
0u__y3W400FH______v0
0m7_-3m0026V______30
401__dy00D4_______20
G00____003V______z00
000V_Vn003_______z00
000__du001_uS____v00
000___W007YyS____X00
000V_-0047FNy___yW00
000V_-0000u7____yY00
0007_y0003y1____yS00
0007_u0007______-000
0003y8000F_-yV__y000
0000u0000V___Z__w000
0G00Sc000____n-_0000
0800FYu00___l0yU2000
00001m406___y0OF2000
00000G000V__u0OB20W0
00000Fy00F__-0001000
000003-007__y0C49000
0G0003_W007_u00CS000
000007_W007_u006w000
000007_y003_m006QE00
000007__W03_W00203W0
000003__003_W00000m0
000003__003_W0000D00
C00001_-003_Y0000v00
060000_-003_60003_W1
000000Vy003_4000F_m0
000000_u001_4000F_u0
000000_m001-0000F_u0
000000_W001y0000F_u0
000000_0000u0000E7m0
000000-00000000003m0
000001y0000000000002
000001u00000000000W4
m00001u0000000000008
000001m0000000000000
000001m0000000000000
000000m0000000000000
00000000000000000000`.replace(/\s/g,'')
const land=[]
for (let i=0;i<120*47;i++) {
  const bits='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_'.indexOf(mask[Math.floor(i/6)])
  if (!(bits & (32>>(i%6)))) continue
  const x=i%120*3-178.5, y=81-Math.floor(i/120)*3
  let best=Infinity, near
  for (const p of places) {
    const d=(x-p.x)**2+((y-p.y)*.72)**2
    if (d<best) {best=d; near=p}
  }
  land.push({x,y,near,r:Math.random()})
}
function prepare(canvas) {
  const scale=Math.min(3,devicePixelRatio||1), w=canvas.clientWidth,h=canvas.clientHeight
  canvas.width=Math.round(w*scale)
  canvas.height=Math.round(h*scale)
  const c=canvas.getContext('2d')
  c.scale(scale,scale)
  return c
}
function dot(c,x,y,r,color) {
  c.beginPath()
  c.fillStyle=color
  c.arc(x,y,r,0,2*Math.PI)
  c.fill()
}
function glow(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color)
  g.addColorStop(1,color.slice(0,7)+'00')
  dot(c,x,y,r,g)
}
function star(c,x,y,r) {
  c.fillStyle='#fff4cd'
  c.beginPath()
  c.moveTo(x,y-r)
  for (const [a,b] of [[.68,0],[0,1],[-.68,0],[0,-1]]) c.quadraticCurveTo(x,y,x+a*r,y+b*r)
  c.fill()
}
function fire(c,x,y,r,f,seed) {
  c.save()
  c.translate(x,y)
  c.globalAlpha=Math.min(1,6*f,3*(1-f))
  glow(c,0,0,r,'#ffbd6338')
  c.lineCap='round'
  for (let k=0;k<23;k++) {
    const a=k*2.4+seed, length=r*(.58+.42*Math.sin(k*45)**2)
    const d=length*(1-(1-f)**3)
    const u=Math.cos(a), v=Math.sin(a), tail=d*(.2+.77*f)
    const color=k%3?'#ffd38b':'#fff8d7'
    c.strokeStyle=color
    c.lineWidth=Math.max(.7,r/30)
    c.beginPath()
    c.moveTo(tail*u,tail*v+r*f*f*.12)
    c.quadraticCurveTo(d*u*.8,d*v*.8,d*u,d*v+r*f*f*.3)
    c.stroke()
    dot(c,d*u,d*v+r*f*f*.3,Math.max(.8,r/34),color)
  }
  c.restore()
}
let w,h,unit
function resize() {
  const sky=$('sky'), c=prepare(sky)
  for (let i=0;i<sky.clientWidth*sky.clientHeight/2900;i++) {
    const x=Math.random()*sky.clientWidth,y=Math.random()*sky.clientHeight
    c.globalAlpha=(.15+Math.random()*.65)*(1-y/sky.clientHeight*.85)
    if (i%24) dot(c,x,y,.35+Math.random()*.8,'#e2edff')
    else star(c,x,y,2+Math.random()*3)
  }
  const b=$('burst'), bc=prepare(b), s=b.clientWidth
  fire(bc,.48*s,.46*s,.45*s,.48,1)
  star(bc,.88*s,.17*s,.072*s)
  star(bc,.8*s,.86*s,.05*s)
  prepare(map)
  layer.width=map.width
  layer.height=map.height
  ink.setTransform(ctx.getTransform())
  painted=null
  w=map.clientWidth
  h=map.clientHeight
  unit=w/124
  paint()
}
const X=x=>w/2+x*unit/3
const Y=y=>h/2+(12-y)*unit/3
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduce.matches, phase=.482, prev=performance.now(), live=false
function mode() {
  $('preview').dataset.paused=paused
  $('preview').setAttribute('aria-label',(paused?'reproducir':'pausar')+' la vista previa de la medianoche')
}
mode()
$('preview').onclick=()=>{paused=!paused;mode();paint()}
reduce.onchange=()=>{paused=reduce.matches;mode();paint()}
function paint() {
  if(!layer.width||!layer.height)return // not measured yet
  const t=now(), m=performance.now()
  live=t>=first
  if (!live && !paused) phase=(phase+Math.min(m-prev,200)/96000)%1
  prev=m
  const instant=live?t:first+phase*(last-first)
  const meridian=(midnight('UTC',year)-instant)/240000
  const line=X(meridian>135 ? 135+(meridian-135)*.6 : meridian)
  ctx.clearRect(0,0,w,h)
  ctx.save()
  ctx.translate(line,h/2)
  ctx.scale(1,2.65)
  glow(ctx,0,0,unit*10,'#ffcb704d')
  ctx.restore()
  // Only repaint the land when another civil time zone crosses midnight.
  const count=places.reduce((n,p)=>n+(p.at<=instant),0)
  if (count!==painted) {
    painted=count
    ink.clearRect(0,0,w,h)
    const blue=['#598bd2','#8bb8f1','#b0d8ff'],gold=['#ec9948','#ffca72','#fff0bd']
    for (const p of land) {
      const x=X(p.x),y=Y(p.y),lit=p.near.at<=instant
      const color=(lit?gold:blue)[Math.floor(p.r*3)]
      dot(ink,x,y,unit*(.29+.09*p.r),color)
      if (lit && p.r>.88) glow(ink,x,y,unit*1.9,'#ffb74866')
    }
  }
  ctx.drawImage(layer,0,0,w,h)
  ctx.save()
  ctx.shadowBlur=10
  ctx.shadowColor='#ffba65'
  ctx.strokeStyle='#ffdf99'
  ctx.lineWidth=Math.max(1,unit*.26)
  ctx.beginPath()
  ctx.moveTo(line,unit*2)
  ctx.lineTo(line,h-unit*2)
  ctx.stroke()
  star(ctx,line,unit*2,unit*1.8)
  star(ctx,line,h-unit*2,unit*1.5)
  ctx.restore()
  const anim=live ? !reduce.matches : !paused
  const a=anim?m/1000:1.3
  star(ctx,line,unit*3+(h-unit*6)*((a/8)%1),unit*1.3)
  const towns=places.filter(p=>instant>=p.at && instant-p.at<3600000 && !pins.has(p))
  for (let i=0;i<Math.min(3,towns.length);i++) {
    const f=(a*.37+i*.37)%1
    const p=towns[(Math.floor(a*.37+i*.37)*3+i)%towns.length]
    fire(ctx,X(p.x),Y(p.y)-unit*2,unit*(i===0?5:3.6),f,i)
  }
  if (selected && selected!==me) {
    const x=X(me.x),y=Y(me.y),u=X(selected.x),v=Y(selected.y)
    ctx.save()
    ctx.strokeStyle='#fff5dede'
    ctx.lineWidth=Math.max(1,unit*.26)
    ctx.setLineDash([unit*.6,unit*.9])
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.quadraticCurveTo((x+u)/2,Math.max(-h*.12,Math.min(y,v)-h*.3),u,v)
    ctx.stroke()
    ctx.restore()
  }
  for (const p of selected&&!pins.has(selected)?[...pins,selected]:pins) {
    const x=X(p.x),y=Y(p.y),r=Math.max(3,unit*.84)
    const recent=t>=p.at && t-p.at<60000
    const color=p.at<=t?'#ffda88':'#fff8e8'
    dot(ctx,x,y,r*1.8,'#152445cb')
    dot(ctx,x,y,r,color)
    if (p===me) dot(ctx,x,y,r*.52,'#22335a')
    if (recent) fire(ctx,x,y,r*7,reduce.matches ? .45 : (.12+(t-p.at)/2400)%1,3)
    if (p===selected) {
      ctx.strokeStyle=color
      ctx.lineWidth=1.25
      ctx.beginPath()
      ctx.arc(x,y,r*2.2,0,2*Math.PI)
      ctx.stroke()
    }
  }
}
let visible=true,timer
function tick(force=false){
  if(document.hidden)return
  const t=now()
  if(phoneZone()!==local||t>=Date.UTC(year,0,3,12)){
    painted=null
    season(t)
    if(selected===me)where.value=me.name
    passed=undefined
    render()
  }
  answer(t)
  const hits=[]
  while(next<list.length&&list[next].p.at<=t){
    const {p,name}=list[next]
    const row=$('rows').children[next++]
    if(t-p.at<60000&&!row.classList.contains('lit'))hits.push(name)
    row.classList.add('lit')
  }
  if(hits.length)$('status').textContent='feliz año nuevo, '+(hits.length>4?'todo el mundo':hits.join(', '))+'.'
  const active=t>=first,done=t>=last+60000
  $('preview').hidden=active
  $('live').hidden=!active
  $('live').textContent=done?'ya llegó':'en vivo'
  map.setAttribute('aria-label',done?'en todo el mundo ya es '+year:(active?'en vivo':'vista previa')+' · mapa. en dorado, donde ya es '+year+'.')
  if(visible&&(force||painted==null||active!==live||active&&t<last+61000))paint()
}
window.addEventListener('resize',resize)
// inside some apps a page opens before it has a size: measure again as soon as it gets one
if (window.ResizeObserver) new ResizeObserver(()=>{if(map.clientWidth!==w||map.clientHeight!==h)resize()}).observe(map)
// Safari can hand back a page that slept through midnight
function refresh() {
  if (document.hidden) return
  tick(true)
  paint()
  fitList()
}
document.addEventListener('visibilitychange',refresh)
window.addEventListener('pageshow',refresh)
window.addEventListener('focus',refresh)
resize()
tick()
new IntersectionObserver(([e])=>{
  visible=e.isIntersecting
  if(visible)paint()
}).observe(map)
let second
function pulse(){
  clearTimeout(timer)
  if(document.hidden)return
  const t=now(),s=Math.floor(t/1000)
  const fresh=s!==second
  if(fresh){second=s;tick()}
  const move=visible&&(live?!reduce.matches&&t<last+60000&&t%900000<60000:!paused)
  if(move&&!fresh)paint()
  timer=setTimeout(pulse,Math.min(move?100:1000,(s+1)*1000-now()))
}
document.addEventListener('visibilitychange',pulse)
window.addEventListener('pageshow',pulse)
pulse()
