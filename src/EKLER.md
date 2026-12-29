# Sürüş eklentileri sözleşmesi

Her eklenti kendi dosyasında: `(window.NoelEk=window.NoelEk||[]).push(api=>({enter,exit,tick,at,paket,dokun,camera}))` — hepsi isteğe bağlı.
`surus.js` bunları çağırır. Stil gerekirse kendi `<style>`'ını kendin ekle; `surus.js`, `oyun.js`, `index.html` koordinatöründür.

- `enter(d)` sokak başında (d=0,1,2); `exit()` çıkışta: bütün 3B nesneleri gizle, DOM'u kaldır/gizle, durumu sıfırla.
- `tick(time,dt)` her karede, hareketten ÖNCE. `api.st.fren` (1; 0.08 = neredeyse dur) ve `api.st.yuksel` (null; 0–3.5 kızağı bu yüksekliğe taşır) burada yazılır, her karede sıfırlanır.
  `dt` oyun süresidir; `setTimeout` KULLANMA (mola ve testte bozulur).
- `at()` hediye düğmesi/boşluk; `true` dönerse normal atış yapılmaz.
- `paket(o,h,root)` uçan paket (o.durak, o.from, o.to; h=0..1+). `true` dönersen konumu sen verirsin; bitince `api.indir(o)` MUTLAKA çağır.
- `dokun(ex,ey,cam,ray)` tuvale ilk basış; `true` dönerse kızak yönlendirmesi başlamaz.
- `camera(at,eye)` kamerayı hafifçe düzeltebilirsin.

`api`: T,V,Kar (çizim yardımcıları; atolye.js), scene, root (sürüş grubu), k (kızak, k.root), f (Feza), b (Noel Baba), fx (burst/dot), audio
(`hit(ad,n)`, `talk(anahtar)`, `speaking`), kasaba (gifts/ara = evler), st {x,y,speed,fren,yuksel}, t, time, no, z(x), yon(x),
duraklar (sokaktaki 9 ev: x, rol, ev, tamam, yolda, tut), sira (hediye alacak 6 ev), oran (yıldız oranı), son, soz([anahtarlar],enAzAra),
kx(d), kidZ(d), oyNo(d), oyuncak(i), firlat(d,babaMi), indir(o), ON (paket kızağın 11 birim önüne düşer), kilitle(ad)/birak(ad)/kilit, bosMu(uzaklik).

Roller (sokak içinde sıra): '', '', bos, baca, bos, '', buyuk, baca, ''. `d.tut=true` → o eve düğme çıkmaz, Noel Baba da atmaz.
Büyük an: `buyuk` evinde (çocuk yok, yolda eşya yok). Evler arası 25,5 birim; kızak ~5 birim/sn.

## Kurallar
- Feza 5 yaşında: kolay, sakin, ACELE YOK. Kaybetme, süre baskısı, yazı yok. Dokunulmazsa kendiliğinden tamamlanır (≤8 sn). Dokunma hedefleri büyük (≥120 px).
- Ekranda aynı anda tek büyük efekt; Feza, kızak ve hedef her an net. Büyük an başlarken `kilitle`, bitince `birak`.
- Karton gibi dönme/aniden belirme yok: yaylanarak gel, yumuşak git. Karakterlerin üstüne binme.
- Yeni konuşma sesi ÜRETİLEMİYOR: yalnız `ses/baba.js`'teki anahtarlar (metinleri gen_voice.py SOZ) ve efekt sesleri (`src/ses.js`); uygun söz yoksa sus, görselle anlat.
- Oyun toplam ≤5 dakika. file:// çalışmalı (modül yok, dış dosya/ağ yok). 60 fps: nesneleri bir kez kur, `Kar.bake` kullan, karede yeni nesne üretme.

## Test (sessiz)
`index.html?sessiz&deneme`: `NQ.manual=true; NQ.sur(0)` sokağı başlatır, `NQ.step(sn)` ilerletir; `NQ.surus.api` ve `NQ.surus.st` incelenebilir.
