// ===== STARBORN (Petra approved 2026-12-12). Loads after hunters.js. The only species that can also appear in the 1800s and 1950s.
SP.starborn={n:'Starborn',a:'a',lv:[84,96],sty:['striking'],life:400,ageless:1,
 birth:'The midwife says a star fell across the sky the night you were born, so bright it lit up the whole room. Your eyes are an unusual blue, and there is a streak of white in your black baby hair.',
 kid:['You could stare at the night sky for hours. You know every star by heart before you can read.','Some nights you wake up standing at the window, looking up, with no idea how you got there.','You make lucky guesses all the time. You knew it would rain, and you knew who was at the door before they knocked.','Animals go very still and quiet around you, like they are listening for something.'],
 late:'Your eyes have turned a striking blue, and your black hair has turned almost blue, with a soft white shine on it. One night when you are upset, your skin gives off the faintest silver glow, just for a second.',
 tell:'striking light blue or very dark blue eyes, and black, almost-blue hair with a white shine',tshort:'blue eyes and white-shining hair',
 weak:'Cloudy nights and the new moon leave you weak and sad, and your glow can slip out when your feelings run high.',
 reveal:'On the night of a great meteor shower, you climb onto the roof to watch. As the stars streak across the sky, you start to rise. Your feet leave the roof. Your skin turns midnight blue and fills with tiny stars, your hair turns midnight blue with purple undertones, and a halo of stardust circles your head. You float, glowing, high above the sleeping town. A soft voice like wind chimes speaks in your mind: "Welcome home, little star. You are Starborn."',
 glimpse:'your midnight-blue skin full of stars, a halo of stardust, and your feet floating above the ground',
 boost:p=>{p.stats.smarts=cl(p.stats.smarts+10);p.tal.words=cl(p.tal.words+10,1,99)},
 pw:[['Fly under the stars','Night flight',()=>{bump('happy',8);return[R(['You rise into the night sky and fly until the town is just a scatter of tiny lights below you.','You fly so high the air turns cold and the stars feel close enough to touch.'])]},.1],
  ['Dream the future','Glimpses in your sleep',()=>{bump('smarts',2);if(typeof tlUp==='function')tlUp('perc',2);return['You fall asleep under the open sky and dream. '+R(['You see a friend about to make a big mistake, and you warn them just in time.','You dream of a storm three days before it comes, and help your family get ready.','You dream of a stranger with a kind face. A week later, you meet them.'])]},.01],
  ['Turn insubstantial','Slip through walls for a while',()=>{heat(-3);if(typeof tlUp==='function')tlUp('stealth',2);return['You let yourself go thin as starlight. For a few minutes you walk straight through walls and doors, unseen and untouchable.']},.03],
  ['Glow softly','Light up the dark',()=>{bump('happy',4);return['You let your soft silver glow fill a dark room. It is calm and beautiful, like moonlight.']},.06],
  ['Make stardust','Tiring. Once a season',()=>{const m=st.p.mg,k='sd'+st.year+'_'+st.season;if(st.done[k])return['You try, but only a few sparkles come out. You need to rest before you can make more.'];st.done[k]=1;m.dust=(m.dust||0)+1;bump('health',-2);return[`You cup your hands and glittering stardust pours out between your fingers. It leaves you tired and a little dizzy. You save it in a little jar. You have ${m.dust} jar${m.dust>1?'s':''} now.`]},.02]],
 end:'At the very end of your long, long life, you float up into the night sky one last time and become a point of light. On clear nights, people say there is one star that seems to shine just a little brighter.'};
SPK.push('starborn');
REVAGE.starborn=[12,14];
SUBTLE.starborn=['You stay up way too late staring at the stars again.','You wake up standing at the window, with no idea how you got there.','You guess the answer before anyone says it. Again.','The dog goes quiet and still whenever you walk in.'];
SPHOB.starborn=['outdoor','words','sci'];
SPTL.starborn=['stealth','perc','smart'];
TELLH.starborn=3;TELLSEE.starborn='your striking blue eyes and the white shine on your almost-blue black hair';
const sbE=()=>!!(mg()&&mg().sp==='starborn'&&mg().known);
const SBERAS=[...MAGIC_ERAS,'c19','c50'];
const SB19=()=>st.p&&(st.p.era==='c19'||st.p.era==='c50');

// 1800s and 1950s now have all species and the hidden world too (Petra 2026-12-12)
if(!MAGIC_ERAS.includes('c19'))MAGIC_ERAS.push('c19','c50');
for(const id of ['m_kidclue','m_lateclue','m_reveal','m_notice','m_caught','m_noage','m_tellpartner','g_rumor','g_watch','g_knock','h_arrive','h_young','h_test','h_ffknow','h_torn','h_climax','ll_stare','ll_letgo','ll_pdies','ll_grave','ll_whisper','ll_recog','ll_kin'])if(EVM[id])EVM[id].era=SBERAS;
// hunters + fake deaths for the 1800s and 1950s
const _hWhoSB=hWho;hWho=function(){const e=st.p.era;if(e==='c19')return R(['gov','church','family']);if(e==='c50')return R(['gov','gov','family']);return _hWhoSB()};
DISG.c19='Wear a wide hat and tinted spectacles';DISG.c50='Wear sunglasses and a hat pulled low';
LLMETH.c19=[['sea','Lost at sea','A steamship that never arrives',.12],['fire','A fire in the night','Your house burns down',.02],['fever','A sudden fever','Easy to believe in these times',.06]];
LLMETH.c50=[['car','A car accident','A crash on a lonely road',.02],['plane','A small plane crash','Over the ocean, nothing found',.06],['sea','Lost at sea','A boating trip gone wrong',.1]];

// how each era reacts when people find out
function sbReact(){const p=st.p,e=p.era,fut=typeof isFut==='function'&&isFut();
 if(fut){if(typeof FB==='function'&&FB()){bump('happy',4);if(typeof p.fame==='number')p.fame+=5;return 'People are fascinated, and space colonies call Starborn lucky. A ship captain asks if you would like to train as a navigator.'}gov(10);return 'The Agency wants to control you, or use you as a symbol. But in the lower streets, rebels whisper that a Starborn is a sign of hope.'}
 if(e==='anc'){rbump('pop',3);gov(5);return 'Word spreads that a child of the sky gods lives among you. People leave little gifts at your door, the temple priests want you for the temple, and a rival tribe might want to steal you away.'}
 if(e==='med'){if(pr(.5)){rbump('nice',2);gov(4);return 'Some whisper that you are an angel, or a saint. The nobles start inviting you to court as a lucky charm.'}heat(8);gov(8);return 'Some call you an angel, but others whisper "witch" and "demon\'s trick." The church wants to judge you.'}
 if(e==='c19'){heat(4);gov(5);return 'Astronomers write letters asking to study you, a traveling show offers good money to put you on display, and revival preachers argue about you from their pulpits.'}
 if(e==='c50'){gov(12);return 'People are sure you came from another planet. Newspapers print "STAR '+(p.g==='girl'?'GIRL':'BOY')+'" headlines, and men in dark suits start parking across the street.'}
 gov(6);if(typeof p.fame==='number')p.fame+=3;return 'Within hours, it is all over the internet. Some say you are an alien, some say it is a hoax, and space agencies want to study you.'}
for(const id of ['m_caught','fu_mgseen']){const e=EVM[id];if(!e)continue;const _c=e.c;e.c=function(c){return _c(c).map(o=>[o[0],o[1],function(){const r=o[2].apply(this,arguments);if(Array.isArray(r)&&/truth/i.test(o[0])){if(sbE())r.push(sbReact());else{const x=eraReact();if(x)r.push(x)}}return r}])}}

// weaknesses: cloudy nights and the new moon; glow slips
const _newYearSB=newYear;
newYear=function(){_newYearSB();try{if(sbE()&&st.age>=12){bump('happy',-3);bump('health',-1)}}catch(e){console.error(e)}};
const SBEV=[{id:'m_glow',w:3,ages:[10,1000],era:SBERAS,ok:()=>mg()&&mg().sp==='starborn'&&!st.done['mgl'+st.year],h:'Glowing',
 t:()=>{st.done['mgl'+st.year]=1;const k=mg().known;return[R(['Something wonderful happens, and you laugh so hard that','You get so upset in an argument that','At a sad goodbye, your feelings rise up so fast that'])+' your skin starts to glow softly silver.',k?'You need to hide it, fast.':'What is happening to you?']},
 c:()=>[['Hide it','Cover your arms and look away',()=>{if(pr(.4+TL('stealth')/200)){return['You pull your sleeves down and take slow breaths until the glow fades. Nobody noticed.']}heat(5);return['You try to hide it, but someone saw a strange shimmer. They give you an odd look.']}],
  ['Blame the light','"It is just the sunset"',()=>{if(pr(.35+TL('lie')/150))return['"Must be the light," you laugh. They shrug. Close one.'];heat(6);return['Nobody quite believes you.']}],
  ['Calm down slowly','Breathe',()=>{if(typeof tlUp==='function')tlUp('magic',1);return['You close your eyes and breathe until the glow sinks back inside you.']}]]},
{id:'m_cloud',w:2,ages:[12,1000],era:SBERAS,ok:()=>sbE()&&!st.done['mcl'+st.year],h:'A starless night',
 t:()=>{st.done['mcl'+st.year]=1;return['A whole week of thick clouds and a new moon. Without the stars, you feel weak, tired and sad, like a candle running low.']},
 c:()=>[['Rest and wait it out','Be gentle with yourself',()=>{bump('health',2);bump('happy',-2);return['You rest. When the clouds finally break, you feel the starlight fill you back up.']}],
  ['Push through it','Keep going',()=>{bump('health',-3);return['You keep going, but you are exhausted by the end of the week.']}],
  ['Fly above the clouds','Find the stars',()=>{if(!sbE())return[];heat(4);bump('happy',6);return['You fly up through the clouds into the clear night above. The stars are waiting for you. Someone below may have seen a light rise into the sky.']}]]}];
EV.push(...SBEV);for(const e of SBEV)EVM[e.id]=e;

// kids: only rarely passed down
const _newKidSB=A.newKid;
A.newKid=function(adopt){const r=_newKidSB(adopt);const k=(st.p.kids||[])[st.p.kids.length-1];if(k&&k.sp==='starborn'&&!adopt&&pr(.85))delete k.sp;return r};

// magic school: the stargazer
TEACH.push({k:'stars',n:'Ilsa Morrow',sp:'starborn',pers:'calm',c:'Reading the stars',d:'A quiet stargazer who teaches from a rooftop observatory, and only speaks when it matters.'});
let sbPre=null;
const _msClassSB=A.msClass;
if(_msClassSB)A.msClass=function(k){if(k==='stars'){const s=st.p.ms,mb=s.mentor===k?2:0;msGr(2+mb);bump('smarts',2);if(typeof tlUp==='function'){tlUp('perc',1);tlUp('smart',1)}
  sbPre=sbE()?[R(['On the rooftop, Ilsa teaches you to read the future in the stars, but only small, gentle glimpses.','Ilsa shows you how to float just high enough to see over the town, then come down so softly nobody notices.'])]:[R(['Ilsa points her telescope at a far-off star. "Every one of them has a story," she says quietly. "Learn to listen."','You learn to find your way anywhere by the stars. You will never be lost again.'])]}
 _msClassSB(k)};
const _afterActSB=afterAct;
afterAct=function(h,t){if(sbPre){const x=sbPre;sbPre=null;t=x.concat(t||[])}return _afterActSB(h,t)};

// ===== STARDUST uses (Petra 2026-12-12): sell, heal, gift, hidden-world trade. Not wishes or crafting.
const _magicActsSD=magicActs;
magicActs=function(){const o=_magicActsSD();const m=mg();if(sbE()&&(m.dust||0)>0)o.push({t:'Use your stardust',s:`${m.dust} jar${m.dust>1?'s':''}`,a:'sdMenu'});return o};
const sdTake=()=>{const m=mg();m.dust=Math.max(0,(m.dust||0)-1)};
Object.assign(A,{
 sdMenu(){const m=mg(),p=st.p,c=[{t:'Sell a jar',s:'Secret money. Selling a lot gets noticed',a:'sdDo',d:'sell'},{t:'Heal yourself',s:'A pinch on a wound',a:'sdDo',d:'healme'}];
  const f=known().filter(n=>n.meter>=40).slice(0,3);for(const n of f)c.push({t:`Heal ${n.first}`,s:'When they are sick or hurt',a:'sdDo',d:'heal:'+n.id});
  if(p.pet&&!p.pet.dead)c.push({t:`Heal ${p.pet.n}`,s:`Your ${p.pet.k}`,a:'sdDo',d:'pet'});
  const g=[];const pt=partner&&partner();if(pt)g.push(pt);for(const n of known().filter(n=>n.meter>=30))if(!g.includes(n)&&g.length<4)g.push(n);for(const n of g)c.push({t:`Give ${n.first} a vial`,s:'A gift they will never forget',a:'sdDo',d:'gift:'+n.id});
  if(m.world){c.push({t:'Trade it in the hidden world',s:'Magical folk pay well',a:'sdDo',d:'trade'});if(m.favor===1&&m.dust>=2)c.push({t:'Pay off your fae favor',s:'2 jars. The fae love stardust',a:'sdDo',d:'favor'})}
  c.push({t:'Back',s:'Pick something else',a:'menu'});scene('Your stardust',[`You have ${m.dust} jar${m.dust>1?'s':''} of glittering stardust. It is rare, beautiful, and a little bit magic.`],c)},
 sdDo(d){const m=mg(),p=st.p,t=[];st.energy--;
  if(d==='sell'){sdTake();const pay={anc:3,med:3,c19:4,c50:4,mod:5}[p.era]||4;bump('coins',pay);m.dustSold=(m.dustSold||0)+1;if(m.dustY!==st.year){m.dustY=st.year;m.dustN=0}m.dustN++;
   t.push(`You sell a jar to a ${p.era==='mod'?'very quiet online buyer':p.era==='c50'?'jeweler who asks no questions':'collector of rare things'} for ${pay} coins.`);if(m.dustN>=2){gov(8);heat(4);t.push('That is a lot of strange glittering dust turning up. People are starting to ask where it comes from.')}else gov(2)}
  else if(d==='healme'){sdTake();bump('health',8);t.push('You rub a pinch of stardust on a cut and an aching bruise. By morning, both are gone.')}
  else if(d==='pet'){sdTake();p.pet.bond=cl((p.pet.bond||50)+6);bump('happy',3);t.push(`${p.pet.n} has been poorly. You sprinkle a little stardust in ${p.pet.n}'s water, and the next day your ${p.pet.k} is bouncing around like new.`)}
  else if(d.startsWith('heal:')){const n=npc(d.slice(5));sdTake();fbump(n,6);t.push(`${n.first} has been sick for days. You slip a pinch of stardust into ${P(n).p} tea. By morning ${P(n).s} feels wonderful. "I do not know what happened, but I feel amazing!"`);if(!n.kn&&!n.sp&&pr(.25)){heat(3);t.push(`${n.first} gives you a curious look. "Did you put something in my tea?"`)}}
  else if(d.startsWith('gift:')){const n=npc(d.slice(5));sdTake();fbump(n,12);if(partner&&partner()===n)n.rom=cl((n.rom||50)+10);bump('happy',3);t.push(`You give ${n.first} a tiny glass vial of glittering stardust. ${cap(P(n).s)} holds it up to the light, amazed. "It is the most beautiful thing anyone has ever given me."`);
   if(!n.kn&&!n.sp&&pr(.35)){if((n.open||50)>=65&&n.meter>=60){n.kn=1;t.push(`Later, ${n.first} asks quietly, "This is not from any shop, is it? It is from you." You nod. ${cap(P(n).s)} smiles. "Your secret is safe."`)}else{heat(4);t.push(`But ${n.first} keeps asking where you got it. You have to change the subject twice.`)}}}
  else if(d==='trade'){sdTake();bump('coins',6);t.push(R(['A fae merchant at the night market pays you twice what any human would.','A dwarf trades you a fine little gemstone for a jar, then sells the gem back for coins. Everyone wins.']))}
  else if(d==='favor'){sdTake();sdTake();m.favor=2;m.favorZ=null;log('Paid off a fae favor with stardust.');bump('happy',5);t.push('You hold out two jars of stardust. The fae\'s eyes go wide and greedy. "Stardust! Well. I suppose we are even." Your debt is paid.')}
  afterAct('Your stardust',t)}
});
// the government wants the stardust
const _govTestSB=govTest;
govTest=function(){return mg()&&mg().sp==='starborn'?'They make you produce stardust again and again, weighing every speck, and ask how much more you can make. Then they test how long you can stay insubstantial, with the lights turned off to see you glow':_govTestSB()};

// ===== 1800s and 1950s: how people react when they find out what you are (Petra 2026-12-12)
const fameUp=v=>{if(typeof st.p.fame==='number')st.p.fame=Math.min(100,st.p.fame+v);else st.p.fame=v};
const ERAREACT={
 c19:{
  elf:()=>{bump('coins',2);heat(3);return 'People whisper that you are a "fairy changeling" from the old tales. A wealthy folklorist writes to you, eager to "add you to their collection of curiosities."'},
  fae:()=>{heat(5);return 'Country folk remember the old stories and grow afraid. Neighbors start leaving iron nails and slices of bread on their doorsteps to keep you away.'},
  dwarf:()=>{bump('coins',2);rbump('pop',-1);return 'A mining company offers you good money to work their deepest tunnels, while gossips in town call you a goblin behind your back.'},
  vampire:()=>{heat(14);gov(4);return 'Everyone has read the vampire novels, and now they are terrified. Word reaches the monster hunters in the city, and you are suddenly at the very top of their list.'},
  merfolk:()=>{heat(8);return 'Sailors have told legends about your kind for centuries. Now whalers and traveling showmen both start asking where they might find you.'},
  giant:()=>{bump('coins',2);return 'A circus offers to make you their star strongman, and a factory owner wants you working his heaviest machines.'},
  dryad:()=>{bump('happy',4);fameUp(3);return 'Romantic poets adore you. They call you a true spirit of nature and write long, swooning poems about you.'},
  demon:()=>{heat(8);bump('happy',-3);return 'People say you are possessed. A traveling preacher shows up at your door with a Bible and holy water, determined to perform an exorcism.'},
  angel:()=>{rbump('nice',3);heat(4);return 'People treat you as holy. Crowds start gathering outside your home, hoping you will heal them.'},
  wechuge:()=>{heat(10);return 'You fit the old "wild man" legends perfectly. Hunters and explorers start tracking you through the woods, hoping to bring back proof.'},
  aracinia:()=>{heat(10);gov(4);return 'Naturalists want your silk badly, but most people just scream "Monster!" and run.'},
  felisari:()=>{if(pr(.5)){rbump('pop',2);return 'Some people think you are charming, like a storybook cat come to life.'}heat(6);return 'Some whisper that you are a witch\'s cat come to life, and lock their doors at night.'}},
 c50:{
  elf:()=>{fameUp(5);gov(6);return 'People are sure you are from another planet. A Hollywood studio calls, wanting to put you in a picture.'},
  fae:()=>{fameUp(5);gov(6);return 'Folks decide you must be a visitor from outer space. A Hollywood agent wants to sign you on the spot.'},
  dwarf:()=>{gov(10);return 'Rumors spread that you are a secret Soviet experiment. Men in dark suits start asking your neighbors questions.'},
  vampire:()=>{heat(8);rbump('pop',3);return 'There is a monster-movie panic in town. Grown-ups are terrified, but the teenagers think you are the coolest thing they have ever seen.'},
  merfolk:()=>{gov(10);return 'The Navy gets very interested. They want you for "special submarine work."'},
  giant:()=>{gov(10);return 'The army wants you. An officer keeps showing up to talk about "super soldier programs."'},
  dryad:()=>{bump('happy',2);return 'People think you are a sweet oddity. A few neighbors ask for gardening tips, and then mostly forget about it.'},
  demon:()=>{heat(10);return 'Church groups panic, and a TV preacher starts talking about you on his show.'},
  angel:()=>{fameUp(8);rbump('nice',2);return 'People call it a miracle. Your face ends up on a magazine cover.'},
  wechuge:()=>{fameUp(6);heat(8);return 'The tabloids go wild: "BIGFOOT FOUND IN TOWN!" Monster-hunters with cameras show up from three states away.'},
  aracinia:()=>{heat(14);gov(12);return 'It is like a real giant-spider movie come to life, and people are terrified. The government quietly sends someone to ask about your silk.'},
  felisari:()=>{fameUp(6);heat(4);return `You become a famous pin-up "cat ${st.p.g==='girl'?'girl':'boy'}." Everyone wants a photo, but some people are suspicious.`}}};
function eraReact(){const m=mg(),e=st.p.era;if(!m||!m.known||!m.sp||!ERAREACT[e]||!ERAREACT[e][m.sp])return '';return ERAREACT[e][m.sp]()}
