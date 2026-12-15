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
