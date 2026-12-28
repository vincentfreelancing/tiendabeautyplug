/* The Beauty Plug Collective — carrito único compartido.
   La portada (v4, clave "bp_v4_cart", arreglo [{id, qty}]) y las páginas /producto/,
   /categoria/ y /legal/ (clave "bp_cart_v1", objeto {id: qty}) leen y escriben el mismo
   carrito. Ambas claves se mantienen como espejo, y "bp_cart_meta_v1" recuerda el último
   estado sincronizado para detectar cambios hechos por una versión anterior en caché.
   En la primera carga, los artículos que existan en cualquiera de las dos claves se unen
   (nunca se pierde nada). */
(function () {
  "use strict";
  var V1 = "bp_cart_v1", V4 = "bp_v4_cart", META = "bp_cart_meta_v1";

  function raw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function clean(map) {
    var out = {};
    if (!map || typeof map !== "object") return out;
    Object.keys(map).forEach(function (id) {
      var q = Math.floor(Number(map[id]) || 0);
      if (id && q > 0) out[id] = Math.min(99, q);
    });
    return out;
  }
  function parseV1(s) {
    if (s == null) return null;
    try { var p = JSON.parse(s); return (p && typeof p === "object" && !Array.isArray(p)) ? clean(p) : {}; } catch (e) { return {}; }
  }
  function parseV4(s) {
    if (s == null) return null;
    try {
      var p = JSON.parse(s);
      if (!Array.isArray(p)) return {};
      var out = {};
      p.forEach(function (i) { if (i && i.id) { var q = Math.floor(Number(i.qty) || 0); if (q > 0) out[i.id] = Math.min(99, (out[i.id] || 0) + q); } });
      return out;
    } catch (e) { return {}; }
  }
  function same(a, b) {
    if (a == null || b == null) return a == null && b == null;
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    return ka.every(function (k) { return a[k] === b[k]; });
  }
  function unionMax(a, b) {
    var out = {};
    [a, b].forEach(function (m) { if (m) Object.keys(m).forEach(function (id) { out[id] = Math.max(out[id] || 0, m[id]); }); });
    return out;
  }
  function clone(m) { return clean(m); }

  function resolve() {
    var v1 = parseV1(raw(V1)), v4 = parseV4(raw(V4)), meta = null;
    try { var m = JSON.parse(raw(META) || "null"); if (m && m.cart && typeof m.cart === "object") meta = clean(m.cart); } catch (e) {}
    if (!meta) {
      if (v1 == null) return v4 == null ? {} : clone(v4);
      if (v4 == null) return clone(v1);
      return unionMax(v1, v4);
    }
    var c1 = v1 != null && !same(v1, meta);
    var c4 = v4 != null && !same(v4, meta);
    if (c1 && !c4) return clone(v1);
    if (c4 && !c1) return clone(v4);
    if (c1 && c4) return unionMax(v1, v4);
    return clone(meta);
  }

  function persist(map) {
    var c = clean(map);
    try {
      localStorage.setItem(V1, JSON.stringify(c));
      localStorage.setItem(V4, JSON.stringify(Object.keys(c).map(function (id) { return { id: id, qty: c[id] }; })));
      localStorage.setItem(META, JSON.stringify({ v: 1, t: Date.now(), cart: c }));
    } catch (e) {}
    return c;
  }

  var listeners = [];
  function notify() { var m = resolve(); listeners.forEach(function (fn) { try { fn(clone(m)); } catch (e) {} }); }
  window.addEventListener("storage", function (e) {
    if (e.key === null || e.key === V1 || e.key === V4 || e.key === META) notify();
  });

  window.BPCartSync = {
    /* Devuelve el carrito unificado como objeto {id: qty} y deja ambas claves iguales. */
    readMap: function () { return persist(resolve()); },
    readArray: function () { var c = persist(resolve()); return Object.keys(c).map(function (id) { return { id: id, qty: c[id] }; }); },
    writeMap: function (map) { return persist(map); },
    writeArray: function (arr) {
      var m = {};
      (Array.isArray(arr) ? arr : []).forEach(function (i) { if (i && i.id) m[i.id] = (m[i.id] || 0) + (Number(i.qty) || 0); });
      return persist(m);
    },
    subscribe: function (fn) { if (typeof fn === "function") listeners.push(fn); }
  };
})();
