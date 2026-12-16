// ===== LOLURIA (20th species, Petra 2026-12-14). Lotus folk, semi-aquatic. True form: soft pink-and-white petal-like skin, lily-pad green hair that floats like it is underwater,
// pale gold eyes with petal-shaped pupils. Human-form tell: water beads up and rolls off their skin and hair, so they never look wet or muddy. Beautiful + Delicate/Ethereal, +200 yrs.
// Powers: breathe underwater + hide among water plants (Stealth), calm presence (Charm), stay clean/unharmed in mud, smoke and dirty water, the long sleep (hide or heal, wake years later).
// Weakness: tired and weak at night (close up like a flower; long winter nights cost energy), wilt if away from water too long. Calm, kind, patient, hopeful.
const LOLN='Loluria';
SP.loluria={n:LOLN,a:'a',lv:[70,83],sty:['delicate'],life:200,
 birth:'You are born on a still, warm morning. The midwife washes you, and the water just rolls right off your skin, every drop. "Like a little lily pad," she says.',
 kid:['Other kids come home from puddle-jumping covered in mud. You come home spotless. Your mom has given up trying to understand it.','Rain beads up on your hair and rolls right off. You never need an umbrella.','You love the bath so much that you fall asleep in it, every single time, and somehow never swallow any water.','You get sleepy the moment the sun goes down, like a flower closing up.'],
 late:'You can hold your breath for so long now that it stops feeling like holding your breath at all. When you sink under the water, you can breathe. Mud slides off you. Smoke does not make you cough. And every night, as the sun sets, you feel yourself closing up like a flower.',
 tell:'skin and hair that water beads up on and rolls right off, so you never look wet or muddy, even in a storm',tshort:'water rolling right off your skin and hair',
 weak:'You grow tired and weak at night, and you wilt if you stay away from water too long.',
 glimpse:'soft pink-and-white petal-like skin, lily-pad green hair floating as if underwater, and pale gold eyes with petal-shaped pupils',
 boost:p=>{const t=p.tal||{};for(const k of ['garden','outdoor','dance'])if(t[k]!=null)t[k]=cl(t[k]+8,1,99)},
 pw:[['Calm someone down','Your calm presence settles angry or scared people',()=>{if(typeof tlUp==='function')tlUp('charm',1);const rv=typeof rivals==='function'?rivals()[0]:null;const f=known().find(n=>n.meter>=20&&!n.dead);
   if(rv&&pr(.5)){rvbump(rv,-6,1);return[`${rv.first} starts to pick a fight, but you just stay calm and gentle. Somehow the anger drains right out of ${P(rv).o}. ${cap(P(rv).s)} walks off, confused.`]}
   if(f){fbump(f,4);return[`${f.first} is upset about something. You sit with ${P(f).o}, quiet and steady, and little by little ${P(f).s} relaxes. "How do you do that?" ${P(f).s} asks.`]}
   bump('happy',2);return['You sit by the water and let the world go still. Everyone near you seems to breathe a little slower too.']},.02],
  ['Open up in the sun','Let your true self out for a while',()=>{bump('happy',5);bump('health',2);return['Somewhere private and sunny, you let your true form out. Your petal-soft skin warms in the light and your green hair drifts around you like you are underwater. You feel like you are blooming.']},.06]],
 end:'At the very end, you ask to be carried down to the water one last time. You close up gently, like a lotus at dusk, and everyone who loved you says it looked like you were only going to sleep.'};
SPK.push('loluria');
REVAGE.loluria=[12,14];
SUBTLE.loluria=['You fall in a muddy pond and climb out completely clean. Your friends stare.','The swim teacher times how long you can stay under. Then times it again. Then just stops timing.','Everyone else is soaked after the storm. You are dry five minutes later.','You get so sleepy at sunset that you nod off at dinner. Every night.','A kid says you smell "like a pond, but a nice one."'];
SPHOB.loluria=['garden','outdoor','dance'];
SPTL.loluria=['stealth','charm'];
TELLH.loluria=2;TELLSEE.loluria='the way water beads up and rolls right off your skin and hair';
SPAPP.loluria={e:['pale gold','soft gold-green']};
SPPERS.loluria=['calm','kind','cheerful'];
const loln=()=>!!(mg()&&mg().sp==='loluria');const lolk=()=>loln()&&mg().known;
Object.defineProperty(SP.loluria,'reveal',{get(){return R(['You slip under the water of the pond to get away from everything, and forget to come back up. You breathe in. It does not hurt.','A storm floods the river, and you go under. But instead of panic, you feel calm, and then you feel yourself open.'])+' Your skin turns soft and pink-and-white, like petals. Your hair turns lily-pad green and floats around you as if you are still underwater, even when you climb out. Your eyes turn pale gold, and your pupils are shaped like little petals. Later, a gentle woman with the same gold eyes finds you by the water. "There you are. You are a '+LOLN+', little one. We grow up out of the mud and stay clean. Be patient. Be kind. And never stay away from the water too long."'},configurable:true});
// ---- water: once a season, slip into the water. Missing it for a whole year makes you wilt.
const loWet=()=>{const m=mg();m.wetY=st.year};
{const _ma=magicActs;magicActs=function(){const o=_ma();if(lolk()){o.push({t:'Slip into the water',s:'Breathe underwater, hide, rest. Once a season',a:'loWater'});if(st.age>=18)o.push({t:'The long sleep',s:'Sleep for years to hide or heal',a:'loSleep'})}return o}}
A.loWater=function(){const k='low'+st.year+'_'+st.season;if(st.done[k]){afterAct('Not again yet',['You were just in the water. Give it a little time.']);return}
 scene('Slip into the water',['You find a quiet pond or river where nobody is looking. What do you do?'],[{t:'Hide among the water plants',s:'Disappear for a while',a:'loWGo',d:'hide'},{t:'Explore the bottom',s:'Breathe and wander',a:'loWGo',d:'explore'},{t:'Rest and heal',s:'Let the water fix you',a:'loWGo',d:'heal'},{t:'Back',s:'Not now',a:'menu'}])};
A.loWGo=function(d){st.done['low'+st.year+'_'+st.season]=1;loWet();st.energy=Math.max(0,st.energy-1);const t=[];
 if(d==='hide'){heat(-5);if(typeof tlUp==='function')tlUp('stealth',2);t.push('You sink down among the reeds and lily pads and just... stay there, breathing slowly. Anyone looking for you sees an empty pond.')}
 if(d==='explore'){const c=ri(1,5);bump('coins',c);bump('happy',4);t.push(R([`On the bottom you find an old lost coin purse with ${c} coins in it.`,`You find a sunken little box with ${c} coins and a ring nobody will ever claim.`]),'Fish drift past your face. It is the most peaceful place in the world.')}
 if(d==='heal'){bump('health',6);bump('happy',3);t.push('You float in the cool water with your eyes closed. Every ache slowly washes away.')}
 if(pr(.05)){heat(3);t.push('On the way out, a fisherman sees you climb out of the river completely dry. He drops his rod.')}
 afterAct('Slip into the water',t)};
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);try{if(loln()&&st.age>=4){const m=mg();if(m.known&&m.wetY!==st.year-1&&m.wetY!==st.year){bump('health',-5);bump('happy',-4);st.msg=st.msg||[];st.msg.push('You have been away from the water too long. Your skin feels papery and your hair droops. You are wilting. (Use "Slip into the water" at least once a year.)')}}}catch(e){}}}
// ---- night weakness: long winter nights cost energy (only once known), and closing up at dusk
{const _bs=beginSeason;beginSeason=function(){const r=_bs.apply(this,arguments);try{if(lolk()&&st.season===3&&!st.yearly){st.energy=Math.max(1,st.energy-1);if(st.sc&&st.sc.t)st.sc.t.push('The winter nights are so long. You close up every evening like a flower and wake up slow. You have less energy this '+per()+'.')}}catch(e){}return r}}
// ---- the long sleep
A.loSleep=function(){const m=mg();if(m.sleptY&&st.year-m.sleptY<20){afterAct('Not yet',['You slept so long last time. Your body is not ready to do it again yet.']);return}
 scene('The long sleep',['Like a lotus seed, you can sleep for years and wake up whole. Everyone you know will keep living while you sleep. How long?'],[{t:'5 years',s:'A short rest',a:'loSlGo',d:5},{t:'15 years',s:'Long enough for people to forget',a:'loSlGo',d:15},{t:'40 years',s:'Wake up in a different world',a:'loSlGo',d:40},{t:'Back',s:'Not now',a:'menu'}])};
A.loSlGo=function(n){const m=mg(),acc=[];for(let i=0;i<n-1;i++){st.age++;st.year++;m.wetY=st.year;newYear();acc.push(...(st.msg||[]));st.msg=null;if(st.dead)break}
 D=[];m.sleptY=st.year;m.wetY=st.year;m.heat=0;m.gov=Math.round((m.gov||0)/3);bump('health',40);bump('happy',10);for(const x of known())fbump(x,-Math.min(20,n));log(`Slept for ${n} years.`);if(st.dead){A.dieScene();return}
 A.nextYear();if(st.sc)st.sc.t.splice(0,0,`You find a safe, hidden place at the bottom of a quiet pond, close up like a seed, and sleep. ${n} years later, you open your eyes. You feel brand new. Nobody is looking for you anymore.`,...acc.slice(-5))};
// ---- clues
const LOEV=[
{id:'lo_mud',w:2,ages:[4,13],era:SBERAS,ok:()=>loln()&&!mg().known&&st.p.lomY!==st.year,h:'Spotless',
 t:()=>{st.p.lomY=st.year;const m=mg();m.clues=m.clues||[];if(!m.clues.includes('clean'))m.clues.push('clean');return['You and your friends fall into the same mud puddle. They come out brown from head to toe. You come out spotless, like the mud just slid off you.']},
 c:()=>[['Laugh it off','Lucky, I guess',()=>['"Lucky," you say. Your friends do not look convinced.']]]},
{id:'lo_dusk',w:3,ages:[13,99999],era:SBERAS,ok:()=>lolk()&&st.p.lodY!==st.year&&known().length>0,h:'Closing up',
 t:()=>{st.p.lodY=st.year;const f=R(known());st.loF=f.id;return[`You are out with ${f.first} when the sun goes down, and you feel it happen: you start closing up like a flower. Your eyelids droop and your skin tingles, and the gold is creeping back into your eyes.`]},
 c:()=>{const f=npc(st.loF);return[['Make an excuse and go home','Right now',()=>{fbump(f,-1);return[`"Sorry, I am SO tired," you say, and hurry off. ${f.first} looks a little hurt.`]}],['Try to push through','Stay a little longer',()=>{if(pr(.35)){heat(3);if(!f.kn)f.sus=(f.sus||0)+1;return[`${f.first} stares at you. "Your eyes just went... gold?" You blink hard. "Trick of the light," you say.`]}fbump(f,2);return['You fight to stay open. It works, barely. You are exhausted the next day.']}]]}}];
EV.push(...LOEV);for(const e of LOEV)EVM[e.id]=e;
// ---- hunters, government, era reactions
SPH.loluria={trap:'The hunters lure you far from any water and keep you talking until dark, waiting for you to close up and grow weak.',want:'They plan to sell you to people who believe a sleeping '+LOLN+' can be kept for a hundred years like a seed in a jar.',esc:['Find the water','Any water at all'],et:'You spot a rain barrel, a ditch, a fountain, anything. You dive in, breathe, and sink out of sight among the weeds. They search for hours and find nothing but water.'};
SPG.loluria={get w(){const e=st.p.era,fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'They want to study how you stay clean and unharmed in polluted water.':'They want to put you into the long sleep and load you onto a ship to the stars, and learn how to store people for decades.';return {anc:'The king wants you to guard the river and calm his angry generals.',med:'The lord secretly wants the long sleep for himself, and a messenger who can travel underwater.',c19:'Doctors want to know how you never get sick from dirty water.',c50:'They want you as a frogman, and they want to know how the long sleep works.',mod:'A secret lab wants to study your long sleep and your clean skin.'}[e]||'They want your water gifts.'}};
for(const e of ['anc','med','c19','c50','mod'])ERAREACT[e]=ERAREACT[e]||{};
ERAREACT.anc.loluria=()=>{heat(3);gov(3);return 'The elders say you are a river spirit, a good sign. People leave flowers at the water for you.'};
ERAREACT.med.loluria=()=>{heat(8);gov(5);return 'Some call you a water witch. Others whisper that you are a saint, since dirt cannot touch you.'};
ERAREACT.c19.loluria=()=>{heat(5);gov(5);return 'A doctor wants to know why you never caught the fever from the river water, and a secret society starts asking questions.'};
ERAREACT.c50.loluria=()=>{gov(9);return 'Men in gray suits think a person who can breathe underwater would make a perfect spy.'};
ERAREACT.mod.loluria=()=>{gov(6);const fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'People love you. Clean-water groups want you on their posters.':'The Agency wants to know how the long sleep works.';return 'A video of you walking out of a lake bone-dry goes viral. People argue about whether it is fake.'};
HTRACE.loluria='a fisherman who swears he saw someone breathing underwater, and lily pads found in odd places';
HWEAK.loluria='At a late party, the sun goes down and you start to close up like a flower, and a flicker of gold shows in your eyes.';
SPSAVE.loluria={d:'You stay calm when everyone else panics, and your calm spreads, so everyone gets out in time',water:'You dive in and breathe underwater, and you bring them up easily',fire:'Smoke cannot hurt you. You walk right through it and lead them out',hunter:'You pull them into the river with you and hide among the reeds until the hunter is gone',bully:'You stay so calm and gentle that the bullies lose interest and wander off'};
TEACH.push({k:'lotus',n:'Nalia Stillwater',sp:'loluria',pers:'calm',c:'Water and stillness',d:'A gentle, gold-eyed '+LOLN+' who teaches by the school pond and has never once raised her voice.'});
let loPre=null;
{const _mc=A.msClass;if(_mc)A.msClass=function(k){if(k==='lotus'){const s=st.p.ms,mb=s.mentor===k?2:0;msGr(2+mb);if(typeof tlUp==='function'){tlUp('stealth',1);tlUp('charm',1)}
  loPre=[lolk()?R(['Nalia teaches you to stay open a little longer after sunset. You make it to dinner without nodding off!','You practice hiding in the school pond until the other students walk right past you.']):R(['Nalia teaches the class to sit so still that the fish forget they are there.','You learn to calm a frightened animal just by breathing slowly next to it.'])];return _mc(k)}
 _mc(k)}}
{const _aa=afterAct;afterAct=function(h,t){if(loPre){const x=loPre;loPre=null;t=x.concat(t||[])}return _aa(h,t)}}
const _govTestLO=govTest;govTest=function(){return lolk()?'They keep you in a dry room with no water, and keep you up all night to see when you start to close up':_govTestLO()};
if(typeof HKQ==='object')HKQ.loluria=[['How are you not wet? It is pouring out there.','Seriously, teach me your umbrella trick.'],['You always fall asleep so early. Like, right at sunset?','My grandma does that too. It is kind of cute.'],['How long can you hold your breath, anyway?','You looked so peaceful down there, though.']];
if(typeof LIBB==='object')LIBB.push(
 {t:'The Girl Who Grew From the Mud',ty:'legend',e:'anc',f:'a story told by the river',sp:['loluria'],k:'sp',x:'Long ago, a child climbed out of the black mud of the river, and not one speck of it clung to her. Her skin was like petals and her hair floated like weeds in the current. Every night she closed her eyes with the sunset, and every morning she opened with the sun. When times were hard, she slept at the bottom of the river for a hundred years, and woke up young.'},
 {t:'On the Clean Ones',ty:'hunter',e:'c19',f:'a hunter\'s journal with water-stained pages',sp:['loluria'],k:'sp',x:'Do not chase them near water. You will lose. Lure them away from it, and wait for dark. By nightfall they close up and grow slow. Their tell: rain will not wet them. Throw a bucket of water and watch it roll off.'},
 {t:'Observations of Hydrophobic Skin in Subject L',ty:'sci',e:'c50',f:'a typed report',sp:['loluria'],k:'sp',x:'Subject remained submerged for 4 hours with no distress. Water does not adhere to skin or hair. Mud, oil and soot slide off without residue. Subject became drowsy and unresponsive at sunset each day. Subject claims she can "sleep for years." We were unable to test this.'},
 {t:LOLN+': Growing Through the Mud',ty:'hidden',e:'mod',f:'a soft green book from the hidden market',sp:['loluria'],k:'sp',x:'The '+LOLN+' are lotus folk: calm, kind, patient, and hopeful even in hard times. They breathe underwater, stay clean in any mud, and calm the people around them. They tire at night and wilt far from water. Their long sleep lets them rest for years. Be gentle with them. They are gentle with everyone.'},
 {t:'The Lotus Who Slept a Hundred Years',ty:'fake',e:'med',f:'a pretty storybook',sp:['loluria'],k:'sp',x:'A lotus maiden fell asleep in a pond and could only be woken by a prince\'s kiss. (Not true. They wake up on their own, and they would like everyone to stop trying to kiss them.)'}
);
// Petra 2026-12-16: Loluria plant power "Vine grab": pull vines and lily stems up out of nearby water to trip or hold someone, then get away.
SP.loluria.pw.push(['Vine grab','Pull vines from nearby water to trip or hold someone, then get away',()=>{const m=mg();if(typeof tlUp==='function')tlUp('magic',1);
 const h=typeof hn==='function'?hn():null;const rv=typeof rivals==='function'?rivals()[0]:null;
 if(h&&h.spot&&m.heat>=20){heat(-6);return[`The hunter follows you down to the water's edge. You touch the surface, and long green vines and lily stems shoot up and wrap around ${h.n?h.n.split(' ')[0]+"'s":'their'} ankles. While they struggle, you slip away into the reeds.`]}
 if(rv&&pr(.6)){rvbump(rv,-3,1);bump('happy',2);return[`${rv.first} comes after you by the pond, ready for trouble. A lily stem rises quietly from the water and catches ${P(rv).o} by the shoe. ${cap(P(rv).s)} trips, lands with a splash, and decides to leave you alone today.`]}
 bump('happy',2);return['You kneel by the water and call. Vines curl up out of the pond and wrap gently around your wrist, like a handshake. Good to know they will come when you need them.']}]);
if(SPH.loluria){SPH.loluria.esc=['Call the vines','Any water at all'];SPH.loluria.et='You reach a rain barrel, a ditch, a fountain, anything wet. Vines burst out of the water and tangle around the hunters\' legs. While they fall over each other, you dive in, breathe, and sink out of sight among the weeds.'}
