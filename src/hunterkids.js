// ===== MORE YOUNG HUNTERS (Petra 2026-12-13): hunter families in town, clues draw them, hunter parents' kids, practice targets.
// Young hunters never become rivals, and they ask to hang out a lot (they need your trust).
// h.train = a hunter kid in training, not hunting you yet. They only start watching if they notice something.
const hkOk=()=>{const m=mg();return !!(m&&MAGIC_ERAS.includes(st.p.era)&&!hn()&&!st.gc)};
// clues before discovery make a young hunter more likely to pick you
if(EVM.h_young){const e=EVM.h_young;Object.defineProperty(e,'w',{get(){const m=mg();return 4+Math.min(6,((m&&m.clues&&m.clues.length)||0)*1.5)},set(v){},configurable:true})}
const HKEV=[
{id:'h_famkid',w:3,ages:[6,14],era:SBERAS,ok:()=>hkOk()&&!st.done['hfk'+Math.floor(st.year/5)],h:'A new kid in class',
 t:()=>{st.done['hfk'+Math.floor(st.year/5)]=1;const h=hNew(1);h.train=1;h.role='kid from a hunter family';const n=hKid();
  return[`A new family moves to town, and their kid, ${n.first}, ends up in your class. ${cap(P(n).s)} is ${PERS[n.pers]}, and wants to be friends with everyone.`,'There is something a little serious about the way the whole family watches the world. But they seem nice enough.']},
 c:()=>{const n=hKid();return[['Be friends','Why not?',()=>{fbump(n,6);return[`You and ${n.first} hit it off.`]}],['Keep your distance','Something feels off',()=>{fbump(n,-2);return['You keep it friendly, but not too close.']}]]}},
{id:'h_practice',w:2,ages:[8,16],era:SBERAS,ok:()=>{const m=mg();return hkOk()&&!st.done['hpr'+Math.floor(st.year/4)]&&(m.moved||(m.clues&&m.clues.length)||['unusual','scarypretty','mysterious'].includes(st.p.style))},h:'Someone keeps watching',
 t:()=>{st.done['hpr'+Math.floor(st.year/4)]=1;const h=hNew(1);h.train=1;h.role='kid on a practice mission';const n=hKid();
  return[`${n.first}, a kid at school, keeps showing up wherever you are. ${cap(P(n).s)} always has a little notebook, and suddenly wants to be your friend.`]},
 c:()=>{const n=hKid();return[['Make friends','Maybe they are just shy',()=>{fbump(n,6);return[`${n.first} is delighted, and starts inviting you everywhere.`]}],['Ask about the notebook','Be direct',()=>{if(pr(.35+TL('perc')/150)){hn().spot=1;return[`${n.first} snaps it shut too fast. You catch one word on the page before it closes: your name. Why would anyone take notes about you?`]}return[`"Just doodles," ${n.first} says with a smile.`]}]]}},
{id:'h_parkid',w:5,ages:[7,17],era:SBERAS,ok:()=>{const h=hn();return !!(h&&h.id==null&&!h.kidId&&!st.gc&&/teacher|neighbor|doctor|vicar|priest|healer|coach|merchant|advisor|foreman|salesman|coworker/i.test(h.role||''))},h:'A new friend',
 t:()=>{const h=hn(),n=makeNPC('school');n.age=st.age+ri(-1,1);n.hunterKid=1;n.hf=1;n.hpar=1;meetNPC(n,22,true);h.kidId=n.id;if(pr(.4)&&st.age>=11&&n.age>=11)n.hcrush=1;
  return[`${n.first}, the kid of the ${h.role}, picks you out right away. ${cap(P(n).s)} is ${PERS[n.pers]}, and always wants to come over to your house.`]},
 c:()=>{const n=npc(hn().kidId);return[['Become friends','Sure',()=>{fbump(n,8);return[`${n.first} becomes a regular at your house.`]}],['Not too close','Just a feeling',()=>{fbump(n,-3);return['You keep things friendly but careful.']}]]}},
{id:'h_hang',get w(){const k=hkFr();return k?18:0},ages:[7,25],era:SBERAS,ok:()=>!!hkFr()&&!st.gc&&!st.done['hh'+st.year+'_'+st.season],h:()=>`${hkFr().first} wants to hang out`,
 t:()=>{st.done['hh'+st.year+'_'+st.season]=1;const n=hkFr();return[R([`${n.first} asks you to hang out again. ${cap(P(n).s)} asks a lot.`,`${n.first} shows up at your door with snacks. "Want to do something?"`,`${n.first} saves you a seat and asks if you want to come over after school.`])]},
 c:()=>{const n=hkFr();return[['Hang out','Have fun',()=>{fbump(n,6);bump('happy',3);if(hn()&&!hn().train&&!n.hally&&hTarget())hHeat(2);const t=[R([`You have a great time with ${n.first}.`,`You and ${n.first} talk for hours.`])];if(pr(.3))t.push(`${cap(P(n).s)} asks a few curious questions about your family, and about ${R(['what you do at night','why you never get sick','where you were last week'])}.`);return t}],
  ['Not today','Make an excuse',()=>{fbump(n,-2);return[`${n.first} looks disappointed. "Okay. Maybe next time?"`]}]]}}];
EV.push(...HKEV);for(const e of HKEV)EVM[e.id]=e;
function hkFr(){const h=hn();let n=h&&h.id!=null?npc(h.id):null;if(!n&&h&&h.kidId)n=npc(h.kidId);return n&&!n.dead&&!n.far&&n.meter>=5&&!n.hleft?n:null}
// training kids are not hunting you yet: they only start if they notice something
{const _bs=beginSeason;beginSeason=function(){const p=st.p,h=p&&p.hn;if(h&&h.train){p.hn=null;try{_bs()}finally{p.hn=h}
  if(!h.dorm&&hTarget()&&pr(.12)){h.train=0;const n=hKid();if(n&&st.sc&&st.sc.t)st.sc.t.push(`Lately ${n.first} has been looking at you differently. Closer. Like ${P(n).s} has noticed something.`)}return}
 _bs();
 // a hunter parent's kid reports to them
 const k=h&&h.kidId?npc(h.kidId):null;if(k&&!k.dead&&!k.hally&&k.meter>=40&&hTarget()&&pr(.4))hHeat(1)}}
// young hunters never turn into rivals
{const nr=()=>{for(const n of (st.npcs||[]))if(n.hunterKid&&n.riv){n.riv=0;n.enemy=0}};const _ny=newYear;newYear=function(){_ny.apply(this,arguments);nr()};const _b2=beginSeason;beginSeason=function(){_b2();nr()}}
{const _rvH=rvbump;rvbump=function(n,v){if(n&&n.hunterKid&&v>0)return;return _rvH.apply(this,arguments)}}
// ===== young hunter crushes play out quietly (Petra 2026-12-13): only ~15% confess openly (always if you already spotted them)
const hkAny=()=>{const h=hn();if(!h)return null;return h.id!=null?npc(h.id):h.kidId?npc(h.kidId):null};
const hAware=()=>spKnown()||hasGift();
const hkConf=k=>{if(!hAware())return 0;if(k.hconf==null)k.hconf=(hn()&&hn().spot)||pr(.15)?1:0;return k.hconf};
if(EVM.h_torn){const e=EVM.h_torn,_ok=e.ok;e.ok=()=>{const k=hkAny();return _ok()&&hkConf(k)===1}}
// hidden crush (Petra 2026-12-13): they hide it; only small signs show. Their quiet choice shows through what they do.
const hkDecide=k=>{if(k.torn)return;k.torn=1;const r=Math.random()+(k.hlean||0)+k.meter/300;const o=r>=.9?'quit':r>=.45?'ally':'turn';st.p.hkLater={id:k.id,o,y:st.year+1}};
const hkSign=k=>{const o=P(k).o,s=P(k).s,pp=P(k).p,fr=known().filter(n=>n.id!==k.id&&!n.hunterKid&&n.meter>=30)[0],gone=k.hally||(st.p.hkLater&&st.p.hkLater.id===k.id&&st.p.hkLater.o!=='turn');
 const L=[`You catch ${k.first} looking at you. ${s[0].toUpperCase()+s.slice(1)} goes pink and suddenly finds the floor very interesting.`,
  `Whenever you sit down near ${k.first}, ${s} goes quiet and fiddles with ${pp} sleeve. With everyone else ${s} talks just fine.`,
  `${k.first} laughs way too hard at one of your jokes. It was not that funny. ${s[0].toUpperCase()+s.slice(1)} seems embarrassed afterward.`,
  `${k.first} saved you a seat again. ${s[0].toUpperCase()+s.slice(1)} acts like it was an accident. It was not an accident.`,
  `${k.first} remembers a little thing you said weeks ago, the kind of thing nobody remembers.`,
  `${k.first} slides half of ${pp} ${st.adult?'lunch':'snack'} over to you without a word, then pretends ${s} was full anyway.`,
  `You had a really nice afternoon with ${k.first}. The next day ${s} is cold and distant, like it never happened. A week later ${s} is back to normal.`];
 if(gone)L.push(`Someone started asking nosy questions about you. ${k.first} quietly changed the subject and sent them the wrong way. ${s[0].toUpperCase()+s.slice(1)} never mentions it.`,`${k.first} steers you away from a street you were about to walk down. "Not that way. Trust me." ${s[0].toUpperCase()+s.slice(1)} will not say why.`);
 if(fr&&pr(.35))L.push(`${fr.first} leans over and whispers, "You know ${k.first} likes you, right? It is SO obvious."`);
 return R(L)};
{const e={id:'h_hcq',w:16,ages:[11,40],era:SBERAS,ok:()=>{const k=hkAny();return !!(k&&k.hcrush&&!k.dead&&!k.far&&k.meter>=20&&st.year-hn().y>=1&&hkConf(k)===0&&!(k.hsY===st.year&&(k.hsC||0)>=2)&&(k.hsN||0)<10&&!(st.p.date===k.id||st.p.partner===k.id))},h:'Little things',
 t:()=>{const k=hkAny();if(k.hsY!==st.year)k.hsC=0;k.hsC=(k.hsC||0)+1;k.hsY=st.year;k.hsN=(k.hsN||0)+1;if(k.hsN>=3)hkDecide(k);return[hkSign(k)]},
 c:()=>{const k=hkAny(),p=st.p,o=[
  ['Pretend you did not notice','Let it be',()=>[`You let it go. ${k.first} seems relieved.`]],
  ['Be extra kind back','Smile at them',()=>{fbump(k,4);k.hlean=(k.hlean||0)+.08;return[`You smile and say something nice. ${k.first} goes even redder and mumbles thanks.`]}],
  ['Ask if they like you','Just ask',()=>{fbump(k,1);if(pr(.12)){k.hadmit=1;k.hlean=(k.hlean||0)+.05;return[`${k.first} is quiet for a long moment. "Maybe. It is... complicated. My family is really strict." ${P(k).s[0].toUpperCase()+P(k).s.slice(1)} changes the subject fast.`]}return[R([`"What? No! Why would you think that?" ${k.first} says, way too fast.`,`${k.first} laughs and says you are imagining things. ${P(k).s[0].toUpperCase()+P(k).s.slice(1)} does not look at you for the rest of the day.`])]}]];
  if((k.hsN||0)>=2||k.hadmit)o.push(['Ask them out','Take the first step',()=>{if(pr(k.hadmit?.6:.4)){k.rom=Math.max(k.rom||0,55);fbump(k,8);bump('happy',5);k.hlean=(k.hlean||0)+.15;if(!st.adult&&!p.date)p.date=k.id;else if(st.adult&&!p.partner){p.partner=k.id;p.rs='dating'}log(`Started dating ${k.n}.`);hkDecide(k);return[`${k.first} stares at you, then nods, almost scared. "Okay. Yes. But... can we keep it quiet for now?"`]}fbump(k,-1);return[`${k.first} looks like ${P(k).s} wants to say yes. "I can't. I'm sorry. It's not you, it's... my family." ${P(k).s[0].toUpperCase()+P(k).s.slice(1)} still saves you a seat the next day.`]}]);
  return o}};EV.push(e);EVM[e.id]=e}
// if the signs stop before 3, they still decide after 2 years
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);const k=typeof hKid==='function'&&st.p&&hkAny();if(k&&k.hcrush&&!k.torn&&hkConf(k)===0&&(k.hsN||0)>=1&&k.hsY&&st.year-k.hsY>=2)hkDecide(k)}}
// the quiet choice shows through what happens next
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);const p=st.p,q=p&&p.hkLater;if(!q||st.dead||st.year<q.y)return;p.hkLater=null;const k=npc(q.id);if(!k||k.dead)return;const m=mg();st.msg=st.msg||[];
 if(q.o==='ally'){k.hally=1;if(m)m.heat=Math.max(0,(m.heat||0)-20);if(hn())hEnd(`${k.n} secretly protected you from their own family.`);st.msg.push(`Strangely, ${k.first}'s family seems to have lost all interest in you. When you mention it, ${k.first} just smiles and changes the subject.`)}
 else if(q.o==='quit'){k.hally=1;k.hleft=1;if(m)m.heat=Math.max(0,(m.heat||0)-25);p.hEnemy=typeof surnameOf==='function'?surnameOf(k):'';if(hn())hEnd(`${k.n} chose you over their family.`);st.msg.push(`${k.first} had a huge fight with ${P(k).p} family, and nobody will say what about. Now ${k.first}'s parents glare at you in the street. ${k.first} never stops being on your side.`)}
 else{k.rom=0;k.hcrush=0;fbump(k,-15);if(p.date===k.id)p.date=null;if(p.partner===k.id){p.partner=null;p.rs=null}if(hn())hHeat(30);st.msg.push(`Something is wrong. Strangers seem to know things about you that only ${k.first} knew. And ${k.first} will not look you in the eye anymore.`)}}}
// ===== rare dance invite from a young hunter with a lasting hidden crush (Petra 2026-12-13): ~1 in 5 dances
{const _d=A.dance;A.dance=function(i){const p=st.p,k=typeof hkAny==='function'&&hkAny();
 if(!k||k.dead||!k.hcrush||(k.hsN||0)<2&&!hn().spot||p.date||p.partner||(k.hcold&&st.year<k.hcold)||k.meter<35||(p.hkLater&&p.hkLater.o==='turn')||!pr(.2))return _d.apply(this,arguments);
 st.hkDz={i,id:k.id};const s=P(k).s,S=cap(s),fr=known().filter(n=>n.id!==k.id&&!n.hunterKid&&n.meter>=30)[0];const t=[];
 if(fr&&pr(.4))t.push(`${fr.first} corners you by the lockers. "Okay, I am not supposed to tell you this. But ${k.first} wants to ask you to the dance and is way too scared. So. Now you know."`,`Later ${k.first} walks up, red to the ears. "So... did somebody say something to you? Because, um. Do you want to go? With me? You can say no."`);
 else t.push(`${k.first} falls into step beside you after class. "So... are you going to the dance? Not with me, I mean. Unless... I mean, if you wanted to. With me. Forget it, that was weird."`,`${S} stares hard at the ground and waits.`);
 const c=[{t:'Say yes',s:'You would like that',a:'hkDz',d:'yes'}];
 if(hn().spot&&hAware())c.push({t:'Say yes, and ask about their family',s:'You know what they are',a:'hkDz',d:'fam'},{t:'Say yes, and try to win them over',s:'Maybe they could be on your side',a:'hkDz',d:'win'});
 c.push({t:'Say no, kindly',s:'Not like that',a:'hkDz',d:'no'});scene('Someone wants to ask you',t,c)};
A.hkDz=function(d){const p=st.p,q=st.hkDz,k=q&&npc(q.id);st.hkDz=null;if(!k)return A.dance(0);const s=P(k).s,S=cap(s),i=q.i;
 if(d==='no'){fbump(k,-3);k.hcold=st.year+1;k.hlean=(k.hlean||0)-.05;_d.call(A,i);st.sc.t.unshift(`${k.first} shrugs like it was nothing. "Yeah, no, totally. I was just asking." For a while after that, ${s} is quiet and a little cold around you.`);return}
 p.date=k.id;k.rom=Math.max(k.rom||0,45);fbump(k,10);k.hlean=(k.hlean||0)+.15;k.hdz=1;const pre=[`${k.first} lets out a breath. "Okay. Good. Cool. Yes." ${S} almost smiles.`];
 if(d==='fam'){k.hlean+=.05;pre.push(`You ask, carefully, about ${P(k).p} family. ${k.first} goes still. "They are... strict. They want me to be a certain kind of person." ${S} looks at you. "I am still figuring out if I am."`)}
 if(d==='win'){const ch=.35+TL('charm')/150+k.meter/300;if(pr(ch)){k.hlean+=.25;pre.push(`You talk for a long time. Somewhere in it, ${k.first} decides something. You can see it in ${P(k).p} face.`)}else{k.hlean+=.05;pre.push(`${k.first} listens, but ${s} keeps glancing over ${P(k).p} shoulder like someone might be watching.`)}}
 st.hkSlow=k.id;if(pr(.3)){k.hnoticed=1;if(typeof hkDecide==='function')hkDecide(k)}
 _d.call(A,i);const sc=st.sc;if(sc&&sc.c){const g=sc.c.find(x=>x.d==='date');sc.t=pre.concat([`${{mod:'The gym is full of twinkly lights.',c50:'Streamers hang everywhere.',c19:'The fiddlers are tuning up.',med:'Garlands are up across the green.',anc:'Torches are being lit.'}[p.era]} You are going with ${k.first}.`]);if(g)sc.c=[g]}}
const _z3=A.dz3;A.dz3=function(kk){const id=st.hkSlow;st.hkSlow=null;_z3.apply(this,arguments);const k=id&&npc(id);if(!k||!st.sc)return;const s=P(k).s;
 st.sc.t.splice(1,0,R([`${k.first} is nervous all night. Twice ${s} starts to say something important, then laughs and says "never mind."`,`At the end of the night ${k.first} looks at you like ${s} wants to tell you a secret. "I had a really good time," is all ${s} says.`]));
 if(k.hnoticed)st.sc.t.push(`Across the room, an adult from ${k.first}'s family is watching the two of you. ${k.first} sees it too, and goes pale.`)}}
{const e=EVM.h_hcq,_ok=e.ok;e.ok=()=>{const k=hkAny();return _ok()&&!(k.hcold&&st.year<k.hcold)}}
if(EVM.h_hang){const e=EVM.h_hang,_ok=e.ok;e.ok=()=>{const k=hkAny();return _ok()&&!(k&&k.hcold&&st.year<k.hcold)}}
// ===== secret notes from a young hunter with a hidden crush (Petra 2026-12-13): at most one a year, uses the secret note mystery
{const e={id:'h_note',w:8,ages:[11,40],era:SBERAS,ok:()=>{const p=st.p,k=hkAny();return !!(k&&npcAge(k)>=11&&!k.dead&&k.hcrush&&hkConf(k)===0&&!p.noteM&&!p.jailT&&k.meter>=30&&k.hnY!==st.year&&!(k.hcold&&st.year<k.hcold)&&p.date!==k.id&&p.partner!==k.id&&known().length>=3)},h:'A note with no name',
 t:()=>{const p=st.p,k=hkAny(),m=mg(),warn=hTarget()&&m&&(m.heat||0)>=25&&!(p.hkLater&&p.hkLater.o==='turn');k.hnY=st.year;
  p.noteM={s:k.id,k:'crush',sus:ntSuspects(k),cl:['hw'],tries:0,y:st.year};const t=[`A note, ${R(NTWHERE())}. There is no name on it.`];
  if(warn){k.hwarnN=(k.hwarnN||0)+1;st.hkWarn=1;t.push(R([`"Do not go to ${{anc:'the old well',med:'the old mill',c19:'the rail yard',c50:'the old drive-in',mod:'the empty lot behind the mall'}[p.era]||'the old mill'} on Friday. Please."`,`"Someone has been asking questions about you. Be careful who you talk to."`,`"Take a different way home this week. Do not ask why."`]))}
  else t.push(R([`"You looked happy today. That's all. That's the whole note."`,`"Be careful walking home. It gets dark early now."`,`"I liked what you said in class today. You were right."`,`"I hope your week gets better. Someone noticed."`]));
  if(pr(.4))t.push(R(['A whole line at the bottom is scratched out so hard the paper tore.','At the very end, in smaller writing: "Forget I wrote this."','Someone started to sign it, then scribbled the letter out.']));
  t.push(ntClue('hw',k));if(typeof TL==='function'&&TL('perc')>=25){if(!p.noteM.sus.includes(k.id))p.noteM.sus.unshift(k.id);t.push(`You have seen that handwriting before. You are almost sure it is ${k.first}'s.`)}
  if(pr(.15)){k.hnoticed=1;if(typeof hkDecide==='function')hkDecide(k);st.msg=st.msg||[];st.msg.push(`${k.first} shows up to school looking like ${P(k).s} got in big trouble at home. ${cap(P(k).s)} will not say what about.`)}
  return t},
 c:()=>{const o=[];if(st.hkWarn)o.push(['Do what the note says','Better safe',()=>{st.hkWarn=0;const m=mg();if(m)m.heat=Math.max(0,(m.heat||0)-8);return['You stay away, just in case. Later you hear some strangers were waiting around there, asking about you. Someone was looking out for you. (Look for "The secret note" in your activities.)']}],['Ignore it','Probably nothing',()=>{st.hkWarn=0;if(hn())hHeat(3);return['You go anyway. Nothing happens, but you get the strangest feeling you were being watched.']}]);
  else o.push(['Find out who sent it','Play detective',()=>['You fold the note carefully and keep it. You WILL figure this out. (Look for "The secret note" in your activities.)']],['Throw it away','Not interested',()=>{st.p.noteM=null;return['You toss it. If it was important, they will try again.']}]);return o}};EV.push(e);EVM[e.id]=e}
// ===== keeping a crush on you alive (Petra 2026-12-13): nice moments reset the fade; Charm makes each count more
{const _fb=fbump;fbump=function(n,v,q){const r=_fb.apply(this,arguments);const p=st.p;if(n&&p&&v>=3){const w=1+(typeof TL==='function'?TL('charm'):0)/50;if(p.adm&&p.adm.id===n.id)p.adm.nice=(p.adm.nice||0)+w;if(n.hunterKid&&n.hcrush)n.hnice=(n.hnice||0)+w}return r}}
{const _ny=newYear;newYear=function(){const p=st.p;if(p&&!st.dead){
  if(p.adm){const a=p.adm;if((a.nice||0)>=1.5)a.yrs=-1;else if(p.crush&&p.crush!==a.id)a.yrs=(a.yrs||0)+1;a.nice=0}
  const k=typeof hKid==='function'&&hn()&&hkAny();if(k&&k.hcrush&&!k.dead&&p.date!==k.id&&p.partner!==k.id){if((k.hnice||0)>=1.5)k.hcNo=0;else k.hcNo=(k.hcNo||0)+1+(p.crush&&p.crush!==k.id?1:0);k.hnice=0;
   if(k.hcNo>=3){k.hcrush=0;st.msg=st.msg||[];st.msg.push(`${k.first} does not go red around you anymore. Whatever ${P(k).s} felt seems to have faded.`)}}}
 _ny.apply(this,arguments)}}
// a crush that lasted through school: graduation is the moment
{const e={id:'ad_grad',w:40,once:1,ages:[18,19],ok:()=>{const p=st.p,a=p.adm,n=a&&npc(a.id);return !!(n&&!n.dead&&!n.far&&(a.yrs||0)<=1&&!taken()&&!p.partner)},h:'After graduation',
 t:()=>{const n=npc(st.p.adm.id);st.adGr=pr(.5);return st.adGr?[`After graduation, ${n.first} finds you, still holding ${P(n).p} cap. "I have wanted to say this for years. I like you. A lot. Would you go out with me?"`]:[`Graduation is over. ${n.first} hugs you goodbye and holds on a second too long. You have known for ages that ${P(n).s} likes you. If you are ever going to say something, it is now.`]},
 c:()=>{const p=st.p,n=npc(p.adm.id);const yes=()=>{p.partner=n.id;p.rs='dating';p.adm=null;n.rom=60;fbump(n,8);bump('happy',8);log(`Started dating ${n.n} after graduation.`)};
  return st.adGr?[['Say yes','Finally',()=>{yes();return[`${n.first} laughs, a little teary. "Took me long enough, huh?"`]}],['Just friends','Gently',()=>{p.adm=null;n.rom=0;fbump(n,-2);return[`${n.first} nods. "I had to ask. No regrets."`]}]]
  :[['Ask them out','Now or never',()=>{yes();return[`${n.first}'s eyes go wide. "Yes! Wow. Yes. I thought you would never ask."`]}],['Let it go','Some things stay maybe',()=>{p.adm=null;return[`You wave goodbye. Maybe someday.`]}]]}};EV.push(e);EVM[e.id]=e}
// ===== young hunters grow up (Petra 2026-12-13): at 18 they finish training and become full hunters; their choice shows
{const e={id:'h_grow',w:40,ages:[16,30],era:SBERAS,ok:()=>{const k=typeof hKid==='function'&&hn()&&hkAny();return !!(k&&k.hunterKid&&!k.dead&&!k.hgrown&&npcAge(k)>=18)},h:'Graduation',
 t:()=>{const p=st.p,h=hn(),k=hkAny();k.hgrown=1;h.train=0;const L=p.hkLater&&p.hkLater.id===k.id?p.hkLater.o:null;
  st.hgw=k.hally&&!k.hleft?'ally':(L==='turn'||k.hturn)?'turn':L||'none';
  const t=[`${k.first} is eighteen now. ${cap(P(k).p)} family throws a small, serious party. No balloons. Lots of quiet adults who all stand the same way.`];
  if(st.hgw==='turn')t.push(`${k.first} barely looks at you anymore. When ${P(k).s} does, it is like ${P(k).s} is measuring something.`);
  else if(st.hgw==='ally'||st.hgw==='quit')t.push(`Afterward, ${k.first} pulls you aside, away from everyone. "I need to tell you something, and you need to not freak out."`);
  else if(!h.spot)t.push(`At the party, ${k.first}'s uncle hands ${P(k).o} something heavy wrapped in cloth. Everyone goes quiet. ${k.first} glances at you, just for a second. Something about this feels important.`);
  else t.push(`You know what this party really means. ${k.first} has joined the family business now.`);return t},
 c:()=>{const p=st.p,h=hn(),k=hkAny(),w=st.hgw,m=mg();const end=(why,t)=>{p.hkLater=null;if(hn())hEnd(why);return t};
  if(w==='turn')return[['Get ready','Trouble is coming',()=>{p.hkLater=null;k.hturn=1;k.rom=0;k.hcrush=0;if(p.date===k.id)p.date=null;if(p.partner===k.id){p.partner=null;p.rs=null}h.t='vet';hHeat(25);return[`${k.first} is not a kid in training anymore. ${cap(P(k).s)} is doing the family's work for real now, and ${P(k).s} knows you better than anyone.`]}]];
  if(w==='ally'||w==='quit'){const o=[['Hear them out','Listen',()=>{const r=Math.random();if(w==='quit'||r<.35){k.hleft=1;k.hally=1;if(m)m.heat=Math.max(0,(m.heat||0)-25);p.hEnemy=typeof surnameOf==='function'?surnameOf(k):'';return end(`${k.n} walked away from their family's work for you.`,[`"I told them no. I am not doing it. Not to anyone, and especially not to you." ${k.first}'s family will never forgive ${P(k).o}. ${cap(P(k).s)} does not seem to care.`])}
    p.hkLater=null;k.hally=1;k.hdbl=1;if(m)m.heat=Math.max(0,(m.heat||0)-15);return[`"They think I am one of them now. Fine. Let them. I will hear everything they plan, and I will tell you first." ${k.first} is a double agent now, on your side.`]}]];
   if(k.hcrush||p.date===k.id||p.partner===k.id)o.push(['"Run away with me"',`${k.first} asks you to leave together`,()=>{k.hally=1;k.hleft=1;p.partner=k.id;p.rs='dating';if(p.date===k.id)p.date=null;k.rom=Math.max(k.rom||0,65);if(m)m.heat=0;bump('happy',6);log(`Ran away with ${k.n} to escape their family.`);return end(`${k.n} ran away with you, leaving their family behind.`,[`${k.first} grabs your hands. "Come with me. Tonight. Somewhere they will never look." You go. A new town, a tiny apartment, and ${k.first} laughing for real for the first time since you met.`])}]);
   return o}
  if(w==='none'&&!h.spot)return[['Watch them closely','Something is off',()=>{if(pr(.35+(typeof TL==='function'?TL('perc'):0)/120)){h.spot=1;if(typeof tlUp==='function')tlUp('perc',2);if(typeof hkDecide==='function')hkDecide(k);return[`You see it: the way ${k.first} checks the exits, the thing under the cloth, the way the adults watch YOU. ${hAware()?`${k.first}'s family has a job for ${k.first} now, and ${k.first} has said yes.`:`Whatever ${k.first}'s family is part of, it is not normal. And now ${k.first} is part of it too.`}`]}if(typeof hkDecide==='function')hkDecide(k);return['You watch all night, but nothing makes sense. It was probably just a weird family party.']}],
   ['Enjoy the party','It is a celebration',()=>{if(typeof hkDecide==='function')hkDecide(k);bump('happy',2);return['You eat too much cake and dance badly with the one cousin who is willing. It is a nice night.']}]];
  return[['Wish them well','Carefully',()=>{if(typeof hkDecide==='function')hkDecide(k);return[`${k.first} hugs you. "Whatever happens next... I am sorry." ${cap(P(k).s)} does not explain.`]}]]}};EV.push(e);EVM[e.id]=e}
// a double agent warns you each year
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);const k=typeof hKid==='function'&&st.p&&hn()&&hkAny(),m=mg();if(k&&k.hdbl&&!k.dead&&m&&(m.heat||0)>15){m.heat=Math.max(0,m.heat-8);if(pr(.5)){st.msg=st.msg||[];st.msg.push(R([`${k.first} slips you a warning: stay away from the ${R(['north road','old church','market','park'])} this month. You stay away.`,`${k.first} sends a two-word message: "Not tonight." You stay home. Later you hear why.`]))}}}}
// ===== young hunters ask cleverly hidden questions (Petra 2026-12-13): casual, usually turned into a compliment, in their own personality
const HKQ={gen:[['You never get sick, huh? Like, ever?','Lucky. I am honestly jealous.'],['Where were you last night? I walked past your house and the lights were off.','I just wanted to show you something funny, that is all.'],['Your eyes look kind of different in this light.','They are really pretty, actually.'],['Do your grandparents look like you? I bet your whole family is like this.','Good-looking, I mean. Obviously.'],['How did you get over that fence so fast yesterday? I did not even hear you.','Teach me sometime?']],
 elf:[['Do you ever get tired? You never look tired.','I wish I had your skin, seriously.'],['Your ears are kind of... neat. Did anyone ever say that?','In a good way!']],
 fae:[['You always flinch near the iron gate. Why is that?','Me too, it is so ugly.'],['Why do you never just say "thank you"? You always say it some other way.','It is kind of charming.']],
 vampire:[['You really do not like the sun, huh? You burn so fast.','At least you will never get wrinkles.'],['You never eat the garlic bread. Not even a bite?','More for me, I guess.']],
 merfolk:[['You are SO fast in the water. Where did you learn that?','It is honestly amazing to watch.'],['Your hands are always a little cold and damp. Is that weird to say?','It is nice in summer, actually.']],
 dwarf:[['How are you so strong? You lifted that like it was nothing.','I am impressed, okay?'],['You always know which way is north, even underground.','Handy. You would be great on a camping trip.']],
 giant:[['Have you always been this tall? Like, how tall are your parents?','It suits you.']],
 dryad:[['Plants grow really well around you. Have you noticed?','Maybe they just like you. I get it.']],
 demon:[['Your hands are always so warm. Like, really warm.','Perfect for winter.'],['You never come to the church thing. Not even once?','Honestly, smart. It is so boring.']],
 angel:[['Have you ever told a lie? Like ever? I do not think I have ever heard you lie.','That is kind of amazing.']],
 wechuge:[['You love the cold, huh? Everybody else is freezing.','I wish I could be like that.'],['You eat SO much in winter. Where does it go?','Not fair, honestly.']],
 aracinia:[['Your eyes kind of catch the light in the dark. Did you know that?','It is really pretty.'],['Spiders never seem to bother you. They kind of... like you?','Brave. I would scream.']],
 felisari:[['You always land on your feet. Every single time.','So graceful. Teach me.'],['You really hate getting wet, huh?','Same, honestly.']],
 starborn:[['You get so quiet on cloudy nights. Why is that?','I like you when you talk about the stars, though.'],['Do your eyes always look this blue?','Like, they are kind of unreal.']],
 storm:[['Every time you get mad, the weather gets weird. Have you noticed that?','You must have a lot of feelings. I like that.'],['You always shock me when we high-five.','You are just electric, I guess.']],
 blank:[['It is weird, I can never remember your face when I try to picture it.','Maybe that means I need to see it more.'],['You never show up right in photos.','The camera must not deserve you.']],
 umbral:[['Your shadow looks kind of... off sometimes. Or is that just me?','Mysterious. It suits you.'],['You go so quiet near the church. Is everything okay?','You can tell me, you know.']],
 veirora:[['Your eyes are almost hazel. But not quite. What color are they even?','Whatever they are, they are really nice.'],['You always know which way is north. How?','Weirdly cool.']]};
const hkVoice=(k,q,c)=>{const n=k.first,s=P(k).s,S=cap(s),pp=k.pers,full=c?`"${q} ...${c}"`:`"${q}"`;
 const V={shy:`${n} mumbles, not looking at you: ${full} ${S} goes pink.`,kind:`${n} smiles warmly. ${full}`,cheerful:`${n} gushes: ${full} ${S} bounces a little.`,
  moody:`${n} scowls at the ground. ${c?`"${q} ...Whatever. ${c} Not that I care."`:full}`,stubborn:`${n} folds ${P(k).p} arms. ${c?`"${q} ...Fine. ${c} Do not make it a thing."`:full}`,rebellious:`${n} kicks a rock. ${c?`"${q} ...Ugh. ${c} Forget I said anything."`:full}`,
  funny:`${n} grins. ${full} Then ${s} does a terrible impression of you, and you both laugh.`,bookish:`${n} pushes up ${P(k).p} sleeves. "I read something once... anyway. ${q}"${c?` A pause. "${c}"`:''}`,curious:`${n} tilts ${P(k).p} head. ${full}`,
  nosy:`${n} leans in way too close. ${full}`,calm:`${n} says it softly, like it is nothing. ${full}`,dreamy:`${n} is staring at the sky. ${full}`,showoff:`${n} flips ${P(k).p} hair. ${full}`,brave:`${n} just asks, straight out. ${full}`,honest:`${n} looks right at you. ${full}`};
 return V[pp]||`${n} says, out of nowhere: ${full}`};
{const e={id:'h_probe',w:12,ages:[8,40],era:SBERAS,ok:()=>{const p=st.p,k=typeof hKid==='function'&&hn()&&hkAny();return !!(k&&!k.dead&&!k.far&&!k.hally&&!k.hleft&&k.meter>=25&&p.mg&&p.mg.sp&&!(k.hpY===st.year&&(k.hpC||0)>=4))},h:'Just talking',
 t:()=>{const p=st.p,k=hkAny(),sp=p.mg.sp;if(k.hpY!==st.year){k.hpY=st.year;k.hpC=0}k.hpC++;const L=(HKQ[sp]||[]).concat(HKQ.gen),pick=R(HKQ[sp]&&pr(.6)?HKQ[sp]:HKQ.gen);
  return[R([`You and ${k.first} are hanging out, just talking about nothing.`,`${k.first} walks home with you.`,`You are sitting with ${k.first} at lunch.`]),hkVoice(k,pick[0],pr(.75)?pick[1]:null)]},
 c:()=>{const k=hkAny(),h=hn(),bad=v=>{if(!h.train&&hTarget())hHeat(v)},good=v=>{const m=mg();if(m&&!h.train)m.heat=Math.max(0,(m.heat||0)-v)};
  return[['Laugh it off','Keep it light',()=>{if(pr(.45+TL('charm')/120)){good(2);if(typeof tlUp==='function')tlUp('charm',1);return[`You laugh and say something silly. ${k.first} laughs too and lets it go.`]}bad(3);return[`Your laugh comes out a little too loud. ${k.first} smiles, but you see ${P(k).o} file it away.`]}],
   ['Give a normal answer','Make something up',()=>{if(pr(.4+TL('lie')/100)){good(3);if(typeof tlUp==='function')tlUp('lie',1);return[`You give a boring, normal answer. ${k.first} nods. "Huh. Makes sense."`]}bad(5);return[`Your answer comes out a little wrong. ${k.first} says "oh, cool," but ${P(k).s} goes quiet for a second.`]}],
   ['Ask why they want to know','Turn it around',()=>{if(pr(.12+TL('perc')/150)&&!h.spot){h.spot=1;if(typeof tlUp==='function')tlUp('perc',2);return[`${k.first} laughs, but ${P(k).p} eyes flick away too fast. That was not a random question. Something about ${k.first} is not right.`]}bad(1);return[`"No reason! Just curious." ${k.first} changes the subject.`]}]]}};EV.push(e);EVM[e.id]=e}
// ===== the teacher is the hunter's parent (Petra 2026-12-13): kind on the surface, quietly testing you in class. Nobody warns you.
const hkTeach=()=>{const h=hn();return !!(h&&h.id==null&&h.kidId&&/teacher|schoolmaster|governess|teaches the children|abbey school/i.test(h.role||''))};
{const e={id:'h_tclass',w:6,ages:[6,17],era:SBERAS,ok:()=>{const p=st.p,h=hn();return !!(hkTeach()&&!st.gc&&!p.jailT&&p.mg&&p.mg.sp&&h.tcY!==st.year)},h:'In class',
 t:()=>{const p=st.p,h=hn(),sp=p.mg.sp,nm=h.n||'',ln=nm.split(' ').slice(-1)[0],tn=['anc','med'].includes(p.era)||!ln?`the ${h.role.replace(/^new /,'')}`:`${h.g==='girl'?'Mrs.':'Mr.'} ${ln}`;h.tcY=st.year;
  const water=['merfolk','felisari','fae'].includes(sp),holy=['demon','umbral','vampire'].includes(sp),sun=['vampire','wechuge','umbral','aracinia'].includes(sp);
  const L=[[`legend`,`Today the ${h.role} teaches a lesson about an old local legend: people who looked human but were not. Somehow the story sounds a lot like you. While everyone else takes notes, ${tn} is watching your face.`],
   [`after`,`The ${h.role} keeps you after class. "I just wanted to talk about your future. You are a very... unusual student." ${cap(tn)} smiles kindly and asks a lot of questions about your family.`],
   [`conf`,`At the parent meeting, the ${h.role} asks your parents odd things. Where your grandparents were born. Whether you were ever sick as a baby. Your parents think it is sweet that ${tn} cares so much.`],
   [`work`,`Your homework comes back covered in notes, way more than anyone else's. Little questions in the margins. "Interesting! How did you know this?"`]];
  if(water)L.push([`trip`,`The class goes on a field trip to the lake. The ${h.role} suggests everyone dip their hands in the water. ${cap(tn)} is standing right next to you.`]);
  if(holy)L.push([`trip`,`The class takes a field trip to the old church. The ${h.role} makes sure you are first through the door.`]);
  if(sun)L.push([`sun`,`The ${h.role} moves you to a new seat, right by the big sunny window. "You looked cold over there," ${tn} says. ${cap(tn)} watches you all lesson.`]);
  const x=R(L);st.htc=x[0];const t=[x[1]];const k=npc(h.kidId);
  if(k&&!k.dead&&(k.hcrush||k.hally)&&((k.hlean||0)>0||k.hally)&&pr(.35)){k.hcov=1;t.push(`${k.first} suddenly knocks a whole stack of books off a desk. Everyone turns to look. By the time it is cleaned up, the moment is over. ${k.first} does not look at you.`)}
  return t},
 c:()=>{const h=hn(),k=npc(h.kidId),cov=k&&k.hcov;if(k)k.hcov=0;const ok=v=>{const m=mg();if(m)m.heat=Math.max(0,(m.heat||0)-v)};
  return[['Stay calm and act normal','Just another day',()=>{if(cov||pr(.4+TL('lie')/120+TL('charm')/200)){ok(2);if(typeof tlUp==='function')tlUp('lie',1);return['You act completely normal. The teacher writes something down, but you do not think it was anything important.']}hHeat(4);if(typeof gbump==='function')gbump(-1);return[`You try to stay calm, but your hands shake. You are so nervous in this class that your grades start slipping.`]}],
   ['Make an excuse to leave','Bathroom! Headache!',()=>{hHeat(2);bump('happy',-1);return['You get out of there fast. It works today. But the teacher watches you go.']}],
   ['Watch the teacher back','Something is off',()=>{if(!h.spot&&pr(.15+TL('perc')/120)){h.spot=1;if(typeof tlUp==='function')tlUp('perc',2);return[`You watch the teacher as closely as the teacher watches you. The notebook. The questions. The way ${k?`${k.first} goes quiet whenever you come up`:'other adults nod at them'}. ${hAware()?`This is not a normal teacher. Something about the way they study you... And ${k?k.first:'their kid'} is their kid.`:'This is not a normal teacher. You do not know what they want from you, but you are going to find out.'}`]}hHeat(1);return['You stare back. The teacher just smiles and goes on with the lesson.']}]]}};EV.push(e);EVM[e.id]=e}
// the torn kid may steer their parent wrong at home
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);if(!st.p||st.dead||!hkTeach())return;const h=hn(),k=npc(h.kidId),m=mg();if(k&&!k.dead&&k.hcrush&&((k.hlean||0)>.1||k.hally)&&m&&(m.heat||0)>10&&pr(.4)){m.heat=Math.max(0,m.heat-5);if(pr(.4)){st.msg=st.msg||[];st.msg.push(`You overhear ${k.first} arguing with ${P(k).p} parent outside school. "You are wrong about them. Just leave it." It goes quiet when they see you.`)}}}}
// a hunter teacher's family turns up a bit more often (still rare)
if(EVM.h_parkid){const e=EVM.h_parkid,w0=e.w;Object.defineProperty(e,'w',{get:()=>hn()&&/teacher|schoolmaster|governess|teaches the children|abbey school/i.test(hn().role||'')?w0*2:w0,configurable:true})}
// ===== hidden hunters never show "Hunter danger +X" (Petra 2026-12-13): the danger still rises, quietly, while you have not spotted them
const hQ=f=>{const was=st.hQuiet;st.hQuiet=1;try{return f()}finally{st.hQuiet=was}};
{const _h=heat;heat=function(v){const n=D.length;const r=_h.apply(this,arguments);if(st.hQuiet)D.splice(n);return r}}
{const quiet=()=>{const h=hn();return !h||!h.spot};
 for(const id of ['h_young','h_famkid','h_practice','h_parkid','h_hang','h_hcq','h_note','h_probe','h_tclass','h_test','h_early','h_arrive']){const e=EVM[id];if(!e||!e.c)continue;const c0=e.c;
  const always=['h_hang','h_hcq','h_note','h_famkid','h_parkid','h_practice'].includes(id);
  e.c=function(){const L=c0.apply(this,arguments);return Array.isArray(L)?L.map(o=>Array.isArray(o)&&typeof o[2]==='function'?[o[0],o[1],(...a)=>(always||quiet())?hQ(()=>o[2](...a)):o[2](...a),...o.slice(3)]:o):L}}
 const _bs=beginSeason;beginSeason=function(){return hQ(()=>_bs.apply(this,arguments))};const _nyQ=newYear;newYear=function(){return hQ(()=>_nyQ.apply(this,arguments))}}
// passive danger (just having a hunter around, seasons passing) never shows numbers; only things you do yourself do (Petra 2026-12-13)

// ===== hunter crushes that actually show (Petra 2026-12-13)
// 1) a hunter kid with a crush stays in town after the family stops hunting you (the hunter goes quiet instead of leaving)
// 3) kids who arrived before you were 11 get their crush roll once you are both 11+
{const _bs=beginSeason;beginSeason=function(){const p=st.p,h=p&&p.hn,m=mg();if(p&&p.hkV!==1){p.hkV=1;for(const q of (st.npcs||[]))if(q.hunterKid){q.hseen=1;if(!q.hcrush)q.hcRoll=null}}const k=h&&typeof hkAny==='function'?hkAny():null;
 if(k&&!k.dead){if(k.hseen==null){k.hseen=1;k.hcRoll=st.age>=11?1:null}
  if(k.hcRoll==null&&st.age>=11&&npcAge(k)>=11){k.hcRoll=1;if(!k.hcrush&&pr(.4))k.hcrush=1}
  if(k.hcrush&&k.hcS==null)k.hcS=st.year;
  if(k.hcrush&&!h.dorm&&m&&(m.heat||0)<10&&(h.low||0)+1>=(st.yearly?2:6)){h.dorm=1;h.train=1;h.low=0;st.msg=st.msg||[];st.msg.push(`${k.first}'s family seems to have lost interest in whatever they were watching for. But ${k.first} is still around, and still saving you a seat.`)}}
 return _bs.apply(this,arguments)}}
// a quiet family whose kid got over the crush finally moves on
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);const h=st.p&&st.p.hn;if(!h||!h.dorm)return;const k=hkAny();if(!k||k.dead||!k.hcrush){st.msg=st.msg||[];if(k&&!k.dead)st.msg.push(`${k.first}'s family packs up and moves away. ${k.first} waves goodbye from the back of the ${st.p.era==='mod'||st.p.era==='c50'?'car':'cart'}.`);hEnd(`${h.n||'A curious family'} moved away.`)}}}
// 2) the first little sign is guaranteed within about a year of the crush starting, even as casual friends
{const _nx=A.next;A.next=function(){const p=st.p,k=p&&!st.dead&&!st.gc&&hn()?hkAny():null;
 if(k&&!k.dead&&!k.far&&k.hcrush&&!k.hsN&&k.hcS!=null&&st.year-k.hcS>=1&&hkConf(k)===0&&p.date!==k.id&&p.partner!==k.id&&k.meter>=5&&k.hsY!==st.year){evScene('h_hcq',{});return}_nx()}}
// young hunter kids a bit more common before 14 (Petra)
for(const id of ['h_young','h_famkid','h_practice']){const e=EVM[id];if(!e)continue;const d=Object.getOwnPropertyDescriptor(e,'w');const base=d&&d.get?d.get:(()=>{const v=e.w;return()=>v})();Object.defineProperty(e,'w',{get(){const w=base.call(e);return st.age<14?w*2:w},set(v){},configurable:true})}
