// ===== FAME. p.fame 0-100, p.fk = talent behind it.
const FAMEK={music:{anc:'singer and lyre player',med:'troubadour',c19:'opera singer',c50:'rock and roll singer',mod:'pop star'},
 stage:{anc:'actor in the great theater',med:'traveling player',c19:'stage actor',c50:'movie star',mod:'TV and movie star'},
 sport:{anc:'champion runner at the games',med:'jousting champion',c19:'circus acrobat',c50:'baseball star',mod:'pro athlete'},
 words:{anc:'poet',med:'storyteller and poet',c19:'novelist',c50:'bestselling author',mod:'bestselling author'},
 art:{anc:'sculptor',med:'painter',c19:'painter',c50:'artist',mod:'artist'},
 build:{anc:'inventor and builder',med:'master builder',c19:'inventor',c50:'inventor',mod:'inventor and tech founder'}};
const fameL=()=>{const f=st.p.fame||0;return f>=85?'Legend':f>=65?'Famous':f>=45?'Rising star':f>=20?'Local name':''};
const fameWho=()=>FAMEK[st.p.fk||'music'][st.p.era];
const NEWS=()=>({anc:'the town crier',med:'the traveling minstrels',c19:'the newspapers',c50:'the gossip magazines',mod:'social media'}[st.p.era]);
const bestTal=()=>{const p=st.p;const f=Object.keys(p.found||{});if(!f.length)return null;return f.sort((a,b)=>(p.tal[b]+(p.sk[b]||0))-(p.tal[a]+(p.sk[a]||0)))[0]};
const _adultActsF=adultActs;
adultActs=function(){const o=_adultActsF(),p=st.p;if(p.jailT>0)return o;const k=p.fk||bestTal();if(k&&(p.fk||(p.tal[k]>=55&&(p.sk[k]||0)>=6))){const i=o.findIndex(x=>x.a==='hobbyMenu');o.splice(i<0?o.length:i,0,{t:p.fk?`Perform as a ${fameWho()}`:'Chase your dream',s:p.fk?`Fame: ${fameL()||'Unknown'}`:`Try to become famous for ${TAL[k].toLowerCase()}`,a:'fameGo'})}return o};
Object.assign(A,{
 fameGo(){const p=st.p,t=[];st.energy--;if(!p.fk){p.fk=bestTal();p.fame=p.fame||5;log(`Set out to become a famous ${fameWho()}.`);t.push(`You decide to really go for it. You want to be a famous ${fameWho()}.`)}
  const k=p.fk,s=p.tal[k]/2+(p.sk[k]||0)+lk()/5+ri(-15,25);skill(k,1);
  if(s>=75){const g=ri(5,10);p.fame=cl((p.fame||0)+g);bump('happy',6);bump('coins',Math.round(p.fame/10));rbump('pop',2);t.push(R([`It goes brilliantly. People are talking about you. Fame +${g}.`,`The crowd goes wild. Someone asks for your autograph! Fame +${g}.`,`Word spreads fast. More and more people know your name. Fame +${g}.`]))}
  else if(s>=45){p.fame=cl((p.fame||0)+2);bump('happy',2);t.push(R(['It goes okay. A few new fans, nothing huge.','Solid work. You are getting better, one step at a time.']))}
  else{bump('happy',-4);t.push(R(['It flops. Barely anyone shows up, or cares. Ouch.','You make a big mistake in front of everyone. You will bounce back.']))}
  const L=fameL();if(L&&L!==p.fameL0){p.fameL0=L;log(`Became known as: ${L.toLowerCase()}.`);t.push(`People now think of you as a ${L.toLowerCase()}!`)}
  afterAct('Chasing fame',t)}
});
// yearly: fame pays, slowly fades if you stop
const _nyF=newYear;
newYear=function(){_nyF.apply(this,arguments);const p=st.p;if(!p||st.dead)return;if(st.adult&&job()){const j=job(),c=careers().find(x=>x.k===j.k);if(c&&c.big&&c.t){p.fk=p.fk||c.t;p.fame=cl((p.fame||0)+j.lvl*4+2)}}if(!p.fame)return;p.coins+=Math.round(p.fame*p.fame/400);p.fame=cl(p.fame-ri(1,3))};
const _imprF=impression;
impression=function(n){const r=_imprF(n),f=st.p.fame||0;if(f>=45){r.s+=Math.round(f/12);if(pr(.4))r.notes.push(`${n.first} recognizes you! "Wait, are you THE ${st.p.name}?"`)}return r};
const fameOk=m=>()=>(st.p.fame||0)>=m;
const FMV=[
{id:'fa_fans',w:4,once:0,ages:[16,90],ok:fameOk(40),h:'Fans everywhere',t:()=>[`You cannot even ${R(['buy bread','walk down the street','eat dinner out'])} without people crowding around you. "${st.p.name}! Over here!"`],
 c:()=>[['Sign autographs and smile','Love your fans',()=>{st.p.fame=cl(st.p.fame+3);bump('happy',3);bump('health',-1);return['It takes an hour, but you make everyone feel special.']}],['Wear a disguise','Just one normal day',()=>{bump('happy',4);return['Big hat, plain clothes. Nobody recognizes you. Bliss.']}]]},
{id:'fa_rumor',w:4,once:0,ages:[16,90],ok:fameOk(35),h:'A rumor in the news',t:()=>[`${cap(NEWS())} are spreading a wild rumor: that you ${R(['secretly cannot stand your fans','are rude to waiters','are about to quit forever','are feuding with another star','got a strange new pet'])}. It is not even true!`],
 c:()=>[['Laugh it off with a joke','Charm wins',()=>{if(pr(.6)){st.p.fame=cl(st.p.fame+3);return['Your joke is so good that people forget the rumor.']}return['Some people still believe it. Oh well.']}],['Set the record straight','Tell the truth',()=>{rbump('nice',2);return['You explain calmly. Most people believe you.']}],['Ignore it','It will pass',()=>{st.p.fame=cl(st.p.fame-2);return['It takes a few weeks, but people move on to the next story.']}]]},
{id:'fa_pressure',w:3,once:0,ages:[16,90],ok:fameOk(50),h:'The pressure of fame',t:()=>['Everyone wants something from you. Shows, meetings, photos, favors. You are exhausted.'],
 c:()=>[['Take a break','Your health comes first',()=>{bump('health',5);bump('happy',4);st.p.fame=cl(st.p.fame-4);return['You disappear for a while. It is exactly what you needed.']}],['Push through','The show must go on',()=>{bump('health',-6);st.p.fame=cl(st.p.fame+4);return['You keep going. Your fans love it. Your body does not.']}],['Lean on your friends','You are not alone',()=>{const f=bestFriend();if(f){fbump(f,6);return[`${f.first} comes over with snacks and makes you laugh until you forget the pressure.`]}bump('happy',2);return['You call home. Your family reminds you who you really are.']}]]},
{id:'fa_award',w:3,once:0,ages:[18,90],ok:fameOk(60),h:'A big honor',t:()=>[`You are being honored ${R({anc:['at the great festival with a crown of olive leaves'],med:['at the royal court'],c19:['with a medal at a grand ceremony'],c50:['at a fancy awards show'],mod:['at a huge awards show on live TV']}[st.p.era])}.`],
 c:()=>[['Give a heartfelt speech','Thank everyone',()=>{st.p.fame=cl(st.p.fame+5);bump('happy',8);log('Won a big honor.');return['You thank your family, your friends, and your very first fans. People cry. You cry.']}],['Keep it short and funny','Make them laugh',()=>{st.p.fame=cl(st.p.fame+4);bump('happy',7);log('Won a big honor.');return['Ten seconds, one great joke, huge applause.']}]]},
{id:'fa_charity',w:3,once:0,ages:[18,90],ok:fameOk(40),h:'Using your fame for good',t:()=>['A hospital for children needs money. They ask if you would help.'],
 c:()=>[['Put on a charity show','Help with your talent',()=>{rbump('nice',6);st.p.fame=cl(st.p.fame+3);bump('happy',6);return['You raise enough for a whole new wing. The kids make you a giant thank-you card.']}],['Donate coins','Quietly',()=>{bump('coins',-Math.min(10,st.p.coins));rbump('nice',4);return['You give without telling anyone. It feels right.']}],['Say you are too busy','Not now',()=>{st.p.fame=cl(st.p.fame-2);return['They understand. You feel a bit guilty.']}]]},
{id:'fa_oldfriend',w:3,once:0,ages:[20,90],ok:()=>fameOk(45)()&&known().length>0,ctx:()=>pickFriend(10),h:c=>`${npc(c.f).first} wants a favor`,t:c=>[`Now that you are famous, ${npc(c.f).n} shows up asking for ${R(['a loan','free tickets for the whole family','help getting famous too'])}.`],
 c:c=>{const n=npc(c.f);return[['Help them','They were there before the fame',()=>{fbump(n,8);bump('coins',-Math.min(5,st.p.coins));return[`${n.first} hugs you. "You never forgot where you came from."`]}],['Say no kindly','Boundaries',()=>{fbump(n,-4);return[`${n.first} says it is fine. You are not sure it is.`]}]]}}
];
EV.push(...FMV);for(const e of FMV)EVM[e.id]=e;
// big-talent careers also bring fame when promoted
const _hireF=A.hire;
A.hire=function(k,t){_hireF.apply(this,arguments);const c=careers().find(x=>x.k===k);if(c&&c.big&&c.t&&!st.p.fk){st.p.fk=c.t;st.p.fame=st.p.fame||8}};
