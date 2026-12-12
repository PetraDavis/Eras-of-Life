// ===== ARACINIA SILK YOU CAN KEEP + HOME SEARCHES for stardust and silk (Petra 2026-12-12). Loads after blanks.js.
// m.silk = spools kept at home. m.stash = where your stash is kept: 'home' (default) | 'hide' | 'world' | 'trap'.
const arcE=()=>!!(mg()&&mg().sp==='aracinia'&&mg().known);
const spl=n=>`${n} spool${n===1?'':'s'}`;
const jar=n=>`${n} jar${n===1?'':'s'}`;
SP.aracinia.pw.push(['Spin silk to keep','Tiring. Once a season',()=>{const m=mg(),k='sk'+st.year+'_'+st.season;if(st.done[k])return['Your silk glands ache. You need to rest before you can spin more.'];st.done[k]=1;m.silk=(m.silk||0)+1;bump('health',-2);if(typeof skill==='function')skill('art',1);return[`You spin a long, shining thread and wind it onto a spool. It is strong enough to hold a horse and fine enough to see through. You have ${spl(m.silk)} now.`]},.02]);

const _magicActsSK=magicActs;
magicActs=function(){const o=_magicActsSK();const m=mg();if(!m)return o;
 if(arcE()&&(m.silk||0)>0)o.push({t:'Use your silk',s:spl(m.silk),a:'skMenu'});
 if(((m.silk||0)+(m.dust||0))>0&&(spKnown()||hasGift()))o.push({t:'Keep your stash safe',s:hsWhere(),a:'hsMenu'});
 return o};
const skTake=()=>{const m=mg();m.silk=Math.max(0,(m.silk||0)-1)};
const hsWhere=()=>({home:'On a shelf at home',hide:'In a secret hiding spot',world:'Kept by hidden-world friends',trap:'At home, with a trap set'}[mg().stash||'home']);

Object.assign(A,{
 skMenu(){const m=mg(),p=st.p,c=[{t:'Sell a spool',s:'Secret money. Selling a lot gets noticed',a:'skDo',d:'sell'},{t:'Weave something for your home',s:'Beautiful and cozy',a:'skDo',d:'home'}];
  const g=[];const pt=partner&&partner();if(pt)g.push(pt);for(const n of known().filter(n=>n.meter>=30))if(!g.includes(n)&&g.length<4)g.push(n);for(const n of g)c.push({t:`Weave ${n.first} a gift`,s:'A scarf finer than any in the world',a:'skDo',d:'gift:'+n.id});
  if(m.world){c.push({t:'Trade it in the hidden world',s:'Fae and elves adore Aracinia silk',a:'skDo',d:'trade'});if(m.favor===1&&m.silk>=2)c.push({t:'Pay off your fae favor',s:'2 spools. The fae love silk',a:'skDo',d:'favor'})}
  c.push({t:'Back',s:'Pick something else',a:'menu'});scene('Your silk',[`You have ${spl(m.silk)} of shining Aracinia silk.`],c)},
 skDo(d){const m=mg(),p=st.p,t=[];st.energy--;
  if(d==='sell'){skTake();const pay={anc:3,med:4,c19:4,c50:4,mod:5}[p.era]||4;bump('coins',pay);m.silkSold=(m.silkSold||0)+1;if(m.silkY!==st.year){m.silkY=st.year;m.silkN=0}m.silkN++;
   t.push(`You sell a spool to a ${p.era==='mod'?'fancy designer who asks no questions':p.era==='c50'?'tailor in the next town':'cloth merchant'} for ${pay} coins.`);if(m.silkN>=2){gov(8);heat(4);t.push('That much impossible silk turning up gets noticed. People start asking where it comes from.')}else gov(2)}
  else if(d==='home'){skTake();bump('happy',5);bump('fam',2);t.push(R(['You weave a blanket so soft and warm that everyone in the house fights over it.','You weave shimmering curtains. In the morning light, the whole room glows.']))}
  else if(d.startsWith('gift:')){const n=npc(d.slice(5));skTake();fbump(n,12);if(partner&&partner()===n)n.rom=cl((n.rom||50)+10);bump('happy',3);t.push(`You weave ${n.first} a scarf as light as air. ${cap(P(n).s)} cannot stop touching it. "Where did you even find this?"`);if(!n.kn&&!n.sp&&pr(.2)){heat(2);t.push(`${n.first} looks at it a little too closely. "This is not normal silk, is it?"`)}}
  else if(d==='trade'){skTake();bump('coins',6);bump('happy',3);t.push('A fae merchant nearly faints with joy. "Real Aracinia silk!" They pay you double, and throw in a charm for luck.')}
  else if(d==='favor'){skTake();skTake();m.favor=2;m.favorZ=null;log('Paid off a fae favor with silk.');bump('happy',5);t.push('You hold out two spools of silk. The fae strokes it lovingly. "Oh, this will do. We are even." Your debt is paid.')}
  afterAct('Your silk',t)},
 hsMenu(){const m=mg(),c=[{t:'Find a secret hiding spot',s:'Under the floor, in the wall. Stealth helps',a:'hsSet',d:'hide'}];
  if(m.world)c.push({t:'Keep it with hidden-world friends',s:'Very safe. Costs 1 coin a year',a:'hsSet',d:'world'});
  c.push({t:'Set a little trap',s:'Leave it out, but find out who comes looking',a:'hsSet',d:'trap'},{t:'Just keep it on a shelf',s:'Easy, but anyone could take it',a:'hsSet',d:'home'},{t:'Back',s:'Pick something else',a:'menu'});
  scene('Keep your stash safe',[`You have ${[(mg().dust||0)?jar(mg().dust)+' of stardust':'',(mg().silk||0)?spl(mg().silk)+' of silk':''].filter(Boolean).join(' and ')}. Right now it is: ${hsWhere().toLowerCase()}.`,'Hunters and the government would love to get their hands on it.'],c)},
 hsSet(d){const m=mg();m.stash=d;afterAct('Your stash',[{hide:'You pry up a loose board and make a perfect little hiding place.',world:'A friend in the hidden world promises to keep it safe behind a door only magic can open.',trap:'You leave it in its usual spot, with a hair across the drawer and a little bell inside. If someone comes, you will know who.',home:'You leave it out where you can reach it easily.'}[d]])}
});
// hidden-world storage costs a little each year
const _nySK=newYear;newYear=function(){_nySK.apply(this,arguments);const m=st.p&&st.p.mg;if(!m||st.dead)return;if(m.stash==='world'&&((m.silk||0)+(m.dust||0))>0)st.p.coins=Math.max(0,(st.p.coins||0)-1)};

// ===== HOME SEARCHES
const hsHave=()=>{const m=mg();return m&&((m.silk||0)+(m.dust||0))>0};
const hsDanger=()=>{const m=mg();return !!(m&&(spKnown()||hasGift())&&(typeof hn==='function'&&hn()||(m.gov||0)>=40))};
const hsWho=()=>typeof hn==='function'&&hn()?'hunter':'agents';
const hsAgentN=()=>{const e=st.p.era,fut=typeof isFut==='function'&&isFut();return fut?'Agency officers':e==='anc'?'the elders\' men':e==='med'?(st.p.cls==='rich'?'the lord\'s men':'men from the Church'):e==='c19'?'men from a secret government office':'men in gray suits'};
const HSEV=[
{id:'hs_clue',w:4,ages:[10,99999],era:SBERAS,ok:()=>hsHave()&&hsDanger()&&!st.gc&&!mg().hsSoon&&!st.done['hs'+Math.floor(st.year/2)],h:'Something is off',
 t:()=>{const m=mg(),e=st.p.era,fut=typeof isFut==='function'&&isFut();m.hsSoon=1;st.done['hs'+Math.floor(st.year/2)]=1;
  const car=fut?'an unmarked hover-van':e==='mod'||e==='c50'?'a strange car with dark windows':'a covered cart';
  const pet=st.p.pet&&!st.p.pet.dead?`${st.p.pet.n} hides under the bed all evening and will not come out.`:null;
  return[R([`A neighbor stops you. "Someone was hanging around your place yesterday. Said they were looking for a friend."`,`${cap(car)} has been parked down the street three days in a row. Nobody ever gets out.`,pet||'You come home and the door is unlocked. You are almost sure you locked it.'])]},
 c:()=>{const m=mg(),o=[['Move your stash right now','Better safe than sorry',()=>{m.stash=m.world?'world':'hide';return[m.world?'You rush your stash to a friend in the hidden world that very night.':'You hide your stash under a loose floorboard, your heart pounding.']}]];
  o.push(['Set a trap','Find out who it is',()=>{m.stash='trap';return['You leave a hair across the drawer and a little bell inside. Let them come.']}],['It is probably nothing','Do not panic',()=>['You tell yourself it is nothing.']]);return o}},
{id:'hs_search',get w(){return mg()&&mg().hsSoon?12:0},ages:[10,99999],era:SBERAS,ok:()=>mg()&&mg().hsSoon&&hsHave()&&!st.gc,h:'Someone was in your home',
 ctx:()=>{const m=mg(),who=hsWho(),where=m.stash||'home';let found=where==='world'?0:where==='hide'?(pr(.6-TL('stealth')/150)?1:0):1;
  const tot=(m.dust||0)+(m.silk||0);const took=found?(pr(.5)?tot:Math.max(1,Math.ceil(tot/2))):0;
  let d=0,s=0;for(let i=0;i<took;i++){if((m.dust||0)>d&&(pr(.5)||!((m.silk||0)>s)))d++;else s++}
  return{who,where,found,d,s}},
 t:c=>{const m=mg(),e=st.p.era;m.hsSoon=0;const h=typeof hn==='function'&&hn();
  const T=[R([`You come home and know right away. The drawers are pulled out and put back wrong. ${e==='anc'?'The door hangs crooked on its hinge.':'The lock is scratched.'}`,'Everything looks almost normal. Almost. Your books are in the wrong order, and the rug is turned the wrong way.'])];
  const lost=[c.d?jar(c.d)+' of stardust':'',c.s?spl(c.s)+' of silk':''].filter(Boolean).join(' and ');
  m.dust=Math.max(0,(m.dust||0)-c.d);m.silk=Math.max(0,(m.silk||0)-c.s);
  if(!c.found)T.push(c.where==='world'?'Whoever it was, they found nothing. Your stash is safe in the hidden world.':'They searched everywhere, but they never found your hiding spot. Everything is still there.');
  else{T.push(`They found your stash. ${cap(lost)} ${c.d+c.s===1?'is':'are'} gone.`);
   if(c.who==='hunter'){heat(10);T.push(h&&pr(.5)?`${h.n} will sell it, or keep it as proof of what you are.`:'A hunter now has proof in a jar.')}
   else{gov(10);T.push(`It was ${hsAgentN()}. They took it as "evidence."`)}}
  if(c.where==='trap'){T.push(c.who==='hunter'&&h?`Your trap worked. The bell is gone, and caught on the drawer is a thread from ${h.n}'s coat.`:`Your trap worked. Muddy boot prints and a dropped badge: it was ${hsAgentN()}.`);if(h)h.spot=1}
  m.hsLost=c.found?c:null;return T},
 c:c=>{const m=mg(),h=typeof hn==='function'&&hn();const o=[];
  if(c.found&&c.who==='hunter'&&h&&(h.spot||c.where==='trap'))o.push([`Confront ${h.n}`,'Get it back',()=>{if(pr(.35+TL('charm')/200+TL('str')/250)){m.dust=(m.dust||0)+c.d;m.silk=(m.silk||0)+c.s;heat(5);return[`You face ${h.n} and demand it back. To your surprise, ${h.g==='girl'?'she':'he'} hands it over. "This is not over."`]}heat(12);return[`${h.n} just smiles. "I do not know what you are talking about." Now the hunter knows you are scared.`]}]);
  if(c.found)o.push(['Steal it back','Stealth helps',()=>{if(pr(.3+TL('stealth')/120)){m.dust=(m.dust||0)+c.d;m.silk=(m.silk||0)+c.s;if(typeof tlUp==='function')tlUp('stealth',2);return['That night, you slip in where they keep it and take back every bit. Nobody sees a thing.']}if(c.who==='hunter')heat(10);else gov(10);return['You almost get caught. You run, empty-handed, and now they know you will come for it.']}]);
  o.push(['Lie low','Let it go for now',()=>{heat(-3);return[c.found?'You let it go. It hurts, but staying safe matters more.':'You keep your head down and act normal for a while.']}]);return o}}];
EV.push(...HSEV);for(const e of HSEV)EVM[e.id]=e;
