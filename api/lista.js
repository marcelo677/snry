// Lista de espera del sitio. Un archivo por correo, en el almacenamiento privado.
import crypto from 'node:crypto';
import { put, get, del, list } from './_store.js';
import { authed, deny, json } from './_lib.js';
const DIR = 'lista/', RX = /^[^\s@<>"',;:\\()[\]]+@[^\s@<>"',;:\\()[\]]+\.[a-z0-9-]{2,}$/i;
const S = () => process.env.SESSION_SECRET || '';
const keyOf = e => DIR + crypto.createHmac('sha256', S()).update('lista:' + e).digest('hex') + '.json';
const hits = new Map(); // freno básico por instancia
function tooMany(req) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || '-', now = Date.now();
  const a = (hits.get(ip) || []).filter(t => now - t < 600e3); a.push(now); hits.set(ip, a); if (hits.size > 5000) hits.clear();
  return a.length > 8;
}
async function read(req) {
  const o = req.headers.get('origin'); if (o && new URL(o).host !== new URL(req.url).host && new URL(o).host !== req.headers.get('host')) return { bad: json({ error: 'origin' }, 403) };
  if (tooMany(req)) return { bad: json({ error: 'wait' }, 429) };
  const raw = await req.text(); if (raw.length > 1000) return { bad: json({ error: 'size' }, 413) };
  let b; try { b = JSON.parse(raw); } catch { return { bad: json({ error: 'body' }, 400) }; }
  const email = String(b?.email || '').trim().toLowerCase();
  if (email.length > 254 || !RX.test(email)) return { bad: json({ error: 'email' }, 422) };
  return { b, email };
}
export async function POST(req) {
  if (!S()) return json({ error: 'config' }, 503);
  const { bad, b, email } = await read(req); if (bad) return bad;
  if (b.sitio) return json({ ok: true }); // trampa para robots
  try {
    const k = keyOf(email), had = await get(k, { access: 'private', useCache: false }).catch(() => null);
    if (!had?.stream) await put(k, JSON.stringify({ email, lang: b.lang === 'en' ? 'en' : 'es', at: new Date().toISOString(), aviso: '2026-12-27' }), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true });
    return json({ ok: true }); // la misma respuesta si ya estaba, para no revelar quién está en la lista
  } catch { return json({ error: 'store' }, 500); }
}
export async function DELETE(req) {
  if (!S()) return json({ error: 'config' }, 503);
  const { bad, email } = await read(req); if (bad) return bad;
  try { await del(keyOf(email)); return json({ ok: true }); } catch { return json({ error: 'store' }, 500); }
}
export async function GET(req) {
  if (process.env.REQUIRE_CODE !== '1' || !authed(req)) return deny();
  const out = []; let cursor;
  do {
    const r = await list({ prefix: DIR, cursor });
    out.push(...(await Promise.all(r.blobs.map(async x => { try { const f = await get(x.pathname, { access: 'private', useCache: false }); return JSON.parse(await new Response(f.stream).text()); } catch { return null; } }))).filter(Boolean));
    cursor = r.hasMore ? r.cursor : null;
  } while (cursor);
  out.sort((a, b) => (a.at < b.at ? 1 : -1));
  if (new URL(req.url).searchParams.has('csv')) {
    const q = s => { s = String(s ?? ''); return '"' + (/^[=+\-@\t]/.test(s) ? "'" : '') + s.replace(/"/g, '""') + '"'; };
    return new Response('correo,idioma,fecha\n' + out.map(o => [o.email, o.lang, o.at].map(q).join(',')).join('\n'), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="rcvry-lista.csv"', 'cache-control': 'no-store' } });
  }
  return json({ n: out.length, lista: out });
}
