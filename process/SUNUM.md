# Canlı sunum provası · Yaklaşık 8 dakika

1. **0:00–1:00 · Başlangıç.** GitHub Pages ana sayfasını aç. İki keşif yolunu sırayla seç. Yanıtın ikinci seçimde önceki yolu hatırladığını göster.
2. **1:00–3:00 · Vaadi ve ilkeleri anlat.** Bir ziyaretçi kendi yolunu seçebiliyor. Sonraki yanıt önceki seçimle değişiyor. Önce oyunlardaki iki gerçek mekaniği, sonra bu ilişkinin ana sayfaya nasıl taşındığını anlat.
3. **3:00–4:15 · İki okuma ve Atlas.** Wardrip-Fruin ve arkadaşları seçimlerin gerçek bir eyleme karşılık gelmesine, Rafaeli ve Sudweeks ise sonraki yanıtın önceki adımı dikkate almasına yardımcı oldu. Atlas karşılaştırmasını ve ilk wireframe’i göster.
4. **4:15–5:20 · Projeler.** Ödev 1 olarak yaptığın Flocklight’ı aç. Portfolyoya dönüp Echo Tide’ı ve bağımsız BlueWatch sayfasını göster.
5. **5:20–7:20 · Canlı değişiklik.** Hoca isteğini söyledikten sonra ilgili değeri değiştir, kaydet, yenile ve etkisini göster.
6. **7:20–8:00 · Sonuç.** Değişiklik ziyaretçi davranışını nasıl etkiledi? Bir kişiyle yaptığın testten bir somut gözlem ve iyileştirme anlat.

## Kodda nerede?

- `app.js` başında `YANIT_GECIKMESI_MS`. Prova için 180 değerini 360 yap. Kaydedip sayfayı yenile. Azaltılmış hareket kapalıyken aynı iki düğmeyi sırayla dene. Sonra değeri 180’e al.
- `app.js` başında `DESEN_HIZI`. Bu değer çizginin hareket hızını ayarlar. `showRoute` içindeki karar ve metinleri değiştirmez.
- `app.js` içindeki `routes`. Her seçimin ilk yanıtı `first`, diğer yolu da gördükten sonraki yanıtı `after`.
- `app.js` içindeki `triedRoutes`. Görülen yolları sayfa açıkken hatırlar. `showRoute` buna bakarak yanıtı, proje vurgusunu ve iletişim konusunu günceller.
- `icerik.js`. Proje listesi, biyografi ve bağlantılar.

## Yerel prova

Klasörü açıp terminalde `python3 -m http.server 8000` çalıştır. Tarayıcıdan `http://localhost:8000/` adresini aç. Kaydedip yenileyince değişiklik görünür. Terminalde Ctrl+C sunucuyu durdurur.
