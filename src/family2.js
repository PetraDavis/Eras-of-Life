// ===== FAMILY TREE, INHERITANCE, YOUR OWN WILL, SAVE SLOTS
// p.gp = grandparents [{n,side,g,age0(age when you were born),dead}], made the first time they are needed.
function gpMake(){const p=st.p;if(p.gp)return p.gp;const L=LIFE[p.era]||70,nm=g=>R(NAMES[p.nk][g==='girl'?'g':'b']);p.gp=[];
 for(const [side,par] of [['mother',p.mom],['father',p.dad]])for(const g of ['girl','boy']){const a0=(par.a||25)+ri(20,32);const now=a0+st.age;p.gp.push({n:nm(g),side,g,a0,dead:now>L+ri(-5,8)?1:0})}return p.gp}
const gpAge=x=>x.a0+st.age;
const _nyFA=newYear;newYear=function(){_nyFA.apply(this,arguments);const p=st.p;if(!p||st.dead)return;const L=LIFE[p.era]||70;
 for(const x of gpMake()){if(x.dead)continue;const a=gpAge(x);if(a>L-12&&pr(Math.min(.5,(a-(L-12))/30))){x.dead=1;log(`Your grand${x.g==='girl'?'mother':'father'} ${x.n} passed away at ${a}.`);bump('happy',-4);st.msg=st.msg||[];st.msg.push(`Sad news: your grand${x.g==='girl'?'mother':'father'} ${x.n} passed away at the age of ${a}.`);if(st.age>=16)inhQueue(`your grand${x.g==='girl'?'mother':'father'} ${x.n}`,'gp')}}
 for(const par of [p.mom,p.dad])if(par.dead&&!par.inhD){par.inhD=1;if(st.age>=16)inhQueue(par.n,'par')}};
// ---- inheritance
function inhQueue(who,k){const p=st.p;if(!p.inhOn)return;p.inhQ=p.inhQ||[];p.inhQ.push({who,k})}
const _rlFA=rollLife;rollLife=function(f){const p=_rlFA(f);p.inhOn=1;p.dif2=1;return p};
const HEIRL=()=>['a silver ring','an old sword','a pocket watch','a locket with a tiny painting inside','a carved wooden box','a quilt sewn by hand','a book of family recipes','a pearl necklace',...(typeof mg==='function'&&mg()&&mg().visits?['a stone that glows faintly in the dark']:[])];
const _bsFA=beginSeason;beginSeason=function(){_bsFA();const p=st.p;if(!p||!p.inhQ||!p.inhQ.length||p.jailT||!(st.sc&&(st.sc.hint||'').endsWith('Each activity uses 1.')))return;const q=p.inhQ.shift();const old=st.sc.t;evScene('in_will',q);st.sc.t.unshift(...old)};
const FA2EV=[
{id:'in_will',kind:'menu',once:0,h:'The will is read',
 t:c=>{const p=st.p,base={poor:2,working:5,comfortable:12,rich:40}[p.cls]||4,amt=Math.round(base*(c.k==='gp'?.6:1)*(0.6+Math.random()*.8));c.amt=Math.max(1,amt);c.it=R(HEIRL());c.sib=p.sibs.some(s=>!s.dead&&sAge(s)>=16)&&pr(.35);
  const w=typeof womOn==='function'&&womOn()&&c.k==='par'&&p.sibs.some(s=>s.g==='boy'&&!s.dead);if(w)c.amt=Math.max(1,Math.round(c.amt/3));
  return[`After the funeral, the family gathers to hear what ${c.who} left behind.`,`You receive ${c.amt} coins and ${c.it}.${w?' Your brother gets the rest, because that is how it is done.':''}`,...(c.sib?['But your siblings think the split is unfair, and voices start to rise.']:[])]},
 c:c=>{const p=st.p,take=()=>{bump('coins',c.amt);p.heir=p.heir||[];p.heir.push(c.it);log(`Inherited ${c.amt} coins and ${c.it} from ${c.who}.`)};
  if(c.sib)return[['Share it fairly','Keep the peace',()=>{c.amt=Math.max(1,Math.round(c.amt*.7));take();bump('fam',4);for(const s of p.sibs)s.bond=cl((s.bond??55)+5);return['You agree to share. Nobody is thrilled, but the family stays together.']}],
   ['Fight for your share','It is yours',()=>{take();bump('fam',-8);for(const s of p.sibs)s.bond=cl((s.bond??55)-12);return['You keep every coin. Your siblings do not speak to you for a long time.']}],
   ['Give your share away','Family matters more',()=>{p.heir=p.heir||[];p.heir.push(c.it);bump('fam',8);rbump('nice',2);for(const s of p.sibs)s.bond=cl((s.bond??55)+10);return[`You let your siblings have the money, and keep only ${c.it}. They are stunned, then grateful.`]}]];
  return[['Keep it safe','Remember them',()=>{take();return[`You keep ${c.it} somewhere special. Every time you see it, you think of ${c.who}.`]}],['Give the money to someone who needs it','In their memory',()=>{p.heir=p.heir||[];p.heir.push(c.it);rbump('nice',2);bump('happy',3);return[`You give the money away in ${c.who}'s name. You think they would have liked that.`]}]]}}];
EV.push(...FA2EV);for(const e of FA2EV)EVM[e.id]=e;
XSTATS.push(()=>{const h=st.p.heir;return h&&h.length?`<span>Heirlooms: <b>${h.length}</b></span>`:''});
// ---- write your own will (adults 40+)
const _aaFA=adultActs;adultActs=function(){const o=_aaFA(),p=st.p;if(p.jailT>0||st.age<40)return o;if(!p.willY||st.year-p.willY>=10)o.push({t:p.will?'Update your will':'Write your will',s:'Choose who gets what',a:'willW'});return o};
A.willW=function(){const p=st.p,c=[],kids=(p.kids||[]).filter(k=>!k.dead),n=partner();
 if(kids.length)c.push({t:'Split it between your children',s:'Fair and equal',a:'willW2',d:'kids'});if(n&&p.rs==='married')c.push({t:`Leave it to ${n.first}`,s:'Your partner',a:'willW2',d:'partner'});
 const sib=p.sibs.find(s=>!s.dead&&sAge(s)>=0);if(sib)c.push({t:`Leave it to ${sib.n}`,s:'Your sibling',a:'willW2',d:'sib'});const f=bestFriend();if(f)c.push({t:`Leave something special to ${f.first}`,s:'A true friend',a:'willW2',d:'friend'});
 c.push({t:'Give it to people in need',s:'Charity',a:'willW2',d:'charity'});c.push({t:'Back',s:'Not now',a:'menu'});
 scene('Your will',[`You have ${p.coins} coins${p.home?`, your home (${p.home.n})`:''}${p.heir&&p.heir.length?`, and family heirlooms: ${p.heir.join(', ')}`:''}. Who should get them one day?`],c)};
A.willW2=function(k){const p=st.p,n=partner(),sib=p.sibs.find(s=>!s.dead&&sAge(s)>=0),f=bestFriend(),kids=(p.kids||[]).filter(k=>!k.dead);st.energy--;p.willY=st.year;let t;
 if(k==='kids'){p.will=`split between ${kids.map(x=>x.n).join(', ')}`;bump('fam',4);t='You split everything fairly between your children.'}
 if(k==='partner'){p.will=n.n;fbump(n,4);t=`You leave everything to ${n.first}.`}
 if(k==='sib'){p.will=sib.n;sib.bond=cl((sib.bond??55)+8);t=`You leave everything to ${sib.n}.`}
 if(k==='friend'){p.will=`your family, with a special gift for ${f.n}`;fbump(f,8);t=`You leave your family most things, and something special for ${f.first}.`}
 if(k==='charity'){p.will='people in need';rbump('nice',5);t='You leave it all to help people who are struggling.'}
 const it=p.heir&&p.heir.length?R(p.heir):null;afterAct('Your will',[t,...(it&&kids.length?[`You decide ${R(kids).n} will get ${it}. It should stay in the family.`]:[]),'It feels good to have it settled.'])};
// ---- family tree screen
A.tree=function(){const p=st.p;if(!st.treeBack)st.treeBack=st.sc;const al=(a,d)=>d?'passed away':`age ${a}`;const L=[];
 const gp=gpMake();for(const side of ['mother','father']){const g=gp.filter(x=>x.side===side);L.push(`Grandparents on your ${side}'s side: ${g.map(x=>`${x.n} (${al(gpAge(x),x.dead)})`).join(' and ')}`)}
 L.push(`Parents: ${p.mom.n} (${al((p.mom.a||25)+st.age,p.mom.dead)}) and ${p.dad.n} (${al((p.dad.a||27)+st.age,p.dad.dead)})${p.divorced?', divorced':''}`);
 const sb=p.sibs.filter(s=>sAge(s)>=0);if(sb.length)L.push(`Brothers and sisters: ${sb.map(s=>`${s.n} (${al(sAge(s),s.dead)}${s.sp?`, married to ${s.sp}`:''}${s.kids?`, ${s.kids} kid${s.kids>1?'s':''}`:''})`).join('; ')}`);
 const sp=typeof spKnown==='function'&&spKnown()?`, ${mg().sp}`:'';const n=partner();L.push(`You: ${p.name} (age ${st.age}${sp})${n?`, ${p.rs==='married'?'married to':p.rs==='engaged'?'engaged to':'with'} ${n.n}`:''}`);
 const kids=p.kids||[];if(kids.length)L.push(`Children: ${kids.map(k=>`${k.n} (${al(st.age-k.b,k.dead)}${k.sp?`, ${k.sp}`:''})`).join('; ')}`);
 if(p.grand)L.push(`Grandchildren: ${p.grand}`);if(p.pet)L.push(`And ${p.pet.n} the ${p.pet.k}, of course.`);if(p.petsGone&&p.petsGone.length)L.push(`Pets you remember: ${p.petsGone.join(', ')}`);
 scene('Family tree',L,[{t:'Back',s:'Return to your life',a:'treeBack'}])};
A.treeBack=function(){if(st.treeBack){st.sc=st.treeBack;st.treeBack=null}else menu(['What next?'])};
const _spFA=sidePanels;sidePanels=function(){let h=_spFA();return h.replace(/(<h3>Family<\/h3>)/,`$1<div class="btns" style="margin-bottom:8px"><button class="ch" data-a="tree">See your family tree<small>Grandparents to grandkids</small></button></div>`)};
// ---- three save slots. The active life always lives in the normal save; other slots wait in their own keys.
const SLOTK=n=>`lifestory-slot-${n}`;const slotNow=()=>{if(typeof slotFix==='function')slotFix();return st.slotN||1};
function slotInfo(n){let s=null;if(n===slotNow())s=st;else{try{s=JSON.parse(localStorage.getItem(SLOTK(n))||'null')}catch(e){s=null}}if(!s||!s.p)return'Empty';const p=s.p;return`${p.name}, ${(ERAS[p.era]||{l:p.era}).l}, age ${s.age}${s.scr==='end'?', life over':''}`}
function slotGo(n){const cur=slotNow();if(n===cur)return;try{localStorage.setItem(SLOTK(cur),JSON.stringify(st))}catch(e){}let s=null;try{s=JSON.parse(localStorage.getItem(SLOTK(n))||'null');localStorage.removeItem(SLOTK(n))}catch(e){}
 st=s&&s.scr?s:{scr:'create',form:{name:'',g:'girl',era:'mod',cls:'comfortable'}};st.slotN=n;st.confirm=0}
A.slot1=()=>slotGo(1);A.slot2=()=>slotGo(2);A.slot3=()=>slotGo(3);
// Fix (Petra 2026-12-15): erasing a life in slot 2 or 3 used to drop st.slotN, so the game thought you were in slot 1 and the next switch wrote over slot 1. Keep the slot number when a life is erased.
const _nlSL=A.newlife;A.newlife=function(){const n=st.slotN;const r=_nlSL.apply(this,arguments);if(n&&st&&!st.slotN)st.slotN=n;return r};
// Repair for saves already hit by the bug: no slot number but slot 1 is waiting in its own key means this life is really in slot 2 or 3.
function slotFix(){try{if(st&&!st.slotN&&localStorage.getItem(SLOTK(1))){const f=[2,3].find(n=>!localStorage.getItem(SLOTK(n)));if(f)st.slotN=f}}catch(e){}}

const slotHTML=()=>`<section class="card panel"><h3>Save slots</h3><div class="btns">${[1,2,3].map(n=>`<button class="ch${n===slotNow()?' main':''}" data-a="slot${n}">Slot ${n}${n===slotNow()?' (playing)':''}<small>${esc(slotInfo(n))}</small></button>`).join('')}</div></section>`;
const _spSL=sidePanels;sidePanels=function(){let h=_spSL();return h.replace(/(<section class="card panel"><h3>Start over<\/h3>)/,`${slotHTML()}$1`)};
const _rcSL=renderCreate;renderCreate=function(){_rcSL();const a=$('app');if(a&&!document.getElementById('slotBox'))a.insertAdjacentHTML('beforeend',`<div id="slotBox" style="max-width:760px;margin:16px auto">${slotHTML()}</div>`)};
