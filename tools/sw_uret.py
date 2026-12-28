"""sw.js yazar: oyunun bütün dosyalarını listeler, içerikleri değişince sürümü kendiliğinden değişir."""
import hashlib, json, os
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); L = ["index.html", "kar.css", "vitrin.css", "manifest.webmanifest"]
for d in ("lib", "src", "ses", "yazi", "icons"):
    for y, _, F in os.walk(os.path.join(K, d)):
        L += [os.path.relpath(os.path.join(y, f), K).replace(os.sep, "/") for f in sorted(F) if not f.startswith(".") and f.rsplit(".", 1)[-1] in ("js", "css", "ttf", "woff2", "png", "txt")]
H = hashlib.sha256()
for f in L: H.update(f.encode()); H.update(open(os.path.join(K, f), "rb").read().replace(b"\r\n", b"\n"))
S = '''/* İnternetsiz çalışma. tools/sw_uret.py yazar; elle değiştirme.
   index.html önce ağdan, diğer dosyalar önce önbellekten. Yalnız 'feza-noel-' önekli eski önbellekleri siler. */
'use strict';
const ONEK='feza-noel-',CACHE=ONEK+'%s';
const DOSYALAR=%s;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(DOSYALAR.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith(ONEK)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 const sayfa=e.request.mode==='navigate'||u.pathname.endsWith('/index.html');
 const kopya=()=>caches.open(CACHE).then(c=>c.match(sayfa?'index.html':e.request,{ignoreSearch:true}));
 e.respondWith(sayfa?fetch(e.request).catch(()=>kopya().then(r=>r||Response.error())):kopya().then(r=>r||fetch(e.request)))
});
''' % (H.hexdigest()[:10], json.dumps(L, ensure_ascii=False, indent=1))
open(os.path.join(K, "sw.js"), "w", encoding="utf-8", newline="\n").write(S); print("sw.js", len(L), "dosya", H.hexdigest()[:10])
