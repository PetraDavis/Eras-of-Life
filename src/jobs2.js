// ===== MORE JOBS + LONGER COLLEGE (master's, doctorate, med/law school, second major, gap year)
CAR.mod.push(
 {k:'vet',L:['vet assistant','veterinarian','animal hospital owner'],e:'college',m:'biology',pay:55},
 {k:'pilot',L:['flight trainee','airline pilot','captain'],e:'high',pay:60},
 {k:'attend',L:['flight attendant','senior flight attendant','cabin chief'],e:'high',pay:26},
 {k:'fire',L:['firefighter','fire lieutenant','fire chief'],e:'high',pay:34,t:'sport'},
 {k:'chef',L:['kitchen helper','chef','famous chef'],e:'none',pay:20,t:'art'},
 {k:'hair',L:['hair stylist','top stylist','salon owner'],e:'none',pay:18,t:'art'},
 {k:'plumb',L:['plumber\'s helper','plumber','plumbing business owner'],e:'none',pay:28},
 {k:'mech',L:['car mechanic','head mechanic','garage owner'],e:'none',pay:24,t:'build'},
 {k:'prog',L:['junior programmer','software developer','tech lead'],e:'college',m:'computer science',pay:62},
 {k:'sci',L:['lab assistant','research scientist','lead scientist'],e:'doctor',pay:65},
 {k:'arch',L:['junior architect','architect','famous architect'],e:'college',m:'architecture',pay:58,t:'art'},
 {k:'dent',L:['dental student','dentist','dental clinic owner'],e:'med',pay:75},
 {k:'pharm',L:['pharmacy tech','pharmacist','head pharmacist'],e:'college',m:'biology',pay:55},
 {k:'acct',L:['junior accountant','accountant','finance director'],e:'college',m:'business',pay:48},
 {k:'jour',L:['junior reporter','journalist','news editor'],e:'college',m:'journalism',pay:36,t:'words'},
 {k:'photo',L:['photo assistant','photographer','famous photographer'],e:'none',pay:18,t:'art',big:1},
 {k:'fashion',L:['design intern','fashion designer','fashion label owner'],e:'college',m:'art',pay:40,t:'art',big:1},
 {k:'zoo',L:['zookeeper','head zookeeper','zoo director'],e:'high',pay:22},
 {k:'ther',L:['counselor in training','therapist','clinic director'],e:'master',m:'psychology',pay:55},
 {k:'real',L:['real estate agent','top agent','real estate firm owner'],e:'high',pay:30,t:'stage'},
 {k:'stream',L:['small streamer','popular streamer','streaming legend'],e:'none',pay:10,t:'stage',big:1},
 {k:'prof',L:['assistant professor','professor','head of department'],e:'doctor',pay:58,t:'words'},
 {k:'princ',L:['vice principal','principal','school superintendent'],e:'master',m:'education',pay:52});
CAR.c50.push(
 {k:'pilot',L:['flight trainee','airline pilot','captain'],e:'high',pay:45},
 {k:'tvnews',L:['radio announcer','TV news reporter','famous news anchor'],e:'college',m:'journalism',pay:34,t:'stage'},
 {k:'lib',L:['library assistant','librarian','head librarian'],e:'college',m:'English',pay:20,t:'words'},
 {k:'sci',L:['lab assistant','scientist','lead scientist'],e:'doctor',pay:50},
 {k:'arch',L:['draftsman','architect','famous architect'],e:'college',m:'architecture',pay:45,t:'art'},
 {k:'dent',L:['dental student','dentist','dental practice owner'],e:'med',pay:55},
 {k:'hair',L:['hairdresser','top hairdresser','beauty parlor owner'],e:'none',pay:15,t:'art'},
 {k:'milk',L:['milkman','route supervisor','dairy manager'],e:'none',pay:14},
 {k:'prof',L:['instructor','professor','dean'],e:'doctor',pay:45,t:'words'});
CAR.c19.push(
 {k:'smith',L:['blacksmith\'s helper','blacksmith','master blacksmith'],e:'none',pay:14,t:'build'},
 {k:'sew',L:['seamstress or tailor','head tailor','dressmaking shop owner'],e:'none',pay:12,t:'art'},
 {k:'light',L:['lighthouse keeper','head keeper','keeper of the great light'],e:'none',pay:11},
 {k:'photo',L:['photographer\'s assistant','photographer','famous portrait photographer'],e:'none',pay:15,t:'art'},
 {k:'nurse',L:['nurse','head nurse','matron of the hospital'],e:'none',pay:12},
 {k:'cow',L:['cowhand','trail boss','ranch owner'],e:'none',pay:13,t:'sport'},
 {k:'prof',L:['tutor at the university','professor','famous scholar'],e:'doctor',pay:35,t:'words'});
CAR.med.push(
 {k:'baker',L:['baker\'s apprentice','baker','master baker'],e:'none',pay:9},
 {k:'heal',L:['herb gatherer','healer','famous healer'],e:'none',pay:10},
 {k:'mason',L:['stone carrier','stonemason','master builder of cathedrals'],e:'trade',pay:16,t:'build'},
 {k:'bee',L:['beekeeper','master beekeeper','supplier of honey to the lord'],e:'none',pay:8},
 {k:'ship',L:['shipwright\'s helper','shipwright','master shipbuilder'],e:'none',pay:13,t:'build'},
 {k:'mdoc',L:['physician','royal physician','famous physician'],e:'doctor',m:'medicine',pay:40});
CAR.anc.push(
 {k:'baker',L:['baker','head baker','owner of a great bakery'],e:'none',pay:7},
 {k:'heal',L:['herb healer','healer','famous healer'],e:'none',pay:9},
 {k:'priestess',L:['temple helper','priest or priestess','high priest or priestess'],e:'faith',pay:12},
 {k:'chariot',L:['stable hand','charioteer','champion charioteer'],e:'none',pay:10,t:'sport',big:1},
 {k:'mason',L:['stone cutter','stonemason','master builder'],e:'none',pay:11,t:'build'},
 {k:'ship',L:['boat builder\'s helper','shipbuilder','master shipbuilder'],e:'none',pay:10,t:'build'});
// in Modern and the 1950s, doctors and lawyers need med school / law school (new lives; existing careers stay)
for(const e of ['mod','c50'])for(const c of CAR[e]){if(c.k==='doc')c.e='med';if(c.k==='law')c.e='law'}
MAJORS.mod.push('biology','business','journalism','psychology','music','architecture');
MAJORS.c50.push('biology','business','journalism','architecture');
MAJORS.c19.push('engineering','science');
MAJORS.med.push('the arts');
MAJORS.anc.push('astronomy');
const SUBJS={biology:'Animals, plants and medicine',business:'Money and companies',journalism:'News and stories',psychology:'How minds work',music:'Play and write music',architecture:'Design buildings',science:'Experiments and discoveries','the arts':'Grammar, music and the stars',astronomy:'The stars and planets'};
const _majorPickJ=A.majorPick;A.majorPick=function(t){_majorPickJ.call(this,t);if(st.sc&&st.sc.c)for(const o of st.sc.c)if(!o.s)o.s=SUBJS[o.d]||''};
// education check for the new levels
const _hasEduJ=hasEdu;
hasEdu=function(c){const p=st.p,e=p.edu2||[],mOk=!c.m||p.major===c.m||p.major2===c.m;
 if(c.e==='master')return (e.includes('master')||e.includes('doctor'))&&mOk;
 if(c.e==='doctor')return e.includes('doctor')&&mOk;
 if(c.e==='med')return e.includes('med');if(c.e==='law')return e.includes('law');
 if(c.e==='college')return e.includes('college')&&mOk;return _hasEduJ(c)};
// grad school options
const GRAD=()=>{const e=st.p.era,p=st.p,o=[];const modern=e==='mod'||e==='c50';
 o.push(['master',modern?"Get a master's degree":'Become a master of arts',2]);
 o.push(['doctor',modern?'Get a doctorate (PhD)':'Become a doctor of learning',modern?4:3]);
 if(modern&&['medicine','biology','nursing'].includes(p.major))o.push(['med','Go to medical school',4]);
 if(modern)o.push(['law','Go to law school',3]);
 if(!modern&&(p.major==='medicine'||p.major==='law'))o.push([p.major==='medicine'?'med':'law',`Become a doctor of ${p.major}`,3]);
 if(modern)o.push(['double','Add a second major',1]);
 return o.filter(x=>!(p.edu2||[]).includes(x[0]))};
const GRADN={master:"a master's degree",doctor:'a doctorate',med:'medical school',law:'law school',double:'a second major'};
const _adultYearJ=adultYear;
adultYear=function(t){const p=st.p,had=(p.edu2||[]).includes('college');_adultYearJ.apply(this,arguments);
 if(!had&&(p.edu2||[]).includes('college')&&!p.gradAsk){p.gradAsk=1;p.gradPending=1}
 if(p.gap&&p.gap<st.year){p.gap=0;p.gradPending=1}
 if(p.grad){const g=p.grad;g.left--;const fee=Math.round(TUITION[p.era]*.75);if(p.cls!=='rich'&&!g.schol){p.debt=(p.debt||0)+fee}
  if(g.left<=0){p.grad=null;p.edu2.push(g.k);if(g.k==='doctor'||g.k==='med')p.dr=1;log(`Finished ${GRADN[g.k]}.`);bump('happy',8);
   t.push(g.k==='doctor'?`You finish your doctorate! From now on, people call you Dr. ${p.last||p.name}.`:g.k==='med'?`You finish medical school. You are officially Dr. ${p.last||p.name}!`:g.k==='law'?'You pass the bar exam. You are a real lawyer now!':g.k==='double'?`You finish your second major in ${p.major2}.`:"You finish your master's degree! Your family throws a party.");p.gradPending=GRAD().length?1:0}}};
const _adultActsJ=adultActs;
adultActs=function(){const p=st.p;let o=_adultActsJ();if(p.grad){o=o.filter(x=>x.a!=='jobBoard');o.unshift({t:p.grad.k==='doctor'?'Work on your research':p.grad.k==='med'?'Study medicine':p.grad.k==='law'?'Study law':'Go to class',s:`${cap(GRADN[p.grad.k])}, ${p.grad.left} year${p.grad.left>1?'s':''} left`,a:'gradDo'})}return o};
Object.assign(A,{
 gradDo(){const p=st.p,g=p.grad,t=[];st.energy--;bump('smarts',ri(1,3));bump('health',-1);p.cgr=cl((p.cgr||70)+ri(1,3));
  t.push(R({doctor:['You spend all night in the lab. At 3 a.m., something finally works.','Your professor reads your chapter and says, "This is actually new."'],med:['You memorize every bone in the body. All 206.','Your first day in the hospital, a patient thanks you, and you nearly cry.'],law:['You argue a pretend case and win.','You read so many old cases your eyes blur.'],master:['Your seminar argues about big ideas for three hours.','You write the best paper of your life.'],double:['Two subjects at once means double the homework.','You find connections between your two subjects nobody else noticed.']}[g.k]));
  afterAct('Studying',t)},
 gradPick(k){const p=st.p,G=GRAD().find(x=>x[0]===k);st.energy=Math.max(0,st.energy);
  if(k==='work'){p.gradPending=0;menu(['You are done with school. Time to find work!']);return}
  if(k==='gap'){p.gradPending=0;p.gap=st.year;menu(['You take a gap year to work, travel and think. You can decide about more school next year.']);return}
  if(k==='double'){scene('Second major',['What will your second subject be?'],MAJORS[p.era].filter(m=>m!==p.major).map(m=>({t:cap(m),s:SUBJS[m]||'',a:'gradMajor2',d:m})));return}
  p.gradPending=0;p.grad={k,left:G[2],schol:(p.cgr||70)>=88&&pr(.5)};if(p.career&&!p.career.k.startsWith('royal'))p.career=null;log(`Started ${GRADN[k]}.`);
  menu([`You start ${GRADN[k]}. ${G[2]} more years of studying.${p.grad.schol?' You even got a scholarship to pay for it!':p.cls==='rich'?' Your family pays.':' It will add to your debt.'}`])},
 gradMajor2(m){const p=st.p;p.major2=m;p.gradPending=0;p.grad={k:'double',left:1,schol:0};menu([`You sign up for a second major in ${m}. One more year!`])}
});
const GEV=[{id:'gs_choice',w:1,once:0,kind:'menu',ages:[18,70],h:'What comes after graduation?',t:()=>['You have your degree. Your professors say you could keep going, if you want to.'],
 c:()=>[...GRAD().map(([k,l,y])=>[l,`${y} more year${y>1?'s':''}`,()=>{A.gradPick(k);return null}]),['Start working','Enough school for now',()=>{A.gradPick('work');return null}],['Take a gap year','Decide later',()=>{A.gradPick('gap');return null}]]},
// college life
{id:'cl_allnight',w:4,once:0,ages:[18,40],ok:()=>!!(st.p.college||st.p.grad),h:'An all-nighter',t:()=>['A huge exam is tomorrow and you have barely started studying.'],
 c:()=>[['Stay up all night','Coffee and panic',()=>{bump('health',-3);if(pr(.6)){st.p.cgr=cl((st.p.cgr||70)+4);return['You cram everything in. You ace it, then sleep for fourteen hours.']}return['By 4 a.m. the words are swimming. You do okay. Just okay.']}],['Study with friends','Group power',()=>{const f=bestFriend();if(f)fbump(f,4);st.p.cgr=cl((st.p.cgr||70)+2);return['You quiz each other until it sticks. Also, a lot of snacks.']}],['Sleep and hope','Rest is important',()=>{bump('health',2);if(pr(.4))return['Turns out a good night\'s sleep was the best plan. You do great!'];st.p.cgr=cl((st.p.cgr||70)-3);return['You blank on half the questions. Oops.']}]]},
{id:'cl_prof',w:3,once:0,ages:[18,40],ok:()=>!!(st.p.college||st.p.grad),h:'A professor notices you',t:()=>{const like=pr(.6);st.clp=like;return[like?'One of your professors stops you after class. "You have a real talent for this. Have you thought about research?"':'One professor seems to have it out for you. Every paper comes back covered in red ink.']},
 c:()=>st.clp?[['Ask to help with their research','Big opportunity',()=>{bump('smarts',3);st.p.cgr=cl((st.p.cgr||70)+4);st.p.mentor=1;return['You start working in their lab. It is hard, and amazing.']}],['Say thanks','Flattered',()=>{bump('happy',3);return['You walk home grinning.']}]]:[['Ask what you are doing wrong','Be brave',()=>{if(pr(.6)){st.p.cgr=cl((st.p.cgr||70)+3);return['They are surprised you asked. After that, they are much fairer, and even helpful.']}return['"Everything," they say. Ouch.']}],['Work twice as hard','Prove them wrong',()=>{bump('health',-2);st.p.cgr=cl((st.p.cgr||70)+5);return['Your next paper comes back with just one comment: "Good."']}]]},
{id:'cl_thesis',w:5,once:0,ages:[20,50],ok:()=>!!(st.p.grad&&['doctor','master'].includes(st.p.grad.k)&&st.p.grad.left<=1),h:'Defending your thesis',t:()=>['Today you stand in front of a panel of professors and defend years of work.'],
 c:()=>[['Stay calm and confident','You know this',()=>{if(stat('smarts')+ri(-15,20)>=55){bump('happy',8);return['They ask tough questions, and you answer every one. "Congratulations," they say.']}bump('happy',-3);return['One question stumps you. They ask for some fixes, but you will still pass.']}],['Make a joke to break the ice','Risky',()=>{if(pr(.5)){bump('happy',6);return['The panel laughs. The whole thing feels easier after that.']}return['Nobody laughs. Long silence. You get through it anyway.']}]]}
];
EV.push(...GEV);for(const e of GEV)EVM[e.id]=e;
// show the graduation choice at the start of a turn
const _bsJ=beginSeason;beginSeason=function(){_bsJ();const p=st.p;if(p&&p.gradPending&&st.adult&&!p.jailT&&GRAD().length)evScene('gs_choice',{})};
