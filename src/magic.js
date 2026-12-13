// ===== LOOKS LEVELS + STYLES (everyone) and MAGIC (Ancient + Middle Ages only)
// Hooks in by wrapping existing block-level functions, so other files stay untouched.
const isBoy=g=>(g||(st&&st.p&&st.p.g))==='boy';
const lookLevel=(v,g)=>v>=84?(isBoy(g)?'Dashing':'Stunning'):v>=68?(isBoy(g)?'Handsome':'Beautiful'):v>=50?'Good-looking':v>=30?'Average':'Plain';
const STY={
 cute:{n:'Cute',b:'Boyish',d:'soft and friendly, so people trust you and want to protect you'},
 classic:{n:'Classic',d:'the timeless kind of attractive'},
 striking:{n:'Striking',d:'bold features people remember'},
 scarypretty:{n:'Scary pretty',b:'Dangerously handsome',d:'beautiful but a little unsettling, so people are drawn in but nervous',bd:'handsome but a little unsettling, so people are drawn in but nervous'},
 intimidating:{n:'Intimidating',d:'sharp, serious looks that make people keep their distance or do what you say'},
 scary:{n:'Scary',d:'people are startled at first, but true friends see past it'},
 rugged:{n:'Rugged',d:'a tough, outdoorsy look'},
 mysterious:{n:'Mysterious',d:'hard to read, so people get curious'},
 unusual:{n:'Unusual',d:'odd features that make you stand out'}
};
function rollStyle(v){const L=[['classic',22],['cute',14],['striking',12],['rugged',10],['mysterious',10],['unusual',10],['intimidating',8],['scarypretty',v>=55?7:0],['scary',v<60?6:0]];return wp(L)[0]}
const styN=(k,g)=>{const x=STY[k||'classic'];return (isBoy(g)&&x.b)||x.n};
const styD=(k,g)=>{const x=STY[k||'classic'];return (isBoy(g)&&x.bd)||x.d};
const myLook=()=>`${lookLevel(st.p.stats.looks)}, ${styN(st.p.style).toLowerCase()}`;
// first impressions from your looks style, by their personality
function styleReact(n){const s=st.p.style,pp=n.pers,lv=st.p.stats.looks,F=n.first;const has=(...a)=>a.includes(pp);
 if(st.age<3)return[0,''];
 if(s==='cute'){if(has('kind','shy','cheerful','loyal','calm'))return[5,`${F} relaxes right away. Something about your soft, friendly face makes people trust you.`];return[2,'']}
 if(s==='classic'){if(has('showoff','bossy')&&lv>=68)return[-2,`${F} looks you up and down, a little jealous.`];return[2,'']}
 if(s==='striking'){if(has('curious','artsy','dreamy'))return[4,`${F} keeps glancing at you. Your bold features are hard to forget.`];if(has('shy'))return[-2,''];return[1,'']}
 if(s==='scarypretty'){if(has('showoff','dreamy','artsy','curious','rebellious'))return[5,`${F} is drawn to you, even though something about your too-perfect face is a little eerie.`];if(has('shy','calm','honest'))return[-4,`${F} finds you beautiful but unsettling, and stays a step back.`];return[1,'']}
 if(s==='intimidating'){if(has('shy'))return[-6,`${F} gets very quiet around you. Your serious look makes ${P(n).o} nervous.`];if(has('brave','loyal'))return[3,`${F} is not scared off by your sharp looks at all. ${cap(P(n).s)} likes that you look tough.`];if(has('bossy','showoff'))return[-3,`${F} sizes you up, like you might be competition.`];return[-1,'']}
 if(s==='scary'){if(has('kind','loyal','brave'))return[0,`${F} jumps a little when ${P(n).s} first sees you, then smiles. ${cap(P(n).s)} sees past it.`];return[-7,`${F} is startled by your looks at first. It may take time to warm up.`]}
 if(s==='rugged'){if(has('sporty','brave','rebellious'))return[4,`${F} likes your tough, outdoorsy look.`];return[1,'']}
 if(s==='mysterious'){if(has('curious','nosy','dreamy','artsy'))return[5,`${F} is curious about you. You are hard to read, and that is interesting.`];if(has('honest'))return[-2,''];return[1,'']}
 if(s==='unusual'){if(has('artsy','curious','rebellious','dreamy'))return[5,`${F} loves how different you look.`];if(has('moody','bossy','showoff'))return[-4,`${F} stares at your unusual features a bit rudely.`];return[0,'']}
 return[0,'']}

// ===== SPECIES
const SP={
 elf:{n:'elf',a:'an',lv:[70,83],sty:['classic'],life:250,ageless:1,iron:1,
  birth:'The midwife laughs at your tiny ears. "Pointed like little leaves," she says. Your parents think nothing of it.',
  kid:['You can hum any song after hearing it once, and you move so gracefully that the other kids call you "the dancer."','A neighbor says you are the most beautiful child she has ever seen, then frowns, like something about you puzzles her.'],
  late:'Your friends are all shooting up and changing, but you barely seem to age at all. A traveling singer stares at your ears for a long moment.',
  tell:'ears that are slightly too pointed, and a face that never seems to age',tshort:'ears',
  weak:'Iron burns your skin, and you will outlive the humans you love.',
  reveal:'At midsummer you hear music nobody else can hear and follow it into the forest. Tall, shining figures are dancing in a ring of light. One of them turns and smiles at you. "Welcome, little cousin." When you look into a stream on the way home, your ears are clearly pointed.',
  glimpse:'your ears, sharp and pointed, as you sing an old song in a language nobody taught you',
  boost:p=>{p.tal.music=cl(p.tal.music+25,1,99);p.stats.health=cl(p.stats.health+5)},
  pw:[['Play elven music','Music and joy',()=>{skill('music',3);bump('happy',5);return['You play a melody so old and lovely that birds land nearby to listen.']},.05],['Hunt with elven skill','Keen eyes',()=>{skill('sport',2);bump('coins',2);return['Your arrows never miss. You bring home food and sell the extra.']},.06],['Listen to the forest','Old wisdom',()=>{bump('smarts',3);bump('happy',2);return['You sit among the trees for hours. They seem to whisper old secrets to you.']},.02]],
  end:'After centuries, you walk into the forest one last autumn and fade softly away, like a song that ends.'},
 fae:{n:'fae',a:'a',lv:[84,96],sty:['scarypretty','cute'],life:375,ageless:1,iron:1,nolie:1,
  birth:'In the lamplight your eyes seem to shimmer, like light on water. Your mother blinks, and it is gone.',
  kid:['You are curious about absolutely everything, and you learn faster than anyone your age.','Grown-ups keep calling you the prettiest child they have ever seen. One old woman makes a sign against bad luck when you pass.'],
  late:'You try to tell a tiny fib about your chores, and the words simply will not come out. You can bend the truth, but never say a lie.',
  tell:'eyes that shimmer in certain light, and never saying a direct lie',tshort:'shimmering eyes',
  weak:'You cannot tell a direct lie, iron hurts you, and you must keep every promise.',
  reveal:'On your birthday, a tiny voice speaks from the windowsill. A little winged person with eyes just like yours is sitting there. "Took you long enough," it says. "You are one of us. A fae." When you look in the water bowl, your eyes are glowing.',
  glimpse:'your eyes glowing silver and tiny lights dancing around your fingers',
  boost:p=>{p.stats.smarts=ri(72,95);p.tal.words=cl(p.tal.words+15,1,99)},
  pw:[['Cast a little glamour','Look even better',()=>{bump('looks',3);bump('happy',3);return['You weave a glamour over yourself. People can not stop looking at you today.']},.08],['Strike a clever bargain','Fae are great at deals',()=>{bump('coins',3);return['You talk a merchant into a deal so good he only realizes it after you leave. You never said a single lie.']},.05],['Make tiny lights dance','Pure fun',()=>{bump('happy',6);return['You fill your room with little floating lights and watch them twirl.']},.1]],
  end:'After centuries, you step through a door of leaves into the fae lands, and nobody in this world ever sees you again.'},
 dwarf:{n:'dwarf',a:'a',lv:[35,48],sty:['rugged'],life:60,
  birth:'',kid:[],
  late:'You lift a full water barrel that two grown men struggle with. When the light hits your eyes, there are flecks in them the color of stone.',
  tell:'being unusually heavy and strong for your size, with stone-colored flecks in your eyes',tshort:'stone-flecked eyes',
  weak:'You are slow and stubborn, and you feel uneasy far from mountains and stone.',
  reveal:'A wall of rock collapses on a neighbor, and you lift the stones off with your bare hands. Later, deep in the hills, the rock seems to hum when you touch it. A short, broad stranger with a braided beard steps out of a crack in the cliff. "Took your time, didn\'t you? You are a dwarf, youngster. Come and meet your kin."',
  glimpse:'you lifting a fallen beam that four grown people could not move',
  boost:p=>{p.stats.health=cl(p.stats.health+15);p.tal.build=cl(p.tal.build+25,1,99)},
  pw:[['Work the dwarven forge','Craft and sell',()=>{skill('build',3);bump('coins',3);return['You hammer out something so fine that a merchant pays double for it.']},.04],['Explore the deep tunnels','Gems or nothing',()=>{if(pr(.5)){bump('coins',5);return['Deep in the stone you find a vein of glittering gems!']}bump('health',-2);return['You walk the tunnels for hours. Nothing today, but the stone feels like home.']},.03]],
  end:'In your old age, you go back into the mountain halls. Your kin carve your name into the stone so it will last forever.'},
 vampire:{n:'vampire',a:'a',lv:[52,66],sty:['intimidating'],life:350,ageless:1,
  birth:'',kid:[],
  late:'You are pale, you burn in the sun in minutes, and you would rather stay up all night. When you lean over the well, your reflection is strangely blurry.',
  tell:'no clear reflection in mirrors or water, and cold skin',tshort:'pale, cold skin',
  weak:'Sunlight burns you, you must drink from animals now and then, and holy ground makes you weak.',
  reveal:'One night you realize you can see perfectly in the dark and hear a mouse three rooms away. Your teeth feel sharp. A kind, pale stranger finds you at the edge of town. "Do not be frightened. You are one of us, a vampire. We never harm people. We drink only from animals, quick and gentle, and we keep to the night."',
  glimpse:'your eyes shining in the dark and your fangs showing as you come back from the woods',
  boost:p=>{p.stats.smarts=cl(p.stats.smarts+5);p.tal.music=cl(p.tal.music+8,1,99)},
  pw:[['Hunt deer by moonlight','Feed, the gentle way',()=>{st.p.mg.fed=1;bump('health',6);return['You slip into the night woods and drink a little from a deer. It runs off, unharmed. You feel strong again.']},.06],['Use your vampire charm','People like you',()=>{const f=bestFriend();if(f)fbump(f,7);bump('happy',3);return['You turn on the charm. People hang on your every word.']},.05],['Listen with sharp ears','Hear secrets',()=>{bump('smarts',3);return['You hear whispers through walls. You learn a lot about this town.']},.03]],
  end:'After many lifetimes, you choose to watch one final sunrise. It is the most beautiful thing you have ever seen.'},
 merfolk:{n:'merfolk',a:'one of the',lv:[52,66],sty:['unusual'],life:30,
  birth:'You only stop crying when they bathe you. In the water you giggle and splash like a little fish.',
  kid:['You swim before you can walk properly, and you would stay in the water all day if you could.','When you sing, people stop what they are doing to listen.'],
  late:'After a swim you notice faint scale patterns on your arms, like the inside of a shell. They fade when you dry off.',
  tell:'faint scales on your skin when wet, and always smelling a little like the sea',tshort:'faint scale marks',
  weak:'You need to be in the water often, or you get weak, and you are slower on land.',
  reveal:'You slip off the rocks into deep water. Instead of drowning, you breathe. Your legs shimmer and join into a tail. Below you, faces with sea-glass eyes look up and smile. "Welcome home," they sing.',
  glimpse:'shimmering scales on your arms after a swim',
  boost:p=>{p.tal.music=cl(p.tal.music+20,1,99);p.tal.sport=cl(p.tal.sport+15,1,99)},
  pw:[['Swim deep under the water','Stay healthy',()=>{st.p.mg.fed=1;bump('health',6);if(pr(.3)){bump('coins',3);return['You dive deep and come back with a pearl!']}return['You swim through the cool deep water. You feel like yourself again.']},.05],['Sing a merfolk song','Beautiful voice',()=>{skill('music',3);bump('happy',4);return['You sing an old sea song. The water seems to sing with you.']},.05]],
  end:'In your old age, you swim out past the waves one last time and become part of the sea\'s songs.'},
 giant:{n:'half-giant',a:'a',lv:[35,48],sty:['intimidating'],life:5,
  birth:'You are the biggest baby anyone in town has ever seen. The midwife can barely lift you.',
  kid:['You are always the tallest kid by a whole head, and you eat more than your father.','You accidentally break a chair just by sitting on it. Everybody stares.'],
  late:'',
  tell:'being very tall even in human form, and eating huge amounts',tshort:'enormous size',
  weak:'You are clumsy, you eat a lot, which costs money, and you are hard to hide even in human form.',
  reveal:'You grow a whole foot in one season, and one morning you wake up so big your feet stick out of the door. A gentle giant from the hills comes to find you. "Little one," she rumbles, "you have giant blood. Let me show you how to shrink back into human size."',
  glimpse:'you at your full size, taller than the door',
  boost:p=>{p.stats.health=cl(p.stats.health+15);p.tal.sport=cl(p.tal.sport+20,1,99)},
  pw:[['Help with heavy work','Strong helper',()=>{bump('coins',3);rbump('nice',3);return['You carry beams and boulders like they are sticks. The whole village is grateful.']},.06],['Stand guard for the village','Protector',()=>{rbump('nice',2);bump('fam',3);bump('happy',3);return['You watch over the village. Kids follow you around like you are a hero.']},.05]],
  end:'When you pass, the whole village comes. The kids you protected, now old themselves, tell stories about the gentle giant.'},
 dryad:{n:'dryad',a:'a',lv:[70,83],sty:['classic'],life:180,ageless:1,
  birth:'The week you are born, the plant by the window bursts into flower, even though it is the wrong time of year.',
  kid:['Everything you plant grows twice as fast. Your mother jokes you have magic hands.','Wild animals walk right up to you. A fawn follows you halfway home.','There is a hint of green in your hair when the sun hits it.'],
  late:'',
  tell:'plants growing wherever you stay a while, and a hint of green in your hair',tshort:'green-tinted hair',
  weak:'You are tied to your home tree, and you get sick if it is harmed or you go too far from it.',
  reveal:'During a storm, lightning strikes near the old tree by your home, and you feel it like a pain in your own chest. You run to it and put your hands on its bark, and leaves sprout in your hair. A woman with skin like birch bark steps out of the trunk. "You are a dryad, child. This tree is part of you now, and you are part of it."',
  glimpse:'leaves sprouting in your hair as you talk to a tree',
  boost:p=>{p.tal.art=cl(p.tal.art+15,1,99)},
  pw:[['Tend your home tree','Stay healthy',()=>{st.p.mg.fed=1;bump('health',5);bump('happy',3);return['You sit with your tree. Its leaves rustle happily, and you feel strong.']},.03],['Make the fields grow','Help everyone',()=>{bump('coins',2);bump('fam',4);rbump('nice',2);return['You walk through the fields at dawn. By noon, the crops are taller than anyone has seen.']},.07]],
  end:'In the end, you go to your tree and rest your back against it. You become part of it, and it blooms every spring for a hundred years.'},
 demon:{n:'demon-touched',a:'a',lv:[35,48],sty:['intimidating'],life:15,
  birth:'',kid:[],
  late:'When you get angry, your eyes flash red for a second, and the air around you turns warm. Your little brother swears he saw it.',
  tell:'eyes flashing red and the air getting warm when you feel something strongly',tshort:'eyes',
  weak:'Small horns or red eyes show when your feelings run high, and holy places hurt you.',
  reveal:'During a terrible argument, heat rushes through you. The candle flames jump high, your eyes blaze red, and two small horns push up through your hair. Later, a calm stranger with ember-colored eyes finds you. "You are demon-touched. It does not make you evil. What you do with it is up to you."',
  glimpse:'your eyes flashing red and small horns pushing through your hair',
  boost:p=>{p.tal.words=cl(p.tal.words+20,1,99);p.stats.happy=cl(p.stats.happy-5)},
  pw:[['Play with fire tricks','Risky but fun',()=>{bump('happy',6);return['You make little flames dance on your fingertips. It never burns you.']},.1],['Read someone\'s secrets','Know what they hide',()=>{bump('smarts',3);return['You look into a merchant\'s eyes and just know what he is hiding.']},.05],['Talk someone into something','Very persuasive',()=>{bump('coins',3);return['Somehow, everyone agrees with you today.']},.05]],
  end:'When your time comes, it is with friends who knew exactly what you were and loved you anyway.'},
 angel:{n:'angel-touched',a:'an',lv:[70,83],sty:['classic'],life:15,
  birth:'The family pet curls up beside your cradle and goes perfectly calm. It never leaves your side.',
  kid:['Upset animals calm down the moment you come near.','You are so kind that even grumpy grown-ups soften around you. People trust you right away.'],
  late:'In the dark, your skin gives off the faintest golden glow. Your sibling thinks it is a dream.',
  tell:'a faint glow in the dark, and animals calming down around you',tshort:'faint glow',
  weak:'You must stay honest and kind or lose your power, and other magical beings may distrust you.',
  reveal:'A friend falls from a tree and lies very still. You kneel beside them, and your hands fill with warm golden light. The cut closes and they open their eyes. That night, a gentle voice speaks in a dream: "You are angel-touched. Use the light well."',
  glimpse:'a soft golden glow around you as you heal a hurt bird',
  boost:p=>{p.tal.music=cl(p.tal.music+10,1,99);p.stats.happy=cl(p.stats.happy+5)},
  pw:[['Heal someone with light','Kind, and noticed',()=>{if(st.p.mg.dim)return['You try, but the light only flickers. You have not been very kind lately.'];rbump('nice',5);bump('happy',4);bump('fam',2);return['You heal a sick neighbor with warm light. They cry and thank you over and over.']},.1],['Sense the truth','Spot lies',()=>{bump('smarts',3);return['You can feel when someone is lying, like a cold breeze.']},.02]],
  end:'At the very end, people say the room fills with gentle light. Everyone there feels calm.'},
 aracinia:{n:'Aracinia',a:'an',lv:[70,83],sty:['mysterious'],life:400,ageless:1,
  birth:'In certain light, your newborn eyes have the faintest red shine. Your mother decides it must be the candle.',
  kid:['You climb everything: trees, walls, the roof. You never fall, and spiders never bother you, not even once.','You can see in the dark better than the cat. Your eyes seem to catch a slight red hue at night.','You are patient and clever, and you can sit and watch something for hours without moving.'],
  late:'Your irises have grown unusually large, so your eyes look deep and dark, with a red hue when the light hits them. Small tremors in the ground tell you who is coming before you see them.',
  tell:'very large irises with a slight red hue',tshort:'unusually large irises',
  weak:'Fire is very dangerous to you, bright open spaces drain your energy, and most people are terrified of spiders, so being found out is frightening.',
  reveal:'One night, a terrible storm traps a little child on a cliff ledge. Without thinking, you leap, and your body changes. You become long and serpent-like, covered in scales from black to deep red, with eight fully red eyes, horns with a web strung between them, and great wings like spider legs joined by shining threads. Silk streams from the two spikes on your tail, and you lower the child safely to the ground. An ancient voice hums through the threads: "You are Aracinia. The rarest of us. Be gentle with your strength."',
  glimpse:'your long, black-to-red scaled body, eight red eyes, and wings like spider legs strung with shining silk',
  boost:p=>{p.stats.smarts=cl(p.stats.smarts+8);p.tal.art=cl(p.tal.art+15,1,99);p.tal.build=cl(p.tal.build+10,1,99)},
  pw:[['Spin magical silk','Weave and sell',()=>{skill('art',2);bump('coins',4);heat(3);if(pr(.3)){heat(5);return['You spin silk finer than anything in the market. A tailor pays a small fortune for one bolt.','But people start asking where such strange silk comes from. Word travels, and hunters listen.']}return['You spin silk finer than anything in the market. A tailor pays a small fortune for one bolt.','Still, silk this fine gets noticed. Hunter danger creeps up a little.']},.05],['Feel the vibrations','Nobody can sneak up on you',()=>{heat(-5);bump('smarts',2);return['You lay your hand on the ground and feel every footstep in town. You know exactly who is near, and who is watching.']},.02],['Glide on your web-wings','At night, in true form',()=>{bump('happy',7);return['You glide over the sleeping town on your great silk-strung wings. It is the most free you have ever felt.']},.1],['Protect someone with your venom','Only when you must',()=>{rbump('nice',3);bump('fam',2);return['A wild animal corners a neighbor. You show a flash of fang and one warning drop of your venom, and it runs away. You never have to use it.']},.08]],
  end:'At the very end of your many centuries, you spin a cocoon of shining silk in a quiet place. People say that on still nights, you can see threads glimmering in the moonlight.'},
 wechuge:{n:'wechuge',a:'a',lv:[52,66],sty:['intimidating','scary'],life:40,
  birth:'Your parents notice you never seem to feel the cold. You sleep happily with the blankets kicked off in the middle of winter.',
  kid:['Animals keep their distance from you. Even the family pet watches you from across the room.','You keep dreaming about a giant animal walking through the snow, and in the dream, it feels like you.','Other kids say your stare is a little unsettling, even when you are just thinking.'],
  late:'When you get angry, your eyes flash pale for a moment, and your hands go icy cold. A friend who touches your arm jumps back.',
  tell:'icy hands, and eyes that flash pale when you are angry',tshort:'icy hands',
  weak:'A wild spirit lives inside you. Anger, hunger, cold nights and breaking rules make it stronger, and if it gets too strong it takes over. Animals avoid you, hunters see you as the most dangerous kind, and summer heat drains you.',
  reveal:'On the coldest night of winter, you walk out into the snow and do not feel cold at all. Your body grows taller and stronger, your skin turns frost-pale, and your eyes start to glow. Shadows of antlers rise above your head. An old voice speaks from the trees: "You carry the wechuge spirit, from the old stories of the north. It is strong, and it is wild. You must learn to keep it calm."',
  glimpse:'you at your true size, frost-pale and glowing-eyed, with antlers rising from your head',
  boost:p=>{p.stats.health=cl(p.stats.health+12);p.tal.sport=cl(p.tal.sport+15,1,99)},
  pw:[['Use your great strength','Hard work and protecting',()=>{bump('coins',3);rbump('nice',2);return['You lift what nobody else can. A family whose cart got stuck in the mud thanks you over and over.']},.07],['Walk out into the cold night','Calm the spirit',()=>{spirit(-12);bump('happy',3);return['You walk through the cold dark for hours. The cold never hurts you, and the wild spirit inside you settles down.']},.04],['Eat a huge meal and rest','Keep the hunger away',()=>{spirit(-15);bump('health',3);if(st.p.coins>0)bump('coins',-1);return['You eat until you are full and sleep a long, deep sleep. The hunger inside goes quiet.']},.01]],
  end:'At the very end, you walk out into the snow one last time. People say that on the coldest nights, they can see a tall shape with antlers watching over the town.'}
};
const SPK=Object.keys(SP);
const TL=k=>typeof tlv==='function'?tlv(k):0;
const REVAGE={fae:[11,13],dryad:[11,13],merfolk:[12,14],dwarf:[13,15],giant:[13,15],demon:[13,16],elf:[14,17],angel:[14,17],vampire:[15,17],wechuge:[15,17],aracinia:[13,15]};
const revAge=()=>REVAGE[mg().sp]||[13,16];
const MAGIC_ERAS=['anc','med','mod'];
const MOD=()=>st.p&&st.p.era==='mod';
const mg=()=>st.p&&st.p.mg;
const spec=()=>mg()&&mg().sp?SP[mg().sp]:null;
const spKnown=()=>!!(spec()&&mg().known);
const hasGift=()=>!!(mg()&&Object.keys(mg().gifts||{}).length);
const spA=k=>`${SP[k].a} ${SP[k].n}`;
const lifeBonus=()=>{const m=mg();if(!m)return 0;return (m.sp?SP[m.sp].life:0)+(m.lifeMod||0)};
const ageless=()=>!!(spec()&&spec().ageless&&st.age>=25);
const nxt=()=>({t:'Continue',s:st.yearly?'On to the next year':'On to the next season',a:'next',m:1});
function spirit(v){const m=mg();if(!m||m.sp!=='wechuge'||!v)return;m.spirit=cl((m.spirit||0)+v)}
function newMg(){return{sp:null,how:'',known:0,world:0,deals:[],gifts:{},curse:null,heat:0,clues:[],fed:0,visits:0,job:null,famKnows:0,escapes:0,lifeMod:0,caught:0,curses:0}}
function heat(v){const m=mg();if(!m||!v)return;if(v>0)v=Math.round(v*(st.p.era==='med'?1.3:1)*(['wechuge','aracinia'].includes(m.sp)&&m.known?1.4:1));m.heat=cl((+m.heat||0)+v);D.push([`Hunter danger ${v>0?'+':''}${v}`,v<0])}
function setSpecies(p,k,how){const s=SP[k],m=p.mg;m.sp=k;m.how=how;p.style=R(s.sty);
 if(how==='born'){p.stats.looks=ri(...s.lv);s.boost(p)}
 else{if(p.stats.looks<s.lv[0])p.stats.looks=s.lv[0]+ri(0,4);if(k==='fae')p.stats.smarts=Math.max(p.stats.smarts,72);m.known=1}}

// ===== hooks into character creation
const _rollLife=rollLife;
rollLife=function(f){const p=_rollLife(f);p.style=rollStyle(p.stats.looks);p.mg=null;
 if(MAGIC_ERAS.includes(p.era)&&f.magic!=='off'){p.mg=newMg();const often=f.magic==='often';if(pr(p.cls==='rich'?(often?.03:.005):(often?.33:.05)))setSpecies(p,R(SPK),'born')}
 return p};
const _makeNPC=makeNPC;
makeNPC=function(kind){const n=_makeNPC(kind);n.style=rollStyle(n.looks);if(mg()&&MAGIC_ERAS.includes(st.p.era)&&pr(.1)){const k=R(SPK);n.sp=k;n.secret=1;n.looks=ri(...SP[k].lv);n.style=R(SP[k].sty)}return n};
const _looksWord=looksWord;
looksWord=function(v){if(!st.p||!st.p.style)return _looksWord(v);return `${lookLevel(v).toLowerCase()}, with a ${styN(st.p.style).toLowerCase()} look: ${styD(st.p.style)}`};
const _ensure=ensure;
ensure=function(){_ensure();const p=st.p;if(!p)return;if(!p.style)p.style=rollStyle(p.stats.looks);if(p.mg===undefined)p.mg=MAGIC_ERAS.includes(p.era)?newMg():null};
const _impression=impression;
impression=function(n){const r=_impression(n);const sr=styleReact(n);r.s+=sr[0];if(sr[1])r.notes.push(sr[1]);
 const m=mg();
 if(m&&n.sp&&m.sp&&m.known){r.s+=n.sp===m.sp?8:3;r.notes.push(n.sp===m.sp?`${n.first} gives you a knowing look. One ${SP[m.sp].n} can always spot another.`:`${n.first} can tell you are not quite human either.`)}
 else if(spKnown()&&!n.sp&&!n.kn&&!n.susChk){n.susChk=1;const sharp=(n.pers==='nosy'?.5:n.pers==='curious'?.38:.13)*(m.sp==='giant'?1.6:1);if(pr(sharp)){n.sus=1;m.heat=cl(m.heat+3);r.notes.push(`${n.first} stares a little too long at your ${spec().tshort}. You quickly look away.`)}}
 if(m&&m.sp==='wechuge'&&!n.kn&&st.age>=5){if(['brave','rebellious','curious'].includes(n.pers)||n.open>=70){r.s+=3;r.notes.push(`${n.first} seems drawn to you. There is something wild about you, and ${P(n).s} thinks it is cool.`)}else{r.s-=5;if(['shy','calm','moody'].includes(n.pers)||n.open<35)r.notes.push(`${n.first} feels something is a little off about you, and keeps ${P(n).p} distance.`)}}
 if(m&&m.sp==='wechuge'&&m.known&&n.sp){if(['elf','dryad'].includes(n.sp)){r.s-=4;r.notes.push(`${n.first} is wary of the wild spirit in you.`)}else if(['dwarf','giant'].includes(n.sp))r.s+=4;else if(n.sp==='fae')r.notes.push(`${n.first} seems amused by you.`)}
 r.s=cl(r.s,5,60);return r};
const _newRival=newRival;
newRival=function(w){const n=_newRival(w);if(pr(.4))n.pers=R(['showoff','nosy','moody','shy','kind']);return n};
// looks label on the meter
const _meter=meter;
meter=function(l,v){if(l==='Looks'&&st.p&&st.scr==='play')l=`Looks · ${lookLevel(v)}`;return _meter(l,v)};
// creator: magic setting for Ancient and Middle Ages
const _renderCreate=renderCreate;
renderCreate=function(){_renderCreate();const f=st.form;if(MAGIC_ERAS.includes(f.era)&&$('err'))$('err').insertAdjacentHTML('beforebegin',`<div class="fld"><span class="lab">Settings: magic and hidden beings</span><div class="opts">${opt('magic','on',f.magic||'on','Rare','About 1 in 20 kids are born secretly magical. You can still meet the fae or find a hidden world.')}${opt('magic','often',f.magic||'on','Often','About 1 in 3 kids are born secretly magical (rich kids still rarely).')}${opt('magic','off',f.magic||'on','Off','A normal life with no magic.')}</div></div>`)};
// birth sign
const _babyScene=babyScene;
babyScene=function(){_babyScene();const s=spec();if(st.age===0&&s&&s.birth&&st.sc){st.sc.t.push(s.birth);mg().clues.push(s.birth)}};
// activities
function magicActs(){const m=mg(),o=[];if(!m)return o;
 if(spKnown()&&st.age>=10)o.push({t:`Use your ${spec().n} gifts`,s:'Powers, but be careful',a:'mgPow'});
 if(hasGift())o.push({t:'Use your fae magic',s:Object.keys(m.gifts).map(k=>GIFT[k].n).join(', '),a:'mgSpell'});
 if(m.world)o.push({t:'Visit the hidden world',s:'The secret magical society',a:'mgWorld'});
 if(ageless()&&st.yearly&&st.age>=50)o.push({t:'Let the decades pass',s:'Ten years go by. You stay the same',a:'mgDecade'});
 return o}
const _actList=actList;
actList=function(){const o=_actList();const x=magicActs();if(x.length)o.splice(Math.max(0,o.length-1),0,...x);return o};
// holy ground
const _do=A.do;
A.do=function(k){_do(k);if(k==='worship'&&spKnown()&&['vampire','demon'].includes(mg().sp)){bump('health',-3);if(st.sc)st.sc.t.push('Being on holy ground makes your skin prickle and your head ache. You hide it as best you can.')}};
// forced teen reveal
const _next=A.next;
A.next=function(){const m=mg();if(m&&m.sp&&!m.known&&!st.done.m_reveal&&(st.age>revAge()[1]||(st.age===revAge()[1]&&st.season>=2))){evScene('m_reveal',null);return}_next()};
// kids inherit
const _newKid=A.newKid;
A.newKid=function(adopt){const r=_newKid(adopt);const p=st.p,k=p.kids[p.kids.length-1],sp=partner();if(!adopt&&k){const a=mg()&&mg().sp,b=sp&&sp.sp;if(a&&b)k.sp=R([a,b]);else if(a&&pr(.75))k.sp=a;else if(b&&pr(.75))k.sp=b;if(k.sp)log(`${k.n} was born with ${SP[k.sp].n} blood.`)}return r};

// ===== yearly magic upkeep
const _newYear=newYear;
newYear=function(){_newYear();try{magicYear()}catch(e){console.error(e)}};
function magicYear(){const p=st.p,m=mg();if(!m)return;const t=[];
 if(m.heat>0)m.heat=Math.max(0,m.heat-4);
 if(spKnown()&&st.age>=13){const k=m.sp;
  if((k==='vampire'||k==='merfolk')&&!m.fed){bump('health',-5);t.push(k==='vampire'?'You did not feed this past year, and you feel weak and dizzy. You need to hunt animals by moonlight.':'You spent too long away from deep water, and you feel weak. You need a long swim.')}
  if(k==='dryad'){if(!m.fed){bump('health',-3);t.push('You did not spend enough time with your home tree, and you feel a little wilted.')}if(m.moved){bump('health',-4);t.push('You are far from your home tree now, and you ache for it.')}}
  if(k==='dwarf'&&m.moved)t.push('You feel uneasy so far from the mountains and the stone.');
  if(k==='giant'&&p.coins>0){p.coins--;t.push('You eat as much as three people. Food cost you an extra coin this year.')}
  if(k==='angel'){const was=m.dim;m.dim=p.repu&&p.repu.trouble>=45?1:0;if(m.dim&&!was)t.push('Your glow has gone dim. Your angel light fades when you are not honest and kind.');if(!m.dim&&was)t.push('Your glow is back. Being kind brings your light back.')}
  m.fed=0}
 if(m.curse){const c=CURSE[m.curse.k];bump('happy',-3);if(c.coins&&p.coins>0)p.coins--;m.curse.y--;if(m.curse.y<=0){t.push('Your fae curse finally wears off. What a relief!');log('A fae curse wore off.');m.curse=null}else t.push(`The fae curse is still on you: ${c.t.toLowerCase()}`)}
 // long-lived: humans around you grow old
 if(lifeBonus()>=30&&st.adult&&st.age>LIFE[p.era]-6){for(const n of known())if(!n.sp&&pr(.12)){n.dead=1;log(`Your old friend ${n.n} passed away.`);t.push(`Your old friend ${n.n} has passed away of old age. ${ageless()?'You still look as young as the day you met.':'You have outlived so many people.'}`);break}}
 // human children grow old while you do not
 if(lifeBonus()>=30){for(const k of p.kids||[]){const ka=st.age-k.b;if(!k.dead&&(!k.sp||SP[k.sp].life<30)&&ka>LIFE[p.era]-6&&pr(.15)){k.dead=1;k.out=1;bump('happy',-10);log(`Said goodbye to ${k.n}, who passed away of old age at ${ka}.`);t.push(`${k.n} has grown very old. One quiet evening, with you holding ${k.g==='girl'?'her':'his'} hand, ${k.g==='girl'?'she':'he'} passes away peacefully at ${ka}. You remember the baby you held all those years ago. You still look younger than ${k.g==='girl'?'she':'he'} ever did as a grown-up.`)}}}
 // kids with magic
 for(const k of p.kids||[])if(k.sp&&st.age-k.b===11&&!k.spShown){k.spShown=1;t.push(`${k.n} is showing the first signs of ${SP[k.sp].n} blood. You know exactly what is happening, and you help ${k.g==='girl'?'her':'him'} through it.`)}
 if(t.length&&st.age>=5){st.msg=(st.msg||[]).concat(t)}}
// old age: species lifespans, never aging
const _oldAgeYear=oldAgeYear;
oldAgeYear=function(t){const b=lifeBonus(),p=st.p;const h0=p.stats.health,l0=p.stats.looks,d0=D.length,dead0=st.dead;
 const allK=p.kids;if(allK)p.kids=allK.filter(k=>!k.dead);try{_oldAgeYear(t)}finally{if(allK){const nw=(p.kids||[]).filter(k=>!allK.includes(k));p.kids=allK.concat(nw)}}
 if(ageless()){if(p.stats.health<h0)p.stats.health=h0;if(p.stats.looks<l0)p.stats.looks=l0;D=D.filter((x,i)=>i<d0||!(/Health|Looks/.test(x[0])&&!x[1]))}
 if(b&&!dead0){st.dead=null;const e=p.era,L=LIFE[e]+b+(p.stats.health-50)/4+(p.cls==='rich'?3:p.cls==='poor'?-3:0),over=st.age-(L-12);
  if(st.age>=40&&over>0&&pr(Math.min(.6,over/40+(p.stats.health<20?.15:0))))st.dead=spec()&&b>=30?spec().end:R([`At ${st.age}, after a short illness, your time comes peacefully.`,`At ${st.age}, surrounded by the people you love, you close your eyes for the last time.`]);
  if(!st.dead&&st.age>=105+Math.max(0,b))st.dead=spec()?spec().end:`At ${st.age}, after an incredibly long life, you close your eyes for the last time.`}};
if(EVM.o_partnerdies){const _ok=EVM.o_partnerdies.ok;EVM.o_partnerdies.ok=()=>_ok()&&!(partner().sp&&SP[partner().sp].life>=150)}
if(EVM.x_jealous){const _ok=EVM.x_jealous.ok;EVM.x_jealous.ok=()=>_ok()||((st.p.stats.looks>=84||st.p.style==='scarypretty')&&rivals().length<3)}

// ===== fae gifts, prices and curses
const GIFT={fire:{n:'Fire lighting',d:'Light fires with a snap'},mend:{n:'Mending',d:'Fix broken things'},calm:{n:'Animal calming',d:'Calm any animal'},find:{n:'Finding',d:'Find lost things'},grow:{n:'Plant growing',d:'Make plants grow'}};
const PRICE={memory:'A memory',name:'Your real name',year:'Years of your life',favor:'Owe the fae a favor',nolie:'Never tell a lie'};
const CURSE={birdsong:{t:'Your voice comes out as birdsong whenever you are nervous.'},wilt:{t:'Flowers wilt whenever you walk past.'},luck:{t:'Coins slip through your fingers. Bad luck follows you.',coins:1},sneeze:{t:'You sneeze glitter at the worst possible moments.'},cold:{t:'You are always a little bit cold, even by the fire.'}};
function curse(why){const m0=mg();if(m0&&!m0.sp&&pr(.1)){setSpecies(st.p,'wechuge','deal');m0.spirit=25;m0.curses++;log(`Was turned into a wechuge for ${why}.`);D.push(['Fae punishment!',false]);return 'The fae\'s eyes go cold. "For breaking a deal, you get something worse than a curse." Frost races over your skin, and a wild, hungry spirit wakes inside you. You are now a wechuge. Only another fae deal could ever undo it.'}const m=mg(),k=R(Object.keys(CURSE));m.curse={k,y:3};m.curses++;log(`Was cursed by the fae for ${why}.`);D.push(['Fae curse!',false]);return `The air goes cold. "A deal is a deal," a voice hisses. You have been cursed: ${CURSE[k].t.toLowerCase()} It will last a few years, unless the fae lift it.`}
function faeLook(){return R(['a tiny winged person no bigger than your hand, with eyes like dewdrops','a tall, beautiful stranger with leaves woven in their hair and a smile that is a little too wide','a fox that speaks in a soft, silvery voice'])}
Object.assign(A,{
 fdOffer(src){const m=mg(),c=[];st.fd={src};const n=m.deals.length;
  for(const k of Object.keys(GIFT))c.push({t:m.gifts[k]?`Make your ${GIFT[k].n.toLowerCase()} stronger`:GIFT[k].n,s:m.gifts[k]?`Level ${m.gifts[k]} to ${m.gifts[k]+1}`:GIFT[k].d,a:'fdGift',d:k});
  c.push({t:'Say no, politely',s:'Walk away while you can',a:'fdNo'});
  scene('A fae deal',[`"I can give you a little magic," the fae says. "${n?'More, since you have dealt with us before. But the price grows each time.':'Just a small thing. For a small price.'}" What do you ask for?`],c)},
 fdNo(){const t=['"Another time, perhaps," says the fae, and is gone like a blown-out candle.'];if(st.fd&&st.fd.src==='world')afterAct('The fae glade',t);else scene('A fae deal',t,[nxt()])},
 fdGift(k){st.fd.g=k;const m=mg(),n=m.deals.length+1+(st.fd.big||0);const c=[];
  c.push({t:PRICE.memory,s:n>2?'A precious one':'A small, happy one',a:'fdPrice',d:'memory'});
  if(!m.named)c.push({t:PRICE.name,s:'They could call on you one day',a:'fdPrice',d:'name'});
  c.push({t:`${n*2} years of your life`,s:'You will not live as long',a:'fdPrice',d:'year'});
  if(m.favor!==1)c.push({t:PRICE.favor,s:'You must say yes when they ask',a:'fdPrice',d:'favor'});
  if(m.nolie!==1&&!(spec()&&spec().nolie))c.push({t:PRICE.nolie,s:'Break it and be cursed',a:'fdPrice',d:'nolie'});
  c.push({t:'Change your mind',s:'Walk away with nothing, and owe nothing',a:'fdNo'});
  scene('Name your price',[`"${GIFT[k]?GIFT[k].n:SP[k]?'Becoming '+spA(k):'Becoming human again'}? Easily done," says the fae. "Now, what will you give me?"`],c)},
 fdPrice(k){const m=mg(),fd=st.fd,n=m.deals.length+1+(fd.big||0),t=[];
  if(k==='memory'){bump('happy',-3*n);bump('smarts',-n);const f=bestFriend();if(f&&n>2)fbump(f,-6);t.push(`The fae plucks a memory out of you like a flower. You will never remember ${R(['your first birthday','the smell of your grandmother\'s kitchen','the day you learned to swim','your favorite song'])} again.`)}
  if(k==='name'){m.named=1;t.push('You whisper your real name. The fae smiles and tucks it away. "I will keep it safe," it says. You are not sure it means that kindly.')}
  if(k==='year'){m.lifeMod=(m.lifeMod||0)-n*2;bump('health',-2);t.push(`You feel ${n*2} years drain away, like sand through your fingers. You will not live quite as long now.`)}
  if(k==='favor'){m.favor=1;t.push('"One day I will ask you for something," the fae says. "And you will say yes." You shake on it. Its hand is cold as a stream.')}
  if(k==='nolie'){m.nolie=1;t.push('"From now on, no lies. Not one." The fae taps your lips. If you ever lie, it will know.')}
  m.deals.push({g:fd.g,p:k,a:st.age});
  if(fd.g==='human'){const old=m.sp;m.sp=null;m.how='';m.known=0;st.p.style=rollStyle(st.p.stats.looks);t.push(`Then the fae breathes on you, and the ${SP[old].n} magic drains away. You are fully human again.`);log(`Became fully human again through a fae deal.`)}
  else if(SP[fd.g]){setSpecies(st.p,fd.g,'deal');t.push(`Then the fae sprinkles silver dust over you. Your body tingles and changes. You are now ${spA(fd.g)}! ${SP[fd.g].weak}`);log(`Became ${spA(fd.g)} through a fae deal.`);bump('happy',6)}
  else if(!m.sp&&pr(.03+(m.deals.length>=4?.07:0))){setSpecies(st.p,'wechuge','deal');m.spirit=20;t.push('But something goes wrong. The magic turns cold and wild, and frost spreads up your arms. The fae steps back, eyes wide. "That was not supposed to happen." A wild spirit has woken inside you. You are now a wechuge.');log('A fae deal backfired and made you a wechuge.');bump('happy',-4)}
  else{m.gifts[fd.g]=(m.gifts[fd.g]||0)+1;t.push(`Then the fae touches your hand, and magic fizzes up your arm. You now have the gift of ${GIFT[fd.g].n.toLowerCase()}${m.gifts[fd.g]>1?`, level ${m.gifts[fd.g]}`:''}!`);log(`Made a fae deal for ${GIFT[fd.g].n.toLowerCase()}, paying with ${PRICE[k].toLowerCase()}.`)}
  D.push(['Fae deal made',true]);
  if(fd.src==='world')afterAct('The fae glade',t);else scene('A fae deal',t,[nxt()]);st.fd=null},
 // ---- use magic
 mgSpell(){const m=mg(),c=Object.keys(m.gifts).map(k=>({t:GIFT[k].n,s:`Level ${m.gifts[k]}`,a:'mgCast',d:k}));c.push({t:'Back',s:'Pick something else',a:'menu'});scene('Fae magic',['Which magic do you want to use?'],c)},
 mgCast(k){const m=mg(),L=m.gifts[k],t=[];st.energy--;
  if(k==='fire'){bump('health',2*L);bump('fam',2);t.push(st.season===3?'You snap your fingers and a warm fire leaps up in the hearth. The whole family gathers around it.':'You light the cooking fire with a snap. Your family never runs out of warmth.')}
  if(k==='mend'){bump('coins',L+1);t.push('You mend broken pots, torn cloth and cracked tools. Neighbors pay you a little for it.')}
  if(k==='calm'){bump('happy',3);bump('fam',2);t.push(st.p.pet?`${st.p.pet.n} sleeps peacefully on your lap, and a wild horse in the field walks over to nuzzle you.`:'A wild horse in the field walks over and nuzzles you. Animals adore you.')}
  if(k==='find'){if(pr(.5)){bump('coins',L+ri(0,2));t.push('Your magic tugs you toward a lost coin purse buried under leaves.')}else{const f=bestFriend();if(f)fbump(f,5);t.push(f?`${f.first} lost something precious. You find it in minutes. ${cap(P(f).s)} hugs you.`:'You find a neighbor\'s lost ring. They are so grateful.')}}
  if(k==='grow'){bump('coins',L);bump('fam',3);rbump('nice',2);t.push('You whisper to the garden. By morning, the vegetables are huge.')}
  if(pr(MOD()?.12:.08)){heat(6);t.push(MOD()?'You notice a phone pointed your way. Did someone just film that?':'You have a funny feeling someone might have seen you.')}
  afterAct(GIFT[k].n,t)},
 mgPow(){const s=spec(),c=s.pw.map((x,i)=>({t:x[0],s:x[1],a:'mgDo',d:i}));c.push({t:'Practice hiding your tell',s:'Lower hunter danger',a:'mgDo',d:-1});c.push({t:'Back',s:'Pick something else',a:'menu'});
  scene(`Your ${s.n} gifts`,[`In human form, your tell is ${s.tell}. ${s.weak}`],c)},
 mgDo(i){const s=spec();st.energy--;let t;
  if(i<0){heat(-8);bump('happy',-1);t=['You practice in the mirror for hours, hiding every little sign. You are getting good at passing for human.']}
  else{t=s.pw[i][2]();const pub=/Protect|Heal|Save|Rescue|Scare|Defend|guard/i.test(s.pw[i][0]);if(pub){heat(3);t.push(MOD()?'People saw that. Somebody probably got it on their phone.':'People saw that. Stories like this spread.')}if(pr(s.pw[i][3]*(mg().sp==='giant'?1.5:1)*(pub&&MOD()?3:1))){heat(8);t.push(MOD()?'Was that a security camera? You pull up your hood and hurry home.':'Someone may have seen something strange. You hurry home.')}}
  afterAct(`Your ${s.n} gifts`,t)},
 mgDecade(){const acc=[];const d0=D.length;for(let i=0;i<9;i++){st.age++;st.year++;newYear();acc.push(...(st.msg||[]));st.msg=null;if(st.dead)break}
  D=[];log(`Let ten years pass.`);if(st.dead){A.dieScene();return}A.nextYear();if(st.sc)st.sc.t.splice(0,0,'Ten years slip by like a dream. The world changes around you, but you do not.',...acc.slice(-6))},
 // ---- hidden world
 mgWorld(){const m=mg(),p=st.p,c=[];
  c.push({t:'Wander the night market',s:'Strange and wonderful things',a:'mgW',d:'market'});
  if(p.coins>=3)c.push({t:'Buy a hiding charm',s:'3 coins, lowers hunter danger. No energy',a:'mgW',d:'charm'});
  c.push(m.job?{t:`Work as a ${m.job}`,s:'Your secret job',a:'mgW',d:'job'}:{t:'Ask the council for a secret job',s:'Earn coins in the hidden world',a:'mgW',d:'jobAsk'});
  c.push({t:'Meet the hidden folk',s:'Make friends, maybe more',a:'mgW',d:'meet'});
  if(spKnown())c.push({t:'Let your true form out',s:'Be yourself for once',a:'mgW',d:'true'});
  c.push({t:'Visit the fae glade',s:'Deals, changes and curses',a:'mgGlade'});
  if(!m.sp&&st.age>=16&&m.visits>=2)c.push({t:'Ask about the Rite of Change',s:'Become something new, forever',a:'mgRite'});
  c.push({t:'Back',s:'Go back to the normal world',a:'menu'});
  scene('The hidden world',[MOD()?R(['Behind the unmarked subway door is a whole hidden city. Floating lanterns, a dwarf-run coffee shop, and a group chat only magical people can see.','The pop-up night market is packed. An elf sells enchanted phone charms and a fae is giving tarot readings that are a little too accurate.','In the hidden world, phones show a secret map nobody else can see.']):R(['Behind the hidden door, lanterns float in the air and the streets are full of creatures from old stories.','The hidden world hums with magic. An elf sells starlight in jars, and a dwarf argues with a talking crow.','You slip into the hidden world. Nobody here cares if you are rich or poor, only whether you can keep a secret.'])],c)},
 mgW(k){const m=mg(),p=st.p,t=[];
  if(k==='charm'){bump('coins',-3);heat(-15);t.push('A hunched old woman hangs a little stone charm around your neck. "Hunters will look right past you," she says.');scene('The night market',t,[{t:'Back to the hidden world',s:'Keep exploring',a:'mgWorld'},{t:'Go home',s:'Pick something else',a:'menu'}]);return}
  st.energy--;m.visits++;
  if(k==='market'){bump('happy',4);bump('smarts',1);t.push(R(['You see a mermaid selling songs in seashells, and a dwarf polishing a sword that hums.','A fae child sells you a candy that tastes like your happiest day.','You watch a half-giant juggling barrels while the crowd cheers.']))}
  if(k==='jobAsk'){const J=['potion seller','messenger','guard'];scene('The council',['The hidden world council meets in a hall made of living trees. An old dryad looks you over. "We have three jobs for someone who can keep secrets."'],J.map(j=>({t:`Become a ${j}`,s:{['potion seller']:'Smarts, steady coins',messenger:'Run between worlds',guard:'Protect the hidden world'}[j],a:'mgJob',d:j})));return}
  if(k==='job'){const j=m.job;const pay=ri(2,4);bump('coins',pay);if(j==='potion seller'){bump('smarts',2);t.push('You mix potions for sleepless trolls and lovesick sprites. Business is good.')}else if(j==='messenger'){bump('health',1);const f=bestFriend();t.push('You carry sealed letters between the hidden world and the normal one. Nobody suspects a thing.')}else{skill('sport',1);if(pr(.15)){bump('health',-4);t.push('A hunter came sniffing at the hidden door. You chased them off, with a few bruises.')}else t.push('You stand guard at the hidden door all night. All is quiet.')}}
  if(k==='meet'){const n=makeNPC('teen');n.sp=R(SPK);n.kn=1;n.hidden=1;n.age=st.age+ri(-3,3);const im=meetNPC(n,8,true);t.push(`You meet ${n.n}, ${spA(n.sp)} who is ${PERS[n.pers]}. ${cap(P(n).s)} ${R(['shows you the best food stall in the market','tells you funny stories about the council','teaches you a magical card game'])}.`,...im.notes);
   if(st.adult&&!partner()&&Math.abs(n.age-st.age)<=8&&n.meter>=30){scene('The hidden world',t,[{t:`Ask ${n.first} for a moonlit walk`,s:'Romance across worlds',a:'mgLove',d:n.id},{t:'Just be friends',s:'Back to the hidden world',a:'mgWorld'}]);return}}
  if(k==='true'){bump('happy',8);bump('health',3);if(m.sp==='merfolk'||m.sp==='dryad')m.fed=1;t.push(`You let go of your human form. It feels like stretching after a long, long day. Here, nobody stares. ${R(['Someone even compliments you.','Kids wave at you.','You feel completely free.'])}`)}
  afterAct('The hidden world',t)},
 mgJob(j){mg().job=j;log(`Got a secret job in the hidden world: ${j}.`);afterAct('The council',[`You are now a ${j} of the hidden world. Your family thinks you just work late.`])},
 mgLove(id){const n=npc(id),p=st.p;st.energy=Math.max(0,st.energy);if(pr(.45+n.meter/150)){p.partner=id;p.rs='dating';n.rom=45;n.meter=Math.max(n.meter,40);log(`Started dating ${n.n}, ${spA(n.sp)}.`);bump('happy',8);afterAct('A moonlit walk',[`You walk with ${n.first} under floating lanterns. By the end of the night, you are holding hands. You are dating ${spA(n.sp)}!`])}else{afterAct('A moonlit walk',[`${n.first} smiles kindly. "I like you, but just as a friend." Still, you have a new friend in the hidden world.`])}},
 mgGlade(){const m=mg(),c=[];
  c.push({t:'Ask for a little magic',s:'Make a fae deal',a:'mgG',d:'deal'});
  if(!m.sp&&st.age>=14)c.push({t:'Ask the fae to change what you are',s:'Become another species. Big price',a:'mgG',d:'change'});
  if(m.sp&&m.how==='deal')c.push({t:'Ask to be fully human again',s:'Only works because a deal changed you',a:'mgG',d:'human'});
  if(m.curse)c.push({t:'Ask the fae to lift your curse',s:p2c(),a:'mgG',d:'lift'});
  c.push({t:'Back',s:'Back to the hidden world',a:'mgWorld'});
  scene('The fae glade',[`Mushrooms glow in a perfect ring. ${cap(faeLook())} watches you from the middle.`],c)},
 mgG(k){const m=mg(),p=st.p;
  if(k==='deal'){st.energy--;A.fdOffer('world');return}
  if(k==='change'){st.energy--;scene('A big change',['"Oh, that is a big one," the fae purrs. "But a deal can be undone by another deal. Which shape do you want?"'],[...SPK.map(x=>({t:cap(SP[x].n),s:SP[x].weak.split(',')[0],a:'mgCh',d:x})),{t:'Never mind',s:'Back',a:'mgGlade'}]);return}
  if(k==='human'){st.energy--;st.fd={src:'world',g:'human',big:2};A.fdGift('human');return}
  if(k==='lift'){if(p.coins>=4){bump('coins',-4);m.curse=null;log('A fae lifted your curse.');afterAct('The fae glade',['You pay the fae four shiny coins. It snaps its fingers, and the curse is gone.'])}else{m.lifeMod=(m.lifeMod||0)-2;m.curse=null;log('A fae lifted your curse for two years of your life.');afterAct('The fae glade',['You do not have enough coins, so the fae takes two years of your life instead. The curse is gone.'])}}},
 mgCh(x){st.fd={src:'world',g:x,big:2};A.fdGift(x);if(x==='wechuge'&&st.sc)st.sc.t.unshift('The fae stops smiling. "A wechuge? That spirit is wild and dangerous. It does not like to be controlled. Are you sure?"')},
 mgRite(){scene('The Rite of Change',['The council explains: in the Rite of Change, old magic reshapes you forever. It can never be undone. Not by any deal, not by anyone. Which kind of being will you become?'],[...SPK.map(x=>({t:cap(SP[x].n),s:SP[x].tell.split(',')[0],a:'mgRite2',d:x})),{t:'Not yet',s:'Back to the hidden world',a:'mgWorld'}])},
 mgRite2(x){scene('Are you sure?',[`You are about to become ${spA(x)}. ${SP[x].weak} You can take a human form, but your tell will be ${SP[x].tell}.`,'This can never be undone.'],[{t:`Yes, become ${spA(x)}`,s:'Forever',a:'mgRite3',d:x},{t:'No, I need more time',s:'Back',a:'mgWorld'}])},
 mgRite3(x){st.energy--;setSpecies(st.p,x,'rite');log(`Became ${spA(x)} through the Rite of Change.`);bump('happy',8);afterAct('The Rite of Change',[`Old magic washes over you like warm water. When you open your eyes, you are ${spA(x)}. The council bows to you, and the whole hidden world throws a party.`,`You learn to slip into a human form, but your tell will always be ${SP[x].tell}.`])}
});
function worldVia(n){const m=mg();if(m.world||st.age<11)return[];m.world=1;m.visits=1;log(`${n.n} showed you the hidden world.`);return[`Then ${n.first} takes your hand. "Come on. I want to show you something." ${cap(P(n).s)} leads you through a hidden door into a secret magical world. You can visit the hidden world now.`]}
function p2c(){return st.p.coins>=4?'4 coins':'2 years of your life'}

// ===== events
const caughtW=()=>1+Math.floor(mg().heat/12);
const MEV=[
{id:'m_kidclue',w:4,ages:[5,9],era:MAGIC_ERAS,ok:()=>{const s=spec();return s&&!mg().known&&s.kid.length&&!st.done['mk'+st.age]&&mg().clues.length<4},h:'A little different',
 t:()=>{st.done['mk'+st.age]=1;const s=spec(),m=mg();const l=s.kid.find(x=>!m.clues.includes(x))||R(s.kid);m.clues.push(l);const n=R(known())||null;return[l,n?`"You are a little different, you know that?" ${n.first} says. ${cap(P(n).s)} does not mean it in a bad way.`:'Grown-ups whisper that you are "a little different."']},
 c:()=>[['Ask your parents about it','Maybe they know something',()=>{bump('fam',2);return['Your mother goes quiet for a moment, then smiles. "You are just special," she says, and changes the subject. Strange.']}],['Shrug it off','Everybody is different',()=>{bump('happy',2);return['You decide being different is fine. You go back to playing.']}],['Be proud of it','It makes you you',()=>{bump('happy',3);rbump('pop',1);return['You grin. Different is good.']}]]},
{id:'m_lateclue',w:6,once:1,ages:[10,12],era:MAGIC_ERAS,ok:()=>{const s=spec();return s&&!mg().known&&s.late},h:'Something strange',
 t:()=>{const s=spec();mg().clues.push(s.late);return[s.late,'You have no idea what is happening to you.']},
 c:()=>[['Hide it','Nobody needs to know',()=>{bump('happy',-1);return['You keep it to yourself. It is lonely, but safe.']}],['Ask your parents','Get some answers',()=>{bump('fam',3);return['Your parents look at each other. "When you are a little older, we will tell you a family story," your father says. "Not yet."']}],['Show your best friend','Trust them',()=>{const f=bestFriend();if(!f)return['You have nobody to show yet, so you keep it to yourself.'];if(f.sp)return spFriendOk(f);if(f.open>=45||f.meter>=60){fbump(f,6);f.kn=1;return[`${f.first}'s eyes go wide. "That is amazing! I will never tell anyone." You feel so much lighter.`]}fbump(f,-4);heat(4);return[`${f.first} looks a bit scared and backs away. "That is weird," ${P(f).s} mumbles.`]}]]},
{id:'m_reveal',w:6,once:1,ages:[11,18],era:MAGIC_ERAS,ok:()=>spec()&&!mg().known&&st.age>=revAge()[0],h:()=>`What you really are`,
 t:()=>{const s=spec();return[s.reveal,`Later, your ${R(['mother','father'])} sits you down. "Your great-grandmother was ${s.a} ${s.n}," ${R(['she','he'])} says quietly. "The blood skips some people. We hoped it had skipped you, to keep you safe."`]},
 c:()=>{const s=spec(),m=mg();const done=x=>{m.known=1;m.world=1;m.famKnows=1;m.revealAge=st.age;log(`Found out you are ${s.a} ${s.n}.`);x.push(`A few days later, a messenger from the hidden world finds you. "Welcome," it says. "There is a whole secret world of people like you." You can now visit the hidden world, and use your ${s.n} gifts.`);return x};
  return[['Embrace it','This is who you are',()=>{bump('happy',8);return done(['You laugh, then cry, then laugh again. Everything about you finally makes sense.'])}],['Keep it a total secret','Tell nobody, ever',()=>{bump('happy',-2);heat(-5);return done(['You promise yourself nobody outside your family will ever know.'])}],['Tell your best friend','Trust them with it',()=>{const f=bestFriend();const x=[];if(f&&f.sp){x.push(...spFriendOk(f))}else if(f){const o=f.open+f.meter/3+(s===SP.angel?20:['vampire','demon','wechuge','aracinia'].includes(m.sp)?-15:0);if(o>=55){fbump(f,10);f.kn=1;x.push(`${f.first} listens, then grins. "I always knew there was something cool about you." Your secret is safe with ${P(f).o}.`)}else{fbump(f,-12);heat(10);x.push(`${f.first} goes pale and backs away. By the next week, there are whispers around town.`)}}else x.push('You have nobody to tell yet.');return done(x)}]]}},
{id:'m_find',w:3,ages:[11,90],era:MAGIC_ERAS,ok:()=>mg()&&!mg().world&&(st.p.cls!=='rich'||pr(.08)),h:'A hidden door',
 ctx:()=>({v:known().length&&pr(.4)?'friend':R(['door','market'])}),
 t:c=>{if(c.v==='friend'){const f=R(known());c.f=f.id;f.sp=f.sp||R(SPK);f.spOpen=1;f.kn=1;return[`${f.n} pulls you aside, looking nervous. "Can you keep a secret?" For a moment, ${P(f).s} lets the human form slip, and you see what ${P(f).s} really is: ${spA(f.sp)}! "There is a whole world of people like me," ${P(f).s} whispers. "Want to see it?"`]}
  if(MOD())return c.v==='door'?['On the subway platform, you notice a door at the end of the tunnel with no sign on it. Everyone else walks right past it like it is not there. Music and warm light leak out from under it.']:['A weird new app appears on your phone that you never downloaded. It shows a map with a glowing pin and one line: "Pop-up night market. Tonight only. If you can see this, you are invited."'];
  return c.v==='door'?['Behind an old wall you have walked past a hundred times, you notice a little door covered in moss. It was definitely not there yesterday. Light and music leak out from under it.']:['Late one night, you see lanterns floating above an empty field. A whole market has appeared out of nowhere, full of strange, wonderful people. Rich people never seem to notice it. You do.']},
 c:c=>[['Step inside','Find out what is there',()=>{const m=mg();m.world=1;m.visits=1;log('Found the hidden magical world.');bump('happy',6);if(c.f)fbump(npc(c.f),8);return['Inside is a secret world: elves, dwarves, fae, merfolk in great tanks of water, and more. They live side by side with normal towns, and they keep it secret. You must too.','You can now visit the hidden world.']}],['Walk away','Too strange',()=>{if(c.f)fbump(npc(c.f),-3);return['You walk away fast. Maybe it was a dream. Maybe you will find it again one day.']}]]},
{id:'m_faedeal',w:2,ages:[7,100],era:MAGIC_ERAS,ok:()=>mg()&&mg().deals.length<5&&!st.done['fd'+st.year],h:'A fae appears',
 ctx:()=>({v:R(['woods','milk','ring'])}),
 t:c=>{st.done['fd'+st.year]=1;return[{woods:'You get lost in the woods as the sun goes down.',milk:'You leave a bowl of milk on the doorstep, like your grandmother always told you to.',ring:'You step right into the middle of a ring of mushrooms without noticing.'}[c.v]+` Suddenly, there is ${faeLook()} in front of you. "Hello," it says. "Would you like to make a deal?"`]},
 c:()=>[['Listen to the offer','Careful...',()=>{A.fdOffer('ev');return null}],['Politely say no','Never trust a fae',()=>['"Another time, then," it says, and vanishes like a blown-out candle.']],['Run home','Nope',()=>{bump('happy',-2);return['You run all the way home without looking back. Your heart pounds for hours.']}]]},
{id:'m_named',w:3,once:1,ages:[8,110],era:MAGIC_ERAS,ok:()=>mg()&&mg().named===1,h:'Called by your real name',
 t:()=>['One night, you hear a voice whisper your real name, and your feet start walking on their own. The fae you gave your name to has called you to its midnight party. You cannot say no.'],
 c:()=>[['Dance until dawn','You have no choice',()=>{mg().named=2;bump('health',-6);bump('happy',4);return['You dance with the fae all night under the stars. It is beautiful and exhausting. At dawn you stumble home, and you never quite forget the music.']}],['Try to resist','Fight it',()=>{mg().named=2;bump('health',-8);return['You fight it with everything you have. It does not work, and you dance until your feet are sore. At least they let you go home at dawn.']}]]},
{id:'m_favor',w:3,once:1,ages:[8,110],era:MAGIC_ERAS,ok:()=>mg()&&mg().favor===1,h:'The fae wants its favor',
 ctx:()=>({v:R(['acorn','child','coins'])}),
 t:c=>[`The fae you made a deal with is back. "Time for my favor," it says. ${{acorn:'"Carry this glowing acorn to the oldest oak in the forest at midnight. Do not look inside."',child:'"A little fae needs a safe place to hide for one season. Keep it in your home and tell no one."',coins:'"I would like your shiniest coins. Three of them."'}[c.v]}`],
 c:c=>[['Do the favor','A deal is a deal',()=>{const m=mg();m.favor=2;if(c.v==='coins')bump('coins',-3);if(c.v==='acorn')bump('health',-2);if(c.v==='child'){bump('happy',3);bump('fam',-2)}return['You keep your promise. The fae nods. "Good. We are even." A little gift is left on your doorstep afterward: a ribbon that never tangles.']}],['Refuse','Break the deal',()=>{const m=mg();m.favor=2;return[curse('breaking a promise')]}]]},
{id:'m_lie',w:3,once:1,ages:[8,110],era:MAGIC_ERAS,ok:()=>mg()&&mg().nolie===1,h:'The vow is tested',
 t:()=>[R(['Your mother asks if you are the one who broke her favorite bowl. You are.','A friend shows you a gift they made for you. It is honestly pretty ugly. "Do you love it?"','The town guard asks if you saw who knocked over the fruit cart. It was your friend.']),'You remember your vow to the fae: never tell a lie.'],
 c:()=>[['Tell the truth','Keep the vow',()=>{bump('fam',-2);rbump('nice',1);return['You tell the truth. It is awkward, but people respect it, and the vow holds.']}],['Tell a small lie','It is just a little one',()=>{mg().nolie=2;return['"No, of course not," you say.',curse('breaking your vow')]}]]},
{id:'m_caught',get w(){return caughtW()},ages:[10,110],era:MAGIC_ERAS,ok:()=>mg()&&(spKnown()||hasGift())&&mg().heat>=10,h:'Someone saw',
 ctx:()=>{const f=known().filter(n=>!n.kn&&!n.sp);const v=f.length&&pr(.5)?'friend':pr(.4)&&!mg().famKnows?'family':'stranger';return{v,f:v==='friend'?R(f).id:null}},
 t:c=>{const s=spec(),what=spKnown()&&pr(.75)?s.glimpse:'little flames dancing in your palm';const who=c.v==='friend'?npc(c.f).n:c.v==='family'?(sibName()||`your ${R(['mother','father'])}`):`a ${R(['nosy neighbor','traveling merchant','farmer\'s kid'])}`;c.who=who;return[`You thought you were alone. But ${who} saw ${what}. They are staring at you with huge eyes.`]},
 c:c=>{const m=mg(),s=spec(),cantLie=(s&&s.nolie&&m.known)||m.nolie===1;
  const truth=()=>{m.caught++;const n=c.f&&npc(c.f);let o=(n?n.open+n.meter/3:c.v==='family'?st.p.fam:ri(20,70))-ERAS[st.p.era].strict*10;if(s&&m.known){if(m.sp==='angel')o+=20;if(['vampire','demon','wechuge','aracinia'].includes(m.sp))o-=(['wechuge','aracinia'].includes(m.sp)?22:15)}
   if(o>=45){if(n){fbump(n,10);n.kn=1}if(c.v==='family'){m.famKnows=1;bump('fam',6)}if(c.v==='stranger')heat(3);log(`Told ${c.who} your secret, and they kept it.`);return[`You tell ${c.who} the truth. There is a long silence. Then: "Okay. Wow. I will keep your secret." You feel a weight lift off your shoulders.`]}
   if(n)fbump(n,-15);if(c.v==='family'){m.famKnows=1;bump('fam',-10);heat(3);return['Your family is frightened. They need time. But they are still your family, and they promise not to tell anyone.']}heat(18);return[`${cap(c.who)} backs away, scared. "Stay away from me!" Soon there are whispers around town.`]};
  const lie=()=>{if(cantLie){if(m.nolie===1&&!(s&&s.nolie&&m.known)){m.nolie=2;const r=[`"It was just a trick of the light," you say.`,curse('breaking your vow')];heat(4);return r}heat(10);return['You open your mouth to lie, but the words will not come out. You can not tell a lie. You just stand there, and that looks even stranger.']}
   if(pr(.15+st.p.stats.smarts/140+TL('lie')/250)){heat(2);return['"Ha, it was just a trick of the light," you say smoothly. They frown, but they believe you. Phew.']}if(c.f)fbump(npc(c.f),-6);heat(10);return['You make up a story, but it is not very convincing. They know you are hiding something.']};
  return[['Tell the truth','Hope they understand',truth],[cantLie?'Try to lie (you can not lie!)':'Lie','"You did not see that"',lie],['Run','Get out of there',()=>{if(c.f)fbump(npc(c.f),-8);heat(8);return['You run. Behind you, you hear them shouting for someone to come and look.']}]]}},
{id:'m_hunter',get w(){return 2+Math.floor(mg().heat/10)},ages:[12,110],era:MAGIC_ERAS,ok:()=>mg()&&(spKnown()||hasGift())&&mg().heat>=35,h:'A hunter comes to town',
 t:()=>[MOD()?'Two people in plain gray suits show up in town. They are from a secret organization that hunts magical people, and they are showing people blurry phone videos and asking questions.':`A ${st.p.era==='med'?'witch-finder in a long gray coat':'hunter of the hidden folk, wearing iron charms'} rides into town. They are asking questions about strange things people have seen. Someone points in your direction.`],
 c:()=>{const m=mg(),o=[['Lay low','Act completely normal',()=>{heat(-15);bump('happy',-4);return['For weeks you act as boring and normal as possible. The hunter watches you, then moves on. For now.']}]];
  if(m.world)o.push(['Hide in the hidden world','Your friends there will help',()=>{heat(-25);bump('happy',-2);return['You hide in the hidden world until the hunter gives up and leaves town.']}]);
  o.push(['Outsmart them','Lead them on a wild chase',()=>{if(pr(.3+st.p.stats.smarts/200+TL('stealth')/300)){heat(-30);m.escapes++;log('Outsmarted a hunter.');bump('happy',5);return['You leave false clues all over the countryside. The hunter rides off in completely the wrong direction. Ha!']}bump('health',-10);heat(10);return['The hunter nearly catches you. You escape with scrapes and bruises, and now they are even more sure.']}]);
  o.push(['Leave town for good','Start over somewhere new',()=>{const p=st.p,c=cty();const nt=R(c.t.filter(x=>x!==p.town))||p.town;p.town=nt;m.heat=0;m.moved=1;m.escapes++;for(const n of known())n.meter=cl(n.meter-15);log(`Fled from a hunter and moved to ${nt}.`);bump('happy',-6);return[`You pack what you can and leave in the night. You start a new life in ${nt}. You miss your friends, and they miss you.`]}]);return o}},
{id:'m_iron',w:2,ages:[10,110],era:MAGIC_ERAS,ok:()=>spKnown()&&spec().iron&&!st.done['mi'+st.year],h:'Cold iron',
 t:()=>{st.done['mi'+st.year]=1;return[`Someone hands you ${R(['an iron horseshoe for luck','an iron key','a heavy iron pot'])}. The moment it touches your skin, it burns like fire.`]},
 c:()=>[['Hide the pain','Smile through it',()=>{bump('health',-4);return['You smile and hold it until you can put it down. Your hand is red for days.']}],['Drop it fast','Ouch!',()=>{heat(5);return['You yelp and drop it. People stare. "Clumsy," you laugh, but someone gives you a long look.']}]]},
{id:'m_sun',w:2,ages:[13,110],era:MAGIC_ERAS,ok:()=>spKnown()&&mg().sp==='vampire'&&!st.done['ms'+st.year],h:'A sunny festival',
 t:()=>{st.done['ms'+st.year]=1;return['Everyone is going to a big festival in the bright summer sun. Your friends want you to come.']},
 c:()=>[['Go, covered up','Big hat, long sleeves',()=>{bump('health',-5);bump('happy',3);return['You go wrapped up like it is winter. Your skin still stings, but you have fun with your friends.']}],['Stay inside','Safe in the shade',()=>{bump('happy',-4);const f=bestFriend();if(f)fbump(f,-3);return['You make an excuse and stay in the dark house. You hear the music from far away.']}]]},
{id:'m_tree',w:3,once:1,ages:[14,110],era:MAGIC_ERAS,ok:()=>spKnown()&&mg().sp==='dryad',h:'Your tree is in danger',
 t:()=>['A woodcutter is sharpening his axe next to your home tree. He says the lord wants the wood. Your chest tightens just looking at it.'],
 c:()=>[['Plead with him','Ask kindly',()=>{if(pr(.5)){rbump('nice',2);return['You beg him to choose another tree. He shrugs, a bit puzzled, and moves on.']}bump('health',-8);return['He cuts off a big branch before he stops. You feel it in your own body and are sick for weeks.']}],['Pay him to leave it','3 coins',()=>{if(st.p.coins>=3){bump('coins',-3);return['You give him your coins. He leaves your tree alone.']}bump('health',-8);return['You do not have enough coins. He cuts a branch, and you feel it like a wound.']}],['Use your magic','Scare him off',()=>{heat(10);return['Branches twist and roots trip him up. He runs away screaming about a haunted tree. That will get people talking.']}]]},
{id:'m_noage',w:3,once:1,ages:[32,70],era:MAGIC_ERAS,ok:()=>spKnown()&&spec().ageless&&known().some(n=>!n.sp&&!n.kn),h:'You have not aged a day',
 ctx:()=>({f:R(known().filter(n=>!n.sp&&!n.kn)).id}),
 t:c=>{const n=npc(c.f);return[`${n.n} squints at you. "Wait. You look exactly like you did when we were young. How is that possible?" ${cap(P(n).s)} has gray hairs now. You do not have a single one.`]},
 c:c=>{const n=npc(c.f);return[['Tell the truth','Trust an old friend',()=>{if(n.meter>=50||n.open>=50){n.kn=1;fbump(n,8);return[`You tell ${n.first} everything. ${cap(P(n).s)} laughs. "That explains SO much." Your secret is safe.`]}fbump(n,-10);heat(12);return[`${n.first} looks scared and leaves quickly. You hear whispers soon after.`]}],['Blame good luck','"Clean living!"',()=>{heat(4);return[`${n.first} laughs, but does not look totally convinced.`]}],['Move away for a while','Before people notice',()=>{const p=st.p;p.town=R(cty().t.filter(x=>x!==p.town))||p.town;mg().heat=0;mg().moved=1;for(const x of known())x.meter=cl(x.meter-10);log(`Moved to ${p.town} so nobody would notice you were not aging.`);return[`You move to ${p.town} where nobody knows how old you really are. It is lonely starting over.`]}]]}},
{id:'m_tellpartner',w:4,once:1,ages:[16,110],era:MAGIC_ERAS,ok:()=>spKnown()&&partner()&&!partner().sp&&!partner().kn&&(partner().rom||0)>=45,h:'Your biggest secret',
 t:()=>{const n=partner();return[`Things with ${n.first} are getting serious. But ${P(n).s} does not know you are ${spA(mg().sp)}. Should you tell ${P(n).o}?`]},
 c:()=>{const n=partner();return[['Tell them everything','No secrets in love',()=>{const o=n.open+(n.rom||40)/2+(mg().sp==='angel'?15:['vampire','demon','wechuge','aracinia'].includes(mg().sp)?-12:0);if(o>=70){n.kn=1;n.rom=cl((n.rom||40)+12);return[`${n.first} is quiet for a long time. Then ${P(n).s} takes your hand. "You are still you. I love you." Romance across worlds!`]}n.rom=cl((n.rom||40)-20);heat(6);return[`${n.first} is shocked and needs time apart. ${cap(P(n).s)} promises not to tell, but things are rocky now.`]}],['Keep it hidden','For now',()=>{bump('happy',-2);return['You keep your secret. Sometimes it feels like a wall between you.']}]]}},
// modern: photos, cameras, social media
{id:'m_photo',w:3,ages:[11,110],era:['mod'],ok:()=>spKnown()&&!st.done['mp'+st.year],h:'Caught on camera',
 t:()=>{st.done['mp'+st.year]=1;const f=bestFriend();return[`${f?f.n:'Someone'} posts a photo of you online, and your tell shows up clear as day: ${spec().tell.split(',')[0]}. People are already commenting "is that edited??"`]},
 c:()=>{const f=bestFriend();return[['Ask them to delete it','Quickly',()=>{if(f)fbump(f,-2);heat(2);return['They take it down within the hour. A few screenshots probably exist, but it fades fast.']}],['Say it is a filter','Laugh it off',()=>{if(spec().nolie)return['You try to say it is a filter, but you can not tell a lie. You just say "Ha, weird, right?" and hope for the best.',...(heat(6),[])];heat(4);return['"Lol, new filter," you comment. Most people believe it.']}],['Let it be','The internet forgets',()=>{heat(10);return['You leave it. It gets shared more than you hoped. A weird account starts following you.']}]]}},
// secretly magical friends
{id:'m_ftell',w:3,ages:[5,110],era:MAGIC_ERAS,ctx:()=>{const f=known().filter(n=>n.sp&&n.secret&&!n.spOpen&&!n.tellSeen&&n.meter>=20);return f.length?{f:R(f).id}:null},h:c=>`Something about ${npc(c.f).first}`,
 t:c=>{const n=npc(c.f);n.tellSeen=1;return[`You notice something odd about ${n.n}: ${SP[n.sp].tell}. When ${P(n).s} sees you looking, ${P(n).s} quickly changes the subject.`]},
 c:c=>{const n=npc(c.f);return[['Ask about it','Gently',()=>{if(n.meter>=55){n.spOpen=1;fbump(n,6);log(`Found out ${n.n} is secretly ${spA(n.sp)}.`);return[`${n.first} takes a deep breath. "Can you keep a secret? I am ${spA(n.sp)}." For a second, ${P(n).s} lets you see ${P(n).p} true form.`,...worldVia(n)]}fbump(n,-2);return[`${n.first} laughs it off a little too fast. "Ha, you are imagining things." Maybe ${P(n).s} needs to trust you more first.`]}],['Pretend you did not notice','Give them space',()=>{fbump(n,3);n.trust=1;return[`You let it go. ${n.first} seems relieved, and a little grateful.`]}],['Tell other people','Gossip',()=>{fbump(n,-12);rbump('trouble',1);return[`You tell a few people. ${n.first} finds out and is really hurt. ${cap(P(n).s)} stops talking to you for a while.`]}]]}},
{id:'m_freveal',w:4,ages:[8,110],era:MAGIC_ERAS,ctx:()=>{const f=known().filter(n=>n.sp&&n.secret&&!n.spOpen&&n.meter>=60);return f.length?{f:R(f).id}:null},h:'A friend\'s secret',
 t:c=>{const n=npc(c.f);return[`${n.n} asks to talk somewhere private. ${cap(P(n).s)} looks nervous. "You are my ${n.meter>=80?'best':'good'} friend, so I want you to know." Then ${P(n).s} lets the human form slip. ${cap(P(n).s)} is ${spA(n.sp)}!`]},
 c:c=>{const n=npc(c.f);const ok=x=>{n.spOpen=1;log(`${n.n} told you they are secretly ${spA(n.sp)}.`);if(spKnown()){n.kn=1;if(n.sp===mg().sp){n.kin=1;fbump(n,8);heat(-5);x.push(`You laugh and show ${P(n).o} your own secret. You are the SAME species! Finally, someone who truly understands. ${n.first} teaches you new tricks for staying hidden.`)}else x.push(`You laugh and show ${P(n).o} your own secret. You are both magical!`)}return x.concat(worldVia(n))};
  return[['"That is amazing!"','Be excited',()=>{fbump(n,10);bump('happy',4);return ok([`${n.first} grins with relief. "I was so scared you would run away."`])}],['Promise to keep it secret','Forever',()=>{fbump(n,12);n.trust=1;return ok([`You swear never to tell. ${n.first} hugs you tight.`])}],['Be scared','Back away',()=>{n.spOpen=1;fbump(n,-15);return[`You back away. ${n.first}'s face falls. "Please, just do not tell anyone," ${P(n).s} whispers.`]}]]}},
// rivals react to your looks, by personality
{id:'x_looks',w:3,ages:[8,60],ctx:()=>{const r=rivals();return r.length&&!st.done['xl'+st.year]?{r:R(r).id}:null},h:c=>`${npc(c.r).first} and your looks`,
 t:c=>{st.done['xl'+st.year]=1;const n=npc(c.r),lv=st.p.stats.looks,s=st.p.style,F=n.n,sn=styN(s).toLowerCase();const t=[];
  const L={bossy:lv>=50?`${F} is jealous of your looks and keeps trying to one-up you, showing off new clothes and bragging to everyone.`:`${F} mocks your plain looks in front of the whole group.`,
   showoff:lv>=50?`${F} cannot stand that people notice you. ${cap(P(n).s)} spends all week trying to outshine you.`:`${F} makes a big show of being better-looking than you.`,
   moody:`${F} snaps at you about your ${sn} look, picking on whatever makes you stand out${['unusual','scary'].includes(s)?', and today it really stings':''}.`,
   nosy:`${F} spreads rumors about your looks, making up stories about anything odd.${spKnown()?` Worse, ${P(n).s} has been staring at your ${spec().tshort}.`:''}`,
   shy:['intimidating','scary'].includes(s)?`${F} avoids you completely and hurries the other way whenever you come near.`:`${F} keeps out of your way and whispers to friends about you.`,
   brave:['intimidating','scary'].includes(s)?`${F} is not scared of your looks at all. ${cap(P(n).s)} walks right up and challenges you face to face.`:`${F} challenges you head-on in front of everyone.`,
   funny:`${F} keeps making jokes about your ${sn} look. Some are kind of funny. Some sting.`,
   honest:`${F} tells you to your face exactly what ${P(n).s} thinks of your looks. No sneaky rumors, just blunt.`,
   kind:`Even though you are rivals, ${F} never says anything about your looks. That is just not ${P(n).p} style.`};
  t.push(L[n.pers]||`${F} makes a snide comment about your ${sn} look.`);
  if(n.pers==='nosy'&&spKnown())heat(5);
  if(lv>=84||s==='scarypretty'){t.push(`Honestly, it is because your ${lv>=84?lookLevel(lv).toLowerCase():styN('scarypretty').toLowerCase()} looks make ${P(n).o} extra jealous.`);rvbump(n,3,1)}
  if(n.pers==='kind')rvbump(n,-6,1);
  return t},
 c:c=>{const n=npc(c.r);return[['Laugh it off','Confidence',()=>{rbump('pop',2);rvbump(n,-3);return['You laugh it off. Your confidence makes their words fall flat.']}],['Fire back','Two can play',()=>{rvbump(n,8);rbump('trouble',2);return['You fire back with something about their looks. Now it is personal.']}],['Be kind anyway','Rise above',()=>{rvbump(n,n.pers==='kind'||n.pers==='shy'?-12:-6);rbump('nice',3);return[`You say something nice to ${n.first} instead. ${cap(P(n).s)} has no idea how to react.`]}]]}}
];
EV.push(...MEV);for(const e of MEV)EVM[e.id]=e;

// ===== side panels: looks + magic
function lookPanel(){const p=st.p,s=STY[p.style||'classic'];return `<section class="card panel"><h3>Your looks</h3><p class="empty" style="color:var(--ink)"><b>${esc(lookLevel(p.stats.looks))}, ${esc(styN(p.style).toLowerCase())}.</b> ${esc(cap(styD(p.style)))}.</p></section>`}
function magicPanel(){const p=st.p,m=mg();if(!m)return '';const s=spec(),L=[];
 if(s&&m.known){L.push([cap(s.n),{born:'Born this way',deal:'Changed by a fae deal, so it can be undone',rite:'Changed by the Rite of Change, forever'}[m.how]]);L.push(['Human form tell',cap(s.tell)]);L.push(['Weakness',s.weak]);if(m.sp==='angel'&&m.dim)L.push(['Your light','Dim. Be kind and honest to get it back'])}
 else if(s&&m.clues.length)L.push(['Strange signs',`${m.clues.length} so far. Something about you is different.`]);
 const g=Object.keys(m.gifts);if(g.length)L.push(['Fae magic',g.map(k=>`${GIFT[k].n} ${m.gifts[k]}`).join(', ')]);
 if(m.deals.length)L.push(['Fae deals',`${m.deals.length}. Paid with: ${[...new Set(m.deals.map(d=>PRICE[d.p].toLowerCase()))].join(', ')}`]);
 if(m.favor===1)L.push(['Owed','A favor to the fae']);if(m.nolie===1)L.push(['Vow','Never tell a lie']);
 if(m.curse)L.push(['Cursed',CURSE[m.curse.k].t]);
 if(m.world)L.push(['Hidden world',m.job?`You work as a ${m.job}`:'You can visit it']);
 const kn=st.npcs.filter(n=>n.kn&&!n.dead&&n.met);if(s&&m.known||hasGift())L.push(['Who knows your secret',[m.famKnows?'your family':'',...kn.map(n=>n.first)].filter(Boolean).join(', ')||'Nobody']);
 const hf=st.npcs.filter(n=>n.sp&&n.met&&!n.dead&&(!n.secret||n.spOpen));if(hf.length)L.push(['Magical friends',hf.map(n=>`${n.first} (${SP[n.sp].n})`).join(', ')]);
 const ks=(p.kids||[]).filter(k=>k.sp);if(ks.length)L.push(['Magical children',ks.map(k=>`${k.n} (${SP[k.sp].n})`).join(', ')]);
 if(!L.length)return '';
 const danger=(s&&m.known)||g.length;
 return `<section class="card panel"><h3>Magic</h3><ul class="ppl">${L.map(([a,b])=>`<li><span class="n">${esc(a)}</span><div class="s">${esc(b)}</div></li>`).join('')}</ul>${danger?`<div class="fm" style="margin-top:10px">Hunter danger<div class="bar"><i style="width:${m.heat}%;background:var(--bad)"></i></div>${m.heat}</div>`:''}</section>`}
const _sidePanels=sidePanels;
sidePanels=function(){let h=_sidePanels();for(const k of (st.p.kids||[]).filter(k=>k.dead)){const nm=esc(k.n).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');h=h.replace(new RegExp('(>'+nm+'</span><div class="s">(Daughter|Son))[^<]*'),'$1, passed away')}const mk='<section class="card panel"><h3>Talents found</h3>';const add=lookPanel()+magicPanel();return h.includes(mk)?h.replace(mk,()=>add+mk):h.replace('</aside>',()=>add+'</aside>')};
// ===== life summary
const _renderEnd=renderEnd;
renderEnd=function(){_renderEnd();const p=st.p,m=mg(),s=spec(),F=[['Looks',`${lookLevel(p.stats.looks)}, ${styN(p.style).toLowerCase()}`]];
 if(m){if(s)F.push(['Magic',`${cap(s.a)} ${s.n}${m.how==='born'?', born that way':m.how==='deal'?', changed by a fae deal':', changed by the Rite of Change'}`]);
  else if(m.deals.some(d=>d.g==='human'))F.push(['Magic','Became fully human again']);
  if(m.deals.length)F.push(['Fae deals',`${m.deals.length}: ${m.deals.map(d=>`${GIFT[d.g]?GIFT[d.g].n.toLowerCase():SP[d.g]?'becoming '+spA(d.g):'becoming human'} for ${PRICE[d.p].toLowerCase()}`).join('; ')}`]);
  if(m.curses)F.push(['Fae curses',String(m.curses)]);
  if(m.world)F.push(['Hidden world',m.job?`Worked secretly as a ${m.job}`:'Knew the secret way in']);
  if(s||Object.keys(m.gifts).length){const kn=st.npcs.filter(n=>n.kn&&n.met).length;F.push(['Your secret',m.heat>=60?'Hunters were close on your trail until the very end':kn+(m.famKnows?1:0)===0?'Kept safe. Nobody ever knew':`Kept safe by ${kn+(m.famKnows?1:0)} people who loved you`]);if(m.escapes)F.push(['Escaped hunters',String(m.escapes)])}
  const ks=(p.kids||[]).filter(k=>k.sp);if(ks.length)F.push(['Magic passed on to',ks.map(k=>k.n).join(', ')])}
 const dl=document.querySelector('#app .facts');if(dl)dl.insertAdjacentHTML('beforeend',F.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join(''));
 if(s&&m.known){const l=document.querySelector('#app .lead');if(l)l.insertAdjacentText('beforeend',` In the hidden world, they still tell stories about ${p.name} the ${s.n}.`)}};
// ===== wechuge: the wild spirit meter (m.spirit, hidden; shown as a word)
const wch=()=>!!(mg()&&mg().sp==='wechuge'&&mg().known);
const spiritW=v=>v>=70?'Close to breaking free':v>=45?'Restless':v>=20?'Stirring':'Calm';
const _magicYearW=magicYear;
magicYear=function(){_magicYearW();if(!wch()||st.age<10)return;const m=mg(),p=st.p,t=[];
 spirit(ri(4,8)+(cty().snow?4:0));if(p.stats.happy<30)spirit(5);
 if(p.cls==='poor'||p.cls==='working'){bump('health',2);t.push('Winter is easy for you. The cold never hurts you, even when the house is freezing.')}
 if(m.spirit>=45)t.push('The wild spirit inside you is restless. Rest, eat well and spend time with friends to calm it.');
 if(t.length&&st.age>=5)st.msg=(st.msg||[]).concat(t)};
const _rvbumpW=rvbump;
rvbump=function(n,v,q){_rvbumpW(n,v,q);if(v>0)spirit(3)};
const _rbumpW=rbump;
rbump=function(k,v){_rbumpW(k,v);if(k==='trouble'&&v>0)spirit(3)};
const _doW=A.do;
A.do=function(k){_doW(k);if(k==='rest'&&wch()){spirit(-10);if(st.sc)st.sc.t.push('As you rest, the wild spirit inside you settles.')}};
const _fvW=A.fv;
A.fv=function(d){_fvW(d);if(wch())spirit(-4)};
const _beginSeasonW=beginSeason;
beginSeason=function(){_beginSeasonW();if(wch()&&st.season===1&&!st.yearly&&st.energy>1){st.energy--;if(st.sc)st.sc.t.push('The summer heat drains you. You have 1 less energy this season.')}};
const WEV=[{id:'m_wild',get w(){return 10},ages:[10,200],era:MAGIC_ERAS,ok:()=>wch()&&(mg().spirit||0)>=70,h:'The wild spirit wakes',
 t:()=>{const f=bestFriend();return[`Something sets you off, and the wild spirit inside you surges up. Your hands turn to ice, your eyes glow pale, and you feel yourself growing taller.${f?` ${f.first} is right there, staring at you.`:''}`]},
 c:()=>{const m=mg();return[['Hold it back','Fight for control',()=>{if(pr(.35+st.p.stats.smarts/250+TL('magic')/200)){spirit(-25);bump('health',-3);return['You clench your fists and breathe until it passes. It takes everything you have, but you stay in control.']}return A.wildOut()}],['Run into the wild','Get away from people',()=>{spirit(-40);bump('happy',-3);bump('fam',-3);log('Ran into the wilderness when the wild spirit woke.');return['You run out of town and into the wilderness, where nobody can see you. You come back days later, cold-handed and calm. Your family was so worried.']}],['Let it out','Stop fighting it',()=>A.wildOut()]]}}];
EV.push(...WEV);for(const e of WEV)EVM[e.id]=e;
A.wildOut=function(){const m=mg(),t=[];spirit(-60);heat(15);log('Lost control of the wild spirit.');
 const f=bestFriend();if(f){if(f.sp||['loyal','kind','brave'].includes(f.pers)||f.meter>=80){f.kn=1;fbump(f,-3);t.push(`${f.first} is shaking, but ${P(f).s} does not run. "I am still your friend," ${P(f).s} whispers when it is over.`)}else{fbump(f,-14);t.push(`${f.first} screams and runs. ${cap(P(f).s)} avoids you for a long time after.`)}}
 if(st.age<18||!st.p.home){m.famKnows=1;bump('fam',-10);t.unshift('It happens at home. You grow huge and frost-pale, and furniture breaks. Your family backs away from you, afraid.')}
 else t.unshift('You grow huge and frost-pale, with antlers rising from your head. People nearby scatter. You come back to yourself hours later, alone in the snow.');
 return t};
const _magicPanelW=magicPanel;
magicPanel=function(){const h=_magicPanelW();if(!wch()||!h)return h;return h.replace('<ul class="ppl">',()=>`<ul class="ppl"><li><span class="n">Wild spirit</span><div class="s">${esc(spiritW(mg().spirit||0))}</div></li>`)};
// ===== Aracinia extras
const arc=()=>!!(mg()&&mg().sp==='aracinia'&&mg().known);
const _impressionA=impression;
impression=function(n){const r=_impressionA(n);const m=mg();if(arc()&&n.sp&&(n.spOpen||n.hidden)){const d={fae:[5,`${n.first} is delighted by you. Fae adore Aracinia silk.`],vampire:[4,`${n.first} nods at you with quiet respect.`],wechuge:[4,`${n.first} looks at you like an equal.`],elf:[-3,`${n.first} is polite, but nervous about your venom.`],dryad:[-3,`${n.first} keeps a careful distance. Venom makes dryads nervous.`],merfolk:[-3,`${n.first} keeps a little distance.`]}[n.sp];if(d){r.s+=d[0];r.notes.push(d[1])}}
 else if(m&&m.sp==='aracinia'&&!n.kn&&!n.sp&&st.age>=12&&['dreamy','curious','artsy'].includes(n.pers)){r.s+=3;r.notes.push(`${n.first} finds your deep, mysterious eyes fascinating.`)}
 r.s=cl(r.s,5,60);return r};
const _beginSeasonA=beginSeason;
beginSeason=function(){_beginSeasonA();if(arc()&&st.season===1&&!st.yearly&&st.energy>1){st.energy--;if(st.sc)st.sc.t.push('The bright, open summer days drain you. You have 1 less energy this season.')}};
const ARAEV=[{id:'m_fire',w:2,ages:[10,600],era:MAGIC_ERAS,ok:()=>arc()&&!st.done['mfire'+st.year],h:'Fire!',
 t:()=>{st.done['mfire'+st.year]=1;return[R(['A barn catches fire at the edge of town, and people are trapped inside.','Sparks from a bonfire fly toward you. Fire is the one thing that can really hurt you.'])]},
 c:()=>[['Help anyway, carefully','Brave',()=>{if(pr(.6)){rbump('nice',4);bump('happy',4);return['You use your silk to lower people out of a window, far from the flames. Everyone gets out safe.']}bump('health',-10);return['You help, but the fire singes you badly. It takes a long time to heal.']}],['Stay far back','Fire is too dangerous for you',()=>{bump('happy',-2);return['You stay back and call for help. It is the safe choice, but it is hard to watch.']}]]}];
EV.push(...ARAEV);for(const e of ARAEV)EVM[e.id]=e;

// ===== GOVERNMENT ATTENTION: m.gov. Rises when your secret spreads. Stages: rumors, watched, the knock, caught.
const futB=()=>typeof isFut==='function'&&isFut()&&FB();
const futD=()=>typeof isFut==='function'&&isFut()&&!FB();
function govWho(){if(futB())return'the Special Beings Office';if(futD())return'government enforcers';return{anc:'the king\'s soldiers and temple priests',med:'the lord\'s guards and church inquisitors',c19:'detectives from a secret government office',c50:'men in dark suits from a secret agency',mod:'a secret government agency'}[st.p.era]||'the authorities'}
function govPlace(){if(futB())return'a bright, clean Special Beings Office center';if(futD())return'a locked government facility';return{anc:'a cell beneath the palace',med:'a cold tower room in the church',c19:'a locked room in an unmarked government building',c50:'a secret base out in the desert',mod:'a hidden lab with no windows'}[st.p.era]||'a secret place'}
function gov(v){const m=mg();if(!m||!v)return;const f=['wechuge','aracinia','starborn'].includes(m.sp)?1.5:m.sp==='storm'?1.3:['dryad','angel'].includes(m.sp)?.6:1;if(v>0)v=Math.round(v*f);m.gov=cl((m.gov||0)+v);if(Math.abs(v)>=3)D.push([`Government attention ${v>0?'+':''}${v}`,v<0])}
const _heatG=heat;
heat=function(v){_heatG(v);if(v>0&&(spKnown()||hasGift()))gov(Math.max(1,Math.round(v*.4)))};
const _magicYearG=magicYear;
magicYear=function(){_magicYearG();const m=mg();if(!m)return;if(m.gov>0)m.gov=Math.max(0,m.gov-2);if(m.govJob&&st.age>=16){bump('coins',3);bump('happy',-3);if(st.age>=5)st.msg=(st.msg||[]).concat([`You still work secretly for ${govWho()}, helping them find magical people. The pay is good, but it feels wrong.`])}};
const govOk=()=>mg()&&(spKnown()||hasGift())&&!st.gc;
const GOVEV=[
{id:'g_rumor',w:4,ages:[10,600],era:MAGIC_ERAS,ok:()=>govOk()&&mg().gov>=20&&mg().gov<40&&!st.done['gr'+st.year],h:'Strange rumors',
 t:()=>{st.done['gr'+st.year]=1;return[st.p.era==='mod'?'A local news post mentions "a strange sighting" near your home. A neighbor keeps looking at you funny.':'People in town are gossiping about "something strange" going on with you. A neighbor crosses the road to avoid you.']},
 c:()=>{const o=[['Lie low','Be as normal as possible',()=>{gov(-8);bump('happy',-2);return['You keep your head down for a while. The gossip slowly moves on to someone else.']}],['Make up a story','Explain it away',()=>{if(spec()&&spec().nolie&&mg().known)return['You can not lie, so you just shrug and change the subject. People keep whispering.'];if(pr(.3+st.p.stats.smarts/200+TL('stealth')/300)){gov(-12);return['Your story is so boring and believable that people forget all about it.']}gov(3);return['Your story has holes in it. People whisper even more.']}]];
  if(mg().world)o.push(['Ask hidden-world friends to cover for you','They know how',()=>{gov(-15);return['Your friends from the hidden world spread a different, more boring explanation. It works.']}]);return o}},
{id:'g_watch',w:5,ages:[10,600],era:MAGIC_ERAS,ok:()=>govOk()&&mg().gov>=40&&mg().gov<65&&!st.done['gw'+st.year],h:'Being watched',
 t:()=>{st.done['gw'+st.year]=1;const f=bestFriend();return[`${st.p.era==='mod'?'A drone hovers over your street a little too often, and a car with tinted windows parks outside.':'A stranger has moved in nearby, and he always seems to be watching you.'} ${f?`${f.first} says someone asked ${P(f).o} a lot of questions about you.`:''} You are pretty sure it is ${govWho()}.`]},
 c:()=>[['Act extra normal','Give them nothing',()=>{gov(-6);bump('happy',-3);return['You live the most boring life possible for months. It is exhausting.']}],['Find out who is watching','Turn the tables',()=>{if(pr(.35+st.p.stats.smarts/250+TL('perc')/300)){gov(-12);return['You figure out who they are and quietly feed them false clues. They start looking in the wrong places.']}gov(6);return['You get too close and they notice you noticing. Uh oh.']}],['Warn your family','They should know',()=>{const m=mg();m.famKnows=1;bump('fam',3);gov(-2);return['You warn your family. They promise to keep their stories straight if anyone comes asking.']}]]},
{id:'g_knock',w:9,ages:[10,600],era:MAGIC_ERAS,ok:()=>govOk()&&mg().gov>=65,h:'A knock at the door',
 t:()=>[`There is a knock at the door. It is ${govWho()}. ${futB()?'"We just need you to come in and register," they say politely.':'"We need you to come with us," they say.'}`],
 c:()=>{const m=mg(),p=st.p,o=[];
  if(futB())o.push(['Agree to register','Be watched, but free',()=>{m.gov=10;m.govRec='Registered with the Special Beings Office';log('Registered with the Special Beings Office.');bump('happy',-3);return['You fill out forms, do a few gentle tests and get an ID card. You can go home, but they will check in on you.']}]);
  o.push(['Talk your way out','Be smart and charming',()=>{if(pr(.25+p.stats.smarts/300+p.stats.looks/400+TL('charm')/250)){gov(-25);return['You stay calm and polite and answer every question so boringly that they leave, confused.']}gov(5);return A.gCatch(['They do not buy it.'])}]);
  o.push(['Use your powers to escape','Risky',()=>{if(pr(.4+TL('magic')/250)){gov(15);return A.gFlee(['You escape in a blur of magic.'])}return A.gCatch(['They were ready for magic. It does not work.'])}]);
  o.push(['Run and hide','Leave everything',()=>A.gFlee(['You slip out the back and run.'])]);
  const ally=st.npcs.find(n=>n.kn&&n.met&&!n.dead&&!n.far&&n.meter>=65);
  if(ally)o.push([`Let ${ally.first} help you`,'A loyal friend',()=>{fbump(ally,8);gov(-30);log(`${ally.n} helped you escape the authorities.`);return[`${ally.first} creates a distraction outside, and you get away. Later, ${P(ally).s} grins at you. "That is what friends are for."`]}]);
  if(p.cls==='rich'&&p.coins>=15)o.push(['Pay them to go away','15 coins',()=>{bump('coins',-15);m.gov=10;return['Money talks. The file on you is quietly lost.']}]);
  o.push(['Go with them','Face it',()=>A.gCatch([])]);return o}}
];
EV.push(...GOVEV);for(const e of GOVEV)EVM[e.id]=e;
function govQ2(){const e=st.p.era;return e==='anc'||e==='med'?R(['"Are you a servant of the devil?"','"Did you curse the crops?"']):'"Where is the hidden world? How do people get in?"'}
function govTest(){const k=mg().sp;return{wechuge:'They put you in a hot room to find your weakness, then measure your strength',aracinia:'They take silk and venom samples, then shine bright lights on you to find your weakness',merfolk:'They keep you in a dry room to see how long you last, then test your voice',vampire:'They open a curtain to see what sunlight does, then test your hearing',dryad:'They take you far from any trees and watch you weaken',fae:'They test whether you can lie, and wave iron near you'}[k]||'They test your powers, your senses and your weaknesses, writing everything down'}
Object.assign(A,{
 gFlee(t){const p=st.p,m=mg();const nt=R(cty().t.filter(x=>x!==p.town))||p.town;p.town=nt;m.gov=40;m.heat=Math.max(0,m.heat-20);m.moved=1;for(const n of known())n.meter=cl(n.meter-12);log(`Ran from ${govWho()} and started over in ${nt}.`);bump('happy',-6);return t.concat([`You start a whole new life in ${nt}. Nobody knows you here. It is lonely, but you are free.`])},
 gCatch(t){st.gc={hb:0,strong:0,coop:0,gave:0};log(`Was taken by ${govWho()}.`);bump('happy',-8);scene('Taken',t.concat([`You are taken to ${govPlace()}. A stern person sits across a table from you. "What are you, and who else knows? Who else is like you?"`]),[{t:'Tell the truth about yourself, protect the others',s:'Give them nothing about your friends',a:'gc',d:'q1a'},{t:'Stay silent',s:'Say nothing at all',a:'gc',d:'q1b'},{t:'Trade names for better treatment',s:'Give away friends',a:'gc',d:'q1c'},{t:'Lie',s:'Smarts help',a:'gc',d:'q1d'}]);return null},
 gc(k){const g=st.gc,m=mg(),t=[];let next=null;
  if(k==='q1a'){bump('happy',2);t.push('You tell them what you are, but you refuse to name anyone else. Hidden-world folk will respect that.');next='q2'}
  if(k==='q1b'){bump('happy',-2);t.push('You stare at the wall and say nothing. They sigh and write something down.');next='q2'}
  if(k==='q1c'){g.gave=1;g.coop++;bump('happy',-8);for(const n of st.npcs.filter(n=>n.kn||(n.sp&&n.spOpen)))if(n.met){fbump(n,-25,1);n.betrayed=1}t.push('You give them names. They treat you better after that, but you feel sick about it. Your magical friends will find out.');next='q2'}
  if(k==='q1d'){if(spec()&&spec().nolie&&m.known){t.push('You try to lie, but you can not. You end up saying nothing.')}else if(pr(.25+st.p.stats.smarts/200+TL('lie')/250))t.push('Your lies are convincing. They are not sure what to believe.');else t.push('They catch you in a lie right away.');next='q2'}
  if(next==='q2'){scene('Questions',t.concat([`Then they ask: ${govQ2()}`]),[{t:'Deny everything',s:'Calm and steady',a:'gc',d:'q2a'},{t:'Tell them',s:'Make it stop',a:'gc',d:'q2b'},{t:'Stay silent',s:'Brave',a:'gc',d:'q2c'}]);return}
  if(k==='q2a'||k==='q2b'||k==='q2c'){if(k==='q2b'){g.coop++;bump('happy',-5);t.push(st.p.era==='anc'||st.p.era==='med'?'You tell them the truth: you are not evil, and you never cursed anything. They do not seem to believe you.':'You tell them a little about the hidden world. You hope your friends there will forgive you.')}else if(k==='q2c'){bump('happy',2);t.push('You say nothing. It is hard, but you are proud of yourself.')}else t.push('You deny it all. They write a long note.');
   scene('Tests',t.concat([`Over the next few weeks, they run tests. ${govTest()}. Each one leaves you tired.`]),[{t:'Show your full power',s:'They will want to keep you longer',a:'gc',d:'t1'},{t:'Hold back and seem weaker',s:'Maybe they will lose interest',a:'gc',d:'t2'}]);return}
  if(k==='t1'||k==='t2'){if(k==='t1'){g.strong=1;bump('health',-5);t.push('You show them what you can do. Their eyes go wide, and they whisper excitedly.')}else{g.hb=1;bump('health',-3);t.push('You hold back and seem much weaker than you are. They look a little disappointed.')}
   const th=st.p.era==='anc'||st.p.era==='med'?R(['"Cooperate, or you will stand trial for witchcraft."','"Help us, or your family loses its land."']):futD()?'"Help us, or your social score drops to zero, forever."':R(['"Cooperate and you could go home by spring. Refuse and you stay here."','"We could bring your family in for questions too."','"Help us, or everyone in your town finds out what you are."']);
   scene('Pressure',t.concat([`They take away your letters and your window, then say: ${th}`]),[{t:'Agree to work for them',s:'Go home, but at a price',a:'gc',d:'deal'},{t:'Refuse',s:'Stay brave',a:'gc',d:'ref'}]);return}
  if(k==='deal'){m.govJob=1;m.gov=5;m.govRec=`Agreed to secretly work for ${govWho()}`;st.gc=null;bump('happy',-6);log(`Agreed to secretly work for ${govWho()} to be released.`);scene('Free, for a price',[`You sign their papers. They let you go home, but now you secretly work for them, helping find other magical people. Every year it will feel a little more wrong.`],[nxt()]);return}
  if(k==='ref'){bump('happy',4);bump('happy',-6);const o=[{t:'Try to escape',s:'Plan carefully',a:'gc',d:'esc'}];const help=m.world||st.npcs.some(n=>n.kn&&n.met&&!n.dead&&n.meter>=50);if(help)o.push({t:'Wait for rescue',s:'Your friends will come',a:'gc',d:'res'});o.push({t:'Wait to be released',s:g.hb?'They may decide you are harmless':'It could take a long time',a:'gc',d:'rel'});
   scene('Holding on',['You refuse. They are not happy, but you feel braver than ever. In the next cell, another magical prisoner whispers that you are not alone.'],o);return}
  if(k==='esc'){if(pr(.3+st.p.stats.smarts/250+(g.strong?0:.1)+TL('stealth')/250)){st.gc=null;m.govRec=`Escaped from ${govPlace()}`;log(`Escaped from ${govWho()}.`);m.escapes++;scene('Escape!',A.gFlee(['Late one night, you slip out through a gap nobody else noticed and run for your life.']),[nxt()]);return}bump('health',-5);bump('happy',-6);scene('Caught again',['They catch you before you reach the gate. They watch you more closely now.'],[{t:'Wait to be released',s:'Nothing else to do',a:'gc',d:'rel'}]);return}
  if(k==='res'){st.gc=null;m.govRec=`Rescued from ${govPlace()} by friends`;log('Rescued by friends from a secret prison.');bump('happy',8);scene('Rescued!',A.gFlee(['One night the lights go out. Your friends from the hidden world burst in, and you all run out together into the dark.']),[nxt()]);return}
  if(k==='rel'){st.gc=null;const quick=g.hb&&!g.strong&&pr(.7);bump('happy',quick?-4:-12);bump('health',quick?0:-5);m.gov=25;m.govRec=`Held by ${govWho()} for ${quick?'a season':'over a year'}, then released`;log(m.govRec+'.');scene('Released',[quick?'After a season, they decide you are not dangerous after all, and let you go home. They will still keep an eye on you.':'You are held for more than a year. Then one day, the door opens, and they let you go. Home has never looked so good.'],[nxt()]);return}
 }
});
// life summary rows for government + Aracinia handled by species row
const _renderEndG=renderEnd;
renderEnd=function(){_renderEndG();const m=mg();if(!m||!m.govRec)return;const dl=document.querySelector('#app .facts');if(dl)dl.insertAdjacentHTML('beforeend',`<div><dt>The government</dt><dd>${esc(m.govRec)}</dd></div>`)};
const _magicPanelG=magicPanel;
magicPanel=function(){const h=_magicPanelG();const m=mg();if(!h||!m||!(m.gov>=15))return h;return h.replace('</ul>',()=>`<li><span class="n">Government attention</span><div class="s">${m.gov>=65?'Very high. They are coming':m.gov>=40?'High. You are being watched':'Rumors are spreading'}</div></li></ul>`)};
// ===== subtle clues before the reveal (real for hidden species, sometimes fake for regular kids)
const SUBTLE={
 elf:['You can hear a conversation from across the yard, clear as anything.','The herbs on the windowsill grow twice as well since you started watering them.','Everyone else is sick this winter. You never even sniffle.'],
 fae:['A stray dog follows you halfway home, tail wagging.','Little kids always want to hold your hand.','You find a coin on the path, then another. Your luck is strangely good lately.','Honey cakes taste better to you than anything else in the world.'],
 dwarf:['You carry a load that makes grown-ups raise their eyebrows.','You collect pretty stones and could stare into a cave for hours.','You fix a broken toy without even thinking about it.'],
 vampire:['You are sleepy all day and wide awake at night.','You got sunburned again after barely an hour outside.','Your hands are always cold, even by the fire.','You can see in the dark better than anyone you know.'],
 merfolk:['You swim like you were born in the water.','You are always thirsty, no matter how much you drink.','You dream about the sea again, deep blue and singing.'],
 giant:['You grow so fast this season that none of your clothes fit.','You accidentally snap a wooden spoon in half.','Your cup cracks in your hand. You were barely squeezing it.'],
 dryad:['Flowers seem to bloom wherever you sit for a while.','You only ever feel completely calm in the woods.'],
 demon:['You always feel warm, even in winter.','A candle flickers wildly when you walk past it.','A visitor seems uneasy around you and keeps glancing your way.'],
 angel:['People tell you things they never tell anyone else. They just trust you.','You scraped your knee yesterday, and today it is already healed.','People say you have a calm way about you.'],
 wechuge:['You love the coldest winter days more than anyone.','You had a strange, hungry dream again, of walking through deep snow.','Your moods come and go like storms.'],
 aracinia:['You climb to the top of the tallest tree like it is nothing.','Someone says your eyes seem big and deep.','A spider walks across your hand. Spiders never bite you.']
};
const hiddenSp=()=>{const m=mg();return m&&m.sp&&!m.known?m.sp:null};
const _beginSeasonC=beginSeason;
beginSeason=function(){_beginSeasonC();const m=mg();if(!m||!st.sc||st.age<5||st.age>17)return;const h=hiddenSp();
 if(h&&pr(st.age>=10?.25:.12)){const l=R(SUBTLE[h]);st.sc.t.push(l);if(!m.clues.includes(l)&&m.clues.length<12)m.clues.push(l)}
 else if(!m.sp&&pr(.04))st.sc.t.push(R(SUBTLE[R(Object.keys(SUBTLE))]))};
const CEV=[{id:'m_notice',w:3,ages:[5,16],era:MAGIC_ERAS,ok:()=>{const m=mg();return m&&!m.known&&!st.done['mn'+st.year]&&(hiddenSp()||pr(.25))},h:'Someone notices',
 ctx:()=>({who:R(['grandma','doctor','kid']),real:!!hiddenSp(),sp:hiddenSp()||R(Object.keys(SUBTLE))}),
 t:c=>{st.done['mn'+st.year]=1;const who={grandma:`Your grandmother holds your face in her hands. "You have old eyes," she says quietly. "Just like my own grandmother did."`,doctor:`At a checkup, the ${st.p.era==='anc'||st.p.era==='med'?'healer':'doctor'} frowns and checks something twice. "Hm. Unusual," ${R(['she','he'])} mutters, but does not explain.`,kid:`At ${st.p.school?'recess':'play'}, a kid points at you. "You're weird. You're not like the rest of us." Everyone laughs, but it sticks with you.`}[c.who];return[who,R(SUBTLE[c.sp])]},
 c:c=>[['Ignore it','Probably nothing',()=>['You shrug it off. Probably nothing. Probably.']],
  ['Ask your parents','They might know something',()=>{if(c.real&&pr(.5)){bump('fam',2);return['Your parents share a look. "There are old stories in our family," your mother says carefully. "When you are older." That is all she will say.']}return['"You are just you, and we love you," your father says, a little too quickly. You can not tell if he is hiding something.']}],
  ['Look it up in old books','Do some research',()=>{bump('smarts',2);if(c.real&&pr(.4+st.p.stats.smarts/300))return[`In a dusty old book, you find stories about the ${SP[c.sp].n}. Some of it sounds a lot like you. You close the book fast, heart pounding.`];return[c.real?'You read for hours, but nothing quite fits. Maybe you are imagining things.':`You find a story about the ${SP[c.sp].n} that seems to fit, but then you notice lots of things that do not fit at all. Maybe it is nothing.`]}],
  ['Ask the strange old neighbor','She knows things',()=>{if(c.real){if(!mg().clues.includes('neighbor'))mg().clues.push('neighbor');return['The old woman next door smiles a knowing smile. "There is more to you than people see, little one. When the time comes, you will know." She gives you a cookie and shuts the door.']}return['The strange old neighbor squints at you for a long time. "No," she says finally. "You are just a regular child. A good one, though." She gives you a cookie.']}]]}];
EV.push(...CEV);for(const e of CEV)EVM[e.id]=e;
// ===== species hobby talents: learn 3 favorite hobbies faster; being too good can make people curious
const SPHOB={elf:['music','art','animal'],fae:['dance','craft','stage'],dwarf:['build','collect','cook'],vampire:['art','games','words'],merfolk:['music','sport','collect'],giant:['fight','sport','build'],dryad:['garden','outdoor','animal'],demon:['cook','fight','stage'],angel:['music','animal','sew'],wechuge:['outdoor','words','fight'],aracinia:['sew','craft','sci']};
const _skillH=skill;
skill=function(k,v){const r=_skillH(k,v);const m=mg();if(m&&m.sp&&v>0&&(SPHOB[m.sp]||[]).includes(k)){const x=Math.max(1,Math.ceil(v*.6));st.p.sk[k]=(st.p.sk[k]||0)+x;
 if(st.p.sk[k]>=12&&pr(.08)){if(m.known){heat(3);D.push(['People are curious how you got so good',false])}else if(st.sc&&st.sc.t)st.sc.t.push(`People keep saying nobody learns ${(TAL[k]||k).toLowerCase()} that fast. It is almost like you were born for it.`)}}return r};
