// ===== friends ask YOU to hang out (new in all lives; old saves just start getting invites)
const HGACT={
 kid:{anc:['play by the river','build a little fort out of reeds','chase goats in the field','have a sleepover by the fire'],med:['play knights in the woods','climb the old oak tree','go fishing at the millpond','have a sleepover in the hayloft'],c19:['play marbles','go sledding or swimming, depending on the weather','build a tree fort','have a sleepover'],c50:['ride bikes around the block','play baseball in the street','catch fireflies','have a sleepover'],mod:['play video games','build a blanket fort','ride scooters at the park','have a sleepover']},
 teen:{anc:['swim in the river','watch the games in the square','wander the market','sneak out to watch the stars'],med:['go to the fair','wander the market stalls','watch the archers practice','go to the harvest dance'],c19:['go skating','take a walk in the park','go to the county fair','watch the traveling show'],c50:['go to the soda fountain','see a movie at the drive-in','go to the roller rink','listen to records'],mod:['go to the mall','see a movie','get bubble tea','go to the skate park']},
 adult:{anc:['share a meal','go to the festival','walk by the river','play a board game by the fire'],med:['meet at the tavern','go to the market fair','have dinner together','play dice and cards'],c19:['have tea','go to a dance hall','take a long walk','have dinner together'],c50:['have coffee at the diner','go bowling','have a dinner party','play cards'],mod:['get coffee','have dinner out','have a game night','go to a concert']}};
const HGFUT={kid:['play in the hover park','build a fort in the holo-room','race toy drones','have a sleepover'],teen:['go to the sky mall','watch a holo-movie','get synth-shakes','ride the mag-rail for fun'],adult:['get coffee at the orbit cafe','have a game night','go to a zero-g concert','have dinner out']};
const HGQUIET=['shy','calm','bookish','kind','moody'],HGWILD=['rebellious','brave','funny','sporty'];
const hgBr=()=>st.age<13?'kid':st.age<18?'teen':'adult';
function hgAct(n){const b=hgBr(),p=st.p;if(typeof isFut==='function'&&isFut())return R(HGFUT[b]);let l=HGACT[b][p.era]||HGACT[b].mod;
 if(HGQUIET.includes(n.pers))l=l.filter(x=>!/dance|concert|fair|mall|movie|games in/.test(x)).concat(b==='adult'?['have a quiet cup of tea at home','read together in the park']:['draw and read comics together','go for a quiet walk']);
 if(HGWILD.includes(n.pers))l=l.concat(b==='kid'?['explore somewhere you are NOT supposed to go']:b==='teen'?['sneak out after dark']:['try something a little reckless']);
 if(n.hob&&typeof TAL!=='undefined'&&TAL[n.hob]&&pr(.3))return`do ${TAL[n.hob].toLowerCase()} together`;
 return R(l)}
function hgKids(){return (st.p.kids||[]).filter(k=>!k.dead&&!k.thinkDead&&st.age-k.b<10)}
const HGASK={kid:n=>R([`${n.first} runs up to you. "Wanna come over Saturday? We could %A!"`,`${n.first} slips you a note: "Come play? We can %A."`]),teen:n=>R([`${n.first} catches you after class. "Hey, want to %A this weekend?"`,`"We should %A," ${n.first} says. "You in?"`]),adult:n=>R([`${n.first} gets in touch. "It has been too long! Want to %A?"`,`"Are you free this week?" ${n.first} asks. "Let's %A."`])};
const HGEV=[{id:'hg_inv',w:0,kind:'menu',get h(){return'An invitation'},
 t:c=>{const n=npc(c.n),b=hgBr();if(c.v==='want')return[R([`${n.first} suddenly wants to hang out. "Come over! Oh, and bring your homework. And maybe a few coins?"`,`${n.first} invites you over, being extra sweet. You get the feeling ${P(n).s} wants something.`])];
  if(c.v==='play')return[`${n.first} asks if your kids want a playdate with ${P(n).p} little ones. "We could ${c.a} while they play!"`];
  if(c.v==='group')return[`Your whole friend group is going to ${c.a}, and ${n.first} asks you to come. "It would not be the same without you!"`];
  return[HGASK[b](n).replace('%A',c.a)]},
 c:c=>{const n=npc(c.n);const yes=()=>{st.energy=Math.max(0,st.energy-1);n.noC=0;n.seen=1;return hgYes(n,c)};const o=[['Say yes','Uses 1 energy',yes]];
  o.push(['Make a good excuse','"I wish I could, but..."',()=>{if(pr(.45+st.p.stats.smarts/250)){n.noC=(n.noC||0)+.5;return[`${n.first} nods. "Next time, then!" ${cap(P(n).s)} totally understands.`]}n.noC=(n.noC||0)+1;fbump(n,-3);return[`Your excuse sounds a little made up. ${n.first} says "Okay..." but looks hurt.`]}]);
  o.push(['Say no','Not this time',()=>{n.noC=(n.noC||0)+1;fbump(n,-4);if(n.noC>=3){n.noC=0;n.hgStop=st.age+2;fbump(n,-8);return[`${n.first} sighs. "You always say no. I guess you just do not want to hang out with me." ${cap(P(n).s)} stops asking for a while.`]}return[`"Oh. Okay," ${n.first} says. Maybe next time.`]}]);
  return o}},
 {id:'hg_left',w:0,kind:'menu',h:'Left out',
 t:c=>[st.age>=13&&MODX()?`You see photos online: your whole friend group went out together, and nobody invited you.`:`You find out your friends all got together last weekend, and nobody asked you to come.`],
 c:c=>{const l=c.ids.map(npc).filter(Boolean);return[
  ['Ask them why','Be brave',()=>{if(pr(.5)){for(const n of l)fbump(n,5,1);return['"We thought you were busy!" they say, embarrassed. Next time, you are the first one they ask.']}for(const n of l)fbump(n,-2,1);bump('happy',-3);return['They shrug. "You just have not been around much." It stings, but at least you know.']}],
  ['Make your own plans','Invite them first',()=>{st.energy=Math.max(0,st.energy-1);for(const n of l)fbump(n,6,1);bump('happy',3);return['You invite everyone over yourself. Most of them come, and it is a great time.']}],
  ['Let it go','Find other friends',()=>{bump('happy',-4);return['It hurts. Maybe it is time to spend more time with other people.']}]]}}];
const MODX=()=>st.p&&st.p.era==='mod';
function hgYes(n,c){const t=[],a=c.a;bump('happy',4);
 if(c.v==='want'){const lose=Math.min(st.p.coins,ri(1,4));if(lose)bump('coins',-lose);fbump(n,2);t.push(`You go over. ${n.first} spends most of the time asking for help and ${lose?`"borrowing" ${lose} coin${lose>1?'s':''}`:'favors'}. It does not feel like much of a hangout.`);if(pr(.35)){n.fakeK=1;t.push(`On the way home you realize ${n.first} only ever calls when ${P(n).s} wants something.`)}return t}
 if(c.v==='play'){for(const k of hgKids())k.bond=cl((k.bond||60)+3);fbump(n,7);t.push(`The kids play happily while you and ${n.first} ${a}. It is the most relaxed afternoon in ages.`);return t}
 if(c.v==='group'){for(const id of c.ids){const m=npc(id);if(m)fbump(m,5,1)}fbump(n,4);t.push(`You all ${a}. It is loud and silly and perfect.`)}
 else{fbump(n,ri(6,10));t.push(`You and ${n.first} ${a}.`)}
 const quiet=HGQUIET.includes(n.pers),wild=HGWILD.includes(n.pers),crush=st.p.crush&&npc(st.p.crush);
 const m=wp([['joke',4],['secret',quiet?4:2],['crush',crush&&crush!==n&&st.age>=10?3:0],['trouble',wild?4:1],['fight',(n.pers==='bossy'||n.pers==='moody'?1.5:.6)*(n.meter>=70?.5:1)],['plain',4]])[0];
 if(m==='joke'){n.joke=1;fbump(n,3,1);t.push(R([`Something ridiculous happens, and it becomes your inside joke forever. You only have to say one word to make each other laugh.`,`You laugh so hard you can not breathe. Now you have an inside joke nobody else gets.`]))}
 if(m==='secret'){n.trust=1;fbump(n,4,1);t.push(`Later, ${n.first} gets quiet and tells you something ${P(n).s} has never told anyone. You promise to keep it safe.`)}
 if(m==='crush'){fbump(crush,3,1);if(crush.rom!=null)crush.rom=cl(crush.rom+4);bump('happy',3);t.push(`And then ${crush.first} shows up! You try to act normal. ${n.first} elbows you and grins the whole time.`)}
 if(m==='trouble'){t.push(st.age<18?`It gets a little out of hand, and you both get caught. Your parents are NOT happy.`:`It gets a little out of hand. You both laugh about it later, mostly.`);if(st.age<18){bump('fam',-3);if(st.p.repu)rbump('trouble',2)}fbump(n,2,1)}
 if(m==='fight'){fbump(n,-9);t.push(`Halfway through, you and ${n.first} get into an argument over something silly. You both go home grumpy.`)}
 if(m==='plain')t.push(say(n,'fun'));
 return t}
EV.push(...HGEV);for(const e of HGEV)EVM[e.id]=e;
// pick who invites you, at the start of a turn
const _bsHG=beginSeason;beginSeason=function(){_bsHG();const p=st.p;if(!p||st.dead||!(st.sc&&(st.sc.hint||'').endsWith('Each activity uses 1.')))return;if(st.sc.h==='An invitation'||st.age<5)return;
 if(st.sc.t.some(x=>/Your secret is out|passed away/.test(x)))return;
 const turn=st.age*4+(st.season||0);const pool=known().filter(n=>!n.far&&!n.dead&&n.meter>=25&&!(n.hgStop>st.age)&&n.id!==p.partner&&!(n.hgT>turn-(st.yearly?4:3)));
 // being left out by your friend group
 if(p.group&&st.age>=10&&st.age<30&&typeof grpOf==='function'){const g=known().filter(n=>!n.far&&grpOf(n)===p.group);if(g.length>=2){const avg=g.reduce((a,n)=>a+n.meter,0)/g.length;if(avg<32&&pr(.12)){const old=st.sc.t;evScene('hg_left',{ids:g.map(n=>n.id)});st.sc.t.unshift(...old);return}
   if(avg>=45&&pr(.1)){const n=R(g);const old=st.sc.t;evScene('hg_inv',{n:n.id,v:'group',a:hgAct(n),ids:g.map(n=>n.id)});st.sc.t.unshift(...old);return}}}
 if(!pool.length)return;
 const w=pool.map(n=>[n,(n.meter/50)**2*(n.fake&&!n.fakeK?.8:1)]);const tot=w.reduce((a,x)=>a+x[1],0);
 if(!pr(Math.min(.3,.08+tot*.04)))return;
 let r=Math.random()*tot,n=w[0][0];for(const [m,v] of w){r-=v;if(r<=0){n=m;break}}
 n.hgT=turn;let v='solo';if(n.fake&&!n.fakeK&&pr(.6))v='want';else if(st.age>=20&&hgKids().length&&pr(.35))v='play';
 const old=st.sc.t;evScene('hg_inv',{n:n.id,v,a:hgAct(n)});st.sc.t.unshift(...old)};

// ===== someone wants to be YOUR friend
const HGNEW=[{id:'hg_new',w:0,kind:'menu',h:'Someone wants to be friends',
 t:c=>{const n=npc(c.n),b=hgBr(),pp=P(n);const why={looks:`${pp.s==='he'?'He':'She'} keeps glancing at you, then finally walks over. "Hi! I have wanted to talk to you for ages."`,pop:`"Everyone says you are really fun," ${pp.s} says with a big smile. "Can I hang out with you guys sometime?"`,hobby:`"Wait, you like ${c.hob}? Me too! Nobody else around here does."`,nice:`"You were really kind to someone the other day. I saw. I would like to be friends with someone like that."`,lonely:`${pp.s==='he'?'He':'She'} is new around here and does not know anyone yet. ${cap(pp.s)} shyly asks if ${pp.s} can sit with you.`,same:`"You are kind of like me, I think," ${pp.s} says. "Want to be friends?"`,money:`${pp.s==='he'?'He':'She'} is suddenly super friendly, and keeps asking about your family and your nice things.`,status:`${pp.s==='he'?'He':'She'} acts very interested in you, but keeps looking around to see who is watching.`}[c.why];
  const where={kid:'At school',teen:'One day',adult:'Out of nowhere'}[b];return[`${where}, ${n.n}, ${aPers(n)} ${n.g==='girl'?(st.age>=18?'woman':'girl'):(st.age>=18?'man':'boy')}, comes up to you.`,why]},
 c:c=>{const n=npc(c.n);return[
  ['Be friends!','Say yes',()=>{meetNPC(n,12,1);fbump(n,8);bump('happy',4);return[R([`You start talking and do not stop for an hour. ${n.first} is great.`,`${n.first} lights up. "Really? Yay!" You have a new friend.`]),say(n,'greet')]}],
  ['Be polite','Keep it casual',()=>{meetNPC(n,0,1);return[`You chat for a bit. ${n.first} seems nice enough. Maybe you will get to know ${P(n).o} better later.`]}],
  ['No thanks','Not interested',()=>{n.met=1;n.seen=1;n.meter=5;n.far=1;if(['bossy','proud','moody'].includes(n.pers)&&pr(.4)){n.far=0;n.riv=35;return[`${n.first}'s face goes red. "Fine. Your loss." You get the feeling ${P(n).s} will not forget this.`]}return[`${n.first} looks disappointed, but nods and walks away.`]}]]}}];
EV.push(...HGNEW);for(const e of HGNEW)EVM[e.id]=e;
const _bsHGN=beginSeason;beginSeason=function(){_bsHGN();const p=st.p;if(!p||st.dead||st.age<5||!(st.sc&&(st.sc.hint||'').endsWith('Each activity uses 1.')))return;
 if(/^(An invitation|Left out|Your secret is out)/.test(st.sc.h||''))return;
 const looks=p.stats.looks,pop=p.repu?p.repu.pop:20,nice=p.repu?p.repu.nice:20,few=known().filter(n=>!n.far).length<3;
 const ch=.04+(looks>=65?.03:0)+(pop>=45?.04:0)+(few?.05:0);if(!pr(ch))return;
 const hobs=Object.keys(p.found||{}).filter(k=>typeof TAL!=='undefined'&&TAL[k]);
 const why=wp([['looks',looks>=60?3:0],['pop',pop>=40?3:0],['hobby',hobs.length?3:0],['nice',nice>=40?2:0],['lonely',2],['same',2],['money',p.cls==='rich'||p.coins>=30?1.5:0],['status',pop>=50?1.5:0]])[0];
 const n=makeNPC(st.age>=18?(st.p.career?'work':'neighbor'):(st.age>=6&&p.school?'school':'neighbor'));if(st.adult)n.age=st.age+ri(-6,6);
 if(why==='money'){n.fake='money'}if(why==='status'){n.fake='climb'}
 const c={n:n.id,why};if(why==='hobby'){const k=R(hobs);n.hob=k;c.hob=TAL[k].toLowerCase()}if(why==='same'&&typeof PERSK!=='undefined')n.pers=PERSK.includes(p.pers)?p.pers:n.pers;
 const old=st.sc.t;evScene('hg_new',c);st.sc.t.unshift(...old)};
// ===== grown kids: not all of them move away
const KSTAY={anc:[.45,.4],med:[.4,.4],c19:[.3,.4],c50:[.15,.45],mod:[.25,.35],fut:[.2,.35]};
function kStay(k,e,t){const fe=typeof isFut==='function'&&isFut()?'fut':e;const [h,nr]=KSTAY[fe]||[.25,.35];const r=Math.random();
 if(r<h){k.home=1;log(`${k.n} grew up and stayed at home.`);t.push(R([`${k.n} is grown up now, but stays at home${e==='anc'||e==='med'?' to help with the family work':''} while working as a ${k.job}. The house is still lively.`,`${k.n} decides to keep living at home for now and works as a ${k.job}. You secretly love it.`]))}
 else if(r<h+nr){k.near=1;log(`${k.n} grew up and moved nearby.`);t.push(`${k.n} grows up and moves into a place just down the road, working as a ${k.job}. ${k.g==='girl'?'She':'He'} still drops by all the time.`)}
 else{log(`${k.n} grew up and moved away.`);t.push(`${k.n} grows up and moves away to become a ${k.job}. The house feels quiet.`)}}
// yearly: kids at home help out and may move out later; nearby kids visit
const _nyKS=newYear;newYear=function(){_nyKS.apply(this,arguments);const p=st.p;if(!p||st.dead)return;
 for(const k of p.kids||[]){if(k.dead||k.thinkDead||!k.out)continue;const a=st.age-k.b;
  if(k.home){k.bond=cl((k.bond||60)+1);if(st.age>=60&&pr(.4)){bump('health',1);if(pr(.3)){st.msg=st.msg||[];st.msg.push(`${k.n} helps take care of you around the house.`)}}
   if((k.wed&&pr(.35))||(a>=26&&pr(.12))){k.home=0;k.near=pr(.6)?1:0;log(`${k.n} moved out${k.near?' to a place nearby':''}.`)}}
  else if(k.near){if(pr(.5)){k.bond=cl((k.bond||60)+1);bump('happy',1)}if(pr(.03)){k.near=0;log(`${k.n} moved further away.`)}}
  else if(st.age>=60&&a>=30&&pr(.04)){k.near=1;log(`${k.n} moved back to be closer to you.`)}}};
// ===== childhood family moves: most kids grow up in one hometown (decided once per life)
const FMCH={anc:.1,med:.12,c19:.28,c50:.3,mod:.32};
function famMoves(){const p=st.p;if(p.famMv==null){let c=FMCH[p.era]??.3;if(typeof isFut==='function'&&isFut())c=.3;if(p.cls==='poor')c+=.08;if(p.cls==='rich')c-=.06;p.famMv=pr(c)?1:0}return p.famMv===1}
for(const id of ['fm_move']){const e=EVM[id];if(!e)continue;const ok0=e.ok;e.ok=function(){return famMoves()&&(!ok0||ok0.apply(this,arguments))}}
{const e=EVM.mv_flee;if(e){const ok0=e.ok;e.ok=function(){const p=st.p;if(p.flee==null)p.flee=pr(.25)?1:0;return p.flee===1&&(!ok0||ok0.apply(this,arguments))}}}
