// ===== BREAKING THE GOVERNMENT DEAL, LOW HEALTH WHILE HELD, FAKING DEATH UNDER A DEAL (Petra 2026-12-13)
// m.govJob 1 normal / 2 harder (after being found again). m.govY loyal years, m.govGiven things handed over,
// m.govPause {until,y} paused by a clean fake death, m.govRun on the run, m.govWatch watched-until year, m.gdBack year the deal was broken.
const gdM=()=>mg();
const gdPaused=()=>{const m=gdM();return !!(m&&m.govPause)};
const gdWhat=()=>typeof hvSp==='function'&&hvSp()?hvW():'help finding other magical people';

// --- yearly: loyal years, paused deals, harder deals, watching, people on the run
{const _my=magicYear;magicYear=function(){const m=gdM();if(!m)return _my();
 if(m.govPause){const j=m.govJob;m.govJob=0;try{_my()}finally{m.govJob=j}}
 else{_my();if(m.govJob===2&&typeof hvSp==='function'&&hvSp()&&st.age>=13){if(hvSp()==='starborn'&&(m.dust||0)>0){m.dust--}else if(st.p.stats.health>=30)bump('health',-2);st.msg=(st.msg||[]).concat(['Since they found you again, they take twice as much. They watch you closely now.'])}}
 if(m.govJob&&!m.govPause){m.govY=(m.govY||0)+1;if(typeof hvSp==='function'&&hvSp())m.govGiven=(m.govGiven||0)+1}
 if(m.govWatch&&st.year>m.govWatch)m.govWatch=0;if(m.govWatch&&(m.gov||0)<30)m.gov=30;
 if(m.govRun&&(m.gov||0)<40){m.govRun=0;st.msg=(st.msg||[]).concat(['It has been a long time. The agents who were hunting you seem to have moved on to other cases.'])}
 if(m.govRun&&(m.gov||0)<75)m.gov=Math.min(100,(m.gov||0)+3)}}

// the government's yearly share is gentler when you are very weak
{const _my2=magicYear;magicYear=function(){const m=gdM(),p=st.p;if(!m||!m.govJob||m.govPause||typeof hvSp!=='function'||!hvSp())return _my2();
 const h0=p.stats.health,low=h0<30;_my2();
 if(low&&p.stats.health<h0){p.stats.health=h0;D=D.filter(x=>!/Health/.test(x[0])||x[1]);
  if(h0<10){bump('health',10);st.msg=(st.msg||[]).concat([`You are so weak that the government skips taking ${hvW()} this year. They even send a doctor, who patches you up. They want you healthy, so you can make more.`])}
  else st.msg=(st.msg||[]).concat([`They can see how weak you are, so they take less ${hvW()} this year. They do not want to lose you.`])}}}

// --- menu
const _alGD=actList;actList=function(){const o=_alGD(),m=gdM(),p=st.p;if(!p||p.jailT>0||!m||st.gc)return o;
 const i=o.findIndex(x=>x.a==='do'&&x.d==='rest'),at=i<0?o.length:i;
 if(m.govJob&&!m.govPause)o.splice(at,0,{t:'Break the government deal',s:'Get out of working for them',a:'gdMenu'});
 else if(m.govPause)o.splice(at,0,{t:'Stay lost',s:'Keep the government from finding you',a:'gdLost'});
 return o};
const gdOut=(how,gv,t)=>{const m=gdM();m.govJob=0;m.govPause=null;m.gov=gv;m.gdBack=st.year;m.govRec=how;log(how+'.');return t};
Object.assign(A,{
 gdMenu(){const m=gdM(),p=st.p,c=[];const can=!(spec()&&spec().nolie&&m.known);
  c.push({t:'Ask to be released',s:m.govY>=10?'You have been loyal a long time. Charm helps':'Rarely works. Charm helps',a:'gdDo',d:'ask'});
  c.push({t:'Make yourself useless',s:can?'Pretend your powers are fading. Lying and Magic control help':'You cannot lie',a:can?'gdDo':'gdMenu',d:'useless'});
  c.push({t:'Run',s:'They will hunt you. Hard',a:'gdDo',d:'run'});
  c.push({t:'Threaten to expose them',s:'Smarts help. Could backfire badly',a:'gdDo',d:'black'});
  if(m.world)c.push({t:'Ask hidden-world friends to hide you',s:'A forged new life',a:'gdDo',d:'world'});
  c.push({t:'Back',s:'Not yet',a:'menu'});
  scene('Break the deal',[`You have secretly worked for ${govWho()} for ${m.govY||0} year${m.govY===1?'':'s'}${m.govJob===2?', and since they found you again, they are stricter than ever':''}. Getting out will not be easy, and they do not like losing what they own.`],c)},
 gdDo(d){const m=gdM(),p=st.p,t=[];st.energy=Math.max(0,st.energy-1);
  if(d==='ask'){if(st.done['gda'+st.year]){t.push('You already asked this year. Asking again will only make them suspicious.');return afterAct('Not again',t)}st.done['gda'+st.year]=1;
   const ch=Math.min(.6,.05+(m.govY||0)*.015+(m.govGiven||0)*.01+TL('charm')/400-(m.govJob===2?.1:0));
   if(pr(ch)){if(typeof tlUp==='function')tlUp('charm',2);return afterAct('Released',gdOut(`Was released from the government deal after ${m.govY||0} years`,25,[`You ask, politely and calmly, to be let go. There is a long pause. Then your handler sighs. "You have done enough. Go live your life." You are free, though they will keep your file forever.`]))}
   gov(5);bump('happy',-3);t.push('"No," your handler says, without even looking up. "You signed. You stay." You can tell they will be watching you a bit more closely now.');return afterAct('Denied',t)}
  if(d==='useless'){const ch=.25+TL('lie')/250+TL('magic')/250;if(typeof tlUp==='function'){tlUp('lie',1);tlUp('magic',1)}
   if(pr(ch)){m.govWatch=st.year+5;return afterAct('Fading',gdOut('Convinced the government that your powers faded',35,[`For months you make your ${gdWhat()==='help finding other magical people'?'magic':gdWhat()} come out weaker and weaker, and you fail their tests on purpose. Finally they decide you are used up. "Not worth the paperwork," someone mutters. You are released, but they will watch you for a few years. Do not use your powers anywhere they could see.`]))}
   gov(12);bump('happy',-5);t.push('They test you with a trick you did not see coming, and your powers flare up on their own. "Nice try," your handler says coldly. "We will be taking more from now on."');return afterAct('Caught pretending',t)}
  if(d==='run'){m.govRun=1;gdOut(`Broke the government deal and ran`,90,[]);const r=A.gFlee(['You pack one bag in the middle of the night and run. By morning, you are far away.']);m.gov=90;m.govRun=1;r.push('Agents will be hunting for you now. Lying low, moving again, or faking your death could help them lose your trail.');return afterAct('On the run',r)}
  if(d==='black'){const ch=.25+p.stats.smarts/300+TL('smart')/300;if(typeof tlUp==='function')tlUp('smart',2);
   if(pr(ch)){return afterAct('A dangerous bargain',gdOut('Blackmailed the government into ending the deal',20,[`You tell them you have hidden copies of everything about their secret program. If anything happens to you, it all goes public. Your handler goes pale. A week later, your file is "closed". They hate you now, but they leave you alone.`]))}
   gdOut('Tried to blackmail the government',85,[]);m.govRun=1;heat(10);t.push('They laugh. "You think we have not dealt with this before?" Your copies vanish one by one. Now they are coming for you, and they are angry.');return afterAct('It backfires',t)}
  if(d==='world'){if(pr(.7)){const nt=R(cty().t.filter(x=>x!==p.town))||p.town;p.town=nt;m.moved=1;const x=typeof pp==='function'?pp():null;if(x)x.birth={q:3};return afterAct('Hidden away',gdOut('Escaped the government deal with help from the hidden world',35,[`Your friends from the hidden world move fast. New papers, a new home in ${nt}, and a spell that makes people forget your face for a while. The government loses your trail.`]))}
   gov(15);t.push('Your friends try, but the government has been watching the hidden-world doors. The plan falls apart, and now they know you tried.');return afterAct('Too close',t)}},
 gdLost(){const m=gdM(),p=st.p,y=Math.max(0,(m.govPause.until||st.year)-st.year);
  const c=[{t:'Move again',s:(m.gov||0)>=40?'Agents seem close. Good idea':'Costs coins, makes you safer',a:'gdMove'},{t:'Back',s:'Keep living quietly',a:'menu'}];
  scene('Staying lost',[`The government thinks you are dead. ${y>10?'For now, nobody is looking.':y>4?'For now, they are not looking very hard.':'You have a feeling they might be getting close again.'}`,'To stay lost: do not sell stardust or silk, stay away from cameras and official checkups, do not renew papers if you can help it, and move if agents are nearby.'],c)},
 gdMove(){const m=gdM(),p=st.p;st.energy=Math.max(0,st.energy-1);const nt=R(cty().t.filter(x=>x!==p.town))||p.town;p.town=nt;bump('coins',-Math.min(3,p.coins));m.moved=1;gov(-10);if(m.govPause)m.govPause.until+=2;for(const n of known())n.meter=cl(n.meter-6);afterAct('A new town',[`You move to ${nt}, quietly, with no goodbyes. It is lonely, but the trail goes cold again.`])}});

// --- consequences after breaking the deal (up to 3 years)
const GDEV=[
{id:'gd_back',w:6,ages:[10,99999],era:MAGIC_ERAS,ok:()=>{const m=gdM();return !!(m&&m.gdBack&&st.year-m.gdBack<=3&&st.year>m.gdBack-0&&!st.done['gdb'+st.year]&&!st.gc)},
 ctx:()=>{const m=gdM(),L=['raid','hunter'];if(st.npcs.some(n=>n.kn&&n.met&&!n.dead&&!n.thinkDead))L.push('press');return{v:R(L)}},
 h:c=>({raid:'Someone was in your home',hunter:'A hunter is sent',press:'They go after your friends'}[c.v]),
 t:c=>{st.done['gdb'+st.year]=1;const m=gdM();
  if(c.v==='raid'){const s=typeof hvSp==='function'?hvSp():null;let took='';if(s==='starborn'&&(m.dust||0)>0){const k=Math.ceil(m.dust/2);m.dust-=k;took=` They took ${k} jar${k>1?'s':''} of stardust.`}else if(s==='aracinia'&&(m.silk||0)>0){const k=Math.ceil(m.silk/2);m.silk-=k;took=` They took ${k} spool${k>1?'s':''} of silk.`}gov(5);return[`You come home and something is wrong. Drawers are open a tiny bit. Your things have been moved and put back, almost perfectly.${took} The government wants you to know they can get in any time.`]}
  if(c.v==='hunter'){heat(20);return[`A rumor reaches you through the hidden world: ${govWho()} has quietly passed your name to the hunters. "Let them deal with you," they must have thought.`]}
  const n=R(st.npcs.filter(n=>n.kn&&n.met&&!n.dead&&!n.thinkDead));c.f=n.id;fbump(n,-10);return[`${n.first} calls you, scared. Agents came to ${P(n).p} door asking questions about you. "They said I could get in trouble for knowing you," ${P(n).s} whispers.`]},
 c:c=>{const m=gdM();if(c.v==='press'){const n=npc(c.f);return[['Tell them to deny everything','Protect them',()=>{fbump(n,6);return[`${n.first} takes a breath. "Okay. I never knew you were anything but normal." ${cap(P(n).s)} keeps your secret.`]}],['Stay away from them for a while','Keep them safe',()=>{fbump(n,-5);gov(-4);return['You stop visiting so the agents lose interest. It hurts, but it works.']}]]}
  return[['Lie low','Do nothing that stands out',()=>{gov(-5);heat(-4);bump('happy',-2);return['You keep your head down for a while.']}],['Move somewhere new','Start fresh',()=>{const p=st.p,nt=R(cty().t.filter(x=>x!==p.town))||p.town;p.town=nt;gov(-8);heat(-8);return[`You pack up and move to ${nt}.`]}]]}},
{id:'gd_found',w:0,ages:[10,99999],era:MAGIC_ERAS,ok:()=>gdPaused(),h:'They found you',
 ctx:()=>({how:gdM().govPause.how||R(['records','tell','hunter'])}),
 t:c=>{const m=gdM(),p=st.p;const how={records:'An old record with your face on it turned up in a new government database.',papers:'When you renewed your papers, the clerk\'s computer froze, then a supervisor came over.',sold:`Somebody bought your ${typeof hvSp==='function'&&hvSp()?hvW():'magic'}, and it led straight back to you.`,tell:'An agent noticed something about you that no disguise can hide.',hunter:'A hunter sold them a tip about where you were living.',time:'They never really stopped looking. And they are very patient.'}[c.how]||'They found you.';
  return[`There is a knock on your door. A familiar face from ${govWho()} smiles at you. "${p.oldNames&&p.oldNames.length?p.oldNames[p.oldNames.length-1].split(' ')[0]:'Hello'}. You look great for a dead person." ${how}`,'"Your deal is back on. And this time, the terms are worse."']},
 c:()=>{const m=gdM(),p=st.p;const o=[['Go back to work for them','There is no other choice',()=>{m.govPause=null;m.govJob=2;gov(30);bump('happy',-8);log('Was found by the government after faking your death. The deal restarted, harder.');return['You sign the new papers. They will take twice as much now, and watch you twice as closely.']}],
  ['Run','Again',()=>{m.govPause=null;m.govJob=0;m.govRun=1;m.gdBack=st.year;const r=A.gFlee(['You go out the back window before they can stop you.']);m.gov=95;return r.concat(['Now they are really angry.'])}]];
  if(m.world)o.push(['Call on the hidden world','They might hide you again',()=>{if(pr(.5)){m.govPause={until:st.year+ri(4,10),y:st.year};gov(-20);const nt=R(cty().t.filter(x=>x!==p.town))||p.town;p.town=nt;return[`Your hidden-world friends get you out the same night and set you up in ${nt}. The trail goes cold again, for now.`]}m.govPause=null;m.govJob=2;gov(35);return['Your friends try, but the agents were ready this time. The deal is back on, and it is worse.']}]);
  return o}}];
EV.push(...GDEV);for(const e of GDEV)EVM[e.id]=e;

// found early: records, papers, selling, tells, hunter tips
const gdRisk=()=>{const m=gdM(),p=st.p,x=p.pp;let r=.03,how='time';
 if((m.heat||0)>=40){r+=.08;how='hunter'}if(m.gdSoldY===st.year){r+=.12;how='sold'}if(x&&x.ren===st.year){r+=.1;how='papers'}if(st.p.llSame){r+=.05*p.llSame;how='records'}if(pr(.3)&&how==='time')how=R(['records','tell']);return{r,how}};
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);const m=gdM();if(!m||!m.govPause||st.dead)return;const g=gdRisk();
 if(st.year>=m.govPause.until){m.govPause.how='time';m.govPause.due=1}else if(pr(g.r)){m.govPause.how=g.how;m.govPause.due=1}}}
{const _nx=A.next;A.next=function(){const m=gdM();if(m&&m.govPause&&m.govPause.due&&!st.gc&&!st.dead&&(spKnown()||hasGift())){m.govPause.due=0;evScene('gd_found',{how:m.govPause.how});return}_nx()}}
for(const k of ['sdDo','skDo']){const f=A[k];if(!f)continue;A[k]=function(d){const m=gdM();if(d==='sell'&&m)m.gdSoldY=st.year;return f.apply(this,arguments)}}

// faking your death while under a deal
{const _llT=A.llT;A.llT=function(){const m=gdM(),p=st.p,f=st.llf,deal=m&&m.govJob&&!m.govPause;const r=_llT.apply(this,arguments);if(!deal)return r;const T=st.sc&&st.sc.t;
 if(f&&f.ok){let y=ri(5,10)+(m.world?5:0)+(p.pp&&p.pp.birth&&p.pp.birth.q>=2?3:0)-(p.llSame?4:0)+(m.govJob===2?-2:0);y=Math.max(5,Math.min(20,y));m.govPause={until:st.year+y,y:st.year};m.gov=Math.max(0,(m.gov||0)-35);
  if(T)T.push(`${cap(govWho())} believes you are dead. For now, no more ${typeof hvSp==='function'&&hvSp()?hvW()+' collections':'missions'}. But a deal like yours does not just disappear. Stay careful.`);log('Faked your death to escape the government deal.')}
 else{m.govPause=null;m.govJob=0;m.govRun=1;m.gdBack=st.year;m.gov=Math.max(m.gov||0,90);if(T)T.push(`${cap(govWho())} does not believe for one second that you are dead. They know you ran, and their agents are already looking.`);log('Tried to fake your death to escape the government, but they knew.')}
 return r}}

// --- low health while being held and harvested
const gdLow=()=>!!st.gc&&st.p.stats.health<10;
for(const k of ['gc','hvC']){const f=A[k];A[k]=function(d){const g=st.gc,h0=st.p.stats.health;
 if(g&&k==='hvC'&&h0<30&&['make','weak','fake'].includes(d)){g.slow=1}
 const r=f.apply(this,arguments);
 if(g&&g.slow&&st.gc&&st.p.stats.health<h0){const lost=h0-st.p.stats.health;st.p.stats.health=h0-Math.ceil(lost/2);if(st.sc&&st.sc.t&&!g.slowSaid){g.slowSaid=1;st.sc.t.push('You are so weak that they slow down. They take less each time, but they talk about keeping you here longer.')}}
 if(st.gc&&gdLow()&&!st.gc.doc){st.gc.doc=1;A.gdDoc()}return r}}
Object.assign(A,{
 gdDoc(){const g=st.gc,p=st.p,dying=p.stats.health<5;const o=[{t:'Try to escape',s:'The guards are lazy around sick prisoners',a:'gdSick',d:'esc'},{t:'Pretend to be even sicker',s:'Maybe they will let you go. Lying helps',a:'gdSick',d:'fake'},{t:'Let them heal you',s:'Rest and get stronger',a:'gdSick',d:'heal'}];
  if(dying)o.push({t:'Hold on and hope',s:'Someone might help',a:'gdSick',d:'hope'});
  scene('The doctor',[`You collapse. When you wake up, you are in a small white room. A doctor is checking on you. "No more ${typeof hvSp==='function'&&hvSp()?hvW():'tests'} for now," she tells the guards. "This one needs rest."`,dying?'You feel very, very weak.':'The guards look bored. Nobody thinks a sick prisoner will try anything.'],o)},
 gdSick(d){const g=st.gc,m=gdM(),p=st.p,t=[];
  if(d==='esc'){if(pr(.55+TL('stealth')/250)){st.gc=null;m.govRec=`Escaped from ${govPlace()} while sick`;log(`Escaped from ${govWho()}.`);m.escapes=(m.escapes||0)+1;bump('health',5);return scene('Escape!',A.gFlee(['The night guard falls asleep. You slip out of the sick room in your socks and keep going until the sun comes up.']),[nxt()])}
   bump('happy',-4);t.push('You barely make it down the hall before your legs give out. They carry you back to bed.');return scene('Back in bed',t,[{t:'Let them heal you',s:'Rest',a:'gdSick',d:'heal'}])}
  if(d==='fake'){if(pr(.35+TL('lie')/200)){st.gc=null;m.gov=30;m.govRec=`Released by ${govWho()} after getting very sick`;log(m.govRec+'.');bump('health',8);return scene('Sent home',['You cough, shake and barely eat. Finally the doctor says it out loud: "If we keep this one, we lose them." The next morning they drive you home and leave you at the door. They will still keep an eye on you.'],[nxt()])}
   t.push('The doctor checks your chart twice and raises an eyebrow. "Nice try." She is not fooled.');return scene('Not fooled',t,[{t:'Let them heal you',s:'Rest',a:'gdSick',d:'heal'}])}
  if(d==='hope'){if(m.world&&pr(.5)){st.gc=null;m.govRec=`Rescued from ${govPlace()} by hidden-world friends`;bump('health',15);return scene('Rescued!',A.gFlee(['The lights flicker. Then your friends from the hidden world are there, lifting you up and carrying you out into the night air.']),[nxt()])}
   if(pr(.6)){st.gc=null;m.gov=40;m.govRec=`Secretly freed by a kind agent`;log('A kind agent secretly set you free.');bump('health',15);return scene('A kind face',['Late at night, a young agent unlocks your door. "This is wrong," she whispers. "Go. I never saw you." She gives you a coat and points to a side door.'],[nxt()])}
   bump('health',20);t.push('Nobody comes. But slowly, with the doctor\'s care, you start to get better.')}
  if(d==='heal'||t.length){bump('health',25);t.unshift(d==='heal'?'You let them take care of you. Warm food, real medicine, and sleep. Slowly you get stronger.':'');g.strong=g.strong||0;return scene('Getting stronger',t.filter(Boolean).concat(['Once you are well, they are in no hurry to let you go. But eventually they do.']),[{t:'Wait to be released',s:'It will take a while',a:'gc',d:'rel'}])}}});

// --- the Magic panel shows the deal
{const _mp=magicPanel;magicPanel=function(){const h=_mp(),m=gdM();if(!h||!m)return h;let s='';
 if(m.govPause)s='Paused. They think you are dead';else if(m.govJob===2)s='Active, and harder. They found you';else if(m.govJob)s=`Active, ${m.govY||0} years`;else if(m.govRun)s='Broken. Agents are hunting you';else if(m.govWatch)s='Ended, but they are watching you';
 return s?h.replace('</ul>',()=>`<li><span class="n">Government deal</span><div class="s">${s}</div></li></ul>`):h}}
