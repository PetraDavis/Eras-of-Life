// ===== BLANKS (15th species, outcasts), BLANK HUNTERS, SPECIES PERSONALITIES (Petra 2026-12-12). Loads after stormkin.js.
SP.blank={n:'Blank',a:'a',lv:[52,66],sty:['unusual'],life:50,
 birth:'The midwife says you are a lovely baby. Five minutes later, she cannot remember what your face looked like.',
 kid:['A fortune teller at the fair takes your hand, frowns, and gives you your coin back. "I see nothing," she says. "Nothing at all."','Teachers and neighbors keep mixing you up with other kids. Nobody can ever quite remember your face.','Your school picture comes back blurry. So does the next one, and the one after that.'],
 late:'Your eyes have turned a shiny gray-blue, like a mirror. When people look into them, they mostly see themselves.',
 tell:'a face people find good-looking but can never describe afterward, and always looking blurry in photos',tshort:'mirror-like eyes',
 weak:'Mirrors always show your true face, even when you are wearing someone else\'s. Holding a copied face too long makes you forget bits of yourself. Magic school spells never work for you, and most magical beings distrust you.',
 reveal:'A magical stranger tries to cast a charm on you. Nothing happens. They try again, harder, and the magic just slides off you like rain off glass. Then you catch your reflection: smooth, pale, mirror-like skin, and colorless gray eyes. A quiet person with the same mirror eyes steps out of the crowd. "You are a Blank," they say. "Magic cannot touch us. The others will not like you for it. But you are not alone."',
 glimpse:'your smooth, mirror-like skin reflecting their own face back at them',
 boost:p=>{p.tal.stage=cl(p.tal.stage+15,1,99)},
 pw:[['Spread your null field','Every spell nearby fizzles',()=>{heat(-5);if(typeof tlUp==='function')tlUp('magic',1);return['You let your null field spread. Every bit of magic around you fizzles out. For once, nobody magical can find you.']},.02],
  ['Wear someone else\'s face','Copy a face and voice',()=>{const m=st.p.mg;m.copies=(m.copies||0)+1;bump('happy',3);const t=[R(['You copy the face and voice of a shopkeeper and talk your way into the back room. It is hilarious.','You wear the face of a famous singer for an afternoon. People ask for your autograph.','You copy a stranger\'s face just to see what it feels like to be someone else for a while.'])];if(m.copies>3){bump('happy',-4);t.push('But afterward, you cannot remember your favorite song. You are wearing other faces too much, and losing little bits of yourself.')}if(typeof tlUp==='function')tlUp('lie',1);return t},.05],
  ['Shrug off magic','Nothing magical can touch you',()=>{bump('happy',3);return[R(['A fae tries its charm on you and pouts when it slides right off.','A vampire tries to hold your gaze. You just blink at them. Nothing happens.'])]},.03]],
 end:'At the end, you look into a mirror one last time and finally see your own face clearly. It is a kind face. You were never really blank at all.'};
SPK.push('blank');
REVAGE.blank=[12,14];
SUBTLE.blank=['A magic trick at the fair fails completely when you are standing nearby.','Someone calls you by the wrong name again. People mix you up all the time.','Your school photo came back blurry. Again.','A fortune teller refuses to read your palm.'];
SPHOB.blank=['stage','games','photo'];
SPTL.blank=['lie','stealth','perc'];
TELLH.blank=1;TELLSEE.blank='how hard it is to remember your face';
const blk=()=>!!(mg()&&mg().sp==='blank'&&mg().known);
// copies fade each year
const _newYearBL=newYear;newYear=function(){_newYearBL();const m=mg();if(m&&m.copies)m.copies=Math.max(0,m.copies-3)};
// outcasts: magical folk start out uneasy
const _impressionBL=impression;
impression=function(n){const r=_impressionBL(n);if(blk()&&n.sp&&n.sp!=='blank'){r.s-=Math.max(4,12-Math.floor(TL('magic')/10));r.notes.push(`${n.first} feels strangely weak around you, and keeps a careful distance.`)}if(blk()&&n.sp==='blank'){r.s+=10;r.notes.push(`${n.first} has the same mirror eyes as you. You understand each other right away.`)}return r};
// banned from the fae court
if(EVM.m_faedeal){const _okFD=EVM.m_faedeal.ok;EVM.m_faedeal.ok=()=>_okFD()&&!blk()}
const _mgGladeBL=A.mgGlade;
A.mgGlade=function(){if(blk()){afterAct('The fae glade',['The fae guards cross their spears in front of you. "No Blanks," one says coldly. "Your kind is banned from the fae court."']);return}_mgGladeBL.apply(this,arguments)};
// magic school: spells fizzle, teachers wary at first
let blPre=null;
const _msClassBL=A.msClass;
if(_msClassBL)A.msClass=function(k){if(blk()&&k!=='mates'){const s=st.p.ms;blPre=[(s.cls||0)<3?'Your teacher watches you warily. Everyone knows what a Blank is.':'Your teachers have slowly started to trust you.'];if(['powers','potions','silk','spirit','stars','weather'].includes(k)){blPre.push('Your spells fizzle the moment you try them. You learn the theory instead.');}}
 _msClassBL(k)};
const _afterActBL=afterAct;afterAct=function(h,t){if(blPre){const x=blPre;blPre=null;t=x.concat(t||[])}return _afterActBL(h,t)};
// outcast group
const BLEV=[{id:'bl_group',w:3,once:1,ages:[13,1000],era:SBERAS,ok:()=>blk(),h:'Others like you',
 t:()=>['In a quiet corner of town, you notice someone with the same shiny mirror eyes as you. They notice you too, and nod toward a door. Inside, a small group of Blanks meet in secret, outcasts from both worlds.'],
 c:()=>[['Join them','Finally, people who understand',()=>{const n=makeNPC('neighbor');n.sp='blank';n.spOpen=1;n.kn=1;meetNPC(n,25,true);n.meter=Math.max(n.meter,50);mg().blGroup=1;bump('happy',8);log(`Joined a secret group of Blanks and met ${n.n}.`);return[`You spend the night talking with them. ${n.first} becomes a friend right away. For the first time in your life, you feel like you belong somewhere.`]}],['Stay on your own','You do not need anyone',()=>{bump('happy',-2);return['You walk away. Maybe someday.']}]]},
// hunters try to recruit Blanks instead of hunting them
{id:'bl_recruit',w:8,once:0,ages:[13,1000],era:SBERAS,ok:()=>blk()&&typeof hn==='function'&&hn()&&!hn().rec,h:'An offer from the hunters',
 t:()=>{hn().rec=1;return[`${hKid()?hKid().first:'The '+hn().role} finds you alone. "We know what you are. Magic cannot touch you, and you can wear any face. Work with us. Spy on the hidden world, and walk with us on hunts so their magic fails. We pay well, and we protect our own."`]},
 c:()=>{const m=mg();return[['Accept','Money and protection',()=>{m.huntJob=1;bump('coins',8);m.heat=0;for(const n of st.npcs.filter(n=>n.sp&&n.met&&!n.dead))fbump(n,-15);if(typeof hEnd==='function')hEnd('Agreed to work with the hunters.');log('Agreed to spy for the hunters.');bump('happy',-6);return['You shake on it. The money is good, and the hunters leave you alone. But every time you look at a magical person now, you know you are betraying them.']}],
  ['Refuse','You will not betray anyone',()=>{heat(15);rbump('nice',2);return['"Then you are just another target," they say. From now on, they hunt you like the rest.']}]]}}];
EV.push(...BLEV);for(const e of BLEV)EVM[e.id]=e;
// hunter trap and government for Blanks
SPH.blank={trap:'The hunters lure you into a room lined with mirrors. Every wall shows your true, mirror-skinned face. There is no face you can hide behind here.',want:'They want to force you to work for them, or sell you to someone who will.',esc:['Wear the head hunter\'s face','Order them to open the door'],et:'You copy the face and voice of the head hunter and snap, "Open that door, now!" Someone does, and you walk right out.'};
SPG.blank={get w(){const e=st.p.era,fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'They want you on colony security, protecting people from rogue magic.':'They want to force you to guard magical prisoners and hunt rebels.';return {anc:'The king wants you as a spy, and the priests want you to break spells at witch trials.',med:'The crown wants you as a spy, and the church wants you to break spells at witch trials.',c19:'The secret police want a face-changer working for them.',c50:'They want you as a Cold War spy who can wear anyone\'s face.',mod:'A secret agency wants you as an agent who can wear any face.'}[e]||'They want you as a secret agent.'},job:'working as their secret agent'};
const _govTestBL=govTest;govTest=function(){return mg()&&mg().sp==='blank'?'They make you copy face after face, then hold up mirrors to see your real one':_govTestBL()};
const _magicActsBL=magicActs;
magicActs=function(){const o=_magicActsBL();const m=mg();if(blk()&&m.govJob)o.push({t:'Secretly work against them',s:'Sabotage a mission or free a prisoner',a:'blSab'});return o};
A.blSab=function(){const m=mg(),t=[];st.energy--;if(pr(.5+TL('lie')/200+TL('stealth')/250)){bump('happy',6);for(const n of st.npcs.filter(n=>n.sp&&n.met&&!n.dead).slice(0,3))fbump(n,4);t.push(R(['On a mission, you "accidentally" wear the wrong face and the whole operation falls apart. Nobody suspects you.','You slip a magical prisoner the key to their cell while wearing a guard\'s face. They escape that night.']))}else{gov(15);bump('happy',-4);t.push('Someone notices something does not add up. They start watching you more closely.')}afterAct('Working against them',t)};
// era reactions
for(const e of ['anc','med','c19','c50','mod'])ERAREACT[e]=ERAREACT[e]||{};
ERAREACT.anc.blank=()=>{gov(6);return 'Word of someone magic cannot touch reaches the king. A royal messenger asks you to become the king\'s spy, and the priests want you at their trials to break spells.'};
ERAREACT.med.blank=()=>{gov(6);return 'The lord wants you as a spy, and the church wants you at witch trials, because no spell can touch you.'};
ERAREACT.c19.blank=()=>{gov(8);return 'The secret police take a sudden, quiet interest in someone who can wear any face.'};
ERAREACT.c50.blank=()=>{gov(10);return 'In the middle of the Cold War, a face-changing spy is worth a fortune. Agents in gray suits want to recruit you.'};
ERAREACT.mod.blank=()=>{gov(8);const fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'The colony security office asks if you would help protect people from rogue magic.':'The Agency wants to force you to guard magical prisoners and hunt rebels.';return 'A blurry video of your face changing goes viral. Nobody can tell what they are looking at, but a secret agency can.'};
// government priority: just under Aracinia/Starborn (1.5) and sky spirits (1.3)
const _govBL=gov;gov=function(v){if(v>0&&mg()&&mg().sp==='blank')v=Math.round(v*1.2);return _govBL(v)};

// ===== BLANK HUNTERS: about 1 in 10, more in Modern, the 1950s and a Dark Future
const _hNewBL=hNew;
hNew=function(young){const h=_hNewBL(young);const e=st.p.era,dark=typeof futD==='function'&&futD();const ch=dark?.2:(e==='mod'||e==='c50')?.15:.1;if(!blk()&&pr(ch))h.blank=1;if(young&&h.id!=null){const k=npc(h.id);if(k)k.pers=R(['cheerful','kind'])}return h};
const hBl=()=>typeof hn==='function'&&hn()&&hn().blank;
// magic fizzles near a Blank hunter
if(EVM.h_trap){const _c=EVM.h_trap.c;EVM.h_trap.c=function(c){const o=_c(c);if(!hBl())return o;return o.map((x,i)=>i===0?[x[0]+' (your magic feels weak)',x[1],()=>{if(pr(.1))return x[2]();heat(6);return spCaught()}]:x)}}
const BHEV=[{id:'h_bface',w:7,ages:[10,1000],era:SBERAS,ok:()=>hBl()&&(spKnown()||hasGift())&&!hn().unmasked&&!st.done['hbf'+st.year],h:'Someone you trust',
 ctx:()=>{const pt=partner(),f=bestFriend();const who=pt&&!pt.dead?{k:'p',id:pt.id}:f?{k:'f',id:f.id}:{k:'parent'};return who},
 t:c=>{st.done['hbf'+st.year]=1;const who=c.k==='parent'?`your ${R(['mother','father'])}`:npc(c.id).first;c.who=who;const T=[`${cap(who)} comes to see you, acting a little strange. ${cap(who)} asks a lot of questions about what you are and who else knows.`];
  const clues=['forgets an inside joke you have shared for years','looks blurry in the corner of your eye','has eyes that are a little too shiny and gray-blue'];T.push(`You notice that ${who} ${R(clues)}, and your own magic feels oddly weak.`);
  if(TL('perc')>=25)T.push('Something is wrong. This might not really be them at all.');return T},
 c:c=>{const h=hn(),o=[];const unmask=x=>{h.unmasked=1;h.spot=1;heat(-8);return x};
  o.push(['Ask a secret question','Something only the real one would know',()=>{if(pr(.45+TL('perc')/150+st.p.stats.smarts/400))return unmask([`You ask about something only the real ${c.who} would know. They hesitate, then guess wrong. Their face ripples like water, and a stranger with mirror eyes is standing there, wearing a face you trusted.`]);heat(15);return['They answer smoothly. You relax and tell them more than you should have. Later, you find out the real one was out of town all week.']}]);
  o.push(['Check them in a mirror','Mirrors show the truth',()=>{if(pr(.7))return unmask(['You casually steer them past a mirror. In the glass, there is no familiar face. Just smooth, pale, mirror-like skin. A Blank hunter!']);heat(10);return['There are no mirrors nearby, and they leave before you can find one.']}]);
  o.push(['Get far away from them','Your powers come back at a distance',()=>{heat(-2);return['You make an excuse and leave. Once you are far enough away, your magic hums back to life. Whatever that was, you are not going near it again.']}]);
  o.push(['Talk to them, kindly','Maybe they can be reached',()=>{const ch=.15+TL('charm')/200+((st.p.repu&&st.p.repu.nice)||0)/300;if(pr(ch)){if(typeof hEnd==='function')hEnd('Turned a Blank hunter into an ally.');st.p.blAlly=1;log('A Blank hunter became your secret ally.');bump('happy',6);return['You say you know they are not really '+c.who+', and that you do not blame them. The face melts away. "Nobody has ever been kind to me," the Blank hunter says quietly. "Not the hunters, not the magic folk." From now on, they warn you whenever hunters are near.']}heat(12);return['Their face hardens. "Kindness will not save you." They leave.']}]);
  return o}}];
EV.push(...BHEV);for(const e of BHEV)EVM[e.id]=e;
// a Blank ally warns you about hunters
const _bsBL=beginSeason;beginSeason=function(){_bsBL();const p=st.p;if(p&&p.blAlly&&typeof hn==='function'&&hn()&&!hn().spot&&!(typeof hKid==="function"&&hKid())&&st.sc&&st.sc.t){hn().spot=1;st.sc.t.push(`A message from your Blank ally: "Careful around ${hKid()?hKid().first:'the '+hn().role}. They are not who they seem."`)}};

// ===== SPECIES PERSONALITY TENDENCIES (new magical NPCs only, so existing friends keep theirs)
const SPPERS={elf:['calm','artsy','bookish'],fae:['funny','dreamy','moody'],dwarf:['stubborn','loyal','honest'],vampire:['calm','moody','showoff'],merfolk:['curious','cheerful','dreamy'],giant:['kind','shy','loyal'],dryad:['kind','calm','artsy'],demon:['rebellious','bossy','stubborn'],angel:['kind','honest','cheerful'],wechuge:['moody','brave','stubborn'],aracinia:['shy','kind','bookish'],felisari:['curious','nosy','showoff'],starborn:['dreamy','curious','calm'],storm:['calm','brave','moody'],blank:['shy','nosy','ambitious']};
const ppFix=n=>{if(n&&n.sp&&n.ppV&&!n.ppSet){n.ppSet=1;if(SPPERS[n.sp]&&pr(.8))n.pers=R(SPPERS[n.sp])}};
const _makeNPCPP=makeNPC;makeNPC=function(kind){const n=_makeNPCPP(kind);n.ppV=1;ppFix(n);return n};
const _meetNPCPP=meetNPC;meetNPC=function(n){ppFix(n);return _meetNPCPP.apply(this,arguments)};
const _bsPP=beginSeason;beginSeason=function(){_bsPP();if(st.npcs)for(const n of st.npcs)ppFix(n)};

// ===== AFTER A FAKED DEATH (Petra 2026-12-12): people who think you are dead never reach out. Any event aimed at one of them is skipped.
(function(){const tdId=v=>{if(typeof v==='string'||typeof v==='number'){const n=st.npcs.find(x=>x.id===v);return !!(n&&n.thinkDead)}return false};
 const tdAny=c=>{if(!c||typeof c!=='object'||!st.p||!st.p.ids)return false;if(typeof c.s==='number'&&st.p.sibs&&st.p.sibs[c.s]&&st.p.sibs[c.s].thinkDead)return true;for(const k in c){const v=c[k];if(Array.isArray(v)?v.some(tdId):tdId(v))return true}return false};
 for(const e of EV){if(!e.ctx||/^ll_/.test(e.id))continue;const f=e.ctx;e.ctx=function(){const c=f.apply(this,arguments);return tdAny(c)?null:c}}
 if(EVM.o_grandkids){const o=EVM.o_grandkids.ok;EVM.o_grandkids.ok=()=>(!o||o())&&(st.p.kids||[]).some(k=>!k.dead&&!k.thinkDead)}
 if(EVM.fd_kidscore){const o=EVM.fd_kidscore.ok;EVM.fd_kidscore.ok=()=>(!o||o())&&!((st.p.kids||[])[0]||{}).thinkDead}
})();
// ===== NO AGE CAP ON LIFELONG EVENTS (Petra 2026-12-12): long-lived species can live hundreds of years, so any event meant to run "for the rest of your life" (upper age 90+) keeps going at any age.
for(const e of EV){if(e.ages&&e.ages[1]>=100)e.ages=[e.ages[0],99999]}
for(const id of ['m_find','m_noage']){const e=EVM[id];if(e&&e.ages)e.ages=[e.ages[0],99999]}
// ===== SPECIES LOOKS ON THE ROLL SCREEN (Petra 2026-12-12): born species get their tell in eye/hair/skin color from birth, even while hidden. New lives only.
const SPAPP={elf:{e:['clear silver-gray','bright clear green','pale clear blue']},fae:{e:['shimmering violet','shimmering green','shimmering gold']},
 dwarf:{e:['brown, stone-flecked','gray, stone-flecked']},vampire:{e:['dark gray','deep brown'],s:['very pale, cool']},merfolk:{e:['sea-green','sea-blue']},
 giant:{},dryad:{h:x=>/^green-tinted /.test(x)?x:'green-tinted '+x},demon:{e:['dark brown with a red glint','amber']},angel:{e:['soft gold','clear bright blue']},
 wechuge:{e:['pale icy gray','icy blue']},aracinia:{e:['very large, red-tinted dark','very large, red-tinted brown']},starborn:{e:['striking light blue','very dark blue'],h:()=>'almost-blue black, white-shining'},
 storm:{e:['storm-gray']},blank:{e:['shiny gray-blue, mirror-like']},felisari:{e:['bright green, catlike','amber, catlike','gold, catlike']}};
const spApp=p=>{const m=p&&p.mg;if(!m||!m.sp||!p.app)return;const a=SPAPP[m.sp];if(!a)return;if(a.e)p.app.e=R(a.e);if(a.s)p.app.s=R(a.s);if(a.h)p.app.h=a.h(p.app.h)};
const _rlSA=rollLife;rollLife=function(f){const p=_rlSA(f);try{spApp(p)}catch(e){}return p};
