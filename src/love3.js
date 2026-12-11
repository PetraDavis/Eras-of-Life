// ===== CRUSH STYLES (dere types) + YOUNG LOVE FIGHTS, BREAKUPS, AFTERMATH, STRINGING ALONG
const DERE={tsun:{n:'tsundere',d:'acts annoyed, secretly cares'},kuu:{n:'kuudere',d:'cool and calm, secretly sweet'},dan:{n:'dandere',d:'very shy, opens up to you'},dere:{n:'deredere',d:'openly sweet and cheerful'},hime:{n:'himedere',d:'acts like royalty'},kami:{n:'kamidere',d:'thinks they are the best'},bo:{n:'bodere',d:'flustered and bonky'}};
const DEREMAP={shy:'dan',dreamy:'dan',kind:'dere',cheerful:'dere',loyal:'dere',stubborn:'tsun',moody:'tsun',rebellious:'tsun',calm:'kuu',bookish:'kuu',curious:'kuu',honest:'kuu',showoff:'kami',bossy:'kami',ambitious:'kami',funny:'bo',sporty:'bo'};
const dereName=k=>k==='hime'?'':DERE[k].n;
function dereOf(n){if(n.dere)return n.dere==='none'?null:n.dere;let k=DEREMAP[n.pers];if(k==='kami'&&n.cls==='rich'&&pr(.5))k='hime';if(!k||pr(.15))k=R(Object.keys(DERE));if(pr(.2))k='none';n.dere=k;return k==='none'?null:k}
const dereLabel=n=>{const k=n.dere;if(!k||k==='none'||!n.dereSeen)return'';return k==='hime'?(n.g==='girl'?'himedere':'ojidere'):DERE[k].n};
const he=n=>P(n).s,him=n=>P(n).o,his=n=>P(n).p;
const DHINT={tsun:n=>[`${n.n} tells you your ${R(['outfit','hair','handwriting'])} looks "kind of dumb". Then turns bright red and storms off. Later you find ${he(n)} saved you the best seat anyway.`],
 kuu:n=>[`${n.n} barely says a word to you. But when you forget your lunch, a neat little package appears on your desk with no note. Everyone knows it was ${n.first}.`],
 dan:n=>[`${n.n} leaves a tiny folded note on your desk and practically runs away. It says: "I like how you laugh." Around everyone else ${he(n)} is silent, but around you ${he(n)} sometimes smiles.`],
 dere:n=>[`${n.n} lights up like the sun every time you walk in. "Hi! Hi! I saved you a spot! Did you sleep well? I made you a friendship bracelet!"`],
 hime:n=>[`${n.n} sweeps over and announces that you are "permitted" to carry ${his(n)} things today. "Consider it an honor." But ${he(n)} keeps glancing at you to see if you are impressed.`],
 kami:n=>[`${n.n} tells you that ${he(n)} is the smartest, best-looking person around, obviously. "But you are... not bad. Second best, maybe." ${cap(he(n))} looks away fast.`],
 bo:n=>[`You compliment ${n.n}, and ${he(n)} goes red as a tomato and bonks you on the arm. "D-don't say stuff like that!" Then ${he(n)} grins and does it again when you laugh.`]};
const DASK={tsun:n=>`${n.n} shoves something at you without looking. "It's not like I WANT to go ${VENUE()} with you or anything! I just have an extra spot. So. Are you coming or not?"`,
 kuu:n=>`${n.n} looks at you calmly. "I would like to go ${VENUE()} with you." That is it. No blushing. But ${his(n)} hands are shaking a little.`,
 dan:n=>`${n.n} stands in front of you for a full minute without speaking. Then, barely a whisper: "W-would you... maybe... go ${VENUE()} with me?"`,
 dere:n=>`${n.n} bounces up to you. "I like you SO much! Will you go ${VENUE()} with me? Please please please?"`,
 hime:n=>`${n.n} snaps ${his(n)} fingers. "You will escort me ${VENUE()}. I have decided. You should be thrilled."`,
 kami:n=>`${n.n} smirks. "You are very lucky. I have chosen you to go ${VENUE()} with me. Try not to faint."`,
 bo:n=>`${n.n} bonks you on the shoulder. "Hey. HEY. Go ${VENUE()} with me. ...Ugh, stop smiling, this is embarrassing!"`};
const DREJ={tsun:n=>`"W-whatever! I didn't even like you anyway! Hmph!" ${n.first} stomps off. But you see ${him(n)} sniffling around the corner.`,
 kuu:n=>`"I understand." ${n.first} nods once and walks away. Totally calm. You find out later ${he(n)} took a very long walk alone.`,
 dan:n=>`${n.first} nods, eyes wide, and hides for a week. You barely see ${him(n)} at all.`,
 dere:n=>`${n.first}'s smile wobbles. "Okay! That's okay! We can still be friends, right?" ${cap(he(n))} is trying very hard to be brave.`,
 hime:n=>`"Excuse me? Do you know who you are saying no to?" ${n.first} is so shocked ${he(n)} forgets to be dramatic for a whole minute.`,
 kami:n=>`${n.first} blinks. "That... has never happened before." ${cap(he(n))} seems genuinely confused that the world still works.`,
 bo:n=>`${n.first} bonks you one last time, gently. "Fine. Your loss, dummy." ${cap(he(n))} is smiling, but ${his(n)} eyes are a bit shiny.`};
const DGOSS=(n,k)=>{const f=bestFriend();if(!f||f.id===n.id)return'';return st.p.era==='mod'?`${f.first} whispers: "Oh my gosh, ${n.first} is SO ${dereLabel(n)} for you."`:`${f.first} whispers: "Have you noticed how ${n.first} acts around you? Only around you."`};
// hints and asking out use the style
const _hintD=hintTxt;
hintTxt=function(n){const k=dereOf(n);if(!k||n.riv>=30||admSecret(n)||(oldEra()&&pr(.3)))return _hintD(n);n.dereSeen=1;const g=DGOSS(n,k);return [...DHINT[k](n),...(g?[g]:[])]};
{const ask=EVM.ad_ask,t0=ask.t,c0=ask.c;
 ask.t=c=>{const r=t0(c),n=npc(c.a),k=dereOf(n);const p=st.p,bf=bestFriend();if(k&&!admSecret(n)){n.dereSeen=1;r[0]=DASK[k](n)}if(bf&&bf.id!==n.id&&bf.love&&bf.love.o===n.id)r.push(`Uh oh: your best friend ${bf.first} has a crush on ${n.first}.`);return r};
 ask.c=c=>{const n=npc(c.a),k=dereOf(n),bf=bestFriend(),bfc=bf&&bf.id!==n.id&&bf.love&&bf.love.o===n.id;return c0(c).map(o=>{const f=o[2];
  if(/just friends|no, but nicely/i.test(o[0])&&k)return[o[0],o[1],x=>{const r=f(x);r.push(DREJ[k](n));return r}];
  if(/^Say yes/.test(o[0])&&bfc)return[o[0],o[1],x=>{const r=f(x);fbump(bf,-12);r.push(`${bf.first} finds out and is hurt. "You knew I liked ${him(n)}!" You will need to make it up to ${him(bf)}.`);return r}];
  return o})}}
// string two admirers along (risky)
{const two=EVM.ad_two,c0=two.c;two.c=c=>{const o=c0(c);const p=st.p,a=npc(p.adm.id),b=npc(st.adm2),f=bestFriend();
 o.splice(2,0,['Keep both guessing','Risky...',()=>{p.string={a:a.id,b:b.id,y:st.year};p.adm=null;bump('happy',3);rbump('trouble',2);return[`You flirt with ${a.first} on Monday and ${b.first} on Wednesday. It is exciting. It is also a terrible idea.`,f?`${f.first} shakes ${his(f)} head. "This is going to blow up."`:'']}]);
 if(f)o.push([`Ask ${f.first} what to do`,'Friends take sides',()=>{const pk=pr(.5)?a:b;return[`${f.first} has VERY strong opinions. "${pk.first}. Obviously. The other one ${R(['chews too loud','is way too into themselves','would never laugh at your jokes'])}."`,`Your other friends are split right down the middle. It is basically a war at lunch now.`]}]);
 return o}}
// love meter fades if ignored
const curDate=()=>{const p=st.p;if(!st.adult)return p.date&&npc(p.date);return p.rs==='dating'&&npc(p.partner)};
const _bsL=beginSeason;
beginSeason=function(){_bsL();const n=curDate();if(n&&!(st.p.jailT>0)){n.rom=cl((n.rom||45)-(n.pers==='moody'?3:2))}};
function lvBreak(n,why){const p=st.p;if(!st.adult||p.date===n.id)p.date=null;if(p.partner===n.id){p.partner=null;p.rs=null}n.rom=0;p.exes=p.exes||[];if(!p.exes.includes(n.id))p.exes.push(n.id);p.sad=st.year;p.afterDone=0;p.lastEx=n.id;log(`Broke up with ${n.n}${why?` (${why})`:''}.`)}
const FIGHT={jeal:n=>`${n.first} saw you laughing with someone else and is upset about it.`,time:n=>`${n.first} says you never spend time together anymore.`,forgot:n=>`You forgot about your plans with ${n.first}. ${cap(he(n))} waited for an hour.`,rumor:n=>`${n.first} heard a rumor that you said something mean about ${him(n)}. It is not true, but ${he(n)} is hurt.`,parent:n=>`${n.first}'s ${R(['mother','father'])} does not approve of you, and it is causing fights.`};
const DFIGHT={tsun:'"I-it\'s not like I care what you do!" But they clearly do.',kuu:'"I see." Calm voice. But they will not look at you.',dan:'They go completely silent and will not say what is wrong.',dere:'Their eyes fill with tears. They really thought you were the one.',hime:'"I deserve better treatment than this!"',kami:'"Do you know how many people would LOVE to date me?"',bo:'They bonk you on the arm, harder than usual. "Dummy!"'};
const LVE=[
{id:'lv_fight',w:4,once:0,ages:[13,45],ok:()=>!!curDate(),h:'A fight',
 t:()=>{const n=curDate(),why=R(['jeal','forgot','rumor',(n.rom||50)<50?'time':'jeal',...(oldEra()?['parent']:['parent'])]);st.lvw=why;const k=dereOf(n);return[FIGHT[why](n),k?DFIGHT[k]:say(n,'sorry')||'']},
 c:()=>{const n=curDate(),k=dereOf(n),easy=['kind','loyal','cheerful','calm'].includes(n.pers)||k==='dere';return[
  ['Apologize','Say sorry and mean it',()=>{n.rom=cl((n.rom||40)+(easy?12:7));return[easy?`${n.first} forgives you right away and hugs you.`:k==='tsun'?`"...Fine. Apology accepted. Don't make it weird." Later ${he(n)} sneaks you a snack.`:`${n.first} accepts. It takes a day or two, but things are okay.`]}],
  ['Talk it out','Get to the bottom of it',()=>{if(pr(n.pers==='moody'||n.pers==='stubborn'?.45:.7)){n.rom=cl((n.rom||40)+10);return['You talk for a long time. You understand each other better now.']}n.rom=cl((n.rom||40)-6);return['The talk turns into a second argument. Ugh.']}],
  ['Stay mad','You did nothing wrong',()=>{n.rom=cl((n.rom||40)-12);if(k==='tsun'&&pr(.5)){n.rom=cl(n.rom+15);return[`Two days of silence. Then ${n.first} shows up with your favorite treat. "This doesn't mean anything!" It means everything.`]}if(n.rom<20){lvBreak(n,'a fight');fbump(n,-8);return[`Neither of you backs down. A week later, ${n.first} ends it.`]}return['You both stay stubborn. Things are cold for a while.']}],
  ['End it','This is not working',()=>{lvBreak(n,'your choice');fbump(n,-6);bump('happy',-4);return[k?DREJ[k](n):`${n.first} looks hurt, but nods.`,'It is over.']}]]}},
{id:'lv_dumped',w:6,once:0,ages:[13,45],ok:()=>{const n=curDate();return !!n&&(n.rom||50)<25},h:'Bad news',t:()=>{const n=curDate();return[`${n.n} wants to talk. "I think we should break up. We have been drifting apart." ${dereOf(n)==='tsun'?'Their voice cracks, just a little.':''}`]},
 c:()=>{const n=curDate();return[['Ask for another chance','Try one more time',()=>{if(pr(.35)){n.rom=45;return[`${n.first} thinks about it for a long time. "Okay. One more chance."`]}lvBreak(n,'their choice');bump('happy',-6);return['They have already made up their mind. You go home and cry into your pillow.']}],['Let them go','Be kind about it',()=>{lvBreak(n,'their choice');fbump(n,3);bump('happy',-5);return['You hug goodbye. It hurts, but you part as friends.']}],['Get angry','How could they?',()=>{lvBreak(n,'their choice');bump('happy',-5);if(rivals().length<3)rvbump(n,40);return['You say some things you regret. Now you are not even friends.']}]]}},
{id:'lv_after',w:8,once:0,ages:[13,60],ok:()=>st.p.sad&&st.year-st.p.sad<=1&&!st.p.afterDone&&!curDate(),h:'Heartbroken',t:()=>{st.p.afterDone=1;const ex=npc(st.p.lastEx);return[`You still feel sad about ${ex?ex.first:'the breakup'}. ${inSchool()&&!st.adult?`And you see ${ex?him(ex):'them'} at ${schoolWord()} every single day. So awkward.`:''}`]},
 c:()=>{const f=bestFriend();return[...(f?[[`Let ${f.first} cheer you up`,'Friends are the best',()=>{fbump(f,8);bump('happy',8);st.p.sad=0;return[`${f.first} shows up with snacks and a plan to make you laugh. It works. "${R(['You deserve way better.','Their loss, honestly.','Okay, now we dance it out.'])}"`]}]]:[]),['Throw yourself into a hobby','Keep busy',()=>{bump('happy',4);const k=bestTal&&bestTal();if(k)skill(k,2);st.p.sad=0;return['You pour your feelings into something you love. It helps more than you expected.']}],['Mope for a while','Sad songs on repeat',()=>{bump('happy',-2);return['You let yourself be sad. That is okay too.']}]]}},
{id:'lv_back',w:3,once:0,ages:[14,50],ok:()=>{const p=st.p,ex=p.lastEx&&npc(p.lastEx);return !!ex&&!ex.dead&&!ex.far&&!(ex.riv>=30)&&!curDate()&&!together()&&p.sad!==st.year&&!ex.love},h:'Your ex again',t:()=>{const ex=npc(st.p.lastEx);return[`${ex.n} catches you after ${st.adult?'work':schoolWord()}. "I have been thinking about us. I miss you. Could we try again?"`]},
 c:()=>{const ex=npc(st.p.lastEx),p=st.p;return[['Give it another try','Second chances',()=>{if(st.adult){p.partner=ex.id;p.rs='dating'}else p.date=ex.id;ex.rom=50;p.lastEx=null;log(`Got back together with ${ex.n}.`);bump('happy',6);return['You smile. "Okay. Let us try again." It feels like coming home.']}],['Just friends','Better that way',()=>{p.lastEx=null;fbump(ex,4);return[`${ex.first} nods. "Friends, then." And you really are.`]}]]}},
{id:'lv_caught',w:7,once:0,ages:[13,60],ok:()=>{const s=st.p.string;return !!s&&npc(s.a)&&npc(s.b)&&(st.year>s.y||pr(.3))},h:'Busted!',t:()=>{const s=st.p.string,a=npc(s.a),b=npc(s.b);return[`${a.first} and ${b.first} were comparing notes about you. They figured it all out. Now they are standing in front of you, arms crossed.`]},
 c:()=>{const p=st.p,s=p.string,a=npc(s.a),b=npc(s.b);const end=()=>{p.string=null};return[['Apologize to both','Own it',()=>{end();fbump(a,-6);fbump(b,-6);rbump('nice',1);return['You say sorry, truly. They are still mad, but at least you were honest at the end.']}],['Pick one now','Too late?',()=>{end();const w=pr(.5)?a:b,l=w===a?b:a;if(pr(.4)){if(st.adult){p.partner=w.id;p.rs='dating'}else p.date=w.id;w.rom=40;if(rivals().length<3)rvbump(l,40);return[`Somehow ${w.first} gives you a chance. ${l.first} becomes your sworn enemy.`]}fbump(w,-10);fbump(l,-10);return['Neither of them wants you now. Oops.']}],['Make a joke','Laugh it off?',()=>{end();rbump('pop',-3);if(rivals().length<3){rvbump(a,40)}fbump(b,-12);return['Nobody laughs. Word spreads fast. People call you a heartbreaker, and not in a cool way.']}]]}}
];
EV.push(...LVE);for(const e of LVE)EVM[e.id]=e;
