// ===== MOVING AND TRAVEL (adults). p.immig={from,y} after moving country.
const MOVECOST=()=>({anc:20,med:20,c19:15,c50:15,mod:15}[st.p.era]);
const TRIPS={anc:[['a pilgrimage to a great temple',5],['a journey to the sea',4],['a trip to the biggest city in the land',5]],
 med:[['a pilgrimage to a famous shrine',5],['the great fair in another town',4],['a journey to the coast',5]],
 c19:[['a train ride to the big city',5],['a week at a seaside resort',7],['a trip to the mountains',6]],
 c50:[['a road trip across the country',7],['a national park',5],['a week at the beach',6]],
 mod:[['a beach vacation',8],['a trip abroad',14],['a theme park',7],['a camping trip',4]]};
const moveBlocked=()=>{const p=st.p;return !!p.royal||p.jailT>0||!!p.college};
const _adultActsT=adultActs;
adultActs=function(){const o=_adultActsT(),p=st.p;if(p.jailT>0)return o;const i=o.findIndex(x=>x.a==='homeMenu');const add=[{t:'Take a trip',s:'See somewhere new',a:'tripMenu'}];if(!moveBlocked()&&st.p.lastMove!==st.year)add.push({t:'Move somewhere new',s:'A new town, or a new country',a:'moveMenu'});o.splice(i<0?o.length:i,0,...add);return o};
Object.assign(A,{
 tripMenu(){const p=st.p,L=TRIPS[p.era];scene('Take a trip',['Where would you like to go?'],[...L.map(([n,c],i)=>({t:cap(n),s:`${c} coins${p.coins<c?', not enough yet':''}`,a:p.coins>=c?'trip':'tripMenu',d:i})),{t:'Back',s:'Not now',a:'menu'}])},
 trip(i){const p=st.p,[n,c]=TRIPS[p.era][i],sp=partner(),t=[];st.energy--;bump('coins',-c);bump('happy',ri(6,10));log(`Went on ${n}.`);
  t.push(`You go on ${n}.`,R(['It is everything you hoped for. You come home with a hundred stories.','You see things you never imagined. The world is so much bigger than your town.','You eat strange new food, get a little lost, and love every minute.']));
  if(sp&&together()){sp.rom=cl((sp.rom||50)+8);t.push(`${sp.first} holds your hand the whole way. It feels like falling in love all over again.`)}
  if(pr(.2)){bump('happy',-3);t.push(R(['One thing goes wrong: you lose your bag on the way. You laugh about it later.','It rains for three days straight. You play cards and make the best of it.']))}
  if(['anc','med'].includes(p.era)&&pr(.15)){bump('health',-3);t.push('The road is long and hard. You come home tired and footsore, but you made it.')}
  if(pr(.3)&&st.npcs.length<npcCap()+2){const m=makeNPC('newcomer');m.age=st.age+ri(-6,6);meetScene(m,t,'menu');return}
  afterAct('A trip',t)},
 moveMenu(){const p=st.p,c=cty(),e=p.era,mc=MOVECOST();const towns=c.t.filter(x=>x!==p.town);const others=C[e].map((x,i)=>[x,i]).filter(([x,i])=>i!==p.cn&&!x.clan);
  const o=[{t:`Move to ${towns[0]}`,s:'Another town in your country, 5 coins',a:p.coins>=5?'moveTo':'moveMenu',d:'t:'+towns[0]}];
  if(towns[1])o.push({t:`Move to ${towns[1]}`,s:'Another town in your country, 5 coins',a:p.coins>=5?'moveTo':'moveMenu',d:'t:'+towns[1]});
  const pick=e==='c19'?others.filter(([x])=>x.n==='USA').concat(others.filter(([x])=>x.n!=='USA').slice(0,2)):others.sort(()=>Math.random()-.5).slice(0,3);
  for(const [x,i] of pick)o.push({t:e==='c19'&&x.n==='USA'?'Emigrate to America':`Move to ${x.n}`,s:`A new country, ${mc} coins${p.coins<mc?', not enough yet':''}`,a:p.coins>=mc?'moveTo':'moveMenu',d:'c:'+i});
  o.push({t:'Stay where you are',s:'Home is home',a:'menu'});
  scene('Move somewhere new',[`You have lived in ${p.town} for a long time. Is it time for a change? ${e==='anc'||e==='med'?'In these times, a long journey can take months, and moving far away is a huge step.':e==='c19'?'Millions of people are crossing oceans for a new life in these years.':''}`],o)},
 moveTo(d){const p=st.p,[k,v]=d.split(':'),old=cty(),t=[];st.energy--;p.lastMove=st.year;
  const fam=[partner()&&together()?partner().first:null,...kidsOf().filter(x=>x.age<18).map(x=>x.n)].filter(Boolean);
  if(k==='t'){bump('coins',-5);p.town=v;for(const n of known())n.meter=cl(n.meter-10);log(`Moved to ${v}.`);t.push(`You pack up everything and move to ${v}.${fam.length?` ${fam.join(' and ')} come${fam.length>1?'':'s'} with you.`:''}`,'New streets, new faces. Your old friends promise to visit.')}
  else{const i=+v,nc=C[p.era][i];bump('coins',-MOVECOST());p.immig={from:old.n,y:st.year};p.cn=i;p.clan=null;{const a=nc.a.find(x=>x[1]===p.nk),mx=Math.max(...nc.a.map(x=>x[2]));p.minor=!!RACEX[p.era+'|'+nc.n]&&!(a&&a[2]===mx)}if(job()&&!careers().some(c=>c.k===job().k&&!c.royal)){p.lastJob=null;p.career=null;t.push('You had to leave your old job behind. You will need to find work here.')}else if(job()){p.career=null;t.push('You had to leave your old job behind. You will need to find work here.')}p.town=R(nc.t);{const [hn,hc]=RENT[p.era][0];p.home={n:hn,c:hc,i:0}}for(const n of known())n.meter=cl(n.meter-22);log(`Moved from ${old.n} to ${nc.n}.`);
   t.push({anc:`You join a caravan and travel for weeks to reach ${nc.n}.`,med:`You travel for months by road and ship to reach ${nc.n}.`,c19:`You cross the ocean on a crowded steamship. After weeks at sea, you finally see ${nc.n}.`,c50:`You take a long journey by ship and train to reach ${nc.n}.`,mod:`You take a long flight to ${nc.n}.`}[p.era],
    `You settle in ${p.town}.${fam.length?` ${fam.join(' and ')} come${fam.length>1?'':'s'} with you.`:''} Everything is different: the food, the streets, ${nc.n===old.n?'':'maybe even the language, '}the way people say hello.`,'Your old friends feel very far away now. You will need to make new ones.')}
  bump('happy',3);afterAct('A new home',t)}
});
// being new in a country: people notice for a few years (accent, customs). Never about race.
const _imprT=impression;
impression=function(n){const r=_imprT(n),p=st.p;if(p.immig&&st.year-p.immig.y<6&&n.kind!=='newcomer'){const v=['anc','med','c19'].includes(p.era)?6:3;r.s-=v;if(pr(.3))r.notes.push(`${n.first} notices you are not from around here.`)}return r};
const TVE=[
{id:'mv_settle',w:8,once:0,ages:[18,90],ok:()=>!!st.p.immig&&st.year-st.p.immig.y<3&&!st.done['mvs'+st.p.immig.y],h:'Settling in',t:()=>{st.done['mvs'+st.p.immig.y]=1;return[`Life in ${cty().n} is still new. Some days you love it. Some days you miss ${st.p.immig.from} so much it hurts.`]},
 c:()=>[['Learn the local ways','Language, customs, food',()=>{bump('smarts',3);st.p.immig.y-=2;return['You practice every day. Slowly, the place starts to feel like home, and people treat you more like a neighbor.']}],['Find people from back home','A little piece of home',()=>{bump('happy',5);if(st.npcs.length<npcCap()+2){const n=makeNPC('neighbor');n.age=st.age+ri(-5,5);meetNPC(n,15,true);return[`You find ${n.n}, who also came from far away. You talk for hours about home.`]}return['You find a little shop that sells food from home. You almost cry.']}],['Write letters home','Stay connected',()=>{bump('fam',5);return['You write long letters to everyone back home. Their replies are the best part of your month.']}]]},
{id:'mv_rude',w:3,once:0,ages:[18,90],ok:()=>!!st.p.immig&&st.year-st.p.immig.y<5,h:'"Not from around here?"',t:()=>[`Someone at the market makes fun of your accent and asks when you are "going back to ${st.p.immig.from}".`],
 c:()=>[['Answer with a smile','"I live here now."',()=>{rbump('nice',2);return['They do not know what to say. A stranger nearby gives you a friendly nod.']}],['Walk away','Not worth it',()=>{bump('happy',-3);return['It stings for the rest of the day.']}]]}
];
EV.push(...TVE);for(const e of TVE)EVM[e.id]=e;
