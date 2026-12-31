/* İnternetsiz çalışma. tools/sw_uret.py yazar; elle değiştirme.
   index.html önce ağdan, diğer dosyalar önce önbellekten. Yalnız 'feza-noel-' önekli eski önbellekleri siler. */
'use strict';
const ONEK='feza-noel-',CACHE=ONEK+'f2c0f7b724';
const DOSYALAR=[
 "index.html",
 "kar.css",
 "vitrin.css",
 "manifest.webmanifest",
 "lib/three-LICENSE.txt",
 "lib/three.js",
 "src/alay.js",
 "src/atolye.js",
 "src/baca.js",
 "src/balina.js",
 "src/bisik.js",
 "src/camlik.js",
 "src/dekor.js",
 "src/ev.js",
 "src/gece.js",
 "src/gecit.js",
 "src/gol.js",
 "src/hediye.js",
 "src/iz.js",
 "src/kahraman.js",
 "src/kapi.js",
 "src/kardan.js",
 "src/kasaba.js",
 "src/kizak.js",
 "src/kurabiyeev.js",
 "src/kurdele.js",
 "src/kure.js",
 "src/kutlama.js",
 "src/meydan.js",
 "src/oyun.js",
 "src/oyuncak.js",
 "src/pati.js",
 "src/sergi.js",
 "src/ses.js",
 "src/seyir.js",
 "src/siluet.js",
 "src/simgeler.js",
 "src/son.js",
 "src/super.js",
 "src/surus.js",
 "src/tunel.js",
 "src/ugurla.js",
 "src/vitrin.js",
 "src/viyaduk.js",
 "src/yoldefteri.js",
 "ses/baba.js",
 "ses/buz.js",
 "ses/cam.js",
 "ses/hediye.js",
 "ses/kakao.js",
 "ses/seslik.js",
 "ses/tren.js",
 "ses/ucus.js",
 "ses/ufak.js",
 "ses/yildiz.js",
 "yazi/Baloo2.ttf",
 "yazi/baloo2-OFL.txt",
 "icons/icon-180.png",
 "icons/icon-192.png",
 "icons/icon-512.png"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(DOSYALAR.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith(ONEK)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 const sayfa=e.request.mode==='navigate'||u.pathname.endsWith('/index.html');
 const kopya=()=>caches.open(CACHE).then(c=>c.match(sayfa?'index.html':e.request,{ignoreSearch:true}));
 e.respondWith(sayfa?fetch(e.request).catch(()=>kopya().then(r=>r||Response.error())):kopya().then(r=>r||fetch(e.request)))
});
