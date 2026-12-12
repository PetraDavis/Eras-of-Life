// ===== rendering
const PAL={
 0:{sky:['#86c9ee','#e6f6ff'],far:'#93c9a4',near:'#5fae58',near2:'#4b9549',leaf:'#4f9a3f',acc:'#f49ac1',field:'#2e6b4f'},
 1:{sky:['#3ea4e6','#c4ebff'],far:'#86bb6e',near:'#7db942',near2:'#5f9f32',leaf:'#2f7d32',acc:'#ffd23f',field:'#1c5f8f'},
 2:{sky:['#f0a45a','#fde2c0'],far:'#cf9e66',near:'#c58a3c',near2:'#a86a2a',leaf:'#e0662e',acc:'#b8341b',field:'#8f421b'},
 3:{sky:['#9db4cc','#e6edf4'],far:'#c9d6e3',near:'#eef3f8',near2:'#dbe4ee',leaf:null,acc:'#ffffff',field:'#3a5070'}
};
function pal(){const s=st&&st.scr==='play'?st.season:0;let p={...PAL[s]};if(st&&st.p){const c=cty();if(s===3&&!c.snow)p={...p,far:'#b9b98d',near:'#a9ad74',near2:'#959a62',leaf:'#6f8a4a'};if(DRY.includes(c.n))p={...p,far:'#e6cc9a',near:'#d9b77a',near2:'#c9a464',leaf:s===3?'#6f8a4a':'#5b8f3a'}}return p}
function landmark(k,x,b,col){
 const r=(X,Y,W,H)=>`<rect x="${X}" y="${Y}" width="${W}" height="${H}"/>`;let s='';
 if(k==='pyramid')s=`<path d="M${x-100} ${b}L${x} ${b-95}L${x+100} ${b}Z"/><path d="M${x+60} ${b}L${x+135} ${b-55}L${x+210} ${b}Z"/><path d="M${x} ${b-95}L${x+100} ${b}L${x+20} ${b}Z" fill="#000" opacity=".12"/>`;
 if(k==='temple'){s=r(x-90,b-14,180,14)+r(x-80,b-22,160,8);for(let i=0;i<7;i++)s+=r(x-72+i*23,b-82,11,60);s+=r(x-84,b-94,168,12)+`<path d="M${x-90} ${b-94}L${x} ${b-124}L${x+90} ${b-94}Z"/>`}
 if(k==='aqueduct'){let d=`M${x-160} ${b-78}H${x+160}V${b}H${x-160}Z`;for(let i=0;i<8;i++){const a=x-152+i*40;d+=`M${a} ${b}V${b-40}A16 16 0 0 1 ${a+32} ${b-40}V${b}Z`}s=`<path fill-rule="evenodd" d="${d}"/>`}
 if(k==='palace'){s=r(x-90,b-12,180,12)+r(x-70,b-50,140,38)+`<path d="M${x-100} ${b-48}Q${x} ${b-62} ${x+100} ${b-48}L${x+80} ${b-66}H${x-80}Z"/>`+r(x-45,b-86,90,22)+`<path d="M${x-70} ${b-84}Q${x} ${b-96} ${x+70} ${b-84}L${x+52} ${b-102}H${x-52}Z"/>`}
 if(k==='stupa')s=`<path d="M${x-70} ${b}A70 62 0 0 1 ${x+70} ${b}Z"/>`+r(x-90,b-6,180,6)+r(x-12,b-78,24,14)+r(x-3,b-104,6,28)+`<ellipse cx="${x}" cy="${b-92}" rx="18" ry="4"/><ellipse cx="${x}" cy="${b-100}" rx="12" ry="3"/>`;
 if(k==='castle'){s=r(x-80,b-60,160,60)+r(x-100,b-90,36,90)+r(x+64,b-90,36,90)+r(x-24,b-110,48,50);for(let i=0;i<4;i++){s+=r(x-100+i*10,b-98,6,8)+r(x+64+i*10,b-98,6,8)}for(let i=0;i<4;i++)s+=r(x-24+i*13,b-118,8,8);for(let i=0;i<10;i++)s+=r(x-64+i*14,b-68,8,8)}
 if(k==='dome')s=r(x-90,b-50,180,50)+`<path d="M${x-50} ${b-50}A50 46 0 0 1 ${x+50} ${b-50}Z"/><path d="M${x-90} ${b-50}A26 22 0 0 1 ${x-38} ${b-50}Z"/><path d="M${x+38} ${b-50}A26 22 0 0 1 ${x+90} ${b-50}Z"/>`+r(x-2,b-112,4,18);
 if(k==='minaret')s=r(x-70,b-46,140,46)+`<path d="M${x-44} ${b-46}A44 40 0 0 1 ${x+44} ${b-46}Z"/>`+r(x+92,b-130,14,130)+r(x+86,b-108,26,6)+`<path d="M${x+92} ${b-130}L${x+99} ${b-150}L${x+106} ${b-130}Z"/>`+r(x-1,b-100,3,14);
 if(k==='pagoda'){s=r(x-8,b-140,4,24);for(let i=0;i<4;i++){const w=90-i*16,y=b-i*28;s+=r(x-w*.6,y-22,w*1.2,22)+`<path d="M${x-w} ${y-18}Q${x} ${y-30} ${x+w} ${y-18}L${x+w*.7} ${y-30}H${x-w*.7}Z"/>`}}
 if(k==='mud'){s=r(x-110,b-56,220,56);for(const dx of[-80,0,80]){s+=r(x+dx-16,b-96,32,44)+`<path d="M${x+dx-16} ${b-96}Q${x+dx} ${b-112} ${x+dx+16} ${b-96}Z"/>`;for(let i=0;i<3;i++)s+=r(x+dx-14+i*12,b-84+i*10,16,2)}for(let i=0;i<9;i++)s+=r(x-104+i*26,b-60,3,8)}
 if(k==='mill'){s=r(x-110,b-56,170,56);for(let i=0;i<5;i++)s+=`<path d="M${x-110+i*34} ${b-56}L${x-110+i*34} ${b-72}L${x-76+i*34} ${b-56}Z"/>`;s+=r(x-70,b-120,14,64)+r(x-30,b-108,12,52)+r(x+80,b-70,40,70)+`<path d="M${x+74} ${b-70}L${x+100} ${b-120}L${x+126} ${b-70}Z"/><g opacity=".35"><circle cx="${x-58}" cy="${b-134}" r="10"/><circle cx="${x-44}" cy="${b-148}" r="13"/><circle cx="${x-22}" cy="${b-160}" r="16"/></g>`}
 if(k==='mission'){const tw=dx=>r(x+dx,b-96,28,96)+`<path d="M${x+dx} ${b-96}A14 14 0 0 1 ${x+dx+28} ${b-96}Z"/>`+r(x+dx+12,b-126,4,18)+r(x+dx+7,b-121,14,4)+`<path d="M${x+dx+7} ${b-62}V${b-74}A7 7 0 0 1 ${x+dx+21} ${b-74}V${b-62}Z" fill="#000" opacity=".25"/>`;s=r(x-68,b-58,136,58)+`<path d="M${x-42} ${b-58}Q${x-42} ${b-78} ${x-22} ${b-80}Q${x-12} ${b-100} ${x} ${b-102}Q${x+12} ${b-100} ${x+22} ${b-80}Q${x+42} ${b-78} ${x+42} ${b-58}Z"/>`+r(x-2,b-122,4,22)+r(x-8,b-116,16,4)+tw(-96)+tw(68)+`<path d="M${x-13} ${b}V${b-24}A13 13 0 0 1 ${x+13} ${b-24}V${b}Z" fill="#000" opacity=".25"/><circle cx="${x}" cy="${b-74}" r="7" fill="#000" opacity=".2"/>`}
 if(k==='onion'){s=r(x-70,b-60,140,60);for(const[dx,h,w]of[[0,100,26],[-50,78,16],[50,78,16]]){s+=r(x+dx-w*.6,b-h+10,w*1.2,h-60)+`<path d="M${x+dx-w} ${b-h+10}Q${x+dx-w} ${b-h-14} ${x+dx} ${b-h-30}Q${x+dx+w} ${b-h-14} ${x+dx+w} ${b-h+10}Z"/>`+r(x+dx-1,b-h-44,3,14)}}
 if(k==='suburb'){for(let i=0;i<3;i++){const hx=x-120+i*90;s+=r(hx,b-40,70,40)+`<path d="M${hx-6} ${b-40}L${hx+35} ${b-66}L${hx+76} ${b-40}Z"/>`+r(hx+48,b-80,2,24)+r(hx+40,b-80,18,2)}}
 if(k==='stones'){for(const [dx,h] of [[-130,44],[-100,44],[-60,50],[-30,50],[10,44],[40,44]])s+=r(x+dx,b-h,16,h);s+=r(x-134,b-52,54,9)+r(x-64,b-58,54,9)+r(x+6,b-52,54,9)+r(x+90,b-26,64,26)+`<path d="M${x+80} ${b-24}L${x+122} ${b-66}L${x+164} ${b-24}Z"/>`}
 if(k==='longhouse'){s=`<path d="M${x-120} ${b}V${b-34}Q${x} ${b-44} ${x+120} ${b-34}V${b}Z"/><path d="M${x-130} ${b-32}Q${x} ${b-92} ${x+130} ${b-32}Z"/>`+r(x-3,b-80,6,14)+`<path d="M${x+130} ${b-12}L${x+190} ${b-12}L${x+180} ${b}H${x+140}Z"/>`+r(x+158,b-50,3,38)+`<path d="M${x+161} ${b-50}L${x+184} ${b-30}H${x+161}Z"/>`}
 if(k==='city'){const hs=[90,140,110,170,80,125,100];hs.forEach((h,i)=>{s+=r(x-150+i*44,b-h,38,h)})}
 return `<g fill="${col}">${s}</g>`;
}
function sceneSVG(){
 const p=pal(),c=st.p?cty():null,era=st.p?st.p.era:'mod',s=st.scr==='play'?st.season:0,dark=document.documentElement.dataset.theme==='dark'||(document.documentElement.dataset.theme!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);
 let g=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset="1" stop-color="${p.sky[1]}"/></linearGradient></defs><rect width="800" height="240" fill="url(#sk)"/>`;
 g+=`<circle cx="660" cy="58" r="44" fill="#fff" opacity=".25"/><circle cx="660" cy="58" r="26" fill="${s===3?'#fdfdf6':'#fff3b0'}"/>`;
 let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 for(let i=0;i<4;i++){const x=60+i*190+rnd()*60,y=30+rnd()*40;g+=`<g fill="#fff" opacity=".8"><ellipse cx="${x}" cy="${y}" rx="38" ry="12"/><ellipse cx="${x+18}" cy="${y-8}" rx="22" ry="12"/></g>`}
 g+=`<path d="M0 150Q120 110 260 135T540 125T800 140V240H0Z" fill="${p.far}"/>`;
 if(c)g+=landmark(c.land,520,152,dark?'#3a4058':'#6a7190');
 g+=`<path d="M0 180Q160 150 330 172T640 165T800 170V240H0Z" fill="${p.near}"/><path d="M0 205Q200 185 420 200T800 195V240H0Z" fill="${p.near2}"/>`;
 // trees
 const tx=[40,95,300,700,760];tx.forEach((x,i)=>{const y=178+(i%2)*8,h=26+(i*7)%14;g+=`<rect x="${x-3}" y="${y-h}" width="6" height="${h}" fill="#6b4a2f"/>`;
  if(p.leaf){g+=`<circle cx="${x}" cy="${y-h-10}" r="20" fill="${p.leaf}"/><circle cx="${x-10}" cy="${y-h}" r="13" fill="${p.leaf}"/><circle cx="${x+11}" cy="${y-h-2}" r="14" fill="${p.leaf}"/><circle cx="${x+6}" cy="${y-h-16}" r="9" fill="#fff" opacity=".15"/>`;if(s===0)for(let j=0;j<5;j++)g+=`<circle cx="${x-14+rnd()*28}" cy="${y-h-22+rnd()*24}" r="3" fill="${p.acc}"/>`}
  else g+=`<path d="M${x} ${y-h}L${x-14} ${y-h-22}M${x} ${y-h}L${x+12} ${y-h-26}M${x} ${y-h-8}L${x-4} ${y-h-30}" stroke="#6b4a2f" stroke-width="3" fill="none"/>`});
 // home
 const cls=st.p?st.p.cls:'comfortable',w={poor:70,working:84,comfortable:100,rich:130}[cls],hx=170,hb=196,flat=['anc'].includes(era)||(c&&DRY.includes(c.n));
 g+=`<ellipse cx="${hx+w/2}" cy="${hb+2}" rx="${w*.62}" ry="6" fill="#000" opacity=".12"/><rect x="${hx}" y="${hb-56}" width="${w}" height="56" fill="${flat?'#ead2a4':'#f4ead8'}"/><rect x="${hx+w-14}" y="${hb-56}" width="14" height="56" fill="#000" opacity=".08"/>`;
 g+=flat?`<rect x="${hx-6}" y="${hb-62}" width="${w+12}" height="8" fill="#b98f5a"/>`:`<path d="M${hx-10} ${hb-54}L${hx+w/2} ${hb-92}L${hx+w+10} ${hb-54}Z" fill="${era==='med'&&cls!=='rich'?'#b8964e':'#a3452f'}"/>`;
 g+=`<rect x="${hx+w/2-9}" y="${hb-30}" width="18" height="30" fill="#6b3e26"/><rect x="${hx+10}" y="${hb-44}" width="16" height="14" fill="#ffd86b"/><rect x="${hx+w-26}" y="${hb-44}" width="16" height="14" fill="#ffd86b"/>`;
 if(st.p&&st.p.pet&&st.scr==='play')g+=`<g fill="#3b2e28"><ellipse cx="${hx+w+40}" cy="${hb-6}" rx="10" ry="6"/><circle cx="${hx+w+50}" cy="${hb-12}" r="5"/></g>`;
 if(st.scr==='play'){const ag=Math.min(st.age,18),h=14+ag*2.2-(st.age>=70?3:0),fx=hx+w+20;g+=`<g fill="#2b2b3a"><circle cx="${fx}" cy="${hb-h-6}" r="${4+ag*.25}"/><rect x="${fx-4}" y="${hb-h}" width="8" height="${h}" rx="3"/></g>`}
 if(s===3&&c&&c.snow){for(let i=0;i<40;i++)g+=`<circle cx="${rnd()*800}" cy="${rnd()*200}" r="${1+rnd()*2}" fill="#fff" opacity=".85"/>`;g+=`<path d="M${hx-12} ${hb-54}L${hx+w/2} ${hb-92}L${hx+w+12} ${hb-54}L${hx+w/2} ${hb-80}Z" fill="#fff"/>`}
 if(dark)g+=`<rect width="800" height="240" fill="#0b1236" opacity=".28"/>`;
 return `<svg viewBox="0 0 800 240" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(st.p?`${SEASONS[s]} in ${st.p.town}, ${c.n}`:'A countryside scene')}">${g}</svg>`;
}
function setColors(){const p=pal();document.documentElement.style.setProperty('--field',p.field);document.documentElement.style.setProperty('--acc',p.field)}
function opt(group,val,cur,title,sub){return `<button class="opt" data-set="${group}" data-val="${val}" aria-pressed="${cur===val}"><b>${esc(title)}</b>${sub?`<span>${esc(sub)}</span>`:''}</button>`}
function renderCreate(){
 const f=st.form;
 $('where').textContent='Create your character';
 $('app').innerHTML=`<div class="card"><div class="scene" style="border-radius:14px 14px 0 0">${sceneSVG()}</div><div class="create">
 <div><h2>Begin a new life</h2><p class="lead">You choose four things. Everything else, like where you are born, your family, your looks and your hidden talents, is up to chance.</p></div>
 <div class="fld"><label for="nm">Your first name</label><input id="nm" maxlength="24" autocomplete="off" value="${esc(f.name)}" placeholder="Type a name"></div>
 <div class="fld"><span class="lab">Gender</span><div class="opts">${opt('g','girl',f.g,'Girl')}${opt('g','boy',f.g,'Boy')}</div></div>
 <div class="fld"><span class="lab">Era</span><div class="opts">${Object.entries(ERAS).map(([k,e])=>opt('era',k,f.era,e.l,e.s)).join('')}</div></div>
 <div class="fld"><span class="lab">Family</span><div class="opts">${CLS.map(k=>opt('cls',k,f.cls,CLSL[k],CLSD[k])).join('')}${f.era==='med'?opt('cls','royal',f.cls,'Royalty','Castles, crowns, court and plots.'):''}</div></div>
 <div class="fld"><span class="lab">Settings: unfair treatment because of race</span><div class="opts">${opt('race','on',f.race||'on','On','Shown seriously in the 1800s and 1950s. Never in Modern.')}${opt('race','off',f.race||'on','Off','No era treats you differently because of race.')}</div></div>
 <p class="err" id="err"></p>
 <div class="btns"><button class="ch main" id="roll">Roll my life<small>See where you are born</small></button></div></div></div>
 ${f.ask?`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="card mbox"><h3 id="mt">One question about the ${esc(ERAS[f.era].l)}</h3><p>In the ${esc(ERAS[f.era].l)}, many people were treated unfairly because of their race or background. Should your game show that? It is written seriously and kindly, never as a joke. You can change this later in Settings.</p><div class="btns"><button class="ch main" data-race="on">Yes, show it<small>Learn what life was really like</small></button><button class="ch" data-race="off">No, leave it out<small>Skip that part of history</small></button></div></div></div>`:''}`;
 $('nm').addEventListener('input',e=>{f.name=e.target.value});
 $('roll').addEventListener('click',()=>{if(!f.name.trim()){$('err').textContent='Give your character a name first.';$('nm').focus();return}st.p=rollLife(f);st.scr='reveal';save();render()});
}
function renderReveal(){
 const p=st.p,c=cty(),fam=[`${p.mom.n} (mother, ${p.mom.job})`,`${p.dad.n} (father, ${p.dad.job})`];
 const sb=p.sibs.filter(s=>s.d>0).map(s=>`${s.n} (older ${s.g==='girl'?'sister':'brother'})`);const yb=p.sibs.filter(s=>s.d<0).length;
 $('where').textContent=`${ERAS[p.era].l}`;
 const F=[['Born in',`${p.town}, ${c.n}`],['Year',yr(p.birthY)],['Heritage',p.her],['Religion',REL[p.rel].n[0].toUpperCase()+REL[p.rel].n.slice(1)],['Looks',`${p.app.h} hair, ${p.app.e} eyes, ${p.app.s} skin. Thought of as ${looksWord(p.stats.looks)}.`],['Family',`${clsName()}. Home is ${homeTxt(p.cls)}.`],...(p.clan?[['Clan',`You belong to ${p.clan.n}. Your enemies are ${p.clan.rival}.`]]:[]),['Parents',fam.join(' and ')],['Brothers and sisters',sb.length?sb.join(', ')+(yb?`, and more may come later`:''):yb?'None yet, but maybe someday':'None, you are an only child'],['Pet',p.pet?`${p.pet.n} the ${p.pet.k}`:'No pet'],['Schooling',p.school?{public:'Public school',private:'Private school',tutor:'A private tutor at home',temple:'Lessons at the temple school'}[p.stype]:'No school. Most children like you learn at home and work young.'],['Hidden talents','Six talents rolled from 1 to 100. Practice hobbies to find them.']];
 $('app').innerHTML=`<div class="card"><div class="scene" style="border-radius:14px 14px 0 0">${sceneSVG()}</div><div class="create">
 <div><h2>${esc(fullName(p.name,p.last,p.nk))}</h2><p class="lead">This is the life chance gave you. Start it, or roll again.</p></div>
 <dl class="facts">${F.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
 <div class="btns"><button class="ch main" id="go">Begin this life<small>You will start as a baby</small></button><button class="ch" id="re">Roll again<small>Same choices, new birth</small></button><button class="ch" id="bk">Change my choices<small>Back to the start</small></button></div></div></div>`;
 $('go').onclick=()=>{st.scr='play';st.age=0;st.year=p.birthY;st.season=ri(0,3);st.npcs=[];st.log=[];st.done={};st.hy={};st.energy=0;D=[];babyScene();st.sc.d=[];save();render()};
 $('re').onclick=()=>{st.p=rollLife(st.form);save();render()};
 $('bk').onclick=()=>{st.scr='create';save();render()};
}
function meter(l,v){return `<div class="m">${l}<b>${v}</b><div class="bar"><i style="width:${v}%"></i></div></div>`}
function sidePanels(){
 const p=st.p,born=p.sibs.filter(s=>st.age>=-s.d);
 const pa=x=>x.dead?', passed away':x.a!=null?`, age ${x.a+st.age}`:'';const fam=[[p.mom.n,`Mother, ${p.mom.job}, ${p.mom.p}${pa(p.mom)}${p.divorced?', lives apart':''}`],[p.dad.n,`Father, ${p.dad.job}, ${p.dad.p}${pa(p.dad)}${p.divorced?', lives apart':''}`],...born.map(s=>[s.n,`${s.d>0?'Older':'Younger'} ${s.g==='girl'?'sister':'brother'}, age ${st.age+s.d}${s.out?', moved out':''}`]),...(p.pet?[[p.pet.n,`Family ${p.pet.k}`]]:[]),...(p.partner&&npc(p.partner)&&p.rs?[[npc(p.partner).n,{dating:'Dating',engaged:'Engaged',married:`Your ${SPOUSE(npc(p.partner))}`,partners:'Your partner'}[p.rs]+(secretCouple()?' (secret)':'')+`, love ${npc(p.partner).rom||0}`]]:[]),...(p.kids||[]).map(k=>[k.n,`${k.g==='girl'?'Daughter':'Son'}, age ${st.age-k.b}${k.dead?', passed away':k.out?(k.home?', grown up, lives at home':k.near?', grown up, lives nearby':', grown up, moved away'):''}`]),...(p.grand?[['Grandchildren',String(p.grand)]]:[])];
 const fr=known().filter(n=>n.meter>=40),acq=known().filter(n=>n.meter>=20&&n.meter<40),more=known().length-fr.length-acq.length;
 const tl=Object.keys(p.found).map(k=>{const t=p.tal[k];return[TAL[k],t>=80?'Rare gift':t>=60?'Real knack':t>=40?'Okay at it':'Just for fun',p.sk[k]]});
 return `<aside class="side">
 <section class="card panel"><h3>Family</h3><ul class="ppl">${fam.map(([n,s])=>`<li><span class="n">${esc(n)}</span><div class="s">${esc(s)}</div></li>`).join('')}</ul><div class="fm" style="margin-top:10px">Family bond<div class="bar"><i style="width:${p.fam}%"></i></div>${p.fam}</div></section>
 <section class="card panel"><h3>Friends</h3>${fr.length?`<ul class="ppl">${fr.map(n=>`<li><span class="n">${esc(n.n)}</span> <span class="s">${esc(meterLabel(n.meter))}</span><div class="s">${esc(PERS[n.pers])}${typeof dereLabel==='function'&&dereLabel(n)?', '+dereLabel(n):''}${st.age>=13&&n.grp?`, ${esc(GRP[n.grp])}`:''}${p.date===n.id?', dating'+(secretCouple()?' (secret)':'')+`, love ${n.rom||40}`:p.partner===n.id?({dating:', dating',engaged:', engaged',married:', married',partners:', your partner'}[p.rs]||'')+(secretCouple()?' (secret)':''):p.crush===n.id?', your crush':''}${n.love&&n.love.s!=='crush'&&(!n.love.sec||n.love.told)&&typeof lvName==='function'?`, ${n.love.s==='married'?(n.love.sec?'secretly with':'married to'):'dating'} ${esc(lvName(n))}`:''}${n.kind==='newcomer'?`, from ${esc(n.from)}`:''}${n.known?`, ${esc(REL[n.rel].n)}`:''}</div><div class="fm"><div class="bar"><i style="width:${n.meter}%"></i></div>${n.meter}</div></li>`).join('')}</ul>`:'<p class="empty">No friends yet. Spend time with people to become friends.</p>'}${acq.length?`<h3 style="font-size:16px;margin:12px 0 6px">Acquaintances</h3><ul class="ppl">${acq.map(n=>`<li><span class="n">${esc(n.n)}</span> <span class="s">${esc(PERS[n.pers])}</span><div class="fm"><div class="bar"><i style="width:${n.meter}%"></i></div>${n.meter}</div></li>`).join('')}</ul>`:''}${more>0?`<p class="empty">Plus ${more} ${more===1?'person':'people'} you barely know.</p>`:''}</section>
 ${typeof farPanel==='function'?farPanel():''}${rivals().length?`<section class="card panel"><h3>Rivals</h3><ul class="ppl">${rivals().map(n=>`<li><span class="n">${esc(n.n)}</span> <span class="s">${rivLabel(n.riv)}</span><div class="s">${esc(PERS[n.pers])}</div><div class="fm"><div class="bar"><i style="width:${n.riv}%;background:var(--bad)"></i></div>${n.riv}</div></li>`).join('')}</ul><p class="empty">Rivals can become friends again if you make peace.</p></section>`:''}
 <section class="card panel"><h3>Talents found</h3>${tl.length?`<ul class="ppl">${tl.map(([a,b,c])=>`<li><span class="n">${esc(a)}</span> <span class="s">${esc(b)}, skill ${c}</span></li>`).join('')}</ul>`:'<p class="empty">Practice hobbies to discover what you are good at.</p>'}</section>
 ${p.items&&Object.keys(p.items).length?`<section class="card panel"><h3>Your things</h3><ul class="ppl">${Object.keys(p.items).map(k=>{const it=SHOP.find(x=>x.k===k);return it?`<li><span class="n">${esc(cap(it.n[p.era]||k))}</span></li>`:''}).join('')}</ul></section>`:''}
 <section class="card panel"><h3>Life journal</h3>${st.log.length?`<div class="log">${st.log.map(l=>`<div>${esc(l.t)}<em>Age ${l.a}${l.s?', '+l.s.toLowerCase():''}</em></div>`).join('')}</div>`:'<p class="empty">Your big moments will be written here.</p>'}</section>
 <section class="card panel"><h3>Settings</h3><div class="btns"><button class="ch" data-a="toggleRace">Unfair treatment because of race: ${raceOn()?'On':'Off'}<small>Tap to turn ${raceOn()?'off':'on'}. Only the 1800s and 1950s.</small></button></div></section>
 <section class="card panel"><h3>Start over</h3><div class="btns"><button class="ch" data-a="newlife">${st.confirm?'Tap again to erase this life':'Start a new life'}<small>${st.confirm?'This cannot be undone':'Erases this saved game'}</small></button>${st.confirm?'<button class="ch" data-a="cancelNew">Keep playing<small>Never mind</small></button>':''}</div></section>
 </aside>`;
}
function renderPlay(){
 const p=st.p,c=cty(),sc=st.sc,ss=p.stats;
 $('where').textContent=`${p.town}, ${c.n} · ${ERAS[p.era].l}`;
 const when=st.yearly?`Age ${st.age} · ${yr(st.year)}`:st.age<5?`Age ${st.age} · ${yr(st.year)}`:`Age ${st.age} · ${SEASONS[st.season]} ${yr(st.year)}`;
 const pips=st.age>=5?`<span>Energy <span class="pips">${Array.from({length:maxE()},(_,i)=>`<i class="${i<st.energy?'on':''}"></i>`).join('')}</span></span>`:'';
 $('app').innerHTML=`<div class="grid play"><div class="card">
 <div class="stats"><div class="who"><h2>${esc(fullName(p.name,p.last,p.nk))}</h2><span class="when">${when}</span></div>
 <div class="meters">${meter('Happiness',ss.happy)}${meter('Health',ss.health)}${meter('Smarts',ss.smarts)}${meter('Looks',ss.looks)}</div>
 <div class="row2"><span>Family: <b>${clsName()}</b></span><span>Coins: <b>${p.coins}</b></span>${st.age>=8&&p.repu?`<span>Known as: <b>${repLabel()}</b></span>`:''}${p.gr!=null&&!st.adult&&((st.age<13&&p.school&&st.age>=6)||p.path==='school')?`<span>Grades: <b>${grL(p.gr)}</b></span>`:''}${p.clan?`<span>Clan honor: <b>${p.clan.honor}</b></span>`:''}${p.job?`<span>Job: <b>${esc(p.job.n)}</b></span>`:''}${st.adult&&job()?`<span>Job: <b>${esc(cap(jt()))}</b></span>`:''}${st.adult&&p.college?`<span>Studying: <b>${esc(p.major)}</b></span>`:''}${p.debt?`<span>Debt: <b>${p.debt}</b></span>`:''}${p.fame>=20&&typeof fameL==='function'?`<span>Fame: <b>${fameL()}</b></span>`:''}${typeof extraStats==='function'?extraStats():''}${p.jailT>0?`<span>In jail: <b>${p.jailT} ${st.yearly?'yr':'seasons'} left</b></span>`:''}${p.immig&&st.year-p.immig.y<6?`<span>From: <b>${esc(p.immig.from)}</b></span>`:''}${p.path&&p.path!=='school'&&st.age>=13&&!st.adult?`<span>Path: <b>${esc({apprentice:'Apprentice '+(p.trade||''),faith:'Faith and learning',warrior:'Warrior training',work:'Working',tutor:'Tutor'}[p.path])}</b></span>`:''}${pips}</div></div>
 <div class="scene">${sceneSVG()}</div>
 <div class="story" aria-live="polite"><h3>${esc(sc.h)}</h3>${sc.t.map(x=>`<p>${esc(x)}</p>`).join('')}
 ${sc.d.length?`<div class="chips">${sc.d.map(([l,u])=>`<span class="chip ${u?'up':'dn'}">${esc(l)}</span>`).join('')}</div>`:''}
 ${sc.hint?`<p class="hint">${esc(sc.hint)}</p>`:''}
 <div class="choices">${sc.c.map((o,i)=>`<button class="ch${o.m?' main':''}" data-i="${i}">${esc(o.t)}${o.s?`<small>${esc(o.s)}</small>`:''}</button>`).join('')}</div></div></div>
 ${sidePanels()}</div>`;
}
function renderChapter(){
 const p=st.p,c=cty(),fr=known().filter(n=>n.meter>=40).slice(0,4),tl=Object.keys(p.found),teen=st.chap==='teen'||st.chap==='twenties',tw=st.chap==='twenties';
 $('where').textContent=`${p.town}, ${c.n} · ${ERAS[p.era].l}`;
 $('app').innerHTML=`<div class="card"><div class="scene" style="border-radius:14px 14px 0 0">${sceneSVG()}</div><div class="create">
 <div><h2>${esc(p.name)}'s ${tw?'twenties':teen?'teen years':'childhood'}</h2><p class="lead">${tw?`You are ${st.age} now. Here is your life so far.`:teen?`You are 18 now, an adult. Here is who you became.`:'You are 13 now. Childhood is over and the teen years are about to begin. Here is who you became.'}</p></div>
 <dl class="facts"><div><dt>Happiness</dt><dd>${p.stats.happy}</dd></div><div><dt>Health</dt><dd>${p.stats.health}</dd></div><div><dt>Smarts</dt><dd>${p.stats.smarts}</dd></div><div><dt>Looks</dt><dd>${p.stats.looks}</dd></div>
 <div><dt>Closest friends</dt><dd>${fr.length?fr.map(n=>`${esc(n.n)} (${esc(meterLabel(n.meter).toLowerCase())})`).join(', '):'No close friends yet'}</dd></div>
 <div><dt>Talents</dt><dd>${tl.length?tl.map(k=>esc(TAL[k])).join(', '):'None found yet'}</dd></div><div><dt>Family bond</dt><dd>${p.fam}</dd></div><div><dt>Coins saved</dt><dd>${p.coins}</dd></div>${teen?`<div><dt>Known as</dt><dd>${repLabel()}</dd></div><div><dt>Schooling or training</dt><dd>${esc(p.path==='school'?`Graduated with a ${grL(p.gr)} average`:{apprentice:`Trained as a ${p.trade}`,faith:'Trained in faith and learning',warrior:'Trained as a warrior',work:'Worked full time',tutor:'Studied with a tutor'}[p.path]||'')}</dd></div>${p.date&&npc(p.date)?`<div><dt>Sweetheart</dt><dd>${esc(npc(p.date).n)}</dd></div>`:''}${rivals().length?`<div><dt>Rivals</dt><dd>${rivals().map(n=>esc(n.n)).join(', ')}</dd></div>`:''}${p.dream?`<div><dt>Dream</dt><dd>To become ${esc(p.dream)}</dd></div>`:''}${tw?`<div><dt>Work</dt><dd>${job()?esc(cap(jt())):'Not working right now'}</dd></div><div><dt>Education</dt><dd>${(p.edu2||[]).includes('college')?`${esc(UNI[p.era])} degree in ${esc(p.major)}`:p.college?`Still at ${esc(UNI[p.era])}`:'No degree'}</dd></div><div><dt>Home</dt><dd>${p.home?esc(p.home.n):'With your parents'}</dd></div>${p.debt?`<div><dt>Debt</dt><dd>${p.debt} coins</dd></div>`:''}`:''}`:''}</dl>
 <div><h3 style="font-size:20px;margin-bottom:8px">Moments you remember</h3><div class="log" style="max-height:none">${st.log.slice(0,12).map(l=>`<div>${esc(l.t)}<em>Age ${l.a}</em></div>`).join('')}</div></div>

 <div class="btns">${tw?`<button class="ch main" data-a="contAdult">Continue your life<small>Love, family and old age</small></button>`:teen?`<button class="ch main" data-a="adultStart">Begin adult life<small>College, work and more</small></button>`:`<button class="ch main" data-a="teenStart">Begin your teen years<small>Ages 13 to 18</small></button>`}<button class="ch" data-a="newlife">${st.confirm?'Tap again to start over':'Start a new life'}<small>${st.confirm?'This erases this life':'Try another era or family'}</small></button></div></div></div>`;
}
function render(){
 if(st.p&&st.scr!=='create')ensure();setColors();
 if(st.scr==='create')renderCreate();else if(st.scr==='reveal')renderReveal();else if(st.scr==='chapter')renderChapter();else if(st.scr==='end')renderEnd();else renderPlay();
}
document.addEventListener('click',e=>{
 const rc=e.target.closest('[data-race]');if(rc){st.form.race=rc.dataset.race;st.form.ask=0;save();render();return}
 const o=e.target.closest('.opt');if(o){st.form[o.dataset.set]=o.dataset.val;if(o.dataset.set==='era'&&o.dataset.val!=='med'&&st.form.cls==='royal')st.form.cls='rich';if(o.dataset.set==='era'&&(o.dataset.val==='c19'||o.dataset.val==='c50'))st.form.ask=1;save();render();if(st.form.ask)document.querySelector('.modal .ch')?.focus();return}
 const b=e.target.closest('[data-i]');if(b&&st.sc){const c=st.sc.c[+b.dataset.i];if(c)act(c.a,c.d);return}
 const a=e.target.closest('[data-a]');if(a)act(a.dataset.a);
});
window.__g=()=>({st,C});window.__ev=(id,c)=>{const e=EVM[id];const cc=c||(e.ctx?e.ctx():{});if(!cc)return 0;evScene(id,cc);render();return 1};window.__roll=f=>{const s0=st;try{st={...st,p:null};return rollLife(f)}finally{st=s0}};
function start(data){
 if(data&&data.scr)st=data;else{try{const s=localStorage.getItem(KEY);if(s)st=JSON.parse(s)}catch(e){st=null}}
 if(!st||!st.scr)st={scr:'create',form:{name:'',g:'girl',era:'mod',cls:'comfortable'}};
 if(!st.form)st.form={name:'',g:'girl',era:'mod',cls:'comfortable'};
 render();
}
window.claude?.hot?.snapshot?.(()=>st);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
window.__A=A;window.__heat=v=>heat(v);
