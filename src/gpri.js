// ===== HUNTER + GOVERNMENT PRIORITY LISTS (Petra 2026-12-14). Hunters: Saela 1.2 added (Loluria 1.0). Government now has its own list:
// Veirora 1.5, Starborn 1.4, Loluria/Aracinia/Saela 1.3, Tempestari 1.2, Wechuge/Umbral 1.1, everyone else 1.0. Replaces the older per-species government multipliers.
HPRI.saela=1.2;
{const _h=heat;heat=function(v){if(v>0&&mg()&&mg().sp==='saela'&&mg().known)v=Math.round(v*1.2);return _h(v)}}
const GPRI={veirora:1.5,starborn:1.4,loluria:1.3,aracinia:1.3,saela:1.3,storm:1.2,wechuge:1.1,umbral:1.1,dryad:.6,angel:.6};
const GOLD={veirora:1.5,starborn:1.5,aracinia:1.5,wechuge:1.5,storm:1.3,dryad:.6,angel:.6,blank:1.2,calune:1.1,grinner:1.2,umbral:1.4};
{const _g=gov;gov=function(v){const m=mg();if(v>0&&m&&m.sp){const k=m.sp;v=v*(GPRI[k]||1)/(GOLD[k]||1)}return _g(v)}}
// Pystra (22nd species): hunters 1.2, government 1.2 (Petra to confirm)
HPRI.pystra=1.2;GPRI.pystra=1.2;
{const _h=heat;heat=function(v){if(v>0&&mg()&&mg().sp==='pystra'&&mg().known)v=Math.round(v*1.2);return _h(v)}}
// Prisani (Petra approved): hunters 1.1, government 1.2
HPRI.prisani=1.1;GPRI.prisani=1.2;
{const _h=heat;heat=function(v){if(v>0&&mg()&&mg().sp==='prisani'&&mg().known)v=Math.round(v*1.1);return _h(v)}}
// Slaemira (Petra approved): hunters 1.1, government 1.3
HPRI.slaemira=1.1;GPRI.slaemira=1.3;
{const _h=heat;heat=function(v){if(v>0&&mg()&&mg().sp==='slaemira'&&mg().known)v=Math.round(v*1.1);return _h(v)}}
// ---- special government text for Starborn and Aracinia (Petra 2026-12-15), plus Tempestari, and job lines for species that had none
{const eraW=o=>({get w(){const e=st.p.era,fut=typeof isFut==='function'&&isFut();if(fut)return typeof FB==='function'&&FB()?o.fb:o.fd;return o[e]||o.mod}});
 SPG.starborn=Object.assign(eraW({anc:'The king wants your stardust for his healers, and he wants to see you fly.',med:'The lord wants your stardust in his treasury, and a messenger who can fly over enemy walls.',c19:'They want your stardust for their medicine factories, and they want to know how a person can float.',c50:'They want your stardust for their labs, and they want to study how you fly for their rocket program.',mod:'A secret agency wants your stardust every season, and they film you flying to copy it for their aircraft.',fb:'They ask, very politely, if you would share some stardust for the hospitals, and help guide ships on star routes.',fd:'They want all your stardust, every season, and they want to make you a flying soldier.'}),{job:'making stardust and flying for the government'});
 SPG.aracinia=Object.assign(eraW({anc:'The king wants your silk for his armor and your venom for his arrows.',med:'The lord wants your silk woven into armor no sword can cut, and your venom for his weapons.',c19:'They want your silk for bulletproof cloth, and your venom tested in their labs.',c50:'They want your silk for armor and parachutes, and your venom studied as a secret weapon.',mod:'A secret lab wants your silk for body armor and your venom for medicine and weapons.',fb:'They ask if you would share some silk for the hospitals. Your venom could become a new medicine.',fd:'They want your silk every season for their armor, and they want your venom for their weapons.'}),{job:'spinning silk and giving venom for the government'});
 SPG.storm=SPG.storm||Object.assign(eraW({anc:'The king wants you to bring rain to his fields and storms to his enemies.',med:'The lord wants storms over his enemies\' castles.',c19:'They want you to make rain for the farms, and lightning for their machines.',c50:'They want to use your storms as a secret weapon.',mod:'A secret agency wants you to control the weather for them.',fb:'They ask if you would help bring rain to the dry Mars farms.',fd:'They want your lightning as a weapon.'}),{job:'controlling the weather for the government'});
 const J={calune:'seeing what others cannot, for the government',loluria:'letting them study your long sleep',saela:'growing breath berries and shaping ice for the government',pystra:'using your fire and forge-work for the government',prisani:'finding gems and shaping stone for the government',slaemira:'dreaming and reading the past for the government'};
 for(const k in J)if(SPG[k]&&!SPG[k].job)SPG[k].job=J[k]}
// Quamirii priority (Petra 2026-12-15): top of both lists, hunters 1.6, government 1.6 (Veirora stays 1.5)
HPRI.quamirii=1.6;GPRI.quamirii=1.6;
{const _h=heat;heat=function(v){if(v>0&&mg()&&mg().sp==='quamirii'&&mg().known)v=Math.round(v*1.6);return _h(v)}}
// Veirora no longer pushes feelings (Petra): the feelings treasure now belongs to Quamirii, and Veirora books drop the feeling lines
{const fx={"Living Treasures: The Veirora gift for feelings":["Living Treasures: The Quamirii gift for feelings",['quamirii'],"Of all the treasures, this is the one a truly ambitious person should want. A Quamirii can share a feeling with the people around it: calm, joy, courage or shame. And the people never know. They think the feeling was their own. Picture it. A riot that calms itself. A rival who suddenly loses his nerve. An army that finds its courage. A crowd at your speech, full of joy. Kings have wanted it, and governments still do. Warning, written in the margin by a later owner: You cannot own one. Watch a Quamirii and it is pinned, yes, but you cannot watch forever, and the moment you blink, it is gone."]};
 for(const b of LIBB){const f=fx[b.t];if(f){b.t=f[0];b.sp=f[1];b.x=f[2]}
  if(b.sp.includes('veirora')||b.sp.includes('*'))b.x=b.x.replace(' Do not let them push fear at you.','').replace(' Subject calmed a fight in the mess hall without a word.','').replace(' Push feelings gently, and not too often, or people will notice.','').replace('Veirora friends: when the rebels rise, help keep people calm and brave.','Veirora friends: when the rebels rise, light the way.')}}
// Petra 2026-12-15: Living Treasures only lists things the game really lets you make/use. Drop Pystra forge-work + Prisani gems; Slaemira entry = the Slaemira's own gift.
{for(let i=LIBB.length-1;i>=0;i--){const b=LIBB[i];if(b.k==='tr'&&(b.t==='Living Treasures: Pystra forge-work'||b.t==='Living Treasures: Prisani gems'))LIBB.splice(i,1);else if(b.k==='tr'&&b.t==='Living Treasures: A Slaemira dream journal'){b.t='Living Treasures: The Slaemira gift for future dreams';b.x='Befriend a Slaemira, and you may learn what is coming. They dream the future, walk in the dreams of people they know, and see the past of any old thing or place they touch. Picture it. A general who knows where the enemy will march. A merchant who knows which ship will sink. A queen who knows who will betray her. Kings have wanted one at court, and governments still do. Warning, written in the margin by a later owner: The dreams are only hints, and now and then they are wrong. A tired Slaemira\'s gifts go wild. And no one can make a Slaemira dream on command. They dream what they dream.'}}}

// Ekoni (Petra 2026-12-16, proposed): hunters 1.2, government 1.4. Dacika: hunters 1.3, government 1.1.
HPRI.ekoni=1.2;GPRI.ekoni=1.4;HPRI.dacika=1.3;GPRI.dacika=1.1;
{const _h=heat;heat=function(v){const m=mg();if(v>0&&m&&m.known&&(m.sp==='ekoni'||m.sp==='dacika'))v=Math.round(v*(m.sp==='ekoni'?1.2:1.3));return _h(v)}}
{const J={ekoni:'spying through walls and wearing other faces for the government',dacika:'spying from the shadows for the government'};for(const k in J)if(SPG[k]&&!SPG[k].job)SPG[k].job=J[k]}
// Halcyra (my picks, ask Petra): hunters 1.2, government 1.3
HPRI.halcyra=1.2;GPRI.halcyra=1.3;
{const _h=heat;heat=function(v){const m=mg();if(v>0&&m&&m.known&&m.sp==='halcyra')v=Math.round(v*1.2);return _h(v)}}
// Petra 2026-12-16: Quamirii were hunted less than their 1.6 priority. Their seasonal tell slips were the weakest (1),
// so hunters rarely picked up the trail. Now 3 (like Veirora; x1.6 heat makes them the top). Hunter arrivals also scale with priority.
TELLH.quamirii=3;
for(const id of ['h_arrive','h_young','h_early']){const e=EVM[id];if(!e)continue;const d=Object.getOwnPropertyDescriptor(e,'w');const base=d&&d.get?d.get:(()=>d?d.value:1);
 Object.defineProperty(e,'w',{get(){const w=base.call(e);return typeof hpri==='function'?w*hpri():w},configurable:true})}
