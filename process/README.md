# Tasarım süreci

## Keşif

| Kişisel site | Ziyaretçiye verdiği vaat |
| --- | --- |
| [Bruno Simon](https://bruno-simon.com/) | Bir oyun dünyasında araç sürerek portfolyoyu keşfedebilirsin. |
| [Maggie Appleton](https://maggieappleton.com/) | Görsel denemeler ve henüz gelişmekte olan fikirleri bir dijital bahçede gezebilirsin. |
| [Nicky Case](https://ncase.me/) | Oynanabilir işler aracılığıyla karmaşık fikirleri kendin deneyebilirsin. |
| [Josh W. Comeau](https://www.joshwcomeau.com/) | Web geliştirme konularını ayrıntılı yazılar ve etkileşimli örneklerle öğrenebilirsin. |
| [Rauno Freiberg](https://rauno.me/) | Projeler ve çalışma notları üzerinden bir etkileşim tasarımcısının yaklaşımını inceleyebilirsin. |

Key Orchestra’da aynı tuşun bir müzisyeni, bir sırayı veya bütün grubu tetiklemesi seçimin kapsamını görünür kılıyor. Eye Field’da durmak veya hareket etmek baykuşların bir sonraki davranışını değiştiriyor. Bu örnekler açılıştaki seçim ve tepkiyi düşünmek için incelendi. [IMA Lab](https://mertseven.com/ima/lab/)

## Tasarım ve geliştirme

![İlk sayfa iskeleti](01-ilk-sayfa-iskeleti.png)

**İlk iskelet.** Masaüstünde metin ve desen yan yana, telefonda ise alt alta. Bu çizimde desen ve proje kartları ayrı seçimler olarak ele alınmıştı.

![Açılış ve proje kartlarının çalışan prototipi](02-calisan-prototip.jpg)

**Çalışan prototip.** Bu görüntüde açılış düğmeleri oyun içi eylemlerin adını taşıyor. Seçim, yanıtı, oyun bağlantısını ve kart vurgusunu birlikte değiştiriyor. Son sürümde düğmelere oyunların adlarını yazdık.

![Atlas karşılaştırması](03-atlas-karsilastirmasi.jpg)

**Kütüphane karşılaştırması.** Organik çizgi için Toolbox kümesindeki simplex-noise ile Creative Coding kümesindeki p5.js değerlendirildi. Canvas 2D korunup yalnızca gereken gürültü işlevi eklendi.

**Akış:** İki yoldan birini seç → desen ve yanıt değişir → ilgili oyunu aç veya diğer yolu dene → ikinci yanıtta önceki seçimle karşılaştırmayı gör.

## İyileştirme

Teknik kontrolde klavye, telefon görünümü, doğrudan proje adresleri ve seçim geçmişi denendi. Gelen kısa kullanıcı geri bildiriminde renkler, etkileşimler ve oyunların oynanabilmesi öne çıktı. Buna yanıt olarak açılışta önerilen oyunun oynama bağlantısı daha görünür bir düğmeye dönüştürüldü.
