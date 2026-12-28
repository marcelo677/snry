// Puerta de entrada: lo personal solo se abre con acceso; los visitantes ven el sitio y la rutina de prueba.
export const config = { matcher: '/((?!api/|_vercel/).*)' };
const OPEN = [/^\/landing$/, /^\/entrar$/, /^\/privacidad$/, /^\/rcvry\/prueba$/, /^\/(rcvry-(180|192|512)|icon-(192|512))\.png$/, /^\/manifest\.webmanifest$/, /^\/sw\.js$/, /^\/rcvry\/(audio|vendor|video)\//, /^\/favicon\.ico$/, /^\/robots\.txt$/];
async function authed(req) {
  const secret = process.env.SESSION_SECRET, m = (req.headers.get('cookie') || '').match(/(?:^|;\s*)rs=([a-f0-9]{64})/);
  if (!secret || !m) return false;
  const e = new TextEncoder(), key = await crypto.subtle.importKey('raw', e.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  return crypto.subtle.verify('HMAC', key, Uint8Array.from(m[1].match(/../g), h => parseInt(h, 16)), e.encode('rodilla-ok'));
}
const next = () => new Response(null, { headers: { 'x-middleware-next': '1' } });
const go = (u, to) => new Response(null, { status: 302, headers: { location: new URL(to, u).href, 'cache-control': 'no-store' } });
export default async function middleware(req) {
  const u = new URL(req.url);
  let p = u.pathname; try { p = decodeURIComponent(p); } catch { return new Response('404', { status: 404 }); }
  if (p.includes('..')) return new Response('404', { status: 404 });
  p = p.replace(/\.html$/, '').replace(/(.)\/$/, '$1');
  const ok = await authed(req);
  if (p === '/' || p === '/index') return ok ? go(u, '/rcvry/' + u.search) : new Response(null, { headers: { 'x-middleware-rewrite': new URL('/landing', u).href, vary: 'cookie', 'cache-control': 'no-store' } });
  if (ok) return p === '/rcvry/prueba' ? go(u, '/rcvry/' + u.search) : next();
  if (OPEN.some(r => r.test(p))) return next();
  if (p === '/rcvry' || p === '/rcvry/index') {
    if (/[?&](r|ex)=/.test(u.search) && !/[?&]r=agenda\b/.test(u.search)) return go(u, '/rcvry/prueba' + u.search);
    return go(u, '/entrar' + (/[?&]acceso=(no|cerrado)/.test(u.search) ? '?acceso=no' : ''));
  }
  if (/\.[a-z0-9]{2,5}$/i.test(p)) return new Response('No encontrado', { status: 404, headers: { 'cache-control': 'no-store' } });
  return go(u, '/entrar?to=' + encodeURIComponent(p));
}
