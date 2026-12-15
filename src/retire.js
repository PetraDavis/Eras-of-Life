// ===== RETIRED SPECIES (Petra 2026-12-15): Grinners, Felisari, Dryad, Half-giant.
// They stay in SP so old saves and NPCs keep working, but they are removed from SPK, so no new ones are born,
// met, offered by fae deals or the Rite, rolled in the quiz, or taught at magic school. Their books are hidden.
var SPGONE=['grinner','felisari','dryad','giant'];
for(const k of SPGONE){const i=SPK.indexOf(k);if(i>=0)SPK.splice(i,1)}
var TEACHGONE=[];for(let i=TEACH.length-1;i>=0;i--)if(SPGONE.includes(TEACH[i].sp))TEACHGONE.push(...TEACH.splice(i,1));
{const L=LIBB;for(let i=L.length-1;i>=0;i--){const b=L[i];if(b.sp.includes('*'))continue;const left=b.sp.filter(x=>!SPGONE.includes(x));if(!left.length)L.splice(i,1);else b.sp=left}
 const fix={"Hunting tips thread (pinned)":"Sea folk: check who smells like the ocean in a landlocked town. Check the pool cameras for faint scales. And watch who always finds an excuse to go swimming.",
 "Brother Aldous's Secret Bestiary":"The spider-dragon in our cellar was gentle and spun silk for the altar cloths. She asked for nothing but a quiet corner and a little warmth. I hid this book so the bishop would never find her.",
 "A Lady Naturalist's Unpublished Notebook":"My nephew gives everyone little shocks and loves thunderstorms. When he is upset, the sky goes gray over the garden. I shall never publish this. He is my family, not my specimen.",
 "Mars Medical Bay, Case Notes":"The merfolk patient weakens fast in the dry Martian air and needs the reservoir every few days. The Tempestari patient is miserable in the sealed domes; there is no wind on Mars."};
 for(const b of L)if(fix[b.t])b.x=fix[b.t]}
// an old save whose mentor or classes were with a retired teacher keeps that teacher
{const _r=render;render=function(){try{const s=st.p&&st.p.ms;if(s)for(const t of TEACHGONE)if((s.mentor===t.k||(s.tc&&s.tc[t.k]))&&!TEACH.includes(t))TEACH.push(t)}catch(e){}return _r.apply(this,arguments)}}
