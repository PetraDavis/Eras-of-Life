// ===== GRUDGES BETWEEN YOUR FRIENDS (Petra 2026-12-14). p.fg = [{a,b,why,y,life}] (npc ids). Most fade in 1-2 yrs; stubborn/moody can keep one for life.
const fgFr=()=>known().filter(n=>n.meter>=30&&!n.hunterKid);
const fgL=()=>{const p=st.p;p.fg=p.fg||[];return p.fg.filter(g=>{const a=npc(g.a),b=npc(g.b);return a&&b&&!a.dead&&!b.dead&&!a.far&&!b.far})};
const fgHas=(a,b)=>fgL().some(g=>(g.a===a.id&&g.b===b.id)||(g.a===b.id&&g.b===a.id));
const fgEnd=g=>{const p=st.p;p.fg=(p.fg||[]).filter(x=>x!==g)};
const FGCLASH=[['bossy','stubborn'],['bossy','rebellious'],['showoff','honest'],['nosy','shy'],['moody','cheerful'],['ambitious','dreamy'],['bossy','bossy'],['stubborn','stubborn']];
const fgClash=(a,b)=>FGCLASH.some(([x,y])=>(a.pers===x&&b.pers===y)||(a.pers===y&&b.pers===x));
const FGWHY={rumor:(a,b)=>`${b.first} heard a rumor that ${a.first} has been saying mean things behind ${P(b).p} back. Now they are not speaking.`,
 crush:(a,b)=>`${a.first} and ${b.first} both have a crush on the same person, and it has turned ugly.`,
 secret:(a,b)=>`${a.first} told everyone a secret ${b.first} trusted ${P(a).o} with. ${b.first} is furious.`,
 picked:(a,b)=>`${b.first} got picked last for a team, and ${a.first} was the one picking. ${b.first} has not forgotten it.`,
 jealous:(a,b)=>`${a.first} is jealous of ${b.first}. Everything seems to come easy to ${P(b).o}, and ${a.first} cannot stand it.`,
 clash:(a,b)=>`${a.first} is ${PERS[a.pers]} and ${b.first} is ${PERS[b.pers]}, and they finally clash. Loudly.`};
const fgPeace=()=>.3+(typeof TL==='function'?TL('charm'):0)/120+((st.p.repu&&st.p.repu.nice)||0)/250;
const fgCur=()=>{const g=st.fgC&&(st.p.fg||[]).find(x=>x.k===st.fgC);return g?{g,a:npc(g.a),b:npc(g.b)}:null};
const FGEV=[
{id:'fg_start',w:4,ages:[7,99999],ok:()=>{const f=fgFr();return f.length>=2&&fgL().length<2&&st.p.fgsY!==st.year&&!st.p.jailT},h:'Your friends are fighting',
 t:()=>{st.p.fgsY=st.year;const f=fgFr().slice(0,8);let a,b;const cl=[];for(const x of f)for(const y of f)if(x!==y&&fgClash(x,y)&&!fgHas(x,y))cl.push([x,y]);
  if(cl.length&&pr(.5))[a,b]=R(cl);else{a=R(f);b=R(f.filter(x=>x!==a&&!fgHas(x,a)))||f.find(x=>x!==a)}
  const why=fgClash(a,b)&&pr(.6)?'clash':R(st.age>=12?['rumor','crush','secret','jealous','picked']:['rumor','secret','jealous','picked']);
  const life=['stubborn','moody'].some(x=>a.pers===x||b.pers===x)&&pr(.4);const g={a:a.id,b:b.id,why,y:st.year,life:life?1:0,k:'g'+st.year+'_'+a.id+b.id};st.p.fg=st.p.fg||[];st.p.fg.push(g);st.fgC=g.k;
  return[FGWHY[why](a,b),`Both of them want you on their side.`]},
 c:()=>{const q=fgCur();if(!q)return[['Okay','',()=>[]]];const{g,a,b}=q;return[
  [`Side with ${a.first}`,`${b.first} will be hurt`,()=>{fbump(a,5);fbump(b,-7);return[`${a.first} is so relieved. ${b.first} stops saving you a seat.`]}],
  [`Side with ${b.first}`,`${a.first} will be hurt`,()=>{fbump(b,5);fbump(a,-7);return[`${b.first} hugs you. ${a.first} gives you a cold look across the room.`]}],
  ['Stay out of it','Do not pick a side',()=>{fbump(a,-1);fbump(b,-1);return['You refuse to pick a side. Neither of them is thrilled, but neither of them is angry at you either.']}],
  ['Try to help them make up','Be the peacemaker',()=>{if(pr(fgPeace())){fgEnd(g);fbump(a,4);fbump(b,4);if(st.p.repu)rbump('nice',3);if(typeof tlUp==='function')tlUp('charm',1);return[`You get them both in the same room and make them actually talk. It is awkward, then it is tearful, then they are laughing. They both thank you.`]}fbump(a,-2);fbump(b,-2);return['You try, but it only makes things worse. "Stay out of it!" they both snap, at the exact same time.']}]]}},
{id:'fg_gossip',w:4,ages:[8,99999],ok:()=>fgL().length>0&&st.p.fggY!==st.year,h:'Gossip',
 t:()=>{st.p.fggY=st.year;const g=R(fgL());const [x,y]=pr(.5)?[g.a,g.b]:[g.b,g.a];st.fgG={x,y};const a=npc(x),b=npc(y);return[`${a.first} pulls you aside. "Can you believe ${b.first}? ${R([`${cap(P(b).s)} is SO fake.`,`${cap(P(b).s)} thinks ${P(b).s} is better than everyone.`,`Do not trust ${P(b).o} with anything.`])}" ${a.first} watches to see what you will say.`]},
 c:()=>{const a=npc(st.fgG.x),b=npc(st.fgG.y);return[['Pass it on','Tell '+b.first,()=>{fbump(b,2);fbump(a,-5);const g=fgL().find(z=>(z.a===a.id&&z.b===b.id)||(z.a===b.id&&z.b===a.id));if(g){g.y=st.year;if(pr(.3))g.life=1}if(st.p.repu)rbump('trouble',2);return[`You tell ${b.first}. ${cap(P(b).s)} is furious, and the fight gets even worse. ${a.first} finds out it was you.`]}],
  [`Defend ${b.first}`,'That is not fair',()=>{fbump(a,-3);fbump(b,2);if(st.p.repu)rbump('nice',2);return[`"That is not fair," you say. ${a.first} rolls ${P(a).p} eyes, but does not say anything else.`]}],
  ['Stay quiet','Just nod',()=>{fbump(a,1);return['You just nod. You feel a little bad about it later.']}]]}},
{id:'fg_hang',w:3,ages:[8,99999],ok:()=>fgL().length>0&&st.p.fghY!==st.year,h:'Awkward invite',
 t:()=>{st.p.fghY=st.year;const g=R(fgL());st.fgC=g.k;const a=npc(g.a),b=npc(g.b);return[`You are planning ${st.age<13?'a get-together':st.age<18?'a hangout':'a dinner'}, and you want both ${a.first} and ${b.first} there. But they are still not speaking.`]},
 c:()=>{const q=fgCur();if(!q)return[['Okay','',()=>[]]];const{g,a,b}=q;return[['Invite them both anyway','Maybe it will force them to talk',()=>{if(pr(.45+(g.life?-.25:0))){fgEnd(g);fbump(a,3);fbump(b,3);return[`It is SO awkward for the first hour. Then someone tells a story that makes both of them laugh, and suddenly they are talking again. You might have fixed it.`]}fbump(a,-3);fbump(b,-3);bump('happy',-3);g.y=st.year;return[`It is a disaster. ${a.first} leaves early, ${b.first} sulks all night, and somehow both of them are mad at you for it.`]}],
  [`Invite only ${a.first}`,'Keep the peace',()=>{fbump(a,3);fbump(b,-3);return[`You have fun with ${a.first}. ${b.first} hears all about it later and is hurt.`]}],
  [`Invite only ${b.first}`,'Keep the peace',()=>{fbump(b,3);fbump(a,-3);return[`You have fun with ${b.first}. ${a.first} finds out and is hurt.`]}]]}},
{id:'fg_lunch',w:3,ages:[12,18],ok:()=>fgL().length>0&&fgFr().length>=4&&st.p.fglY!==st.year&&!st.adult,h:'The lunch table splits',
 t:()=>{st.p.fglY=st.year;const g=R(fgL());st.fgC=g.k;const a=npc(g.a),b=npc(g.b);return[`The fight between ${a.first} and ${b.first} has gotten so big that your whole friend group is splitting in two. Half of them sit with ${a.first} now, and half with ${b.first}.`]},
 c:()=>{const q=fgCur();if(!q)return[['Okay','',()=>[]]];const{a,b}=q;const others=fgFr().filter(n=>n!==a&&n!==b);const half=Math.ceil(others.length/2);return[
  [`Sit with ${a.first}'s side`,'Pick a table',()=>{fbump(a,4);fbump(b,-5);others.slice(half).forEach(n=>fbump(n,-2));return['You sit with '+a.first+'. Some of your other friends look at you like you betrayed them.']}],
  [`Sit with ${b.first}'s side`,'Pick a table',()=>{fbump(b,4);fbump(a,-5);others.slice(0,half).forEach(n=>fbump(n,-2));return['You sit with '+b.first+'. Some of your other friends look at you like you betrayed them.']}],
  ['Switch tables every day','Stay friends with everyone',()=>{bump('happy',-2);if(st.p.repu)rbump('nice',2);return['You switch tables every day. It is exhausting, but you keep everyone as friends. Mostly.']}]]}},
{id:'fg_makeup',w:3,ages:[7,99999],ok:()=>fgL().some(g=>!g.life&&st.year-g.y>=1),h:'Friends again',
 t:()=>{const g=R(fgL().filter(g=>!g.life&&st.year-g.y>=1));fgEnd(g);const a=npc(g.a),b=npc(g.b);a.fgBff=b.id;b.fgBff=a.id;return[`Out of nowhere, ${a.first} and ${b.first} make up. They apologize, laugh about how silly it all was, and now they are closer than they ever were before.`]},
 c:()=>[['That is great','Finally',()=>{bump('happy',3);return['Things feel easy again. You did not realize how tense it had been.']}]]},
{id:'fg_life',w:3,ages:[20,99999],ok:()=>fgL().some(g=>g.life&&st.year-g.y>=3)&&st.p.fgwY!==st.year,h:'Still not speaking',
 t:()=>{st.p.fgwY=st.year;const g=R(fgL().filter(g=>g.life&&st.year-g.y>=3));st.fgC=g.k;const a=npc(g.a),b=npc(g.b);return[`At ${R(['your birthday party','a wedding','a big family dinner','a holiday party'])}, ${a.first} and ${b.first} still will not even look at each other. It has been ${st.year-g.y} years.`]},
 c:()=>{const q=fgCur();if(!q)return[['Okay','',()=>[]]];const{g,a,b}=q;return[['Seat them far apart','Keep the peace',()=>['You put them at opposite ends of the room. The night goes fine.']],['Make them talk','Enough is enough',()=>{if(pr(fgPeace()*.6)){fgEnd(g);fbump(a,3);fbump(b,3);return[`After all these years, it takes one honest conversation. They end the night hugging. Everyone cries.`]}fbump(a,-2);fbump(b,-2);return['They both walk out. Some grudges last forever.']}]]}}];
EV.push(...FGEV);for(const e of FGEV)EVM[e.id]=e;
// ordinary grudges fade after about 1-2 years
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);const p=st.p;if(!p||!p.fg)return;for(const g of [...p.fg]){const a=npc(g.a),b=npc(g.b);if(!a||!b||a.dead||b.dead){fgEnd(g);continue}if(!g.life&&st.year-g.y>=2&&pr(.6)){fgEnd(g);log(`${a.n} and ${b.n} finally got over their fight.`)}}}}
