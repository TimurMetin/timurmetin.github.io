"use strict";

/*
  SUNUMDA BURAYA BAK — EN ÇOK SORULABİLECEK AYARLAR
  “Yanıt iki kat geç gelsin” → yanitGecikmesiMs değerini 180 yerine 360 yap.
  “Desen iki kat hızlı aksın” → desenHizi değerini 1 yerine 2 yap.
  “Seçili düğme açık mor olsun” → seciliDugmeRengi değerini "#c8aff6" yap.
  “Düğme veya yanıt yazısı değişsin” → ilgili oyunun dugmeYazisi, ilkYanit veya digerOyundanSonra değerini düzenle.
  “Proje açıklaması veya adresi değişsin” → projects içinde oyunu bul, summary veya url değerini düzenle.
*/

window.PORTFOLYO = {
  // SUNUM AYARLARI
  // Sunumda bir değişiklik istendiğinde bu bölümdeki ilgili değeri düzenle.
  sunum: {
    yanitGecikmesiMs: 180, // 360 yaparsan yanıt iki kat geç gelir.
    desenHizi: 1, // 2 yaparsan desen iki kat hızlı hareket eder.
    seciliDugmeRengi: "#e8fb74", // Açık mor örneği "#c8aff6".

    oyunlar: {
      flocklight: {
        dugmeYazisi: "Flocklight’ı keşfet",
        ilkYanit: "Flocklight’ta ışıkları nereye koyduğun, sürünün izleyeceği yolu değiştirir.",
        digerOyundanSonra: "Echo Tide yolunu gördün. Flocklight’ta ise sonucu ışıkları nereye koyduğun değiştirir.",
        desen: 2,
        desenAdi: "Sürü",
        iletisimKonusu: "sürünün ışıklara nasıl tepki verdiği",
      },
      "echo-tide": {
        dugmeYazisi: "Echo Tide’ı keşfet",
        ilkYanit: "Echo Tide’da kaydettiğin yol, sonraki hamlende fenerleri yakmana yardım eder.",
        digerOyundanSonra: "Flocklight yolunu gördün. Echo Tide’da ise sonucu kaydettiğin hamlenin zamanlaması değiştirir.",
        desen: 1,
        desenAdi: "Yankı",
        iletisimKonusu: "hareket kaydının sonraki hamleyi nasıl etkilediği",
      },
    },
  },

  // Profil bilgileri, iletişim bağlantıları ve proje kartları.
  author: "Timur Metin",
  bio: "Ben Timur. Yaşar Üniversitesi’nde Yeni Medya okuyorum. Tasarımla ilgileniyorum ve oyun oynamayı seviyorum. Çalışmalarımda önce bir kuralı deniyorum, sonra farklı seçimlerin sonucu nasıl değiştirdiğine bakıyorum.",
  interests: ["Tasarım", "Video oyunları"],
  email: "timurmetin55@gmail.com",
  github: "https://github.com/TimurMetin",
  social: "https://www.instagram.com/timurmetin1/",
  projects: [
    {
      category: "oyun",
      id: "flocklight",
      title: "Flocklight",
      type: "Ödev 1 · Sürü simülasyonu",
      cover: "assets/covers/flocklight.webp",
      coverAlt: "Ormanda ateş böceklerinin Ay Kapısı’na uzanan ışık izi",
      summary: "Ormana üç ışık yerleştir ve ateş böceklerinin eve giden yolu bulmasına yardım et.",
      intro: "Bir sürüyü yönlendirmek için ışıkları birbirinin menziline yerleştir. Amaç, 24 ateş böceğinin en az 16’sını Ay Kapısı’na ulaştırmak.",
      note: "Ateş böcekleri ışıklara ve birbirlerine tepki veriyor. Işıkların konumunu değiştirerek aynı hedefe farklı rotalarla ulaşabilirsin.",
      url: "flocklight/",
      action: "Flocklight’ı oyna",
    },
    {
      category: "oyun",
      id: "echo-tide",
      title: "Echo Tide",
      type: "Üç boyutlu oyun",
      cover: "assets/covers/echo-tide.webp",
      coverAlt: "Bir kıyı adasında fener ve ışıklı rota",
      summary: "Adada yürüdüğün yolu kaydet. Yankın aynı rotayı izlerken fenerleri yeniden yak.",
      intro: "Pazarlık Adacığı’nda kaydı başlat, numaralı fenerlere sırayla yürü ve kaydı bitir. Yankın fenere ulaştığında Güç ver düğmesini basılı tut.",
      note: "Hareket kaydı bir sonraki hamlenin parçası oluyor. Fenerleri yakmak için hem rotayı hem zamanlamayı düşünmek gerekiyor.",
      url: "echo-tide/",
      action: "Echo Tide’ı oyna",
    },
    {
      category: "tasarim",
      id: "bluewatch",
      title: "BlueWatch",
      type: "Mobil arayüz konsepti",
      cover: "assets/covers/bluewatch.webp",
      coverAlt: "Kıyı atığı bildirimleri için tasarlanan telefon ekranları",
      summary: "Kıyıdaki atıkları bildirmek için tür ve konum seçimine dayanan bir mobil arayüz.",
      intro: "BlueWatch’ın örnek bildirim akışını dene. Bir atık türü ve kıyı seçerek bildirim önizlemesini oluştur.",
      note: "Bu bir arayüz prototipi. Örnek bildirim yalnızca tarayıcıda gösterilir.",
      url: "bluewatch/",
      action: "BlueWatch’ı dene",
    },
    {
      id: "gravity-tank",
      category: "oyun",
      title: "Gravity Tank",
      type: "Geri bildirim deneyi",
      cover: "assets/covers/gravity-tank.webp",
      coverAlt: "Gravity Tank oyununun sıvı haznesi ve hedef çizgisi",
      summary: "Gösterge açıkken ve gizliyken sıvı seviyesini tam 50’de durdurmayı dene.",
      intro: "Tankı boşaltmaya başla ve sıvı 50 çizgisine geldiğinde durdur. Ardından Blind Mode’u seçip aynı denemeyi gösterge gizliyken yap.",
      note: "İki modda fizik kuralı aynı kalır. Değişen şey, karar verirken kullanabildiğin geri bildirimdir.",
      url: "gravity-tank/",
      action: "Gravity Tank’i dene",
    },
    {
      id: "temporal-paradox",
      category: "oyun",
      title: "Temporal Paradox",
      type: "Zamansallık deneyi",
      cover: "assets/covers/temporal-paradox.webp",
      coverAlt: "Zaman döngüsü oyununun iki anahtarlı sahnesi",
      summary: "Hareketini kaydet ve yankınla iki anahtarı aynı anda aç.",
      intro: "İlk anahtara gidişini kaydet. Kaydı döngüye aldığında önceki hareketin tekrarlanır. Bu sırada ikinci anahtara git.",
      note: "Echo Tide’dan önceki bu iki boyutlu deneme, bir hareket kaydını sonraki hamleye dönüştürüyor.",
      url: "temporal-paradox/",
      action: "Temporal Paradox’u dene",
    },
  ],
};
