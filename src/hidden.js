// ===== HIDDEN HUNTERS + DECOY NEWCOMERS (Petra 2026-12-12). Loads after papers.js.
// p.nc = newcomers [{n,role,g,y,real,id,hy,cleared}]. The real hunter is one of them; nobody is labeled until spotted (h.spot).
const ncL=()=>{const p=st.p,h=hn();p.nc=p.nc||[];return p.nc.filter(x=>!x.cleared&&(x.real?(h&&h.y===x.hy):st.year-x.y<6))};
const ncName=x=>x.id!=null&&npc(x.id)?npc(x.id).first:x.n;
const ncWho=x=>x.id!=null?ncName(x):`the ${x.role}, ${x.n}`;
const _hNewHD=hNew;hNew=function(young){const h=_hNewHD(young);const p=st.p;p.nc=p.nc||[];p.nc.push({n:h.n,role:h.role,g:h.g,y:st.year,real:1,hy:h.y,id:h.id});return h};
function ncDecoy(){const p=st.p;p.nc=p.nc||[];let x;
 if(!st.adult&&pr(.6)){const n=makeNPC('school');n.age=st.age+ri(-1,1);meetNPC(n,12,true);if(pr(.5))n.pers='nosy';x={n:n.n,role:'new kid in town',y:st.year,id:n.id}}
 else{const g=pr(.5)?'girl':'boy';x={n:fullName(R(NAMES[p.nk][g==='girl'?'g':'b']),surname(p.nk,g,p.era),p.nk),role:hRole(),g,y:st.year}}
 p.nc.push(x);return x}
const ncArriveTxt=x=>x.id!=null?`A new family moves to town, and their kid, ${ncName(x)}, starts hanging around with you. ${cap(P(npc(x.id)).s)} is friendly, and very curious.`:`A ${x.role}, ${x.n}, moves to town. ${cap(x.g==='girl'?'she':'he')} is friendly and polite with everyone.`;

// a hunter's arrival now looks exactly like any other newcomer
if(EVM.h_arrive){EVM.h_arrive.t=()=>{st.done['ha'+st.year]=1;const h=hNew(0),m=mg();const T=[ncArriveTxt(st.p.nc[st.p.nc.length-1])];
 if(pr(.5))T.push(`Around the same time, ${ncArriveTxt(ncDecoy()).replace(/^A /,'a ')}`);
 if(m.world&&pr(.5))T.push('That night, a message comes from the hidden world: "Be careful. A hunter has come to your town. We do not know who."');
 else if(TL('perc')>=25)T.push('Something about one of the new faces sets off alarm bells. You just cannot tell which one.');return T};
 EVM.h_arrive.c=()=>[['Keep your distance from newcomers','Better safe',()=>{heat(-2);return['You keep to yourself for a while.']}],['Be friendly to everyone','Nothing to hide here',()=>{if(pr(.4+TL('charm')/200+TL('lie')/250)){heat(-4);return['You are so normal and friendly that nobody gives you a second look.']}hHeat(4);return['You chat with the new people. One of them seems very interested in you. You are not sure which.']}]]}
if(EVM.h_early){const _t=EVM.h_early.t;EVM.h_early.t=function(){_t.apply(this,arguments);const x=st.p.nc[st.p.nc.length-1],d=ncDecoy();return[ncArriveTxt(x),`Not long after, ${ncArriveTxt(d).replace(/^A /,'a ')}`,'Lately, you have a strange feeling that someone is watching you. You cannot tell who, or why.']}}
// decoy newcomers keep arriving over the years (some are just nosy)
const NCEV=[{id:'h_decoy',get w(){return hn()?4:2},ages:[8,99999],era:SBERAS,ok:()=>{const m=mg();return m&&(spKnown()||hasGift()||(m.clues||[]).length>=2)&&!st.done['hd'+st.year]&&ncL().length<5},
 h:'A new face',t:()=>{st.done['hd'+st.year]=1;const x=ncDecoy();return[ncArriveTxt(x)]},c:()=>[['Say hello','Be friendly',()=>['You say hello. They seem nice.']],['Keep your distance','Just in case',()=>['You keep to yourself. Better safe than sorry.']]]}];
EV.push(...NCEV);for(const e of NCEV)EVM[e.id]=e;

// odd moments: until you spot the hunter, they can come from the hunter OR an innocent nosy newcomer
if(EVM.h_test){const _t=EVM.h_test.t;EVM.h_test.t=function(c){const h=hn();const r=_t.apply(this,arguments);if(h&&!h.spot){const L=ncL();const real=L.find(x=>x.real),fake=L.filter(x=>!x.real);const pick=fake.length&&pr(.5)?R(fake):real;
  if(pick){const old=hKid()?hKid().first:`The ${h.role}`;const nw=pick.id!=null?ncName(pick):`The ${pick.role}`;c.who=pick.real?'real':'decoy';return r.map(s=>s.split(old).join(nw))}}return r}}
// the "it all makes sense" moment no longer gives the hunter away
if(typeof beginSeason==='function'){const _bs=beginSeason;beginSeason=function(){const h=hn();if(h&&h.early&&!h.clicked&&!h.spot&&spKnown()){h.clicked=1;_bs();if(st.sc&&st.sc.t)st.sc.t.push('Suddenly the strange looks make sense. One of the newcomers might be a hunter. But which one?');return}_bs()}}

// figure out who it is
const _alHD=actList;actList=function(){const o=_alHD(),p=st.p,h=hn(),m=mg();if(!p||p.jailT>0||!m||!(spKnown()||hasGift()))return o;
 if(ncL().length&&(h&&!h.spot||((m.heat||0)>=10&&!h))){const i=o.findIndex(x=>x.a==='do'&&x.d==='rest');o.splice(i<0?o.length:i,0,{t:'Who is the hunter?',s:'Figure out which newcomer it is',a:'ncMenu'})}return o};
Object.assign(A,{
 ncMenu(){const L=ncL(),m=mg(),c=L.map((x,i)=>({t:`Accuse ${ncWho(x)}`,s:'If you are wrong, it will hurt',a:'ncAcc',d:st.p.nc.indexOf(x)}));
  c.push({t:'Watch them all closely',s:'Perception helps. 1 energy',a:'ncWatch'});if(m.world)c.push({t:'Ask hidden-world friends',s:'They have ways of knowing',a:'ncAsk'});c.push({t:'Back',s:'Pick something else',a:'menu'});
  scene('Who is the hunter?',[`New people in town lately: ${L.map(ncWho).join('; ')}.`,'One of them might be a hunter. Or none of them. Accusing the wrong person will hurt.'],c)},
 ncAcc(i){const x=st.p.nc[i],h=hn(),t=[];st.energy--;
  if(x.real&&h){h.spot=1;hHeat(5);t.push(`You look ${ncName(x)} straight in the eye and say it. For a second, the friendly mask slips. "So you figured it out." You were right. Now you both know.`)}
  else{x.cleared=1;heat(3);if(x.id!=null&&npc(x.id))fbump(npc(x.id),-25);bump('happy',-3);t.push(`${cap(ncName(x))} stares at you, shocked and hurt. "A WHAT? I just moved here!" They were just a ${x.role}. People start whispering that you are paranoid. And it makes them wonder what you are hiding.`)}
  afterAct('An accusation',t)},
 ncWatch(){const h=hn(),t=[];st.energy--;if(h&&!h.spot&&pr(.25+TL('perc')/120)){h.spot=1;if(typeof tlUp==='function')tlUp('perc',2);const x=ncL().find(x=>x.real);t.push(`You watch everyone carefully. Then you see it: ${x?ncName(x):'one of them'} slipping a notebook full of notes about you into a coat pocket. A hunter.`)}
  else{if(typeof tlUp==='function')tlUp('perc',1);const L=ncL().filter(x=>!x.real);if(L.length&&pr(.5)){t.push(`You notice ${ncName(R(L))} acting a little nosy. But nosy is not the same as a hunter... is it?`)}else t.push('You watch and watch, but nothing gives anyone away.')}
  afterAct('Watching',t)},
 ncAsk(){const h=hn(),t=[];st.energy--;if(h&&!h.spot&&pr(.55)){h.spot=1;const x=ncL().find(x=>x.real);t.push(`A friend in the hidden world comes back with a name: ${x?ncName(x):'one of the newcomers'}. "That one is a hunter. Be careful."`)}else t.push(h?'Your hidden-world friends are still trying to find out.':'Your hidden-world friends say none of the newcomers are hunters, as far as they can tell.');afterAct('A quiet question',t)}});

// ===== long-lived species age on their own clock (health/looks decline follows species lifespan)
{const _oay=oldAgeYear;oldAgeYear=function(t){const p=st.p,b=(typeof lifeBonus==='function')?lifeBonus():0;
 if(!b||b<=0||(typeof ageless==='function'&&ageless()))return _oay(t);
 const h0=p.stats.health,l0=p.stats.looks,d0=D.length;_oay(t);
 if(p.stats.health<h0)p.stats.health=h0;if(p.stats.looks<l0)p.stats.looks=l0;D=D.filter((x,i)=>i<d0||!(/Health|Looks/.test(x[0])&&!x[1]));
 const ea=st.age-b;if(ea>=50)bump('health',-ri(1,3)-(ea>=70?2:0));if(ea>=45&&pr(.3))bump('looks',-1)}}

// ===== faking your death resets fame (nobody knows the new you)
{const _llTF=A.llT;A.llT=function(){const p=st.p,had=(p.fame||0)>=20;const r=_llTF.apply(this,arguments);if(p.fame||p.fk){p.oldFame=Math.max(p.oldFame||0,p.fame||0);p.fame=0;p.fk=null;p.fameL0=null;{const j=p.career,c=j&&careers().find(x=>x.k===j.k);if(c&&c.big){p.career=null;if(st.sc&&st.sc.t)st.sc.t.push('A famous job cannot come with you either. Your new self will have to find new work.')}}if(had&&st.sc&&st.sc.t)st.sc.t.push('All the fame you built goes with your old name. To the world, you are a complete unknown now. Sometimes you hear people talk about "that famous person who died", and you just keep walking.')}return r}}
