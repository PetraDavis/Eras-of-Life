// ===== SHARPER HUNTERS (Petra approved 2026-12-12). Loads after longlife.js.
// p.hn = current hunter {n name, role, t:'rook'|'vet'|'kind', who:'gov'|'church'|'lord'|'elders'|'family', id (npc id if a kid your age), spot, y (year arrived), low}
// The existing hunter bar (m.heat) is the hunter's suspicion while a hunter is in your life. Government bar = m.gov, now shown as a bar.
const hn=()=>st.p&&st.p.hn;
const hSp=()=>{const m=mg();return m&&m.sp?m.sp:null};
const hTarget=()=>{const m=mg();return !!(m&&(spKnown()||hasGift()||(m.sp&&m.clues&&m.clues.length)))};
const TELLH={aracinia:4,wechuge:3,vampire:3,giant:3,felisari:2,elf:2,fae:2,merfolk:2,demon:2,dryad:1,angel:1,dwarf:1};
const TELLSEE={aracinia:'your unusually large irises',felisari:'the way your eyes catch the light in the dark',vampire:'how cold your hands are',merfolk:'your hair, which always seems a little damp',elf:'the tips of your ears',fae:'the shimmer in your eyes',wechuge:'how you never feel the cold',giant:'how strong you are for your size',dwarf:'how you never tire',dryad:'the green in your hair',demon:'how warm the air gets around you',angel:'the faint glow on your skin at dusk'};
const hTypeN={rook:'a rookie hunter',vet:'a veteran hunter',kind:'a kind hunter'};
const hWhoN=()=>({gov:MOD()?'a secret government office':'the authorities',church:'the Church',lord:'the local lord',elders:'the elders',family:'a hunter family'});
const govBarN=()=>{const fut=typeof isFut==='function'&&isFut();if(fut)return 'Agency';const e=st.p.era;return e==='med'?(st.p.cls==='rich'?'Lord\'s eye':'Church\'s eye'):e==='anc'?'Elders\' eye':'Government'};
const govStage=v=>st.gc?'Caught':v>=65?'The knock':v>=40?'Being watched':v>=20?'Rumors':'Quiet';
function hRole(){let r=hRole0();for(let i=0;i<8&&/coworker|foreman/.test(r)&&!st.p.job;i++)r=hRole0();if(/coworker|foreman/.test(r)&&!st.p.job)r='new neighbor';return r}
function hRole0(){const e=st.p.era,fut=typeof isFut==='function'&&isFut();if(st.adult)if(e==='c19')return R(['new doctor','gentleman from a secret society','new vicar','new factory foreman']);if(e==='c50')return R(['new insurance salesman','new neighbor in a gray suit','new coworker','new family doctor']);return R(e==='anc'?['traveling healer','new advisor to the elders','trader who stayed in town']:e==='med'?['new priest','traveling healer','knight in the lord\'s service','new merchant on your street']:fut?['new coworker','clinic doctor','building security officer']:['new coworker','new doctor','new neighbor']);
 if(e==='c19')return R(['new schoolmaster','new vicar','new governess']);if(e==='c50')return R(['new teacher','new scout leader','new coach']);
 return R(e==='anc'?['new elder who teaches the children','traveling healer']:e==='med'?['new priest','new teacher at the abbey school']:['new teacher','new coach','new school nurse'])}
function hWho(){const e=st.p.era;if(e==='mod')return R(['gov','gov','family']);if(e==='med')return R(['church','church','lord','family']);return R(['elders','family','family'])}
function hNew(young){const p=st.p,g=pr(.5)?'girl':'boy';const t=pr(.12)?'kind':pr(.5)?'rook':'vet';const h={t,who:hWho(),y:st.year,spot:0};
 if(young){const n=makeNPC('school');n.age=st.age+ri(-1,1);n.hunterKid=1;n.hf=1;meetNPC(n,18,true);n.meter=cl(n.meter+10,3,60);h.id=n.id;h.n=n.n;h.role='new kid in town';h.who='family';if(pr(.4)&&st.age>=11)n.hcrush=1}
 else{h.n=fullName(R(NAMES[p.nk][g==='girl'?'g':'b']),surname(p.nk,g,p.era),p.nk);h.g=g;h.role=hRole()}
 p.hn=h;log(young?`A new kid, ${h.n}, moved to town.`:`A ${h.role}, ${h.n}, came to town.`);return h}
const hKid=()=>{const h=hn();return h&&h.id!=null?npc(h.id):null};
const hEnd=why=>{const p=st.p,h=hn();if(!h)return;const k=hKid();if(k&&!k.hally){k.far=1}p.hnPast=(p.hnPast||0)+1;log(why);p.hn=null};
const hCap=()=>{const m=mg();if(m&&!spKnown()&&!hasGift()&&m.heat>60)m.heat=60};
const hHeat=v=>{const h=hn();if(h&&v>0)v=Math.round(v*(h.t==='rook'?.6:h.t==='vet'?1.4:1));heat(v);hCap()};

// the old "a hunter comes to town" scene is replaced by real hunters
if(EVM.m_hunter)EVM.m_hunter.ok=()=>false;

// each season: tells slip, perception may spot them, friends warn you
const _bsHN=beginSeason;
beginSeason=function(){_bsHN();const p=st.p,h=hn(),m=mg();if(!p||!h||!m||!st.sc||!st.sc.t||p.jailT>0)return;
 const sp=hSp();let v=sp?(TELLH[sp]||1):1;if(!spKnown())v=Math.ceil(v/2);if(ageless()&&st.adult)v+=2;if(p.hdis===st.year)v=Math.floor(v*.4);v=Math.max(0,v-Math.floor(TL('magic')/35));if(v)hHeat(v);
 if(!h.spot){if(pr(.08+TL('perc')/150+(m.world?.08:0))){h.spot=1;if(typeof tlUp==='function')tlUp('perc',2);const who=hKid()?hKid().first:`the ${h.role}`;st.sc.t.push(`You notice something. ${cap(who)} keeps staring at ${sp&&TELLSEE[sp]?TELLSEE[sp]:'you'}, and writes something down when ${hKid()?P(hKid()).s:'they'} think${hKid()&&P(hKid()).s!=='they'?'s':''} you are not looking. ${spKnown()||hasGift()?'A hunter. You are almost sure of it.':'Why would anyone do that?'}`)}
  else{const f=known().find(n=>n.meter>=60&&!n.hf&&n.id!==h.id);if(f&&!hKid()&&pr(.07)){h.spot=1;st.sc.t.push(`${f.first} pulls you aside. "${hKid()?`Your new friend ${hKid().first}`:`The ${h.role}`} asked me a lot of weird questions about you. About your family, and if you ever get sick. Is something going on?"`)}}}
 if(m.heat<10){h.low=(h.low||0)+1;if(h.low>=(st.yearly?2:6)){st.sc.t.push(hKid()?`${hKid().first}'s family packs up and moves away as suddenly as they came.`:`The ${h.role} leaves town. Whatever they were looking for, they did not find it here.`);hEnd(`${h.n} the hunter gave up and left.`)}}else h.low=0};

// a hunter arrives (adult, or a hunter-in-training your age)
const HNEV=[
{id:'h_arrive',get w(){const m=mg();return m&&m.heat>=30?6:1},ages:[10,1000],era:MAGIC_ERAS,ok:()=>!hn()&&hTarget()&&(spKnown()||hasGift())&&!st.gc&&!st.done['ha'+st.year],h:'A new face in town',
 t:()=>{st.done['ha'+st.year]=1;const h=hNew(0);const T=[`A ${h.role}, ${h.n}, arrives in town. ${cap(h.g==='girl'?'she':'he')} is friendly and polite, and asks a lot of questions.${st.p.era==='c50'?' Mostly about "anything unusual" in the neighborhood, flying saucers, and whether anyone seems un-American.':st.p.era==='c19'?' Rumor says there is a secret society of monster hunters in the big cities.':''}`];if(TL('perc')>=25||mg().world){h.spot=1;T.push(mg().world&&pr(.5)?'That night, a message comes from the hidden world: "Be careful. A hunter has come to your town."':`Something about ${h.n} sets off alarm bells. The way ${h.g==='girl'?'she':'he'} looks at people a little too long...`)}return T},
 c:()=>[['Keep your distance','Stay out of their way',()=>{heat(-2);return['You avoid the newcomer as much as you can.']}],['Be friendly','Nothing to hide here',()=>{if(pr(.4+TL('charm')/200+TL('lie')/250)){heat(-4);return['You are so normal and friendly that the newcomer barely seems to notice you.']}hHeat(4);return['You chat for a while. They seem very interested in you. A little too interested.']}]]},
{id:'h_young',w:2,ages:[9,17],era:MAGIC_ERAS,ok:()=>!hn()&&hTarget()&&!st.done['hy'+Math.floor(st.year/3)],h:'A new kid',
 t:()=>{st.done['hy'+Math.floor(st.year/3)]=1;const h=hNew(1),n=hKid();return[`A new family moves to town, and their kid, ${n.n}, picks you as a friend right away. ${cap(P(n).s)} is ${PERS[n.pers]}, invites you over, and asks you a hundred curious questions.`]},
 c:()=>{const n=hKid();return[['Become friends','Why not?',()=>{fbump(n,6);return[`You and ${n.first} start hanging out. ${cap(P(n).s)} is fun, but always so curious about you.`]}],['Be careful','Something feels off',()=>{hn().spot=pr(.3+TL('perc')/150)?1:0;fbump(n,-3);return[hn().spot?`${n.first} seems nice, but you notice ${P(n).s} never talks about ${P(n).p||'their'} own family. Only yours.`:'You keep a little distance, just in case.']}]]}},
// quiet tests
{id:'h_test',w:6,ages:[9,1000],era:MAGIC_ERAS,ok:()=>hn()&&!st.done['ht'+st.year+'_'+st.season],h:()=>'Something strange',
 ctx:()=>({k:R(['hand','light','water','family','mirror','food'])}),
 t:c=>{st.done['ht'+st.year+'_'+st.season]=1;const h=hn(),k=hKid(),who=k?k.first:`The ${h.role}`,e=st.p.era;
  return[{hand:`${who} shakes your hand and holds on a moment too long${e==='mod'?'':', an iron ring cold against your skin'}.`,light:`${who} suddenly shines a ${e==='mod'?'flashlight':'lantern'} right in your face. "Sorry! Was checking something."`,water:`${who} "accidentally" splashes a whole cup of water on you.`,family:`${who} asks about your family. "Where are your grandparents from? Anyone in your family a bit... unusual?"`,mirror:`${who} holds up a little mirror to show you something, and watches your face, not the mirror.`,food:`${who} offers you a snack with ${e==='mod'?'a strong herb sauce':'garlic and salt'}, and watches you closely as you eat.`}[c.k]]},
 c:c=>{const o=[['Play it cool','Act completely normal',()=>{if(pr(.35+TL('stealth')/200+TL('lie')/250)){heat(-3);if(typeof tlUp==='function')tlUp('stealth',1);return['You do not even blink. Nothing to see here.']}hHeat(10);return['You flinch, just a little. They notice. You can tell.']}],
  ['Make an excuse and leave','Get away',()=>{hHeat(4);return['You mumble something and leave quickly. Not suspicious at all. Probably.']}]];
  if(spKnown()||hasGift())o.push(['Use magic to hide it','Risky but smooth',()=>{if(pr(.3+TL('magic')/150)){heat(-6);if(typeof tlUp==='function')tlUp('magic',1);return['A tiny bit of magic, and your tell vanishes for a moment. Perfect.']}hHeat(12);return['The magic flickers at the wrong moment. Their eyes go wide.']}]);
  if(hn().spot&&(spKnown()||hasGift()))o.push(['Feed them a false clue','Send them the wrong way',()=>{if(pr(.3+TL('lie')/150+st.p.stats.smarts/300)){heat(-12);return['You "accidentally" let slip a story that points to someone in the next town over. They write it down eagerly.']}hHeat(8);return['They do not fall for it. Now they are even more interested.']}]);return o}},
// you spot a fake friend: what to do
{id:'h_ffknow',w:8,once:0,ages:[9,1000],era:MAGIC_ERAS,ok:()=>{const k=hKid();return k&&hn().spot&&!k.hcrush&&!k.ffd&&(spKnown()||hasGift())},h:'Your friend is a hunter',
 t:()=>{const k=hKid();k.ffd=1;return[`You find ${k.first}'s hidden notebook. Inside are pages of notes about you: what you eat, when you go out, ${hSp()&&TELLSEE[hSp()]?TELLSEE[hSp()]:'every strange thing you do'}. ${cap(P(k).s)} was never really your friend. ${cap(P(k).s)} is a hunter-in-training.`]},
 c:()=>{const k=hKid();return[['Confront them','Have it out',()=>{fbump(k,-20);if(pr(.4)){hEnd(`Confronted ${k.n}, a young hunter, who left town.`);return[`"I know what you are doing," you say. ${k.first} goes pale, and a week later ${P(k).p||'their'} family moves away.`]}hHeat(10);return[`${k.first} smirks. "So you DO have something to hide." That did not go well.`]}],
  ['Feed them false clues','Play along',()=>{if(pr(.45+TL('lie')/150)){heat(-15);return[`You keep acting like a friend, but everything you "let slip" is fake. ${k.first}'s notes are full of nonsense now.`]}hHeat(8);return['You overdo it, and they get suspicious.']}],
  ['Cut them off','Stop seeing them',()=>{fbump(k,-30);heat(-4);return[`You stop answering when ${k.first} calls for you. Without you around, there is nothing for ${P(k).o} to write down.`]}],
  ['Try to win them over','Be a real friend',()=>{if(pr(.2+k.meter/200+(k.open||50)/300)){k.hally=1;k.kn=1;fbump(k,12);heat(-20);hEnd(`${k.n}, a young hunter, became a real friend.`);log(`${k.n} quit spying on you.`);return[`You tell ${k.first} you know, and that you still want to be friends. ${cap(P(k).s)} bursts into tears. "My family makes me do it. I do not even want to." From now on, ${P(k).s} is truly on your side.`]}hHeat(12);return[`${k.first} goes cold. "You are a monster. My family told me so." ${cap(P(k).s)} runs home.`]}]]}},
// hunter-in-training with a crush on you: torn
{id:'h_torn',w:8,once:0,ages:[12,25],era:MAGIC_ERAS,ok:()=>{const k=hKid();return k&&(spKnown()||hasGift())&&k.hcrush&&!k.torn&&k.meter>=45&&st.year-hn().y>=1},h:'Torn',
 t:()=>{const k=hKid();k.torn=1;k.rom=Math.max(k.rom||0,50);return[`${k.first} has been quiet all day. Finally ${P(k).s} blurts it out. "My family hunts people like you. I was supposed to watch you and report back. But I... I really like you. I do not know what to do."`]},
 c:()=>{const k=hKid();const pick=(bonus)=>{const r=Math.random()+bonus+k.meter/300;
   if(r>=.9){k.hally=1;k.kn=1;k.hleft=1;fbump(k,15);heat(-25);st.p.hEnemy=surnameOf(k);hEnd(`${k.n} left hunting for you.`);log(`${k.n}'s hunter family turned against you.`);return[`${k.first} takes your hand. "I am done. I am not a hunter anymore." ${cap(P(k).s)} tells ${P(k).p||'their'} family. They do not take it well, and from now on, that family is your enemy. But ${k.first} is on your side, for good.`]}
   if(r>=.45){k.hally=1;k.kn=1;fbump(k,10);heat(-20);hEnd(`${k.n} secretly protected you from a hunter family.`);return[`${k.first} promises to protect you. From now on, ${P(k).s} sends ${P(k).p||'their'} family fake reports: "Nothing strange about that one." It is your secret together.`]}
   k.rom=0;fbump(k,-25);bump('happy',-10);hHeat(30);log(`${k.n} turned you in to a hunter family.`);return[`${k.first} cries, but in the end, ${P(k).s} tells ${P(k).p||'their'} family everything. It breaks your heart. The hunters know about you now.`]};
  return[['Tell them you like them too','Hope they choose you',()=>{bump('happy',3);return pick(.2)}],['Tell them to choose for themselves','You will not beg',()=>pick(0)],['Walk away','Too dangerous',()=>{fbump(k,-10);heat(-3);return pick(-.25)}]]}},
// when the hunter is sure
{id:'h_climax',get w(){return 30},ages:[9,1000],era:MAGIC_ERAS,ok:()=>hn()&&(spKnown()||hasGift())&&mg().heat>=80&&!st.gc,h:'The hunter is sure',
 t:()=>{const h=hn(),k=hKid(),who=k?`${k.first}'s parents`:h.n;h.done=1;
  if(h.t==='kind')return[`${cap(who)} finds you alone. "I know what you are," ${k?'they say':`${h.g==='girl'?'she':'he'} says`} quietly. "I have hunted for years, and I am tired of it. You seem like a good person. Leave town, or lie very low. The next hunter will not be like me."`];
  if(h.who==='gov')return[`${cap(who)} ${k?'are':'is'} not just a hunter. ${k?'They work':`${h.g==='girl'?'She works':'He works'}`} for ${hWhoN().gov}. Your file is complete now, and it goes straight to the people in charge.`];
  if(h.who==='church'||h.who==='lord'||h.who==='elders')return[`${cap(who)} stand${k?'':'s'} up in front of the whole town and point${k?'':'s'} at you. "This one is not natural!" You are brought before ${hWhoN()[h.who]} for a trial.`];
  return[`${cap(who)} ${k?'have':'has'} called in the rest of ${k?'their':'the'} hunter family. They are watching your home day and night, and want you gone.`]},
 c:()=>{const h=hn(),m=mg(),o=[];const flee=(x)=>{const p=st.p;const nt=R(cty().t.filter(y=>y!==p.town))||p.town;p.town=nt;m.moved=1;m.heat=10;m.escapes++;for(const n of known())n.meter=cl(n.meter-12);hEnd(`Left ${x} behind and moved to ${nt}.`);bump('happy',-6);return[`You leave in the night and start over in ${nt}.`]};
  if(h.t==='kind'){o.push(['Thank them and leave town','Take the warning',()=>flee('a kind hunter')]);o.push(['Thank them and lie very low','Stay, carefully',()=>{m.heat=35;hEnd('A kind hunter let you go.');return['The hunter nods and leaves town the next week. You will never forget that kindness.']}]);return o}
  if(h.who==='gov'){o.push(['Face what comes','Brace yourself',()=>{m.heat=30;hEnd('A government hunter turned you in.');m.gov=Math.max(m.gov||0,70);evScene('g_knock',null);return null}]);o.push(['Run before they come','Leave everything',()=>{gov(25);return flee('a government hunter')}]);return o}
  if(h.who==='church'||h.who==='lord'||h.who==='elders'){
   o.push(['Defend yourself','Speak clearly and calmly',()=>{if(pr(.3+st.p.stats.smarts/300+TL('charm')/200+TL('lie')/300)){m.heat=25;hEnd('Won a trial against a hunter.');rbump('nice',2);return['You answer every question so calmly that the crowd starts to doubt the accuser. The case is dropped.']}gov(15);bump('happy',-10);return ['You lose. You are banished from town and told never to return.'].concat(flee('a trial'))}]);
   const f=known().find(n=>n.meter>=60&&!n.hf);if(f)o.push([`Ask ${f.first} to speak for you`,'A loyal friend',()=>{fbump(f,5);m.heat=30;hEnd('A friend spoke up for you at a trial.');return[`${f.first} stands up in front of everyone and swears you are a good person who has never hurt anyone. Others join in. The case is thrown out.`]}]);
   o.push(['Escape before the trial','Slip away at night',()=>{if(pr(.4+TL('stealth')/150)){gov(10);return flee('a trial')}bump('health',-5);gov(20);return ['They nearly catch you, and word spreads far.'].concat(flee('a trial'))}]);return o}
  o.push(['Stand your ground','Hidden-world friends help',()=>{if(m.world&&pr(.6)){m.heat=25;hEnd('Hidden-world friends drove off a hunter family.');return['Your friends from the hidden world show up in the night. By morning the hunter family has packed up and gone.']}if(pr(.5)){gov(30);m.heat=40;hEnd('A hunter family sold a tip about you.');return['The family gives up and leaves, but they sell everything they know about you to the authorities first.']}return ['They make your life so hard that you have to leave.'].concat(flee('a hunter family'))}]);
  o.push(['Leave town','Not worth the fight',()=>flee('a hunter family')]);return o}}
];
EV.push(...HNEV);for(const e of HNEV)EVM[e.id]=e;
function surnameOf(n){const s=(n.n||'').split(' ');return s.length>1?s[s.length-1]:n.n}

// forced climax when the hunter is sure
const _nextHN=A.next;
A.next=function(){const h=hn(),m=mg();if(h&&!h.done&&m&&(spKnown()||hasGift())&&m.heat>=80&&!st.gc&&!st.dead){evScene('h_climax',null);return}_nextHN()};

// actions: disguise, deal with the hunter
const DISG={anc:'Wear a hood and keep your head down',med:'Wear a wide hat or a veil',mod:'Wear tinted glasses or colored contacts',fut:'Use an eye filter and a face-blur scarf'};
const _magicActsHN=magicActs;
magicActs=function(){const o=_magicActsHN();const p=st.p;if((spKnown()||hasGift())&&(hn()||(mg().heat||0)>=20)&&p.hdis!==st.year){const fut=typeof isFut==='function'&&isFut();o.push({t:'Wear a disguise',s:`${DISG[fut?'fut':p.era]||DISG.mod}. 1 coin, lasts the year`,a:'hDis'})}
 if(hn()&&hn().spot&&(spKnown()||hasGift()))o.push({t:'Deal with the hunter',s:hKid()?hKid().first:hn().n,a:'hDeal'});return o};
Object.assign(A,{
 hDis(){const p=st.p,fut=typeof isFut==='function'&&isFut();st.energy--;if(p.coins>=1)bump('coins',-1);p.hdis=st.year;heat(-3);afterAct('A disguise',[{anc:'You pull a hood low and keep to the shadows.',med:'You wear a wide-brimmed hat and keep your eyes down.',mod:'You get tinted glasses and colored contacts. Your tell is much harder to see now.',fut:'You switch on an eye filter that makes your eyes look perfectly ordinary on every camera.'}[fut?'fut':p.era]||'You hide your tell as best you can.','For the rest of the year, your tell is much harder to notice.'])},
 hDeal(){if(!hn()){afterAct('The hunter',['The hunter is already gone.']);return}const h=hn(),k=hKid(),who=k?k.first:`the ${h.role}`;scene('The hunter',[`${cap(who)} is a hunter. You are sure of it now. What will you do?`],[{t:'Avoid them completely',s:'Out of sight, out of mind',a:'hDo',d:'avoid'},{t:'Feed them false clues',s:'Lying helps',a:'hDo',d:'false'},{t:'Confront them',s:'Risky',a:'hDo',d:'conf'},...(mg().world?[{t:'Ask the hidden world for help',s:'They know how to handle hunters',a:'hDo',d:'world'}]:[]),{t:'Back',s:'Pick something else',a:'menu'}])},
 hDo(k){if(!hn()){afterAct('The hunter',['The hunter is already gone.']);return}const h=hn(),m=mg(),t=[];st.energy--;
  if(k==='avoid'){heat(-6);bump('happy',-2);t.push('You change your routes and skip places they go. It is tiring, but it helps.')}
  if(k==='false'){if(pr(.35+TL('lie')/150)){heat(-14);t.push('You set up a convincing trail of false clues. The hunter spends weeks chasing nothing.')}else{hHeat(8);t.push('The hunter sees right through your trick.')}}
  if(k==='conf'){if(h.t==='kind'||pr(.15+TL('charm')/250)){heat(-20);hEnd(`Talked a hunter into leaving.`);t.push('You talk, really talk. In the end, the hunter sighs. "Maybe I have been wrong about your kind." They leave town soon after.')}else{hHeat(15);t.push('"So you admit it," the hunter says with a cold smile. That made things worse.')}}
  if(k==='world'){heat(-18);if(pr(.4)){hEnd('Hidden-world friends sent a hunter away.');t.push('Your friends from the hidden world lead the hunter on a wild chase across the country. They never come back.')}else t.push('Your hidden-world friends keep watch and help you stay out of sight.')}
  afterAct('The hunter',t)}
});

// panel: government bar named by era + hunter you know about
const _magicPanelHN=magicPanel;
magicPanel=function(){let h=_magicPanelHN();const m=mg();if(!h||!m)return h;h=h.replace(/<li><span class="n">Government attention<\/span>.*?<\/li>/,'');
 const hh=hn();if(hh&&hh.spot){const k=hKid();h=h.replace('</ul>',()=>`<li><span class="n">Hunter</span><div class="s">${esc(k?`${k.n}, a hunter-in-training`:`${hh.n}, the ${hh.role}`)}</div></li></ul>`)}
 if(spKnown()||hasGift()){const g=m.gov||0;h=h.replace('</section>',()=>`<div class="fm" style="margin-top:8px">${esc(govBarN())}: ${esc(govStage(g))}<div class="bar"><i style="width:${g}%;background:var(--bad)"></i></div>${g}</div></section>`)}return h};
// ===== HUNTERS WHO COME BEFORE YOU KNOW (Petra 2026-12-12): a grown-up hunter can move into your life once your clues start showing, and quietly watch. Suspicion stays capped (hCap) and they cannot make their final move until you know what you are.
EV.push({id:'h_early',get w(){const m=mg();return m&&m.clues?Math.min(4,m.clues.length):1},ages:[6,25],era:MAGIC_ERAS,ok:()=>{const m=mg();return m&&m.sp&&!spKnown()&&!hasGift()&&!hn()&&!st.gc&&(m.clues||[]).length>=2&&!st.done['he'+Math.floor(st.year/3)]},h:'A new face',
 t:()=>{st.done['he'+Math.floor(st.year/3)]=1;const h=hNew(0);h.early=1;const s=h.g==='girl'?'she':'he';
  return[`There is a ${h.role} in town: ${h.n}. ${cap(s)} is warm and friendly with everyone.`,`But you keep catching ${h.n} looking at you. Just you. Once, you see ${s==='she'?'her':'him'} write something in a little notebook right after you walk past.`,'You have no idea why anyone would care about you that much.']},
 c:()=>[['Say hello','Be polite',()=>{if(pr(.5)){heat(-2);return['You chat for a minute. They are nice enough. Maybe you imagined it.']}hHeat(3);return['They ask you a lot of questions. Where you were born. If you ever feel strange. If you sleep well. It is a weird conversation.']}],
  ['Keep your head down','Something feels off',()=>{heat(-1);if(pr(.3+TL('perc')/150))hn().spot=1;return[hn().spot?'You stay out of their way. You cannot explain it, but something about them gives you chills.':'You keep to yourself. It is probably nothing.']}]]});
EVM.h_early=EV[EV.length-1];
const _bsHE=beginSeason;beginSeason=function(){_bsHE();const h=hn();if(h&&h.early&&!h.clicked&&spKnown()&&st.sc&&st.sc.t){h.clicked=1;h.spot=1;st.sc.t.push(`Suddenly it all makes sense. The ${h.role}, ${h.n}, all those questions and that little notebook... ${h.g==='girl'?'She':'He'} is a hunter, and ${h.g==='girl'?'she':'he'} has been watching you for a long time.`)}};
