const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
 const eras=['anc','med','c19','c50','mod'],cls=['poor','working','comfortable','rich'];
 const runs=+process.argv[2]||10,off=+process.argv[3]||0;const issues=new Map();
 for(let r=off;r<off+runs;r++){
  const pg=await b.newPage();await pg.route(/fonts/,x=>x.abort());
  const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
  await pg.goto('file:///mnt/project-files/game/index.html');
  await pg.evaluate(()=>localStorage.clear());await pg.reload();
  const era=process.env.ROYAL?'med':eras[r%5],c=process.env.ROYAL?'royal':cls[Math.floor(r/5)%4];
  await pg.fill('#nm','Tess');await pg.click(`[data-set=era][data-val=${era}]`);
  if(await pg.$('[data-race]'))await pg.click('[data-race=on]');
  await pg.click(`[data-set=cls][data-val=${c}]`);await pg.click('#roll');await pg.click('#go');
  const res=await pg.evaluate(()=>{const bad=[],trail=[];let steps=0,end='';const seen={};
   while(steps<8000){steps++;
    const txt=document.querySelector('#app').innerText;
    if(/undefined|NaN|\[object|null/.test(txt))txt.split('\n').filter(l=>/undefined|NaN|\[object|null/.test(l)).forEach(x=>bad.push(x.slice(0,140)));
    const h=document.querySelector(".story h3");if(h){seen[h.innerText]=1;trail.push(h.innerText+" | "+[...document.querySelectorAll(".choices .ch")].map(x=>x.innerText.split("\n")[0]).join(","))}
    const ts=document.querySelector('[data-a=teenStart],[data-a=adultStart],[data-a=contAdult]');if(ts){ts.click();continue}
    const btns=[...document.querySelectorAll('.choices .ch')];
    if(!btns.length){const s=window.__g().st;end=s.scr+' '+s.chap+' age '+s.age;break}
    let ok=btns.filter(x=>!/^Back|Save your coins|not enough yet|cannot afford it yet/.test(x.innerText));if(!ok.length)ok=btns;
    try{ok[Math.floor(Math.random()*ok.length)].click()}catch(e){bad.push('CLICKERR '+e.message);break}
   }
   const s=window.__g().st,p=s.p;
   return {trail:trail.slice(-8),steps,end,bad,n:Object.keys(seen).length,info:`${p.era}/${p.cls} ${window.__g().C[p.era][p.cn].n} path=${p.path} gr=${p.gr} rep=${JSON.stringify(p.repu)} rivals=${s.npcs.filter(n=>n.riv>=30).length}/${s.log.filter(l=>/rival/.test(l.t||l)).length} npcs=${s.npcs.length} coins=${p.coins} items=${Object.keys(p.items).join(',')} lic=${p.license||0} car=${p.career?p.career.k+p.career.lvl:''} edu=${(p.edu2||[]).join('+')} debt=${p.debt||0} home=${p.home?p.home.i:''} cls2=${p.cls} job=${p.job?p.job.n:''} date=${p.date||''} rs=${p.rs||''} kids=${(p.kids||[]).length} grand=${p.grand||0} ret=${p.retired||0} age=${s.age} log=${s.log.length} clan=${p.clan?p.clan.honor:""} royal=${p.royal||0} heir=${p.heir||0} ruler=${p.ruler||0} warn=${p.warn||0} dead=${(s.dead||"").slice(0,50)} rs=${p.rs} fl=${s.npcs.filter(n=>n.love).map(n=>n.love.s[0]).join("")} x=${p.fame||0}/${p.record||0}/${p.crimes||0}/${p.immig?p.immig.from:""}/${p.cases||0} far=${s.npcs.filter(n=>n.far).length}/${s.npcs.filter(n=>n.lost).length} ke=${(p.kids||[]).map(k=>(k.sch||"-")+(k.col?"C":"")+(k.kpath||"")).join(",")} sec=${(p.secrets||[]).map(s=>s.k+s.out).join(",")} biz=${p.biz?p.biz.lvl+":"+p.biz.rep:"-"} hist=${s.log.filter(l=>/Lived through/.test(l.t||l)).length} sib=${p.sibs.map(x=>(x.wed?"W":"")+(x.kids||0)).join(",")} adm=${s.log.filter(l=>/crush on you|Picked|Started dating|Started going out/.test(l.t||l)).length}`};
  });
  console.log(`run ${r} steps ${res.steps} end=${res.end} scenes=${res.n} ${res.info}`);
  if(!res.end)console.log(res.trail.join("\n"));
  for(const x of res.bad)issues.set(x,era);
  if(errs.length)console.log('  ERR',errs.slice(0,3).join(' | '));
  await pg.close();
 }
 console.log('issues:\n'+[...issues].slice(0,40).map(x=>x[1]+': '+x[0]).join('\n'));
 await b.close();
})();
