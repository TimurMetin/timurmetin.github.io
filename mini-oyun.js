"use strict";

(() => {
  const duration = 15;
  const storageKey = "timur-portfolio-light-game-best";
  const game = document.querySelector("#mini-oyun");
  const gameLink = document.querySelector(".mini-game-link");
  const start = game.querySelector(".mini-game-start");
  const result = game.querySelector(".mini-game-result");
  const clock = game.querySelector("#mini-game-time");
  const points = game.querySelector("#mini-game-score");
  const record = game.querySelector("#mini-game-best");
  const squares = [...game.querySelectorAll(".mini-game-grid button")];
  const copy = {
    tr: {
      start: "Başla",
      restart: "Yeniden başlat",
      replay: "Tekrar oyna",
      target: (number) => "Yanan kare: " + number,
      finish: (score) => "Süre doldu. Puanın: " + score,
    },
    en: {
      start: "Start",
      restart: "Restart",
      replay: "Play again",
      target: (number) => "Lit square: " + number,
      finish: (score) => "Time’s up. Your score: " + score,
    },
  };

  let best = 0;
  try {
    const stored = Number(localStorage.getItem(storageKey));
    if (Number.isSafeInteger(stored) && stored >= 0) best = stored;
  } catch {
    // Tarayıcı depolamayı sınırlarsa rekor bu sayfada tutulur.
  }

  let score = 0;
  let activeSquare = -1;
  let deadline = 0;
  let timer = null;
  let hasPlayed = false;
  record.textContent = best;

  function renderMessage() {
    const text = copy[document.documentElement.lang] ?? copy.tr;
    if (timer !== null) {
      start.textContent = text.restart;
      result.textContent = text.target(activeSquare + 1);
    } else if (hasPlayed) {
      start.textContent = text.replay;
      result.textContent = text.finish(score);
    } else {
      start.textContent = text.start;
    }
  }

  function moveLight() {
    squares[activeSquare]?.removeAttribute("data-lit");
    if (activeSquare === -1) {
      activeSquare = Math.floor(Math.random() * squares.length);
    } else {
      const step = 1 + Math.floor(Math.random() * (squares.length - 1));
      activeSquare = (activeSquare + step) % squares.length;
    }
    squares[activeSquare].setAttribute("data-lit", "");
    renderMessage();
  }

  function endRound() {
    clearInterval(timer);
    timer = null;
    if (squares.includes(document.activeElement)) start.focus({ preventScroll: true });
    squares[activeSquare].removeAttribute("data-lit");
    activeSquare = -1;
    for (const square of squares) square.disabled = true;
    renderMessage();
  }

  function updateClock() {
    if (timer === null) return;
    const remaining = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
    if (clock.textContent !== String(remaining)) clock.textContent = remaining;
    if (remaining === 0) endRound();
  }

  function beginRound() {
    clearInterval(timer);
    score = 0;
    hasPlayed = true;
    points.textContent = score;
    clock.textContent = duration;
    for (const square of squares) square.disabled = false;
    deadline = performance.now() + duration * 1000;
    timer = setInterval(updateClock, 100);
    moveLight();
    squares[0].focus();
  }

  function hit(index) {
    updateClock();
    if (timer === null || activeSquare !== index) return;
    score += 1;
    points.textContent = score;
    if (score > best) {
      best = score;
      record.textContent = best;
      try {
        localStorage.setItem(storageKey, String(best));
      } catch {
        // Rekor bu sayfada gösterilmeye devam eder.
      }
    }
    moveLight();
  }

  start.addEventListener("click", beginRound);
  squares.forEach((square, index) => {
    square.addEventListener("click", () => hit(index));
  });
  game.addEventListener("keydown", (event) => {
    if (timer === null || event.repeat || event.altKey || event.metaKey || event.ctrlKey || !/^[1-9]$/.test(event.key)) return;
    event.preventDefault();
    hit(Number(event.key) - 1);
  });
  document.addEventListener("visibilitychange", updateClock);
  new MutationObserver(renderMessage).observe(document.documentElement, { attributeFilter: ["lang"] });
  renderMessage();
  game.hidden = false;
  gameLink.hidden = false;
  if (location.hash === "#mini-oyun") {
    requestAnimationFrame(() => game.scrollIntoView({ behavior: "instant" }));
  }
})();
