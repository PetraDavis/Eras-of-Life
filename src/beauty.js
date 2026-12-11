// ===== BEAUTY SHOP: makeup, hair, outfits, jewelry, skincare, scent, glasses, nails
// b:1 = beauty item (counts toward "trying too hard"). ag = parents may forbid under this age. yr:1 = once per year.
const MAKEAGE={anc:12,med:14,c19:16,c50:14,mod:12},PIERCEAGE={anc:8,med:10,c19:12,c50:13,mod:11};
const forbid=(lim,what)=>{const p=st.p,A2=lim[p.era];if(st.age>=A2||!pr(p.cls==='rich'&&p.era!=='mod'?.4:.6))return '';const par=pr(.5)?p.mom:p.dad;return `But ${par.n} finds out. "Not until you are ${A2}!" ${what}`};
const BEAUTY2=[
 {k:'makeup',c:4,min:11,keep:1,b:1,ag:MAKEAGE,n:{anc:'kohl eye paint and green malachite powder',med:'rose water and a pot of berry lip stain',c19:'rice powder and a little rouge',c50:'a red lipstick and a powder compact',mod:'a makeup kit'},
  f:()=>{const no=forbid(MAKEAGE,'It gets taken away and put somewhere high.');if(no){delete st.p.items.makeup;bump('happy',-3);return no}bump('looks',4);bump('happy',2);return{anc:'You line your eyes like the painted faces on the temple walls. In Egypt, even boys wear kohl.',med:'You dab on the stain in front of a little bronze mirror. Your cheeks look rosy and fresh.',c19:'Just a touch, so nobody can tell. Ladies are not supposed to look "painted" in these times.',c50:'You practice the perfect red lips, just like the movie stars.',mod:'You watch a few tutorials and practice until it looks just right.'}[st.p.era]}},
 {k:'hair',c:2,min:8,yr:1,b:1,n:{anc:'braids with beads from the hairdresser',med:'hair braided with ribbons',c19:'curls set with hot tongs',c50:'a fresh haircut and set curls',mod:'a new haircut'},
  f:()=>{bump('looks',2);bump('happy',3);return R(['Everyone notices. Someone asks who did it.','You keep catching your reflection and smiling.','It takes ages, but it is worth it.'])}},
 {k:'dye',c:3,min:12,yr:1,b:1,era:['anc','med','c50','mod'],n:{anc:'henna to tint your hair red',med:'a saffron rinse to lighten your hair',c50:'a box of hair dye',mod:'bright hair dye'},
  f:()=>{const p=st.p,h={anc:'henna red',med:'golden',c50:R(['platinum blonde','jet black','auburn']),mod:R(['bright blue','pink','purple','silver','fire red','green'])}[p.era];p.app.h=h;bump('looks',p.era==='mod'?1:2);bump('happy',4);if(p.era==='mod'&&pr(.3)){rbump('pop',2);return `Your hair is now ${h}. Half the school loves it.`}return `Your hair is now ${h}. You barely recognize yourself, in a good way.`}},
 {k:'shoes',c:5,min:10,keep:1,b:1,n:{anc:'leather sandals with beads',med:'soft pointed leather shoes',c19:'shiny buttoned boots',c50:'two-tone saddle shoes',mod:'fancy shoes'},
  f:()=>{bump('looks',1);bump('happy',3);return'You walk a little taller in them.'}},
 {k:'fancy',c:12,min:12,keep:1,b:1,n:{anc:'a fine pleated linen robe for festivals',med:'a feast outfit trimmed with silk',c19:'a ball outfit with gloves',c50:'a party outfit for dances',mod:'a fancy outfit for dances'},
  f:()=>{bump('looks',3);bump('happy',3);return'It is perfect for dances and big days. You will look amazing at the next one.'}},
 {k:'jewel',c:6,min:10,keep:1,b:1,n:{anc:'a bead and faience necklace',med:'a silver ring',c19:'a cameo brooch',c50:'a charm bracelet',mod:'a necklace and bracelets'},
  f:()=>{bump('looks',2);bump('happy',3);return'It catches the light every time you move.'}},
 {k:'pierce',c:3,min:8,keep:1,b:1,ag:PIERCEAGE,n:{anc:'pierced ears with gold hoops',med:'pierced ears with small rings',c19:'pierced ears with drop earrings',c50:'pierced ears with pearl studs',mod:'pierced ears'},
  f:()=>{const no=forbid(PIERCEAGE,'You have to take the earrings out and wait.');if(no){delete st.p.items.pierce;bump('happy',-3);return no}bump('looks',2);bump('health',-1);return'It stings for a second, then you cannot stop looking in the mirror.'}},
 {k:'skin',c:5,min:12,keep:1,b:1,n:{anc:'a jar of scented oil for your skin',med:'a pot of herbal skin salve',c19:'a jar of cold cream',c50:'cold cream and gentle face soap',mod:'a skincare routine'},
  f:()=>{bump('looks',1);return'It will not work overnight, but if you keep at it, your skin will glow a little more each year.'}},
 {k:'scent',c:6,min:12,keep:1,b:1,n:{anc:'a flask of lily perfume',med:'a little bottle of rose oil',c19:'a bottle of cologne water',c50:'a bottle of perfume',mod:'perfume or body spray'},
  f:()=>{bump('happy',2);return'You smell wonderful. People seem to like being near you a bit more, especially crushes.'}},
 {k:'nails',c:2,min:9,yr:1,b:1,era:['anc','c50','mod'],n:{anc:'henna patterns on your hands',c50:'red nail polish',mod:'nail polish in a fun color'},
  f:()=>{bump('looks',1);bump('happy',3);return'You keep holding your hands out to admire them.'}},
 {k:'glasses',c:6,min:5,keep:1,need:'blurS',era:['c19','c50','mod'],n:{c19:'a pair of wire spectacles',c50:'a pair of cat-eye glasses',mod:'stylish glasses'},
  f:()=>{bump('smarts',2);gbump(4);return R(['The world is suddenly sharp! You can see every leaf on every tree.','You can finally read the board from the back of the room.'])+(pr(.3)?' A few kids call you "four-eyes", but most think you look smart.':'')}},
 {k:'contacts',c:10,min:13,keep:1,need:'blurS',era:['mod'],n:{mod:'contact lenses'},
  f:()=>{if(!own('glasses'))gbump(4);bump('looks',2);return'Poking your eye is weird at first. Then you forget they are even there.'}},
 {k:'designer',c:35,min:12,keep:1,b:1,lux:1,n:{anc:'robes of the finest linen, like a noble wears',med:'a velvet outfit with fur trim',c19:'clothes from a Paris tailor',c50:'a designer outfit from a big-city store',mod:'designer clothes'},
  f:()=>{const p=st.p;bump('looks',4);bump('happy',4);if((p.era==='med'||p.era==='anc')&&p.cls!=='rich'&&!p.royal){rbump('trouble',3);return'A noble sniffs at you. "Those clothes are above your rank." In these times, there are rules about who may wear what. You wear them anyway, a little nervously.'}rbump('pop',4);return'Heads turn when you walk in. Only the richest families can afford this.'}},
 {k:'gems',c:40,min:12,keep:1,b:1,lux:1,n:{anc:'a gold collar set with lapis stones',med:'a gold ring with a ruby',c19:'a diamond necklace',c50:'a string of real pearls',mod:'designer jewelry'},
  f:()=>{bump('looks',5);rbump('pop',4);return'It sparkles so brightly that people stop mid-sentence.'}}
];
SHOP.push(...BEAUTY2);
// shop: hide once-a-year items already bought this year, warn about parents
const _shop=A.shop;
A.shop=function(){const p=st.p;p.bought=p.bought||{};_shop();if(!st.sc||!st.sc.c)return;
 st.sc.c=st.sc.c.filter(o=>{const s=SHOP.find(x=>x.k===o.d);return !(s&&s.yr&&p.bought[s.k]===st.year)});
 for(const o of st.sc.c){const s=SHOP.find(x=>x.k===o.d);if(!s)continue;if(s.ag&&st.age<s.ag[p.era])o.s+=`, parents may say no before ${s.ag[p.era]}`;if(s.lux&&p.cls!=='rich')o.s+=', a luxury'}};
const _buy=A.buy;
A.buy=function(k){const p=st.p,s=SHOP.find(x=>x.k===k);p.bought=p.bought||{};const had=p.coins>=s.c;_buy(k);if(!had||!s.b)return;p.bought[k]=st.year;
 p.glam=p.glam&&p.glam.y===st.year?p.glam:{y:st.year,n:0};p.glam.n++;
 if(p.glam.n>=3&&st.age>=10&&pr(.45)&&st.sc){rbump('pop',-2);bump('happy',-3);st.sc.t.push(R(['Then someone whispers, "Trying a bit hard, aren\'t we?" Maybe that is enough new things for a while.','A couple of kids giggle that you look "all done up". Maybe slow down on the shopping for a bit.']))}};
// perfume helps first impressions, skincare helps slowly
const _impr2=impression;
impression=function(n){const r=_impr2(n);if(own('scent')&&st.age>=12){r.s+=3}if(own('fancy')&&st.age>=12)r.s+=1;return r};
const _newYear2=newYear;
newYear=function(){_newYear2.apply(this,arguments);const p=st.p;if(!p||st.dead)return;if(own('skin')&&st.age>=13&&st.age<=35&&pr(.6))p.stats.looks=cl(p.stats.looks+1);if(p.blur&&!p.blurS&&st.age>=6&&st.age<=16&&pr(.5))p.blurS=1};
// finding out you need glasses
EV.push({id:'b_blurry',w:6,once:1,era:['c19','c50','mod'],ages:[6,17],ok:()=>st.p.blur&&!own('glasses')&&!own('contacts'),h:'Everything looks fuzzy',t:()=>[`Lately the ${inSchool()?'board at school':'signs across the street'} look blurry, and you keep squinting. ${st.p.mom.n} watches you hold a book right up to your nose and frowns.`],
 c:()=>[['Get your eyes checked','Find out what is wrong',()=>{st.p.blurS=1;return['The eye doctor says you need glasses. You can buy them at the shop now.']}],['Pretend it is fine','Nobody needs to know',()=>{st.p.blurS=1;if(st.p.gr!=null)gbump(-3);return['You squint your way through. Your grades slip a little. You can still buy glasses at the shop.']}]]});
EVM.b_blurry=EV[EV.length-1];
const _rollB=rollLife;
rollLife=function(f){const p=_rollB(f);p.blur=['c19','c50','mod'].includes(p.era)&&pr(.22)?1:0;return p};
