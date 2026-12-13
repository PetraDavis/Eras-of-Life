// ===== Rheumatologist (a special mention for Petra's mom) and joint healers in older eras
CAR.mod.push({k:'rheum',L:['rheumatology fellow','rheumatologist','head of rheumatology'],e:'med',m:'medicine',pay:88});
CAR.c50.push({k:'rheum',L:['rheumatology resident','rheumatologist','chief of rheumatology'],e:'med',m:'medicine',pay:70});
CAR.c19.push({k:'rheum',L:['spa doctor\'s assistant','rheumatism doctor','famous spa physician'],e:'college',m:'medicine',pay:40});
CAR.med.push({k:'rheum',L:['bone-setter\'s apprentice','bone-setter','famous bone-setter'],e:'none',pay:12});
CAR.anc.push({k:'rheum',L:['healer\'s helper','joint healer','famous healer of aching bones'],e:'none',pay:11});
if(typeof FCAR!=='undefined'){FCAR.b.push({k:'rheum',L:['rheumatology fellow','joint-regen specialist','head of the joint-regen clinic'],e:'med',pay:90});FCAR.d.push({k:'rheum',L:['clinic rheumatologist','senior rheumatologist','chief of the tower joint clinic'],e:'med',pay:78,sc:55})}
const isRheum=()=>{const j=job();return !!j&&j.k==='rheum'&&!st.p.jailT};
const RHEV=[
{id:'rh_patient',w:5,once:0,ages:[18,75],ok:isRheum,h:'A patient in pain',
 t:()=>{const old=['anc','med'].includes(st.p.era);const who=R(['an old farmer','a young teacher','a retired dancer','a grandmother','a factory worker']);return[old?`${cap(who)} comes to you, hands so stiff ${R(['they','she','he'])} can barely hold a cup.`:`${cap(who)} comes in with swollen, aching joints. ${R(['It has been getting worse for months.','Mornings are the hardest.','Some days they cannot open a jar.'])}`]},
 c:()=>{const old=['anc','med'].includes(st.p.era);return[
  ['Take your time with them','Listen carefully',()=>{const j=job();j.perf=cl(j.perf+3);bump('happy',4);return[old?'You work warm oils into the joints and show them gentle stretches. A week later they come back smiling.':'You listen to everything, run the right tests, and start a treatment plan. A few months later they can garden again. They bring you tomatoes.']}],
  ['Keep it quick','Lots of patients today',()=>{bump('coins',1);return['You help them and move on to the next patient. It is a long, busy day.']}]]}},
{id:'rh_puzzle',w:3,once:0,ages:[22,75],ok:()=>isRheum()&&!['anc','med'].includes(st.p.era),h:'A tricky diagnosis',
 t:()=>['A patient has strange symptoms: tired all the time, a rash, sore joints that move around. Three other doctors could not figure it out.'],
 c:()=>[['Dig into it','Run more tests, read everything',()=>{st.energy=Math.max(0,st.energy-1);if(pr(.45+st.p.stats.smarts/220)){const j=job();j.perf=cl(j.perf+8);bump('happy',6);log('Solved a tricky diagnosis as a rheumatologist.');return['You finally spot it: an autoimmune condition hiding in plain sight. With the right treatment, your patient gets their life back. Your colleagues are impressed.']}bump('happy',-2);return['You try everything, but the answer will not come yet. You refer them on, and keep thinking about it at night.']}],
  ['Ask a colleague','Two heads are better',()=>{const j=job();j.perf=cl(j.perf+3);return['You and a colleague work it out together over coffee. Teamwork saves the day.']}]]},
{id:'rh_research',w:2,once:0,ages:[28,75],ok:()=>isRheum()&&['mod','c50'].includes(st.p.era)&&job().lvl>=1,h:'A research idea',
 t:()=>['You notice a pattern in your patients that nobody has written about. It could lead to a better treatment for arthritis.'],
 c:()=>[['Write it up','Long nights, big payoff?',()=>{bump('health',-2);if(pr(.35+st.p.stats.smarts/250)){const j=job();j.perf=cl(j.perf+12);bump('happy',10);bump('coins',8);if(typeof bump==='function'&&st.p.fame!=null)st.p.fame=(st.p.fame||0)+5;log('Published a research breakthrough in rheumatology.');return['Your paper is published, and doctors around the world start using your idea. Patients everywhere hurt a little less because of you.']}return['The research takes years and goes nowhere for now. But you learned a lot.']}],
  ['Focus on your patients','They need you now',()=>{bump('happy',2);return['You decide your patients come first. They are lucky to have you.']}]]}];
EV.push(...RHEV);for(const e of RHEV)EVM[e.id]=e;
