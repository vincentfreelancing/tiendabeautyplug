/* ==========================================================================
   THE BEAUTY PLUG COLLECTIVE — FLAGSHIP INTERACTIVE CONTROLLER
   Loads all 45 verified products from window.BP_PRODUCTS (products.js)
   ========================================================================== */
(function () {
  "use strict";

  const PRODUCTS = window.BP_PRODUCTS || [];
  const SALE = window.BP_SALE;
  const DIMS = window.BP_IMG_DIMS || {};
  const CONFIG = window.BP_CONFIG || {};
  const IMG_BASE = "v4/images/";
  const WHATSAPP_NUMBER = CONFIG.WHATSAPP_NUMBER || "573115461244";

  const SHIPPING_RATES = {
    bogota: { label: "Bogotá", price: 17000 },
    medellin: { label: "Medellín", price: 23000 },
    resto: { label: "Resto del país", price: 25000 }
  };

  const FEATURED_IDS = [
    "vs-mist-pure-seduction",
    "porevida-kit",
    "refresh-kit",
    "deepdive-kit",
    "morphe-jeffree-mist"
  ];

  var CART_SYNC = window.BPCartSync || null;

  const state = {
    filter: "todos",
    search: "",
    activeFeaturedIdx: 0,
    cart: loadCart(),
    shippingCity: "bogota",
    orderRef: generateOrderRef()
  };

  function generateOrderRef() {
    const n = String(Math.floor(1000 + Math.random() * 9000));
    return "BP-2026-" + n;
  }

  function loadCart() {
    if (CART_SYNC) {
      return CART_SYNC.readArray().filter((i) => i && getProductById(i.id) && i.qty > 0);
    }
    try {
      const raw = localStorage.getItem("bp_v4_cart");
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((i) => i && i.id && i.qty > 0) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    if (CART_SYNC) {
      CART_SYNC.writeArray(state.cart);
      return;
    }
    try {
      localStorage.setItem("bp_v4_cart", JSON.stringify(state.cart));
    } catch {}
  }

  function formatCOP(amount) {
    return "$" + Math.round(amount).toLocaleString("es-CO");
  }

  function getImgAttrs(filename) {
    const pair = DIMS[filename];
    if (!pair) return "";
    return 'width="' + pair[0] + '" height="' + pair[1] + '"';
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function getPromoText(p) {
    if (SALE.isSale(p)) {
      return (p.saleBadge || "Oferta -10%") + " · Válido hasta el 31 de diciembre";
    }
    const g = SALE.gift(p);
    if (g) {
      return "Incluye " + g + " sin costo · Válido hasta el 6 de enero";
    }
    if (p.kit) {
      return "Rutina completa en inventario real · Despacho inmediato";
    }
    return "";
  }

  function getCategoryLabel(cat) {
    const map = {
      cuerpo: "Fragancias y Cuerpo",
      skincare: "Skincare",
      maquillaje: "Maquillaje",
      otros: "Otros"
    };
    return map[cat] || cat;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. COUNTS & HERO PARALLAX
     ------------------------------------------------------------------------ */
  function updateStaticCounts() {
    document.querySelectorAll("[data-total-count]").forEach((el) => {
      el.textContent = String(PRODUCTS.length);
    });
    const saleCount = PRODUCTS.filter((p) => SALE.isSale(p)).length;
    const heroSaleEl = document.getElementById("hero-sale-count");
    if (heroSaleEl) heroSaleEl.textContent = "(" + saleCount + ")";
  }

  function initHeroParallax() {
    const img = document.getElementById("hero-parallax-img");
    if (!img || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    function update() {
      ticking = false;
      const maxScroll = Math.max(window.innerHeight, 600);
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      const scale = 1.06 - progress * 0.06;
      img.style.transform = "scale(" + scale.toFixed(4) + ")";
    }
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     2. STICKY SCROLL-THROUGH EDITORIAL SHOWCASE (5 SIGNATURE PRODUCTS)
     ------------------------------------------------------------------------ */
  function renderShowcase() {
    const featured = FEATURED_IDS.map(getProductById).filter(Boolean);
    const framesEl = document.getElementById("showcase-frames");
    const navEl = document.getElementById("sticky-nav-list");
    const mobileEl = document.getElementById("showcase-mobile");

    if (!framesEl || !navEl || !mobileEl || featured.length === 0) return;

    framesEl.innerHTML = featured.map((p, i) => {
      const isSale = SALE.isSale(p);
      const gift = SALE.gift(p);
      const tagHtml = isSale
        ? '<span class="showcase-frame-tag">Brillo -10%</span>'
        : gift
        ? '<span class="showcase-frame-tag showcase-frame-tag--gift">Regalo incluido</span>'
        : "";
      return (
        '<article class="showcase-frame' + (i === 0 ? " is-active" : "") + '" data-featured-index="' + i + '" id="destacado-' + (i + 1) + '">' +
          tagHtml +
          '<figure class="showcase-stage-figure">' +
            '<img class="showcase-stage-img" src="' + IMG_BASE + escapeHtml(p.img) + '" ' + getImgAttrs(p.img) + ' alt="' + escapeHtml(p.brand + " " + p.name) + '" loading="' + (i === 0 ? "eager" : "lazy") + '">' +
          '</figure>' +
        '</article>'
      );
    }).join("");

    navEl.innerHTML = featured.map((p, i) => {
      const num = String(i + 1).padStart(2, "0");
      const SHORT_LABELS = {
        "vs-mist-pure-seduction": "Pure Seduction",
        "porevida-kit": "Pore Vida",
        "refresh-kit": "Refresh & Reset",
        "deepdive-kit": "Deep Dive",
        "morphe-jeffree-mist": "Star-Berry Mist"
      };
      const shortName = SHORT_LABELS[p.id] || p.name;
      return (
        '<button type="button" class="showcase-nav-btn' + (i === 0 ? " is-active" : "") + '" data-jump-featured="' + i + '" role="tab" aria-selected="' + (i === 0 ? "true" : "false") + '">' +
          '<span class="showcase-nav-num tabular">' + num + '</span>' +
          '<span class="showcase-nav-name">' + escapeHtml(shortName) + '</span>' +
        '</button>'
      );
    }).join("");

    mobileEl.innerHTML = featured.map((p, i) => {
      const num = String(i + 1).padStart(2, "0");
      const price = SALE.unitPrice(p);
      const was = SALE.wasPrice(p);
      const promo = getPromoText(p);
      const isSale = SALE.isSale(p);
      const gift = SALE.gift(p);
      const tagHtml = isSale
        ? '<span class="showcase-frame-tag">Brillo -10%</span>'
        : gift
        ? '<span class="showcase-frame-tag showcase-frame-tag--gift">Regalo incluido</span>'
        : "";
      const metaLine = [p.variant, p.size].filter(Boolean).join(" · ");
      return (
        '<article class="mobile-feature-card">' +
          '<div class="mobile-feature-stage">' +
            tagHtml +
            '<img class="mobile-feature-img" src="' + IMG_BASE + escapeHtml(p.img) + '" ' + getImgAttrs(p.img) + ' alt="' + escapeHtml(p.brand + " " + p.name) + '" loading="lazy">' +
          '</div>' +
          '<div class="mobile-feature-body">' +
            '<div class="showcase-counter-row">' +
              '<span class="showcase-index tabular">' + num + ' / 0' + featured.length + '</span>' +
              '<span class="showcase-brand">' + escapeHtml(p.brand) + '</span>' +
            '</div>' +
            '<h3 class="showcase-title" style="margin-top:16px">' + escapeHtml(p.name) + '</h3>' +
            (metaLine ? '<p class="showcase-variant">' + escapeHtml(metaLine) + '</p>' : "") +
            '<p class="showcase-desc">' + escapeHtml(p.desc) + '</p>' +
            (promo ? '<p class="showcase-promo' + (isSale ? "" : " is-neutral") + '">' + escapeHtml(promo) + '</p>' : "") +
            '<div class="showcase-price-row">' +
              '<span class="showcase-price tabular">' + formatCOP(price) + '</span>' +
              (was ? '<span class="showcase-was tabular">' + formatCOP(was) + '</span>' : "") +
            '</div>' +
            '<div class="showcase-actions">' +
              '<button type="button" class="btn-primary" data-add-id="' + escapeHtml(p.id) + '"><span>Agregar a la bolsa</span></button>' +
              '<button type="button" class="btn-secondary" data-quickview-id="' + escapeHtml(p.id) + '">Ver ficha</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    function applyFeaturedDossier(idx, animate) {
      const p = featured[idx];
      if (!p) return;
      state.activeFeaturedIdx = idx;

      const dossier = document.getElementById("sticky-dossier");
      const updateFields = () => {
        const num = String(idx + 1).padStart(2, "0");
        document.getElementById("sticky-index").textContent = num + " / 0" + featured.length;
        document.getElementById("sticky-brand").textContent = p.brand;
        document.getElementById("sticky-title").textContent = p.name;
        const metaLine = [p.variant, p.size].filter(Boolean).join(" · ");
        document.getElementById("sticky-variant").textContent = metaLine || getCategoryLabel(p.cat);
        document.getElementById("sticky-desc").textContent = p.desc;

        const promoEl = document.getElementById("sticky-promo");
        const promoText = getPromoText(p);
        promoEl.textContent = promoText;
        promoEl.classList.toggle("is-neutral", !SALE.isSale(p));
        promoEl.hidden = !promoText;

        document.getElementById("sticky-price").textContent = formatCOP(SALE.unitPrice(p));
        const was = SALE.wasPrice(p);
        const wasEl = document.getElementById("sticky-was");
        wasEl.textContent = was ? formatCOP(was) : "";
        wasEl.hidden = !was;

        const addBtn = document.getElementById("sticky-add-btn");
        const detailBtn = document.getElementById("sticky-detail-btn");
        addBtn.dataset.addId = p.id;
        detailBtn.dataset.quickviewId = p.id;
      };

      if (animate && dossier) {
        dossier.classList.add("is-transitioning");
        setTimeout(() => {
          updateFields();
          dossier.classList.remove("is-transitioning");
        }, 140);
      } else {
        updateFields();
      }

      framesEl.querySelectorAll(".showcase-frame").forEach((el, i) => {
        el.classList.toggle("is-active", i === idx);
      });
      navEl.querySelectorAll(".showcase-nav-btn").forEach((btn, i) => {
        btn.classList.toggle("is-active", i === idx);
        btn.setAttribute("aria-selected", i === idx ? "true" : "false");
      });
    }

    applyFeaturedDossier(0, false);

    navEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-featured]");
      if (!btn) return;
      const idx = Number(btn.dataset.jumpFeatured);
      const targetFrame = framesEl.querySelector('[data-featured-index="' + idx + '"]');
      if (targetFrame) {
        targetFrame.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        let best = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!best || entry.intersectionRatio > best.intersectionRatio) {
              best = entry;
            }
          }
        }
        if (best) {
          const idx = Number(best.target.dataset.featuredIndex);
          if (idx !== state.activeFeaturedIdx) {
            applyFeaturedDossier(idx, true);
          }
        }
      }, { threshold: [0.35, 0.55, 0.75] });

      framesEl.querySelectorAll(".showcase-frame").forEach((el) => observer.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     3. COMPLETE 45-PRODUCT ARCHITECTURAL CATALOG & FILTERS
     ------------------------------------------------------------------------ */
  function buildFilterDefinitions() {
    return [
      { id: "todos", label: "Todos", count: PRODUCTS.length, test: () => true },
      { id: "brillo", label: "Brillo -10%", accent: true, count: PRODUCTS.filter((p) => SALE.isSale(p)).length, test: (p) => SALE.isSale(p) },
      { id: "kits", label: "Kits", count: PRODUCTS.filter((p) => !!p.kit).length, test: (p) => !!p.kit },
      { id: "skincare", label: "Skincare", count: PRODUCTS.filter((p) => p.cat === "skincare").length, test: (p) => p.cat === "skincare" },
      { id: "maquillaje", label: "Maquillaje", count: PRODUCTS.filter((p) => p.cat === "maquillaje").length, test: (p) => p.cat === "maquillaje" },
      { id: "cuerpo", label: "Fragancias", count: PRODUCTS.filter((p) => p.cat === "cuerpo").length, test: (p) => p.cat === "cuerpo" },
      { id: "otros", label: "Otros", count: PRODUCTS.filter((p) => p.cat === "otros").length, test: (p) => p.cat === "otros" }
    ];
  }

  const FILTERS = buildFilterDefinitions();

  function renderFilterTabs() {
    const wrap = document.getElementById("filter-tabs");
    if (!wrap) return;
    wrap.innerHTML = FILTERS.map((f) => {
      const active = state.filter === f.id;
      return (
        '<button type="button" class="filter-tab' +
        (active ? " is-active" : "") +
        (f.accent ? " filter-tab--accent" : "") +
        '" data-filter-id="' + f.id + '" role="tab" aria-selected="' + (active ? "true" : "false") + '">' +
          '<span>' + escapeHtml(f.label) + '</span>' +
          '<span class="filter-tab-count tabular">(' + f.count + ')</span>' +
        '</button>'
      );
    }).join("");
  }

  function getFilteredProducts() {
    const activeFilter = FILTERS.find((f) => f.id === state.filter) || FILTERS[0];
    const q = state.search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (!activeFilter.test(p)) return false;
      if (!q) return true;
      const haystack = [p.brand, p.name, p.variant, p.desc, getCategoryLabel(p.cat)].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    const empty = document.getElementById("catalog-empty");
    const countEl = document.getElementById("catalog-live-count");
    if (!grid || !empty || !countEl) return;

    const list = getFilteredProducts();
    countEl.textContent = list.length + (list.length === 1 ? " producto" : " productos");

    if (list.length === 0) {
      grid.innerHTML = "";
      grid.hidden = true;
      empty.hidden = false;
      return;
    }

    grid.hidden = false;
    empty.hidden = true;

    grid.innerHTML = list.map((p) => {
      const price = SALE.unitPrice(p);
      const was = SALE.wasPrice(p);
      const isSale = SALE.isSale(p);
      const gift = SALE.gift(p);
      const tagHtml = isSale
        ? '<span class="product-corner-tag">-10%</span>'
        : gift
        ? '<span class="product-corner-tag product-corner-tag--gift">Regalo</span>'
        : "";
      const metaText = [p.variant, p.size].filter(Boolean).join(" · ") || p.desc;

      return (
        '<article class="product-cell" data-product-id="' + escapeHtml(p.id) + '">' +
          '<button type="button" class="product-stage-btn" data-quickview-id="' + escapeHtml(p.id) + '" aria-label="Ver detalles de ' + escapeHtml(p.brand + " " + p.name) + '">' +
            tagHtml +
            '<img class="product-stage-img" src="' + IMG_BASE + escapeHtml(p.img) + '" ' + getImgAttrs(p.img) + ' alt="' + escapeHtml(p.brand + " " + p.name) + '" loading="lazy">' +
          '</button>' +
          '<div class="product-info">' +
            '<p class="product-brand">' + escapeHtml(p.brand) + '</p>' +
            '<a class="product-name-btn" href="/producto/' + encodeURIComponent(p.id) + '/">' + escapeHtml(p.name) + '</a>' +
            '<p class="product-meta">' + escapeHtml(metaText) + '</p>' +
            '<div class="product-price-line">' +
              '<span class="product-price tabular">' + formatCOP(price) + '</span>' +
              (was ? '<span class="product-was tabular">' + formatCOP(was) + '</span>' : "") +
            '</div>' +
            '<button type="button" class="product-add-btn" data-add-id="' + escapeHtml(p.id) + '">Agregar</button>' +
            '<a class="product-page-link" href="/producto/' + encodeURIComponent(p.id) + '/">Ver producto <span aria-hidden="true">→</span></a>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  /* ------------------------------------------------------------------------
     4. QUICK-VIEW DRAWER
     ------------------------------------------------------------------------ */
  function openQuickView(id) {
    const p = getProductById(id);
    if (!p) return;
    const body = document.getElementById("qv-body");
    const eyebrow = document.getElementById("qv-eyebrow");
    if (!body || !eyebrow) return;

    const price = SALE.unitPrice(p);
    const was = SALE.wasPrice(p);
    const promo = getPromoText(p);
    const metaLine = [p.variant, p.size].filter(Boolean).join(" · ");

    eyebrow.textContent = getCategoryLabel(p.cat);
    body.innerHTML =
      '<div class="qv-stage">' +
        '<img class="qv-stage-img" src="' + IMG_BASE + escapeHtml(p.img) + '" ' + getImgAttrs(p.img) + ' alt="' + escapeHtml(p.brand + " " + p.name) + '">' +
      '</div>' +
      '<div class="qv-content">' +
        '<p class="qv-brand">' + escapeHtml(p.brand) + '</p>' +
        '<h2 class="qv-title" id="qv-title">' + escapeHtml(p.name) + '</h2>' +
        (metaLine ? '<p class="qv-variant">' + escapeHtml(metaLine) + '</p>' : "") +
        '<div class="qv-price-row">' +
          '<span class="qv-price tabular">' + formatCOP(price) + '</span>' +
          (was ? '<span class="qv-was tabular">' + formatCOP(was) + '</span>' : "") +
        '</div>' +
        (promo ? '<div class="qv-promo-box">' + escapeHtml(promo) + '</div>' : "") +
        '<p class="qv-desc">' + escapeHtml(p.desc) + '</p>' +
        '<button type="button" class="btn-primary qv-add-btn" data-add-id="' + escapeHtml(p.id) + '" data-open-cart="true"><span>Agregar a la bolsa</span></button>' +
        '<a class="qv-page-link" href="/producto/' + encodeURIComponent(p.id) + '/">Ver página completa del producto <span aria-hidden="true">→</span></a>' +
        '<div class="qv-reassurance">' +
          '<div><strong>Envíos por Servientrega:</strong> Bogotá $17.000 · Medellín $23.000 · Resto del país $25.000.</div>' +
          '<div><strong>Autenticidad garantizada:</strong> Producto 100% original en inventario real en Bogotá.</div>' +
          '<div><strong>Medios de pago:</strong> Transferencia a Bancolombia, Nequi o Bre-B, o contraentrega solo en Bogotá, al confirmar por WhatsApp.</div>' +
        '</div>' +
      '</div>';

    openDrawer("quickview");
  }

  /* ------------------------------------------------------------------------
     5. CART STATE, FREE ICE ROLLER UNLOCK & WHATSAPP ORDER
     ------------------------------------------------------------------------ */
  function hasGiftQualifyingItem() {
    return state.cart.some((item) => {
      const p = getProductById(item.id);
      return p && !!SALE.gift(p);
    });
  }

  function addToCart(id, triggerEl) {
    const p = getProductById(id);
    if (!p) return;
    const existing = state.cart.find((i) => i.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id, qty: 1 });
    }
    saveCart();
    renderCart();

    if (triggerEl && triggerEl.classList.contains("product-add-btn")) {
      triggerEl.classList.add("is-added");
      triggerEl.textContent = "Agregado";
      setTimeout(() => {
        triggerEl.classList.remove("is-added");
        triggerEl.textContent = "Agregar";
      }, 1100);
    }

    const unlockedGift = !!SALE.gift(p);
    showToast(
      unlockedGift
        ? p.name + " agregado · Ice Roller facial de regalo desbloqueado"
        : p.name + " agregado a tu bolsa"
    );
  }

  function updateQty(id, delta) {
    const item = state.cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.id !== id);
    }
    saveCart();
    renderCart();
  }

  function removeFromCart(id) {
    state.cart = state.cart.filter((i) => i.id !== id);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const headerCount = document.getElementById("header-bag-count");
    const drawerCount = document.getElementById("cart-drawer-count");
    if (headerCount) headerCount.textContent = "(" + totalQty + ")";
    if (drawerCount) drawerCount.textContent = "(" + totalQty + ")";

    const wrap = document.getElementById("cart-items-wrap");
    const subtotalEl = document.getElementById("cart-subtotal");
    const shippingEl = document.getElementById("cart-shipping");
    const totalEl = document.getElementById("cart-total");
    const refEl = document.getElementById("cart-order-ref");
    const waBtn = document.getElementById("cart-whatsapp-btn");
    if (!wrap || !subtotalEl || !shippingEl || !totalEl || !waBtn) return;

    if (refEl) refEl.textContent = state.orderRef;

    const ship = SHIPPING_RATES[state.shippingCity] || SHIPPING_RATES.bogota;
    shippingEl.textContent = formatCOP(ship.price);

    if (state.cart.length === 0) {
      wrap.innerHTML =
        '<div class="cart-empty">' +
          '<p class="cart-empty-title">Tu bolsa está vacía</p>' +
          '<p class="cart-empty-sub">Explora los 45 productos originales disponibles para despacho inmediato.</p>' +
          '<button type="button" class="btn-secondary" data-close-drawer="cart">Seguir explorando</button>' +
        '</div>';
      subtotalEl.textContent = "$0";
      totalEl.textContent = "$0";
      waBtn.setAttribute("aria-disabled", "true");
      waBtn.setAttribute("href", "#");
      return;
    }

    let subtotal = 0;
    const rowsHtml = state.cart.map((item) => {
      const p = getProductById(item.id);
      if (!p) return "";
      const unit = SALE.unitPrice(p);
      subtotal += unit * item.qty;
      return (
        '<div class="cart-item">' +
          '<div class="cart-thumb">' +
            '<img src="' + IMG_BASE + escapeHtml(p.img) + '" ' + getImgAttrs(p.img) + ' alt="' + escapeHtml(p.name) + '">' +
          '</div>' +
          '<div>' +
            '<p class="cart-item-brand">' + escapeHtml(p.brand) + '</p>' +
            '<p class="cart-item-name">' + escapeHtml(p.name) + (p.variant ? " — " + escapeHtml(p.variant) : "") + '</p>' +
            '<p class="cart-item-price tabular">' + formatCOP(unit * item.qty) + '</p>' +
            '<div class="cart-item-controls">' +
              '<div class="qty-stepper">' +
                '<button type="button" class="qty-btn" data-qty-id="' + escapeHtml(p.id) + '" data-qty-delta="-1" aria-label="Disminuir cantidad">−</button>' +
                '<span class="qty-val tabular">' + item.qty + '</span>' +
                '<button type="button" class="qty-btn" data-qty-id="' + escapeHtml(p.id) + '" data-qty-delta="1" aria-label="Aumentar cantidad">+</button>' +
              '</div>' +
              '<button type="button" class="cart-remove-btn" data-remove-id="' + escapeHtml(p.id) + '">Quitar</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    const giftUnlocked = hasGiftQualifyingItem();
    const giftHtml = giftUnlocked
      ? '<div class="cart-item cart-item--gift" id="cart-free-gift-row">' +
          '<div class="cart-thumb">' +
            '<img src="' + IMG_BASE + 'ice-roller.webp" ' + getImgAttrs("ice-roller.webp") + ' alt="Ice Roller facial de regalo">' +
          '</div>' +
          '<div>' +
            '<p class="cart-item-brand">Regalo incluido</p>' +
            '<p class="cart-item-name">Ice Roller facial</p>' +
            '<p class="cart-item-price tabular">$0</p>' +
            '<p class="cart-gift-note">Desbloqueado sin costo por tu kit · Válido hasta el 6 de enero</p>' +
          '</div>' +
        '</div>'
      : "";

    wrap.innerHTML = rowsHtml + giftHtml;

    const grandTotal = subtotal + ship.price;
    subtotalEl.textContent = formatCOP(subtotal);
    totalEl.textContent = formatCOP(grandTotal);

    const lines = [
      "Hola The Beauty Plug Collective, quiero confirmar mi pedido (" + state.orderRef + "):",
      ""
    ];
    state.cart.forEach((item) => {
      const p = getProductById(item.id);
      if (!p) return;
      const unit = SALE.unitPrice(p);
      lines.push("- " + item.qty + "x " + p.brand + " " + p.name + (p.variant ? " (" + p.variant + ")" : "") + " — " + formatCOP(unit * item.qty));
    });
    if (giftUnlocked) {
      lines.push("- 1x Ice Roller facial (Regalo incluido) — $0");
    }
    lines.push("");
    lines.push("Subtotal: " + formatCOP(subtotal));
    lines.push("Envío Servientrega (" + ship.label + "): " + formatCOP(ship.price));
    lines.push("Total: " + formatCOP(grandTotal));

    waBtn.removeAttribute("aria-disabled");
    waBtn.setAttribute("href", "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n")));
  }

  /* ------------------------------------------------------------------------
     6. DRAWER MANAGEMENT & TOAST
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast-bar");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  function openDrawer(name) {
    closeAllDrawers();
    const layer = document.getElementById(name + "-layer");
    if (!layer) return;
    layer.classList.add("is-open");
    layer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    if (name === "cart") {
      document.getElementById("header-bag-btn")?.setAttribute("aria-expanded", "true");
    }
    const closeBtn = layer.querySelector(".drawer-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeAllDrawers() {
    ["cart", "quickview"].forEach((name) => {
      const layer = document.getElementById(name + "-layer");
      if (!layer) return;
      layer.classList.remove("is-open");
      layer.setAttribute("aria-hidden", "true");
    });
    document.body.classList.remove("drawer-open");
    document.getElementById("header-bag-btn")?.setAttribute("aria-expanded", "false");
  }

  /* ------------------------------------------------------------------------
     7. EVENTS & BOOTSTRAP
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const closeEl = e.target.closest("[data-close-drawer]");
      if (closeEl) {
        closeAllDrawers();
        return;
      }

      const navFilter = e.target.closest("[data-nav-filter]");
      if (navFilter) {
        state.filter = navFilter.dataset.navFilter;
        renderFilterTabs();
        renderCatalog();
        return;
      }

      const filterBtn = e.target.closest("[data-filter-id]");
      if (filterBtn) {
        state.filter = filterBtn.dataset.filterId;
        renderFilterTabs();
        renderCatalog();
        return;
      }

      const addBtn = e.target.closest("[data-add-id]");
      if (addBtn) {
        addToCart(addBtn.dataset.addId, addBtn);
        if (addBtn.dataset.openCart === "true") {
          openDrawer("cart");
        }
        return;
      }

      const qvBtn = e.target.closest("[data-quickview-id]");
      if (qvBtn) {
        openQuickView(qvBtn.dataset.quickviewId);
        return;
      }

      const qtyBtn = e.target.closest("[data-qty-id]");
      if (qtyBtn) {
        updateQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.qtyDelta));
        return;
      }

      const removeBtn = e.target.closest("[data-remove-id]");
      if (removeBtn) {
        removeFromCart(removeBtn.dataset.removeId);
        return;
      }
    });

    document.getElementById("header-bag-btn")?.addEventListener("click", () => openDrawer("cart"));

    document.getElementById("header-search-btn")?.addEventListener("click", () => {
      const input = document.getElementById("catalog-search");
      const catalog = document.getElementById("catalogo");
      if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
      if (input) setTimeout(() => input.focus(), 350);
    });

    const searchInput = document.getElementById("catalog-search");
    const clearBtn = document.getElementById("search-clear-btn");
    if (searchInput && clearBtn) {
      searchInput.addEventListener("input", () => {
        state.search = searchInput.value;
        clearBtn.hidden = state.search.length === 0;
        renderCatalog();
      });
      clearBtn.addEventListener("click", () => {
        state.search = "";
        searchInput.value = "";
        clearBtn.hidden = true;
        renderCatalog();
        searchInput.focus();
      });
    }

    document.getElementById("catalog-reset-btn")?.addEventListener("click", () => {
      state.filter = "todos";
      state.search = "";
      if (searchInput) searchInput.value = "";
      if (clearBtn) clearBtn.hidden = true;
      renderFilterTabs();
      renderCatalog();
    });

    document.querySelectorAll('input[name="shipping-city"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        state.shippingCity = radio.value;
        renderCart();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllDrawers();
    });
  }

  if (CART_SYNC) {
    const adopt = (m) => {
      state.cart = Object.keys(m || {}).filter((id) => getProductById(id) && m[id] > 0).map((id) => ({ id, qty: m[id] }));
      renderCart();
    };
    CART_SYNC.subscribe(adopt);
    window.addEventListener("pageshow", (e) => {
      if (e.persisted) adopt(CART_SYNC.readMap());
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") adopt(CART_SYNC.readMap());
    });
  }

  updateStaticCounts();
  renderShowcase();
  renderFilterTabs();
  renderCatalog();
  renderCart();
  bindEvents();
  initHeroParallax();
})();
