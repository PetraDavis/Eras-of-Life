// ===== SUSPICION FOLLOW-UPS + "USE YOUR POWERS TO PROTECT" RESCUES (Petra 2026-12-12). Loads after silk.js.
// n.dig = how deep someone is digging into what you are (1-4). A weak denial or a careless "go ahead" makes them dig more; a convincing denial (Lying helps) makes them drop it.
const digOk=n=>n&&n.met&&!n.dead&&!n.far&&!n.kn&&!n.sp&&!n.spOpen&&!n.hally&&!n.kin&&!n.thinkDead;
const tellTruth=n=>{n.kn=1;n.sus=0;n.dig=0;const ch=.45+(n.meter||0)/250+((n.open||50)-50)/250+(['nosy','showoff'].includes(n.pers)?-.1:0);
 if(pr(ch)){fbump(n,12);bump('happy',4);return[`You take a deep breath and tell ${n.first} everything. ${cap(P(n).s)} is quiet for a long moment. Then: "Thank you for trusting me. Your secret is safe with me." You feel closer than ever.`]}
 if(pr(.75)){fbump(n,-10);heat(8);gov(4);return[`You tell ${n.first} the truth. ${cap(P(n).s)} goes pale and backs away. "I... I need some time." A few days later, people are whispering about you.`]}
 n.spy=1;heat(14);return[`You tell ${n.first} the truth. ${cap(P(n).s)} smiles and promises to keep it. Weeks later, you find out ${P(n).s} has been passing everything to a hunter.`]};
const digSpread=(n,v)=>{if(pr(n.pers==='nosy'?.45:.25)){heat(v);if(pr(.4))gov(Math.ceil(v/2));return` ${n.first} has been talking about you to the wrong people.`}return''};
const digRec=()=>{const e=st.p.era,fut=typeof isFut==='function'&&isFut();return fut?'old data archives':e==='mod'?'old photos online':e==='c50'?'an old yearbook':e==='c19'?'old newspapers and town records':e==='med'?'the parish records':'the elders\' old stories'};
const DIGT=[
 n=>`${n.first} has been watching you. Every time you look up, ${P(n).s} is already looking at you.`,
 n=>`${n.first} has been asking around about you: your family, your neighbors, even your old teachers.`,
 n=>`${n.first} has been going through ${digRec()}, looking for anything about you or your family.`,
 n=>`${n.first} tries a little test on you. ${R([`${cap(P(n).s)} watches your ${spec()?spec().tshort:'face'} very closely in bright light.`,'A glass of water "accidentally" tips toward you.',`${cap(P(n).s)} asks you, out of nowhere, how old you really are.`])}`];
const denyOpts=(n,where)=>[
 ['Deny it, convincingly','Lying helps',()=>{if(pr(.3+TL('lie')/120+st.p.stats.smarts/400)){n.sus=0;n.dig=0;n.cleared=1;if(typeof tlUp==='function')tlUp('lie',2);return[`You laugh, roll your eyes, and give such a calm, boring answer that ${n.first} actually blushes. "Okay. Yeah. That was a dumb idea." ${cap(P(n).s)} drops it.`]}n.sus=1;n.dig=(n.dig||0)+1;return[`You try, but something in your voice wobbles. ${n.first} nods, but ${P(n).s} is even more sure now.`+digSpread(n,3)]}],
 ['Push back a little','"That is ridiculous"',()=>{n.sus=1;n.dig=(n.dig||0)+1;return[`"That is ridiculous," you say. ${n.first} shrugs, but you can tell ${P(n).s} is going to look into it more.`+digSpread(n,3)]}],
 ['"Go ahead, tell everyone"','Act like you do not care',()=>{n.sus=1;n.dig=(n.dig||0)+2;return[`"Go ahead," you say. "Tell everyone." ${n.first} narrows ${P(n).p} eyes. "Maybe I will. But first I am going to prove it."`+digSpread(n,5)]}],
 ['Tell them the truth','Their reaction depends on them',()=>tellTruth(n)]];
const SUSEV=[
// someone says it out loud
{id:'sp_guess',w:6,ages:[8,99999],era:SBERAS,ok:()=>typeof spKnown==='function'&&spKnown()&&known().some(n=>digOk(n)&&n.sus&&!n.guessed),
 ctx:()=>{const l=known().filter(n=>digOk(n)&&n.sus&&!n.guessed);const n=R(l);return{n:n.id}},h:'A strange question',
 t:c=>{const n=npc(c.n);n.guessed=1;return[R([`${n.first} pulls you aside, very serious. "I have been thinking about it a lot. I do not think you are... human. Am I right?"`,`"Okay, I am just going to say it," ${n.first} says. "You are not normal. Not in a bad way. But you are not a normal person, are you?"`,`${n.first} looks you right in the eye. "What ARE you?" Then, quieter: "Should I tell everyone?"`])]},
 c:c=>denyOpts(npc(c.n),'guess')},
// they keep digging
{id:'sp_dig',get w(){return known().some(n=>digOk(n)&&n.dig>=3)?10:6},ages:[8,99999],era:SBERAS,ok:()=>typeof spKnown==='function'&&spKnown()&&known().some(n=>digOk(n)&&n.dig>=1),
 ctx:()=>{const n=R(known().filter(n=>digOk(n)&&n.dig>=1));return{n:n.id,sure:n.dig>=4}},h:c=>c.sure?'They are sure':'Someone is digging',
 t:c=>{const n=npc(c.n);if(c.sure)return[`${n.first} finds you alone. ${cap(P(n).s)} has a notebook full of notes about you. "I KNOW. I am sure now. I just do not know what to do about it."`];const i=Math.min(3,(n.digS||0));n.digS=i+1;n.dig++;return[DIGT[i](n)]},
 c:c=>{const n=npc(c.n);if(c.sure)return[
   ['Tell them the whole truth','Trust them',()=>tellTruth(n)],
   ['Beg them to keep it secret','From the heart',()=>{n.kn=1;n.sus=0;n.dig=0;if(pr(.3+n.meter/200+(n.open||50)/300)){fbump(n,8);return[`${n.first} closes the notebook. "Okay. I will keep it. But you owe me the whole story someday."`]}heat(12);gov(8);return[`${n.first} shakes ${P(n).p} head. "Sorry. People deserve to know." Soon, the wrong people are asking about you.`]}],
   ['Deny it one last time','Lying helps',()=>{if(pr(.2+TL('lie')/110)){n.sus=0;n.dig=0;n.cleared=1;return[`You pick apart every note, calmly, one by one. By the end, ${n.first} looks embarrassed. "Maybe I just wanted it to be true." It is over.`]}n.kn=1;n.sus=0;n.dig=0;heat(12);gov(6);return[`${n.first} does not believe a word. "Fine. I will find someone who will listen." ${cap(P(n).s)} walks off with the notebook.`]}],
   ...(mg().world?[['Ask the hidden world for help','They protect their own',()=>{n.sus=0;n.dig=0;heat(-3);bump('happy',-3);return[`Friends from the hidden world take care of it. The next week, ${n.first} cannot remember why that notebook mattered. You feel a little guilty.`]}]]:[])];
  return denyOpts(n,'dig')}}];
EV.push(...SUSEV);for(const e of SUSEV)EVM[e.id]=e;
// existing snooping: anything short of stopping them makes them dig deeper
if(EVM.sp_snoop){const _c=EVM.sp_snoop.c;EVM.sp_snoop.c=c=>_c(c).map(o=>[o[0],o[1],()=>{const n=npc(c.n),r=o[2]();if(n&&n.sus&&!n.kn)n.dig=(n.dig||0)+1;return r}])}

// ===== RESCUES
const RSK=['water','fire','cart','collapse','storm','hunter','bully'];
const rsCart=()=>{const e=st.p.era,fut=typeof isFut==='function'&&isFut();return fut?'a speeding hover-car':e==='mod'||e==='c50'?'a car that does not see them':e==='c19'?'a runaway carriage':e==='med'?'a runaway horse and cart':'a runaway ox cart'};
const rsFire=()=>st.age<18?'the school':st.p.career?'your workplace':'a neighbor\'s house';
const SPSAVE={elf:{d:'You move faster than any human could, quick and silent as a deer'},fae:{d:'You whisper a fae charm, and the world slows down around you for a heartbeat'},
 dwarf:{d:'Your stone-strong body takes a hit no human could, and you push right through',collapse:'Your stone-strong arms lift the rubble like it is nothing'},vampire:{d:'You blur across the distance in an instant'},
 merfolk:{d:'You move with a strange, sea-cold strength',water:'You dive in and swim faster than any human ever could',storm:'You dive into the floodwater and swim like it is nothing'},
 giant:{d:'Your huge strength makes the danger look tiny',collapse:'You lift the whole wall off them like it is nothing',cart:'You grab the cart and stop it dead with your bare hands'},
 dryad:{d:'Roots and vines burst up from the ground to catch and hold'},demon:{d:'Heat flares from your hands, and you push through like the danger is nothing',fire:'You walk into the flames like they are nothing'},
 angel:{d:'Soft light surrounds them like a shield, and every cut heals as you touch them'},wechuge:{d:'Cold strength floods your body, and nothing can stop you'},aracinia:{d:'You throw a net of shining silk, strong enough to catch anything'},
 starborn:{d:'You go insubstantial, pass straight through the danger, and pull them out'},storm:{d:'You call a gust of wind that knocks the danger aside',fire:'You call a gust of wind that blows the flames flat',storm:'You raise your hands and the storm calms around you'},
 blank:{d:'You go still and forgettable, a face nobody will remember, and slip them away',hunter:'You touch the hunter\'s weapon, and every bit of magic in it simply switches off'},felisari:{d:'You leap impossibly far and land perfectly on your feet, right where you need to be'}};
const spSave=(sp,k)=>{const x=SPSAVE[sp];return x?(x[k]||x.d):'You let your magic loose'};
const rsHelp={water:['str','Swim out and pull them in'],fire:['lead','Get everyone out calmly'],cart:['str','Shove them out of the way'],collapse:['str','Dig them out by hand'],storm:['smart','Find shelter and guide everyone'],hunter:['smart','Make a distraction'],bully:['lead','Stand up to them']};
const RSEV=[{id:'rs_save',w:4,ages:[8,99999],era:SBERAS,ok:()=>typeof spKnown==='function'&&spKnown()&&!st.gc&&!(st.p.jailT>0)&&!st.done['rs'+Math.floor(st.year/3)],
 ctx:()=>{const k=R(RSK);if(k==='hunter')return{k,v:null};const f=known().filter(n=>n.meter>=25&&!n.dead);const sib=(st.p.sibs||[]).map((s,i)=>[s,i]).filter(([s])=>!s.dead&&!s.thinkDead);
  if(sib.length&&pr(.25)){const [s,i]=R(sib);return{k,sib:i}}return{k,v:f.length?R(f).id:null}},h:'Someone needs you',
 t:c=>{st.done['rs'+Math.floor(st.year/3)]=1;const who=c.v?npc(c.v).first:c.sib!=null?st.p.sibs[c.sib].n:'a little kid';const e=st.p.era;
  return[{water:`${who} slips and falls into the ${e==='anc'||e==='med'?'river':pr(.5)?'river':'sea'}. The current drags them under fast.`,fire:`Smoke pours out of ${rsFire()}. ${who} is still inside.`,cart:`${who} steps into the road, right in front of ${rsCart()}.`,collapse:`With a terrible crack, an old wall comes down, and ${who} is trapped under it.`,storm:`A sudden storm turns the street into a river. ${who} is being swept away by the flood.`,hunter:`Down a dark alley, a hunter has cornered someone. A frightened, magical someone, like you.`,bully:`${who} is surrounded by a gang of ${st.age<18?'bullies':'robbers'}, and it is getting ugly.`}[c.k],'Nobody else is close enough to help. You have a second to decide.']},
 c:c=>{const m=mg(),sp=m.sp,who=c.v?npc(c.v):null,sib=c.sib!=null?st.p.sibs[c.sib]:null,nm=who?who.first:sib?sib.n:c.k==='hunter'?'the stranger':'the kid';
  const saved=(open)=>{const t=[];if(c.k==='hunter'){m.resp=(m.resp||0)+1;bump('happy',6);t.push(m.world?'Word spreads through the hidden world. People there nod to you with real respect now.':'The stranger whispers, "There is a hidden world for people like us. I will tell them about you."');if(!m.world&&pr(.4)){m.world=1;t.push('A few days later, a door you never noticed opens for you.')}}
   else if(who){fbump(who,open?14:8);if(pr(open?.5:.2)){const r=Math.random();if(r<.7){who.kn=1;fbump(who,10);t.push(`Later, ${who.first} looks at you differently. "I saw what you did. I will never tell anyone. Ever." The two of you are closer than ever.`)}else if(r<.92){who.sus=1;who.dig=2;heat(6);t.push(`${who.first} saw something. ${cap(P(who).s)} cannot stop talking about it, to everyone.`)}else{heat(12);t.push(`${who.first} thanks you, a little too carefully. Weeks later you learn ${P(who).s} has been reporting to a hunter. Even after you saved ${P(who).o}.`)}}}
   else if(sib){sib.bond=cl((sib.bond??55)+12);bump('fam',4)}
   bump('happy',5);return t};
  const hurt=()=>{if(who){fbump(who,-15);who.hurt=st.year}if(sib)sib.bond=cl((sib.bond??55)-8);bump('happy',-8);return c.k==='hunter'?'Later, you hear the hunter took someone away that night. You cannot stop thinking about it.':`${nm} gets hurt. They will be okay in time, but you cannot stop thinking that you could have stopped it.`};
  const o=[['Use your powers openly','Almost always works, but people see',()=>{const t=[`${spSave(sp,c.k)}.`];heat(c.k==='hunter'?15:10);gov(6);if(c.k==='hunter'&&typeof hn==='function'&&hn())hn().spot=1;t.push(`${cap(nm)} is safe. But people saw. ${MOD()?'Someone definitely got it on video.':'By morning the whole town is talking.'}`);return t.concat(saved(1))}],
   ['Use your powers quietly','Magic control and Stealth help',()=>{if(pr(.35+TL('magic')/150+TL('stealth')/250)){heat(2);if(typeof tlUp==='function')tlUp('magic',2);return[`Just a tiny bit of magic, hidden in the chaos. ${spSave(sp,c.k).split(',')[0]}, just for a moment. ${cap(nm)} is safe, and nobody can say exactly how.`].concat(saved(0))}heat(7);return['You try to keep it small, but the magic slips out of control at the worst moment.',pr(.5)?`You still get ${nm} out, barely, and people saw something strange.`:hurt()]}]];
  const [k,lab]=rsHelp[c.k];o.push([lab,'No magic. '+{str:'Strength',lead:'Leadership',smart:'Smarts'}[k]+' helps',()=>{if(pr(.3+TL(k)/120+(k==='smart'?st.p.stats.smarts/400:0))){if(typeof tlUp==='function')tlUp(k,2);rbump&&st.p.repu&&rbump('nice',3);return[`No magic, just courage. You ${lab.toLowerCase()}, and it works. ${cap(nm)} is safe.`].concat(saved(0))}return['You do everything you can without magic. It is not enough.',hurt()]}]);
  o.push(['Do nothing','Stay safe and hidden',()=>{bump('happy',-4);return['You freeze, and keep your secret safe.',hurt()]}]);return o}}];
EV.push(...RSEV);for(const e of RSEV)EVM[e.id]=e;
