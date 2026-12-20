import crypto from 'node:crypto';
export const sign = () => crypto.createHmac('sha256', process.env.SESSION_SECRET || 'x').update('rodilla-ok').digest('hex');
export const magicKey = () => process.env.SESSION_SECRET ? crypto.createHmac('sha256', process.env.SESSION_SECRET).update('enlace-magico').digest('hex').slice(0, 32) : '';
export const cookie = () => `rs=${sign()}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${60 * 60 * 24 * 365}`;
export function authed(req) {
  if (process.env.REQUIRE_CODE !== '1') return true; // acceso abierto (sin código)
  return hasCookie(req);
}
export function hasCookie(req) {
  const c = req.headers.get('cookie') || '';
  const m = c.match(/(?:^|;\s*)rs=([a-f0-9]+)/);
  if (!m) return false;
  const a = Buffer.from(m[1]), b = Buffer.from(sign());
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
export const json = (o, s = 200, h = {}) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...h } });
export const deny = () => json({ error: 'auth' }, 401);
export const safeId = (id) => /^[a-z0-9-]{4,60}$/i.test(id || '') ? id : null;
