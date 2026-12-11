// ===== YOUR OWN BUSINESS. p.biz={t,n,lvl,rep,staff,y,profit}
const BIZT={anc:[['bakery','Bakery',12],['pottery','Pottery workshop',10],['stall','Market stall',6],['inn','Roadside inn',25]],
 med:[['bakery','Bakery',12],['tailor','Tailor shop',12],['tavern','Tavern',25],['smithy','Blacksmith forge',20]],
 c19:[['store','General store',20],['bakery','Bakery',14],['tailor','Dress and suit shop',16],['hotel','Small hotel',35]],
 c50:[['diner','Diner',25],['garage','Repair garage',22],['shop','Corner shop',18],['salon','Hair salon',15]],
 mod:[['cafe','Cafe',25],['bakery','Bakery',20],['app','App startup',30],['shop','Online shop',12],['gym','Gym',35]]};
const bizInfo=()=>{const b=st.p.biz;return b&&BIZT[st.p.era].find(x=>x[0]===b.t)};
const bizSize=l=>['small','growing','big'][Math.min(2,l-1)];
const _adultActsB=adultActs;
adultActs=function(){const o=_adultActsB(),p=st.p;if(p.jailT>0)return o;const i=o.findIndex(x=>x.a==='homeMenu');
 o.splice(i<0?o.length:i,0,p.biz?{t:`Run ${p.biz.n}`,s:`A ${bizSize(p.biz.lvl)} business. Reputation ${p.biz.rep}`,a:'bizMenu'}:{t:'Start a business',s:'Be your own boss',a:'bizStart'});return o};
Object.assign(A,{
 bizStart(){const p=st.p;scene('Start a business',[`What kind of business? You have ${p.coins} coins.`],[...BIZT[p.era].map(([k,n,c])=>({t:n,s:`Costs ${c} coins to start${p.coins<c?', not enough yet':''}`,a:p.coins>=c?'bizNew':'bizStart',d:k})),{t:'Back',s:'Not now',a:'menu'}])},
 bizNew(k){const p=st.p,[t,n,c]=BIZT[p.era].find(x=>x[0]===k);st.energy--;bump('coins',-c);const nm=`${p.name}'s ${n}`;p.biz={t,n:nm,lvl:1,rep:40,staff:0,y:st.year,profit:0};log(`Opened ${nm}.`);D.push(['Business opened!',true]);bump('happy',8);
  afterAct('Grand opening',[`You open ${nm}! ${R(['Your family comes to the opening and buys way too much.','The first customer walks in, and you nearly cry.','You hang the sign yourself. It is a little crooked. It is perfect.'])}`,'Now the hard part: making it work.'])},
 bizMenu(){const p=st.p,b=p.biz,inf=bizInfo();const up=inf[2]*b.lvl*2;scene(b.n,[`Your ${bizSize(b.lvl)} ${inf[1].toLowerCase()}. Reputation: ${b.rep}. Staff: ${b.staff}. ${b.profit?`Last year it made ${b.profit>0?b.profit+' coins':'a loss of '+(-b.profit)+' coins'}.`:''}`],
  [{t:'Work long hours',s:'Better reputation',a:'bizDo',d:'work'},{t:'Spread the word',s:'3 coins',a:p.coins>=3?'bizDo':'bizMenu',d:'ad'},{t:'Hire a helper',s:'More business, costs wages',a:'bizDo',d:'hire'},...(b.lvl<3?[{t:'Expand',s:`${up} coins${p.coins<up?', not enough yet':''}`,a:p.coins>=up?'bizDo':'bizMenu',d:'grow'}]:[]),{t:'Sell the business',s:`About ${bizVal()} coins`,a:'bizDo',d:'sell'},{t:'Back',s:'Not now',a:'menu'}])},
 bizDo(k){const p=st.p,b=p.biz,inf=bizInfo(),t=[];if(k!=='sell')st.energy--;
  if(k==='work'){b.rep=cl(b.rep+ri(4,9));bump('health',-2);t.push(R(['You open early and close late. Customers notice the care.','You try a new idea, and customers love it.']))}
  if(k==='ad'){bump('coins',-3);b.rep=cl(b.rep+ri(3,8));t.push({anc:'You pay a boy to shout about your goods in the market.',med:'You pay a crier to announce your shop in the square.',c19:'You put an advertisement in the newspaper.',c50:'You put an ad on the radio.',mod:'You post on social media. One post goes a little viral.'}[p.era])}
  if(k==='hire'){b.staff++;const n=makeNPC('neighbor');n.kind='work';n.age=st.age+ri(-10,5);t.push(`You hire ${n.n}, who seems ${PERS[n.pers]}.`);if(st.npcs.length<npcCap()+2){meetNPC(n,10,true)}}
  if(k==='grow'){bump('coins',-inf[2]*b.lvl*2);b.lvl++;log(`Expanded ${b.n}.`);t.push(`You expand! ${b.n} is now a ${bizSize(b.lvl)} business.`);bump('happy',6)}
  if(k==='sell'){const v=bizVal();bump('coins',v);log(`Sold ${b.n} for ${v} coins.`);p.biz=null;t.push(`You sell the business for ${v} coins. It feels strange to walk past it now.`)}
  afterAct(p.biz?p.biz.n:'Sold',t)}
});
function bizVal(){const b=st.p.biz,inf=bizInfo();return Math.round(inf[2]*b.lvl*(.5+b.rep/100)+Math.max(0,b.profit||0))}
// yearly profit
const _nyB=newYear;
newYear=function(){_nyB.apply(this,arguments);const p=st.p;if(!p||st.dead||!p.biz||p.jailT>0)return;const b=p.biz,inf=bizInfo();
 const base=inf[2]*.5*b.lvl*(b.rep/50)+b.staff*3-b.staff*2+ri(-6,6);const pr0=Math.round(base);b.profit=pr0;p.coins+=pr0;if(p.coins<0){p.debt=(p.debt||0)-p.coins;p.coins=0}b.rep=cl(b.rep-ri(2,5)+b.staff)};
const BEV=[
{id:'bz_big',w:3,once:0,ages:[18,90],ok:()=>!!st.p.biz,h:'A big customer',t:()=>[`Someone important wants a huge order from ${st.p.biz.n}: ${R(['a wedding feast for 200 people','supplies for the whole town festival','a giant order from a rich family'])}.`],
 c:()=>[['Take it on','Big money, big stress',()=>{const b=st.p.biz;if(pr(.65+b.staff*.08)){bump('coins',ri(8,15));b.rep=cl(b.rep+8);return['You pull it off! Everyone raves about it.']}b.rep=cl(b.rep-8);bump('happy',-4);return['It is too much. Things go wrong, and word gets around.']}],['Say no politely','Know your limits',()=>['You pass. Better safe than sorry.']]]},
{id:'bz_rival',w:3,once:0,ages:[18,90],ok:()=>!!st.p.biz,h:'Competition',t:()=>[`A new ${bizInfo()[1].toLowerCase()} opens right down the street. Their prices are lower.`],
 c:()=>[['Lower your prices','Fight back',()=>{bump('coins',-3);st.p.biz.rep=cl(st.p.biz.rep+3);return['Customers stay loyal, but money is tight for a while.']}],['Be better, not cheaper','Quality wins',()=>{if(pr(.55)){st.p.biz.rep=cl(st.p.biz.rep+6);return['Your loyal customers spread the word. The new place closes within a year.']}st.p.biz.rep=cl(st.p.biz.rep-6);return['You lose some customers. It stings.']}],['Make friends with the owner','Maybe partners?',()=>{if(rivals().length<3&&pr(.3)){newRival('business');return['They smile, but later you hear them badmouthing you. A rival is born.']}return['You have a nice chat. Maybe there is room for both of you.']}]]},
{id:'bz_staff',w:3,once:0,ages:[18,90],ok:()=>st.p.biz&&st.p.biz.staff>0,h:'Trouble with staff',t:()=>[R(['One of your helpers keeps showing up late.','Your helpers are arguing with each other.','A helper asks for a raise.'])],
 c:()=>[['Be kind but firm','Talk to them',()=>{st.p.biz.rep=cl(st.p.biz.rep+2);return['You sort it out. Everyone respects you more.']}],['Give a raise','Happy staff, happy shop',()=>{bump('coins',-3);st.p.biz.rep=cl(st.p.biz.rep+4);return['Your staff work harder than ever.']}],['Let someone go','Tough call',()=>{st.p.biz.staff--;bump('happy',-3);return['It is a hard day. But the shop runs smoother.']}]]},
{id:'bz_bad',w:2,once:0,ages:[18,90],ok:()=>!!st.p.biz,h:'A bad stretch',t:()=>[R(['A leak ruins a whole storeroom of stock.','Customers just are not coming in this season.','A supplier cheats you on a big delivery.'])],
 c:()=>[['Fix it yourself','Roll up your sleeves',()=>{bump('health',-2);bump('coins',-2);return['It takes forever, but you fix it.']}],['Ask friends for help','Many hands',()=>{const f=bestFriend();if(f){fbump(f,5);return[`${f.first} shows up with tools and snacks. Together you fix everything.`]}bump('coins',-4);return['You have to pay someone to fix it.']}]]}
];
EV.push(...BEV);for(const e of BEV)EVM[e.id]=e;
