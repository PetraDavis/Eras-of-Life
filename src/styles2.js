// ===== 10 MORE LOOKS STYLES (Petra 2026-12-13). New rolls only; old saves keep their style.
Object.assign(STY,{
 ethereal:{n:'Ethereal',d:'dreamy and otherworldly, like you might float away'},
 elegant:{n:'Elegant',d:'graceful and polished, so nobles and fancy people notice you'},
 sweet:{n:'Sweet',d:'a warm, friendly face that makes people trust you fast'},
 fierce:{n:'Fierce',d:'sharp and bold, so rivals think twice'},
 delicate:{n:'Delicate',b:'Gentle-faced',d:'soft and fragile-looking, so people want to protect you'},
 wild:{n:'Wild',d:'untamed, a bit messy, and free-spirited'},
 sultry:{n:'Sultry',b:'Smoldering',d:'a smoldering look that makes crushes more likely'},
 dolllike:{n:'Doll-like',b:'Porcelain-faced',d:'almost too perfect, which some people find a little creepy'},
 sunny:{n:'Sunny',d:'a bright, glowing, outdoorsy look'},
 gloomy:{n:'Gloomy',b:'Brooding',d:'a pretty face that always looks a bit sad, and poets love it'}});
rollStyle=function(v){const L=[['classic',20],['cute',12],['striking',10],['rugged',9],['mysterious',9],['unusual',8],['intimidating',7],['scarypretty',v>=55?6:0],['scary',v<60?5:0],
 ['ethereal',v>=68?5:0],['elegant',v>=50?7:3],['sweet',10],['fierce',7],['delicate',6],['wild',7],['dolllike',v>=60?4:0],['sunny',9],['gloomy',6]];return wp(L)[0]};
{const _r=styleReact;styleReact=function(n){const s=st.p.style,pp=n.pers,F=n.first;const has=(...a)=>a.includes(pp);if(st.age<3)return _r(n);
 if(s==='ethereal'){if(has('dreamy','artsy','curious'))return[5,`${F} stares at you like you stepped out of a dream.`];if(has('sporty','bossy'))return[-1,''];return[2,'']}
 if(s==='elegant'){if(has('showoff','ambitious','calm'))return[4,`${F} notices how graceful you are, and stands up a little straighter.`];if(has('rebellious'))return[-2,`${F} thinks you look a bit too fancy.`];return[2,'']}
 if(s==='sweet'){if(has('kind','shy','cheerful','loyal','honest'))return[6,`${F} trusts you right away. You just have that kind of face.`];return[3,'']}
 if(s==='fierce'){if(has('brave','sporty','rebellious'))return[4,`${F} likes how bold you look.`];if(has('shy'))return[-4,`${F} is a little scared of you at first.`];if(has('bossy','showoff'))return[-2,`${F} decides not to mess with you.`];return[0,'']}
 if(s==='delicate'){if(has('kind','brave','loyal'))return[5,`${F} feels like ${P(n).s} should look out for you.`];if(has('bossy'))return[-2,`${F} thinks you look easy to push around. ${cap(P(n).s)} is wrong.`];return[1,'']}
 if(s==='wild'){if(has('rebellious','sporty','funny','dreamy'))return[5,`${F} loves your free, untamed look.`];if(has('bossy','bookish'))return[-3,`${F} thinks you could try brushing your hair once in a while.`];return[1,'']}
 if(s==='sultry'){if(st.age<16)return[1,''];if(has('showoff','dreamy','rebellious','artsy'))return[5,`${F} keeps looking at you, then looking away, a little flustered.`];if(has('shy'))return[-2,`${F} goes red and cannot look you in the eye.`];return[2,'']}
 if(s==='dolllike'){if(has('showoff','dreamy','artsy'))return[4,`${F} says you look like a painting.`];if(has('shy','nosy','moody'))return[-4,`${F} finds your too-perfect face a little creepy.`];return[0,'']}
 if(s==='sunny'){if(has('cheerful','sporty','kind','funny'))return[5,`${F} lights up when you smile. You are like sunshine.`];if(has('moody'))return[-1,''];return[2,'']}
 if(s==='gloomy'){if(has('artsy','dreamy','moody','bookish'))return[6,`${F} is fascinated by your sad, pretty face. Someone may write a poem about you.`];if(has('cheerful'))return[2,`${F} decides to make you smile, no matter what.`];return[0,'']}
 return _r(n)}}
// style effects
if(EVM.l_noble){const e=EVM.l_noble,d=Object.getOwnPropertyDescriptor(e,'w'),b=d&&d.get?d.get:(v=>()=>v)(e.w||3);Object.defineProperty(e,'w',{get(){const w=b.call(e);return st.p&&st.p.style==='elegant'?w*2:w},configurable:true})}
if(EVM.ad_hint){const e=EVM.ad_hint,d=Object.getOwnPropertyDescriptor(e,'w'),b=d&&d.get?d.get:(v=>()=>v)(e.w||5);Object.defineProperty(e,'w',{get(){const w=b.call(e);return st.p&&st.p.style==='sultry'?w*1.5:w},configurable:true})}
{const _rv=rvbump;rvbump=function(n,v){if(v>0&&st.p&&st.p.style==='fierce')v=Math.max(1,Math.round(v*.7));return _rv.apply(this,[n,v,...[].slice.call(arguments,2)])}}
{const _fb=fbump;fbump=function(n,v,q){if(v>0&&st.p&&st.p.style==='sweet'&&n&&(n.meter||0)<30&&pr(.5))v=v+1;return _fb.call(this,n,v,q)}}
// sultry is an older-teen/adult look: kids never roll it; some new lives grow into it at 16
{const _rl=rollLife;rollLife=function(f){const p=_rl.apply(this,arguments);if(p){p.sty2=1;if(p.style==='sultry')p.style=rollStyle(p.stats.looks)}return p}}
{const _mk=makeNPC;makeNPC=function(kind){const n=_mk.apply(this,arguments);try{const a=typeof npcAge==='function'?npcAge(n):n.age;if(n.style==='sultry'&&a<16)n.style='classic';else if(a>=16&&(n.looks||0)>=55&&!n.sp&&pr(.05))n.style='sultry'}catch(e){}return n}}
{const _ny=newYear;newYear=function(){_ny.apply(this,arguments);const p=st.p;if(p&&p.sty2&&st.age===16&&!(p.mg&&p.mg.sp)&&p.stats.looks>=55&&p.style!=='sultry'&&pr(.1)){p.style='sultry';log('You have grown into a smoldering look.');D.push([`Looks style: ${styN('sultry')}`,true])}}}
SP.starborn.sty=['ethereal'];SP.veirora.sty=['ethereal'];
// Petra 2026-12-13: switch existing Veirora lives from Unusual to Ethereal (once)
{const _en=ensure;ensure=function(){const r=_en.apply(this,arguments);const p=st&&st.p;if(p&&!p.vEth&&p.mg&&p.mg.sp==='veirora'){p.vEth=1;if(p.style==='unusual')p.style='ethereal'}return r}}
