import { put, get, del } from '@vercel/blob';
import { authed, deny, json, safeId } from './_lib.js';
import { readState, writeState } from './state.js';
const path = (id, k) => `photos/${id}-${k === 'thumb' ? 'thumb' : 'full'}.jpg`;
export async function GET(req) {
  if (!authed(req)) return deny();
  const u = new URL(req.url); const id = safeId(u.searchParams.get('id')); if (!id) return json({ error: 'id' }, 400);
  const r = await get(path(id, u.searchParams.get('k')), { access: 'private' }).catch(() => null);
  if (!r || !r.stream) return json({ error: 'not found' }, 404);
  return new Response(r.stream, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=31536000, immutable' } });
}
export async function POST(req) {
  if (!authed(req)) return deny();
  const u = new URL(req.url); const id = safeId(u.searchParams.get('id')); if (!id) return json({ error: 'id' }, 400);
  const buf = Buffer.from(await req.arrayBuffer());
  if (buf.length < 100 || buf.length > 4_400_000) return json({ error: 'size' }, 413);
  if (!(buf[0] === 0xff && buf[1] === 0xd8)) return json({ error: 'jpeg only' }, 415);
  await put(path(id, u.searchParams.get('k')), buf, { access: 'private', contentType: 'image/jpeg', addRandomSuffix: false, allowOverwrite: true });
  return json({ ok: true });
}
export async function DELETE(req) {
  if (!authed(req)) return deny();
  const u = new URL(req.url); const id = safeId(u.searchParams.get('id')); if (!id) return json({ error: 'id' }, 400);
  await del([path(id, 'full'), path(id, 'thumb')]).catch(() => {});
  const st = await readState(); st.photos = st.photos.filter(p => p.id !== id); st.deleted = [...new Set([...(st.deleted || []), id])].slice(-500); await writeState(st);
  return json({ ok: true });
}
