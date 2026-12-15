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
