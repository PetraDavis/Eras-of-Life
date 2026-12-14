// ===== SECRET TESTER MODE (Petra 2026-12-14): name the character "Auria" to see a debug panel. Read-only: changes nothing in the game.
const tstOn=()=>!!(st&&st.p&&String(st.p.name||'').trim().toLowerCase()==='auria');
function tstPanel(){const p=st.p,m=p.mg,h=typeof hn==='function'?hn():null,L=[];const li=(a,b)=>L.push(`<li><span class="n">${esc(a)}</span><div class="s">${esc(b)}</div></li>`);
 li('Species',m&&m.sp?`${SP[m.sp]?SP[m.sp].n:m.sp} (${m.known?'knows':'does not know yet'}${m.how?', '+m.how:''})`:'Human');
 if(m){li('Hunter danger',`${Math.round(m.heat||0)}`);li('Government',`${Math.round(m.gov||0)}${m.govJob?' (deal)':''}`)}
 if(h)li('Current hunter',`${h.n||'?'}, ${h.role||'?'}, ${h.t||'?'}${h.who?' ('+h.who+')':''}${h.spot?', SPOTTED':', hidden'}${h.dorm?', quiet':''}${h.early?', early':''}${h.pro?', well trained':''}${h.blank?', Blank':''}`);
 for(const n of st.npcs){if(n.dead)continue;const f=[];
  if(n.hunterKid)f.push('hunter kid'+(n.hsib!=null?' (sibling: '+((npc(n.hsib)||{}).first||'?')+')':'')+(n.hk2?' (partner)':''));
  if(n.hcrush)f.push(`hunter crush (signs ${n.hsN||0}${n.hally?', ally':''}${n.hlean?', leaning '+n.hlean.toFixed(2):''})`);
  if((n.rom||0)>=30||(p.adm&&p.adm.id===n.id))f.push(`crush on you (${Math.round(n.rom||0)})`);
  if(n.sp&&n.secret)f.push(`secretly ${SP[n.sp]?SP[n.sp].n:n.sp}${n.kn?' (you know)':''}`);
  if(n.fake)f.push('fake friend'+(n.fakeSeen?' (seen)':''));
  if(n.riv>=30)f.push(`rival ${Math.round(n.riv)}`);
  if(f.length)li(n.n+(n.far?' (far)':''),f.join(', '))}
 for(const g of (p.fg||[])){const a=npc(g.a),b=npc(g.b);if(a&&b)li('Grudge',`${a.first} vs ${b.first} (${g.why}${g.life?', lifelong':''})`)}
 return `<section class="card panel"><h3>Tester mode</h3><ul class="ppl">${L.join('')}</ul></section>`}
{const _sp=sidePanels;sidePanels=function(){const h=_sp.apply(this,arguments);try{if(tstOn())return tstPanel()+h}catch(e){}return h}}
