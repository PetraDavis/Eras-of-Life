// ===== activity lists
function kidActs(){
 const p=st.p,e=p.era,o=[],sum=st.season===1;
 if(p.school&&st.age>=6&&!sum)o.push({t:'Do your homework',s:'Better grades',a:'do',d:'school'});
 else o.push({t:'Learn from your elders',s:'A little smarter',a:'do',d:'learn'});
 o.push({t:'Play outside',s:'Fun, meet neighbors',a:'do',d:'play'});
 if(known().length)o.push({t:'See a friend',s:'Spend time together',a:'friendMenu'});
 o.push({t:'Practice a hobby',s:'Find your talents',a:'hobbyMenu'});
 o.push({t:'Help at home',s:'Family bond',a:'do',d:'home'});
 o.push({t:'Explore',s:'Who knows?',a:'do',d:'explore'});
 if(REL[p.rel].p)o.push({t:`Go to the ${REL[p.rel].p}`,s:'Calm, meet others of your faith',a:'do',d:'worship'});
 if(st.age>=8&&(p.cls==='poor'||(p.cls==='working'&&e!=='mod')))o.push({t:'Work to help the family',s:'Earn coins, tiring',a:'do',d:'work'});
 if(st.age>=8)o.push({t:'Gossip and mischief',s:'Fun, but risky',a:'trouble'});
 if(st.age>=10)o.push({t:'Take care of your looks',s:'Look your best',a:'groom'});
 if(p.coins>0&&st.age>=5)o.push({t:'Spend your coins',s:`You have ${p.coins}. No energy needed`,a:'shop'});
 o.push({t:'Rest and daydream',s:'Health and happiness',a:'do',d:'rest'});
 return o;
}
function workLabel(){const p=st.p,e=p.era,c=cty();
 if(p.path==='apprentice')return[`Work in the ${p.trade}'s workshop`,'Learn your trade, earn a little'];
 if(p.path==='faith')return[c.clan?(c.clan==='ce'?'Learn from the druids':'Learn from the wise woman'):`Study at the ${REL[p.rel].p||'temple'}`,'Wisdom and calm'];
 if(p.path==='warrior')return['Train with the clan warriors','Strength and honor'];
 if(p.path==='tutor')return['Lessons with your tutor','Smarts'];
 return[{anc:'Work in the fields',med:'Work the land',c19:'Work a long shift',c50:'Work a shift',mod:'Work a shift'}[e],'Earn coins, tiring'];
}
function teenActs(){
 const p=st.p,e=p.era,o=[],sum=st.season===1;
 if(p.path==='school'){if(!sum){o.push({t:'Study hard',s:'Better grades, less fun',a:'tdo',d:'study'})}else o.push({t:'Summer adventure',s:'No school! Anything could happen',a:'tdo',d:'summer'})}
 else{const w=workLabel();o.push({t:w[0],s:w[1],a:'tdo',d:'trade'})}
 if(p.club)o.push({t:`Go to ${clubName()}`,s:'Practice and teammates',a:'tdo',d:'club'});
 else if(CLUBS.some(c=>c.n[e]))o.push({t:'Join a club or team',s:'Find your people',a:'clubMenu'});
 if(known().length)o.push({t:'See a friend',s:'Spend time together',a:'friendMenu'});
 if(p.group)o.push({t:`Hang out with ${GRP[p.group]}`,s:'Your friend group',a:'tdo',d:'grp'});
 if(p.date&&npc(p.date))o.push({t:`Go on a date with ${npc(p.date).first}`,s:'Something sweet',a:'dateMenu'});
 o.push({t:'Go out',s:{anc:'The market and the square',med:'The market and the green',c19:'Main street',c50:'Downtown and the diner',mod:'The mall and the park'}[e],a:'tdo',d:'out'});
 o.push({t:'Practice a hobby',s:'Grow your talents',a:'hobbyMenu'});
 o.push({t:'Help at home',s:'Family bond',a:'do',d:'home'});
 if(p.job)o.push({t:`Work at your job`,s:`${cap(p.job.n)}, ${p.job.pay} coins`,a:'tdo',d:'shift'});
 else if(TEENJOBS[e]&&st.age>=15&&p.path==='school')o.push({t:'Look for a part-time job',s:'Earn your own money',a:'jobHunt'});
 if((e==='mod'||e==='c50')&&st.age>=15&&!p.license)o.push({t:st.age>=16&&(p.drv||0)>=2?'Take your driving test':'Practice driving',s:st.age>=16&&(p.drv||0)>=2?'Written test and road test':'With a parent beside you',a:'tdo',d:'drive'});
 if(['anc','med','c19'].includes(e)&&!p.rider)o.push({t:'Learn to ride a horse',s:'Freedom on four legs',a:'tdo',d:'ride'});
 o.push({t:'Take care of your looks',s:'Looks matter'+(e==='med'||e==='anc'?' a lot in these times':''),a:'groom'});
 o.push({t:'Gossip and mischief',s:'Fun, but risky',a:'trouble'});
 if(REL[p.rel].p)o.push({t:`Go to the ${REL[p.rel].p}`,s:'Calm and community',a:'do',d:'worship'});
 if(p.coins>0)o.push({t:'Spend your coins',s:`You have ${p.coins}. No energy needed`,a:'shop'});
 o.push({t:'Rest',s:'Health and happiness',a:'do',d:'rest'});
 return o;
}
// ===== caught at school / by elders
function caught(t){const p=st.p;p.strikes++;bump('fam',-4);
 if(!inSchool()){t.push(`Word gets back to your family. ${p.mom.p==='strict'||p.dad.p==='strict'?'You get a long, stern lecture.':'They are disappointed, which is somehow worse.'}`);return}
 if(p.strikes===3){bump('happy',-6);gbump(-4);t.push('That is your third time in trouble. You are suspended from school for a week, and your parents are NOT happy.');log('Got suspended from school.')}
 else if(p.strikes>=5){t.push('That was the last straw. You are expelled! Your parents find you a new school across town. Your old classmates will not see you every day anymore.');log('Got expelled and moved to a new school.');p.strikes=0;p.repu.trouble=cl(p.repu.trouble-10);for(const n of known())if(n.kind==='school'||n.kind==='club')n.meter=cl(n.meter-10);p.club=null;D.push(['Expelled',false])}
 else{t.push(R(['You get detention.','Your parents get a call from school.','You spend lunch writing lines in an empty classroom.']))}}
// ===== recess
const RECESS={anc:[['Play chase in the square','tag'],['Play knucklebones','trade'],['Race the other kids','sports'],['Sit in the shade and listen','read'],['Explore the edge of town','edge']],med:[['Play tag in the churchyard','tag'],['Play marbles','trade'],['Play a ball game','sports'],['Sit and watch the clouds','read'],['Explore past the fence','edge']],c19:[['Play tag','tag'],['Jump rope','rope'],['Play marbles','trade'],['Play ball in the yard','sports'],['Read on the steps','read'],['Explore the edge of the yard','edge']],c50:[['Play tag','tag'],['Jump rope','rope'],['Go on the swings','swing'],['Play kickball','sports'],['Read on the bench','read'],['Explore by the fence','edge']],mod:[['Play tag','tag'],['Jump rope','rope'],['Go on the swings','swing'],['Play soccer','sports'],['Read on the bench','read'],['Explore the edge of the playground','edge']]};
const RX={};
Object.assign(A,{
 recess(){const L=RECESS[st.p.era];scene(st.p.stype==='tutor'?'Between lessons':'Recess',['The bell rings and everyone rushes outside. What do you want to do?'],[...L.map(([t,k])=>({t,s:{tag:'Run around',rope:'Count and jump',swing:'Go high',sports:'Team game',read:'Quiet time',trade:'Trade and play',edge:'Adventure'}[k],a:'rc',d:k})),{t:'Back',s:'Pick something else',a:'menu'}])},
 rc(k){const p=st.p;st.energy--;const t=[];
  ({tag:()=>{bump('happy',4);bump('health',2);t.push('You run until your lungs burn and you cannot stop laughing.')},rope:()=>{bump('happy',3);bump('health',2);t.push(`You make it to ${ri(20,80)} jumps before you trip. A new record!`)},swing:()=>{bump('happy',5);t.push('You swing so high your stomach flips. For a second it feels like flying.')},sports:()=>{bump('health',3);skill('sport',1);t.push('Your team plays hard. Mud on your knees, sun on your face.')},read:()=>{bump('smarts',2);bump('happy',1);t.push('You find a quiet spot and lose yourself in a story while everyone else shouts and plays.')},trade:()=>{bump('happy',3);t.push('You play and trade with the other kids. You win some and lose some.')},edge:()=>{bump('smarts',1);t.push('You poke around the far edge where the grown-ups never look.')}})[k]();
  const r=Math.random();
  if(r<.16){bump('health',-3);t.push('Then you trip and scrape your knee. It stings, but you are tough.');const f=bestFriend();if(f)t.push(say(f,'cheer'))}
  else if(r<.3&&k!=='read'){scene('Picked last',[...t,'Then two kids pick teams for a game. Name after name gets called... and you are picked last.'],[{t:'Laugh it off',s:'No big deal',a:'rcx',d:'last1'},{t:'Play your hardest',s:'Show them',a:'rcx',d:'last2'},{t:'Walk away',s:'Not worth it',a:'rcx',d:'last3'}]);return}
  else if(r<.42){scene('Playground fight',[...t,'Two kids start shoving each other over a ball. A crowd gathers, and one of them looks at you to take a side.'],[{t:'Break it up',s:'Be the peacemaker',a:'rcx',d:'fight1'},{t:'Get a teacher',s:'Play it safe',a:'rcx',d:'fight2'},{t:'Cheer them on',s:'Join the crowd',a:'rcx',d:'fight3'}]);return}
  else if(r<.54){scene('Let\'s trade',[...t,`A kid offers to trade ${{anc:'a shiny pebble',med:'a carved bone whistle',c19:'a rare marble',c50:'a baseball card',mod:'a rare trading card'}[p.era]} for your snack.`],[{t:'Trade',s:'Lose the snack',a:'rcx',d:'tr1'},{t:'Share your snack instead',s:'Be generous',a:'rcx',d:'tr2'},{t:'Say no thanks',s:'Keep your snack',a:'rcx',d:'tr3'}]);return}
  else if(r<.7&&st.npcs.length<npcCap()){const n=makeNPC('recess');n.kind='recess';meetScene(n,t,'menu');return}
  afterAct('Recess',t)},
 rcx(k){const t=[],f=bestFriend();
  ({last1:()=>{bump('happy',1);rbump('nice',2);t.push('You shrug and grin. Nobody can tease someone who does not care.')},last2:()=>{if(pr(.5)){bump('happy',6);rbump('pop',4);t.push('You score the winning point! Suddenly everyone wants you on their team.')}else{bump('happy',2);t.push('You play your heart out. You do not win, but you do not quit either.')}},last3:()=>{bump('happy',-3);t.push('You sit on the steps. It stings more than you want to admit.');if(f)t.push(`${f.first} comes to sit with you.`,say(f,'cheer'))},
   fight1:()=>{if(pr(.6)){rbump('nice',5);bump('happy',3);t.push('"Stop it, there is a whole field!" you say. They mumble and split up. A few kids look at you like a hero.')}else{bump('health',-3);rbump('pop',2);t.push('You step in and get bumped hard in the shoulder. At least the fight stops.')}},fight2:()=>{bump('smarts',1);t.push('The teacher marches over and both kids get in trouble. A couple of kids call you a tattletale.');rbump('pop',-2)},fight3:()=>{rbump('trouble',3);rbump('nice',-2);t.push('Everyone shouts until a teacher comes running. You get a stern look too.')},
   tr1:()=>{bump('happy',3);t.push('You walk away with your new treasure. Your stomach growls all afternoon, but it is worth it.')},tr2:()=>{rbump('nice',4);bump('happy',2);t.push('You split your snack in half. The kid looks surprised, then smiles. You made a friend today, maybe.')},tr3:()=>{t.push('You keep your snack. Fair is fair.')}})[k]();
  afterAct('Recess',t)},
 // ===== gossip and mischief
 trouble(){const p=st.p,teen=st.age>=13,sch=inSchool()&&st.season!==1,c=[];
  if(sch)c.push({t:teen?'Pull a prank':'Play a prank',s:'Popular with the rebels',a:'mis',d:'prank'});else c.push({t:'Play a prank on a neighbor',s:'Silly and risky',a:'mis',d:'vprank'});
  if(sch&&!teen)c.push({t:'Pass notes in class',s:'Giggles',a:'mis',d:'notes'});
  if(sch)c.push({t:'Talk back to the teacher',s:'Bold',a:'mis',d:'talk'});
  if(teen)c.push({t:'Sneak out at night',s:'Past curfew',a:'mis',d:'sneak'});
  c.push({t:'Spread a juicy rumor',s:'Gossip',a:'mis',d:'rumor'});
  if(known().some(n=>n.meter>=35))c.push({t:'Tell someone a friend\'s secret',s:'Very risky',a:'mis',d:'spill'});
  c.push({t:'Stop a rumor going around',s:'Be kind',a:'mis',d:'stop'});
  c.push({t:'Back',s:'Pick something else',a:'menu'});
  scene('Gossip and mischief',[`Your reputation right now: ${repLabel().toLowerCase()}. Being nice, popular or a troublemaker changes how people treat you.`],c)},
 mis(k){const p=st.p,e=p.era,t=[];st.energy--;const victim=()=>{const pool=NAMES[p.nk][pr(.5)?'g':'b'];return R(pool)};
  if(k==='prank'){t.push(R({anc:['You hide the teacher\'s writing stylus inside a melon.','You tie the teacher\'s sandal straps together while he naps.'],med:['You hide a frog in the teacher\'s desk.','You swap the ink with berry juice.'],c19:['You put a frog in the teacher\'s desk drawer.','You hide all the chalk in the stove pipe.'],c50:['You put a whoopee cushion on the teacher\'s chair.','You fill the teacher\'s desk drawer with ping pong balls.'],mod:['You switch the teacher\'s slides to cat pictures.','You fill a locker with balloons.']}[e]));rbump('pop',3);rbump('trouble',6);bump('happy',3);if(pr(.4))caught(t);else t.push('Nobody finds out who did it. The rebels are impressed.')}
  if(k==='vprank'){t.push(R(['You knock on doors and run away, laughing.','You swap two neighbors\' doormats.','You hide behind a fence and make ghost noises.']));rbump('trouble',4);bump('happy',3);if(pr(.35))caught(t);else t.push('Nobody catches you. You cannot stop giggling.')}
  if(k==='notes'){bump('happy',3);rbump('pop',1);t.push('You pass silly notes all lesson.');if(pr(.4)){t.push('The teacher catches one and reads it out loud. Your face turns bright red.');rbump('trouble',2);bump('happy',-3)}}
  if(k==='skip'){bump('happy',5);gbump(-3);rbump('trouble',6);rbump('pop',2);t.push(R(['You spend the day at the park instead of in class.','You and a friend sneak off and wander around town all day.']));if(pr(.35))caught(t)}
  if(k==='talk'){rbump('trouble',5);rbump('pop',3);t.push(`The teacher says something unfair, and you say "${R(['That makes no sense.','Why should I?','Maybe you should try teaching better.'])}" The class gasps.`);if(pr(.55))caught(t);else t.push('The teacher just stares, then moves on. Everyone talks about it at lunch.')}
  if(k==='sneak'){bump('happy',6);rbump('trouble',4);rbump('pop',3);const f=bestFriend();t.push(f?`You climb out the window and meet ${f.n} under the stars. You talk until the sky turns gray.`:'You climb out the window and walk through the sleeping town. Everything feels secret and exciting.');if(f)fbump(f,6);if(pr(.4)){st.grounded=1;bump('fam',-6);t.push('But when you sneak back in, your parent is waiting in the dark. You are grounded! Less free time next season.')}}
  if(k==='rumor'){const v=victim();rbump('pop',3);rbump('nice',-5);t.push(`You whisper that ${v} ${R(['still sleeps with a stuffed animal','got caught talking to a tree','has a secret crush on the teacher'])}. By the end of the day, everyone has heard it.`);if(pr(.3)){rbump('pop',-6);for(const n of known())fbump(n,-3,1);t.push(`Then someone tells ${v} it came from you. Now people are whispering about YOU.`)}}
  if(k==='spill'){const f=R(known().filter(n=>n.meter>=35));rbump('pop',4);t.push(`You tell a group of kids what ${f.n} told you in secret. They gasp. For a minute, you are the most interesting person around.`);if(pr(.6)){fbump(f,-22);rbump('nice',-6);t.push(`It gets back to ${f.first}.`,say(f,'hurt'))}}
  if(k==='stop'){rbump('nice',6);bump('happy',2);t.push(`Everyone is spreading a mean rumor about ${victim()}. You say, "That is not true, and even if it was, leave them alone." The whispering stops.`);const f=bestFriend();if(f&&f.pers==='kind'){fbump(f,4);t.push(say(f,'congrats'))}}
  if(['prank','vprank','skip','talk','sneak','rumor','spill'].includes(k)){let big=null;for(const n of known().filter(x=>x.meter>=20)){const v=pt(n).trouble+(k==='rumor'||k==='spill'?(n.pers==='nosy'?2:n.pers==='kind'||n.pers==='honest'?-3:0):0);fbump(n,v,1);if(!big||Math.abs(v)>Math.abs(big[1]))big=[n,v]}
   if(big&&big[1]>=3)t.push(`${big[0].first} loves it.`,say(big[0],'fun'));else if(big&&big[1]<=-3){const tl=pt(big[0]).tell&&k!=='rumor'&&pr(.3);t.push(`${big[0].first} is not impressed.${tl?` ${cap(P(big[0]).s)} even tells a grown-up.`:''}`);if(tl)caught(t)}}
  afterAct('Gossip and mischief',t)},
 // ===== shop
 shop(){const p=st.p,e=p.era;const it=SHOP.filter(s=>s.n[e]&&(!s.era||s.era.includes(e))&&st.age>=(s.min||5)&&st.age<=(s.max||99)&&!(s.keep&&p.items[s.k])&&(!s.need||p[s.need]));
  scene('Spend your coins',[`You have ${p.coins} coins. ${{poor:'Every coin is precious in your family.',working:'You worked hard for these.',comfortable:'You have a bit saved up.',rich:'Your allowance is generous.'}[p.cls]}`],[...it.map(s=>({t:cap(s.n[e]),s:`${s.c} coin${s.c>1?'s':''}${p.coins<s.c?', not enough yet':''}`,a:p.coins>=s.c?'buy':'shop',d:s.k})),{t:'Save your coins',s:'Back',a:'menu'}])},
 buy(k){const p=st.p,s=SHOP.find(x=>x.k===k);if(p.coins<s.c){A.shop();return}bump('coins',-s.c);if(s.keep){p.items[k]=1;log(`Bought ${s.n[p.era]}.`)}const r=s.f();scene(cap(s.n[p.era]),[`You buy ${s.n[p.era]}.`,r],[...(p.coins>0?[{t:'Keep shopping',s:'See what else there is',a:'shop'}]:[]),{t:'Back',s:'Pick an activity',a:'menu',m:1}],`${st.energy} energy left this ${per()}.`)}
});
