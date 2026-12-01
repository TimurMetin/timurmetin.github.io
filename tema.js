"use strict";

(() => {
  const storageKey = "timur-portfolio-theme";
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let dark = false;

  try {
    dark = localStorage.getItem(storageKey) === "dark";
  } catch {
    // Depolama kapalıysa açık modla başla.
  }

  function applyTheme() {
    root.dataset.theme = dark ? "dark" : "light";
    themeColor.content = dark ? "#111114" : "#f6f3ea";
  }

  applyTheme();
  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      dark = !dark;
      applyTheme();
      toggle.setAttribute("aria-pressed", String(dark));
      try {
        localStorage.setItem(storageKey, root.dataset.theme);
      } catch {
        // Depolama kapalı olsa da tema bu sayfada değişir.
      }
    });
  }, { once: true });
})();
