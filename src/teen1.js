// ===== Tribal lands (Ancient era clans: Celtic, Germanic, Norse)
Object.assign(NAMES,{
 ce:{g:['Aine','Brigid','Eithne','Grania','Niamh','Senna','Cara','Muirne'],b:['Bran','Cormac','Fergus','Conall','Drust','Eogan','Taran','Cathal'],l:[]},
 ge:{g:['Hilda','Gerda','Adala','Ermina','Gisela','Wilda','Frida','Odila'],b:['Arnulf','Gunther','Sigmund','Wulf','Odo','Liudolf','Hrodgar','Theodo'],l:[]},
 no:{g:['Astrid','Freydis','Gudrun','Ingrid','Sigrid','Thora','Ragna','Helga'],b:['Bjorn','Leif','Ragnar','Sven','Thorvald','Eirik','Gunnar','Halvar'],l:[]}
});
Object.assign(REL,{
 celtic:{n:'the Celtic gods, guided by the druids',p:'sacred grove',h:[[2,'Samhain','the end of the harvest, with bonfires and stories of spirits'],[0,'Beltane','great bonfires to welcome the summer']]},
 germanic:{n:'the old Germanic gods',p:'sacred grove',h:[[3,'Yule','the midwinter feast, with fires burning through the longest night'],[0,'the spring offering','a feast to thank the gods for the returning sun']]},
 norse:{n:'the Norse gods',p:'offering hall',h:[[3,'Yule','the midwinter feast, with fires, songs and roast meat'],[2,'Winter Nights','a feast as the long dark season begins']]}
});
const TRIBEHOME={poor:'a small, smoky {h} that you share with the animals in winter',working:'a sturdy {h} with a loom and a cooking fire',comfortable:'a big {h} near the chief\'s hall',rich:'the chief\'s great hall, always full of warriors and guests'};
const TRIBEJOBS={poor:['farmer','herder','fisher'],working:['smith','weaver','potter','boat builder'],comfortable:['trader','bard','healer'],rich:['clan chief','warrior noble','keeper of the clan\'s cattle']};
C.anc.push(
 {n:'Celtic lands',t:['a hillfort in Gaul','a village in Britannia','a lake village in Hibernia','a farm in the hills'],snow:1,land:'stones',clan:'ce',hut:'roundhouse',a:[['neu','ce',100,'Celtic']],r:[['celtic',100]]},
 {n:'Germanic tribes',t:['a village in the great forest','a farm by the Rhine','a settlement near the Elbe','a camp in the hills'],snow:1,land:'longhouse',clan:'ge',hut:'longhouse',a:[['neu','ge',100,'Germanic']],r:[['germanic',100]]},
 {n:'Scandinavia',t:['a fjord village','a farm by the sea','a lakeside farmstead','an island village'],snow:1,land:'longhouse',clan:'no',hut:'longhouse',a:[['neu','no',100,'Norse']],r:[['norse',100]]}
);
const CLANA=['Wolf','Raven','Boar','Stag','Bear','Salmon','Eagle','Oak','Fox','Hawk'];
const HERO2={'Celtic lands':'Cú Chulainn, the hero who guarded a whole kingdom alone','Germanic tribes':'the clever smith Wayland, who escaped a cruel king on wings he made','Scandinavia':'Thor fishing for the giant sea serpent'};
Object.assign(HERO,HERO2);
function jobsFor(era,c,cls){return c&&c.clan?TRIBEJOBS[cls]:JOBS[era][cls]}
function homeTxt(cls){const c=st.p?cty():null;return c&&c.clan?TRIBEHOME[cls].replace('{h}',c.hut):HOME[st.p.era][cls]}
const npcCap=()=>(st.adult?24:st.age>=13?16:9)+st.npcs.filter(n=>n.far||n.dead).length;
const ageOk=e=>e.ages?st.age>=e.ages[0]&&st.age<=e.ages[1]:st.age<13;
const own=k=>!!(st.p&&st.p.items&&st.p.items[k]);
const cap=s=>s[0].toUpperCase()+s.slice(1);
// ===== personality voices
const VERB={kind:'says warmly',shy:'says quietly',bossy:'announces',funny:'jokes',brave:'grins',curious:'says',moody:'mutters',honest:'says plainly'};
const VOICE={
 greet:{kind:['I saved you the best spot. Are you hungry? I brought extra.','I was hoping you would come! How are you, really?'],shy:['Oh! Hi. I, um... I am really glad you came.','Hi... I did not think you would want to hang out with me today.'],bossy:['Finally! Okay, here is the plan, and no changing it.','You are late. Never mind, I already decided what we are doing.'],funny:['Look who showed up! I was about to send a search party. Just me. With a snack.','Quick, act normal. Wait, that IS your normal? Kidding. Hi!'],brave:['There you are! I found something awesome to climb. You in?','Let us do something nobody has ever dared to do. Or at least something fun.'],curious:['Hi! Did you know some birds can sleep while flying? Anyway, what is new with you?','Oh good, you are here. I have so many questions about yesterday.'],moody:['Oh. It is you. ...Okay, fine, I am glad you came. Do not make it weird.','Ugh, today is the worst. Well, slightly less worse now.'],honest:['Hi. Your collar is sticking up. Also, I am happy to see you.','I will be honest, I was getting bored. You fixed that.']},
 meet:{kind:['Hi, I am {N}! Do you want to sit with me?'],shy:['I am... {N}. Sorry, I am not very good at talking to new people.'],bossy:['I am {N}. You can be on my team. I am the captain, obviously.'],funny:['I am {N}, professional goofball. Nice to meet you, future best friend.'],brave:['I am {N}. I am not scared of anything. Except maybe spiders. Who are you?'],curious:['I am {N}! Where do you live? What do you like? Do you have a pet?'],moody:['I am {N}. ...You can stay, I guess.'],honest:['I am {N}. I do not like most people right away, but you seem okay.']},
 fun:{kind:['That was so much fun. Thanks for spending time with me.'],shy:['I had a really good time. I do not say that a lot.'],bossy:['See? My plan was perfect. You are welcome.'],funny:['Ten out of ten. Would goof around again.'],brave:['Again! Let us do it again, but faster!'],curious:['Why does time go so fast when you are having fun? Somebody should study that.'],moody:['Okay, that was actually fun. Do not tell anyone I said that.'],honest:['Best part of my week. No exaggerating.']},
 ask:{kind:['My family is great. We always look after each other. What about yours?'],shy:['We are pretty quiet at home. I like it that way.'],bossy:['I am basically in charge at my house. Well, I try to be.'],funny:['My family is loud. Like, really loud. Dinner is a comedy show.'],brave:['My big cousin taught me to never back down. I want to be just like them.'],curious:['Now you tell me about yours! What do you eat for breakfast?'],moody:['My family is... complicated. But thanks for asking. Really.'],honest:['My parents argue sometimes. But they always make up.']},
 secret:{kind:['I will keep it safe, I promise. Thank you for trusting me.'],shy:['I will never tell. Can I tell you one of mine?'],bossy:['Fine, your secret is safe. But you owe me one.'],funny:['My lips are sealed. Glued shut. With super glue.'],brave:['Anyone who tries to get it out of me will have to get past me.'],curious:['Wow. I have about twenty questions, but I will keep them to myself. And your secret too.'],moody:['I am not telling anyone. I know how it feels when people do.'],honest:['I will not lie to you, I am bad at secrets. But I will try really hard for this one.']},
 oops:{moody:['I was in a bad mood and it just slipped out. I am sorry. I really am.'],bossy:['Okay, I only told ONE person. It is not my fault they told everyone.'],_:['I am so sorry. I never meant for it to get out.']},
 gift:{kind:['You did not have to! Now I have to find something for you too.'],shy:['For me? Really? ...Thank you. I will keep it forever.'],bossy:['Hmm. Good choice. A very good choice, actually.'],funny:['Is it a live snake? No? Even better! Thank you!'],brave:['Whoa! This is awesome. I am taking it everywhere.'],curious:['Where did you find this? How does it work? I love it!'],moody:['...Nobody ever gets me anything. Thanks. I mean it.'],honest:['Okay, I honestly love this. You really know me.']},
 teaseok:{funny:['Oh, you want a joke battle? You are going down.'],brave:['Ha! Say that again, I dare you.'],_:['Hey!']},
 hurt:{kind:['Oh... okay. That kind of hurt my feelings.'],shy:['...'],bossy:['Excuse me? You do not get to talk to me like that.'],funny:['Ha... ha. Okay, that one actually stung.'],brave:['Not cool. Not cool at all.'],curious:['Why would you say that? Did I do something?'],moody:['Wow. Thanks a lot. I am going home.'],honest:['That was not funny. That was just mean.']},
 sorry:{kind:['Of course I forgive you. Friends make mistakes.'],shy:['It is okay. I was scared you did not want to be friends anymore.'],bossy:['Fine. Apology accepted. But do not do it again.'],funny:['I forgive you. My price is one snack. Two snacks.'],brave:['Forget it. We are good. Shake on it?'],curious:['Thanks for saying sorry. Can I ask why you did it?'],moody:['...Okay. I am still a little mad. But okay.'],honest:['Thanks. That actually means a lot to me.']},
 cheer:{kind:['Hey, it is going to be okay. I am right here.'],shy:['I do not know what to say. But I will sit with you.'],bossy:['Okay, here is what we are going to do to fix this.'],funny:['Want me to do my terrible chicken dance? It always works.'],brave:['Chin up. You have gotten through worse, and you will get through this.'],curious:['What happened? Tell me everything, from the start.'],moody:['Yeah, some days are just bad. I get it.'],honest:['That is rough. It is not your fault, though.']},
 dance:{kind:['You look great! Come on, let us dance!'],shy:['I do not really dance... but maybe one song. With you.'],bossy:['Everyone, make room. We are doing this properly.'],funny:['Behold, my famous noodle dance!'],brave:['Let us be the first ones on the dance floor!'],curious:['Who picked this music? I want to know how they chose it.'],moody:['I said I would come. I did not say I would dance. ...Okay, one song.'],honest:['The music is a bit cheesy. Let us dance anyway.']},
 rumor:{kind:['That is not true, and even if it were, it is nobody\'s business.'],shy:['People are saying things... I did not believe them, I promise.'],bossy:['Give me names. I will deal with this.'],funny:['A rumor about you? At least it is not about my haircut again.'],brave:['Whoever started it can say it to my face.'],curious:['Wait, who started it? Let us figure out where it came from.'],moody:['People are the worst. Ignore them. I do.'],honest:['I heard it. I told them it was a lie.']},
 group:{kind:['Sit with us! There is always room.'],shy:['You can sit here... if you want.'],bossy:['You are with us now. That is decided.'],funny:['Welcome to the coolest table. Membership costs one joke.'],brave:['Come on, you belong over here.'],curious:['Sit here, I want to hear what you think about everything.'],moody:['This table is fine. The others are worse.'],honest:['Our table is the best one. That is just a fact.']},
 congrats:{kind:['I am so proud of you!'],shy:['That was amazing... I knew you could do it.'],bossy:['Exactly as I predicted. Well done.'],funny:['Did you just become famous? Can I have your autograph?'],brave:['Yes! That is how it is done!'],curious:['How did you do that? You have to teach me.'],moody:['Okay, that was impressive. Fine. I admit it.'],honest:['I did not think you would pull it off. You did. Respect.']}
};
function say(n,k){if(!n)return '';const v=VOICE[k]||VOICE.greet;let l=R(v[n.pers]||v._||v.kind);l=l.replace('{N}',n.first);if(l==='...')return `${n.first} does not say anything. ${cap(P(n).s)} just looks at the ground.`;return `"${l}" ${n.first} ${VERB[n.pers]||'says'}.`}
// ===== teen data
const TGAMES={anc:['go swimming in the river','watch the wrestlers practice','wander through the market'],med:['wander the market stalls','fish at the millpond','watch the archers practice'],c19:['go skating on the pond','walk to the general store for candy','watch the trains come in'],c50:['go to the soda fountain','see a movie at the drive-in','listen to records'],mod:['go to the mall','play video games','get bubble tea']};
const GRP={sporty:'the sporty crowd',nerdy:'the brainy crowd',artsy:'the artsy crowd',popular:'the popular crowd',rebel:'the rebels'};
function grpOf(n){if(n.grp)return n.grp;let g=R(pt(n).grp||Object.keys(GRP));if(n.looks>=72&&pr(.35)&&n.pers!=='bookish')g='popular';n.grp=g;return g}
const CLUBS=[
 {k:'sport',t:'sport',g:'sporty',n:{anc:'the wrestling and running grounds',med:'archery practice on the green',c19:'the baseball club',c50:'the basketball team',mod:'the soccer team'}},
 {k:'drama',t:'stage',g:'artsy',n:{anc:'the festival chorus',med:'the traveling players',c19:'the school play',c50:'the school play',mod:'drama club'}},
 {k:'band',t:'music',g:'artsy',n:{anc:'lyre and drum lessons',med:'the musicians\' circle',c19:'the choir',c50:'marching band',mod:'band'}},
 {k:'art',t:'art',g:'artsy',n:{anc:'the pot painters\' workshop',med:'the painters\' workshop',c19:'the drawing class',c50:'art club',mod:'art club'}},
 {k:'debate',t:'words',g:'nerdy',n:{anc:'the debates in the square',med:'the riddle and poetry contests',c19:'the debating society',c50:'the debate club',mod:'the debate team'}},
 {k:'build',t:'build',g:'nerdy',n:{c19:'the inventors\' club',c50:'the model rocket club',mod:'robotics club'}},
 {k:'paper',t:'words',g:'nerdy',n:{c19:'the school paper',c50:'the school newspaper',mod:'yearbook'}},
 {k:'council',t:null,g:'popular',n:{c50:'student council',mod:'student council'}}
];
const clubOf=()=>CLUBS.find(c=>c.k===st.p.club);
function clubName(){const c=clubOf();return c?c.n[st.p.era]:'practice'}
const TEENJOBS={mod:[['cashier at the grocery store',4],['babysitter',3],['lifeguard at the pool',5],['dog walker',3],['cook at a burger place',4],['barista at a coffee shop',4]],c50:[['soda jerk at the drugstore',3],['paper route',3],['usher at the movie theater',3],['babysitter',3],['car wash attendant',4]],c19:[['errand runner for a shop',2],['clerk at the general store',3],['newspaper seller',2]]};
const TRADES={anc:['potter','smith','scribe','weaver','builder','healer'],med:['blacksmith','carpenter','baker','weaver','stonemason','bookbinder'],c19:['printer','carpenter','dressmaker','blacksmith','telegraph operator','watchmaker'],tribe:['smith','weaver','boat builder','healer','bard']};
const DANCE={mod:['the homecoming dance','the winter formal','prom'],c50:['the homecoming dance','the sock hop','senior prom'],c19:['the harvest barn dance','the winter social','the spring ball'],med:['the harvest dance on the green','the midwinter feast','the May Day dance'],anc:['the harvest festival dance','the midwinter feast','the spring festival dance']};
const SHOP=[
 {k:'treat',c:1,n:{anc:'honey cakes',med:'a sweet bun',c19:'penny candy',c50:'a milkshake',mod:'snacks and a soda'},f:()=>{bump('happy',3);return'Delicious. Gone in about a minute.'}},
 {k:'book',c:3,n:{anc:'a scroll of stories',med:'a small book of tales',c19:'an adventure novel',c50:'a stack of comic books',mod:'a new book series'},f:()=>{bump('smarts',2);skill('words',1);return'You read it in one go and want more.'}},
 {k:'toy',c:3,max:12,keep:1,n:{anc:'a painted wooden toy',med:'a spinning top',c19:'a tin train',c50:'a yo-yo',mod:'a building set'},f:()=>{bump('happy',5);return'Your new favorite thing.'}},
 {k:'clothes',c:6,min:8,keep:1,n:{anc:'a fine new tunic',med:'a dyed wool outfit',c19:'a smart new outfit',c50:'a sharp new outfit',mod:'new clothes and sneakers'},f:()=>{bump('looks',4);bump('happy',3);return'You look great, and you know it.'}},
 {k:'instrument',c:10,min:7,keep:1,n:{anc:'a small lyre',med:'a lute',c19:'a fiddle',c50:'a guitar',mod:'a guitar'},f:()=>{skill('music',2);return'You play it until your fingers hurt. Music practice will go faster now.'}},
 {k:'bike',c:14,min:6,keep:1,era:['c50','mod'],n:{c50:'a shiny bicycle',mod:'a mountain bike'},f:()=>{bump('happy',5);bump('health',2);return'Freedom! You can get anywhere in town now.'}},
 {k:'radio',c:10,min:9,keep:1,era:['c50','mod'],n:{c50:'a transistor radio',mod:'wireless headphones'},f:()=>{bump('happy',4);skill('music',1);return'Music everywhere you go.'}},
 {k:'console',c:20,min:8,keep:1,era:['mod'],n:{mod:'a video game console'},f:()=>{bump('happy',7);return'Your friends suddenly want to come over a lot more.'}},
 {k:'phone',c:22,min:11,keep:1,era:['mod'],n:{mod:'your own phone'},f:()=>{bump('happy',6);return'Now you can text your friends. Friendships fade much slower.'}},
 {k:'horse',c:35,min:13,keep:1,era:['anc','med','c19'],n:{anc:'a horse of your own',med:'a horse of your own',c19:'a horse of your own'},f:()=>{bump('happy',8);return'You name your horse and visit it every day.'}},
 {k:'car',c:55,min:16,keep:1,era:['c50','mod'],need:'license',n:{c50:'an old used car',mod:'a used car'},f:()=>{bump('happy',8);bump('looks',2);return'It is old and makes a funny noise, but it is yours.'}}
];
function repLabel(){const r=st.p.repu;if(!r)return '';const m=Math.max(r.nice,r.pop,r.trouble);if(m<28)return'Loner';return r.trouble===m?'Troublemaker':r.pop===m?'Popular':'Nice'}
function rbump(k,v){const r=st.p.repu;if(!r||!v)return;r[k]=cl(r[k]+v);D.push([`${v>0?'+':''}${v} ${{nice:'Nice',pop:'Popular',trouble:'Troublemaker'}[k]}`,k==='trouble'?v<0:v>0])}
function gbump(v){const p=st.p;if(!v||p.gr==null)return;p.gr=cl(p.gr+v);D.push([`${v>0?'+':''}${v} Grades`,v>0])}
const grL=g=>g>=90?'A':g>=80?'B':g>=70?'C':g>=60?'D':'F';
function hbump(v){const p=st.p;if(!p.clan||!v)return;p.clan.honor=cl(p.clan.honor+v);D.push([`${v>0?'+':''}${v} Clan honor`,v>0])}
const inSchool=()=>st.p.school&&(st.age<13||st.p.path==='school');
const schoolWord=()=>({tutor:'lessons',temple:'temple school'}[st.p.stype]||'school');
// fill in new fields for old saves and new lives
function ensure(){const p=st.p;if(!p)return;
 if(!p.repu)p.repu={nice:20,pop:15,trouble:0};if(!p.items)p.items={};if(p.strikes==null)p.strikes=0;
 if(p.mom.a==null){p.mom.a=ri(21,36);p.dad.a=p.mom.a+ri(-2,5)}
 const c=C[p.era][p.cn];if(c.clan&&!p.clan){const a=[...CLANA].sort(()=>Math.random()-.5);p.clan={n:`the ${a[0]} clan`,rival:`the ${a[1]} clan`,honor:50}}
 if(p.gr==null&&st.age>=13&&p.path==='school')p.gr=cl(p.stats.smarts+ri(-5,10),40,98);
}
