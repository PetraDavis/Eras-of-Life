// ===== a rival tries to steal your crush, date or partner (new for all lives; old saves just start getting it)
const STEALP=['showoff','bossy','ambitious'];
function stTarget(){const p=st.p;if(p.partner&&['dating','engaged','married','partners'].includes(p.rs)){const n=npc(p.partner);if(n&&!n.dead)return{n,k:p.rs==='dating'?'date':'partner'}}
 if(p.date){const n=npc(p.date);if(n&&!n.dead)return{n,k:'date'}}if(p.crush){const n=npc(p.crush);if(n&&!n.dead)return{n,k:'crush'}}return null}
function stThief(cr){const l=st.npcs.filter(n=>n.met&&!n.dead&&!n.far&&n.id!==cr.id&&n.id!==st.p.partner&&Math.abs((n.age??st.age)-st.age)<=8);
 const w=l.map(n=>[n,(n.riv>=30?5:0)+(STEALP.includes(n.pers)?2:0)+(n.looks>=70?1.5:0)+(n.cw?1:0)+(n.fake?1:0)+(n.meter>=50?-2:0)]).filter(x=>x[1]>=2);
 if(!w.length)return null;return wp(w)[0]}
const stOld=()=>['anc','med','c19'].includes(st.p.era);
function stStr(c){const cr=npc(c.cr),p=st.p;let s=.25+(cr.rom||30)/220+p.stats.looks/400+(typeof tlv==='function'?tlv('charm'):0)/350+(cr.meter||0)/400;
 if(c.k==='partner')s+=.35;if(c.k==='date')s+=.1;if((cr.rom||0)>=70)s+=.3;return Math.min(.95,s)}
const STEALEV=[{id:'rv_steal',get w(){return 3},once:0,ages:[13,70],ok:()=>{const p=st.p;if(p.jailT||(p.stealY!=null&&st.age<p.stealY))return false;const t=stTarget();return !!t&&!!stThief(t.n)},
 ctx:()=>{const t=stTarget(),r=stThief(t.n),p=st.p,teen=st.age<18;let act;
  if(stOld()&&st.age<=24&&t.k!=='partner'&&(CLS.indexOf(r.cls||'working')>CLS.indexOf(p.cls))&&pr(.6))act='match';
  else act=R(teen?['flirt','rumor','lunch','dance']:['flirt','out','badlook']);
  p.stealY=st.age+2;return{cr:t.n.id,r:r.id,k:t.k,act}},
 h:'Someone is after your crush',
 t:c=>{const cr=npc(c.cr),r=npc(c.r),who=c.k==='crush'?'your crush':c.k==='date'?(st.age<18?'the person you are going out with':'the person you are dating'):'your partner';
  return[{flirt:`${r.n} has been flirting with ${cr.first}, ${who}, right in front of you. Laughing at every joke, touching ${P(cr).p} arm, the whole thing.`,
   rumor:`A rumor is going around that you said something mean about ${cr.first}. You never said it. Then you find out ${r.first} started it, and ${r.first} has been "comforting" ${cr.first} ever since.`,
   lunch:`${r.first} has started sitting with ${cr.first} at lunch every day, in YOUR spot. ${cap(P(r).s)} gives you a little wave.`,
   dance:`${r.first} asked ${cr.first} to the next dance before you had a chance. ${cr.first} said "maybe".`,
   out:`${r.first} keeps inviting ${cr.first} out for drinks and dinners, "just as friends". ${cr.first} has gone twice already.`,
   badlook:`${r.first} keeps making little comments to ${cr.first} about you. That you are boring, that you forgot things, that ${cr.first} could do better.`,
   match:`${r.first}'s family is richer than yours, and they have gone to ${cr.first}'s parents to suggest a match. ${cr.first}'s parents seem very interested.`}[c.act],
   r.riv>=30?`Of course it is ${r.first}. Your rival.`:''].filter(Boolean)},
 c:c=>{const cr=npc(c.cr),r=npc(c.r),p=st.p,o=[];
  o.push([`Talk to ${cr.first} honestly`,'Say how you feel',()=>stRes(c,.05,`You find ${cr.first} alone and tell ${P(cr).o} how you really feel.`)]);
  if(c.act==='match'){o.push(['Ask your family to speak for you','Make your case',()=>stRes(c,p.fam/400,`Your family visits ${cr.first}'s parents and speaks well of you.`)]);
   o.push(['Prove your worth','Work hard to impress them',()=>{st.energy=Math.max(0,st.energy-1);return stRes(c,(p.stats.smarts+p.stats.health)/600,`You work hard to show ${cr.first}'s parents you are a good match.`)}])}
  else o.push(['Win them over','A gift, a plan, a sweet gesture',()=>{const g=Math.min(p.coins,ri(2,5));if(g)bump('coins',-g);return stRes(c,.1+(g?.05:0),R([`You plan something really thoughtful just for ${cr.first}.`,`You ask ${cr.first} to hang out, just the two of you, before ${r.first} can.`]))}]);
  if(c.act==='rumor'||c.act==='badlook')o.push(['Expose what they are doing','Prove it',()=>{const ok=pr(.3+p.stats.smarts/300+(typeof tlv==='function'?tlv('perc'):0)/250);if(ok){rvbump(r,8);if(p.repu)rbump('pop',2);return stRes(c,.35,`You show ${cr.first} exactly what ${r.first} has been doing. ${cr.first} is shocked.`)}return stRes(c,-.1,`You try to prove it, but it just sounds like you are jealous.`)}]);
  const bf=bestFriend();if(bf&&bf.id!==r.id&&bf.id!==cr.id)o.push([`Get ${bf.first} to help`,'Friends stick together',()=>stRes(c,.12+bf.meter/500,`${bf.first} has your back and makes sure ${cr.first} hears what you are really like.`)]);
  o.push([`Confront ${r.first}`,'Tell them to back off',()=>{rvbump(r,15);const hit=pr(.5);return stRes(c,hit?.08:-.08,`"Back off," you tell ${r.first}. ${hit?`${cap(P(r).s)} looks caught out.`:`${cap(P(r).s)} just smirks. "Make me."`}`)}]);
  o.push(['Let it go','Trust it works out',()=>stRes(c,-.05,`You decide not to make a scene and let ${cr.first} decide.`)]);
  return o}},
 {id:'rv_back',w:0,kind:'menu',h:'A second chance?',
  t:c=>{const cr=npc(c.cr),r=npc(c.r);return[`It did not last. ${cr.first} and ${r.first} broke up${pr(.5)?`, and it was messy. Turns out ${r.first} was not who ${cr.first} thought`:''}.`,`Now ${cr.first} is standing in front of you. "I think I made a mistake. Can we try again?"`]},
  c:c=>{const cr=npc(c.cr);return[['Give them another chance','Hearts are complicated',()=>{const p=st.p;if(st.age<18||!p.partner){p.crush=null;if(st.age<18)p.date=cr.id;else{p.partner=cr.id;p.rs='dating'}}cr.rom=cl((cr.rom||40)+15);cr.love=null;fbump(cr,8);bump('happy',8);return[`You say yes. It feels a little different this time, but in a good way.`]}],
   ['Stay friends','Too much happened',()=>{fbump(cr,2);return[`"I think we are better as friends," you say. ${cr.first} nods. It hurts, but it is the right call.`]}],
   ['No way','You hurt me',()=>{fbump(cr,-10);bump('happy',2);return[`You say no. ${cr.first} walks away. You feel strangely proud of yourself.`]}]]}}];
EV.push(...STEALEV);for(const e of STEALEV)EVM[e.id]=e;
function stRes(c,bonus,lead){const cr=npc(c.cr),r=npc(c.r),p=st.p,t=[lead];const s=Math.max(.05,Math.min(.97,stStr(c)+bonus)),roll=Math.random();
 if(roll<s){cr.rom=cl((cr.rom||40)+8);fbump(cr,5,1);if(r.riv>=10)rvbump(r,5,1);bump('happy',5);
  t.push(c.act==='match'?`${cr.first}'s parents decide your family is the better match after all. ${r.first}'s family leaves looking very annoyed.`:R([`${cr.first} picks you. ${r.first} is left standing there, embarrassed, while everyone watches.`,`${cr.first} laughs. "${r.first}? No way. I like YOU." ${r.first} quietly backs off.`]));log(`${r.n} tried to steal ${cr.n}, but ${cr.first} chose you.`);return t}
 if(roll<s+.2){cr.rom=cl((cr.rom||40)-6);bump('happy',-2);p.stealY=st.age+1;t.push(`${cr.first} seems torn. "I just need some time to think," ${P(cr).s} says. This is not over yet.`);return t}
 // the rival wins
 bump('happy',-10);if(r.riv>=0)rvbump(r,10,1);
 if(c.k==='crush'){p.crush=null}else if(c.k==='date'&&st.age<18){p.date=null;cr.rom=0;p.exes=p.exes||[];if(!p.exes.includes(cr.id))p.exes.push(cr.id)}else if(typeof lvBreak==='function')lvBreak(cr,`left for ${r.first}`);
 cr.love={o:r.id,nm:r.first,g:r.g,s:'dating',sec:cr.g===r.g&&st.p.era!=='mod'?1:0,y:st.year};p.stolen={cr:cr.id,r:r.id,y:st.age+ri(1,3)};
 t.push(c.act==='match'?`${cr.first}'s parents choose ${r.first}'s family. There is nothing you can do. Your heart sinks.`:`${cr.first} chooses ${r.first}. You see them together everywhere now, and it hurts every time.`);
 log(`${cr.n} ${c.k==='crush'?'started dating':'left you for'} ${r.n}.`);return t}
// later: the rival's relationship may fall apart and your old crush comes back
const _bsST=beginSeason;beginSeason=function(){_bsST();const p=st.p;if(!p||!p.stolen||st.age<p.stolen.y||!(st.sc&&(st.sc.hint||'').endsWith('Each activity uses 1.')))return;const s=p.stolen;p.stolen=null;const cr=npc(s.cr),r=npc(s.r);if(!cr||!r||cr.dead||cr.far)return;
 if(!(cr.love&&cr.love.o===r.id))return;if(pr(.45)){cr.love=null;if(p.partner&&p.rs&&p.rs!=='dating')return;const old=st.sc.t;evScene('rv_back',{cr:cr.id,r:r.id});st.sc.t.unshift(...old)}else if(pr(.3)){cr.love=null;st.msg=st.msg||[];st.msg.push(`You hear ${cr.first} and ${r.first} broke up. Apparently ${r.first} got bored once there was nobody left to compete with.`)}};
// the old one-time teen version is replaced by this
if(EVM.x_crush)EVM.x_crush.ok=()=>false;
// ===== fix: people could share the same id after someone was removed from the list, so the game mixed them up
function npcUid(){let m=0;for(const x of st.npcs){const v=parseInt(String(x.id).slice(1));if(v>m)m=v}return'n'+(m+1)}
const _mkU=makeNPC;makeNPC=function(){const n=_mkU.apply(this,arguments);if(n&&st.npcs.some(x=>x!==n&&x.id===n.id))n.id=npcUid();return n};
function npcRepair(){const p=st.p;if(!p||!st.npcs)return;const seen=new Set();for(const x of st.npcs){if(seen.has(x.id))x.id=npcUid();seen.add(x.id)}
 // the same person listed twice (partner + friend): merge into one, so time with either counts for both
 const main=[p.partner,p.date].filter(Boolean).map(npc).filter(Boolean);
 for(const m of main)for(const x of st.npcs)if(x!==m&&x.met&&!x.merged&&x.n===m.n){m.meter=Math.max(m.meter||0,x.meter||0);if(x.kn)m.kn=1;if(x.trust)m.trust=1;x.merged=1;x.met=0;x.far=1}
 if(p.lostLove&&!p.partner)for(const x of st.npcs)if(!x.dead&&x.n===p.lostLove&&x.met){x.dead=1;x.rom=0}}
const _nyU=newYear;newYear=function(){try{npcRepair()}catch(e){}return _nyU.apply(this,arguments)};
const _bsU=beginSeason;beginSeason=function(){try{npcRepair()}catch(e){}return _bsU.apply(this,arguments)};
