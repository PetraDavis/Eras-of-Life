const SEASONS=['Spring','Summer','Autumn','Winter'];
const CLS=['poor','working','comfortable','rich'];
const CLSL={poor:'Poor',working:'Working class',comfortable:'Comfortable',rich:'Rich'};
const ERAS={
 anc:{l:'Ancient world',s:'Around 250 BCE. Pharaohs, emperors and wild clans.',y:[-265,-240],strict:1},
 med:{l:'Middle Ages',s:'Around 1260. Castles, caravans and great empires.',y:[1252,1268],strict:1},
 c19:{l:'1800s',s:'The 1870s. Steam trains, telegraphs and new factories.',y:[1866,1878],strict:.8},
 c50:{l:'1950s',s:'Radios, first TVs, bikes and big changes.',y:[1946,1952],strict:.5},
 mod:{l:'Modern day',s:'The 2010s. Phones, video games and the internet.',y:[2008,2014],strict:.3}
};
const CLSD={poor:'Hard times and big hearts.',working:'You work for what you have.',comfortable:'A nice home and a bit extra.',rich:'Money, perks and high hopes.'};
// appearance pools
const APP={
 nafr:{h:['black','dark brown','curly black'],e:['dark brown','brown','hazel'],s:['tan','light brown','brown']},
 med:{h:['black','dark brown','brown','wavy dark brown'],e:['brown','dark brown','hazel','green'],s:['olive','light tan','tan']},
 eas:{h:['black','dark brown','straight black'],e:['dark brown','brown'],s:['light','light tan','warm beige']},
 sas:{h:['black','dark brown','wavy black'],e:['dark brown','brown','hazel'],s:['light brown','brown','tan','deep brown']},
 neu:{h:['blonde','light brown','brown','red','auburn','dark brown'],e:['blue','gray','green','hazel','brown'],s:['fair','light','freckled light']},
 wafr:{h:['black curly','black coily','dark brown curly'],e:['dark brown','brown'],s:['deep brown','brown','dark brown']},
 mena:{h:['black','dark brown','brown','curly dark brown'],e:['brown','dark brown','hazel','green'],s:['olive','tan','light brown']},
 lat:{h:['black','dark brown','brown','wavy brown'],e:['brown','dark brown','hazel'],s:['tan','light brown','olive','brown']},
 slav:{h:['light brown','blonde','brown','dark blonde'],e:['blue','gray','green','brown'],s:['fair','light']},
 indig:{h:['black','straight black','dark brown'],e:['dark brown','brown'],s:['tan','brown','light brown']},
 mix:{h:['dark brown','curly brown','black','light brown'],e:['brown','hazel','green','dark brown'],s:['light brown','tan','olive','brown']}
};
const NAMES={
 eg:{g:['Nefert','Meritamun','Tiye','Isetnofret','Henut','Sitre','Nebet','Ahhotep'],b:['Ahmose','Khaemwaset','Paneb','Senenmut','Djehuty','Ankhu','Huy','Nakht'],l:[]},
 gr:{g:['Thalia','Ione','Phoebe','Daphne','Chloe','Kallisto','Eirene','Melitta','Pyra','Selene'],b:['Nikias','Theron','Lysander','Demetrios','Kleon','Philon','Andreas','Timon','Milo'],l:[]},
 ro:{g:['Julia','Cornelia','Livia','Claudia','Aurelia','Tullia','Valeria','Octavia','Stella'],b:['Marcus','Lucius','Gaius','Titus','Quintus','Decimus','Aulus','Servius'],l:[]},
 cn:{g:['Mei','Lan','Xiu','Ying','Hua','Ling','Jing','Yun'],b:['Wei','Jun','Hao','Ming','Bo','Tao','Lei','Cheng'],l:['Wang','Li','Zhang','Liu','Chen','Zhao','Huang','Zhou'],lf:1},
 in:{g:['Priya','Ananya','Lakshmi','Meera','Kavya','Asha','Sita','Divya'],b:['Arjun','Rohan','Vikram','Ravi','Aditya','Karan','Dev','Sanjay'],l:['Sharma','Patel','Singh','Iyer','Reddy','Gupta','Nair','Das']},
 enm:{g:['Alice','Matilda','Agnes','Joan','Margery','Isabel','Emma','Edith','Isolde'],b:['William','John','Robert','Walter','Hugh','Geoffrey','Thomas','Richard'],l:['Miller','Smith','Carter','Fletcher','Baker','Thatcher','Cooper','Ward']},
 frm:{g:['Jehanne','Marguerite','Isabeau','Perrette','Agnès','Béatrice','Aalis','Blanche','Isolde'],b:['Jehan','Guillaume','Pierre','Robert','Thibault','Gautier','Raoul','Étienne'],l:['Boucher','Lefèvre','Moreau','Fournier','Girard','Dubois','Mercier','Roux']},
 by:{g:['Theodora','Irene','Anna','Zoe','Eudokia','Maria','Helena','Sophia'],b:['Basil','Michael','Constantine','Leo','Nikephoros','Alexios','John','Theodore'],l:[]},
 ar:{g:['Fatima','Aisha','Layla','Zaynab','Maryam','Salma','Amina','Hind'],b:['Ali','Omar','Yusuf','Hasan','Khalid','Ibrahim','Tariq','Hamza'],l:['Haddad','Khalil','Nasser','Saleh','Mansour','Aziz','Hamdan','Darwish']},
 fa:{g:['Shirin','Parisa','Roxana','Mahin','Laleh','Golnar','Simin','Nasrin'],b:['Dariush','Kaveh','Rostam','Bahram','Farhad','Babak','Arash','Kourosh'],l:[]},
 jp:{g:['Hana','Yuki','Aiko','Sakura','Emi','Mai','Rin','Haru'],b:['Haruto','Kenji','Takeshi','Hiro','Ren','Sora','Daiki','Yuto'],l:['Sato','Suzuki','Takahashi','Tanaka','Watanabe','Ito','Yamamoto','Kobayashi'],lf:1},
 ml:{g:['Mariama','Kadiatou','Fanta','Aminata','Sira','Nana','Djeneba','Hawa'],b:['Mamadou','Bakary','Moussa','Sekou','Lassana','Oumar','Ibrahima','Sundiata'],l:['Keita','Traoré','Coulibaly','Diarra','Konaté','Touré','Camara','Sissoko']},
 e19:{g:['Mary','Annie','Clara','Emma','Lillie','Bessie','Ida','Minnie','Stella'],b:['John','William','George','Charles','James','Frank','Henry','Albert'],l:['Smith','Johnson','Brown','Miller','Wilson','Taylor','Clark','Walker']},
 e50:{g:['Linda','Susan','Barbara','Carol','Patricia','Nancy','Karen','Judy','Angelica','Selina'],b:['Robert','Michael','David','Richard','Gary','Steven','Larry','Dennis'],l:['Johnson','Williams','Brown','Jones','Miller','Wilson','Moore','Anderson']},
 en:{g:['Emma','Olivia','Ava','Sophia','Mia','Chloe','Zoe','Grace','Angelica','Stella','Luna','Selene','Selina'],b:['Liam','Noah','Ethan','Jack','Lucas','Mason','Oliver','Leo','Milo','Kai'],l:['Smith','Johnson','Williams','Brown','Jones','Taylor','Martin','Thompson']},
 es:{g:['María','Sofía','Valentina','Camila','Lucía','Ximena','Guadalupe','Elena','Luna'],b:['José','Santiago','Mateo','Diego','Miguel','Alejandro','Luis','Carlos'],l:['Hernández','García','López','Martínez','González','Pérez','Ramírez','Flores']},
 pt:{g:['Ana','Maria','Beatriz','Júlia','Larissa','Fernanda','Gabriela','Luiza'],b:['João','Pedro','Lucas','Gabriel','Rafael','Thiago','Bruno','Mateus'],l:['Silva','Santos','Oliveira','Souza','Pereira','Costa','Ferreira','Almeida']},
 tr:{g:['Ayşe','Fatma','Elif','Zeynep','Emine','Hatice','Leyla','Nur'],b:['Mehmet','Ahmet','Mustafa','Hasan','Ali','Osman','Yusuf','Murat'],l:[]},
 ru:{g:['Anna','Olga','Natalia','Tatiana','Irina','Svetlana','Elena','Maria'],b:['Ivan','Dmitri','Sergei','Alexei','Nikolai','Pavel','Mikhail','Yuri'],l:['Ivanov','Petrov','Smirnov','Volkov','Sokolov','Popov','Morozov','Kuznetsov'],fem:1},
 ng:{g:['Chiamaka','Adaeze','Ngozi','Amina','Funmilayo','Zainab','Temitope','Hauwa'],b:['Chinedu','Emeka','Tunde','Ibrahim','Olumide','Musa','Obinna','Femi'],l:['Okafor','Adeyemi','Bello','Eze','Abubakar','Okonkwo','Balogun','Danjuma']},
 kr:{g:['Seo-yeon','Ji-woo','Min-seo','Ha-eun','Yu-na','Soo-ah'],b:['Min-jun','Seo-jun','Ji-ho','Do-yun','Hyun-woo','Jae-won'],l:['Kim','Lee','Park','Choi','Jung','Kang'],lf:1}
};
// religions: name, place of worship, holidays [season, name, description] (season 'any' uses a per-life season)
const REL={
 egypt:{n:'the Egyptian gods',p:'temple',h:[[1,'Wepet Renpet','the New Year, when the Nile begins to rise'],[2,'the Opet Festival','when statues of the gods sail down the Nile in golden boats']]},
 greek:{n:'the Greek gods',p:'temple',h:[[0,'the Dionysia','a festival of plays, music and parades'],[1,'the summer games','races and contests held for the gods']]},
 roman:{n:'the Roman gods',p:'temple',h:[[3,'Saturnalia','a week of feasts, games and little gifts'],[0,'the Parilia','a spring festival with bonfires for the flocks']]},
 chinese:{n:'Chinese folk beliefs and honoring ancestors',p:'ancestral hall',h:[[3,'the New Year festival','red decorations, noisy celebrations and visits to family'],[2,'the Mid-Autumn festival','moon gazing and sweet round cakes']]},
 dao:{n:'Daoism',p:'Daoist temple',h:[[3,'the New Year festival','red decorations, noisy celebrations and visits to family']]},
 hindu:{n:'Hinduism',p:'temple',h:[[2,'Diwali','the festival of lights, with lamps, sweets and fireworks'],[0,'Holi','the festival of colors, when everyone throws bright powder']]},
 buddhist:{n:'Buddhism',p:'temple',h:[[0,'Vesak','the celebration of the Buddha\'s birth, with lanterns and kindness']]},
 jain:{n:'Jainism',p:'temple',h:[[2,'Diwali','a quiet festival of lamps and prayer']]},
 jewish:{n:'Judaism',p:'synagogue',h:[[0,'Passover','a family meal that retells an old story of freedom'],[2,'Sukkot','the harvest festival, eating in a hut under the sky']]},
 christian:{n:'Christianity',p:'church',h:[[3,'Christmas','carols, a special meal and gifts'],[0,'Easter','church bells, spring flowers and a big family meal']]},
 catholic:{n:'Catholic Christianity',p:'church',h:[[3,'Christmas','carols, a special meal and gifts'],[0,'Easter','church bells, spring flowers and a big family meal']]},
 protestant:{n:'Protestant Christianity',p:'church',h:[[3,'Christmas','carols, a special meal and gifts'],[0,'Easter','church bells, spring flowers and a big family meal']]},
 orthodox:{n:'Orthodox Christianity',p:'church',h:[[3,'Christmas','candles, singing and a special meal'],[0,'Easter','painted red eggs and a midnight service']]},
 islam:{n:'Islam',p:'mosque',h:[['any','Eid al-Fitr','the feast after the month of Ramadan, with new clothes and sweets']]},
 zoro:{n:'Zoroastrianism',p:'fire temple',h:[[0,'Nowruz','the new year, with spring cleaning and a table of special things']]},
 shinto:{n:'Shinto and Buddhism',p:'shrine',h:[[3,'the New Year shrine visit','ringing bells and making wishes for the year'],[1,'Obon','lantern dances to honor ancestors']]},
 afrtrad:{n:'traditional West African religion',p:'village shrine',h:[[2,'the harvest festival','drumming, dancing and thanks for the crops']]},
 sikh:{n:'Sikhism',p:'gurdwara',h:[[0,'Vaisakhi','a spring festival with music, parades and a free shared meal']]},
 none:{n:'no religion',p:null,h:[[3,'New Year\'s Eve','staying up late and cheering at midnight']]}
};
const RGROUP={christian:'chr',catholic:'chr',protestant:'chr',orthodox:'chr',chinese:'cn',dao:'cn',shinto:'jp',buddhist:'bud'};
// countries: n name, t towns, snow, land (landmark), a ancestry [appearance, names, weight, heritage, religion override], r religion weights
const C={
 anc:[
  {n:'Egypt',t:['Thebes','Memphis','Alexandria','a village on the Nile'],land:'pyramid',a:[['nafr','eg',85,'Egyptian'],['med','gr',15,'Greek-Egyptian',[['greek',90],['egypt',10]]]],r:[['egypt',96],['jewish',4]]},
  {n:'Greece',t:['Athens','Corinth','Sparta','a hill farm in Arcadia'],land:'temple',a:[['med','gr',100,'Greek']],r:[['greek',100]]},
  {n:'Rome',t:['Rome','Capua','Ostia','a farm in Latium'],land:'aqueduct',a:[['med','ro',100,'Roman']],r:[['roman',97],['jewish',3]]},
  {n:'China',t:['Xianyang','Linzi','Handan','a village by the Yellow River'],snow:1,land:'palace',a:[['eas','cn',100,'Chinese']],r:[['chinese',85],['dao',15]]},
  {n:'India',t:['Pataliputra','Ujjain','Taxila','a village on the Ganges'],land:'stupa',a:[['sas','in',100,'Indian']],r:[['hindu',70],['buddhist',20],['jain',10]]}
 ],
 med:[
  {n:'England',t:['London','York','Winchester','a village in Kent'],snow:1,land:'castle',a:[['neu','enm',100,'English']],r:[['catholic',97],['jewish',3]]},
  {n:'France',t:['Paris','Rouen','Lyon','a village in Burgundy'],snow:1,land:'castle',a:[['neu','frm',100,'French']],r:[['catholic',97],['jewish',3]]},
  {n:'Byzantine Empire',t:['Constantinople','Thessalonica','Nicaea','a village in Anatolia'],land:'dome',a:[['med','by',100,'Byzantine Greek']],r:[['orthodox',92],['jewish',4],['islam',4]]},
  {n:'Arabia and Persia',t:['Baghdad','Damascus','Isfahan','Shiraz'],land:'minaret',a:[['mena','ar',55,'Arab'],['mena','fa',45,'Persian']],r:[['islam',88],['christian',4],['jewish',4],['zoro',4]]},
  {n:'Japan',t:['Kyoto','Kamakura','Nara','a fishing village'],snow:1,land:'pagoda',a:[['eas','jp',100,'Japanese']],r:[['shinto',100]]},
  {n:'Mali',t:['Niani','Timbuktu','Djenné','a village on the Niger'],land:'mud',a:[['wafr','ml',100,'Malian']],r:[['islam',50],['afrtrad',50]]}
 ],
 c19:[
  {n:'USA',t:['New York','Chicago','a farm town in Ohio','San Francisco'],snow:1,land:'mill',a:[['neu','e19',80,'European American'],['wafr','e19',12,'African American'],['lat','es',4,'Mexican American',[['catholic',100]]],['eas','cn',2,'Chinese American',[['chinese',70],['buddhist',30]]],['indig','e19',2,'Native American',[['christian',60],['none',40]]]],r:[['protestant',78],['catholic',18],['jewish',4]]},
  {n:'Britain',t:['London','Manchester','Glasgow','a village in Yorkshire'],snow:1,land:'mill',a:[['neu','e19',100,'British']],r:[['protestant',82],['catholic',15],['jewish',3]]},
  {n:'Mexico',t:['Mexico City','Puebla','Guadalajara','a village in Oaxaca'],land:'mission',a:[['lat','es',82,'Mexican'],['indig','es',18,'Indigenous Mexican']],r:[['catholic',100]]},
  {n:'Ottoman Empire',t:['Istanbul','Izmir','Bursa','a village in Anatolia'],land:'minaret',a:[['mena','tr',70,'Turkish'],['med','by',18,'Greek',[['orthodox',100]]],['mena','ar',12,'Arab']],r:[['islam',94],['jewish',6]]},
  {n:'Qing China',t:['Beijing','Canton','Shanghai','a village by the Yangtze'],snow:1,land:'palace',a:[['eas','cn',100,'Chinese']],r:[['chinese',70],['buddhist',25],['islam',3],['christian',2]]},
  {n:'Russia',t:['St. Petersburg','Moscow','Kazan','a village on the Volga'],snow:1,land:'onion',a:[['slav','ru',90,'Russian'],['mena','tr',6,'Tatar',[['islam',100]]],['slav','ru',4,'Russian Jewish',[['jewish',100]]]],r:[['orthodox',100]]}
 ],
 c50:[
  {n:'USA',t:['Chicago','Los Angeles','a suburb of Detroit','a small town in Texas'],snow:1,land:'suburb',a:[['neu','e50',81,'European American'],['wafr','e50',11,'African American'],['lat','es',6,'Mexican American',[['catholic',100]]],['eas','jp',2,'Japanese American',[['protestant',50],['buddhist',50]]]],r:[['protestant',62],['catholic',26],['jewish',5],['none',7]]},
  {n:'UK',t:['London','Liverpool','Birmingham','a village in Devon'],snow:1,land:'suburb',a:[['neu','e50',97,'British'],['wafr','e50',2,'Caribbean British'],['sas','in',1,'British Indian',[['hindu',50],['sikh',30],['islam',20]]]],r:[['protestant',78],['catholic',10],['none',10],['jewish',2]]},
  {n:'Japan',t:['Tokyo','Osaka','Hiroshima','a farming village'],snow:1,land:'pagoda',a:[['eas','jp',100,'Japanese']],r:[['shinto',88],['none',10],['christian',2]]},
  {n:'India',t:['Bombay','Delhi','Calcutta','a village in Punjab'],land:'stupa',a:[['sas','in',100,'Indian']],r:[['hindu',82],['islam',10],['sikh',3],['christian',3],['buddhist',1],['jain',1]]},
  {n:'Brazil',t:['Rio de Janeiro','São Paulo','Salvador','a coffee farm town'],land:'mission',a:[['lat','pt',45,'Brazilian'],['wafr','pt',30,'Afro-Brazilian'],['neu','pt',22,'Brazilian'],['eas','jp',3,'Japanese Brazilian']],r:[['catholic',93],['protestant',5],['none',2]]},
  {n:'Soviet Union',t:['Moscow','Leningrad','Kyiv','a collective farm village'],snow:1,land:'onion',a:[['slav','ru',90,'Russian'],['mena','tr',10,'Tatar',[['islam',60],['none',40]]]],r:[['none',62],['orthodox',38]]}
 ],
 mod:[
  {n:'USA',t:['New York','Houston','Atlanta','a small town in Ohio'],snow:1,land:'city',a:[['neu','en',58,'American'],['lat','es',19,'Latino American',[['catholic',60],['protestant',25],['none',15]]],['wafr','en',13,'Black American'],['eas','cn',3,'Asian American'],['eas','kr',2,'Korean American'],['sas','in',2,'Indian American',[['hindu',60],['sikh',15],['islam',15],['christian',10]]],['mix','en',3,'Mixed heritage']],r:[['protestant',45],['catholic',20],['none',29],['jewish',3],['buddhist',1],['islam',2]]},
  {n:'Canada',t:['Toronto','Vancouver','Montreal','a town in Alberta'],snow:1,land:'city',a:[['neu','en',70,'Canadian'],['eas','cn',7,'Chinese Canadian'],['sas','in',7,'South Asian Canadian',[['sikh',40],['hindu',35],['islam',25]]],['wafr','en',4,'Black Canadian'],['indig','en',5,'First Nations'],['mena','ar',3,'Arab Canadian',[['islam',70],['christian',30]]],['mix','en',4,'Mixed heritage']],r:[['catholic',35],['protestant',20],['none',38],['islam',4],['jewish',2],['buddhist',1]]},
  {n:'Mexico',t:['Mexico City','Monterrey','Guadalajara','a town in Oaxaca'],land:'mission',a:[['lat','es',86,'Mexican'],['indig','es',14,'Indigenous Mexican']],r:[['catholic',78],['protestant',11],['none',11]]},
  {n:'Brazil',t:['São Paulo','Rio de Janeiro','Salvador','a town in Minas Gerais'],land:'city',a:[['lat','pt',45,'Brazilian'],['wafr','pt',32,'Afro-Brazilian'],['neu','pt',21,'Brazilian'],['eas','jp',2,'Japanese Brazilian']],r:[['catholic',55],['protestant',30],['none',13],['afrtrad',2]]},
  {n:'UK',t:['London','Manchester','Leeds','a village in Cornwall'],snow:1,land:'city',a:[['neu','en',82,'British'],['sas','in',8,'British Asian',[['islam',45],['hindu',35],['sikh',20]]],['wafr','en',4,'Black British'],['eas','cn',2,'British Chinese'],['mix','en',4,'Mixed heritage']],r:[['protestant',40],['catholic',8],['none',48],['jewish',1],['islam',3]]},
  {n:'Nigeria',t:['Lagos','Abuja','Kano','Enugu'],land:'city',a:[['wafr','ng',100,'Nigerian']],r:[['islam',50],['christian',47],['afrtrad',3]]},
  {n:'India',t:['Mumbai','Delhi','Bengaluru','a village in Kerala'],land:'city',a:[['sas','in',100,'Indian']],r:[['hindu',79],['islam',14],['christian',2],['sikh',2],['buddhist',1],['jain',1],['none',1]]},
  {n:'Japan',t:['Tokyo','Osaka','Sapporo','a seaside town'],snow:1,land:'pagoda',a:[['eas','jp',100,'Japanese']],r:[['shinto',68],['none',30],['christian',2]]},
  {n:'South Korea',t:['Seoul','Busan','Daegu','a village near Jeonju'],snow:1,land:'city',a:[['eas','kr',100,'Korean']],r:[['none',50],['protestant',20],['buddhist',18],['catholic',12]]},
  {n:'Australia',t:['Sydney','Melbourne','Brisbane','a farm town in Victoria'],land:'city',a:[['neu','en',75,'Australian'],['eas','cn',7,'Chinese Australian'],['sas','in',5,'Indian Australian',[['hindu',60],['sikh',20],['christian',20]]],['indig','en',3,'Aboriginal Australian'],['mena','ar',3,'Lebanese Australian',[['islam',50],['christian',50]]],['mix','en',7,'Mixed heritage']],r:[['protestant',25],['catholic',20],['none',45],['islam',3],['buddhist',3],['hindu',2],['jewish',2]]}
 ]
};
const JOBS={
 anc:{poor:['farmer','fisher','laborer','water carrier'],working:['potter','weaver','baker','boat builder'],comfortable:['merchant','scribe','workshop owner'],rich:['landowner','official','noble']},
 med:{poor:['peasant farmer','servant','shepherd'],working:['blacksmith','baker','weaver','carpenter'],comfortable:['merchant','guild master','innkeeper'],rich:['lord of the manor','wealthy merchant','royal official']},
 c19:{poor:['farmhand','mill worker','miner','laundress'],working:['carpenter','railroad worker','seamstress','store clerk'],comfortable:['shopkeeper','teacher','doctor'],rich:['factory owner','banker','landowner']},
 c50:{poor:['farm worker','cleaner','dock worker'],working:['factory worker','mechanic','bus driver','seamstress'],comfortable:['teacher','nurse','accountant','shop owner'],rich:['doctor','lawyer','business owner']},
 mod:{poor:['cashier','cleaner','delivery driver'],working:['electrician','bus driver','cook','nursing assistant'],comfortable:['teacher','nurse','engineer','accountant'],rich:['surgeon','lawyer','company owner']}
};
const HOME={
 anc:{poor:'a one-room mud-brick house',working:'a small house above the family workshop',comfortable:'a roomy house with a courtyard',rich:'a grand villa with servants and a garden'},
 med:{poor:'a small thatched cottage shared with the animals in winter',working:'a narrow house with the workshop downstairs',comfortable:'a stone house near the market square',rich:'a manor house with servants and stables'},
 c19:{poor:'two crowded rooms in a rented tenement',working:'a small rowhouse',comfortable:'a tidy house with a parlor and a piano',rich:'a mansion with a carriage and servants'},
 c50:{poor:'a cramped apartment with thin walls',working:'a small house with a tiny yard',comfortable:'a house in the suburbs with a new car outside',rich:'a big house with a pool and a housekeeper'},
 mod:{poor:'a small apartment where you share a room',working:'a modest house where everyone shares one bathroom',comfortable:'a nice house with your own bedroom',rich:'a huge house with a pool and a games room'}
};
const PERS={kind:'kind',shy:'shy',bossy:'bossy',funny:'funny',brave:'brave',curious:'curious',moody:'moody',honest:'honest'};
const PERSK=Object.keys(PERS);
const PARENTP=['warm','strict','funny','busy','worried','easygoing'];
const PETS={anc:['dog','cat','goat','goose'],med:['dog','cat','goat','hen'],c19:['dog','cat','canary','rabbit'],c50:['dog','cat','parakeet','goldfish'],mod:['dog','cat','hamster','rabbit','goldfish']};
const PETN=['Biscuit','Shadow','Pepper','Lucky','Sunny','Patch','Pip','Clover','Ember','Mango'];
const GAMES={anc:['knucklebones','hoop rolling','tag by the river'],med:['hide and seek','marbles','blind man\'s bluff'],c19:['marbles','jump rope','tag'],c50:['hopscotch','stickball','jacks'],mod:['video games','soccer','tag at the park']};
const TOYS={
 anc:[['a clay rattle','music'],['a wooden horse on wheels','build'],['a leather ball','sport'],['a stick of charcoal','art']],
 med:[['a reed whistle','music'],['carved wooden animals','build'],['a rag ball','sport'],['a puppet made of cloth','stage']],
 c19:[['a tin drum','music'],['wooden blocks','build'],['a rag doll','stage'],['a picture book','words']],
 c50:[['a toy drum','music'],['building blocks','build'],['a box of crayons','art'],['a rubber ball','sport']],
 mod:[['a toy keyboard','music'],['building bricks','build'],['crayons','art'],['a picture book','words'],['a soccer ball','sport']]
};
const TAL={art:'Drawing',music:'Music',sport:'Sports',words:'Stories',build:'Building',stage:'Acting'};
const HOBBY={
 art:{anc:'You scratch drawings into the dirt with a stick and decorate a pot.',med:'You sketch animals with charcoal on a flat stone.',c19:'You draw on a slate until it is covered in horses and houses.',c50:'You fill a sketchbook with cars, rockets and faces.',mod:'You draw comics on paper and on a tablet.'},
 music:{anc:'You tap rhythms on a drum and copy the songs of the market.',med:'You play a reed pipe and learn an old ballad.',c19:'You practice a tune on a fiddle borrowed from a neighbor.',c50:'You sing along to the radio and bang out rhythms on a pot.',mod:'You learn a song on a keyboard app and hum it all day.'},
 sport:{anc:'You race the other kids and practice throwing.',med:'You wrestle, run and climb trees.',c19:'You run races and play ball in the street.',c50:'You practice throwing a ball against the garage door.',mod:'You practice soccer drills in the park.'},
 words:{anc:'You listen to the old stories until you can tell them yourself.',med:'You make up tales of dragons and saints for the younger kids.',c19:'You read a borrowed adventure book by candlelight.',c50:'You read comic books and library books under the covers.',mod:'You read a chapter book and write your own short story.'},
 build:{anc:'You build a little boat from reeds and float it.',med:'You carve a spoon and build a dam in the stream.',c19:'You build a kite out of sticks and paper.',c50:'You make a go-kart out of old crates and wheels.',mod:'You build a robot out of cardboard and old batteries.'},
 stage:{anc:'You act out a famous legend with sticks for swords.',med:'You put on a puppet show for your family.',c19:'You perform a little play in the parlor.',c50:'You put on a backyard show for the neighbors.',mod:'You film a funny skit with your friends.'}
};
