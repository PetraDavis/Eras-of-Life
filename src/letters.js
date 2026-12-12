// ===== LETTERS AND MESSAGES. Era-specific ways to write; far friends, family, love notes, pen pals, famous people, magic messages.
// p.out = letters on the way [{k,id,left,lost}]. n.wrote = year you last wrote to a far friend (stops fading that year).
// Future lives (future.js: era 'mod' + p.fut) get holo-calls, Moon/Mars delays, and Dark-future watchers via isFut/FD/fPlace/sbump.
const ltFut=()=>typeof isFut==='function'&&isFut();
const ltDark=()=>ltFut()&&typeof FD==='function'&&FD();
const ltPlace=()=>ltFut()&&typeof fPlace==='function'?fPlace():'';
const ltK=()=>ltFut()?'fut':st.p.era;
const LT={
 anc:{v:'Send a message to',th:'message',how:'written on a scroll and carried by a traveler',d:[2,4],lose:.2,scribe:1,lost:['A traveler brings word that the merchant carrying your scroll was robbed on the road.','The caravan with your message never arrived. Nobody knows what happened to it.','Your scroll was lost when a boat tipped over in the river.']},
 med:{v:'Write to',th:'letter',how:'written on parchment and sent with a messenger',d:[1,3],lose:.15,scribe:1,lost:['The messenger carrying your letter fell sick on the road. Your letter never arrived.','Bandits stopped the messenger. Your letter is gone.','Your letter was lost in a muddy river crossing.']},
 c19:{v:'Write to',th:'letter',how:'mailed in an envelope',d:[1,2],lose:.05,fast:[['Send a telegram','Short and fast. 2 coins',2,'tele'],['Send a letter with a photograph','Slow, but they will treasure it. 1 coin',1,'photo']],lost:['The mail coach was caught in a flood. Your letter never arrived.','Your letter went to the wrong town and was lost.']},
 c50:{v:'Write to',th:'letter',how:'mailed with a stamp',d:[1,1],lose:.02,fast:[['Make a long-distance call','Hear their voice. 1 coin',1,'phone'],['Send a postcard','Quick and cheerful. Free',0,'card']],lost:['The post office lost your letter. It happens sometimes.']},
 mod:{v:'Text',th:'message',how:'texted',d:[0,0],lose:0,fast:[['Video call','See their face',0,'video']],lost:[]},
 fut:{v:'Message',th:'message',how:'sent across the net',d:[0,0],lose:0,fast:[['Holo-call','Like they are standing in the room',0,'holo']],lost:[]}};
const LTX=()=>LT[ltK()]||LT.mod;
const LTCHAT={anc:['the harvest','a new baby goat','the big market day','a festival in town','a wedding feast','a terrible storm'],med:['the harvest','a traveling fair','the new lord of the manor','a hard winter','a wandering minstrel','a wedding in the village'],c19:['the new railroad','a barn dance','the county fair','a new schoolteacher','a big snowstorm','the first telephone they ever saw'],c50:['a new TV show','the drive-in movies','a school dance','their new record player','a road trip','a new milkshake place'],mod:['a new video game','a funny video','their new school','a concert','a new pet','a trip to the beach'],fut:['a new holo-game','a trip to the orbital station','their new robot pet','a sky festival','a weird new food from the farm towers','a VR concert']};
const LTMAGIC=()=>({anc:'a raven that lands on your windowsill',med:'a leaf that drifts in through the window, glowing with tiny words',c19:'a paper bird that flutters down the chimney',c50:'a postcard that writes itself while you watch',mod:'a paper crane that unfolds itself on your desk',fut:'a message made of tiny sparks that only you can see'}[ltK()]);
const ltTake=()=>known().filter(n=>!n.far&&npcAge(n)>=11);
function ltFar(){return farList().sort((a,b)=>b.meter-a.meter)}
function ltScribe(){const p=st.p;return !!LTX().scribe&&st.age>=10&&stat('smarts')<40&&p.cls!=='rich'}
const ltWhen=d=>d<=0?'right away':st.yearly||d>=4?'about a year':d===1?'a season':`${d} seasons`;
const ltFamous=()=>({anc:['a famous poet','a great general','a well-known philosopher','the best chariot racer in the land'],med:['a famous troubadour','a brave knight from the stories','a wise abbess known for her writing','a famous explorer'],c19:['a famous author','a world-famous opera singer','a daring explorer','a famous inventor'],c50:['a movie star','a rock and roll singer','a famous baseball player','a TV host'],mod:['a famous singer','a movie star','a famous athlete','a popular streamer'],fut:['a holo-star','a famous Mars pilot','a robot designer everyone knows','a famous VR singer']}[ltK()]);

// ---- the Letters menu entry (replaces the plain "keep in touch" button)
const _actListLT=actList;
actList=function(){const o=_actListLT().filter(x=>x.a!=='keepTouch'),p=st.p;if(!p||p.jailT>0||st.age<6)return o;
 const i=o.findIndex(x=>x.a==='do'&&x.d==='rest'),f=ltFar().length;
 o.splice(i<0?o.length:i,0,{t:ltK()==='mod'||ltK()==='fut'?'Messages':'Letters',s:f?`${f} far-away friend${f>1?'s':''} to keep in touch with`:'Write to someone. Opening this is free',a:'letters'});return o};
A.letters=function(){const p=st.p,X=LTX(),c=[],f=ltFar();
 if(f.length>1&&p.kept!==st.year)c.push({t:KEEPW(),s:'A quick note to everyone far away. Keeps them all from fading this year. 1 energy',a:'keepTouch'});
 for(const n of f.slice(0,5))c.push({t:`${X.v} ${n.first}`,s:`${meterLabel(n.meter)}${n.pal?', your pen pal':''}, in ${n.farFrom||'a faraway place'}${n.wrote===st.year?'. You wrote this year':''}. 1 energy`,a:'lwrite',d:{k:'far',id:n.id}});
 if(st.adult&&p.home0&&((!p.mom.dead&&!p.mom.thinkDead)||(!p.dad.dead&&!p.dad.thinkDead)))c.push({t:`${X.v} your family`,s:`Back in ${p.home0.town}. 1 energy`,a:'lwrite',d:{k:'fam'}});
 const L=curLove(),cr=!L&&p.crush&&npc(p.crush);
 if(st.age>=11&&L&&!L.dead)c.push({t:`Write a love note to ${L.first}`,s:secretCouple()?'Secret. Careful who finds it. 1 energy':'Make them smile. 1 energy',a:'lwrite',d:{k:'love',id:L.id}});
 else if(st.age>=11&&cr&&!cr.dead&&!cr.far)c.push({t:`Write a secret love letter to ${cr.first}`,s:'Tell them how you feel. Scary! 1 energy',a:'lwrite',d:{k:'love',id:cr.id}});
 if(typeof mg==='function'&&mg()&&mg().visits){const h=known().filter(n=>n.hidden);if(h.length){const n=R(h.sort((a,b)=>b.meter-a.meter).slice(0,1));c.push({t:`Send a magic message to ${n.first}`,s:'By bird, leaf or enchanted paper. 1 energy',a:'lwrite',d:{k:'magic',id:n.id}})}}
 if(st.age>=8&&st.age<75&&!(p.pal&&npc(p.pal)&&!npc(p.pal).lost&&!npc(p.pal).dead))c.push({t:'Find a pen pal',s:'A friend from far away, by letter. 1 energy',a:'lpal'});
 if(st.age>=8&&p.fanY!==st.year)c.push({t:'Write to someone famous',s:'Maybe they will write back! 1 energy',a:'lwrite',d:{k:'fame'}});
 c.push({t:'Back',s:'Do something else',a:'menu'});
 const intro={anc:'Messages travel slowly. A scroll might take a season or more to arrive, and some never do.',med:'A letter on parchment can take months to arrive with a messenger, if it arrives at all.',c19:'The mail is slow but steady. A telegram is fast, but every word costs money.',c50:'A letter takes a week or so. A long-distance phone call costs money, but you get to hear their voice.',mod:'Your phone buzzes with group chats, likes and messages.',fut:ltPlace()==='moon'||ltPlace()==='mars'?`Messages to Earth take a while from ${ltPlace()==='moon'?'the Moon':'Mars'}, but holo-calls still feel close.`:'Holo-calls, messages, and feeds glow in the air around you.'}[ltK()];
 scene(ltK()==='mod'||ltK()==='fut'?'Messages':'Letters',[intro,...(ltDark()?['Everyone knows the government reads every message. You choose your words carefully.']:[])],c,`${st.energy} energy left this ${per()}.`)};
A.menu=A.menu||function(){menu([R(['What next?','What do you want to do?'])])};

// ---- pen pal
A.lpal=function(){const p=st.p,X=LTX();if(st.energy<1){A.letters();return}st.energy--;const n=makeNPC('newcomer');n.age=Math.max(8,st.age+ri(-2,2));n.met=1;n.seen=1;n.meter=ri(20,30);n.far=1;n.pen=1;n.pal=1;n.wrote=st.year;n.farFrom=n.from;p.pal=n.id;log(`Got a pen pal: ${n.n} from ${n.from}.`);
 const how={anc:`A trader agrees to carry your message to ${n.from}. Months later, a reply comes back.`,med:`A monk who travels between monasteries offers to carry your letter to ${n.from}. Many months later, a reply comes back.`,c19:`You answer an ad for pen pals in the newspaper. A letter arrives from ${n.from}.`,c50:`Your school has a pen pal program. Your letter goes all the way to ${n.from}.`,mod:'You join a pen pal app that matches you with someone in another country.',fut:'A pen pal program matches you with someone on the other side of the world.'}[ltK()];
 afterAct('A pen pal',[how,`Your pen pal is ${n.n}, who is ${PERS[n.pers]}. ${cap(P(n).s)} writes about ${R(LTCHAT[ltK()])} and asks a hundred questions about your life.`,'You can write to each other from the Letters menu.'])};

// ---- writing a letter or message
A.lwrite=function(d){const p=st.p,X=LTX();if(st.energy<1){A.letters();return}
 if(d.k!=='love'&&d.k!=='magic'&&d.k!=='fame'&&!d.m&&X.fast){const c=[{t:`${cap(X.th==='message'?'send a message':'write a letter')}`,s:X.d[1]>0?`Takes ${ltWhen(X.d[0])} or more to arrive`:'Quick and easy',a:'lwrite',d:{...d,m:'slow'}}];
  for(const f of X.fast)if(p.coins>=f[2])c.push({t:f[0],s:f[1],a:'lwrite',d:{...d,m:f[3]}});
  if(c.length>1){c.push({t:'Back',s:'Never mind',a:'letters'});scene('How to send it',['How do you want to reach them?'],c);return}d={...d,m:'slow'}}
 if(ltScribe()&&!d.sc&&d.k!=='magic'){const c=[];if(p.coins>=1)c.push({t:'Pay a scribe',s:'1 coin. They write what you say',a:'lwrite',d:{...d,sc:'pay'}});
  c.push({t:`Ask the ${p.era==='anc'?'temple scribe':'priest'} for help`,s:d.k==='love'?'Free, but they will read every word':'Free, but they will read it',a:'lwrite',d:{...d,sc:'priest'}});c.push({t:'Back',s:'Never mind',a:'letters'});
  scene('You need help writing',['Writing is hard for you, and most people around here never learned. You will need someone to write it down for you.'],c);return}
 st.energy--;if(d.sc==='pay')bump('coins',-1);const fx=d.m&&d.m!=='slow'?(X.fast||[]).find(f=>f[3]===d.m):null;if(fx&&fx[2])bump('coins',-fx[2]);
 const t=[];if(d.sc)t.push(d.sc==='pay'?'You pay the scribe a coin, and they write down your words in neat letters.':'The priest writes it down for you, raising an eyebrow now and then.');
 if(ltDark()&&d.k!=='magic'&&pr(.3)){p.watch=(p.watch||0)+1}
 ({far:ltFarW,fam:ltFamW,love:ltLoveW,fame:ltFameW,magic:ltMagicW}[d.k])(d,t,fx);};
function ltSend(d,t,fx,what){const p=st.p,X=LTX(),inst=fx&&!['photo','card'].includes(fx[3])||X.d[1]<=0;p.out=p.out||[];
 if(inst)return true;
 const dl=ri(X.d[0],X.d[1]),lost=pr(X.lose);p.out.push({k:d.k,id:d.id,left:st.yearly?1:dl,lost,ph:fx&&fx[3]});
 t.push(`You ${X.th==='letter'?'seal':'send off'} your ${fx&&fx[3]==='card'?'postcard':X.th}, ${X.how}. It should take ${ltWhen(dl)} to get there.${X.lose>=.1?' You hope it arrives.':''}`);return false}
function ltFarW(d,t,fx){const n=npc(d.id),k=ltK();if(!n){afterAct('Letters',['They have moved on, and nobody knows where.']);return}n.wrote=st.year;bump('happy',1);
 if(ltSend(d,t,fx)){fbump(n,fx?5:3);
  t.push(fx&&fx[3]==='tele'?`Your telegram reads: "MISS YOU STOP WRITE SOON STOP". A telegram comes back the next day: "MISS YOU MORE STOP".`:fx&&fx[3]==='phone'?`The line crackles, and then you hear ${n.first}'s voice. You talk until the operator says your time is up.`:fx&&fx[3]==='video'?`${n.first} picks up the video call in pajamas. You talk and laugh for an hour.`:fx&&fx[3]==='holo'?`${n.first} flickers into the room as a hologram. It almost feels like old times.`:k==='fut'&&(ltPlace()==='moon'||ltPlace()==='mars')?`Your message takes ${ltPlace()==='mars'?'twenty minutes':'a few seconds'} to cross space. ${n.first}'s reply is full of news about ${R(LTCHAT.fut)}.`:`You message back and forth with ${n.first} about ${R(LTCHAT[k])}.`);
  if(pr(.35)&&st.energy>0){afterAct('Keeping in touch',t);const c=ltNews(n);if(c)ltShow(c);return}
  t.push('It keeps your friendship from fading this year.')}else{if(fx&&fx[3]==='photo')n.photo=1;t.push('Writing it keeps your friendship from fading this year.')}
 afterAct('Keeping in touch',t)}
function ltFamW(d,t,fx){const p=st.p,par=!p.mom.dead?p.mom:p.dad;bump('fam',fx?4:3);bump('happy',1);
 if(ltSend(d,t,fx))t.push(fx&&fx[3]==='phone'?`${par.n} picks up on the first ring. "We were just talking about you!"`:`${par.n} answers right away. Everyone back home sends their love.`);
 else t.push(`You tell your family all about life in ${p.town}.`);afterAct('Writing home',t)}
function ltFameW(d,t){const p=st.p,who=R(ltFamous());p.fanY=st.year;p.out=p.out||[];p.out.push({k:'fame',who,left:st.yearly?1:ri(1,2),lost:pr(LTX().lose)});bump('happy',1);
 t.push(ltK()==='mod'||ltK()==='fut'?`You send a long message to ${who}. They have millions of fans. Will they even see it?`:`You write a fan letter to ${who}, and send it off. It is a long shot, but you can dream.`);afterAct('A fan letter',t)}
function ltMagicW(d,t){const n=npc(d.id),k=ltK();fbump(n,4);bump('happy',2);
 t.push({anc:`You whisper your message to a raven, and it flies off into the night.`,med:`You write on a silver leaf and let it go. The wind carries it straight to ${n.first}.`,c19:`You fold your note into a paper bird. It flutters off up the chimney.`,c50:`You write on enchanted paper. The words fade from your page and appear on ${n.first}'s.`,mod:`You fold a paper crane, whisper ${n.first}'s name, and it flaps out the window. No phone needed.`,fut:`You send a spark-message no scanner can read. ${n.first} answers in seconds.`}[k],`${n.first} writes back with gossip from the hidden world.`);
 if(pr(.12)&&typeof heat==='function'){heat(4);t.push('Uh oh. Someone in your family saw something glowing in your room.')}afterAct('A magic message',t)}
function ltLoveW(d,t){const p=st.p,n=npc(d.id),L=curLove(),k=ltK();if(!n){A.letters();return}
 const how=k==='mod'?'You type and delete it ten times before you hit send.':k==='fut'?'You record a message, delete it, and record it again.':k==='c50'?'You slip a folded note into their locker.':`You write it ${d.sc?'out loud for the scribe, blushing':'by candlelight'}, fold it small, and find a way to get it to ${P(n).o}.`;t.push(how);
 if(secretCouple()||!L||d.sc==='priest')p.lovelt={id:n.id,y:st.year,pr:d.sc==='priest'?1:0,sec:secretCouple()?1:0};
 if(L&&L.id===n.id){n.rom=cl((n.rom||40)+6);fbump(n,3);bump('happy',3);t.push(`${n.first} keeps your note and reads it again and again. ${R(['They write back something sweet.','The next time you see them, they cannot stop smiling.','They say it is the nicest thing anyone has ever written to them.'])}`);afterAct('A love note',t);return}
 // confessing to a crush
 const ch=.2+n.meter/150+(stat('looks')-50)/250+(n.rom||0)/200;
 if(pr(ch)){p.crush=null;n.rom=50;fbump(n,6);bump('happy',8);if(st.adult){p.partner=n.id;p.rs='dating'}else p.date=n.id;log(`${st.adult?'Started dating':'Started going out with'} ${n.n} after a love letter.`);t.push(`The next day, ${n.first} finds you. ${P(n).s==='she'?'She is':P(n).s==='he'?'He is':'They are'} holding your letter. "Did you mean all of this?" You nod. "Good," ${P(n).s} says, smiling. "Because I feel the same."`)}
 else{bump('happy',-4);n.rom=0;t.push(R([`${n.first} is kind about it, but says ${P(n).s} only likes you as a friend. It stings.`,`${n.first} does not say anything for days. Then: "I am sorry. I just do not feel the same way."`]));if(pr(.25)&&st.age<18){rbump('pop',-2);t.push('Worse, someone saw the letter. Now half the school knows.')}}
 afterAct('A love letter',t)}

// ---- news in letters (built when a letter arrives)
function ltNews(n){if(!n||n.dead)return null;const a=npcAge(n),c={id:n.id,nw:'chat'};
 const L=[['chat',5]];if(a>=18&&n.love&&n.love.s!=='married'&&!n.wedNewsL)L.push(['wed',3]);if(a>=20&&a<45&&n.love&&n.love.s==='married')L.push(['baby',3]);L.push(['trouble',3],['confess',2]);c.nw=wp(L)[0];
 if(c.nw==='trouble')c.tr=ri(0,3);if(c.nw==='confess')c.cf=a>=13&&!n.love&&!curLove()&&n.rom==null&&pr(.4)?0:ri(1,3);return c}
const LTTR=['their family is struggling to get by','they feel lonely and left out where they live','they have been very sick','they had a big fight with their parents'];
const LTCF=['always had a little crush on you','broke your favorite toy years ago and blamed it on a dog','is thinking of running away from home','failed something important and is hiding it from their family'];
const ltHd=c=>{const n=npc(c.id);return c.rep?`A reply from ${n.first}`:ltK()==='mod'||ltK()==='fut'?`A message from ${n.first}`:`A letter from ${n.first}`};
let ltHead='A letter';function ltShow(c){ltHead=ltHd(c);const old=st.sc?st.sc.t:[];evScene('lt_in',c);st.sc.t.unshift(...old)}
const ltIn={id:'lt_in',kind:'menu',once:0,get h(){return ltHead},
 t:c=>{const n=npc(c.id),k=ltK(),t=[];if(c.rep)t.push(c.ph?`${n.first}'s reply finally arrives. ${cap(P(n).s)} says your photograph is pinned up by ${P(n).p} bed.`:k==='anc'||k==='med'?`After a long wait, a ${k==='anc'?'traveler':'messenger'} brings ${n.first}'s reply.`:`${n.first}'s reply arrives in the mail.`);
  if(c.nw==='chat')t.push(`${n.first} writes about ${R(LTCHAT[k])} and says ${P(n).s} misses you.`);
  if(c.nw==='wed'){n.wedNewsL=1;if(n.love)n.love.s='married';t.push(`Big news! ${n.first} is getting married to ${lvName(n)||'someone wonderful'}!`)}
  if(c.nw==='baby'){n.kidsN=(n.kidsN||0)+1;t.push(`${n.first} has a new baby! ${cap(P(n).s)} sends a little drawing of the baby's face.`)}
  if(c.nw==='trouble')t.push(`${n.first}'s letter sounds worried. ${n.first} says ${LTTR[c.tr]}.`);
  if(c.nw==='confess')t.push(c.cf===0?`At the very end, in small writing: "I have never told anyone this, but I always had a crush on you."`:`${n.first} admits a secret: ${P(n).s} ${LTCF[c.cf]}. "Please do not tell anyone."`);
  return t},
 c:c=>{const n=npc(c.id),p=st.p,o=[];
  if(c.nw==='wed'){o.push(['Send a wedding gift','2 coins',()=>{bump('coins',-2);fbump(n,8);return[`${n.first} writes back to thank you. Your gift made ${P(n).o} cry happy tears.`]}]);if(st.adult&&p.coins>=5)o.push(['Travel to the wedding','5 coins',()=>{bump('coins',-5);fbump(n,14);bump('happy',6);log(`Traveled to ${n.n}'s wedding.`);return[`You make the long trip. When ${n.first} sees you, ${P(n).s} runs over and hugs you. It is like no time has passed.`]}]);o.push(['Write back to congratulate them','Warm wishes',()=>{fbump(n,4);return['You write a happy letter full of good wishes.']}])}
  else if(c.nw==='trouble'){o.push(['Write something kind','Cheer them up',()=>{fbump(n,6);bump('happy',1);return[`You write a long, kind letter. Weeks later, ${n.first} says it helped more than you know.`]}]);if(p.coins>=3)o.push(['Send coins to help','3 coins',()=>{bump('coins',-3);fbump(n,10);rbump('nice',2);return[`${n.first} cannot believe it. "You are a true friend."`]}])}
  else if(c.nw==='confess'&&c.cf===0){o.push(['Write that you feel the same','Love letters from afar',()=>{n.rom=45;fbump(n,8);bump('happy',6);n.ldr=1;log(`Started writing love letters with ${n.n}.`);return[`Your letters get longer and sweeter. It is hard being so far apart, but your heart jumps every time a letter comes.`]}]);o.push(['Write back kindly, as a friend','Keep the friendship',()=>{fbump(n,2);n.rom=0;return[`${n.first} writes back: "I am glad I told you. Friends forever?"`]}])}
  else if(c.nw==='confess'){o.push(['Keep their secret','You promise',()=>{fbump(n,6);rbump('nice',1);return[`You write back that their secret is safe with you. ${n.first} trusts you more than ever.`]}]);o.push(['Tease them a little','Just joking',()=>{const ok=['silly','bold','cheery','outgoing'].includes(n.pers)||pr(.4);fbump(n,ok?3:-5);return[ok?`${n.first} writes back laughing. "I knew you would say that!"`:`${n.first} does not find it funny. ${cap(P(n).p)} next letter is short.`]}])}
  else o.push(['Write a long reply','Tell them everything',()=>{fbump(n,4);n.wrote=st.year;return[`You fill pages with your news. Writing to ${n.first} feels like talking to an old friend, because it is.`]}]);
  o.push(['Write a short reply','You are busy',()=>{fbump(n,1);return['You send a few quick lines back.']}]);
  o.push(['Do not answer','Maybe later',()=>{fbump(n,c.nw==='trouble'||c.nw==='confess'?-8:-3);return[c.nw==='trouble'?`You never write back. Later you hear ${n.first} felt you did not care.`:'You put it in a drawer and forget about it.']}]);return o}};
// far friends sometimes write first
const ltWrite={id:'lt_write',kind:'season',h:ltHd,t:ltIn.t,c:ltIn.c,w:4,ages:[7,90],ctx:()=>{const f=ltFar().filter(n=>n.meter>=12);return f.length?ltNews(R(f)):null}};

// ---- letters arriving (or lost) at the start of a turn
const _bsLT=beginSeason;
beginSeason=function(){const p=st.p,due=[];if(p&&p.out&&p.out.length&&!p.jailT){for(const o of p.out)o.left--;for(const o of p.out.filter(o=>o.left<=0)){p.out.splice(p.out.indexOf(o),1);due.push(o)}}
 st.msg=st.msg||[];const X=p?LTX():null;let reply=null;
 for(const o of due){const n=o.id&&npc(o.id);
  if(o.lost){if(o.k==='fame')continue;st.msg.push(`Bad news: your ${X.th} to ${n?n.first:'your family'} never arrived. ${R(X.lost.length?X.lost:['It just never got there.'])}`);if(n)n.wrote=null;continue}
  if(o.k==='fame'){if(pr(.3)){bump('happy',8);log(`Got a reply from ${o.who}!`);st.msg.push(`You cannot believe it. ${cap(o.who)} actually wrote back to you! ${R(['They even signed it.','They say to never give up on your dreams.','They wrote your name at the top!'])} You keep it forever.`)}else st.msg.push(pr(.5)?`A reply comes from ${o.who}, but it is just a printed note with a signature. Still kind of cool.`:`You never hear back from ${o.who}. Famous people must get a lot of letters.`);continue}
  if(o.k==='fam'){st.msg.push(`A letter from home! ${R([`Your mother says everyone misses you.`,`Your family sends news from ${p.home0?p.home0.town:'home'} and asks when you will visit.`,`They tucked a little something extra in the envelope.`])}`);continue}
  if(n&&!n.dead&&!reply){reply=ltNews(n);if(reply){reply.rep=1;reply.ph=o.ph}}}
 if(!st.msg.length)st.msg=null;
 _bsLT();
 if(reply&&st.sc&&(st.sc.hint||'').endsWith('Each activity uses 1.'))ltShow(reply)};

// ---- far friends you wrote to do not fade that year
const _nyLT=newYear;
newYear=function(){_nyLT.apply(this,arguments);const p=st.p;if(!p||st.dead)return;for(const n of st.npcs){if(!n.far||n.dead||n.wrote!==st.year-1||p.kept===st.year-1)continue;n.meter=cl(n.meter+(n.pen?4:8)+1);if(n.lost&&n.meter>2){n.lost=0}}};

// ---- events
const LTEV=[ltIn,ltWrite,
{id:'lt_found',w:7,once:0,ages:[11,70],ok:()=>{const L=st.p.lovelt;return !!L&&st.year-L.y<=1&&npc(L.id)&&!npc(L.id).dead},
 ctx:()=>{const p=st.p,L=p.lovelt,o=[];if(L.pr)o.push(['priest',4]);o.push(['parent',st.adult?1:4]);if(p.sibs.some(s=>!s.dead&&sAge(s)>=6))o.push(['sib',3]);const rv=rivals();if(rv.length)o.push(['rival',3]);const g=known().filter(n=>n.id!==L.id&&pt(n).spill>=.5);if(g.length)o.push(['gossip',2]);const w=wp(o)[0];return{w,id:L.id,rv:w==='rival'?R(rv).id:null,g:w==='gossip'?R(g).id:null}},
 h:'Your letter was found',
 t:c=>{const n=npc(c.id),p=st.p,who={priest:`the ${p.era==='anc'?'scribe':'priest'} who wrote it for you`,parent:`your ${R(['mother','father'])}`,sib:'your little sibling',rival:npc(c.rv)?npc(c.rv).n:'your rival',gossip:npc(c.g)?npc(c.g).n:'a big gossip'}[c.w];
  return[`Oh no. ${cap(who)} found ${ltK()==='mod'||ltK()==='fut'?`your messages to ${n.first}`:`your love letter to ${n.first}`}.`,...(p.lovelt.sec?['In this time and place, a love like yours has to stay hidden. Your heart pounds.']:[]),c.w==='rival'?'They hold it up with a nasty grin.':c.w==='sib'?'They are giggling and waving it around.':'They want to talk about it.']},
 c:c=>{const n=npc(c.id),p=st.p,sec=()=>p.lovelt&&p.lovelt.sec;const out=how=>{const k=sec()?'love':'crush';const s=typeof addSecret==='function'?addSecret(k,k==='love'?SECT.love(n.first):SECT.crush(n.first)):null;p.lovelt=null;return s&&typeof secretOut==='function'?secretOut(s,how):[how]};
  return[['Grab it back and deny everything','"That is not mine!"',()=>{if(pr(.5+stat('smarts')/400)){p.lovelt=null;return['You snatch it back and laugh it off. They are not sure what they saw. Phew.']}return out('Nobody believes you. Soon everyone knows what was in that letter.')}],
   ['Beg them to keep it secret','Please, please',()=>{const nice=c.w==='parent'||c.w==='priest'||(c.w==='sib'&&pr(.6));if(nice){p.lovelt=null;if(c.w==='parent')bump('fam',sec()?-4:2);return[c.w==='parent'?(sec()?'They are quiet for a long time. "Be careful," they finally say. "The world is not kind." They keep your secret.':'They smile. "Your secret is safe with me. First love is special."'):c.w==='sib'?'You promise them your dessert for a month. They swear to keep quiet.':'They nod slowly and promise to say nothing.']}
    if(c.w==='rival'&&npc(c.rv))rvbump(npc(c.rv),5,true);return out('They promise, then tell everyone the very next day.')}],
   ['Own it','"So what? I like them."',()=>{bump('happy',2);if(sec())return out('You stand tall and admit it. Word spreads fast.');p.lovelt=null;rbump('pop',1);n.rom=cl((n.rom||20)+10);return[`You shrug and say it proudly. Somehow, that makes it way less embarrassing. When ${n.first} hears, ${P(n).s} blushes.`]}]]}},
{id:'lt_shot',w:4,once:0,era:['mod'],ages:[13,60],ctx:()=>{const k=known().filter(n=>!n.far);if(k.length<2)return null;const a=R(k),b=R(k.filter(n=>n!==a));return{a:a.id,b:b.id}},h:'Screenshot drama',
 t:c=>{const a=npc(c.a),b=npc(c.b);return[`Last week you messaged ${a.first} something not very nice about ${b.first}. You thought it was private.`,`It was not. ${a.first} took a screenshot, and now ${b.first} has seen it.`,...(ltDark()?['Worse, the government monitors flagged it too.']:[])]},
 c:c=>{const a=npc(c.a),b=npc(c.b);return[[`Apologize to ${b.first}`,'Own up to it',()=>{fbump(b,-4);rbump('nice',1);return[`${b.first} is hurt, but says ${P(b).s} appreciates the honesty. It will take time.`]}],['Say it was taken out of context','Spin it',()=>{if(pr(.45)){fbump(b,-2);return['Somehow it works. Mostly.']}fbump(b,-12);rbump('pop',-2);return['Nobody buys it. Now you look worse.']}],[`Blame ${a.first} for leaking it`,'They broke your trust',()=>{fbump(a,-10);fbump(b,-8);rbump('trouble',1);return[`You and ${a.first} have a huge fight. ${b.first} is still upset with you too.`]}]]}},
{id:'lt_group',w:4,once:0,era:['mod'],ages:[11,35],ctx:()=>{const k=known().filter(n=>!n.far&&n.meter>=25);if(k.length<2)return null;const a=R(k),b=R(k.filter(n=>n!==a));return{a:a.id,b:b.id}},h:'Group chat drama',
 t:c=>{const a=npc(c.a),b=npc(c.b);return[`Your phone will not stop buzzing. ${a.first} and ${b.first} are fighting in the group chat, and it is getting ugly.`,`Everyone is waiting to see whose side you are on.`]},
 c:c=>{const a=npc(c.a),b=npc(c.b);return[[`Side with ${a.first}`,'Back them up',()=>{fbump(a,5);fbump(b,-8);return[`${a.first} sends you a heart. ${b.first} leaves the chat.`]}],[`Side with ${b.first}`,'Back them up',()=>{fbump(b,5);fbump(a,-8);return[`${b.first} thanks you. ${a.first} stops replying to you.`]}],['Try to make peace','Calm everyone down',()=>{if(pr(.3+stat('smarts')/250)){fbump(a,3);fbump(b,3);rbump('nice',1);return['You get them both to stop and talk it out. By the end, they are sending jokes again.']}fbump(a,-2);fbump(b,-2);return['Now they are both annoyed at you too.']}],['Mute the chat','Not your fight',()=>{bump('happy',1);return['You mute it and go do something else. Peace and quiet.']}]]}},
{id:'lt_magic',w:5,once:0,ages:[8,300],ok:()=>typeof mg==='function'&&!!mg()&&!!mg().visits&&known().some(n=>n.hidden),ctx:()=>{const h=known().filter(n=>n.hidden);return{id:R(h).id,k:ri(0,2)}},h:'A magic message',
 t:c=>{const n=npc(c.id);return[`A message arrives by ${LTMAGIC()}. It is from ${n.first}.`,['"There is a moonlight festival in the hidden world tonight. Come!"','"Be careful. Hunters were asking questions near your town."','"I found something amazing at the night market. You have to see it!"'][c.k]]},
 c:c=>{const n=npc(c.id),o=[['Send a magic reply','Same way it came',()=>{fbump(n,5);return[`You send your answer back the same way. ${n.first} is glad to hear from you.`]}]];
  if(c.k===1)o.push(['Lie low for a while','Stay safe',()=>{if(typeof heat==='function')heat(-6);return['You stay home and keep your head down. The danger passes.']}]);else o.push(['Sneak out to go','An adventure',()=>{fbump(n,8);bump('happy',5);if(pr(.15)&&typeof heat==='function'){heat(5);return['A wonderful night. But on the way home, you think someone was following you.']}return[c.k===0?'You dance under floating lanterns until almost dawn.':'It is a tiny glowing stone that hums when you hold it. You love it.']}]);
  o.push(['Burn it quickly','Nobody can see this',()=>{if(typeof heat==='function')heat(-2);fbump(n,-2);return['The message curls into smoke. Safer that way.']}]);return o}},
{id:'lt_watch',w:6,once:0,era:['mod'],ages:[12,90],ok:()=>ltDark()&&(st.p.watch||0)>=1,h:'Your messages were flagged',
 t:()=>['A red notice blinks in the corner of your screen: "Message under review."','Someone has been reading what you write. Of course they have.'],
 c:()=>[['Start using code words','Outsmart them',()=>{const p=st.p;p.watch=0;if(pr(.3+stat('smarts')/200)){bump('happy',2);return['You and your friends make up a secret code. Pizza means meeting. Rain means trouble. The notices stop.']}if(typeof sbump==='function')sbump(-4);return['The code is not as clever as you thought. Your score drops.']}],
  ['Write only boring things for a while','Play it safe',()=>{st.p.watch=0;bump('happy',-2);if(typeof sbump==='function')sbump(1);return['Weather. Food. Nothing real. It feels lonely, but the notices stop.']}],
  ['Ignore it','They cannot read everyone',()=>{const p=st.p;if(pr(.4)){p.watch=0;if(typeof sbump==='function')sbump(-6);bump('happy',-4);return['Two officers knock on your door to "have a chat". Your score drops, and your hands shake for hours.']}return['Nothing happens. This time.']}]]}];
EV.push(...LTEV);for(const e of LTEV)EVM[e.id]=e;
