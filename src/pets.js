// ===== PETS FOR LIFE. p.pet={k,n,b(birth year),tr(training),bond,mag}. Pets age and pass away gently. p.petsGone = memories.
const PLIFE={dog:13,cat:15,goat:13,goose:18,hen:8,canary:10,rabbit:9,parakeet:12,goldfish:8,hamster:3,horse:25,pony:25,falcon:14,parrot:40,'robot dog':999,'robot cat':999,'glow-fish':6,lizard:12,'stray cat':12,rat:3,pigeon:6,'old robot dog':999,'moon-cat':60,'tiny dragon':200,'glowing fox':80,'pixie owl':50};
const PTRAIN=['dog','horse','pony','falcon','parrot','robot dog','robot cat','old robot dog','tiny dragon','glowing fox','pixie owl'];
const PNAMES=['Biscuit','Shadow','Pepper','Lucky','Sunny','Patch','Pip','Clover','Ember','Mango','Bear','Luna','Milo','Daisy','Rocket','Pebble','Willow','Socks','Ginger','Comet','Hazel','Juniper','Bean','Toffee','Nugget','Star','Pickle','Maple'];
const petAge=()=>st.p.pet?st.year-st.p.pet.b:0;
const isRobot=k=>/robot/.test(k);
function petFix(){const p=st.p;if(p&&p.pet&&p.pet.b==null){p.pet.b=st.year-ri(1,4);p.pet.tr=p.pet.tr||0;p.pet.bond=p.pet.bond??50}}
function petOpts(){const p=st.p,e=p.era,o=[...new Set(PETS[e]||PETS.mod)];
 if(['anc','med','c19'].includes(e)&&(p.cls==='rich'||p.cls==='comfortable'||p.royal))o.push('horse');if(e==='c50'&&p.cls==='rich')o.push('pony');if(e==='med'&&(p.cls==='rich'||p.royal))o.push('falcon');if(e==='mod'&&p.cls!=='poor')o.push('parrot');
 return o}
const petCost=k=>({horse:5,pony:5,falcon:4,parrot:3})[k]||0;
// menu entry
const _alPET=actList;actList=function(){const o=_alPET(),p=st.p;if(!p||p.jailT>0||st.age<4)return o;petFix();const i=o.findIndex(x=>x.a==='do'&&x.d==='rest');const at=i<0?o.length:i;
 if(p.pet)o.splice(at,0,{t:`Spend time with ${p.pet.n}`,s:`Your ${p.pet.k}, age ${petAge()}`,a:'petMenu'});
 else if(st.age>=6&&p.petNo!==st.year)o.splice(at,0,{t:'Get a pet',s:st.age<18?'If your parents say yes':'A friend for life',a:'petGet'});return o};
A.petMenu=function(){const p=st.p,pt0=p.pet,c=[{t:`Play with ${pt0.n}`,s:'Have fun together',a:'petDo',d:'play'}];
 if(PTRAIN.includes(pt0.k))c.push({t:`Train ${pt0.n}`,s:`Training ${pt0.tr||0}`,a:'petDo',d:'train'});
 if((pt0.tr||0)>=30&&p.petShow!==st.year)c.push({t:`Enter ${pt0.n} in a show`,s:'Once a year',a:'petDo',d:'show'});
 c.push({t:'Back',s:'Do something else',a:'menu'});scene(pt0.n,[`${pt0.n} the ${pt0.k} is ${petAge()} years old. ${pt0.bond>=80?`${cap(pt0.n)} follows you everywhere.`:pt0.bond>=50?`${cap(pt0.n)} is always happy to see you.`:`${cap(pt0.n)} is still getting used to you.`}`],c)};
A.petDo=function(k){const p=st.p,a=p.pet,t=[];st.energy--;
 if(k==='play'){a.bond=cl((a.bond||50)+6);bump('happy',4);if(st.age<13)bump('health',1);t.push(R(isRobot(a.k)?[`${a.n} plays fetch with a hover ball. Its eyes light up with joy.`,`${a.n} learns a new game and beeps happily.`]:a.mag?[`${a.n} makes little sparks dance in the air for you.`,`${a.n} curls up on your lap and hums a strange, happy song.`]:[`You play with ${a.n} until you are both worn out.`,`${a.n} does something so funny you laugh until you cry.`,`You take ${a.n} outside, and ${a.n} has the best day ever.`]))}
 if(k==='train'){const g=ri(4,9);a.tr=(a.tr||0)+g;a.bond=cl((a.bond||50)+3);bump('happy',2);t.push(`${a.n} ${R(['learns to sit and stay','learns a new trick','gets better at coming when called','does the trick perfectly, for once'])}. Training ${a.tr}.`);if(a.tr>=30&&a.tr-g<30)t.push(`${a.n} is really well trained now. You could enter a show!`)}
 if(k==='show'){p.petShow=st.year;const sc=a.tr+a.bond/2+ri(0,40);if(sc>=90){const g=ri(2,5);bump('coins',g);bump('happy',8);log(`${a.n} won first prize at a show.`);t.push(`${a.n} wins first prize! You get a ribbon and ${g} coins.`)}else if(sc>=60){bump('happy',4);t.push(`${a.n} comes in ${R(['second','third'])}. You are so proud.`)}else{bump('happy',1);t.push(`${a.n} gets distracted and runs off to sniff something. Everyone laughs. Still fun!`)}}
 afterAct(a.n,t)};
A.petGet=function(){const p=st.p,c=petOpts().map(k=>({t:cap(k),s:petCost(k)?`${petCost(k)} coins`:'Free to a good home',a:'petGet2',d:k})).filter(x=>!petCost(x.d)||p.coins>=petCost(x.d));
 if(typeof mg==='function'&&mg()&&mg().visits)c.push({t:'A magical creature',s:'From the hidden world',a:'petGet2',d:'magic'});
 c.push({t:'Back',s:'Not now',a:'menu'});scene('Get a pet',['What kind of pet?'],c)};
A.petGet2=function(k){const p=st.p;if(st.age<18&&pr(.35-p.fam/400)){p.petNo=st.year;afterAct('Get a pet',[R(['"Absolutely not," your mother says. "Who is going to look after it? Not me."','Your parents say it costs too much to feed another mouth. Maybe next year.'])]);return}
 const kk=k==='magic'?R(['moon-cat','tiny dragon','glowing fox','pixie owl']):k;const names=[...PNAMES].sort(()=>Math.random()-.5).slice(0,3);
 scene('Name your pet',[k==='magic'?`At the night market, a ${kk} chooses you. It will not leave your side.`:`You bring home a ${kk}. What will you call it?`],names.map(nm=>({t:nm,s:'Pick this name',a:'petGet3',d:{k:kk,nm,mag:k==='magic'?1:0}})))};
A.petGet3=function({k,nm,mag}){const p=st.p;st.energy--;if(petCost(k))bump('coins',-petCost(k));p.pet={k,n:nm,b:st.year-(k==='horse'||k==='pony'?ri(2,4):0),tr:0,bond:40,mag};bump('happy',8);log(`Got a ${k} named ${nm}.`);
 afterAct('A new friend',[`${nm} the ${k} is home!`,mag?'You will have to keep it hidden from normal people.':R([`${nm} explores every corner, then falls asleep on your bed.`,`${nm} is a little scared at first, but soon decides you are the best person ever.`])])};
// aging and saying goodbye
const _nyPET=newYear;newYear=function(){_nyPET.apply(this,arguments);const p=st.p;if(!p||st.dead||!p.pet)return;petFix();const a=p.pet,L=PLIFE[a.k]||12,age=petAge();
 if(age>=L-1&&(pr(.5)||age>=L+2)){p.petsGone=p.petsGone||[];p.petsGone.push(`${a.n} the ${a.k}`);log(`${a.n} the ${a.k} passed away at ${age}.`);bump('happy',-8);st.msg=st.msg||[];
  st.msg.push(`Sad news. ${a.n}, your ${a.k}, passed away peacefully in ${P0(a)} sleep, at the age of ${age}. ${R([`You bury ${a.n} under a tree and plant flowers there.`,`You keep ${a.n}'s ${a.k==='horse'?'old saddle':'collar'} in a special box.`,`It was a long, happy life, full of love.`])}`);p.pet=null;p.petNo=st.year}};
const P0=a=>'its';
// events
const PETEV=[
{id:'pt_sick',w:3,once:0,ages:[4,100],ok:()=>!!st.p.pet&&!isRobot(st.p.pet.k),h:()=>`${st.p.pet.n} is sick`,t:()=>[`${st.p.pet.n} will not eat and just lies in the corner.`],
 c:()=>[[st.p.era==='anc'||st.p.era==='med'?'Ask the healer for help':'Take them to the vet','2 coins',()=>{bump('coins',-2);st.p.pet.bond=cl(st.p.pet.bond+5);return[`${st.p.pet.n} gets better in a few days. Phew!`]}],['Care for them at home','Love and patience',()=>{if(pr(.6)){st.p.pet.bond=cl(st.p.pet.bond+8);return['You stay up nursing your pet. After a week, the tail starts wagging again.']}bump('happy',-3);return['It takes a long time, but slowly your pet gets better.']}]]},
{id:'pt_fix',w:3,once:0,ages:[4,100],ok:()=>!!st.p.pet&&isRobot(st.p.pet.k),h:()=>`${st.p.pet.n} broke down`,t:()=>[`${st.p.pet.n} sparks, beeps sadly, and stops moving.`],
 c:()=>[['Get it repaired','2 coins',()=>{bump('coins',-2);return['Good as new. It even has a new trick from the update.']}],['Fix it yourself','Try',()=>{if(pr(.5+stat('smarts')/300)){skill('build',2);return['With a screwdriver and a lot of patience, you get it working again!']}bump('happy',-3);return['It works, but now it walks a little sideways. You love it anyway.']}]]},
{id:'pt_old',w:3,once:0,ages:[4,100],ok:()=>{const a=st.p.pet;return !!a&&!isRobot(a.k)&&petAge()>=(PLIFE[a.k]||12)-3},h:()=>`${st.p.pet.n} is getting old`,t:()=>[`${st.p.pet.n} is slower now, with gray fur around the face, and naps in the sun most of the day.`],
 c:()=>[['Spend quiet time together','Every day counts',()=>{st.p.pet.bond=cl(st.p.pet.bond+10);bump('happy',3);return['You sit together in the sun. These are some of the best moments.']}]]},
{id:'pt_hero',w:2,once:0,ages:[4,100],ok:()=>{const a=st.p.pet;return !!a&&a.bond>=70},h:()=>`${st.p.pet.n} saves the day`,t:()=>[R([`${st.p.pet.n} wakes the whole family when a fire starts in the kitchen. Everyone gets out safe.`,`${st.p.pet.n} finds a little lost child and stays with them until help comes.`,`${st.p.pet.n} chases off a thief in the night.`])],
 c:()=>[['Give them the best treat ever','A hero!',()=>{st.p.pet.bond=cl(st.p.pet.bond+10);bump('happy',6);bump('fam',3);return['Everyone in town hears the story. Your pet is famous!']}]]}];
EV.push(...PETEV);for(const e of PETEV)EVM[e.id]=e;
XSTATS.push(()=>{const a=st.p.pet;return a?`<span>Pet: <b>${esc(a.n)} the ${esc(a.k)}</b></span>`:''});
