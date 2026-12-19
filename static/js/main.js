(function () {
  "use strict";

  /* ---------- Theme toggle (dark <-> light), persisted ---------- */
  var root = document.documentElement;
  var STORAGE_KEY = "portfolio-theme";
  var metaTheme = document.getElementById("meta-theme-color");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#fafaf9" : "#0e0f11");
    }
  }

  var toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      var next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
    });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (navToggle && nav) {
    function closeNav() {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }

    navToggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeNav();
      }
    });
  }

  /* ---------- Project screenshot lightbox ---------- */
  var triggers = document.querySelectorAll(".screenshot-zoom");
  if (!triggers.length || typeof HTMLDialogElement === "undefined") return;

  var dialog = document.createElement("dialog");
  dialog.className = "image-viewer";
  dialog.setAttribute("aria-label", "Enlarged project screenshot");

  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "image-viewer__close";
  closeBtn.textContent = "\u00d7";
  closeBtn.setAttribute("aria-label", "Close enlarged screenshot");
  closeBtn.title = "Close (Escape)";

  var toolbar = document.createElement("div");
  toolbar.className = "image-viewer__toolbar";
  toolbar.appendChild(closeBtn);

  var viewerImg = document.createElement("img");
  dialog.append(toolbar, viewerImg);
  document.body.appendChild(dialog);

  var activeTrigger = null;

  triggers.forEach(function (btn) {
    btn.setAttribute("aria-haspopup", "dialog");
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      var img = btn.querySelector("img");
      if (!img) return;
      activeTrigger = btn;
      viewerImg.src = img.src;
      viewerImg.alt = img.alt;
      dialog.showModal();
      document.documentElement.classList.add("image-viewer-open");
      closeBtn.focus();
    });
  });

  function closeViewer() {
    if (dialog.open) dialog.close();
  }

  closeBtn.addEventListener("click", closeViewer);

  dialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    closeViewer();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) closeViewer();
  });

  dialog.addEventListener("close", function () {
    document.documentElement.classList.remove("image-viewer-open");
    if (activeTrigger) activeTrigger.focus();
  });
})();
