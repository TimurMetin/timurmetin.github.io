"use strict";

(() => {
  const languages = window.PORTFOLYO_DIL;
  const language = languages.preferred();
  languages.apply(language);

  const translations = new Map([
    ["İskele", "The pier"],
    ["Enkaz geçidi", "Wreck passage"],
    ["Dış kıyı", "Outer coast"],
    ["Keşif", "Explore"],
    ["Rota kaydediliyor", "Recording route"],
    ["Yankı geliyor", "Echo incoming"],
    ["Yankı rotada", "Echo on its way"],
    ["Yankı durdu", "Echo stopped"],
    ["Bölüm tamamlandı", "Level complete"],
    ["Kaydı bitir", "Finish recording"],
    ["Rota kaydet", "Record route"],
    ["Gideceğin yere tıkla veya ok tuşlarıyla yürü.", "Click where you want to go or move with the arrow keys."],
    ["Numaralı fenerlere sırayla yürü.", "Visit the numbered lanterns in order."],
    ["Yankı geliyor. Güç ver düğmesini basılı tut.", "Your echo is coming. Hold the power button."],
    ["Yankı fenerlere varırken gücü açık tut.", "Keep the power on as your echo reaches the lanterns."],
    ["Kayıt çok kısa. Önce kaydı başlat, ardından fenerlere yürü.", "The recording is too short. Start recording and walk to the lanterns."],
    ["Baştan oyna ↻", "Play again ↻"],
    ["Sonraki bölüm →", "Next level →"],
    ["Nöbet tamamlandı. Adanın bütün fenerleri yanıyor.", "Your watch is over. All the lanterns on the island are lit."],
    ["Tüm fenerler yandı. Sonraki bölüm açıldı.", "All lanterns are lit. The next level is unlocked."],
    ["Yankın enkaza çarptı. Kırmızı halkanın etrafından dolaşarak yeni bir rota kaydet.", "Your echo hit the wreckage. Record a new route around the red ring."],
    ["Fenerler", "Lanterns"],
    ["Yankıya kalan süre", "Time until your echo arrives"],
    ["Rotadaki fenerler", "Lanterns on your route"],
    ["Güç açık", "Power on"],
    ["Güç ver", "Power"],
    ["3D sahne yüklenemedi. Sayfayı yenileyerek tekrar dene.", "The 3D scene couldn’t load. Refresh the page to try again."],
    ["Bu tarayıcıda WebGL açılamadı. Oyunu WebGL destekleyen bir tarayıcıda aç.", "WebGL couldn’t start. Open the game in a browser that supports WebGL."],
    ["3D bağlantısı kesildi. Oyuna dönmek için sayfayı yenile.", "The 3D connection was lost. Refresh the page to return to the game."],
  ]);
  const patterns = [
    [/^BÖLÜM (\d+ \/ \d+)$/, "LEVEL $1"],
    [/^(\d+)\. fenere yürü(?:, (yanıyor|rota kaydedildi))?$/, (_, number, status) =>
      "Walk to lantern " + number + (status === "yanıyor" ? ", lit" : status ? ", route recorded" : "")],
    [/^Önce (\d+) numaralı fenere uğra\.$/, "Visit lantern $1 first."],
    [/^(\d+) numaralı fener karanlık kaldı\. Yankı gelmeden önce Güç ver düğmesini basılı tut\.$/,
      "Lantern $1 stayed dark. Hold the power button before your echo arrives."],
    [/^Rota bitti\. (\d+) numaralı fenere henüz uğramadın\.$/, "The route ended before you reached lantern $1."],
    [/^(\d+(?:[.,]\d+)?) sn$/, "$1 s"],
  ];

  function english(text) {
    if (translations.has(text)) return translations.get(text);
    for (const [pattern, replacement] of patterns) {
      if (pattern.test(text)) return text.replace(pattern, replacement);
    }
    return text;
  }

  window.ECHO_TIDE_DIL = { text: language === "en" ? english : (text) => text };
})();
