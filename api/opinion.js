import { get } from '@vercel/blob';
import { getVercelOidcToken } from '@vercel/oidc';
import { authed, deny, json, safeId } from './_lib.js';
export const config = { maxDuration: 120 };

const SYSTEM = `Eres un asistente que ayuda a una persona a llevar una bitácora visual de su rodilla IZQUIERDA. Contexto clínico que dio el paciente:
- 1 oct 2026: cirugía de menisco y lavado abierto; 10 días de vancomicina; cultivo corto negativo.
- 29–30 oct: rodilla bloqueada, derrame severo, PCR-us 4.64 mg/dL, leucocitos 11.2. Resonancia: hueso y cartílago intactos; sinovitis, derrame, edema óseo femorotibial, artrofibrosis severa.
- 1 nov: artrolisis artroscópica con el Dr. Víctor M. Axotla Bahena (desbridamiento de escotadura y grasa de Hoffa, lavado, manipulación; 0° de extensión y 90° de flexión en quirófano).
- Cultivo extendido: Enterobacter cloacae. Desde el 14 nov toma ciprofloxacino + TMP-SMX.
- 5 dic: punción lateral, se sacaron 35 mL; nuevo cultivo con resultado el 12 dic.
- Es esperado que la rodilla se vuelva a llenar un poco 24–48 h después de la punción y que luego se estabilice. Estar de pie o caminar llena la bolsa arriba de la rótula (suprarrotuliana); con la pierna elevada baja.
- Le faltan unos 10–15° para estirar por completo y dobla 75–85°. Puede haber moretones y marcas de plumón en la piel; hay una curita redonda en el sitio de punción (cara lateral).

Tu trabajo: observar con mucho cuidado las fotos (ordenadas en el tiempo) y estimar cómo cambia el volumen/inflamación de la rodilla AUNQUE las fotos no estén tomadas desde la misma posición, distancia ni luz.

Cómo compensar posición y distancia:
- Normaliza con referencias anatómicas de la MISMA foto: ancho de la rodilla a la altura de la rótula comparado con el ancho del muslo ~10 cm arriba y de la pantorrilla ~10 cm abajo; tamaño de la rótula; si aparece la rodilla sana, compárala contra ella (es la mejor referencia).
- Identifica el ángulo (frente, lateral, oblicua, desde arriba), si la pierna está estirada o doblada, y corrige tu juicio por eso. No compares directamente fotos con ángulos muy distintos sin decirlo.
- Señales de menos líquido: se marcan los bordes de la rótula, reaparecen los hoyuelos a los lados de la rótula, menos abultamiento arriba de la rótula (bolsa suprarrotuliana) y debajo (zona de Hoffa), piel menos tensa/brillante.
- Color: rojo o violáceo, su extensión y si hay marca de plumón; moretones; sitio de punción.

Sé honesto sobre la incertidumbre. No inventes medidas en centímetros: da estimaciones relativas (por ejemplo "≈10% menos ancha respecto al muslo"). No diagnostiques; esto es para llevarle datos al médico.

Responde SOLO con JSON válido, en español, con esta forma:
{"tendencia":"mejor|igual|peor|no se puede saber","confianza":"baja|media|alta","resumen":"2-3 frases claras",
"fotos":[{"n":1,"cuando":"texto","angulo":"...","volumen_relativo":"índice 0-10 donde 10 es lo más inflamado de este grupo","observaciones":"..."}],
"comparacion":"qué cambió entre la primera y la última y entre días/turnos, y por qué crees eso",
"color_piel":"...","alertas":["solo si ves algo que justifique llamar al médico hoy"],
"para_la_proxima_foto":"1-2 consejos concretos para que la siguiente foto sea comparable"}`;

export async function POST(req) {
  if (!authed(req)) return deny();
  let body; try { body = await req.json(); } catch { return json({ error: 'bad body' }, 400); }
  const items = (body.photos || []).filter(p => safeId(p.id)).slice(0, 8);
  if (items.length < 1) return json({ error: 'Necesito al menos 1 foto' }, 400);
  const content = [];
  let i = 0;
  for (const p of items) {
    const r = await get(`photos/${p.id}-full.jpg`, { access: 'private' }).catch(() => null);
    if (!r || !r.stream) continue;
    const b64 = Buffer.from(await new Response(r.stream).arrayBuffer()).toString('base64');
    i++;
    content.push({ type: 'text', text: `Foto ${i}: ${String(p.when || '').slice(0, 80)}${p.log ? ' · registro: ' + String(p.log).slice(0, 300) : ''}` });
    content.push({ type: 'image_url', image_url: { url: `data:image/jpeg;base64,${b64}` } });
  }
  if (!i) return json({ error: 'No encontré las fotos' }, 404);
  content.push({ type: 'text', text: 'Evalúa estas fotos en orden y responde con el JSON pedido.' });
  let token;
  try { token = await getVercelOidcToken(); } catch (e) { return json({ error: 'No hay acceso al modelo (OIDC)' }, 500); }
  const r = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ model: 'anthropic/claude-sonnet-5.5', max_tokens: 2500, temperature: 0.2, messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content }] })
  });
  const t = await r.text();
  if (!r.ok) return json({ error: 'El modelo respondió ' + r.status, detail: t.slice(0, 300) }, 502);
  let text = '';
  try { text = JSON.parse(t).choices[0].message.content; } catch { return json({ error: 'Respuesta rara del modelo' }, 502); }
  if (Array.isArray(text)) text = text.map(x => x.text || '').join('');
  let out = null;
  try { out = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)); } catch {}
  return json({ ok: true, n: i, result: out, raw: out ? undefined : text });
}
