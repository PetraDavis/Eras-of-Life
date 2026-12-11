// ===== ADULT LIFE: college, careers, money
// edu: none | high | college | trade | faith | warrior | tutor. pay = coins per year. L = job titles as you get promoted.
const CAR={
 mod:[{k:'cashier',L:['cashier','head cashier','store manager'],e:'none',pay:18},{k:'cook',L:['line cook','sous chef','head chef'],e:'none',pay:20},{k:'driver',L:['delivery driver','route lead','dispatch manager'],e:'none',pay:22,lic:1},{k:'elec',L:['apprentice electrician','electrician','master electrician'],e:'high',pay:32},{k:'police',L:['police officer','detective','police captain'],e:'high',pay:36,t:'sport'},{k:'nurse',L:['nurse','head nurse','nursing director'],e:'college',m:'nursing',pay:45},{k:'teach',L:['teacher','senior teacher','principal'],e:'college',m:'education',pay:40},{k:'eng',L:['junior engineer','engineer','chief engineer'],e:'college',m:'engineering',pay:60},{k:'doc',L:['resident doctor','doctor','chief surgeon'],e:'college',m:'medicine',pay:85},{k:'law',L:['junior lawyer','lawyer','partner at the firm'],e:'college',m:'law',pay:80},{k:'game',L:['junior game designer','game designer','creative director'],e:'college',m:'computer science',pay:55,t:'build'},{k:'art',L:['struggling artist','working artist','famous artist'],e:'none',pay:12,t:'art',big:1},{k:'music',L:['street musician','touring musician','music star'],e:'none',pay:12,t:'music',big:1},{k:'actor',L:['background actor','TV actor','movie star'],e:'none',pay:12,t:'stage',big:1},{k:'resell',L:['sneaker reseller','knockoff seller','knockoff boss'],e:'none',pay:30,risky:1}],
 c50:[{k:'factory',L:['factory worker','shift foreman','plant manager'],e:'none',pay:16},{k:'farm',L:['farmhand','farm manager','farm owner'],e:'none',pay:14},{k:'mech',L:['mechanic','head mechanic','garage owner'],e:'high',pay:24,t:'build'},{k:'sec',L:['secretary','office manager','executive assistant'],e:'high',pay:22},{k:'sales',L:['door-to-door salesman','sales manager','regional director'],e:'high',pay:26,t:'stage'},{k:'police',L:['police officer','detective','police chief'],e:'high',pay:26,t:'sport'},{k:'teach',L:['teacher','senior teacher','principal'],e:'college',m:'education',pay:30},{k:'nurse',L:['nurse','head nurse','matron'],e:'college',m:'nursing',pay:28},{k:'eng',L:['engineer','senior engineer','chief engineer'],e:'college',m:'engineering',pay:48},{k:'doc',L:['young doctor','doctor','chief of medicine'],e:'college',m:'medicine',pay:75},{k:'law',L:['junior lawyer','lawyer','judge'],e:'college',m:'law',pay:65},{k:'actor',L:['extra in the movies','TV actor','movie star'],e:'none',pay:10,t:'stage',big:1},{k:'music',L:['club singer','recording artist','rock and roll star'],e:'none',pay:10,t:'music',big:1},{k:'numbers',L:['numbers runner','bookie','gang boss'],e:'none',pay:30,risky:1}],
 c19:[{k:'farm',L:['farmhand','tenant farmer','farm owner'],e:'none',pay:10},{k:'mill',L:['mill worker','overseer','mill manager'],e:'none',pay:12},{k:'rail',L:['railroad worker','conductor','station master'],e:'none',pay:14},{k:'clerk',L:['store clerk','head clerk','shop owner'],e:'high',pay:16},{k:'teach',L:['schoolteacher','head teacher','school superintendent'],e:'high',pay:16},{k:'tele',L:['telegraph operator','chief operator','telegraph office manager'],e:'high',pay:20},{k:'news',L:['newspaper reporter','editor','newspaper owner'],e:'high',pay:18,t:'words'},{k:'doc',L:['young doctor','doctor','famous surgeon'],e:'college',m:'medicine',pay:45},{k:'law',L:['law clerk','lawyer','judge'],e:'college',m:'law',pay:40},{k:'trade',L:['journeyman {t}','master {t}','owner of a {t} workshop'],e:'trade',pay:22},{k:'soldier',L:['private','sergeant','captain'],e:'none',pay:14,t:'sport'},{k:'cards',L:['riverboat card player','gambling hall dealer','gambling hall owner'],e:'none',pay:28,risky:1}],
 med:[{k:'farm',L:['peasant farmer','free farmer','village reeve'],e:'none',pay:6},{k:'serv',L:['servant','head servant','steward of the manor'],e:'none',pay:7},{k:'trade',L:['journeyman {t}','master {t}','guild master'],e:'trade',pay:16},{k:'soldier',L:['foot soldier','sergeant at arms','captain of the guard'],e:'none',pay:10,t:'sport'},{k:'knight',L:['squire','knight','lord'],e:'warrior',rich:1,pay:30},{k:'priest',L:['novice','priest','abbot'],e:'faith',pay:12},{k:'scholar',L:['scribe','scholar','royal advisor'],e:'tutor',pay:20,t:'words'},{k:'merchant',L:['peddler','merchant','wealthy trader'],e:'none',pay:15,coin:20},{k:'minstrel',L:['wandering minstrel','court minstrel','famous bard'],e:'none',pay:8,t:'music',big:1},{k:'smuggle',L:['smuggler','smuggling captain','king of the smugglers'],e:'none',pay:22,risky:1}],
 anc:[{k:'farm',L:['farmer','farm owner','great landowner'],e:'none',pay:6},{k:'fish',L:['fisher','boat owner','fleet owner'],e:'none',pay:7},{k:'trade',L:['craftsperson ({t})','master {t}','workshop owner'],e:'trade',pay:14},{k:'soldier',L:['soldier','officer','general'],e:'warrior',pay:12,t:'sport'},{k:'scribe',L:['scribe','chief scribe','royal official'],e:'tutor',pay:18,t:'words'},{k:'priest',L:['temple helper','priest','high priest'],e:'faith',pay:12},{k:'merchant',L:['market trader','merchant','wealthy merchant'],e:'none',pay:14,coin:15},{k:'athlete',L:['athlete','champion','legendary champion'],e:'none',pay:10,t:'sport',big:1},{k:'thief',L:['pickpocket','master thief','leader of a thieves\' gang'],e:'none',pay:20,risky:1}]
};
const CLANCAR=[{k:'farm',L:['farmer','herd owner','keeper of the clan\'s cattle'],e:'none',pay:6},{k:'warrior',L:['young warrior','champion','war leader'],e:'warrior',pay:12},{k:'smith',L:['smith','master smith','famous smith'],e:'trade',pay:14},{k:'bard',L:['young bard','bard','chief bard'],e:'faith',pay:12,t:'words'},{k:'druid',L:['healer','wise one','chief druid'],e:'faith',pay:14},{k:'trader',L:['trader','merchant','rich trader'],e:'none',pay:12,coin:15},{k:'raider',L:['cattle raider','raid leader','feared raider'],e:'none',pay:18,risky:1}];
const careers=()=>cty().clan?CLANCAR:CAR[st.p.era];
const MAJORS={mod:['medicine','law','engineering','education','nursing','computer science','art'],c50:['medicine','law','engineering','education','nursing','English'],c19:['medicine','law','literature'],med:['law','medicine','theology'],anc:['philosophy','mathematics','medicine']};
const UNI={mod:'college',c50:'college',c19:'university',med:'the university',anc:'the academy'};
const TUITION={mod:24,c50:12,c19:14,med:16,anc:12};
const RENT={mod:[['a tiny shared apartment',6],['a small apartment of your own',12],['a nice house',24],['a big house with a yard',40]],c50:[['a rented room',4],['a small apartment',8],['a house in the suburbs',16],['a big house with a pool',30]],c19:[['a rented room in a boarding house',3],['a small rowhouse',6],['a tidy house with a parlor',12],['a mansion',26]],med:[['a corner of someone else\'s cottage',2],['a small cottage',4],['a stone house in town',9],['a manor house',22]],anc:[['a corner of a relative\'s house',2],['a small mud-brick house',4],['a house with a courtyard',9],['a grand villa',22]]};
function title(c,l){if(c.royal)return royalJob(l);return c.L[Math.min(l,2)].replace('{t}',st.p.trade||'craft')}
function hasEdu(c){const p=st.p,e=p.edu2||[];if(c.e==='none')return true;if(c.e==='high')return e.includes('high')||e.includes('college');if(c.e==='college')return e.includes('college')&&(!c.m||p.major===c.m);return e.includes(c.e)}
const job=()=>st.p.career;
function jobPay(){const j=job();if(!j)return 0;const c=careers().find(x=>x.k===j.k);return Math.round((c?c.pay:10)*[1,1.6,2.6][j.lvl]*(j.raise||1))}
// ===== adult acts
function adultActs(){
 const p=st.p,o=[],e=p.era;
 if(p.college){o.push({t:'Go to lectures',s:`Study ${p.major}`,a:'ado',d:'lect'},{t:'Campus life',s:'Parties, clubs, new friends',a:'ado',d:'campus'})}
 if(job())o.push({t:`Work hard as a ${title(careers().find(x=>x.k===job().k),job().lvl)}`,s:`Impress your boss. Work ${job().perf}`,a:'ado',d:'work'});
 if(!p.college)o.push({t:job()?'Look for a different job':'Look for a job',s:'Job listings and interviews',a:'jobBoard'});
 if(known().length)o.push({t:'See a friend',s:'Friendships fade if ignored',a:'friendMenu'});
 if(typeof loveActs==='function')o.push(...loveActs());
 o.push({t:'Go out',s:{anc:'The market and the feasts',med:'The tavern and the market',c19:'The dance hall and main street',c50:'The diner and the dance hall',mod:'Bars, cafes and parties'}[e],a:'ado',d:'out'});
 o.push({t:'Visit your parents',s:'Family bond',a:'ado',d:'parents'});
 o.push({t:'Practice a hobby',s:'Grow your talents',a:'hobbyMenu'});
 o.push({t:'Exercise',s:'Health and looks',a:'ado',d:'gym'});
 o.push({t:'Take care of your looks',s:'Look your best',a:'groom'});
 if(REL[p.rel].p)o.push({t:`Go to the ${REL[p.rel].p}`,s:'Calm and community',a:'do',d:'worship'});
 o.push({t:'Your home and money',s:`${p.home?p.home.n:'Living with your parents'}`,a:'homeMenu'});
 if(p.coins>0)o.push({t:'Spend your coins',s:`You have ${p.coins}. No energy needed`,a:'shop'});
 o.push({t:'Rest',s:'Health and happiness',a:'do',d:'rest'});
 return o;
}
Object.assign(A,{
 ado(k){const p=st.p,e=p.era;let t=[],meet=null;st.energy--;
  if(k==='lect'){bump('smarts',ri(1,3));p.cgr=cl((p.cgr||70)+ri(1,4));t.push(R(['A professor talks so fast you fill twelve pages of notes.','You spend all night in the library and finally understand it.','You give a presentation. Your hands shake, but you nail it.']));if(pr(.2)&&st.npcs.length<npcCap())meet=makeNPC('school')}
  if(k==='campus'){bump('happy',5);rbump('pop',2);t.push(R(e==='mod'||e==='c50'?['You go to a huge party and dance until 2 in the morning.','You join a club and stay up debating the meaning of life.','You and your roommate order food at midnight and talk for hours.']:['You and the other students argue about big ideas in a tavern.','You explore the old city with your fellow students.']));if(pr(.35)&&st.npcs.length<npcCap())meet=makeNPC('school')}
  if(k==='work'){const j=job();j.perf=cl(j.perf+ri(4,9));bump('health',-2);bump('happy',-1);t.push(R(['You stay late and finish everything on your list.','You take on an extra project nobody else wanted.','You fix a problem that was driving everyone crazy.']),`Your boss notices. Work reputation: ${j.perf}.`);if(pr(.2)&&st.npcs.length<npcCap()){meet=makeNPC('work');meet.kind='work';meet.age=st.age+ri(-4,8)}}
  if(k==='out'){bump('happy',5);bump('coins',-Math.min(p.coins,ri(1,3)));t.push(R(['You meet friends of friends and stay out late.','You try a new place in town. The food is amazing.','There is live music, and you dance like nobody is watching.']));if(pr(.4)&&st.npcs.length<npcCap()){meet=makeNPC('teen');meet.age=st.age+ri(-3,3)}}
  if(k==='parents'){bump('fam',6);const par=R(alivePar());t.push(par?R([`${par.n} makes your favorite meal and asks a million questions about your life.`,`You and ${par.n} go for a long walk and talk about everything.`,`${par.n} shows you old pictures of you as a baby. Embarrassing, but sweet.`]):'You visit the family home. It is full of memories.')}
  if(k==='gym'){bump('health',ri(2,4));if(pr(.5))bump('looks',1);bump('happy',1);t.push(R({anc:['You run, swim and wrestle until you are exhausted.'],med:['You chop wood and walk for miles.'],c19:['You go for a long brisk walk every morning.'],c50:['You join a bowling league and walk everywhere.'],mod:['You go to the gym and feel the burn.','You go for a run in the park.']}[e]))}
  const H={lect:'At lectures',campus:'Campus life',work:'At work',out:'Going out',parents:'Visiting your parents',gym:'Exercise'}[k];
  if(meet){meetScene(meet,t,'menu');return}
  afterAct(H,t)},
 jobBoard(){const p=st.p,L=careers().filter(c=>(!c.royal||p.royal)&&!(p.royal&&['farm','serv','smuggle'].includes(c.k))&&hasEdu(c)&&(!c.rich||p.cls==='rich')&&(!c.lic||p.license||p.era!=='mod')&&(!job()||c.k!==job().k));
  const show=[...L].sort(()=>Math.random()-.5).slice(0,5);
  const all=careers().filter(c=>!hasEdu(c));
  scene('Looking for work',[`You look for jobs ${{anc:'around the market and the temples',med:'by asking around town and at the guild halls',c19:'in the newspaper and on shop windows',c50:'in the newspaper want ads',mod:'online and on bulletin boards'}[p.era]}.`,all.length?`Some jobs need more education: ${all.slice(0,4).map(c=>title(c,0)).join(', ')}.`:''].filter(Boolean),
   [...show.map(c=>({t:cap(title(c,0)),s:`${c.pay} coins a year${c.risky?', risky: could mean jail':''}${c.big?', needs talent':''}`,a:'aiv1',d:c.k})),{t:'Back',s:'Not now',a:'menu'}])},
 aiv1(k){st.energy--;const p=st.p,c=careers().find(x=>x.k===k);
  if(['anc','med'].includes(p.era)&&!c.risky&&(c.e==='trade'||c.e==='faith'||c.k==='serv'||c.k==='farm'||c.k==='fish')){A.hire(k,['In these times, jobs often come through family and who you know. Your family puts in a good word for you.']);return}
  st.iv={k,o:.5+(lk()-50)*(LOOKW[p.era]||1)/220+(p.stats.smarts-50)/250+(c.t?(talent(c.t)-50)/150:0)+(c.e==='none'?.15:0)-(c.big?.15:0)};
  scene('Job interview',[`You get an interview for a job as a ${title(c,0)}. What will you wear?`],[{t:'Your best clothes',s:own('clothes')?'Sharp':'The best you have',a:'aiv2',d:'best'},{t:'Neat and simple',s:'Safe',a:'aiv2',d:'simple'},{t:'Something bold',s:'Stand out',a:'aiv2',d:'bold'}])},
 aiv2(k){st.iv.o+={best:own('clothes')?.12:.06,simple:.04,bold:pr(.5)?.12:-.1}[k];const c=careers().find(x=>x.k===st.iv.k);
  scene('Job interview',[`The interviewer leans back. "${R(['Tell me about a time you solved a hard problem.','Why do you want to work here?','What is your biggest weakness?','Where do you see yourself in five years?'])}"`],[{t:'Be honest',s:'Tell the truth',a:'aiv3',d:'hon'},{t:'Be confident',s:'Sell yourself',a:'aiv3',d:'conf'},{t:'Be funny',s:'Break the ice',a:'aiv3',d:'fun'},{t:'Stretch the truth',s:'A fib',a:'aiv3',d:'fib'}])},
 aiv3(k){const p=st.p,iv=st.iv,t=[];
  if(k==='hon'){iv.o+=.08;t.push('They nod. "Thank you for being straight with me."')}
  if(k==='conf'){if(p.stats.smarts>=55||p.repu.pop>=50){iv.o+=.14;t.push('You can see them getting impressed.')}else{iv.o-=.05;t.push('They look doubtful. Maybe too much.')}}
  if(k==='fun'){if(talent('stage')>=50||pr(.4)){iv.o+=.1;t.push('They laugh out loud. The mood lightens.')}else{iv.o-=.08;t.push('They do not laugh. Long silence.')}}
  if(k==='fib'){if(pr(.5)){iv.o+=.14;t.push('They seem impressed. You hope they never check.')}else{iv.o-=.25;t.push('"Interesting. I will be calling your references." Uh oh.')}}
  const kk=iv.k;st.iv=null;if(pr(iv.o)){A.hire(kk,t);return}bump('happy',-4);t.push('A few days later: "We went with someone else." You can keep looking.');afterAct('Job interview',t)},
 hire(k,t){const p=st.p,c=careers().find(x=>x.k===k);if(job())log(`Left the job as a ${title(careers().find(x=>x.k===job().k)||c,job().lvl)}.`);p.career={k,lvl:0,perf:40,yrs:0};p.job=null;log(`Started work as a ${title(c,0)}.`);D.push(['New job!',true]);bump('happy',5);
  const boss=makeBoss();t.push(`You got the job! You are now a ${title(c,0)}, earning ${c.pay} coins a year.`,`Your boss is ${boss}.`);
  const old=known().find(n=>n.meter>=20&&pr(.3));if(old)t.push(`On your first day, you spot a familiar face: ${old.n}! You used to know each other years ago. Now you are coworkers.`,say(old,'greet'));
  afterAct('A new job',t)}
});
function makeBoss(){const p=st.p;const b={pers:R(PERSK),n:R(NAMES[p.nk][pr(.5)?'g':'b'])};p.boss=b;return `${b.n}, who seems ${PERS[b.pers]}`}
const alivePar=()=>[st.p.mom,st.p.dad].filter(x=>!x.dead);
// ===== college decision at 18
Object.assign(A,{
 adultStart(){const p=st.p;st.adult=1;st.adult2=1;if(p.date&&npc(p.date)){p.partner=p.date;p.rs='dating';p.date=null}st.scr='play';st.season=0;p.edu2=[];if(p.edu==='high')p.edu2.push('high');if(p.path&&p.path!=='school'&&p.path!=='work')p.edu2.push(p.path);if(p.path==='school'&&!p.edu)p.edu2.push('high');
  const e=p.era,t=[`You are eighteen. An adult! ${p.mom.n} says you look all grown up.`];const o=[];
  const uni=(e==='mod'||e==='c50')?p.path==='school':e==='c19'?p.path==='school'&&(p.cls!=='poor'||(p.gr||0)>=88):(p.cls==='rich'||p.mentor)&&(p.path==='tutor'||p.path==='faith'||p.stype==='tutor');
  if(uni&&!cty().clan){const fee=TUITION[e];const pay=p.cls==='rich'||(p.cls==='comfortable'&&e!=='mod');t.push(`You could go to ${UNI[e]}. It costs about ${fee} coins a year. ${pay?'Your family can afford it.':'Your family cannot afford that.'}`);
   if(pay)o.push({t:`Go to ${UNI[e]}`,s:'Your family pays',a:'uniGo',d:'fam'});
   else{if((p.gr||0)>=88||p.mentor)o.push({t:'Apply for a scholarship',s:'Your grades might be enough',a:'uniGo',d:'schol'});if(e==='mod'||e==='c50')o.push({t:'Take out student loans',s:`Debt of about ${fee*4} coins`,a:'uniGo',d:'loan'});o.push({t:'Work for a year and save up',s:'Go later',a:'uniGo',d:'save'})}}
  else t.push(e==='anc'||e==='med'?'In these times, almost nobody goes to school as an adult. It is time to find your place in the world.':'Your path leads straight into work.');
  o.push({t:'Start working',s:'Find a job',a:'uniGo',d:'work'});scene('Grown up',t,o)},
 uniGo(k){const p=st.p,t=[];
  if(k==='work'||k==='save'){if(k==='save'){p.saveUni=1;t.push('You decide to work and save up first. College can wait a year or two.')}else t.push('You decide to start working right away.');log(k==='save'?'Worked to save up for college.':'Started adult life by going to work.');
   const auto=careers().find(c=>c.e==='trade'&&p.trade)||careers().find(c=>c.e===p.path&&c.e!=='none'&&(!c.rich||p.cls==='rich'));if(auto){A.hire(auto.k,t);return}
   scene('Grown up',t,[{t:'Look for a job',s:'See what is out there',a:'jobBoard'}]);st.energy=maxE();return}
  if(k==='schol'){const ch=((p.gr||70)-70)/30+(p.mentor?.3:0);if(!pr(ch)){t.push('You wait for weeks. Then a letter: no scholarship this time. You could work and save, then try again.');p.saveUni=1;scene('Scholarship',t,[{t:'Look for a job',s:'Work and save',a:'jobBoard'}]);st.energy=maxE();return}t.push('A letter arrives. You got a scholarship! Your family screams with joy.');log('Won a scholarship.')}
  if(k==='loan'){p.debt=(p.debt||0)+TUITION[p.era]*4;t.push(`You sign the loan papers. You will owe ${p.debt} coins, but you are going.`)}
  if(k==='fam')t.push('Your family is proud to send you.');
  A.majorPick(t)},
 majorPick(t){scene('Choose your subject',[...(t||[]),'What will you study?'],MAJORS[st.p.era].map(m=>({t:cap(m),s:{medicine:'Become a doctor',law:'Become a lawyer',engineering:'Build things',education:'Become a teacher',nursing:'Become a nurse','computer science':'Code and games',art:'Make art',English:'Words and writing',literature:'Books and writing',theology:'Faith and philosophy',philosophy:'Big questions',mathematics:'Numbers and stars'}[m]||'',a:'majorSet',d:m})))},
 majorSet(m){const p=st.p;p.college=1;p.major=m;p.cyr=0;p.cgr=cl(p.stats.smarts+10);p.saveUni=0;log(`Started at ${UNI[p.era]}, studying ${m}.`);
  if(st.npcs.length<npcCap()){const n=makeNPC('school');n.age=st.age;meetScene(n,[`You move in at ${UNI[p.era]}. Your roommate is already unpacking.`],'menu');st.energy=maxE();return}
  st.energy=maxE();menu([`You start at ${UNI[p.era]}.`])}
});
// ===== yearly money and career (called from yearExtras when adult)
function adultYear(t){const p=st.p;
 if(p.college){p.cyr++;if(p.cyr>=4){p.college=0;p.edu2.push('college');log(`Graduated from ${UNI[p.era]} in ${p.major}.`);t.push(`You graduate from ${UNI[p.era]}! Your family cheers as you get your diploma in ${p.major}.`)}else if(p.cls!=='rich'&&!p.debt&&p.cls==='poor'){}}
 const j=job();if(j){j.yrs++;const pay=jobPay();p.coins+=pay;t.push(`You earned ${pay} coins this year.`);
  const c=careers().find(x=>x.k===j.k);
  if(c&&c.risky&&pr(.18)){t.push(`Then the law catches up with you. You are arrested for your work as a ${title(c,j.lvl)}! You spend months in jail and lose your job.`);p.career=null;p.jail=(p.jail||0)+1;bump('happy',-12);bump('fam',-10);rbump('trouble',15);log('Went to jail.');}
  else if(j.perf>=68&&j.lvl<2&&pr(.65)){j.lvl++;j.perf=45;log(`Promoted to ${title(c,j.lvl)}.`);t.push(`Big news: you are promoted to ${title(c,j.lvl)}!`);D.push(['Promoted!',true]);bump('happy',8)}
  else if(j.perf<=15&&!c.royal&&pr(.5)){t.push('Your boss calls you in. You are let go. It is a hard blow.');log(`Lost the job as a ${title(c,j.lvl)}.`);p.career=null;bump('happy',-8)}
  else if(j)j.perf=cl(j.perf-ri(3,7))}
 if(p.saveUni&&p.coins>=TUITION[p.era]*2&&!p.college)t.push(`You have saved ${p.coins} coins. That might be enough to start ${UNI[p.era]}. Look for the option in your home and money menu.`);
 const h=p.home;let cost=h?h.c:0;if(p.college&&p.cls!=='rich')cost+=Math.round(TUITION[p.era]/2);
 if(cost){p.coins-=cost;t.push(`You paid ${cost} coins for ${h?'rent':'school costs'}${h&&p.college?' and school':''}.`)}
 if(p.debt&&p.coins>0&&!p.college){const pay=Math.min(p.debt,Math.max(2,Math.round(p.debt/8)),p.coins);p.debt-=pay;p.coins-=pay;t.push(pay?`You paid ${pay} coins toward your debt. ${p.debt?`${p.debt} left.`:'Your debt is paid off!'}`:'')}
 if(p.coins<0){p.debt=(p.debt||0)-p.coins;p.coins=0;bump('happy',-5);t.push(`You could not pay all your bills. You now owe ${p.debt} coins.`)}
 if(p.debt>Math.max(30,jobPay()*2)&&p.home&&p.home.i>0){const [n,c]=RENT[p.era][0];p.home={n,c,i:0};bump('happy',-6);log('Had to move somewhere cheaper because of debt.');t.push(`Your debts have grown too big. You have to give up your home and move into ${n}.`)}
 // class follows money as an adult
 const inc=jobPay(),w=p.coins+inc*2-(p.debt||0);const base={mod:[20,60,150],c50:[15,45,120],c19:[10,30,90],med:[6,20,70],anc:[6,20,70]}[p.era];const nc=w>=base[2]?'rich':w>=base[1]?'comfortable':w>=base[0]?'working':'poor';
 if(nc!==p.cls&&st.age>=20&&!p.royal){const up=CLS.indexOf(nc)>CLS.indexOf(p.cls);p.cls=CLS[CLS.indexOf(p.cls)+(up?1:-1)];t.push(up?`Your money is growing. People now see you as ${CLSL[p.cls].toLowerCase()}.`:`Money is tight. You are now ${CLSL[p.cls].toLowerCase()}.`)}
}
Object.assign(A,{
 homeMenu(){const p=st.p,R2=RENT[p.era],c=[];const lvl=p.home?p.home.i:-1;
  R2.forEach(([n,cost],i)=>{if(i===lvl)return;const ok=i===0||p.coins+jobPay()>=cost*1.5;c.push({t:cap(n),s:`${cost} coins a year${ok?'':', you cannot afford it yet'}`,a:ok?'homeSet':'homeMenu',d:i})});
  if(p.home&&alivePar().length)c.push({t:'Move back home with your parents',s:'Free, but less freedom',a:'homeSet',d:-1});
  if(p.saveUni&&!p.college&&p.coins>=TUITION[p.era]*2)c.push({t:`Go to ${UNI[p.era]} now`,s:'You saved enough',a:'majorPick'});
  c.push({t:'Back',s:'Never mind',a:'menu'});
  scene('Home and money',[`You have ${p.coins} coins${p.debt?` and owe ${p.debt}`:''}. ${job()?`You earn about ${jobPay()} coins a year.`:'You do not have a job right now.'}`,p.home?`You live in ${p.home.n}.`:'You live with your parents.'],c)},
 homeSet(i){const p=st.p;if(i<0){p.home=null;bump('fam',3);bump('happy',-2);afterMenuText('Home and money',['You move back into your old room. Your parent hugs you, then gives you a list of chores.']);return}
  const [n,c]=RENT[p.era][i];p.home={n,c,i};log(`Moved into ${n}.`);bump('happy',i>=2?6:3);if(i>=2)rbump('pop',2);afterMenuText('A new home',[`You move into ${n}. It costs ${c} coins a year.`,i===0?'It is cramped, but it is yours. Sort of.':i>=3?'You walk through every room twice. It does not feel real.':'You hang up pictures and it starts to feel like home.'])}
});
function afterMenuText(h,t){scene(h,t,actList(),`${st.energy} energy left this ${per()}.`)}
