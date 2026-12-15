import { json } from './_lib.js';
import { vapid, readJ, writeJ, pushAll } from './_notif.js';
export async function GET() { const k = await vapid(); return json({ key: k.publicKey }); }
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  if (b.test) return json(await pushAll({ title: 'Notificaciones activas', body: 'Así te van a llegar los avisos de tu rodilla.', url: '/bitacora#notificaciones' }));
  const s = b.sub;
  if (!s || !s.endpoint || !/^https:\/\//.test(s.endpoint)) return json({ error: 'sub' }, 400);
  const subs = await readJ('notif/subs.json', []);
  const out = subs.filter(x => x.endpoint !== s.endpoint); out.push({ endpoint: s.endpoint, keys: s.keys, at: Date.now() });
  await writeJ('notif/subs.json', out.slice(-10));
  return json({ ok: true, n: out.length });
}
export async function DELETE(req) {
  const b = await req.json().catch(() => ({}));
  const subs = await readJ('notif/subs.json', []);
  await writeJ('notif/subs.json', subs.filter(x => x.endpoint !== b.endpoint));
  return json({ ok: true });
}
