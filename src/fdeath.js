// ===== FRIENDS CAN PASS AWAY. Mostly old age; rarely illness or accidents (more in older eras). Close friends get a goodbye scene.
const FDCH={anc:.0025,med:.0025,c19:.0018,c50:.0007,mod:.0002,fut:.0001,futd:.0008};
const fdAge=n=>{if(n.aoff==null)n.aoff=(n.age??st.age)-st.age;return st.age+n.aoff};
const fdEra=()=>typeof isFut==='function'&&isFut()?(typeof FD==='function'&&FD()?'futd':'fut'):st.p.era;
const _nyFD=newYear;newYear=function(){_nyFD.apply(this,arguments);const p=st.p;if(!p||st.dead)return;const L=Math.max(LIFE[p.era]||70,68),mine=[p.partner,p.date];
 for(const n of st.npcs){if(!n.met||n.dead||n.lost||n.meter<20||mine.includes(n.id)||(p.fdQ||[]).some(q=>q.id===n.id))continue;const a=fdAge(n),extra=n.sp&&typeof SP!=='undefined'&&SP[n.sp]?SP[n.sp].life||0:0;let cause=null;
  if(a>L-8+extra&&pr(Math.min(.6,(a-(L-8+extra))/45)))cause='old';else if(a>=16&&pr(FDCH[fdEra()]||.001))cause=pr(.6)?'ill':'acc';if(!cause)continue;
  if(n.meter>=40&&!n.far){p.fdQ=p.fdQ||[];p.fdQ.push({id:n.id,c:cause})}else{fdDie(n,cause);st.msg=st.msg||[];st.msg.push(`You hear that ${n.n}${n.far?`, back in ${n.farFrom||'your old town'},`:''} has passed away${cause==='old'?' of old age':''}. You remember ${R(['their laugh','the time you spent together','how kind they were to you'])}.`)}}};
function fdDie(n,cause){const p=st.p;n.dead=1;p.lostF=p.lostF||[];p.lostF.push(n.n);log(`Your friend ${n.n} passed away${cause==='old'?' of old age':''}.`);bump('happy',n.meter>=40?-8:-2);if(n.love&&typeof lvEnd==='function')lvEnd(n)}
const _bsFD=beginSeason;beginSeason=function(){_bsFD();const p=st.p;if(!p||!p.fdQ||!p.fdQ.length||!(st.sc&&(st.sc.hint||'').endsWith('Each activity uses 1.')))return;const q=p.fdQ.shift();const n=npc(q.id);if(!n||n.dead)return;const old=st.sc.t;evScene(q.c==='acc'?'fd_news':'fd_bye',q);st.sc.t.unshift(...old)};
const FDEV=[
{id:'fd_bye',kind:'menu',once:0,h:'Saying goodbye',
 t:c=>{const n=npc(c.id);return[c.c==='old'?`${n.n} is very old now, and very weak. ${cap(P(n).p)} family sends word: ${P(n).s} would like to see you.`:`${n.n} has fallen very sick. ${{anc:'The healers say there is nothing more they can do.',med:'The healers have tried everything.',c19:'The doctor says there is little hope.',c50:'The doctors say it is serious.',mod:'The doctors say there is not much time.',fut:'Even the medical bots cannot fix this one.',futd:'The clinic will not treat people with low scores. It is so unfair.'}[fdEra()]}`]},
 c:c=>{const n=npc(c.id);return[['Visit and say goodbye','Be there',()=>{fdDie(n,c.c);bump('happy',3);bump('fam',2);return[`You sit by ${n.first}'s side and talk about old times. ${cap(P(n).s)} squeezes your hand. "${R(['You were the best friend I ever had.','Thank you for everything.','Do not be sad for too long, okay?'])}"`,`A few days later, ${n.first} passes away peacefully. You are glad you went.`]}],
  ['Send a letter','Words from the heart',()=>{fdDie(n,c.c);return[`You write ${n.first} a long letter about everything ${P(n).s} meant to you. ${cap(P(n).p)} family says ${P(n).s} read it the day before ${P(n).s} passed away.`]}],
  ['You cannot bear to go','Too hard',()=>{fdDie(n,c.c);bump('happy',-4);return[`You cannot face it. ${n.first} passes away soon after. You wish you had gone.`]}]]}},
{id:'fd_news',kind:'menu',once:0,h:'Terrible news',
 t:c=>{const n=npc(c.id);fdDie(n,'acc');return[`Terrible news: ${n.n} has died in ${{anc:'a fall from the cliffs',med:'a riding accident',c19:'a mill accident',c50:'a car crash',mod:'a car crash',fut:'a hover-car crash',futd:'a factory accident'}[fdEra()]}. You cannot believe it.`]},
 c:c=>{const n=npc(c.id);return[['Go to the funeral','Say goodbye',()=>{bump('fam',2);for(const x of known().filter(x=>x.meter>=40).slice(0,3))fbump(x,3,1);return[`Everyone who loved ${n.first} is there. You share stories, and somehow, you even laugh a little.`]}],
  [`Comfort ${n.first}'s family`,'Bring food, stay a while',()=>{rbump('nice',2);bump('happy',2);return[`You visit ${n.first}'s family with food and stay for hours. They tell you ${n.first} talked about you all the time.`]}],
  ['Remember them quietly','In your own way',()=>{bump('happy',1);return[`You go to your special place and think about ${n.first}. You will never forget ${P(n).o}.`]}]]}}];
EV.push(...FDEV);for(const e of FDEV)EVM[e.id]=e;
const _treeFD=A.tree;A.tree=function(){_treeFD.apply(this,arguments);const L=st.p.lostF;if(L&&L.length&&st.sc)st.sc.t.push(`Friends you lost: ${L.join(', ')}`)};
const _reFD=renderEnd;renderEnd=function(){_reFD();const L=st.p.lostF;if(!L||!L.length)return;const dl=document.querySelector('#app .facts');if(dl)dl.insertAdjacentHTML('beforeend',`<div><dt>Friends remembered</dt><dd>${esc(L.join(', '))}</dd></div>`)};
