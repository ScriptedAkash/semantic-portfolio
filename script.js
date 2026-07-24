(function () {
  "use strict";

  var THEME_KEY = "portfolio-theme";
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var themeIcon = themeToggle ? themeToggle.querySelector(".theme-icon") : null;
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.getElementById("nav-menu");
  var yearEl = document.getElementById("year");

  function getPreferredTheme() {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      if (themeIcon) {
        themeIcon.textContent = "☀️";
      }
      if (themeToggle) {
        themeToggle.setAttribute("aria-label", "Switch to light theme");
      }
    } else {
      root.removeAttribute("data-theme");
      if (themeIcon) {
        themeIcon.textContent = "🌙";
      }
      if (themeToggle) {
        themeToggle.setAttribute("aria-label", "Switch to dark theme");
      }
    }
    localStorage.setItem(THEME_KEY, theme);
  }

  function toggleTheme() {
    var isDark = root.getAttribute("data-theme") === "dark";
    applyTheme(isDark ? "light" : "dark");
  }

  function initTheme() {
    applyTheme(getPreferredTheme());
    if (themeToggle) {
      themeToggle.addEventListener("click", toggleTheme);
    }
  }

  function initMobileNav() {
    if (!navToggle || !navMenu) {
      return;
    }

    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initYear() {
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  initTheme();
  initMobileNav();
  initYear();
})();
