// ===== UMBRAL (16th species, dark angels: angels who chose freedom over rules; independent, not evil) (Petra 2026-12-13). Loads after govdeal.js.
SP.umbral={n:'Umbral',a:'an',lv:[70,83],sty:['scarypretty','mysterious'],life:300,ageless:1,
 birth:'You are born on the night of a lunar eclipse. As the moon turns dark red, every candle in the house flickers at once, and a single black feather drifts down onto your blanket.',
 kid:['You keep dreaming that you are falling through a starless sky. You always wake up just before you land.','Your mother keeps finding soft black feathers near your bed. Nobody has a bird.','Crows and ravens follow you to school. Some days there are a dozen of them on the fence, watching you.','When you get really upset, the lights flicker. Everyone says it is the old wiring.'],
 late:'Your eyes have gone so dark they are nearly black, with a faint silver ring around the edge. And on sunny days, your shadow looks wrong, as if it has wings.',
 tell:'very dark, almost black eyes with a faint silver ring, and a shadow that seems to have wings',tshort:'near-black eyes with a silver ring',
 weak:'Holy places make you dizzy and weak, and bright midday sun drains you. Angel-touched people and church folk feel uneasy around you, without knowing why.',
 glimpse:'huge black feathered wings unfolding from your back, a dark broken halo above your head, and eyes glowing silver',
 boost:p=>{p.stats.health=cl(p.stats.health+8);p.tal.music=cl(p.tal.music+15,1,99)},
 pw:[['Fly by night','Black wings under the stars',()=>{bump('happy',7);return['You wait until the town is asleep, then unfold your wings and rise into the dark. Up here, nobody can tell you what to do.']},.08],
  ['Shadow-walk','Step into darkness, come out somewhere else',()=>{bump('happy',4);if(typeof tlUp==='function')tlUp('stealth',1);return[R(['You step into the shadow under a bridge and step out of the shadow behind the bakery, three streets away.','You walk into a dark doorway and out of the darkness of your own bedroom closet. Much faster than the bus.'])]},.03],
  ['Sense lies and guilt','Read the people around you',()=>{if(typeof tlUp==='function')tlUp('perc',2);const f=R(known());if(f&&f.fake){f.fakeSeen=1;return[`You let your senses open. Most people feel normal. But ${f.first} feels heavy with guilt, like ${P(f).s} is hiding something about you.`]}return['You let your senses open. A shopkeeper lying about prices, a kid guilty about a broken window. Nothing that matters to you.']},.01],
  ['Let your fallen aura out','Make people back away',()=>{heat(-3);rbump('trouble',1);return['You let a little of your true self show. The air goes cold, the shadows lean toward you, and the bullies down the street suddenly remember they have somewhere else to be.']},.1]],
 end:'At the very end, you unfold your wings one last time. People who were there say a cloud passed over the moon, and when it moved, you were gone, and one black feather was left behind.'};
SPK.push('umbral');
REVAGE.umbral=[13,15];
SUBTLE.umbral=['You dreamed you were falling again. You woke up with a black feather in your hand.','A crow has followed you all the way home. Again.','The lights flickered when you got angry. Everyone else blamed the storm.','For a second, your shadow on the wall looked like it had wings.'];
SPHOB.umbral=['music','fight','words'];
SPTL.umbral=['perc','charm','str'];
TELLH.umbral=3;TELLSEE.umbral='your near-black eyes with their faint silver ring, and the way your shadow seems to have wings';
const umb=()=>!!(mg()&&mg().sp==='umbral'&&mg().known);
// reveal: during an eclipse, or a moment of great anger or grief
Object.defineProperty(SP.umbral,'reveal',{get(){return R(['On the night of a lunar eclipse, the moon turns dark red and something inside you breaks open.','At the worst moment of your life, when the anger and grief are too big to hold, something inside you breaks open.'])+' Your back burns, and huge black feathered wings unfold and spread wide. Your skin turns pale with faint silver marks, a dark, broken halo flickers above your head, and your eyes blaze silver. A tall figure with the same wings lands beside you without a sound. "You are Umbral," they say. "Long ago, some angels chose freedom over rules. We are their children. We answer to no one. Not even heaven."'},configurable:true});
SPAPP.umbral={e:['near-black with a faint silver ring','very dark with a thin silver ring']};
SPPERS.umbral=['calm','rebellious','loyal'];
// hunters and the government want them badly
{const _h=heat;heat=function(v){if(v>0&&mg()&&mg().sp==='umbral'&&mg().known)v=Math.round(v*1.3);return _h(v)}}
{const _g=gov;gov=function(v){if(v>0&&mg()&&mg().sp==='umbral')v=Math.round(v*1.4);return _g(v)}}
SPH.umbral={trap:'The hunters wait until noon on the brightest day of summer, then corner you in a church courtyard, ringed with blessed candles and mirrors that throw sunlight in your eyes.',want:'They plan to sell you to a secret order that thinks your wings are proof of the end of the world.',esc:['Let your fallen aura out','Make them back away'],et:'You stop fighting the sunlight and let your true self show. The candles gutter, every shadow in the courtyard stretches toward you, and a cold, terrible feeling rolls over the hunters. They stumble back, and you step into the nearest shadow and are gone.'};
SPG.umbral={get w(){const e=st.p.era,fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'They want you as a scout, flying ahead of colony ships and walking through shadows to rescue people.':'They want you as a spy who can walk through any shadow and tell when anyone is lying.';return {anc:'The king wants a winged spy who can tell when his nobles lie.',med:'The church wants to study you as a "fallen one", and the crown wants a spy who can step through shadows.',c19:'The secret police want someone who can walk through shadows and hear guilt in a voice.',c50:'They want a Cold War spy who can step through any shadow and tell when an enemy agent is lying.',mod:'A secret agency wants a spy who can shadow-walk anywhere and read lies like a lie detector.'}[e]||'They want you as a spy.'},job:'spying for the government',hard:1};
HTRACE.umbral='black feathers on the windowsill, and a scorch-dark shadow shaped like wings on the wall';
HWEAK.umbral='At a wedding in the old church, you go pale and dizzy at the altar, and have to be helped outside.';
SPSAVE.umbral={d:'You step through the shadows and are beside them before anyone can blink',water:'You step through the shadow of the bridge and pull them out',fire:'You walk through the smoke-shadows and carry them out',hunter:'You let your fallen aura out, and the hunter backs away, shaking',bully:'You let a little of your fallen aura show. The bullies go pale and run'};
// era reactions (all eras, 1800s and 1950s included)
for(const e of ['anc','med','c19','c50','mod'])ERAREACT[e]=ERAREACT[e]||{};
ERAREACT.anc.umbral=()=>{heat(6);gov(5);return 'Some call you a messenger from the gods of night. Others whisper that you are a fallen spirit, and the priests want you gone.'};
ERAREACT.med.umbral=()=>{heat(12);gov(8);return 'Word spreads that a fallen angel walks among them. The church calls you a demon, and witch-hunters start asking about you.'};
ERAREACT.c19.umbral=()=>{heat(8);gov(6);return 'Revival preachers shout that a fallen angel has come, and a secret society of hunters takes careful notes.'};
ERAREACT.c50.umbral=()=>{gov(14);return 'Some say you are a sign of the end of the world. Men in gray suits say you would make the perfect spy.'};
ERAREACT.mod.umbral=()=>{gov(9);const fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'People are amazed. A colony fleet asks if you would like to fly scout missions.':'The Agency wants you as a spy. In the lower streets, people call you the Dark Angel and hope you are on their side.';return 'A shaky video of black wings over the city goes viral. Some people think it is fake. A secret agency knows it is not.'};
// weaknesses: holy places and bright sun (happiness only, Petra prefers no long health drains)
{const _do=A.do;A.do=function(k){_do.apply(this,arguments);if(k==='worship'&&umb()){bump('happy',-3);if(st.sc&&st.sc.t)st.sc.t.push('The holy place makes your head spin and your wings ache under your skin. You leave as soon as you can.')}}}
const UMEV=[
{id:'m_umsun',w:3,ages:[13,99999],era:SBERAS,ok:()=>umb()&&(st.yearly||st.season===1)&&!st.done['ums'+st.year],h:'The bright summer sun',
 t:()=>{st.done['ums'+st.year]=1;return['It is the brightest day of the summer, and everyone wants to be outside. The midday sun makes you feel weak and slow, like you are fading.']},
 c:()=>[['Stay in the shade','Make an excuse',()=>{const f=bestFriend();if(f)fbump(f,-2);return['You find a shady spot and stay there. Your friends think you are being boring.']}],['Tough it out','Have fun anyway',()=>{bump('happy',2);if(pr(.3)){heat(4);return['You make it through, but your shadow keeps doing strange things on the bright ground. Someone gives you a funny look.']}return['You get very tired, but you have fun anyway.']}]]},
{id:'m_umwary',w:2,once:1,ages:[13,99999],era:SBERAS,ok:()=>umb()&&st.npcs.some(n=>n.met&&!n.dead&&n.sp==='angel'),h:'An angel-touched stranger',
 ctx:()=>({n:R(st.npcs.filter(n=>n.met&&!n.dead&&n.sp==='angel')).id}),
 t:c=>{const n=npc(c.n);return[`${n.first} is angel-touched, and the moment ${P(n).s} sees you, ${P(n).s} goes stiff. "I know what you are," ${P(n).s} says quietly. "Your kind turned away from the light."`]},
 c:c=>{const n=npc(c.n);return[['"We chose to be free. That is all."','Stay calm',()=>{if(pr(.5)){fbump(n,8);return[`${n.first} thinks about that for a long time. "Free," ${P(n).s} repeats. "Maybe that is not so terrible." It is the start of something like trust.`]}fbump(n,-5);return[`${n.first} shakes ${P(n).p} head and walks away. Some angel-touched will never trust you.`]}],['Walk away','Not worth it',()=>['You leave. You have nothing to prove.']]]}}];
EV.push(...UMEV);for(const e of UMEV)EVM[e.id]=e;
// angel-touched people start out wary of Umbral
{const _im=impression;impression=function(n){const r=_im(n);if(umb()&&n&&n.sp==='angel'){r.s-=8;r.notes.push(`${n.first} seems uneasy around you, and keeps glancing at your shadow.`)}return r}}
// magic school teacher
TEACH.push({k:'shadow',n:'Sable Ashwing',sp:'umbral',pers:'calm',c:'Walking the shadows',d:'A quiet Umbral teacher who arrives through the shadow behind the blackboard, never through the door.'});
let umPre=null;
{const _mc=A.msClass;if(_mc)A.msClass=function(k){if(k==='shadow'){const s=st.p.ms,mb=s.mentor===k?2:0;msGr(2+mb);heat(-3);if(typeof tlUp==='function'){tlUp('stealth',1);tlUp('perc',1)}
  umPre=[umb()?R(['Sable teaches you to step into one shadow and out of another without a sound.','You practice folding your wings away so tightly that even your shadow forgets them.']):R(['Sable teaches the class how to tell when someone is lying, just from their voice.','You learn to stand so still in the shadows that nobody notices you at all.'])]}
 _mc(k)}}
{const _aa=afterAct;afterAct=function(h,t){if(umPre){const x=umPre;umPre=null;t=x.concat(t||[])}return _aa(h,t)}}
const _govTestUM=govTest;govTest=function(){return umb()?'They test how far you can step through shadows, and hook you up to machines while they lie to you, to see if you can tell':_govTestUM()};
