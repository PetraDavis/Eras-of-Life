// ===== LOOKS LEVELS BRING MORE CRUSHES AND RIVALS (Petra 2026-12-13). 0 Plain, 1 Average, 2 Good-looking, 3 Beautiful, 4 Stunning
const lkLv=()=>{const v=lk();return v>=84?4:v>=68?3:v>=50?2:v>=30?1:0};
const LKADM=[.33,1,1.5,2,3],LKJEAL=[0,0,1,3,5];
// admirers: how often someone gets a crush on you
if(EVM.ad_hint)Object.defineProperty(EVM.ad_hint,'w',{get:()=>5*LKADM[lkLv()]+(st.p.college?3:0),configurable:true});
// Plain: crushes mostly come from close friends who like you for you
{const _ap=admPick;admPick=function(){if(lkLv()===0){const L=admCands(false).filter(n=>n.meter>=40);if(L.length&&pr(.8)){const n=R(L);st.p.adm={id:n.id,s:1};return n}}
 if(lkLv()>=2&&pr(lkLv()===4?.35:.15)&&st.npcs.length<npcCap()+2){const n=makeNPC(st.adult?'neighbor':'school');n.age=st.adult?st.age+ri(-4,4):st.age+ri(-1,1);meetNPC(n,8,true);st.p.adm={id:n.id,s:1};return n}
 return _ap.apply(this,arguments)}}
// two admirers at once: Beautiful and up, much more at Stunning
if(EVM.ad_two){const e=EVM.ad_two,o=e.ok;e.ok=()=>o()&&lkLv()>=3;Object.defineProperty(e,'w',{get:()=>lkLv()>=4?7:3,configurable:true})}
// secret notes come a bit more often the better you look
if(EVM.nt_note)Object.defineProperty(EVM.nt_note,'w',{get:()=>5*[.6,1,1.2,1.5,2][lkLv()],configurable:true});
// jealousy rivals step up with looks (Good-looking small, Beautiful every few years, Stunning often)
if(EVM.x_jealous){const e=EVM.x_jealous,o=e.ok,cd=()=>[99,99,5,3,2][lkLv()];
 e.ok=()=>{const p=st.p;if(o())return true;return lkLv()>=2&&rivals().length<3&&p.xjY!==st.year&&(p.lkjY==null||st.year-p.lkjY>=cd())&&(lkLv()>2||pr(.4))};
 Object.defineProperty(e,'w',{get:()=>2+standout()*2+LKJEAL[lkLv()],configurable:true});const t0=e.t;e.t=c=>{st.p.lkjY=st.year;return t0(c)}}
if(EVM.x_turn){const e=EVM.x_turn;Object.defineProperty(e,'w',{get:()=>3*(1+[0,0,.2,.5,1][lkLv()]),configurable:true})}
// Stunning: jealous rivals hold a grudge longer
{const _nr=newRival;newRival=function(why){const n=_nr.apply(this,arguments);if(n&&lkLv()>=4&&/jeal/.test(why||'')){n.riv=Math.max(n.riv,58);n.lkGrudge=1}return n}}
// Stunning: rivals more likely to go after your crush or date
if(EVM.rv_steal){const e=EVM.rv_steal;Object.defineProperty(e,'w',{get:()=>3*[1,1,1.1,1.3,1.6][lkLv()],configurable:true})}
// Stunning: people stare
{const e={id:'lk_stare',w:2,ages:[13,60],ok:()=>lkLv()>=4&&st.p.lkSY!==st.year,h:'People stare',
 t:()=>{st.p.lkSY=st.year;return[R(['Walking through town, you notice heads turning. Someone walks right into a post.','A stranger stops mid-sentence to stare at you, then forgets what they were saying.','You catch three different people sneaking looks at you in one afternoon. It is a lot.'])]},
 c:()=>[['Enjoy it','Smile back',()=>{bump('happy',3);if(st.p.repu)rbump('pop',2);return['You smile. Somebody sighs. You try not to laugh.']}],['Keep your head down','Too much attention',()=>{bump('happy',-1);return['You pull up your collar and walk faster.']}]]};EV.push(e);EVM[e.id]=e}
