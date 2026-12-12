// ===== FELISARI: graceful cat folk (Petra approved 2026-12-12). Loads right after talents.js. Adds to SP/SPK/REVAGE/SUBTLE/SPHOB/SPTL/TEACH without editing other files.
SP.felisari={n:'Felisari',a:'a',lv:[52,66],sty:['striking','cute'],life:30,
 birth:'The family cat, who never likes anyone, curls up in your cradle and purrs all night. Your parents laugh about it for years.',
 kid:['Every cat in the neighborhood follows you home. You never even call them.','You nap in sunny spots on the floor like it is the best place in the world, and you HATE bath time.','You fall off the fence and somehow land on your feet. You were not even trying.'],
 late:'At night, your eyes catch the candlelight and shine back, like a cat\'s. Your sibling screams, then swears they imagined it. You can also hear people whispering two rooms away.',
 tell:'eyes that shine in the dark, and always landing on your feet',tshort:'shining eyes',
 weak:'You hate water, strong smells make you sneeze nonstop, and you get restless if you stay indoors too long.',
 reveal:'One night you climb onto the roof to watch the moon, and the tiles give way. You twist in the air, land softly on all fours, and feel your ears shift and a tail curl out behind you. In the dark, your eyes glow gold. A tall figure with cat ears and fur markings steps out of the shadows and purrs a laugh. "Finally. You are Felisari, little one. One of the cat folk. Come, there is so much to show you."',
 glimpse:'your cat ears, your tail, and your eyes glowing gold in the dark',
 boost:p=>{p.tal.sport=cl(p.tal.sport+15,1,99);p.stats.health=cl(p.stats.health+5)},
 pw:[['Roam the rooftops at night','Jump and run free',()=>{st.p.mg.fed=1;bump('happy',6);return['You leap from roof to roof under the moon, landing without a sound. You feel more free than you have in weeks.']},.06],
  ['Purr to calm someone','A soothing gift',()=>{const f=bestFriend();bump('happy',3);if(f){fbump(f,6);return[`${f.first} is having an awful day. You sit close and let a soft purr rumble in your chest. Slowly ${P(f).s} relaxes and smiles. "I do not know what you did, but thank you."`]}rbump('nice',2);return['A crying little kid calms down the moment you sit beside them and purr quietly. Their parent thanks you, puzzled.']},.04],
  ['Use your night vision','See what others miss',()=>{bump('smarts',2);if(typeof tlUp==='function')tlUp('perc',2);return['You walk through the dark streets seeing everything clearly. You spot a lost coin purse and a secret meeting nobody else noticed.']},.02],
  ['Move silently','Sneak anywhere',()=>{heat(-4);if(typeof tlUp==='function')tlUp('stealth',2);return['You practice moving so quietly that even the dogs do not notice you. Being hard to notice keeps you safe.']},.01],
  ['Listen with your sharp hearing','Hear every secret',()=>{bump('smarts',1);bump('happy',2);return[R(['You hear two people three houses away planning a surprise party. You act very surprised later.','You hear a hunter\'s footsteps long before he turns the corner, and you are gone before he arrives.'])]},.02]],
 end:'At the very end, you curl up in a warm patch of sunlight, purring softly, and drift off. Cats gather at your door for days afterward.'};
SPK.push('felisari');
REVAGE.felisari=[12,14];
SUBTLE.felisari=['A stray cat follows you all the way home again.','You fall asleep in a sunny spot by the window and wake up very happy.','You can see in the dark better than anyone you know.','You would rather do anything than take a bath.'];
SPHOB.felisari=['sport','dance','games'];
SPTL.felisari=['stealth','perc'];
SPTL.aracinia=['stealth','smart','perc'];
const fel=()=>!!(mg()&&mg().sp==='felisari'&&mg().known);

// government test
const _govTestF=govTest;
govTest=function(){return mg()&&mg().sp==='felisari'?'They splash you with cold water and wave strong-smelling jars under your nose to find your weakness, then measure how high you can jump':_govTestF()};

// restless indoors: if you never got out to roam this year (checked before the yearly upkeep resets it)
const _newYearF=newYear;
newYear=function(){try{const m=mg();if(fel()&&st.age>=13&&!m.fed){bump('happy',-4);D.push(['Restless from staying indoors',false]);log('Felt restless and cooped up all year.')}}catch(e){console.error(e)}_newYearF()};

// weakness and tell events
const FELEV=[
{id:'m_water',w:2,ages:[10,200],era:MAGIC_ERAS,ok:()=>fel()&&!st.done['mwat'+st.year],h:'Into the water',
 t:()=>{st.done['mwat'+st.year]=1;return[R([`Your friends want to go swimming in the ${st.p.era==='anc'||st.p.era==='med'?'river':'lake'}.`,'A huge rainstorm hits just as you need to walk across town.','Someone jokingly threatens to push you into the fountain.'])+' Every hair on your body stands on end.']},
 c:()=>[['Grit your teeth and do it','Be a good sport',()=>{bump('happy',-4);bump('health',-2);const f=bestFriend();if(f)fbump(f,3);return['You do it. You hate every second, and you shiver for an hour, but your friends had fun with you.']}],
  ['Make an excuse','Stay dry',()=>{bump('happy',-1);const f=bestFriend();if(f)fbump(f,-2);return['You say you have a cold. Your friends shrug, a little disappointed.']}],
  ['Hiss and jump away','Pure instinct',()=>{heat(6);bump('happy',1);return['Before you can stop yourself, you hiss and leap backward higher than any person should. Everyone stares. "Did you just HISS?"']}]]},
{id:'m_smell',w:2,ages:[10,200],era:MAGIC_ERAS,ok:()=>fel()&&!st.done['msm'+st.year],h:'A strong smell',
 t:()=>{st.done['msm'+st.year]=1;return[R(['A merchant is selling strong perfumes at the market.','Someone is cooking a giant pot of garlic and onions next door.','Your aunt has started wearing a very, very strong perfume.'])+' Your nose starts tingling right away.']},
 c:()=>[['Hold it in','Try not to sneeze',()=>{if(pr(.5)){bump('happy',-1);return['You hold your breath until your eyes water, but you make it through without a sneeze.']}bump('happy',-3);return['You sneeze eleven times in a row. Everyone counts.']}],
  ['Leave quickly','Get some fresh air',()=>{bump('happy',-1);return['You slip outside and breathe fresh air. Much better.']}],
  ['Laugh it off','Make it a joke',()=>{rbump('pop',1);bump('happy',1);return['You sneeze so many times you start laughing, and soon everyone is laughing with you.']}]]},
{id:'m_feet',w:3,once:1,ages:[6,200],era:MAGIC_ERAS,ok:()=>mg()&&mg().sp==='felisari',h:'A long fall',
 t:()=>[`You ${st.age<13?'climb too high in a tree':'lose your footing on a ladder'} and fall. Halfway down, your body twists all by itself, and you land softly on your feet.`],
 c:()=>{const m=mg();return[['Brush it off','"Lucky landing!"',()=>{if(!m.known){const cl0='You fell and landed perfectly on your feet without trying.';if(!m.clues.includes(cl0))m.clues.push(cl0);return['You laugh it off, but your heart is pounding. That was not luck. Your body knew exactly what to do.']}heat(3);return['"Lucky landing!" you say. People nod, but one person gives you a long look.']}],
  ['Pretend to be hurt','Seem normal',()=>{bump('happy',-1);if(m.known)heat(-2);return['You limp around for a day so nobody asks questions. Being normal is hard work.']}]]}},
{id:'m_purrslip',w:2,once:1,ages:[12,200],era:MAGIC_ERAS,ok:()=>fel()&&known().some(n=>!n.sp&&!n.kn&&n.meter>=40),h:'A happy little sound',
 ctx:()=>({f:R(known().filter(n=>!n.sp&&!n.kn&&n.meter>=40)).id}),
 t:c=>[`You are relaxing with ${npc(c.f).first} in the warm sun, so content that a soft purr starts rumbling in your chest before you notice.`],
 c:c=>{const n=npc(c.f);return[['Turn it into a cough','Cover it up',()=>{if(pr(.6+TL('lie')/200))return[`${n.first} does not seem to notice. Phew.`];heat(4);return[`${n.first} squints at you. "Were you... purring?" You laugh too loudly.`]}],
  ['Tell the truth','Trust them',()=>{const o=n.open+n.meter/3;if(o>=60){n.kn=1;fbump(n,10);return[`${n.first} stares, then grins. "That is the cutest thing I have ever heard. Your secret is safe with me."`]}fbump(n,-6);heat(8);return[`${n.first} backs away, unsure what to think. You hope ${P(n).s} keeps quiet.`]}]]}}
];
EV.push(...FELEV);for(const e of FELEV)EVM[e.id]=e;

// people with certain personalities react to the cat folk
const _impressionF=impression;
impression=function(n){const r=_impressionF(n);const m=mg();if(m&&m.sp==='felisari'&&!n.kn&&st.age>=10&&n.sp!=='felisari'){if(['curious','dreamy','kind'].includes(n.pers)&&pr(.4)){r.s+=2;r.notes.push(`${n.first} likes how graceful and calm you are, almost like a cat.`)}}
 if(fel()&&n.sp==='felisari'&&(n.spOpen||n.hidden)){r.s+=4;r.notes.push(`${n.first} gives you a slow blink. Among cat folk, that means "I like you."`)}return r};

// magic school: Old Mab Sunwhisker, the sleepy cat-elder
TEACH.push({k:'prowl',n:'Old Mab Sunwhisker',sp:'felisari',pers:'calm',c:'Moving unseen',d:'A sleepy old Felisari who naps through half of every class, yet somehow notices everything.'});
let felPre=null;
const _msClassF=A.msClass;
if(_msClassF)A.msClass=function(k){if(k==='prowl'){const s=st.p.ms,mb=s.mentor===k?2:0;msGr(2+mb);heat(-4);if(typeof tlUp==='function'){tlUp('stealth',2);tlUp('perc',1)}
  felPre=fel()?[R(['Old Mab opens one eye. "Land softer, kitten." By the end of class, you can drop from the rafters without a sound.','Mab teaches you to purr on purpose, so softly that a frightened person calms without knowing why.'])]:[R(['Old Mab seems asleep the whole class. Then she says, without opening her eyes, "Your left foot is too loud." She is right.','You practice walking across a floor covered in dry leaves without making a sound. Mab finally gives a tiny, approving purr.'])]}
 _msClassF(k)};
const _afterActF=afterAct;
afterAct=function(h,t){if(felPre){const x=felPre;felPre=null;t=x.concat(t||[])}return _afterActF(h,t)};
