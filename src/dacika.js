// ===== DACIKA (darkness folk, Petra 2026-12-16; name to confirm). True form: smoky black skin that drifts like shadow at the edges,
// pale silver eyes with no pupils. Human form tell: very dark eyes that seem to swallow light. Good-looking + Gloomy or Mysterious. +220.
// Reveal 13-15 (my pick). Hunters 1.3, government 1.1 (in gpri.js). Powers: shadow step, night sight, darken a room, hide in shadow.
// Weakness: bright sunlight drains energy.
const DAN='Dacika';
SP.dacika={n:DAN,a:'a',lv:[52,66],sty:['gloomy','mysterious'],life:220,
 birth:'You are born in the middle of the night, during a storm that knocked out every lamp in town. When the candles are lit, your eyes are so dark they seem to drink the light.',
 kid:['You never need a night-light. You can see fine in the dark.','Your eyes are so dark that people cannot tell where you are looking.','Long summer days at the beach leave you exhausted for days.','In photos, the shadows around you always look a little deeper.'],
 late:'You can see in total darkness like it is dusk. Shadows feel soft and welcoming, like a blanket. Bright sun, though, drains you like a long fever.',
 tell:'very dark eyes that seem to swallow the light',tshort:'very dark, light-swallowing eyes',
 weak:'Bright sunlight drains your energy.',
 glimpse:'smoky black skin that drifts at the edges like shadow, and pale silver eyes with no pupils',
 boost:p=>{const t=p.tal||{};for(const k of ['art','photo','games'])if(t[k]!=null)t[k]=cl(t[k]+8,1,99)},
 pw:[['Rest in the dark','Close the curtains and breathe',()=>{bump('happy',5);bump('health',2);return['You close every curtain and sit in the dark. It feels like a cool drink of water after a hot day.']},.03],
  ['Let your true self out','At night, alone',()=>{bump('happy',6);return['At night, alone, you let go. Your skin turns to soft black smoke that drifts at the edges, and your eyes go pale silver. The dark feels like home.']},.07]],
 end:'At the very end, the room grows gently dim, as if a soft shadow is tucking you in. When the lamps are lit again, you are at peace.'};
SPK.push('dacika');
REVAGE.dacika=[13,15];
SUBTLE.dacika=['You walk through the dark house at night without bumping into anything. Your sister does not believe you.','A friend says, "Your eyes are so dark I cannot see your pupils."','You come home from a sunny picnic and sleep for fourteen hours.','In the class photo, the shadow behind you looks deeper than anyone else\'s.','The lights go out at school, and you are the only one who calmly walks everyone to the door.'];
SPHOB.dacika=['art','photo','games'];
SPTL.dacika=['stealth','perc'];
TELLH.dacika=2;TELLSEE.dacika='your very dark eyes, which seem to swallow the light';
SPAPP.dacika={e:['so dark they look black','deep black-brown that swallows the light']};
SPPERS.dacika=['calm','moody','loyal'];
const dan=()=>!!(mg()&&mg().sp==='dacika');const dak=()=>dan()&&mg().known;
Object.defineProperty(SP.dacika,'reveal',{get(){return R(['The power goes out in a storm, and in the pitch dark, you can see everything.','Someone corners you in a dark alley, and you step back into the shadow, and the shadow takes you.'])+' Your skin turns to soft, drifting black smoke at the edges. Your eyes go pale silver, with no pupils at all. You can see every shadow, and every shadow feels like a door.'}});
// ---- sun weakness: summer days drain energy once known
{const _bs=beginSeason;beginSeason=function(){const r=_bs.apply(this,arguments);try{if(dak()&&st.season===1&&!st.yearly){st.energy=Math.max(1,st.energy-1);if(st.sc&&st.sc.t)st.sc.t.push('The summer sun is bright and heavy. You have less energy this '+per()+'.')}}catch(e){}return r}}
const daNoon=()=>st.season===1;
// ---- powers menu
{const _ma=magicActs;magicActs=function(){const o=_ma();if(dak())o.push({t:'Your '+DAN+' gifts',s:'Shadow and night',a:'daMenu'});return o}}
A.daMenu=function(){scene('Your '+DAN+' gifts',[daNoon()?'The summer sun is bright and heavy. Your shadows feel thin.':'The shadows around you feel soft and deep.'],[
 {t:'Shadow step',s:'Melt into one shadow, come out of another',a:'daGo',d:'step'},{t:'Night sight',s:'See everything in the dark',a:'daGo',d:'see'},
 {t:'Darken a room',s:'Put out the light',a:'daGo',d:'dark'},{t:'Hide in shadow',s:'Become part of the dark',a:'daGo',d:'hide'},{t:'Back',s:'',a:'next'}])};
A.daGo=function(d){const t=[],sun=daNoon();st.energy=Math.max(0,st.energy-1);const tl=(k,v)=>{if(typeof tlUp==='function')tlUp(k,v)};
 if(d==='step'){tl('stealth',2);if(sun&&pr(.35))t.push('You try to step into the shadow, but the summer sun has made it too thin. You just bump into a wall.');else{heat(-6);t.push(R(['You step into the shadow under a tree and step out of the shadow behind the library, a whole street away. Nobody saw a thing.','The person following you turns the corner just in time to see an empty alley. You are already three shadows away.']))}}
 if(d==='see'){tl('perc',2);const h=typeof hn==='function'&&hn();t.push('You wait until dark and look around. Everything is clear, like a gray afternoon.');if(h&&!h.spot&&pr(.4)){h.spot=1;t.push(`Across the dark street, someone is watching your window, sure nobody can see them. You can. It is ${h.id!=null&&npc(h.id)?npc(h.id).first:'someone you know'}.`)}else if(pr(.3)){const c=ri(2,5);bump('coins',c);t.push(`You find ${c} coins someone dropped in the dark that nobody else could see.`)}else t.push('Nobody is out there tonight. Just cats.')}
 if(d==='dark'){tl('magic',1);if(pr(.12)){heat(4);t.push('You pull the light out of the room, but someone notices that it went dark only around you.')}else{heat(-3);t.push(R(['You breathe in, and every lamp in the room dims to nothing. In the confusion, you slip out.','The bully reaches for you, and the hallway goes pitch black. When the lights come back, you are long gone.']))}}
 if(d==='hide'){tl('stealth',2);if(sun&&pr(.4)){st.energy=Math.max(0,st.energy-1);t.push('You try to melt into the shadow, but the sun is too bright. You end up hot, tired, and very visible.')}else{heat(-5);t.push('You stand in the corner and let yourself go soft at the edges, until you are just another shadow. People walk right past you.')}}
 afterAct('Your '+DAN+' gifts',t)};
// ---- events
const DAEV=[
{id:'da_sun',w:3,ages:[3,99999],era:SBERAS,ok:()=>dan()&&daNoon()&&st.p.daSY!==st.year,h:'Too bright',
 t:()=>{st.p.daSY=st.year;return[R(['A long day at the beach, with no shade anywhere.','A summer fair in an open field, under a blazing sun.','Field day at school, out in the sun all afternoon.'])+' By noon, you feel like you are melting away.']},
 c:()=>[['Find shade','Even a little',()=>['You find a scrap of shade under a wagon and sit there until the sun goes down. Your friends think you are being gloomy.']],['Push through it','Do not ruin the day',()=>{st.energy=Math.max(0,st.energy-1);bump('health',-2);return['You stay out in the sun all day, smiling. That night you sleep like a stone, and you are still tired the next week.']}]]},
{id:'da_dark',w:2,ages:[4,13],era:SBERAS,ok:()=>dan()&&!mg().known&&st.p.daDY!==st.year,h:'The lights go out',
 t:()=>{st.p.daDY=st.year;const m=mg();m.clues=m.clues||[];if(!m.clues.includes('dark'))m.clues.push('dark');return['The power goes out during a storm. Everyone panics in the pitch dark, but you can see everything as clear as dusk.']},
 c:()=>[['Help everyone','Lead them to the candles',()=>{bump('happy',3);return['You calmly lead everyone to the candles. "How did you do that?" your dad asks. You shrug.']}],['Stay quiet','Pretend you are scared too',()=>['You stay still in the dark and say nothing. Nobody ever knows.']]]}];
EV.push(...DAEV);for(const e of DAEV)EVM[e.id]=e;
// ---- hunters, government, era reactions
SPH.dacika={trap:'The hunters wait for the brightest noon of summer, then flood the room with lamps so there is not a single shadow left.',want:'They plan to sell you to someone who wants a spy who can walk through shadows.',esc:['Find the last shadow','Put out the lamps'],et:'You pull the light out of the nearest lamp, and then the next, until one small shadow forms under the table. You step into it and step out of a shadow outside.'};
SPG.dacika={get w(){const e=st.p.era,fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'They ask if you would help on the dark side of the Moon, where nobody else can see.':'They want a spy who can walk through shadows.';return {anc:'The king wants a messenger who can travel through shadows at night.',med:'The lord wants a spy who can walk through the shadows of enemy castles.',c19:'They want a spy who can walk through walls of shadow.',c50:'They want you as a spy who can step through shadows.',mod:'A secret agency wants you as a spy who can disappear in any shadow.'}[e]||'They want you as a spy.'},job:'spying from the shadows for the government'};
for(const e of ['anc','med','c19','c50','mod'])ERAREACT[e]=ERAREACT[e]||{};
ERAREACT.anc.dacika=()=>{heat(5);gov(3);return 'The tribe thinks you are a spirit of the night. Some leave gifts. Some keep the fire burning all night to keep you away.'};
ERAREACT.med.dacika=()=>{heat(10);gov(4);return 'The priests say only darkness itself could have eyes like yours. They light extra candles in the church when you pass.'};
ERAREACT.c19.dacika=()=>{heat(7);gov(5);return 'A detective agency wants to hire you. A ghost-hunting society wants to study you.'};
ERAREACT.c50.dacika=()=>{gov(8);return 'Men in gray suits want to know if you could step into a shadow in Moscow.'};
ERAREACT.mod.dacika=()=>{gov(6);const fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'People think you are amazing. A Moon colony asks if you could guide them through the long lunar night.':'The government wants you for its shadow spies.';return 'A video of someone stepping into a shadow and vanishing goes viral. People say it is editing. You know it is not.'};
HTRACE.dacika='a corner that stays dark even when the lamps are lit';
HWEAK.dacika='At the summer fair, out in the bright sun, you go pale and have to sit down in the grass.';
SPSAVE.dacika={d:'You step into a shadow and come out right beside them, then pull them back through',fire:'You find the smoky shadows the flames throw and carry them out through the dark',hunter:'You pull the light out of the room and lead them out in the dark',water:'You step through the shadow of the bridge and pull them out'};
TEACH.push({k:'night',n:'Nyx Hollowell',sp:'dacika',pers:'calm',c:'Shadow and night',d:'A quiet, dark-eyed '+DAN+' who teaches with the curtains closed, never raises her voice, and is somehow always standing behind you.'});
let daPre=null;
{const _mc=A.msClass;if(_mc)A.msClass=function(k){if(k==='night'){const s=st.p.ms,mb=s.mentor===k?2:0;msGr(2+mb);if(typeof tlUp==='function'){tlUp('stealth',1);tlUp('perc',1)}
  daPre=[dak()?R(['Nyx teaches you to step from one shadow to another across the room. You land in the wrong one twice.','You put out a whole lamp with one breath. Nyx nods once. From her, that is a lot.']):R(['Nyx teaches the class to move through a dark room without a sound.','Nyx closes the curtains and asks you to find the door. Only one student can.'])];return _mc(k)}
 return _mc(k)}}
{const _aa=afterAct;afterAct=function(h,t){if(daPre){const x=daPre;daPre=null;t=x.concat(t||[])}return _aa(h,t)}}
const _govTestDA=govTest;govTest=function(){return dak()?'They shine brighter and brighter lights on you to see how long you last':_govTestDA()};
if(typeof HKQ==='object')HKQ.dacika=[['Your eyes are so dark. I literally cannot see your pupils.','It is kind of cool, honestly.'],['How do you never trip in the dark?','Teach me your secret.'],['Why do you always sit in the shade?','Fine, I will sit there too.']];
if(typeof LIBB==='object')LIBB.push(
 {t:'The Children of the Night',ty:'legend',e:'anc',f:'a story told after the fire burns low',sp:['dacika'],k:'sp',x:'When the first fire was lit, the night was sad to be pushed away, so it made children of its own. Their skin is soft black smoke, and their eyes are silver like the moon. They walk from shadow to shadow, and they are not wicked, only shy of the sun.'},
 {t:'On the Shadow-Walkers',ty:'hunter',e:'med',f:"a hunter's book with a burned edge",sp:['dacika'],k:'sp',x:'Black eyes that drink the light. Never chase one at night; you will lose it in the first shadow. Hunt them at summer noon, in an open field, with lamps all around. Bright sun leaves them weak and slow. Watch for a corner that stays dark when the lamp is lit.'},
 {t:'Observations of a Light-Absorbing Subject',ty:'sci',e:'c19',f:"a scientist's private notes",sp:['dacika'],k:'sp',x:'Subject read a page of small print in a sealed, unlit room. Lamp near the subject dimmed without cause. Subject disappeared into the shadow of a bookcase and was found in the next room. Subject became exhausted after two hours in direct sun.'},
 {t:DAN+': Living in the Shade',ty:'hidden',e:'mod',f:'a dark book from the hidden market that feels cool to the touch',sp:['dacika'],k:'sp',x:'The '+DAN+' are calm, a little moody, and very loyal. Shadow step, night sight, darkening a room, and hiding in shadow are yours. Be careful in summer: bright sun drains you, and your shadows get thin. Hunters know this, so stay in the shade at noon. You are not darkness. You are just at home in it.'},
 {t:'Shadow People Are Demons!!',ty:'fake',e:'mod',f:'a scary late-night video',sp:['dacika'],k:'sp',x:'Shadow people sneak into your room at night and steal your dreams! (Not true. They have no interest in your dreams, and they mostly just want you to close the curtains.)'},
 {t:'The Stranger Who Walked at Night',ty:'legend',e:'anc',f:'a shepherd\'s tale',sp:['dacika'],k:'era',x:'On the darkest night of the year, a stranger with black eyes guided the lost flock home across the hills, with no torch at all.'},
 {t:'Of the Corner That Would Not Light',ty:'hunter',e:'med',f:'an inn keeper\'s record',sp:['dacika'],k:'era',x:'One corner of the common room stayed dark no matter how many candles we lit. When we finally carried a lamp right to it, the dark stood up and walked out the door.'},
 {t:'The Vanishing Man! (Evening Shows Only)',ty:'fake',e:'c19',f:'a theater poster',sp:['dacika'],k:'era',x:'WATCH the Vanishing Man step into a shadow and appear across the stage! (No matinee performances. The performer does not do daylight.)'},
 {t:'Project Nightfall',ty:'sci',e:'c50',f:'a stamped government file',sp:['dacika'],k:'era',x:'Subject entered the shadow of a filing cabinet and exited the shadow of a desk in the next office. Subject sees in total darkness. Weakness: bright sunlight. Recommendation: night operations only.'},
 {t:'Shadow Guy in the Subway?? (Video)',ty:'legend',e:'mod',f:'a viral video and its comments',sp:['dacika'],k:'era',x:'"He stepped into the shadow and was GONE." "Editing." "Then why did all the lights flicker?" "Bro is just shy, leave him alone."'},
 {t:'Moon Colony: The Long Night Guide',ty:'hidden',e:'fut',fb:1,f:'a Bright Future colony newsletter',sp:['dacika'],k:'era',x:'Our '+DAN+' guides will lead night walks on the far side of the Moon all month. Please leave your flashlights at home; they can see much better than any lamp.'}
);
