// ===== MOVING THROUGH THE ERAS (Petra 2026-12-13). Long-lived players move from Medieval -> 1800s -> 1950s -> Modern -> Future as the real year passes.
// Switch years: 1860, 1940, 2005, 2140. Ancient stays Ancient (no species lives 1,450 years).
const ECNEXT={med:['c19',1860],c19:['c50',1940],c50:['mod',2005],mod:['fut',2140]};
const ecNext=()=>{const p=st.p;if(!p)return null;if(p.era==='mod'&&p.fut)return null;const x=ECNEXT[p.era];return x&&st.year>=x[1]?x[0]:null};
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);if(st.p&&!st.dead&&ecNext())st.ecDue=1}}
{const _nx=A.next;A.next=function(){if(st.ecDue&&st.p&&!st.dead&&!st.gc&&ecNext()){st.ecDue=0;A.ecStart();return}_nx()}}
const ECTXT={
 c19:'Centuries have passed. Steam trains thunder across the land, telegraph wires hum overhead, and factories fill the cities with smoke. Gas lamps light the streets at night. People read newspapers every morning, and they argue about science, machines and the future.',
 c50:'The world has changed again. There are cars on every street, radios in every kitchen, and some families even have a television. People talk about rockets, the bomb and the Cold War. Teenagers dance to records and drink milkshakes.',
 mod:'The world has changed beyond recognition. Everyone carries a phone that knows everything. There are cameras everywhere, the internet never sleeps, and you can talk to anyone on the planet in a second. Hiding what you are just got a lot harder.',
 fut:'More than a century later, the world has changed once more. Robots, flying cars, and cities on the Moon and Mars. Whether this future is bright or dark depends on where, and how, you live.'};
Object.assign(A,{
 ecStart(){const to=ecNext();if(!to)return A.next();
  if(to==='fut'){scene('The world has changed',[ECTXT.fut,'What kind of future do you find yourself in?'],[{t:'A bright future',s:'Green cities, kind robots, colonies in space',a:'ecFut',d:'b'},{t:'A dark future',s:'Giant companies and a strict government',a:'ecFut',d:'d'},{t:'Let chance decide',s:'Find out as you go',a:'ecFut',d:pr(.5)?'b':'d'}]);return}
  A.ecGo(to,null)},
 ecFut(fv){const L=FUTC[fv];let opts;if(fv==='b')opts=L.map((x,i)=>i);else{const c=st.p.coins>=40?0:st.p.coins>=15?1:2;opts=[c,3,4,5]}
  scene('Where will you live?',[fv==='b'?'The future is bright. Where do you want to make your home?':'The future is dark. Where do you end up?'],opts.map(i=>({t:L[i].n==='Meridian City'?`Meridian City, ${L[i].t[0].replace(/^the /,'')}`:cap(L[i].n),s:L[i].space?'Out in space':fv==='b'?'Here on Earth':'Somewhere to live',a:'ecFutGo',d:fv+':'+i})))},
 ecFutGo(d){const [fv,i]=d.split(':');A.ecGo('fut',{fv,cn:+i})},
 ecGo(to,f){const p=st.p,m=p.mg,from=p.era,oldC=C[from]&&C[from][p.cn],T=[ECTXT[to]];
  // where you live
  if(to==='fut'){const L=FUTC[f.fv],c=L[f.cn];p.era='mod';p.fut=f.fv;p.fhide=0;p.cn=f.cn;p.town=R(c.t);p.space=c.space?1:0;p.born=c.fp;p.score=f.fv==='b'?null:c.fp==='waste'?20:({rich:75,comfortable:62,working:52,poor:42}[p.cls]||50);T.push(`You make a new home in ${p.town}.`)}
  else{const L=C[to];let cn=oldC?L.findIndex(c=>c.n===oldC.n):-1;if(cn<0)cn=L.findIndex(c=>oldC&&c.n.split(' ')[0]===oldC.n.split(' ')[0]);if(cn<0)cn=Math.floor(Math.random()*L.length);p.era=to;p.cn=cn;p.town=R(L[cn].t);T.push(oldC&&L[cn].n===oldC.n?`You still live in ${L[cn].n}, now in ${p.town}.`:`The old borders are gone. You make a new home in ${p.town}, ${L[cn].n}.`)}
  // the people you knew
  const ll=n=>!!(n&&n.sp&&SP[n.sp]&&SP[n.sp].life>=100);let gone=0;
  for(const n of st.npcs){if(n.dead)continue;if(ll(n)){n.far=1;n.meter=cl((n.meter||0)-10);continue}n.dead=1;gone++}
  for(const k of p.kids||[])if(!k.dead&&!(k.sp&&SP[k.sp]&&SP[k.sp].life>=100)){k.dead=1;gone++}
  for(const s of p.sibs||[])s.dead=1;for(const k of ['mom','dad'])if(p[k])p[k].dead=1;
  const pt=typeof partner==='function'&&partner();if(pt&&!ll(pt)){p.partner=null;p.rs=null}
  if(gone)T.push('Everyone you knew who was only human is long gone now. Sometimes you visit old graves with names nobody else remembers.');
  if(st.npcs.some(n=>!n.dead&&ll(n)))T.push('A few long-lived friends are still out there somewhere. You could write to them.');
  if(p.pet&&!p.pet.mag){p.petsGone=p.petsGone||[];p.petsGone.push(`${p.pet.n} the ${p.pet.k}`);p.pet=null}
  // work, money and papers
  if(p.career){p.career=null;T.push('Your old job does not exist anymore. You will need to find new work.')}
  if(p.biz&&typeof bizVal==='function'){const v=bizVal();bump('coins',v);T.push(`You sell ${p.biz.n} for ${v} coins before the old world disappears.`);p.biz=null}
  if(p.pp){p.pp.birth=null;p.pp.travel=null;p.pp.noLic=1;T.push('Nobody has any record of you in this new world. You will need papers, real or forged.')}
  p.repu={nice:15,pop:5,trouble:0};
  // hunters and the government
  if(m){m.heat=Math.floor((m.heat||0)/2);m.gov=Math.floor((m.gov||0)/2);if(p.hn){p.hn=null}p.nc=[];m.moved=1;if(m.govJob||m.govPause)T.push(`The ${to==='fut'?'new government':'new government'} has inherited your old file. Your deal with them is still on.`)}
  p.eras=(p.eras||[]).concat([to]);log(`Lived on into the ${to==='fut'?'Future':to==='c19'?'1800s':to==='c50'?'1950s':'Modern day'}.`);
  scene('The world has changed',T,[nxt()]);try{save()}catch(e){}}});
