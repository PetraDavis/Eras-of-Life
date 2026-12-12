// ===== LONG LIVES: outliving a human partner, faking your death, starting a new life (Petra approved 2026-12-12). Loads after hangout.js.
const llLong=()=>!!(mg()&&lifeBonus()>=30);
const llHuman=n=>!!(n&&!n.sp);
const llPA=n=>typeof fdAge==='function'?fdAge(n):(n.age||st.age);
const llYrs=()=>{const m=mg();return st.age-(m&&m.idStart||25)};
const LLLR=n=>{if(n.llr==null)n.llr=ri(-6,10);return n.llr};
const LLHEIR=['wedding ring','favorite scarf','old pocket watch','handwritten recipe book','worn leather journal','carved wooden box'];

// human partners now age and pass on their own timeline when you are long-lived
if(EVM.o_partnerdies){const _okL=EVM.o_partnerdies.ok;EVM.o_partnerdies.ok=()=>_okL()&&!(llLong()&&llHuman(partner()))}

const LLEV=[
{id:'ll_stare',w:4,ages:[18,1000],era:MAGIC_ERAS,ok:()=>{const n=partner();return ageless()&&llHuman(n)&&st.p.rs&&llPA(n)>=45&&!st.done['llst'+Math.floor(st.year/6)]},h:'"Is that your mother?"',
 t:()=>{st.done['llst'+Math.floor(st.year/6)]=1;const n=partner(),old=llPA(n)>=65;return[`At the market, a stranger smiles at ${n.first} and asks, "Is this your ${old?'grandchild':st.p.g==='girl'?'daughter':'son'}?"`,`${n.first} has gray hair and smile lines now. You still look ${st.p.g==='girl'?'like a young woman':'like a young man'}. On the walk home, ${P(n).s} is very quiet.`]},
 c:()=>{const n=partner();const o=[['Laugh it off together','Make it a joke',()=>{n.rom=cl((n.rom||50)+2);return[`You squeeze ${n.first}'s hand. "They need glasses," you say. ${cap(P(n).s)} laughs, a little.`]}],
  ['Reassure them','Tell them how you feel',()=>{n.rom=cl((n.rom||50)+5);bump('happy',-1);return[`"Do you ever wish you were with someone younger?" ${n.first} asks. You hold ${P(n).o} close. "I wish for more years with you. That is all I ever wish for."`]}]];
  if(!n.kn)o.push(['Tell them the truth','Your biggest secret',()=>{const s=n.open+(n.rom||40)/2;if(s>=60){n.kn=1;n.rom=cl((n.rom||50)+8);return[`You tell ${n.first} everything. ${cap(P(n).s)} is silent for a long time, then whispers, "So that is why. I thought it was me."`]}n.rom=cl((n.rom||50)-10);heat(6);return[`${n.first} does not believe you at first, then gets scared. It takes a long time for things to feel normal again.`]}]);
  return o}},
{id:'ll_letgo',w:4,once:1,ages:[18,1000],era:MAGIC_ERAS,ok:()=>{const n=partner();return llLong()&&llHuman(n)&&together()&&llPA(n)>=60&&llPA(n)-st.age>=10},h:'Let me go',
 t:()=>{const n=partner();return[`One quiet evening, ${n.first} takes your hand. "I am getting old, and you are not. I do not want you to spend your best years watching me fade. Maybe you should let me go, and find someone who can keep up with you."`]},
 c:()=>{const n=partner();return[['Stay together to the end','You would not trade a day',()=>{n.rom=cl((n.rom||50)+10);bump('happy',3);st.p.llStay=1;log(`Promised to stay with ${n.n} to the very end.`);return[`"Every year with you is worth a hundred without you," you tell ${P(n).o}. ${cap(P(n).s)} cries, and so do you.`]}],
  ['Let them go gently','A kind goodbye',()=>{const p=st.p;p.partner=null;p.rs=null;n.rom=0;n.meter=Math.max(n.meter,60);bump('happy',-8);log(`Gently parted ways with ${n.n}.`);return[`You both agree, with a lot of tears. You stay close friends, and you visit often. It is the hardest kind thing you have ever done.`]}]]}},
{id:'ll_pdies',get w(){return 12},ages:[18,1000],era:MAGIC_ERAS,ok:()=>{const n=partner();return llLong()&&llHuman(n)&&st.p.rs&&llPA(n)>=LIFE[st.p.era]-4+LLLR(n)},h:'Goodbye, my love',
 t:()=>{const n=partner();return[`${n.n} has grown very old and frail. ${n.kn?`${cap(P(n).s)} always knew what you are, and never once minded.`:''} One evening, holding your hand, ${P(n).s} smiles at you one last time and passes away peacefully.`,ageless()?'Your hand in theirs looks exactly as it did on the day you met.':'You have outlived them by so many years still to come.']},
 c:()=>{const n=partner();const go=(x,heir)=>{const p=st.p;n.dead=1;p.rs='widowed';p.partner=null;p.lostLove=n.n;p.llGrave={n:n.n,yr:st.year};p.grief=3;bump('happy',-12);if(heir){p.llHeir=`${n.first}'s ${R(LLHEIR)}`;log(`Kept ${p.llHeir} to remember them.`)}log(`Said goodbye to ${n.n}, who grew old while you did not.`);x.push('The grief will soften over the years. Someday, you may even love again.');return x};
  return[['Remember your life together','Grieve',()=>go(['You sit with the memories for a long time. Every one of them was worth it.'])],
   ['Keep something of theirs','A keepsake forever',()=>go([`You keep one small thing of ${P(n).o === 'her'?'hers':P(n).o==='him'?'his':'theirs'} close, always.`],1)],
   ['Plant a tree by their grave','Something that lasts',()=>go(['You plant a young tree by the grave. You know you will see it grow tall and old, the way they could not.'])]]}},
{id:'ll_grave',w:3,ages:[18,1000],era:MAGIC_ERAS,ok:()=>st.p.llGrave&&st.year-st.p.llGrave.yr>=1&&!st.done['llg'+st.year],h:'A quiet visit',
 t:()=>{st.done['llg'+st.year]=1;const g=st.p.llGrave;return[`It has been ${st.year-g.yr} year${st.year-g.yr>1?'s':''} since you lost ${g.n}. The anniversary is today.${st.p.llHeir?` You hold ${st.p.llHeir} in your hands.`:''}`]},
 c:()=>[['Visit the grave','Bring flowers',()=>{bump('happy',3);st.p.grief=Math.max(0,(st.p.grief||0)-1);return[`You bring flowers and tell ${st.p.llGrave.n.split(' ')[0]} everything that happened this year. It helps.`]}],
  ['Spend the day remembering','At home, quietly',()=>{bump('happy',1);return['You look through old letters and keepsakes, smiling and crying.']}],
  ['Let the day pass','It is time to move on',()=>{st.p.llGrave.yr=st.year+100;bump('happy',-1);return['You let the day pass without marking it. You will never forget, but you are ready to keep living.']}]]},
// suspicion builds when you have not aged in one identity for ~20 years
{id:'ll_whisper',w:5,ages:[40,1000],era:MAGIC_ERAS,ok:()=>ageless()&&st.adult&&llYrs()>=20&&!st.done['llw'+Math.floor(st.year/3)],h:'People are talking',
 t:()=>{st.done['llw'+Math.floor(st.year/3)]=1;const y=llYrs();return[R([`A neighbor squints at you. "You know, my mother said you looked exactly like this when SHE was a girl."`,`Kids in town have started a rumor that you made a deal with something dark to stay young.`,`At ${MOD()?'the bank':'the market'}, someone asks how old you really are. You have looked about 25 for ${y} years.`]),'People are getting suspicious. Maybe it is time to disappear.']},
 c:()=>[['Blame good genes','"Lucky family!"',()=>{heat(5);return['They laugh, but the whispers do not stop.']}],['Start planning to disappear','Fake your death',()=>{A.llFake();return null}],['Stay out of sight for a while','Keep a low profile',()=>{heat(-3);bump('happy',-3);return['You stop going to town events and keep to yourself. It is lonely.']}]]},
// after a new life: old friends and family
{id:'ll_recog',w:3,ages:[18,1000],era:MAGIC_ERAS,ctx:()=>{const L=st.npcs.filter(n=>n.thinkDead&&!n.dead&&n.met&&!n.llSeen);return st.p.ids&&llYrs()>=2&&L.length?{f:R(L).id}:null},h:'A face from the past',
 t:c=>{const n=npc(c.f);n.llSeen=1;return[`${MOD()?'On a trip':'At a busy market far from home'}, an older ${n.g==='girl'?'woman':'man'} stops dead and stares at you. It is ${n.n}, your old friend, much older now. "That is impossible," ${P(n).s} whispers. "You died..."`]},
 c:c=>{const n=npc(c.f);return[['"You must be thinking of someone else"','Lie',()=>{if(pr(.4+TL('lie')/150)){tlUp&&tlUp('lie',1);return[`You smile politely and say you get that a lot. ${n.first} apologizes and walks away, shaking ${P(n).p||'their'} head.`]}heat(6);return[`${n.first} does not believe you for a second. ${cap(P(n).s)} walks away, but keeps looking back.`]}],
  ['Tell them the truth','Trust an old friend',()=>{n.thinkDead=0;if(n.meter>=40||n.open>=55){n.kn=1;fbump(n,10);bump('happy',8);log(`Told ${n.n} you were still alive.`);return[`You pull ${n.first} somewhere quiet and tell ${P(n).o} everything. ${cap(P(n).s)} hugs you so hard it hurts. "I cried at your funeral, you know!"`]}heat(10);gov(5);fbump(n,-10);return[`${n.first} goes pale, then angry. "Who ARE you?" You leave fast. People will hear about this.`]}],
  ['Walk away quickly','Disappear into the crowd',()=>{heat(3);return['You turn and slip into the crowd. Your heart is pounding for hours.']}]]}},
{id:'ll_kin',w:3,ages:[18,1000],era:MAGIC_ERAS,ctx:()=>{const L=(st.p.kids||[]).filter(k=>k.thinkDead&&!k.dead&&!k.llMet);return st.p.ids&&llYrs()>=2&&L.length?{k:st.p.kids.indexOf(R(L))}:null},h:'Family who think you are gone',
 t:c=>{const k=st.p.kids[c.k];return[`You travel back to see ${k.n} from a distance. Your ${k.g==='girl'?'daughter':'son'} is ${st.age-k.b} now${st.p.grand?', with children of their own running around':''}. ${cap(k.g==='girl'?'she':'he')} has no idea you are alive.`]},
 c:c=>{const k=st.p.kids[c.k];return[['Watch from afar','Just to see them happy',()=>{k.llMet=1;bump('happy',2);return['You watch them laugh in the yard. It breaks your heart and mends it at the same time.']}],
  ['Talk to them as a stranger','A friendly visitor',()=>{k.llMet=1;bump('happy',5);return[`You pretend to ask for directions and end up chatting for an hour. ${k.n} says you remind ${k.g==='girl'?'her':'him'} of someone. "My ${st.p.g==='girl'?'mother':'father'} used to laugh just like that."`]}],
  ['Tell them the truth','Risky, but they are family',()=>{k.llMet=1;k.thinkDead=0;heat(5);if(pr(.65)){k.bond=cl((k.bond||50)+10);bump('happy',10);log(`Told ${k.n} you were still alive.`);return[`${k.n} stares, then bursts into tears and hugs you. "I knew it. Somehow I always knew." From now on, you visit in secret.`]}k.bond=cl((k.bond||50)-20);bump('happy',-6);return[`${k.n} is furious. "You let us think you were DEAD?" It will take a long time to heal this.`]}]]}}
];
EV.push(...LLEV);for(const e of LLEV)EVM[e.id]=e;

// grief fades over a few years
const _newYearLL=newYear;
newYear=function(){_newYearLL();try{const p=st.p;if(p&&p.grief>0){p.grief--;bump('happy',-3)}if(ageless()&&st.adult&&llYrs()>=25&&pr(.3))heat(2)}catch(e){console.error(e)}};

// action: fake your death
const _magicActsLL=magicActs;
magicActs=function(){const o=_magicActsLL();if(ageless()&&st.adult&&st.age>=35&&llYrs()>=10&&!st.p.prison)o.push({t:'Fake your death',s:llYrs()>=20?'People are getting suspicious':'Start a whole new life',a:'llFake'});return o};

const LLMETH={anc:[['sea','Lost at sea','A trading ship that never comes back',.12],['fire','A fire in the night','Your house burns down',.02],['fever','A sudden fever','Easy to believe in these times',.08]],
 med:[['sea','Lost at sea','A voyage across the water',.12],['fire','A fire in the night','Your house burns down',.02],['fever','A sudden fever','Easy to believe in these times',.08],['war','Fallen in a far-off war','Your name on a list of the lost',.06]],
 mod:[['car','A car accident','Records are hard to fool',-.05],['plane','A small plane crash','Over the ocean, nothing found',.06],['sea','Lost at sea','A sailing trip gone wrong',.1]],
 fut:[['shuttle','A shuttle accident','Lost between worlds',.08],['sea','Lost at sea','A storm on the ocean',.06]]};
const LLDESC={sea:'Everyone believes you were lost at sea. A storm, a broken mast, and no trace left behind.',fire:'Everyone believes you died in the fire. In the ashes, nobody can be sure of anything.',fever:'Everyone believes a sudden fever took you. A hidden-world healer helps make it look real.',war:'Your name is read out among the fallen. Nobody questions it.',car:'Everyone believes you died in a car crash on a lonely road at night.',plane:'Everyone believes your small plane went down over the ocean.',shuttle:'Everyone believes your shuttle was lost on the way to the colonies.'};
const llPeople=()=>{const p=st.p,L=[],n=partner();
 if(n&&!n.dead&&p.rs)L.push({k:'partner',t:`${n.first}, your ${together()?SPOUSE(n):'partner'}`,s:'They could come with you'});
 for(const k of ['mom','dad']){const x=p[k];if(x&&!x.dead&&!x.thinkDead&&(x.a||25)+st.age<LIFE[p.era]+30)L.push({k,t:`${x.n}, your ${k==='mom'?'mother':'father'}`,s:'Family'})}
 (p.sibs||[]).forEach((s,i)=>{if(!s.dead&&!s.thinkDead&&(typeof sAge!=='function'||sAge(s)>=10))L.push({k:'sib:'+i,t:`${s.n}, your ${s.g==='girl'?'sister':'brother'}`,s:'Family'})});
 (p.kids||[]).forEach((k,i)=>{if(!k.dead&&!k.thinkDead&&st.age-k.b>=16)L.push({k:'kid:'+i,t:`${k.n}, your ${k.g==='girl'?'daughter':k.g==='boy'?'son':'child'}`,s:'Family'})});
 for(const x of known().filter(x=>x.meter>=35&&(!n||x.id!==n.id)).slice(0,8))L.push({k:'n:'+x.id,t:x.n,s:`Friend. Friendship ${Math.round(x.meter)}`});
 return L};
Object.assign(A,{
 llFake(){const p=st.p;const fut=typeof isFut==='function'&&isFut();const L=LLMETH[fut?'fut':p.era]||LLMETH.mod;st.llf={};
  scene('Faking your death',['To start over, the person you are now has to "die." Nobody can ever know, except the people you choose. How will it happen?'],[...L.map(x=>({t:x[1],s:x[2],a:'llM',d:x[0]})),{t:'Never mind',s:'Not yet',a:'menu'}])},
 llM(k){const p=st.p,f=st.llf;const fut=typeof isFut==='function'&&isFut();const x=(LLMETH[fut?'fut':p.era]||LLMETH.mod).find(y=>y[0]===k);f.m=k;f.b=x?x[3]:0;
  f.who=[];A.llWho()},
 llWho(){const p=st.p,f=st.llf,L=llPeople();const o=L.map(x=>({t:(f.who.includes(x.k)?'✓ ':'')+x.t,s:f.who.includes(x.k)?'They will know. Tap to undo':x.s,a:'llTog',d:x.k}));
  o.push({t:f.who.length?`Done (${f.who.length} will know)`:'Nobody will know',s:f.who.length?'Each person is a little more risk':'The safest way',a:'llW',d:f.who.includes('partner')?'partner':f.who.length?'some':'none'});
  scene('Who will know?',['Before you go, you have to decide who, if anyone, learns the truth. Pick as many people as you like. Every person who knows is a little more risk.'],o)},
 llTog(k){const f=st.llf,i=f.who.indexOf(k);if(i>=0)f.who.splice(i,1);else f.who.push(k);A.llWho()},
 llW(k){st.llf.w=k;scene('What you leave behind',['Your old life is about to end. What will you leave for the people you love?'],[{t:'Leave your money to your family',s:'You start over with very little',a:'llL',d:'money'},{t:'Leave a letter',s:'Words they will keep forever',a:'llL',d:'letter'},{t:'Leave nothing',s:'Take what you can carry',a:'llL',d:'none'}])},
 llL(k){const p=st.p,m=mg(),f=st.llf;f.l=k;const t=[];
  let ch=.5+f.b+TL('stealth')/250+TL('lie')/250+(f.who?(f.who.length?-.04*f.who.length:.1):f.w==='none'?.1:f.w==='kids'?-.08:-.04);
  if(m.world){ch+=.15;t.push('Friends from the hidden world help with everything: forged papers, a fake grave, and a safe road out.')}
  t.push(LLDESC[f.m]||LLDESC.sea);
  if(pr(Math.min(.95,ch))){f.ok=1;gov(-10);t.push('The plan works perfectly. There is a funeral, and you watch it from far away, hidden in the crowd.')}
  else{f.ok=0;gov(20);heat(12);t.push('But the plan gets messy. They never find a body, and somebody saw a person who looked a lot like you on the road the next day. The authorities open a file.')}
  if(k==='money'){t.push('Your family gets almost everything you had.');bump('fam',4)}else if(k==='letter'){t.push(f.w==='none'?'You leave a letter, to be found later, saying how much you loved them all, without telling them the truth.':'You leave a long letter for the ones who know, and a short, loving one for everyone else.')}
  const pool=NAMES[p.nk][p.g==='girl'?'g':'b'].filter(x=>x!==p.name);const nm=[];for(let i=0;i<10&&nm.length<3;i++){const x=R(pool);if(!nm.includes(x))nm.push(x)}
  scene('A new name',t.concat(['Now you need a new name for your new life.']),[...nm.map(x=>({t:x,s:'Start fresh',a:'llN',d:x})),{t:'Make up your own name',s:'Type any name you like',a:'llCustom'},{t:`Keep "${p.name}"`,s:(p.llSame?'Risky. People may connect the names':'Just a new family name'),a:'llN',d:p.name}])},
 llCustom(){scene('A new name',['Type the name you want for your new life.'],[{t:'Back',s:'Pick from the list instead',a:'llBackN'}]);setTimeout(llInput,0)},
 llBackN(){const p=st.p;const pool=NAMES[p.nk][p.g==='girl'?'g':'b'].filter(x=>x!==p.name);const nm=[];for(let i=0;i<10&&nm.length<3;i++){const x=R(pool);if(!nm.includes(x))nm.push(x)}
  scene('A new name',['Now you need a new name for your new life.'],[...nm.map(x=>({t:x,s:'Start fresh',a:'llN',d:x})),{t:'Make up your own name',s:'Type any name you like',a:'llCustom'},{t:`Keep "${p.name}"`,s:(p.llSame?'Risky. People may connect the names':'Just a new family name'),a:'llN',d:p.name}])},
 llN(x){const p=st.p,f=st.llf;f.n=x;const ts=(cty().t||[]).filter(y=>y!==p.town);const L=[];for(let i=0;i<10&&L.length<3&&ts.length;i++){const y=R(ts);if(!L.includes(y))L.push(y)}if(!L.length)L.push(p.town);
  scene('A new home',['Where will your new life begin? It has to be somewhere nobody knows your face.'],L.map(y=>({t:y,s:'Start over here',a:'llT',d:y})))},
 llT(town){const p=st.p,m=mg(),f=st.llf,t=[],old=fullName(p.name,p.last,p.nk),from=p.town;st.energy=Math.max(0,st.energy-1);
  const reuse=f.n===p.name||(p.oldNames||[]).some(x=>x.split(' ').includes(f.n));if(reuse){p.llSame=(p.llSame||0)+1;gov(5*p.llSame);const fut=typeof isFut==='function'&&isFut();t.push(p.llSame>=2?({anc:'A royal scribe notices the same name turning up in old records, again and again.',med:'A church clerk notices the same name in the parish records, again and again, across far too many years.',c19:'A newspaper clerk finds an old clipping with your name in it, from decades ago. People start asking questions.',c50:'Your name matches an old file at a government office. Someone flags it.'}[p.era]||(fut?'An automatic records scan flags your name. It has shown up too many times.':'Someone searches your name online and finds old records going back far too long. The government takes notice.')):'Keeping the same name is a little risky. If you do it too often, someone will notice.')}
  p.oldNames=p.oldNames||[];p.oldNames.push(old);p.ids=(p.ids||0)+1;p.name=f.n;if(p.last)p.last=surname(p.nk,p.g,p.era)||p.last;p.town=town;m.moved=1;m.idStart=st.age;m.heat=Math.max(0,(m.heat||0)-25);
  const n=partner();
  for(const x of st.npcs){if(!x.met||x.dead)continue;if(f.w==='partner'&&n&&x.id===n.id)continue;const knows=f.who?f.who.includes('n:'+x.id):(f.w==='friend'&&bestFriend()&&x.id===bestFriend().id);if(!x.far){x.far=1;x.farFrom=from}x.meter=cl(x.meter-(knows?5:20));if(knows){x.kn=1;x.pen=1}else x.thinkDead=1}
  if(n&&p.rs&&f.w!=='partner'){n.widow=1;n.rom=0;p.partner=null;p.rs=null;t.push(`${n.first} mourns you, believing you are gone. That is the hardest part of all.`)}
  else if(n&&f.w==='partner')t.push(`${n.first} comes with you, carrying your secret. The two of you start again, side by side.`);
  for(const k of p.kids||[])if(!k.dead&&!(f.who?f.who.includes('kid:'+p.kids.indexOf(k)):f.w==='kids'))k.thinkDead=1;
  if(f.who){for(const [i,s] of (p.sibs||[]).entries())if(!s.dead&&!f.who.includes('sib:'+i))s.thinkDead=1;for(const k of ['mom','dad'])if(p[k]&&!p[k].dead&&!f.who.includes(k))p[k].thinkDead=1;
   const told=f.who.filter(x=>x!=='partner').length;if(told)t.push(told===1?'One person who loves you knows the truth, and keeps your secret.':`${told} people who love you know the truth, and keep your secret.`)}
  if(f.l==='money')p.coins=Math.floor(p.coins/4);else p.coins=Math.floor(p.coins*.7);
  if(p.biz&&typeof bizVal==='function'){const v=bizVal(),bn=p.biz.n;bump('coins',v);log(`Sold ${bn} for ${v} coins before your "death".`);p.biz=null;p.llBiz=(p.llBiz||0)+1;
   if(p.llBiz>=2){gov(6*(p.llBiz-1));const fut=typeof isFut==='function'&&isFut();t.push(`You quietly sell ${bn} for ${v} coins just before you "die". `+({anc:'Traders in the market start to whisper. Why do shop owners keep selling up right before they die?',med:'A guild master notices a strange pattern: owners who sell their shops, then die a week later.',c19:'A newspaper man notices that business owners keep selling up just before they pass away. He starts digging.',c50:'A tax office clerk spots it: another business sold right before the owner died. It goes in a file.'}[p.era]||(fut?'A records program flags it: business sold, then the owner died. The same pattern, again.':'Someone online notices a pattern of businesses sold right before their owners died. The government takes notice.')))}
   else t.push(`You quietly sell ${bn} for ${v} coins just before you "die". Nobody thinks twice about it this time.`)}
  p.repu={nice:15,pop:5,trouble:0};if(p.career){log('Left your job when you disappeared.');p.career=null}
  log(`"Died" as ${old}${f.ok?'':' (the plan went messy)'}, and became ${fullName(p.name,p.last,p.nk)} in ${town}.`);
  if(f.ok&&m)m.fakeRec=(m.fakeRec||0)+1;
  t.unshift(`You arrive in ${town} as ${fullName(p.name,p.last,p.nk)}. New name, new home, new everything. Nobody here has ever seen your face.`);
  t.push('You still have all your skills and talents. Your old reputation, your old job and most of your old friends are gone. It is lonely, and it is also a fresh start.');st.llf=null;
  afterAct('A new life',t)}
});

// life summary
const _renderEndLL=renderEnd;
renderEnd=function(){_renderEndLL();const p=st.p;const dl=document.querySelector('#app .facts');if(!dl)return;
 if(p.oldNames&&p.oldNames.length)dl.insertAdjacentHTML('beforeend',`<div><dt>Other lives</dt><dd>${esc(`Faked your death ${p.oldNames.length} time${p.oldNames.length>1?'s':''}. Once known as ${p.oldNames.join(', then ')}`)}</dd></div>`);
 if(p.llHeir)dl.insertAdjacentHTML('beforeend',`<div><dt>Kept forever</dt><dd>${esc(p.llHeir)}</dd></div>`)};

function llInput(){const box=document.querySelector('#app .story');if(!box||box.querySelector('#llname'))return;const d=document.createElement('div');d.className='fld';d.style.margin='10px 0';
 d.innerHTML='<input id="llname" maxlength="20" placeholder="New first name" style="padding:8px;font-size:1em;width:60%"> <button class="ch main" id="llok" style="display:inline-block;width:auto">Use this name</button>';box.appendChild(d);
 const go=()=>{const v=(document.getElementById('llname').value||'').replace(/[<>"&]/g,'').trim();if(!v)return;act('llN',v.charAt(0).toUpperCase()+v.slice(1))};
 document.getElementById('llok').addEventListener('click',go);document.getElementById('llname').addEventListener('keydown',e=>{if(e.key==='Enter')go()});document.getElementById('llname').focus()}
