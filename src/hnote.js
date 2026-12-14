// ===== HIDDEN HUNTER NOTES + AGE-11 CRUSH FIX (Petra 2026-12-14)
// Crushes only start when you AND the hunter kid are 11+. Early crushes in old saves are paused and rolled again at 11.
// Hunter-kid notes: printed (by era), the same spelling mistake + the same fold every time, sometimes a fake name,
// more suspects, misleading tips, hard to catch, vague replies. A sibling may deliver them. Siblings can have their own crush.
const hnPrint=()=>({anc:'The marks are pressed into the wax with a carved trader\'s seal, the kind half the market uses. No handwriting at all.',med:'The words are pressed with wooden letter stamps, like the ones the town printer and the monks use. No handwriting at all.',c19:'Every letter is cut out of a newspaper and glued on. No handwriting at all.',c50:'It is typed on a typewriter. Half the town uses the one in the library. No handwriting at all.',mod:'It is printed on plain printer paper, in the same font as every school handout. No handwriting at all.'}[st.p.era]||'It is printed. No handwriting at all.');
const hnPlace=()=>({anc:'the market seal-maker',med:'the town printer',c19:'the newspaper stand',c50:'the library typewriter',mod:'the school library printer'}[st.p.era]||'the library');
const HNTYPO=()=>['anc','med'].includes(st.p.era)?['one mark is pressed in upside down','the same word is missing a letter','one stamp is always crooked']:['"definitely" is spelled "definately"','"tomorrow" is spelled with one r','"you\'re" is spelled "your"','"because" is spelled "becuase"','"careful" is spelled "carefull"'];
const HNFOLD=['folded into a tiny triangle','folded into a little star','folded eight times into a tight square','folded like a paper boat','folded into a long thin strip and tied in a knot'];
const HNFAKE=['"A friend"','"Your secret fan"','"Someone who notices"','"M."','"The ghost"','"Nobody"'];
function hnSus(k,extra){const L=known().filter(n=>n!==k&&!n.dead&&npcAge(n)>=10&&Math.abs(npcAge(n)-st.age)<=6);const o=[k,...(extra||[])];for(const n of L.sort(()=>Math.random()-.5)){if(o.length>=ri(4,5))break;if(!o.includes(n))o.push(n)}return [...new Set(o)].sort(()=>Math.random()-.5).map(n=>n.id)}
// --- age fix: pause early crushes, roll sibling crush at 11
{const _bs=beginSeason;beginSeason=function(){try{const p=st.p;if(p)for(const q of (st.npcs||[]))if(q.hunterKid&&q.hcrush&&(st.age<11||npcAge(q)<11)){q.hcrush=0;q.hcRoll=null;q.hcS=null;if(p.noteM&&p.noteM.s===q.id)p.noteM=null}
 const q=typeof hsPair==='function'&&p&&hsPair();if(q&&!q.s.dead&&q.s.hcRoll==null&&st.age>=11&&npcAge(q.s)>=11){q.s.hcRoll=1;if(pr(.2))q.s.hcrush=1}}catch(e){}return _bs.apply(this,arguments)}}
// --- the note itself
{const e=EVM.h_note,_t=e.t;e.t=function(){const p=st.p,k=hkAny();const t=_t.apply(this,arguments);const hwL=ntClue('hw',k);
 let o=t.filter(x=>x!==hwL&&!/^You have seen that handwriting/.test(x));
 if(!k.hnTypo)k.hnTypo=R(HNTYPO());if(!k.hnFold)k.hnFold=R(HNFOLD);k.hnN=(k.hnN||0)+1;
 const where={anc:['tucked under your sleeping mat','tied to your water jug'],med:['tucked under your door','hidden in your basket at the market'],c19:['slipped inside your schoolbook','left on your windowsill'],c50:['taped inside your locker','tucked into your textbook'],mod:['slipped into your locker','tucked into your jacket pocket']}[p.era]||['tucked under your door'];
 let sign=null,extra=[];if(pr(1/3)){const real=known().filter(n=>n!==k&&!n.dead&&npcAge(n)>=10&&Math.abs(npcAge(n)-st.age)<=6);if(real.length&&pr(.35)){const f=R(real);sign=`"${f.first}"`;extra.push(f)}else sign=R(HNFAKE)}
 o[0]=`A note, ${R(where)}, ${k.hnFold}. `+(sign?`It is signed ${sign}.`:'There is no name on it.');
 if(sign)o=o.filter(x=>!/started to sign it/.test(x));
 o.splice(1,0,hnPrint(),`One small thing: ${k.hnTypo}.`);
 if(k.hnN>=2)o.push('Same fold as the last one. Same spelling mistake. It is the same person.');
 const sib=typeof hsOf==='function'?hsOf(k):null,del=sib&&sib.met&&!sib.dead&&(!hsCold(sib)||sib.hcov)&&pr(.5)?sib.id:null;
 if(p.noteM&&p.noteM.s===k.id){p.noteM.hk=1;p.noteM.cl=['pr'];p.noteM.sus=hnSus(k,extra.concat(sib&&sib.met?[sib]:[]));p.noteM.del=del;p.noteM.sign=sign}
 return o};}
{const _c=ntClue;ntClue=function(c,s){const m=st.p&&st.p.noteM;if(m&&m.hk&&s&&m.s===s.id){if(c==='pr'||c==='hw')return hnPrint();if(c==='ty')return`${cap(s.hnFold||'folded')}, and ${s.hnTypo||'one word is spelled wrong'}.`;if(c==='pl')return`It was probably made at ${hnPlace()}. Every one of your suspects goes there.`;return''}return _c.apply(this,arguments)}}
{const _d=A.ntDo;A.ntDo=function(c){const p=st.p,m=p.noteM;if(!m||!m.hk)return _d.apply(this,arguments);const s=npc(m.s),sus=m.sus.map(npc).filter(Boolean),t=[];st.energy--;const oth=sus.filter(n=>n!==s);
 if(c==='cmp'){m.cl.push('cmp','pl');t.push('You try to compare it to how each suspect writes.','But it is printed. There is nothing to compare.',ntClue('pl',s))}
 if(c==='look'){m.cl.push('d','ty');t.push('You hold the note up to the light and look at every detail.',ntClue('ty',s));const two=[pr(.5)?s:R(oth),R(oth)].filter(Boolean);const u=[...new Set(two)];t.push(u.length>1?`You remember that ${u[0].first} and ${u[1].first} both spell badly.`:`You remember ${u[0].first} spells badly.`)}
 if(c==='ask'){const f=known().find(n=>!m.sus.includes(n.id)&&n.meter>=35);if(!f)t.push('You do not have a friend to ask who is not a suspect.');else{m.cl.push('ask');const g=pr(.4)||!oth.length?s:R(oth);t.push(`You show ${f.first} the note.`,`"I bet it is ${g.first}," ${f.first} says. "${R(['Just a feeling.','They have been acting weird.','Who else would it be?'])}"`);if(f.pers==='nosy'&&pr(.5)){if(p.repu)rbump('pop',-1);t.push(`Then ${f.first} tells, like, everyone. Oops.`)}else fbump(f,2)}}
 if(c==='rep'){m.rep=1;t.push('You write "Who are you?" and leave it in the same spot.','The next day, there is an answer, printed like the first one: '+R(['"It does not matter who. Just be careful."','"You will know when it is safe."','"Someone who is on your side."']))}
 if(c==='catch'){const d=m.del!=null?npc(m.del):null;
  if(d&&pr(.5)){t.push(`You hide and wait. Then someone sneaks up with another note. It is ${d.first}!`,`"I am just delivering it," ${d.first} says. "I am not telling you who it is from." ${cap(P(d).s)} walks off before you can ask anything else.`);if(!m.sus.includes(d.id))m.sus.push(d.id)}
  else if(pr(.15)){t.push(`You hide and wait. And wait. Then someone sneaks up with another note. It is ${s.first}!`);ntReveal(t);return}
  else if(oth.length&&pr(.25)){const w=R(oth);t.push(`You hide and wait. Someone walks right past the spot. It is ${w.first}! ...But ${P(w).s} just keeps walking. Was ${P(w).s} checking on it, or just passing by?`)}
  else t.push(R(['You wait for hours. Nobody comes. Your legs fall asleep.','You think you see someone, but it is just a cat.','You look away for one second. When you look back, there is a new note. You never saw who left it.']))}
 afterAct('Playing detective',t.filter(Boolean))}}
// --- sibling crush: small signs + jealousy
const HNSEV=[
{id:'hs_blush',w:5,ages:[11,17],era:SBERAS,ok:()=>{const q=hsPair();return !!(q&&q.s.hcrush&&q.s.met&&!q.s.dead&&st.p.hsbY!==st.year)},h:'Someone is staring',
 t:()=>{st.p.hsbY=st.year;const q=hsPair(),s=q.s;st.hsB=s.id;return[R([`You catch ${s.first} looking at you across the room. ${cap(P(s).s)} looks away fast and goes a little pink.`,`${s.first} saves you a seat without being asked, then acts like it was an accident.`,`${s.first} laughs at your joke a little too long. ${q.m.first} gives ${P(s).o} a strange look.`])]},
 c:()=>{const s=npc(st.hsB);return[['Smile back','Be nice',()=>{fbump(s,3);s.rom=cl((s.rom||10)+5);return[`${s.first} smiles too, then quickly finds something else to look at.`]}],['Pretend you did not notice','Keep it simple',()=>['You act like nothing happened.']]]}},
{id:'hs_jeal',w:6,ages:[11,17],era:SBERAS,ok:()=>{const q=hsPair();return !!(q&&q.s.hcrush&&q.m.hcrush&&q.s.met&&q.m.met&&!q.s.dead&&!q.m.dead&&st.p.hsjY!==st.year)},h:'Sibling trouble',
 t:()=>{st.p.hsjY=st.year;const q=hsPair();return[`${q.m.first} and ${q.s.first} are not speaking to each other. When you walk up, they both start talking to you at the same time, then glare at each other.`,`Later you hear them arguing. You only catch the end: "...you KNOW what Mom and Dad would say!"`]},
 c:()=>{const q=hsPair();return[[`Hang out with ${q.m.first}`,'Pick one',()=>{fbump(q.m,3);fbump(q.s,-3);return[`${q.s.first} stomps off. ${q.m.first} looks very pleased with ${P(q.m).o}self.`]}],[`Hang out with ${q.s.first}`,'Pick the other',()=>{fbump(q.s,3);fbump(q.m,-3);return[`${q.m.first} stomps off. ${q.s.first} looks very pleased with ${P(q.s).o}self.`]}],['Stay out of it','Not your fight',()=>['You decide whatever this is, it is between them.']]]}}];
for(const e of HNSEV){EV.push(e);EVM[e.id]=e}
// ===== SIBLING REACTIONS TO A CRUSH (Petra 2026-12-14). The other sibling is "against" or "for" by personality; can switch sides over the years.
// Never says anyone is a hunter: only hints. One reaction scene per year (plus the older 'Sibling drama').
const hsCr=()=>{const q=typeof hsPair==='function'&&hsPair();if(!q)return null;const c=q.m.hcrush?q.m:q.s.hcrush?q.s:null;if(!c)return null;const o=c===q.m?q.s:q.m;if(c.dead||o.dead||!c.met||!o.met||c.far||o.far)return null;
 if(!o.hsSide)o.hsSide=['bossy','stubborn','honest','nosy','moody'].includes(o.pers)||hsCold(o)?'against':['kind','loyal','funny','cheerful'].includes(o.pers)?'for':R(['against','for']);return{c,o}};
const hsROk=side=>()=>{const x=hsCr();return !!(x&&(!side||x.o.hsSide===side)&&st.p.hsrY!==st.year)};
const HSREV=[
{id:'hs_rat',w:4,ages:[11,17],era:SBERAS,ok:hsROk('against'),h:'Missing',
 t:()=>{const {c,o}=hsCr();st.p.hsrY=st.year;c.hcold=st.year+1;fbump(c,-1);return[`${c.first} has not been at school all week. When ${P(c).s} finally comes back, ${P(c).s} will not even look your way.`,`${o.first}, on the other hand, seems in a very good mood.`]},
 c:()=>{const {c}=hsCr()||{};return[['Ask if they are okay','You are worried',()=>{if(c)fbump(c,2);return[`"I am fine. I am just... not allowed to," ${c?c.first:'they'} says, then stops. "Forget it."`]}],['Give them space','Maybe later',()=>['You leave it alone for now.']]]}},
{id:'hs_push',w:3,ages:[11,17],era:SBERAS,ok:()=>hsROk('against')()&&!!hn()&&!!mg(),h:'Something feels off',
 t:()=>{st.p.hsrY=st.year;hQ(()=>hHeat(6));return[R(['The same car has been parked across from your house three mornings in a row. Nobody ever gets out.','Twice this month, you see the same grown-up at the end of your street, pretending to read a newspaper.','Someone has been asking your neighbors what time you usually get home.'])]},
 c:()=>[['Take a different way home','Just in case',()=>{hQ(()=>hHeat(-2));return['You change your route for a while. Probably nothing. Probably.']}],['Ignore it','You are imagining things',()=>['You tell yourself it is nothing.']]]},
{id:'hs_warnyou',w:4,ages:[11,17],era:SBERAS,ok:hsROk('against'),h:'A warning',
 t:()=>{const {c,o}=hsCr();st.p.hsrY=st.year;st.hsO=o.id;return[`${o.first} catches you alone by the ${R(['lockers','gate','well','stairs'])}.`,`"Stay away from my family," ${P(o).s} says quietly. "From ${c.first} too. Especially ${c.first}." Then ${P(o).s} walks away like nothing happened.`]},
 c:()=>{const o=npc(st.hsO);return[['"Why?"','You want answers',()=>[`${o.first} does not turn around. "You do not want to know."`]],['Shrug it off','Whatever',()=>{fbump(o,-2);return['You do not let it bother you. Much.']}]]}},
{id:'hs_match',w:4,ages:[11,17],era:SBERAS,ok:hsROk('for'),h:'What a coincidence',
 t:()=>{const {c,o}=hsCr();st.p.hsrY=st.year;st.hsC=c.id;return[R([`${o.first} "forgets" something and leaves, so it is just you and ${c.first}.`,`Somehow, every seat is taken except the one next to ${c.first}. ${o.first} looks very innocent.`,`${o.first} invites you along, then disappears halfway through. It is just you and ${c.first} now.`]),`${c.first} is bright red.`]},
 c:()=>{const c=npc(st.hsC);return[['Make the most of it','This is nice',()=>{fbump(c,4);c.rom=cl((c.rom||10)+6);return[`You end up talking for ages. ${c.first} smiles the whole time.`]}],['Make an excuse and go','Not now',()=>{fbump(c,-1);return['You head off. Behind you, you hear someone sigh.']}]]}},
{id:'hs_tease',w:4,ages:[11,17],era:SBERAS,ok:hsROk('for'),h:'Teasing',
 t:()=>{const {c,o}=hsCr();st.p.hsrY=st.year;st.hsC=c.id;return[`"Why is your face so red?" ${o.first} asks ${c.first}, loudly, right in front of you. "Is it hot in here? It is not hot in here."`,`${c.first} looks like ${P(c).s} wants to disappear.`]},
 c:()=>{const c=npc(st.hsC);return[['Help them out','Change the subject',()=>{fbump(c,4);c.rom=cl((c.rom||10)+4);return[`${c.first} gives you a grateful look.`]}],['Laugh along','It is a little funny',()=>{fbump(c,-2);return[`${c.first} laughs too, but it does not reach ${P(c).p} eyes.`]}],['Tease them too','Join in',()=>{fbump(c,1);c.rom=cl((c.rom||10)+2);return[`${c.first} goes even redder, but ${P(c).s} is smiling.`]}]]}},
{id:'hs_argue',w:4,ages:[11,17],era:SBERAS,ok:hsROk(null),h:'Quiet argument',
 t:()=>{const {c,o}=hsCr();st.p.hsrY=st.year;return[`You turn a corner and find ${c.first} and ${o.first} arguing in fierce whispers. The moment they see you, they stop. Both of them smile.`,`"Hi," they say at the same time.`]},
 c:()=>[['"Everything okay?"','Ask',()=>['"Totally fine," they both say. Too fast.']],['Keep walking','Not your business',()=>['You keep walking. You can feel them watching you go.']]]}];
for(const e of HSREV){EV.push(e);EVM[e.id]=e}
// sides can switch over the years
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);try{const x=hsCr();if(x&&pr(.12)){x.o.hsSide=x.o.hsSide==='for'?'against':'for';st.msg=st.msg||[];st.msg.push(x.o.hsSide==='for'?`${x.o.first} has been oddly nice to you lately. Something changed.`:`${x.o.first} has gone cold on you lately. Something changed.`)}}catch(e){}}}
// ===== HANGING OUT FEEDS A CRUSH (Petra 2026-12-14): any crush on you. Friendly time (+3 or more friendship) grows it a little and stops it fading that year.
// Turned down ("just friends", low rom) still feeds, but slowly. Being mean (-3 or worse) makes it fade faster. Only fades after ~2 years of being ignored.
{const _fb=fbump;fbump=function(n,v,q){const r=_fb.apply(this,arguments);try{const p=st.p;if(n&&p&&!n.dead&&n.id!==p.partner&&n.id!==p.date){const crush=(n.rom||0)>0||(p.adm&&p.adm.id===n.id)||(n.hunterKid&&n.hcrush);
 if(crush&&v>=3){n.cfed=1;const slow=(n.rom||0)<=10&&!(p.adm&&p.adm.id===n.id)&&!n.hcrush;n.rom=Math.min(60,(n.rom||0)+(slow?.5:2))}
 else if(crush&&v<=-3){n.rom=Math.max(0,(n.rom||0)-3);n.cfed=0}}}catch(e){}return r}}
{const _ny=newYear;newYear=function(){const p=st.p,keep={};try{if(p){for(const n of (st.npcs||[]))if(n.cfed)keep[n.id]=n.rom;if(p.adm&&keep[p.adm.id]!=null)p.adm.yrs=-1}}catch(e){}
 const r=_ny.apply(this,arguments);try{for(const n of (st.npcs||[]))if(n.cfed){if(keep[n.id]!=null&&!n.dead)n.rom=Math.max(n.rom||0,keep[n.id]);n.cfed=0}}catch(e){}return r}}
// ===== RIVAL STEALS A HUNTER KID WHO LIKES YOU (Petra 2026-12-14). Hints only.
const hkStealPair=()=>{const p=st.p,k=typeof hkAny==='function'&&hkAny();if(!k||k.dead||k.far||!k.met||!k.hcrush||p.date===k.id||p.partner===k.id||npcAge(k)<11)return null;const r=(typeof rivals==='function'?rivals():[]).filter(n=>n!==k&&!n.dead&&!n.hunterKid&&Math.abs(npcAge(n)-npcAge(k))<=3)[0];return r?{k,r}:null};
{const e={id:'rv_hksteal',w:4,ages:[11,25],era:SBERAS,ok:()=>!!hkStealPair()&&(st.p.hkStY==null||st.year-st.p.hkStY>=2),h:'Someone is moving in',
 t:()=>{const {k,r}=hkStealPair();st.p.hkStY=st.year;st.hkS={k:k.id,r:r.id};return[`Lately ${r.first} is always hanging around ${k.first}. Laughing too loudly at ${P(k).p} jokes. Saving ${P(k).o} a seat. Glancing at you like ${P(r).s} wants you to see.`,`${r.first} knows something you don't, and ${P(r).s} is using it.`]},
 c:()=>{const k=npc(st.hkS.k),r=npc(st.hkS.r);
  const res=bonus=>{const s=(k.rom||20)+(k.meter||0)*.4+(k.hsN||0)*3;const lose=Math.max(.1,Math.min(.8,.75-s/150-bonus));
   if(pr(lose)){k.hcrush=0;k.rom=0;k.hstolen=r.id;const had=(k.hlean||0)>0||k.hcov;k.hlean=0;k.hcov=0;if(had&&hn())hQ(()=>hHeat(4));if(typeof rvbump==='function')rvbump(r,3,true);log(`${r.n} started going around with ${k.n}.`);
    return[`A few weeks later, ${k.first} and ${r.first} are always together. ${k.first} does not save you a seat anymore.`,had?`And somehow, things feel a little less safe than they did before.`:`${r.first} looks very pleased with ${P(r).o}self.`]}
   fbump(k,2);return[`${k.first} laughs politely at ${r.first}'s jokes, but keeps looking over at you. Whatever ${r.first} was trying, it is not working.`]};
  return[[`Spend more time with ${k.first}`,'Show up for them',()=>{fbump(k,3);return res(.25)}],[`Call ${r.first} out`,'Everyone can see what you are doing',()=>{if(typeof rvbump==='function')rvbump(r,4,true);return res(.1)}],['Let it go','Not your business',()=>res(-.1)]]}};EV.push(e);EVM[e.id]=e}
// ===== BLACKMAIL (Petra 2026-12-14): a rival finds out someone has a crush on you. Any kid with a crush, hunter kids too (hints only).
// Sneaky rival: "do what I say or I tell them you like them". Mean rival: spreads lies to turn you against the kid.
// Wants: stay away from you (mostly) or favors. Shy/scared kids give in (go cold), brave kids refuse and may tell you. You can find out later.
const BMSNEAKY=['nosy','curious','calm','ambitious','funny','dreamy','bookish','artsy','cheerful'];
const BMBRAVE=['brave','honest','stubborn','loyal','rebellious','bossy'];
function bmPair(){const p=st.p;if(st.age<11||st.age>19)return null;const mine=[p.date,p.partner];
 const ks=known().filter(n=>!n.dead&&!n.far&&!mine.includes(n.id)&&npcAge(n)>=11&&Math.abs(npcAge(n)-st.age)<=3&&((n.rom||0)>=25||(p.adm&&p.adm.id===n.id)||(n.hunterKid&&n.hcrush)));if(!ks.length)return null;
 const rv=(typeof rivals==='function'?rivals():[]).filter(r=>!r.dead&&!ks.includes(r)&&!r.hunterKid);if(!rv.length)return null;return{k:R(ks),r:rv[0]}}
{const e={id:'rv_black',w:4,ages:[11,19],ok:()=>!st.p.bm&&(st.p.bmY==null||st.year-st.p.bmY>=3)&&!!bmPair(),h:'Something is off',
 t:()=>{const p=st.p,{k,r}=bmPair();const mode=BMSNEAKY.includes(r.pers)?'tell':'lie',want=pr(.7)?'away':'favor',give=!BMBRAVE.includes(k.pers);
  p.bm={k:k.id,r:r.id,mode,want,give,y:st.year,found:0};p.bmY=st.year;const t=[];
  if(give){fbump(k,-4);if(k.hunterKid&&k.hcrush){const had=(k.hlean||0)>0||k.hcov;k.hlean=0;k.hcov=0;if(had&&hn())hQ(()=>hHeat(3))}
   if(mode==='lie')t.push(`You hear something from ${R(['a classmate','a friend of a friend','someone at lunch'])}: ${k.first} has supposedly been saying awful things about you behind your back.`,`${k.first} has been avoiding you too. Maybe it is true?`);
   else t.push(want==='away'?`${k.first} has suddenly gone cold on you. No more chatting, no more waves. When you walk up, ${P(k).s} finds a reason to leave.`:`${k.first} has suddenly gone cold on you, and ${P(k).s} seems to spend every free moment doing ${r.first}'s homework.`,`Strange. ${r.first} always seems to be nearby when it happens.`)}
  else{if(pr(.5)){p.bm.found=1;p.bm.told=1;t.push(`${k.first} pulls you aside, red in the face.`,`"${r.first} found out something about me. ${mode==='lie'?`${cap(P(r).s)} said ${P(r).s} would make you hate me if I did not do what ${P(r).s} wants.`:`${cap(P(r).s)} said ${P(r).s} would tell you if I did not stay away from you.`} I said no. So... I guess I am telling you myself: I like you."`)}
   else{t.push(`You see ${k.first} and ${r.first} arguing by the ${R(['lockers','gate','well','stairs'])}. ${k.first} says "No. Do your worst," and walks off.`,`${r.first} looks furious.`);if(typeof rvbump==='function')rvbump(r,2,true)}}
  return t},
 c:()=>{const p=st.p,k=npc(p.bm.k),r=npc(p.bm.r);const end=()=>{p.bm=null};
  if(p.bm.told)return[[`Thank ${k.first} for being honest`,'That took guts',()=>{end();fbump(k,6);k.rom=cl((k.rom||25)+8);return[`${k.first} looks relieved. "So... you are not mad?"`]}],[`Go after ${r.first}`,'Nobody does that to your friends',()=>{end();fbump(k,4);if(typeof rvbump==='function')rvbump(r,4,true);return[`You tell ${r.first} exactly what you think. ${r.first} backs off, for now.`]}]];
  if(p.bm.give&&p.bm.mode==='lie')return[['Believe it','Why would someone make that up?',()=>{fbump(k,-6);return[`You start keeping your distance from ${k.first} too.`]}],['Doubt it','That does not sound like them',()=>{p.bm.doubt=1;return[`It does not sound like ${k.first}. Something is going on.`]}]];
  if(p.bm.give)return[['Ask what is wrong','Did you do something?',()=>[`"Nothing. I am just busy," ${k.first} says, not looking at you.`]],['Leave them be','People change',()=>['You let it go. For now.']]];
  return[['Huh','Okay then',()=>{end();return['Whatever that was about, it seems to be over.']}]]}};EV.push(e);EVM[e.id]=e}
{const e={id:'rv_bfind',w:12,ages:[11,20],ok:()=>{const b=st.p.bm;return !!(b&&!b.found&&st.year>b.y&&npc(b.k)&&npc(b.r)&&!npc(b.k).dead)},h:'Finding out',
 t:()=>{const p=st.p,b=p.bm,k=npc(b.k),r=npc(b.r);b.found=1;const how=R(['catch','gossip','notice']);
  return how==='catch'?[`You walk around a corner and stop. ${r.first} is cornering ${k.first} by the lockers, talking low and fast.`,b.mode==='tell'?`"Stay away from them, or I tell them everything. You know what I mean."`:`"Keep away, or I tell everyone more stories about you. They already believe the last ones."`,`${k.first} looks miserable.`]
   :how==='gossip'?[`Someone tells you a secret: ${r.first} has been bragging about having "something" on ${k.first}. ${b.mode==='lie'?`And the awful things ${k.first} supposedly said about you? ${r.first} made them up.`:`Something ${r.first} could tell YOU.`}`]
   :[`You finally put it together. Every time ${k.first} goes quiet around you, ${r.first} is watching. Every time. ${k.first} is not mad at you. ${cap(P(k).s)} is scared of ${r.first}.`]},
 c:()=>{const p=st.p,b=p.bm,k=npc(b.k),r=npc(b.r);const end=()=>{p.bm=null};
  return[[`Confront ${r.first}`,'This ends now',()=>{end();if(typeof rvbump==='function')rvbump(r,5,true);fbump(k,4);if(b.mode==='tell'&&pr(.5)){k.rom=cl((k.rom||25)+5);return[`${r.first} smirks. "Fine. Then I will just tell you: ${k.first} has a crush on you." ${k.first} goes bright red, but at least it is over.`]}return[`You tell ${r.first} you know everything. ${r.first} goes pale and backs off.`]}],
   [`Comfort ${k.first}`,'They did nothing wrong',()=>{end();fbump(k,7);k.rom=cl((k.rom||25)+5);return[`"I know about ${r.first}," you say. ${k.first} lets out a huge breath. "I did not want you to hate me."`]}],
   ['Ignore it','Not your problem',()=>{end();fbump(k,-2);return['You stay out of it. Things between you and '+k.first+' never quite go back to normal.']}]]}};EV.push(e);EVM[e.id]=e}
