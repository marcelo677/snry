import { put, get } from '@vercel/blob';
import { authed, deny, json } from './_lib.js';
const PATH = 'data/state.json';
export async function GET(req) {
  if (!authed(req)) return deny();
  const r = await get(PATH, { access: 'private', useCache: false }).catch(() => null);
  if (!r || !r.stream) return json({ photos: [], logs: {} });
  const txt = await new Response(r.stream).text();
  try { return json(JSON.parse(txt)); } catch { return json({ photos: [], logs: {} }); }
}
export async function PUT(req) {
  if (!authed(req)) return deny();
  const body = await req.text();
  if (body.length > 2_000_000) return json({ error: 'too big' }, 413);
  try { const o = JSON.parse(body); if (!Array.isArray(o.photos) || typeof o.logs !== 'object') throw 0; } catch { return json({ error: 'bad state' }, 400); }
  await put(PATH, body, { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true });
  return json({ ok: true });
}
