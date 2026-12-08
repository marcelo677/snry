import crypto from 'node:crypto';
import { put, get } from '@vercel/blob';
import { json } from './_lib.js';

const PATH = 'data/comments.json';
const h = s => crypto.createHash('sha256').update(String(s)).digest('hex');
const clean = (s, n) => String(s || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);

async function read() {
  const r = await get(PATH, { access: 'private', useCache: false }).catch(() => null);
  if (!r || !r.stream) return { comments: [] };
  try { const o = JSON.parse(await new Response(r.stream).text()); return { comments: Array.isArray(o.comments) ? o.comments : [] }; } catch { return { comments: [] }; }
}
const write = o => put(PATH, JSON.stringify(o), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true });
const pub = c => ({ id: c.id, name: c.name, text: c.text, at: c.at, parent: c.parent || null });

export async function GET() {
  const st = await read();
  return json({ comments: st.comments.map(pub) });
}

export async function POST(req) {
  let b; try { b = await req.json(); } catch { return json({ error: 'bad' }, 400); }
  if (b.website) return json({ ok: true }); // trampa para bots
  const name = clean(b.name, 40) || 'Anónimo';
  const text = clean(b.text, 1000);
  const token = clean(b.token, 80);
  if (!text) return json({ error: 'Escribe un mensaje' }, 400);
  if (!token || token.length < 16) return json({ error: 'bad' }, 400);
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim();
  const ipH = h('rod' + ip);
  const st = await read();
  const now = Date.now();
  const recent = st.comments.filter(c => c.ip === ipH && now - c.at < 60e3);
  if (recent.length >= 3) return json({ error: 'Espera un minuto antes de escribir otra vez' }, 429);
  const parent = b.parent && st.comments.some(c => c.id === b.parent && !c.parent) ? b.parent : null;
  const c = { id: 'c' + now.toString(36) + crypto.randomBytes(3).toString('hex'), name, text, at: now, parent, ip: ipH, tok: h(token) };
  st.comments.push(c);
  st.comments = st.comments.slice(-800);
  await write(st);
  return json({ ok: true, comment: pub(c) });
}

export async function DELETE(req) {
  const u = new URL(req.url);
  const id = u.searchParams.get('id');
  let b = {}; try { b = await req.json(); } catch {}
  const token = clean(b.token, 80);
  const st = await read();
  const c = st.comments.find(x => x.id === id);
  if (!c) return json({ ok: true });
  if (!token || c.tok !== h(token)) return json({ error: 'Solo puedes borrar tus mensajes' }, 403);
  st.comments = st.comments.filter(x => x.id !== id && x.parent !== id);
  await write(st);
  return json({ ok: true });
}
