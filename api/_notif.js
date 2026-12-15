import { put, get } from '@vercel/blob';
import webpush from 'web-push';

export async function readJ(path, def) {
  const r = await get(path, { access: 'private', useCache: false }).catch(() => null);
  if (!r || !r.stream) return def;
  try { return JSON.parse(await new Response(r.stream).text()); } catch { return def; }
}
export async function writeJ(path, o) {
  await put(path, JSON.stringify(o), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true });
}

// VAPID keys live in private storage; created once on first use.
let VAP = null;
export async function vapid() {
  if (VAP) return VAP;
  let k = await readJ('notif/vapid.json', null);
  if (!k || !k.publicKey) { k = webpush.generateVAPIDKeys(); await writeJ('notif/vapid.json', k); }
  webpush.setVapidDetails('https://rodilla-bitacora.vercel.app', k.publicKey, k.privateKey);
  VAP = k; return k;
}

export async function pushAll(payload) {
  await vapid();
  const subs = await readJ('notif/subs.json', []);
  let ok = 0; const keep = [];
  for (const s of subs) {
    try { await webpush.sendNotification(s, JSON.stringify(payload), { TTL: 3600 }); ok++; keep.push(s); }
    catch (e) { if (e.statusCode !== 404 && e.statusCode !== 410) keep.push(s); }
  }
  if (keep.length !== subs.length) await writeJ('notif/subs.json', keep);
  return { sent: ok, subs: subs.length };
}

export async function email(to, subject, html) {
  const list = [...new Set((to || []).map(x => String(x || '').trim()).filter(x => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)))];
  if (!list.length) return { skipped: 'sin destinatarios' };
  if (!process.env.RESEND_API_KEY) return { skipped: 'falta RESEND_API_KEY' };
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ from: process.env.MAIL_FROM || 'La Rodilla de Marcelo <onboarding@resend.dev>', to: list, subject, html })
  });
  return { status: r.status, body: (await r.text()).slice(0, 300) };
}

// Mexico City: UTC-6, no daylight saving since 2022
export const local = (t = Date.now()) => new Date(t - 6 * 3600e3);
export const dayKey = (t) => local(t).toISOString().slice(0, 10);
export const toMin = (hm) => { const [h, m] = String(hm).split(':').map(Number); return h * 60 + (m || 0); };
export const hm = (min) => { min = ((min % 1440) + 1440) % 1440; return String(Math.floor(min / 60)).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0'); };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const DEF = { push: { meds: true, late: true, dairy: true, rutina: true }, emails: { me: '', jenny: '', parents: '' }, summaryAt: '21:30', rutinaAt: ['09:00', '15:00', '21:00'] };
export const cfgOf = (st) => { const n = st.notif || {}; return { ...DEF, ...n, push: { ...DEF.push, ...(n.push || {}) }, emails: { ...DEF.emails, ...(n.emails || {}) } }; };
export const split = (s) => String(s || '').split(/[,;\s]+/).filter(Boolean);
