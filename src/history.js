// ===== DISASTERS AND BIG HISTORY. Real events fire once when the calendar reaches them (gently told).
// [era, fromYear, toYear, countries or null, title, text, kind]
const HIST=[
 ['anc',-246,-238,['Egypt'],'The man who measured the world','In Alexandria, a scholar named Eratosthenes has measured how big the whole Earth is, using only shadows and sticks. People cannot stop talking about it.','wonder'],
 ['anc',-221,-215,['China'],'One emperor for all of China','The King of Qin has conquered every other kingdom. Now there is one emperor over all of China, and he is ordering a great wall to be built.','big'],
 ['anc',-218,-216,['Rome'],'Elephants over the mountains','News arrives: Hannibal of Carthage has marched an army, elephants and all, over the snowy Alps into Italy. Rome is at war.','war'],
 ['anc',-210,-205,['China'],'The First Emperor is gone','The First Emperor has died. People whisper about the huge army of clay soldiers buried with him.','big'],
 ['anc',-202,-195,['China'],'A new dynasty','After years of chaos, a new family takes the throne: the Han. People hope for peace.','big'],
 ['anc',-196,-190,['Egypt'],'A new decree in stone','The priests carve a royal decree into a great stone in three kinds of writing. (One day, people will call it the Rosetta Stone.)','wonder'],
 ['anc',-148,-140,['Greece','Rome'],'Rome rules Greece','Rome has taken control of Greece. Life changes, and so do the rulers.','war'],
 ['med',1271,1276,null,'Travelers to the far east','Word spreads of a young Venetian named Marco Polo, heading east toward the court of the great Khan. Merchants talk of nothing else.','wonder'],
 ['med',1274,1274,['Japan'],'Ships on the horizon','A huge fleet from across the sea attacks the coast of Japan. Then a great storm scatters the ships. People call it a divine wind.','war'],
 ['med',1281,1281,['Japan'],'The divine wind again','The foreign fleet returns, bigger than ever. And again a mighty storm sweeps it away. Many believe the gods protect Japan.','war'],
 ['med',1300,1302,['England','France'],'The great jubilee','The Pope has declared a holy jubilee year in Rome. Pilgrims from everywhere set off on the long road south.','big'],
 ['med',1315,1317,['England','France'],'The great famine','It has rained for months. The crops have rotted in the fields, and food is running out across the land.','famine'],
 ['med',1324,1326,['Mali','Arabia and Persia'],'Mansa Musa\'s journey','Mansa Musa, ruler of Mali, travels to Mecca with a caravan so rich that his gold changes the price of gold in every city he passes.','wonder'],
 ['med',1337,1340,['England','France'],'The long war begins','England and France go to war over who should rule France. Nobody knows yet that it will last over a hundred years.','war'],
 ['med',1347,1351,['England','France','Byzantine Empire','Arabia and Persia'],'The great sickness','A terrible sickness is sweeping through every town. People call it the Great Mortality. Families shut their doors and pray.','sick'],
 ['c19',1876,1878,['USA','Britain'],'A voice through a wire','A man named Bell has invented a machine that carries your voice down a wire. A "telephone", they call it.','wonder'],
 ['c19',1879,1882,['USA','Britain'],'Light without fire','Mr. Edison has made a lamp that glows with electricity. Some streets are already lit up at night.','wonder'],
 ['c19',1883,1884,null,'The strange red sunsets','A volcano called Krakatoa exploded on the other side of the world. For months, the sunsets everywhere glow strange shades of red and purple.','wonder'],
 ['c19',1886,1887,['USA'],'A giant lady in the harbor','A huge copper statue, a gift from France, now stands in New York harbor holding a torch. People call her Lady Liberty.','wonder'],
 ['c19',1896,1897,null,'The first modern Olympics','In Athens, athletes from many countries compete in the first modern Olympic Games.','wonder'],
 ['c19',1903,1905,null,'People can fly!','Two brothers named Wright have flown a machine with wings through the air. Everyone says it is impossible. It happened anyway.','wonder'],
 ['c19',1910,1912,['Mexico'],'Revolution','Revolution has broken out across Mexico. Everyone has strong opinions, and life is uncertain.','war'],
 ['c19',1911,1912,['Qing China'],'The last emperor','The Qing dynasty has fallen. After thousands of years of emperors, China is becoming a republic.','big'],
 ['c19',1912,1912,['Britain','USA'],'The unsinkable ship','The great ship Titanic, which everyone said could never sink, has sunk on its very first voyage. The whole world is in shock.','sad'],
 ['c19',1914,1918,['Britain','Russia','Ottoman Empire','USA'],'The Great War','A huge war has begun across Europe and beyond. Young people are marching off to fight, and everyone at home is worried.','war'],
 ['c19',1917,1918,['Russia'],'Revolution in Russia','The Tsar is gone. Revolution has swept the country, and everything is changing at once.','big'],
 ['c19',1918,1919,null,'The great flu','A terrible flu is spreading around the whole world. Schools close, and people wear cloth masks in the street.','sick'],
 ['c19',1929,1931,['USA','Britain'],'The crash','The banks have crashed. Overnight, people lose their savings and their jobs. They are calling it the Great Depression.','money'],
 ['c19',1939,1941,null,'Another world war','War has come again, even bigger this time. The whole world holds its breath.','war'],
 ['c50',1953,1953,['UK'],'A new queen is crowned','Queen Elizabeth is crowned. Families crowd around the few television sets on the street to watch.','wonder'],
 ['c50',1957,1958,null,'A beeping star','The Soviet Union has launched Sputnik, the first satellite, into space. At night people go outside to watch it cross the sky.','wonder'],
 ['c50',1961,1961,['Soviet Union'],'The first person in space','Yuri Gagarin has flown around the whole Earth in a rocket. The whole country celebrates.','wonder'],
 ['c50',1963,1964,['USA'],'The march for freedom','Hundreds of thousands of people march in Washington for equal rights. A preacher named Martin Luther King Jr. talks about a dream.','big'],
 ['c50',1964,1964,['Japan'],'The Tokyo Olympics','The Olympics come to Tokyo, and a brand-new bullet train zooms across the country. Japan is bursting with pride.','wonder'],
 ['c50',1964,1965,['USA','UK'],'Beatlemania','Four young musicians from Liverpool called the Beatles are on TV, and everyone is screaming.','wonder'],
 ['c50',1966,1966,['UK'],'England wins the World Cup','England wins the football World Cup! People dance in the streets.','wonder'],
 ['c50',1969,1969,null,'People on the moon','Two astronauts walk on the moon, and almost everyone on Earth watches on TV. "One small step for man..."','wonder'],
 ['c50',1970,1970,['Brazil'],'Brazil wins the World Cup','Pelé and Brazil win the World Cup for the third time. The whole country parties for days.','wonder'],
 ['c50',1973,1974,null,'The oil crisis','Gasoline is suddenly hard to get. There are long lines at every gas station, and prices shoot up.','money'],
 ['c50',1989,1990,null,'The wall comes down','The Berlin Wall has fallen. People who were kept apart for decades hug and cry in the streets.','big'],
 ['c50',1991,1992,['Soviet Union'],'A new country','The Soviet Union has broken apart. Everything you grew up with is suddenly different.','big'],
 ['c50',2000,2000,null,'A new millennium','It is the year 2000! Fireworks go off all around the world.','wonder'],
 ['mod',2016,2016,['Brazil'],'The Olympics in Rio','The Olympics come to Rio de Janeiro. The whole country is buzzing.','wonder'],
 ['mod',2020,2021,null,'The pandemic','A new virus is spreading around the world. Schools and offices close, and everyone stays home for months.','sick'],
 ['mod',2023,2025,null,'Talking computers','Computers that can talk and write like people are suddenly everywhere. Some people are excited, some are nervous.','wonder'],
 ['mod',2008,2009,null,'The money crash','Banks are failing all over the world. Many people lose their jobs and homes.','money'],
 ['mod',2040,2050,null,'People on Mars','In this story\'s future, the first astronauts land on Mars. The whole world watches.','wonder']
];
const HCH={
 wonder:[['Celebrate the news','Amazing!',()=>{bump('happy',4);return['You talk about it with everyone for weeks.']}],['Learn everything about it','So curious',()=>{bump('smarts',3);return['You find out every detail you can. Someday you will tell your grandkids about this.']}]],
 big:[['Talk it over with family','What does it mean?',()=>{bump('fam',3);bump('smarts',1);return['You stay up late talking about how the world is changing.']}],['Just keep living','Life goes on',()=>['Big things are happening, but your days stay mostly the same.']]],
 war:[...[['Help out at home','Do your part',()=>{rbump('nice',3);bump('happy',-2);return[R(['You help gather supplies and look after neighbors whose families are away.','You knit, collect, and carry messages. Everyone pitches in.'])]}]],['Keep your head down','Stay safe',()=>{bump('happy',-3);return['You stay close to home and hope it ends soon.']}],['Volunteer to serve','Be brave',()=>{if(st.age<18)return['You try to sign up, but they say you are far too young. They send you home to help your family.'];bump('health',-6);rbump('pop',3);bump('happy',-4);log('Served during a war.');return['You serve for a long, hard year. You come home tired and changed, but you come home.']}]],
 sick:[['Stay home and stay safe','Careful',()=>{bump('happy',-4);if(pr(.15)){bump('health',-10);return['You catch it anyway, and it is very hard for a while, but you recover.']}return['You stay inside for a long time. It is lonely, but you and your family stay well.']}],['Help the sick','Someone has to',()=>{rbump('nice',5);if(pr(.35)){bump('health',-12);return['You help care for others and fall sick yourself. Slowly, thankfully, you recover.']}return['You bring food and water to those who need it. Somehow you never catch it.']}]],
 famine:[['Share what little you have','Kindness',()=>{bump('coins',-Math.min(3,st.p.coins));rbump('nice',5);bump('health',-3);return['You go hungry some nights, but your neighbors never forget it.']}],['Look after your own family','Family first',()=>{bump('health',-4);bump('fam',3);return['Every meal is small, but you make it through the hard months together.']}]],
 money:[['Tighten your belt','Spend less',()=>{bump('happy',-3);return['No treats, no new clothes. You get by.']}],['Help others who lost everything','Share',()=>{bump('coins',-Math.min(4,st.p.coins));rbump('nice',4);return['You help a neighbor who lost their job. They never forget it.']}]],
 sad:[['Mourn with everyone','Together',()=>{bump('happy',-3);return['The whole town feels it. People are a little kinder to each other for a while.']}],['Read every story about it','Try to understand',()=>{bump('smarts',2);return['You read everything you can find about what happened.']}]]};
const HXEV=HIST.map(([era,a,b,cs,h,txt,kind],i)=>({id:'hx'+i,w:60,once:1,kind:'menu',era:[era],ages:[5,130],ok:()=>st.year>=a&&st.year<=b&&(!cs||cs.includes(cty().n)),h,
 t:()=>{const p=st.p;if(kind==='money'&&p.coins>0){const l=Math.min(p.coins,Math.round(p.coins*.3));p.coins-=l;if(l)D.push([`-${l} Coins`,false])}log(`Lived through: ${h.toLowerCase()}.`);return[`${yr(st.year)}. ${txt}`]},c:()=>HCH[kind]}));
// random disasters, any era
const DIS={storm:{h:'A huge storm',t:()=>`A terrible ${st.p.era==='mod'||st.p.era==='c50'?'storm':'storm'} tears through ${st.p.town}. Roofs fly off and trees crash down.`},flood:{h:'The flood',t:()=>`After days of rain, the river bursts its banks. Water pours into the streets of ${st.p.town}.`},quake:{h:'The ground shakes',t:()=>`An earthquake rattles ${st.p.town}. Dishes smash, walls crack, and everyone runs outside.`},fire:{h:'Fire!',t:()=>`A fire breaks out and spreads through part of ${st.p.town}. The whole town rushes to help.`},drought:{h:'The long drought',t:()=>`It has not rained in months. ${['anc','med'].includes(st.p.era)?'The wells are drying up and the crops are dying.':'Water is rationed and the fields are brown.'}`}};
const DEV=Object.entries(DIS).map(([k,d])=>({id:'dz_'+k,w:1,once:0,ages:[5,120],ok:()=>!st.p.jailT&&st.p.dzY!==st.year,h:d.h,t:()=>{st.p.dzY=st.year;log(`Lived through ${d.h.toLowerCase()}.`);return[d.t()]},
 c:()=>[['Help your neighbors','Everyone together',()=>{rbump('nice',4);bump('health',-2);if(known().length){const n=R(known());fbump(n,6);return[`You and ${n.first} work side by side for days to help everyone. It brings you closer.`]}return['You work for days helping people. The whole town is grateful.']}],['Protect your home','Family first',()=>{const l=Math.min(st.p.coins,ri(2,8));bump('coins',-l);bump('fam',3);return[`Your home is damaged, and fixing it costs ${l} coins. But everyone is safe.`]}],['Get to safety','Run!',()=>{bump('happy',-3);return['You get out just in time. When you come back, things are a mess, but you are all okay.']}]]}));
EV.push(...HXEV,...DEV);for(const e of [...HXEV,...DEV])EVM[e.id]=e;
// show big history as soon as it happens, at the start of the turn
const _bsH=beginSeason;
beginSeason=function(){_bsH();const p=st.p;if(!p||st.age<5)return;const e=HXEV.find(e=>!st.done[e.id]&&e.era.includes(p.era)&&e.ok());if(e)evScene(e.id,{})};
