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
// Petra 2026-12-15: when the name is "Auria", the create screen shows a species picker (tester only).
const tstNm=n=>String(n||'').trim().toLowerCase()==='auria';
{const _rc=renderCreate;renderCreate=function(){const r=_rc.apply(this,arguments);try{const f=st.form,rb=document.getElementById('roll'),nm=document.getElementById('nm');if(!rb||!nm)return r;
 const opts=[['','Random (normal rules)'],['human','Human (no species)']].concat(SPK.map(k=>[k,cap(SP[k].n)])).map(([v,t])=>`<option value="${v}"${(f.tstSp||'')===v?' selected':''}>${esc(t)}</option>`).join('');
 rb.parentElement.insertAdjacentHTML('beforebegin',`<div class="fld" id="tstBox" style="display:${tstNm(f.name)?'block':'none'}"><label for="tstSp">Tester mode: species</label><select id="tstSp">${opts}</select></div>`);
 document.getElementById('tstSp').addEventListener('change',e=>{f.tstSp=e.target.value;try{save()}catch(x){}});
 nm.addEventListener('input',()=>{const b=document.getElementById('tstBox');if(b)b.style.display=tstNm(nm.value)?'block':'none'})}catch(e){}return r}}
{const _rl=rollLife;rollLife=function(f){const p=_rl.apply(this,arguments);try{if(p&&f&&tstNm(f.name)&&f.tstSp){
 if(f.tstSp==='human'){if(p.mg){p.mg.sp=null;p.mg.how=''}p.appSp=null}
 else if(SP[f.tstSp]){if(!p.mg)p.mg=newMg();p.mg.sp=null;p.appSp=null;p.tstForce=1;setSpecies(p,f.tstSp,'born');delete p.tstForce;p.mg.known=0;p.tstSp=1}}}catch(e){}return p}}
