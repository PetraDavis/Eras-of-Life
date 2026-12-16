// ===== FAMINES AND FLOODS (Petra approved the plan 2026-12-16). Rare yearly rolls (more in anc/med, and in 1800s farm places; very rare + smaller in Modern/Future).
// p.ffQ = 'famine'|'flood' waiting to show. p.ffm = famine {left,sev,y,stretch,food,share}. p.ffl = flood aftermath {dmg,farm,y}. p.ffPr = prices high until year.
// p.ffNews = {k,y} for letters. p.ffY/p.flY = last famine/flood year. p.ffBlame = Tempestari blamed. Old saves: all fields start empty, nothing changes until a roll.
const ffSp=()=>{const m=mg();return m&&m.sp&&spKnown()?m.sp:''};
const ffMod=()=>['mod','c50'].includes(st.p.era)||isFut();
const ffSmall=()=>st.p.era==='mod'||isFut();
const ffRural=()=>{const p=st.p,s=`${p.town} ${(p.mom&&p.mom.job)||''} ${(p.dad&&p.dad.job)||''} ${(job()&&job().n)||''}`;return /village|farm|small town|ranch|homestead/i.test(s)};
const ffUp=(k,v)=>{if(typeof tlUp==='function')tlUp(k,v)};
const ffHeat=v=>{if(!mg())return;if(typeof hn==='function'&&hn()&&typeof hHeat==='function')hHeat(v);else heat(v)};
const ffKids=()=>st.age<14;
const ffWho=()=>st.adult?'you':'your family';
const ffWhoC=()=>st.adult?'You':'Your family';
// chances per year
function ffChance(k){const p=st.p,e=p.era,fut=isFut();
 if(k==='famine'){let c=fut?.006:{anc:.05,med:.05,c19:ffRural()?.05:.025,c50:.012,mod:.008}[e]||0;if(p.ffDry&&st.year-p.ffDry<=1)c*=2.5;return c}
 return fut?.01:{anc:.04,med:.04,c19:.035,c50:.015,mod:.012}[e]||0}
const _nyFF=newYear;newYear=function(){_nyFF.apply(this,arguments);const p=st.p;if(!p||st.dead||st.age<5)return;
 if(p.ffPr&&st.year<=p.ffPr&&st.adult&&!p.jailT){const l=Math.min(p.coins,ri(1,3)*(ffSmall()?1:2));if(l){p.coins-=l;st.msg=(st.msg||[]).concat([`Prices are still high since the ${p.ffPrK||'hard times'}. Food and repairs cost more than they used to (-${l} coins).`])}}
 if(p.ffQ||p.ffm||p.ffl)return;
 if((p.ffY==null||st.year-p.ffY>=8)&&pr(ffChance('famine'))){p.ffQ='famine';return}
 if((p.flY==null||st.year-p.flY>=6)&&pr(ffChance('flood')))p.ffQ='flood'};
// remember drought from the old random disasters (feeds famine chance)
{const d=EVM.dz_drought;if(d){const t0=d.t;d.t=function(){st.p.ffDry=st.year;return t0.apply(this,arguments)}}}
// the old small random flood is replaced by this bigger one
if(EVM.dz_flood)EVM.dz_flood.ok=()=>false;

// ---------- FAMINE ----------
function ffFamTxt(){const p=st.p,e=p.era,fp=fPlace();
 if(isFut())return fp==='moon'||fp==='mars'?`A blight gets into the grow-farms under the dome. Row after row of crops turns gray. Food is rationed across ${p.town}.`:fp==='ocean'?`The kelp farms around ${p.town} sicken and die. Food deliveries shrink to almost nothing.`:`A blight hits the crop towers. For the first time in years, there is not enough food in ${p.town}.`;
 return {anc:R([`The rains never come. The fields crack, the grain shrivels, and the storehouses of ${p.town} are almost empty.`,`The river did not rise this year, and nothing grew. Families in ${p.town} are counting every handful of grain.`]),
  med:R([`It rained all summer, and the crops rotted in the fields. By autumn, the bread in ${p.town} is gone.`,`A blight turns the harvest black. The lord's granary is locked, and the village of ${p.town} goes hungry.`]),
  c19:R([`The potato crop rots in the ground, and the wheat fails too. Bread prices in ${p.town} double, then double again.`,`A dry year ruins the harvest. ${ffRural()?'The farms around':'The markets of'} ${p.town} have almost nothing to sell.`]),
  c50:`A terrible harvest and a shipping strike leave the stores of ${p.town} half empty. There are lines for bread and milk.`,
  mod:`Bad harvests and broken supply chains leave grocery shelves in ${p.town} bare. Prices jump every week, and food banks have long lines.`}[e]}
const ffDrain=()=>{const p=st.p,f=p.ffm;let d={poor:4,working:3,comfortable:1,rich:0}[p.cls]??2;if(ffSmall())d=Math.ceil(d/2);else if(p.era==='c50')d=Math.max(0,d-1);
 d+=f.sev-1;if(f.stretch)d-=1;if(f.share)d+=1;if(ffSp()==='loluria'||ffSp()==='saela')d-=1;return Math.max(0,d)};
function ffFamTick(){const p=st.p,f=p.ffm;if(!f)return;const n=st.yearly?f.left:1;let t=[];
 for(let i=0;i<n;i++){if(f.food>0){f.food--;continue}const d=ffDrain();if(d){bump('health',-d);if(d>=3)bump('happy',-2)}}
 if(st.yearly)f.left=0;else f.left--;
 if(f.left<=0){p.ffm=null;ffAfter('famine');t.push(R(['The new harvest finally comes in. There is bread on the table again, and people smile at the market for the first time in months.','At last the hunger is over. Food comes back slowly, and the whole town breathes out.']))}
 else{const fw=ffMod()?'food shortage':'famine';t.push(p.cls==='rich'?`The ${fw} goes on. Your family\'s table is still full, but you see hungry faces every time you go outside.`:R([`The ${fw} goes on. Every meal is small, and everyone is tired.`,'Food is still scarce. You learn to stop thinking about how hungry you are.']))}
 st.msg=(st.msg||[]).concat(t)}
const _bsFF=beginSeason;beginSeason=function(){const p=st.p;if(p&&p.ffm&&!st.dead&&st.age>=5&&!p.jailT)ffFamTick();_bsFF.apply(this,arguments)};
{const e={id:'ff_famine',kind:'menu',once:0,ages:[5,99999],ok:()=>st.p.ffQ==='famine',get h(){return isFut()?'The food runs short':ffMod()?'Empty shelves':'Famine'},
 t:()=>{const p=st.p;p.ffQ=null;p.ffY=st.year;const sev=ffSmall()?1:(p.era==='anc'||p.era==='med')?ri(1,2):1;p.ffm={left:ri(1,3),sev,y:st.year,stretch:0,food:0,share:0};
  log(`Lived through ${isFut()?'a food shortage':ffMod()?'a food shortage':'a famine'}.`);p.ffNews={k:isFut()||ffMod()?'food shortage':'famine',y:st.year};
  const t=[ffFamTxt()];
  t.push(p.cls==='rich'?'Your family has plenty stored away. You will barely feel it. Others are not so lucky.':p.cls==='comfortable'?`${ffWhoC()} will be all right if ${st.adult?'you are':'they are'} careful.`:`For ${ffWho()}, this is going to be very hard.`);
  return t},
 c:()=>{const p=st.p,o=[],e=p.era,mod=ffMod();
  if(p.cls==='rich'||(p.cls==='comfortable'&&p.coins>=6))o.push([p.cls==='rich'?'Give food and money to the town':'Donate what you can spare','Generous',()=>{const c=Math.min(p.coins,p.cls==='rich'?ri(6,12):ri(3,5));bump('coins',-c);rbump('nice',6);rbump('pop',3);const n=known().find(x=>['poor','working'].includes(x.cls)||pr(.3));if(n)fbump(n,8);log('Gave food to the hungry during hard times.');
   return[p.cls==='rich'&&!st.adult?`You talk your parents into opening the storeroom. ${mod?'You help hand out boxes of groceries':'You help hand out sacks of grain'} to a long line of families.`:`You give ${c} coins and as much food as you can carry to the people who need it most.`,n?`${n.first}'s family gets some of it. ${n.first} squeezes your hand and does not say anything. ${cap(P(n).s)} does not have to.`:'People remember who helped.']}]);
  o.push(['Share what you have','Kindness',()=>{p.ffm.share=1;rbump('nice',5);const L=known().filter(n=>n.meter>=10).slice(0,2);for(const n of L)fbump(n,5);return['You split your food with the neighbors who have even less. You will be hungrier for it, but nobody on your street goes to bed with nothing.']}]);
  o.push(['Stretch every meal','Careful',()=>{p.ffm.stretch=1;bump('happy',-2);bump('fam',2);ffUp('surv',1);return[R({anc:['Thin barley soup, again and again. Nothing is wasted, not even a crumb.'],med:['Pottage with more water every day. Bread made with acorn flour. You make it last.'],c19:['Watery soup, stale bread soaked in milk, potato peels fried crisp. You make it last.'],c50:['Powdered milk, beans, and a lot of soup. Nothing is thrown away.'],mod:['Rice and beans, cheap noodles, and very careful shopping. Nothing gets thrown away.']}[e]||['You make every bite last.'])]}]);
  o.push([mod?'Find free food':'Hunt and forage','Survival helps',()=>{const ch=.3+TL('surv')/120+(p.cls==='poor'?.08:0);ffUp('surv',2);bump('health',-1);
   if(pr(ch)){p.ffm.food=(p.ffm.food||0)+(st.yearly?3:ri(1,2));return[mod?R(['You find a community garden giving away vegetables and a pantry that still has shelves full.','You learn which stores give away bread at closing time.']):R(['You find berries, mushrooms you know are safe, and a stream full of fish. You bring home enough for days.','You set snares and dig roots like your grandparents taught you. It is enough to keep going.']),'Your family eats a little better for a while.']}
   return[mod?'You go from place to place, but everyone else had the same idea. You come home with almost nothing.':'You search the woods and fields all day, but everyone else is out there too. You come home tired and empty-handed.']}]);
  if(p.cls!=='rich')o.push(['Steal food','Risky',()=>{const ch=.55+TL('stealth')/150;ffUp('stealth',1);if(pr(ch)){p.ffm.food=(p.ffm.food||0)+1;rbump('trouble',2);return[R(['You slip a loaf of bread under your coat and walk away quickly. Your heart pounds the whole way home.','You take a sack of grain from a storehouse nobody is watching. You tell yourself they will never miss it.'])]}
   rbump('trouble',5);bump('fam',-3);if(st.adult){p.record=(p.record||0)+1;const l=Math.min(p.coins,ri(2,5));bump('coins',-l);log('Caught stealing food during a famine.');return['You are caught with the food in your hands. The judge is not cruel, because everyone is hungry, but you pay a fine and now you have a record.']}
   return['You are caught. The shopkeeper drags you home by the ear. Your parent pays for the food with money you do not have, and nobody talks at dinner.']}]);
  o.push([st.adult?'Leave town for somewhere with food':'Ask your family to move away','A fresh start',()=>{const L=cty().t.filter(x=>x!==p.town);if(!L.length){p.ffm.stretch=1;return['There is nowhere better to go. You stay and make the best of it.']}
   const t=farify(true);p.town=R(L);p.ffm=null;log(`Left for ${p.town} because of the famine.`);bump('happy',-3);bump('fam',2);return[...t,`${ffWhoC()} pack${st.adult?'':'s'} what ${st.adult?'you':'they'} can carry and set out for ${p.town}, where people say there is still food.`,'It is a long, hard trip, but when you arrive the market is full. You eat until you cannot eat anymore.']}]);
  if(ffSp()==='ekoni')o.push(['Hum away the sickness','Ekoni healing. Others might notice',()=>{bump('health',4);rbump('nice',4);ffUp('magic',1);const L=known().filter(n=>n.meter>=15).slice(0,3);for(const n of L)fbump(n,4);
   if(pr(.45-TL('stealth')/300)){gov(ri(4,7));ffHeat(3);return['Hunger brings sickness, and you go from house to house humming softly to the weakest people. They get better. A little too fast. People start asking questions.']}return['Hunger brings sickness, so at night you hum softly to the weakest people. By morning they are stronger, and nobody knows why.']}]);
  return o}};EV.push(e);EVM[e.id]=e}
// in the middle of a famine: a friend's family is struggling
{const e={id:'ff_famine2',w:30,ages:[5,99999],ok:()=>{const p=st.p,f=p.ffm;return !!(f&&!f.mid&&f.left>=1&&known().some(n=>n.meter>=20&&n.id!==p.partner))},h:'Hungry friends',
 ctx:()=>{const L=known().filter(n=>n.meter>=20&&n.id!==st.p.partner);return L.length?{id:R(L).id}:null},
 t:c=>{const p=st.p,n=npc(c.id);p.ffm.mid=1;return[`${n.first} has not been ${st.adult?'around':'to '+(inSchool()?schoolWord():'play')} in days. When you go to check, ${P(n).p} family has nothing left in the cupboard.`,`${n.first} tries to smile. "We will be fine," ${P(n).s} says. ${P(n).S||cap(P(n).s)} does not look fine.`]},
 c:c=>{const p=st.p,n=npc(c.id),o=[];
  o.push(['Bring them food','Even if you have little',()=>{fbump(n,12);rbump('nice',4);if(p.cls==='poor'||p.cls==='working')bump('health',-2);return[`You bring over whatever you can. ${n.first}'s little ${R(['brother','sister'])} hugs your legs. ${n.first} will never forget this.`]}]);
  o.push(['Take them foraging with you','Teach them what you know',()=>{ffUp('surv',1);fbump(n,7);if(pr(.4+TL('surv')/150)){p.ffm.food=(p.ffm.food||0)+1;return[`You and ${n.first} spend the day searching together. You find enough for both families, and you laugh for the first time in weeks.`]}return[`You search together all day and find almost nothing. But ${n.first} says it helped, just not being alone.`]}]);
  if(p.cls==='rich'||p.coins>=5)o.push(['Quietly pay for their food','Coins',()=>{const c=Math.min(p.coins,ri(3,6));bump('coins',-c);fbump(n,10);return[`You arrange for food to arrive at ${n.first}'s door without a name on it. ${n.first} guesses anyway.`]}]);
  o.push(['You cannot help','You barely have enough',()=>{fbump(n,-3);bump('happy',-3);return[`You have nothing to give. You both know it. ${n.first} says it is okay, and you both pretend that is true.`]}]);
  return o}};EV.push(e);EVM[e.id]=e}

// ---------- FLOOD ----------
function ffFlTxt(){const p=st.p,fp=fPlace();
 if(isFut())return fp==='moon'||fp==='mars'?`A huge water tank bursts in ${p.town}. Water roars through the lower levels of the dome, and the alarms will not stop.`:fp==='ocean'?`A seal fails somewhere in ${p.town}. Sea water pours into the lower halls while the pumps scream.`:`A superstorm dumps a month of rain in one night. The flood barriers around ${p.town} fail.`;
 return {anc:`The river rises higher than anyone has ever seen. In one night, brown water swallows the fields and pushes into the houses of ${p.town}.`,
  med:`After weeks of rain, the river breaks its banks. Water rushes through the lanes of ${p.town}, carrying away fences, carts and haystacks.`,
  c19:R([`The dam upriver gives way. A wall of muddy water comes roaring down the valley toward ${p.town}.`,`Spring melt and heavy rain swell the river until it spills into the streets of ${p.town}.`]),
  c50:`A hurricane stalls over ${p.town}. The water keeps rising until it is up to the porches, then the windows.`,
  mod:`A flash flood hits ${p.town}. In minutes, streets turn into rivers and cars float down the road.`}[p.era]}
const ffFlScale=()=>ffSmall()?1:st.p.era==='c50'?2:3;
function ffPetLost(t,ch){const p=st.p;if(!p.pet||!pr(ch))return;const a=p.pet;if(pr(.75)){p.ffPet=a.n;t.push(`In all the chaos, ${a.n} gets swept away from you. Your heart breaks.`);st.msg=(st.msg||[]).concat([`A neighbor turns up at the door with a muddy, shivering ${a.k}. It is ${a.n}! Found safe on a roof downstream. You do not let go for an hour.`]);a.bond=cl((a.bond||40)+6)}
 else{p.pet=null;p.petNo=st.year;p.petsGone=p.petsGone||[];p.petsGone.push({n:a.n,k:a.k});log(`${a.n} was lost in the flood and found a new home far away.`);t.push(`${a.n} is gone when the water goes down. Weeks later you hear a family far downstream took in a ${a.k} that came floating by on a door. They love ${a.n}. You hope ${a.n} is happy there.`)}}
{const e={id:'ff_flood',kind:'menu',once:0,ages:[5,99999],ok:()=>st.p.ffQ==='flood',h:'The flood',
 t:()=>{const p=st.p;p.ffQ=null;p.flY=st.year;log('Lived through a great flood.');p.ffNews={k:'flood',y:st.year};const t=[ffFlTxt()];
  const sp=mg()&&mg().sp;if(sp==='storm'&&pr(.45)){p.ffBlame=1;t.push(`Thunder cracks right over your head as the water rises. An old neighbor stares at you. "Every time that one gets upset, the sky does too," you hear someone mutter.`)}
  t.push(st.age<10?'Your parent shakes you awake. "Get up, get up! The water is coming!"':'There is only time to save one thing first. What do you grab?');return t},
 c:()=>{const p=st.p,o=[],sc=ffFlScale(),sp=ffSp();
  o.push(['Save your family first','Everyone gets out',()=>{const t=[],l=Math.min(p.coins,ri(2,5)*sc);if(l)bump('coins',-l);bump('fam',6);
   t.push(st.adult&&(p.partner||(p.kids&&p.kids.length))?'You grab the people you love and get everyone up to high ground. You count heads three times. Everyone is here.':st.age<10?'You hold your parent\'s hand tight and help carry your little things out into the rain. Everyone makes it out.':'You help your parents and siblings get out and up the hill. Everyone is safe.',l?`Most of your things wash away. You lose about ${l} coin${l===1?'':'s'}' worth.`:'Your things wash away, but everyone is safe.');ffPetLost(t,.35);p.ffl={dmg:ri(1,3),y:st.year};return t}]);
  if(p.pet)o.push([`Save ${p.pet.n} first`,'Your pet',()=>{const t=[],l=Math.min(p.coins,ri(2,5)*sc);if(l)bump('coins',-l);p.pet.bond=cl((p.pet.bond||40)+15);bump('fam',-2);t.push(`You wade back in for ${p.pet.n} and carry them out over your shoulder. Your family is already safe on the hill, and very angry that you went back.`,`${p.pet.n} does not leave your side for days.`);if(l)t.push(`Your things wash away. About ${l} coin${l===1?'':'s'}' worth.`);p.ffl={dmg:ri(1,3),y:st.year};return t}]);
  o.push(['Save your belongings','Money, papers and treasures',()=>{const t=[];bump('fam',-4);bump('happy',-2);t.push('You grab the money box, the important papers and the things you could never replace. When you get to the hill, your family is already there, wet and shaken. "Where were you?!"','Everyone is safe, but they will not forget that you went for the box first.');ffPetLost(t,.3);p.ffl={dmg:ri(1,3),y:st.year};return t}]);
  if(sp==='loluria'||sp==='saela')o.push(['Go into the water','Your gifts. Someone might see',()=>{const t=[];ffUp('magic',2);bump('fam',6);if(p.pet)p.pet.bond=cl((p.pet.bond||40)+10);rbump('nice',4);
   t.push(sp==='loluria'?'The water feels like home. You slip under, breathe easy, and pull your family, your pet and the money box out one by one. The water beads right off your skin.':'You drop into the cold flood like it is the sea. You glide under the current, pull everyone out, and push the water back from the door with your gift.','Everyone is safe. Nothing important is lost.');
   if(pr(.5-TL('stealth')/250)){gov(ri(5,9));ffHeat(4);t.push('But a neighbor on a rooftop saw you stay underwater far too long. They keep telling the story.')}p.ffl={dmg:Math.max(1,ri(1,3)-1),y:st.year};return t}]);
  return o}};EV.push(e);EVM[e.id]=e}
// after the water: rebuild, move, or help neighbors
{const e={id:'ff_flood2',kind:'menu',once:0,ages:[5,99999],ok:()=>!!(st.p.ffl&&!st.p.ffl.done),h:'After the water',
 t:()=>{const p=st.p,f=p.ffl;f.done=1;f.farm=ffRural();const t=[f.dmg>=3?`When the water finally goes down, ${st.adult&&p.home?'your home':'the house'} is wrecked. Mud up to the ceiling. One wall has caved in.`:f.dmg===2?`When the water goes down, everything ${st.adult&&p.home?'you own':'in the house'} is covered in stinking mud. The floors are ruined.`:'When the water goes down, the damage is not as bad as you feared. Muddy floors, soaked furniture, a broken door.'];
  if(f.farm)t.push(ffSmall()?'The farms outside town are flooded too.':'The fields are under water. This year\'s crops are gone.');
  if(p.ffBlame)t.push('Some people are still whispering that the storm came because of you.');return t},
 c:()=>{const p=st.p,f=p.ffl,o=[],sc=ffFlScale(),cost=Math.ceil(f.dmg*sc*(st.adult&&p.home?Math.max(1,p.home.c/6):1.2));
  o.push(['Rebuild',st.adult&&p.home?`About ${cost} coins`:'Hard work',()=>{p.ffl=null;ffAfter('flood');if(st.adult&&p.home){if(p.coins>=cost)bump('coins',-cost);else{const d=cost-p.coins;bump('coins',-p.coins);p.debt=(p.debt||0)+d;D.push([`+${d} Debt`,false])}bump('happy',3);return['You scrape out the mud, dry everything in the sun and fix what you can. It takes months, but it is your home again.']}
   bump('health',-2);bump('fam',4);return[st.age<12?'You help your family carry out buckets of mud and scrub the walls. You are proud of your little blisters.':'You work beside your family for weeks, tearing up the wet floors and putting in new ones. The house smells like fresh wood now.']}]);
  o.push(['Move somewhere new','Start over',()=>{p.ffl=null;ffAfter('flood');const L=cty().t.filter(x=>x!==p.town);if(!L.length)return['You look around for somewhere else to go, but there is nowhere better. You stay and rebuild.'];const t=farify(true);p.town=R(L);log(`Moved to ${p.town} after the flood.`);bump('happy',-2);
   if(st.adult&&p.home){const [n,c]=RENT[p.era][Math.max(0,p.home.i-1)];p.home={n,c,i:Math.max(0,p.home.i-1)}}return[...t,`There is nothing left worth staying for. ${ffWhoC()} move${st.adult?'':'s'} to ${p.town}, on higher ground.`]}]);
  o.push(['Help your neighbors first','Your own place can wait',()=>{rbump('nice',6);bump('health',-2);bump('happy',-1);const L=known().filter(n=>n.meter>=5).slice(0,3);for(const n of L)fbump(n,6);const wasB=p.ffBlame;p.ffBlame=0;p.ffl=null;ffAfter('flood');
   return[`You spend weeks pulling mud out of other people's houses, carrying old people to dry places and handing out blankets. ${L.length?`${L.map(n=>n.first).join(' and ')} work${L.length===1?'s':''} right beside you.`:''}`,'Your own home stays a mess longer, but the whole street knows your name now.',wasB?'Nobody whispers about the storm anymore.':''].filter(Boolean)}]);
  if(ffSp()==='ekoni')o.push(['Hum the hurt away','Heal the injured. Others might notice',()=>{rbump('nice',5);ffUp('magic',1);const L=known().slice(0,2);for(const n of L)fbump(n,5);if(pr(.45-TL('stealth')/300)){gov(ri(4,8));ffHeat(3);return['You go from cot to cot where the hurt people are resting and hum to cuts and twisted ankles. They heal right in front of everyone. A doctor writes your name down.']}return['At night you slip into the shelter where hurt people are resting and hum softly. By morning, the cuts and sprains are gone. Nobody can explain it.']}]);
  if(p.ffBlame&&ffSp()==='storm')o.push(['Clear the sky yourself','Show them you can help. Very visible',()=>{p.ffBlame=0;rbump('pop',3);ffUp('magic',1);gov(ri(6,10));ffHeat(5);p.ffl=null;ffAfter('flood');return['You go up on the hill, close your eyes and breathe out. The last clouds pull apart and the sun comes out over the drowned town.','People stop blaming you. Now they just stare at you, which might be worse.']}]);
  return o}};EV.push(e);EVM[e.id]=e}

// ---------- AFTERMATH ----------
function ffAfter(k){const p=st.p,t=[];p.ffPr=st.year+(ffSmall()?1:ri(1,2));p.ffPrK=k==='famine'?(ffMod()?'food shortage':'famine'):'flood';
 const L=known().filter(n=>n.meter>=8&&n.id!==p.partner&&n.id!==p.date&&n!==bestFriend()&&!n.cw);
 if(L.length&&pr(.35)){const n=R(L);n.far=1;n.farFrom=p.town;t.push(`${n.first}'s family cannot stay after the ${p.ffPrK}. They pack up and leave ${p.town} for good. ${n.first} promises to ${['anc'].includes(p.era)?'send word with travelers':p.era==='mod'?'text you':'write'}.`);log(`${n.n} moved away after the ${p.ffPrK}.`)}
 if(t.length)st.msg=(st.msg||[]).concat(t)}
// a far-away friend hears about it
{const e={id:'ff_letter',w:40,ages:[6,99999],ok:()=>{const p=st.p;return !!(p.ffNews&&!p.ffNews.lt&&st.year-p.ffNews.y<=1&&farList().some(n=>n.meter>=15))},get h(){return({anc:'Word from far away',med:'A letter',c19:'A letter',c50:'A letter',mod:'A message'}[st.p.era]||'A letter')},
 ctx:()=>{const L=farList().filter(n=>n.meter>=15);return L.length?{id:R(L).id}:null},
 t:c=>{const p=st.p,n=npc(c.id);p.ffNews.lt=1;return[`${n.first} heard about the ${p.ffNews.k} in ${p.town}. "${R([`Are you all right? I have been so worried. Tell me everyone is safe.`,`I heard the news and could not sleep. Please write back and tell me you are okay.`,`Everyone here is talking about it. I keep thinking about you.`])}"`]},
 c:c=>{const p=st.p,n=npc(c.id);return[['Write back','Tell them everything',()=>{fbump(n,6);n.wrote=st.year;bump('happy',3);return[`You tell ${n.first} all about it. Writing it down makes it feel a little smaller.`]}],
  ['Ask for help','They might send something',()=>{fbump(n,2);n.wrote=st.year;if(pr(.5)){const c2=ri(2,5);bump('coins',c2);return[`A few weeks later, a little package arrives from ${n.first} with ${c2} coins and a note: "For whatever you need."`]}return[`${n.first} writes back that ${P(n).s} wishes ${P(n).s} could help, but things are hard there too.`]}],
  ['Do not answer','Too tired',()=>{fbump(n,-3);return['You mean to write back. You never do.']}]]}};EV.push(e);EVM[e.id]=e}
// show a waiting famine/flood (and the flood aftermath) right away at the end of the turn
{const _endSFF=A.endS;A.endS=function(){const p=st.p;if(p&&!p.jailT&&!st.gc&&!st.dead&&st.age>=5){
 const id=p.ffQ==='famine'?'ff_famine':p.ffQ==='flood'?'ff_flood':(p.ffl&&!p.ffl.done)?'ff_flood2':null;if(id&&EVM[id].ok()){st.lastEv=id;evScene(id,null);return}}
 return _endSFF.apply(this,arguments)}}
if(typeof window!=='undefined'){window.__ff=k=>{st.p.ffQ=k}}
