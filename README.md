# Feza ve Noel Baba

![Feza ve Noel Baba](ekran/surus.jpg)

## Yılbaşı Yolculuğu

Kar yağarken Feza’nın kapısına bir kızak yanaşıyor. Noel Baba, Feza’nın hediyesini en sona saklamış. Kızağı bu gece Feza sürüyor: üç sokakta çocuklara paket götürecekler. Baştan sona yaklaşık beş dakika sürer ve Feza'nın evinde biter.

## Oynamak için

Bilgisayarda klasörün tamamını indirip **index.html** dosyasına çift tıklayın. iPad’de oyunu ([goktugkarpat.github.io/feza-noel](https://goktugkarpat.github.io/feza-noel/)) Safari’de açıp **Paylaş › Ana Ekrana Ekle** deyin; bir kez tamamen açıldıktan sonra internetsiz de çalışır. Adresin sonuna `?sessiz` eklenirse oyun sessiz açılır.

- Yeşil **Başla** düğmesine dokunun. Parmağınızı yukarı kaydırınca kızak havalanır, bırakınca yere iner.
- Yoldaki yıldızları toplayın, şeker halkalardan geçin, kardan adamlara çarpmamaya çalışın (çarpınca yalnız kar savrulur).
- Hediye düğmesi çıkınca basın; o sırada bekleyen çocuğun çevresinde yeşil bir halka yanar ve atılan hiçbir hediye boşa gitmez. Paket çocuğun ellerine uçar; çocuk paketi açar ve içinden oyuncağı çıkar. Hiç basılmazsa paketi Noel Baba yetiştirir; kaybetmek yok.
- Sekiz kapıda Feza'nın **arkadaşları** bekler: Efe, Deniz Ali, Zeynep Ada, Yaz, Özgür, Mercan, Gün ve Rüya. Noel Baba onları yaklaşırken ve hediyelerini alınca adlarıyla söyler.
- İki evde paket **bacadan** atılır; boş geçilirse de hediye yerine ulaşır. Yıldızlar yalnız kızak içlerinden geçince toplanır.
- Her sokakta bir **büyük an** var: Çamlı Sokak'ta kartopu atılan dev kardan adam, Kurabiye Pazarı'nda süslenen kurabiye evi, Buzlu İskele'de buzdan çıkan dev balina.
- Yıldızlar toplandıkça (ya da sokağın sonuna doğru) geyiğin burnu parlar ve kızak **süper uçuşa** kalkar.
- Her sokakta bir çan yolu var; çanları sırayla toplayınca bir yılbaşı şarkısı çalar.
- Her sokağın sonunda bir, iki ya da üç yıldız kazanılır, ardından kar perdesiyle sonraki sokağa geçilir. Eski çan, kurabiye ve balina gezintileri kapalıdır (`src/oyun.js` içinde `GEZINTI`).
- Eve dönünce Noel Baba’nın uzattığı son paketi Feza açar.
- Finalden sonra sağ alttaki oyuncak sandığı açılır. On beş oyuncağı görmek için okları ya da hızlı kaydırmayı kullanın. Yavaşça sürükleyerek oyuncağı çevirin, dokunarak çalıştırın.
- Sol üstteki hoparlör sesi açar ve kapatır. Sağ üstteki iki çizgi oyunu duraklatır.
- Bilgisayarda fare, boşluk veya Enter kullanılabilir. Esc ile mola verebilirsiniz.

| Hediye zamanı | Paketini açan çocuk | Final |
|---|---|---|
| ![Yeşil halka ve hediye düğmesi](ekran/halka.jpg) | ![Paketten çıkan oyuncak](ekran/oyuncak.jpg) | ![Mutlu yıllar, Feza!](ekran/final.jpg) |

## Bu cihazda kaldığın yerden

Paket açılınca o ana kadar verilen hediyeler bu tarayıcıya kaydedilir. **Devam et** kaldığınız yere götürür. Finalde kar küresi açılıp kutlama bittikten sonra yeni bir yolculuğa başlanabilir. Sandık sonraki oyunlarda açık kalır. Ses tercihi de hatırlanır. Tarayıcı verileri temizlenirse veya farklı bir cihazdan açılırsa kayıt taşınmaz. Kayıt alanı kullanılamadığında oyun devam eder.

## Yapım

Fikir ve oyun yönetimi Göktuğ Karpat. Oyun, animasyonlar ve üç boyutlu modeller **Codex** (OpenAI) ile hazırlandı; kızak sürme oyunu, model düzeltmeleri ve yeni Noel Baba sesi **Claude Code** (Anthropic) ile yapıldı. Müzik Sound ile oluşturuldu; çanların çaldığı ezgiler (Jingle Bells, We Wish You a Merry Christmas) telifi dolmuş geleneksel şarkılardır. Noel Baba'nın sesi gerçek kimseye ait değildir; bilgisayarda çalışan açık bir modelle (`gen_voice.py`) üretildi.

Oyun Three.js kullanır. Lisanslar [Three.js](lib/three-LICENSE.txt) ve [Baloo 2](yazi/baloo2-OFL.txt) dosyalarında bulunur.
