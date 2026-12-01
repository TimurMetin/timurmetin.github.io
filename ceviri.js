"use strict";

// İngilizce portfolyo metinleri. Türkçe içerik index.html ve icerik.js dosyalarında.
(() => {
  const storageKey = "timur-portfolio-language";
  const valid = (value) => value === "tr" || value === "en";
  const items = [
    ["textContent", "data-en", "[data-en]"],
    ["aria-label", "data-en-label", "[data-en-label]"],
    ["title", "data-en-title", "[data-en-title]"],
    ["content", "data-en-content", "[data-en-content]"],
  ].flatMap(([key, translation, selector]) => [...document.querySelectorAll(selector)].map((node) => {
    const isText = key === "textContent";
    const set = isText ? (value) => { node.textContent = value; } : (value) => node.setAttribute(key, value);
    return { set, tr: isText ? node.textContent : node.getAttribute(key), en: node.getAttribute(translation) };
  }));

  function preferred() {
    const requested = new URL(location.href).searchParams.get("lang");
    if (valid(requested)) {
      savePreference(requested);
      return requested;
    }
    try {
      const saved = localStorage.getItem(storageKey);
      if (valid(saved)) return saved;
    } catch {
      // Özel tarama ayarı depolamayı engelleyebilir.
    }
    return "tr";
  }

  function apply(language) {
    document.documentElement.lang = language;
    for (const item of items) item.set(item[language]);
  }

  function savePreference(language) {
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // Dil seçimi bu sayfada yine çalışır.
    }
  }

  function remember(language) {
    savePreference(language);
    try {
      const url = new URL(location.href);
      url.searchParams.set("lang", language);
      history.replaceState(history.state, "", url);
    } catch {
      // Yerel dosya açıldığında tarayıcı URL düzenlemesini sınırlayabilir.
    }
  }

  function link(path, language) {
    const [page, hash] = path.split("#");
    const separator = page.includes("?") ? "&" : "?";
    return page + separator + "lang=" + language + (hash ? "#" + hash : "");
  }

  const english = {
    bio: "I’m Timur. I study New Media at Yaşar University, and I’m interested in design and video games. When I make something, I like to start with a rule and see how different choices change the outcome.",
    interests: ["Design", "Video games"],
    routes: {
      flocklight: {
        dugmeYazisi: "Explore Flocklight",
        ilkYanit: "In Flocklight, where you place the lights shapes the route the swarm takes.",
        digerOyundanSonra: "You explored Echo Tide. In Flocklight, the outcome depends on where you place the lights.",
        desenAdi: "Swarm",
        iletisimKonusu: "how the swarm responds to light",
      },
      "echo-tide": {
        dugmeYazisi: "Explore Echo Tide",
        ilkYanit: "In Echo Tide, the route you record helps you relight the lanterns on your next move.",
        digerOyundanSonra: "You explored Flocklight. In Echo Tide, the outcome depends on the timing of the move you recorded.",
        desenAdi: "Echo",
        iletisimKonusu: "how recording a route affects your next move",
      },
    },
    projects: {
      flocklight: {
        type: "Assignment 1 · Swarm simulation",
        coverAlt: "A trail of fireflies through the forest towards the Moon Gate",
        summary: "Place three lights in the forest and help the fireflies find their way home.",
        intro: "To guide the swarm, place each light within range of the previous one. Your goal is to get at least 16 of the 24 fireflies to the Moon Gate.",
        note: "The fireflies respond to the lights and to one another. Moving the lights lets you try different routes to the same destination.",
        action: "Play Flocklight",
      },
      "echo-tide": {
        type: "3D game",
        coverAlt: "A lantern and an illuminated route on a coastal island",
        summary: "Record your walk across the island, then relight the lanterns as your echo retraces your route.",
        intro: "Start recording on Pazarlık Islet, visit the numbered lanterns in order and end the recording. Hold the power button as your echo reaches a lantern.",
        note: "The recorded movement becomes part of your next move. Relighting the lanterns takes both planning and timing.",
        action: "Play Echo Tide",
      },
      bluewatch: {
        type: "Mobile interface concept",
        coverAlt: "Phone screens for reporting waste along the coast",
        summary: "A mobile interface for reporting coastal waste by type and location.",
        intro: "Try the BlueWatch report flow. Pick a type of waste and a location to see a sample report.",
        note: "This is an interface prototype. The sample report appears only in your browser.",
        action: "Try BlueWatch",
      },
      "gravity-tank": {
        type: "Feedback experiment",
        coverAlt: "The liquid tank and target line in Gravity Tank",
        summary: "Try stopping the liquid at exactly 50, with and without the level indicator.",
        intro: "Start draining the tank and stop when the liquid reaches the 50 line. Try again in Blind Mode with the level indicator hidden.",
        note: "The physics stay the same in both modes. The feedback you use to time your decision changes.",
        action: "Try Gravity Tank",
      },
      "temporal-paradox": {
        type: "Temporality experiment",
        coverAlt: "The two-switch scene in the time-loop game",
        summary: "Record your movement and work with your echo to activate two switches at once.",
        intro: "Record a walk to the first switch. Loop the recording to repeat your previous movement, then head to the second switch.",
        note: "This 2D experiment preceded Echo Tide and turns a recorded movement into part of your next move.",
        action: "Try Temporal Paradox",
      },
    },
  };

  window.PORTFOLYO_DIL = { apply, preferred, remember, link, english };

  const returnLink = document.querySelector("[data-portfolio-back]");
  if (returnLink) {
    const language = preferred();
    returnLink.href = link(returnLink.getAttribute("href"), language);
    if (language === "en") returnLink.textContent = returnLink.dataset.en;
  }
})();
