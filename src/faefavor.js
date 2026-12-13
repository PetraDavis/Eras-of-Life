// ===== FAE FAVORS get called in (Petra 2026-12-12). m.favor 1 = owed, 2 = done. m.favorY = year it comes due, m.favorZ = 'small'|'medium'|'big'. m.fcurse = curse until you make it right.
if(EVM.m_favor)EVM.m_favor.ok=()=>false;
const _fdPriceFF=A.fdPrice;
A.fdPrice=function(k){const fd=st.fd?{...st.fd}:{};const m=mg();const n=m?m.deals.length+1+(fd.big||0):1;const r=_fdPriceFF.apply(this,arguments);
 if(k==='favor'&&m){m.favorY=st.year+ri(1,5);m.favorZ=(SP[fd.g]||fd.g==='human')?'big':(n>=3||(m.gifts&&m.gifts[fd.g]>=2))?'medium':'small'}return r};
const FAVZ={small:['letter','seed','sing','memory'],medium:['child','steal','lie'],big:['name','court','betray']};
const FAVT={letter:'"Carry this sealed letter to the old well at the crossroads. Do not open it. Do not read it. Do not let it get wet."',
 seed:'"Plant this seed under your window on the night of the full moon, and water it with a single tear."',
 sing:'"There is a party in the glade tonight. You will sing for us until the moon goes down."',
 memory:'"One happy memory. Just one. I get to choose which."',
 child:'"A little fae needs a safe place to hide for a whole season. Keep it in your home and tell no one."',
 steal:'"A human stole a silver comb from our queen. It sits on a shelf in the big house on the hill. Bring it back."',
 lie:'"An elf will ask you whether you saw me at the river last week. You will say no."',
 name:'"When you have your first child, I will give them their true name. Not you. Me."',
 court:'"You will serve at the fae court for one year. Pouring wine, carrying trains, bowing very low."',
 betray:`"Tell me a secret that a friend trusted you with. A real one."`};
const favDue=()=>{const m=mg();if(!m||m.favor!==1)return false;if(m.favorY==null){m.favorY=st.year+ri(0,2);m.favorZ=m.favorZ||'small'}return st.year>=m.favorY};
const smaller=z=>z==='big'?'medium':z==='medium'?'small':null;
const FFEV=[{id:'m_favor2',w:0,ages:[5,1000],h:'The fae wants its favor',
 ctx:()=>{const m=mg(),z=m.favorZ||'small';let v=R(FAVZ[z]);if(v==='betray'&&!known().some(n=>n.meter>=40))v='court';if(v==='lie'&&(m.nolie===1||(spec()&&spec().nolie&&m.known)))v='steal';return{z,v}},
 t:c=>{const m=mg();m.favorY=st.year+1;return[`One night, a cold breeze blows out every candle, and the fae you made a deal with is sitting at the foot of your bed. "Time for my favor," it says.`,FAVT[c.v]]},
 c:c=>{const m=mg();const o=[['Do the favor','A deal is a deal',()=>favDo(c)]];
  if(!c.barg)o.push(['Bargain for something smaller','Charm and Smarts help',()=>{c.barg=1;if(pr(.25+TL('charm')/200+st.p.stats.smarts/300)){const z=smaller(c.z);if(!z){m.favor=2;log('Talked the fae out of a favor.');return['You talk and talk. The fae laughs and laughs. "Oh, you are fun. Fine. Sing me one song, right now, and we are even." You do. The debt is paid.']}c.z=z;c.v=R(FAVZ[z]);if(c.v==='betray')c.v='court';if(c.v==='lie'&&m.nolie===1)c.v='steal';evScene('m_favor2',c);if(st.sc)st.sc.t=['The fae taps its chin. "Hmm. Fine. Something smaller, then."',FAVT[c.v]];return null}
   evScene('m_favor2',c);if(st.sc)st.sc.t=['The fae\'s smile goes thin. "No haggling. A deal is a deal."',FAVT[c.v]];return null}]);
  if(!c.loop)o.push(['Find a loophole','Smarts helps',()=>{c.loop=1;const w=st.p.ms&&st.p.ms.faeWise?.15:0;if(pr(.15+st.p.stats.smarts/250+w)){m.favor=2;log('Found a loophole in a fae deal.');bump('happy',5);return['"You said I would say yes when you asked," you point out. "Yes. There. I said it. You never said I had to DO it." The fae stares, then laughs until it cries. "Clever thing! Very well. We are even."']}evScene('m_favor2',c);if(st.sc)st.sc.t=['You try to find a loophole in the wording, but the fae is ahead of you. "Nice try," it purrs.',FAVT[c.v]];return null}]);
  o.push(['Refuse','Break the deal',()=>{m.favor=2;const k=R(['luck','looks','dreams']);m.fcurse={k};log('Refused a fae favor and was cursed.');D.push(['Fae curse!',false]);
   if(k==='looks'){m.fcurse.lk=Math.min(10,st.p.stats.looks-5);bump('looks',-m.fcurse.lk)}
   return[`The air turns cold. "Then you will have ${{luck:'bad luck',looks:'a plainer face',dreams:'nightmares'}[k]}," the fae hisses, "until you make it right." ${{luck:'Coins slip through your fingers, and everything goes a little bit wrong.',looks:'When you look in the mirror, your face seems duller, somehow.',dreams:'That night, the nightmares begin.'}[k]}`]}]);return o}}];
EV.push(...FFEV);for(const e of FFEV)EVM[e.id]=e;
function favDo(c){const m=mg(),p=st.p,t=[];m.favor=2;m.faeResp=(m.faeResp||0)+1;log(`Paid a fae favor (${c.v}).`);
 if(c.v==='letter'){bump('health',-1);t.push('You carry the letter through the dark. At the well, a pale hand reaches up out of the water and takes it. You do not look back.')}
 if(c.v==='seed'){bump('happy',2);t.push('By morning, a silver flower has grown under your window. It hums softly at night.')}
 if(c.v==='sing'){bump('health',-2);bump('happy',4);t.push('You sing all night in a glade full of dancing fae. Your voice is hoarse for a week, but it was strangely wonderful.')}
 if(c.v==='memory'){bump('happy',-3);t.push(`The fae plucks out a memory: ${R(['your first snowfall','a summer picnic with your family','the first time you laughed with your best friend'])}. You know it was happy, but you can not remember it at all.`)}
 if(c.v==='child'){bump('happy',3);bump('fam',-2);t.push('A tiny fae with dragonfly wings lives under your bed for a season, stealing sugar and singing at night. You grow very fond of it.')}
 if(c.v==='steal'){if(pr(.4+TL('stealth')/150)){if(typeof tlUp==='function')tlUp('stealth',2);t.push('You slip into the big house at night and slip out again with the silver comb. Nobody ever knows.')}else{heat(8);t.push('You get the comb, but a servant sees someone running from the house. There is talk in town.')}}
 if(c.v==='lie'){t.push('The elf asks. You say no. The elf looks at you for a long moment, then nods and leaves. You feel strange about it for days.');if(m.nolie===1)t.push(curse('lying'))}
 if(c.v==='name'){m.fbName=1;t.push('You agree. Someday, a fae will whisper a true name to your firstborn. You hope it is a kind one.')}
 if(c.v==='court'){bump('fam',-5);for(const n of known())n.meter=cl(n.meter-4);bump('smarts',3);t.push('You serve a whole year at the glittering fae court. When you come home, only one night has passed, but you feel a year older inside, and you know things nobody else does.')}
 if(c.v==='betray'){const f=R(known().filter(n=>n.meter>=40));if(f){fbump(f,-20);f.betrayed=1;t.push(`You tell the fae a secret ${f.first} trusted you with. Somehow, ${f.first} finds out. Things are never quite the same between you.`)}}
 t.push('"Good," says the fae. "We are even." The fae folk will speak of you with a little more respect now.');return t}
// forced when due
const _nextFF=A.next;
A.next=function(){if(!st.dead&&!st.gc&&favDue()&&!st.done['ff'+st.year]){st.done['ff'+st.year]=1;evScene('m_favor2',EVM.m_favor2.ctx());return}_nextFF()};
// curse effects + making it right
const _newYearFF=newYear;
newYear=function(){_newYearFF();try{const m=mg();if(m&&m.fcurse){if(m.fcurse.k==='luck'&&st.p.coins>0)st.p.coins--;if(m.fcurse.k==='dreams'){bump('happy',-4);bump('health',-1)}}}catch(e){console.error(e)}};
const _magicActsFF=magicActs;
magicActs=function(){const o=_magicActsFF();const m=mg();if(m&&m.fcurse)o.push({t:'Make it right with the fae',s:'End the curse',a:'ffRight'});return o};
A.ffRight=function(){const m=mg(),t=[];st.energy--;if(!m.fcurse){afterAct('The fae',['There is nothing to make right.']);return}
 if(sbE&&sbE()&&(m.dust||0)>=1){m.dust--;t.push('You leave a jar of stardust at the edge of the glade. The fae accepts it greedily.')}else{bump('health',-2);t.push('You go to the glade at midnight and do the favor you refused, plus a little extra, just to be safe.')}
 if(m.fcurse.k==='looks'&&m.fcurse.lk)bump('looks',m.fcurse.lk);m.fcurse=null;log('Made it right with the fae.');t.push('"Fine," sighs the fae. "The curse is lifted." You feel it melt away like frost in the sun.');afterAct('The fae',t)};
// panel
const _magicPanelFF=magicPanel;
magicPanel=function(){let h=_magicPanelFF();const m=mg();if(!h||!m||!m.fcurse)return h;return h.replace('</ul>',()=>`<li><span class="n">Fae curse</span><div class="s">${esc({luck:'Bad luck',looks:'A plainer face',dreams:'Nightmares'}[m.fcurse.k])}, until you make it right</div></li></ul>`)};
// a favor is only owed if you really paid with one (fix 2026-12-13): clears a favor with no matching deal
{const fx=()=>{const m=mg();if(m&&m.favor===1&&!(m.deals||[]).some(d=>d.p==='favor')){m.favor=0;m.favorY=null;m.favorZ=null}};
 const _bs=beginSeason;beginSeason=function(){fx();return _bs.apply(this,arguments)};const _nx=A.next;A.next=function(){fx();return _nx.apply(this,arguments)}}
