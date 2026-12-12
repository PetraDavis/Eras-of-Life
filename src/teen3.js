// ===== teen activities
Object.assign(A,{
 tdo(k){const p=st.p,e=p.era;let t=[],meet=null;
  if(k==='drive'&&st.age>=16&&(p.drv||0)>=2){A.driveTest();return}
  st.energy--;
  if(k==='class'){bump('smarts',ri(1,2));gbump(ri(0,2)-(p.repu.trouble>=60?1:0));t.push(R({anc:['Your tutor makes you recite long poems from memory.','You practice writing on papyrus and doing sums.'],med:['You copy Latin verbs until your hand cramps.','You learn about faraway kingdoms from a dusty map.'],c19:['The teacher drills you on geography and long division.','You recite a poem in front of the class. Your knees shake.'],c50:['Your history teacher talks about the war. Your science teacher shows you an atom model.','You take notes in algebra while the radiator clanks.'],mod:['Your teacher puts a confusing equation on the board. You almost get it.','In biology you look at onion cells under a microscope. Weirdly cool.']}[e]));if(p.repu.trouble>=60)t.push('Your teachers keep a close eye on you. They have heard about you.');if(pr(.2)&&st.npcs.length<npcCap())meet=makeNPC('school')}
  if(k==='study'){bump('smarts',2);gbump(ri(2,3));bump('happy',-1);t.push(R(['You study until the words swim on the page.','You make flash cards and quiz yourself over and over.','You finally understand something that confused you for weeks.']))}
  if(k==='summer'){const r=Math.random();if(r<.35&&st.npcs.length<npcCap()){meet=makeNPC('teen');t.push('Long summer days, nothing to do and nowhere to be.')}else if(r<.6){bump('happy',6);t.push(R({anc:['You swim in the river every afternoon.'],med:['You spend long days in the hayfields and swim in the millpond.'],c19:['You fish at the creek and come home sunburned.'],c50:['You ride bikes with friends until the streetlights come on.'],mod:['You go to the pool every day and come home smelling of sunscreen.']}[e]))}else{bump('happy',4);bump('smarts',1);t.push(R(['You help at a summer camp and teach little kids songs.','You read five books in one month.','You learn to cook a whole meal by yourself.']))}}
  if(k==='trade'){
   if(p.path==='apprentice'){p.tsk=(p.tsk||0)+ri(3,6)+(talent('build')>60?1:0);bump('coins',1);bump('health',-1);t.push(R([`Your master shows you a new technique. You fail three times, then get it right.`,`You work from sunrise to sunset. Your hands are rough, but you are getting good.`,`You make your first piece the master says is good enough to sell.`]));t.push(`${cap(p.trade)} skill: ${p.tsk}.`)}
   else if(p.path==='faith'){p.tsk=(p.tsk||0)+ri(3,6);bump('smarts',2);bump('happy',2);t.push(R(['You copy old writings and learn their meaning.','You help the sick and listen to the wise ones speak.','You learn songs and prayers older than anyone can remember.']))}
   else if(p.path==='warrior'){p.tsk=(p.tsk||0)+ri(3,6);bump('health',3);hbump(2);t.push(R(['You practice with wooden swords until your arms shake.','You run up hills with a heavy shield on your back.','An old warrior teaches you to stay calm when things get scary.']))}
   else if(p.path==='tutor'){bump('smarts',ri(2,3));t.push('Your tutor pushes you hard. You read history, poetry and mathematics.')}
   else{const c=ri(2,4)+(p.cls==='working'?1:0);bump('coins',c);bump('health',-2);bump('fam',2);t.push({anc:'You work in the fields all day under the hot sun. The family needs every hand.',med:'You plow, plant and carry. Your back aches, but the harvest will feed your family.',c19:'You work a twelve-hour shift. It is loud and hard, and you hand most of your pay to your parents.',c50:'You work all day and hand some of your pay to your parents.',mod:'You work all day and save what you can.'}[e])}
   if(pr(.18)&&st.npcs.length<npcCap())meet=makeNPC('work');meet&&(meet.kind='work')}
  if(k==='club'){const c=clubOf();const g=1+Math.floor((c.t?talent(c.t):50)/30);if(c.t)skill(c.t,g);else rbump('pop',2);p.clubN=(p.clubN||0)+1;bump('happy',3);t.push(`You spend the afternoon at ${c.n[e]}.`,R(['Everyone works hard and jokes around.','Your coach or teacher says you are improving.','Afterward a group of you hang out and talk for ages.']));for(const n of known())if(n.club===c.k)fbump(n,4,1);
   if(p.clubN%3===0){A.showcase();return}if(pr(.25)&&st.npcs.length<npcCap()){meet=makeNPC('school');meet.kind='club';meet.club=c.k;meet.grp=c.g}}
  if(k==='grp'){const m=known().filter(n=>grpOf(n)===p.group);bump('happy',4);if(p.group==='popular')rbump('pop',3);if(p.group==='rebel')rbump('trouble',2);if(p.group==='nerdy')bump('smarts',1);if(p.group==='sporty')bump('health',2);if(p.group==='artsy')skill(R(['art','music','stage']),1);
   t.push({sporty:'You shoot hoops, race and talk about the big game.',nerdy:'You argue about books, puzzles and who would win in a fight between a dragon and a robot.',artsy:'You doodle, play music and talk about big dreams.',popular:'Everyone is talking, laughing and planning the next big thing.',rebel:'You hang out somewhere you are probably not supposed to be.'}[p.group]);for(const n of m)fbump(n,5,1);if(m.length)t.push(say(R(m),'fun'));else if(st.npcs.length<npcCap()){meet=makeNPC('school');meet.grp=p.group}}
  if(k==='out'){bump('happy',4);const place={anc:'the busy market',med:'the market and the village green',c19:'main street',c50:'the diner downtown',mod:'the mall'}[e];t.push(`You head to ${place}.`);const r=Math.random();if(r<.35&&st.npcs.length<npcCap())meet=makeNPC('teen');else if(r<.55){bump('coins',-Math.min(p.coins,1));t.push('You spend a little on a snack. Worth it.')}else t.push(R(['You people-watch and make up stories about strangers.','You run into some kids from around town and hang out for a while.','A street performer draws a big crowd. You stay to watch.']))}
  if(k==='shift'){bump('coins',p.job.pay);bump('health',-1);p.job.n2=(p.job.n2||0)+1;t.push(`You work a shift as a ${p.job.n}.`);const r=Math.random();if(r<.2){t.push('A customer is incredibly rude to you. You keep smiling until they leave, then breathe out slowly.');bump('happy',-3)}else if(r<.32){p.job.pay++;log(`Got a raise at the job as a ${p.job.n}.`);t.push('Your boss says you are one of the best workers they have. You get a raise!');D.push(['Raise!',true])}else if(r<.45&&st.npcs.length<npcCap()){meet=makeNPC('work');meet.kind='work';t.push('There is a new coworker today.')}else t.push(R(['It is a slow, quiet day.','It is busy, and the time flies.','You learn a new part of the job.']))}
  if(k==='drive'){p.drv=(p.drv||0)+1;const par=R([p.mom,p.dad]);t.push(`${par.n} takes you out to practice driving.`,p.drv===1?`You stall the car four times. ${par.n} grips the door handle and says, "You are doing great," in a squeaky voice.`:'You are getting smoother. You only bump the curb once.');bump('fam',2);if(st.age<16)t.push('You can take the real test when you turn 16.')}
  if(k==='ride'){p.rideN=(p.rideN||0)+1;if(p.rideN>=3){p.rider=1;log('Learned to ride a horse.');bump('happy',6);t.push('Today you ride across the fields all by yourself, the wind in your face. You can really ride now!')}else{t.push(p.rideN===1?'You climb onto a borrowed horse. It walks wherever it wants, mostly toward food.':'You fall off once, climb back on, and finally get the horse to trot where you want.');bump('health',p.rideN===1?1:-2)}}
  const H={class:'In class',study:'Studying',summer:'Summer',trade:workLabel()[0],club:cap(clubName()),grp:cap(GRP[p.group]||'Friends'),out:'Going out',shift:'At work',drive:'Driving practice',ride:'Riding lessons'}[k];
  if(meet){meetScene(meet,t,'menu');return}
  afterAct(H,t)},
 showcase(){const p=st.p,c=clubOf(),e=p.era;const ev={sport:'the big game',drama:'opening night of the play',band:'the big concert',art:'the art show',debate:'the championship debate',build:'the big competition',paper:'the deadline for the big issue',council:'the school election'}[c.k];
  scene(cap(ev),[`It is ${ev}. Everyone from ${c.n[e]} is nervous. ${R(known().filter(n=>n.club===c.k))?.first||'Your teammates'} keeps pacing.`],[{t:'Go all out',s:'Give it everything',a:'show2',d:1},{t:'Stay calm and steady',s:'Do what you practiced',a:'show2',d:2},{t:'Help a nervous teammate',s:'Team first',a:'show2',d:3}])},
 show2(k){const p=st.p,c=clubOf();const sk=c.t?(p.sk[c.t]||0)+talent(c.t)/3:p.repu.pop;let sc=sk+ri(0,40)+(k===1?ri(-15,20):k===2?8:0);const t=[];
  if(k===3){rbump('nice',4);const f=known().find(n=>n.club===c.k);if(f){fbump(f,8);t.push(say(f,'congrats'))}sc+=5}
  if(sc>=60){bump('happy',8);rbump('pop',5);log(`Starred at ${c.n[p.era]}.`);t.push(R(['It goes amazingly. The crowd cheers your name!','You nail it. People you do not even know congratulate you in the hallway.']));const f=bestFriend();if(f)t.push(say(f,'congrats'))}
  else if(sc>=35){bump('happy',4);t.push('It goes pretty well. Not perfect, but you are proud.')}
  else{bump('happy',-3);t.push('It does not go well. You mess up at the worst moment.');const f=bestFriend();if(f)t.push(say(f,'cheer'))}
  afterAct('Afterward',t)},
 clubMenu(){const e=st.p.era;scene('Join a club or team',['There are lots of groups to join. Which one sounds like you?'],[...CLUBS.filter(c=>c.n[e]).map(c=>({t:cap(c.n[e]),s:c.t?`${TAL[c.t]}${st.p.found[c.t]?', you have tried this':''}`:'Leadership, popularity',a:'joinClub',d:c.k})),{t:'Back',s:'Not now',a:'menu'}])},
 joinClub(k){const p=st.p;st.energy--;p.club=k;p.clubN=0;const c=clubOf();log(`Joined ${c.n[p.era]}.`);const n=makeNPC('school');n.kind='club';n.club=k;n.grp=c.g;meetScene(n,[`You sign up for ${c.n[p.era]}. On the first day you are nervous, but then someone waves you over.`],'menu')},
 // ===== dates
 dateMenu(){const n=npc(st.p.date),e=st.p.era;scene(`A date with ${n.first}`,[`Where do you want to go with ${n.n}?`],[{t:{anc:'Walk by the river',med:'Walk through the meadow',c19:'Go for a walk in the park',c50:'See a movie',mod:'See a movie'}[e],s:'Classic',a:'date2',d:1},{t:{anc:'Share honey cakes at the market',med:'Share a pie at the fair',c19:'Get ice cream',c50:'Share a milkshake at the diner',mod:'Get pizza'}[e],s:'Talk and laugh',a:'date2',d:2},{t:'Have a picnic',s:'Sweet and simple',a:'date2',d:3},{t:'Back',s:'Not today',a:'menu'}])},
 date2(k){const n=npc(st.p.date);st.energy--;n.rom=cl((n.rom||40)+ri(4,10));bump('happy',5);const t=[R([`You and ${n.first} talk about everything and nothing.`,`${n.first} laughs at all your jokes, even the bad ones.`,`You hold hands for the first time. Your heart is pounding.`]),say(n,'fun')];if(pr(.12)){n.rom=cl(n.rom-12);t.push('There is one awkward moment when neither of you knows what to say. You both giggle about it later.')}afterAct('A date',t)},
 // ===== jobs and interviews
 jobHunt(){const L=[...TEENJOBS[st.p.era]].sort(()=>Math.random()-.5).slice(0,3);scene('Help wanted',['You look at the help-wanted signs around town. A few places are hiring.'],[...L.map(j=>({t:cap(j[0]),s:`${j[1]} coins a shift`,a:'iv1',d:{n:j[0],pay:j[1]}})),{t:'Back',s:'Not now',a:'menu'}])},
 iv1(j){st.energy--;st.iv={j,o:.45+(st.p.stats.looks-50)/250+(st.p.stats.smarts-50)/250+(st.p.repu.trouble>=60?-.12:0)};scene('Job interview',[`You get an interview to be a ${j.n}! First things first: what will you wear?`],[{t:'Your best outfit',s:own('clothes')?'Your sharp new clothes':'The nicest thing you have',a:'iv2',d:'best'},{t:'Clean and simple',s:'Neat and tidy',a:'iv2',d:'simple'},{t:'Whatever is on the floor',s:'They will hire the real you',a:'iv2',d:'floor'}])},
 iv2(k){st.iv.o+={best:own('clothes')?.14:.07,simple:.05,floor:-.12}[k];const boss=R(['a tired-looking manager','a cheerful older lady','a serious man with a clipboard','a young boss who seems nervous too']);scene('Job interview',[`The interviewer is ${boss}. They look at you and ask, "So, why should we hire you?"`],[{t:'"I want to work hard and learn."',s:'Honest',a:'iv3',d:'hon'},{t:'"I am the best person you will meet today."',s:'Confident',a:'iv3',d:'conf'},{t:'Make them laugh',s:'Funny',a:'iv3',d:'fun'},{t:'"I have tons of experience."',s:'A fib',a:'iv3',d:'fib'}])},
 iv3(k){const p=st.p,iv=st.iv,t=[];
  if(k==='hon'){iv.o+=.1;t.push('They nod slowly. "I like that."')}
  if(k==='conf'){if(p.stats.smarts>=55||talent('stage')>=60){iv.o+=.15;t.push('They raise an eyebrow, then smile. "Bold. I like it."')}else{iv.o-=.05;t.push('They look a little unsure. Maybe that was too much.')}}
  if(k==='fun'){if(talent('stage')>=50||pr(.4)){iv.o+=.12;t.push('They burst out laughing. The whole interview relaxes.')}else{iv.o-=.08;t.push('Silence. They do not laugh. Not even a little.')}}
  if(k==='fib'){if(pr(.5)){iv.o+=.15;t.push('They seem impressed. You hope they do not check.')}else{iv.o-=.25;rbump('nice',-2);t.push('"Really? Where?" they ask. You cannot think of a single answer.')}}
  if(pr(iv.o)){p.job={n:iv.j.n,pay:iv.j.pay};log(`Got a job as a ${iv.j.n}.`);bump('happy',6);t.push(`A few days later, they call. You got the job! You are now a ${iv.j.n}.`);D.push(['Hired!',true])}else{bump('happy',-3);t.push('A week later you hear back. They picked someone else. It stings, but you can try again.')}
  st.iv=null;afterAct('Job interview',t)},
 // ===== driving test
 driveTest(){st.energy--;const p=st.p;const w=p.stats.smarts+ri(0,40)>=55;st.dt={w};scene('Driving test',[`Today is the big day. First, the written test.`,w?'You know almost every answer. You pass the written part!':'You mix up two road signs and miss a few questions... but you scrape a pass on the written part.','Now the road test. The examiner climbs in with a clipboard and says, "Whenever you are ready."'],[{t:'Drive slow and careful',s:'Safe',a:'dt2',d:1},{t:'Drive with confidence',s:'Smooth',a:'dt2',d:2},{t:'Show off a little',s:'Risky',a:'dt2',d:3}])},
 dt2(k){const p=st.p,t=[];const r=Math.random();
  if(k===3&&r<.25){bump('happy',-6);t.push('You take a corner way too fast and bump right into a trash can. The examiner writes something for a very long time. You fail. At least nobody got hurt.')}
  else if((k===1&&r<.8)||(k===2&&r<.7)||(k===3&&r<.55)){p.license=1;log('Passed the driving test.');bump('happy',8);t.push(k===1?'You drive like a grandparent, but you do everything right. "You passed," says the examiner. You want to scream with joy.':'You glide through the test. "Congratulations," says the examiner. You have your license!');D.push(['Driver\'s license!',true]);const f=bestFriend();if(f)t.push(say(f,'congrats'))}
  else{p.drv=1;bump('happy',-4);t.push(R(['You forget to signal and roll through a stop sign. You fail this time. You can practice and try again.','Parallel parking. You try four times. You fail, but you will get it next time.']))}
  afterAct('Driving test',t)}
});
// ===== season start, year changes
function seasonStart(){const p=st.p;ensure();
 if(st.age>=6&&!st.adult){const a={rich:2,comfortable:1,working:st.season%2===0?1:0,poor:0}[p.cls];if(a){p.coins+=a;D.push([`Allowance +${a} coin${a>1?'s':''}`,true])}}
 if(st.age>=12&&p.repu){const L=p.stats.looks*(LOOKW[p.era]||1);if(L>=80)p.repu.pop=cl(p.repu.pop+1);else if(L<35)p.repu.pop=cl(p.repu.pop-1)}
 if(st.age>=13){const r=p.repu;for(const k of ['pop','nice','trouble'])if(r[k]>30)r[k]=cl(r[k]-1);if(p.gr!=null&&p.path==='school'){const goal=cl(p.stats.smarts+15,45,95);if(p.gr>goal)p.gr=cl(p.gr-2);else if(p.gr<goal-15)p.gr++}}
 if(st.grounded){st.grounded=0;st.energy=Math.max(1,st.energy-1);D.push(['Grounded: 1 less energy',false])}}
function yearExtras(){const p=st.p;ensure();if(st.adult){const t=[];adultYear(t);oldAgeYear(t);st.msg=t.filter(Boolean)}
 for(const s of p.sibs){const age=st.age+s.d;if(age===18&&!s.out){s.out=1;const w={anc:'gets married and moves to a home of their own',med:'leaves home to start a life of their own',c19:'leaves home for work in the city',c50:'moves out to start work and a life of their own',mod:'moves out to go to college'}[p.era];log(`${s.n} ${w}.`);D.push([`${s.n} moved out`,false])}}
}
// ===== chapter transitions
function endTwenties(){st.scr='chapter';st.chap='twenties'}
function endTeen(){st.scr='chapter';st.chap='teen';log('The teen years ended. Adult life begins.')}
Object.assign(A,{
 teenStart(){const p=st.p;ensure();if(p.date){}st.teen=1;st.scr='play';st.season=0;for(const n of known())grpOf(n);
  const fr=known().slice(0,4).map(n=>`${n.first} has started hanging out with ${GRP[n.grp]}.`);
  const t=[`You are thirteen. Your voice sounds different, your clothes are suddenly too small, and everything feels a little more serious.`,...fr];
  const e=p.era,c=cty(),o=[];
  if(e==='mod'||e==='c50'){p.path='school';p.gr=cl(p.stats.smarts+ri(-5,10),40,98);t.push(`This year you start at a bigger school with lots of new faces.`);scene('The teen years',t,[{t:'Walk in on the first day',s:'Here goes',a:'lunch',m:1}]);return}
  if(c.clan){t.push(`In ${p.clan.n}, thirteen is old enough to start learning your place in the clan. The elders ask what path you will take.`);o.push({t:'Learn a craft',s:'Become an apprentice',a:'pathSet',d:'apprentice'},{t:'Train with the warriors',s:'Protect the clan',a:'pathSet',d:'warrior'},{t:c.clan==='ce'?'Learn from the druids':'Learn from the wise woman',s:'Wisdom, healing and old stories',a:'pathSet',d:'faith'},{t:'Work the family farm',s:'Feed your family',a:'pathSet',d:'work'})}
  else if(e==='c19'){t.push('Many kids your age stop school and start working. Your family asks what you want to do.');if(p.school||p.mentor)o.push({t:'Stay in school',s:'Keep learning',a:'pathSet',d:'school'});o.push({t:'Become an apprentice',s:'Learn a trade',a:'pathSet',d:'apprentice'},{t:'Work full time',s:'Earn money for the family',a:'pathSet',d:'work'})}
  else{t.push(e==='anc'?'Children your age are starting to learn the work they will do as adults.':'At your age, most young people are already learning a trade or working.');if(p.stype==='tutor')o.push({t:'Keep studying with your tutor',s:'Become learned',a:'pathSet',d:'tutor'});o.push({t:'Become an apprentice',s:'Learn a trade',a:'pathSet',d:'apprentice'});o.push({t:`Train at the ${REL[p.rel].p||'temple'}`,s:'Learning and faith',a:'pathSet',d:'faith'});if(p.cls!=='rich')o.push({t:'Work with your family',s:'Help them earn',a:'pathSet',d:'work'})}
  scene('The teen years',t,o)},
 pathSet(k){const p=st.p;p.path=k;p.tsk=0;if(k!=='school'&&k!=='tutor')p.school=false;
  if(k==='apprentice'){const L=[...(cty().clan?TRADES.tribe:TRADES[p.era])].sort(()=>Math.random()-.5).slice(0,3);scene('Choose a trade',['Your family asks around, and three masters are willing to take on an apprentice.'],L.map(x=>({t:`Learn to be a ${x}`,s:'Apprenticeship',a:'tradeSet',d:x})));return}
  if(k==='school')p.gr=cl(p.stats.smarts+ri(-5,10),40,98);
  log({school:'Chose to stay in school.',tutor:'Kept studying with a tutor.',faith:'Began training in faith and learning.',warrior:'Began training with the clan warriors.',work:'Started working full time.'}[k]);A.lunch()},
 tradeSet(x){st.p.trade=x;log(`Became an apprentice ${x}.`);A.lunch()},
 lunch(){const p=st.p,sch=p.path==='school';const t=[sch?'At lunch, you stand holding your tray and look around. Every table is its own little world.':'After work, young people gather in their own little groups. Where do you fit in?'];
  const c=Object.keys(GRP).map(g=>{const m=known().filter(n=>grpOf(n)===g);return{t:cap(GRP[g]),s:m.length?`With ${m.slice(0,2).map(n=>n.first).join(' and ')}`:{sporty:'Games and teams',nerdy:'Books and puzzles',artsy:'Music, art and drama',popular:'Parties and attention',rebel:'Breaking the rules'}[g],a:'grpSet',d:g}});
  c.push({t:sch?'Eat alone and read':'Keep to yourself',s:'Float between groups',a:'grpSet',d:''});scene(sch?'The lunch table':'Finding your crowd',t,c)},
 grpSet(g){const p=st.p,t=[];p.group=g||null;
  if(g){const m=known().filter(n=>grpOf(n)===g);for(const n of m)fbump(n,6);if(g==='popular')rbump('pop',6);if(g==='rebel')rbump('trouble',4);t.push(`You join ${GRP[g]}.`);if(m.length)t.push(say(m[0],'group'));else{t.push('You do not know anyone there yet, but they make room for you.')}
   for(const n of known())if(n.grp!==g&&n.meter>=40){t.push(`${n.first} is at a different table now. You wave, and ${P(n).s} waves back. Things might drift if you do not make time for each other.`);break}}
  else{rbump('pop',-3);t.push('You keep to yourself. It is peaceful, and you can still visit any group you like.')}
  log(g?`Joined ${GRP[g]}.`:'Kept to yourself in the teen years.');
  scene(p.path==='school'?'The lunch table':'Finding your crowd',t,[{t:'Start the year',s:'Spring, age 13',a:'startTeenSeason',m:1}])},
 startTeenSeason(){st.season=0;beginSeason()}
});
// ===== scheduled moments
function seasonHook(){const p=st.p,a=st.age,s=st.season;if(!st.teen&&a>=7&&a<13&&p.school&&s===0&&!st.done['kexam'+a]){st.done['kexam'+a]=1;evScene('h_exam',null);return true}if(!st.teen||a<13||st.adult)return false;
 const L=[];
 if(a===14&&s===2)L.push(['dance14',()=>A.dance(0)]);
 if(a===15&&s===3)L.push(['dance15',()=>A.dance(1)]);
 if(a===16&&s===2)L.push(['dance16',()=>A.dance(0)]);
 if(a===17&&s===0)L.push(['dance17',()=>A.dance(2)]);
 if(s===0&&p.path==='school')L.push(['exam'+a,()=>evScene('h_exam',null)]);
 if(s===0&&p.path!=='school'&&a>=14)L.push(['review'+a,()=>evScene('h_review',null)]);
 if(a===17&&s===0)L.push(['grad',()=>evScene(p.path==='school'?'h_grad':'h_done',null)]);
 for(const [k,f] of L)if(!st.done[k]){st.done[k]=1;f();return true}
 return false}
// ===== dances
Object.assign(A,{
 dance(i){const p=st.p,e=p.era,nm=DANCE[e][i]==='the spring ball'&&p.cls==='rich'?'the grand ball':DANCE[e][i];st.dz={i,nm};const c=[];const d=p.date&&npc(p.date),cr=p.crush&&npc(p.crush);
  if(d)c.push({t:`Go with ${d.first}`,s:'Your date',a:'dz1',d:'date'});else if(cr)c.push({t:`Ask ${cr.first} to go with you`,s:'Your crush. Gulp.',a:'dz1',d:'ask'});
  c.push({t:'Go with your friends',s:'Safety in numbers',a:'dz1',d:'friends'},{t:'Go by yourself',s:'Brave',a:'dz1',d:'solo'},{t:'Skip it and stay home',s:'Not your thing',a:'dz1',d:'skip'});
  scene(cap(nm),[`Everyone is talking about ${nm}. ${{mod:'Posters are up in every hallway.',c50:'Streamers are going up in the gym.',c19:'The fiddlers are already tuning up.',med:'Garlands are hung across the green.',anc:'Torches are being set up around the square.'}[e]} Who will you go with?`],c)},
 dz1(k){const p=st.p,dz=st.dz,t=[];dz.w=k;
  if(k==='skip'){bump('happy',1);t.push('You stay home in comfy clothes. On Monday everyone talks about it, and you feel a tiny bit left out. Mostly you are fine.');scene(cap(dz.nm),t,[{t:'Continue',s:'On to the next season',a:'next',m:1}]);return}
  if(k==='ask'){const n=npc(p.crush);const ch=(typeof likesYou==='function'&&likesYou(n))?.92:.25+n.meter/150+(p.stats.looks-50)/200;if(pr(ch)){p.date=n.id;n.rom=45;dz.w='date';log(`Went to ${dz.nm} with ${n.n}.`);t.push(`You ask ${n.first}. There is a long pause. Then ${P(n).s} smiles. "Yes! I was hoping you would ask."`)}else{dz.w='friends';bump('happy',-4);t.push(`You ask ${n.first}. ${cap(P(n).s)} looks kind of awkward. "Oh... I am going with friends. But thank you for asking." Ouch. You go with your friends instead.`)}}
  const c=[];if(p.coins>=4)c.push({t:'Buy a new outfit',s:'4 coins',a:'dz2',d:'buy'});c.push({t:own('clothes')?'Wear your best clothes':'Wear the nicest thing you have',s:own('clothes')?'You look sharp':'It will do',a:'dz2',d:'best'});const s=p.sibs.find(x=>x.g===(p.g)&&st.age>=-x.d);c.push({t:s?`Borrow something from ${s.n}`:'Borrow something from a friend',s:'Fingers crossed it fits',a:'dz2',d:'borrow'});
  t.push('Now, what will you wear?');scene(cap(dz.nm),t,c)},
 dz2(k){const p=st.p,dz=st.dz,t=[];dz.look=p.stats.looks+(k==='buy'?12:k==='best'&&own('clothes')?8:k==='borrow'?ri(-6,8):0);if(k==='buy'){bump('coins',-4);t.push('You find the perfect outfit. When you look in the mirror, you barely recognize yourself.')}else if(k==='borrow')t.push(dz.look>p.stats.looks?'It fits perfectly. Lucky!':'It is a little too big. You roll up the sleeves and hope nobody notices.');else t.push('You dress up in your best and fix your hair three times.');
  t.push(`The night of ${dz.nm} arrives. ${{mod:'The gym is full of twinkly lights and the music is loud.',c50:'A band plays rock and roll and the gym smells like punch and hairspray.',c19:'Lanterns glow and the fiddles play fast reels.',med:'Bonfires crackle and musicians play pipes and drums.',anc:'Torches flicker and drummers play under the stars.'}[p.era]}`);
  const c=[{t:'Dance like nobody is watching',s:'Let loose',a:'dz3',d:'wild'}];if(dz.w==='date')c.push({t:`Slow dance with ${npc(p.date).first}`,s:'Sweet',a:'dz3',d:'slow'});c.push({t:'Hang out with friends by the snacks',s:'Talk and laugh',a:'dz3',d:'snack'},{t:'Sit it out and people-watch',s:'Quiet',a:'dz3',d:'sit'});scene(cap(dz.nm),t,c)},
 dz3(k){const p=st.p,dz=st.dz,t=[],f=bestFriend();
  if(k==='wild'){bump('happy',7);if(talent('stage')>=55||talent('music')>=55||pr(.4)){rbump('pop',4);t.push('You dance your heart out, and soon a circle forms around you. People cheer!')}else{t.push('You dance wildly and a little badly. A few people laugh, but you are having too much fun to care.')}if(f)t.push(say(f,'dance'))}
  if(k==='slow'){const n=npc(p.date);n.rom=cl((n.rom||40)+12);fbump(n,6);bump('happy',8);t.push(`A slow song comes on. You and ${n.first} sway together, a little awkwardly, both smiling. It is a moment you will remember.`,say(n,'dance'))}
  if(k==='snack'){bump('happy',5);for(const n of known().slice(0,3))fbump(n,4,1);t.push('You and your friends make fun of the music, eat way too many snacks and laugh until your face hurts.')}
  if(k==='sit'){bump('happy',2);bump('smarts',1);t.push('You watch from the side. You see who dances with who, who is nervous, who is showing off. It is like watching a movie.');const n=known().find(x=>x.pers==='shy');if(n){fbump(n,8);t.push(`${n.first} comes to sit with you.`,say(n,'dance'))}}
  const r=Math.random();
  if(r<.15){t.push('Then someone bumps into you and spills red punch all down your front! You laugh it off... eventually.');bump('happy',-2)}
  else if(r<.27&&known().length>=2){const [a,b]=known();t.push(`Then ${a.first} and ${b.first} have a big argument in the corner. You spend half the night helping them make up.`);rbump('nice',3)}
  else if(dz.i===2&&p.repu.pop+dz.look/2>=75){t.push(`At the end of the night, they announce the ${p.era==='mod'||p.era==='c50'?'prom court':'king and queen of the dance'}... and your name is called! Everyone cheers.`);rbump('pop',6);log(`Was crowned at ${dz.nm}.`)}
  log(`Went to ${dz.nm}.`);st.dz=null;scene('After the dance',t,[{t:'Continue',s:'On to the next season',a:'next',m:1}])}
});
