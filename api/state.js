import { put, get, list, usingR2 } from './_store.js';
import { authed, deny, json } from './_lib.js';
const PATH = 'data/state.json';
const EMPTY = () => ({ photos: [], logs: {}, opinions: [], meds: {}, jenny: [], bio: [], quesa: [], rom: [], hecho: [], medq: [], ci: [] });
export async function readState() {
  const r = await get(PATH, { access: 'private', useCache: false }).catch(() => null);
  if (!r || !r.stream) return EMPTY();
  try { const o = JSON.parse(await new Response(r.stream).text()); return { ...EMPTY(), ...o }; } catch { return EMPTY(); }
}
export async function writeState(o) {
  await put(PATH, JSON.stringify(o), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true });
}
async function recoverOrphans(st) {
  // photos whose image exists in storage but whose entry got lost (e.g. two phones saving at once)
  const have = new Set(st.photos.map(p => p.id)); const gone = new Set(st.deleted || []);
  let cursor, added = 0;
  do {
    const r = await list({ prefix: 'photos/', cursor, limit: 1000 }).catch(() => null);
    if (!r) break;
    for (const b of r.blobs) {
      const m = b.pathname.match(/^photos\/(p(\d{13})-[a-z0-9]+)-full\.jpg$/i);
      if (m && !have.has(m[1]) && !gone.has(m[1])) {
        const ts = +m[2]; const d = new Date(ts - 6 * 3600e3);
        st.photos.push({ id: m[1], name: 'recuperada', ts, src: 'foto', day: d.toISOString().slice(0, 10), slot: 'am', al: { x: 0, y: 0, s: 100, r: 0 } });
        have.add(m[1]); added++;
      }
    }
    cursor = r.hasMore ? r.cursor : null;
  } while (cursor);
  return added;
}
export async function GET(req) {
  if (new URL(req.url).searchParams.has('store')) return json({ store: usingR2() ? 'r2' : 'blob' });
  if (!authed(req)) return deny();
  const st = await readState();
  // list() es una operación avanzada de Blob (cupo mensual pequeño): solo bajo pedido
  const added = new URL(req.url).searchParams.has('recover') ? await recoverOrphans(st) : 0;
  if (added) { st.photos.sort((a, b) => a.ts - b.ts); await writeState(st); }
  return json(st);
}
function mergeMeds(a, b) {
  const o = { ...a };
  for (const [k, v] of Object.entries(b)) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      const m = { ...(o[k] || {}) };
      for (const [kk, vv] of Object.entries(v)) {
        if (Array.isArray(vv)) m[kk] = [...new Set([...(Array.isArray(m[kk]) ? m[kk] : []), ...vv])].sort();
        else m[kk] = vv;
      }
      o[k] = m;
    } else o[k] = v;
  }
  return o;
}
export async function PUT(req) {
  if (!authed(req)) return deny();
  const body = await req.text();
  if (body.length > 2_000_000) return json({ error: 'too big' }, 413);
  let inc; try { inc = JSON.parse(body); if (!Array.isArray(inc.photos) || typeof inc.logs !== 'object') throw 0; } catch { return json({ error: 'bad state' }, 400); }
  // merge instead of overwrite, so two phones never erase each other's photos
  const cur = await readState();
  const gone = new Set([...(cur.deleted || []), ...(inc.deleted || [])]);
  const map = new Map(cur.photos.map(p => [p.id, p]));
  for (const p of inc.photos) if (p && p.id) map.set(p.id, { ...map.get(p.id), ...p });
  for (const id of gone) map.delete(id);
  const ops = new Map((cur.opinions || []).map(o => [o.at, o]));
  for (const o of inc.opinions || []) if (o && o.at) ops.set(o.at, o);
  const jen = new Map((cur.jenny || []).map(o => [o.at, o]));
  for (const o of inc.jenny || []) if (o && o.at) jen.set(o.at, o);
  const qz = new Map((cur.quesa || []).map(o => [o.at, o]));
  for (const o of inc.quesa || []) if (o && o.at) qz.set(o.at, { at: o.at, src: String(o.src || '').slice(0, 10) });
  const bio = new Map((cur.bio || []).map(o => [o.id, o]));
  for (const o of inc.bio || []) if (o && o.id) bio.set(o.id, o.deleted ? { id: o.id, deleted: true } : o);
  const rom = new Map((cur.rom || []).map(o => [o.at, o]));
  for (const o of inc.rom || []) if (o && o.at) { if (o.deleted) rom.delete(o.at); else rom.set(o.at, o); }
  const hc = new Map((cur.hecho || []).map(o => [o.at, o]));
  for (const o of inc.hecho || []) if (o && o.at) { if (o.deleted) hc.delete(o.at); else hc.set(o.at, { at: o.at, day: String(o.day || '').slice(0, 10), kind: ['r', 'a'].includes(o.kind) ? o.kind : 'x', id: String(o.id ?? '').slice(0, 80), n: String(o.n || '').slice(0, 80), src: String(o.src || '').slice(0, 10), slot: String(o.slot || '').slice(0, 5) }); }
  const mq = new Map((cur.medq || []).map(o => [o.at, o]));
  for (const o of inc.medq || []) if (o && o.at && JSON.stringify(o).length < 2000) { if (o.deleted) mq.delete(o.at); else mq.set(o.at, o); }
  const num = (v, lo, hi) => (Number.isFinite(+v) && v !== null && v !== '') ? Math.max(lo, Math.min(hi, Math.round(+v))) : null;
  const strs = (v, n) => (Array.isArray(v) ? v : []).slice(0, n).map(x => String(x).slice(0, 60));
  const ci = new Map((cur.ci || []).map(o => [o.day, o]));
  for (const o of inc.ci || []) if (o && /^\d{4}-\d{2}-\d{2}$/.test(o.day || '') && (!ci.get(o.day) || (o.at || 0) >= (ci.get(o.day).at || 0)))
    ci.set(o.day, { day: o.day, at: +o.at || Date.now(), vs: num(o.vs, 0, 2), pain: num(o.pain, 0, 10), sw: num(o.sw, 0, 2), stf: num(o.stf, 0, 2), sleep: num(o.sleep, 0, 2), mood: num(o.mood, 0, 4), alert: strs(o.alert, 6), where: strs(o.where, 12), ptype: strs(o.ptype, 4), lvl: ['alert', 'rest', 'soft', 'go'].includes(o.lvl) ? o.lvl : null });
  const out = {
    photos: [...map.values()].sort((a, b) => a.ts - b.ts),
    logs: { ...(cur.logs || {}), ...(inc.logs || {}) },
    opinions: [...ops.values()].sort((a, b) => a.at - b.at),
    meds: mergeMeds(cur.meds || {}, inc.meds || {}),
    jenny: [...jen.values()].sort((a, b) => a.at - b.at).slice(-200),
    summary: (inc.summary && inc.summary.at > ((cur.summary && cur.summary.at) || 0)) ? inc.summary : (cur.summary || null),
    quesa: [...qz.values()].sort((a, b) => a.at - b.at).slice(-2000),
    bio: [...bio.values()].sort((a, b) => (a.at || 0) - (b.at || 0)).slice(-500),
    rom: [...rom.values()].sort((a, b) => a.at - b.at).slice(-1000),
    medq: [...mq.values()].sort((a, b) => a.at - b.at).slice(-500),
    ci: [...ci.values()].sort((a, b) => a.day < b.day ? -1 : 1).slice(-120),
    hecho: [...hc.values()].sort((a, b) => a.at - b.at).slice(-3000),
    notif: (inc.notif && (inc.notif.at || 0) >= ((cur.notif && cur.notif.at) || 0)) ? inc.notif : (cur.notif || null),
    deleted: [...gone].slice(-500)
  };
  await writeState(out);
  return json({ ok: true, photos: out.photos.length });
}
