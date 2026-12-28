/* The Beauty Plug Collective — eventos de conversión listos para analítica.
   No envía datos a ningún servicio mientras no haya una cuenta configurada.
   Para activar GoatCounter: define window.BP_ANALYTICS = { goatcounter: "CODIGO" }
   (CODIGO = subdominio de https://CODIGO.goatcounter.com) antes de cargar este archivo.
   Para GA4: define window.BP_ANALYTICS = { ga4: "G-XXXXXXX" }.
   Uso: window.bpTrack("add_to_cart", { id: "porevida-kit", qty: 1 }); */
(function () {
  "use strict";
  var cfg = window.BP_ANALYTICS || {};
  window.dataLayer = window.dataLayer || [];
  var queue = [];

  function loadScript(src, attrs) {
    var s = document.createElement("script");
    s.async = true; s.src = src;
    Object.keys(attrs || {}).forEach(function (k) { s.setAttribute(k, attrs[k]); });
    document.head.appendChild(s);
  }
  if (cfg.goatcounter && /^[a-z0-9-]+$/i.test(cfg.goatcounter)) {
    loadScript("https://gc.zgo.at/count.js", { "data-goatcounter": "https://" + cfg.goatcounter + ".goatcounter.com/count" });
  }
  if (cfg.ga4 && /^G-[A-Z0-9]+$/i.test(cfg.ga4)) {
    loadScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.ga4));
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", cfg.ga4);
  }

  function send(name, data) {
    try { window.dataLayer.push(Object.assign({ event: "bp_" + name }, data || {})); } catch (e) {}
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "evento/" + name, title: name, event: true }); } catch (e) {}
    try { if (cfg.ga4 && typeof window.gtag === "function") window.gtag("event", name, data || {}); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent("bp:track", { detail: { name: name, data: data || {} } })); } catch (e) {}
  }

  window.bpTrack = function (name, data) {
    if (!name) return;
    queue.push({ name: name, data: data || {}, t: Date.now() });
    if (queue.length > 100) queue.shift();
    send(name, data);
  };
  window.bpTrack.queue = queue;

  /* Clics de conversión: agregar a la bolsa, abrir WhatsApp, ver ficha. */
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-add-id],[data-add],[data-inc],#cart-whatsapp-btn,#bp-wa,a[href*='wa.me'],[data-quickview-id]") : null;
    if (!t) return;
    if (t.hasAttribute("data-add-id") || t.hasAttribute("data-add")) window.bpTrack("add_to_cart", { id: t.getAttribute("data-add-id") || t.getAttribute("data-add"), page: location.pathname });
    else if (t.hasAttribute("data-inc")) window.bpTrack("add_to_cart", { id: t.getAttribute("data-inc"), page: location.pathname });
    else if (t.hasAttribute("data-quickview-id")) window.bpTrack("view_item", { id: t.getAttribute("data-quickview-id"), page: location.pathname });
    else if (t.id === "cart-whatsapp-btn" || t.id === "bp-wa" || (t.getAttribute("href") || "").indexOf("wa.me") >= 0) {
      if (t.getAttribute("aria-disabled") === "true") return;
      window.bpTrack("whatsapp_order_click", { page: location.pathname });
    }
  }, true);

  window.bpTrack("page_view", { page: location.pathname });
})();
