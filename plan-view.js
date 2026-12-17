/* Plan de rehabilitación compartido: bitácora, Jenny y RCVRY */
(function(){
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const today=()=>{const n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0')};
  const fd=d=>{const [y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd).toLocaleDateString('es-MX',{weekday:'short',day:'numeric',month:'short'})};
  const fs=d=>{const [y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd).toLocaleDateString('es-MX',{day:'numeric',month:'short'})};
  let P=null;
  async function load(){if(P)return P;P=await fetch('/plan.json',{cache:'no-store'}).then(r=>r.json());return P}
  function state(p){const t=today(),now=new Date();
    const ph=p.phases.find(x=>t>=x.from&&t<=x.to)||p.phases.find(x=>t<x.from)||p.phases[p.phases.length-1];
    const next=p.sessions.find(s=>{const [y,m,d]=s.d.split('-').map(Number);const [hh,mm]=s.h.split(':').map(Number);return new Date(y,m-1,d,hh,mm+90)>now});
    return {t,ph,next,done:p.sessions.filter(s=>s.d<t).length}}
  function css(){if(document.getElementById('pvcss'))return;const s=document.createElement('style');s.id='pvcss';s.textContent=`
.pv{display:grid;gap:12px;color:inherit}.pv .pvg{font-size:14px;color:#5f6062;margin:0}
.pv .pvn{display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;background:#13233a;color:#fff}
.pv .pvn b{display:block;font-size:16px}.pv .pvn small{opacity:.8;font-size:13px}
.pv .pvph{border:1px solid rgba(17,17,17,.12);border-radius:14px;padding:12px 14px;background:#fff}
.pv .pvph.on{border-color:#13233a;box-shadow:inset 3px 0 0 #e0603f}
.pv .pvph h4{margin:0;font-size:15px}.pv .pvph .pvd{font-size:12.5px;color:#5f6062;margin:2px 0 6px}
.pv .pvph p{margin:0;font-size:14px;line-height:1.45;color:#333}
.pv .pvs{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.pv .pvs span{font-size:12px;padding:4px 8px;border-radius:99px;background:#eef1f4;color:#13233a;font-variant-numeric:tabular-nums}
.pv .pvs span.past{opacity:.45;text-decoration:line-through}.pv .pvs span.nx{background:#e0603f;color:#fff}
.pv .pvc{font-size:13px;color:#5f6062;margin:0}`;document.head.appendChild(s)}
  async function render(el,opt={}){if(!el)return;css();let p;try{p=await load()}catch(e){el.innerHTML='';return}
    const {t,ph,next}=state(p);
    const nx=next?`<div class="pvn"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg><div><small>Próxima sesión con Jenny</small><b>${esc(fd(next.d))} · ${esc(next.h)}</b><small>${esc(next.t.split('·')[1]||'').trim()}</small></div></div>`:`<div class="pvn"><div><b>Plan de enero completado</b></div></div>`;
    const phs=(opt.compact?[ph]:p.phases).map(x=>{const ss=p.sessions.filter(s=>s.phase===x.id);return `<div class="pvph${x.id===ph.id?' on':''}"><h4>${esc(x.name)}</h4><div class="pvd">${esc(fs(x.from))} – ${esc(fs(x.to))} · ${esc(x.with)}</div><p>${esc(x.focus)}</p>${ss.length?`<div class="pvs">${ss.map(s=>`<span class="${s.d<t?'past':(next&&s.d===next.d?'nx':'')}">${esc(fs(s.d))} ${esc(s.h)}</span>`).join('')}</div>`:''}</div>`}).join('');
    el.innerHTML=`<div class="pv">${opt.title===false?'':`<p class="pvg"><b>Meta:</b> ${esc(p.goal)}</p>`}${nx}${phs}<p class="pvc">Mediciones con goniómetro: lunes ${p.checks.map(c=>esc(fs(c.d))).join(', ')}.</p></div>`}
  window.PLANVIEW={load,render,state,fd};
})();
