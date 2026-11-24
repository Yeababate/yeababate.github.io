(function () {
  "use strict";

  /* ---------- Theme toggle (Macchiato <-> Latte), persisted ---------- */
  var root = document.documentElement;
  var STORAGE_KEY = "macchiato-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
  }

  var toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") === "latte" ? "latte" : "macchiato";
      var next = current === "macchiato" ? "latte" : "macchiato";
      applyTheme(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    });
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("is-open");
      var expanded = nav.classList.contains("is-open");
      navToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  /* ---------- Reading progress bar ---------- */
  var progress = document.getElementById("reading-progress");
  if (progress) {
    var onScroll = function () {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progress.style.width = pct + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

})();

// Project screenshots open in an in-page dialog.
(function () {
  var links = document.querySelectorAll('.screenshot-zoom');
  if (!links.length || typeof HTMLDialogElement === 'undefined') return;
  var dialog = document.createElement('dialog');
  dialog.className = 'image-viewer';
  dialog.setAttribute('aria-label', 'Enlarged project screenshot');
  var close = document.createElement('button');
  close.type = 'button';
  close.className = 'image-viewer__close';
  close.textContent = '×';
  close.setAttribute('aria-label', 'Close enlarged screenshot');
  close.title = 'Close (Escape)';
  var toolbar = document.createElement('div');
  toolbar.className = 'image-viewer__toolbar';
  toolbar.appendChild(close);
  var image = document.createElement('img');
  dialog.append(toolbar, image);
  document.body.appendChild(dialog);
  var trigger;
  links.forEach(function (link) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', function (event) {
      event.preventDefault();
      trigger = link;
      image.src = link.querySelector('img').src;
      image.alt = link.querySelector('img').alt;
      dialog.showModal();
      document.documentElement.classList.add('image-viewer-open');
      close.focus();
    });
  });
  function closeViewer() {
    if (dialog.open) dialog.close();
  }
  close.addEventListener('click', closeViewer);
  // Handle both native dialog cancellation and Escape explicitly.
  dialog.addEventListener('cancel', function (event) {
    event.preventDefault();
    closeViewer();
  });
  document.addEventListener('keydown', function (event) {
    if (dialog.open && (event.key === 'Escape' || event.key === 'Esc')) {
      event.preventDefault();
      event.stopPropagation();
      closeViewer();
    }
  }, true);
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('image-viewer-open');
    if (trigger) trigger.focus();
  });
})();
