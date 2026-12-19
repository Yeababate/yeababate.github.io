(function () {
  "use strict";

  /* ---------- Theme toggle (dark <-> light), persisted ---------- */
  var root = document.documentElement;
  var STORAGE_KEY = "portfolio-theme";
  var metaTheme = document.getElementById("meta-theme-color");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#eff1f5" : "#24273a");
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

  /* ---------- Click-to-copy email links ---------- */
  var copyLinks = document.querySelectorAll("[data-copy-email]");
  if (copyLinks.length) {
    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).catch(function () {
          fallbackCopy(text);
        });
      }
      fallbackCopy(text);
      return Promise.resolve();
    }

    function fallbackCopy(text) {
      var input = document.createElement("textarea");
      input.value = text;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand("copy");
      } catch (e) {}
      document.body.removeChild(input);
    }

    copyLinks.forEach(function (link) {
      var timer = null;
      var statusEl = link.querySelector(".connect-item__status");
      var originalText = statusEl ? statusEl.textContent : link.textContent;

      link.addEventListener("click", function (event) {
        event.preventDefault();
        var email = link.getAttribute("data-copy-email");
        if (!email) return;

        copyText(email).then(function () {
          link.classList.add("is-copied");
          if (statusEl) {
            statusEl.textContent = "Copied";
          } else {
            link.textContent = "Copied";
          }
          if (timer) clearTimeout(timer);
          timer = setTimeout(function () {
            link.classList.remove("is-copied");
            if (statusEl) {
              statusEl.textContent = originalText;
            } else {
              link.textContent = originalText;
            }
          }, 2000);
        });
      });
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
