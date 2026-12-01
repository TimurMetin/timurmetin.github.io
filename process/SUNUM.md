# Canlı sunum provası · Yaklaşık 8 dakika

1. **0:00–1:00 · Başlangıç.** GitHub Pages ana sayfasını aç. İki keşif yolunu sırayla seç. Yanıtın ikinci seçimde önceki yolu hatırladığını göster.
2. **1:00–3:00 · Vaadi ve ilkeleri anlat.** Bir ziyaretçi kendi yolunu seçebiliyor. Sonraki yanıt önceki seçimle değişiyor. Önce oyunlardaki iki gerçek mekaniği, sonra bu ilişkinin ana sayfaya nasıl taşındığını anlat.
3. **3:00–4:15 · İki okuma ve Atlas.** Wardrip-Fruin ve arkadaşları seçimlerin gerçek bir eyleme karşılık gelmesine, Rafaeli ve Sudweeks ise sonraki yanıtın önceki adımı dikkate almasına yardımcı oldu. Atlas karşılaştırmasını ve ilk wireframe’i göster.
4. **4:15–5:20 · Projeler.** Ödev 1 olarak yaptığın Flocklight’ı aç. Portfolyoya dönüp Echo Tide’ı ve bağımsız BlueWatch sayfasını göster.
5. **5:20–7:20 · Canlı değişiklik.** Hoca isteğini söyledikten sonra ilgili değeri değiştir, kaydet, yenile ve etkisini göster.
6. **7:20–8:00 · Sonuç.** Değişiklik ziyaretçi davranışını nasıl etkiledi? Bir kişiyle yaptığın testten bir somut gözlem ve iyileştirme anlat.

## Sunumda açacağın dosya

[icerik.js](../icerik.js) dosyasını aç. En üstteki **SUNUM AYARLARI** bölümünde hoca ne istediyse o değeri değiştir.

Ana dosyaların başında **SUNUMDA BURAYA BAK** notu var. Ayarlar ve proje bilgileri için [icerik.js](../icerik.js), etkileşim kuralları için [app.js](../app.js), sayfadaki sabit yazılar için [index.html](../index.html), renkler ve yerleşim için [style.css](../style.css).

| İstenen değişiklik | Değiştirilecek değer |
| --- | --- |
| Yanıt iki kat geç gelsin | `yanitGecikmesiMs` değerini `180` yerine `360` yap. |
| Desen iki kat hızlı hareket etsin | `desenHizi` değerini `1` yerine `2` yap. |
| Seçili düğme açık mor olsun | `seciliDugmeRengi` değerini `"#c8aff6"` yap. |
| Oyun düğmesindeki yazı değişsin | İlgili oyunun `dugmeYazisi` metnini değiştir. |
| İlk veya ikinci yanıt değişsin | İlgili oyunun `ilkYanit` veya `digerOyundanSonra` metnini değiştir. |
| Bir oyunun seçimi farklı bir desen versin | İlgili oyunun `desen` değerini `0`, `1` veya `2` yap. |

Hocan sitenin ilk seçimi nasıl hatırladığını sorarsa `app.js` dosyasında **SEÇİM GEÇMİŞİ** yazısını ara. `triedRoutes` tamamlanan seçimleri tutar. `showRoute` buna bakarak hangi yanıtın gösterileceğini belirler.

## Yerel prova

ZIP’ten çıkan klasörde `index.html` dosyasını tarayıcıda aç. Editörde `icerik.js` dosyasında `yanitGecikmesiMs` değerini `180` yerine `360` yap. **Cmd+S** ile kaydet, yerel sayfayı **Cmd+R** ile yenile ve bir keşfet düğmesine bas. Gecikmeyi göstermek için sistemde azaltılmış hareket tercihi kapalı olmalı. Prova bitince değeri `180` olarak kaydet.

Yerel proje bağlantılarını da denemek için Python 3 kuruluysa klasörde `python3 -m http.server 8000` çalıştır ve tarayıcıda `http://localhost:8000/` adresini aç.
