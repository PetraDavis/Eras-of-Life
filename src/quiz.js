// ===== "WHICH SPECIES ARE YOU?" QUIZ (Petra 2026-12-13). Unlocks after you have played a life. Taken ONCE ever (saved in localStorage 'eol-quiz').
// Afterwards the create screen has a lasting "Play as your quiz species" option you can use for as many lives as you want.
const QZK='eol-quiz';
// Petra 2026-12-14: whenever a new species is added, the quiz unlocks for one more take (q.n = species count at the last take; old takes count as 19).
const QZ=()=>{try{const q=JSON.parse(localStorage.getItem(QZK)||'{}')||{};if(q.taken&&((q.n||19)<SPK.length+(typeof SPGONE==="object"?SPGONE.length:0)||(typeof SPGONE==="object"&&SPGONE.includes(q.sp)))){q.taken=0;q.again=1}return q}catch(e){return{}}};
const qzSave=o=>{try{localStorage.setItem(QZK,JSON.stringify({...QZ(),...o}))}catch(e){}};
const QZQ=[
 ['You wake up at 3 AM. Why?',[['A sound outside',{calune:2,felisari:2,wechuge:1}],['A dream you can\'t shake',{starborn:2,fae:1,dryad:1,veirora:1}],['You\'re thirsty',{vampire:2,merfolk:2}],['The room feels too warm',{veirora:2,wechuge:1,aracinia:1}],['You never really sleep',{umbral:2,vampire:1,blank:1,elf:1}]]],
 ['Your friends call you when they need...',[['Advice',{elf:2,angel:1,dryad:1,aracinia:1}],['Someone to make them laugh',{grinner:3,fae:1}],['Someone to back them up',{giant:2,dwarf:2,wechuge:1}],['The truth',{calune:2,grinner:1,angel:1}],['A secret kept',{blank:2,umbral:1,vampire:1,aracinia:1}]]],
 ['A stranger is staring at you. You...',[['Stare back',{grinner:2,vampire:1,umbral:1}],['Smile',{fae:2,veirora:1,angel:1}],['Leave',{blank:2,felisari:1,merfolk:1}],['Wonder what they want',{calune:2,aracinia:1,elf:1}],['Pretend you didn\'t notice',{blank:1,dryad:1,umbral:1,demon:1}]]],
 ['Pick a sound',[['Rain on a window',{calune:1,merfolk:1,veirora:1}],['Waves',{merfolk:2,storm:1}],['Wind in trees',{dryad:2,elf:2}],['A crackling fire',{dwarf:2,demon:2}],['Total silence',{umbral:2,blank:1,aracinia:1}],['Distant thunder',{storm:2,wechuge:2}]]],
 ['What bothers you most?',[['Being lied to',{calune:2,grinner:1,angel:1,fae:1}],['Being ignored',{blank:2,starborn:1,fae:1}],['Being trapped',{storm:2,felisari:1,merfolk:1,dryad:1}],['Being rushed',{elf:2,dwarf:1,dryad:1}],['Being seen too clearly',{aracinia:2,vampire:1,umbral:1,blank:1,veirora:1}]]],
 ['Your favorite time of day',[['Sunrise',{angel:2,dryad:1,elf:1}],['Noon',{merfolk:1,giant:1,dwarf:1,felisari:1}],['Sunset',{fae:2,veirora:1,calune:1}],['Midnight',{vampire:2,umbral:2,starborn:1}],['The hour before dawn',{calune:2,starborn:1,wechuge:1,veirora:1}]]],
 ['Pick something to keep in your pocket',[['A smooth stone',{dwarf:2,giant:2}],['A feather',{angel:2,umbral:1,storm:1}],['A key',{aracinia:1,calune:1,vampire:1,fae:1}],['A seashell',{merfolk:3}],['A ribbon',{veirora:2,fae:1}],['Nothing',{blank:2,wechuge:1,felisari:1}]]],
 ['At a party you are usually...',[['In the middle of it',{fae:2,grinner:1,vampire:1}],['In a corner, watching',{calune:2,aracinia:1,umbral:1}],['Outside, looking at the sky',{starborn:3,storm:1,veirora:1}],['Gone early',{blank:1,dryad:1,elf:1,giant:1}],['Making it weird (in a fun way)',{grinner:3,demon:1}]]],
 ['What do people get wrong about you?',[['That you are cold',{vampire:2,elf:1,blank:1,veirora:1}],['That you are sweet',{fae:2,felisari:1,calune:1}],['That you are scary',{aracinia:2,wechuge:2,demon:1,grinner:1,giant:1}],['That you are shy',{dryad:1,angel:1,merfolk:1,starborn:1}],['That you are simple',{giant:2,dwarf:2}]]],
 ['Where would you go to be alone?',[['An old library',{dwarf:1,vampire:1,calune:1,elf:1,aracinia:1}],['The beach',{merfolk:3}],['The woods',{dryad:3,fae:1,elf:1}],['A rooftop',{starborn:2,storm:2,felisari:1}],['Nowhere',{umbral:2,blank:2,calune:1}],['I would rather be with people',{fae:1,grinner:1,felisari:1,angel:1}]]],
 ['Something precious is lost. You...',[['Search everywhere',{dwarf:1,giant:1,aracinia:1,felisari:1}],['Ask around',{fae:1,grinner:1,angel:1}],['Wait for it to come back',{dryad:1,elf:1,starborn:1}],['Accept it is gone',{merfolk:1,angel:1,veirora:1,storm:1}],['Find out who took it',{calune:2,demon:1,wechuge:1,umbral:1}]]],
 ['If you could keep one moment forever',[['A quiet night',{starborn:1,calune:1,umbral:1,elf:1}],['Laughing with friends',{grinner:2,fae:1,felisari:1}],['A storm',{storm:3,wechuge:1}],['The first snow',{veirora:3,elf:1}],['A perfect lie that worked',{demon:2,blank:1,vampire:1}]]]];
const QZRARE={veirora:.85,starborn:.85};
function qzScore(ans){const s={};for(const k of SPK)s[k]=0;ans.forEach((a,i)=>{const o=QZQ[i]&&QZQ[i][1][a];if(o)for(const k in o)if(k in s)s[k]+=o[k]});const av={};QZQ.forEach(Q=>Q[1].forEach(x=>{for(const k in x[1])av[k]=(av[k]||0)+x[1][k]/Q[1].length}));for(const k in s)if(av[k])s[k]=s[k]/Math.pow(av[k],.75);for(const k in QZRARE)if(k in s)s[k]*=QZRARE[k];
 return Object.keys(s).map(k=>[k,s[k]+Math.random()*.01]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0])}
const qzPlayed=()=>{const q=QZ();if(q.played)return true;try{if(localStorage.getItem(KEY))return true;for(const n of [1,2,3])if(localStorage.getItem('lifestory-slot-'+n))return true}catch(e){}return false};
// mark that you have played a life (once you are 5+)
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(st&&st.p&&st.scr!=='create'&&st.age>=5&&!QZ().played)qzSave({played:1})}catch(e){}return r}}
const qzName=k=>SP[k]?cap(SP[k].n):k;
function qzCard(k,big){const s=SP[k];if(!s)return'';const lv=Math.round((s.lv[0]+s.lv[1])/2);const look=`${lookLevel(lv,st.form&&st.form.g)}, ${(s.sty||['classic']).map(x=>styN(x,st.form&&st.form.g)).join(' or ')}`;
 return big?`<h2>You are ${esc(spA(k))}!</h2><p><b>Looks:</b> ${esc(look)}</p><p><b>Powers:</b> ${esc((s.pw||[]).map(x=>x[0]).join(', ')||'Hidden gifts')}</p><p><b>Weakness:</b> ${esc(s.weak||'')}</p><p><b>Tell in human form:</b> ${esc(s.tell||'')}</p><p><b>Extra years of life:</b> about ${s.life}${s.ageless?', and you stop aging':''}</p>`:`<b>${esc(qzName(k))}</b>`}
function qzView(){const q=st.qz,app=document.getElementById('app');if(!app||!q)return;let h='';
 if(q.res){const t=q.res;h=`<div class="card"><div class="create">${qzCard(t[0],1)}<p class="lead">Close matches: ${qzCard(t[1])} and ${qzCard(t[2])}.</p><p class="lead">This quiz can only be taken once (you get one more take whenever new species are added). You can start a life as ${esc(spA(t[0]))} as many times as you like from the create screen.</p><div class="btns"><button class="ch main" data-qz="play">Start a life as ${esc(spA(t[0]))}<small>Turns on "Play as your quiz species"</small></button><button class="ch" data-qz="close">Back<small>To the create screen</small></button></div></div></div>`}
 else if(q.intro){h=`<div class="card"><div class="create"><h2>Which species are you?</h2><p class="lead">Answer 12 questions to find out which of the ${SPK.length} species you are. You can only take this quiz once (plus one more take each time new species are added), so answer honestly! Afterwards you can play as your species whenever you want.</p><div class="btns"><button class="ch main" data-qz="go">Start the quiz<small>12 questions</small></button><button class="ch" data-qz="close">Not now<small>Back to the create screen</small></button></div></div></div>`}
 else{const Q=QZQ[q.i];h=`<div class="card"><div class="create"><p class="lead">Question ${q.i+1} of ${QZQ.length}</p><h2>${esc(Q[0])}</h2><div class="btns">${(q.ord&&q.ord[q.i]||Q[1].map((x,j)=>j)).map(j=>`<button class="ch" data-qz="a${j}">${esc(Q[1][j][0])}</button>`).join('')}</div></div></div>`}
 app.innerHTML=h}
{const _rc=renderCreate;renderCreate=function(){if(st.qz){document.getElementById('where').textContent='Which species are you?';qzView();return}const r=_rc.apply(this,arguments);try{const q=QZ(),f=st.form;const rb=document.getElementById('roll');if(!rb)return r;let h='';
 if(q.sp&&SP[q.sp])h=`<div class="fld"><span class="lab">Your quiz species: ${esc(qzName(q.sp))}</span><div class="btns"><button class="ch" data-qz="toggle">Play as ${esc(spA(q.sp))}: ${f.qzOn?'On':'Off'}<small>${f.qzOn?'Your next life will be born '+esc(spA(q.sp))+'. Tap to turn off.':'Tap to be born '+esc(spA(q.sp))+'. Discovery and clues work as usual.'}</small></button><button class="ch" data-qz="see">See your result<small>No retakes</small></button>${q.again&&qzPlayed()?`<button class="ch" data-qz="open">Take the quiz again<small>New species were added! One more take. Your new result replaces the old one.</small></button>`:''}</div></div>`;
 else if(!q.taken&&qzPlayed())h=`<div class="fld"><span class="lab">New!</span><div class="btns"><button class="ch" data-qz="open">Which species are you?<small>A one-time quiz. Then you can play as your species.</small></button></div></div>`;
 if(h)rb.parentElement.insertAdjacentHTML('beforebegin',h)}catch(e){}return r}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-qz]');if(!b)return;const v=b.dataset.qz,q=QZ();
 if(v==='open'){if(q.taken)return;st.qz={intro:1,ans:[]}}
 else if(v==='go'){if(q.taken){st.qz=null}else st.qz={i:0,ans:[],ord:QZQ.map(Q=>{const o=Q[1].map((x,j)=>j);for(let i=o.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[o[i],o[r]]=[o[r],o[i]]}return o})}}
 else if(v[0]==='a'&&st.qz&&!st.qz.res){st.qz.ans.push(+v.slice(1));st.qz.i++;if(st.qz.i>=QZQ.length){const t=qzScore(st.qz.ans);qzSave({taken:1,sp:t[0],top:t,n:SPK.length+(typeof SPGONE==="object"?SPGONE.length:0),again:0});st.qz={res:t}}}
 else if(v==='see'){if(q.top)st.qz={res:q.top}}
 else if(v==='play'){st.form.qzOn=1;st.qz=null}
 else if(v==='close'){st.qz=null}
 else if(v==='toggle'){st.form.qzOn=st.form.qzOn?0:1}
 try{save()}catch(x){}render();window.scrollTo(0,0)});
// being born as your quiz species
{const _rl=rollLife;rollLife=function(f){const p=_rl.apply(this,arguments);try{const q=QZ();if(p&&f&&f.qzOn&&!(typeof tstNm==='function'&&tstNm(f.name)&&f.tstSp)&&q.sp&&SP[q.sp]&&!(st&&st.smKeep)){if(!p.mg)p.mg=newMg();p.mg.sp=null;p.appSp=null;setSpecies(p,q.sp,'born');p.qzSp=1}}catch(e){}return p}}

// quiz: add Loluria to some answers
{const add=(q,a,w)=>{const Q=QZQ.find(x=>x[0]===q);if(!Q)return;const A_=Q[1].find(x=>x[0]===a);if(A_)A_[1].loluria=w};
 add('Pick a sound','Rain on a window',2);add('Your favorite time of day','Sunrise',2);add('Pick something to keep in your pocket','A seashell',1);add('Where would you go to be alone?','The beach',1);add('Something precious is lost. You...','Wait for it to come back',2);add('If you could keep one moment forever','A quiet night',1);add('What do people get wrong about you?','That you are sweet',1);add('Your friends call you when they need...','Advice',1)}

{const add=(q,a,w)=>{const Q=QZQ.find(x=>x[0]===q);if(!Q)return;const A_=Q[1].find(x=>x[0]===a);if(A_)A_[1].saela=w};
 add('What bothers you most?','Being ignored',1);add('Pick a sound','Waves',1);add('Pick something to keep in your pocket','A seashell',2);add('What do people get wrong about you?','That you are sweet',2);add('At a party you are usually...','In the middle of it',1);add('Your friends call you when they need...','Someone to make them laugh',1);add('If you could keep one moment forever','Laughing with friends',1)}

{const add=(q,a,w)=>{const Q=QZQ.find(x=>x[0]===q);if(!Q)return;const A_=Q[1].find(x=>x[0]===a);if(A_)A_[1].pystra=w};
 add('Pick a sound','A crackling fire',2);add('Your friends call you when they need...','Someone to back them up',1);add('What bothers you most?','Being trapped',1);add('At a party you are usually...','In the middle of it',1);add('Your favorite time of day','Sunset',1);add('Something precious is lost. You...','Search everywhere',1);add('If you could keep one moment forever','A storm',1)}
// Prisani quiz answers (Petra 2026-12-15)
{const add=(q,a,w)=>{const Q=QZQ.find(x=>x[0]===q);if(!Q)return;const A_=Q[1].find(x=>x[0]===a);if(A_)A_[1].prisani=w};
 add('Pick something to keep in your pocket','A smooth stone',3);add('What do people get wrong about you?','That you are simple',2);add('What bothers you most?','Being rushed',1);add('What bothers you most?','Being lied to',1);add('Where would you go to be alone?','An old library',1);add('Pick a sound','Rain on a window',1);add('A stranger is staring at you. You...','Stare back',1)}
// Slaemira quiz answers (Petra 2026-12-15)
{const add=(q,a,w)=>{const Q=QZQ.find(x=>x[0]===q);if(!Q)return;const A_=Q[1].find(x=>x[0]===a);if(A_)A_[1].slaemira=w};
 add('You wake up at 3 AM. Why?','A dream you can\'t shake',3);add('If you could keep one moment forever','A quiet night',2);add('Where would you go to be alone?','An old library',1);add('Pick a sound','Rain on a window',1);add('What do people get wrong about you?','That you are shy',1);add('Your favorite time of day','Sunset',1);add('Something precious is lost. You...','Search everywhere',1)}
// Quamirii quiz answers (Petra 2026-12-15) - very rare
{const add=(q,a,w)=>{const Q=QZQ.find(x=>x[0]===q);if(!Q)return;const A_=Q[1].find(x=>x[0]===a);if(A_)A_[1].quamirii=w};
 add('What bothers you most?','Being seen too clearly',2);add('Where would you go to be alone?','Nowhere',1);add('Pick a sound','Rain on a window',1);add('If you could keep one moment forever','A quiet night',1);add('What do people get wrong about you?','That you are cold',1);QZRARE.quamirii=.7}
