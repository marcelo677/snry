import { put, get } from '@vercel/blob';
import { authed, deny, json, safeId } from './_lib.js';
const OK = ['audio/webm', 'audio/mp4', 'audio/mpeg', 'audio/ogg', 'audio/aac', 'audio/x-m4a', 'audio/wav'];
const path = id => `audio/${id}`;
export async function GET(req) {
  if (!authed(req)) return deny();
  const id = safeId(new URL(req.url).searchParams.get('id')); if (!id) return json({ error: 'id' }, 400);
  const r = await get(path(id), { access: 'private' }).catch(() => null);
  if (!r || !r.stream) return json({ error: 'not found' }, 404);
  const ct = (r.blob && r.blob.contentType) || r.contentType || 'audio/webm';
  return new Response(r.stream, { headers: { 'content-type': ct, 'cache-control': 'private, max-age=31536000, immutable' } });
}
export async function POST(req) {
  if (!authed(req)) return deny();
  const id = safeId(new URL(req.url).searchParams.get('id')); if (!id) return json({ error: 'id' }, 400);
  const ct = (req.headers.get('content-type') || '').split(';')[0].trim();
  if (!OK.includes(ct)) return json({ error: 'audio only' }, 415);
  const buf = Buffer.from(await req.arrayBuffer());
  if (buf.length < 200 || buf.length > 8_000_000) return json({ error: 'size' }, 413);
  await put(path(id), buf, { access: 'private', contentType: ct, addRandomSuffix: false, allowOverwrite: true });
  return json({ ok: true });
}
