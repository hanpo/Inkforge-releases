// Inkforge landing — language switcher
// Default: zh-Hant. Persists choice in localStorage. Honors browser lang on first visit.

(function () {
  "use strict";

  const SUPPORTED = ["zh", "en", "ja"];
  const KEY = "inkforge.lang";

  function detectInitial() {
    const stored = localStorage.getItem(KEY);
    if (stored && SUPPORTED.includes(stored)) return stored;

    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    const lower = nav.toLowerCase();
    if (lower.startsWith("ja")) return "ja";
    if (lower.startsWith("zh")) return "zh";
    if (lower.startsWith("en")) return "en";
    return "zh";
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute(
      "lang",
      lang === "zh" ? "zh-Hant" : lang === "ja" ? "ja" : "en"
    );
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
    try { localStorage.setItem(KEY, lang); } catch (_) { /* private mode */ }
  }

  document.addEventListener("DOMContentLoaded", () => {
    setLang(detectInitial());

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-set-lang")));
    });

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  });
})();
