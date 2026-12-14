// ===== GRINNERS (18th species, Petra 2026-12-13). Look fully human; a too-wide smile, an unblinking stare, a hyena cackle. Funny, kind underneath, do not care what strangers think.
SP.grinner={n:'Grinner',a:'a',lv:[52,66],sty:['intimidating','scary'],life:60,
 birth:'You come into the world wide awake, staring around the room without blinking. Then you smile, and the nurse takes a small step back.',
 kid:['Your baby photos all have the same unsettling grin.','When you laugh really hard, it comes out as a wild, cackling howl. Every dog on the street starts barking.','You can tell when grown-ups are lying. You just can. It makes them nervous.','You win staring contests. Every single one. Nobody wants to play with you anymore.'],
 late:'Your smile has gotten wider than anyone else\'s, a little too wide, and you have noticed that you hardly ever need to blink. When you look at someone for a long time, they start to fidget.',
 tell:'a smile that stretches a little too wide, and a stare that hardly ever blinks',tshort:'a too-wide smile and an unblinking stare',
 weak:'You cannot hold a normal, polite smile for long, and in bright, crowded places your grin slips out. And being laughed AT makes you furious.',
 glimpse:'a grin stretching impossibly wide, eyes shining gold like an animal\'s at night, and a laugh that echoes like a whole pack',
 boost:p=>{p.tal.stage=cl(p.tal.stage+15,1,99);p.tal.art=cl(p.tal.art+8,1,99);p.tal.music=cl(p.tal.music+8,1,99)},
 pw:[['Flash your grin','Make a bully back off',()=>{const r=typeof rivals==='function'?rivals()[0]:null;if(r){r.riv=Math.max(0,(r.riv||0)-10);if(st.p.repu)rbump('trouble',1);return[`You turn and give ${r.first} your full grin. Every tooth. ${cap(P(r).s)} goes quiet, mumbles something, and finds somewhere else to be.`]}return['You practice your grin in the mirror. Even you find it a little unsettling. Perfect.']},.05],
  ['Sense lies','Listen for the wobble in a voice',()=>{if(typeof tlUp==='function')tlUp('perc',2);const f=R(known());if(f&&f.fake){f.fakeSeen=1;return[`You listen closely to ${f.first}. Every nice thing ${P(f).s} says to you has a little wobble in it. ${cap(P(f).s)} is lying, and has been for a while.`]}return['You listen to the people around you. A kid lying about homework, a shopkeeper lying about prices. Nothing that matters to you.']},.01],
  ['Uncanny luck','Let strange coincidences go your way',()=>{const r=Math.random();if(r<.4){const c=ri(1,4);bump('coins',c);return[R([`You find ${c} coin${c>1?'s':''} on the ground in exactly the spot you decided to look.`,`A stranger drops ${c} coin${c>1?'s':''}, does not notice, and walks off. Of course you were standing right there.`])]}if(r<.8){bump('happy',4);return[R(['The bus is late on exactly the day you are late.','The one question on the test is the one thing you studied.','It rains on everyone except, somehow, you.'])]}heat(2);return['Your luck is so strange today that someone starts to notice. "How do you DO that?"']},.04]],
 end:'At the very end, you laugh one last time, that wild cackle, and everyone in the room ends up laughing too, even through the tears.'};
SPK.push('grinner');
REVAGE.grinner=[11,13];
SUBTLE.grinner=['A teacher tells you to "stop smiling like that." You were not doing anything.','You won another staring contest. The other kid had tears in their eyes. You did not blink once.','You laughed in the library, and the whole room jumped.','You knew your friend was lying about being fine. You always know.'];
SPHOB.grinner=['stage','art','music'];
SPTL.grinner=['perc','lie','charm'];
TELLH.grinner=2;TELLSEE.grinner='your smile that goes a little too wide, and the way you hardly ever blink';
SPAPP.grinner={e:['steady, rarely-blinking dark','steady, rarely-blinking amber']};
SPPERS.grinner=['funny','rebellious','honest'];
const grn=()=>!!(mg()&&mg().sp==='grinner');const grk=()=>grn()&&mg().known;
Object.defineProperty(SP.grinner,'reveal',{get(){return R(['Someone laughs AT you in front of everyone, and something inside you snaps.','You laugh harder than you ever have in your life, and something inside you opens up.'])+' Your grin stretches wider, and wider, and your eyes flash gold. The laugh that comes out of you is not human: a wild, echoing cackle, like a whole pack in the night. Every dog in town howls back. Later, an old woman with the same too-wide smile finds you. "There you are," she says, grinning. "You are a Grinner. People will always think we are up to something. Mostly, we are just having fun."'},configurable:true});
// hunters and government
{const _h=heat;heat=function(v){if(v>0&&grk())v=Math.round(v*1.1);return _h(v)}}
{const _g=gov;gov=function(v){if(v>0&&grn())v=Math.round(v*1.2);return _g(v)}}
SPH.grinner={trap:'The hunters set up a comedy night in the town hall, and fill the front row with people paid to laugh AT you, hoping your cackle will give you away.',want:'They plan to sell you to people who want a living lie detector.',esc:['Cackle at them','Let the laugh out'],et:'You stop holding it in and let your real laugh out. The wild, echoing cackle fills the hall, and every hunter flinches and looks around for the pack they are sure is coming. By the time they look back, you are gone.'};
SPG.grinner={get w(){const e=st.p.era,fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'They want you to help the colony courts tell who is telling the truth.':'They want a living lie detector for their questioning rooms.';return {anc:'The king wants you at his side to tell him which of his nobles are lying.',med:'The church wants to test whether you can see into souls, and the crown wants you to catch traitors.',c19:'The police want a man or woman who can read a suspect\'s soul with one long stare.',c50:'They want you in an interrogation room, catching spies with a stare.',mod:'A secret agency wants you as a living lie detector.'}[e]||'They want you to read people\'s secrets for them.'}};
HTRACE.grinner='photos where your smile looks a little too wide, and a neighbor who swears they heard a pack of hyenas laughing in the night';
HWEAK.grinner='At a big bright party, your polite smile slips into your real grin, and a whole table of people goes quiet.';
SPSAVE.grinner={d:'You let your cackle out, and everyone turns to look, just long enough for you to pull them away',water:'Your luck holds: a rope is lying right where you need it, and you pull them out',fire:'You spot the one window nobody else noticed, and lead them out',hunter:'You stare at the hunter without blinking until they look away first, and you both get out',bully:'You give the bullies your full grin. They decide to be somewhere else'};
for(const e of ['anc','med','c19','c50','mod'])ERAREACT[e]=ERAREACT[e]||{};
ERAREACT.anc.grinner=()=>{heat(5);gov(4);return 'Some say you are a trickster spirit. The elders do not know whether to laugh with you or fear you.'};
ERAREACT.med.grinner=()=>{heat(10);gov(6);return 'People whisper that you laugh like the devil, and the priests start watching you closely.'};
ERAREACT.c19.grinner=()=>{heat(6);gov(5);return 'A traveling show offers you a job, and a secret society of hunters takes careful notes.'};
ERAREACT.c50.grinner=()=>{gov(10);return 'Men in gray suits say a person who can read souls would be very useful against spies.'};
ERAREACT.mod.grinner=()=>{gov(7);const fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'People think it is amazing. A comedy channel asks you for a show.':'The Agency wants your stare in their questioning rooms.';return 'A video of your cackle goes viral. Half the comments say it is the funniest thing ever. The other half say it is the scariest.'};
// personality: very funny (friends bond faster), does not care what strangers think, enjoys being different, learns hobbies faster
{const _fb=fbump;fbump=function(n,v,q){if(grn()&&v>0)v=v+1;return _fb.call(this,n,v,q)}}
{const _sk=skill;skill=function(k,v){if(grn()&&v>0)v=v+1;return _sk.call(this,k,v)}}
const GRSTR=/teas|gossip|rumou?r|embarrass|weird|stare|rude|strange|whisper|names/i;
{const _b=bump;bump=function(k,v){if(grn()&&k==='happy'&&v<0&&st.sc&&GRSTR.test(String(st.sc.h||''))&&!st.grLaughed)v=Math.min(-1,Math.round(v/3));return _b.apply(this,[k,v,...[].slice.call(arguments,2)])}}
const GREV=[
{id:'gr_weird',w:3,ages:[7,99999],era:SBERAS,ok:()=>grn()&&st.p.grwY!==st.year,h:'Called weird',
 t:()=>{st.p.grwY=st.year;return[R(['A kid at the next table says you are "so weird." Loudly.','Someone at the market mutters that you are "a strange one."','Your neighbor tells you, kindly, that you are "different from other people."'])]},
 c:()=>[['Own it','Weird is good',()=>{bump('happy',4);return['You grin. "Thank you." Being different is the best part of you.']}],['Try to blend in','Act normal for a while',()=>{bump('happy',-2);return['You try to act like everyone else for a week. It is exhausting, and not very funny.']}]]},
{id:'gr_joke',w:3,ages:[6,99999],era:SBERAS,ok:()=>grn()&&known().length>0&&st.p.grjY!==st.year,h:'The funniest one there',
 t:()=>{st.p.grjY=st.year;const f=R(known());st.grF=f.id;return[R([`You tell a joke at lunch and ${f.first} laughs so hard milk comes out of ${P(f).p} nose.`,`You pull a harmless prank on ${f.first}, and ${P(f).s} cannot stop laughing about it all week.`,`Everyone is in a bad mood, so you do your best impression of the grumpiest teacher. Even ${f.first} cracks up.`])]},
 c:()=>{const f=npc(st.grF);return[['Keep the jokes coming','You are on a roll',()=>{if(f)fbump(f,5);bump('happy',4);if(pr(.25)){if(grk())heat(2);return['You laugh so hard your real cackle slips out. A few people jump. Your friends just laugh harder.']}return['People start saving you a seat just to hear what you will say next.']}],['Quit while you are ahead','Leave them wanting more',()=>{if(f)fbump(f,2);return['You take a little bow. Perfect timing.']}]]}},
{id:'gr_slip',w:2,ages:[10,99999],era:SBERAS,ok:()=>grn()&&st.p.grsY!==st.year,h:'Too many people, too much light',
 t:()=>{st.p.grsY=st.year;return[R(['At a bright, crowded festival, you smile politely for too long, and your real grin slips out.','At a big party under bright lights, your polite smile cracks into your real one, wide and full of teeth.'])]},
 c:()=>[['Cover with a joke','Make it funny',()=>{if(pr(.55+TL('charm')/150)){bump('happy',2);return['You turn it into a silly face, and everyone laughs with you. Close one.']}heat(grk()?3:1);return['People laugh, but a couple of them keep glancing at you for the rest of the night.']}],['Slip away','Get some air',()=>{bump('happy',-1);return['You step outside until your face feels normal again.']}]]},
{id:'gr_laughat',w:2,ages:[8,99999],era:SBERAS,ok:()=>grn()&&(typeof rivals==='function'&&rivals().length>0)&&st.p.grlY!==st.year,h:'Laughed at',
 t:()=>{st.p.grlY=st.year;st.grLaughed=1;const r=rivals()[0];st.grR=r.id;return[`${r.first} trips you in front of everyone, and they all laugh AT you. Not with you. At you. Something hot and furious rises in your chest.`]},
 c:()=>{const r=npc(st.grR);return[['Stare them down','Do not blink',()=>{st.grLaughed=0;if(r)r.riv=Math.max(0,(r.riv||0)-8);bump('happy',-2);return[`You stare at ${r?r.first:'them'} without blinking until the laughing dies away. ${r?cap(P(r).s):'They'} look away first.`]}],['Let the cackle out','Laugh louder than them',()=>{st.grLaughed=0;if(grk())heat(4);return['Your wild cackle drowns them all out. The room goes completely silent. Nobody is laughing at you now.']}],['Walk away fuming','Not worth it',()=>{st.grLaughed=0;bump('happy',-4);return['You walk away, shaking with anger. It takes days to stop thinking about it.']}]]}}];
EV.push(...GREV);for(const e of GREV)EVM[e.id]=e;
// soul read: a long stare shows someone's deepest secret
{const _ma=magicActs;magicActs=function(){const o=_ma();if(grk()&&known().length)o.push({t:'Read someone\'s soul',s:'A long, unblinking stare. Once a season',a:'grMenu'});return o}}
A.grMenu=function(){const k='gr'+st.year+'_'+st.season;if(st.done[k]){afterAct('Too tired',['Your eyes ache. You need to rest before you can do that again.']);return}
 scene('Read someone\'s soul',['Whose secret do you want to see?'],known().slice(0,6).map(n=>({t:n.n,s:`Friendship ${Math.round(n.meter)}`,a:'grRead',d:n.id})).concat([{t:'Back',s:'Not now',a:'menu'}]))};
A.grRead=function(id){const n=npc(id),p=st.p;st.done['gr'+st.year+'_'+st.season]=1;st.energy=Math.max(0,st.energy-1);if(typeof tlUp==='function')tlUp('perc',1);let s;
 const h=typeof hn==='function'&&hn();if(n.hunterKid){s=`${n.first} has a secret notebook full of notes about you, and a family who asks about you every night.`;if(h)h.spot=1}
 else if(n.fake){n.fakeSeen=1;s=`${n.first} is only pretending to be your friend.`}
 else if(n.sp&&n.secret){n.kn=1;s=`${n.first} is secretly ${spA(n.sp)}, just like hidden folk are.`}
 else if((n.rom||0)>=30||(p.adm&&p.adm.id===n.id))s=`${n.first} has a crush on you.`;
 else s=R([`${n.first} cheated on a big test and still feels terrible about it.`,`${n.first} broke something precious at home and blamed the dog.`,`${n.first} is scared of the dark, and has never told anyone.`,`${n.first} secretly writes poems, and thinks they are awful.`,`${n.first} is worried ${P(n).p} family is running out of money.`]);
 st.grS={id,s};const sus=pr(.15)&&!n.hunterKid;if(sus){n.sus=(n.sus||0)+1}
 scene('Read someone\'s soul',[`You look at ${n.first} for a long, long time, without blinking.${sus?` ${cap(P(n).s)} shifts. "Why are you staring at me like that?"`:''} And then you just know: ${s}`],[{t:'Keep it to yourself',s:'Everyone has secrets',a:'grUse',d:'keep'},{t:'Use it to win an argument',s:'Just once',a:'grUse',d:'arg'},{t:'Blackmail them',s:'Coins, but risky',a:'grUse',d:'black'}])};
A.grUse=function(k){const q=st.grS,n=q&&npc(q.id),t=[];st.grS=null;if(!n)return A.menu&&A.menu();
 if(k==='keep'){fbump(n,2);t.push(`You keep ${n.first}'s secret. It is safe with you.`)}
 if(k==='arg'){fbump(n,-3);if(st.p.repu)rbump('pop',2);t.push(`Next time you argue, you say just the right thing. ${n.first} stops mid-sentence and stares at you. You win. ${cap(P(n).s)} has no idea how you knew.`)}
 if(k==='black'){const c=ri(3,6);bump('coins',c);fbump(n,-12);heat(4);gov(2);if(typeof tlUp==='function')tlUp('lie',1);t.push(`You quietly let ${n.first} know what you know. ${cap(P(n).s)} goes white and hands you ${c} coins. ${cap(P(n).s)} will never trust you again, and people are starting to whisper about you.`)}
 afterAct('Read someone\'s soul',t)};
// cackle clue/event while hidden
{const e={id:'m_cackle',w:2,ages:[4,16],era:SBERAS,ok:()=>grn()&&!mg().known&&st.p.grcY!==st.year,h:'That laugh',t:()=>{st.p.grcY=st.year;const m=mg();m.clues=m.clues||[];if(!m.clues.includes('cackle'))m.clues.push('cackle');return['Something is so funny you cannot stop laughing, and your laugh comes out wild and cackling. A man drops his groceries. Three dogs start barking. Your mom looks at you like she has never heard that sound before.']},c:()=>[['Laugh it off','It was funny!',()=>{bump('happy',2);return['You giggle the rest of the way home. Normally, this time.']}]]};EV.push(e);EVM[e.id]=e}
// magic school teacher
TEACH.push({k:'grin',n:'Mags Hollowgrin',sp:'grinner',pers:'funny',c:'Reading people',d:'A cackling old Grinner who tells terrible jokes and knows what every student had for breakfast just by looking at them.'});
let grPre=null;
{const _mc=A.msClass;if(_mc)A.msClass=function(k){if(k==='grin'){const s=st.p.ms,mb=s.mentor===k?2:0;msGr(2+mb);if(typeof tlUp==='function'){tlUp('perc',1);tlUp('lie',1)}
  grPre=[grk()?R(['Mags teaches you to hold a normal smile for a whole hour. It is the hardest class you have ever taken.','You practice reading souls on Mags. She has a lot of secrets, and most of them are about snacks.']):R(['Mags teaches the class to tell a real smile from a fake one.','You learn to tell when someone is lying just from how they blink.'])]}
 _mc(k)}}
{const _aa=afterAct;afterAct=function(h,t){if(grPre){const x=grPre;grPre=null;t=x.concat(t||[])}return _aa(h,t)}}
const _govTestGR=govTest;govTest=function(){return grk()?'They sit you across from people who lie to you, all day, and write down every time you catch them. Then they try to make you laugh':_govTestGR()};
// young hunters' sneaky questions
if(typeof HKQ==='object')HKQ.grinner=[['Do you ever blink? I swear I have been watching and you have not blinked once.','You have really nice eyes though. Kind of intense.'],['That laugh of yours. Where did you learn to laugh like that?','It is honestly the best laugh I have ever heard.'],['How do you always know when I am lying?','Remind me never to play cards with you.']];
// library books
if(typeof LIBB==='object')LIBB.push(
 {t:'The Laughing Folk of the Hills',ty:'legend',e:'anc',f:'a story told around the fire',sp:['grinner'],k:'sp',x:'In the hills live the laughing folk. They smile wider than any person should and never blink. Look into their eyes and they will see every secret you have. They laugh like a pack of wild dogs, but they share their bread with any traveler.'},
 {t:'On the Grinning Kind',ty:'hunter',e:'c19',f:'a hunter\'s journal with a cracked leather cover',sp:['grinner'],k:'sp',x:'Watch for the smile that is too wide and the eyes that do not blink. They cannot hold a polite smile in bright, crowded rooms. And never laugh at one. They do not forget, and the cackle that follows is enough to make a grown man run.'},
 {t:'Subject G: Truth Detection Trials',ty:'sci',e:'fut',f:'a data file',sp:['grinner'],k:'sp',x:'Subject identified 100 of 100 lies in trials. Average blink rate: twice per hour. Subject repeatedly made the lab staff laugh, which was not part of the test. Subject appears to experience strangers\' opinions as mildly interesting rather than important.'},
 {t:'Grinners: A Friendly Guide',ty:'hidden',e:'mod',f:'a small book from the hidden market with a smiley face on the cover',sp:['grinner'],k:'sp',x:'Grinners are mostly harmless and mostly hilarious. They are very talented, learn fast, and do not care much what strangers think. They read souls, sense lies, and have very strange luck. They are usually kind underneath. People just assume they are plotting something.'});
// ===== new people never share a first name with you, your family or anyone you know (Petra 2026-12-13)
{const _mk=makeNPC;makeNPC=function(kind){const n=_mk.apply(this,arguments);try{const p=st.p;const used=new Set([p.name,p.mom&&p.mom.n,p.dad&&p.dad.n,...(p.sibs||[]).map(x=>x.n),...(p.kids||[]).map(x=>x.n),...st.npcs.filter(x=>x!==n&&!x.dead).map(x=>x.first)].filter(Boolean));
 if(used.has(n.first)){const gk=n.g==='girl'?'g':'b';const keys=Object.keys(NAMES);let nw=null;
  for(let i=0;i<40&&!nw;i++){const k=i<20&&n.nk?n.nk:R(keys);const pool=(NAMES[k]||{})[gk];if(!pool)continue;const c=R(pool);if(!used.has(c))nw=c}
  if(nw){const old=n.first;n.first=nw;n.n=n.n===old?nw:String(n.n).replace(old,nw)}}}catch(e){}return n}}
