/* VisualHub — shared behaviour: language toggle, header, toast, before/after sliders */
(function () {
  const VH = (window.VH = window.VH || {});

  // ---------- Language ----------
  function readLang() {
    try {
      const q = new URLSearchParams(location.search).get("lang");
      if (q === "en" || q === "id") return q;
      return localStorage.getItem("vh-lang") || "id";
    } catch (e) {
      return "id";
    }
  }
  VH.lang = readLang();

  /** Pick a string for the current language. Accepts (id, en) or {id, en}. */
  VH.t = function (id, en) {
    if (id && typeof id === "object") return id[VH.lang] ?? id.id;
    return VH.lang === "en" && en != null ? en : id;
  };

  function applyStatic(root) {
    (root || document).querySelectorAll("[data-en]").forEach((el) => {
      if (el.dataset.id == null) el.dataset.id = el.innerHTML;
      el.innerHTML = VH.lang === "en" ? el.dataset.en : el.dataset.id;
    });
    (root || document).querySelectorAll("[data-en-placeholder]").forEach((el) => {
      if (el.dataset.idPlaceholder == null) el.dataset.idPlaceholder = el.getAttribute("placeholder") || "";
      el.setAttribute("placeholder", VH.lang === "en" ? el.dataset.enPlaceholder : el.dataset.idPlaceholder);
    });
    (root || document).querySelectorAll("[data-en-label]").forEach((el) => {
      if (el.dataset.idLabel == null) el.dataset.idLabel = el.getAttribute("aria-label") || "";
      el.setAttribute("aria-label", VH.lang === "en" ? el.dataset.enLabel : el.dataset.idLabel);
    });
    const titleEl = document.querySelector("title");
    if (titleEl && titleEl.dataset.en) document.title = titleEl.textContent;
  }
  VH.applyStatic = applyStatic;

  VH.setLang = function (lang) {
    VH.lang = lang;
    try { localStorage.setItem("vh-lang", lang); } catch (e) {}
    document.documentElement.lang = lang;
    applyStatic();
    document.querySelectorAll(".lang-toggle button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  };

  // ---------- Formatting ----------
  VH.rp = function (n) {
    return "Rp " + Math.round(n).toLocaleString("id-ID");
  };
  VH.rpShort = function (n) {
    if (n >= 1e6) {
      const v = n / 1e6;
      return "Rp " + (Number.isInteger(v) ? v : v.toFixed(1).replace(".", VH.lang === "en" ? "." : ",")) + (VH.lang === "en" ? "M" : " jt");
    }
    return "Rp " + Math.round(n / 1000) + (VH.lang === "en" ? "k" : "rb");
  };

  // ---------- Toast ----------
  let toastTimer;
  VH.toast = function (msg) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  };

  // ---------- Before / after slider ----------
  VH.baMarkup = function (sceneSvgFn, opts) {
    opts = opts || {};
    const label = VH.t("Geser untuk membandingkan hasil asli dan hasil edit", "Drag to compare the original and the edited result");
    return (
      '<div class="ba" style="--pos:' + (opts.pos || 50) + '%">' +
      '<div class="ba-layer ba-after">' + sceneSvgFn() + "</div>" +
      '<div class="ba-layer ba-before">' + sceneSvgFn() + "</div>" +
      '<input class="ba-range" type="range" min="0" max="100" value="' + (opts.pos || 50) + '" aria-label="' + label + '">' +
      '<div class="ba-handle"></div>' +
      '<span class="ba-tag l">' + VH.t("Sebelum", "Before") + "</span>" +
      '<span class="ba-tag r">' + VH.t("Sesudah", "After") + "</span>" +
      "</div>"
    );
  };
  document.addEventListener("input", (e) => {
    if (e.target.classList && e.target.classList.contains("ba-range")) {
      e.target.closest(".ba").style.setProperty("--pos", e.target.value + "%");
    }
  });

  // ---------- Header ----------
  function initHeader() {
    const header = document.querySelector(".site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    const menuBtn = document.querySelector(".menu-btn");
    const nav = document.querySelector(".nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      nav.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
          nav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });
    }
    document.querySelectorAll(".lang-toggle button").forEach((b) => {
      b.addEventListener("click", () => VH.setLang(b.dataset.lang));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    VH.setLang(VH.lang);
  });
})();
