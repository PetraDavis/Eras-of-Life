// ===== NPC AGES GROW UP (fix 2026-12-16). Before this, an NPC's age was set once when you met them and never changed,
// so a hunter kid met at 9 stayed "9" forever and could never get a crush (crushes, notes, rivals and blackmail all need 11+).
// Now every NPC gets a year older each new year. Old saves: ages are repaired once from the "Met ..." journal line.
const npcAgeFix=()=>{const p=st.p;if(!p||p.npcAgeV)return;p.npcAgeV=1;
 // log is newest first, so keep overwriting to get the oldest (first) meeting
 const met={};for(const l of (st.log||[])){const m=/^Met (.+?) \(/.exec(l.t||'');if(m)met[m[1]]=l.a}
 const h=p.hn;
 for(const n of (st.npcs||[])){if(n.age==null||n.dead)continue;let d=null;
  if(met[n.n]!=null)d=st.age-met[n.n];else if(n.hunterKid&&h&&h.y!=null)d=st.year-h.y;
  if(d!=null&&d>0&&d<120){n.age+=d;if(n.aoff!=null)n.aoff=n.age-st.age}}};
{const _ny=newYear;newYear=function(){try{npcAgeFix();if(st.p)for(const n of (st.npcs||[]))if(n.age!=null&&!n.dead)n.age++}catch(e){}return _ny.apply(this,arguments)}}
{const _bs=beginSeason;beginSeason=function(){try{npcAgeFix()}catch(e){}return _bs.apply(this,arguments)}}
