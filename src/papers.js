// ===== PAPERS / IDs (Petra 2026-12-12). Loads after govmore.js.
// p.pp = {birth:{q} | null (q 0 = real, 1-3 = forged quality), travel:{q}|null, ren: last renewal year, renN, noLic, lost}
const ppFut=()=>typeof isFut==='function'&&isFut();
const ppE=()=>ppFut()?'fut':st.p.era;
const PPN={birth:{anc:'temple birth record',med:'baptism record',c19:'birth record',c50:'birth certificate',mod:'birth certificate',fut:'digital ID chip'},
 travel:{anc:'travel pass',med:'travel pass',c19:'travel papers',c50:'passport',mod:'passport',fut:'travel clearance'}};
const ppN=k=>PPN[k][ppE()];
function pp(){const p=st.p;if(!p.pp){p.pp={birth:p.ids?{q:2}:{q:0},travel:null,ren:st.year,renN:0}}return p.pp}
const ppReal=()=>{const b=pp().birth;return !!(b&&!b.q)};
const ppFakeQ=()=>{const b=pp().birth;return b&&b.q?b.q:0};
const ppModern=()=>['c50','mod'].includes(st.p.era)||ppFut();
function ppList(){const p=st.p,x=pp(),L=[],e=ppE();
 L.push(x.birth?[cap(ppN('birth')),x.birth.q?(x.birth.q>=3?'Forged (excellent)':x.birth.q===2?'Forged (good)':'Forged (rough)'):'Real']:[cap(ppN('birth')),'None! Lost with your old life']);
 if(e==='mod'&&st.age>=6&&st.age<=22)L.push(['School ID','For school']);
 if(p.license&&!x.noLic&&['c50','mod','fut'].includes(e))L.push([e==='fut'?'Vehicle permit':'Driver\'s license','From your driving test']);
 if(p.career&&['mod','fut'].includes(e))L.push(['Work ID','For your job']);
 if(x.travel)L.push([cap(ppN('travel')),x.travel.q?'Forged':'Real']);
 if(e==='fut'&&typeof FDany==='function'&&FDany())L.push(['Social score','Tied to your ID chip']);
 return L}
const _spPP=sidePanels;sidePanels=function(){let h=_spPP();if(!st.p||st.age<5)return h;const L=ppList();
 const sec=`<section class="card panel"><h3>Papers</h3><ul class="ppl">${L.map(([n,s])=>`<li><span class="n">${esc(n)}</span> <span class="s">${esc(s)}</span></li>`).join('')}</ul></section>`;
 return h.includes('<h3>Start over</h3>')?h.replace(/(<section class="card panel"><h3>Start over<\/h3>)/,sec+'$1'):h+sec};
const _alPP=actList;actList=function(){const o=_alPP(),p=st.p;if(!p||p.jailT>0||st.age<16)return o;const i=o.findIndex(x=>x.a==='do'&&x.d==='rest');o.splice(i<0?o.length:i,0,{t:'Your papers',s:ppReal()?'Get or renew papers':'Your papers are not real...',a:'ppMenu'});return o};

// getting caught with a fake
const ppCatch=(base,why)=>{const q=ppFakeQ();if(!q&&ppReal())return null;const ch=q?Math.max(.03,base-q*.08):base+.15;if(!pr(ch))return null;gov(q?10:8);pp().birth=null;return why||`The clerk frowns at your papers, then at a big book of records. "There is no real record of you anywhere." They keep your papers and send a report "upstairs".`};
Object.assign(A,{
 ppMenu(){const p=st.p,x=pp(),m=mg(),c=[];const e=ppE();
  if(!x.travel)c.push({t:`Get a ${ppN('travel')}`,s:x.birth?'3 coins. For travel and moving abroad':'You need a birth record first',a:x.birth&&p.coins>=3?'ppDo':'ppMenu',d:'travel'});
  if(!x.birth||x.birth.q){c.push({t:'Buy forged papers',s:'6 coins. A shady forger. Risky',a:p.coins>=6?'ppDo':'ppMenu',d:'forge'});if(m&&m.world)c.push({t:'Ask hidden-world friends for papers',s:'4 coins. Perfect, and safe',a:p.coins>=4?'ppDo':'ppMenu',d:'hw'})}
  if(ppModern()&&st.age>=18)c.push({t:'Renew your papers',s:'Every few years',a:'ppDo',d:'renew'});
  c.push({t:'Back',s:'Pick something else',a:'menu'});
  scene('Your papers',[`You have: ${ppList().map(([n,s])=>`${n} (${s.toLowerCase()})`).join(', ')}.`,!x.birth?'Without papers, getting a job, traveling and even renting a home are hard.':x.birth.q?'Your papers are forged. A careful clerk might notice.':'Your papers are real.'],c)},
 ppDo(d){const p=st.p,x=pp(),m=mg(),t=[];st.energy--;
  if(d==='travel'){bump('coins',-3);const c=ppCatch(.18);if(c){t.push(c)}else{x.travel={q:x.birth.q};t.push(`You get your ${ppN('travel')}. Now you can travel far and even move to another country.`)}}
  else if(d==='forge'){bump('coins',-6);if(pr(.15)){gov(8);heat(2);t.push('The forger turns out to be working with the authorities. You run before they can grab you, but now someone knows your face.')}else{const q=ri(1,2);x.birth={q};x.noLic=0;if(typeof crime==='function'){}t.push(q===2?'The forger does good work. Your new papers look almost perfect.':'The papers are a bit rough. The ink is too fresh and the stamp is crooked. They will have to do.')}}
  else if(d==='hw'){bump('coins',-4);x.birth={q:3};x.noLic=0;t.push('A friend in the hidden world makes you papers so perfect that even the records office has a matching entry. You are somebody again.')}
  else if(d==='renew'){A.ppRenew(1);return}
  afterAct('Your papers',t)},
 ppRenew(manual){const p=st.p,x=pp(),m=mg(),t=[];x.renN=(x.renN||0)+1;x.ren=st.year;const e=ppE();
  t.push({c50:'You go down to the office to renew your license and papers.',mod:'You go to renew your ID and passport photos.',fut:'Your ID chip is due for its scan and renewal.'}[e]||'You go to have your papers checked and stamped again.');
  if(m&&m.sp&&m.known){if(m.sp==='blank'){gov(2);t.push('Your new photo is a blur, like always. The clerk takes it three times, then gives up.')}else if(m.sp==='vampire'){gov(2);t.push('In the photo, you look faint, almost see-through. The clerk squints at it.')}else if(pr(.3)){gov(1);t.push(`Your ${spec().tshort} show${/s$/.test(spec().tshort)?'':'s'} in the photo.`)}}
  if(typeof ageless==='function'&&ageless()&&x.renN>=2){gov(2+2*x.renN);t.push(x.renN>=4?'The clerk pulls up your old photos side by side. Decades, and the exact same face. She picks up the phone.':'The clerk looks at your old photo, then at you. "You have not changed at all." It is not a compliment.')}
  const c=ppCatch(.15);if(c)t.push(c);else t.push('Everything is stamped and done.');
  if(manual)afterAct('Renewing your papers',t);else return t}
});

// renewals come due every 10 years in the 1950s, Modern and Future (checked before other events)
const PPREN=[{id:'pp_renew',w:0,ages:[18,99999],ok:()=>ppModern()&&st.adult&&st.year-pp().ren>=10,h:'Time to renew',
 t:()=>['Your papers are up for renewal. Without them, you will not be able to drive, travel or prove who you are.'],
 c:()=>{const m=mg();const o=[['Renew them','Go in person',()=>A.ppRenew(0)],['Let them lapse','Avoid the clerks',()=>{const x=pp();x.ren=st.year;x.travel=null;x.noLic=1;return['You let them run out. No more driving or traveling abroad until you sort it out.']}]];
  if(m&&m.world)o.push(['Have hidden-world friends handle it','2 coins. No questions',()=>{bump('coins',-2);pp().ren=st.year;return['A friend in the hidden world quietly renews everything. No clerk ever sees your face.']}]);return o}},
// losing your papers
{id:'pp_lost',w:2,ages:[16,99999],ok:()=>!!pp().birth&&!st.done['ppl'+Math.floor(st.year/5)],h:'Lost papers',
 t:()=>{st.done['ppl'+Math.floor(st.year/5)]=1;return[`You lose your bag, and your ${ppN('birth')} and papers are gone with it.`]},
 c:()=>[['Get them replaced','2 coins, a visit to the office',()=>{bump('coins',-2);const c=ppCatch(.2);if(c)return[c];return['A long line and a lot of forms, but you get new copies.']}],['Go without for now','Risky',()=>{const x=pp();x.lost=1;gov(1);x.birth=null;return['You will deal with it later. For now, you have no papers.']}]]}];
EV.push(...PPREN);for(const e of PPREN)EVM[e.id]=e;
const _endSPP=A.endS;A.endS=function(){const p=st.p;if(p&&!p.jailT&&!st.gc&&EVM.pp_renew.ok()&&pr(.7)){st.lastEv='pp_renew';evScene('pp_renew',null);return}return _endSPP.apply(this,arguments)};

// travel abroad and moving to another country need travel papers
const ppNeed=(go)=>{const x=pp();if(x.travel)return false;scene(`You need a ${ppN('travel')}`,[`You cannot go abroad without a ${ppN('travel')}.`],[{t:'See your papers',s:'Get one',a:'ppMenu'},{t:'Never mind',s:'Stay home',a:'menu'}]);return true};
const _tripPP=A.trip;A.trip=function(i){const [n]=TRIPS[st.p.era][i]||[''];if(/abroad/i.test(n)&&ppNeed())return;const r=_tripPP.apply(this,arguments);if(/abroad/i.test(n)&&pp().travel&&pp().travel.q&&st.sc&&st.sc.t){const c=ppCatch(.12,'At the border, an officer holds your passport up to the light for a long time. "This is not real." You are sent home, and a report is filed.');if(c)st.sc.t.push(c)}return r};
const _moveToPP=A.moveTo;A.moveTo=function(d){if(String(d).startsWith('c:')&&ppNeed())return;return _moveToPP.apply(this,arguments)};

// jobs: no papers makes hiring hard; forged papers might be checked
const _hirePP=A.hire;A.hire=function(k,t){const p=st.p,x=pp();if(['c19','c50','mod'].includes(p.era)||ppFut()){
  if(!x.birth&&pr(.6)){afterAct('No papers',(t||[]).concat(['They like you, but then they ask for your papers. You have none. "Sorry, we cannot hire you without them."']));return}
  if(x.birth&&x.birth.q){const q0=x.birth.q;const c=ppCatch(.12,'The office checks your papers against the records. There is no real record of you. They still hire you, but a report goes "upstairs".');if(c){pp().birth={q:q0};(t=t||[]).push(c)}}}
 return _hirePP.call(this,k,t)};

// faking your death: your real papers die with your old name
const _llTPP=A.llT;A.llT=function(town){const r=_llTPP.apply(this,arguments);const x=pp();x.birth=null;x.travel=null;x.noLic=1;if(st.sc&&st.sc.t)st.sc.t.push(`Your real ${ppN('birth')} died with your old name. You will need forged papers to get a job or travel. Check "Your papers".`);return r};

// people digging into you, and police stops, can find there is no real record of you
if(EVM.sp_dig){const _t=EVM.sp_dig.t;EVM.sp_dig.t=function(c){const r=_t.apply(this,arguments);const n=npc(c.n);if(!c.sure&&n&&n.digS===3&&!ppReal()&&pr(ppFakeQ()?.5-ppFakeQ()*.12:.8)){n.dig++;gov(3);r.push(`Even stranger: ${n.first} can find no real ${ppN('birth')} for you anywhere.`)}return r}}
if(typeof GVK!=='undefined'&&GVK.travel){GVK.travel.c=GVK.travel.c.map(o=>[o[0],o[1],c=>{const r=o[2](c);if(!ppReal()&&pr(.25)){const q=ppFakeQ();gov(q?3:5);r.push(q?'They also look at your papers a little too long.':'They ask for your papers. You do not have any. That goes in the report too.')}return r}])}

// ===== USING YOUR GIFTS WHILE A HUNTER IS AROUND (Petra 2026-12-12): a real chance they notice. Stealth and Magic control help.
const _mgDoHW=A.mgDo;A.mgDo=function(i){const r=_mgDoHW.apply(this,arguments);const h=typeof hn==='function'&&hn();
 if(h&&i>=0&&pr(Math.max(.08,.4-TL('stealth')/250-TL('magic')/250))){const k=typeof hKid==='function'&&hKid();const who=!h.spot?'someone':k?k.first:`the ${h.role}`;hHeat(8);
  if(st.sc&&st.sc.t)st.sc.t.push(R([`You feel eyes on you. When you turn around, ${who==='someone'?'a figure':who} is standing by the window, very still${who==='someone'?', then gone':''}.`,`A twig snaps. You look up just in time to see ${who} walking quickly away.`,`The next day, ${who==='someone'?'one of the newcomers':who} smiles at you a little too knowingly.`]))}
 return r};
