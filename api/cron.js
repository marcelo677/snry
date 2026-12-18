import { json } from './_lib.js';
import { readState } from './state.js';
import { PLAN } from './_plan.js';
import { pushAll, email, readJ, writeJ, local, dayKey, toMin, hm, esc, cfgOf, split } from './_notif.js';

const WIN = 25; // minutes after the due time during which a run may still send it
const due = (nowMin, atMin) => { const d = nowMin - (((atMin % 1440) + 1440) % 1440); return d >= 0 && d < WIN; };

export async function GET() {
  const now = Date.now(), L = local(now), day = dayKey(now), nowMin = L.getUTCHours() * 60 + L.getUTCMinutes();
  const st = await readState(); const c = cfgOf(st);
  const sent = await readJ('notif/sent.json', {});
  const out = [];
  const once = async (key, fn) => { if (sent[key]) return; const r = await fn(); sent[key] = now; out.push([key, r]); };

  const f = toMin(((st.meds || {}).cfg || {}).q8 || '06:00');
  const slots = { am: f, md: f + 480, pm: f + 960 };
  const taken = (st.meds || {})[day] || {};
  for (const [s, m] of Object.entries(slots)) {
    if (c.push.meds && due(nowMin, m)) await once(`${day}:meds:${s}`, () => pushAll({ title: `Toma de las ${hm(m)}`, body: 'Ciprofloxacino 500, TMP-SMX 160/800 y Fosfocil. Con agua, sin lácteos.', url: '/bitacora#medicinas' }));
    const missing = ['cipro', 'tmp', 'fosfo'].filter(k => !taken[k + '_' + s]);
    if (c.push.late && missing.length && due(nowMin, m + 60)) await once(`${day}:late:${s}`, () => pushAll({ title: '¿Ya tomaste los antibióticos?', body: `La toma de las ${hm(m)} no está marcada. Si ya la tomaste, márcala en la bitácora.`, url: '/bitacora#medicinas' }));
    if (c.push.dairy && s !== 'pm' && due(nowMin, m + 120)) await once(`${day}:dairy:${s}`, () => pushAll({ title: 'Ventana de lácteos', body: `Desde ahora puedes tomar leche, yogur o queso, hasta antes de las ${hm(m + 360)}.`, url: '/bitacora#medicinas' }));
  }
  if (c.push.rutina && L.getUTCDay() !== 0 && day <= '2027-01-03' && due(nowMin, toMin('10:00'))) await once(`${day}:fuerza`, () => pushAll({ title: 'Fuerza en casa', body: 'Quad sets, pierna recta, puente, cadera, brazos y core, hielo · 19 min.', url: '/rcvry/?r=fuerza' }));
  const jn = PLAN.sessions.some(x => x.d === day && x.h >= '20:00');
  const rt = day === '2026-12-17' ? ['15:00', '17:30', '20:00'] : (c.rutinaAt || []).filter(t => !(jn && t === '21:00'));
  if (c.push.rutina) for (let h = 11; h <= 20; h++) { const hh = String(h).padStart(2, '0') + ':00'; if (rt.some(t => t.slice(0, 2) === hh.slice(0, 2))) continue; if (due(nowMin, toMin(hh))) await once(`${day}:quad:${hh}`, () => pushAll({ title: 'Activa el cuádriceps', body: 'Quad set con pelota y pierna recta · 3 min.', url: '/rcvry/?r=quad' })); }
  const jm = PLAN.sessions.some(x => x.d === day && x.h === '08:00');
  if (c.push.rutina && due(nowMin, toMin(jm ? '09:30' : '07:45'))) await once(`${day}:desayuno`, () => pushAll({ title: 'Desayuno', body: 'Burrito. Ya puedes comer con lácteos dentro de la comida.', url: '/rcvry/' }));
  if (c.push.rutina) for (const t of rt) if (due(nowMin, toMin(t))) await once(`${day}:rutina:${t}`, () => pushAll({ title: 'Rutina a 0°', body: 'Toalla en el piso, talón en el banco, cuádriceps, corva e hielo · 37 min.', url: '/rcvry/?r=cero' }));

  for (const x of PLAN.sessions.filter(x => x.d === day)) if (due(nowMin, toMin(x.h) - 60)) await once(`${day}:jenny:${x.h}`, () => pushAll({ title: `Sesión con Jenny a las ${x.h}`, body: x.t.split('·')[1] ? x.t.split('·')[1].trim() + '. Prepara toalla, liga e hielo.' : 'Prepara toalla, liga e hielo.', url: '/bitacora#movilidad' }));
  for (const x of PLAN.checks.filter(x => x.d === day)) if (due(nowMin, toMin(x.h))) await once(`${day}:check`, () => pushAll({ title: 'Medición semanal', body: 'Hoy toca goniómetro y foto de lado de flexión y extensión.', url: '/bitacora#movilidad' }));
  for (const x of PLAN.todo.filter(x => x.d === day)) if (due(nowMin, toMin('10:00'))) await once(`${day}:todo:${x.t}`, () => pushAll({ title: x.t, body: x.n, url: '/bitacora#calendario' }));
  if (due(nowMin, toMin(c.summaryAt))) await once(`${day}:summary`, async () => {
    const meds = Object.keys(slots).map(s => ['cipro', 'tmp', 'fosfo'].filter(k => taken[k + '_' + s]).length);
    const ph = (st.photos || []).filter(p => p.day === day).length;
    const op = (st.opinions || []).filter(o => dayKey(o.at) === day).slice(-1)[0];
    const rom = (st.rom || []).filter(r => r.day === day);
    const fx = rom.filter(r => r.kind === 'flex').map(r => r.deg), ex = rom.filter(r => r.kind === 'ext').map(r => r.deg);
    const ses = (st.quesa || []).filter(q => dayKey(q.at) === day).length;
    const vol = op ? ((op.result.fotos || []).map(x => x.volumen_relativo).filter(v => v && v !== '—').slice(-1)[0] || op.result.tendencia) : '';
    const row = (k, v) => `<tr><td style="padding:6px 12px 6px 0;color:#666">${k}</td><td style="padding:6px 0"><b>${v}</b></td></tr>`;
    const html = `<div style="font:15px/1.5 -apple-system,Segoe UI,sans-serif;color:#111;max-width:560px">
<h2 style="margin:0 0 4px">La rodilla de Marcelo · ${esc(day)}</h2><p style="margin:0 0 14px;color:#666">Resumen del día</p>
<table>${row('Antibióticos', `${meds.reduce((a, b) => a + b, 0)} de 9 tomas marcadas`)}${row('Fotos', ph)}${row('Sesiones de RCVRY', ses)}${fx.length ? row('Flexión', Math.max(...fx) + '°') : ''}${ex.length ? row('Extensión', (Math.min(...ex) <= 0 ? '0' : '−' + Math.min(...ex)) + '°') : ''}${vol ? row('Inflamación', esc(vol)) : ''}</table>
${op ? `<p style="margin-top:14px">${esc(op.result.resumen)}</p>` : ''}
<p><a href="https://rodilla-bitacora.vercel.app/bitacora">Abrir la bitácora</a></p></div>`;
    return email([c.emails.me, ...split(c.emails.parents)], `Resumen del día · rodilla de Marcelo · ${day}`, html);
  });

  for (const k of Object.keys(sent)) if (now - sent[k] > 4 * 864e5) delete sent[k];
  if (out.length) await writeJ('notif/sent.json', sent);
  return json({ ok: true, local: hm(nowMin), day, sent: out });
}
