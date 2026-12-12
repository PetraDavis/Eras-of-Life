// ===== Per-species hunter traps, escape tricks and government demands (Petra 2026-12-12). Non-gory. Loads after harvest.js.
const SPH={
 vampire:{trap:'They wait until midday, when you are deep asleep. Garlic is strung over every window, and the hunter has a wooden stake on their belt, just in case.',want:'They plan to hand you over to a society that studies vampires.',esc:['Wait for nightfall','You are strongest in the dark'],et:'The moment the sun sets, your strength floods back. You are out of the window and gone before they even turn around.'},
 fae:{trap:'The hunter lays out cold iron chains and smiles. "Promise you will come quietly, and I will not need these." A fae promise binds forever.',want:'They want to make you grant their wishes, bound by your own promise.',esc:['Answer in riddles','Promise nothing, lie about nothing'],et:'You talk in such clever circles that the hunter ends up promising to let YOU go. A deal is a deal, even for hunters.',sp:['Make a promise with a loophole','Smarts helps',()=>pr(.35+st.p.stats.smarts/250)]},
 elf:{trap:'A rich collector has hired a hunter to bring you in. "A real elf," the hunter says. "My client has a glass room waiting for you."',want:'They plan to sell you to a rich collector of rare things.',esc:['Sing them to sleep','An old elven lullaby'],et:'You hum a lullaby older than the town. One by one, the hunters\' eyes close, and you walk right past them.'},
 dwarf:{trap:'The hunters lure you into an old mine shaft, then rig a cave-in behind you. "Dig us gold," they shout down, "and we might let you out."',want:'They want you to dig for gold until they are rich.',esc:['Dig your own way out','Stone listens to dwarves'],et:'You put your hands on the rock and feel where it is weak. By morning you have tunneled out the other side of the hill.'},
 merfolk:{trap:'There are nets hidden under the water at your favorite swimming spot, and the hunter is waiting on the bank with an empty barrel.',want:'They plan to sell you to a traveling showman, or an aquarium.',esc:['Slip into the water','Any water will do'],et:'You wriggle free and dive into the nearest water. In the water, nobody on earth can catch you.'},
 giant:{trap:'A whole gang of hunters comes for you at once, with heavy chains and a wagon.',want:'They plan to sell you to a circus, or to an army.',esc:['Snap the chains','You are stronger than they think'],et:'You take a deep breath and pull. The chains snap like string. The hunters drop everything and run.'},
 dryad:{trap:'The hunter is standing by your home tree with a lit torch. "Come with me," they say, "or the tree burns."',want:'They want you far away from your tree, where you are weak.',esc:['Call the roots','The forest protects its own'],et:'Roots burst up from the ground and wrap around the hunter\'s boots. The torch falls into a puddle. Your tree is safe.',sp:['Stand by your tree','Protect it no matter what',()=>pr(.5+TL('magic')/200)]},
 demon:{trap:'An exorcist-hunter corners you with a flask of holy water and a book of prayers, chanting loudly.',want:'They want to "cast the demon out of you," which would only hurt you.',esc:['Melt the locks with heat','Your anger burns'],et:'Heat pours off you until the iron locks glow and soften. You push the door open and walk out into the night.'},
 angel:{trap:'Hunters rarely bother your kind, but a strange cult does. They surround you, smiling. "Come with us. We will build you a temple."',want:'They want to keep you forever and worship you.',esc:['Blind them with light','A flash of pure gold'],et:'You let your light blaze out. Everyone covers their eyes, and when they can see again, you are gone.'},
 wechuge:{trap:'Wilderness trackers have followed your footprints for weeks. Now they have you surrounded in the snowy woods.',want:'They want to bring back "the wild man" as proof, alive.',esc:['Vanish into the snow','The cold is your home'],et:'You walk into a blizzard that nobody else can see through. The trackers lose your trail completely.',sp:['Let the spirit roar','Scare them off',()=>{if(typeof spirit==='function')spirit(10);return pr(.7)}]},
 aracinia:{trap:'The hunters come wearing fireproof cloaks and thick venom-proof gloves, carrying torches. They have done their homework.',want:'They want your silk and your venom, every season, forever.',esc:['Climb and spin a silk rope','Up the walls and away'],et:'You scuttle straight up the wall, spin a silk rope across the rooftops, and swing away into the dark.'},
 felisari:{trap:'A cage is hidden behind a bowl of cream, and buckets of water are rigged above the doorway.',want:'They plan to sell you as an "exotic pet" to a rich family.',esc:['Slip through the bars','Cats fit anywhere'],et:'You squeeze through bars nobody thought you could fit through and land silently on your feet outside.'},
 starborn:{trap:'They strike on a cloudy night with a new moon, when you are at your weakest and your glow is gone.',want:'They want your stardust. All of it, forever.',esc:['Turn insubstantial','Hard when you are weak'],et:'You let yourself go thin as starlight. It takes everything you have, but you drift right through the wall.',hard:1}
};
const spHere=()=>{const m=mg();return m&&m.known&&SPH[m.sp]?m.sp:null};
const spEscCh=()=>{const s=spHere();return (s&&SPH[s].hard?.35:.55)+TL('magic')/200};
// hunter trap
const SPHEV=[{id:'h_trap',w:5,ages:[10,1000],era:SBERAS,ok:()=>typeof hn==='function'&&hn()&&spHere()&&(mg().heat||0)>=40&&!st.gc&&!st.done['htr'+st.year],h:'A trap',
 t:()=>{st.done['htr'+st.year]=1;return[SPH[spHere()].trap]},
 c:()=>{const s=spHere(),H=SPH[s],m=mg(),o=[];
  o.push([H.esc[0],H.esc[1],()=>{if(pr(spEscCh())){heat(-10);m.escapes=(m.escapes||0)+1;if(typeof tlUp==='function')tlUp('magic',2);return[H.et]}return spCaught()}]);
  if(H.sp)o.push([H.sp[0],H.sp[1],()=>{if(H.sp[2]()){heat(-6);return[s==='wechuge'?'The wild spirit rises and lets out a roar that shakes the snow from the trees. The trackers run and do not stop running.':s==='dryad'?'You stand in front of your tree and do not move. Something in your eyes makes the hunter lower the torch and back away.':'You make the promise, but it is so cleverly worded that it binds the hunter, not you. They leave, confused and furious.']}return spCaught()}]);
  o.push(['Run','Stealth helps',()=>{if(pr(.35+TL('stealth')/150)){heat(-4);return['You slip away before the trap closes.']}return spCaught()}]);
  if(m.world)o.push(['Signal the hidden world','Help is close',()=>{heat(-12);return['Your hidden-world friends arrive just in time and spring the trap on the hunters instead.']}]);
  return o}}];
EV.push(...SPHEV);for(const e of SPHEV)EVM[e.id]=e;
function spCaught(){const s=spHere(),H=SPH[s];scene('Caught by hunters',[`The trap closes. ${H.want}`],[{t:H.esc[0],s:'Try again, now that you know the trap',a:'spEsc',d:'h'},...(known().some(n=>n.meter>=60)||mg().world?[{t:'Wait for rescue',s:'Your friends will look for you',a:'spEsc',d:'r'}]:[]),{t:'Bide your time',s:'Wait for a chance',a:'spEsc',d:'w'}]);return null}
A.spEsc=function(d){const s=spHere(),H=s?SPH[s]:null,m=mg(),t=[];
 const flee=x=>{const p=st.p;const nt=R(cty().t.filter(y=>y!==p.town))||p.town;p.town=nt;m.moved=1;m.heat=15;for(const n of known())n.meter=cl(n.meter-10);if(typeof hEnd==='function')hEnd(`Escaped from hunters and moved to ${nt}.`);x.push(`You do not dare go home. You start over in ${nt}.`);return x};
 if(st.gc){ // escaping the government with your species trick
  if(H&&pr(spEscCh()+.05)){st.gc=null;m.govRec=`Escaped from ${govPlace()} using ${H.esc[0].toLowerCase()}`;log(m.govRec+'.');m.escapes=(m.escapes||0)+1;scene('Escape!',A.gFlee([H.et]),[nxt()]);return}
  bump('health',-3);bump('happy',-4);scene('Caught again',['It does not work this time. They are ready for it now.'],[{t:'Wait to be released',s:'Nothing else to do',a:'gc',d:'rel'}]);return}
 if(d==='h'&&H&&pr(spEscCh()+.1)){heat(-6);afterAct('Free!',flee([H.et]));return}
 if(d==='r'){bump('happy',4);afterAct('Rescued!',flee(['Days later, your friends find you and break you out in the middle of the night.']));return}
 bump('happy',-10);bump('health',-5);if(st.p.coins>0)st.p.coins=Math.floor(st.p.coins/2);afterAct('Free, at last',flee(['It takes weeks, but one night a guard falls asleep and you finally slip away. You lost a lot of time, and a lot of what you owned.']))};

// government: what they want from each species (Starborn and Aracinia already have harvesting)
const SPG={
 vampire:{w:'They take blood samples every week. They think you might hold the secret to living forever.',job:'helping with their immortality research'},
 fae:{w:'They want you to make fae deals for them, with their enemies.',job:'making deals for the government'},
 elf:{w:'They watch you very closely, but then they offer you a job as a diplomat to the hidden world.',job:'working as a diplomat to the hidden world'},
 dwarf:{w:'They want you working in their mines and weapons workshops.',job:'working in their mines and workshops'},
 merfolk:{w:'They want you for secret navy and ocean research work.',job:'doing secret ocean work'},
 giant:{w:'They keep pushing you to become a soldier.',job:'serving as their soldier'},
 dryad:{w:'They mostly just watch you, and seem to think you are harmless.',soft:1,job:'reporting to them every season'},
 angel:{w:'They mostly leave you alone and just watch, a little nervous of you.',soft:1,job:'reporting to them every season'},
 demon:{w:'They treat you as dangerous and keep you on a very short leash.',hard:1,job:'checking in with them every week'},
 wechuge:{w:'They lock you up as a threat and test your wild spirit, trying to make it rise.',hard:1,job:'living under their watch'},
 felisari:{w:'They are very interested in how quietly you move. They want to train you as a spy.',job:'working as their spy'}
};
const _gcSP=A.gc;
A.gc=function(k){const g=st.gc,m=mg(),s=m&&m.known?m.sp:null,G=s&&SPG[s];
 if(g&&G&&(k==='t1'||k==='t2')&&!g.spw){g.spw=1;if(G.soft)g.hb=1;if(G.hard)g.strong=1;if(s==='wechuge'&&typeof spirit==='function')spirit(15);g.job=G.job;
  const r=_gcSP.apply(this,arguments);if(st.sc&&st.sc.t)st.sc.t.splice(1,0,G.w);if(st.sc&&st.sc.c&&!G.soft)st.sc.c.splice(1,0,{t:'Pretend you cannot do what they want',s:'Lying helps',a:'spGovLie'});return r}
 const r=_gcSP.apply(this,arguments);
 if(k==='ref'&&st.sc&&st.sc.c&&spHere())st.sc.c.unshift({t:SPH[spHere()].esc[0],s:'Your own escape trick',a:'spEsc',d:'g'});
 if(k==='deal'&&g&&g.job&&m){m.govRec=`Agreed to keep ${g.job} for ${govWho()}`}
 return r};
A.spGovLie=function(){const g=st.gc;if(!g){afterAct('Free',['You are free now.']);return}if(pr(.35+TL('lie')/150)){g.hb=1;g.strong=0;scene('Holding on',['You act clumsy, weak and useless at the very thing they want. They lose interest fast.'],[{t:'Wait to be released',s:'They may decide you are harmless',a:'gc',d:'rel'}])}else{g.strong=1;scene('Holding on',['They see right through you. "Nice try," they say, and write something in your file.'],[{t:'Wait to be released',s:'It could take a long time',a:'gc',d:'rel'},...(spHere()?[{t:SPH[spHere()].esc[0],s:'Your own escape trick',a:'spEsc',d:'g'}]:[])])}};
// gov tests per species
const _govTestSP=govTest;
govTest=function(){const s=mg()&&mg().sp;return {elf:'They check how fast you heal and how good your hearing is, then quietly ask what the hidden world wants',dwarf:'They test how much you can lift and how long you can work underground',giant:'They measure your strength with machines that keep breaking',demon:'They test how hot you can make the room, with guards standing ready',angel:'They test whether your light can really heal, very politely',felisari:'They time how silently you can cross a room and how far you can see in the dark'}[s]||_govTestSP()};
