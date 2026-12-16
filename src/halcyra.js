// ===== HALCYRA (soul guides, Petra 2026-12-16). True form (Petra): grayish skin, dark blue eyes, dark gray or black hair,
// a halo of burning blue fire, and the whole body fades out near the bottom (not the halo). Human tell: dark blue eyes,
// slightly gray-toned skin; candles flicker blue when they pass. Beautiful + Mysterious (Petra). +250. Reveal 13-15 (my pick).
// Powers: soul sight, guide the departed, death's door, fade, cold blue flame. Weakness: places full of life overwhelm them
// (spring -1 energy once known, hc_life event); death's door ages them (m.lifeMod -3). Hunters/government in gpri.js.
const HCN='Halcyra';
SP.halcyra={n:HCN,a:'a',lv:[70,83],sty:['mysterious'],life:250,
 birth:'You are born just before dawn on a quiet winter night. Every candle in the room flickers blue for a moment, and then burns normally again.',
 kid:['Candles flicker blue when you walk past them. Your family blames the drafts.','Your eyes are such a dark blue that they look almost black in the evening.','Your skin has a soft gray tone, like you are always standing in the shade.','Loud, crowded birthday parties wear you out more than they should.'],
 late:'Sometimes you can see a faint glow around people, brighter in some and dimmer in others. Quiet places feel peaceful. Crowded, noisy, busy places feel like too much.',
 tell:'dark blue eyes and slightly gray-toned skin, and candles flicker blue when they pass',tshort:'dark blue eyes and gray-toned skin',
 weak:'Places full of life, like crowded parties, newborn babies and spring gardens, overwhelm you.',
 glimpse:'grayish skin, dark blue eyes, dark hair, a halo of burning blue fire, and a body that fades away near the bottom',
 boost:p=>{const t=p.tal||{};for(const k of ['music','art','collect'])if(t[k]!=null)t[k]=cl(t[k]+8,1,99)},
 pw:[['Sit somewhere quiet','An empty church, a library, a graveyard bench',()=>{bump('happy',5);bump('health',2);return['You sit somewhere quiet and still for a while. The noise of the world fades, and you feel like yourself again.']},.03],
  ['Let your true self out','Alone, somewhere dark',()=>{bump('happy',6);return['Alone in the dark, you let go. Your skin turns gray, a halo of cold blue fire lights up around your head, and your body fades away below the knees. It feels calm, like a deep breath.']},.07]],
 end:'At the very end, a soft blue light fills the room. You know the way better than anyone, and you are not afraid.'};
SPK.push('halcyra');
REVAGE.halcyra=[13,15];
SUBTLE.halcyra=['At dinner, every candle on the table flickers blue when you sit down. Your aunt says it must be the wind.','A friend says, "Your eyes are so dark blue they look like the sky right after sunset."','At a crowded fair, you suddenly need to go home and lie down in a dark room.','You always know when your grandmother is feeling poorly, before she says anything.','The new baby next door cries every time you look at her. It feels like looking at the sun.'];
SPHOB.halcyra=['music','art','collect'];
SPTL.halcyra=['perc','magic'];
TELLH.halcyra=2;TELLSEE.halcyra='your dark blue eyes and slightly gray skin, and the candles that flicker blue near you';
SPAPP.halcyra={e:['deep dark blue','dark blue, like the sky after sunset'],s:['pale with a soft gray tone']};
SPPERS.halcyra=['calm','kind','dreamy'];
const hcn=()=>!!(mg()&&mg().sp==='halcyra');const hck=()=>hcn()&&mg().known;
Object.defineProperty(SP.halcyra,'reveal',{get(){return R(['You sit with a dying old neighbor, holding her hand, and something in you opens like a door.','A candle flickers blue in front of you and does not go back to normal. Neither do you.'])+' Your skin turns gray. Your eyes go deep dark blue. A halo of cold blue fire lights up around your head, and your body fades away near the bottom, like mist. You are not scared. It feels like you have always been this.'}});
// ---- weakness: spring (full of life) drains energy once known
{const _bs=beginSeason;beginSeason=function(){const r=_bs.apply(this,arguments);try{if(hck()&&st.season===0&&!st.yearly){st.energy=Math.max(1,st.energy-1);if(st.sc&&st.sc.t)st.sc.t.push('Spring is bursting with new life everywhere. It is beautiful, and it is too much. You have less energy this '+per()+'.')}}catch(e){}return r}}
// ---- powers
{const _ma=magicActs;magicActs=function(){const o=_ma();if(hck())o.push({t:'Your '+HCN+' gifts',s:'Souls, ghosts and blue fire',a:'hcMenu'});return o}}
const hcOnce=k=>{const id='hc'+k+st.year+'_'+(st.yearly?'y':st.season);if(st.done[id])return 0;st.done[id]=1;return 1};
A.hcMenu=function(){const m=mg();scene('Your '+HCN+' gifts',['The blue fire inside you burns quietly. Everything living has a glow, if you look.'],[
 {t:'Soul sight',s:'See how much life people have left',a:'hcGo',d:'see'},{t:'Guide the departed',s:'Help a lost ghost move on',a:'hcGo',d:'guide'},
 {t:"Death's door",s:'Pull someone back from the edge. Costs a lot',a:'hcDoor'},{t:'Fade',s:'Go see-through from the feet up',a:'hcGo',d:'fade'},
 {t:'Blue flame',s:'Cold fire that never burns',a:'hcGo',d:'flame'},{t:'Back',s:'',a:'next'}])};
A.hcGo=function(d){const t=[],tl=(k,v)=>{if(typeof tlUp==='function')tlUp(k,v)};st.energy=Math.max(0,st.energy-1);
 if(d==='see'){tl('perc',2);if(!hcOnce('see')){t.push('You have already looked this '+per()+'. Looking too long at souls makes your head ache.')}else{const ks=known().slice(0,8);const n=R(ks);
   if(!n)t.push('You look around, and every glow you see is bright and steady.');
   else{const age=typeof npcAge==='function'?npcAge(n):30;
    if(age>=70||pr(.2)){t.push(`${n.first||n.n}'s glow is dimmer than it should be. You go and visit, and you make sure they see a doctor. They are glad you came.`);fbump(n,6);if(pr(.4)){const h=typeof hn==='function'&&hn();if(h&&!h.spot){h.spot=1;t.push('On the way home, you notice one glow that is hard and cold and always a little too close behind you. Someone is following you.')}}}
    else t.push(`${n.first||n.n}'s glow is bright and warm. They have a long life ahead of them. You smile without meaning to.`)}}}
 if(d==='guide'){tl('magic',2);const gs=(st.p.ghosts||[]).filter(g=>!g.gone);
  if(gs.length&&pr(.5)){const g=R(gs);g.gone=1;bump('happy',5);t.push(`${g.n} has been around for a long time. You sit with them, listen to the last thing they want to say, and then show them the way. They smile and fade into soft blue light.`)}
  else if(pr(.7)){bump('happy',4);heat(-2);t.push(R(['You find a lost ghost in an old house, a little girl looking for her mother. You take her hand and show her the way. She is not lost anymore.','An old sailor\'s ghost has been waiting at the docks for a hundred years. You tell him the ship is not coming back, gently. He nods, and lets you guide him on.','A ghost in the school hallway keeps asking what time it is. You sit with him until he is ready, and then you show him the way home.']))}
  else t.push('You look for lost souls tonight, but everything is quiet. Everyone here has already found their way.')}
 if(d==='fade'){tl('stealth',2);if(pr(.15)){heat(3);t.push('You fade from the feet up, but a little kid sees your legs disappear and screams. You hurry away.')}else{heat(-5);t.push('You fade from the feet up until you are barely a shimmer. People walk right past you, and one shivers without knowing why.')}}
 if(d==='flame'){tl('magic',1);if(pr(.12)){heat(4);t.push('You light a little blue flame in your hand, and someone across the street sees it. They will be talking about that for weeks.')}else{heat(-3);t.push(R(['You hold up a flame of cold blue fire in the dark. It lights the whole alley, and whoever was following you runs away.','Your blue fire fills the dark room. It does not burn anything, but nobody wants to stay near it.','The power goes out, and you light a cold blue flame so your little cousin is not scared. She thinks it is the prettiest thing she has ever seen.']))}}
 afterAct('Your '+HCN+' gifts',t)};
A.hcDoor=function(){const p=st.p,m=mg();if(p.hcDoorY&&st.year-p.hcDoorY<3)return afterAct("Death's door",['You can feel that you are not ready to do this again yet. It takes years to recover.']);
 const ks=known().filter(n=>n.meter>=40).slice(0,6);if(!ks.length)return afterAct("Death's door",['Nobody close to you is near the edge right now.']);
 scene("Death's door",['You can only do this once every few years, and it costs you some of your own long life. Who do you watch over?'],ks.map(n=>({t:n.first||n.n,s:'Friendship '+Math.round(n.meter),a:'hcDoorGo',d:n.id})).concat([{t:'Back',s:'Not now',a:'hcMenu'}]))};
A.hcDoorGo=function(id){const p=st.p,m=mg(),n=npc(id);p.hcDoorY=st.year;st.energy=0;m.lifeMod=(m.lifeMod||0)-3;n.hcSafe=st.year+10;fbump(n,10);heat(3);
 afterAct("Death's door",[`That winter, ${n.first||n.n} gets very sick, and one night their glow almost goes out. You sit by them and hold on. You stand at the door with them and gently turn them around. By morning, they are breathing easy.`,'You are exhausted for weeks, and you can feel that your own life is a little shorter now. It was worth it.'])};
// ---- events
const HCEV=[
{id:'hc_life',w:3,ages:[3,99999],era:SBERAS,ok:()=>hcn()&&st.p.hcLY!==st.year,h:'Too much life',
 t:()=>{st.p.hcLY=st.year;return[R(['A huge, loud birthday party with dozens of kids running everywhere.','A visit to see a brand-new baby cousin.','A spring festival in a garden full of flowers, bees and people.'])+' It is all so alive and bright that it feels like staring into the sun.']},
 c:()=>[['Step outside for a bit','Find somewhere quiet',()=>['You slip away and sit somewhere quiet until your head stops spinning. Someone asks if you are okay. You say you are just tired.']],['Stay and smile','Do not ruin it',()=>{st.energy=Math.max(0,st.energy-1);bump('health',-1);return['You stay and smile through it all. That night, you sleep for twelve hours.']}]]},
{id:'hc_candle',w:2,ages:[4,14],era:SBERAS,ok:()=>hcn()&&!mg().known&&st.p.hcCY!==st.year,h:'Blue candles',
 t:()=>{st.p.hcCY=st.year;const m=mg();m.clues=m.clues||[];if(!m.clues.includes('blue'))m.clues.push('blue');return['At a family dinner, you walk into the room and every candle flickers blue at once. Everyone goes quiet.']},
 c:()=>[['Laugh it off','"Spooky!"',()=>['You laugh and say "Spooky!" and everyone laughs too. Your grandmother keeps looking at you all night.']],['Leave the room','Quickly',()=>['You leave, and the candles go back to normal. You stand in the hall, heart pounding, wondering what is wrong with you.']]]},
{id:'hc_lost',w:2,ages:[13,99999],era:SBERAS,ok:()=>hck()&&st.p.hcGY!==st.year,h:'A lost soul',
 t:()=>{st.p.hcGY=st.year;return[R(['Walking home past the old graveyard, you see a woman in an old-fashioned dress, crying by a gate. Nobody else can see her.','A ghost of a young soldier stands at the crossroads, asking every passerby the way home. Nobody hears him but you.'])]},
 c:()=>[['Guide them on','Gently',()=>{bump('happy',5);if(typeof tlUp==='function')tlUp('magic',2);return['You stop, listen, and then show them the way. They fade into soft blue light, and the air feels lighter after.']}],['Not tonight','It is a lot',()=>['You keep walking. You will come back another day. You always do.']]]}];
EV.push(...HCEV);for(const e of HCEV)EVM[e.id]=e;
// ---- hunters, government, era reactions
SPH.halcyra={trap:'The hunters fill a room with flowers, birdsong and newborn lambs, so much life that you can barely stand.',want:'They plan to sell you to a rich old man who wants someone to keep him from dying.',esc:['Fade through the wall','Light the blue flame'],et:'You fade from the feet up until you are barely there, and slip through the gap under the door while your blue fire fills the room behind you.'};
SPG.halcyra={get w(){const e=st.p.era,fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'They ask if you would help in the hospitals, comforting people at the end.':'They want to know who is going to die before it happens.';return {anc:'The king wants you to keep him alive forever.',med:'The lord wants you to pull his sons back from the battlefield, again and again.',c19:'They want you to tell them who is sick before the doctors can.',c50:'They want to know if you can talk to dead spies.',mod:'They want to use your soul sight to find people.'}[e]||'They want your soul sight.'},job:'watching over important people for the government'};
for(const e of ['anc','med','c19','c50','mod'])ERAREACT[e]=ERAREACT[e]||{};
ERAREACT.anc.halcyra=()=>{heat(4);gov(3);return 'The tribe thinks you walk with the spirits of the dead. Some come to you to say goodbye to loved ones. Some will not look at you.'};
ERAREACT.med.halcyra=()=>{heat(9);gov(4);return 'The priests are split. Some call you an angel of mercy. Others say only the church should guide souls.'};
ERAREACT.c19.halcyra=()=>{heat(6);gov(5);return 'Every spiritualist parlor in the city wants you at their table.'};
ERAREACT.c50.halcyra=()=>{gov(8);return 'Men in gray suits ask if you could talk to a dead spy.'};
ERAREACT.mod.halcyra=()=>{gov(6);const fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?'People are amazed. Hospitals ask if you would sit with patients at the end.':'The government wants your soul sight on a watch list.';return 'Someone films candles turning blue around you. The comments say "ghost" and "fake" and "so pretty though".'};
HTRACE.halcyra='candle wax that burned blue';
HWEAK.halcyra='At the spring fair, surrounded by flowers and babies and noise, you go pale and have to sit down.';
SPSAVE.halcyra={d:'You see their glow flicker and reach them just in time',fire:'You light your own cold blue fire and walk through the flames, which part around it, and lead them out',hunter:'You fade from the feet up and slip them out through the wall',water:'You see their glow fading under the water and pull them up'};
TEACH.push({k:'souls',n:'Seren Lowlight',sp:'halcyra',pers:'kind',c:'Souls and passing',d:'A gentle, gray-skinned '+HCN+' with sad dark blue eyes, who teaches by candlelight and always seems to know when you are having a bad day.'});
let hcPre=null;
{const _mc=A.msClass;if(_mc)A.msClass=function(k){if(k==='souls'){const s=st.p.ms,mb=s.mentor===k?2:0;msGr(2+mb);if(typeof tlUp==='function'){tlUp('perc',1);tlUp('magic',1)}
  hcPre=[hck()?R(['Seren teaches you to look at a soul without staring. You get a headache anyway.','You light a cold blue flame and hold it for a whole minute. Seren smiles, a little sadly.']):R(['Seren teaches the class that ghosts are just people who lost their way.','Seren lights a candle, and it burns blue. "Do not be afraid of the end," she says. "Be kind before it."'])];return _mc(k)}
 return _mc(k)}}
{const _aa=afterAct;afterAct=function(h,t){if(hcPre){const x=hcPre;hcPre=null;t=x.concat(t||[])}return _aa(h,t)}}
const _govTestHC=govTest;govTest=function(){return hck()?'They bring in cages of songbirds and baskets of flowers to see how long you last':_govTestHC()};
if(typeof HKQ==='object')HKQ.halcyra=[['Your eyes are so dark blue. Like the sky right after sunset.','It is kind of pretty, honestly.'],['Why do the candles always flicker when you come in?','Weird, right?'],['Why do you always leave parties early?','Same, honestly.']];
if(typeof LIBB==='object')LIBB.push(
 {t:'The Ones Who Walk Beside',ty:'legend',e:'anc',f:'a story told at a funeral fire',sp:['halcyra'],k:'sp',x:'When a soul is lost, a gray-skinned one with a crown of blue fire comes to walk beside it. Their feet do not touch the ground, because they have no feet at all, only mist. They are not death. They are the friend who shows you the way.'},
 {t:'On the Blue-Crowned',ty:'hunter',e:'med',f:"a hunter's book bound in black",sp:['halcyra'],k:'sp',x:'Dark blue eyes and skin gray like ash. Candles burn blue when they pass. Their fire does not burn; do not fear it. They fade through walls. Take them in spring, in a crowded place full of life, and they grow weak and dizzy.'},
 {t:'Observations of a Subject Who Perceives Vitality',ty:'sci',e:'c19',f:"a doctor's private notes",sp:['halcyra'],k:'sp',x:'Subject correctly named which of ten patients would worsen, before any sign appeared. Candles near the subject burned blue. Subject became faint in the maternity ward and had to be removed.'},
 {t:HCN+': Guiding the Lost',ty:'hidden',e:'mod',f:'a gray book from the hidden market that smells faintly of candle smoke',sp:['halcyra'],k:'sp',x:'The '+HCN+' are calm, kind and a little sad. You can see the glow of life in others, guide lost ghosts on, fade from the feet up, and light a cold blue fire that never burns. Once every few years, you can pull someone back from death\'s door, but it costs you some of your own life. Places full of life, like spring gardens and new babies, will overwhelm you. Rest somewhere quiet.'},
 {t:'GRIM REAPERS ARE REAL',ty:'fake',e:'mod',f:'a scary late-night video',sp:['halcyra'],k:'sp',x:'Gray-skinned reapers come to take your soul when it is your time! (Not true. They do not take anyone anywhere they do not want to go, and they would rather sit with you and listen.)'},
 {t:'The Blue Lantern on the Hill',ty:'legend',e:'med',f:'a village tale',sp:['halcyra'],k:'era',x:'On the night the miller died, the whole village saw a blue light walk up the hill beside him, slow and kind. Nobody was afraid.'},
 {t:'Madame Lowe\'s Séance Parlor',ty:'fake',e:'c19',f:'a parlor advertisement',sp:['halcyra'],k:'era',x:'Speak to your dearly departed! Watch the candles turn BLUE! (Madame Lowe is a fraud. Her assistant, the quiet girl with the dark blue eyes, is not.)'},
 {t:'Project Lantern',ty:'sci',e:'c50',f:'a stamped government file',sp:['halcyra'],k:'era',x:'Subject can see the health of any person in the room. Subject faded through a locked door. Subject became weak and unwell in the nursery. Recommendation: do not assign to hospitals with maternity wards.'},
 {t:'Nurse With Blue Candles?? (Thread)',ty:'legend',e:'mod',f:'an online thread',sp:['halcyra'],k:'era',x:'"Every time she walks into my grandpa\'s room the candles go blue." "That\'s so creepy." "No, it was nice. He said he wasn\'t scared anymore."'},
 {t:'Mars Hospice Volunteer Program',ty:'hidden',e:'fut',fb:1,f:'a Bright Future colony newsletter',sp:['halcyra'],k:'era',x:'Our '+HCN+' volunteers will sit with anyone who needs company at the end. Please do not be alarmed by the blue candlelight.'}
);
// someone you pulled back from death's door is safe for 10 years (removed from the friend-death queue)
{const _ny=newYear;newYear=function(){const r=_ny.apply(this,arguments);try{const p=st.p;if(p&&p.fdQ)p.fdQ=p.fdQ.filter(q=>{const n=npc(q.id);return !(n&&n.hcSafe&&st.year<n.hcSafe)})}catch(e){}return r}}
