// ===== TALENTS (separate from hobbies): grow by using them in scenes. p.tl = {key: xp 0-100}. Loads after mschool.js.
const TLN={stealth:'Stealth',charm:'Charm',lie:'Lying',str:'Strength',smart:'Smarts',perc:'Perception',surv:'Survival',lead:'Leadership',magic:'Magic control'};
const TLD={stealth:'Sneaking, hiding and moving quietly',charm:'Talking your way in or out of things',lie:'Keeping secrets and fooling people',str:'Fights, hard jobs and sports',smart:'Tests, puzzles and figuring things out',perc:'Noticing clues, liars and fake friends',surv:'Finding food, the wild and hard times',lead:'Groups, clubs and being in charge',magic:'Using your powers without getting caught'};
const SPTL={elf:['perc','smart'],fae:['charm','lie'],dwarf:['str','surv'],vampire:['stealth','charm'],merfolk:['surv','perc'],giant:['str','lead'],dryad:['surv','stealth'],demon:['lie','lead'],angel:['charm','lead'],wechuge:['surv','stealth'],aracinia:['stealth','smart']};
const tlLv=v=>v>=70?'Master':v>=45?'Expert':v>=25?'Skilled':v>=10?'Getting good':'Beginner';
function tlInit(){const p=st.p;if(!p)return null;if(!p.tl){p.tl={};for(const k of Object.keys(TLN))p.tl[k]=0;p.tl.smart=Math.round(Math.max(0,p.stats.smarts-50)/5)}const m=mg();if(m&&m.sp&&p.tlSp!==m.sp){p.tlSp=m.sp;for(const k of SPTL[m.sp]||[])p.tl[k]=Math.min(100,p.tl[k]+15);p.tl.magic=Math.max(p.tl.magic,10)}else if(m&&Object.keys(m.gifts||{}).length&&!p.tl.magic)p.tl.magic=5;return p.tl}
const tlv=k=>{const t=tlInit();return t?t[k]||0:0};
function tlUp(k,v){const t=tlInit();if(!t||!v||st.age<5)return;if(k==='magic'&&!(spKnown()||hasGift()))return;const was=tlLv(t[k]);t[k]=Math.min(100,t[k]+v);const now=tlLv(t[k]);if(now!==was){D.push([`${TLN[k]}: ${now}`,true]);log(`Your ${TLN[k].toLowerCase()} reached ${now}.`)}}
// ---- growth hooks
const _bumpT=bump;
bump=function(k,n){_bumpT(k,n);if(!st.p||!n)return;if(k==='smarts'&&n>0&&pr(.35))tlUp('smart',1);if(k==='health'&&n<0&&tlv('surv')>=25){const back=Math.min(-n-1,tlv('surv')>=70?2:1);if(back>0){st.p.stats.health=cl(st.p.stats.health+back)}}};
const _rbumpT=rbump;
rbump=function(k,v){_rbumpT(k,v);if(v>0){if(k==='pop')tlUp(pr(.5)?'charm':'lead',1);if(k==='trouble')tlUp('stealth',1);if(k==='nice'&&pr(.3))tlUp('charm',1)}};
const _skillT=skill;
skill=function(k,v){const r=_skillT(k,v);if(v>0){if(['sport','fight'].includes(k))tlUp('str',1);if(['outdoor','garden','animal'].includes(k))tlUp('surv',1);if(['sci','games','words'].includes(k)&&pr(.5))tlUp('smart',1);if(k==='stage'&&pr(.5))tlUp('charm',1)}return r};
const _doT=A.do;
A.do=function(k){_doT(k);if(k==='explore'){tlUp('perc',1);tlUp('surv',1)}if(k==='work')tlUp('str',1);if(k==='school'||k==='learn')tlUp('smart',1)};
if(A.ado){const _adoT=A.ado;A.ado=function(k){_adoT(k);if(k==='gym')tlUp('str',2);if(k==='work')tlUp(pr(.5)?'lead':'smart',1);if(k==='out')tlUp('charm',1);if(k==='lect')tlUp('smart',1)}}
if(A.tdo){const _tdoT=A.tdo;A.tdo=function(k){_tdoT(k);if(k==='club')tlUp('lead',1);if(k==='study'||k==='class')tlUp('smart',1);if(k==='out')tlUp('charm',1);if(k==='trade')tlUp('str',1)}}
if(A.fv){const _fvT=A.fv;A.fv=function(d){_fvT(d);if(d&&(d.k==='comp'||d.k==='ask'))tlUp('charm',1);if(d&&d.k==='secret')tlUp('perc',1)}}
const _mgDoT=A.mgDo;A.mgDo=function(i){_mgDoT(i);tlUp('magic',i<0?3:2);if(i<0)tlUp('stealth',1)};
const _mgCastT=A.mgCast;A.mgCast=function(k){_mgCastT(k);tlUp('magic',2)};
if(A.msClass){const _msClassT=A.msClass;A.msClass=function(k){_msClassT(k);if(k==='powers'||k==='spirit')tlUp('magic',3);else if(k==='hunters'){tlUp('stealth',2);tlUp('magic',1)}else if(k==='history'||k==='potions')tlUp('smart',1);else if(k==='creatures')tlUp('surv',1);else if(k==='mates')tlUp('charm',1);else tlUp('magic',1)}}
// ---- talents matter
// stealth: sometimes avoid getting caught for mischief or skipping class
const _caughtT=caught;
caught=function(t){if(pr(tlv('stealth')/220)){t.push('Someone almost spots you, but you slip away without a sound. Your sneaking is getting really good.');tlUp('stealth',1);return}_caughtT(t)};
// magic control: lowers hunter danger from using powers
const _heatT=heat;
heat=function(v){if(v>0&&tlv('magic')>=10)v=Math.max(1,Math.round(v*(1-tlv('magic')/250)));_heatT(v)};
// perception: a feeling about fake friends
const _beginSeasonT=beginSeason;
beginSeason=function(){_beginSeasonT();if(!st.p||!st.sc||st.age<8)return;tlInit();const f=known().find(n=>n.fake&&!n.fakeK&&!n.tlFelt);if(f&&pr(.05+tlv('perc')/300)){f.tlFelt=1;tlUp('perc',2);st.sc.t.push(`Something about ${f.first} does not sit right with you lately. Little things ${P(f).s} says do not add up. You might want to keep an eye on ${P(f).o}.`)}};
// rare stat checks other scenes can use
window.__tl=k=>tlv(k);
// ---- panel
function tlPanel(){const t=tlInit();if(!t||st.age<5)return'';const keys=Object.keys(TLN).filter(k=>k!=='magic'||spKnown()||hasGift());
 return `<section class="card panel"><h3>Talents</h3><ul class="ppl">${keys.map(k=>`<li><span class="n">${esc(TLN[k])}</span> <span class="s">${esc(tlLv(t[k]))}</span><div class="s">${esc(TLD[k])}</div><div class="fm"><div class="bar"><i style="width:${t[k]}%"></i></div>${t[k]}</div></li>`).join('')}</ul><p class="empty">Talents grow when you use them. Hobbies are in their own list.</p></section>`}
const _sidePanelsT=sidePanels;
sidePanels=function(){const h=_sidePanelsT();const add=tlPanel();if(!add)return h;const mk='<section class="card panel"><h3>Your looks</h3>';return h.includes(mk)?h.replace(mk,()=>add+mk):h.replace('</aside>',()=>add+'</aside>')};
