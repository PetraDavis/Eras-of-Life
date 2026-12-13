// ===== SAME ME, NEW LIFE (Petra 2026-12-13): restart with the same name, gender, species, looks and settings, but a new family, town and people.
// The old life stays saved in its slot; the new one starts in an empty save slot.
const smFree=()=>[1,2,3].find(n=>n!==slotNow()&&slotInfo(n)==='Empty');
function smStart(rand){const o=st,p=o.p;if(!p)return;const n=smFree();if(!n){o.smErr=1;return}
 const m=p.mg,f={...(o.form||{}),name:p.name,g:p.g};f.era=rand?R(['anc','med','c19','c50','mod','fut']):(o.form&&o.form.era&&o.form.era!=='rand'?o.form.era:(p.fut?'fut':p.era));
 if(f.era==='fut'&&p.fut&&!rand)f.fv=p.fut;
 f.cls=o.smCls==='new'||p.cls==='royal'&&f.era!=='med'?R(CLS):(p.cls||f.cls);if(f.cls==='rand')f.cls=R(CLS);
 const keep={sp:m&&m.sp||null,looks:p.stats.looks,style:p.style};
 slotGo(n);st.form=f;st.smKeep=keep;st.p=rollLife(f);st.scr='reveal'}
// apply what you keep to every roll while this restart is waiting on the roll screen
{const _rl=rollLife;rollLife=function(f){const p=_rl.apply(this,arguments);const k=st&&st.smKeep;if(!k||!p)return p;
 if(k.sp&&SP[k.sp]){if(!p.mg)p.mg=newMg();p.mg.sp=null;p.appSp=null;setSpecies(p,k.sp,"born")}else if(p.mg){p.mg.sp=null}p.stats.looks=k.looks;
 if(k.style&&!(k.sp&&SP[k.sp]&&SP[k.sp].sty&&!SP[k.sp].sty.includes(k.style)))p.style=k.style;p.smNew=1;return p}}
{const _rc=renderCreate;renderCreate=function(){if(st)st.smKeep=null;return _rc.apply(this,arguments)}}
{const _go=()=>{};A.smSame=()=>smStart(false);A.smRand=()=>smStart(true);A.smCls=()=>{st.smCls=st.smCls==='new'?'keep':'new'}}
const smBtns=()=>`<button class="ch" data-a="smSame">Same me, new life<small>${st.smErr?'All 3 save slots are full. Clear one first.':'Same era, new family and people. This life stays saved.'}</small></button><button class="ch" data-a="smRand">Same me, random era<small>New era, new family and people</small></button><button class="ch" data-a="smCls">Class on restart: ${st.smCls==='new'?'Roll again':'Keep'}<small>Tap to change</small></button>`;
{const _sp=sidePanels;sidePanels=function(){const h=_sp();return h.replace(/(<h3>Settings<\/h3><div class="btns">)/,`$1${smBtns()}`)}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(st&&st.scr==='end'&&!document.getElementById('smBox')){const b=document.querySelector('[data-a="newlife"]');if(b&&b.parentElement)b.parentElement.insertAdjacentHTML('beforeend',`<span id="smBox" style="display:contents">${smBtns()}</span>`)}}catch(e){}return r}}
