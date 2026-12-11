// ===== the school day: happens automatically every school season (not summer). No energy needed.
function schoolDay(){const p=st.p;if(st.season===1||st.adult)return false;if(st.age>=6&&st.age<13)return !!p.school;if(st.age>=13)return p.path==='school'||p.path==='tutor';return false}
const CLASSTXT={anc:['Your teacher has you copy letters onto a wax tablet, again and again.','You practice sums with pebbles and recite old poems.'],med:['You copy Latin words while your teacher reads from a heavy book.','You learn about faraway kingdoms from a dusty map.'],c19:['You copy sums onto your slate while the stove crackles in the schoolhouse.','You recite a poem in front of the class. Your knees shake.'],c50:['Your teacher writes long division on the chalkboard.','You take notes while the radiator clanks.'],mod:['You practice reading and finish a math worksheet.','Your teacher puts a tricky problem on the board. You almost get it.']};
function schoolDayScene(t){const p=st.p,teen=st.age>=13,tut=p.stype==='tutor'||p.path==='tutor';ensure();if(p.gr==null)p.gr=cl(p.stats.smarts+ri(0,15),40,95);
 const where=tut?'lessons with your tutor':teen?'school':{temple:'the temple school'}[p.stype]||'school';
 if(pr(.25)&&st.age>=7){st.sdq=1;scene(`${SEASONS[st.season]}: a test today`,[...t,`At ${where} this season, your teacher announces a ${R(teen?['big test','surprise quiz','chapter test']:['spelling test','math test','reading quiz'])}.`],[{t:'Try your best',s:'Honest effort',a:'sdTest',d:'best'},{t:'Peek at a neighbor',s:'Cheat. Risky',a:'sdTest',d:'cheat'},{t:'Guess on everything',s:'Hope for luck',a:'sdTest',d:'guess'}]);return}
 const c=[{t:'Pay attention',s:'Better grades',a:'sdClass',d:'focus'},{t:teen?'Chat with friends':'Whisper with friends',s:'Fun, but risky',a:'sdClass',d:'chat'},{t:'Daydream out the window',s:'Relaxing',a:'sdClass',d:'dream'}];
 if(st.age>=9&&!tut)c.push({t:'Skip school',s:'Trouble if you get caught',a:'sdClass',d:'skip'});
 scene(`${SEASONS[st.season]} at ${where}`,[...t,`School is on. ${R(CLASSTXT[p.era])}`,'How do you spend class this season?'],c)}
Object.assign(A,{
 sdTest(k){const p=st.p,t=[];if(k==='best'){const s=p.stats.smarts+ri(-12,18);gbump(s>=75?5:s>=60?3:s>=45?1:-3);t.push(s>=65?'You know almost every answer. Your teacher writes "Well done!" at the top.':s>=45?'You get most of it right. Not bad!':'Your mind goes blank. Next time you will study more.')}
  if(k==='cheat'){if(pr(.35)){t.push('The teacher sees you looking!');gbump(-5);rbump('trouble',3);caught(t)}else{gbump(3);t.push('You copy a few answers. You get a good mark, but it does not feel very good.')}}
  if(k==='guess'){gbump(ri(-3,2));t.push('You guess on lots of questions. Some lucky, some not.')}
  bump('smarts',1);A.sdBreak(t)},
 sdClass(k){const p=st.p,t=[],f=bestFriend();
  if(k==='focus'){bump('smarts',ri(1,3)+(p.mentor?1:0));gbump(1+Math.round((p.stats.smarts-40)/20));t.push('You listen carefully and take good notes. It is starting to make sense.')}
  if(k==='chat'){bump('happy',3);gbump(-1);if(f){fbump(f,4);t.push(`You and ${f.first} whisper and giggle all lesson.`)}else t.push('You chat with whoever sits next to you.');if(pr(.3)){t.push('The teacher catches you and moves your seat.');rbump('trouble',2)}}
  if(k==='dream'){bump('happy',2);t.push(R(['You watch the clouds drift by and imagine flying away on one.','You doodle in the margins and dream up a whole adventure.']))}
  if(k==='skip'){bump('happy',4);gbump(-4);rbump('trouble',5);rbump('pop',2);t.push(R(['You sneak away and spend the day at the river instead.','You hide out somewhere fun until school lets out.']));if(pr(.4)){caught(t)}}
  if(k==='skip'){afterAct('Skipping school',t);return}
  A.sdBreak(t)},
 sdBreak(t){const p=st.p;
  if(st.age<13){const L=RECESS[p.era];scene(p.stype==='tutor'?'Between lessons':'Recess',[...t,p.stype==='tutor'?'Your tutor lets you go outside for a break.':'Then the bell rings for recess! Everyone rushes outside.'],L.map(([x,k])=>({t:x,s:'Recess',a:'rcFree',d:k})));return}
  const g=p.group,m=g?known().filter(n=>grpOf(n)===g):[];
  scene('Lunch',[...t,'At lunch, where do you sit?'],[{t:g?`With ${GRP[g]}`:'With whoever is around',s:m.length?m.slice(0,2).map(n=>n.first).join(' and '):'Your usual spot',a:'sdLunch',d:'grp'},{t:'With someone sitting alone',s:'Be kind',a:'sdLunch',d:'new'},{t:'Alone, with a book',s:'Quiet',a:'sdLunch',d:'alone'}])},
 sdLunch(k){const p=st.p,t=[];
  if(k==='grp'){const m=p.group?known().filter(n=>grpOf(n)===p.group):[];for(const n of m)fbump(n,3,1);bump('happy',3);t.push(m.length?`You laugh with ${m.slice(0,3).map(n=>n.first).join(', ')}.`:'You talk and eat and the time flies.');if(m.length)t.push(say(R(m),'fun'))}
  if(k==='new'){rbump('nice',3);if(st.npcs.length<npcCap()){const n=makeNPC('school');meetScene(n,['You sit down next to someone eating alone.'],'menu');return}t.push('You sit with someone eating alone. They look grateful.')}
  if(k==='alone'){bump('smarts',1);bump('happy',1);t.push('You read and eat in peace.')}
  afterAct('After school',t)},
 rcFree(k){st.energy++;A.rc(k)}
});
