import crypto from 'node:crypto';
import { sign, json, magicKey, cookie, hasCookie } from './_lib.js';
export async function POST(req) {
  let code = '', body = {};
  try { body = (await req.json()) || {}; code = String(body.code || ''); } catch {}
  // desde la app instalada en la pantalla de inicio (guarda sus cookies aparte de Safari)
  if (body.claim) return Date.now() < +(process.env.CLAIM_UNTIL || 0) ? json({ ok: true }, 200, { 'set-cookie': cookie() }) : json({ error: 'closed' }, 403);
  if (body.k) { const k = Buffer.from(String(body.k)), w = Buffer.from(magicKey()); if (w.length && k.length === w.length && crypto.timingSafeEqual(k, w)) return json({ ok: true }, 200, { 'set-cookie': cookie() }); await new Promise(r => setTimeout(r, 600)); return json({ error: 'bad key' }, 401); }
  const want = process.env.APP_PASSCODE || '';
  const a = Buffer.from(code), b = Buffer.from(want);
  const ok = want && a.length === b.length && crypto.timingSafeEqual(a, b);
  if (!ok) { await new Promise(r => setTimeout(r, 600)); return json({ error: 'bad code' }, 401); }
  return json({ ok: true }, 200, { 'set-cookie': `rs=${sign()}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${60 * 60 * 24 * 180}` });
}

const go = (to, h = {}) => new Response(null, { status: 302, headers: { location: to, 'cache-control': 'no-store', ...h } });
// Enlace mágico: /api/login?k=CLAVE deja el dispositivo con acceso, sin teclear código.
// /api/login?claim funciona solo durante la ventana CLAIM_UNTIL (para dar acceso a los primeros dispositivos).
// /api/login?link devuelve el enlace a un dispositivo que ya tiene acceso.
export async function GET(req) {
  const u = new URL(req.url), q = u.searchParams;
  if (q.has('link')) {
    if (!hasCookie(req) || !magicKey()) return json({ error: 'auth' }, 401);
    return json({ url: `${u.origin}/api/login?k=${magicKey()}` });
  }
  if (q.has('claim')) {
    const open = Date.now() < +(process.env.CLAIM_UNTIL || 0);
    return open ? go('/rcvry/?acceso=ok', { 'set-cookie': cookie() }) : go('/rcvry/?acceso=cerrado');
  }
  // enlace temporal: PASE = "<clave aleatoria>.<vence en ms>" (solo en variables de entorno)
  if (q.has('pase')) {
    const [t = '', exp = '0'] = String(process.env.PASE || '').split('.');
    const x = Buffer.from(String(q.get('pase'))), y = Buffer.from(t);
    const good = y.length >= 32 && x.length === y.length && crypto.timingSafeEqual(x, y) && Date.now() < +exp;
    if (!good) { await new Promise(r => setTimeout(r, 600)); return go('/rcvry/?acceso=no'); }
    return go('/rcvry/?acceso=ok', { 'set-cookie': cookie() });
  }
  const k = String(q.get('k') || ''), want = magicKey();
  const a = Buffer.from(k), b = Buffer.from(want);
  const ok = want && a.length === b.length && crypto.timingSafeEqual(a, b);
  if (!ok) { await new Promise(r => setTimeout(r, 600)); return go('/rcvry/?acceso=no'); }
  return go(q.get('to') === 'jenny' ? '/jenny?fisio=1' : '/rcvry/?acceso=ok', { 'set-cookie': cookie() });
}
