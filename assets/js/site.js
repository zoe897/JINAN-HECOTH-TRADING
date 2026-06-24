/* eslint-disable */
(function () {
  const SUPPORTED_LANGS = ["en", "zh", "ar"];

  function getLangFromUrl() {
    const lang = new URLSearchParams(location.search).get("lang");
    if (lang && SUPPORTED_LANGS.includes(lang)) return lang;
    return null;
  }

  function getSavedLang() {
    try {
      const v = localStorage.getItem("hecoth_lang");
      if (v && SUPPORTED_LANGS.includes(v)) return v;
    } catch (_) {}
    return null;
  }

  function setSavedLang(lang) {
    try {
      localStorage.setItem("hecoth_lang", lang);
    } catch (_) {}
  }

  function t(lang, key) {
    const dict = window.I18N?.[lang];
    return (dict && dict[key]) || null;
  }

  function applyYear(lang) {
    const year = new Date().getFullYear();
    document.querySelectorAll('[data-i18n="common.copyright"]').forEach((el) => {
      const raw = t(lang, "common.copyright") || el.textContent || "";
      el.textContent = raw.replace("{year}", String(year));
    });
  }

  function applyTranslations(lang) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      if (key === "common.copyright") return; // handled separately
      const text = t(lang, key);
      if (text) el.textContent = text;
    });
    applyYear(lang);
  }

  function applyDirection(lang) {
    const root = document.documentElement;
    if (lang === "ar") {
      root.setAttribute("dir", "rtl");
      root.setAttribute("lang", "ar");
    } else if (lang === "zh") {
      root.setAttribute("dir", "ltr");
      root.setAttribute("lang", "zh");
    } else {
      root.setAttribute("dir", "ltr");
      root.setAttribute("lang", "en");
    }
  }

  function initLangSelect(lang) {
    const select = document.getElementById("langSelect");
    if (!select) return;

    // Populate options
    select.innerHTML = "";
    SUPPORTED_LANGS.forEach((code) => {
      const opt = document.createElement("option");
      opt.value = code;
      opt.textContent = window.I18N?.[code]?.__name || code;
      select.appendChild(opt);
    });
    select.value = lang;

    select.addEventListener("change", () => {
      const next = select.value;
      setSavedLang(next);
      // Reload with lang param preserved; keep other params
      const url = new URL(location.href);
      url.searchParams.set("lang", next);
      location.href = url.toString();
    });
  }

  function initMobileMenu() {
    const btn = document.getElementById("mobileMenuBtn");
    const menu = document.getElementById("mobileMenu");
    if (!btn || !menu) return;
    btn.addEventListener("click", () => menu.classList.toggle("hidden"));
  }

  // ----------------- Products rendering -----------------

  function uniq(arr) {
    return Array.from(new Set(arr));
  }

  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function renderCategoriesPage(lang) {
    const chips = document.getElementById("categoryChips");
    const cards = document.getElementById("productCards");
    if (!chips || !cards) return;

    const products = window.PRODUCTS || [];
    const categories = ["All"].concat(uniq(products.map((p) => p.category || "Other")));

    let active = new URLSearchParams(location.search).get("cat") || "All";
    if (!categories.includes(active)) active = "All";

    function renderChips() {
      chips.innerHTML = "";
      categories.forEach((c) => {
        const isActive = c === active;
        const btn = el(
          "button",
          [
            "px-4 py-2 rounded-full text-sm font-semibold border transition",
            isActive ? "bg-agri-600 text-white border-agri-600" : "bg-white text-slate-800 border-slate-200 hover:border-agri-600"
          ].join(" ")
        );
        btn.textContent = c === "All" ? (lang === "zh" ? "全部" : lang === "ar" ? "الكل" : "All") : c;
        btn.addEventListener("click", () => {
          active = c;
          const url = new URL(location.href);
          if (active === "All") url.searchParams.delete("cat");
          else url.searchParams.set("cat", active);
          history.replaceState(null, "", url.toString());
          renderChips();
          renderCards();
        });
        chips.appendChild(btn);
      });
    }

    function renderCards() {
      cards.innerHTML = "";
      const list = active === "All" ? products : products.filter((p) => p.category === active);
      list.forEach((p) => {
        const a = el("a", "block rounded-2xl border border-slate-200 bg-white overflow-hidden hover:shadow-lg transition");
        a.href = `product.html?id=${encodeURIComponent(p.id)}`;

        const img = el("div", "aspect-[16/10] bg-slate-100 overflow-hidden");
        const imgTag = el(
          "img",
          "w-full h-full object-cover",
          null
        );
        imgTag.src = (p.images && p.images[0]) || "assets/img/extracted/factory-1.svg";
        imgTag.alt = p.name || "product";
        img.appendChild(imgTag);

        const body = el("div", "p-5");
        body.appendChild(el("div", "text-xs text-slate-500", (p.category || "").toString()));
        body.appendChild(el("div", "mt-2 font-bold text-slate-900", (p.name || "").toString()));
        body.appendChild(el("p", "mt-2 text-sm text-slate-600 leading-relaxed", (p.short || "").toString()));
        body.appendChild(el("div", "mt-4 text-sm font-semibold text-agri-700", (lang === "zh" ? "查看详情 →" : lang === "ar" ? "عرض التفاصيل ←" : "View details →")));

        a.appendChild(img);
        a.appendChild(body);
        cards.appendChild(a);
      });
    }

    renderChips();
    renderCards();
  }

  function renderProductPage(lang) {
    const root = document.getElementById("productDetail");
    if (!root) return;

    const products = window.PRODUCTS || [];
    const id = new URLSearchParams(location.search).get("id");
    let product = products.find((p) => p.id === id) || products[0];
    const notFound = id && !products.find((p) => p.id === id);

    const galleryItems = (product.images && product.images.length ? product.images : ["assets/img/extracted/factory-1.svg"])
      .map((src) => `<img src="${src}" class="w-full h-full object-cover rounded-2xl border border-slate-200" alt="product" />`)
      .join("");

    const points = (product.points || []).map((x) => `<li class="flex gap-3"><span class="mt-2 h-2 w-2 rounded-full bg-agri-600"></span><span>${x}</span></li>`).join("");

    const specsRows = Object.entries(product.specs || {})
      .map(([k, v]) => {
        return `<tr class="border-t border-slate-200"><td class="py-3 pr-4 font-semibold text-slate-700">${k}</td><td class="py-3 text-slate-600 break-anywhere">${v}</td></tr>`;
      })
      .join("");

    root.innerHTML = `
      <div class="rtl-text-right">
        <a href="categories.html" class="inline-flex items-center gap-2 text-sm font-semibold text-agri-700 hover:text-agri-600">
          ← <span>${t(lang, "product.back") || "Back to products"}</span>
        </a>
        ${notFound ? `<div class="mt-3 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3">${t(lang, "product.notFound")}</div>` : ""}
        <h1 class="mt-4 text-3xl font-extrabold text-slate-900">${product.name || ""}</h1>
        <p class="mt-2 text-slate-600 leading-relaxed">${product.short || ""}</p>
      </div>

      <div class="mt-8 grid lg:grid-cols-2 gap-8 items-start">
        <div class="space-y-4">
          <div class="font-extrabold text-slate-900">${t(lang, "product.gallery") || "Product Images"}</div>
          <div class="grid grid-cols-2 gap-4">${galleryItems}</div>
        </div>

        <div class="space-y-6">
          <div class="rounded-2xl border border-slate-200 bg-white p-6">
            <div class="font-extrabold text-slate-900">${t(lang, "product.points") || "Key Selling Points"}</div>
            <ul class="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed">${points}</ul>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-white p-6 overflow-x-auto">
            <div class="font-extrabold text-slate-900">${t(lang, "product.specs") || "Technical Specifications"}</div>
            <table class="mt-3 w-full text-sm">
              <tbody>${specsRows}</tbody>
            </table>
          </div>

          <a href="contact.html" class="inline-flex items-center justify-center w-full h-12 rounded-xl bg-agri-600 text-white font-semibold hover:bg-agri-700 transition">
            ${t(lang, "common.ctaQuote") || "Get a Quote"}
          </a>
        </div>
      </div>
    `;
  }

  // ----------------- Boot -----------------

  const lang = getLangFromUrl() || getSavedLang() || "en";
  setSavedLang(lang);

  applyDirection(lang);
  initLangSelect(lang);
  initMobileMenu();
  applyTranslations(lang);

  // page-specific rendering
  renderCategoriesPage(lang);
  renderProductPage(lang);
})();
