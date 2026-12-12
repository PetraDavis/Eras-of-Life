// ===== MOVING AS A REAL FRESH START. Old friends get n.far=1 (a "Far away" list). Letters/calls slow the fading.
function farify(keepBest){const p=st.p,bf=bestFriend(),t=[];p.home0=p.home0||{town:p.town,cn:p.cn};const from=p.town;let n0=0;
 for(const n of st.npcs){if(!n.met||n.dead||n.far)continue;if(st.adult&&n.id===p.partner&&p.rs)continue;n.far=1;n.farFrom=from;n0++;
  if(n.id===p.date){p.date=null;n.rom=0;log(`Said goodbye to ${n.n} when you moved.`);t.push(`Saying goodbye to ${n.first} is the hardest part. You both know it cannot last from so far away.`)}
  if(n.id===p.crush)p.crush=null;if(p.adm&&p.adm.id===n.id)p.adm=null}
 if(bf){bf.pen=keepBest||st.adult?1:0;t.unshift(keepBest||st.adult?`${bf.first} hugs you goodbye. "Promise you will write?" You promise.`:`You wave goodbye to ${bf.first} from the ${{anc:'cart',med:'cart',c19:'wagon',c50:'back seat of the car',mod:'car window'}[p.era]}. You wonder if you will ever see ${P(bf).o} again.`)}
 if(n0)log(`Left ${n0} friends behind in ${from}.`);p.newPlace=1;return t}
const farList=()=>st.npcs.filter(n=>n.far&&!n.dead&&!n.lost&&!n.thinkDead&&!(n.riv>=30));
const KEEPW=()=>({anc:'Send messages with travelers',med:'Write letters to old friends',c19:'Write letters to old friends',c50:'Write letters and call old friends',mod:'Call and text old friends'}[st.p.era]);
// kid moves (family decides)
A.moveTown=function(keep){const p=st.p,t=farify(keep);p.town=st.nt;log(`Moved to ${p.town}.`);if(keep)bump('fam',2);else bump('happy',3);
 return[...t,keep?'Some friendships will last the distance, and some will fade.':'You decide to see it as an adventure.',`Your new home is in ${p.town}. New streets, new ${inSchool()?schoolWord():'neighbors'}, new everything. For a while, you are the new kid.`]};
// adult moves
const _moveToM=A.moveTo;
A.moveTo=function(d){const t=farify(true);_moveToM.call(this,d);if(st.sc&&st.sc.t)st.sc.t.splice(1,0,...t)};
// keeping in touch
const _actListM=actList;
actList=function(){const o=_actListM(),p=st.p;if(p.jailT>0||st.age<6)return o;const f=farList();if(f.length&&p.kept!==st.year){const i=o.findIndex(x=>x.a==='do'&&x.d==='rest');o.splice(i<0?o.length:i,0,{t:KEEPW(),s:`Keep in touch with ${f.length} far-away friend${f.length>1?'s':''}`,a:'keepTouch'})}return o};
A.keepTouch=function(){const p=st.p,f=farList(),t=[];st.energy--;p.kept=st.year;const n=R(f);bump('happy',2);
 t.push(p.era==='mod'?`You catch up with your old friends. ${n.first} sends you a silly photo that makes you laugh out loud.`:p.era==='c50'?`You spend an hour on the phone with ${n.first}, and write a few letters to the others.`:`You write long letters. Weeks later, a reply arrives from ${n.first}, full of news from ${n.farFrom}.`,'It will not make you closer, but it keeps the friendships from fading this year.');
 afterAct('Keeping in touch',t)};
// yearly fading
const _nyM=newYear;
newYear=function(){_nyM.apply(this,arguments);const p=st.p;if(!p||st.dead)return;for(const n of st.npcs){if(!n.far||n.dead||n.lost)continue;if(p.kept===st.year-1)continue;n.meter=cl(n.meter-(n.pen?4:8));if(n.meter<=2){n.lost=1;log(`Lost touch with ${n.n}.`)}}};
// first day in the new place
const _bsM=beginSeason;
beginSeason=function(){_bsM();const p=st.p;if(!p||!p.newPlace||p.jailT>0)return;p.newPlace=0;const kind=inSchool()&&!st.adult?'school':st.adult&&job()?'work':'neighbor';const n=makeNPC(kind==='work'?'neighbor':kind);if(kind==='work')n.kind='work';n.age=st.adult?st.age+ri(-6,6):st.age;
 const lead={school:`Your first day at your new ${schoolWord()} in ${p.town}. Everyone already has friends. You stand there holding your things, not sure where to go.`,work:`Your first days in ${p.town}. You do not know a single person here, and it feels lonely.`,neighbor:`Your first days in ${p.town}. You do not know a single person here, and it feels lonely.`}[kind];
 const rel=REL[p.rel].p?` You find a ${REL[p.rel].p} nearby, but the faces are all new.`:'';meetScene(n,[lead+rel,'Then someone comes over.'],'menu')};
// Far away panel
function farPanel(){const L=farList();const lost=st.npcs.filter(n=>n.far&&n.lost&&!n.dead).length;if(!L.length&&!lost)return'';
 return `<section class="card panel"><h3>Far away</h3>${L.length?`<ul class="ppl">${L.map(n=>`<li><span class="n">${esc(n.n)}</span> <span class="s">${esc(meterLabel(n.meter))}</span><div class="s">Back in ${esc(n.farFrom||'your old town')}${n.pen?', you promised to write':''}</div></li>`).join('')}</ul>`:''}${lost?`<p class="s">Lost touch with ${lost} old friend${lost>1?'s':''}.</p>`:''}</section>`}
// trips home and chance reunions
const _tripMenuM=A.tripMenu;
A.tripMenu=function(){_tripMenuM();const p=st.p,h=p.home0;if(h&&(h.town!==p.town||h.cn!==p.cn)&&st.sc){const c=h.cn===p.cn?4:12;st.sc.c.splice(st.sc.c.length-1,0,{t:`Visit your hometown, ${h.town}`,s:`${c} coins${p.coins<c?', not enough yet':''}`,a:p.coins>=c?'tripHome':'tripMenu'})}};
A.tripHome=function(){const p=st.p,h=p.home0,c=h.cn===p.cn?4:12;st.energy--;bump('coins',-c);bump('happy',6);const f=st.npcs.filter(n=>n.far&&!n.dead&&!n.thinkDead&&n.farFrom===h.town&&!(n.riv>=30));const t=[`You go back to ${h.town}. The streets look smaller than you remember.`];
 if(f.length){for(const n of f){n.meter=cl(n.meter+12);n.lost=0}const b=f.sort((a,b)=>b.meter-a.meter)[0];t.push(`You find ${b.n}, and it is like no time has passed at all. You talk until it gets dark.`,f.length>1?`You catch up with ${f.length-1} other old friend${f.length>2?'s':''} too.`:'')}else t.push('Nobody you knew is still around. But it is good to see the old places.');
 afterAct('Going home',t)};
const MVE=[
{id:'mv_reunion',w:2,once:0,ages:[10,90],ctx:()=>{const L=farList().filter(n=>n.meter>=8);return L.length?{f:R(L).id}:null},h:c=>`A familiar face`,t:c=>{const n=npc(c.f);return[`You cannot believe it. ${n.n}, your old friend from ${n.farFrom}, is ${R(['passing through town','visiting family nearby','standing right there in the market'])}!`]},
 c:c=>{const n=npc(c.f);return[['Catch up for hours','So much to talk about',()=>{n.meter=cl(n.meter+15);bump('happy',7);return[`You talk about everything that has happened. Before ${n.first} leaves, you promise to keep in touch for real this time.`]}],['Say a quick hello','It has been a long time',()=>{n.meter=cl(n.meter+4);return['It is a little awkward. You have both changed so much.']}]]}},
{id:'mv_flee',w:1,once:1,era:['anc','med','c19'],ages:[5,60],ok:()=>!st.p.royal&&!st.p.jailT&&cty().t.length>1,h:()=>({anc:'Your family must leave',med:'Your family must leave',c19:'Hard times'})[st.p.era],
 t:()=>{const p=st.p,why=R({anc:['a war is coming','the river flooded the fields','the harvest failed for the third year'],med:['an army is marching toward town','sickness is spreading through town','the harvest failed and there is no food'],c19:['the factory closed and there is no work','a great fire burned half the town','the crops failed in a drought']}[p.era]);st.nt=R(cty().t.filter(x=>x!==p.town));return[`Terrible news: ${why}. ${st.adult?'You':'Your family'} must leave ${p.town} and start over in ${st.nt}.`]},
 c:()=>[['Say goodbye to everyone','Tell them you will write',()=>A.moveTown(1)],['Leave quickly','No time for goodbyes',()=>A.moveTown(0)]]}
];
EV.push(...MVE);for(const e of MVE)EVM[e.id]=e;
