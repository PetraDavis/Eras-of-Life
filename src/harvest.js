// ===== HARVESTING stardust (Starborn) and silk (Aracinia), non-gory (Petra 2026-12-12). Loads after faefavor.js.
const hvSp=()=>{const m=mg();return m&&m.known&&['starborn','aracinia','storm'].includes(m.sp)?m.sp:null};
const hvW=()=>hvSp()==='starborn'?'stardust':hvSp()==='storm'?'lightning':'silk';
const hvWho=()=>{const p=st.p,fut=typeof isFut==='function'&&isFut();if(fut)return 'a space corporation';return{anc:'the king, who wants it for blessings and treasure',med:p.cls==='rich'?'the lord\'s treasurer':'the bishop, who wants it for holy relics',c19:'a scientist from the Royal Society',c50:'a government laboratory',mod:'a space agency contractor'}[p.era]||'a rich collector'};
const hvUse=()=>{const fut=typeof isFut==='function'&&isFut(),e=st.p.era;if(hvSp()==='storm'){if(fut)return typeof FB==='function'&&FB()?'to control the storms on Mars and power the colonies. They promise good pay, and they seem to mean it':'to power whole cities. They give you calming medicine to keep your temper down';return ({anc:'to win battles and save the harvests',med:'to bring rain to the crown\'s fields and wreck enemy ships',c19:'to study as electricity. A factory owner calls it free power',c50:'as a weather weapon that can knock out radar and power lines',mod:'as a power source, and for weather research'})[e]||'as a power source'}if(hvSp()==='aracinia')return fut||e==='mod'?'to make armor and cables stronger than steel':e==='c19'||e==='c50'?'to study what makes it so strong':'to weave royal cloaks that never tear';return fut||e==='mod'?'as starship fuel and for research':e==='c19'||e==='c50'?'to study under their microscopes':'for blessings, cures and treasure'};

// when you are caught: a harvest step after the tests
const _gcHV=A.gc;
const hvTemp=v=>{if(typeof tmp==='function')tmp(v)};
A.gc=function(k){const g=st.gc,sp=hvSp();
 if(g&&sp&&(k==='t1'||k==='t2')&&!g.hv){g.hv=1;g.tk=k;const w=hvW();
  scene('They want your '+w,[`Then they bring ${w==='stardust'?'a glass jar':w==='lightning'?'a huge copper coil into a windowless, grounded room that makes you feel weak':'a wooden spool'} and set it in front of you. "We know you can make ${w}," they say. "We want it ${hvUse()}. Make some. Every season."`],[
   {t:`Make it`,s:'Better treatment, but they will want to keep you',a:'hvC',d:'make'},
   {t:'Make a little and pretend you are weak',s:'Lying helps',a:'hvC',d:'weak'},
   {t:`Secretly make ${w==='stardust'?'fake, dull dust':w==='lightning'?'only weak little sparks':'thin, useless silk'}`,s:'Risky',a:'hvC',d:'fake'},
   {t:'Refuse',s:'They will not like it',a:'hvC',d:'ref'}]);return}
 const r=_gcHV.apply(this,arguments);
 if(k==='rel'&&sp&&st.sc&&st.sc.t&&g&&g.hv)st.sc.t.splice(st.sc.t.length-1,0,`Every season while you were held, they came for more ${hvW()}. It left you tired all the time.`);
 return r};
A.hvC=function(d){const g=st.gc,w=hvW(),t=[];if(!g){afterAct('Free',['You are free now.']);return}if(hvSp()==='storm')hvTemp(d==='ref'?15:25);
 if(d==='make'){g.strong=1;g.lots=1;bump('health',-4);bump('happy',3);t.push(`You make ${w} until your hands shake. They are delighted. Suddenly you get letters from home, an hour of sunlight each day, and even a visit. But you hear them talking: "We should keep this one as long as we can."`)}
 if(d==='weak'){bump('health',-2);if(pr(.35+TL('lie')/150+(st.p.stats.smarts/400))){g.hb=1;t.push(`You make only a tiny bit and act exhausted. "That is all I have," you gasp. They frown and write "weak producer" in their notes.`)}else{g.strong=1;t.push('They do not believe you. "Again," they say. "Harder."')}}
 if(d==='fake'){if(pr(.4+TL('lie')/200+TL('magic')/250)){g.hb=1;t.push(`You make ${w==='stardust'?'dust that looks right but has no magic in it at all':w==='lightning'?'nothing but tiny, weak sparks, like static from a sweater':'silk that looks fine but snaps like thread'}. Their tests come back useless. "Maybe this one is running dry," someone mutters.`)}else{g.strong=1;bump('health',-3);bump('happy',-4);t.push('They test it right away and catch the trick. After that, they watch you every single minute.')}}
 if(d==='ref'){bump('happy',2);bump('health',-1);t.push(`You fold your arms and refuse. They take away your blanket and your window. Then they start on the threats.`)}
 _gcHV(g.tk);if(st.sc&&st.sc.t)st.sc.t.unshift(...t)};

// working for the government after a deal: they want a share every year
const _magicYearHV=magicYear;
magicYear=function(){_magicYearHV();const m=mg();if(m&&m.govJob&&hvSp()&&st.age>=13){if(hvSp()==='starborn'&&(m.dust||0)>0){m.dust--;st.msg=(st.msg||[]).concat(['The government collected a jar of your stardust again this year.'])}else{bump('health',-2);bump('happy',-2);st.msg=(st.msg||[]).concat([`The government made you hand over ${hvW()} again this year. It wore you out.`])}}};

// outside capture: buyers, collectors, hunter families, fake friends
const HVEV=[
{id:'hv_buyer',w:3,ages:[12,1000],era:SBERAS,ok:()=>hvSp()&&!st.gc&&!st.done['hvb'+Math.floor(st.year/2)]&&((mg().dustSold||0)>0||(mg().heat||0)>=15||(mg().gov||0)>=20||pr(.3)),h:()=>`Someone wants your ${hvW()}`,
 ctx:()=>({v:R(['buyer','collector','hunters'])}),
 t:c=>{st.done['hvb'+Math.floor(st.year/2)]=1;const w=hvW();return[{buyer:`A stranger in an expensive coat finds you. "I hear you can get ${w}," they say smoothly. "I work for ${hvWho()}. Name your price. Or, you know, we could make things difficult."`,collector:`A greedy collector has heard rumors about you. They show up with a bag of coins. "${cap(w)}. As much as you can make. Every month. I can be very generous, or very annoying."`,hunters:`A hunter family corners you. They do not want to catch you, exactly. "Make us ${w}," the eldest says, "and we will forget we ever saw you."`}[c.v]]},
 c:c=>{const m=mg(),w=hvW(),o=[['Say no firmly','Charm helps',()=>{if(pr(.35+TL('charm')/150)){return['You make it very clear the answer is no, and somehow they believe you mean it. They leave.']}heat(8);gov(5);return['They leave, but you can tell they will not forget about you.']}],
  ['Sell them a little','Good money, but risky',()=>{bump('coins',c.v==='collector'?8:6);if(hvSp()==='starborn'&&(m.dust||0)>0)m.dust--;else bump('health',-3);gov(6);heat(4);return[`You hand over some ${w} and take the money. It is a lot of coins. But now they know you will sell.`]}],
  ['Trick them with a fake','Lying helps',()=>{if(pr(.35+TL('lie')/150)){bump('coins',3);return[`You sell them something that only looks like ${w}. By the time they find out, you are long gone.`]}heat(10);gov(6);return['They test it right in front of you and see it is fake. They are furious.']}]];
  if(m.world)o.push(['Ask hidden-world friends for help','They know how to hide things',()=>{heat(-8);gov(-6);return[`Your friends from the hidden world make the ${c.v==='hunters'?'hunter family':'buyer'} lose your trail completely, and teach you to make ${w} where nobody can see.`]}]);
  return o}},
{id:'hv_ff',w:2,once:1,ages:[12,1000],era:SBERAS,ok:()=>hvSp()&&!st.gc&&known().some(n=>!n.kn&&!n.sp&&n.meter>=30&&n.meter<65),h:'A new friend asks for something',
 ctx:()=>({f:R(known().filter(n=>!n.kn&&!n.sp&&n.meter>=30&&n.meter<65)).id}),
 t:c=>{const n=npc(c.f),w=hvW();return[`${n.first} has been extra friendly lately. Today ${P(n).s} leans in close. "So... I heard a rumor that you have some ${w}. Could I have just a little? For a friend of mine. ${cap(P(n).s)}'d pay well."`,TL('perc')>=25?`Something about the way ${P(n).s} keeps glancing at the door makes you think ${P(n).s} only became your friend to get it.`:''].filter(Boolean)},
 c:c=>{const n=npc(c.f),w=hvW();return[['Give them a little','Trust them',()=>{if(pr(.5)){fbump(n,-20);heat(8);gov(5);return[`You give ${n.first} a little. A week later ${P(n).s} stops talking to you, and you hear a buyer in the next town has some ${w}. ${cap(P(n).s)} was never really your friend.`]}fbump(n,8);return[`${n.first} is thrilled, and keeps it as a secret treasure. Maybe ${P(n).s} really was just curious.`]}],
  ['Ask why they really want it','Watch their face',()=>{if(pr(.35+TL('perc')/150)){fbump(n,-25);return[`${n.first} stumbles over the answer. A buyer promised ${P(n).o} a lot of money for ${w}. You both know the friendship is over.`]}return[`${n.first} laughs it off. You are not sure what to think.`]}],
  ['Say you have no idea what they mean','Play dumb',()=>{if(pr(.4+TL('lie')/150))return[`"${cap(w)}? That is a fairy tale," you laugh. ${n.first} looks disappointed and drops it.`];heat(5);return[`${n.first} does not believe you, and starts asking other people about you.`]}]]}}
];
EV.push(...HVEV);for(const e of HVEV)EVM[e.id]=e;
