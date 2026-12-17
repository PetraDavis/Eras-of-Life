// ===== HUNTER PRIORITY (Petra 2026-12-13): the higher your species is on the hunters' list, the more (and sneakier) young hunters, families next door, two at once, and teachers who hunt.
const HPRI={veirora:1.5,wechuge:1.4,aracinia:1.4,umbral:1.3,grinner:1.1};
const hpri=()=>{const m=mg();return m&&m.sp?(HPRI[m.sp]||1):1};
const hpTop=()=>hpri()>=1.3;
const hpHeatF=()=>{const m=mg();return 1+Math.min(1,((m&&m.heat)||0)/60)};
// more hunter kids: priority x hidden hunter danger
for(const id of ['h_young','h_famkid','h_practice']){const e=EVM[id];if(!e)continue;const d=Object.getOwnPropertyDescriptor(e,'w'),b=d&&d.get?d.get:(v=>()=>v)(e.w);Object.defineProperty(e,'w',{get(){return b.call(e)*hpri()*hpHeatF()},set(v){},configurable:true})}
// top-priority kids are better trained (sneakier: harder to spot)
{const _hn=hNew;hNew=function(young){const h=_hn.apply(this,arguments);if(young&&hpTop())h.pro=1;return h}}
{const _bs=beginSeason;beginSeason=function(){const h0=typeof hn==='function'&&hn();const was=h0?h0.spot:1;const r=_bs.apply(this,arguments);const h=typeof hn==='function'&&hn();
 if(h&&h===h0&&h.pro&&!was&&h.spot&&!h.clicked&&pr(.45)&&st.sc&&Array.isArray(st.sc.t)){const i=st.sc.t.findIndex(x=>typeof x==='string'&&/^You notice something\./.test(x));if(i>=0){st.sc.t.splice(i,1);h.spot=0}}return r}}
// teachers who hunt: adult hunters arriving while you are in school are more often a teacher, by priority
{const _hr=hRole;hRole=function(){const r=_hr.apply(this,arguments);const p=st.p;if(!st.adult&&st.age>=6&&st.age<=17&&p&&p.mg&&p.mg.sp){const ch={1:.08,1.1:.12,1.3:.25,1.4:.3,1.5:.35}[hpri()]||.08;if(pr(ch))return {anc:'woman who teaches the children',med:'teacher at the abbey school',c19:'new schoolmaster'}[p.era]||'new teacher'}return r}}
const hTeachSolo=()=>{const h=hn();return !!(h&&h.id==null&&!h.kidId&&/teacher|schoolmaster|teaches the children|abbey school/i.test(h.role||''))};
if(EVM.h_tclass){const tc=EVM.h_tclass;const e={id:'h_tsolo',w:6,ages:[6,17],era:SBERAS,ok:()=>{const p=st.p,h=hn();return !!(hTeachSolo()&&!st.gc&&!p.jailT&&p.mg&&p.mg.sp&&h.tcY!==st.year)},h:'In class',t:tc.t,c:tc.c};EV.push(e);EVM[e.id]=e}
// families next door (top species)
if(EVM.h_famkid){const fk=EVM.h_famkid;const e={id:'h_nextdoor',w:3,ages:[6,16],era:SBERAS,ok:()=>hpTop()&&hkOk()&&!st.done['hnd'+Math.floor(st.year/5)],h:'New neighbors',
 t:()=>{st.done['hnd'+Math.floor(st.year/5)]=1;const h=hNew(1);h.train=1;h.role='kid next door';const n=hKid();n.near=1;
  return[`A new family moves into the house right next door. Their kid, ${n.first}, is your age, and waves at you from the window the very first night.`,`${cap(P(n).s)} is ${PERS[n.pers]}. ${cap(P(n).p)} parents are friendly, and always seem to be outside when you come home.`]},c:fk.c};EV.push(e);EVM[e.id]=e}
// two hunter kids at once (top species): a second trainee working with the first
const hk2=()=>{const p=st.p;return p&&p.hk2!=null?npc(p.hk2):null};
{const e={id:'h_second',w:3,ages:[8,17],era:SBERAS,ok:()=>{const h=hn(),k=typeof hkAny==='function'&&hkAny();return !!(hpTop()&&h&&k&&!k.dead&&!st.p.hk2&&!st.gc&&!st.done['hs2'+Math.floor(st.year/4)])},h:'Another new kid',
 t:()=>{st.done['hs2'+Math.floor(st.year/4)]=1;const k=hkAny();const n=makeNPC('school');n.age=st.age+ri(-1,1);n.hunterKid=1;n.hf=1;n.hk2=1;meetNPC(n,15,true);st.p.hk2=n.id;
  return[`Another new kid, ${n.first}, joins your class. ${cap(P(n).s)} is ${PERS[n.pers]}, and sits right behind you.`,`Funny thing: ${n.first} and ${k.first} act like they have never met. But you could swear you saw them walking home together.`]},
 c:()=>{const n=hk2();return[['Be friendly','The more the merrier',()=>{if(n)fbump(n,5);return[`${n?n.first:'The new kid'} is fun to be around, and very, very curious about you.`]}],['Keep an eye on them','Something does not add up',()=>{if(n)fbump(n,-2);if(n&&pr(.25+(typeof TL==='function'?TL('perc'):0)/150)){n.hk2seen=1;return[`You catch ${n.first} passing a folded note to the other new kid. They are definitely working together.`]}return['You watch them, but they are careful. Too careful.']}]]}};EV.push(e);EVM[e.id]=e}
// the second kid quietly adds to hunter danger and asks questions too
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);const n=hk2();if(n&&!n.dead&&!n.hally&&st.age<19){const m=mg();if(m&&typeof hQ==='function')hQ(()=>heat(2));else if(m)m.heat=cl((m.heat||0)+2)}else if(st.p&&st.p.hk2!=null&&(!n||n.dead||st.age>=19))st.p.hk2=null}}
// when the main hunter is spotted, you may realize the second one too
{const _bs=beginSeason;beginSeason=function(){const r=_bs.apply(this,arguments);const h=typeof hn==='function'&&hn(),n=hk2();if(h&&h.spot&&n&&!n.hk2seen&&pr(.3)&&st.sc&&Array.isArray(st.sc.t)){n.hk2seen=1;st.sc.t.push(`Now that you know what to look for, you notice ${n.first} does it too: the careful questions, the little notebook. There are two of them.`)}return r}}
// Calune second sight and Grinner soul reading already recognise any n.hunterKid
// Petra 2026-12-14: hunter kids always stay in your life until 18 (unless YOU move away)
{const hkKeep=()=>{const p=st&&st.p;if(!p||!st.npcs)return;for(const k of st.npcs){if(!k.hunterKid||k.dead)continue;if(k.hTown==null)k.hTown=p.town;
  if(k.hgone)continue;if(k.far&&npcAge(k)<18&&!k.thinkDead){if(p.town===k.hTown){k.far=0;k.hstay=1}else k.hgone=1}else if(!k.far)k.hTown=p.town}};
 const _r=render;render=function(){try{hkKeep()}catch(e){}return _r.apply(this,arguments)}}
// Petra 2026-12-16: when a hunter family moves away, all their kids (main kid, siblings, the 2nd kid) really leave.
// Kids are tagged with their family's year (k.hnY). A kid whose family is gone moves away for good, unless they chose your side.
{const hkFam=()=>{const p=st&&st.p;if(!p||!st.npcs)return;const h=p.hn;
  if(h){const mine=[typeof hkAny==='function'&&hkAny(),p.hk2!=null&&npc(p.hk2),p.hsibId!=null&&npc(p.hsibId)].filter(Boolean);for(const k of mine)if(k.hunterKid&&k.hnY==null)k.hnY=h.y}
  for(const k of st.npcs){if(!k.hunterKid||k.dead||k.hally||k.hleft||k.hmoved)continue;
   if(p.partner===k.id||p.date===k.id)continue;
   if(!h||k.hnY!==h.y){k.hmoved=1;k.hgone=1;k.far=1;if(p.hk2===k.id)p.hk2=null}}};
 const _r=render;render=function(){try{hkFam()}catch(e){}return _r.apply(this,arguments)}}
