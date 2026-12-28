# Genera rcvry/prueba.html (rutina para visitantes) a partir de rcvry/index.html, sin datos personales.
import re,sys
s=open('rcvry/index.html',encoding='utf-8').read()
for a,b in [('al Dr. Axotla','a tu médico'),('Dr. Axotla','tu médico'),('Axotla','tu médico'),('La Rodilla de Marcelo','Mi rodilla'),('Marcelo','tú'),('rodilla izquierda','rodilla operada'),
 ('Ciprofloxacino 250 mg + TMP/SMX','Medicina A'),('Cipro, TMP-SMX y Fosfocil.',''),('Tiazopir 10 mg','Medicina B'),('Jenny','tu fisio'),('jenny','fisiox'),
 ('cipro','meda'),('Cipro','Medicina'),('Fosfocil','Medicina'),('fosfo','medc'),("'tmp'","'medb'"),("'tmp_'","'medb_'"),('TMP/SMX','Medicina'),('TMP-SMX','Medicina')]: s=s.replace(a,b)
i=s.index('<dialog id="planDlg"');s=s[:i]+'<button id="hPlan" hidden></button></body>\n</html>\n'
stub='''<script>window.PRUEBA=1;if(!/[?&](r|ex)=/.test(location.search))history.replaceState(null,'','/rcvry/prueba?r=quad');
{const f=window.fetch.bind(window);window.fetch=(u,o)=>/^\\/api\\//.test(String(u&&u.url||u))?Promise.resolve(new Response('{}',{status:200,headers:{'content-type':'application/json'}})):f(u,o)}</script>
<style>#s-home,.appnav,.accbar,.vz,#vz{display:none!important}#fin{position:fixed;inset:0;z-index:1;background:#ffd23f;color:#1a1608;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:16px;padding:24px;text-align:center}#fin b{font-weight:900;font-size:clamp(34px,9vw,64px);line-height:1}#fin p{margin:0;max-width:26em;font-size:18px;line-height:1.4}#fin a{display:flex;align-items:center;justify-content:center;min-height:56px;width:min(320px,100%);border-radius:28px;font-weight:800;font-size:18px;text-decoration:none;color:#1a1608;border:2.5px solid #1a1608}#fin a.k{background:#1a1608;color:#ffd23f}</style>'''
s=re.sub(r'<script[^>]*src="/?(?:\.\./)?quesa\.js"[^>]*></script>','',s)
h=s.index('<head>')+6 if '<head>' in s else s.index('<meta')
s=s[:h]+stub+s[h:]
s=re.sub(r'(<body[^>]*>)',lambda m:m.group(1)+'<div id="fin"><b>Listo por ahora.</b><p>RCVRY no sustituye a tu médico ni a tu fisio. Si un ejercicio te duele, detente.</p><a class="k" id="finR" href="/rcvry/prueba?r=quad">Abrir la rutina</a><a href="/landing#lista">Avísame cuando abra</a><a href="/landing" style="border:0;text-decoration:underline;min-height:44px">Volver a RCVRY</a></div>',s,count=1)
open('rcvry/prueba.html','w',encoding='utf-8').write(s)
bad=re.findall(r'(?i).{25}(?:marcelo|planchart|jenny|axotla|cipro|fosfo|enterobacter|séptica|tabasco).{25}',s)
print(len(s),'restos:',bad)
