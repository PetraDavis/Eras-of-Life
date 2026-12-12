// ===== MAGIC SCHOOL: a secret school alongside normal life. p.ms. Loads right after magic.js.
const MSN={anc:'the Grove of Whispers',med:'the Undercroft School',c19:'the Lamplighters\' Academy',c50:'the Starlite Annex',mod:'the Ninth Street Annex'};
const MSWHERE={c19:'a door behind a bookcase in a dusty old library, opening onto gaslit halls where the portraits whisper and the clocks all run backward',c50:'the back door of a closed-down drive-in movie theater, which opens onto long halls lit by floating neon signs and a jukebox that plays songs nobody has written yet',anc:'a hidden grove deep in the woods, where the trees lean in to listen and lessons happen around a fire that never burns out',med:'a cellar under the old abbey, through a door behind the wine barrels, that opens into vaulted halls full of candlelight',mod:'an abandoned building on Ninth Street that looks boarded up from outside but is ten floors bigger inside'};
const msName=()=>MSN[st.p.era]||'the hidden school';
const TEACH=[
 {k:'powers',n:'Ysolde Vane',sp:'elf',pers:'calm',c:'Controlling your powers',d:'Calm and patient. She never raises her voice.'},
 {k:'potions',n:'Mother Brannagh',sp:'dryad',pers:'cheerful',c:'Potion brewing',d:'Laughs every time something explodes.'},
 {k:'creatures',n:'Tobias Underhill',sp:'giant',pers:'kind',c:'Magical creatures',d:'A gentle half-giant with a pocket full of baby moon-moths.'},
 {k:'history',n:'Sable',sp:'vampire',pers:'bookish',c:'Hidden-world history',d:'Was actually there for most of it.'},
 {k:'hunters',n:'Master Orrin Stonebrow',sp:'dwarf',pers:'stubborn',c:'Hiding from hunters',d:'Gruff and strict, but he has kept hundreds of students safe.'},
 {k:'fae',n:'Pell',sp:'fae',pers:'funny',c:'Fae deal rules',d:'Never answers a question directly. Somehow you still learn a lot.'},
 {k:'silk',n:'Veyra Nightloom',sp:'aracinia',pers:'kind',c:'Silk and weaving magic',d:'A gentle Aracinia with huge dark eyes who never raises her voice.'},
 {k:'spirit',n:'Hale Frostmantle',sp:'wechuge',pers:'calm',c:'Calming the wild spirit',d:'A towering wechuge with icy hands and the calmest voice you have ever heard.'}
];
const tch=k=>TEACH.find(t=>t.k===k);
const msOn=()=>!!(st.p&&st.p.ms&&!st.p.ms.grad&&!st.p.ms.quit);
const MSCAREER=[['healer','Heal humans and magical folk alike'],['potion master','Brew and sell potions in the night market'],['guard of the hidden world','Keep the hidden door safe from hunters'],['messenger between worlds','Carry secrets between the two worlds'],['creature keeper','Look after magical creatures'],['council scholar','Keep the hidden world\'s records and history']];
function msCan(){const p=st.p,m=mg();if(!m||!m.world||p.ms||p.msWait===st.year)return false;if(m.sp&&!m.known)return false;return spKnown()||hasGift()||Math.max(...Object.values(p.tal))>=55||p.stats.smarts>=55}
function msGr(v){const s=st.p.ms;s.gr=cl(s.gr+v);D.push([`Magic grades ${v>0?'+':''}${v}`,v>0])}
function msSus(v){const s=st.p.ms;s.sus=cl((s.sus||0)+v);if(v)D.push([`Family suspicion ${v>0?'+':''}${v}`,v<0])}
const msL=v=>v>=85?'Top of the class':v>=70?'Doing well':v>=50?'Getting by':v>=35?'Struggling':'Failing';
function msMate(){const n=makeNPC('teen');n.sp=R(SPK);n.secret=0;n.spOpen=1;n.hidden=1;n.msc=1;n.kn=1;n.age=st.age+R([-1,0,0,1]);n.looks=ri(...SP[n.sp].lv);n.style=R(SP[n.sp].sty);return n}
const msMates=()=>known().filter(n=>n.msc&&n.sp);
// activity
const _magicActs=magicActs;
magicActs=function(){const o=_magicActs();if(msOn()&&st.age<=22)o.unshift({t:`Sneak out to ${msName()}`,s:'Magic school. Do not get caught',a:'msMenu'});return o};
Object.assign(A,{
 msMenu(){const s=st.p.ms,c=[];
  for(const t of TEACH){if(t.k==='powers'&&!spKnown()&&!hasGift())continue;c.push({t:t.c,s:`With ${t.n}${s.mentor===t.k?', your mentor':''}`,a:'msClass',d:t.k})}
  c.push({t:'Hang out with magic classmates',s:msMates().length?msMates().slice(0,2).map(n=>n.first).join(' and '):'Make new friends',a:'msClass',d:'mates'});
  c.push({t:'Back',s:'Pick something else',a:'menu'});
  scene(cap(msName()),[`You slip out ${st.p.era==='mod'?'while your family thinks you are asleep':'after dark'} and make your way to ${msName()}: ${MSWHERE[st.p.era]}.`,`Year ${s.yr+1}. Grades: ${msL(s.gr)}.`],c)},
 msClass(k){const p=st.p,s=p.ms,m=mg();st.energy--;const t=[];let meet=null;
  if(k!=='mates'){s.tc[k]=(s.tc[k]||0)+1;s.cls=(s.cls||0)+1}
  const T=tch(k),mb=s.mentor===k?2:0;
  if(k==='powers'){msGr(3+mb);heat(-3);const g=Object.keys(m.gifts);if(g.length&&pr(.2)){const x=R(g);m.gifts[x]++;t.push(`Your ${GIFT[x].n.toLowerCase()} gets stronger!`)}t.push(spKnown()?R([`${T.n} has you practice switching between human form and true form until it feels as easy as breathing.`,`You learn to keep your tell hidden even when you are scared or upset.`]):'You practice your fae magic until the sparks do exactly what you want.')}
  if(k==='potions'){msGr(3+mb);bump('smarts',2);if(pr(.25)){bump('happy',2);t.push('Your potion explodes into pink smoke and your eyebrows turn blue for a day. Mother Brannagh laughs until she cries.')}else{bump('coins',1);t.push(R(['You brew a sleep potion so good that Mother Brannagh buys a bottle from you.','You make a potion that makes flowers sing. It is mostly useless, and completely wonderful.']))}}
  if(k==='creatures'){msGr(2+mb);bump('happy',3);if(!m.creature&&pr(.3)){m.creature=R(['a tiny dragon-lizard','a moon-moth as big as your hand','a talking crow','a fox with silver fur']);log(`Adopted ${m.creature} at magic school.`);t.push(`${T.n} lets you take home ${m.creature}. It follows you everywhere, and only magical people can see it.`)}else t.push(R(['You feed baby griffins with a spoon. One bites your sleeve and will not let go.','You learn which glowing mushrooms make the forest spirits friendly.','Tobias shows you how to calm a shy unicorn foal.']))}
  if(k==='history'){msGr(2+mb);bump('smarts',3);t.push(R(['Sable tells you about the great hiding, when all the magical folk vanished from the normal world in a single night. "I remember it well," she says.','You learn why dwarves and elves still argue about a bridge built eight hundred years ago.']))}
  if(k==='hunters'){msGr(2+mb);heat(-10);t.push(R(['Master Orrin teaches you how to spot a hunter in a crowd, and how to vanish before they spot you.','You practice blending in until Master Orrin grunts, which from him is high praise.']))}
  if(k==='fae'){msGr(2+mb);s.faeWise=1;t.push(R(['Pell teaches you that every fae deal has a loophole, if you are clever enough to find it.','"Never say thank you to a fae," Pell says. "It means you owe them." You write that down twice.']))}
  if(k==='silk'){msGr(2+mb);skill('art',2);if(mg().sp==='aracinia'&&mg().known){bump('coins',2);t.push('Veyra shows you how to spin silk strong enough to hold a horse and fine enough to see through.')}else t.push(R(['Veyra teaches you to weave enchanted thread that keeps its wearer warm.','You learn why Aracinia silk is worth more than gold in the night market.']))}
  if(k==='spirit'){msGr(2+mb);if(m.sp==='wechuge'&&m.known){spirit(-20-mb*3);t.push(R(['Hale teaches you to breathe slowly and picture deep snow until the wild spirit inside you lies down to sleep.','You practice with Hale, letting the spirit rise a little and then calming it back down. You feel more in control than ever.']))}else{heat(-2);bump('happy',2);t.push(R(['Hale teaches the class how to stay calm when strong feelings take over, magical or not.','You learn the old stories of the wechuge, and why they need friends who are not afraid of them.']))}}
  if(k==='mates'){bump('happy',4);const ms=msMates();if(!ms.length||(ms.length<4&&pr(.5)))meet=msMate();else{const n=R(ms);fbump(n,6);t.push(`You and ${n.first} ${R(['practice spells on the roof','swap snacks from both worlds','race moon-moths down the hall'])}.`)}}
  if(k!=='mates'&&pr(.2)&&msMates().length<5)meet=msMate();
  // sneaking risk
  if(pr(.13)){msSus(12);t.push(R(['On the way home, a floorboard creaks. Did someone hear you?','You get home just as the sun comes up. Your parent gives you a long look at breakfast.']))}
  if(p.path==='school'&&!st.adult&&pr(.3)&&p.gr!=null){p.gr=cl(p.gr-2);t.push('You are so tired the next day that you nod off in normal class.')}
  if(meet){meet.met=1;meet.seen=1;meet.meter=ri(25,40);log(`Met ${meet.n}, ${spA(meet.sp)}, at magic school.`);t.push(`You meet ${meet.n}, ${spA(meet.sp)} who is ${PERS[meet.pers]}. You end up sitting together.`)}
  afterAct(k==='mates'?'Magic classmates':T.c,t)},
 msJoin(){const p=st.p;p.ms={yr:0,gr:50,tc:{},sus:0,mentor:null,join:st.age};log(`Started secret lessons at ${msName()}.`);D.push(['Magic school!',true]);const n=msMate();n.met=1;n.seen=1;n.meter=30;
  scene(cap(msName()),[`On your first night, you find ${msName()}: ${MSWHERE[p.era]}.`,`Your teachers are a mix of every kind of being. ${TEACH.map(t=>`${t.n} (${SP[t.sp].n}) teaches ${t.c.toLowerCase()}`).slice(0,3).join(', ')}, and more.`,`At the welcome feast you sit next to ${n.n}, ${spA(n.sp)}. "First year too?" ${P(n).s} asks.`,'You can now sneak out to magic school as an activity. Keep your grades up in both worlds, and do not let your family catch you.'],[nxt()])}
});
// curse loophole from fae class
const _curse=curse;
curse=function(why){const s=st.p.ms;if(s&&s.faeWise&&pr(.5)){log('Escaped a fae curse with a loophole.');return 'The fae starts to curse you, but you remember what Pell taught you and point out a loophole in the deal. The fae scowls. "Fine. Clever little thing." No curse this time!'}return _curse(why)};
// school years go up
const _magicYear=magicYear;
magicYear=function(){_magicYear();const s=st.p&&st.p.ms;if(s&&msOn()&&s.cls){s.yr++;s.cls=0;if(s.gr>35)s.gr=cl(s.gr-3)}};
// events
const MSEV=[
{id:'ms_invite',w:6,ages:[11,19],era:MAGIC_ERAS,ok:msCan,h:'A secret invitation',
 t:()=>[st.p.era==='mod'?`A text arrives from a number with no digits: "You have been noticed. ${cap(msName())} meets after dark. Lessons are free. Tell no one."`:`A ${R(['crow','moth with glowing wings','small, polite fox'])} drops a folded leaf in your lap. Written on it in silver: "You have been noticed. ${cap(msName())} meets after dark. Lessons are free. Tell no one."`,`It is a secret school for magical folk${spKnown()||hasGift()?'':', and for humans with real talent'}. You would have to sneak out and keep up with ${st.p.path==='school'||st.p.school?'normal school':'your normal life'} too.`],
 c:()=>[['Go to the first lesson','Two lives at once',()=>{A.msJoin();return null}],['Wait a while','Maybe next year',()=>{st.p.msWait=st.year;return['You tuck the invitation away for now. You have a feeling they will ask again.']}],['Say no and learn on your own','Your own way',()=>{st.p.ms={quit:1,self:1,yr:0,gr:0,tc:{}};return['You decide to learn magic your own way. It will be slower, but nobody can tell you what to do. You can practice alone whenever you like.']}]]},
{id:'ms_exam',w:5,ages:[11,24],era:MAGIC_ERAS,ok:()=>msOn()&&st.p.ms.yr+st.p.ms.cls>0&&!st.done['mse'+st.year],h:'Magic exams',
 t:()=>{st.done['mse'+st.year]=1;return[`It is exam night at ${msName()}. ${R(['You have to brew a potion, calm a cranky creature and answer Sable\'s history questions, all before midnight.','You have to hold your human form perfectly while Master Orrin tries to make you slip.'])}`]},
 c:()=>{const go=b=>()=>{const s=st.p.ms,sc=s.gr+ri(-20,20)+b;if(sc>=55){msGr(5);bump('happy',5);log('Passed the magic exams.');return['You pass! Your teachers nod, and Pell gives you a wink.']}msGr(-5);bump('happy',-4);return['You fail a few parts. Your teachers say you can try again next year.']};
  return[['Study all night','Tired but ready',()=>{bump('health',-3);return go(12)()}],['Trust your talent','Wing it',go(0)],['Use a cheating charm','Risky',()=>{if(pr(.5)){msGr(4);return['The charm whispers the answers. Nobody notices. You feel a bit guilty.']}msGr(-10);rbump('trouble',3);return['The charm squeaks out loud in the middle of the exam. Master Orrin is NOT pleased.']}]]}},
{id:'ms_contest',w:3,ages:[11,24],era:MAGIC_ERAS,ok:()=>msOn()&&msMates().length>0&&!st.done['msc'+st.year],h:'The spellcasting contest',
 ctx:()=>({f:R(msMates()).id}),
 t:c=>{st.done['msc'+st.year]=1;const n=npc(c.f);return[`Once a year, ${msName()} holds a friendly magic contest. Your first match is against ${n.n}, ${spA(n.sp)}. The whole school is watching.`]},
 c:c=>{const n=npc(c.f);const go=b=>()=>{if(st.p.ms.gr+ri(0,40)+b>=75){bump('happy',6);rbump('pop',3);fbump(n,3);log('Won the magic school contest.');return[`You win! ${n.first} shakes your hand. "Next year, I am beating you."`]}bump('happy',-2);fbump(n,4);return[`${n.first} wins, fair and square. You both laugh about it after.`]};
  return[['Go big and flashy','Impress the crowd',go(5)],['Be careful and clever','Outthink them',go(st.p.stats.smarts/10)],['Help them when they slip','Good sport',()=>{fbump(n,10);rbump('nice',4);return[`${n.first}'s spell backfires, and you stop to help instead of winning. The teachers clap louder for that than for the winner.`]}]]}},
{id:'ms_trip',w:3,ages:[11,24],era:MAGIC_ERAS,ok:()=>msOn()&&!st.done['mst'+st.year]&&st.p.ms.yr>=1,h:'A magical field trip',
 t:()=>{st.done['mst'+st.year]=1;return['Your class is going on a field trip. Where do you want to go?']},
 c:()=>[['The merfolk reef','Under the sea',()=>{bump('happy',6);return['You drink a breathing potion and swim through a coral city full of singing merfolk. Best day ever.']}],['The dwarven mountain halls','Deep in the stone',()=>{bump('smarts',3);bump('happy',3);return['Dwarves show you forges that have burned for a thousand years. You get a tiny glowing gem as a souvenir.']}],['The edge of the fae court','Dangerous but beautiful',()=>{if(pr(.7)){bump('happy',7);return['You watch the fae dance under a sky with two moons. Pell makes sure nobody accepts any snacks.']}bump('health',-4);return['You accidentally accept a fae cookie and dance for six hours straight. Your legs ache for days.']}]]},
{id:'ms_hscare',w:3,once:1,ages:[11,24],era:MAGIC_ERAS,ok:()=>msOn()&&st.p.ms.yr>=1,h:'A hunter at the school',
 t:()=>[`In the middle of class, the lights flicker. Master Orrin goes very still. "A hunter is outside," he whispers. "Everyone, stay calm."`],
 c:()=>[['Help hide the youngest students','Protect them',()=>{rbump('nice',4);msGr(3);heat(3);return['You lead the little ones into a secret room. The hunter searches but finds nothing. The younger kids think you are a hero.']}],['Help Master Orrin trick the hunter','Fight smart',()=>{if(pr(.6)){msGr(5);heat(-5);bump('happy',5);return['You cast a false trail out the back door. The hunter follows it for miles. Master Orrin actually smiles.']}bump('health',-6);heat(8);return['The hunter catches a glimpse of you before you get away. That was way too close.']}],['Run home','Get out now',()=>{heat(-2);msGr(-2);return['You slip out and run all the way home. The school is fine in the end, but you feel bad for leaving.']}]]},
{id:'ms_sus',w:6,ages:[11,24],era:MAGIC_ERAS,ok:()=>msOn()&&(st.p.ms.sus||0)>=35&&!st.adult,h:'Where do you go at night?',
 t:()=>[`Your ${R(['mother','father'])} is waiting at the door when you get home. "Where have you been going at night? Tell me the truth."`],
 c:()=>{const m=mg();return[['Tell the truth','Magic school',()=>{st.p.ms.sus=0;if(m.famKnows){bump('fam',3);return['"Magic school? Oh, thank goodness, I thought you were in trouble." Your family already knew about magic, so they just make you promise to be careful.']}if(st.p.fam>=55){m.famKnows=1;bump('fam',2);return['It takes a long time to explain. Your parent is shocked, then quiet, then says, "Just promise me you will be safe." Now your family knows your secret.']}m.famKnows=1;bump('fam',-8);return['Your family is frightened and upset. They do not forbid it, but things are tense at home for a while.']}],['Make up an excuse','"I was at a friend\'s house"',()=>{if(spec()&&spec().nolie&&m.known)return['You try to make up an excuse, but you can not lie. You just say "I was learning things," which is technically true. Your parent sighs.',(msSus(-10),'')].filter(Boolean);if(pr(.3+st.p.stats.smarts/200+(typeof tlv==='function'?tlv('lie'):0)/250)){msSus(-20);return['Your parent believes you. Phew.']}msSus(5);bump('fam',-4);return['Your parent does not believe you. You are grounded for a week.']}],['Promise to stop sneaking out','Lie low for a while',()=>{msSus(-25);msGr(-4);return['You stay home for a while. Your grades at magic school slip, but your family relaxes.']}]]}},
{id:'ms_mentor',w:5,once:1,ages:[11,26],era:MAGIC_ERAS,ok:()=>msOn()&&!st.p.ms.mentor&&TEACH.some(t=>(st.p.ms.tc[t.k]||0)>=4),h:'A teacher notices you',
 ctx:()=>{const L=TEACH.filter(t=>(st.p.ms.tc[t.k]||0)>=4);return{k:R(L).k}},
 t:c=>{const T=tch(c.k);return[`After class, ${T.n} asks you to stay behind. ${T.d} "You have real promise," ${T.n.split(' ').pop()} says. "I would like to teach you myself, one on one."`]},
 c:c=>{const T=tch(c.k);return[['Yes, please!','Get a mentor',()=>{st.p.ms.mentor=c.k;msGr(4);log(`${T.n} became your mentor at magic school.`);return[`${T.n} is now your mentor. Your ${T.c.toLowerCase()} lessons will go much better from now on.`]}],['No, thank you','You like learning with everyone',()=>['You say no politely. The teacher nods, and still keeps an eye out for you.']]]}},
{id:'ms_crush',w:3,once:1,ages:[12,19],era:MAGIC_ERAS,ok:()=>msOn()&&!st.p.crush&&!st.p.date&&msMates().length>0,h:'A magical crush',
 ctx:()=>({f:R(msMates()).id}),
 t:c=>{const n=npc(c.f);return[`Every time ${n.n} walks into class, your spells go a little wonky. You might have a crush on ${P(n).o}.`]},
 c:c=>{const n=npc(c.f);return[['Admit it to yourself','Crush!',()=>{st.p.crush=n.id;bump('happy',3);return[`You have a crush on ${n.first}, ${spA(n.sp)}. Now you just have to figure out what to do about it.`]}],['Ignore it','Focus on magic',()=>{msGr(2);return['You focus on your lessons. Mostly.']}]]}},
{id:'ms_rival',w:2,once:1,ages:[11,22],era:MAGIC_ERAS,ok:()=>msOn()&&rivals().length<4,h:'A rival at magic school',
 t:()=>{const n=newRival('magic');n.sp=R(SPK);n.hidden=1;n.spOpen=1;n.msc=1;n.kn=1;st.msr=n.id;return[`${n.n}, ${spA(n.sp)}, thinks ${spKnown()||hasGift()?'you are a show-off':'humans do not belong at magic school'}. ${cap(P(n).s)} trips you up in every class.`]},
 c:()=>{const n=npc(st.msr);return[['Prove them wrong','Be the best',()=>{msGr(4);rvbump(n,3);return['You work twice as hard. Your grades go up, and that drives them crazy.']}],['Try to be friends','Kill them with kindness',()=>{rvbump(n,-12);return[`${n.first} looks confused, then a little less angry.`]}],['Hex their shoes','Petty, but fun',()=>{rvbump(n,8);rbump('trouble',3);msGr(-3);return['Their shoes squeak like ducks for a whole day. Everyone laughs. Master Orrin gives you extra homework.']}]]}},
{id:'ms_grad',w:10,once:1,ages:[16,26],era:MAGIC_ERAS,ok:()=>msOn()&&st.p.ms.yr>=3,h:'Magic school graduation',
 t:()=>{const s=st.p.ms,mt=s.mentor?tch(s.mentor):null;return[`After ${s.yr} years of sneaking out at night, you graduate from ${msName()}. ${s.gr>=85?'You are top of your class!':s.gr>=60?'You did really well.':'You made it, and that is what counts.'}${mt?` ${mt.n} gives you a hug and says you were the best student they ever had.`:''}`,'Now it is time to choose a magical career in the hidden world.']},
 c:()=>MSCAREER.slice().sort(()=>Math.random()-.5).slice(0,4).map(([j,d])=>[cap(j),d,()=>{const s=st.p.ms;s.grad=1;s.career=j;mg().job=j;bump('happy',8);log(`Graduated from ${msName()} and became a ${j}.`);return[`You are now a ${j} of the hidden world. You can work at it whenever you visit the hidden world, and you still have your normal life too.`]}])}
];
EV.push(...MSEV);for(const e of MSEV)EVM[e.id]=e;
// panel and summary
const _magicPanel=magicPanel;
magicPanel=function(){let h=_magicPanel();const s=st.p.ms;if(!s||s.quit)return h;const line=`<li><span class="n">Magic school</span><div class="s">${esc(s.grad?`Graduated from ${msName()} as a ${s.career}`:`${cap(msName())}, year ${s.yr+1}. ${msL(s.gr)}${s.mentor?`. Mentor: ${tch(s.mentor).n}`:''}${s.sus>=20?`. Family suspicion ${s.sus}`:''}`)}</div></li>${mg().creature?`<li><span class="n">Magical pet</span><div class="s">${esc(cap(mg().creature))}</div></li>`:''}`;
 if(!h)return `<section class="card panel"><h3>Magic</h3><ul class="ppl">${line}</ul></section>`;return h.replace('<ul class="ppl">',()=>'<ul class="ppl">'+line)};
const _renderEnd2=renderEnd;
renderEnd=function(){_renderEnd2();const s=st.p.ms;if(!s||s.quit)return;const dl=document.querySelector('#app .facts');if(dl)dl.insertAdjacentHTML('beforeend',`<div><dt>Magic school</dt><dd>${esc(s.grad?`Graduated from ${msName()}, became a ${s.career}`:`Studied at ${msName()} for ${s.yr} year${s.yr===1?'':'s'}`)}</dd></div>`)};

// every magical kid gets invited right after discovery (and a year after waiting)
const _nextMS=A.next;
A.next=function(){const p=st.p,m=mg();if(m&&(spKnown()||hasGift())&&!p.ms&&st.age>=11&&st.age<=19&&m.world&&p.msWait!==st.year&&!st.done['msinv'+st.year]&&!st.adult2x){st.done['msinv'+st.year]=1;evScene('ms_invite',null);return}_nextMS()};
// learning alone if you said no
const _magicActsS=magicActs;
magicActs=function(){const o=_magicActsS();const s=st.p.ms;if(s&&s.self&&(spKnown()||hasGift()))o.push({t:'Practice magic alone',s:'Slow, but your own way',a:'msSelf'});return o};
A.msSelf=function(){st.energy--;heat(-2);bump('happy',2);if(typeof tlUp==='function')tlUp('magic',3);afterAct('Practicing alone',[R(['You find a quiet place and practice until your magic does what you want.','You make mistakes, but each one teaches you something.'])])};
