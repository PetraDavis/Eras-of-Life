// ===== helpers
const KEY='lifestory-save-1';
let st=null,D=[];
const $=id=>document.getElementById(id);
const R=a=>a[Math.floor(Math.random()*a.length)];
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pr=x=>Math.random()<x;
const cl=(x,a=0,b=100)=>Math.max(a,Math.min(b,Math.round(x)));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function wp(list,wi=1){const t=list.reduce((s,x)=>s+x[wi],0);let r=Math.random()*t;for(const x of list){r-=x[wi];if(r<0)return x}return list[list.length-1]}
const cty=()=>C[st.p.era][st.p.cn];
const DRY=['Egypt','Arabia and Persia','Mali'];
const yr=y=>y<=0?`${1-y} BCE`:y<1000?`${y} CE`:`${y}`;
const stat=k=>st.p.stats[k];
const talent=k=>st.p.tal[k];
const npc=id=>st.npcs.find(n=>n.id===id);
const known=()=>st.npcs.filter(n=>n.met&&!n.dead&&!n.far&&!(n.riv>=30)).sort((a,b)=>b.meter-a.meter);
const bestFriend=()=>known().find(n=>n.meter>=35)||null;
const P=n=>n.g==='girl'?{s:'she',o:'her',p:'her'}:{s:'he',o:'him',p:'his'};
const LBL={happy:'Happiness',health:'Health',smarts:'Smarts',looks:'Looks',coins:'coins',fam:'Family bond'};
function bump(k,n){const p=st.p;if(!n)return;if(k==='coins'){p.coins=Math.max(0,p.coins+n)}else if(k==='fam'){p.fam=cl(p.fam+n)}else{p.stats[k]=cl(p.stats[k]+n)}D.push([`${n>0?'+':''}${n} ${LBL[k]}`,n>0])}
function fbump(n,v,quiet){if(!n)return;n.meter=cl(n.meter+v);n.seen=1;if(v<0)fallOut(n);if(!quiet)D.push([`${v>0?'+':''}${v} ${n.n}`,v>0])}
function skill(k,v){const p=st.p;p.sk[k]=(p.sk[k]||0)+v;if(!p.found[k]){p.found[k]=1;const t=p.tal[k];const lv=t>=80?'a rare gift':t>=60?'a real knack':t>=40?'it is fun, but it does not come easily':'it is hard for you, but you enjoy it';if(t>=60){D.push([`Found a talent: ${TAL[k]}`,true]);log(`Discovered a talent for ${TAL[k].toLowerCase()}: ${lv}.`)}else{D.push([`Tried ${TAL[k].toLowerCase()}`,true]);log(`Tried ${TAL[k].toLowerCase()}: ${lv}.`)}return lv}return null}
function log(t){st.log.unshift({a:st.age,s:st.age>=5?SEASONS[st.season]:'',t})}
const sibName=()=>{const s=st.p.sibs.filter(s=>st.age>=-s.d);return s.length?s[0].n:null};
function fullName(first,last,key){if(!last)return first;return NAMES[key]&&NAMES[key].lf?`${last} ${first}`:`${first} ${last}`}
function surname(key,g,era){const pool=NAMES[key];if(!pool.l.length||(era==='anc'&&key!=='cn'))return '';let l=R(pool.l);if(pool.fem&&g==='girl'&&/v$/.test(l))l+='a';return l}
function meterLabel(m){return m>=80?'Best friend':m>=60?'Good friend':m>=40?'Friend':m>=20?'Acquaintance':'Barely know'}
function sameFaith(n){return n.rel===st.p.rel||(RGROUP[n.rel]&&RGROUP[n.rel]===RGROUP[st.p.rel])}
function pickFriend(min){const f=known().filter(n=>n.meter>=min);return f.length?{f:R(f).id}:null}

// ===== character creation
function rollLife(f){
 const era=f.era,list=C[era],cn=Math.floor(Math.random()*list.length),c=list[cn];
 const a=wp(c.a,2),ap=APP[a[0]],key=a[1];
 const rel=wp(a[4]||c.r)[0];
 const last=f.name.trim().includes(' ')?'':surname(key,f.g,era);
 const pj=()=>R(jobsFor(era,c,f.cls));
 const mom={n:R(NAMES[key].g),job:pj(),p:R(PARENTP)},dad={n:R(NAMES[key].b),job:pj(),p:R(PARENTP)};
 if(f.g==='girl'&&mom.n===f.name)mom.n=NAMES[key].g.find(x=>x!==f.name);
 if(f.g==='boy'&&dad.n===f.name)dad.n=NAMES[key].b.find(x=>x!==f.name);
 const ns=wp([[0,25],[1,35],[2,25],[3,15]])[0],sibs=[];
 for(let i=0;i<ns;i++){const g=pr(.5)?'girl':'boy';let n=R(NAMES[key][g==='girl'?'g':'b']);if(n===f.name||sibs.some(s=>s.n===n))continue;sibs.push({n,g,d:pr(.5)?ri(1,7):-ri(1,4),p:R(PERSK)})}
 const pet=pr(.6)?{k:R(PETS[era]),n:R(PETN)}:null;
 let school=false,stype='';
 if(era==='mod'||era==='c50'){school=true;stype=f.cls==='rich'?'private':'public'}
 else if(era==='c19'){school=f.cls==='rich'||f.cls==='comfortable'||(f.cls==='working'&&pr(.6))||(f.cls==='poor'&&pr(.3));stype=f.cls==='rich'?'private':'public'}
 else{if(f.cls==='rich'){school=true;stype='tutor'}else if(f.cls==='comfortable'&&pr(.4)){school=true;stype='temple'}}
 const T=()=>ri(5,95);
 return{name:f.name.trim(),g:f.g,era,cls:f.cls,cn,town:R(c.t),her:a[3],minor:isMinor(era,c,a),race:f.race!=='off',nk:key,last,
  app:{h:R(ap.h),e:R(ap.e),s:R(ap.s)},rel,relS:ri(0,3),
  stats:{happy:ri(55,80),health:ri(50,90)+(f.cls==='rich'?6:f.cls==='poor'?-6:0),smarts:ri(25,75),looks:ri(20,90)},
  tal:{art:T(),music:T(),sport:T(),words:T(),build:T(),stage:T()},sk:{},found:{},
  coins:{poor:0,working:1,comfortable:2,rich:5}[f.cls],fam:60,mom,dad,sibs,pet,school,stype,trait:'',rep:{},birthY:ri(...ERAS[era].y)};
}
const raceOn=()=>!!st.p&&st.p.race!==false;
function isMinor(era,c,a){if(!RACEX[era+'|'+c.n])return false;return a[2]<Math.max(...c.a.map(x=>x[2]))}
function looksWord(v){return v>=80?'striking':v>=62?'good-looking':v>=40?'ordinary-looking, in a nice way':'a bit plain for now'}

// ===== NPCs
function makeNPC(kind){
 const p=st.p,era=p.era;let c=cty();
 if(kind==='newcomer'){const o=C[era].filter((x,i)=>i!==p.cn);c=R(o)}
 const a=wp(c.a,2),key=a[1],g=pr(.5)?'girl':'boy';
 const taken=[p.name,p.mom.n,p.dad.n,...p.sibs.map(x=>x.n),...st.npcs.map(x=>x.first)];const pool=NAMES[key][g==='girl'?'g':'b'];let first=R(pool);for(let k=0;k<12&&taken.includes(first);k++)first=R(pool);
 const ci=CLS.indexOf(p.cls);
 let cls;if(kind==='school'&&p.stype==='private')cls=R(['comfortable','rich','rich']);else if(kind==='school'&&p.stype==='tutor')cls=R(['comfortable','rich']);else if(kind==='newcomer')cls=R(['poor','working','comfortable']);else if(kind==='worship')cls=R(CLS);else cls=CLS[Math.max(0,Math.min(3,ci+R([-1,0,0,1])))];
 const n={id:'n'+(st.npcs.length+1),n:fullName(first,'',key),first,g,age:st.age+R([-1,0,0,1]),pers:R(PERSK),open:ri(5,95),looks:ri(25,85),
  rel:kind==='worship'?p.rel:wp(a[4]||c.r)[0],cls,kind,her:a[3],minor:isMinor(era,c,a),from:kind==='newcomer'?c.n:p.town,meter:0,met:0,seen:0,known:0};
 st.npcs.push(n);return n;
}
// first impression: looks, faith vs theirs (hidden open-mindedness), class gap (stronger in old eras), newcomer status
function impression(n){
 const p=st.p,notes=[];let s=25+(p.stats.looks-50)*.15*(LOOKW[p.era]||1)*(st.age>=13?1.4:1);
 if(p.stats.looks>=72)notes.push(`${n.first} seems to like your friendly face right away.`);
 else if(p.stats.looks<30)notes.push(`${n.first} gives you an unsure look at first.`);
 if(n.rel===p.rel&&REL[p.rel].p){s+=8;notes.push(`You recognize each other from the ${REL[p.rel].p}.`)}
 else if(sameFaith(n)){s+=4}
 else if(n.rel!==p.rel){const o=n.open-ERAS[p.era].strict*10;
  if(o+pt(n).rel*4>=55){s+=4+pt(n).rel;notes.push(`${n.first} is curious that your family follows ${REL[p.rel].n}.`)}
  else if(o+pt(n).rel*4<25){s-=6;notes.push(`${n.first} says ${P(n).p} family thinks yours believes strange things. Ouch.`)}}
 const gap=CLS.indexOf(n.cls)-CLS.indexOf(p.cls),wf=pt(n).wealth;let pen=Math.abs(gap)*7*ERAS[p.era].strict*(1-n.open/100)*Math.max(0,Math.abs(wf));if(wf<0&&gap<0){s+=Math.abs(gap)*4;notes.push(`${n.first} is clearly impressed by your family's money.`);pen=0}
 if(pen>=2.5){s-=pen;notes.push(gap>0?`${n.first} notices your plain clothes and turns up ${P(n).p} nose a little.`:`${n.first} seems uneasy around your fine clothes.`)}
 if(raceOn()&&RACEX[p.era+'|'+cty().n]&&n.her&&n.her!==p.her&&(p.minor||n.minor)){
  if(n.open>=65){if(p.minor){s+=2;notes.push(`Some people in town treat families like yours unfairly, but ${n.first} clearly thinks that is wrong.`)}}
  else if(p.minor){const pen=(1-n.open/100)*14*ERAS[p.era].strict;if(pen>=4){s-=pen;notes.push(`${n.first} has been taught unfair ideas about people with your background and keeps ${P(n).p} distance at first. That is about what ${P(n).s} was taught, not about you.`)}}
  else notes.push(`${n.first}'s family is often treated unfairly in town because of their background.`)}
 if(n.kind==='newcomer'){s+=6;notes.push(`${n.first} looks relieved that someone is talking to ${P(n).o}.`)}
 s+=pt(n).imp;
 if(st.age>=9&&st.p.repu){const ru=st.p.repu;s+=(ru.pop-30)*.12+(ru.nice-30)*.06;if(ru.trouble>=50&&n.pers!=='brave'&&n.pers!=='funny'){s-=4;notes.push(`${n.first} has heard you are a troublemaker and seems a little careful.`)}}
 return{s:cl(s,5,60),notes};
}
function firstWords(n){const m=n.meter;return m>=40?`${n.first} grins. This feels like the start of a friendship.`:m>=25?`${n.first} seems to like you. Maybe you will become friends.`:n.click<=-15?`${n.first} is polite, but you do not really click.`:`${n.first} is polite. You will have to spend time together to become friends.`}
function meetNPC(n,bonus,quiet){const im=impression(n);n.click=n.click??ri(-22,8);n.meter=cl(im.s+bonus+n.click,3,60);n.met=1;n.seen=1;log(`Met ${n.n} (${PERS[n.pers]}).`);if(!quiet)D.push([`Met ${n.first}`,true]);if(n.click<=-15)im.notes.push(R([`You and ${n.first} just do not seem to click.`,`Conversation with ${n.first} feels a bit awkward. Not everyone becomes a friend.`]));return im}
function meetScene(n,lead,after){
 const im=impression(n),pp=P(n);
 const desc={neighbor:`${n.n} lives ${R(['down the lane','next door','around the corner'])}. ${pp.s[0].toUpperCase()+pp.s.slice(1)} is about your age and seems ${PERS[n.pers]}.`,school:`In class you end up next to ${n.n}, ${aPers(n)} ${n.g} about your age.`,worship:`At the ${REL[st.p.rel].p} you notice ${n.n}, ${aPers(n)} ${n.g} about your age.`,club:`At ${clubName()} you meet ${n.n}, ${aPers(n)} ${n.g} about your age.`,work:`At work you meet ${n.n}, ${aPers(n)} ${n.g} about your age.`,teen:`Out and about, you get talking to ${n.n}, ${aPers(n)} ${n.g} about your age.`,recess:`At recess you notice ${n.n}, ${aPers(n)} ${n.g} sitting alone.`,explore:`While exploring you bump right into ${n.n}, ${aPers(n)} ${n.g} from nearby.`,newcomer:`${n.n}'s family just arrived from ${n.from}.`}[n.kind];
 const c=[{t:st.age>=13?'Say hi and start talking':'Say hi and ask to play',s:'Friendly',a:'mt',d:{id:n.id,k:'hi',af:after}},{t:'Show something cool you found',s:'Impress them',a:'mt',d:{id:n.id,k:'show',af:after}},{t:'Just smile and wave',s:'Take it slow',a:'mt',d:{id:n.id,k:'wave',af:after}}];
 scene('Someone new',[...lead,desc,...im.notes],c);
}
// ===== scenes
function scene(h,t,c,hint){st.sc={h,t,c,hint:hint||'',d:[]}}
function maxE(){return (stat('health')<35?2:3)+(st.yearly?1:0)}
const per=()=>st.yearly?'year':'season';
function actList(){return st.adult?adultActs():st.age>=13?teenActs():kidActs()}
function seasonTxt(){
 const s=st.season,c=cty(),snow=c.snow,dry=DRY.includes(c.n);
 const W=[['Flowers open and the days grow longer.','Birds are singing and everything smells green.','Warm rain taps on the roof.'],
  [dry?'The heat is fierce, and everyone rests in the shade at midday.':'Long, hot days stretch out ahead.','The sun is bright and the evenings stay light forever.'],
  ['Leaves turn gold and the air smells of smoke.','The evenings get cool and the harvest comes in.'],
  [snow?'Snow covers everything in a soft white blanket.':'The air is cool and the nights come early.',snow?'Your breath makes clouds and the windows have frost flowers.':'It is the cool, quiet season.']];
 return R(W[s]);
}
function afterAct(h,t){
 if(st.energy>0)scene(h,t,actList(),`${st.energy} energy left this ${per()}.`);
 else scene(h,t,[{t:`End the ${per()}`,s:'See what happens next',a:'endS',m:1}],`You are out of energy for this ${per()}.`);
}
function menu(intro){scene(st.yearly?`Age ${st.age}`:`${SEASONS[st.season]}, age ${st.age}`,intro,actList(),`${st.energy} energy left this ${per()}. Each activity uses 1.`)}
function beginSeason(){
 st.energy=maxE();seasonStart();
 if(st.age===6&&st.season===0&&st.p.school&&!st.done.firstday){st.done.firstday=1;evScene('firstday',null);return}
 const t=[seasonTxt()];
 if(st.season===1&&st.p.school&&st.age>=6)t.push('No lessons this season. Summer is all yours.');
 if(st.season===0)t.push(`You are ${st.age} now.`);
 if(st.msg){t.push(...st.msg);st.msg=null}
 if(schoolDay()){schoolDayScene(t);return}
 menu(t);
}
function evScene(id,c){const e=EVM[id];const h=typeof e.h==='function'?e.h(c):e.h;st.cur={id,c};scene(h,e.t(c),e.c(c).map((x,i)=>({t:x[0],s:x[1],a:'ev',d:{id,i,c}})))}
function babyScene(){
 const a=st.age;
 if(a===0){const p=st.p,c=cty();const sib=p.sibs.filter(s=>s.d>0);
  scene('You are born',[`You are born in ${p.town}, ${c.n}, in the ${SEASONS[st.season].toLowerCase()} of ${yr(st.year)}.`,`Your mother is ${p.mom.n}, a ${p.mom.p} ${p.mom.job}. Your father is ${p.dad.n}, a ${p.dad.p} ${p.dad.job}. Home is ${homeTxt(p.cls)}.`,sib.length?`Waiting to meet you: ${sib.map(s=>`your ${s.g==='girl'?'sister':'brother'} ${s.n}, age ${s.d}`).join(', ')}.`:'You are the first child in the family.',p.pet?`The family ${p.pet.k}, ${p.pet.n}, sniffs at your tiny feet.`:''].filter(Boolean),
  [{t:'Cry loudly',s:'Strong lungs',a:'baby',d:'cry'},{t:'Sleep peacefully',s:'An easy baby',a:'baby',d:'sleep'},{t:'Grab a finger and hold on',s:'Already curious',a:'baby',d:'grab'}]);return}
 if(a===4){const n=makeNPC('neighbor');meetScene(n,[`You are four. You are allowed to play just outside the door now, and today another kid is out there too.`],'age');return}
 evScene('b'+a,null);
}
// ===== actions
const A={
 baby(k){const r={cry:()=>{bump('health',3);return'Everyone agrees: this baby is healthy.'},sleep:()=>{bump('happy',3);return'Your parents finally get some rest. They are very grateful.'},grab:()=>{bump('smarts',2);return'Your tiny fist holds on tight. Your mother laughs and says you will be a clever one.'}}[k]();
  log(`Born in ${st.p.town}, ${cty().n}.`);scene('Welcome to the world',[r],[{t:'Continue',s:'Age 1',a:'age',m:1}])},
 age(){st.age++;st.year++;newYear();if(st.age<5)babyScene();else{st.season=0;beginSeason()}},
 ev({id,i,c}){const e=EVM[id];const opt=e.c(c)[i];const r=opt[2](c);if(e.once)st.done[id]=1;if(r===null)return;const af=e.kind==='baby'?'age':e.kind==='menu'?'menu':'next';
  if(af==='menu')afterMenu(r);else scene(typeof e.h==='function'?e.h(c):e.h,r,[{t:'Continue',s:af==='age'?`Age ${st.age+1}`:'On to the next season',a:af,m:1}])},
 hol({k,i}){const p=st.p,hd=REL[p.rel].h[k],f=bestFriend();let r;
  if(i===0){bump('fam',4);bump('happy',3);r=`You help get everything ready for ${hd[1]}. Being trusted with real jobs makes you feel grown up.`}
  else if(i===1){bump('happy',6);r=`You enjoy every moment of ${hd[1]}. It is one of the best days of the year.`}
  else{const o=f.open-ERAS[p.era].strict*10;
   if(sameFaith(f)){fbump(f,9);r=`${f.n} already knows all the traditions. Celebrating together makes it even better.`}
   else if(o>=55){fbump(f,12);r=`${f.n}'s family has different traditions, and ${f.first} is fascinated. ${P(f).s[0].toUpperCase()+P(f).s.slice(1)} asks a hundred questions and has a wonderful time.`}
   else if(o>=25){fbump(f,5);r=`${f.n} is a bit unsure at first, since it is not ${P(f).p} family's holiday. By the end, ${P(f).s} is laughing with everyone.`}
   else{fbump(f,0,1);r=`${f.n} says ${P(f).p} parents won't let ${P(f).o} come, because it is not their holiday. You are disappointed. Maybe another time.`}
   f.known=1}
  st.hy[st.year+hd[1]]=1;log(`Celebrated ${hd[1]}.`);scene(hd[1][0].toUpperCase()+hd[1].slice(1),[r],[{t:'Continue',s:'On to the next season',a:'next',m:1}])},
 menu(){menu(['What would you like to do?'])},
 friendMenu(){const c=known().map(n=>({t:n.n,s:`${meterLabel(n.meter)}${n.seen?'':', not seen this year'}`,a:'visit',d:n.id}));if(rivals().length)c.push({t:'Try to make peace with a rival',s:rivals().map(n=>n.first).join(', '),a:'peaceMenu'});c.push({t:'Back',s:'Pick something else',a:'menu'});scene('See a friend',['Who do you want to spend time with?'],c)},
 hobbyMenu(){const c=Object.keys(TAL).map(k=>({t:TAL[k],s:st.p.found[k]?`Skill ${st.p.sk[k]}`:'Not tried yet',a:'hob',d:k}));c.push({t:'Back',s:'Pick something else',a:'menu'});scene('Practice a hobby',['What do you feel like doing?'],c)},
 hob(k){const p=st.p;st.energy--;const g=1+Math.floor(p.tal[k]/25)+(p.cls==='rich'?1:0);const first=!p.found[k];const lv=skill(k,g);bump('happy',2);if(k==='words')bump('smarts',1);if(k==='sport')bump('health',2);
  const t=[HOBBY[k][p.era]];if(first)t.push(p.tal[k]>=60?`You discover you have ${lv}!`:`You give it a try. Honestly, ${lv}.`);else t.push(p.tal[k]>=60?'It comes easily. You are getting really good.':'You are slowly getting better.');afterAct(TAL[k],t)},
 visit(id){st.energy--;const n=npc(id),p=st.p,pp=P(n);n.seen=1;
  const gr=say(n,'greet');
  const game=(st.age>=13?TGAMES:GAMES)[p.era][(st.age+st.npcs.indexOf(n))%3];
  const c=[{t:st.age>=13?game[0].toUpperCase()+game.slice(1):`Play ${game}`,s:'Have fun',a:'fv',d:{id,k:'game'}},{t:'Ask about their family',s:'Get to know them',a:'fv',d:{id,k:'ask'}},{t:'Make something together',s:'Create',a:'fv',d:{id,k:'make'}}];
  if(n.meter>=35)c.push({t:'Share a secret',s:'Trust them',a:'fv',d:{id,k:'secret'}});
  if(p.coins>0)c.push({t:'Give a small gift',s:'Costs 1 coin',a:'fv',d:{id,k:'gift'}});
  c.push({t:'Give a compliment',s:'Say something nice',a:'fv',d:{id,k:'comp'}});c.push({t:'Tease them as a joke',s:'Risky',a:'fv',d:{id,k:'tease'}});
  scene(`With ${n.n}`,[`You go to find ${n.n}.`,gr,`Right now you are: ${meterLabel(n.meter).toLowerCase()}.`],c)},
 fv({id,k}){const n=npc(id),p=st.p,pp=P(n);let t=[];
  if(k==='game'){let v=7+(n.pers==='funny'?3:0)+(n.pers==='brave'?2:0);if(n.pers==='bossy'){v-=2;t.push(`${n.first} insists on ${pp.p} own rules, but you still have fun.`)}else t.push(R(['You laugh so hard your stomach hurts.','You lose track of time completely.','It turns into a whole adventure.']));t.push(say(n,'fun'));fbump(n,v);bump('happy',4)}
  if(k==='ask'){n.known=1;const same=sameFaith(n);fbump(n,6+(n.pers==='shy'?5:0)+(n.pers==='curious'?2:0));
   t.push(`${n.first}'s family follows ${REL[n.rel].n}${same?', just like yours':''}. ${pp.s[0].toUpperCase()+pp.s.slice(1)} says ${pp.p} parent works as a ${R(jobsFor(p.era,cty(),n.cls))}.`);
   if(n.kind==='newcomer')t.push(`${pp.s[0].toUpperCase()+pp.s.slice(1)} misses ${n.from} a lot, especially the food.`);
   t.push(n.open>=70?`${n.first} loves learning how other families live.`:n.open<30?`${n.first} says ${pp.p} family likes to keep to their own kind of people.`:`${n.first} is happy you asked.`);t.push(say(n,'ask'))}
  if(k==='make'){fbump(n,6);const s=R(['art','build']);skill(s,1);t.push(s==='art'?'You paint a big picture together. Two sets of handprints in the corner.':'You build a fort together and declare it a secret club.')}
  if(k==='secret'){if(pr(pt(n).spill)){fbump(n,-8);bump('happy',-4);t.push(`A week later, other kids know your secret. ${n.first} says sorry, but it hurts.`,say(n,'oops'))}else{fbump(n,10+(n.pers==='kind'||n.pers==='honest'?4:0));t.push(`${n.first} promises never to tell, and shares a secret back. You are closer than ever.`,say(n,'secret'))}}
  if(k==='gift'){bump('coins',-1);fbump(n,10+pt(n).gift);t.push(say(n,'gift'))}
  if(k==='tease'){const tz=pt(n).tease;if(tz===null||(tz==='gamble'&&pr(.5))||tz===0){fbump(n,tz===0?0:4);t.push(tz===0?`${n.first} does not even notice.`:`${n.first} teases you right back. You both crack up.`,say(n,'teaseok'))}else{fbump(n,tz==='gamble'?-12:tz);t.push(say(n,'hurt'))}}
  if(k==='comp'){fbump(n,pt(n).comp);t.push(`You tell ${n.first} something you really like about ${P(n).o}.`,say(n,'comp'))}
  afterAct(`With ${n.n}`,t)},
 mt({id,k,af}){const n=npc(id);const im=meetNPC(n,0,0);let b={hi:8,show:6,wave:3}[k];if(n.pers==='shy'){b+=k==='wave'?5:-3}if(n.pers==='curious'&&k==='show')b+=6;if(n.pers==='bossy'&&k==='hi')b+=3;n.meter=cl(n.meter+b,3,60);
  const t=[{hi:`"Want to play?" you ask.`,show:`You show ${n.first} the coolest thing you own.`,wave:'You smile and wave.'}[k],firstWords(n),say(n,'meet')];
  if(af==='age')scene('Someone new',t,[{t:'Continue',s:'Age 5',a:'age',m:1}]);else afterAct('Someone new',t)},
 do(k){const p=st.p,e=p.era;st.energy--;let t=[],meet=null;
  if(k==='school'){bump('smarts',ri(1,2)+(p.mentor?1:0));gbump(ri(1,3));t.push(p.stype==='tutor'?'You practice what your tutor taught you.':R(['You sit at the table and finish your homework.','You practice your spelling words until you know them all.','You do extra practice problems. Your brain feels stretched.']));if(false)t.push({anc:'Your tutor has you copy letters onto a wax tablet, again and again.',med:'Your tutor reads to you from a heavy book and quizzes you on Latin words.',c19:'You copy sums onto your slate while the stove crackles in the schoolhouse.',c50:'Your teacher writes long division on the chalkboard. You sneak a look out the window.',mod:'You practice reading and finish a math worksheet.'}[e]);if(p.stype!=='tutor'&&pr(.22)&&st.npcs.length<npcCap())meet=makeNPC('school')}
  if(k==='learn'){bump('smarts',ri(1,2)+(p.mentor?2:0));t.push(p.mentor?'Your mentor teaches you letters and numbers after chores.':R(['Your grandmother teaches you which plants are safe to eat.','You learn to count with pebbles.','An elder tells you the history of your town.','You learn how to fix a broken basket.']))}
  if(k==='play'){bump('happy',ri(3,6));bump('health',1);t.push(R([`You play ${R(GAMES[e])} until it gets dark.`,'You climb, run and come home covered in dirt.','You and the neighborhood kids invent a brand-new game.']));if(pr(.25)&&st.npcs.length<npcCap())meet=makeNPC('neighbor')}
  if(k==='home'){bump('fam',4);bump('happy',-1);t.push(R({anc:['You carry water from the river in a clay jar.','You help grind grain into flour.'],med:['You fetch water from the well.','You feed the chickens and sweep the floor.'],c19:['You scrub the floors and fetch coal for the stove.','You help with the washing in a big tub.'],c50:['You dry the dishes while the radio plays.','You help rake leaves and wash the car.'],mod:['You load the dishwasher and fold laundry.','You help cook dinner.']}[e]));if((p.cls==='poor'||p.cls==='working')&&pr(.3)){bump('coins',1);t.push('Your parent slips you a coin for your hard work.')}}
  if(k==='explore'){const pl={anc:'the riverbank',med:'the woods outside town',c19:'the railroad yard and back alleys',c50:'the empty lot and the creek',mod:'the park trails and the old playground'}[e];t.push(`You explore ${pl}.`);const r=Math.random();
   if(r<.25){bump('coins',1);t.push('You find a coin half buried in the dirt!')}else if(r<.4){bump('health',-3);t.push('You scrape your knee badly. Ouch.')}else if(r<.6){bump('smarts',2);t.push(R(['You find a strange old object and wonder who left it.','You discover a hidden path nobody else knows.','You spot a fox and watch it for ages.']))}else if(r<.78&&st.npcs.length<npcCap()){meet=makeNPC('explore')}else{bump('happy',3);t.push('You find the perfect secret hideout.')}}
  if(k==='worship'){bump('happy',2);bump('fam',2);t.push(R([`At the ${REL[p.rel].p}, everything feels calm and quiet.`,`Your family goes to the ${REL[p.rel].p} together. You listen to the old stories.`,`You help prepare things at the ${REL[p.rel].p} and an elder thanks you.`]));if(pr(.3)&&st.npcs.length<npcCap())meet=makeNPC('worship')}
  if(k==='work'){bump('coins',ri(1,3));bump('health',-2);bump('fam',3);t.push({anc:'You help in the fields from sunrise. Your back aches, but the family needs it.',med:'You tend sheep and carry bundles at the market all day.',c19:'You work a long shift at the mill. It is loud and tiring, and you are proud to bring home wages.',c50:'You help at a market stall, stacking crates for coins.',mod:'You help a neighbor with yard work for a little money.'}[e])}
  if(k==='rest'){bump('health',3);bump('happy',2);t.push(R(['You lie in the grass and watch the clouds turn into animals.','You nap in a sunny spot like a cat.','You daydream about who you will be when you grow up.']))}
  const H={school:'Homework',learn:'Learning',play:'Playing outside',home:'Helping at home',explore:'Exploring',worship:`At the ${REL[p.rel].p}`,work:'Working',rest:'Resting'}[k];
  if(meet){meetScene(meet,t,'menu');return}
  afterAct(H,t)},
 endS(){
  const p=st.p,hs=REL[p.rel].h;const k=hs.findIndex(h=>(h[0]==='any'?p.relS:h[0])===st.season);
  if(k>=0&&!st.p.jailT&&!st.hy[st.year+hs[k][1]]){const hd=hs[k],f=bestFriend();const c=[{t:'Help get ready',s:'Cooking and decorating',a:'hol',d:{k,i:0}},{t:'Just enjoy it',s:'Have fun',a:'hol',d:{k,i:1}}];if(f)c.push({t:`Invite ${f.n}`,s:sameFaith(f)?'Same traditions':'Share your traditions',a:'hol',d:{k,i:2}});
   scene(hd[1][0].toUpperCase()+hd[1].slice(1),[`It is time for ${hd[1]}: ${hd[2]}.`],c);return}
  if(!st.p.jailT&&pr(.6)){const pool=EV.filter(e=>(!e.kind||e.kind==='season')&&ageOk(e)&&!st.done[e.id]&&e.id!==st.lastEv&&(!e.era||e.era.includes(p.era))&&(!e.ok||e.ok()));
   const ready=pool.map(e=>[e,e.w||1,e.ctx?e.ctx():{}]).filter(x=>x[2]);
   if(ready.length){const [e,,c]=wp(ready);st.lastEv=e.id;evScene(e.id,c);return}}
  A.next()},
 next(){if(seasonHook())return;if(st.yearly){A.nextYear();return}st.season++;if(st.season>3){st.season=0;st.age++;st.year++;newYear();if(st.age===13&&!st.teen){endChildhood();return}if(st.age>=18&&!st.adult){endTeen();return}if(st.age>=26&&st.adult){st.yearly=1;st.season=ri(0,3)}}beginSeason()},
 newlife(){if(!st.confirm){st.confirm=1;return}st={scr:'create',form:st.form||{name:'',g:'girl',era:'mod',cls:'comfortable'}};try{localStorage.removeItem(KEY)}catch(e){}},
 cancelNew(){st.confirm=0},
 toggleRace(){st.p.race=!raceOn();st.form.race=st.p.race?'on':'off'}
};
function afterMenu(r){scene(EVM[st.cur.id].h,r,actList(),`${st.energy} energy left this ${per()}.`)}
function newYear(){
 const p=st.p;
 for(const s of p.sibs)if(s.d<0&&st.age===-s.d){log(`Your baby ${s.g==='girl'?'sister':'brother'} ${s.n} was born.`);D.push([`New ${s.g==='girl'?'sister':'brother'}: ${s.n}`,true])}
 if(st.age>5)for(const n of known()){if(!n.seen&&n.meter>12){n.meter=cl(n.meter-(own('phone')?3:6));}n.seen=0}
 yearExtras();
}
function endChildhood(){st.scr='chapter';st.chap='child';log('Childhood ended. The teen years begin.')}
function act(a,d){D=[];st.confirm=a==='newlife'?st.confirm:0;A[a](d);if(st.sc)st.sc.d=D.slice();save();render();if(a!=='newlife'&&a!=='cancelNew'){const s=document.querySelector('.story');if(s&&s.getBoundingClientRect().top<0)s.scrollIntoView({behavior:'smooth'})}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
