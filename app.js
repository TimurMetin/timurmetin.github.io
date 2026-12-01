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
  pause.textContent = heroPaused ? "Hareketi başlat" : "Hareketi durdur";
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
  select("span", menu).textContent = open ? "−" : "+";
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
select("#bio").textContent = profile.bio;
select("#interests").replaceChildren(...profile.interests.map((interest) => make("li", "", interest)));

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
  const cover = select("img", open);
  const link = select(".card-link", card);
  card.id = "kart-" + project.id;
  cover.src = project.cover;
  cover.alt = project.coverAlt;
  select(".card-meta", card).textContent = project.type;
  select("h3", card).textContent = project.title;
  select(".card-summary", card).textContent = project.summary;
  link.href = project.url;
  link.textContent = project.action;
  open.setAttribute("aria-label", project.title + " projesini aç");
  open.setAttribute("aria-haspopup", "dialog");
  open.addEventListener("click", () => openProject(project, open));
  grid.append(card);
  return { card, project };
});

const filters = [...document.querySelectorAll("[data-filter]")];
function filterCards(active) {
  selectedFilter = active;
  filters.forEach((filter) => filter.setAttribute("aria-pressed", String(filter.dataset.filter === active)));
  let shown = 0;
  cards.forEach(({ card, project }) => {
    card.hidden = active !== "all" && active !== project.category;
    if (!card.hidden) shown++;
  });
  select("#filter-status").textContent = shown + " proje gösteriliyor.";
  if (!shown) {
    if (!select("#empty-filter")) {
      const empty = make("p", "", "Bu kategoride henüz proje yok.");
      empty.id = "empty-filter";
      grid.after(empty);
    }
  } else {
    select("#empty-filter")?.remove();
  }
}
filters.forEach((filter) => filter.addEventListener("click", () => {
  if (selectedFilter !== filter.dataset.filter) filterCards(filter.dataset.filter);
}));
filterCards("all");

const dialog = select("#project-dialog");
const demo = select("#demo");
let opener = null;

function openProject(project, trigger) {
  opener = trigger;
  select("#dialog-category").textContent = project.type;
  select("#dialog-title").textContent = project.title;
  select("#dialog-intro").textContent = project.intro;
  select("#dialog-note").textContent = project.note;
  demo.replaceChildren();

  if (project.url) {
    const link = make("a", "button project-action", project.action);
    link.href = project.url;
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

function showRoute(id, project, route) {
  // Reciprocity: yanıt, daha önce tamamlanan seçime göre değişir.
  const seenOtherRoute = [...triedRoutes].some((tried) => tried !== id);
  triedRoutes.add(id);
  heroState.mode = route.desen;
  heroState.phase = reduceMotion.matches ? 0 : heroState.phase + .9;
  count.textContent = seenOtherRoute ? "İKİ YOL / " + route.desenAdi : route.desenAdi;
  hero.redraw();
  response.textContent = seenOtherRoute ? route.digerOyundanSonra : route.ilkYanit;

  heroProject.href = project.url;
  heroProject.textContent = project.action;
  heroProject.hidden = false;
  recommendation.textContent = "Açılışta seçtiğin yol için önerim " + project.title + ".";
  recommendation.hidden = false;
  // PROJE VURGUSU
  for (const { card } of cards) {
    card.classList.toggle("recommended", card.id === "kart-" + id);
  }
  filterCards("all");

  contactIntro.textContent = project.title + "’da " + route.iletisimKonusu + " hakkında fikrin varsa bana yazabilirsin.";
  if (emailLink) {
    emailLink.href = "mailto:" + profile.email + "?subject=" + encodeURIComponent(project.title + " hakkında");
  }
}

// DÜĞME TIKLAMASI
// Agency: ziyaretçi keşif yolunu seçer ve fikrini değiştirebilir.
for (const choice of routeChoices) {
  const id = choice.dataset.route;
  const project = profile.projects.find((item) => item.id === id);
  const route = sunum.oyunlar[id];
  choice.textContent = route.dugmeYazisi;

  choice.addEventListener("click", () => {
    for (const other of routeChoices) other.setAttribute("aria-pressed", String(other === choice));
    clearTimeout(replyTimer);
    if (reduceMotion.matches) showRoute(id, project, route);
    else replyTimer = setTimeout(() => showRoute(id, project, route), sunum.yanitGecikmesiMs);
  });
}
