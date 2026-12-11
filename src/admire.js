// ===== ADMIRERS: people who have a crush on YOU. p.adm={id,s} s=1 hinted. Any gender, teens and up.
const oldEra=()=>['anc','med','c19'].includes(st.p.era);
const admSecret=n=>n.g===st.p.g&&!loveOpen();
const taken=()=>{const p=st.p;return st.adult?!!(p.partner&&npc(p.partner)&&p.rs):!!(p.date&&npc(p.date))};
const VENUE=()=>st.p.college?R(['to a party on campus','to get coffee after class','to the big game this weekend']):({anc:'to walk by the river at the festival',med:'to dance with them at the harvest fair',c19:'to go for a stroll after church on Sunday',c50:'to the movies on Saturday',mod:R(['to get ice cream','to the movies','to the next school dance'])}[st.p.era]);
function admCands(rivalsToo){const p=st.p,span=st.adult?8:2;
 const ok=n=>!n.dead&&n.id!==p.partner&&n.id!==p.date&&(!p.adm||n.id!==p.adm.id)&&Math.abs((n.age??st.age)-st.age)<=span&&(st.age<18?(n.age??st.age)<18&&(n.age??st.age)>=13:(n.age??st.age)>=18);
 const L=known().filter(ok);if(rivalsToo)L.push(...rivals().filter(ok));return L}
function admPick(){const p=st.p,L=admCands(pr(.25));let n;
 if(L.length&&pr(.7)){const w=L.map(x=>[x,5+Math.max(0,x.meter)/10+(x.grp&&x.grp===p.group?4:0)+(x.riv>=30?3:0)]);n=wp(w)[0]}
 else if(st.npcs.length<npcCap()+2){n=makeNPC(st.adult?'neighbor':'school');n.age=st.adult?st.age+ri(-4,4):st.age+ri(-1,1);meetNPC(n,8,true)}
 if(!n)return null;p.adm={id:n.id,s:1};return n}
const admW=()=>5+Math.max(0,(lk()-40)/6)+(st.p.college?3:0);
function hintTxt(n){const e=st.p.era,sec=admSecret(n),nm=n.n;
 if(n.riv>=30)return[`Something strange is going on. ${nm}, your RIVAL, keeps staring at you. Then looking away fast. Then staring again.`,`A friend leans over: "You know ${P(n).s} only picks on you because ${P(n).s} likes you, right?"`];
 if(sec)return[`You find a folded note tucked into your ${e==='mod'||e==='c50'?'bag':'things'}. It just says: "I think about you a lot. Please do not tell anyone." The handwriting is ${nm}'s.`];
 if(oldEra()&&st.age>=15&&pr(.4)){return[R([`${st.p.mom.n} mentions, very casually, that ${nm}'s family keeps asking about you.`,`The village matchmaker winks at you in the market. "${nm} speaks of you often, you know."`,`Someone leaves ${e==='anc'?'a ring of woven flowers':e==='med'?'a bunch of wildflowers':'a small bouquet'} at your door. Everyone says it was ${nm}.`])]}
 const pp=n.pers;
 if(pp==='shy')return[`Every time you look at ${nm}, ${P(n).s} turns bright red and looks at the floor.`,'Your friends exchange a Look.'];
 if(pp==='brave')return[`${nm} catches your eye across the room and grins at you. Then winks. You are pretty sure that was on purpose.`];
 if(pp==='funny'||pp==='tease')return[`${nm} keeps teasing you about the silliest things. Your friend rolls their eyes: "Oh, come ON. ${cap(P(n).s)} obviously likes you."`];
 if(pp==='nosy')return[`Somehow, everyone seems to know before you do: ${nm} likes you. ${cap(P(n).s)} told about six people "in secret".`];
 if(pp==='kind')return[`You keep finding little things in your ${e==='mod'||e==='c50'?'locker':'things'}: a sweet, a nice drawing, a note saying "have a great day". A friend whispers they are from ${nm}.`];
 return[R([`You keep catching ${nm} looking at you. When you look back, ${P(n).s} suddenly finds the ceiling very interesting.`,`A friend whispers, "I think ${nm} likes you. Like, LIKE likes you."`,`${nm} always seems to end up next to you somehow.`])]}
const AEV=[
{id:'ad_hint',w:3,once:0,ages:[13,60],ok:()=>!st.p.adm&&!together()&&st.p.rs!=='engaged'&&(st.adult||!st.p.admY||st.year!==st.p.admY||pr(.4)),h:'Someone likes you',
 t:()=>{const n=admPick();if(!n){st.p.adm=null;return['You get the funny feeling someone is watching you. Probably nothing.']}st.p.admY=st.year;log(`Found out ${n.n} has a crush on you.`);return hintTxt(n)},
 c:()=>{const n=st.p.adm&&npc(st.p.adm.id);if(!n)return[['Shrug','Oh well',()=>['You forget all about it.']]];return[
  ['Flirt back a little','Smile at them',()=>{n.rom=cl((n.rom||30)+15);fbump(n,3);bump('happy',4);return[`You smile at ${n.first}. ${cap(P(n).s)} looks like ${P(n).s} might float away.`]}],
  ['Ask your friends what they know','Get the details',()=>{const f=bestFriend();n.rom=cl((n.rom||30)+5);return[f?`${f.first} knows EVERYTHING. "${n.first} thinks you are ${R(['funny','really smart','the nicest person in the whole place','really good-looking'])}. ${cap(P(n).s)} has liked you for ages."`:`You ask around. Apparently ${n.first} thinks you are ${R(['funny','really smart','really nice'])}.`]}],
  ['Pretend you did not notice','Not interested, or not ready',()=>{n.rom=cl((n.rom||30)-10);if(pr(.5))st.p.adm=null;return['You act like nothing is going on. Maybe it will fade.']}]]}},
{id:'ad_ask',w:10,once:0,ages:[13,60],ok:()=>!!(st.p.adm&&npc(st.p.adm.id)&&!npc(st.p.adm.id).dead)&&!together(),ctx:()=>st.p.adm&&npc(st.p.adm.id)?{a:st.p.adm.id}:null,h:c=>`${npc(c.a).first} has something to ask`,
 t:c=>{const p=st.p,n=npc(c.a),sec=admSecret(n),cr=p.crush&&npc(p.crush)&&p.crush!==n.id?npc(p.crush):null;
  const how=sec?`${n.n} pulls you aside where nobody can see. "I like you. Really like you. Would you ${oldEra()?'meet me sometimes, just us':'go out with me'}? It would have to be a secret."`:
   n.pers==='shy'?`${n.n} walks up, opens ${P(n).p} mouth, closes it, and hands you a note instead. It says: "Will you go ${VENUE()} with me?"`:
   oldEra()&&st.age>=15&&pr(.4)?`${n.n} comes to your door with ${R(['flowers','a little gift','a basket of fruit'])} and asks your family's permission to ${st.p.era==='c19'?'call on you':'court you'}.`:
   `${n.n} takes a deep breath. "So... would you go ${VENUE()} with me?"`;
  return[how,...(taken()?[`The problem: you are already with ${npc(p.partner||p.date).first}.`]:cr?[`The problem: you have a crush on ${cr.first}.`]:[])]},
 c:c=>{const p=st.p,n=npc(c.a),rv=n.riv>=30,done=()=>{p.adm=null};
  const yes=()=>{done();if(rv)rvbump(n,-99,false,1);if(taken()){const o=npc(p.partner||p.date);o.rom=0;if(st.adult){p.partner=null;p.rs=null}else p.date=null;log(`Broke up with ${o.n}.`)}
   if(st.adult){p.partner=n.id;p.rs='dating'}else{p.date=n.id}p.crush=null;n.rom=50;fbump(n,6);bump('happy',8);log(`Started ${st.adult?'dating':'going out with'} ${n.n}${admSecret(n)?' in secret':''}.`);
   return[rv?`You say yes. Your friends are speechless. Your RIVAL? But the more time you spend with ${n.first}, the more it makes sense.`:`You say yes. ${n.first} lights up like the sun.`,admSecret(n)?'Nobody can know. But when you are together, it does not matter.':R(['You have the best time.','You talk and laugh for hours.'])]};
  const o=[];
  if(taken())o.push(['Say you are already taken','Kindly',()=>{done();fbump(n,2);n.rom=10;return[`"Oh. Right. Of course." ${n.first} smiles bravely. "They are lucky."`]}],[`Say yes and break up with ${npc(p.partner||p.date).first}`,'Follow your heart',yes]);
  else o.push(['Say yes!','Why not?',yes]);
  o.push(['Say "just friends"','Kindly',()=>{done();n.rom=5;if(rv){rvbump(n,-99,false,1);return[`${n.first} nods slowly. "Friends, then. That is... actually better than enemies." Your rivalry is over.`]}fbump(n,pr(.6)?3:-4);return[`${n.first} looks a little sad, but nods. "Okay. Friends." ${pr(.6)?'And you really do stay friends.':'Things are a bit awkward for a while.'}`]}]);
  o.push(['Say no, but nicely','Be gentle',()=>{done();n.rom=0;fbump(n,-3);return[`You let ${n.first} down as gently as you can. It is awkward, but ${P(n).s} thanks you for being honest.`]}]);
  if(!rv)o.push(['Laugh at them','Mean...',()=>{done();n.rom=0;rbump('nice',-5);bump('happy',-2);if(rivals().length<3)rvbump(n,40);return[`You laugh. ${n.first}'s face crumples. Some people giggle with you, but most look at you like you did something rotten. ${n.first} will not forget this.`]}]);
  return o}},
{id:'ad_two',w:3,once:0,ages:[13,45],ok:()=>!!(st.p.adm&&npc(st.p.adm.id))&&!taken()&&admCands(false).length>0&&lk()>=55,h:'Two admirers?!',
 t:()=>{const p=st.p,a=npc(p.adm.id),L=admCands(false),b=R(L);st.adm2=b.id;return[`As if one was not enough: now ${b.n} likes you too. And everybody knows that ${a.first} likes you. Your friends think this is the best drama in years.`]},
 c:()=>{const p=st.p,a=npc(p.adm.id),b=npc(st.adm2);const pick=(x,y)=>()=>{p.adm=null;if(st.adult){p.partner=x.id;p.rs='dating'}else p.date=x.id;x.rom=50;fbump(x,5);y.rom=0;fbump(y,-4);bump('happy',7);log(`Picked ${x.n} over ${y.n}.`);return[`You choose ${x.first}. ${y.first} takes it hard at first, but gets over it.`]};
  return[[`Choose ${a.first}`,'They liked you first',pick(a,b)],[`Choose ${b.first}`,'The new one',pick(b,a)],['Choose neither','Too much drama',()=>{p.adm=null;a.rom=0;b.rom=0;bump('happy',2);return['You decide you are fine on your own for now. Honestly, it is a relief.']}]]}}
];
Object.defineProperty(AEV[0],'w',{get:()=>admW(),configurable:true});
EV.push(...AEV);for(const e of AEV)EVM[e.id]=e;
// teen crushes can happen more than once (when you have no crush or date), and a bit more often
{const tc=EVM.t_crush;tc.once=0;tc.w=5;tc.ages=[13,17];const ok0=tc.ok;tc.ok=()=>(!ok0||ok0())&&!st.p.crush&&!st.p.date&&known().filter(n=>n.meter>=15).length>0&&st.p.tcY!==st.year;const t0=tc.t;tc.t=c=>{st.p.tcY=st.year;return t0(c)}}
EVM.t_ask.w=5;
