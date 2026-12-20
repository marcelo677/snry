// Almacenamiento de archivos. Si hay claves de Cloudflare R2 (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID,
// R2_SECRET_ACCESS_KEY, R2_BUCKET) se usa R2; si no, Vercel Blob como antes.
import * as blob from '@vercel/blob';
import { AwsClient } from 'aws4fetch';

const E = process.env;
export const usingR2 = () => !!(E.R2_ACCOUNT_ID && E.R2_ACCESS_KEY_ID && E.R2_SECRET_ACCESS_KEY && E.R2_BUCKET);
let _c = null;
const client = () => _c || (_c = new AwsClient({ accessKeyId: E.R2_ACCESS_KEY_ID, secretAccessKey: E.R2_SECRET_ACCESS_KEY, service: 's3', region: 'auto' }));
const base = () => `https://${E.R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${E.R2_BUCKET}`;
const url = key => base() + '/' + key.split('/').map(encodeURIComponent).join('/');

export async function get(path, opts) {
  if (!usingR2()) return blob.get(path, opts);
  const r = await client().fetch(url(path), { method: 'GET' });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('R2 get ' + r.status);
  return { stream: r.body, contentType: r.headers.get('content-type') };
}
export async function put(path, body, opts = {}) {
  if (!usingR2()) return blob.put(path, body, opts);
  const r = await client().fetch(url(path), { method: 'PUT', body, headers: { 'content-type': opts.contentType || 'application/octet-stream' } });
  if (!r.ok) throw new Error('R2 put ' + r.status);
  return { pathname: path };
}
export async function del(paths) {
  if (!usingR2()) return blob.del(paths);
  for (const p of [].concat(paths)) { const r = await client().fetch(url(p), { method: 'DELETE' }); if (!r.ok && r.status !== 404) throw new Error('R2 del ' + r.status); }
}
export async function list({ prefix = '', cursor, limit = 1000 } = {}) {
  if (!usingR2()) return blob.list({ prefix, cursor, limit });
  const q = new URLSearchParams({ 'list-type': '2', prefix, 'max-keys': String(limit) }); if (cursor) q.set('continuation-token', cursor);
  const r = await client().fetch(base() + '?' + q, { method: 'GET' }); if (!r.ok) throw new Error('R2 list ' + r.status);
  const x = await r.text(); const un = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'");
  const blobs = [...x.matchAll(/<Key>([^<]*)<\/Key>/g)].map(m => ({ pathname: un(m[1]) }));
  const next = (x.match(/<NextContinuationToken>([^<]*)<\/NextContinuationToken>/) || [])[1];
  return { blobs, hasMore: /<IsTruncated>true<\/IsTruncated>/.test(x), cursor: next ? un(next) : null };
}
