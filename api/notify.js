import { json } from './_lib.js';
import { readState } from './state.js';
import { email, cfgOf, split, readJ, writeJ, local, esc } from './_notif.js';
const hhmm = (t) => local(t).toISOString().slice(11, 16);
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const st = await readState(); const c = cfgOf(st);
  if (b.type === 'test-email') {
    return json(await email([c.emails.me, c.emails.jenny, ...split(c.emails.parents)], 'Prueba de avisos · La Rodilla de Marcelo', '<p>Si te llegó este correo, los avisos por correo de la bitácora funcionan.</p>'));
  }
  if (b.type === 'session') {
    const at = +b.at || Date.now();
    const sent = await readJ('notif/sessions.json', []);
    if (sent.includes(at)) return json({ ok: true, dup: true });
    const J = (st.jenny || []).slice(-1)[0];
    let plan = '';
    if (b.src === 'fisio' && J) {
      const n = (J.picks || []).length, d = (J.doneIds || []).length;
      plan = `<p>Eran los ejercicios de tu plan: lleva <b>${d} de ${n}</b>.${J.painBefore != null ? ` Dolor antes: ${esc(J.painBefore)}/10.` : ''}${J.painAfter != null ? ` Después: ${esc(J.painAfter)}/10.` : ''}</p>`;
    }
    const html = `<p>Hola Jenny,</p><p>Marcelo terminó una sesión de RCVRY a las <b>${hhmm(at)}</b>${b.min ? ` (${esc(b.min)} min)` : ''}.</p>${plan}<p><a href="https://rodilla-bitacora.vercel.app/jenny">Ver su avance en tu página</a></p>`;
    const r = await email([c.emails.jenny], 'Marcelo terminó su sesión', html);
    sent.push(at); await writeJ('notif/sessions.json', sent.slice(-200));
    return json({ ok: true, email: r });
  }
  return json({ error: 'type' }, 400);
}
