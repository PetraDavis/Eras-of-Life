// ===== Start a family any time (not only when a random event comes up)
const ADOPTW=()=>({anc:'Take in an orphaned child',med:'Take in an orphan from the church',c19:'Adopt from the orphanage',c50:'Adopt a child',mod:'Adopt a child'}[st.p.era]);
const canKid=()=>{const p=st.p,k=p.kids||[];return st.adult&&st.age>=18&&st.age<=55&&k.length<6&&!k.some(x=>st.age-x.b<1)};
const _loveActsK=loveActs;
loveActs=function(){const o=_loveActsK(),p=st.p;if(canKid()&&(together()||(!partner()&&st.age>=25)))o.push({t:together()?'Talk about having kids':'Adopt a child on your own',s:(p.kids||[]).length?`You have ${(p.kids||[]).length}`:'Start a family',a:'family'});return o};
Object.assign(A,{
 family(){const p=st.p,sp=partner(),tg=together(),bio=tg&&sp&&sp.g!==p.g&&st.age<=45;const o=[];
  if(bio)o.push({t:'Try for a baby',s:'Grow the family',a:'family2',d:'baby'});
  if(st.age<=55)o.push({t:ADOPTW(),s:'Give a child a home',a:'family2',d:'adopt'});
  o.push({t:'Not right now',s:'Maybe later',a:'menu'});
  scene('A family of your own',[tg?`You and ${sp.first} talk late into the night about ${(p.kids||[]).length?'another child':'having kids'}.`:'You have been thinking about it for a long time. You do not need a partner to give a child a loving home.',...(tg&&sp&&sp.g===p.g&&!loveOpen()?['In these times, people may ask questions. You could say the child is a relative you are raising.']:[])],o)},
 family2(k){const p=st.p;st.energy--;p.noKids=0;const t=[];
  if(k==='baby'){if(pr(.65)){const n=A.newKid(0);t.push(`Months later, little ${n} is born. You have never been so tired or so happy.`)}else t.push('It does not happen this time. Maybe next year.')}
  else{const n=A.newKid(1);t.push(`You welcome ${n} into your home. From the very first day, ${n} is family.`)}
  afterAct('Family',t)}
});
