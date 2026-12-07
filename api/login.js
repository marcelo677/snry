import crypto from 'node:crypto';
import { sign, json } from './_lib.js';
export async function POST(req) {
  let code = '';
  try { code = String((await req.json()).code || ''); } catch {}
  const want = process.env.APP_PASSCODE || '';
  const a = Buffer.from(code), b = Buffer.from(want);
  const ok = want && a.length === b.length && crypto.timingSafeEqual(a, b);
  if (!ok) { await new Promise(r => setTimeout(r, 600)); return json({ error: 'bad code' }, 401); }
  return json({ ok: true }, 200, { 'set-cookie': `rs=${sign()}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${60 * 60 * 24 * 180}` });
}
