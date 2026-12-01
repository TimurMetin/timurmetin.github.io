# Timur Metin · Kişisel portfolyo

NMED 3203 / Etkileşimli Medya Uygulamaları · Ödev 2

[Canlı portfolyo](https://timurmetin.github.io/)

Üst menüdeki **TR / ENG** ile Türkçe ve İngilizce arasında geçiş yapılabilir. Seçilen dil hatırlanır. İngilizce sürüm doğrudan [bu bağlantıyla](https://timurmetin.github.io/?lang=en) açılır.

Oyun ve arayüz çalışmalarımı, ziyaretçinin kendi seçimiyle gezebildiği etkileşimli bir portfolyoda topluyorum.

## Etkileşim vaadi

**Bir seçim yap, oyunlarımda o seçimin neyi değiştirdiğini gör.**

- **Agency** · İki keşif yolundan birini seçebilir veya doğrudan proje listesine gidebilirsin. Seçim, önerilen projeyi gerçekten değiştirir.
- **Reciprocity** · Site ilk seçimi sayfa açık kaldığı sürece hatırlar. İkinci yolda önceki mekaniğe göre bir karşılaştırma verir. Proje vurgusu ve iletişimdeki geri bildirim konusu da seçime göre değişir.

Canlı değişiklikte [icerik.js](icerik.js) dosyasının başındaki **SUNUM AYARLARI** bölümünü kullan. Seçim geçmişi ve yanıtın nasıl üretildiği `app.js` içindeki **SEÇİM GEÇMİŞİ** bölümündedir.

## Projeler

- [Flocklight](https://timurmetin.github.io/flocklight/) · **Ödev 1** · Agency ve Emergence üzerine ateş böceği oyunu
- [Echo Tide](echo-tide/) · Hareket kaydıyla fener yakılan 3B oyun
- [Gravity Tank](gravity-tank/) · Görünür ve gizli göstergelerle geri bildirim deneyi
- [Temporal Paradox](temporal-paradox/) · Geçmiş hareketin tekrarlandığı iki boyutlu deney
- [BlueWatch](bluewatch/) · Kıyı atığı bildirim prototipi
- [Car Selection Assistant](car-selection/) · Önceki ana sayfanın arşivi

## Kütüphane seçimi

[Interaction Atlas](https://mertseven.com/ima/map.html) içinde organik çizgi hareketi için **Toolbox** kümesindeki **simplex-noise 4.0.3** ve **Creative Coding** kümesindeki **p5.js** karşılaştırıldı. p5.js çizim ve yaratıcı kod için kapsamlı bir ortam sunuyor. Portfolyo zaten Canvas 2D kullandığı için gereken iki boyutlu gürültü işlevini bağımlılıksız sağlayan simplex-noise seçildi. Dosya ve MIT lisansı depoda bulunur. Echo Tide’ın ayrı oyun sahnesi Three.js kullanır.

## Proje notu ve süreç

- [Proje notu](PROJECT-NOTE.md)
- [Araştırma, sayfa iskeleti ve prototip görselleri](process/)
- [Sunum ve canlı değişiklik provası](process/SUNUM.md)

## Krediler

- [simplex-noise.js](https://github.com/jwagner/simplex-noise.js) · Jonas Wagner ve katkıda bulunanlar, MIT. [Lisans](assets/simplex-noise.LICENSE.txt).
- Echo Tide · [Three.js](https://threejs.org/) ve [Interactive Media Applications lab varlıkları](https://mertseven.com/ima/lab/assets.html), Mert Seven. Oyun dosyalarındaki lisans bildirimlerine bak.
- Flocklight, Echo Tide ve BlueWatch kapakları portfolyo için kodla oluşturulan temsili görsellerdir. Gravity Tank ve Temporal Paradox kapakları çalışan oyunlardan alınmıştır.
- Car Selection Assistant · Montserrat ve Roboto, Google Fonts üzerinden yüklenir.

## Yapay zekâ notu

ChatGPT/Codex fikirleri karşılaştırma, HTML/CSS/JavaScript geliştirme, proje notu taslağı ve tarayıcı kontrollerinde yardımcı oldu. İlk yapay zekâ destekli sürümde açılış deseni projelerden bağımsız renk değiştiriyordu. Kılavuzu inceledikten sonra bu kuralı değiştirip desenin ve proje önerisinin ziyaretçinin seçimine bağlı olmasını sağladık.
