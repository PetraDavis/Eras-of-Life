// ===== VEIRORA (17th species, aurora folk) (Petra 2026-12-13). Loads after umbral.js.
// m.rib = aurora ribbons kept; m.vcl = year the ribbon clothes wear out; m.vstrong = heavy emotion-power use this year.
SP.veirora={n:'Veirora',a:'a',lv:[84,96],sty:['unusual'],life:250,ageless:1,
 birth:'You are born on the night of a great solar flare. All over the world, the sky lights up green and pink, even in places that have never seen the northern lights.',
 kid:['You love the cold. You go out to play in the snow with no coat on and never shiver.','The lights flicker every time you have a tantrum. Your parents blame the wiring.','A neighbor says your eyes are hazel. Your aunt says they are green. Your best friend swears they are teal. Somehow, everyone is a little bit right.','"Wait, did your eyes change color?" a friend asks. They were green this morning. Now they look almost teal.','Sometimes you see faint colors dancing in the sky that nobody else can see.'],
 late:'Your eyes shift like hazel eyes, from green to teal and back: greener when you are calm, tealer when your feelings run high. Your hair is a deep purplish black, and in the cold it shimmers with a faint glow.',
 tell:'green eyes that shift to teal when you are emotional, and purplish-black hair that shimmers in the cold',tshort:'green-to-teal shifting eyes',
 weak:'Heat and summer leave you drained and dull. When your feelings run high, faint colors show on your skin. And in modern times, electronics glitch around you.',
 glimpse:'your body stretched long and thin like a curtain of light, glowing green, pink and violet, rippling in the air',
 boost:p=>{p.tal.art=cl(p.tal.art+20,1,99)},
 pw:[['Bend the light','Become almost invisible, or make an illusion',()=>{bump('happy',4);if(typeof tlUp==='function')tlUp('stealth',2);return[R(['You bend the light around you until you are just a shimmer in the air, and walk right past everyone.','You make a tiny illusion of a glowing fish swimming through the air. A little kid gasps with delight.'])]},.04],
  ['Push a feeling','Calm, joy, fear or anger. Heavy use gets noticed',()=>{const m=st.p.mg;m.vstrong=(m.vstrong||0)+1;bump('happy',2);if(typeof tlUp==='function')tlUp('charm',2);const t=[R(['A fight is about to break out at the market. You push a wave of calm over everyone, and they all lower their fists, confused.','Your friend is crying. You let a little joy flow into them, and slowly they start to smile.','A bully corners a little kid. You push fear at him, and he runs.'])];if(m.vstrong>=3){gov(5);heat(5);t.push('You have been doing it a lot. People are starting to notice how strangely everyone acts around you.')}return t},.1],
  ['Sense north and storms','Help travelers and sailors',()=>{bump('coins',2);rbump('nice',1);if(typeof tlUp==='function')tlUp('perc',1);return['You can feel which way north is, and a storm coming three days away. You help a lost traveler and warn the fishing boats.']},.01],
  ['Fly as a curtain of light','On a cold, dark night',()=>{bump('happy',7);return['On a cold winter night, you let go of your human shape and ripple up into the sky as a curtain of green and pink light. People below point and say how beautiful the northern lights are tonight.']},.08],
  ['Spin an aurora ribbon to keep','Once a season',()=>{const m=st.p.mg,k='vr'+st.year+'_'+st.season;if(st.done[k])return['You try, but only a faint glow comes out. You need to rest before you can make another.'];st.done[k]=1;m.rib=(m.rib||0)+1;if(typeof skill==='function')skill('art',1);return[`You pull a ribbon of living light out of the air and fold it up. It glows softly in your hands. You have ${rb(m.rib)} now.`]},.02]],
 end:'At the very end, on a freezing winter night, you walk out under the sky. The aurora is brighter than anyone has ever seen it, and when it fades, you are gone.'};
const rb=n=>`${n} aurora ribbon${n===1?'':'s'}`;
SPK.push('veirora');
REVAGE.veirora=[12,14];
Object.defineProperty(SP.veirora,'reveal',{get(){return 'On the night of the strongest aurora in a hundred years, you cannot sleep. You go outside, and the lights in the sky seem to be calling your name. You reach up, and your body stretches, long and thin, into a ripple of green, pink and violet light. You rise off the ground. Somewhere above you, a voice like wind chimes says: "There you are, little light. You are Veirora. The sky has been waiting for you."'},configurable:true});
SUBTLE.veirora=['"Your eyes are hazel," a friend says, squinting. "No, wait. Greener than that. Or teal? They are almost hazel, but not quite."','You went out in the snow without a coat again, and you were not even cold.','The lights flickered when you got upset. Again.','"Your eyes changed color," someone says. "I swear they were green a second ago."','You saw colors dancing in the sky tonight. Nobody else could see them.'];
SPHOB.veirora=['art','photo','outdoor'];
SPTL.veirora=['stealth','charm','perc'];
TELLH.veirora=3;TELLSEE.veirora='your green eyes turning teal when you get upset, and the faint shimmer in your hair in the cold';
SPAPP.veirora={e:['shifting green-teal','almost-hazel green-teal']};
SPPERS.veirora=['dreamy','cheerful','artsy'];
const vre=()=>!!(mg()&&mg().sp==='veirora'&&mg().known);
// top tier for the government, high for hunters
{const _g=gov;gov=function(v){if(v>0&&mg()&&mg().sp==='veirora')v=Math.round(v*1.5);return _g(v)}}
{const _h=heat;heat=function(v){if(v>0&&mg()&&mg().sp==='veirora'&&mg().known)v=Math.round(v*1.3);return _h(v)}}
HTRACE.veirora='a patch of frost in the middle of summer, and every streetlight on the block flickering at once';
HWEAK.veirora='On a hot day at the fair, you go so pale and dull that people ask if you are sick, and faint green light flickers on your arms.';
SPSAVE.veirora={d:'You bend the light so nobody sees you move, and pull them out',fire:'You throw a shield curtain of light between them and the flames',hunter:'You turn the hunter\'s own fear back on them, and they run',bully:'You push a wave of fear at the bullies. They scatter',water:'You throw a ribbon of light like a rope, and they grab it',storm:'You feel exactly where the storm will hit and lead everyone the other way'};
// hunters and government
SPH.veirora={trap:'The hunters wait for the hottest week of summer. They lure you into a hot, windowless room, then throw a heavy blindfold over your eyes so you cannot bend any light.',want:'They want your aurora ribbons, and to sell you to a showman as "The Living Aurora".',esc:['Make a blinding flash','Even through the blindfold'],et:'You pour everything into one burst of light. It shines right through the blindfold and fills the room. The hunters stagger back, blind, and you slip out while they are still rubbing their eyes.'};
SPG.veirora={get w(){const e=st.p.era,fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'They want you to keep the Mars crowds calm, and guide ships through solar storms.':'The Agency wants your emotion power to keep people obedient.';return {anc:'The chieftain wants you to read omens before battle, and stir courage in the warriors.',med:'The crown wants you at court to sway the nobles, in a gilded cage, weaving healing cloaks for its knights.',c19:'Scientists studying magnetism and the telegraph want to measure you, and a secret society wants you to join them.',c50:'The military is afraid you could knock out radar and radio. They want your emotion power for questioning prisoners and for propaganda.',mod:'Spy agencies want your light-bending and emotion power, and medical companies want your healing ribbons.'}[e]||'They want your ribbons and your power.'},job:'using your light and emotion powers for the government'};
for(const e of ['anc','med','c19','c50','mod'])ERAREACT[e]=ERAREACT[e]||{};
ERAREACT.anc.veirora=()=>{const c=cty();if(c&&c.n==='Scandinavia'){rbump('pop',3);gov(4);return 'People whisper that you carry the glow of the Valkyries, or a piece of the shining bridge to the gods. Your clan is proud of you. Rival clans want you, or fear you.'}if(c&&c.clan){rbump('pop',2);gov(4);return 'The old folk say you are a fairy-touched child of the sky. Your clan honors you, but rival clans say you are a bad omen.'}gov(5);return 'The priests say you are a sign from the gods of the sky. Some bow to you. Others are afraid.'};
ERAREACT.med.veirora=()=>{if(pr(.5)){rbump('nice',2);gov(5);return 'Some call you a living sign from the saints. People come to you hoping to be healed.'}heat(10);gov(6);return 'Others whisper "witch", and say your shifting eyes are the devil\'s work. If anyone notices you changing how people feel, there could be a trial.'};
ERAREACT.c19.veirora=()=>{heat(5);gov(5);return 'Scientists call you a wonder of nature and want to study your light. A showman offers you a fortune to tour as "The Living Aurora". And when the telegraph lines go down, people blame you.'};
ERAREACT.c50.veirora=()=>{gov(12);if(typeof fameUp==='function')fameUp(4);return `Some people think you are from outer space, or a Soviet experiment. The teenagers think you are the coolest thing ever. The tabloids call you "The Northern Lights ${st.p.g==='girl'?'Girl':'Boy'}".`};
ERAREACT.mod.veirora=()=>{const fut=typeof isFut==='function'&&isFut();if(fut){if(typeof FB==='function'&&FB()){bump('happy',4);gov(4);return 'People are amazed. Pilots say having a Veirora aboard is good luck in a solar storm.'}gov(10);return 'The Agency fears your emotion power. But in the lower streets, rebels call you their hope.'}gov(8);if(typeof fameUp==='function')fameUp(4);return 'The internet goes wild. Half the comments say it is a filter or a fake. The other half want you to heal them. And everyone\'s phones glitch when you walk past.'};
// magic school teacher
TEACH.push({k:'light',n:'Lumi Frostveil',sp:'veirora',pers:'dreamy',c:'Weaving light',d:'A gentle Veirora teacher who keeps the classroom freezing cold, and glows softly when she laughs.'});
let vrPre=null;
{const _mc=A.msClass;if(_mc)A.msClass=function(k){if(k==='light'){const s=st.p.ms,mb=s.mentor===k?2:0;msGr(2+mb);if(typeof tlUp==='function'){tlUp('stealth',1);tlUp('magic',1)}
  vrPre=[vre()?R(['Lumi teaches you to weave a light bridge across the classroom, and walk on it.','You practice pushing feelings so gently that nobody notices you did it.']):R(['Lumi teaches the class to bend light so a pencil seems to disappear.','You learn how sailors once found their way home by the northern lights.'])]}
 _mc(k)}}
{const _aa=afterAct;afterAct=function(h,t){if(vrPre){const x=vrPre;vrPre=null;t=x.concat(t||[])}return _aa(h,t)}}
{const _gt=govTest;govTest=function(){return vre()?'They put you in a hot room and measure your light with strange machines, then make you push feelings onto volunteers':_gt()}}

// ===== AURORA RIBBONS
const vrTake=()=>{const m=mg();m.rib=Math.max(0,(m.rib||0)-1)};
{const _ma=magicActs;magicActs=function(){const o=_ma(),m=mg();if(!m)return o;if(vre()&&(m.rib||0)>0)o.push({t:'Use your aurora ribbons',s:rb(m.rib),a:'vrMenu'});
 if(vre()&&(m.rib||0)>0&&!((m.silk||0)+(m.dust||0)))o.push({t:'Keep your stash safe',s:hsWhere(),a:'hsMenu'});return o}}
{const _hm=A.hsMenu;A.hsMenu=function(){_hm.apply(this,arguments);const m=mg();if(m&&(m.rib||0)>0&&st.sc&&st.sc.t)st.sc.t[0]=`You have ${rb(m.rib)}${(m.dust||m.silk)?' and more':''}. Right now your stash is: ${hsWhere().toLowerCase()}.`}}
Object.assign(A,{
 vrMenu(){const m=mg(),p=st.p,c=[{t:'Sell a ribbon',s:'Very valuable. Selling a lot gets noticed',a:'vrDo',d:'sell'},{t:'Make clothes from it',s:'Lovely and gently healing. Wears out in a few seasons',a:'vrDo',d:'cloth'},{t:'Heal yourself',s:'Wrap it around you',a:'vrDo',d:'self'}];
  const g=[];const pt=partner&&partner();if(pt)g.push(pt);for(const n of known().filter(n=>n.meter>=30))if(!g.includes(n)&&g.length<4)g.push(n);for(const n of g)c.push({t:`Give ${n.first} a gift ribbon`,s:n.sick||n.hurt?'It will heal them':'A glowing gift',a:'vrDo',d:'gift:'+n.id});
  if(p.pet&&!p.pet.dead)c.push({t:`Heal ${p.pet.n}`,s:'Wrap the ribbon around your pet',a:'vrDo',d:'pet'});
  if(m.world){c.push({t:'Use it in the hidden world',s:'Light bridges, signals for friends',a:'vrDo',d:'world'});if(m.favor===1&&m.rib>=2)c.push({t:'Pay off your fae favor',s:'2 ribbons. The fae adore them',a:'vrDo',d:'favor'})}
  c.push({t:'Back',s:'Pick something else',a:'menu'});scene('Your aurora ribbons',[`You have ${rb(m.rib)}. They glow softly green and pink, and feel like cool silk made of light.`],c)},
 vrDo(d){const m=mg(),p=st.p,t=[];st.energy=Math.max(0,st.energy-1);
  if(d==='sell'){vrTake();const pay={anc:4,med:5,c19:5,c50:6,mod:7}[p.era]||5;bump('coins',pay);m.gdSoldY=st.year;if(m.ribY!==st.year){m.ribY=st.year;m.ribN=0}m.ribN++;t.push(`You sell a ribbon of living light for ${pay} coins. The buyer's hands shake as they take it.`);if(m.ribN>=2){gov(8);heat(5);t.push('That much impossible light turning up gets noticed. People start asking where it comes from.')}else gov(2)}
  else if(d==='cloth'){vrTake();if(!(m.vcl>=st.year))bump('looks',4);m.vcl=st.year+1;bump('happy',4);t.push('You weave the ribbon into a shimmering scarf and sleeves. You look amazing, and while you wear it, small aches and colds heal faster. But light is delicate. It will fade in a few seasons.')}
  else if(d==='self'){vrTake();bump('health',10);t.push('You wrap the ribbon around yourself. A cool, gentle glow sinks into your skin, and you feel much better.')}
  else if(d==='pet'){vrTake();if(p.pet){p.pet.bond=cl((p.pet.bond||50)+8);p.pet.sick=0}bump('happy',3);t.push(`You wrap the ribbon around ${p.pet.n}. ${p.pet.n} purrs, or wags, or chirps, and seems younger and stronger.`)}
  else if(d.startsWith('gift:')){const n=npc(d.slice(5));vrTake();fbump(n,12);n.sick=0;n.hurt=0;if(partner&&partner()===n)n.rom=cl((n.rom||50)+10);bump('happy',3);t.push(`You give ${n.first} a glowing ribbon. ${cap(P(n).s)} ties it around ${P(n).p} wrist and feels warm and well for weeks. "It is like wearing a little piece of the sky."`);if(!n.kn&&!n.sp&&pr(.25)){heat(3);t.push(`${n.first} holds it up to the light. "This is not normal, is it?"`)}}
  else if(d==='world'){vrTake();bump('happy',4);const f=st.npcs.find(n=>n.met&&!n.dead&&n.sp);if(f)fbump(f,8);t.push(R(['You throw a light bridge across the river in the hidden world. Everyone cheers as they walk across it.','You send up a signal ribbon. Your magical friends see it from miles away and come running for a midnight picnic.']))}
  else if(d==='favor'){vrTake();vrTake();m.favor=2;m.favorZ=null;log('Paid off a fae favor with aurora ribbons.');bump('happy',5);t.push('You hold out two ribbons. The fae gasps and wraps them around its wrists. "We are even."')}
  afterAct('Your ribbons',t)}});
// clothes heal gently and wear out; heavy emotion-power use resets each year; summer heat drains
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);const m=st.p&&st.p.mg;if(!m||st.dead)return;
 if(m.vcl){if(m.vcl>=st.year){bump('health',3)}else{m.vcl=0;bump('looks',-4);st.msg=(st.msg||[]).concat(['Your aurora clothes have faded into plain gray cloth. Light never lasts forever.'])}}
 m.vstrong=0}}
const VREV=[
{id:'m_vheat',w:3,ages:[12,99999],era:SBERAS,ok:()=>vre()&&(st.yearly||st.season===1)&&!st.done['vh'+st.year],h:'A heat wave',
 t:()=>{st.done['vh'+st.year]=1;return['A heat wave rolls in. Everyone else is at the lake, but the heat makes you feel dull and drained, like a light running low.']},
 c:()=>[['Find somewhere cold','A cellar, a cold stream',()=>{bump('happy',2);return['You find the coldest place in town and sit there until you feel like yourself again.']}],['Go anyway','Do not miss the fun',()=>{bump('happy',-2);if(pr(.3)){heat(3);return['You go, but you are so pale and dull that a friend asks if you are sick. For a second, faint green light flickers on your arm.']}return['You get through it, tired and grumpy.']}]]},
{id:'m_vglitch',w:3,ages:[12,99999],era:['mod'],ok:()=>vre()&&!st.done['vg'+st.year],h:'Glitch',
 t:()=>{st.done['vg'+st.year]=1;const fut=typeof isFut==='function'&&isFut();return[fut?'You get upset in a crowded station, and every holo-screen on the platform fizzes and freezes at once.':'You get upset in class, and every phone in the room glitches at the same moment. The projector shuts off. Someone says, "Was that you?"']},
 c:()=>[['Laugh it off','"Bad signal in here"',()=>{if(pr(.6+TL('lie')/250))return['Everyone laughs and blames the building.'];heat(4);gov(2);return['Most people laugh. One person keeps looking at you.']}],['Calm down fast','Breathe',()=>{if(typeof tlUp==='function')tlUp('magic',1);return['You breathe slowly, and the screens come back on.']}]]},
{id:'vr_search',get w(){return mg()&&mg().vSoon?12:0},ages:[10,99999],era:SBERAS,ok:()=>vre()&&(mg().rib||0)>0&&!st.gc&&(mg().vSoon||(typeof hsDanger==='function'&&hsDanger()&&pr(.15)&&!st.done['vs'+st.year])),h:'Someone was in your home',
 t:()=>{const m=mg(),where=m.stash||'home';st.done['vs'+st.year]=1;m.vSoon=0;const found=where==='world'?0:where==='hide'?(pr(.6-TL('stealth')/150)?1:0):1;const T=['You come home and the drawers are pulled out and put back wrong.'];
  if(!found)return T.concat(['They searched everywhere, but your ribbons are safe.']);const k=pr(.5)?m.rib:Math.max(1,Math.ceil(m.rib/2));m.rib-=k;m.ribLost=k;
  const hunt=typeof hn==='function'&&hn();if(hunt)heat(8);else gov(8);return T.concat([`They found your stash. ${cap(rb(k))} ${k===1?'is':'are'} gone. ${hunt?'A hunter will sell them, or keep them as proof.':'The government took them as "evidence".'}`,where==='trap'?'Your trap worked: you know exactly who it was.':''].filter(Boolean))},
 c:()=>{const m=mg();return[['Steal them back','Stealth helps',()=>{if(m.ribLost&&pr(.3+TL('stealth')/120)){m.rib=(m.rib||0)+m.ribLost;m.ribLost=0;return['That night, you bend the light around you and take back every ribbon. Nobody sees a thing.']}heat(5);return['You try, but they are watching too closely.']}],['Lie low','Let it go',()=>{heat(-3);return['You let it go. Staying safe matters more.']}]]}}];
EV.push(...VREV);for(const e of VREV)EVM[e.id]=e;
// fake friends want ribbons
{const e={id:'vr_ff',w:2,once:1,ages:[12,99999],era:SBERAS,ok:()=>vre()&&(mg().rib||0)>0&&!st.gc&&known().some(n=>!n.kn&&!n.sp&&n.meter>=30&&n.meter<65),h:'A new friend asks for something',
 ctx:()=>({f:R(known().filter(n=>!n.kn&&!n.sp&&n.meter>=30&&n.meter<65)).id}),
 t:c=>{const n=npc(c.f);return[`${n.first} has been extra friendly lately. Today ${P(n).s} leans in close. "I heard you have these glowing ribbons that heal people. Could you give me one? Just one?"`,TL('perc')>=25?`Something about the way ${P(n).s} keeps glancing at the door makes you think ${P(n).s} only became your friend to get one.`:''].filter(Boolean)},
 c:c=>{const n=npc(c.f);return[['Give them a ribbon','Trust them',()=>{vrTake();if(pr(.5)){fbump(n,-20);heat(8);gov(5);return[`A week later ${n.first} stops talking to you, and you hear a buyer in the next town has a ribbon of light. ${cap(P(n).s)} was never really your friend.`]}fbump(n,10);return[`${n.first} ties it around ${P(n).p} wrist and treasures it. Maybe ${P(n).s} really was just curious.`]}],
  ['Push a little honesty at them','See what they really want',()=>{if(pr(.4+TL('perc')/150)){fbump(n,-25);return[`You nudge ${n.first}'s feelings toward honesty. ${cap(P(n).s)} blurts it out: a buyer promised ${P(n).o} a lot of money. The friendship is over.`]}return[`${n.first} just laughs. You are not sure what to think.`]}],
  ['Say you have no idea what they mean','Play dumb',()=>{if(pr(.4+TL('lie')/150))return['"Glowing ribbons? Sounds like a fairy tale," you laugh.'];heat(5);return[`${n.first} does not believe you, and starts asking around about you.`]}]]}};EV.push(e);EVM[e.id]=e}
// held by the government: they want ribbons too
{const _gc=A.gc;A.gc=function(k){const g=st.gc;if(g&&vre()&&(k==='t1'||k==='t2')&&!g.vr){g.vr=1;g.tk=k;
  scene('They want your ribbons',['Then they set a heavy glass box on the table. "We know you can make ribbons of light," they say. "They heal. We want them. Every season."'],[{t:'Make them',s:'Better treatment, but they will want to keep you',a:'vrC',d:'make'},{t:'Make faint, weak ones',s:'Lying helps',a:'vrC',d:'weak'},{t:'Refuse',s:'They will not like it',a:'vrC',d:'ref'}]);return}
 return _gc.apply(this,arguments)}}
A.vrC=function(d){const g=st.gc,t=[];if(!g){afterAct('Free',['You are free now.']);return}
 if(d==='make'){g.strong=1;bump('health',st.p.stats.health<30?-2:-4);t.push('You pull ribbon after ribbon out of the air until you can barely stand. They are delighted, and you get a window and letters from home. But they talk about keeping you as long as they can.')}
 if(d==='weak'){if(pr(.35+TL('lie')/150)){g.hb=1;t.push('You make only thin, flickering ribbons that fade in an hour. "Weak," they write in their notes.')}else{g.strong=1;bump('health',-2);t.push('They do not believe you. "Again," they say.')}}
 if(d==='ref'){bump('health',-1);t.push('You refuse. They turn up the heat in your room until you feel like a candle melting.')}
 A.gc(g.tk);if(st.sc&&st.sc.t)st.sc.t.unshift(...t)};
// working for the government: a ribbon a year
{const _my=magicYear;magicYear=function(){_my();const m=mg();if(!m||!vre()||!m.govJob||m.govPause||st.age<13)return;if((m.rib||0)>0){m.rib--;st.msg=(st.msg||[]).concat(['The government collected an aurora ribbon again this year.'])}else if(st.p.stats.health>=30){bump('health',-2);st.msg=(st.msg||[]).concat(['The government made you pull a ribbon out of the air for them again. It wore you out.'])}}}
// hair tells on the roll screen too (Petra 2026-12-13)
SPAPP.veirora.h=()=>'purplish-black, cold-shimmering';
if(SPAPP.storm)SPAPP.storm.h=x=>/static/.test(x)?x:'static-lifted '+x;
// species looks also show whenever you get a species after birth (and only once per species)
{const _ss=setSpecies;setSpecies=function(p,k,how){const r=_ss.apply(this,arguments);try{if(p&&p.app&&p.appSp!==k){spApp(p);p.appSp=k}}catch(e){}return r}}
