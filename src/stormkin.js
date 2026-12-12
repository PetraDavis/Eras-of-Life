// ===== STORMKIN, sky spirits (Petra 2026-12-12). Working name: change STORMN to rename everywhere. Key 'storm'. Loads after spbehave.js.
const STORMN='Tempestari';
SP.storm={n:STORMN,a:'one of the',lv:[52,66],sty:['mysterious'],life:150,ageless:1,
 birth:'You are born in the middle of the biggest thunderstorm anyone can remember. The moment you cry for the first time, the thunder stops.',
 kid:['You love thunderstorms. While everyone else hides, you press your face to the window and watch the lightning.','You give everyone little static shocks when you touch them. The other kids call you "Zap."','The weather seems to follow your mood. On your worst days, it always seems to rain.'],
 late:'When you get angry, the wind picks up out of nowhere and the shutters bang. Your gray eyes flash like lightning for a second, and your hair lifts as if the air is full of static.',
 tell:'storm-gray eyes that flash when you are angry, and hair that floats a little before a storm',tshort:'storm-gray eyes',
 weak:'Still, windless days leave you drained and grumpy, closed places like basements and mines make you sick, and if your temper gets too high, a storm breaks loose.',
 reveal:'During a wild summer storm, you climb the highest hill to watch. Lightning strikes the ground right in front of you, and instead of fear, you feel joy. Your skin turns pale and glows with patterns like lightning cracks, your hair rises like moving clouds, and sparks dance around your hands. A voice rumbles out of the thunder itself: "Child of the sky. You are one of the '+STORMN+'. The storm is yours to calm, or to unleash."',
 glimpse:'your pale skin glowing with lightning-crack patterns, cloud-like hair moving on its own, and sparks around your hands',
 boost:p=>{p.stats.health=cl(p.stats.health+8);p.tal.music=cl(p.tal.music+10,1,99)},
 pw:[['Call the wind','Feel alive again',()=>{st.p.mg.fed=1;tmp(-15);bump('happy',5);return['You raise your hands and the wind comes running. It tugs your hair and fills you with energy.']},.04],
  ['Throw lightning','Spectacular, and very noticeable',()=>{tmp(-25);bump('happy',6);return['You throw a bolt of lightning at an old dead tree in the field. The crack echoes for miles. Your temper feels much lighter.']},.15],
  ['Sense the coming weather','Help people get ready',()=>{bump('coins',2);rbump('nice',1);if(typeof tlUp==='function')tlUp('perc',1);return['You feel a storm coming three days away and warn the farmers. Everyone gets the harvest in just in time.']},.01],
  ['Glide on the wind','On a stormy day',()=>{st.p.mg.fed=1;bump('happy',7);return['On a windy day, you jump off the hill and glide on the strong wind, soaring over the fields like a hawk.']},.08]],
 end:'At the very end, a great storm rolls in, and you walk out into it smiling. People say that in the last flash of lightning, they saw you rise into the clouds.'};
SPK.push('storm');
REVAGE.storm=[11,13];
SUBTLE.storm=['You give your friend a static shock again. That is the fifth time today.','You stand at the window during the thunderstorm, smiling, while everyone else hides.','It started raining right when you got upset. Funny timing.','The wind picks up every time you get angry.'];
SPHOB.storm=['outdoor','sport','music'];
SPTL.storm=['perc','str'];
TELLH.storm=2;TELLSEE.storm='your storm-gray eyes and the way your hair lifts before a storm';
const stk=()=>!!(mg()&&mg().sp==='storm'&&mg().known);
function tmp(v){const m=mg();if(!m||m.sp!=='storm'||!v)return;m.temper=cl((m.temper||0)+v)}
const tmpW=v=>v>=80?'About to break':v>=55?'Rumbling':v>=30?'Cloudy':'Calm';
// temper fills from bad days, rivals, and people hurting you
let tmpLock=0;
const _bumpTM=bump;
bump=function(k,n){_bumpTM(k,n);if(!tmpLock&&stk()&&k==='happy'&&n<=-3)tmp(Math.round(-n*1.2))};
const _newYearTM=newYear;
newYear=function(){const m=mg();try{if(stk()&&st.age>=11&&!m.fed){bump('happy',-2);D.push(['Drained by still, windless days',false])}}catch(e){}_newYearTM();try{if(stk()){tmp(-12);if(typeof rivals==='function'&&rivals().length)tmp(6)}}catch(e){console.error(e)}};
const STEV=[{id:'m_storm',get w(){return 12},ages:[10,1000],era:SBERAS,ok:()=>stk()&&(mg().temper||0)>=80,h:'The storm breaks loose',
 t:()=>['Everything has been building up inside you for too long. Today it all bursts out. The sky goes black, the wind howls, lightning cracks, and windows rattle all over town.'],
 c:()=>{const m=mg();const after=x=>{m.temper=10;tmpLock=0;return x};return[
  ['Try to calm it down','Magic control helps',()=>{tmpLock=1;if(pr(.35+TL('magic')/120)){heat(3);if(typeof tlUp==='function')tlUp('magic',2);return after(['You close your eyes and breathe, slow and deep. The storm shrinks to a hard rain and then fades. Only a few people noticed it came out of nowhere.'])}heat(12);bump('coins',-2);return after(['You try, but it is too strong. A window shatters, a fence blows down, and people stare at the sky, then at you.'])}],
  ['Run somewhere empty','Away from people',()=>{tmpLock=1;heat(5);bump('happy',2);return after(['You run to an empty field and let it all out. Lightning hits the ground again and again until you are empty and calm. Somebody might have seen.'])}],
  ['Let it all out','Feels amazing. Very noticeable',()=>{tmpLock=1;heat(18);gov(MOD()?14:6);bump('happy',6);bump('coins',-3);return after(['You let it all go. The storm tears through town: shutters fly, a roof leaks, the whole sky lights up. You feel wonderful afterward. Everyone else is talking about the "freak storm."'])}]]}},
{id:'m_closed',w:2,ages:[11,1000],era:SBERAS,ok:()=>stk()&&!st.done['mcd'+st.year],h:'Closed in',
 t:()=>{st.done['mcd'+st.year]=1;const e=st.p.era;return[`You have to spend the day in ${R(e==='mod'||e==='c50'?['a windowless basement','a stuffy office with no windows','an underground parking garage']:['a dark cellar','the bottom of a mine','a stone room with no windows'])}. With no sky above you, you start to feel sick and dizzy.`]},
 c:()=>[['Push through it','Get it over with',()=>{bump('health',-4);return['You make it through the day, but you are sick for a week afterward.']}],['Find an excuse to get outside','Fresh air',()=>{const f=bestFriend();if(f)fbump(f,-2);return['You make up an excuse and get outside. The moment you see the sky, you feel better.']}]]}];
EV.push(...STEV);for(const e of STEV)EVM[e.id]=e;
// panel: temper
const _magicPanelTM=magicPanel;
magicPanel=function(){const h=_magicPanelTM();if(!stk()||!h)return h;return h.replace('<ul class="ppl">',()=>`<ul class="ppl"><li><span class="n">Temper</span><div class="s">${esc(tmpW(mg().temper||0))}</div></li>`)};
// era reactions, hunters, government
ERAREACT.anc=ERAREACT.anc||{};ERAREACT.med=ERAREACT.med||{};ERAREACT.mod=ERAREACT.mod||{};
ERAREACT.anc.storm=()=>{rbump('pop',2);gov(4);return 'People believe a storm god has blessed you. Farmers bring gifts and beg you for rain, and the priests want you in the temple.'};
ERAREACT.med.storm=()=>{heat(8);gov(6);return 'Some call you a weather-witch who curses the crops, while sailors whisper prayers to you for good winds.'};
ERAREACT.c19.storm=()=>{heat(5);gov(5);return 'Scientists with strange electrical machines write begging to study you. Country folk call you a storm witch.'};
ERAREACT.c50.storm=()=>{gov(12);if(typeof fameUp==='function')fameUp(5);return `The newspapers call you "Lightning ${st.p.g==='girl'?'Girl':'Boy'}." The power company and the military both want to talk to you.`};
ERAREACT.mod.storm=()=>{gov(8);if(typeof fameUp==='function')fameUp(5);return 'Videos of your storm go viral. Storm chasers show up in town, and scientists want to measure you.'};
SPH.storm={trap:'The hunters drive grounding rods into the ground all around your house, then try to drag you into a windowless room where your power cannot reach the sky.',want:'They plan to sell you to someone who wants to control the weather.',hard:1,esc:['Call down the storm','Even through walls'],et:'You reach for the sky with everything you have. Thunder shakes the walls, the grounding rods glow and melt, and in the confusion you run.'};

const _govTestTM=govTest;
govTest=function(){return mg()&&mg().sp==='storm'?'They lock you in a room full of grounding rods, then measure how much lightning you can make':_govTestTM()};
// magic school teacher
TEACH.push({k:'weather',n:'Corin Galebright',sp:'storm',pers:'calm',c:'Riding the winds',d:`A soft-spoken ${STORMN} teacher whose hair is always moving, even indoors.`});
let tmPre=null;
const _msClassTM=A.msClass;
if(_msClassTM)A.msClass=function(k){if(k==='weather'){const s=st.p.ms,mb=s.mentor===k?2:0;msGr(2+mb);if(typeof tlUp==='function')tlUp('magic',1);
  if(stk()){tmp(-25-mb*3);tmPre=[R(['Corin teaches you to breathe with the wind until your temper settles like a calm sea.','You practice letting a little storm out into a jar, then letting it go. You feel so much lighter.'])]}else{bump('happy',2);tmPre=[R(['Corin teaches the class to read the clouds and tell what tomorrow will bring.','You learn how sailors and farmers used to talk to the wind, and why the wind sometimes answers.'])]}}
 _msClassTM(k)};
const _afterActTM=afterAct;
afterAct=function(h,t){if(tmPre){const x=tmPre;tmPre=null;t=x.concat(t||[])}return _afterActTM(h,t)};

// held by the government: if your temper is high, a storm can break you out
const _gcTM=A.gc;
A.gc=function(k){const r=_gcTM.apply(this,arguments);if(stk()&&st.gc&&st.sc&&st.sc.c&&(k==='ref'||k==='deal'?k==='ref':false))st.sc.c.unshift({t:'Let your temper break loose',s:(mg().temper||0)>=50?'You are close to bursting anyway':'Your temper is not high enough yet',a:'tmBreak'});return r};
A.tmBreak=function(){const m=mg();if(!st.gc){afterAct('Free',['You are free now.']);return}
 if((m.temper||0)>=50||pr(.25)){st.gc=null;m.temper=10;m.gov=Math.min(100,(m.gov||0)+30);m.govRec=`Broke out of ${govPlace()} in a storm`;log(m.govRec+'.');m.escapes=(m.escapes||0)+1;scene('The storm breaks you out',A.gFlee(['Everything you have held in bursts out at once. Thunder shakes the building, the lights explode, and the doors blow off their hinges. You walk out into the rain. The government will never stop looking for you now.']),[nxt()]);return}
 tmp(10);scene('Not yet',['You reach for the storm inside you, but in this grounded room it only crackles and fades. Your temper is rising, though.'],[{t:'Wait to be released',s:'For now',a:'gc',d:'rel'},{t:'Try again',s:'Your temper is building',a:'tmBreak'}])};
