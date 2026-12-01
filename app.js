"use strict";

/*
  SUNUMDA BURAYA BAK — ETKİLEŞİMİN KURALLARI
  “İlk seçim nerede tutuluyor?” → SEÇİM GEÇMİŞİ yazısını ara. triedRoutes tamamlanan seçimleri tutar.
  “Düğme klavyeyle nasıl çalışıyor?” → DÜĞME TIKLAMASI yazısını ara. Enter ve Boşluk da click olayını çalıştırır.
  “Desen fareyi daha çabuk takip etsin” → FARE TAKİBİ altındaki iki .12 değerini .24 yap.
  “Seçimde kartın çerçevesi görünmesin” → PROJE VURGUSU altında toggle çağrısının ikinci değerini false yap.
  Yanıt gecikmesi, desen hızı ve yanıt yazıları için icerik.js içindeki SUNUM AYARLARI bölümüne bak.
*/

const profile = window.PORTFOLYO;
const sunum = profile.sunum;
const languages = window.PORTFOLYO_DIL;
let language = languages.preferred();
const messages = {
  tr: {
    pause: "Hareketi durdur",
    resume: "Hareketi başlat",
    shown: (total) => total + " proje gösteriliyor.",
    empty: "Bu kategoride henüz proje yok.",
    open: (project) => project + " projesini aç",
    twoRoutes: "İKİ YOL / ",
    recommendation: (project) => "Açılışta seçtiğin yol için önerim " + project + ".",
    invitation: (project, topic) => project + "’da " + topic + " hakkında fikrin varsa bana yazabilirsin.",
    subject: (project) => project + " hakkında",
  },
  en: {
    pause: "Pause motion",
    resume: "Resume motion",
    shown: (total) => total + (total === 1 ? " project shown." : " projects shown."),
    empty: "There are no projects in this category yet.",
    open: (project) => "Open " + project + " project details",
    twoRoutes: "TWO PATHS / ",
    recommendation: (project) => "Based on your choice, I suggest " + project + ".",
    invitation: (project, topic) => "Get in touch if you have thoughts on " + topic + " in " + project + ".",
    subject: (project) => "About " + project,
  },
};

const desenHizi = .00065 * sunum.desenHizi;
document.documentElement.style.setProperty("--secili-dugme-rengi", sunum.seciliDugmeRengi);
const colors = {
  night: "#1a152c",
  cream: "#f6f3ea",
  yellow: "#e8fb74",
  pink: "#f39dbc",
  lilac: "#c8aff6",
  purple: "#5a35a6",
};
const select = (selector, root = document) => root.querySelector(selector);
const tau = Math.PI * 2;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

let noiseSeed = 429;
const noise = window.createNoise2D(() => {
  noiseSeed = (Math.imul(1664525, noiseSeed) + 1013904223) >>> 0;
  return noiseSeed / 4294967296;
});

function make(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function gameCopy(id) {
  return language === "en" ? languages.english.routes[id] : sunum.oyunlar[id];
}

function projectCopy(project) {
  return language === "en" ? { ...project, ...languages.english.projects[project.id] } : project;
}

function mountCanvas(canvas, paint) {
  const context = canvas.getContext("2d");
  if (!context) return { redraw() {}, disconnect() {} };

  const redraw = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    paint(context, width, height);
  };

  const observer = new ResizeObserver(redraw);
  observer.observe(canvas);
  redraw();
  return { redraw, disconnect: () => observer.disconnect() };
}

function dots(context, width, height, color, step = 20) {
  context.fillStyle = color;
  for (let x = 10; x < width; x += step) {
    for (let y = 10; y < height; y += step) {
      context.fillRect(x, y, 1, 1);
    }
  }
}

function stroke(context, points, color, width = 1, closed = false) {
  context.beginPath();
  points.forEach(([x, y], index) => {
    if (index) context.lineTo(x, y);
    else context.moveTo(x, y);
  });
  if (closed) context.closePath();
  context.strokeStyle = color;
  context.lineWidth = width;
  context.stroke();
}

function paintContour(context, width, height, { x, y, phase, mode }) {
  dots(context, width, height, "#50435c", 21);
  const size = Math.min(width * .43, height * .43);
  const centerX = width * (.52 + x * .034);
  const centerY = height * (.5 + y * .056);
  const palettes = [
    [colors.lilac, "#9474c4", colors.cream, colors.yellow],
    [colors.pink, "#9366a3", colors.yellow, colors.cream],
    [colors.yellow, "#93a864", colors.lilac, colors.cream],
  ];
  const palette = palettes[mode];

  for (let line = 0; line < 48; line++) {
    const radius = size * (.075 + .94 * line / 47);
    const points = [];
    for (let step = 0; step < 144; step++) {
      const angle = step * tau / 144;
      const u = Math.cos(angle);
      const v = Math.sin(angle);
      const twist = angle + .43 * line / 47 + phase * .045;
      const distortion = .17 * noise(u * .9 + mode * 3 + phase * .13, v * .9 + line * .016)
        + .17 * Math.cos(angle * 3 + line * .047 + phase * .53 + x * 1.5)
        + .11 * Math.sin(angle * 2 - phase * .24 + y);
      const r = radius * (1 + distortion);
      const shift = (1 - line / 47) ** 2;
      points.push([
        centerX + Math.cos(twist) * r * 1.17 + shift * (size * (.22 + x * .24)),
        centerY + Math.sin(twist) * r + shift * (size * (-.22 + y * .24)),
      ]);
    }
    const shade = line % 11 === 0 ? palette[3] : line % 5 === 0 ? palette[2] : palette[line % 2];
    context.globalAlpha = line % 11 === 0 ? .93 : .86;
    stroke(context, points, shade, line % 11 === 0 ? 1.8 : 1.05, true);
  }
  context.globalAlpha = 1;
}

const field = select("#hero-field");
const heroCanvas = select("#hero-art");
const pause = select("#pause-hero");
const count = select("#hero-count");
const heroState = { x: 0, y: 0, phase: 0, mode: 0 };
const hero = mountCanvas(heroCanvas, (context, width, height) => paintContour(context, width, height, heroState));
if (heroCanvas.getContext("2d")) field.classList.add("ready");

let heroFrame = 0;
let heroLast = 0;
let heroPaused = reduceMotion.matches;
let heroVisible = true;
let pointerX = 0;
let pointerY = 0;

function animateHero(now) {
  heroFrame = 0;
  if (heroLast) heroState.phase += Math.min(now - heroLast, 50) * desenHizi;
  heroLast = now;
  // FARE TAKİBİ
  heroState.x += (pointerX - heroState.x) * .12;
  heroState.y += (pointerY - heroState.y) * .12;
  hero.redraw();
  heroFrame = requestAnimationFrame(animateHero);
}

function syncHero() {
  pause.setAttribute("aria-pressed", String(heroPaused));
  pause.textContent = heroPaused ? messages[language].resume : messages[language].pause;
  if (heroPaused || !heroVisible || document.hidden) {
    cancelAnimationFrame(heroFrame);
    heroFrame = 0;
    heroLast = 0;
  } else if (!heroFrame) {
    heroFrame = requestAnimationFrame(animateHero);
  }
}

pause.addEventListener("click", () => {
  heroPaused = !heroPaused;
  syncHero();
});
field.addEventListener("pointermove", (event) => {
  const bounds = field.getBoundingClientRect();
  pointerX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
  pointerY = (event.clientY - bounds.top) / bounds.height * 2 - 1;
});
field.addEventListener("pointerleave", () => { pointerX = 0; pointerY = 0; });
new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  syncHero();
}).observe(field);
document.addEventListener("visibilitychange", syncHero);
reduceMotion.addEventListener("change", ({ matches }) => { heroPaused = matches; syncHero(); });
syncHero();

mountCanvas(select("#about-art"), (context, width, height) => {
  paintContour(context, width, height, { x: -.7, y: .2, phase: 3, mode: 1 });
});

const nav = select("#site-nav");
const menu = select(".menu-toggle");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  select(".menu-symbol", menu).textContent = open ? "−" : "+";
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
matchMedia("(max-width: 42rem)").addEventListener("change", () => setMenu(false));

function markActiveLink() {
  nav.querySelectorAll("a").forEach((link) => {
    if (link.hash === location.hash) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("hashchange", markActiveLink);
markActiveLink();

select("#footer-author").textContent = profile.author;

const contactLinks = select("#contact-links");
const contacts = [
  [profile.email, profile.email && "mailto:" + profile.email],
  ["GitHub", profile.github],
  ["Instagram", profile.social],
];
for (const [label, href] of contacts) {
  if (!href) continue;
  const item = make("li");
  const link = make("a", "", label);
  link.href = href;
  if (href.startsWith("mailto:")) link.id = "email-link";
  item.append(link);
  contactLinks.append(item);
}

const grid = select("#project-grid");
const template = select("#project-card");
let selectedFilter = "all";

const cards = profile.projects.map((project) => {
  const card = template.content.firstElementChild.cloneNode(true);
  const open = select(".card-visual", card);
  card.id = "kart-" + project.id;
  select("img", open).src = project.cover;
  select("h3", card).textContent = project.title;
  open.setAttribute("aria-haspopup", "dialog");
  open.addEventListener("click", () => openProject(project, open));
  grid.append(card);
  return { card, project };
});

function renderCard({ card, project }) {
  const translated = projectCopy(project);
  const open = select(".card-visual", card);
  const link = select(".card-link", card);
  select("img", open).alt = translated.coverAlt;
  select(".card-meta", card).textContent = translated.type;
  select(".card-summary", card).textContent = translated.summary;
  link.href = languages.link(project.url, language);
  link.textContent = translated.action;
  open.setAttribute("aria-label", messages[language].open(project.title));
}

const filters = [...document.querySelectorAll("[data-filter]")];
function filterCards(active) {
  selectedFilter = active;
  filters.forEach((filter) => filter.setAttribute("aria-pressed", String(filter.dataset.filter === active)));
  let shown = 0;
  cards.forEach(({ card, project }) => {
    card.hidden = active !== "all" && active !== project.category;
    if (!card.hidden) shown++;
  });
  select("#filter-status").textContent = messages[language].shown(shown);
  const empty = select("#empty-filter");
  if (!shown) {
    const message = empty || make("p");
    message.textContent = messages[language].empty;
    message.id = "empty-filter";
    if (!empty) grid.after(message);
  } else {
    empty?.remove();
  }
}
filters.forEach((filter) => filter.addEventListener("click", () => {
  if (selectedFilter !== filter.dataset.filter) filterCards(filter.dataset.filter);
}));
const dialog = select("#project-dialog");
const demo = select("#demo");
let opener = null;

function openProject(project, trigger) {
  const translated = projectCopy(project);
  opener = trigger;
  select("#dialog-category").textContent = translated.type;
  select("#dialog-title").textContent = project.title;
  select("#dialog-intro").textContent = translated.intro;
  select("#dialog-note").textContent = translated.note;
  demo.replaceChildren();

  if (project.url) {
    const link = make("a", "button project-action", translated.action);
    link.href = languages.link(project.url, language);
    demo.append(link);
  }

  dialog.showModal();
  dialog.scrollTop = 0;
  select("#dialog-title").focus();
}

dialog.addEventListener("close", () => {
  demo.replaceChildren();
  opener?.focus();
  opener = null;
});

const routeChoices = [...document.querySelectorAll("[data-route]")];
const response = select("#hero-response");
const heroProject = select("#hero-project");
const recommendation = select("#project-recommendation");
const contactIntro = select("#contact-intro");
const emailLink = select("#email-link");

// SEÇİM GEÇMİŞİ — sayfa yenilenene kadar tamamlanan seçimler.
const triedRoutes = new Set();
let replyTimer;
let activeRoute;

function showRoute(id, project, route) {
  // Reciprocity: yanıt, daha önce tamamlanan seçime göre değişir.
  const seenOtherRoute = [...triedRoutes].some((tried) => tried !== id);
  triedRoutes.add(id);
  activeRoute = { project, seenOtherRoute };
  heroState.mode = route.desen;
  heroState.phase = reduceMotion.matches ? 0 : heroState.phase + .9;
  hero.redraw();
  // PROJE VURGUSU
  for (const { card } of cards) {
    card.classList.toggle("recommended", card.id === "kart-" + id);
  }
  filterCards("all");
  renderRouteText();
}

function renderRouteText() {
  const { project, seenOtherRoute } = activeRoute;
  const route = gameCopy(project.id);
  const copy = messages[language];
  count.textContent = (seenOtherRoute ? copy.twoRoutes : "") + route.desenAdi;
  response.textContent = seenOtherRoute ? route.digerOyundanSonra : route.ilkYanit;

  heroProject.href = languages.link(project.url, language);
  heroProject.textContent = projectCopy(project).action;
  heroProject.hidden = false;
  recommendation.textContent = copy.recommendation(project.title);
  recommendation.hidden = false;
  contactIntro.textContent = copy.invitation(project.title, route.iletisimKonusu);
  if (emailLink) {
    emailLink.href = "mailto:" + profile.email + "?subject=" + encodeURIComponent(copy.subject(project.title));
  }
}

// DÜĞME TIKLAMASI
// Agency: ziyaretçi keşif yolunu seçer ve fikrini değiştirebilir.
for (const choice of routeChoices) {
  const id = choice.dataset.route;
  const project = profile.projects.find((item) => item.id === id);
  const route = sunum.oyunlar[id];
  choice.addEventListener("click", () => {
    for (const other of routeChoices) other.setAttribute("aria-pressed", String(other === choice));
    clearTimeout(replyTimer);
    if (reduceMotion.matches) showRoute(id, project, route);
    else replyTimer = setTimeout(() => showRoute(id, project, route), sunum.yanitGecikmesiMs);
  });
}

const languageSwitch = select(".language-switch");
const languageButtons = [...languageSwitch.querySelectorAll("[data-language]")];

function renderLanguage() {
  languages.apply(language);
  const biography = language === "en" ? languages.english : profile;
  select("#bio").textContent = biography.bio;
  select("#interests").replaceChildren(...biography.interests.map((interest) => make("li", "", interest)));
  for (const choice of routeChoices) choice.textContent = gameCopy(choice.dataset.route).dugmeYazisi;
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
  cards.forEach(renderCard);
  filterCards(selectedFilter);
  syncHero();
  if (activeRoute) renderRouteText();
}

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    if (button.dataset.language === language) return;
    language = button.dataset.language;
    languages.remember(language);
    renderLanguage();
  });
}
renderLanguage();
languageSwitch.hidden = false;
