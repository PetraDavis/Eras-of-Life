// ===== CRIME AND JUSTICE (non-violent only). p.jailT = turns left in jail, p.record = convictions.
const JAILN=()=>({anc:'the prison cells under the city',med:'the town jail',c19:'the county jail',c50:'prison',mod:'prison'}[st.p.era]);
const JUDGE=()=>({anc:'the magistrate',med:'the lord\'s court',c19:'the judge',c50:'the judge',mod:'the judge'}[st.p.era]);
const LAWYER=()=>({anc:'Pay a speaker to argue for you',med:'Pay a clever advocate',c19:'Hire a lawyer',c50:'Hire a lawyer',mod:'Hire a lawyer'}[st.p.era]);
const CRIMES={pick:{n:{anc:'Pickpocket at the market',med:'Pickpocket at the fair',c19:'Pickpocket on a busy street',c50:'Shoplift from a big store',mod:'Shoplift from a big store'},g:[2,5],c:.25,sev:1},
 cards:{n:{anc:'Cheat at dice',med:'Cheat at dice in the tavern',c19:'Cheat at cards',c50:'Cheat at cards',mod:'Run a rigged card game'},g:[4,8],c:.3,sev:1},
 smug:{n:{anc:'Smuggle goods past the tax collectors',med:'Smuggle goods past the toll gate',c19:'Smuggle goods off the docks',c50:'Sell stolen goods',mod:'Sell knockoff goods'},g:[8,15],c:.35,sev:2},
 forge:{n:{anc:'Forge a seal on a contract',med:'Forge a lord\'s letter',c19:'Run a con on rich folks',c50:'Forge checks',mod:'Run an online scam'},g:[12,22],c:.4,sev:3}};
const inJail=()=>(st.p.jailT||0)>0;
const _adultActsC=adultActs;
adultActs=function(){const p=st.p;if(inJail())return jailActs();const o=_adultActsC();if(!p.ruler&&st.age>=18){const i=o.findIndex(x=>x.a==='do'&&x.d==='rest');o.splice(i<0?o.length:i,0,{t:'Do something shady',s:'Easy coins, real risk',a:'crimeMenu'})}
 const j=job();if(j&&['police','detect'].includes(j.k))o.unshift({t:'Work on a case',s:'Solve a mystery',a:'caseStart'});return o};
function jailActs(){const p=st.p;return[{t:'Work in the jail kitchen',s:'Earn a coin or two',a:'jdo',d:'work'},{t:'Read every book you can find',s:'Smarts',a:'jdo',d:'read'},{t:'Make a friend inside',s:'Everyone has a story',a:'jdo',d:'friend'},{t:'Write letters home',s:'Family',a:'jdo',d:'letter'},{t:'Keep your head down',s:'Good behavior might get you out early',a:'jdo',d:'behave'}]}
Object.assign(A,{
 crimeMenu(){const p=st.p,e=p.era;scene('Something shady',['You know a few ways to make quick coins. None of them are legal. Getting caught means court, and maybe jail.'],[...Object.entries(CRIMES).map(([k,c])=>({t:c.n[e],s:`${c.g[0]} to ${c.g[1]} coins, ${c.sev===1?'small':c.sev===2?'medium':'big'} risk`,a:'crime',d:k})),{t:'Never mind',s:'Stay honest',a:'menu'}])},
 crime(k){const p=st.p,c=CRIMES[k],t=[];st.energy--;const catchP=c.c-(stat('smarts')-50)/400+(p.record||0)*.05;
  if(!pr(catchP)){const g=ri(...c.g);bump('coins',g);rbump('trouble',3);p.crimes=(p.crimes||0)+1;if(pr(.5))bump('happy',-2);t.push(`It works. You walk away with ${g} coins and a pounding heart.`,R(['Nobody saw. You think.','You cannot stop looking over your shoulder for days.']));afterAct('Something shady',t);return}
  log('Got arrested.');bump('happy',-6);bump('fam',-6);rbump('trouble',6);
  scene('Arrested!',[{anc:'A city guard grabs your arm. "You are coming with me."',med:'The town watch catches you red-handed and drags you off.',c19:'A constable blows his whistle and grabs your collar.',c50:'A police officer taps you on the shoulder. "Come with me, please."',mod:'Two police officers are waiting for you outside. "You are under arrest."'}[p.era],`You will have to face ${JUDGE()}.`],[{t:'Face the court',s:'Your trial',a:'court',d:c.sev}])},
 court(sev,innocent){const p=st.p,f=bestFriend(),fee=sev*4;st.cs={sev,inn:!!innocent};
  const o=[{t:LAWYER(),s:`${fee} coins${p.coins<fee?', not enough':''}`,a:p.coins>=fee?'verdict':'court2',d:'law'},{t:'Defend yourself',s:'Use your wits',a:'verdict',d:'self'}];
  if(f)o.push({t:`Ask ${f.first} to speak for you`,s:'A friend who knows you',a:'verdict',d:'friend'});
  if(!innocent)o.push({t:'Plead guilty',s:'A lighter punishment',a:'verdict',d:'guilty'});
  scene('In court',[`You stand before ${JUDGE()}. ${R(['The room is packed.','Your family sits in the back, looking worried.','Your knees are shaking.'])}`,innocent?'You know you did not do it. Now you have to prove it.':'The evidence against you is strong.'],o)},
 court2(){A.court(st.cs.sev,st.cs.inn)},
 verdict(d){const p=st.p,{sev,inn}=st.cs,f=bestFriend(),t=[];let ch;
  if(d==='law'){bump('coins',-sev*4);ch=inn?.85:.5}else if(d==='self')ch=(stat('smarts')-30)/120+(inn?.35:0);else if(d==='friend')ch=.25+(f?f.meter:0)/300+(inn?.35:0);else ch=-1;
  if(d!=='guilty'&&pr(ch)){bump('happy',8);log('Found not guilty in court.');t.push(d==='friend'&&f?`${f.first} stands up and speaks so well about you that the whole room goes quiet.`:d==='law'?'Your lawyer pokes holes in every bit of evidence.':'You speak clearly and calmly. It works.',`"Not guilty!" You walk out free.${inn?' The real culprit is found a week later.':' You got very lucky.'}`);if(d==='friend'&&f)fbump(f,8);afterAct('Not guilty!',t);return}
  p.record=(p.record||0)+1;const yrs=d==='guilty'?sev-1:sev;
  if(yrs<=0){const fine=Math.min(p.coins,6);bump('coins',-fine);t.push(`Guilty. ${JUDGE()==='the lord\'s court'?'You are put in the stocks for a day while people throw rotten vegetables, and you pay':'You have to pay'} a fine of ${fine} coins.`);log('Was found guilty and fined.');afterAct('Guilty',t);return}
  p.jailT=yrs*(st.yearly?1:4);if(job()&&!job().k.startsWith('royal')){t.push('You lose your job.');p.career=null}
  const sp=partner();if(sp&&p.rs){sp.rom=cl((sp.rom||50)-15);if(p.rs==='dating'&&pr(.4)){t.push(`${sp.first} cannot handle it and ends things with you.`);p.partner=null;p.rs=null}else t.push(`${sp.first} promises to wait for you.`)}
  log(`Sent to ${JAILN()} for ${yrs} year${yrs>1?'s':''}.`);t.unshift(`Guilty. You are sentenced to ${yrs} year${yrs>1?'s':''} in ${JAILN()}.${inn?' You did not even do it. It is so unfair.':''}`);
  bump('happy',-10);st.energy=0;scene('Guilty',t,[{t:'Begin your sentence',s:'Time to face it',a:'endS',m:1}])},
 jdo(k){const p=st.p,t=[];st.energy--;
  if(k==='work'){bump('coins',1);bump('health',-1);t.push(R(['You peel about a thousand potatoes.','You scrub pots until your hands are wrinkly.']))}
  if(k==='read'){bump('smarts',2);skill('words',1);t.push(R(['You read a thick history book cover to cover.','You learn more in here than you ever did in school.']))}
  if(k==='letter'){bump('fam',5);t.push('You write long letters home. The replies keep you going.')}
  if(k==='behave'){rbump('trouble',-3);if(pr(.3)&&p.jailT>1){p.jailT--;t.push('The guards notice your good behavior. Your time is cut short a little!')}else t.push('You keep out of trouble. The days are long.')}
  if(k==='friend'){if(st.npcs.length<npcCap()+3){const n=makeNPC('neighbor');n.kind='jail';n.age=st.age+ri(-10,10);n.cls=R(['poor','working']);meetScene(n,[`In the yard you get talking to ${n.n}, who is in for ${R(['stealing bread','unpaid debts','a mix-up nobody believes','a prank that went way too far'])}.`],'menu');return}t.push('You play cards with the others. It passes the time.')}
  afterAct(`In ${JAILN()}`,t)},
 caseStart(){const p=st.p,e=p.era,S=CASEJ[e],what=R(CASEW[e]);const sus=[...S].sort(()=>Math.random()-.5).slice(0,3);const ans=R([0,1,2]);
  const names=sus.map(()=>{const g=pr(.5)?'girl':'boy';return R(NAMES[p.nk][g==='girl'?'g':'b'])});st.cz={what,sus,ans,names,more:0};
  scene('A new case',[`Your case: ${what}.`,`You find a clue at the scene: ${sus[ans][0]}.`,'Three people were nearby:',...sus.map((s,i)=>`${names[i]}, the ${s[1]}.`)],[...sus.map((s,i)=>({t:`Accuse ${names[i]}`,s:`The ${s[1]}`,a:'caseEnd',d:i})),{t:'Look for more clues',s:'Take your time',a:'caseMore'}])},
 caseMore(){const z=st.cz,s=z.sus[z.ans];z.more=1;scene('More clues',[`You dig deeper. A witness remembers seeing someone who ${s[2]}.`],z.sus.map((x,i)=>({t:`Accuse ${z.names[i]}`,s:`The ${x[1]}`,a:'caseEnd',d:i})))},
 caseEnd(i){const z=st.cz,j=job(),t=[];st.energy--;
  if(+i===z.ans){if(j)j.perf=cl(j.perf+10);p2().cases=(p2().cases||0)+1;bump('happy',6);if(p2().fame!=null||pr(.3))p2().fame=cl((p2().fame||0)+2);log(`Solved a case: ${z.what}.`);t.push(`You were right! ${z.names[i]} confesses. Case closed.`,R(['Your boss shakes your hand.','The story is all over town.','Everyone wants to know how you figured it out.']))}
  else{if(j)j.perf=cl(j.perf-5);bump('happy',-3);t.push(`${z.names[i]} has a perfect alibi. You were wrong, and you have to apologize. The real culprit was ${z.names[z.ans]}, the ${z.sus[z.ans][1]}.`)}
  afterAct('Case report',t)}
});
const p2=()=>st.p;
// clue, job, extra clue
const CJ=[['muddy footprints from the fields','farmer','smelled like hay'],['flour dusted on the door handle','baker','had white powder on their sleeves'],['ink stains on the paper','scribe','had black-stained fingertips'],['curls of sawdust on the floor','carpenter','had wood shavings in their hair'],['horse hairs on the windowsill','stable hand','smelled like horses'],['fish scales on the floor','fishmonger','smelled like the docks'],['drops of colorful paint','painter','had paint on their shoes'],['a scrap of fine silk','tailor','carried a needle and thread everywhere']];
const CASEJ={anc:CJ,med:CJ,c19:[...CJ.slice(0,4),['coal dust on the safe','coal miner','had black smudges on their face'],['a train ticket stub','railroad worker','wore a railroad cap']],c50:[['grease on the doorknob','mechanic','had oil under their fingernails'],['a lipstick mark on a cup','singer at the club','was humming a jazz song'],['flour on the floor','baker','had white powder on their sleeves'],['chalk dust on the sleeve','teacher','had chalk on their jacket'],['a hair net left behind','cafeteria cook','smelled like fried food']],mod:[['a coffee cup from a fancy cafe','barista','smelled like coffee'],['a muddy bike tire track','bike courier','wore a helmet'],['a smudge of paint','art student','had paint on their shoes'],['grass clippings on the carpet','gardener','had grass stains on their knees'],['a gym towel','personal trainer','wore workout clothes']]};
const CASEW={anc:['a gold cup stolen from the temple','a merchant\'s missing goat','someone stole the town\'s grain tax','a forged seal on a contract'],med:['the lord\'s silver goblet is missing','someone stole the church\'s candlesticks','a prize horse vanished from the stable','someone forged a letter from the abbot'],
 c19:['a pocket watch stolen from the bank manager','the mayor\'s prize pie vanished','money missing from the general store','a stolen painting from the rich family on the hill'],c50:['a diamond necklace missing from a party','money stolen from the bank\'s cash drawer','the town\'s trophy disappeared','a missing jukebox from the diner'],mod:['a stolen laptop full of secrets','a famous painting missing from the museum','money vanished from a charity box','a celebrity\'s missing dog']};
// careers: detectives in older eras
CAR.anc.push({k:'detect',L:['city watchman','investigator for the magistrate','chief investigator'],e:'none',pay:9,t:'words'});
CAR.med.push({k:'detect',L:['town watchman','sheriff\'s investigator','high sheriff'],e:'none',pay:10,t:'words'});
CAR.c19.push({k:'detect',L:['constable','detective','chief inspector'],e:'none',pay:15,t:'words'});
// jail time passes with each turn
const _bsC=beginSeason;
beginSeason=function(){const p=st.p;if(p&&p.jailT>0){p.jailT--;if(p.jailT===0){log('Released from jail.');st.msg=(st.msg||[]).concat([`You are free! You walk out of ${JAILN()} and breathe the fresh air. ${R(['Your family is waiting for you.','The world looks brighter than you remember.'])}`]);bump('happy',8)}else st.msg=(st.msg||[]).concat([`You are in ${JAILN()}. ${p.jailT} ${st.yearly?'year':'season'}${p.jailT>1?'s':''} left.`])}_bsC()};
// being wrongly accused
const CRV=[{id:'cr_accused',w:2,once:0,ages:[18,80],ok:()=>!inJail(),h:'Wrongly accused',t:()=>[`Someone's ${R(['purse','prized ring','money box'])} goes missing, and they point straight at you. "It was ${st.p.name}! I saw ${st.p.g==='girl'?'her':'him'}!"`,'But you did not do it.'],
 c:()=>[['Prove it in court','The truth will win',()=>{A.court(1,1);return null}],['Find the real thief first','Detective time',()=>{if(stat('smarts')+ri(-20,25)>=60){rbump('pop',3);bump('happy',6);return['You ask around and find the real thief: a traveler who left town in a hurry. Everyone apologizes to you.']}A.court(1,1);return null}]]},
{id:'cr_record',w:2,once:0,ages:[18,80],ok:()=>(st.p.record||0)>0&&!inJail(),h:'Your past follows you',t:()=>['Someone finds out you have been in trouble with the law. Whispers follow you around town.'],
 c:()=>[['Own it','"I made mistakes. I am not that person now."',()=>{rbump('nice',2);if(pr(.5)){rbump('trouble',-4);return['Most people respect your honesty.']}return['Some people still keep their distance.']}],['Prove them wrong','Do good for the town',()=>{rbump('nice',4);rbump('trouble',-5);bump('happy',2);return['You volunteer every weekend. Slowly, people see the real you.']}]]}];
EV.push(...CRV);for(const e of CRV)EVM[e.id]=e;
